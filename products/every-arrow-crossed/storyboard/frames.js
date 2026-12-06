/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, card, result, check, cross, strike, ring, pl,
    rover, car, drone, auv, sat, arm, person, doc, cloud, dots, col, n1 } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'The double-V', fam: 'vf' },
    { id: 'S2', name: 'What nobody can write down', fam: 'br' },
    { id: 'S3', name: 'What nobody can predict', fam: 'br' },
    { id: 'S4', name: 'What nobody can measure', fam: 'br' },
    { id: 'S5', name: 'It changes after you check it', fam: 'br' },
    { id: 'S6', name: 'Every arrow crossed', fam: 'br' },
    { id: 'S7', name: 'A new map', fam: 'wh' },
    { id: 'S8', name: 'Models', fam: 'wh' },
    { id: 'S9', name: 'Abstraction', fam: 'dm' },
    { id: 'S10', name: 'Testing', fam: 'vf' },
    { id: 'S11', name: 'Tools', fam: 'au' },
    { id: 'S12', name: 'Hard, not hopeless', fam: 'tr' },
    { id: 'S13', name: 'Outro', fam: 'in' },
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
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const pause = (f, cue = 'Your turn.', x = 930, y = 62, cx = 500, cy = 470) => frag(f, ring(x, y, 4, { l: 'pause · 4 s' }) + t(cx, cy, cue, { a: 'middle', s: 22, c: 'a', w: 700 }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx || 0}" fill="${col(c)}" fill-opacity="${fo}"${o.sw ? ` stroke="${col(o.sc || c)}" stroke-width="${o.sw}"` : ''}${o.dash ? ' stroke-dasharray="5 5"' : ''}/>`;
  const circle = (x, y, r, c, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${o.fill === false ? 'none' : col(o.fill || c)}" fill-opacity="${o.fo != null ? o.fo : 1}" stroke="${col(c)}" stroke-width="${o.sw || 0}"${o.dash ? ' stroke-dasharray="5 5"' : ''}/>`;
  const path = (d, c, o = {}) => `<path d="${d}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.2}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>`;
  // an arc of a circle from a1 to a2 degrees (clockwise, SVG angles, under 180°), with an arrowhead at a2
  const P2 = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  const arcA = (cx, cy, r, a1, a2, c, o = {}) => {
    const [x1, y1] = P2(cx, cy, r, a1), [x2, y2] = P2(cx, cy, r, a2), [x0, y0] = P2(cx, cy, r, a2 - 4);
    return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${col(c)}" stroke-width="${o.sw || 5}" stroke-linecap="round"/>` + arr(x0, y0, x2 + (x2 - x0) * 0.6, y2 + (y2 - y0) * 0.6, c, { sw: 0.1, h: o.h || 14 });
  };
  // a red burst (a bug, a spark)
  const burst = (x, y, r, c = 'r') => `<polygon points="${Array.from({ length: 16 }, (_, k) => { const a = k * Math.PI / 8, rr = k % 2 ? r * 0.45 : r; return `${n1(x + rr * Math.cos(a))},${n1(y + rr * Math.sin(a))}`; }).join(' ')}" fill="${col(c)}" fill-opacity=".35" stroke="${col(c)}" stroke-width="2" stroke-linejoin="round"/>`;
  // a beaker with a separated (two-layer) or mixed liquid
  const beaker = (x, y, w, h, mixed) => (mixed ? rect(x + 3, y + h * 0.3, w - 6, h * 0.7 - 3, 'a', 0.22)
    : rect(x + 3, y + h * 0.3, w - 6, h * 0.32, 'a', 0.32) + rect(x + 3, y + h * 0.62, w - 6, h * 0.38 - 3, 'b', 0.25)) +
    path(`M${x} ${y} V${y + h} H${x + w} V${y}`, 'p', { sw: 3 });
  // a speech bubble with a tail toward (tx, ty)
  const bubble = (x, y, w, h, s, tx, ty, o = {}) => path(`M${x + 18} ${y + h} L${tx} ${ty} L${x + 36} ${y + h}`, 'p', { fill: 'p', fo: 0.06, sw: 1.8 }) +
    box(x, y, w, h, 'p', { fo: 0.06, rx: 10, l: s, ls: o.s || 14, lw: 600 });
  // a state-space map: a boundary curve, teal tests along it, red faults
  const bmap = (x, y, w, h) => box(x, y, w, h, 's', { fo: 0.03, rx: 8, sw: 1.5 }) +
    path(`M${x + 6} ${y + h * 0.78} C${x + w * 0.3} ${y + h * 0.75} ${x + w * 0.45} ${y + h * 0.2} ${x + w - 6} ${y + h * 0.28}`, 'a', { sw: 2.2, dash: 1 }) +
    [0.1, 0.22, 0.34, 0.45, 0.56, 0.68, 0.8, 0.92].map((u, i) => {
      const px = x + 6 + u * (w - 12), py = y + h * (0.78 - 0.5 * (3 * u * u - 2 * u * u * u)) + (i % 2 ? -7 : 7);
      return circle(n1(px), n1(py), 4.5, 'c');
    }).join('') +
    [[0.3, 0.28], [0.62, 0.84], [0.85, 0.62]].map(([u, v]) => circle(n1(x + u * w), n1(y + v * h), 5, 'r', { fo: 0.9 })).join('') +
    t(x + 10, y + 18, 'state space', { s: 11, c: 'd' });

  /* ---------------- the double-V ---------------- */
  const BW = 106, BH = 44;
  const Y = i => 92 + 72 * i;
  const MX = i => 36 + 30 * i, LT = i => MX(i) + 126, RT = i => 858 - 30 * i, BX = i => RT(i) - 126;
  const MOD = ['User\nrequirements', 'System\nrequirements', 'Architecture', 'Component\ndesign', 'Unit\ndesign'];
  const MTL = ['User req.\nmodel tests', 'System req.\nmodel tests', 'Architecture\nmodel tests', 'Component\nmodel tests', 'Unit design\nmodel tests'];
  const BLT = ['Operational\nsystem', 'Integrated\nsystem', 'Subsystems', 'Components', 'Units'];
  const RTL = ['Acceptance\ntests', 'System\ntests', 'Subsystem\ntests', 'Component\ntests', 'Unit\ntests'];
  const vlab = (cx, cy, s) => { const n = s.split('\n').length, sz = 11.5; return t(cx, n1(cy - (n - 1) * sz * 0.625 + sz * 0.36), s, { a: 'middle', s: sz, w: 600 }); };
  const vb = (x, y, s, c) => box(x, y, BW, BH, c, { fo: 0.13, rx: 7, sw: 1.8 }) + vlab(x + BW / 2, y + BH / 2, s);
  const dbl = (x1, x2, y) => arr((x1 + x2) / 2, y, x2, y, 'd', { sw: 1.6, h: 7 }) + arr((x1 + x2) / 2, y, x1, y, 'd', { sw: 1.6, h: 7 });
  const L5 = [0, 1, 2, 3, 4], U5 = [4, 3, 2, 1, 0];
  const PV = {
    m: () => L5.map(i => vb(MX(i), Y(i), MOD[i], 'v') + (i < 4 ? arr(MX(i) + 53, Y(i) + BH, MX(i + 1) + 53, Y(i + 1), 'v', { sw: 2, h: 8 }) : '')).join(''),
    mt: () => L5.map(i => dbl(MX(i) + BW, LT(i), Y(i) + 22) + vb(LT(i), Y(i), MTL[i], 'c')).join(''),
    b: () => U5.map(i => (i < 4 ? arr(BX(i + 1) + 53, Y(i + 1), BX(i) + 53, Y(i) + BH, 'b', { sw: 2, h: 8 }) : '') + vb(BX(i), Y(i), BLT[i], 'b')).join(''),
    bt: () => U5.map(i => dbl(BX(i) + BW, RT(i), Y(i) + 22) + (i < 4 ? arr(RT(i + 1) + 53, Y(i + 1), RT(i) + 53, Y(i) + BH, 'c', { sw: 2, h: 8 }) : '') + vb(RT(i), Y(i), RTL[i], 'c')).join(''),
    x: () => L5.map(i => arr(LT(i) + BW + 4, Y(i) + 22, BX(i) - 2, Y(i) + 22, 'd', { dash: 1, sw: 1.5, h: 8 })).join(''),
    vv: () => line(24, 154, 976, 154, 'd', { dash: 1, sw: 1.3 }) + t(500, 147, 'validation', { a: 'middle', s: 11, c: 'd', w: 600 }) + t(500, 168, 'verification', { a: 'middle', s: 11, c: 'd', w: 600 }),
  };
  const dvBase = () => PV.m() + PV.mt() + PV.b() + PV.bt() + PV.x() + PV.vv();

  // the eight broken assumptions: colours, names, and where each one's X marks land on the diagram
  const XC = [null, '#ff6b6b', '#ff9f43', '#ffe066', '#a8e063', '#8fd8ff', '#5b7cff', '#c38bff', '#ff5fb0'];
  const XN = [null, 'specification', 'analysis tools', 'emergent behavior', 'unknown unknowns · state space', 'reproducibility', 'ground truth', 'communication latency', 'learning'];
  const AN = {
    mL: i => [MX(i) + 116, Y(i) + 22], dL: i => [MX(i) + 68, Y(i) + 58],
    x: i => [(LT(i) + BW + BX(i)) / 2, Y(i) + 22], bR: i => [BX(i) + 116, Y(i) + 22],
    uT: i => [RT(i) + 38, Y(i) + 58], uB: i => [BX(i) + 38, Y(i) + 58],
    Te: i => [RT(i) + BW + 3, Y(i) + 22], Tt: i => [RT(i) + BW - 6, Y(i) + 1], Tb: i => [RT(i) + BW - 6, Y(i) + BH - 1],
  };
  const XS = {
    1: ['mL0', 'dL0', 'mL1', 'dL1'],
    2: ['mL2', 'mL3', 'mL4'],
    3: ['x1', 'x2', 'x3', 'x4', 'Te1', 'Te2', 'Te3'],
    4: ['x1', 'x2', 'x3', 'x4', 'bR0', 'bR1', 'bR2', 'bR3', 'bR4'],
    5: ['Tt1', 'Tt2', 'Tt3', 'Tt4'],
    6: ['bR1', 'bR2', 'bR3', 'bR4', 'uT0', 'uT1', 'uT2', 'uT3'],
    7: ['Tb1', 'Tb2', 'Tb3', 'Tb4'],
    8: ['uB0', 'uT0', 'bR0'],
  };
  const SHARE = {};
  for (let c = 1; c <= 8; c++) XS[c].forEach(a => (SHARE[a] = SHARE[a] || []).push(c));
  const apos = (a, c) => { const [, k, i] = /^([a-zA-Z]+)(\d)$/.exec(a); const [x, y] = AN[k](+i); const L = SHARE[a]; return [x + (L.indexOf(c) - (L.length - 1) / 2) * 16, y]; };
  // an X mark (class xm: the deck pops it; data-b: with a blip)
  const xm = (x, y, c, o = {}) => { const s = o.s || 20; return `<text class="xm"${o.blip ? ' data-b="1"' : ''} x="${n1(x)}" y="${n1(y + s * 0.36)}" font-size="${s}" text-anchor="middle" font-weight="800" fill="${XC[c]}" stroke="#16181d" stroke-width="4" stroke-linejoin="round" paint-order="stroke"${o.op != null ? ` opacity="${o.op}"` : ''}>✕</text>`; };
  const xs = (c, o = {}) => XS[c].map(a => xm(...apos(a, c), c, o)).join('');
  const allX = (o = {}) => [1, 2, 3, 4, 5, 6, 7, 8].map(c => xs(c, o)).join('');
  const xsUpTo = c => Array.from({ length: c - 1 }, (_, j) => xs(j + 1, { op: 0.55 })).join('') + xs(c, { blip: 1 });
  // the legend: a strip of X marks with names, 4 to a row
  const xleg = (n, cur) => Array.from({ length: n }, (_, k) => {
    const j = k + 1, x = 44 + (k % 4) * 232, y = 462 + Math.floor(k / 4) * 25, on = !cur || j === cur;
    return xm(x + 7, y - 5, j, { s: 15 }) + t(x + 22, y, XN[j], { s: 13.5, c: on ? XC[j] : 'd', w: j === cur ? 700 : 600 });
  }).join('');
  // the end of every broken-assumption frame: the illustration leaves, the double-V comes back with the new X marks
  const swap = (k, c, capn) => frag(k, dvBase() + xsUpTo(c) + xleg(c, c) + t(40, 530, capn, { s: 16.5, w: 600 }));
  const hdX = (c, s) => circle(54, 42, 16, XC[c], { fo: 0.22, sw: 2 }) + t(54, 48, String(c), { a: 'middle', s: 16, c: XC[c], w: 800 }) + t(80, 50, s, { s: 24, w: 800 });

  /* ---------------- challenges ---------------- */
  const AC = { M: 'v', A: 'a', T: 'c', O: 'l' };
  const chip = (cx, cy, n, c) => circle(cx, cy, 17, c, { fo: 0.2, sw: 2 }) + t(cx, cy + 5.5, String(n), { a: 'middle', s: n > 9 ? 14 : 16, c, w: 800 });
  const q = (x, y, n, c, text, sub) => { const L = text.split('\n').length; return chip(x + 17, y - 6, n, c) + t(x + 44, y, text, { s: 19, w: 700 }) + (sub ? t(x + 44, y + 23.75 * (L - 1) + 24, sub, { s: 15, c: 'd' }) : ''); };
  const hdA = (name, c, sub) => t(40, 50, name, { s: 24, w: 800, c }) + (sub ? t(40 + name.length * 13.4 + 16, 50, sub, { s: 16, c: 'd' }) : '');

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Old problems', b: 'S0.1',
    tech: 'Four cards build down the left: Requirements (lilac), Structure (blue), Evidence (teal), Upkeep (lilac). With the fourth, a paper-grey stamp "every system" thumps down on the right. Step 5: a blue rover with a big amber "?", and the question across the bottom.',
    mo: ['Verifying anything is hard.', 'Requirements: adequate, simple, testable.', 'Structure: pieces that fit together.', 'Evidence: tests, slow and expensive.', 'Upkeep: spec and design kept in step. Every system has these.', 'So what makes autonomy special?'],
    vo: "Verifying any system is hard. {s1} You need requirements that are adequate, simple and testable, and you have to get them from real users. {s2} You need the pieces to fit together into one coherent design. {s3} You need tests that gather enough evidence to show the system meets its requirements, and those are slow and expensive. {s4} And you have to keep the specification and the design in step as the constraints change. None of that is special to autonomy. {s5} So what is it about autonomous systems that makes verification so much harder, that we have to rethink the whole approach?",
    why: 'Starts from what the viewer already knows, then asks the question the whole video answers.',
    svg: () => hd('Verifying anything is hard') +
      frag(1, card(40, 80, 560, 74, 'Requirements', ['adequate, simple and testable, from real users'], 'v', { sans: 1, bs: 16 })) +
      frag(2, card(40, 166, 560, 74, 'Structure', ['pieces that fit together into one design'], 'b', { sans: 1, bs: 16 })) +
      frag(3, card(40, 252, 560, 74, 'Evidence', ['tests that show it meets them: slow and expensive'], 'c', { sans: 1, bs: 16 })) +
      frag(4, card(40, 338, 560, 74, 'Upkeep', ['spec and design kept in step as things change'], 'v', { sans: 1, bs: 16 }) + stamp(800, 190, 'every system', 'p', { s: 26 })) +
      frag(5, rover(800, 400, { k: 1.3 }) + t(872, 352, '?', { s: 60, c: 'a', w: 800 }) + t(500, 492, 'So what makes autonomy special?', { a: 'middle', s: 26, w: 700 })) });

  add({ s: 0, ti: 'A diagram, crossed out', b: 'S0.2',
    tech: 'The full double-V, faint. Step 1: X marks in eight colours pop onto its arrows and tests. Step 2: two captions: "8 broken assumptions" and, in amber, "27 open questions".',
    mo: ['A diagram testers use.', 'X marks in eight colours land on it.', '8 broken assumptions · 27 open questions.'],
    vo: "Here's the plan. We'll take a diagram that testers use to plan verification. {s1} Every time autonomy breaks one of its assumptions, we'll cross out the arrows and tests that depend on it. By the end, hardly an arrow is left standing. {s2} Then we'll turn the damage into a map: twenty-seven open research questions, in four areas.",
    why: 'Previews the visual payoff, so the viewer knows where the long middle is going.',
    svg: () => hd('One diagram, crossed out') + g(dvBase(), { op: 0.55 }) + frag(1, allX()) +
      frag(2, t(260, 505, '8 broken assumptions', { a: 'middle', s: 26, w: 800 }) + t(740, 505, '27 open questions', { a: 'middle', s: 26, w: 800, c: 'a' })) });

  /* ============ S1 · The double-V ============ */
  add({ s: 1, ti: 'Going down: models', b: 'S1.1',
    tech: 'Step 1: the left stroke builds top to bottom, five lilac model boxes from user requirements to unit design, each a little further right, joined by arrows. Step 2: a teal model-test box beside each, joined by double arrows. Captions build at the bottom; a small credit sits bottom right.',
    mo: ['The double-V: a diagram for testers.', 'Design phase: models, more detail with each step down.', 'Every model has its own tests.'],
    vo: "This is the double-V, a diagram for testers from Carnegie Mellon's Software Engineering Institute. {s1} The downward stroke is the design phase. It starts from models of what the users need, then the system requirements, the architecture, the components, and finally the individual units. Each step down adds detail. {s2} And every model gets its own tests, so the design can be checked before anything is built.",
    why: 'Builds the diagram slowly, so its later destruction is legible.',
    svg: () => hd('The double-V, going down') + t(392, 50, 'a diagram for testers', { s: 16, c: 'd' }) +
      t(40, 545, 'after Carnegie Mellon’s Software Engineering Institute', { s: 12, c: 'd' }) +
      frag(1, PV.m() + t(40, 470, 'Design phase: models, with more detail at each step down.', { s: 17, c: 'v', w: 600 })) +
      frag(2, PV.mt() + t(40, 500, 'Every model has its own tests.', { s: 17, c: 'c', w: 600 })) });

  add({ s: 1, ti: 'Coming back up', b: 'S1.2',
    tech: 'The left stroke stays. Step 1: the right stroke builds bottom-up in blue: units, components, subsystems, integrated system, operational system. Step 2: a teal test box beside each: unit, component, subsystem, system and acceptance tests.',
    mo: ['The upward stroke: integration.', 'Units, components, subsystems, the integrated system, the operational system.', 'Each level has its tests, up to acceptance tests.'],
    vo: "The upward stroke is integration. {s1} Units are built, then combined into components, components into subsystems, and subsystems into the integrated system, until you have the operational system. {s2} Every level has its tests too: unit tests, integration tests, system tests, and at the very top, acceptance tests.",
    why: 'Completes the V with the real, built system.',
    svg: () => hd('Coming back up') + PV.m() + PV.mt() +
      frag(1, PV.b() + t(40, 470, 'Integration: the real thing, built from the bottom up.', { s: 17, c: 'b', w: 600 })) +
      frag(2, PV.bt() + t(40, 500, 'Every level of it has its own tests too.', { s: 17, c: 'c', w: 600 })) });

  add({ s: 1, ti: 'Two more pieces', b: 'S1.3',
    tech: 'Both strokes. Step 1: dotted grey arrows cross the gap at each level, from the model tests to what is built. Step 2: a dashed line across the top level, "validation" above and "verification" below.',
    mo: ['Both strokes, with their tests.', 'Dotted links: each tested model to what gets built from it.', 'Validation above the line, verification below.'],
    vo: "Two more pieces make it a double-V. {s1} Dotted links tie each tested model to what gets built from it, level by level. {s2} And a line splits the diagram in two. Below it is verification: did we build the system right? Above it is validation: did we build the right system?",
    why: 'The links and the line are where many of the X marks will land.',
    svg: () => hd('Two more pieces') + PV.m() + PV.mt() + PV.b() + PV.bt() +
      frag(1, PV.x() + t(40, 470, 'Dotted links: each tested model, and what gets built from it.', { s: 17, w: 600 })) +
      frag(2, PV.vv() + t(40, 500, 'Above the line: validation. Below it: verification.', { s: 17, w: 600 })) });

  add({ s: 1, ti: 'What it takes for granted', b: 'S1.4',
    tech: 'The complete double-V. Steps 1–3: three numbered assumptions build at the bottom left. Step 4: "Autonomy breaks many of these." in red at the bottom right.',
    mo: ['The whole double-V.', 'Each test relates to its model or part.', 'We know how models are made and parts fit.', 'Passing tests is evidence that cuts risk.', 'Autonomy breaks many of these.'],
    vo: "The diagram quietly assumes a lot. {s1} That each test really relates to the model or the part it's attached to. {s2} That we know how the models are created, and how the parts relate to each other. {s3} And that passing the tests is real evidence, enough to reduce the risk of putting the system to work. {s4} Autonomy breaks many of these assumptions. Let's take them one at a time, and mark the damage on the diagram.",
    why: 'Names the assumptions before breaking them.',
    svg: () => hd('What it takes for granted') + dvBase() +
      frag(1, t(40, 470, '1   Each test relates to the model or part it is attached to.', { s: 16 })) +
      frag(2, t(40, 496, '2   We know how models are made, and how the parts fit together.', { s: 16 })) +
      frag(3, t(40, 522, '3   Passing the tests is evidence that cuts the risk of using it.', { s: 16 })) +
      frag(4, t(960, 482, 'Autonomy breaks', { a: 'end', s: 22, c: 'r', w: 800 }) + t(960, 510, 'many of these.', { a: 'end', s: 22, c: 'r', w: 800 })) });

  /* ============ S2 · What nobody can write down ============ */
  const PROPS = ['dimensions', 'weight', 'hardness', 'electrical resistance', 'heat tolerance'];
  add({ s: 2, ti: 'Nobody can write the spec', b: 'S2.1',
    tech: 'Step 1: left panel "A physical part": five properties, each with a slate bar, a threshold tick, a measured dot and a green ✓. Step 2: right panel "A behavior": a blue rover, "choose the right action, whatever happens", a dashed empty bar with an amber "?". Step 3: a lilac result card. Step 4: the panels fade; the double-V returns with four red X marks (user and system requirement tests, and the arrows between the top models); the legend shows ① specification.',
    mo: ['① Specification.', 'A part: every property has a threshold. ✓', 'A behavior: no measurable descriptor.', 'We use autonomy because we can’t write the spec.', 'Red X marks at the top of the V.'],
    vo: "First: specification. {s1} A physical part is specified by its properties: its dimensions, weight, hardness, electrical resistance, heat tolerance. Set a threshold, measure, and check. {s2} But for behavior, we have no measurable descriptors at all. {s3} The whole point of an autonomous system is that it picks the right action when we don't know in advance what the circumstances will be. We use autonomy precisely because we don't have enough information to write a clear, well-defined specification. {s4} So at the top of the V, we can't set goals and metrics, and we can't write tests that prove the system does what's expected, because nobody can define what's expected.",
    why: 'The root assumption: there is a specification to check against.',
    svg: () => hdX(1, 'Specification') +
      fragOut(4, frag(1, t(60, 102, 'A physical part', { s: 19, w: 700, c: 'p' }) + PROPS.map((p, i) => {
        const y = 145 + i * 42;
        return t(60, y, p, { s: 15 }) + rect(250, y - 11, 170, 10, 's', 0.25, { rx: 5 }) + line(335, y - 17, 335, y + 5, 'p', { sw: 2 }) + circle(300 + (i % 3) * 8, y - 6, 6, 'c') + check(448, y + 3, 'g', 20);
      }).join('')) +
      frag(2, t(560, 102, 'A behavior', { s: 19, w: 700, c: 'b' }) + rover(620, 205) + t(690, 192, 'choose the right action,', { s: 16 }) + t(690, 214, 'whatever happens', { s: 16 }) +
        box(560, 262, 360, 14, 'd', { dash: 1, fo: 0, rx: 7 }) + t(940, 282, '?', { s: 34, c: 'a', w: 800 }) + t(560, 312, 'no measurable descriptor of “good”', { s: 16, c: 'd' })) +
      frag(3, result(40, 380, 920, 'We use autonomy because we don’t have enough information\nto write a clear, well-defined specification.', { c: 'v', s: 18, label: 'the point of autonomy' }))) +
      swap(4, 1, 'Without a clear specification, there is nothing to test the top of the V against.') });

  add({ s: 2, ti: 'No tools for the parts', b: 'S2.2',
    tech: 'Step 1: a tower: "system performance" (blue) on top, architecture (lilac), three components, six units, joined by slate lines; the question on the right. Step 2: amber "?" on every link of the tower; two lines about missing analysis tools. Step 3: the double-V with three orange X marks on the architecture, component and unit model tests.',
    mo: ['② Analysis tools.', 'How does each unit affect the whole?', 'No solid analysis tools at the lower levels.', 'Orange X marks on the lower model tests.'],
    vo: "Second: analysis tools. {s1} As you dig into the components of an autonomous system, you lose track of how each one affects the performance of the whole. Each piece relies on assumptions made at the level above. {s2} And we don't have solid analysis tools at the architecture, component and unit levels, so tests there can't tell us whether the pieces will do their jobs, or help us write better requirements for them. {s3} The design-phase tests at the lower levels get crossed out.",
    why: 'Breaks the link between the parts and the whole.',
    svg: () => {
      const comp = [0, 1, 2].map(j => 150 + j * 105), unit = [0, 1, 2, 3, 4, 5].map(j => 150 + j * 51.6);
      const links = comp.map(x => [x + 45, 242, x + 45 > 300 ? 330 : 270, 212]).concat(unit.map((x, j) => [x + 21, 308, comp[Math.floor(j / 2)] + 45, 278])).concat([[300, 172, 300, 142]]);
      return hdX(2, 'Analysis tools') +
        fragOut(3, frag(1, box(150, 96, 300, 46, 'b', { l: 'system performance', ls: 15 }) + box(150, 172, 300, 40, 'v', { l: 'architecture', ls: 14 }) +
          comp.map(x => box(x, 242, 90, 36, 'b', { l: 'component', ls: 12, fo: 0.1 })).join('') + unit.map(x => box(x, 308, 42, 32, 'b', { l: 'unit', ls: 11, fo: 0.1 })).join('') +
          links.map(([a, b, c, d]) => line(a, b, c, d, 's', { sw: 1.5 })).join('') +
          t(520, 140, 'How does each unit affect', { s: 21, w: 700 }) + t(520, 168, 'the performance of the whole?', { s: 21, w: 700 }) +
          t(520, 210, 'Each piece relies on assumptions', { s: 16, c: 'd' }) + t(520, 232, 'made at the level above.', { s: 16, c: 'd' })) +
        frag(2, links.map(([a, b, c, d]) => t(n1((a + c) / 2 + 9), n1((b + d) / 2 + 6), '?', { s: 16, c: 'a', w: 800 })).join('') +
          t(520, 300, 'No solid analysis tools at the', { s: 17, w: 600 }) + t(520, 324, 'architecture, component and unit levels.', { s: 17, w: 600 }))) +
        swap(3, 2, 'Lower-level tests can’t say whether each piece will do its job.');
    } });

  /* ============ S3 · What nobody can predict ============ */
  add({ s: 3, ti: 'Emergent behavior', b: 'S3.1',
    tech: 'A Venn diagram: platform (blue), environment (amber), designed behavior (lilac). Step 1: a red burst at the centre, "a change nobody planned". Step 2: "We can’t predict when it will happen." Step 3: the double-V with yellow X marks on the four lower cross links and on three integration tests.',
    mo: ['③ Emergent behavior: platform, environment, designed behavior.', 'An unexpected interaction: a change nobody planned.', 'We can’t predict when.', 'Yellow X marks: the cross links and the integration tests.'],
    vo: "Third: emergent behavior. {s1} Some unexpected interaction between the platform, the environment and the designed behavior changes what the system does, in a way the designer never planned. {s2} And because we can't predict when that will happen, {s3} we can't make the leap from the design-phase tests to the parts we actually built, or know when the tests on those parts will turn out to be wrong.",
    why: 'The first failure that comes from the system meeting the world.',
    svg: () => hdX(3, 'Emergent behavior') +
      fragOut(3, circle(420, 220, 105, 'b', { fo: 0.1, sw: 2 }) + circle(580, 220, 105, 'a', { fo: 0.1, sw: 2 }) + circle(500, 330, 105, 'v', { fo: 0.1, sw: 2 }) +
        t(375, 185, 'platform', { a: 'middle', s: 17, c: 'b', w: 700 }) + t(625, 185, 'environment', { a: 'middle', s: 17, c: 'a', w: 700 }) + t(500, 400, 'designed behavior', { a: 'middle', s: 17, c: 'v', w: 700 }) +
        frag(1, burst(500, 262, 26) + arr(530, 262, 700, 262, 'r', { sw: 2 }) + t(712, 256, 'a change', { s: 19, c: 'r', w: 700 }) + t(712, 280, 'nobody planned', { s: 19, c: 'r', w: 700 })) +
        frag(2, t(500, 485, 'We can’t predict when it will happen.', { a: 'middle', s: 24, w: 700 }))) +
      swap(3, 3, 'Design tests no longer carry over to what was built.') });

  const FACT = ['floor', 'lighting', 'slope', 'weather', 'dust', 'people nearby', 'radio noise', 'temperature'];
  const KEPT = ['lighting', 'people nearby'];
  add({ s: 3, ti: 'Concrete and gravel', b: 'S3.2',
    tech: 'Step 1: left, a blue rover on a grey concrete slab, green ✓, "clean concrete floor". Step 2: right, the same rover tilted in amber gravel, red ✗, "gravel parking lot". Step 3: "Which factors in the environment drive behavior?" and a row of amber factor pills. Step 4: six pills dim behind dashed outlines (floor among them, outlined red); "the unknown unknowns" in lime.',
    mo: ['④ What it does depends on where it is.', 'Clean concrete floor: perfect. ✓', 'Gravel parking lot: fails catastrophically. ✗', 'Which factors drive behavior?', 'The ones assumed not to matter: the unknown unknowns.'],
    vo: "Fourth: the unknown unknowns. What an autonomous system does is shaped by where it is. {s1} A system that performs perfectly on a clean concrete floor {s2} may fail catastrophically in a gravel parking lot. {s3} So to specify the behavior, we'd have to specify which factors in the environment drive it. But we have no tools, no methods, not even rules of thumb for finding them. {s4} Every simulation and every test rests on the factors we assumed don't matter, and quietly left out of our models, designs, simulations and tests.",
    why: 'A concrete picture of why the environment can’t be fully specified.',
    svg: () => {
      let x = 60; const pos = FACT.map(f => { const w = f.length * 15 * 0.56 + 26, p = [x, w]; x += w + 12; return p; });
      return hdX(4, 'Unknown unknowns') +
        frag(1, rect(60, 255, 380, 16, 'p', 0.3, { rx: 3 }) + rover(250, 228, { k: 1.2 }) + check(400, 200) + cap(250, 300, 'clean concrete floor', { a: 'middle', s: 16 })) +
        frag(2, dots(750, 263, 190, 9, 60, 'a', { r: 3.5, op: 0.8, seed: 3 }) + `<g transform="rotate(14 750 228)">${rover(750, 228, { k: 1.2 })}</g>` + cross(905, 200) + cap(750, 300, 'gravel parking lot', { a: 'middle', s: 16 })) +
        frag(3, t(60, 352, 'Which factors in the environment drive behavior?', { s: 19, w: 700 }) + FACT.map((f, i) => pill(pos[i][0], 372, f, 'a', { s: 15 })).join('')) +
        frag(4, FACT.map((f, i) => KEPT.includes(f) ? '' : rect(pos[i][0] - 2, 370, pos[i][1] + 4, 36, '#16181d', 0.72, { rx: 18, sw: 2, sc: f === 'floor' ? 'r' : 'd', dash: 1 })).join('') +
          t(60, 458, 'The ones we assumed don’t matter, and left out:', { s: 17 }) + t(60, 492, 'the unknown unknowns.', { s: 24, c: XC[4], w: 800 }));
    } });

  add({ s: 3, ti: 'Too many cases', b: 'S3.3',
    tech: 'Step 1: an 8 × 8 grid of amber cells, "3 factors, 4 settings each: 64". Step 2: a dense dot field, "10 factors: 1,048,576", and a large amber cloud, "20 factors: ≈ 1.1 trillion". Step 3: a handful of teal dots in the cloud ("what we can test") and the statement. Step 4: the double-V with lime X marks on the cross links and on every built-part ↔ test link. A small note: the numbers are an illustration.',
    mo: ['④ Even the factors we know about…', '3 factors × 4 settings: 64 situations.', '10 factors: over a million. 20: about a trillion.', 'Not tractable to test an adequate fraction.', 'Lime X marks: cross links and every built-part test link.'],
    vo: "And we can't include them all. Even counting only the factors we know matter, {s1} the combinations explode. Three factors with four settings each give sixty-four situations. {s2} Ten factors give over a million. Twenty give about a trillion. {s3} That's the state space explosion problem: it's simply not tractable to test an adequate fraction. {s4} So design tests can't tell us which properties will hold outside them, and acceptance tests can't predict what the system will actually do in the field.",
    why: 'Makes the state space explosion concrete with numbers.',
    svg: () => hdX(4, 'State space explosion') +
      fragOut(4, t(40, 545, 'an illustration: 4 settings per factor', { s: 12, c: 'd' }) +
        frag(1, Array.from({ length: 64 }, (_, k) => rect(70 + (k % 8) * 20, 110 + Math.floor(k / 8) * 20, 17, 17, 'a', 0.3, { rx: 2 })).join('') +
          cap(150, 300, '3 factors, 4 settings each', { a: 'middle' }) + t(150, 334, '64', { a: 'middle', s: 30, w: 800, c: 'a' })) +
        frag(2, dots(450, 190, 105, 78, 260, 'a', { r: 1.6, op: 0.75, seed: 5 }) + cap(450, 300, '10 factors', { a: 'middle' }) + t(450, 334, '1,048,576', { a: 'middle', s: 30, w: 800, c: 'a' }) +
          cloud(780, 182, 165, 84, { fo: 0.16 }) + dots(780, 182, 150, 72, 500, 'a', { r: 1, op: 0.5, seed: 9 }) + cap(780, 300, '20 factors', { a: 'middle' }) + t(780, 334, '≈ 1.1 trillion', { a: 'middle', s: 30, w: 800, c: 'a' })) +
        frag(3, dots(780, 182, 130, 60, 7, 'c', { r: 5, seed: 11 }) + cap(780, 366, 'teal: what a test campaign can cover', { a: 'middle', s: 13 }) +
          t(500, 440, 'Not tractable to test an adequate fraction.', { a: 'middle', s: 24, w: 700 }))) +
      swap(4, 4, 'Design tests say nothing outside themselves; acceptance tests can’t predict the field.') });

  /* ============ S4 · What nobody can measure ============ */
  add({ s: 4, ti: 'The bug that won’t come back', b: 'S4.1',
    tech: 'Step 1: "test 1": a slate track with a small rover at its start and a red burst "bug!" partway; a lilac card "change the code" below it. Step 2: "test 2: same setup": the same track, a green ✓ "no bug" at the same spot; the question "Is the bug fixed?". Step 3: pause beat. Step 4: the answer in amber.',
    mo: ['⑤ Reproducibility.', 'Test 1: a bug. Change the code.', 'Test 2, same setup: no bug. Is it fixed?', 'Your turn. The ring counts 4, 3, 2, 1.', 'You can’t tell.'],
    vo: "Fifth: reproducibility. {s1} During a test, a robot shows a bug. You change the code. {s2} Then you rerun the same test, with the environment and the robot set up as exactly as you can, and the bug doesn't appear. Is it fixed? {s3} Your turn. <gap 4> {s4} You can't tell. A bug like this may never show up again, even if nothing was fixed at all.",
    why: 'A pause beat on an experience most engineers have had.',
    pause: PAUSE,
    svg: () => hdX(5, 'Reproducibility') +
      frag(1, t(60, 145, 'test 1', { s: 17, w: 700 }) + line(150, 140, 900, 140, 's', { sw: 3 }) + rover(190, 118, { k: 0.6 }) + burst(600, 140, 20) + t(600, 108, 'bug!', { a: 'middle', s: 18, c: 'r', w: 800 }) +
        doc(420, 175, 170, 58, 'change the code', null, { ts: 13 })) +
      frag(2, t(60, 285, 'test 2', { s: 17, w: 700 }) + cap(60, 306, 'same setup', { s: 13 }) + line(150, 280, 900, 280, 's', { sw: 3 }) + rover(190, 258, { k: 0.6 }) + check(600, 288, 'g', 26) + t(600, 250, 'no bug', { a: 'middle', s: 16, c: 'g', w: 700 }) +
        t(500, 370, 'Is the bug fixed?', { a: 'middle', s: 30, w: 800 })) +
      pause(3, 'Your turn.', 930, 62, 500, 420) +
      frag(4, t(500, 482, 'You can’t tell.', { a: 'middle', s: 26, c: 'a', w: 800 }) + t(500, 514, 'It may never show up again, even if nothing was fixed.', { a: 'middle', s: 17 })) });

  add({ s: 4, ti: 'Why it hides', b: 'S4.2',
    tech: 'Three panels build left to right. 1 "a race condition": teal message A and amber message B race into a blue "decide" box; "A first → turn left", "B first → turn right". 2 "timing": two timelines with event ticks a little out of step. 3 "how the world responded": a rover on a wavy amber ground. Step 4: the double-V with sky-blue X marks on the tests of the built system.',
    mo: ['⑤ Why can’t you tell?', 'A race condition.', 'Timing.', 'How the world responded.', 'Sky X marks on the tests of the built system.'],
    vo: "Why can't you tell? {s1} The bug may depend on a race condition inside the system, where whichever message arrives first decides what happens. {s2} It may depend on tiny differences in the timing of events. {s3} Or on how the environment and the platform happened to respond to the actions the system chose. {s4} Without reproducibility, we can't be sure that what we saw in a test is actually true, or that it predicts the next identical test, let alone the field. That undermines every test of the built system.",
    why: 'Explains the answer to the pause beat, then marks the damage.',
    svg: () => hdX(5, 'Why it hides') +
      fragOut(4, frag(1, box(40, 90, 290, 300, 'k', { fo: 0.03 }) + t(185, 122, 'a race condition', { a: 'middle', s: 18, w: 700 }) +
          arr(70, 190, 214, 228, 'c', { sw: 3 }) + t(70, 180, 'message A', { s: 13, c: 'c' }) + arr(70, 290, 214, 248, 'a', { sw: 3 }) + t(70, 308, 'message B', { s: 13, c: 'a' }) +
          box(218, 214, 90, 46, 'b', { l: 'decide', ls: 14 }) + cap(185, 350, 'A first → turn left', { a: 'middle', s: 14 }) + cap(185, 372, 'B first → turn right', { a: 'middle', s: 14 })) +
        frag(2, box(355, 90, 290, 300, 'k', { fo: 0.03 }) + t(500, 122, 'timing', { a: 'middle', s: 18, w: 700 }) +
          cap(385, 190, 'run 1', { s: 13 }) + line(385, 205, 615, 205, 's', { sw: 2 }) + [425, 480, 548].map(x => line(x, 195, x, 215, 'c', { sw: 3 })).join('') +
          cap(385, 260, 'run 2', { s: 13 }) + line(385, 275, 615, 275, 's', { sw: 2 }) + [425, 488, 541].map(x => line(x, 265, x, 285, 'c', { sw: 3 })).join('') +
          cap(500, 350, 'events a few', { a: 'middle', s: 14 }) + cap(500, 372, 'milliseconds apart', { a: 'middle', s: 14 })) +
        frag(3, box(670, 90, 290, 300, 'k', { fo: 0.03 }) + t(815, 122, 'how the world responded', { a: 'middle', s: 18, w: 700 }) +
          path('M690 262 Q720 250 750 262 T810 262 T870 262 T930 262', 'a', { sw: 2.5 }) + rover(815, 236) +
          cap(815, 350, 'a wheel slips a little', { a: 'middle', s: 14 }) + cap(815, 372, 'differently this time', { a: 'middle', s: 14 }))) +
      swap(4, 5, 'A test you can’t repeat can’t show what is true, or predict the next run.') });

  add({ s: 4, ti: 'Where was it, really?', b: 'S4.3',
    tech: 'Subtitle: what actually happened, not what the system reports. Step 1: a car over an amber tape measure, green ✓. Step 2: a drone, an underwater vehicle and a satellite: "can’t pause them to measure". Step 3: an underwater vehicle saying "I’m here", its faint true position offset, an amber "?"; "even tracking systems have blind spots". Step 4: the double-V with deep-blue X marks on the built-part ↔ test links and the climb between test levels.',
    mo: ['⑥ Ground truth: what actually happened.', 'Ground vehicle: GPS, localization, a tape measure. ✓', 'Can’t pause a drone, a submersible, a spacecraft.', 'Its own report vs where it really is.', 'Deep-blue X marks: built-part links, and the climb up the tests.'],
    vo: "Sixth: ground truth. That's the measurement of what actually happened, as opposed to what the system reports happened. {s1} For a ground vehicle it's easy: GPS, accurate localization, or, if all else fails, a tape measure. {s2} But you can't pause a drone, an underwater vehicle or a spacecraft, and have it sit still while you measure. {s3} Tracking systems for aerial robots exist, but even the best have blind spots. At sea and in space, the best we have is limited outside sensing, and the vehicle's own report of where it is. {s4} If we can't tell what the system is doing from what it says it's doing, the test results don't show its real performance, and we can't climb from one level of the V to the next.",
    why: 'Evidence needs a referee; for most domains there isn’t one.',
    svg: () => hdX(6, 'Ground truth') + fragOut(4, t(40, 86, 'what actually happened, not what the system reports', { s: 17, c: 'd' }) +
      frag(1, car(170, 215, { k: 1.2 }) + line(90, 270, 260, 270, 'a', { sw: 3 }) + [90, 124, 158, 192, 226, 260].map(x => line(x, 262, x, 278, 'a', { sw: 2 })).join('') + check(292, 212) +
        cap(175, 312, 'GPS, localization,', { a: 'middle' }) + cap(175, 334, 'a tape measure', { a: 'middle' })) +
      frag(2, drone(400, 200, { k: 0.7 }) + auv(505, 210, { k: 0.65 }) + sat(610, 205, { k: 0.6 }) + t(505, 312, 'can’t pause them', { a: 'middle', s: 17, w: 700 }) + t(505, 334, 'to measure', { a: 'middle', s: 17, w: 700 })) +
      frag(3, auv(800, 250, { k: 0.8, op: 0.35 }) + auv(760, 200, { k: 0.8 }) + bubble(800, 120, 110, 36, 'I’m here', 780, 182) + t(865, 262, '?', { s: 28, c: 'a', w: 800 }) +
        cap(815, 312, 'its own report vs', { a: 'middle' }) + cap(815, 334, 'where it really is', { a: 'middle' }) + cap(815, 372, 'even tracking systems have blind spots', { a: 'middle', s: 13 }))) +
      swap(4, 6, 'If we can’t tell doing from saying, tests show nothing, and we can’t climb the V.') });

  add({ s: 4, ti: 'Messages that arrive late', b: 'S4.4',
    tech: 'Step 1: an underwater panel: a vehicle at the bottom, a boat at the surface, a teal dashed acoustic path that bends and breaks (red ✗ at the gap); "long, unpredictable paths · dropouts · no overlaps". Step 2: a space panel: a satellite behind an amber planet (its signal blocked), a ground dish, a "processing" box with an amber "?", an operator; captions "distance, blackouts: predictable" and "ground processing: not". Step 3: a delay scale from "under a second" to "indefinitely long". Step 4: the double-V with violet X marks on the unit, component, subsystem and system tests.',
    mo: ['⑦ Communication latency.', 'Underwater: sound, unpredictable paths, dropouts.', 'Space: predictable delays and blackouts; unpredictable processing.', 'From under a second to indefinitely long.', 'Violet X marks on the tests of the built system.'],
    vo: "Seventh: communication latency, between teams of robots, and between a robot and its operators. {s1} Underwater, messages travel as sound, over long and unpredictable paths, so they arrive late or not at all, and they mustn't overlap. {s2} In space, the delay from distance, and the blackouts when a planet gets in the way, can be predicted. But processing on the ground, between the receiving station and the operator, adds delays that can't. {s3} Delays run from under a second to, for distant spacecraft, indefinitely long. {s4} Race conditions, and decisions made on information that arrives at different times, reach every level of testing on the built system.",
    why: 'Timing becomes part of the behavior, and so part of every test.',
    svg: () => hdX(7, 'Communication latency') +
      fragOut(4, frag(1, rect(40, 110, 440, 300, 'b', 0.06, { rx: 12 }) + line(40, 130, 480, 130, 'c', { sw: 2 }) +
          path('M372 128 L382 112 H432 L442 128 Z', 'p', { fill: 'p', fo: 0.3, sw: 2 }) + auv(130, 345, { k: 0.75 }) +
          path('M175 330 C230 250 210 330 270 270', 'c', { dash: 1, sw: 2.5 }) + cross(298, 252, 'r', 20) + path('M320 232 C360 180 330 170 402 136', 'c', { dash: 1, sw: 2.5 }) +
          cap(260, 438, 'sound: long, unpredictable paths', { a: 'middle' }) + cap(260, 460, 'dropouts · messages mustn’t overlap', { a: 'middle' })) +
        frag(2, circle(760, 230, 55, 'a', { fo: 0.14, sw: 2 }) + sat(905, 165, { k: 0.55 }) + line(880, 178, 815, 214, 'c', { dash: 1, sw: 2 }) + cross(812, 208, 'r', 18) +
          cap(740, 140, 'distance, blackouts: predictable', { a: 'middle', s: 14 }) +
          path('M560 380 Q575 350 590 380 Z', 'p', { fill: 'p', fo: 0.3, sw: 2 }) + line(575, 365, 575, 340, 'p', { sw: 2 }) + arr(600, 370, 628, 370, 'd', { sw: 2 }) +
          box(632, 350, 100, 40, 'p', { fo: 0.06, l: 'processing', ls: 13 }) + t(682, 340, '?', { a: 'middle', s: 24, c: 'a', w: 800 }) + arr(736, 370, 770, 370, 'd', { sw: 2 }) + person(800, 378, { k: 0.75 }) +
          cap(690, 430, 'ground processing: not', { a: 'middle', s: 14 })) +
        frag(3, line(80, 495, 920, 495, 's', { sw: 3 }) + arr(860, 495, 925, 495, 's', { sw: 3 }) + t(500, 482, 'delay', { a: 'middle', s: 16, w: 700 }) +
          cap(80, 522, 'under a second', { s: 15 }) + cap(920, 522, 'indefinitely long', { a: 'end', s: 15 }))) +
      swap(4, 7, 'Race conditions and late information reach unit, integration and system tests.') });

  /* ============ S5 · It changes after you check it ============ */
  add({ s: 5, ti: 'It learned in the field', b: 'S5.1',
    tech: 'Subtitle: some systems keep learning as they run. Step 1: a blue rover, a teal card "Acceptance tests: every one passed", a green stamp "accepted". Step 2: an arrow to a paper calendar "30 days" and the rover again with an amber circular arrow above it, "learning in the field". Step 3: the question, and the pause beat. Step 4: the answer in amber.',
    mo: ['⑧ Learning.', 'It passes every acceptance test.', 'Then learns in the field for a month.', 'What do those tests tell you now? Your turn.', 'Much less than you’d like.'],
    vo: "Eighth, and last: learning. Some systems keep learning as they run: how to turn sensor data into a model of the world, or which actions work better in which situations. {s1} Say one passes every acceptance test, and goes to work. {s2} Then it keeps learning in the field, for a month. {s3} What do those acceptance tests tell you now? Your turn. <gap 4> {s4} Much less than you'd like. The system in the field may be fundamentally different from the one that was accepted.",
    why: 'A pause beat on the most counter-intuitive broken assumption.',
    pause: PAUSE,
    svg: () => hdX(8, 'Learning') + t(40, 86, 'some systems keep learning as they run', { s: 17, c: 'd' }) +
      frag(1, rover(130, 240, { k: 1.3 }) + card(230, 130, 240, 100, 'Acceptance tests', ['every one passed'], 'c', { sans: 1, bs: 17 }) + check(440, 186) + stamp(350, 280, 'accepted', 'g', { s: 20 })) +
      frag(2, arr(490, 200, 560, 200, 'd') + box(575, 130, 130, 120, 'p', { fo: 0.05 }) + rect(575, 130, 130, 28, 'p', 0.3, { rx: 8 }) + t(640, 214, '30', { a: 'middle', s: 40, w: 800 }) + cap(640, 238, 'days', { a: 'middle' }) +
        rover(830, 240, { k: 1.3 }) + arcA(830, 160, 26, 200, 340, 'a', { sw: 4, h: 12 }) + t(830, 300, 'learning in the field', { a: 'middle', s: 16, c: 'a', w: 700 })) +
      frag(3, t(500, 372, 'What do those acceptance tests tell you now?', { a: 'middle', s: 26, w: 800 })) +
      pause(3, 'Your turn.', 930, 62, 500, 420) +
      frag(4, t(500, 482, 'Much less than you’d like.', { a: 'middle', s: 24, c: 'a', w: 800 }) + t(500, 512, 'The system in the field may be fundamentally different from the one accepted.', { a: 'middle', s: 16 })) });

  const TOP3 = ['What finished verification is what gets accepted for use.', 'System test results justify the choice of acceptance tests.', 'Acceptance tests predict future performance.'];
  add({ s: 5, ti: 'Three assumptions, gone', b: 'S5.2',
    tech: 'Steps 1–3: three paper cards build, one assumption each. With the third, all three are struck through in red with a red ✗, and a red line: "A system that learns after deployment breaks all three." Step 4: the double-V with magenta X marks at the top: integrated → operational system, system tests → acceptance tests, and the operational system ↔ acceptance tests link.',
    mo: ['⑧ The top of the V rests on three assumptions.', 'The verified thing is the accepted thing.', 'System tests justify the acceptance tests.', 'Acceptance tests predict the future. All three, struck.', 'Magenta X marks at the top of the V.'],
    vo: "The top of the V rests on three assumptions. {s1} That the thing that finished verification is the thing being accepted for use. {s2} That system test results can justify the choice of acceptance tests. {s3} And that acceptance tests predict future performance. A system that learns after it's deployed breaks all three. {s4} We can prove it meets its requirements today. We can't say whether it will keep meeting them.",
    why: 'Turns the pause-beat intuition into the three broken assumptions.',
    svg: () => hdX(8, 'Three assumptions, gone') +
      fragOut(4, TOP3.map((s, i) => frag(i + 1, box(40, 96 + i * 86, 920, 64, 'p', { fo: 0.05 }) + t(64, 136 + i * 86, s, { s: 19, w: 600 }))).join('') +
        frag(3, TOP3.map((s, i) => strike(58, 130 + i * 86, 64 + s.length * 9.6, 'r') + cross(920, 138 + i * 86, 'r', 26)).join('') +
          t(500, 400, 'A system that learns after deployment breaks all three.', { a: 'middle', s: 21, c: 'r', w: 700 }))) +
      swap(4, 8, 'We can prove it meets its requirements today, not that it will tomorrow.') });

  /* ============ S6 · Every arrow crossed ============ */
  add({ s: 6, ti: 'Every arrow crossed', b: 'S6.1',
    tech: 'The full double-V with all eight colours of X marks at full strength. Step 1: the full legend (two rows of four, names in their colours). Step 2: "Almost every part of the process has to be rethought for autonomy." Step 3: amber "We need a different map →".',
    mo: ['What’s left of the double-V.', 'The eight broken assumptions.', 'Almost every part has to be rethought.', 'We need a different map.'],
    vo: "Put all eight together, and this is what's left of the double-V. {s1} Specification, analysis tools, emergent behavior, the unknown unknowns, reproducibility, ground truth, communication, and learning. {s2} Almost every part of the verification process has to be rethought for autonomy. {s3} So we can't organize the open problems around the V. We need a different map.",
    why: 'The visual payoff of the first half.',
    svg: () => hd('Every arrow crossed') + dvBase() + allX() + frag(1, xleg(8, 0)) +
      frag(2, t(40, 532, 'Almost every part of the process has to be rethought for autonomy.', { s: 17, w: 700 })) +
      frag(3, t(960, 532, 'We need a different map →', { a: 'end', s: 18, c: 'a', w: 800 })) });

  /* ============ S7 · A new map ============ */
  const AREAS = [
    ['Models', 'M', [['', [1, 2, 3, 4]]], 'building them; what they contain'],
    ['Abstraction', 'A', [['fidelity', [5, 6]], ['requirements', [7, 8, 9]]], 'how much detail to keep'],
    ['Testing', 'T', [['test', [10, 11]], ['scenarios', [12, 13, 14]], ['metrics', [15, 16, 17, 18]], ['assurance', [19, 20]]], 'how to test; what tests tell us'],
    ['Tools', 'O', [['', [21, 22, 23, 24, 25, 26, 27]]], 'the new tools we need'],
  ];
  add({ s: 7, ti: 'Four areas, twenty-seven questions', b: 'S7.1',
    tech: 'Four tall columns build left to right, each in its area colour: Models (lilac, chips 1–4), Abstraction (amber; fidelity 5–6, requirements 7–9), Testing (teal; test 10–11, scenarios 12–14, metrics 15–18, assurance 19–20), Tools (gold, 21–27). A one-line description under each. Step 4 adds "27 challenges · some belong to more than one area".',
    mo: ['Grouped by what they have in common.', 'Models: 1–4.', 'Abstraction: 5–9.', 'Testing: 10–20.', 'Tools: 21–27. Twenty-seven in all.'],
    vo: "So instead, the open problems are grouped by what they have in common, into four research areas. {s1} Models: how we build them, and what they need to contain. {s2} Abstraction: how much detail to keep, in models and in requirements. {s3} Testing: how to test, and what a test can actually tell us. {s4} And tools: the new ones we'll need. That's twenty-seven challenges in all, and some belong to more than one area. Here they are, briefly.",
    why: 'The second map, which organizes the rest of the video.',
    svg: () => t(40, 50, 'A new map: four research areas', { s: 24, w: 800 }) + AREAS.map(([name, k, groups, desc], j) => {
      const x = 40 + j * 235, c = AC[k];
      let y = 140, s = box(x, 76, 215, 344, c, { fo: 0.06 }) + t(x + 16, 108, name, { s: 22, w: 800, c });
      groups.forEach(([lab, nums]) => {
        if (lab) { s += cap(x + 16, y, lab, { s: 13 }); y += 22; } else y += 6;
        nums.forEach((n, i) => { s += chip(x + 34 + (i % 4) * 46, y + Math.floor(i / 4) * 44, n, c); });
        y += Math.ceil(nums.length / 4) * 44 + 12;
      });
      return frag(j + 1, s + cap(x + 107, 446, desc, { a: 'middle', s: 14 }) + (j === 3 ? t(500, 505, '27 challenges · some belong to more than one area', { a: 'middle', s: 21, w: 700 }) : ''));
    }).join('') });

  /* ============ S8 · Models ============ */
  add({ s: 8, ti: 'What makes a model adequate?', b: 'S8.1',
    tech: 'Step 1: chip 1 and the question, "adequate for what the people verifying it need". Step 2: a lilac model sheet with three arrows to three claims, each marked with the X colour of the assumption it answers: analysis tools (orange), emergent behavior (yellow), state space (lime); "still an open question" below. Step 3: chip 2 and its two-line challenge.',
    mo: ['Models.', '1: How do you create an adequate model?', 'An analysis tool; same emergent behavior; shrinks the state space.', '2: Common models and frameworks, to standardize evaluation.'],
    vo: "Models first. {s1} Challenge one: how do you create an adequate model of the system, adequate for what the people verifying it need? {s2} A good model is itself an analysis tool. It should show the same emergent behavior as the real system, since spotting that is one of the main reasons to have a model. And it exists to shrink the state space. Models get built all the time; when one is adequate is still an open question. {s3} Challenge two: common models and frameworks, broad enough to standardize how autonomous systems are evaluated, and how we interface with them.",
    why: 'Shows how a challenge answers several broken assumptions at once.',
    svg: () => hdA('Models', 'v', 'challenges 1–4') +
      frag(1, q(40, 112, 1, 'v', 'How do you create an adequate model of the system?', 'adequate for what the people verifying it need')) +
      frag(2, doc(70, 175, 110, 140, 'model') + [[2, 'an analysis tool in itself'], [3, 'shows the same emergent behavior as the real system'], [4, 'exists to shrink the state space']].map(([c, s], i) => {
        const y = 200 + i * 52;
        return arr(186, 245, 232, y - 5, 'd', { sw: 1.8, h: 8 }) + xm(248, y - 5, c, { s: 16 }) + t(266, y, s, { s: 17 });
      }).join('') + cap(84, 360, 'Models get built all the time. When one is adequate is still an open question.')) +
      frag(3, q(40, 420, 2, 'v', 'Common models and frameworks, broad enough to standardize\nhow autonomous systems are evaluated and interfaced with')) });

  add({ s: 8, ti: 'Black boxes and missing pieces', b: 'S8.2',
    tech: 'Step 1: chip 3: a black box with a "?", a stream of teal observation dots, an arrow to a lilac "formal model" sheet, "precise enough for formal analysis". Step 2: chip 4, and a dashed amber slot: a sun, a strip shading from warm to cool, "colour of daylight, by time of day and year". Step 3: a second slot: two small spacecraft touching, "spacecraft contact depends on the materials"; "No existing solution." in red.',
    mo: ['Black boxes and missing pieces.', '3: Model a black box from observations alone.', '4: Model what you haven’t captured yet: daylight colour…', '…spacecraft contact. No existing solution.'],
    vo: "Next, black boxes and missing pieces. {s1} Challenge three: when the system is a black box, and its design is hidden from the people verifying it, how do you build a model from observations alone, one precise enough for formal analysis? The double-V assumes design and testing happen together. Here, they don't. {s2} Challenge four: how do you find and model the components you haven't captured yet? Every model leaves things out, and some of those turn out to matter, like how the colour of daylight changes with the time of day and the time of year, {s3} or how contact between spacecraft depends on the materials involved. There's no existing solution.",
    why: 'Two concrete examples of what models leave out.',
    svg: () => hdA('Models', 'v', 'challenges 1–4') +
      frag(1, q(40, 112, 3, 'v', 'How do you model a black box from observations alone?', 'its design is hidden from the people verifying it') +
        box(100, 168, 120, 92, 's', { fill: '#0b0c0f', fo: 1, l: '?', ls: 34 }) + [0, 1, 2, 3, 4, 5].map(k => circle(244 + k * 28, 214 + (k % 2 ? 9 : -9), 5, 'c')).join('') +
        arr(410, 214, 462, 214, 'd') + doc(472, 168, 150, 92, 'formal model') + cap(642, 208, 'precise enough for') + cap(642, 230, 'formal analysis')) +
      frag(2, q(40, 318, 4, 'v', 'How do you find and model what you haven’t captured yet?', 'every model leaves things out, and some of them matter') +
        box(84, 372, 400, 84, 'a', { dash: 1, fo: 0.03 }) + circle(120, 414, 16, 'a', { fo: 0.6 }) +
        ['#ffd59a', '#ffe9c4', '#f4f1ea', '#cfe0ff', '#9fbcff'].map((c, i) => rect(150 + i * 24, 404, 22, 22, c, 0.85, { rx: 3 })).join('') +
        t(282, 410, 'colour of daylight', { s: 16, w: 700 }) + cap(282, 432, 'by time of day and year', { s: 14 })) +
      frag(3, box(510, 372, 400, 84, 'a', { dash: 1, fo: 0.03 }) + rect(540, 398, 44, 32, 'b', 0.3, { sw: 2 }) + rect(588, 404, 30, 20, 'b', 0.3, { sw: 2 }) + burst(586, 414, 9, 'a') +
        t(640, 410, 'spacecraft contact', { s: 16, w: 700 }) + cap(640, 432, 'depends on the materials', { s: 14 }) + t(910, 500, 'No existing solution.', { a: 'end', s: 18, c: 'r', w: 700 })) });

  /* ============ S9 · Abstraction ============ */
  add({ s: 9, ti: 'How much detail?', b: 'S9.1',
    tech: 'Step 1: chip 5 and a slider from "abstract" to "detailed"; at the left end a blurry blue blob, "too abstract: tells you nothing". Step 2: at the right end a red tangle, "too detailed: too complex to use"; an amber "?" marker mid-slider. Step 3: chip 6, "the mirror image of challenge four", and three pills (environment, robot, algorithms) with scissors and a "?".',
    mo: ['Abstraction: fidelity.', '5: What fidelity do you need? Too abstract: nothing.', 'Too detailed: unusable.', '6: Which details can’t be abstracted away?'],
    vo: "Abstraction. {s1} Challenge five: what level of fidelity do you need to get the information you're after? Too abstract, and the model can't tell you anything. {s2} Too detailed, and it's too complex to use. {s3} Challenge six is the mirror image of challenge four. Instead of adding missing pieces, you prune. How many details of the environment must be specified? And which parts of the environment, the robot and its algorithms can't be abstracted away without undermining the verification?",
    why: 'The fidelity trade-off in one slider.',
    svg: () => hdA('Abstraction', 'a', 'challenges 5–9 · fidelity') +
      frag(1, q(40, 112, 5, 'a', 'What fidelity do you need to get the information you want?') + line(140, 200, 860, 200, 's', { sw: 4 }) +
        cap(140, 184, 'abstract', { s: 14 }) + cap(860, 184, 'detailed', { a: 'end', s: 14 }) +
        circle(170, 262, 34, 'b', { fo: 0.1 }) + circle(170, 262, 20, 'b', { fo: 0.18 }) + t(170, 326, 'too abstract:', { a: 'middle', s: 16, w: 700 }) + cap(170, 348, 'tells you nothing', { a: 'middle' })) +
      frag(2, path('M790 245 C830 300 860 220 820 272 S880 300 840 240 S800 300 862 282 S820 232 884 262', 'r', { sw: 2 }) +
        t(840, 326, 'too detailed:', { a: 'middle', s: 16, w: 700 }) + cap(840, 348, 'too complex to use', { a: 'middle' }) + circle(500, 200, 8, 'a') + t(500, 178, '?', { a: 'middle', s: 24, c: 'a', w: 800 })) +
      frag(3, q(40, 412, 6, 'a', 'Which details can’t be abstracted away?', 'the mirror image of challenge four: prune, instead of add') +
        t(600, 468, '✂', { s: 26, c: 'd' }) + pill(630, 448, 'environment', 'a', { s: 14 }) + pill(762, 448, 'robot', 'b', { s: 14 }) + pill(840, 448, 'algorithms', 'v', { s: 14 }) + t(780, 510, 'what must stay?', { a: 'middle', s: 15, c: 'a', w: 700 })) });

  add({ s: 9, ti: 'Where requirements end', b: 'S9.2',
    tech: 'Three rows. Step 1: chip 7; three faint level lines (requirements, architecture, units) and a lilac path winding between them. Step 2: chip 8; an iceberg at a teal waterline: "explicit: written down" above, "implicit: everyone assumes it" below. Step 3: chip 9; a rover passing an obstacle: "alone: judged by safety", "in use: by the mission".',
    mo: ['Abstraction: requirements.', '7: Where does specifying stop and designing start?', '8: Implicit goals, not just explicit ones.', '9: Performance, safety and security, integrated.'],
    vo: "Then requirements. {s1} Challenge seven: where does specifying requirements stop, and designing the system start? For autonomy, there's no clean line from abstract to detailed. The path winds: a unit's specification depends on higher-level design choices, while those choices depend on which units you picked. {s2} Challenge eight: how do you capture the system's implicit goals, not just the explicit ones? {s3} And challenge nine: how do you integrate performance, safety and security? Autonomous behaviors blend them on purpose. An obstacle-avoidance algorithm on its own is judged by safety. In use, it's judged by what it does for the mission.",
    why: 'Three requirement problems, each with a picture.',
    svg: () => hdA('Abstraction', 'a', 'requirements') +
      frag(1, q(40, 112, 7, 'a', 'Where does specifying stop,\nand designing start?') +
        ['requirements', 'architecture', 'units'].map((l, k) => line(650, 100 + k * 40, 950, 100 + k * 40, 'k', { sw: 1.5 }) + cap(640, 105 + k * 40, l, { a: 'end', s: 12 })).join('') +
        path('M670 100 C680 175 720 182 740 175 C770 160 770 110 800 110 C830 110 840 178 870 178 C900 178 920 130 940 100', 'v', { sw: 2.5 }) + cap(650, 212, 'it winds between levels', { s: 14 })) +
      frag(2, q(40, 262, 8, 'a', 'How do you capture the implicit goals,\nnot just the explicit ones?') +
        line(620, 280, 950, 280, 'c', { sw: 2 }) + path('M760 280 L785 246 L805 256 L826 280', 'p', { fill: 'p', fo: 0.35 }) +
        path('M724 282 L690 318 L736 358 L846 360 L900 318 L866 282', 'p', { fill: 'p', fo: 0.12, sw: 1.8 }) +
        t(752, 262, 'explicit: written down', { a: 'end', s: 14 }) + cap(795, 320, 'implicit:', { a: 'middle', s: 13 }) + cap(795, 340, 'everyone assumes it', { a: 'middle', s: 13 })) +
      frag(3, q(40, 412, 9, 'a', 'How do you integrate performance,\nsafety and security?') +
        rover(650, 450, { k: 0.75 }) + circle(726, 452, 13, 'r', { fo: 0.3, sw: 2 }) + path('M690 462 Q726 410 770 455', 'b', { dash: 1, sw: 2 }) +
        t(790, 438, 'alone: judged by safety', { s: 15 }) + t(790, 466, 'in use: by the mission', { s: 15 })) });

  /* ============ S10 · Testing ============ */
  add({ s: 10, ti: 'How much is enough?', b: 'S10.1',
    tech: 'Step 1: chip 10 and a stack of teal evidence sheets, "enough?". Step 2: chip 11 and a teal "simulation" panel: message A and message B race to an "act" box; "B first → bad outcome" in red. Step 3: a dashed arrow to a rover in the physical world with an amber "?"; two closing lines, "Still very much unsolved." in red.',
    mo: ['Testing.', '10: When is there enough evidence?', '11: A boundary case in simulation…', '…can it be made to happen physically? Still unsolved.'],
    vo: "Testing is the biggest area. {s1} Challenge ten: when is there enough evidence to say an autonomous system has been verified? Every kind of system faces that question, but state space explosion makes it far harder here. {s2} Challenge eleven: a simulation shows a boundary case, say a bad outcome that happened only because one message arrived before another. {s3} Can you make that happen in the physical world, to check it? Often you can't, and then you can't tell whether the simulation was right. It's still very much unsolved.",
    why: 'The simulation-to-reality gap, with the race from earlier.',
    svg: () => hdA('Testing', 'c', 'challenges 10–20 · test') +
      frag(1, q(40, 112, 10, 'c', 'When is there enough evidence to call it verified?', 'state space explosion makes this far harder for autonomy') +
        [0, 1, 2, 3, 4].map(k => rect(770 + k * 7, 82 + k * 9, 110, 76, 'c', 0.12, { rx: 4, sw: 1.5 })).join('') + t(860, 214, 'enough?', { a: 'middle', s: 17, c: 'a', w: 700 })) +
      frag(2, q(40, 262, 11, 'c', 'Can a boundary case found in simulation\nbe tested in the physical world?') +
        box(560, 240, 220, 160, 'c', { fo: 0.04 }) + t(576, 262, 'simulation', { s: 13, c: 'c', w: 700 }) +
        arr(580, 296, 680, 312, 'c', { sw: 2.5 }) + cap(580, 290, 'A', { s: 13, c: 'c' }) + arr(580, 350, 680, 328, 'a', { sw: 2.5 }) + cap(580, 368, 'B', { s: 13, c: 'a' }) +
        box(684, 300, 76, 40, 'b', { l: 'act', ls: 14 }) + t(670, 390, 'B first → bad outcome', { a: 'middle', s: 13, c: 'r', w: 700 })) +
      frag(3, arr(790, 320, 836, 320, 'd', { dash: 1 }) + rover(895, 338) + t(895, 280, '?', { a: 'middle', s: 30, c: 'a', w: 800 }) + cap(895, 384, 'physical world', { a: 'middle', s: 13 }) +
        t(40, 470, 'Often you can’t recreate it, so you can’t tell whether the simulation was right.', { s: 17 }) + t(40, 500, 'Still very much unsolved.', { s: 17, c: 'r', w: 700 })) });

  add({ s: 10, ti: 'Tests that generalize', b: 'S10.2',
    tech: 'Three rows. Step 1: chip 12; a small teal cluster inside a wide amber cloud of conditions, an amber "?". Step 2: chip 13; a dashed mission route with waypoints and a small rover, "a mission that tests the whole system". Step 3: chip 14; a state-space map: an amber boundary curve, teal tests clustered along it, red faults; "testing to learn, not to assure".',
    mo: ['Testing: scenarios.', '12: Tests whose pass shows a general capability.', '13: Missions that test the whole system.', '14: Test sets that find boundaries and faults.'],
    vo: "Scenarios. {s1} Challenge twelve: how do you design tests so that passing them shows a more general capability? Otherwise, acceptance tests predict nothing outside their own conditions. {s2} Challenge thirteen: how do you choose reference missions that are hard in the right way, so doing well shows the capability of the whole system, not of a few components? {s3} And challenge fourteen: how do you choose test sets that give you the data to build models, or find where the boundaries and faults are in the state space? That's testing to learn, rather than testing to assure.",
    why: 'Introduces challenge fourteen, which returns at the end.',
    svg: () => hdA('Testing', 'c', 'scenarios') +
      frag(1, q(40, 112, 12, 'c', 'How do you design tests whose pass shows\na more general capability?') + cloud(790, 130, 150, 50, { fo: 0.08 }) + dots(712, 130, 32, 22, 9, 'c', { r: 3.5, seed: 4 }) + t(880, 140, '?', { s: 28, c: 'a', w: 800 })) +
      frag(2, q(40, 262, 13, 'c', 'Which reference missions show the capability\nof the whole system, not just its parts?') +
        path('M640 320 C690 240 760 340 820 262 S900 250 940 300', 'b', { dash: 1, sw: 2 }) + [[700, 290], [820, 262], [940, 300]].map(([x, y]) => circle(x, y, 6, 'b')).join('') +
        rover(640, 332, { k: 0.55 }) + cap(790, 352, 'a mission that tests the whole system', { a: 'middle', s: 13 })) +
      frag(3, q(40, 412, 14, 'c', 'Which test sets reveal where the boundaries\nand faults are in the state space?', 'testing to learn, not to assure') + bmap(630, 384, 320, 132)) });

  add({ s: 10, ti: 'What do we measure?', b: 'S10.3',
    tech: 'Four rows. Step 1: chip 15; three small overlapping circles with an amber "?". Step 2: chip 16; an operator with a bubble "sort the parts" and an amber ruler with a "?". Step 3: chip 17; two rovers, both ✓ "pass", an amber ">?" between them. Step 4: chip 18; two red obstacles and two blue routes around them, "which is optimal?"; "no answer yet" in red.',
    mo: ['Testing: metrics.', '15: Every emergent behavior captured?', '16: Measuring what a robot can really do.', '17: Which is better, when both pass?', '18: What is “optimal”? No answer yet.'],
    vo: "Metrics. {s1} Challenge fifteen: once you have a reasonable model, how do you know it captured every emergent behavior? {s2} Challenge sixteen: operators can describe the task, but they lack tools to measure how well a robot does it, in a way that consistently reflects what it can really do. {s3} Challenge seventeen: two systems solve the same task, and both pass. Which is better, when the metric is only success or failure? {s4} And challenge eighteen: a requirement says the robot must avoid obstacles optimally. What does optimal mean, and how would you test it? That one has no answer yet.",
    why: 'Four measurement problems, each one picture.',
    svg: () => hdA('Testing', 'c', 'metrics') +
      frag(1, q(40, 112, 15, 'c', 'Did the model capture every emergent behavior?') + circle(720, 98, 18, 'b', { fo: 0.12, sw: 1.8 }) + circle(748, 98, 18, 'a', { fo: 0.12, sw: 1.8 }) + circle(734, 122, 18, 'v', { fo: 0.12, sw: 1.8 }) + t(790, 120, '?', { s: 28, c: 'a', w: 800 })) +
      frag(2, q(40, 212, 16, 'c', 'How do you measure what a robot can really do?', 'operators can describe the task, but can’t score it') +
        person(670, 222, { k: 0.7 }) + bubble(700, 176, 130, 32, '“sort the parts”', 682, 206) + rect(860, 206, 90, 14, 'a', 0.25, { sw: 1.5 }) +
        [868, 884, 900, 916, 932].map(x => line(x, 206, x, 212, 'a', { sw: 1.5 })).join('') + t(905, 246, '?', { a: 'middle', s: 22, c: 'a', w: 800 })) +
      frag(3, q(40, 312, 17, 'c', 'Which solution is better, when the metric\nis just pass or fail?') + rover(700, 322, { k: 0.6 }) + rover(870, 322, { k: 0.6 }) +
        check(700, 284) + check(870, 284) + cap(700, 360, 'pass', { a: 'middle', s: 13 }) + cap(870, 360, 'pass', { a: 'middle', s: 13 }) + t(785, 326, '>?', { a: 'middle', s: 22, c: 'a', w: 800 })) +
      frag(4, q(40, 432, 18, 'c', 'What is “optimal”, and how would you test it?') + t(84, 456, 'no answer yet', { s: 15, c: 'r', w: 700 }) +
        circle(770, 420, 12, 'r', { fo: 0.3, sw: 2 }) + circle(830, 446, 12, 'r', { fo: 0.3, sw: 2 }) + path('M680 450 C730 392 800 392 920 420', 'b', { sw: 2 }) + path('M680 450 C770 482 870 486 920 420', 'b', { dash: 1, sw: 2 }) +
        t(800, 512, 'which is optimal?', { a: 'middle', s: 14, c: 'a', w: 700 })) });

  const BARS = [30, 95, 18, 24, 80, 15, 22, 12];
  add({ s: 10, ti: 'From samples to the whole', b: 'S10.4',
    tech: 'Step 1: chip 19; eight bars of influence on performance, two tall amber, the rest short slate: "which factors matter most, here?"; "no general approach yet". Step 2: chip 20; three blue design boxes joined by lines (the structure), yellow sparks on the links and against an amber environment patch (the interactions); "Not yet addressed." in red.',
    mo: ['Testing: assurance.', '19: From a few samples to everywhere: find the factors that matter.', '20: Frameworks capture structure, not interactions.'],
    vo: "Assurance. {s1} Challenge nineteen: from a finite set of samples, how do you predict performance across many variables? The key is finding which few factors have an outsize effect in a given situation, so predictions need as few samples as possible. That's the state space explosion problem at its core, and there's no general approach yet. {s2} Challenge twenty: today's autonomy frameworks capture the structure of a design, not what happens when its parts interact, with each other and with the world. So they can't tell you whether every emergent behavior was found. Existing frameworks don't address this yet.",
    why: 'Generalization, and the gap in today’s frameworks.',
    svg: () => hdA('Testing', 'c', 'assurance') +
      frag(1, q(40, 112, 19, 'c', 'How do you predict performance everywhere\nfrom a few samples?') + cap(84, 172, 'no general approach yet', { c: 'r' }) +
        BARS.map((h, i) => rect(640 + i * 38, 250 - h, 28, h, h > 50 ? 'a' : 's', h > 50 ? 0.45 : 0.3, { rx: 3 })).join('') + line(630, 250, 950, 250, 'd', { sw: 1.5 }) +
        cap(790, 274, 'which factors matter most, here?', { a: 'middle', s: 14 })) +
      frag(2, q(40, 340, 20, 'c', 'Frameworks capture a design’s structure,\nnot what its parts do together', 'so they can’t say whether every emergent behavior was found') +
        cloud(880, 430, 80, 50, { fo: 0.1 }) + line(740, 350, 760, 350, 's', { sw: 2 }) + line(712, 370, 738, 410, 's', { sw: 2 }) + line(788, 370, 762, 410, 's', { sw: 2 }) +
        box(660, 330, 80, 40, 'b', { l: 'plan', ls: 13 }) + box(760, 330, 80, 40, 'b', { l: 'sense', ls: 13 }) + box(710, 410, 80, 40, 'b', { l: 'act', ls: 13 }) +
        burst(750, 350, 9, XC[3]) + burst(725, 390, 9, XC[3]) + burst(775, 390, 9, XC[3]) + burst(822, 420, 9, XC[3]) + t(910, 515, 'Not yet addressed.', { a: 'end', s: 17, c: 'r', w: 700 })) });

  /* ============ S11 · Tools ============ */
  add({ s: 11, ti: 'New tools', b: 'S11.1',
    tech: 'Step 1: chip 21; two lanes: "during design: a behavior oracle gives the right action for each situation; check as you go" (teal ticks along a timeline) and "after design: verify the finished system" (one teal check at the end); a different gold toolbox beside each. Step 2: chip 22; a dark panel: a blue robot arm with an "infrared sensor, in the dark" label, three faint coloured bins, a red ✗; two lines under the question.',
    mo: ['Tools.', '21: New tools: an oracle during design, or checks after it.', '22: Is this robot fit for this task? The colour sorter in the dark.'],
    vo: "Finally, tools. {s1} Challenge twenty-one: what new tools and techniques do we need? It depends on the process. Checking the design as you go against a behavior oracle, which defines the right action for each situation, needs different tools from verifying the system once the design is finished. {s2} Challenge twenty-two: how do you verify that a physical robot is fit for a task? Some cases are obvious. A robot that can't sense colour, or one working in the dark with an infrared sensor, can't sort things by colour.",
    why: 'Sets up the pause beat on fitness for a task.',
    svg: () => {
      const tbox = (x, y, l) => path(`M${x + 18} ${y} V${y - 10} H${x + 42} V${y}`, 'l', { sw: 2.5 }) + box(x, y, 60, 36, 'l', { fo: 0.15, rx: 5, l, ls: 13 });
      return hdA('Tools', 'l', 'challenges 21–27') +
        frag(1, q(40, 112, 21, 'l', 'What new tools and techniques do we need?', 'it depends on the verification process') +
          t(84, 196, 'during design:', { s: 15, w: 700, c: 'c' }) + t(200, 196, 'a behavior oracle gives the right action for each situation', { s: 15 }) +
          line(200, 216, 760, 216, 's', { sw: 2 }) + [260, 360, 460, 560, 660].map(x => check(x, 222, 'c', 18)).join('') + tbox(860, 188, 'A') +
          t(84, 264, 'after design:', { s: 15, w: 700, c: 'c' }) + t(200, 264, 'verify the finished system', { s: 15 }) +
          line(200, 284, 760, 284, 's', { sw: 2 }) + check(740, 290, 'c', 18) + tbox(860, 258, 'B')) +
        frag(2, q(40, 350, 22, 'l', 'Is this physical robot fit for this task?') + cap(84, 384, 'A robot that can’t sense colour, or works in the dark') + cap(84, 406, 'with an infrared sensor, can’t sort things by colour.') +
          rect(560, 320, 400, 190, '#05060a', 0.85, { rx: 10, sw: 1.5, sc: 'k' }) + arm(650, 440, { k: 1.1 }) + cap(650, 350, 'infrared sensor, in the dark', { a: 'middle', s: 13 }) +
          ['r', 'b', 'g'].map((c, i) => rect(760 + i * 60, 440, 46, 40, c, 0.12, { rx: 4, sw: 1.5 })).join('') + cross(905, 370, 'r', 30));
    } });

  add({ s: 11, ti: 'Mix the liquid', b: 'S11.2',
    tech: 'A beaker with a separated liquid (amber over blue). Step 1: "A robot must mix this liquid. Name three ways it could do it." Step 2: pause beat. Step 3: the beaker and question leave; three panels: an arm stirring with a tool, an arm shaking a tilted beaker (motion arcs), a rover carrying a beaker over bumpy amber ground. Step 4: two lilac spec sheets: "must have a stirrer" struck red, "dictates the method"; "end state: a fully mixed liquid" with a green ✓, "states what you want".',
    mo: ['Fit for the task?', 'Mix a separated liquid: name three ways.', 'Your turn. The ring counts 4, 3, 2, 1.', 'Stir it, shake it, or drive it over bumps.', 'Specify the end state, not the method.'],
    vo: "But most cases aren't obvious. {s1} A robot must mix a liquid that has separated in its container. How could it do that? Try to think of three ways. {s2} Your turn. <gap 4> {s3} It could stir the liquid with a tool held in its gripper. It could shake the container with its arm. Or it could hold the container and drive over a bumpy surface. {s4} All three work. But someone writing the specification might not think of them all, and end up dictating how to do the job, instead of the mixed liquid they actually want.",
    why: 'A pause beat that shows why fitness for a task is hard to specify.',
    pause: PAUSE,
    svg: () => hdA('Tools', 'l', 'fit for the task?') +
      fragOut(3, beaker(440, 100, 120, 170) + cap(500, 298, 'separated', { a: 'middle', s: 14 }) +
        frag(1, t(500, 346, 'A robot must mix this liquid.', { a: 'middle', s: 22, w: 700 }) + t(500, 382, 'Name three ways it could do it.', { a: 'middle', s: 26, w: 800, c: 'a' })) +
        pause(2, 'Your turn.', 930, 62, 500, 430)) +
      frag(3, arm(140, 270, { k: 1.1 }) + beaker(196, 214, 64, 84, true) + line(186, 214, 232, 286, 'p', { sw: 4 }) + cap(185, 330, 'stir it with a tool', { a: 'middle', s: 16, c: 'i' }) +
        arm(455, 270, { k: 1.1 }) + `<g transform="rotate(-18 520 220)">${beaker(500, 196, 50, 72, true)}</g>` +
        path('M560 196 Q574 214 560 232', 'a', { sw: 2.5 }) + path('M572 186 Q592 214 572 242', 'a', { sw: 2.5 }) + cap(500, 330, 'shake it with its arm', { a: 'middle', s: 16, c: 'i' }) +
        path('M690 292 Q705 278 720 292 T750 292 T780 292 T810 292 T840 292 T870 292 T900 292 T930 292', 'a', { sw: 2.5 }) + rover(815, 262) + beaker(800, 182, 32, 46, true) +
        cap(815, 330, 'drive over bumps, holding it', { a: 'middle', s: 16, c: 'i' })) +
      frag(4, doc(80, 380, 380, 96, 'A spec', ['must have a stirrer'], { bs: 17 }) + strike(90, 427, 260, 'r') + cross(430, 434) + t(270, 504, 'dictates the method', { a: 'middle', s: 15, c: 'r', w: 600 }) +
        doc(540, 380, 380, 96, 'A better spec', ['end state: a fully mixed liquid'], { bs: 17 }) + check(890, 434) + t(730, 504, 'states what you want', { a: 'middle', s: 15, c: 'g', w: 600 })) });

  add({ s: 11, ti: 'Too specific, too broad', b: 'S11.3',
    tech: 'Step 1: chip 23; three small pictures: a narrow lilac tube ("too specific: ties you to particular tools"), a dashed lilac fog ("too broad: hard to apply"), and a zoom from an amber "system in its environment" circle to a small "one algorithm" box. Step 2: chip 24; an amber "physical world" box and a lilac "formal methods" box joined by two curved arrows, one labelled "ground truth". Step 3: two closing lines; the second in amber.',
    mo: ['Frameworks and feedback.', '23: Frameworks too specific, or too broad.', '24: Feedback between the physical world and formal methods.', 'Formal methods help only if they stay connected.'],
    vo: "Next: frameworks and feedback. {s1} Challenge twenty-three: descriptive frameworks are either too specific, tying developers to particular tools, or too broad to apply to a real case. We need tools that work at both levels, from the system in its environment down to individual algorithms. {s2} Challenge twenty-four: how do you build a process with feedback between the physical world, where the ground truth lives, and formal verification tools? {s3} Formal methods can predict emergent behavior and tame the state space, but only if their conclusions stay connected to the real system.",
    why: 'Links the tools area back to ground truth and emergent behavior.',
    svg: () => hdA('Tools', 'l', 'frameworks and feedback') +
      frag(1, q(40, 112, 23, 'l', 'Descriptive frameworks: too specific, or too broad', 'we need tools that work at both levels') +
        line(100, 196, 320, 196, 'v', { sw: 2.5 }) + line(100, 216, 320, 216, 'v', { sw: 2.5 }) + cap(210, 250, 'too specific: ties you', { a: 'middle', s: 14 }) + cap(210, 270, 'to particular tools', { a: 'middle', s: 14 }) +
        cloud(510, 206, 110, 36, { c: 'v', fo: 0.08, dash: 1 }) + cap(510, 260, 'too broad: hard to apply', { a: 'middle', s: 14 }) +
        circle(780, 206, 42, 'a', { fo: 0.1, sw: 2 }) + line(812, 178, 890, 190, 'd', { sw: 1.2 }) + line(812, 234, 890, 222, 'd', { sw: 1.2 }) + box(890, 186, 60, 40, 'v', { l: 'algo', ls: 12 }) +
        cap(780, 270, 'system in its environment → one algorithm', { a: 'middle', s: 13 })) +
      frag(2, q(40, 340, 24, 'l', 'How do you build feedback between the physical\nworld and formal verification tools?') +
        box(610, 340, 150, 60, 'a', { l: 'physical world', ls: 15 }) + box(810, 340, 140, 60, 'v', { l: 'formal methods', ls: 15 }) +
        path('M700 336 Q785 286 870 336', 'd', { sw: 2 }) + arr(850, 324, 872, 338, 'd', { sw: 2 }) + path('M870 404 Q785 454 700 404', 'd', { sw: 2 }) + arr(720, 416, 698, 402, 'd', { sw: 2 }) +
        cap(785, 450, 'ground truth', { a: 'middle', s: 13 })) +
      frag(3, t(40, 480, 'Formal methods can predict emergent behavior and tame the state space,', { s: 17 }) + t(40, 508, 'but only if their conclusions stay connected to the real system.', { s: 17, c: 'a', w: 700 })) });

  add({ s: 11, ti: 'Wrong spec, or wrong world?', b: 'S11.4',
    tech: 'Step 1: chip 25; a cliff edge with a rover whose front wheel hangs over (red); "front wheel: often over the edge" (red), "back wheels: never" (green), "a class of failures, not one case". Step 2: three screwdriver sketches: a worn amber tip "too soft: the tip wears away", a stripped red screw head "too hard: strips the screw", and a hardness slider with a green band "the designer’s choice sets where it works". Step 3: an amber cloud around a small rover and two lines about the vast operating space.',
    mo: ['Wrong spec, or wrong world?', '25: Which was wrong? Find classes of failure.', 'The screwdriver: its hardness sets where it works.', 'An autonomous system’s limits are too vast to state.'],
    vo: "Then there's diagnosis. {s1} Challenge twenty-five: when a robot fails, was the specification wrong, or the model of the environment? And how do you find whole classes of failure, not single cases, like a robot whose front wheel often goes over the cliff edge while its back wheels never do? {s2} Compare a screwdriver. Too soft a tip, and it wears away. Too hard, and it strips the screw head. Its designer picks the hardness, and that defines where it works. {s3} The designer of an autonomous system makes the same kind of assumptions. But its operating space is so vast that it's effectively impossible to state those limits in a way a user can act on, or to make sure the robot can tell when they've been broken.",
    why: 'The screwdriver makes the contrast with autonomy concrete.',
    svg: () => {
      const sd = (x, y) => rect(x, y - 12, 70, 24, 'p', 0.35, { rx: 8, sw: 2 }) + line(x + 70, y, x + 150, y, 's', { sw: 5 });
      return hdA('Tools', 'l', 'wrong spec, or wrong world?') +
        frag(1, q(40, 112, 25, 'l', 'When it fails, was the specification wrong,\nor the model of the environment?') +
          path('M640 220 H900 V320', 's', { sw: 3 }) + rect(640, 222, 260, 98, 's', 0.08) + rover(888, 198, { k: 0.8 }) + circle(906, 209, 9, 'r', { fill: false, sw: 3 }) +
          cap(656, 254, 'front wheel: often over the edge', { s: 14, c: 'r' }) + cap(656, 276, 'back wheels: never', { s: 14, c: 'g' }) + cap(84, 196, 'find classes of failure, not single cases', { s: 15 })) +
        frag(2, sd(60, 372) + circle(212, 372, 6, 'a', { fo: 0.8 }) + cap(60, 410, 'too soft: the tip wears away', { s: 14 }) +
          sd(360, 372) + circle(534, 372, 16, 's', { fo: 0.15, sw: 2 }) + path('M524 366 L532 374 L526 380 M538 364 L546 372 M530 384 L540 378', 'r', { sw: 2 }) + cap(360, 410, 'too hard: strips the screw', { s: 14 }) +
          line(660, 372, 940, 372, 's', { sw: 4 }) + rect(740, 364, 110, 16, 'g', 0.35, { rx: 8 }) + circle(795, 372, 8, 'p') + cap(660, 410, 'the designer’s choice of hardness', { s: 14 }) + cap(660, 430, 'sets where it works', { s: 14 })) +
        frag(3, cloud(130, 490, 90, 36, { fo: 0.12 }) + rover(130, 496, { k: 0.5 }) +
          t(250, 484, 'An autonomous system’s operating space is too vast to state its limits for users,', { s: 15.5 }) +
          t(250, 508, 'or to make sure the robot can tell when they’ve been broken.', { s: 15.5 }));
    } });

  const NODES = [[680, 112], [800, 92], [910, 140], [700, 232], [830, 212], [920, 272]];
  const EDGES = [[0, 1], [1, 2], [0, 3], [1, 4], [2, 4], [3, 4], [4, 5], [2, 5], [0, 4]];
  add({ s: 11, ti: 'Patch it, then prove it', b: 'S11.5',
    tech: 'Step 1: chip 26; a web of six blue component nodes joined by slate lines; one node is gold, "new". Step 2: the links out of the new node turn red and dashed, a red burst at each neighbour; "components lean on each other"; "Still unsolved." in red. Step 3: chip 27; a rover with an amber circular arrow above it.',
    mo: ['Change.', '26: Patch one algorithm: prove no new failure modes?', 'The change ripples. Still unsolved.', '27: Verify systems that learn as they operate.'],
    vo: "And finally, change. {s1} Challenge twenty-six: you replace an algorithm, or patch one. Can you prove you added no new failure modes, without redoing the entire verification? That's the promise of modular design. But autonomous components lean on a complex web of each other, {s2} so a change in one can ripple through the rest. This one is still unsolved. {s3} And challenge twenty-seven: how do we verify systems that are designed to learn as they operate?",
    why: 'Ends the list on two problems every deployed system meets.',
    svg: () => hdA('Tools', 'l', 'change and learning') +
      frag(1, q(40, 112, 26, 'l', 'Replace or patch one algorithm: can you prove\nno new failure modes, without redoing everything?') +
        EDGES.map(([a, b]) => line(...NODES[a], ...NODES[b], 's', { sw: 2 })).join('') + NODES.map(([x, y], i) => circle(x, y, 20, i === 4 ? 'l' : 'b', { fo: 0.2, sw: 2 })).join('') +
        t(830, 217, 'new', { a: 'middle', s: 12, c: 'l', w: 700 })) +
      frag(2, EDGES.filter(e => e.includes(4)).map(([a, b]) => line(...NODES[a], ...NODES[b], 'r', { sw: 2.5, dash: 1 })).join('') +
        EDGES.filter(e => e.includes(4)).map(e => burst(...NODES[e[0] === 4 ? e[1] : e[0]], 10)).join('') +
        cap(800, 318, 'components lean on each other', { a: 'middle', s: 14 }) + t(84, 196, 'Still unsolved.', { s: 17, c: 'r', w: 700 })) +
      frag(3, q(40, 412, 27, 'l', 'How do we verify systems designed to learn\nas they operate?') + rover(850, 450) + arcA(850, 386, 24, 200, 340, 'a', { sw: 4, h: 12 })) });

  /* ============ S12 · Hard, not hopeless ============ */
  const MROWS = [[1, 'M', 'adequate models', [2, 3, 4]], [9, 'A', 'performance, safety, security', [1, 2, 3, 4, 5, 6, 7, 8]], [11, 'T', 'simulation vs physical world', [6, 7]],
    [14, 'T', 'test sets that find boundaries', [2, 4]], [22, 'O', 'fit for the task', [1, 2, 3]], [25, 'O', 'wrong spec, or wrong world?', [1, 4]], [27, 'O', 'systems that learn', [8]]];
  const SHORT = [null, 'spec', 'tools', 'emergent', 'unknowns', 'reproduce', 'truth', 'latency', 'learning'];
  const MC = j => 470 + (j - 1) * 62, MR = r => 148 + r * 42;
  add({ s: 12, ti: 'Two maps, joined', b: 'S12.1',
    tech: 'A matrix: eight columns headed by the coloured X marks and short names (rotated); faint rows. Step 1: seven sample challenge rows build with their chips; filled dots in a column’s colour where the challenge addresses that broken assumption, faint rings elsewhere; "seven of the twenty-seven" in small text. Step 2: row 14 is boxed in green, and a green result card states the fundamental question.',
    mo: ['Two maps, joined.', 'Each challenge runs back to broken assumptions.', 'Underneath: one fundamental question.'],
    vo: "Here's how the two maps join up. {s1} Each open challenge runs back to one or more of the broken assumptions. Challenge one touches analysis tools, emergent behavior and the state space. Challenge eleven touches ground truth and communication. Challenge nine cuts across all eight. {s2} And underneath many of them sits one fundamental question: how do you produce test sets that reveal where the boundaries and faults are in a huge state space? Answering it means building better analysis tools, and knowing which information actually matters.",
    why: 'Joins the broken assumptions to the research challenges.',
    svg: () => hd('Two maps, joined') +
      [1, 2, 3, 4, 5, 6, 7, 8].map(j => xm(MC(j), 106, j, { s: 18 }) + t(MC(j) - 2, 84, SHORT[j], { s: 13, c: XC[j], w: 700, r: -38 })).join('') +
      MROWS.map((r, i) => line(40, MR(i) + 15, 940, MR(i) + 15, 'k', { sw: 1 })).join('') +
      frag(1, MROWS.map(([n, k, s, cs], i) => chip(58, MR(i) - 6, n, AC[k]) + t(86, MR(i), s, { s: 16 }) +
        [1, 2, 3, 4, 5, 6, 7, 8].map(j => cs.includes(j) ? circle(MC(j), MR(i) - 6, 9, XC[j]) : circle(MC(j), MR(i) - 6, 7, 'k', { fill: false, sw: 1.5 })).join('')).join('') +
        cap(40, 545, 'seven of the twenty-seven, with the links stated for them', { s: 12 })) +
      frag(2, box(36, MR(3) - 26, 900, 40, 'g', { fo: 0.06 }) +
        result(40, 445, 900, 'How can test sets reveal the boundaries and faults in a vast state space?', { c: 'g', s: 18, label: 'the fundamental question underneath' })) });

  const ASSUME = ['complete specifications can be written', 'the analysis tools exist', 'emergent behavior can be modeled', 'the relevant information can be known',
    'experiments are reproducible', 'ground truth is available', 'communication can be modeled', 'the system doesn’t learn as it runs'];
  add({ s: 12, ti: 'Hard, not hopeless', b: 'S12.2',
    tech: '"The double-V assumes:" in dim text. Step 1: eight assumptions in two columns, each with its coloured X mark; then "Autonomy breaks every one." in red. Step 2: a green result card on the way forward, and "A challenge, but not an unsolvable one." in green.',
    mo: ['The double-V assumes…', 'Eight assumptions. Autonomy breaks every one.', 'A challenge, but not an unsolvable one.'],
    vo: "So, the double-V quietly assumes that {s1} complete specifications can be written, analysis tools exist, emergent behavior can be modeled, the relevant information can be known, experiments are reproducible, ground truth is available, communication can be modeled, and the system doesn't learn as it runs. Autonomy breaks every one. {s2} But answering the fundamental questions tells us when our existing tools still apply, and when we need new ones. Verifying autonomous systems is a challenge. It isn't an unsolvable one.",
    why: 'The conclusion: hard, but not hopeless.',
    svg: () => hd('Hard, not hopeless') + t(40, 92, 'The double-V assumes:', { s: 18, c: 'd' }) +
      frag(1, ASSUME.map((s, i) => { const x = 40 + Math.floor(i / 4) * 470, y = 136 + (i % 4) * 40; return xm(x + 10, y - 6, i + 1, { s: 18 }) + t(x + 32, y, s, { s: 17 }); }).join('') +
        t(40, 318, 'Autonomy breaks every one.', { s: 22, c: 'r', w: 800 })) +
      frag(2, result(40, 350, 920, 'Answer the fundamental questions, and you know when existing tools\nstill work, and when you need new ones.', { c: 'g', s: 18, label: 'the way forward' }) +
        t(500, 495, 'A challenge, but not an unsolvable one.', { a: 'middle', s: 26, w: 800, c: 'g' })) });

  /* ============ S13 · Outro ============ */
  add({ s: 13, ti: 'Recap', b: 'S13.1',
    tech: 'Three recap cards build: (1) a small crossed-out double-V, "autonomy breaks the double-V", "8 broken assumptions"; (2) four small columns in the area colours with counts 4 · 5 · 11 · 7, "27 open challenges in four areas"; (3) a small state-space map with tests along the boundary, "tests that find boundaries and faults".',
    mo: ['In short.', 'Autonomy breaks the double-V.', 'Twenty-seven open challenges, four areas.', 'Tests that find boundaries and faults.'],
    vo: "In short. {s1} Autonomy breaks the assumptions under the testers' double-V: eight of them, from specification to learning. {s2} What's left is twenty-seven open challenges, in models, abstraction, testing and tools. {s3} And underneath sits one question: how to choose the tests that show where a system's boundaries and faults really are.",
    why: 'Three takeaways.',
    svg: () => t(60, 65, 'In short', { s: 24, w: 800 }) +
      frag(1, box(40, 90, 290, 260, 'r', { fo: 0.04 }) + g(dvBase() + allX({ s: 22 }), { x: 40, y: 88, k: 0.29 }) +
        t(185, 270, 'autonomy breaks', { a: 'middle', s: 18, w: 700 }) + t(185, 294, 'the double-V', { a: 'middle', s: 18, w: 700 }) + cap(185, 324, '8 broken assumptions', { a: 'middle', s: 14 })) +
      frag(2, box(355, 90, 290, 260, 'a', { fo: 0.04 }) + [['M', 4, 'models'], ['A', 5, 'abstraction'], ['T', 11, 'testing'], ['O', 7, 'tools']].map(([k, n, l], i) =>
        rect(375 + i * 66, 115, 56, 120, AC[k], 0.12, { rx: 6, sw: 1.5 }) + t(403 + i * 66, 185, String(n), { a: 'middle', s: 26, w: 800, c: AC[k] }) + cap(403 + i * 66, 222, l, { a: 'middle', s: 10 })).join('') +
        t(500, 270, '27 open challenges', { a: 'middle', s: 18, w: 700 }) + t(500, 294, 'in four areas', { a: 'middle', s: 18, w: 700 })) +
      frag(3, box(670, 90, 290, 260, 'g', { fo: 0.04 }) + bmap(690, 112, 250, 124) +
        t(815, 270, 'tests that find', { a: 'middle', s: 18, w: 700 }) + t(815, 294, 'boundaries and faults', { a: 'middle', s: 18, w: 700 })) });

  add({ s: 13, ti: 'Title card', b: 'S13.2',
    tech: 'The crossed-out double-V, very faint. Step 1: a dark band and the title.',
    mo: ['Nearly every arrow crossed.', 'Every Arrow Crossed.'],
    vo: "A diagram with nearly every arrow crossed. {s1} That's where the work begins.",
    why: 'Closes on the title.',
    d: 9,
    svg: () => g(dvBase() + allX(), { op: 0.25 }) +
      frag(1, rect(0, 235, 1000, 100, '#16181d', 0.88) + t(500, 304, 'Every Arrow Crossed', { a: 'middle', s: 60, w: 800 })) });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
