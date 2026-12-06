/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 4)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from.
   No code in this part beyond two illustrative cards (motor_run, an example io_map.h); nothing was compiled or run.
   The running example is the source's joke part, the Analog Triceratops, drawn as a plain flat icon (local helper tri()).
   Corrections from the outline are applied: normal-mode highs drawn at a quarter of the period; /FT2 and /HND1 rise
   together in the boot sequence; errata heading "Clarifications/corrections"; ratings in °C; joke rating rows dropped. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, ring, check, cross, spark, cc, code, panel, note, banner, chip, verdict,
    mcu, ic, wire, led, button, res, cap, gnd, motor, reg, scope, wave, tplot, mod,
    person, toy, sensor, scopeIcon, phone, R_, C_, PA, pl, col, n1 } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'The project flow', fam: 'a' },
    { id: 'S2', name: 'From datasheets to a board', fam: 'hw' },
    { id: 'S3', name: 'Board bring-up', fam: 'cu' },
    { id: 'S4', name: 'A datasheet is an API manual', fam: 'pf' },
    { id: 'S5', name: 'When things go wrong', fam: 'er' },
    { id: 'S6', name: 'Sections for software', fam: 'ex' },
    { id: 'S7', name: 'Evaluating parts', fam: 'ok' },
    { id: 'S8', name: 'Your processor', fam: 'sp' },
    { id: 'S9', name: 'Outro', fam: 'in' },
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

  /* ---------------- local helpers ---------------- */
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap_ = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const ringAt = f => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const BGC = '#16181d', CARD = '#1b1f27';
  const dot = (x, y, r, c, op = 1) => C_(x, y, r, c, op, { sw: 0 });
  const opaque = (x, y, w, h, rx = 0) => R_(x, y, w, h, BGC, 1, { rx, sw: 0 });
  // an opaque shape under a tinted one (so what is behind it does not show through)
  const sol = (tag, a, c, fo = 0.25, sw = 2.5) => `<${tag} ${a} fill="#16181d" stroke="none"/><${tag} ${a} fill="${col(c)}" fill-opacity="${fo}" stroke="${col(c)}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
  // ob(x, y, txt, o): mono text with a bar over it (an active-low name); o: s, c, a, w
  const ob = (x, y, txt, o = {}) => {
    const s = o.s || 15, w = txt.length * 0.6 * s, x0 = o.a === 'end' ? x - w : o.a === 'middle' ? x - w / 2 : x;
    return t(x, y, txt, { s, m: 1, c: o.c || 'p', w: o.w || 600, a: o.a }) + line(x0 + 1, y - s * 0.86, x0 + w - 1, y - s * 0.86, o.bc || o.c || 'p', { sw: 1.6 });
  };
  // an underline under text (approximate width from the character count; o.m mono)
  const ul = (x, y, n, s, c = 'a', o = {}) => line(x, y + 4, x + n * s * (o.m ? 0.6 : (o.k || 0.5)), y + 4, c, { sw: 2.5, op: o.op });

  // tri(x, y, o): the Analog Triceratops as a plain flat icon, side view facing right, centre (x, y), ~150 px wide at k 1.
  // o: c, k, legs { FT1|FT2|HND1|HND2: colour } lights a leg, holes (the frill grows two holes), op, l label
  // geometry at k 1: back legs (feet) at x -36 (FT1) and -20 (FT2), front legs (hands) at 12 (HND1) and 26 (HND2), leg bottoms at y 38;
  // horn tip (68, -40), snout (76, 2), tail tip (-76, 12)
  const TRI = { FT1: -36, FT2: -20, HND1: 12, HND2: 26, foot: 38, horn: [68, -40], snout: [76, 2], tail: [-76, 12] };
  function tri(x, y, o = {}) {
    const C = o.c || 'p', L = o.legs || {}, k = o.k || 1;
    const leg = nm => sol('rect', `x="${TRI[nm] - 6}" y="6" width="12" height="32" rx="3"`, L[nm] || C, L[nm] ? 0.75 : 0.25, 2.4);
    let s = sol('ellipse', 'cx="34" cy="-20" rx="17" ry="23"', C, 0.18) +
      (o.holes ? `<circle cx="30" cy="-30" r="4.5" fill="#16181d" stroke="${col(C)}" stroke-width="2"/><circle cx="38" cy="-15" r="4" fill="#16181d" stroke="${col(C)}" stroke-width="2"/>` : '') +
      `<path d="M-46 -4 Q-64 0 -76 12" fill="none" stroke="${col(C)}" stroke-width="4" stroke-linecap="round"/>` +
      leg('FT1') + leg('HND1') +
      sol('ellipse', 'cx="-8" cy="-2" rx="44" ry="22"', C, 0.26) +
      leg('FT2') + leg('HND2') +
      sol('path', 'd="M28 -12 Q44 -22 58 -10 L76 2 Q72 10 60 10 L32 10 Q22 2 28 -12 Z"', C, 0.3) +
      `<path d="M44 -14 L62 -38 M52 -12 L68 -40 M68 -1 L73 -13" fill="none" stroke="${col(C)}" stroke-width="3.2" stroke-linecap="round"/>` +
      `<circle cx="50" cy="-5" r="2.6" fill="${col(C)}"/>`;
    return g(s, { x, y, k, op: o.op }) + (o.l ? t(x, y + 60 * k, o.l, { a: 'middle', s: 14, c: 'd', w: 600 }) : '');
  }
  const triAt = (x, y, k, p) => [n1(x + p[0] * k), n1(y + p[1] * k)];

  // sheet(x, y, w, h, o): a document page with a folded corner; o: c, title, ts, tc, lines n (dim text bars), ly first bar y offset, op, fill
  function sheet(x, y, w, h, o = {}) {
    const c = col(o.c || 'p'), f = Math.min(16, w / 5);
    let s = `<path d="M${x} ${y} H${x + w - f} L${x + w} ${y + f} V${y + h} H${x} Z" fill="${o.fill || CARD}" stroke="${c}" stroke-width="${o.sw || 1.8}" stroke-linejoin="round"/>` +
      `<path d="M${x + w - f} ${y} V${y + f} H${x + w}" fill="none" stroke="${c}" stroke-width="1.4"/>`;
    if (o.title) s += t(x + 10, y + (o.ts || 13) + 8, o.title, { s: o.ts || 13, c: o.tc || 'p', w: 700 });
    for (let i = 0; i < (o.lines || 0); i++) s += line(x + 10, y + (o.ly || 30) + i * 9, x + 10 + (w - 26) * [0.9, 0.7, 0.95, 0.6, 0.85, 0.75][i % 6], y + (o.ly || 30) + i * 9, 'd', { sw: 2.2, op: 0.5 });
    return o.op != null ? g(s, { op: o.op }) : s;
  }
  // bubble(x, y, w, h, text, c, tx, ty, o): a speech bubble pointing at (tx, ty); o: s, jag (an angry, jagged bubble), tc
  function bubble(x, y, w, h, text, c, tx, ty, o = {}) {
    const C = col(c), bx = Math.max(x + 18, Math.min(x + w - 18, tx));
    const by = ty > y + h ? y + h : y;
    const tail = `<polygon points="${n1(bx - 9)},${n1(by)} ${n1(bx + 9)},${n1(by)} ${n1(tx)},${n1(ty)}" fill="${CARD}" stroke="${C}" stroke-width="2" stroke-linejoin="round"/>`;
    let body;
    if (o.jag) {
      const pts = [], n = Math.round(w / 18), m = Math.round(h / 14);
      for (let i = 0; i <= n; i++) pts.push([x + i * w / n, y + (i % 2 ? -5 : 0)]);
      for (let j = 1; j <= m; j++) pts.push([x + w + (j % 2 ? 5 : 0), y + j * h / m]);
      for (let i = n - 1; i >= 0; i--) pts.push([x + i * w / n, y + h + (i % 2 ? 5 : 0)]);
      for (let j = m - 1; j >= 1; j--) pts.push([x + (j % 2 ? -5 : 0), y + j * h / m]);
      body = `<polygon points="${pts.map(p => p.map(n1).join(',')).join(' ')}" fill="${CARD}" stroke="${C}" stroke-width="2" stroke-linejoin="round"/>`;
    } else body = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${CARD}" stroke="${C}" stroke-width="2"/>`;
    return tail + body + `<line x1="${n1(bx - 7)}" y1="${by}" x2="${n1(bx + 7)}" y2="${by}" stroke="${CARD}" stroke-width="3"/>` +
      (text ? t(x + w / 2, y + h / 2 + (o.s || 15) * 0.36 - (text.includes('\n') ? (o.s || 15) * 0.62 : 0), text, { a: 'middle', s: o.s || 15, c: o.tc || 'i', w: 600 }) : '');
  }
  // squiggles inside a bubble (the jargon you can't follow)
  const squig = (x, y, w, n = 2) => Array.from({ length: n }, (_, j) => { let d = `M${x} ${y + j * 14}`; for (let i = 1; i <= Math.floor(w / 10); i++) d += ` q5 ${i % 2 ? -6 : 6} 10 0`; return PA(d, 'd', { sw: 2 }); }).join('');
  // small objects
  const laptop = (x, y, o = {}) => R_(x - 46, y - 34, 92, 58, 's', 0.12, { rx: 5 }) + R_(x - 39, y - 28, 78, 44, 'ex', 0.12, { rx: 2, sw: 1.2 }) +
    PA(`M${x - 58} ${y + 30} H${x + 58} L${x + 50} ${y + 24} H${x - 50} Z`, 's', { fill: 's', fo: 0.3, sw: 2 });
  const bug = (x, y, c = 'r') => [-1, 1].map(sd => [-7, 0, 7].map(dy => line(x, y + dy, x + sd * 16, y + dy + (dy < 0 ? -5 : dy > 0 ? 5 : 0), c, { sw: 2 })).join('')).join('') +
    sol('ellipse', `cx="${x}" cy="${y + 2}" rx="10" ry="13"`, c, 0.4, 2) + sol('circle', `cx="${x}" cy="${y - 13}" r="6"`, c, 0.5, 2) +
    line(x - 3, y - 18, x - 8, y - 26, c, { sw: 1.8 }) + line(x + 3, y - 18, x + 8, y - 26, c, { sw: 1.8 });
  const gift = (x, y, c = 'g') => R_(x - 20, y - 8, 40, 30, c, 0.2) + R_(x - 24, y - 16, 48, 10, c, 0.3) + line(x, y - 16, x, y + 22, c, { sw: 3 }) +
    PA(`M${x} ${y - 16} Q${x - 16} ${y - 32} ${x - 12} ${y - 16} M${x} ${y - 16} Q${x + 16} ${y - 32} ${x + 12} ${y - 16}`, c, { sw: 2.5 });
  const sandwich = (x, y) => PA(`M${x - 28} ${y - 4} Q${x - 28} ${y - 22} ${x} ${y - 22} Q${x + 28} ${y - 22} ${x + 28} ${y - 4} Z`, 'nu', { fill: 'nu', fo: 0.3, sw: 2 }) +
    PA(`M${x - 30} ${y} q7.5 -6 15 0 q7.5 6 15 0 q7.5 -6 15 0 q7.5 6 15 0`, 'g', { sw: 3 }) + R_(x - 28, y + 3, 56, 5, 'r', 0.7, { rx: 2, sw: 0 }) +
    R_(x - 28, y + 10, 56, 10, 'nu', 0.3, { rx: 4, sw: 2 });
  const magnifier = (x, y, r = 24, c = 'a') => C_(x, y, r, c, 0.08, { sw: 3 }) + line(x + r * 0.72, y + r * 0.72, x + r * 1.6, y + r * 1.6, c, { sw: 6 });
  const thermo = (x, y, c = 'r') => R_(x - 6, y - 40, 12, 44, 'p', 0.1, { rx: 6, sw: 2 }) + R_(x - 2.5, y - 26, 5, 30, c, 0.9, { rx: 2, sw: 0 }) + C_(x, y + 10, 10, c, 0.7, { sw: 2 });
  const calendar = (x, y, txt, c = 'a') => R_(x - 36, y - 30, 72, 64, 'p', 0.06, { rx: 6 }) + R_(x - 36, y - 30, 72, 16, c, 0.4, { rx: 6, sw: 0 }) +
    line(x - 18, y - 36, x - 18, y - 24, 'p', { sw: 3 }) + line(x + 18, y - 36, x + 18, y - 24, 'p', { sw: 3 }) + t(x, y + 18, txt, { a: 'middle', s: 13, w: 800, c });
  const tortoise = (x, y, k = 1) => g(sol('path', 'd="M-34 6 Q-30 -26 0 -28 Q30 -26 34 6 Z"', 'g', 0.25) +
    PA('M-20 -4 L0 -16 L20 -4 M0 -16 V6', 'g', { sw: 1.8 }) + sol('ellipse', 'cx="44" cy="-2" rx="11" ry="8"', 'p', 0.25, 2) +
    [-24, -8, 10, 24].map(lx => sol('rect', `x="${lx - 4}" y="4" width="9" height="12" rx="3"`, 'p', 0.25, 2)).join('') + '<circle cx="48" cy="-4" r="1.8" fill="#c9ced6"/>', { x, y, k });
  const hare = (x, y, k = 1) => g(sol('path', 'd="M14 -22 Q8 -50 18 -52 Q24 -48 22 -22 M24 -22 Q24 -50 34 -50 Q38 -44 30 -20"', 'p', 0.2, 2) +
    sol('ellipse', 'cx="-4" cy="0" rx="28" ry="15"', 'p', 0.22) + sol('ellipse', 'cx="26" cy="-16" rx="13" ry="10"', 'p', 0.25) +
    PA('M-24 10 L-40 18 M-18 12 L-30 24 M12 10 L26 22 M6 12 L16 24', 'p', { sw: 2.5 }) + '<circle cx="31" cy="-18" r="1.8" fill="#c9ced6"/>' +
    PA('M-60 -8 H-44 M-64 2 H-40 M-58 12 H-46', 'd', { sw: 2 }), { x, y, k });
  const funnel = (x, y, w, h, c = 'pf') => PA(`M${x - w / 2} ${y} H${x + w / 2} L${x + w * 0.09} ${y + h * 0.7} V${y + h} H${x - w * 0.09} V${y + h * 0.7} Z`, c, { fill: c, fo: 0.12, sw: 2.5 });
  const fileTab = (x, y, label, c = 'pf') => PA(`M${x} ${y} h38 l14 14 v46 h-52 Z`, c, { fill: c, fo: 0.14, sw: 2 }) + PA(`M${x + 38} ${y} v14 h14`, c, { sw: 1.8 }) +
    t(x + 26, y + 78, label, { a: 'middle', s: 14, m: 1, c, w: 700 });
  const book = (x, y, w, h, label, c) => R_(x, y, w, h, c, 0.14, { rx: 4 }) + line(x + 10, y, x + 10, y + h, c, { sw: 2 }) + t(x + w / 2 + 5, y + h / 2 + 5, label, { a: 'middle', s: 14, c, w: 700 });
  // a small board (a green-edged PCB outline) with optional parts on it
  const pcb = (x, y, w, h, o = {}) => R_(x, y, w, h, 'g', o.fo != null ? o.fo : 0.06, { rx: 6, sw: 1.8 }) +
    (o.holes ? [[x + 8, y + 8], [x + w - 8, y + 8], [x + 8, y + h - 8], [x + w - 8, y + h - 8]].map(([a, b]) => C_(a, b, 3, 's', 0.4, { sw: 1 })).join('') : '') +
    (o.traces ? PA(`M${x + 14} ${y + h * 0.35} H${x + w * 0.45} V${y + h * 0.7} H${x + w - 14} M${x + 14} ${y + h * 0.7} H${x + w * 0.3} M${x + w * 0.6} ${y + h * 0.3} H${x + w - 14}`, 'cu', { sw: 2 }) : '') +
    (o.parts ? R_(x + w * 0.32, y + h * 0.22, w * 0.3, h * 0.42, 's', 0.35, { rx: 3, sw: 1.5 }) + R_(x + w * 0.72, y + h * 0.5, w * 0.14, h * 0.26, 's', 0.35, { rx: 2, sw: 1.2 }) +
      R_(x + w * 0.1, y + h * 0.55, w * 0.12, h * 0.22, 's', 0.35, { rx: 2, sw: 1.2 }) : '');
  // a hot glow (a warm processor)
  const glow = (x, y, r, c = 'r') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col(c)}" fill-opacity=".1"/><circle cx="${x}" cy="${y}" r="${r * 0.7}" fill="${col(c)}" fill-opacity=".12"/>`;
  // pie(x, y, r, slices [{ v, c }]) : a pie chart (fractions of 1)
  function pie(x, y, r, sl) {
    let a0 = -Math.PI / 2, s = '';
    for (const p of sl) {
      const a1 = a0 + p.v * 2 * Math.PI, big = p.v > 0.5 ? 1 : 0;
      s += `<path d="M${x} ${y} L${n1(x + r * Math.cos(a0))} ${n1(y + r * Math.sin(a0))} A${r} ${r} 0 ${big} 1 ${n1(x + r * Math.cos(a1))} ${n1(y + r * Math.sin(a1))} Z" fill="${col(p.c)}" fill-opacity="${p.fo || 0.45}" stroke="#16181d" stroke-width="2"/>`;
      a0 = a1;
    }
    return s;
  }
  // title band
  const titleCard = () => opaque(0, 0, 1000, 563) + t(500, 280, 'The Datasheet Is the API', { a: 'middle', s: 54, w: 800 }) +
    t(500, 322, 'Purpose-Built · video 4 of 11', { a: 'middle', s: 18, c: 'd' });

  /* ---------------- the schedule (a Gantt chart, redrawn without dates) ---------------- */
  // [label, owner, start week, end week, milestones on the bar]; owners: all, hw, sw, hs (HW + SW), hm (HW + MFG), ms (a milestone)
  const GR = [
    ['Requirements gathering', 'all', 0, 3], ['System design', 'all', 2, 6], ['Component selection', 'hw', 5, 9],
    ['Dev kit prototype(s) built', 'hw', 8, 11], ['Dev kit proto bring up', 'hs', 10, 13], ['Dev kit prototesting', 'sw', 12, 26],
    ['Schematic capture', 'hw', 12, 17], ['Schematic review', 'ms', 17], ['Kitting of components', 'hm', 17, 23],
    ['Boards in layout', 'hw', 17, 21], ['Fab and assembly', 'hw', 21, 25], ['Engineering prototype boards back', 'ms', 25],
    ['Board power testing', 'hw', 25, 26.5], ['Board bring up, peripherals working', 'hs', 26, 29], ['Software development', 'sw', 27, 40, [31, 35, 40]],
    ['Manufacturing software', 'sw', 36, 41], ['Manufacturing software complete', 'ms', 41], ['Production kick off', 'ms', 41.5],
    ['Production start', 'hm', 41.5, 44], ['Production prototype', 'ms', 43], ['Production release', 'ms', 45],
  ];
  const GX0 = 300, GX1 = 930, GY0 = 92, GRH = 17;
  const wk = w => n1(GX0 + w * (GX1 - GX0) / 45);
  const gy = i => GY0 + i * GRH;
  const diamond = (x, y, r = 6, c = 'a') => `<polygon points="${n1(x)},${n1(y - r)} ${n1(x + r)},${n1(y)} ${n1(x)},${n1(y + r)} ${n1(x - r)},${n1(y)}" fill="${col(c)}" stroke="${col(c)}" stroke-width="1.5"/>`;
  function gbar(i, o = {}) {
    const [lab, ow, a, b, ms] = GR[i], y = gy(i), dx = o.dx || 0;
    let s = o.nolab ? '' : t(GX0 - 10, y + 12, lab + (ow === 'ms' ? ' ◆' : ''), { a: 'end', s: 13, c: ow === 'ms' ? 'a' : 'p' });
    const x1 = wk(a + dx), x2 = b != null ? wk(b + dx) : 0, h = 12, yb = y + 2.5;
    const C = o.c;
    if (ow === 'ms') s += diamond(x1, y + 8.5, 6, C || 'a');
    else if (ow === 'all') s += R_(x1, yb, x2 - x1, h, C || 'p', 0.08, { rx: 3, sw: 1.6 });
    else if (ow === 'hw') s += R_(x1, yb, x2 - x1, h, C || 's', 0.55, { rx: 3, sw: 1.2 });
    else if (ow === 'sw') s += R_(x1, yb, x2 - x1, h, C || 'ex', 0.55, { rx: 3, sw: 1.2 });
    else if (ow === 'hs') s += R_(x1, yb, x2 - x1, h / 2, C || 's', 0.6, { rx: 1, sw: 0 }) + R_(x1, yb + h / 2, x2 - x1, h / 2, C || 'ex', 0.6, { rx: 1, sw: 0 }) + R_(x1, yb, x2 - x1, h, C || 'p', 0, { rx: 3, sw: 1 });
    else if (ow === 'hm') s += R_(x1, yb, x2 - x1, h / 2, C || 's', 0.6, { rx: 1, sw: 0 }) + R_(x1, yb + h / 2, x2 - x1, h / 2, C || 'd', 0.1, { rx: 1, sw: 1.2, dash: 1 });
    if (ms) s += ms.map(m => diamond(wk(m + dx), y + 8.5, 5, 'a')).join('');
    return s;
  }
  // dependency arrows: [from row, to row]
  const GDEP = [[2, 3], [3, 4], [6, 7], [7, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 18]];
  const gdep = ([i, j], c = 'd', o = {}) => {
    const A = GR[i], B = GR[j], xa = wk(A[3] != null ? A[3] : A[2]), xb = wk(B[2]);
    return arr(Math.min(xa, xb + 3), gy(i) + 15, xb, gy(j) + 3, c, { sw: o.sw || 1.4, h: 6 });
  };
  const gantt = (rows = GR.map((_, i) => i), o = {}) => rows.map(i => gbar(i, o)).join('');
  const glegend = (x, y) => [['all', 'All'], ['hw', 'HW'], ['sw', 'SW'], ['hs', 'HW + SW'], ['hm', 'HW + MFG'], ['ms', 'milestone']].map(([k, l], j) => {
    const xx = x + j * 110;
    const sw_ = k === 'ms' ? diamond(xx + 8, y - 5, 6) : k === 'all' ? R_(xx, y - 11, 22, 12, 'p', 0.08, { rx: 3, sw: 1.6 }) :
      k === 'hw' ? R_(xx, y - 11, 22, 12, 's', 0.55, { rx: 3, sw: 1.2 }) : k === 'sw' ? R_(xx, y - 11, 22, 12, 'ex', 0.55, { rx: 3, sw: 1.2 }) :
      k === 'hs' ? R_(xx, y - 11, 22, 6, 's', 0.6, { rx: 1, sw: 0 }) + R_(xx, y - 5, 22, 6, 'ex', 0.6, { rx: 1, sw: 0 }) :
      R_(xx, y - 11, 22, 6, 's', 0.6, { rx: 1, sw: 0 }) + R_(xx, y - 5, 22, 6, 'd', 0.1, { rx: 1, sw: 1.2, dash: 1 });
    return sw_ + t(xx + 30, y, l, { s: 13, c: 'd' });
  }).join('');

  /* ============ S0 · Cold open ============ */
  // the refresher board: a microcontroller with an LED and a button on the left, a sensor and a motor on the right
  const RB = { pins: { l: ['P1.0', 'P1.1', 'P1.2', 'P1.3'], r: ['P2.0', 'P2.1', 'P2.2', 'P2.3'] }, sub: 'microcontroller' };
  const RBX = 390, RBY = 286;
  const rbPin = (sd, i) => mcu.pin(RBX, RBY, RB, sd, i);
  add({ s: 0, ti: 'An embedded system', b: '4.1',
    tech: 'Refresher. The series board: mcu(390, 286) with four copper pins a side; an LED (vertical, to ground) on P1.0, a button on P1.3, a sensor icon on P2.0/P2.1, a motor on P2.3. Step 1: a teal bar "drivers" above the chip. Step 2: a blue module "your code (the application)" above that. Step 3: a gold bracket round the board and drivers, "this video", and the caption: an embedded system is a processor, its peripherals, and the software that drives them.',
    mo: ['The board: a microcontroller and its parts.', 'Drivers above it.', 'Your code on top.', 'This video: the bottom of the picture.'],
    vo: "Here's an embedded system. In the middle, a microcontroller, with copper pins down each side. Hanging off those pins are its peripherals: an LED, a button, a sensor and a motor. {s1} Above the hardware sits a layer of drivers: code whose job is to talk to those parts. {s2} And above that, your code, the application. {s3} Everything in this video is about the bottom of this picture, and how a software person gets to know it.",
    why: 'Refresher: the board, the drivers and the application, so the video stands alone.',
    svg: () => {
      const [l0x, l0y] = rbPin('l', 0), [l3x, l3y] = rbPin('l', 3), [r0x, r0y] = rbPin('r', 0), [r1x, r1y] = rbPin('r', 1), [r3x, r3y] = rbPin('r', 3);
      const LX = 190, BX = 300;
      return hd('An embedded system') +
        mcu(RBX, RBY, RB) +
        wire([[l0x, l0y], [LX, l0y], [LX, l0y + 30]]) + led(LX, l0y + 62, { v: 1, l: 'LED' }) + gnd(LX, l0y + 94) +
        wire([[l3x, l3y], [BX + 32, l3y]]) + button(BX, l3y) + t(BX, l3y + 30, 'button', { a: 'middle', s: 14, m: 1, c: 'p', w: 600 }) + wire([[BX - 32, l3y], [BX - 46, l3y], [BX - 46, l3y + 6]]) + gnd(BX - 46, l3y + 6) +
        wire([[r0x, r0y], [700, r0y]]) + wire([[r1x, r1y], [700, r1y]]) + sensor(730, r0y + 16, { k: 1.2 }) + t(772, r0y + 22, 'sensor', { s: 14, c: 'd', w: 600 }) +
        wire([[r3x, r3y], [692, r3y]]) + motor(720, r3y, { l: 'motor' }) +
        frag(1, box(RBX - 40, 200, 300, 40, 'pf', { fo: 0.2, rx: 6, l: 'drivers', ls: 16 }) + line(RBX + 110, 240, RBX + 110, 270, 'pf', { sw: 2 })) +
        frag(2, mod(RBX - 40, 116, 300, 60, 'your code', { c: 'app', sub: 'the application' }) + line(RBX + 110, 176, RBX + 110, 200, 'ex', { sw: 2 })) +
        frag(3, `<rect x="150" y="190" width="660" height="306" rx="14" fill="none" stroke="${col('a')}" stroke-width="2" stroke-dasharray="7 6"/>` +
          t(822, 214, 'this video', { s: 16, c: 'a', w: 700 }) +
          t(500, 528, 'An embedded system: a processor, its peripherals, and the software that drives them.', { a: 'middle', s: 17, c: 'p' }));
    } });

  add({ s: 0, ti: 'The board arrives', b: '4.1',
    tech: 'A desk line across the lower third. Left: a laptop with a blue code card motor_run(FULL_SPEED); (illustrative). Step 1: a fresh board (pcb with parts, a motor on a lead) slides onto the desk; the motor sits still, a gold "?" by it. Step 2: two flat icons, a software engineer (blue) and a hardware engineer (slate), speech bubbles "the hardware\'s broken" / "the software\'s broken". Step 3: both bubbles get a red ✗. Step 4: a quiet line types in: read the datasheet; start with one LED. Step 5: an LED on the board lights green, ✓. Step 6: the title band: The Datasheet Is the API · Purpose-Built · video 4 of 11.',
    mo: ['Your code is ready.', 'The board arrives; nothing moves.', 'Two opinions.', 'Both are guesses.', 'Read the datasheet; start with one LED.', 'The LED blinks.', 'The Datasheet Is the API · video 4 of 11.'],
    vo: "Your code is ready: motor run, full speed. {s1} The new board lands on your desk. You flash it, and nothing moves. {s2} Within the hour, there are two opinions. The software engineer says the hardware's broken. The hardware engineer says the software's broken. {s3} Neither of them knows. Both are guessing. {s4} The better move is quieter: read the datasheet, and start with one LED. {s5} One blink, and you know the board, the tools and your code all work, at least that far. Most of making a new board work is reading, and the rest is taking tiny steps. {s6} This video is about both.",
    why: 'The cold open: a stuck board, two blame bubbles, and the quiet way out; then the title.',
    svg: () => {
      const DY = 400;
      return hd('The board arrives') +
        line(40, DY, 960, DY, 's', { sw: 3 }) + t(44, DY + 24, 'your desk', { s: 13, c: 'd' }) +
        laptop(150, DY - 30) + cc(40, 266, ['motor_run(FULL_SPEED);'], { s: 16, gut: 'a', title: 'your code (illustrative)' }) +
        frag(1, pcb(380, DY - 70, 200, 66, { parts: 1, holes: 1 }) + wire([[580, DY - 30], [650, DY - 30]]) + motor(676, DY - 30, { r: 22 }) +
          t(730, DY - 50, '?', { s: 34, w: 800, c: 'a' }) + t(480, DY + 24, 'the new board', { a: 'middle', s: 13, c: 'd' })) +
        frag(2, person(380, 200, { c: 'ex', l: 'software' }) + person(820, 200, { c: 's', l: 'hardware' }) +
          bubble(150, 110, 190, 44, 'the hardware’s broken', 'ex', 352, 186) + bubble(560, 110, 190, 44, 'the software’s broken', 's', 792, 186)) +
        frag(3, cross(364, 140, 'r', 30) + cross(774, 140, 'r', 30) + R_(150, 110, 190, 44, 'r', 0, { rx: 12, sw: 2 }) + R_(560, 110, 190, 44, 'r', 0, { rx: 12, sw: 2 })) +
        frag(4, t(500, 476, 'read the datasheet; start with one LED.', { a: 'middle', s: 20, c: 'pf', w: 700 })) +
        frag(5, led(530, DY - 96, { on: 1, c: 'g', len: 44 }) + check(580, DY - 100, 'g', 28) + t(500, 512, 'One blink: board, tools and code all work, that far.', { a: 'middle', s: 15, c: 'g' })) +
        frag(6, titleCard());
    } });

  /* ============ S1 · The project flow ============ */
  const GSTEP = [[0, 1, 2, 3, 4, 5], [6, 7, 8, 9, 10, 11], [12, 13, 14], [15, 16, 17, 18, 19, 20]];
  const depsIn = rows => GDEP.filter(([i, j]) => rows.includes(j)).map(d => gdep(d)).join('');
  add({ s: 1, ti: 'The ideal project flow', b: '4.2',
    tech: 'A redrawn Gantt chart, no dates: 21 rows, labels right-aligned at x 290, bars from x 300 over about 45 weeks. Bars coloured by owner (legend at the foot): All = paper outline, HW = slate, SW = blue, HW + SW = slate over blue, HW + MFG = slate over a grey dashed half; milestones are gold diamonds. Rows build in four groups (steps 1–4), each with its dependency arrows: planning and dev kits; schematic to boards back; power testing, bring-up and software (alpha, beta, release diamonds); manufacturing software and production. Step 5: three rows held with gold boxes and labels: schematic review, boards back, bring-up.',
    mo: ['A schedule, one bar per activity.', 'Requirements, design, parts, dev kits.', 'Schematic to boards back.', 'Bring-up and software.', 'Manufacturing and production.', 'Three moments to remember.'],
    vo: "A product starts as an idea, or a need. Someone turns features, cost and time to market into a design, and then a schedule. Here's one, as a Gantt chart: one bar per activity, coloured by who does it. {s1} First, requirements, system design, choosing parts, and early prototypes on development kits. {s2} Then the hardware path: capture the schematic, review it, gather the parts, lay out the boards, fabricate and assemble them. {s3} The boards come back, get powered up, and bring-up begins: making each peripheral work. Software development runs on through an alpha, a beta and a release. {s4} Last, manufacturing software and production. {s5} Three moments to remember: the schematic review, the day the boards come back, and bring-up.",
    why: 'The whole project in one picture, so the viewer can see where embedded software sits in it.',
    svg: () => {
      const hold = (i, txt) => R_(GX0 - 254, gy(i), wk(GR[i][3] || GR[i][2]) - GX0 + 266, GRH, 'a', 0.1, { rx: 4, sw: 1.5 }) +
        t(wk(GR[i][3] || GR[i][2]) + 20, gy(i) + 13, txt, { s: 14, c: 'a', w: 700 });
      return hd('The ideal project flow') + t(40, 74, 'a schedule, redrawn without dates', { s: 14, c: 'd' }) +
        GSTEP.map((rows, k) => frag(k + 1, gantt(rows) + depsIn(rows))).join('') +
        line(GX0, gy(21) + 6, GX1, gy(21) + 6, 'k', { sw: 1.5 }) + t(GX1, gy(21) + 24, 'about ten months →', { a: 'end', s: 13, c: 'd' }) +
        glegend(GX0 - 250, 500) +
        frag(5, hold(7, '← schematic review') + hold(11, '← boards back') + hold(13, '← bring-up'));
    } });

  add({ s: 1, ti: 'Each step waits', b: '4.2',
    tech: 'The chart again, dimmed to 45 %. Step 1: a gold chain of arrows over it, along the main path: requirements → system design → component selection → schematic capture → review → layout → fab → boards back → power testing → bring-up → software development → manufacturing software → production. Step 2: a gold tag "waterfall: each step waits for the one before". Step 3: three grey dashed ghost rows slide in under the chart: mechanical engineering · server-side software · marketing launch. Step 4: the ghost rows fade; a gold bracket down the chart\'s left edge: "your slice: hardware + embedded software".',
    mo: ['The ideal flow.', 'A chain of dependencies.', 'Waterfall.', 'What the chart leaves out.', 'Your slice.'],
    vo: "This is the ideal flow. {s1} Follow the gold chain: requirements, design, parts, schematic, boards, bring-up, software, production. Each step waits for the one before it. {s2} A plan shaped like this is called waterfall. With hardware, much of it is forced on you: you can't bring up a board that hasn't been made. {s3} And this is only part of the project. A real product also has mechanical engineering, server-side software, a marketing launch. {s4} This is the slice with hardware and embedded software in it. Your slice.",
    why: 'Names the dependency chain and waterfall, and places the viewer in it.',
    svg: () => {
      const chain = [0, 1, 2, 6, 7, 9, 10, 11, 12, 13, 14, 15, 18];
      const pt = i => { const r = GR[i]; return [r[3] != null ? (wk(r[2]) + wk(r[3])) / 2 : wk(r[2]), gy(i) + 8.5]; };
      let ch = '';
      for (let k = 0; k + 1 < chain.length; k++) { const [x1, y1] = pt(chain[k]), [x2, y2] = pt(chain[k + 1]); ch += arr(x1, y1 + 4, x2, y2 - 4, 'a', { sw: 2.4, h: 8 }); }
      const ghost = ['Mechanical engineering', 'Server-side software', 'Marketing launch'];
      return hd('Each step waits for the one before') +
        g(gantt(), { op: 0.45 }) +
        frag(1, ch) +
        frag(2, pill(560, 120, 'waterfall: each step waits for the one before', 'a', { s: 15 })) +
        fragOut(4, frag(3, ghost.map((l, k) => t(GX0 - 10, 468 + k * 26, l, { a: 'end', s: 14, c: 'd', it: 1 }) +
          R_(wk(4 + k * 9), 456 + k * 26, wk(30) - wk(14), 14, 'd', 0.06, { rx: 3, sw: 1.4, dash: 1 })).join('') +
          t(GX1, 468, 'also part of the product: not on this chart', { a: 'end', s: 14, c: 'd' }))) +
        frag(4, PA(`M28 ${gy(0)} H18 V${gy(21)} H28`, 'a', { sw: 3 }) + t(40, 490, 'your slice:', { s: 18, c: 'a', w: 800 }) +
          t(40, 514, 'hardware + embedded software', { s: 16, c: 'a' }));
    } });

  add({ s: 1, ti: 'Pause: 12 weeks and 14 weeks', b: '4.2',
    tech: 'A week ruler 0–30 (x 120–860). A slate bar "boards: 12 weeks" (0–12) and a blue bar "software: 14 weeks" (0–14), both from week 0. Two gold tick marks wait on the ruler at 14 and 26 with "14?" and "26?". The question top left. ' + PAUSE + ' Step 2: the blue bar splits: a 10-week blue part stays parallel (dev kits, toolchain, tests) and a 4-week chunk slides right to start where the slate bar ends (12–16): "needs the real board". A gold end marker at 16, between the ticks; caption "say 4 of the 14 weeks need the board: 12 + 4 = 16 (an example)". Step 3: the takeaway line.',
    mo: ['Boards 12 weeks, software 14: when is it done?', 'Pause: 4 s.', 'Between: say 12 + 4 = 16.', 'Finding the dependencies is the point.'],
    vo: "Here's why you plan. Say the boards take twelve weeks to make, and the embedded software takes fourteen. Both start on day one. When is the project done? {s1} <gap 4> {s2} Not fourteen weeks: some of the software can't be finished without the real board. Hopefully not twenty-six, twelve plus fourteen, because most of it can be written in parallel, on dev kits. Say four of the fourteen weeks need the board. Then it lands at twelve plus four: sixteen. {s3} Where it really lands depends on the dependencies. Finding them is the point of planning.",
    why: 'Pause beat 1: predict the end date from two durations and a dependency.',
    svg: () => {
      const X0 = 120, X1 = 860, W = w => n1(X0 + w * (X1 - X0) / 30), RY = 420;
      let ruler = line(X0, RY, X1, RY, 'p', { sw: 2 });
      for (let w = 0; w <= 30; w += 2) ruler += line(W(w), RY, W(w), RY + (w % 10 ? 6 : 10), 'p', { sw: 1.5 }) + (w % 10 ? '' : t(W(w), RY + 28, String(w), { a: 'middle', s: 14, m: 1, c: 'd' }));
      ruler += t(X1 + 12, RY + 5, 'weeks', { s: 14, c: 'd' });
      const tick = (w, l) => line(W(w), 200, W(w), RY, 'a', { sw: 2, dash: 1 }) + t(W(w), 192, l, { a: 'middle', s: 18, m: 1, c: 'a', w: 700 });
      return hd('Your turn') + t(40, 100, 'Boards take 12 weeks. Software takes 14.', { s: 22, w: 700 }) + t(40, 132, 'When is the project done?', { s: 22, w: 700, c: 'a' }) +
        ringAt(1) + ruler + tick(14, '14?') + tick(26, '26?') +
        R_(W(0), 230, W(12) - W(0), 40, 's', 0.5, { rx: 5 }) + t(W(0) + 12, 256, 'boards: 12 weeks', { s: 16, w: 700, c: 'i' }) +
        fragOut(2, R_(W(0), 300, W(14) - W(0), 40, 'ex', 0.5, { rx: 5 }) + t(W(0) + 12, 326, 'software: 14 weeks', { s: 16, w: 700, c: 'i' })) +
        frag(2, R_(W(0), 300, W(10) - W(0), 40, 'ex', 0.5, { rx: 5 }) + t(W(0) + 12, 326, 'dev kits, toolchain, tests', { s: 15, w: 700, c: 'i' }) +
          R_(W(12), 300, W(16) - W(12), 40, 'ex', 0.7, { rx: 5, sw: 2.5 }) + arr(W(12), 270, W(12) + 2, 298, 'p', { sw: 2, h: 7 }) +
          t(W(16) + 12, 318, 'needs the real board', { s: 15, c: 'ex', w: 700 }) +
          line(W(16), 290, W(16), RY, 'g', { sw: 3 }) + t(W(16), 460, 'done: 16', { a: 'middle', s: 18, w: 800, c: 'g' }) +
          t(40, 494, 'say 4 of the 14 weeks need the board: 12 + 4 = 16 (an example)', { s: 15, c: 'd' })) +
        frag(3, t(40, 528, 'Somewhere between 14 and 26: finding the dependencies is the point of planning.', { s: 18, w: 700, c: 'a' }));
    } });

  add({ s: 1, ti: 'What a schedule tells you', b: '4.2',
    tech: 'The chart again, full strength, with the legend. Step 1: a gold highlighter over the overlapping rows (dev-kit testing, schematic, kitting, layout: weeks 12–26), "what can overlap". Step 2: a vertical gold band over weeks 25–30, "who you need when: HW and SW together". Step 3: a gold highlighter over kitting and fab, "when cash is spent". Step 4: the red reality pass: fab and boards-back redrawn red-dashed 3 weeks later with a red "fix" patch; the software-development bar outlined red and squeezed into its last weeks, "squeezed". Step 5: a grey corner note: "Agile? Fine: the hardware still has its own schedule."',
    mo: ['The schedule.', 'What can overlap.', 'Who you need, when.', 'When cash is spent.', 'Reality: slips, fixes, a squeeze.', 'Agile still has a hardware schedule.'],
    vo: "A schedule tells you more than a ship date. {s1} It shows what can run in parallel: dev-kit testing, the schematic, kitting and layout all overlap. {s2} It shows who you need, and when: around bring-up, hardware and software are both on the hook. {s3} And it shows when the money goes out: on parts, and on making boards. {s4} Then reality. Bars slip, a board needs a fix, and the embedded software, last in line, gets squeezed by every delay before it. So start early, on dev kits, and have your bring-up tests ready before the boards arrive. {s5} Agile is fine too. The hardware still has its own schedule.",
    why: 'What planning buys you, and why embedded software has to start before the hardware exists.',
    svg: () => {
      const hlr = (r0, r1, w0, w1) => R_(wk(w0), gy(r0) - 1, wk(w1) - wk(w0), (r1 - r0 + 1) * GRH + 2, 'a', 0.16, { rx: 4, sw: 1.5 });
      return hd('What a schedule tells you') + gantt() + glegend(GX0 - 250, 500) + line(GX0, gy(21) + 6, GX1, gy(21) + 6, 'k', { sw: 1.5 }) +
        frag(1, hlr(5, 9, 12, 26) + t(wk(30) + 10, gy(6) + 6, '← what can overlap', { s: 15, c: 'a', w: 700 })) +
        frag(2, R_(wk(25), GY0 - 4, wk(30) - wk(25), 21 * GRH + 8, 'a', 0.1, { rx: 4, sw: 1.5, dash: 1 }) + t(wk(30) + 10, gy(2) + 6, 'who you need when:', { s: 15, c: 'a', w: 700 }) +
          t(wk(30) + 10, gy(3) + 8, 'HW and SW together', { s: 14, c: 'a' })) +
        frag(3, hlr(8, 8, 16.5, 23.5) + hlr(10, 10, 20.5, 25.5) + t(wk(30) + 10, gy(9) + 6, '← when cash is spent', { s: 15, c: 'a', w: 700 }) +
          t(wk(30) + 10, gy(10) + 8, 'parts and fab', { s: 14, c: 'a' })) +
        frag(4, gbar(10, { dx: 3, c: 'r', nolab: 1 }) + gbar(11, { dx: 3, c: 'r', nolab: 1 }) + R_(wk(24), gy(10) - 2, 26, 18, 'r', 0.35, { rx: 3, sw: 1.5 }) +
          t(wk(24) + 13, gy(10) + 12, 'fix', { a: 'middle', s: 13, w: 800, c: 'i' }) +
          R_(wk(31), gy(14) + 1, wk(40) - wk(31), 15, 'r', 0, { rx: 3, sw: 2.5 }) + t(wk(40) + 10, gy(14) + 13, 'squeezed', { s: 14, c: 'r', w: 700 }) +
          arr(wk(27), gy(14) + 8, wk(30.6), gy(14) + 8, 'r', { sw: 2, h: 7 })) +
        frag(5, note(700, 482, 274, 56, 'Agile? Fine: the hardware still\nhas its own schedule.', 'd', { s: 14 }));
    } });

  /* ============ S2 · From datasheets to a board ============ */
  add({ s: 2, ti: 'Two teams, one timeline', b: '4.3',
    tech: 'Two lanes. Top, slate, "hardware team": a stack of datasheets at the left; step 1: three parts (ics) picked out with arrows, "+ reference designs"; step 2: a schematic draws itself (an MCU symbol wired to a resistor, an LED and a sensor chip) on a sheet; step 3: four tags under the parts: function · price · size · temperature range. Bottom, blue, "software team": step 4: a dev kit (a small board with its own MCU and copper pins); steps 5–8: four blue items tick on in turn: toolchain (compiler, debugger) · debug output · try the peripherals · algorithm sandbox.',
    mo: ['Two lanes.', 'Datasheets in, parts picked.', 'A schematic.', 'Where the time goes.', 'A dev kit.', 'Toolchain.', 'Debug output.', 'Try the peripherals.', 'An algorithm sandbox.'],
    vo: "Meanwhile, two teams work side by side. {s1} The hardware team reads datasheets and reference designs to choose the parts, ideally with you in the room. Dev kits get bought for the riskiest parts: usually the processor, and the least understood peripherals. {s2} Then they draw the schematic. It looks like weeks on one drawing, {s3} but most of that time is hunting for parts with the right function, price, size and temperature range. {s4} You're not idle either. On the dev kits, the software team {s5} sets up a compiler and debugger, {s6} builds a way to get debug output, {s7} tries out the peripherals, {s8} and maybe a sandbox for algorithms.",
    why: 'What both teams do before any board exists.',
    svg: () => {
      const items = ['toolchain: compiler, debugger', 'debug output', 'try the peripherals', 'algorithm sandbox'];
      let stack = ''; for (let k = 0; k < 4; k++) stack += sheet(60 + k * 8, 120 + k * 8, 92, 118, { lines: 8, ly: 30, title: k === 3 ? 'datasheet' : '', ts: 13 });
      return hd('Two teams, one timeline') +
        box(24, 78, 952, 222, 's', { fo: 0.04, rx: 12, sw: 1.5 }) + t(40, 104, 'hardware team', { s: 16, c: 's', w: 800 }) +
        box(24, 312, 952, 228, 'ex', { fo: 0.04, rx: 12, sw: 1.5 }) + t(40, 338, 'software team', { s: 16, c: 'ex', w: 800 }) +
        stack +
        frag(1, [0, 1, 2].map(k => arr(166, 170, 222, 128 + k * 46, 'd', { sw: 1.8, h: 7 }) + ic(234, 112 + k * 46, 80, 32, ['MCU', 'sensor', 'flash'][k], { pins: { l: 2, r: 2 }, pitch: 12, len: 8, ls: 13 })).join('') +
          t(206, 266, '+ reference designs', { s: 13, c: 'd' })) +
        frag(2, sheet(450, 100, 400, 140, { title: 'schematic', tc: 's' }) +
          mcu(490, 132, { pins: { r: 3 }, w: 90, h: 84, l: 'MCU', ls: 15, pitch: 24, len: 12 }) +
          wire([[592, 150], [626, 150]]) + res(658, 150) + wire([[690, 150], [714, 150]]) + led(746, 150) + wire([[778, 150], [800, 150], [800, 164]]) + gnd(800, 164) +
          wire([[592, 198], [680, 198]]) + ic(692, 184, 80, 28, 'sensor', { pins: { l: 1 }, ls: 13, len: 12 })) +
        frag(3, ['function', 'price', 'size', 'temperature range'].map((l, k) => pill([346, 446, 528, 598][k], 256, l, 'p', { s: 13, h: 26 })).join('') +
          t(760, 274, '← where the weeks go', { s: 14, c: 'd' })) +
        frag(4, pcb(60, 360, 230, 160, { holes: 1, fo: 0.05 }) + mcu(118, 396, { pins: { l: 3, r: 3, b: 4 }, w: 114, h: 82, l: 'MCU', ls: 15, pitch: 22, len: 10 }) +
          t(175, 534, 'a dev kit', { a: 'middle', s: 14, c: 'd' })) +
        items.map((l, k) => frag(5 + k, box(360, 352 + k * 44, 360, 36, 'ex', { fo: 0.12, rx: 8 }) + t(380, 376 + k * 44, l, { s: 16, c: 'ex', w: 700 }) + check(696, 378 + k * 44, 'g', 20))).join('');
    } });

  add({ s: 2, ti: 'What you take from the schematic', b: '4.3',
    tech: 'Left: the schematic as a PDF page (sheet with a red "PDF" tag), "from the CAD package, at checkpoints". Step 1: a gold magnifier lands on the processor symbol in it. Step 2: a two-column table unrolls from it, the I/O map: pin · what\'s connected; rows PA5 · status LED, PB6 · sensor clock, … (captioned "example rows"). Step 3: it folds into a teal io_map.h tab beside a short card with the two rows as #defines, captioned "example". Step 4: a takeaway banner.',
    mo: ['The schematic arrives as a PDF.', 'Zoom in on the processor.', 'The I/O map.', 'Make it a header file.', 'One place for pin assignments.'],
    vo: "The schematic lives in an expensive CAD package, so you'll usually get a PDF at checkpoints. Review it all. {s1} But what matters most to you is the processor's view of the world: what's on every pin. {s2} Many hardware engineers hand that over as an I-O map, one line per pin. These two rows are just an example. {s3} Turn the I-O map into a header file. {s4} Then the pin assignments live in one place, and when the next board moves a pin, you change one line.",
    why: 'The I/O map: the one part of the schematic every firmware engineer needs.',
    svg: () => {
      const rows = [['pin', 'what’s connected'], ['PA5', 'status LED'], ['PB6', 'sensor clock'], ['…', '…']];
      return hd('What you take from the schematic') +
        sheet(50, 100, 230, 300, { title: 'schematic.pdf', tc: 'p' }) + pill(196, 112, 'PDF', 'r', { s: 13, h: 24 }) +
        mcu(90, 160, { pins: { l: 3, r: 3 }, w: 90, h: 100, l: 'MCU', ls: 14, pitch: 26, len: 10 }) +
        PA('M196 186 H240 V170 M196 212 H250 M196 238 H230 V290 M74 186 H64 V330 H200', 'cu', { sw: 2 }) + res(220, 330, { len: 40 }) + ic(100, 300, 60, 30, '', { pins: { r: 1 }, len: 8 }) +
        t(50, 426, 'from the CAD package,', { s: 14, c: 'd' }) + t(50, 446, 'at checkpoints', { s: 14, c: 'd' }) +
        frag(1, magnifier(136, 208, 50)) +
        frag(2, arr(232, 260, 316, 196, 'a', { sw: 2.5 }) +
          box(320, 120, 300, 4 * 40, 'p', { fo: 0.04, rx: 8, sw: 1.5 }) +
          rows.map((r, k) => (k ? line(330, 120 + k * 40, 610, 120 + k * 40, 'k', { sw: 1 }) : R_(320, 120, 300, 40, 'p', 0.1, { rx: 8, sw: 0 })) +
            t(340, 146 + k * 40, r[0], { s: k ? 17 : 14, m: k ? 1 : 0, c: k ? 'cu' : 'd', w: 700 }) + t(430, 146 + k * 40, r[1], { s: k ? 17 : 14, c: k ? 'p' : 'd', w: k ? 600 : 700 })).join('') +
          t(320, 306, 'the I/O map', { s: 18, w: 800, c: 'a' }) + t(320, 328, 'example rows', { s: 14, c: 'd', it: 1 })) +
        frag(3, arr(626, 200, 666, 200, 'pf', { sw: 2.5 }) + fileTab(676, 150, 'io_map.h') +
          cc(560, 352, ['// io_map.h  (example)', '#define STATUS_LED_PIN   PA5', '#define SENSOR_CLK_PIN   PB6'], { s: 16, gut: ' ii', bc: 'pf' })) +
        frag(4, banner('The processor’s view of the world, in one header: when a pin moves, one line changes.', { y: 494, c: 'pf', label: 'I/O map' }));
    } });

  const ST7 = [84, 222, 360, 498, 636, 774, 912];
  add({ s: 2, ti: 'From drawing to desk', b: '4.3',
    tech: 'A conveyor belt across the frame (y 330, rollers). Seven stations, each a slate icon over its name and a one-line caption, one per step: schematic (connections) → BOM (exact parts; a list, each line with a teal datasheet link) → layout (copper traces on a green board outline) → fab (a bare PCB) → kitting (a tray of bins; one bin red, "long lead time", and a red stall bar on the belt) → assembly (parts on the board) → PCBA (the finished board, gold outline, "on your desk").',
    mo: ['The belt.', 'Schematic: connections.', 'BOM: exact parts.', 'Layout: copper.', 'Fab: the bare board.', 'Kitting: one long-lead part stalls it.', 'Assembly.', 'PCBA: the board you hold.'],
    vo: "Then the drawing becomes a board, one station at a time. {s1} The schematic says how things connect, not exactly which parts. {s2} The bill of materials, the B-O-M, says exactly which parts, usually with a datasheet link for each. {s3} Layout, often a different specialist, turns the schematic into copper traces. {s4} Fab makes the printed circuit board, the P-C-B. {s5} Kitting gathers every part on the B-O-M. One part with a long lead time, and everything waits. {s6} Assembly puts the parts on the board, {s7} and you get a P-C-B-A, a printed circuit board assembly: the board you'll actually hold.",
    why: 'The words for each stage between a schematic and the board on your desk.',
    svg: () => {
      const BY = 230, IY = 138;
      let belt = line(30, BY, 970, BY, 's', { sw: 4 }) + line(30, BY + 14, 970, BY + 14, 's', { sw: 2, op: 0.5 });
      for (let x = 50; x < 970; x += 60) belt += C_(x, BY + 7, 5, 's', 0.3, { sw: 1.5 });
      const name = (i, n, c1, c2) => t(ST7[i], BY + 46, n, { a: 'middle', s: 16, w: 800, c: i === 6 ? 'a' : 'p' }) + t(ST7[i], BY + 68, c1, { a: 'middle', s: 13, c: 'd' }) + (c2 ? t(ST7[i], BY + 86, c2, { a: 'middle', s: 13, c: 'd' }) : '');
      const arrow = i => i ? arr(ST7[i - 1] + 58, IY + 40, ST7[i] - 58, IY + 40, 'd', { sw: 1.8, h: 7 }) : '';
      const st = [
        sheet(ST7[0] - 44, IY - 10, 88, 100, { title: '' }) + PA(`M${ST7[0] - 30} ${IY + 20} H${ST7[0] - 4} V${IY + 60} H${ST7[0] + 30} M${ST7[0] - 30} ${IY + 46} H${ST7[0] + 14}`, 'cu', { sw: 2 }) + res(ST7[0] + 6, IY + 20, { len: 36 }),
        sheet(ST7[1] - 44, IY - 10, 88, 100) + [0, 1, 2, 3, 4].map(k => line(ST7[1] - 32, IY + 10 + k * 16, ST7[1] + 8, IY + 10 + k * 16, 'p', { sw: 2, op: 0.6 }) + R_(ST7[1] + 16, IY + 5 + k * 16, 16, 10, 'pf', 0.4, { rx: 2, sw: 1 })).join(''),
        pcb(ST7[2] - 50, IY, 100, 80, { traces: 1 }),
        pcb(ST7[3] - 50, IY, 100, 80, { holes: 1, fo: 0.18 }),
        R_(ST7[4] - 52, IY + 20, 104, 60, 's', 0.1, { rx: 6 }) + [0, 1, 2, 3].map(k => R_(ST7[4] - 46 + k * 24, IY + 30, 20, 40, k === 2 ? 'r' : 's', k === 2 ? 0.3 : 0.2, { rx: 3, sw: k === 2 ? 2.5 : 1.5 })).join('') +
          t(ST7[4], IY + 6, 'long lead time', { a: 'middle', s: 13, c: 'r', w: 700 }) + R_(ST7[4] - 70, BY - 8, 30, 30, 'r', 0.25, { rx: 4 }) + t(ST7[4] - 55, BY + 12, '‖', { a: 'middle', s: 18, c: 'r', w: 800 }),
        pcb(ST7[5] - 50, IY, 100, 80, { parts: 1, traces: 1 }),
        R_(ST7[6] - 56, IY - 6, 112, 92, 'a', 0.05, { rx: 8, sw: 2 }) + pcb(ST7[6] - 48, IY + 2, 96, 76, { parts: 1, traces: 1, holes: 1 }),
      ];
      const nm = [['schematic', 'connections'], ['BOM', 'exact parts,', 'datasheet links'], ['layout', 'copper traces'], ['fab', 'the bare PCB'], ['kitting', 'gather the parts'], ['assembly', 'parts on'], ['PCBA', 'on your desk']];
      return hd('From drawing to desk') + belt +
        st.map((s, i) => frag(i + 1, arrow(i) + s + name(i, ...nm[i]))).join('') +
        frag(7, arr(ST7[6], BY + 96, 560, 380, 'a', { sw: 2.5 }) + line(220, 500, 780, 500, 's', { sw: 3 }) + t(224, 522, 'your desk', { s: 13, c: 'd' }) +
          pcb(400, 386, 200, 110, { parts: 1, traces: 1, holes: 1 }) + wire([[600, 440], [650, 440]]) + led(682, 440, { len: 64 }) +
          t(500, 548, 'PCBA (or PCA): printed circuit board assembly, the board you’ll actually hold.', { a: 'middle', s: 17, c: 'a' }));
    } });

  const TESTS = ['LED', 'button', 'flash', 'sensor', 'motor'];
  add({ s: 2, ti: 'Your job while the belt runs', b: '4.3',
    tech: 'Left, the blue lane: a list card "hardware tests". Step 1: five test rows write in: LED · button · flash · sensor · motor. Step 2: a flat hardware-engineer icon (slate) points at sensor and motor, "riskiest". Step 3: the list reorders: sensor and motor jump to the top in gold, "write these first, on a dev kit if you can". Right: step 4: the finished PCBA with a power plug and a slate check, "power OK (hardware engineer)". Step 5: an arrow hands it to the blue lane: "your turn: bring-up starts".',
    mo: ['While the boards are made…', 'A test per part.', 'Which are riskiest?', 'Riskiest first.', 'Power checked first.', 'Bring-up starts.'],
    vo: "Your job while the belt runs: write the tests that will bring the boards up. {s1} One per part: LED, button, flash, sensor, motor. {s2} Ask your electrical engineer which parts are riskiest. {s3} Write those tests first, on a dev kit if you can. {s4} When boards come back, the hardware engineer powers one up first, to check for power problems. {s5} Then you get a board, and bring-up starts.",
    why: 'The software team\'s main job during layout and fab: hardware tests, riskiest first.',
    svg: () => {
      const row = (k, l, y, c = 'ex') => box(70, y, 300, 38, c, { fo: 0.1, rx: 8 }) + t(90, y + 25, 'test_' + l, { s: 16, m: 1, c: c === 'a' ? 'a' : 'p', w: 600 });
      const order = ['sensor', 'motor', 'LED', 'button', 'flash'];
      return hd('Your job while the belt runs') +
        box(40, 84, 370, 330, 'ex', { fo: 0.04, rx: 12, sw: 1.5 }) + t(60, 112, 'hardware tests', { s: 17, c: 'ex', w: 800 }) +
        fragOut(3, frag(1, TESTS.map((l, k) => row(k, l, 130 + k * 52)).join(''))) +
        frag(2, person(500, 260, { c: 's', l: 'electrical engineer' }) + arr(470, 250, 376, 300, 's', { sw: 2.2 }) + arr(470, 262, 376, 352, 's', { sw: 2.2 }) +
          t(500, 200, 'riskiest?', { a: 'middle', s: 16, c: 's', w: 700 })) +
        frag(3, order.map((l, k) => row(k, l, 130 + k * 52, k < 2 ? 'a' : 'ex')).join('') +
          t(60, 440, 'riskiest first, on a dev kit if you can', { s: 16, c: 'a', w: 700 })) +
        frag(4, pcb(640, 150, 200, 130, { parts: 1, traces: 1, holes: 1 }) + wire([[840, 215], [880, 215], [880, 300]]) + R_(866, 300, 28, 34, 's', 0.3, { rx: 4 }) +
          t(880, 354, 'power', { a: 'middle', s: 13, c: 'd' }) + check(660, 312, 's', 24) + t(680, 312, 'power OK', { s: 16, c: 's', w: 700 }) + t(680, 332, '(hardware engineer)', { s: 14, c: 's' })) +
        frag(5, arr(700, 350, 420, 440, 'ex', { sw: 3 }) + t(560, 470, 'your turn: bring-up starts', { s: 20, c: 'ex', w: 800 }));
    } });

  /* ============ S3 · Board bring-up ============ */
  add({ s: 3, ti: 'Two ways bring-up goes', b: '4.4',
    tech: 'Top: two panels, the same desk: a software icon (blue) and a hardware icon (slate) either side of the board. Step 1, left: question marks between them that turn into green ✓s. Step 2, right: red jagged bubbles; caption under both "same board, same bugs". Bottom: step 3: a blue loop edit → compile → run, "many times a day", beside a slate line design → fab → wait weeks, "a few times per project". Step 4: a sticky note "ask for help finding your problem". Step 5: a red bug on a small board turns into a green gift box "found early"; a sandwich "lunches help".',
    mo: ['The same board, two teams.', 'Learning from each other.', 'Or a shouting match.', 'Why the board has bugs.', 'Ask for help finding your problem.', 'A bug found early is a gift.'],
    vo: "Bring-up can go two ways. {s1} A good week of learning from someone who thinks differently. {s2} Or a shouting match. Same board, same bugs. That part is up to you. {s3} And the board will have bugs. You recompile a hundred times a day; a board gets made a few times per project, weeks per try. The sillier the mistake, the longer it takes to find. Think of the longest you ever spent on a typo. {s4} So ask for help finding your problem. Put it exactly that way. {s5} A bug found now is a gift: no customer ever sees it. And if your hardware engineer sits far away, lunches help.",
    why: 'Bring-up is a team sport, and the board is allowed to be wrong.',
    svg: () => {
      const scene = x => person(x + 60, 180, { c: 'ex', l: 'software' }) + person(x + 380, 180, { c: 's', l: 'hardware' }) + pcb(x + 170, 160, 100, 56, { parts: 1 });
      const loop = (x, y) => C_(x, y, 46, 'ex', 0.05, { sw: 2.5 }) + arr(x + 30, y - 35, x + 44, y - 12, 'ex', { sw: 2.5 }) +
        t(x, y - 54, 'edit', { a: 'middle', s: 14, c: 'ex', w: 700 }) + t(x + 54, y + 34, 'compile', { s: 14, c: 'ex', w: 700 }) + t(x - 54, y + 34, 'run', { a: 'end', s: 14, c: 'ex', w: 700 });
      return hd('Two ways bring-up goes') +
        box(40, 82, 440, 170, 'k', { fo: 0.02, rx: 12, sw: 1.5 }) + box(520, 82, 440, 170, 'k', { fo: 0.02, rx: 12, sw: 1.5 }) + scene(40) + scene(520) +
        fragOut(1, t(260, 128, '?   ?   ?', { a: 'middle', s: 22, c: 'a', w: 800 })) + frag(1, t(260, 130, '✓   ✓   ✓', { a: 'middle', s: 22, c: 'g', w: 800 })) +
        frag(2, bubble(600, 96, 96, 34, '', 'r', 590, 150, { jag: 1 }) + t(648, 118, '!!', { a: 'middle', s: 18, c: 'r', w: 800 }) +
          bubble(800, 96, 96, 34, '', 'r', 890, 150, { jag: 1 }) + t(848, 118, '#!?', { a: 'middle', s: 18, c: 'r', w: 800 }) +
          t(500, 280, 'same board, same bugs', { a: 'middle', s: 17, c: 'p', w: 700 })) +
        frag(3, loop(120, 400) + t(120, 500, 'a hundred times a day', { a: 'middle', s: 14, c: 'd' }) +
          [['design', 260], ['fab', 356], ['wait weeks', 440]].map(([l, x]) => t(x, 404, l, { s: 15, c: 's', w: 700 })).join('') +
          arr(314, 398, 348, 398, 's', { sw: 2, h: 7 }) + arr(386, 398, 432, 398, 's', { sw: 2, h: 7 }) + t(260, 436, 'a few times per project', { s: 14, c: 'd' }) +
          t(260, 476, 'the sillier the mistake,', { s: 15, c: 'p' }) + t(260, 496, 'the longer it takes to find', { s: 15, c: 'p' })) +
        frag(4, note(540, 316, 230, 74, 'ask for help finding\nyour problem', 'a', { s: 16 })) +
        frag(5, pcb(540, 420, 110, 70, { parts: 1 }) + bug(596, 455) + arr(664, 455, 714, 455, 'g', { sw: 2.5 }) + gift(752, 450) +
          t(752, 500, 'found early', { a: 'middle', s: 14, c: 'g', w: 700 }) + sandwich(890, 440) + t(890, 482, 'lunches help', { a: 'middle', s: 14, c: 'd' }));
    } });

  const SBX = 300, SBY = 300, SB = { pins: { r: ['P1.0', 'P1.1', 'P1.2', 'P1.3'] }, sub: 'the new board' };
  add({ s: 3, ti: 'The smallest step', b: '4.4',
    tech: 'Bottom left: the board, mcu(300, 300) with an LED on P1.0 (to ground) and a motor on P1.3. Top left: a big blue card motor_controller_run(); (illustrative). Step 1: it is struck through in red. Step 2: a lilac three-line card in its place: LED pin on · wait · LED pin off (pseudo-code); a small scope (top right of the board area) shows one gold pulse on CH1 "LED pin". Step 3: the LED lights green; its wire turns gold; ✓ "power, clock, tools, debugger, one pin". Step 4: a tiny gold pulse on CH2 "motor pin" and a spin arrow on the motor: "twitch".',
    mo: ['The fancy first try.', 'Not that.', 'One pin on, wait, off.', 'The LED blinks.', 'Then make the motor twitch.'],
    vo: "The first rule of bring-up is size. {s1} Don't start with the fancy motor controller. If the motor doesn't move, you've learned almost nothing. {s2} Start with the smallest thing the board can do: turn one pin on, wait, turn it off. {s3} If the LED blinks, the power, the clock, the toolchain, the debugger and that pin all work. A lot of proof from three lines. {s4} Then do the least you can to make the motor move. Not run. Just twitch.",
    why: 'Bring-up starts with the lowest level and the smallest step.',
    svg: () => {
      const [p0x, p0y] = mcu.pin(SBX, SBY, SB, 'r', 0), [p3x, p3y] = mcu.pin(SBX, SBY, SB, 'r', 3);
      const SX = 610, SY = 104, SW = 330, SH = 160;
      const ledw = c => wire([[p0x, p0y], [568, p0y]], { c });
      return hd('The smallest step') +
        cc(40, 100, ['motor_controller_run();'], { s: 18, gut: 'a', title: 'the fancy first try (illustrative)' }) +
        mcu(SBX, SBY, SB) + ledw() + led(600, p0y, { l: 'LED' }) + wire([[632, p0y], [660, p0y], [660, p0y + 20]]) + gnd(660, p0y + 20) +
        wire([[p3x, p3y], [598, p3y]]) + motor(624, p3y, { l: 'motor' }) +
        scope(SX, SY, SW, SH, { t: '100 ms/div', nx: 8, ny: 4 }) + t(SX + 8, SY + 18, 'CH1 LED pin', { s: 13, m: 1, c: 'a', w: 700 }) + t(SX + 8, SY + 100, 'CH2 motor pin', { s: 13, m: 1, c: 'a', w: 700 }) +
        frag(1, line(36, 128, 316, 128, 'r', { sw: 4 }) + cross(340, 136, 'r', 30)) +
        frag(2, code(40, 170, ['LED pin on', 'wait', 'LED pin off'], 'sp', { s: 17, title: 'the smallest step (pseudo-code)' }) +
          wave(SX + 20, SY + 30, SW - 40, 40, [[0, 0], [0.25, 1], [0.6, 0]])) +
        frag(3, ledw('a') + led(600, p0y, { on: 1, c: 'g', l: 'LED' }) + check(700, p0y + 6, 'g', 26) +
          t(40, 330, 'it blinks: power, clock, toolchain,', { s: 15, c: 'g' }) + t(40, 352, 'debugger and one pin all work', { s: 15, c: 'g' })) +
        frag(4, wave(SX + 20, SY + 110, SW - 40, 34, [[0, 0], [0.5, 1], [0.56, 0]]) + motor(624, p3y, { dir: 1 }) + t(700, p3y + 6, 'twitch', { s: 16, c: 'a', w: 700 }));
    } });

  add({ s: 3, ti: 'Three rules for bring-up', b: '4.4',
    tech: 'Left: three rule cards stack in, one per step: 1 · each part testable alone · 2 · lowest level, smallest steps · 3 · tests that run without you. Right, on step 3: the laptop leaves the desk; a second flat icon runs the same test and gets the same red FAIL: "reproducible". Step 4: the test cards slide forward along a time arrow: this board → next board revision → factory line, a row of four small boards each with a green ✓ ("manufacturing tests"). Step 5: the bridge line: which tests? Know the parts: read the datasheets.',
    mo: ['Three rules.', '1 · each part testable alone.', '2 · lowest level, smallest steps.', '3 · tests that run without you.', 'They stick around: next board, the factory.', 'Which tests? Read the datasheets.'],
    vo: "Bring-up has three rules. {s1} One: make each part testable on its own, even if that means a separate test project sharing the same modules. {s2} Two: start with the lowest level, and the smallest steps. {s3} Three: make the tests run without you. If someone else can reproduce a failure, it can be fixed, sometimes before anyone's sure of the cause. {s4} And these tests stick around: for the next board revision, and often on the factory line, as manufacturing tests. {s5} Which tests to write depends on knowing the parts in depth. Which means reading datasheets.",
    why: 'The three rules, and the bridge to datasheets.',
    svg: () => {
      const rule = (k, n, l) => box(40, 92 + k * 76, 420, 62, k === 2 ? 'a' : 'cu', { fo: 0.08, rx: 10 }) + t(64, 131 + k * 76, n, { s: 26, w: 800, c: k === 2 ? 'a' : 'cu' }) + t(104, 130 + k * 76, l, { s: 19, w: 700 });
      return hd('Three rules for bring-up') +
        frag(1, rule(0, '1', 'each part testable alone')) + frag(2, rule(1, '2', 'lowest level, smallest steps')) +
        frag(3, rule(2, '3', 'tests that run without you') +
          person(560, 160, { c: 'ex', l: 'you' }) + pcb(620, 150, 90, 50, { parts: 1 }) + verdict(740, 182, 'FAIL') +
          person(560, 290, { c: 'p', l: 'someone else' }) + pcb(620, 280, 90, 50, { parts: 1 }) + verdict(740, 312, 'FAIL') +
          t(816, 250, 'reproducible', { s: 18, c: 'a', w: 800 }) + t(816, 272, 'same failure,', { s: 14, c: 'd' }) + t(816, 290, 'without you', { s: 14, c: 'd' })) +
        frag(4, arr(40, 404, 940, 404, 'd', { sw: 2 }) + t(40, 432, 'this board', { s: 15, c: 'p', w: 700 }) + t(300, 432, 'next board revision', { s: 15, c: 'p', w: 700 }) +
          t(600, 432, 'factory line: manufacturing tests', { s: 15, c: 'p', w: 700 }) +
          [0, 1, 2, 3].map(k => pcb(600 + k * 82, 446, 66, 36, { parts: 1 }) + check(633 + k * 82, 504, 'g', 18)).join('')) +
        frag(5, t(40, 500, 'Which tests? Know the parts:', { s: 18, w: 700 }) + t(40, 526, 'read the datasheets.', { s: 18, w: 800, c: 'pf' }));
    } });

  /* ============ S4 · A datasheet is an API manual ============ */
  const LIBS = ['Qt', 'OpenCV', 'Zephyr', 'Unity', 'TensorFlow'];
  add({ s: 4, ti: 'A chip is a library', b: '4.5',
    tech: 'Top: a slate chip (ic) on the left, a blue library box on the right with five faint name chips behind it (Qt · OpenCV · Zephyr · Unity · TensorFlow); "≈" between. Step 1: a teal bar slides under each: "datasheet" under the chip, "API docs" under the library; caption "about the same effort to learn". Step 2, bottom: two flat hardware icons (slate) mid-conversation, jargon bubbles. Step 3: a software icon (blue) walks in from the left. Step 4: the jargon fades to grey squiggles: "written for someone who knows its cousin".',
    mo: ['A chip and a library.', 'The datasheet is its API manual.', 'Two electrical engineers talking.', 'You walk in.', 'Mid-conversation.'],
    vo: "Datasheets are hard to read. It's easy to turn every page and have nothing stick. Here's a way in, if you write software. {s1} Think of each chip as a library. Learning your processor and peripherals takes about as long as learning a big package, like Qt or TensorFlow, and the datasheet is its API manual. You only need part of it, if you know which part. {s2} The catch: datasheets are written for an electrical engineer who already knows this part, or its cousin. {s3} So when you open one, {s4} it's like walking into the middle of someone else's conversation.",
    why: 'The central metaphor: a datasheet is an API manual, written for someone else.',
    svg: () => {
      return hd('A chip is a library') +
        ic(120, 110, 200, 110, 'a chip', { pins: { l: 4, r: 4, t: 3, b: 3 }, pitch: 22, len: 12, ls: 20 }) +
        LIBS.map((l, k) => pill(560 + (k % 3) * 120 + (k > 2 ? 60 : 0), 96 + (k > 2 ? 132 : 0), l, 'ex', { s: 13, h: 24, op: 0.5 })).join('') +
        mod(600, 124, 260, 96, 'a library', { c: 'app', ls: 20 }) +
        t(460, 182, '≈', { a: 'middle', s: 44, c: 'p', w: 800 }) +
        frag(1, box(110, 248, 220, 34, 'pf', { fo: 0.25, rx: 6, l: 'datasheet', ls: 16 }) + box(620, 268, 220, 34, 'pf', { fo: 0.25, rx: 6, l: 'API docs', ls: 16 }) +
          t(460, 296, 'about the same effort to learn', { a: 'middle', s: 14, c: 'd' })) +
        frag(2, line(40, 322, 960, 322, 'k', { sw: 1.5 }) + person(640, 470, { c: 's', l: 'electrical engineer' }) + person(860, 470, { c: 's', l: 'electrical engineer' }) +
          fragOut(4, bubble(480, 350, 210, 54, 'same pinout as the\nrev B part, right?', 's', 626, 440, { s: 14 }) + bubble(740, 350, 200, 54, 'yes, but watch\nthe supply ramp', 's', 860, 440, { s: 14 }))) +
        frag(3, person(200, 470, { c: 'ex', l: 'you' }) + arr(240, 460, 380, 460, 'ex', { sw: 2.5 })) +
        frag(4, bubble(480, 350, 210, 54, '', 's', 626, 440) + squig(510, 372, 150) + bubble(740, 350, 200, 54, '', 's', 860, 440) + squig(770, 372, 140) +
          t(40, 360, 'written for someone who', { s: 16, c: 'p' }) + t(40, 382, 'already knows its cousin', { s: 16, c: 'p', w: 700 }));
    } });

  const DESC = ['Triceratops is a genus of herbivorous', 'ceratopsid dinosaur that lived during the', 'late Maastrichtian stage of the Late', 'Cretaceous Period, around 68 to 65 million', 'years ago in what is now North America.'];
  const FEAT = ['Ceratopsidae genus', 'Three-hoofed hands', 'No fenestrae frills', 'Ultrasmall brain', 'Supply range: 2.7 V to 5 V'];
  const featCol = (X, Y, o = {}) => t(X, Y, 'Features', { s: 17, w: 800, c: o.c || 'p' }) + FEAT.map((f, k) => t(X, Y + 30 + k * 24, '• ' + f, { s: 15, c: o.c || 'p' })).join('');
  const descCol = (X, Y, o = {}) => t(X, Y, 'Description', { s: 17, w: 800 }) + DESC.map((d, k) => t(X, Y + 30 + k * 22, d, { s: 15, c: 'p' })).join('');
  add({ s: 4, ti: 'Start with the description', b: '4.5',
    tech: 'The top of the Analog Triceratops datasheet, redrawn: a page (x 150–850). Step 1: the flat triceratops icon, "Dino Industries", the part names T. HORRIDUS, T. PRORSUS, the title bar "Analog Triceratops". Step 2: two columns: Features (Ceratopsidae genus · Three-hoofed hands · No fenestrae frills · Ultrasmall brain · Supply range: 2.7 V to 5 V) and Description (the source\'s sentence). An empty block-diagram slot under Features. Step 3: Features and the slot fade to 40 % with grey tags "skip for now · read last". Step 4: the Description column glows gold: "start here".',
    mo: ['A datasheet page.', 'The maker, the part, the title.', 'Features and description.', 'Skip the features, for now.', 'Start with the description.'],
    vo: "Here's a part you won't meet at work: the Analog Triceratops, a prehistoric gait controller for leg actuators. {s1} The top of its datasheet looks like any other: the maker, the part numbers, the title. {s2} Then two columns: features, and a description. {s3} Skip the feature list on your first pass. It's a summary for people who've used three or four parts like this. The block diagram is the same. Come back to both at the end. {s4} Start with the description. It's short, about half a page, and dense.",
    why: 'Where to start reading a datasheet: the description, not the overview.',
    svg: () => {
      const X = 150, Y = 76, W = 700;
      return hd('Start with the description') +
        sheet(X, Y, W, 452) +
        frag(1, tri(X + 70, Y + 56, { k: 0.62 }) + t(X + 130, Y + 48, 'Dino Industries', { s: 17, w: 800, c: 's' }) +
          t(X + W - 24, Y + 48, 'T. HORRIDUS, T. PRORSUS', { a: 'end', s: 14, m: 1, c: 'p', w: 600 }) +
          R_(X + 16, Y + 86, W - 32, 44, 's', 0.25, { rx: 4, sw: 0 }) + t(X + W / 2, Y + 116, 'Analog Triceratops', { a: 'middle', s: 24, w: 800 })) +
        frag(2, fragOut(3, featCol(X + 24, Y + 170) + R_(X + 24, Y + 310, 270, 130, 'd', 0.03, { rx: 4, sw: 1.5, dash: 1 }) + t(X + 159, Y + 380, 'block diagram', { a: 'middle', s: 14, c: 'd' })) +
          descCol(X + 330, Y + 170)) +
        frag(3, g(featCol(X + 24, Y + 170) + R_(X + 24, Y + 310, 270, 130, 'd', 0.03, { rx: 4, sw: 1.5, dash: 1 }) + t(X + 159, Y + 380, 'block diagram', { a: 'middle', s: 14, c: 'd' }), { op: 0.35 }) +
          pill(X + 106, Y + 152, 'skip for now · read last', 'd', { s: 13, h: 24 }) + pill(X + 60, Y + 396, 'skip for now · read last', 'd', { s: 13, h: 24 })) +
        frag(4, R_(X + 316, Y + 150, 364, 160, 'a', 0.08, { rx: 8, sw: 2.5 }) + t(X + 498, Y + 340, 'start here: read every word', { a: 'middle', s: 18, c: 'a', w: 800 }));
    } });

  add({ s: 4, ti: 'Read it aloud', b: '4.5',
    tech: 'The description paragraph, large (s 22), left. Steps 1–3: gold underlines run under it phrase by phrase until nearly all of it is underlined; tags appear at the right: underline it · read it aloud · explain it to someone. Step 4: on a desk at the right, the flat toy (a teddy bear stand-in) sits and listens, and a flat electrical-engineer icon beside it: "a teddy bear works · so does your electrical engineer".',
    mo: ['The description.', 'Underline it.', 'Read it aloud.', 'Explain it to someone.', 'A teddy bear works.'],
    vo: "Read the description thoroughly, not a few words per paragraph. {s1} Underline what matters, which may be most of it. {s2} Read it aloud. {s3} Better still, explain it to someone. A real part's description says what it measures, drives or stores, and under what conditions. Everything else hangs off that. {s4} If nobody's around, a teddy bear works. So does your electrical engineer.",
    why: 'How to read the description: slowly, out loud, to someone.',
    svg: () => {
      const X = 50, Y = 140, S = 22, LH = 38, K = 0.43;
      const ulk = (i, a, n) => line(X + a * S * K, Y + i * LH + 7, X + (a + n) * S * K, Y + i * LH + 7, 'a', { sw: 3 });
      return hd('Read it aloud') + t(X, 104, 'Description', { s: 18, w: 800, c: 'd' }) +
        DESC.map((d, k) => t(X, Y + k * LH, d, { s: S, c: 'i' })).join('') +
        frag(1, ulk(0, 0, 37) + ulk(1, 0, 40) + pill(X, 360, 'underline it', 'a', { s: 15 })) +
        frag(2, ulk(2, 0, 34) + ulk(3, 0, 41) + pill(X + 150, 360, 'read it aloud', 'a', { s: 15 })) +
        frag(3, ulk(4, 0, 39) + pill(X + 310, 360, 'explain it to someone', 'a', { s: 15 })) +
        frag(4, line(560, 500, 960, 500, 's', { sw: 3 }) + toy(660, 448, { k: 1, l: '' }) + t(660, 528, 'a teddy bear works', { a: 'middle', s: 15, c: 'p' }) +
          person(860, 456, { c: 's' }) + t(860, 528, 'so does your EE', { a: 'middle', s: 15, c: 'p' }) +
          bubble(590, 296, 150, 40, '…and so…', 'a', 650, 392, { s: 15 }));
    } });

  /* ============ S5 · When things go wrong ============ */
  const SKIP = ['Absolute maximum ratings', 'Recommended operating conditions', 'Electrical characteristics', 'Packaging', 'Layout', 'Mechanical'];
  const BACK = ['Pinout', 'Pin descriptions', 'Performance characteristics', 'Sample schematics'];
  add({ s: 5, ti: 'Skip now, come back later', b: '4.6',
    tech: 'Left: the datasheet as a tall column of ten section tabs (paper outlines), skip and come-back tabs interleaved. Step 1: the six "skip" tabs slide right onto a slate shelf, "hardware team\'s: skip on first pass" (left copies fade out). Step 2: the four that stay get a red-ringed bookmark each: "come back when things go wrong". Step 3: a scope icon and a gold line: "usually with an oscilloscope in your hand · or when it works, but not as advertised".',
    mo: ['The sections after page one.', 'The hardware team\'s: skip.', 'Bookmark: come back when things go wrong.', 'With a scope in your hand.'],
    vo: "After page one, the order varies, and not every datasheet has every section. {s1} Some of it, the hardware team has already read: absolute maximum ratings, operating conditions, electrical characteristics, packaging, layout, mechanical. Trust them, and skip those for now. {s2} Four more you can skip today, but remember where they are: the pinout, the pin descriptions, performance characteristics and sample schematics. {s3} You'll be back for them when things go wrong, usually with an oscilloscope in your hand, or when the part works, just not as advertised.",
    why: 'Which sections to skip on a first read, and which to bookmark.',
    svg: () => {
      const order = ['Absolute maximum ratings', 'Pinout', 'Recommended operating conditions', 'Pin descriptions', 'Electrical characteristics', 'Performance characteristics', 'Packaging', 'Layout', 'Sample schematics', 'Mechanical'];
      const tab = (x, y, l, c = 'p') => box(x, y, 290, 34, c, { fo: 0.06, rx: 6, sw: 1.5 }) + t(x + 14, y + 23, l, { s: 15, c: c === 'p' ? 'p' : c, w: 600 });
      const TY = k => 84 + k * 42;
      return hd('Skip now, come back later') +
        order.map((l, k) => SKIP.includes(l) ? fragOut(1, tab(40, TY(k), l)) : tab(40, TY(k), l)).join('') +
        frag(1, box(400, 84, 310, 290, 's', { fo: 0.08, rx: 12, sw: 1.5 }) + SKIP.map((l, k) => tab(410, 96 + k * 42, l, 's')).join('') +
          t(400, 398, 'the hardware team’s:', { s: 16, c: 's', w: 800 }) + t(400, 420, 'skip on your first pass', { s: 16, c: 's' })) +
        frag(2, BACK.map(l => { const k = order.indexOf(l); return C_(342, TY(k) + 17, 13, 'r', 0.15, { sw: 2.5 }) + R_(337, TY(k) + 8, 10, 16, 'r', 0.9, { rx: 1, sw: 0 }); }).join('') +
          C_(52, 530, 11, 'r', 0.15, { sw: 2.5 }) + R_(48, 522, 8, 14, 'r', 0.9, { rx: 1, sw: 0 }) + t(74, 536, 'come back when things go wrong', { s: 18, c: 'r', w: 800 })) +
        frag(3, scopeIcon(820, 150, { k: 1.1 }) + t(740, 240, 'with an oscilloscope', { s: 16, c: 'a', w: 700 }) + t(740, 262, 'in your hand,', { s: 16, c: 'a' }) +
          t(740, 296, 'or when it works,', { s: 16, c: 'p' }) + t(740, 318, 'just not as advertised', { s: 16, c: 'p' }));
    } });

  // the pinout: the triceratops as a chip outline, pins at its feet, horn, front and tail
  const PX = 330, PY = 250, PK = 2.3;
  const PINS = [['FT1', 1], ['FT2', 2], ['HND1', 3], ['HND2', 4]];
  const pinout = (o = {}) => {
    let s = tri(PX, PY, { k: PK, c: 's' });
    PINS.forEach(([nm, n]) => {
      const x = n1(PX + TRI[nm] * PK), y0 = n1(PY + TRI.foot * PK);
      const L = n % 2 ? 34 : 74;
      s += R_(x - 3.5, y0, 7, L, o.hi && o.hi[nm] ? o.hi[nm] : 'cu', 0.9, { rx: 1.5, sw: 0 }) + t(x, y0 + L + 18, String(n), { a: 'middle', s: 14, m: 1, c: 'd' }) +
        (o.bars ? '' : t(x, y0 + L + 40, nm, { a: 'middle', s: 15, m: 1, c: 'p', w: 700 }));
    });
    const [hx, hy] = triAt(PX, PY, PK, [62, -38]), [sx, sy] = triAt(PX, PY, PK, TRI.snout), [tx, ty] = triAt(PX, PY, PK, TRI.tail);
    s += R_(hx - 3.5, hy - 34, 7, 34, 'cu', 0.9, { rx: 1.5, sw: 0 }) + t(hx + 14, hy - 22, '6  HORN', { s: 15, m: 1, c: 'p', w: 700 });
    s += R_(sx, sy - 3.5, 34, 7, 'cu', 0.9, { rx: 1.5, sw: 0 }) + t(sx + 42, sy + 5, '5  VIN', { s: 15, m: 1, c: 'p', w: 700 });
    s += R_(tx - 34, ty - 3.5, 34, 7, 'cu', 0.9, { rx: 1.5, sw: 0 }) + t(tx - 42, ty + 5, 'GND  7', { a: 'end', s: 15, m: 1, c: 'p', w: 700 });
    return s;
  };
  const pinName = nm => { const n = PINS.find(p => p[0] === nm)[1]; return [n1(PX + TRI[nm] * PK), n1(PY + TRI.foot * PK + (n % 2 ? 34 : 74))]; };
  add({ s: 5, ti: 'The pinout', b: '4.6',
    tech: 'The flat triceratops as a chip outline (slate, k 2.3, left of centre). Copper pins grow from its four feet (1 FT1, 2 FT2, 3 HND1, 4 HND2), its horn (6 HORN), its front (5 VIN) and its tail (7 GND). Step 1: bars draw over FT1, FT2, HND1, HND2 (the names redrawn with overbars). Step 2: a gold scope probe touches pin 1; a bracket at the right: "bar over the name = active low: on when the voltage is low". Step 3: the same name as other datasheets write it, a row of lilac chips: /FT1 · nFT1 · #FT1 · _FT1 · FT1* · FT1_N, and "all mean: check for active low".',
    mo: ['Seven pins.', 'Bars over four names.', 'A bar means active low.', 'Other ways to write it.'],
    vo: "The pinout first: you need it when you probe the chip. The Triceratops has seven pins. Feet and hands are pins one to four. The front is pin five, V-in, the supply. The horn is six, and the tail, seven, is ground. {s1} Four names have a bar over them. {s2} A bar means active low: the signal is on when the voltage is low. {s3} Other datasheets write it differently: a slash, a little n, a hash, an underscore, a star, or underscore N on the end. They all say the same thing: check whether this pin is active low.",
    why: 'Reading a pinout, and the many spellings of active low.',
    svg: () => {
      const alts = ['/FT1', 'nFT1', '#FT1', '_FT1', 'FT1*', 'FT1_N'];
      return hd('The pinout') + pinout() + t(PX, 112, 'Analog Triceratops · pinout', { a: 'middle', s: 15, c: 'd' }) +
        frag(1, PINS.map(([nm]) => { const [x, y] = pinName(nm); return opaque(x - 26, y + 26, 52, 22) + ob(x, y + 40, nm, { a: 'middle', s: 15, c: 'sp', w: 700 }); }).join('')) +
        frag(2, (() => { const [x, y] = pinName('FT1'); return PA(`M${x - 5} ${y - 4} L${x - 50} ${y - 4} L${x - 80} ${y - 34}`, 'a', { sw: 3 }) + C_(x - 4, y - 4, 5, 'a', 1, { sw: 0 }) + t(x - 86, y - 38, 'probe', { a: 'end', s: 14, c: 'a', w: 700 }); })() +
          box(620, 140, 340, 96, 'sp', { fo: 0.07, rx: 10 }) + ob(640, 176, 'FT1', { s: 18, c: 'sp', w: 800 }) + t(690, 176, '= active low', { s: 18, c: 'sp', w: 800 }) +
          t(640, 206, 'on when the voltage is low', { s: 16, c: 'p' })) +
        frag(3, t(620, 290, 'the same pin, as other datasheets write it:', { s: 15, c: 'd' }) +
          alts.map((a, k) => pill(620 + (k % 3) * 112, 306 + Math.floor(k / 3) * 40, a, 'sp', { s: 15, m: 1, h: 30, w: 100 })).join('') +
          t(620, 418, 'all mean: check whether', { s: 17, c: 'p', w: 700 }) + t(620, 440, 'this pin is active low', { s: 17, c: 'p', w: 700 }));
    } });

  const PTAB = [['/FT1', '1', 'O', 'Four-hoofed foot channel 1'], ['/FT2', '2', 'O', 'Four-hoofed foot channel 2'], ['/HND1', '3', 'O', 'Three-hoofed hand channel 1'],
    ['/HND2', '4', 'O', 'Three-hoofed hand channel 2'], ['VIN', '5', 'I', 'Power supply'], ['HORN', '6', 'I', 'Mode setting'], ['GND', '7', 'I', 'Ground']];
  const TX = 40, TY = 300, TRH = 26, TCW = [110, 60, 60, 310];
  const tcx = j => TX + 14 + TCW.slice(0, j).reduce((a, b) => a + b, 0);
  const trow = (i, o = {}) => {
    const r = PTAB[i], y = TY + 30 + i * TRH, act = r[0].startsWith('/');
    return (o.bg ? opaque(TX + 1, y, TCW.reduce((a, b) => a + b) + 28, TRH) : '') + (act ? R_(TX + 4, y + 2, TCW.reduce((a, b) => a + b) + 20, TRH - 4, 'sp', 0.1, { rx: 3, sw: 0 }) : '') +
      r.map((v, j) => t(tcx(j), y + 18, v, { s: 15, m: j < 3 ? 1 : 0, c: j === 0 && act ? 'sp' : 'p', w: j === 0 ? 700 : 500 })).join('');
  };
  add({ s: 5, ti: 'Pause: a pin reads 0 V', b: '4.6',
    tech: 'Top left: a small scope panel, CH1 "probe on pin 1", a flat gold line at the bottom of the grid labelled 0 V. Top right: the question. ' + PAUSE + ' Step 2: the pin-description row /FT1 · 1 · O · Four-hoofed foot channel 1 slides in under the scope (lilac, the slash glowing), and a green ✓ "on (asserted)". Step 3: the rest of the seven-row pin table draws round it (symbol · pin · type · description; the four slashed rows lit lilac; O rows tagged "out of the chip", I rows "into the chip"). Step 4: a gold aside: when your code reads this pin, "on" reads as 0.',
    mo: ['Pin /FT1 reads 0 V: on or off?', 'Pause: 4 s.', 'On: the slash says active low.', 'The pin table confirms it.', 'In code, on reads as 0.'],
    vo: "Your probe is on pin one, foot one. The scope shows a flat zero volts. Is the foot-one signal on, or off? {s1} <gap 4> {s2} On. The bar, or the slash in the pin table, says this pin is active low: low voltage means asserted. Read zero volts as off, and you'll chase a bug that isn't there. {s3} The pin descriptions table confirms it: symbol, pin, type, and what it does. All four limbs are outputs, and each has a slash. {s4} Carry it into your code: when your software reads this pin, on reads as zero.",
    why: 'Pause beat 2: read an active-low pin correctly.',
    svg: () => {
      const SX = 40, SY = 96, SW = 380, SH = 160, W = TCW.reduce((a, b) => a + b) + 28;
      return hd('Your turn') +
        scope(SX, SY, SW, SH, { v: '2 V/div', nx: 8, ny: 4, ch: 'CH1 probe on pin 1' }) + line(SX + 6, SY + SH - 4, SX + SW - 6, SY + SH - 4, 'a', { sw: 3 }) +
        t(SX + SW - 10, SY + SH - 14, '0 V', { a: 'end', s: 16, m: 1, c: 'a', w: 700 }) +
        t(460, 130, 'Pin', { s: 22, w: 700 }) + ob(506, 130, 'FT1', { s: 22, c: 'sp', w: 800 }) + t(560, 130, 'reads 0 V.', { s: 22, w: 700 }) +
        t(460, 166, 'Is the foot-1 signal on or off?', { s: 22, w: 700, c: 'a' }) +
        ringAt(1) +
        frag(2, trow(0, { bg: 1 }) + check(480, 236, 'g', 30) + t(506, 236, 'on (asserted)', { s: 22, c: 'g', w: 800 }) +
          t(460, 266, 'the slash: active low', { s: 16, c: 'sp' })) +
        frag(3, R_(TX, TY, W, 30 + 7 * TRH, 'p', 0.03, { rx: 8, sw: 1.5 }) + R_(TX, TY, W, 30, 'p', 0.1, { rx: 8, sw: 0 }) +
          ['Symbol', 'Pin', 'Type', 'Description'].map((h, j) => t(tcx(j), TY + 20, h, { s: 14, c: 'd', w: 700 })).join('') +
          [1, 2, 3, 4, 5, 6].map(i => trow(i)).join('') +
          t(TX + W + 16, TY + 30 + 2 * TRH, 'O: out of the chip', { s: 15, c: 'ex', w: 700 }) + t(TX + W + 16, TY + 30 + 6 * TRH, 'I: into the chip', { s: 15, c: 'pf', w: 700 })) +
        frag(4, note(TX + W + 16, TY + 30 + 3 * TRH - 4, 300, 56, 'in code: when you read this\npin, "on" reads as 0', 'a', { s: 15 }));
    } });

  add({ s: 5, ti: 'Performance and sample schematics', b: '4.6',
    tech: 'Two panels. Left, "performance characteristics": bare axes (input → accuracy); a gold line flat across a shaded "specified range", then sagging past its edge (step 1). Step 2: a slate processor chip glowing hot beside a small part, a thermometer, "rated 0 °C to 70 °C" (a generic part, not the Triceratops). Right, "sample schematics": step 3: two small schematics side by side, "sample" and "yours", identical but for one connection. Step 4: a gold oval round the difference, "ask your EE why: it might be nothing".',
    mo: ['Two more sections for bad days.', 'Accuracy falls off outside the range.', 'Or it sits next to a hot processor.', 'Sample versus yours.', 'Ask why.'],
    vo: "Two more sections for bad days. {s1} Performance characteristics: graphs of exactly what the part does. When it talks to you but still misbehaves, look here. Maybe accuracy falls off when the input drifts outside the specified range. {s2} Or it's rated to seventy degrees and sits next to a very warm processor. {s3} Sample schematics are the electrical engineer's version of vendor driver code. {s4} If yours differs and the part misbehaves, ask your electrical engineer why. It might be nothing. It might be important.",
    why: 'The two sections that explain a part that works, but not as advertised.',
    svg: () => {
      const AX = 80, AY = 120, AW = 340, AH = 170, mp = tplot.map(AX, AY, AW, AH);
      const pts = [[0, 0.75], [0.15, 0.78], [0.62, 0.78], [0.7, 0.72], [0.8, 0.55], [0.92, 0.3], [1, 0.15]].map(([u, v]) => mp(u, v));
      const mini = (x, y, diff) => sheet(x, y, 190, 160) + ic(x + 30, y + 40, 50, 70, '', { pins: { r: 3 }, len: 8, pitch: 20 }) +
        wire([[x + 88, y + 55], [x + 120, y + 55], [x + 120, y + 40], [x + 150, y + 40]]) + res(x + 150, y + 70, { v: 1, len: 40 }) +
        wire([[x + 88, y + 75], [x + 150, y + 75], [x + 150, y + 50]]) + wire([[x + 88, y + 95], diff ? [x + 108, y + 125] : [x + 108, y + 95], [x + 160, diff ? y + 125 : y + 95]]) + cap(x + 160, diff ? y + 125 : y + 110, { v: 1, len: 30 });
      return hd('For bad days') +
        box(40, 76, 440, 460, 'k', { fo: 0.02, rx: 12, sw: 1.5 }) + t(60, 104, 'performance characteristics', { s: 17, w: 800 }) +
        box(520, 76, 440, 460, 'k', { fo: 0.02, rx: 12, sw: 1.5 }) + t(540, 104, 'sample schematics', { s: 17, w: 800 }) +
        tplot(AX, AY, AW, AH, { xl: 'input', yl: 'accuracy' }) + R_(mp(0.15, 1)[0], AY, mp(0.62, 0)[0] - mp(0.15, 1)[0], AH, 'a', 0.08, { rx: 0, sw: 0 }) +
        t((mp(0.15, 0)[0] + mp(0.62, 0)[0]) / 2, AY + AH - 10, 'specified range', { a: 'middle', s: 13, c: 'a' }) +
        frag(1, pl(pts, 'a', { sw: 3 }) + t(mp(0.8, 0)[0], mp(0, 0.6)[1] - 40, 'falls off', { s: 14, c: 'a', w: 700 })) +
        frag(2, glow(170, 410, 70) + ic(120, 370, 100, 80, 'CPU', { pins: { l: 3, r: 3, t: 3, b: 3 }, len: 8, pitch: 20 }) + ic(280, 390, 70, 40, 'part', { pins: { l: 2, r: 2 }, len: 8, pitch: 14, ls: 14 }) +
          thermo(400, 410) + t(270, 490, 'rated 0 °C to 70 °C,', { s: 15, c: 'p' }) + t(270, 510, 'right next to a hot processor', { s: 15, c: 'r' })) +
        frag(3, mini(536, 130, 0) + t(631, 316, 'sample', { a: 'middle', s: 15, c: 'd', w: 700 }) + mini(752, 130, 1) + t(847, 316, 'yours', { a: 'middle', s: 15, c: 'd', w: 700 }) +
          t(540, 360, 'the electrical engineer’s version', { s: 15, c: 'p' }) + t(540, 380, 'of vendor driver code', { s: 15, c: 'p' })) +
        frag(4, `<ellipse cx="880" cy="250" rx="46" ry="28" fill="none" stroke="${col('a')}" stroke-width="3"/>` +
          t(540, 430, 'different, and the part misbehaves?', { s: 16, c: 'a', w: 700 }) + t(540, 454, 'Ask your EE why. It might be nothing.', { s: 16, c: 'p' }) + t(540, 478, 'It might be important.', { s: 16, c: 'p' }));
    } });

  /* ============ S6 · Sections for software ============ */
  const NORM = ['In normal mode, the outputs are phase-shifted, with opposite signals', 'synchronized: FT1 with HND2, FT2 with HND1. Each signal is high for', 'about one quarter of the cycle.'];
  const CHRG = ['Charge mode starts when HORN is pulled low. All output pins are', 'synchronized, and the part spends less time with hands and feet in', 'the ground state: each signal is low for approximately one quarter', 'of each cycle. The cycle rate gets incrementally faster until top', 'charge speed, until the charge ends (HORN high) or it crashes and', 'boot mode restarts.'];
  add({ s: 6, ti: 'Theory of operation', b: '4.7',
    tech: 'Left column: the datasheet scroll: dim tabs (tables, graphs) fly past upward, then a lit teal tab "Theory of Operation" (alt "or: Application Information"). Step 1: four blue question cards stack under it: How does it talk? · How is it initialised? · What must my code do? · How strict is the timing? Right: a prose page "Theory of Operation" with a small triceratops in its corner. Step 2: the normal-mode paragraph types out. Step 3: the triceratops\' diagonal legs light in pairs (FT1 + HND2 gold, FT2 + HND1 teal) and "high for about one quarter of the cycle" gets a gold underline. Step 4: the charge-mode paragraph types beneath it, with "HORN is pulled low", "All output pins are synchronized", "low for approximately one quarter" and "incrementally faster" underlined.',
    mo: ['The datasheet turns to sentences.', 'Read it as the driver\'s author.', 'Normal mode.', 'Diagonal pairs, a quarter of the cycle.', 'Charge mode: HORN picks the mode.'],
    vo: "Somewhere in the middle, the datasheet switches from tables to sentences: Theory of Operation, or Application Information. That's your section. {s1} Skim it, then read it start to end, as the person writing the driver. How does it talk? How is it initialised? What must my code do? How strict is the timing? Mark whatever touches your code. {s2} The Triceratops has two modes. In normal mode, opposite limbs are synchronized: foot one with hand two, foot two with hand one. {s3} Each signal is high for about a quarter of the cycle. {s4} Pull the horn pin low for charge mode: all four move together, low for only about a quarter of each cycle, and faster and faster. One pin picks the mode.",
    why: 'Where the datasheet speaks to the driver writer, and what the example part does.',
    svg: () => {
      const PX0 = 330, PW = 630, S = 15, LH = 22, K = 0.44;
      const lineAt = (y, i) => y + i * LH;
      const u = (y, i, sub, c = 'a') => { const L = (y === NY ? NORM : CHRG)[i], a = L.indexOf(sub), n = sub.length; return line(PX0 + 20 + a * S * K, lineAt(y, i) + 5, PX0 + 20 + (a + n) * S * K, lineAt(y, i) + 5, c, { sw: 2.5 }); };
      const NY = 180, CY = 300;
      let tabs = ''; ['Pin descriptions', 'Electrical characteristics', 'Typical performance'].forEach((l, k) => { tabs += box(40, 84 + k * 30, 250, 24, 'd', { fo: 0.03, rx: 5, sw: 1.2, op: 0.5 }) + t(52, 101 + k * 30, l, { s: 13, c: 'd', op: 0.6 }); });
      return hd('Theory of operation') + tabs + PA('M300 90 V160', 'd', { sw: 1.5, dash: 1 }) +
        box(40, 178, 250, 34, 'pf', { fo: 0.2, rx: 6, l: 'Theory of Operation', ls: 15 }) + t(44, 230, 'or: Application Information', { s: 13, c: 'd', it: 1 }) +
        frag(1, ['How does it talk?', 'How is it initialised?', 'What must my code do?', 'How strict is the timing?'].map((q, k) => box(40, 248 + k * 48, 250, 38, 'ex', { fo: 0.12, rx: 8 }) + t(56, 273 + k * 48, q, { s: 15, c: 'ex', w: 700 })).join('') +
          t(40, 450, 'mark what touches your code', { s: 14, c: 'd' })) +
        sheet(PX0, 84, PW, 456) + t(PX0 + 20, 118, 'Theory of Operation', { s: 19, w: 800 }) + t(PX0 + 20, 142, 'Analog Triceratops', { s: 13, c: 'd' }) +
        fragOut(3, tri(PX0 + PW - 90, 128, { k: 0.6 })) +
        frag(2, NORM.map((l, i) => t(PX0 + 20, lineAt(NY, i), l, { s: S, c: 'p' })).join('')) +
        frag(3, tri(PX0 + PW - 90, 128, { k: 0.6, legs: { FT1: 'a', HND2: 'a', FT2: 'pf', HND1: 'pf' } }) +
          u(NY, 1, 'FT1 with HND2, FT2 with HND1', 'pf') + u(NY, 1, 'high for') + u(NY, 2, 'about one quarter of the cycle')) +
        frag(4, CHRG.map((l, i) => t(PX0 + 20, lineAt(CY, i), l, { s: S, c: 'p' })).join('') +
          u(CY, 0, 'HORN is pulled low') + u(CY, 0, 'All output pins are') + u(CY, 1, 'synchronized') + u(CY, 2, 'low for approximately one quarter') + u(CY, 3, 'incrementally faster') +
          t(PX0 + 20, 470, 'Two modes: the HORN pin picks which.', { s: 18, c: 'a', w: 800 }));
    } });

  // a timing diagram row: name with a bar at the left of the panel
  const TDX = 210, TDW = 660;
  const tname = (y, nm, bar) => bar ? ob(TDX - 16, y, nm, { a: 'end', s: 16, c: 'p', w: 700 }) : t(TDX - 16, y, nm, { a: 'end', s: 16, m: 1, c: 'p', w: 700 });
  add({ s: 6, ti: 'Reading a timing diagram', b: '4.7',
    tech: 'The normal-mode timing diagram, redrawn on a dark scope-like panel with a faint grid (x 210–870). Signal names at the left first, each with its bar: /HND1, /FT2, /HND2, /FT1. Step 1: the names glow lilac ("remember the bars"). Step 2: a gold arrow along the bottom, "time →". Step 3: /HND1 and /FT2 draw, high together for the first quarter of each period (corrected to a quarter; the source draws about a third). Step 4: /HND2 and /FT1 draw, high in the third quarter. Step 5: a gold oval on the gap between /HND1 falling and /HND2 rising: "one hand down, then the other up". Step 6: a note: low = ground state (hoof planted): each limb is down three quarters of the time.',
    mo: ['Signal names on the left.', 'They are active low.', 'Time runs left to right.', 'Hand 1 and foot 2 together.', 'Then hand 2 and foot 1.', 'One hand down, then the other up.', 'Low is the ground state.'],
    vo: "Timing diagrams turn the text into something you can check on a scope. Here's normal mode. Start on the left, with the names. {s1} Remember the bars: all four are active low. {s2} Time runs left to right. {s3} Hand one and foot two go high together, for a quarter of the cycle. {s4} A quarter later, hand two and foot one. {s5} So one hand goes down, and a little later the other comes up. {s6} Low is the ground state, a hoof planted: each limb is down three quarters of the time.",
    why: 'How to read a timing diagram, on the normal-mode panel.',
    svg: () => {
      const Y0 = 110, RH = 78, H = 4 * RH + 20;
      const A = '100010001000', B = '001000100010';
      const names = [['HND1', A], ['FT2', A], ['HND2', B], ['FT1', B]];
      const wy = i => Y0 + 22 + i * RH;
      return hd('Reading a timing diagram: normal mode') +
        scope(TDX, Y0, TDW, H, { nx: 12, ny: 4 }) +
        names.map(([n], i) => tname(wy(i) + 30, n, 1)).join('') +
        frag(1, names.map(([n], i) => ob(TDX - 16, wy(i) + 30, n, { a: 'end', s: 16, c: 'sp', w: 800 })).join('') + t(40, Y0 + H + 40, 'bars: all four are active low', { s: 15, c: 'sp', w: 700 })) +
        frag(2, arr(TDX, Y0 + H + 22, TDX + TDW, Y0 + H + 22, 'a', { sw: 2.5 }) + t(TDX + TDW, Y0 + H + 44, 'time →', { a: 'end', s: 15, c: 'a', w: 700 })) +
        frag(3, [0, 1].map(i => wave(TDX + 10, wy(i) + 6, TDW - 20, 36, names[i][1])).join('')) +
        frag(4, [2, 3].map(i => wave(TDX + 10, wy(i) + 6, TDW - 20, 36, names[i][1])).join('')) +
        frag(5, (() => { const x1 = wave.x(TDX + 10, TDW - 20, A, 1), x2 = wave.x(TDX + 10, TDW - 20, B, 2); return `<ellipse cx="${n1((x1 + x2) / 2)}" cy="${n1((wy(0) + wy(2)) / 2 + 24)}" rx="${n1((x2 - x1) / 2 + 22)}" ry="${n1(RH + 20)}" fill="none" stroke="${col('a')}" stroke-width="2.5" stroke-dasharray="6 5"/>` +
          t(x1 - 10, Y0 - 10, 'one hand down, then the other up', { s: 15, c: 'a', w: 700 }); })()) +
        frag(6, note(420, Y0 + H + 52, 370, 50, 'low = ground state (hoof planted):\ndown three quarters of the time', 'a', { s: 14 }));
    } });

  // charge-mode waveforms: dips that come closer and closer; a list of [t, level] from t0 to t1
  const dips = (t0, t1, inv, p0 = 0.14, pmin = 0.022) => {
    const L = [[0, inv ? 1 : 0]]; let x = t0, p = p0;
    if (!inv) L.push([t0, 1]);
    while (x + p * 0.25 < t1 && p > pmin) {
      if (inv) { L.push([x + p * 0.75, 1]); L.push([Math.min(t1, x + p), 0]); } else { L.push([x + p * 0.75, 0]); L.push([Math.min(t1, x + p), 1]); }
      x += p; p *= 0.8;
    }
    return L.filter((q, i, a) => !i || (q[1] !== a[i - 1][1] && q[0] > a[i - 1][0]));
  };
  add({ s: 6, ti: 'Pause: which is charge mode?', b: '4.7',
    tech: 'Top: a HORN strip (x 160–860): high, then pulled low at a dashed line. Below, three candidate panels A, B, C (dark, faint grid), each with the four limb lines after the dashed line: A = the normal-mode pattern; B = all four together, high most of the time with short low dips coming closer and closer; C = all four together, low most of the time with short high pulses getting faster. ' + PAUSE + ' Step 2: B gets a green border and ✓; A and C dim; the answer line. Step 3: an opaque overlay: the full charge-mode panel: HORN falls (dashed line), the Te arrow, the four lines high together dipping faster and faster, a CRASH break across all rows, HORN drawn both high and low, the Tu arrow, then the four lines ramp down into "boot sequence". No values are given for Te or Tu.',
    mo: ['HORN pulled low: which panel?', 'Pause: 4 s.', 'B: together, mostly high, faster.', 'The full charge-mode diagram.'],
    vo: "Now charge mode. The horn line is pulled low at the dashed line. Here are three guesses at what the limbs do next. Which one is charge mode? {s1} <gap 4> {s2} B. All four in step, in the ground state only a quarter of each cycle, and faster and faster. C has the rhythm but the wrong level: it forgot the bars. {s3} Here's the full picture. After the horn falls, an interval, T-e. Then all four dip low together, closer and closer, until a crash. The horn is drawn both high and low, and after T-u, the limbs ramp down into the boot sequence.",
    why: 'Pause beat 3: predict a timing diagram from the theory of operation, bars included.',
    svg: () => {
      const HX = 160, HW = 700, hy = 112, DX = 0.12;
      const PW = 260, PH = 200, PY = 210, PXs = [40, 370, 700];
      const cand = (k, lab) => {
        const x = PXs[k], rows = [0, 1, 2, 3].map(i => PY + 34 + i * 40);
        const A = '0100010001', B = '0001000100';
        let s = scope(x, PY, PW, PH, { nx: 6, ny: 4 }) + t(x + 10, PY + 22, lab, { s: 18, w: 800, c: 'a' });
        rows.forEach((y, i) => {
          if (k === 0) s += wave(x + 10, y, PW - 20, 22, i < 2 ? A : B, { sw: 2 });
          else s += wave(x + 10, y, PW - 20, 22, dips(0.05, 1, k === 2, 0.24, 0.06), { sw: 2 });
        });
        return s;
      };
      return hd('Your turn: which is charge mode?') +
        t(HX - 12, hy + 26, 'HORN', { a: 'end', s: 16, m: 1, c: 'p', w: 700 }) + wave(HX, hy + 8, HW, 30, [[0, 1], [DX, 0]]) +
        line(HX + DX * HW, hy, HX + DX * HW, hy + 60, 'p', { dash: 1, sw: 1.5 }) + t(HX + DX * HW + 10, hy + 58, 'pulled low', { s: 14, c: 'd' }) +
        t(40, 194, 'the four limbs, after the dashed line:', { s: 15, c: 'd' }) +
        cand(0, 'A') + cand(1, 'B') + cand(2, 'C') +
        t(500, 450, 'Which panel is charge mode?', { a: 'middle', s: 22, w: 700, c: 'a' }) +
        ringAt(1) +
        frag(2, R_(PXs[0] - 8, PY - 8, PW + 16, PH + 16, BGC, 0.6, { rx: 12, sw: 0 }) + R_(PXs[2] - 8, PY - 8, PW + 16, PH + 16, BGC, 0.6, { rx: 12, sw: 0 }) +
          R_(PXs[1] - 8, PY - 8, PW + 16, PH + 16, 'g', 0, { rx: 12, sw: 3 }) + check(PXs[1] + PW - 20, PY + 26, 'g', 28) +
          opaque(40, 430, 920, 34) + t(500, 452, 'B: all four in step, low only a quarter of each cycle, faster and faster.', { a: 'middle', s: 18, w: 700, c: 'g' }) +
          t(500, 486, 'C has the right rhythm, but the wrong level: it forgot the bars.', { a: 'middle', s: 16, c: 'p' })) +
        frag(3, (() => {
          const X = 150, W = 720, Y = 100, RH = 62, tx = u => n1(X + u * W);
          const tHL = 0.08, tE = 0.18, tC = 0.66, tU = 0.76, tR = 0.84;
          const lim = dips(tE, tC, false).filter(q => q[0] <= tC);
          let s = opaque(0, 76, 890, 60) + opaque(0, 132, 1000, 430.5) + scope(X, Y, W, 5 * RH + 10, { nx: 12, ny: 5 });
          const ry = i => Y + 14 + i * RH;
          s += t(X - 14, ry(0) + 26, 'HORN', { a: 'end', s: 16, m: 1, c: 'p', w: 700 });
          ['HND1', 'FT2', 'HND2', 'FT1'].forEach((n, i) => { s += ob(X - 14, ry(i + 1) + 26, n, { a: 'end', s: 16, c: 'p', w: 700 }); });
          s += wave(X + 6, ry(0) + 6, (tC - 0.005) * W, 30, [[0, 1], [tHL / (tC - 0.005), 0]]);
          s += R_(tx(tC + 0.03), ry(0) + 6, tx(1) - tx(tC + 0.03) - 6, 30, 'a', 0.12, { rx: 0, sw: 0 }) + line(tx(tC + 0.03), ry(0) + 6, tx(1) - 6, ry(0) + 6, 'a', { sw: 2.5 }) + line(tx(tC + 0.03), ry(0) + 36, tx(1) - 6, ry(0) + 36, 'a', { sw: 2.5 });
          for (let i = 1; i <= 4; i++) {
            const y = ry(i) + 6;
            s += wave(X + 6, y, (tC - 0.005) * W, 30, lim.map(([u, v]) => [u / (tC - 0.005), v]));
            s += line(tx(tC + 0.03), y, tx(tR), y, 'a', { sw: 2.5 }) + line(tx(tR), y, tx(tR + 0.06), y + 30, 'a', { sw: 2.5 }) + line(tx(tR + 0.06), y + 30, tx(1) - 6, y + 30, 'a', { sw: 2.5 });
          }
          s += line(tx(tHL), Y, tx(tHL), Y + 5 * RH + 10, 'p', { dash: 1, sw: 1.5 });
          s += PA(`M${tx(tC)} ${Y - 6} l-8 ${5 * RH + 22} M${tx(tC + 0.02)} ${Y - 6} l-8 ${5 * RH + 22}`, 'r', { sw: 3 }) + t(tx(tC + 0.01), Y - 12, 'CRASH', { a: 'middle', s: 16, c: 'r', w: 800 });
          const span = (u1, u2, y, l) => arr(tx(u1) + 8, y, tx(u2), y, 'p', { sw: 1.8, h: 7 }) + arr(tx(u2) - 8, y, tx(u1), y, 'p', { sw: 1.8, h: 7 }) + t((tx(u1) + tx(u2)) / 2, y - 6, l, { a: 'middle', s: 15, m: 1, c: 'p', w: 700 });
          s += span(tHL, tE, Y + 5 * RH + 30, 'Te') + span(tC + 0.03, tU, Y + 5 * RH + 30, 'Tu');
          s += t(tx(0.92), Y + 5 * RH + 32, 'boot sequence →', { a: 'middle', s: 14, c: 'a', w: 700 });
          s += t(X, Y + 5 * RH + 66, 'charge mode, in full: Te, faster and faster dips, CRASH, Tu, then the boot sequence', { s: 15, c: 'd' });
          return s;
        })());
    } });

  add({ s: 6, ti: 'The rest of the notation', b: '4.7',
    tech: 'The boot-sequence panel (dark grid, x 170–650), rows VIN, HORN, /HND1, /FT2, /HND2, /FT1. Labels pop at the right (x 680+), each tied to its mark. Step 1: VIN steps up; the TWAKE arrow: "arrow with a time: look it up in the table". Step 2: HORN drawn as a band both high and low until TWAKE ends, then high: "both levels: don\'t know, or not watched". Step 3: the four limb lines ramp down to low: "ramp: changing". Step 4: the dashed line at the end of TWAKE: "dashed line: order". Step 5: TWALK after the dashed line, then /HND1 and /FT2 pulse together (corrected: together), then /HND2 and /FT1: normal mode begins; a gold label "read the footnotes" and the line "every mark is a requirement".',
    mo: ['The boot sequence.', 'An interval: TWAKE.', 'Both levels: unknown or unwatched.', 'A ramp: in transition.', 'A dashed line: order.', 'TWALK, then normal mode. Read the footnotes.'],
    vo: "The boot sequence uses the rest of the notation. {s1} The supply steps up. An arrow with a name, T-wake, marks an interval: its value belongs in a table, so look it up. {s2} Until then, the horn is drawn both high and low: an input nobody's watching yet. {s3} The limbs ramp down: a ramp means a signal in transition. {s4} A dashed line shows order: this before that. {s5} After T-walk, normal mode begins. And read the footnotes. Every mark on a timing diagram is a requirement your code may have to meet.",
    why: 'The remaining timing-diagram marks, each tied to what it means for code.',
    svg: () => {
      const X = 170, W = 480, Y = 92, RH = 66, tx = u => n1(X + 6 + u * (W - 12)), ry = i => Y + 14 + i * RH;
      const tV = 0.06, tW = 0.4, tWalk = 0.56, LX = 690;
      const lab = (y, txt, c = 'p') => t(LX, y, txt, { s: 15, c, w: 600 });
      const span = (u1, u2, y, l) => arr(tx(u1) + 8, y, tx(u2), y, 'p', { sw: 1.8, h: 7 }) + arr(tx(u2) - 8, y, tx(u1), y, 'p', { sw: 1.8, h: 7 }) + t((tx(u1) + tx(u2)) / 2, y - 7, l, { a: 'middle', s: 14, m: 1, c: 'p', w: 700 });
      const pulse = (y, a, b) => pl([[tx(tW + 0.04), y + 30], [tx(a), y + 30], [tx(a), y], [tx(b), y], [tx(b), y + 30], [tx(1), y + 30]], 'a', { sw: 2.5 });
      return hd('The rest of the notation: boot sequence') +
        scope(X, Y, W, 6 * RH + 6, { nx: 8, ny: 6 }) +
        t(X - 14, ry(0) + 26, 'VIN', { a: 'end', s: 16, m: 1, c: 'p', w: 700 }) + t(X - 14, ry(1) + 26, 'HORN', { a: 'end', s: 16, m: 1, c: 'p', w: 700 }) +
        ['HND1', 'FT2', 'HND2', 'FT1'].map((n, i) => ob(X - 14, ry(i + 2) + 26, n, { a: 'end', s: 16, c: 'p', w: 700 })).join('') +
        frag(1, pl([[tx(0), ry(0) + 36], [tx(tV), ry(0) + 36], [tx(tV + 0.02), ry(0) + 6], [tx(1), ry(0) + 6]], 'a', { sw: 2.5 }) +
          span(tV, tW, ry(1) - 2, 'TWAKE') + lab(ry(0) + 20, 'arrow with a time:', 'p') + lab(ry(0) + 40, 'look it up in the table', 'd')) +
        frag(2, R_(tx(tV), ry(1) + 6, tx(tW) - tx(tV), 30, 'a', 0.14, { rx: 0, sw: 0 }) + line(tx(tV), ry(1) + 6, tx(tW), ry(1) + 6, 'a', { sw: 2.5 }) + line(tx(tV), ry(1) + 36, tx(tW), ry(1) + 36, 'a', { sw: 2.5 }) +
          line(tx(tW), ry(1) + 6, tx(1), ry(1) + 6, 'a', { sw: 2.5 }) + lab(ry(1) + 28, 'both levels: don’t know,', 'p') + lab(ry(1) + 48, 'or not watched yet', 'd')) +
        frag(3, [2, 3, 4, 5].map(i => pl([[tx(tV), ry(i) + 6], [tx(0.14), ry(i) + 6], [tx(0.32), ry(i) + 36], [tx(tW + 0.04), ry(i) + 36]], 'a', { sw: 2.5 })).join('') +
          lab(ry(2) + 30, 'ramp: changing,', 'p') + lab(ry(2) + 50, 'in transition', 'd')) +
        frag(4, line(tx(tW), Y, tx(tW), Y + 6 * RH + 6, 'p', { dash: 1, sw: 1.8 }) + lab(ry(3) + 40, 'dashed line: order,', 'p') + lab(ry(3) + 60, 'this happens before that', 'd')) +
        frag(5, span(tW, tWalk, Y + 6 * RH + 40, 'TWALK') +
          pulse(ry(2) + 6, tWalk, tWalk + 0.1) + pulse(ry(3) + 6, tWalk, tWalk + 0.1) + pulse(ry(4) + 6, tWalk + 0.2, tWalk + 0.3) + pulse(ry(5) + 6, tWalk + 0.2, tWalk + 0.3) +
          lab(ry(4) + 46, 'then normal mode', 'p') + t(LX, ry(5) + 30, 'read the footnotes', { s: 17, c: 'a', w: 800 }) +
          t(LX, ry(5) + 56, 'every mark is a requirement', { s: 14, c: 'd' }) + t(LX, ry(5) + 74, 'your code may have to meet', { s: 14, c: 'd' }));
    } });

  add({ s: 6, ti: 'Errata', b: '4.7',
    tech: 'Left: the front page\'s feature line pinned on a small card: "• No fenestrae frills", the flat triceratops under it. Right: a red-edged sheet "Analog Triceratops Datasheet Errata" (step 1), "Clarifications/corrections to the datasheet:" (corrected from the source\'s "Classifications") and its paragraph. Step 2: the triceratops\' frill grows two holes. Step 3: the device table: T. horridus, T. prorsus → Analog Triceratops; T. latus, T. utahensis → Analog Torosaurus. Step 4: the feature line gets a red strike; "errata win"; "search: part number + errata". Step 5: a slate warning strip: datasheets have revisions; so do chips. Match them.',
    mo: ['A feature line on the front page.', 'The errata sheet.', 'The frill grows holes.', 'Which datasheet covers which device.', 'Errata win.', 'Match the revisions.'],
    vo: "One more thing to read: the errata. {s1} Errata are corrections to the datasheet, or to the part itself. The Triceratops sheet says it may mature into a Torosaurus, as light and temperature cycles put holes in its frill. So the frill isn't recommended for use. {s2} So much for the frill. {s3} A table says which devices each datasheet covers. {s4} And the front page's promise, no fenestrae frills, is no longer true. Errata win. Most parts have some: search for the part number and the word errata. {s5} And match versions. Datasheets have revisions, and so do chips.",
    why: 'Errata override the datasheet; revisions must match.',
    svg: () => {
      const EX = 380, EY = 84, EW = 580;
      const body = ['The component Triceratops may mature over time into the', 'Torosaurus as light and temperature cycles cause the frills', 'to develop fenestrae (holes). To work around the issue, the', 'frill is not recommended for use in the Triceratops.'];
      return hd('Errata') +
        box(40, 96, 300, 64, 'p', { fo: 0.05, rx: 8 }) + t(56, 120, 'from the front page, Features:', { s: 13, c: 'd' }) + t(56, 146, '• No fenestrae frills', { s: 17, w: 700 }) +
        fragOut(2, tri(190, 280, { k: 1.4 })) +
        frag(1, sheet(EX, EY, EW, 300, { c: 'r', sw: 2.5 }) + t(EX + 20, EY + 34, 'Analog Triceratops Datasheet Errata', { s: 20, w: 800, c: 'r' }) +
          t(EX + 20, EY + 64, 'Clarifications/corrections to the datasheet:', { s: 15, w: 700 }) +
          body.map((l, k) => t(EX + 20, EY + 92 + k * 22, l, { s: 15, c: 'p' })).join('')) +
        frag(2, tri(190, 280, { k: 1.4, holes: 1 }) + t(190, 382, 'fenestrae (holes)', { a: 'middle', s: 14, c: 'r', w: 700 })) +
        frag(3, R_(EX + 20, EY + 192, EW - 40, 92, 'p', 0.03, { rx: 6, sw: 1.2 }) + t(EX + 34, EY + 214, 'Devices', { s: 14, c: 'd', w: 700 }) + t(EX + 320, EY + 214, 'Datasheet', { s: 14, c: 'd', w: 700 }) +
          t(EX + 34, EY + 242, 'T. horridus, T. prorsus', { s: 15, it: 1 }) + t(EX + 320, EY + 242, 'Analog Triceratops', { s: 15 }) +
          t(EX + 34, EY + 268, 'T. latus, T. utahensis', { s: 15, it: 1 }) + t(EX + 320, EY + 268, 'Analog Torosaurus', { s: 15 })) +
        frag(4, line(52, 141, 250, 141, 'r', { sw: 3 }) + t(40, 190, 'errata win', { s: 20, c: 'r', w: 800 }) +
          t(EX, EY + 330, 'search: part number + “errata”', { s: 16, c: 'p', w: 600 })) +
        frag(5, box(24, 470, 952, 50, 's', { fo: 0.1 }) + t(44, 501, '⚠  Datasheets have revisions; so do chips. Get the datasheet for the revision you have.', { s: 17, c: 'p', w: 600 }));
    } });

  add({ s: 6, ti: 'The tortoise wins', b: '4.7',
    tech: 'A path across the top half: six stations read → write the interface → reread → communication → reread → use the chip (pills joined by dim arrows). Step 1: the flat tortoise walks it (drawn at the start, then at the end). Step 2: a hare sprints past along a dashed line below and stops at a red ✗ "debugging all week". Step 3: right, the front page\'s Features list, greyed, un-greys: "now it makes sense". Step 4: a shelf at the foot: user manual · application notes · vendor code · other people\'s code on the web.',
    mo: ['Read, write, reread.', 'The tortoise.', 'The hare.', 'Now the feature list makes sense.', 'Look around first.'],
    vo: "If you're very lucky, after all that reading you can just use the chip. Usually, you write the driver and reread as you go. {s1} Read, write the interface, reread. Get it talking, reread. Then use the chip. {s2} The tortoise wins this race. The hare skims, writes it all in one go, and debugs it all week. {s3} Once the driver works, go back and read the feature list. Now it makes sense. {s4} And look around before diving in: the user manual, application notes with vendor example code, and other people's code for the same part.",
    why: 'How the reading actually goes: slowly, interleaved with writing the driver.',
    svg: () => {
      const st = ['read', 'write the interface', 'reread', 'communication', 'reread', 'use the chip'];
      const xs = [40, 130, 320, 420, 590, 690];
      return hd('Read slowly, write, reread') +
        st.map((l, k) => pill(xs[k], 100, l, k === 5 ? 'g' : k % 2 ? 'ex' : 'p', { s: 15 }) + (k ? arr(xs[k] - 30, 115, xs[k] - 6, 115, 'd', { sw: 1.8, h: 7 }) : '')).join('') +
        fragOut(1, tortoise(80, 196)) +
        frag(1, tortoise(780, 196) + check(850, 160, 'g', 26) + PA('M100 214 H740', 'g', { sw: 2, dash: 1 })) +
        frag(2, PA('M60 262 H560', 'd', { sw: 2, dash: 1 }) + hare(620, 262) + cross(700, 250, 'r', 30) + t(722, 258, 'debugging all week', { s: 15, c: 'r', w: 700 })) +
        frag(3, g(featCol(560, 320), { op: 0.35 }) + R_(540, 300, 260, 160, 'p', 0.03, { rx: 8, sw: 1.2 })) +
        frag(3, featCol(560, 320, { c: 'i' }) + R_(540, 300, 260, 160, 'g', 0.05, { rx: 8, sw: 2 }) + t(820, 380, 'now it', { s: 18, c: 'g', w: 800 }) + t(820, 404, 'makes sense', { s: 18, c: 'g', w: 800 })) +
        frag(4, line(40, 500, 500, 500, 's', { sw: 3 }) + ['user manual', 'app notes', 'vendor code', 'others’ code'].map((l, k) => book(40 + k * 116, 420, 104, 76, l, k < 3 ? 'pf' : 'ex')).join('') +
          t(40, 532, 'look around before diving in', { s: 14, c: 'd' }));
    } });

  /* ============ S7 · Evaluating parts ============ */
  add({ s: 7, ti: 'Throw parts out fast', b: '4.8',
    tech: 'Left: a pile of datasheet icons above a teal funnel. Step 1: two cards pinned on its rim: must-have (5 V DC supply · works at our temperature) and want (low noise · small). Step 2: the first sheet drops in and is kicked out red: ✗ "needs 120 V AC". Right: step 3: a datasheet card with two empty dashed slots, price and lead time; a phone and a flat vendor icon beside; "price: depends on how many". Step 4: the lead-time slot fills: a calendar "+6 months". Step 5: chips: ask for example code · app notes · help (application engineers).',
    mo: ['Many candidates.', 'Must-haves and wants.', 'Out: needs 120 V AC.', 'Not in the datasheet: price.', 'Or lead time.', 'Ask the vendor.'],
    vo: "Sometimes you choose the part. That's a more advanced skill, usually learned after implementing other people's choices. {s1} The goal is to throw parts out fast. Write down your must-haves and wants first. {s2} If your system runs on 5 V DC, a part that needs 120 V AC is out. Don't study its features. {s3} Two things no datasheet has: price, which depends on how many you buy, {s4} and lead time. The perfect part may be six months away. {s5} For those, talk to the vendor or a distributor, and ask for example code and app notes while you're at it.",
    why: 'Evaluation is elimination, and some facts only the vendor has.',
    svg: () => {
      let pile = ''; for (let k = 0; k < 7; k++) pile += sheet(90 + (k % 4) * 60 + (k > 3 ? 30 : 0), 92 + (k > 3 ? 30 : 0), 52, 66, { lines: 4, ly: 20 });
      return hd('Throw parts out fast') + pile + funnel(220, 210, 300, 180) +
        frag(1, note(40, 410, 190, 74, 'must-have:\n5 V DC supply\nworks at our temperature', 'g', { s: 14 }) + note(250, 410, 160, 58, 'want:\nlow noise, small', 'ex', { s: 14 })) +
        frag(2, sheet(420, 130, 52, 66, { lines: 4, ly: 20, c: 'r' }) + arr(400, 180, 440, 140, 'r', { sw: 2.2 }) + cross(500, 160, 'r', 30) +
          t(420, 226, 'needs 120 V AC', { s: 15, c: 'r', w: 700 }) + t(420, 246, 'out: don’t read on', { s: 14, c: 'd' })) +
        frag(3, line(560, 84, 560, 530, 'k', { sw: 1.5 }) + sheet(600, 110, 220, 260, { title: 'datasheet' }) +
          R_(616, 160, 188, 70, 'd', 0.03, { rx: 6, sw: 1.5, dash: 1 }) + t(630, 184, 'price', { s: 15, c: 'd', w: 700 }) + t(630, 212, 'depends on how many', { s: 14, c: 'p' }) +
          R_(616, 250, 188, 100, 'd', 0.03, { rx: 6, sw: 1.5, dash: 1 }) + t(630, 274, 'lead time', { s: 15, c: 'd', w: 700 }) +
          phone(880, 180, { l: 'vendor' }) + person(880, 330, { c: 'p', l: 'distributor' })) +
        frag(4, calendar(752, 306, '+6 months')) +
        frag(5, t(600, 420, 'ask for:', { s: 15, c: 'd' }) + ['example code', 'app notes', 'help'].map((l, k) => pill(600 + [0, 130, 236][k], 434, l, 'pf', { s: 14 })).join('') +
          t(600, 500, 'application engineers usually like to help', { s: 15, c: 'p' }));
    } });

  const RAT = [['VIN to GND', '−0.3 to +6 V'], ['Output current', '100 mA, momentary'], ['Input current', '10 mA, continuous'], ['Maximum junction temperature', '150 °C'],
    ['Operating temperature range', '−40 to +105 °C'], ['Storage temperature range', '−60 to +150 °C']];
  add({ s: 7, ti: 'First filter: the ratings', b: '4.8',
    tech: 'Left: the redrawn absolute maximum ratings table (joke rows dropped, °C), "over operating free-air temperature range". Step 1: the VIN to GND row lights; a must-have card "5 V DC supply" is compared to it: green ✓; under it "supply range 2.7 V to 5 V sits inside −0.3 to +6 V". Step 2: right: rejected sheets in a pile, each with a sticky note "why it failed" (too hot · 120 V AC · too slow). Step 3: typical characteristics: three questions (fast enough? enough output? noise acceptable?). Step 4: a count gauge: 2–4 finalists ✓ · more than 4: ask purchasing · 0–1: criteria too strict, keep the best two.',
    mo: ['The ratings table.', 'Supply check: passes.', 'Write down why each one fails.', 'Then typical characteristics.', 'Keep two to four.'],
    vo: "The first filter is the sections you skipped as a driver writer: absolute maximum ratings and electrical characteristics. {s1} The Triceratops takes up to six volts on V-in, so a five-volt supply is fine, and its two point seven to five volt range sits inside that limit. {s2} When a part fails, write down why, or you'll reject it again next week. {s3} Next, typical characteristics: fast enough? Enough output? Acceptable noise? {s4} Keep two to four candidates. More than four, ask purchasing. One or none, your criteria may be too strict: keep the best two anyway.",
    why: 'Ratings first, notes on every rejection, and a target of two to four finalists.',
    svg: () => {
      const X = 40, Y = 96, W = 500, RH = 32;
      return hd('First filter: the ratings') +
        R_(X, Y, W, 64 + RAT.length * RH, 'p', 0.03, { rx: 8, sw: 1.5 }) + R_(X, Y, W, 60, 's', 0.2, { rx: 8, sw: 0 }) +
        t(X + 16, Y + 26, 'Absolute maximum ratings', { s: 17, w: 800 }) + t(X + 16, Y + 48, 'over operating free-air temperature range', { s: 13, c: 'd' }) +
        RAT.map((r, k) => line(X + 10, Y + 64 + k * RH, X + W - 10, Y + 64 + k * RH, 'k', { sw: 1 }) + t(X + 16, Y + 86 + k * RH, r[0], { s: 15, c: 'p' }) + t(X + W - 16, Y + 86 + k * RH, r[1], { a: 'end', s: 15, m: 1, c: 'p', w: 600 })).join('') +
        frag(1, R_(X + 4, Y + 66, W - 8, RH - 4, 'g', 0.12, { rx: 4, sw: 2 }) + note(X, 380, 210, 50, 'must-have:\n5 V DC supply', 'g', { s: 14 }) + check(X + 236, 412, 'g', 30) +
          t(X + 270, 400, 'supply range 2.7 V to 5 V', { s: 14, c: 'p' }) + t(X + 270, 420, 'sits inside −0.3 to +6 V', { s: 14, c: 'p' })) +
        frag(2, [0, 1, 2].map(k => sheet(600 + k * 24, 96 + k * 16, 90, 110, { lines: 7, op: 0.7 })).join('') +
          [['too hot', 760, 100], ['120 V AC', 790, 150], ['too slow', 770, 200]].map(([l, x, y]) => note(x, y, 120, 36, l, 'a', { s: 14 })).join('') +
          t(600, 280, 'write down why each one failed', { s: 16, c: 'a', w: 700 })) +
        frag(3, t(600, 330, 'then typical characteristics:', { s: 15, c: 'd' }) + ['fast enough?', 'enough output?', 'noise acceptable?'].map((q, k) => pill(600 + [0, 124, 0][k], 344 + [0, 0, 38][k], q, 'a', { s: 13 })).join('')) +
        frag(4, R_(40, 456, 920, 64, 'g', 0.05, { rx: 10, sw: 1.5 }) + t(60, 484, 'finalists:', { s: 15, c: 'd' }) + t(60, 506, '2 to 4  ✓', { s: 18, c: 'g', w: 800 }) +
          t(240, 484, 'more than 4:', { s: 15, c: 'd' }) + t(240, 506, 'ask purchasing', { s: 16, c: 'p', w: 700 }) +
          t(480, 484, '0 or 1:', { s: 15, c: 'd' }) + t(480, 506, 'criteria too strict: keep the best two', { s: 16, c: 'p', w: 700 }));
    } });

  add({ s: 7, ti: 'The deep round', b: '4.8',
    tech: 'Left: three questions light in turn (steps 1–3): applications like mine? (an underwater sensor icon vs a toaster outline, "?"); performance: new requirements? (three gold mini-graphs A, B, C, each adding a line to a criteria card: temperature · supply · noise); the tricky part of the driver? (a half-typed blue card and a thought bubble "prototype it"). Right, step 4: family: a chip slides aside to reveal a bigger sibling with identical copper pins along one side, "pin-for-pin compatible: headroom". Step 5: comparative literature: the Triceratops Features list beside two other parts\' feature lists, matching lines joined.',
    mo: ['The finalists.', 'Applications like mine?', 'New requirements from performance.', 'The tricky part of the driver.', 'The family: headroom.', 'Now the overview is for you.'],
    vo: "With a few finalists, dig in. {s1} Are the applications like yours? If a part is only sold for underwater sensor networks, find out why before you put it in a toaster. {s2} The performance graphs will show requirements you didn't know you had: temperature, supply, noise. Add them, in priority order. {s3} Find the tricky part of each driver, and prototype a little. You probably are about to write it. {s4} Check the family: is there a pin-for-pin compatible part with more room? Headroom is worth a lot. {s5} And now the feature list at the top is written for you. You've become the reader it expected.",
    why: 'How to read finalists: as if you will write their drivers.',
    svg: () => {
      const q = (k, txt) => t(40, 112 + k * 132, txt, { s: 18, w: 800, c: 'a' });
      const mg = (x, y, l, f) => tplot(x, y, 70, 44, {}) + pl(Array.from({ length: 11 }, (_, i) => [x + i * 7, y + 44 - f(i / 10) * 40]), 'a', { sw: 2 }) + t(x + 35, y + 66, l, { a: 'middle', s: 13, c: 'd', w: 700 });
      const toaster = (x, y) => R_(x - 34, y - 22, 68, 44, 's', 0.12, { rx: 10 }) + line(x - 18, y - 22, x - 18, y - 34, 'nu', { sw: 5 }) + line(x + 10, y - 22, x + 10, y - 34, 'nu', { sw: 5 });
      return hd('The deep round') +
        frag(1, q(0, 'Applications like mine?') + sensor(90, 166, { c: 'pf' }) + PA('M50 196 q10 -6 20 0 t20 0 t20 0 t20 0', 'pf', { sw: 2 }) + t(150, 168, 'vs', { s: 15, c: 'd' }) + toaster(220, 170) + t(276, 178, '?', { s: 28, c: 'a', w: 800 })) +
        frag(2, q(1, 'Performance: new requirements?') + mg(40, 268, 'A: temperature', u => 0.9 - 0.6 * u * u) + mg(150, 268, 'B: supply', u => 0.3 + 0.5 * u) + mg(260, 268, 'C: noise', u => 0.5 + 0.3 * Math.sin(u * 18)) +
          note(380, 254, 160, 82, 'criteria:\n+ temperature\n+ supply, + noise', 'g', { s: 14 })) +
        frag(3, q(2, 'The tricky part of the driver?') + cc(40, 404, ['void tri_init(void) {', '    // …'], { s: 15, gut: 'ii' }) +
          bubble(300, 400, 170, 48, 'prototype it', 'ex', 260, 430, { s: 15 })) +
        frag(4, line(580, 84, 580, 530, 'k', { sw: 1.5 }) + t(610, 112, 'The family', { s: 18, w: 800, c: 'a' }) +
          ic(620, 140, 120, 90, 'part', { pins: { l: 4, r: 4 }, pitch: 18, len: 10 }) + ic(800, 130, 140, 150, 'bigger', { pins: { l: 4, r: 4, b: 3 }, pitch: 18, len: 10 }) +
          t(610, 312, 'pin-for-pin compatible:', { s: 16, c: 'p', w: 700 }) + t(610, 334, 'headroom', { s: 16, c: 'g', w: 800 })) +
        frag(5, t(610, 380, 'Now the overview is for you', { s: 18, w: 800, c: 'a' }) +
          ['Features', 'Features', 'Features'].map((h, k) => R_(610 + k * 118, 396, 104, 110, 'p', 0.04, { rx: 6, sw: 1.2 }) + t(620 + k * 118, 416, h, { s: 13, w: 700, c: 'p' }) +
            [0, 1, 2, 3].map(j => line(620 + k * 118, 432 + j * 18, 700 + k * 118 - (j % 2) * 20, 432 + j * 18, j === 3 ? 'a' : 'd', { sw: 2.5, op: j === 3 ? 1 : 0.6 })).join('')).join('') +
          line(700, 486, 738, 486, 'a', { sw: 1.5, dash: 1 }) + line(818, 486, 856, 486, 'a', { sw: 1.5, dash: 1 }) + t(610, 530, 'compare in minutes', { s: 14, c: 'd' }));
    } });

  /* ============ S8 · Your processor ============ */
  const PERI = [['timers', 'UART', 'SPI', 'ADC'], ['timers', 'timers', 'ADC'], ['UART', 'UART', 'SPI', 'SPI', 'timers'], ['ADC', 'timers']];
  add({ s: 8, ti: 'Your processor is a language', b: '4.9',
    tech: 'Top: a lilac core square "Arm Cortex-M4F" (for example) at left; step 1: it drops into four slate chip outlines (unlabelled), each with a lilac core inside; step 2: each chip grows a different ring of peripheral blocks (timers, UART, SPI, ADC) in different counts. Step 3: off to the side a tiny "8-bit" chip and a large "64-bit" chip, "expect differences". Bottom: step 4: a blue "new language" book ≈ a slate "new processor" chip; then the chip as a library whose interface is a row of lilac register cells: "you read and write registers". Step 5: keywords in three waves (if else while · enum do sizeof · static volatile union) beside lilac register cells filling in the same three waves (2, then 5, then 9).',
    mo: ['The part your software runs on.', 'One core, four chips.', 'Different peripherals around it.', 'Eight-bit to sixty-four-bit.', 'A language; really, a library of registers.', 'Learn registers like keywords.'],
    vo: "The most important part is the one your software runs on. {s1} Several vendors build chips around the same core, for example an Arm Cortex-M4F. {s2} But each surrounds it with different peripherals, and those are where your code talks. {s3} Moving between chips with the same core is easier than going from eight-bit to sixty-four-bit. But expect differences. {s4} Learning a processor is nearly as much work as learning a language. More exactly, it's a big library with an odd interface: registers. {s5} You learn them the way you learned keywords: a few to start, more as you need them, the strange ones last.",
    why: 'The processor as a language, or rather a library whose interface is registers.',
    svg: () => {
      const CX = [200, 368, 536, 704], CY = 96, CW = 156, CH = 134;
      const core = (x, y, s = 1) => R_(x, y, 56 * s, 56 * s, 'sp', 0.3, { rx: 6, sw: 2 });
      const SL = { t: [0, -44], b: [0, 44], l: [-48, 0], r: [48, 0], tl: [-46, -44], tr: [46, -44] };
      const SLOTS = [['t', 'b', 'l', 'r'], ['l', 'r', 't'], ['tl', 'tr', 'l', 'r', 'b'], ['l', 'r']];
      const blocks = (k) => PERI[k].map((p, j) => { const [dx, dy] = SL[SLOTS[k][j]]; const bx = CX[k] + CW / 2 + dx - 26, by = CY + CH / 2 + dy - 10;
        return R_(bx, by, 52, 20, 's', 0.35, { rx: 3, sw: 1.2 }) + t(bx + 26, by + 14, p, { a: 'middle', s: 13, m: 1, c: 'i', w: 600 }); }).join('');
      const kw = [['if', 'else', 'while'], ['enum', 'do', 'sizeof'], ['static', 'volatile', 'union']], wl = ['week one', 'later', 'expert'];
      return hd('Your processor is a language') +
        core(40, 110) + t(68, 186, 'Arm', { a: 'middle', s: 14, c: 'sp', w: 700 }) + t(68, 204, 'Cortex-M4F', { a: 'middle', s: 14, m: 1, c: 'sp', w: 700 }) + t(68, 224, 'for example', { a: 'middle', s: 13, c: 'd' }) +
        frag(1, CX.map(x => R_(x, CY, CW, CH, 's', 0.06, { rx: 10, sw: 2 }) + core(x + CW / 2 - 17, CY + CH / 2 - 17, 0.6)).join('') + arr(104, 138, 192, 140, 'sp', { sw: 2 })) +
        frag(2, CX.map((_, k) => blocks(k)).join('') + t(450, 254, 'same core, different peripherals', { a: 'middle', s: 15, c: 'p', w: 700 })) +
        frag(3, R_(890, 140, 30, 30, 's', 0.2, { rx: 4 }) + t(905, 188, '8-bit', { a: 'middle', s: 13, c: 'd' }) + R_(880, 200, 60, 60, 's', 0.2, { rx: 6 }) + t(910, 276, '64-bit', { a: 'middle', s: 13, c: 'd' })) +
        frag(4, line(40, 296, 960, 296, 'k', { sw: 1.5 }) + book(40, 316, 140, 60, 'new language', 'ex') + t(200, 356, '≈', { s: 30, c: 'p', w: 800 }) +
          ic(240, 320, 120, 52, 'new processor', { pins: { l: 2, r: 2 }, ls: 14, len: 8, pitch: 16 }) + arr(150, 400, 150, 420, 'd') +
          box(40, 424, 330, 104, 'pf', { fo: 0.05, rx: 10 }) + t(56, 448, 'a library with an odd interface:', { s: 15, c: 'pf', w: 700 }) +
          Array.from({ length: 8 }, (_, j) => R_(60 + j * 30, 466, 24, 28, 'sp', 0.3, { rx: 3, sw: 1.4 })).join('') + t(310, 486, 'registers', { s: 14, c: 'sp', w: 700 })) +
        frag(5, kw.map((r, k) => t(420, 336 + k * 72, wl[k], { s: 13, c: 'd' }) + r.map((w, j) => pill(420 + j * 96, 344 + k * 72, w, 'ex', { s: 14, m: 1, w: 88 })).join('')).join('') +
          [2, 5, 9].map((n, k) => Array.from({ length: n }, (_, j) => R_(730 + (j % 9) * 24, 348 + k * 72, 18, 22, 'sp', 0.4, { rx: 3, sw: 1.2 })).join('')).join('') +
          t(730, 336, 'registers, in the same waves', { s: 13, c: 'sp' }));
    } });

  add({ s: 8, ti: 'What to read about your processor', b: '4.9',
    tech: 'Three documents, stacked by size. Step 1: the fat user manual (reference manual) opens to its introduction: "timers: how many? memory: how laid out?". Step 2: a pie over an "Arm core manual" for an STM32F103 (Arm Cortex-M3 core): 88 % not for you · 10 % in the STM32F10x manual · a few % rarely needed (88 + 10 + 2). Step 3: a teal family tab STM32F10x covering F103 and siblings: "read the notes that tell them apart, then your chapters". Step 4: the dev kit guide: a dev kit with a cable to a laptop, compiler and debugger ticking green. Step 5: the slides: three pages flicking to "common applications · available dev kits", "good for choosing, not for coding".',
    mo: ['Pick what gets your time.', 'The vendor\'s user manual.', 'Not the core\'s manual.', 'One manual, a whole family.', 'The dev kit\'s getting started guide.', 'The getting started slides.'],
    vo: "Pick what gets your time. {s1} Start with the vendor's user manual, or reference manual. Its introduction says what the chip can do: how many timers, how memory is laid out. {s2} Get the vendor's manual, not the core's. For an STM32F103, built on an Arm Cortex-M3, about eighty-eight percent of the Arm manual isn't for you. About ten percent is in the vendor's family manual, and the last few percent you'll likely never need. {s3} Read the notes that tell the family apart, then the chapters for your board. {s4} The dev kit's getting started guide sets up your compiler and debugger before your board exists. {s5} And the slides: good for choosing a processor, not for writing code.",
    why: 'Which processor documents to read, and how much of each.',
    svg: () => {
      return hd('What to read about your processor') +
        frag(1, book(40, 90, 210, 300, '', 'pf') + t(150, 140, 'user manual', { a: 'middle', s: 18, c: 'pf', w: 800 }) + t(150, 162, '(reference manual)', { a: 'middle', s: 13, c: 'd' }) +
          box(66, 190, 170, 96, 'p', { fo: 0.04, rx: 6, sw: 1.2 }) + t(80, 212, 'Introduction', { s: 14, w: 700 }) + t(80, 236, 'timers: how many?', { s: 14, c: 'p' }) + t(80, 258, 'memory: how laid out?', { s: 14, c: 'p' })) +
        frag(2, sheet(290, 90, 220, 220, { title: 'Arm core manual', c: 'd' }) +
          pie(400, 210, 70, [{ v: 0.88, c: 'd', fo: 0.35 }, { v: 0.10, c: 'pf', fo: 0.8 }, { v: 0.02, c: 'a', fo: 0.9 }]) +
          t(530, 120, 'for an STM32F103', { s: 15, w: 700 }) + t(530, 140, '(Arm Cortex-M3 core):', { s: 14, c: 'd' }) +
          t(530, 176, '88 %  not for you', { s: 15, c: 'd', w: 700 }) + t(530, 202, '10 %  in the STM32F10x manual', { s: 15, c: 'pf', w: 700 }) + t(530, 228, 'a few %  rarely needed', { s: 15, c: 'a', w: 700 })) +
        frag(3, box(530, 254, 260, 34, 'pf', { fo: 0.2, rx: 6, l: 'STM32F10x family', ls: 15 }) + ['F103', 'F101', 'F105', '…'].map((l, k) => pill(530 + k * 66, 296, l, 's', { s: 13, h: 24, w: 58, m: 1 })).join('') +
          t(40, 420, 'read the notes that tell the family apart,', { s: 15, c: 'p' }) + t(40, 440, 'then the chapters for what’s on your board', { s: 15, c: 'p' })) +
        frag(4, line(40, 466, 640, 466, 'k', { sw: 1 }) + pcb(40, 476, 110, 64, { parts: 1, holes: 1 }) + PA('M150 508 C190 508 200 492 240 492', 'cu', { sw: 2.5 }) + laptop(300, 500) +
          t(380, 494, 'dev kit getting started guide', { s: 15, w: 700 }) + check(392, 524, 'g', 18) + t(406, 523, 'compiler', { s: 14, c: 'g', w: 700, m: 1 }) +
          check(510, 524, 'g', 18) + t(524, 523, 'debugger', { s: 14, c: 'g', w: 700, m: 1 })) +
        frag(5, [0, 1, 2].map(k => sheet(660 + k * 14, 330 + k * 10, 150, 96, { op: 0.6 + k * 0.2 })).join('') +
          t(704, 384, 'common applications', { s: 13, c: 'p', w: 700 }) + t(704, 404, 'available dev kits', { s: 13, c: 'p', w: 700 }) +
          t(860, 340, 'slides:', { s: 14, c: 'd' }) + t(860, 362, 'for choosing,', { s: 14, c: 'g' }) + t(860, 382, 'not coding', { s: 14, c: 'r' }));
    } });

  /* ============ S9 · Outro ============ */
  add({ s: 9, ti: 'Recap', b: '4.10',
    tech: 'Behind, faint: the redrawn Triceratops datasheet top (op 0.12). Five recap rows build, each a colour chip, a bold title and a line: gold plan for dependencies; copper bring up in small steps; teal a datasheet is an API manual; red where to look when things go wrong; green evaluate by elimination. Step 6: the processor chip with its lilac register row, and the last line; then an end band "Purpose-Built · video 4 of 11".',
    mo: ['The datasheet is the API.', 'Plan for dependencies.', 'Bring up in small steps.', 'Read a datasheet like an API manual.', 'Know where to look when things go wrong.', 'Evaluate by elimination.', 'A few registers at a time.'],
    vo: "So: the datasheet is the API. {s1} Plan for dependencies, and write bring-up tests while the boards are made. {s2} Bring up in small steps: one LED before the motor, and tests that run without you. {s3} Read a datasheet like an API manual: the description first, the theory of operation and timing as the driver's author, and the errata. {s4} Know where to look when things go wrong: pinout, pin table, performance, sample schematics. {s5} Evaluate by elimination: ratings first, then two to four finalists. {s6} Your processor is the biggest datasheet of all. Treat it like a new language: a few registers at a time.",
    why: 'The video in five lines, and the one-line answer.',
    svg: () => {
      const R = (f, y, c, title, body) => frag(f, R_(40, y - 22, 10, 46, c, 0.9, { rx: 2, sw: 0 }) + t(64, y - 2, title, { s: 19, w: 700 }) + t(64, y + 20, body, { s: 15, c: 'p' }));
      return hd('The datasheet is the API') +
        g(sheet(640, 84, 320, 300) + tri(700, 140, { k: 0.6 }) + t(750, 132, 'Dino Industries', { s: 15, w: 800, c: 's' }) + R_(656, 170, 288, 36, 's', 0.3, { rx: 4, sw: 0 }) +
          t(800, 195, 'Analog Triceratops', { a: 'middle', s: 20, w: 800 }), { op: 0.08 }) +
        R(1, 104, 'a', 'Plan for dependencies', 'the boards gate part of the software; write bring-up tests while they’re made') +
        R(2, 172, 'cu', 'Bring up in small steps', 'one LED before the motor; tests that run without you become factory tests') +
        R(3, 240, 'pf', 'A datasheet is an API manual', 'description first; theory of operation and timing as the driver’s author; errata') +
        R(4, 308, 'r', 'Know where to look when things go wrong', 'pinout and active-low bars, pin table, performance, sample schematics') +
        R(5, 376, 'g', 'Evaluate by elimination', 'ratings first, then two to four finalists, read as if you’ll write their drivers') +
        frag(6, opaque(0, 420, 1000, 142.5) + ic(40, 432, 130, 64, 'MCU', { pins: { l: 2, r: 2 }, len: 8, pitch: 20 }) + [0, 0, 1, 0, 0, 1, 0, 1].map((b, j) => R_(196 + j * 30, 448, 24, 30, 'sp', b ? 0.55 : 0.08, { rx: 3, sw: 1.4 })).join('') +
          t(460, 470, 'Your processor is the biggest datasheet of all.', { s: 18, w: 700 }) + t(460, 494, 'Treat it like a new language: a few registers at a time.', { s: 16, c: 'sp' }) +
          t(500, 540, 'Purpose-Built · video 4 of 11', { a: 'middle', s: 15, c: 'd' }));
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
