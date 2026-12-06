/* Storyboard data: one entry per frame. Purpose-Built · video 5 of 11: "Boxes, Beeps and Probes".
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 5)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from.
   No code in this part. Every schematic is redrawn in the kit's colours: the example snippet (U1, J1, J3/J4, J5, U8, R1, three
   LEDs, the buses) and a simplified Arduino UNO (X1, X2, U1, U2, U3, ZU4, U5, T1, POWER, ICSP, ICSP1, IOH, IOL, AD).
   Numbers: 10 × 100 ms = 1 s across; 3.3 V at 2 V/div = 1.65 div; 3.3 / 10 = 0.33 V ≈ 0.17 div; 20 V / 0.1 V = 2 V / 0.01 V = 200 steps.
   Identifiers the narration tool doesn't speak (U1, D0, 328P, RXD, ICSP, 100K, 10x …) are written in the vo as they should be said. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, ring, check, cross, spark, chip, verdict, sw,
    ic, wire, led, button, res, cap, gnd, vcc, battery, scope, wave, analog,
    person, cloud, scopeIcon, meter, col, n1 } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'The paper and the board', fam: 'pf' },
    { id: 'S2', name: 'Find the big boxes', fam: 'hw' },
    { id: 'S3', name: 'The small symbols', fam: 'cu' },
    { id: 'S4', name: 'Practice: an Arduino', fam: 'ex' },
    { id: 'S5', name: 'Keep your board safe', fam: 'er' },
    { id: 'S6', name: 'Your own toolbox', fam: 'sp' },
    { id: 'S7', name: 'The multimeter', fam: 'ok' },
    { id: 'S8', name: 'Scopes and analyzers', fam: 'a' },
    { id: 'S9', name: 'Setting up a scope', fam: 'rd' },
    { id: 'S10', name: 'Outro', fam: 'in' },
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
  const lb = (x, y, s, c = 'p', o = {}) => t(x, y, s, { s: 13, m: 1, c, w: 600, ...o });
  const ringAt = f => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }));
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of silence (<gap 4>); only the ring moves.';
  const DK = '#0a0c10', BGc = '#111318';
  const rect = (x, y, w, h, fill, fo = 1, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.rx || 0}" fill="${col(fill)}" fill-opacity="${fo}"` +
    `${o.sc ? ` stroke="${col(o.sc)}" stroke-width="${o.sw || 1.5}"` : ''}${o.dash ? ' stroke-dasharray="6 5"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const path = (d, c, o = {}) => `<path d="${d}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.2}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const dot = (x, y, r, c, op = 1) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${col(c)}" fill-opacity="${op}"/>`;
  const circ = (x, y, r, c, o = {}) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.15}" stroke="${col(c)}" stroke-width="${o.sw || 2}"${o.dash ? ' stroke-dasharray="5 5"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const ell = (x, y, rx, ry, c, o = {}) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${rx}" ry="${ry}" fill="${col(c)}" fill-opacity="${o.fo != null ? o.fo : 0.06}" stroke="${col(c)}" stroke-width="${o.sw || 2}"${o.dash ? ' stroke-dasharray="7 6"' : ''}/>`;
  const rot = (s, x, y, a = 90) => `<g transform="rotate(${a} ${n1(x)} ${n1(y)})">${s}</g>`;
  // a label with an opaque backing, for text laid over a drawing
  const tagBg = (x, y, s, c = 'a', o = {}) => {
    const sz = o.s || 15, w = s.length * sz * (o.m ? 0.6 : 0.55) + 16, x0 = o.a === 'middle' ? x - w / 2 : o.a === 'end' ? x - w + 8 : x - 8;
    return rect(x0, y - sz - 4, w, sz + 12, DK, 0.9, { rx: 5 }) + t(x, y, s, { s: sz, c, w: o.w || 700, m: o.m, a: o.a });
  };
  // seeded pseudo-random numbers
  const rnd = seed => { let s = seed; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); };

  /* ---- small schematic symbols, drawn about their centre, horizontal ---- */
  const diode = (x, y, o = {}) => {
    const L = (o.len || 40) / 2, c = o.c || 's';
    const s = line(x - L, y, x - 9, y, 'cu', { sw: 2.5 }) + line(x + 8, y, x + L, y, 'cu', { sw: 2.5 }) +
      `<polygon points="${x - 9},${y - 10} ${x - 9},${y + 10} ${x + 8},${y}" fill="${col(c)}" fill-opacity="0.15" stroke="${col(c)}" stroke-width="2.2" stroke-linejoin="round"/>` + line(x + 8, y - 10, x + 8, y + 10, c, { sw: 2.6 });
    return o.v ? rot(s, x, y) : s;
  };
  const swS = (x, y, o = {}) => {
    const L = (o.len || 48) / 2, c = o.c || 's';
    const s = line(x - L, y, x - 13, y, 'cu', { sw: 2.5 }) + line(x + 13, y, x + L, y, 'cu', { sw: 2.5 }) + dot(x - 13, y, 3.4, 'cu') + dot(x + 13, y, 3.4, 'cu') + line(x - 13, y, x + 11, y - 13, c, { sw: 2.6 });
    return o.v ? rot(s, x, y) : s;
  };
  const ind = (x, y) => line(x - 32, y, x - 20, y, 'cu', { sw: 2.5 }) + line(x + 20, y, x + 32, y, 'cu', { sw: 2.5 }) +
    path(`M${x - 20} ${y} a5 5 0 0 1 10 0 a5 5 0 0 1 10 0 a5 5 0 0 1 10 0 a5 5 0 0 1 10 0`, 's', { sw: 2.4 });
  const invS = (x, y, o = {}) => line(x - 32, y, x - 14, y, 'cu', { sw: 2.5 }) + line(x + 16, y, x + 32, y, 'cu', { sw: 2.5 }) +
    path(`M${x - 14} ${y - 13} L${x - 14} ${y + 13} L${x + 8} ${y} Z`, o.c || 's', { fill: o.c || 's', fo: 0.12, sw: 2.2 }) + circ(x + 12, y, 4, o.c || 's', { sw: 2 });
  const opamp = (x, y, o = {}) => { const c = o.c || 's';
    return line(x - 38, y - 10, x - 22, y - 10, 'cu', { sw: 2.5 }) + line(x - 38, y + 10, x - 22, y + 10, 'cu', { sw: 2.5 }) + line(x + 22, y, x + 36, y, 'cu', { sw: 2.5 }) +
      path(`M${x - 22} ${y - 24} L${x - 22} ${y + 24} L${x + 22} ${y} Z`, c, { fill: c, fo: o.fo != null ? o.fo : 0.12, sw: 2.2 }) +
      t(x - 15, y - 5, '+', { s: 13, c: 'p', w: 700 }) + t(x - 15, y + 15, '−', { s: 13, c: 'p', w: 700 }); };
  const tpS = (x, y, c = 'cu') => line(x - 30, y, x + 2, y, 'cu', { sw: 2.5 }) + circ(x + 9, y, 7, c, { sw: 2.5 });
  const pullS = (x, y, up) => line(x - 34, y, x, y, 'cu', { sw: 2.5 }) + dot(x, y, 4, 'cu') +
    (up ? res(x, y - 22, { v: 1, len: 44 }) + vcc(x, y - 44, { l: ' ' }) : res(x, y + 22, { v: 1, len: 44 }) + gnd(x, y + 44));
  const andP = (x, y) => `M${x - 18} ${y - 16} H${x} A16 16 0 0 1 ${x} ${y + 16} H${x - 18} Z`;
  const orP = (x, y) => `M${x - 20} ${y - 16} Q${x - 10} ${y} ${x - 20} ${y + 16} Q${x + 6} ${y + 16} ${x + 18} ${y} Q${x + 6} ${y - 16} ${x - 20} ${y - 16} Z`;
  const gate = (x, y, k) => {
    const ins = (k === 'NOT' ? [0] : [-8, 8]).map(d => line(x - 32, y + d, x - (k[k.length - 2] === 'O' || k === 'OR' ? 16 : 18), y + d, 'cu', { sw: 2.5 })).join('');
    const bub = k[0] === 'N' && k !== 'NOT' ? circ(x + 21, y, 4, 's') : '';
    if (k === 'NOT') return invS(x, y);
    const body = path(k.includes('AND') ? andP(x, y) : orP(x, y), 's', { fill: 's', fo: 0.12, sw: 2.2 });
    return ins + body + bub + line(x + (bub ? 25 : 17), y, x + 34, y, 'cu', { sw: 2.5 });
  };
  const trans = (x, y, o = {}) => { const c = o.c || 's';
    return circ(x, y, 18, c, { fill: c, fo: o.fo != null ? o.fo : 0.08, sw: 2 }) + line(x - 30, y, x - 6, y, 'cu', { sw: 2.5 }) + line(x - 6, y - 10, x - 6, y + 10, c, { sw: 2.6 }) +
      line(x - 6, y - 4, x + 8, y - 13, c, { sw: 2.2 }) + line(x + 8, y - 13, x + 8, y - 26, 'cu', { sw: 2.5 }) +
      line(x - 6, y + 4, x + 8, y + 13, c, { sw: 2.2 }) + line(x + 8, y + 13, x + 8, y + 26, 'cu', { sw: 2.5 }); };
  // a pin header: cols × rows of copper dots in a slate outline
  const hdr = (x, y, cols, rows, o = {}) => {
    const p = o.p || 12, w = cols * p + 8, h = rows * p + 8, c = o.c || 's';
    let s = rect(x, y, w, h, c, o.fo != null ? o.fo : 0.12, { rx: 3, sc: c, sw: o.sw || 1.8 });
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) s += dot(x + 4 + p / 2 + i * p, y + 4 + p / 2 + j * p, 2.6, o.dc || 'cu');
    return s;
  };
  hdr.y = (y, j, p = 12) => y + 4 + p / 2 + j * p;
  hdr.x = (x, i, p = 12) => x + 4 + p / 2 + i * p;

  /* ================= the example schematic, redrawn ================= */
  // panel 30..850 × 76..546; parts are drawn by key so a frame can light one up over a dimmed copy
  const PX = 30, PY = 76, PW = 820, PH = 470;
  const panelBg = () => rect(PX, PY, PW, PH, DK, 1, { rx: 10, sc: 'k', sw: 1.5 });
  const dimAll = (op = 0.74) => rect(PX, PY, PW, PH, DK, op, { rx: 10 });
  const UX = 340, UY = 170, UW = 140, UH = 250, UO = { pins: { l: 10, r: 10, b: 3 }, pitch: 23, len: 16 };
  const UP = (sd, i) => ic.pin(UX, UY, UW, UH, UO, sd, i);
  const SN = {
    u1: (c, lab) => ic(UX, UY, UW, UH, '', { ...UO, c: c || 's', fo: c ? 0.24 : 0.14 }) +
      (lab ? lb(410, 162, 'U1', c || 'p', { a: 'middle', s: 14 }) + lb(410, 299, 'AT91R40008-66AI', c ? 'i' : 'p', { a: 'middle' }) : ''),
    abus: (c, lab) => { const k = c || 'cu'; let s = '';
      for (let i = 0; i < 8; i++) { const [x, y] = UP('l', i); s += wire([[x, y], [296, y]], { c: k }) + dot(296, y, 3, k); }
      s += line(296, UP('l', 7)[1], 296, PY + 10, k, { sw: c ? 6 : 5 }) + path(`M290 ${PY + 18} L296 ${PY + 8} L302 ${PY + 18}`, k, { sw: 2.5 });
      return s + (lab ? lb(304, 112, 'A0, A1, …', c || 'p') : ''); },
    dbus: (c, lab) => { const k = c || 'cu'; let s = '';
      for (let i = 0; i < 5; i++) { const [x, y] = UP('r', i); s += wire([[x, y], [524, y]], { c: k }) + dot(524, y, 3, k); }
      s += line(524, UP('r', 4)[1], 524, PY + 10, k, { sw: c ? 6 : 5 }) + path(`M518 ${PY + 18} L524 ${PY + 8} L530 ${PY + 18}`, k, { sw: 2.5 });
      return s + (lab ? lb(532, 112, 'D0–D15', c || 'p') : ''); },
    j1: (c, lab) => { const k = c || 'cu', [x5, y5] = UP('r', 5), [x6, y6] = UP('r', 6);
      return wire([[x5, y5], [572, y5], [572, 190], [650, 190]], { c: k }) + wire([[x6, y6], [590, y6], [590, 214], [650, 214]], { c: k }) +
        hdr(650, 166, 2, 10, { p: 11.6, c: c || 's', fo: c ? 0.25 : 0.12 }) +
        (lab ? lb(674, 158, 'J1', c || 'p', { a: 'middle', s: 14 }) + lb(674, 304, 'HEADER 10X2', 'd', { a: 'middle' }) +
          ['nTRST', 'TDI', 'TMS', 'TCK', 'TDO', 'nRESET'].map((n, i) => lb(706, 184 + i * 17, n, c ? 'i' : 'd')).join('') : ''); },
    u8: (c, lab) => { const k = c || 'cu', o = { pins: { l: 2, r: 2 }, pitch: 23, len: 12 }, [a0, a1] = [UP('r', 7), UP('r', 8)];
      return wire([a0, [588, a0[1]]], { c: k }) + wire([a1, [588, a1[1]]], { c: k }) + ic(600, 333, 70, 62, '', { ...o, c: c || 's', fo: c ? 0.25 : 0.14 }) +
        wire([[682, a0[1]], [760, a0[1]]], { c: k }) + wire([[682, a1[1]], [760, a1[1]]], { c: k }) +
        rect(760, 316, 40, 108, c || 's', c ? 0.25 : 0.12, { rx: 8, sc: c || 's', sw: 1.8 }) +
        [0, 1, 2, 3, 4].map(j => dot(772, 332 + j * 19, 2.6, 'cu')).join('') + [0, 1, 2, 3].map(j => dot(788, 341 + j * 19, 2.6, 'cu')).join('') +
        (lab ? lb(635, 325, 'U8', c || 'p', { a: 'middle', s: 14 }) + lb(780, 308, 'J5', c || 'p', { a: 'middle', s: 14 }) + lb(780, 442, 'DB9', 'd', { a: 'middle' }) +
          lb(542, a0[1] - 5, 'TXD', c ? 'i' : 'd') + lb(542, a1[1] - 5, 'RXD', c ? 'i' : 'd') : ''); },
    leds: (c, lab) => { const k = c || 'cu', xs = [364, 410, 456]; let s = '';
      [0, 1, 2].forEach(i => { const [px, py] = UP('b', i), cx = xs[i];
        s += wire(px === cx ? [[px, py], [cx, 450]] : [[px, py], [px, 442], [cx, 442], [cx, 450]], { c: k }) + res(cx, 466, { v: 1, len: 32 }) +
          led(cx, 504, { v: 1, len: 32, on: !!c, c: c || 'r' }) + gnd(cx, 520); });
      return s + (lab ? lb(480, 471, '110 Ω', 'd') : ''); },
    r1: (c, lab) => { const [x, y] = UP('l', 9), k = c || 'cu';
      return wire([[x, y], [250, y], [250, 405]], { c: k }) + res(250, 425, { v: 1, len: 40 }) + gnd(250, 445) +
        (lab ? lb(266, 424, 'R1', c || 'p') + lb(266, 440, '100K', c ? 'i' : 'd') : ''); },
    power: (c, lab) => { const k = c || 'cu', o = { pins: { l: 2, r: 1 }, pitch: 22, len: 8 };
      return rect(44, 296, 176, 238, c || 'd', 0.03, { rx: 8, sc: c || 'k', sw: 1.4, dash: 1 }) +
        hdr(56, 338, 1, 2, { p: 14, c: c || 's' }) + rect(52, 428, 40, 44, c || 's', 0.12, { rx: 6, sc: c || 's', sw: 1.8 }) + circ(72, 450, 10, c || 's', { sw: 2 }) +
        wire([[78, 352], [100, 352]], { c: k }) + diode(118, 352, { len: 36 }) + wire([[136, 352], [152, 352], [152, 403], [158, 403]], { c: k }) +
        wire([[92, 450], [106, 450]], { c: k }) + diode(124, 450, { len: 36 }) + wire([[142, 450], [146, 450], [146, 425], [158, 425]], { c: k }) +
        ic(166, 384, 44, 60, '', { ...o, c: c || 's', fo: c ? 0.25 : 0.14 }) +
        wire([[218, 414], [228, 414], [228, 372]], { c: k }) + swS(228, 348, { v: 1 }) + wire([[228, 324], [228, 312]], { c: k }) + line(216, 312, 240, 312, 's', { sw: 2.8 }) +
        (lab ? lb(56, 318, 'Power In', c || 'p', { s: 14 }) + lb(98, 366, 'J3', 'd') + lb(70, 492, 'J4', 'd', { a: 'middle' }) + lb(118, 336, 'D1', 'd', { a: 'middle' }) +
          lb(124, 434, 'D2', 'd', { a: 'middle' }) + lb(188, 466, 'U5', 'd', { a: 'middle' }) + lb(198, 352, 'SW1', 'd', { a: 'end' }) : ''); },
    caps: () => { let s = wire([[604, 96], [840, 96]]) + wire([[604, 148], [840, 148]]);
      for (let i = 0; i < 6; i++) s += cap(620 + i * 42, 122, { v: 1, len: 52 }) + dot(620 + i * 42, 96, 3, 'cu') + dot(620 + i * 42, 148, 3, 'cu');
      return s; },
    note: (c, lab) => rect(60, 90, 190, 84, c || 'd', c ? 0.1 : 0.03, { rx: 4, sc: c || 'd', sw: 1.4 }) +
      (lab ? lb(70, 110, 'Processor I/Os', c || 'p') : rect(70, 101, 110, 8, 'd', 0.5, { rx: 2 })) +
      [150, 118, 136].map((w, i) => rect(70, 124 + i * 15, w, 6, c || 'd', c ? 0.6 : 0.35, { rx: 2 })).join(''),
  };
  const SNK = ['note', 'caps', 'abus', 'dbus', 'power', 'r1', 'j1', 'u8', 'leds', 'u1'];
  // filler for the cold open: more wires, resistors and capacitors in the gaps, so the page reads as dense
  const filler = () => {
    const R = rnd(17); let s = '';
    const zones = [[66, 196, 190, 86], [560, 440, 110, 90], [690, 456, 150, 80], [760, 160, 80, 120], [300, 436, 40, 100], [560, 168, 60, 120]];
    zones.forEach(([x, y, w, h], zi) => {
      const n = Math.max(2, Math.floor(w * h / 3200));
      for (let i = 0; i < n; i++) {
        const yy = n1(y + 10 + R() * (h - 20)), x1 = x + R() * w * 0.3, x2 = x + w * (0.7 + R() * 0.3), xm = (x1 + x2) / 2, kind = (i + zi) % 3;
        s += line(x1, yy, x2, yy, 'cu', { sw: 2 });
        if (kind === 0 && x2 - x1 > 50) s += rect(xm - 18, yy - 9, 36, 18, DK, 1) + res(xm, yy, { len: 36 }).replace(/stroke-width="2.5"/g, 'stroke-width="2"');
        else if (kind === 1) s += rect(xm - 8, yy - 14, 16, 28, DK, 1) + line(xm - 4, yy - 12, xm - 4, yy + 12, 's', { sw: 2.5 }) + line(xm + 4, yy - 12, xm + 4, yy + 12, 's', { sw: 2.5 });
        else s += dot(x1, yy, 3, 'cu') + line(x1, yy, x1, yy + 14, 'cu', { sw: 2 });
      }
    });
    return s;
  };
  const snippet = (o = {}) => panelBg() + (o.dense ? filler() : '') + SNK.map(k => SN[k](null, o.lab !== false)).join('');
  // the whole snippet, scaled into a box at (x, y)
  const miniSnip = (x, y, k, inner) => g(inner, { x: x - PX * k, y: y - PY * k, k });

  /* ================= the Arduino UNO, simplified ================= */
  const A3 = { pins: { l: 4, r: 4, t: 2, b: 2 }, pitch: 22, len: 10 }, AZ = { pins: { l: 6, r: 10, t: 2 }, pitch: 17, len: 10 };
  const A3P = (sd, i) => ic.pin(170, 318, 160, 124, A3, sd, i), AZP = (sd, i) => ic.pin(480, 312, 160, 190, AZ, sd, i);
  const IOH = [770, 230], IOL = [770, 356], AD = [770, 460];
  const AR = {
    // the power section: barrel jack, diode, two regulators, the op-amp, the transistor, the ON LED
    power: (c) => wire([[102, 126], [132, 126]]) + diode(150, 126, { len: 36 }) + wire([[168, 126], [196, 126]]) +
      rect(48, 104, 54, 44, 's', 0.12, { rx: 6, sc: 's', sw: 1.8 }) + circ(75, 126, 11, 's') + lb(75, 98, 'X1', 'p', { a: 'middle' }) + lb(48, 168, 'POWERSUPPLY_DC21MMX', 'd') +
      rect(196, 104, 124, 46, 's', 0.14, { rx: 6, sc: 's', sw: 2 }) + lb(258, 131, 'NCP1117ST50T3G', 'p', { a: 'middle' }) + lb(258, 98, 'U1', 'p', { a: 'middle' }) +
      wire([[320, 126], [370, 126]], { j: [[345, 126]] }) + lb(345, 118, '+5V', 'd', { a: 'middle' }) +
      rect(370, 104, 118, 46, 's', 0.14, { rx: 6, sc: 's', sw: 2 }) + lb(429, 131, 'LP2985-33DBVR', 'p', { a: 'middle' }) + lb(429, 98, 'U2', 'p', { a: 'middle' }) +
      wire([[488, 126], [542, 126], [542, 116]], { j: [[514, 126]] }) + lb(536, 117, '+3V3', 'd', { a: 'end' }) +
      opamp(580, 126, { c: c && c.op }) + lb(580, 96, 'U5', 'p', { a: 'middle' }) + lb(580, 168, 'LMV358', 'd', { a: 'middle' }) +
      wire([[616, 126], [650, 126]]) + trans(680, 126, { c: c && c.op }) + lb(704, 104, 'T1', 'p') + lb(680, 168, 'FDN340P', 'd', { a: 'middle' }) +
      wire([[688, 100], [688, 92], [760, 92], [760, 126]]) + led(782, 126, { len: 44, c: 'g', on: !!(c && c.led) }) + lb(812, 131, 'ON', c && c.led ? 'g' : 'p') +
      wire([[497, 214], [497, 172], [345, 172], [345, 126]]) + wire([[514, 214], [514, 126]]),
    hdrP: () => hdr(480, 214, 8, 1, { p: 17 }) + lb(472, 230, 'POWER', 'p', { a: 'end' }),
    icsp: (c) => hdr(220, 246, 3, 2, { p: 16, c: c || 's', fo: c ? 0.3 : 0.12 }) + wire([[A3P('t', 0)[0], 286], A3P('t', 0)]) + wire([[A3P('t', 1)[0], 286], A3P('t', 1)]) +
      lb(212, 268, 'ICSP1', c || 'p', { a: 'end' }) +
      hdr(530, 250, 3, 2, { p: 16, c: c || 's', fo: c ? 0.3 : 0.12 }) + wire([[AZP('t', 0)[0], 290], AZP('t', 0)]) + wire([[AZP('t', 1)[0], 290], AZP('t', 1)]) +
      lb(598, 272, 'ICSP', c || 'p'),
    x2: (c) => rect(48, 340, 56, 80, c || 's', c ? 0.25 : 0.12, { rx: 6, sc: c || 's', sw: 2 }) + rect(60, 360, 32, 40, DK, 1, { rx: 3, sc: c || 's', sw: 1.5 }) +
      lb(76, 334, 'X2', c || 'p', { a: 'middle' }) + lb(76, 440, 'USB-B_TH', 'd', { a: 'middle' }),
    usb: (c, lab) => wire([[104, 369], A3P('l', 1)], { c: c || 'cu' }) + wire([[104, 391], A3P('l', 2)], { c: c || 'cu' }) +
      (lab ? lb(132, 363, 'D+', c || 'd', { a: 'middle' }) + lb(132, 385, 'D−', c || 'd', { a: 'middle' }) : ''),
    u3: (c) => ic(170, 318, 160, 124, '', { ...A3, c: c || 's', fo: c ? 0.26 : 0.14 }) + lb(250, 384, 'ATMEGA16U2-MU(R)', c ? 'i' : 'p', { a: 'middle' }) + lb(176, 312, 'U3', c || 'p'),
    ser: (c, lab) => { const k = c || 'cu', [ax, ay] = A3P('r', 0), [bx, by] = A3P('r', 1), [rx, ry] = AZP('l', 0), [tx, ty] = AZP('l', 1);
      return wire([[ax, ay], [400, ay]], { c: k }) + res(420, ay, { len: 40 }) + wire([[440, ay], [458, ay], [458, ry], [rx, ry]], { c: k }) +
        wire([[bx, by], [400, by]], { c: k }) + res(420, by, { len: 40 }) + wire([[440, by], [450, by], [450, ty], [tx, ty]], { c: k }) +
        (lab ? lb(344, ay - 6, 'M8RXD', c || 'd') + lb(344, by - 6, 'M8TXD', c || 'd') + lb(488, ry + 4, '(RXD)PD0', c ? 'i' : 'd') + lb(488, ty + 4, '(TXD)PD1', c ? 'i' : 'd') : ''); },
    zu4: (c) => ic(480, 312, 160, 190, '', { ...AZ, c: c || 's', fo: c ? 0.26 : 0.14 }) + lb(560, 430, 'ATMEGA328P-PU', c ? 'i' : 'p', { a: 'middle' }) + lb(486, 306, 'ZU4', c || 'p'),
    io: (c) => { const k = c || 'cu'; let s = '';
      for (let i = 0; i < 5; i++) { const [x, y] = AZP('r', i), ty = hdr.y(IOH[1], 5 + i, 11), xm = 690 + i * 10; s += wire([[x, y], [xm, y], [xm, ty], [IOH[0], ty]], { c: k }); }
      for (let i = 0; i < 5; i++) { const [x, y] = AZP('r', 5 + i), ty = hdr.y(IOL[1], i, 11), xm = 732 + i * 8; s += wire([[x, y], [xm, y], [xm, ty], [IOL[0], ty]], { c: k }); }
      return s; },
    hdrs: (c) => hdr(IOH[0], IOH[1], 1, 10, { p: 11, c: c || 's', fo: c ? 0.3 : 0.12 }) + hdr(IOL[0], IOL[1], 1, 8, { p: 11, c: c || 's', fo: c ? 0.3 : 0.12 }) +
      hdr(AD[0], AD[1], 1, 6, { p: 11, c: c || 's', fo: c ? 0.3 : 0.12 }) +
      lb(798, IOH[1] + 18, 'IOH', c || 'p') + lb(798, IOL[1] + 18, 'IOL', c || 'p') + lb(798, AD[1] + 18, 'AD', c || 'p'),
    leds: (on) => { const [b0x, b0y] = A3P('b', 0), [b1x, b1y] = A3P('b', 1);
      return wire([[b0x, b0y], [b0x, 466], [214, 466], [214, 478]]) + wire([[b1x, b1y], [b1x, 466], [286, 466], [286, 478]]) +
        led(214, 496, { v: 1, len: 36, on, c: 'sw' }) + led(286, 496, { v: 1, len: 36, on, c: 'sw' }) + lb(198, 501, 'TX', on ? 'sw' : 'p', { a: 'end' }) + lb(312, 501, 'RX', on ? 'sw' : 'p') +
        wire([[AZP('r', 9)[0] - 10, 502], [660, 522], [680, 522]]) + led(700, 522, { len: 40, on, c: 'sw' }) + lb(726, 527, 'L', on ? 'sw' : 'p'); },
    ticks: () => [[110, 230], [330, 228], [395, 290], [140, 520], [370, 478], [420, 518], [660, 214], [700, 270], [612, 522], [720, 186], [270, 186], [400, 224]]
      .map(([x, y], i) => i % 2 ? `<g opacity=".32">${res(x, y, { len: 40 })}</g>` : `<g opacity=".32">${cap(x, y, { len: 30 })}</g>`).join(''),
  };
  const ardu = (o = {}) => panelBg() + AR.ticks() + AR.power() + AR.hdrP() + AR.icsp() + AR.x2() + AR.usb(null, o.lab) + AR.u3() + AR.ser(null, o.lab) + AR.zu4() + AR.io() + AR.hdrs() + AR.leds(false);

  /* ---- the board, icons and instruments ---- */
  // a flat board icon (top view): slate PCB, a chip, header pins, an LED; about 150 × 100 at k = 1, (x, y) its centre
  const brd = (x, y, k = 1, o = {}) => g(rect(-75, -50, 150, 100, 's', 0.1, { rx: 10, sc: 's', sw: 2.2 }) +
    [-54, -40, -26, -12, 2, 16, 30, 44].map(px => rect(px, -42, 8, 8, 'cu', 0.9, { rx: 1 })).join('') +
    rect(-30, -14, 52, 38, 's', 0.3, { rx: 4, sc: 's', sw: 2 }) + [-6, 4, 14].map(py => line(-36, py, -30, py, 'cu', { sw: 2 }) + line(22, py, 28, py, 'cu', { sw: 2 })).join('') +
    dot(48, 22, 5, o.on ? 'r' : 's', o.on ? 1 : 0.6) + circ(-62, 38, 4, 's', { sw: 1.5 }) + circ(62, -38, 0.1, 's', { sw: 0 }) +
    (o.n ? t(0, 12, o.n, { a: 'middle', s: 20, w: 800, c: 'p' }) : ''), { x, y, k });
  // the board seen from the side: a thin slab with a chip on top, (x, y) the slab's top-left, w wide
  const slab = (x, y, w) => rect(x, y, w, 14, 's', 0.3, { rx: 3, sc: 's', sw: 2 }) + rect(x + w * 0.32, y - 18, w * 0.3, 18, 's', 0.45, { rx: 3, sc: 's', sw: 2 }) +
    [0.36, 0.44, 0.52].map(f => line(x + w * f, y - 18, x + w * f, y - 22, 'cu', { sw: 2 })).join('') + rect(x + w * 0.08, y - 8, 30, 8, 'cu', 0.8, { rx: 1 });
  // a probe: its tip at (x, y), the body back along (ux, uy)
  const probe = (x, y, c, ux = -0.5, uy = -0.87) => line(x, y, x + ux * 14, y + uy * 14, 'p', { sw: 2 }) + line(x + ux * 14, y + uy * 14, x + ux * 64, y + uy * 64, c, { sw: 8 }) +
    line(x + ux * 30, y + uy * 30 - 0, x + ux * 30 + uy * 0, y + uy * 30, c, { sw: 12, op: 0.6 });
  const lead = (x1, y1, x2, y2, c, bend = 60) => path(`M${n1(x1)} ${n1(y1)} Q${n1((x1 + x2) / 2)} ${n1(Math.max(y1, y2) + bend)} ${n1(x2)} ${n1(y2)}`, c, { sw: 2.5 });
  // the big multimeter: body (x, y) top-left, 210 × 320
  const DMV = { V: [-56, -30], O: [0, -62], A: [56, -30], OFF: [-50, 38] };
  const dmm = (x, y, o = {}) => {
    const cx = x + 105, cy = y + 186;
    const lab = (k, s) => { const [dx, dy] = DMV[k], on = o.pos === k; return t(cx + dx * 1.18, cy + dy * 1.18 + 6, s, { a: 'middle', s: k === 'OFF' ? 13 : 17, w: 800, c: on ? 'a' : 'd', m: 1 }); };
    return rect(x, y, 210, 320, 's', 0.12, { rx: 18, sc: 's', sw: 2.5 }) + rect(x + 18, y + 20, 174, 66, DK, 1, { rx: 6, sc: 's', sw: 1.5 }) +
      circ(cx, cy, 40, 's', { fill: 's', fo: 0.2, sw: 2.5 }) + lab('V', 'V') + lab('O', 'Ω') + lab('A', 'mA') + lab('OFF', 'OFF') +
      path(`M${cx + 14} ${cy - 80} a6 6 0 0 1 0 10 M${cx + 20} ${cy - 83} a9 9 0 0 1 0 16 M${cx + 26} ${cy - 86} a12 12 0 0 1 0 22`, o.pos === 'O' ? 'a' : 'd', { sw: 2 }) +
      circ(x + 70, y + 288, 10, 'd', { fill: DK, fo: 1, sw: 3 }) + circ(x + 140, y + 288, 10, 'r', { fill: DK, fo: 1, sw: 3 }) +
      t(x + 70, y + 266, 'COM', { a: 'middle', s: 13, c: 'd', m: 1 }) + t(x + 140, y + 266, '+', { a: 'middle', s: 16, c: 'r', m: 1, w: 800 });
  };
  const dmmPtr = (x, y, k) => { const cx = x + 105, cy = y + 186, [dx, dy] = DMV[k], L = Math.hypot(dx, dy);
    return line(cx, cy, cx + dx / L * 34, cy + dy / L * 34, 'a', { sw: 5 }) + dot(cx, cy, 6, 'a'); };
  const dmmRead = (x, y, v, u, c = 'a') => rect(x + 20, y + 22, 170, 62, DK, 1, { rx: 5 }) +
    t(x + 150, y + 68, v, { a: 'end', s: 36, m: 1, w: 700, c }) + t(x + 156, y + 68, u, { s: 18, m: 1, w: 700, c });
  const beep = (x, y, c = 'a') => path(`M${x - 12} ${y - 6} h7 l9 -8 v28 l-9 -8 h-7 Z`, c, { fill: c, fo: 0.3, sw: 2 }) +
    path(`M${x + 9} ${y - 4} a7 7 0 0 1 0 12 M${x + 14} ${y - 9} a12 12 0 0 1 0 22`, c, { sw: 2.2 });
  // a rotary knob with a pointer at angle a (degrees, 0 = up)
  const knob = (x, y, r, a, c = 's') => circ(x, y, r, c, { fill: c, fo: 0.18, sw: 2.5 }) +
    line(x, y, x + Math.sin(a * Math.PI / 180) * (r - 6), y - Math.cos(a * Math.PI / 180) * (r - 6), 'a', { sw: 4 }) + dot(x, y, 4, 'a');
  // the title band
  const titleCard = () => rect(0, 196, 1000, 170, BGc, 0.96) + t(500, 286, 'Boxes, Beeps and Probes', { a: 'middle', s: 56, w: 800 }) +
    t(500, 330, 'Purpose-Built · video 5 of 11', { a: 'middle', s: 18, c: 'd' });

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'An eye chart with hieroglyphics', b: '5.1',
    tech: 'A dense copper-on-black schematic fills the frame: the example snippet redrawn with no labels (a big processor box, a 20-pin header, a serial chip and 9-pin connector, three LEDs, rows of capacitors, buses leaving the page, the power corner) plus filler wires, resistors and capacitors in the gaps. Step 1: three words drift over it in grey: boxes · lines · symbols. Step 2: the power corner outlined in dashed gold, tag "sheet 1 is often power: not where software starts".',
    mo: ['An unreadable schematic.', 'Boxes, lines, symbols.', 'Sheet one: power.'],
    vo: "If you come from software, this is what a schematic looks like. {s1} Boxes, lines and little symbols, packed edge to edge: an eye chart with hieroglyphics. {s2} And if you start on the first sheet, you'll often land in the power circuitry, the part a software person cares about least.",
    why: 'The fear first: a page of hardware that looks unreadable.',
    svg: () => hd('A schematic') + snippet({ lab: false, dense: true }) +
      frag(1, tagBg(120, 250, 'boxes', 'p', { s: 30, w: 800 }) + tagBg(560, 300, 'lines', 'p', { s: 30, w: 800 }) + tagBg(690, 470, 'symbols', 'p', { s: 30, w: 800 })) +
      frag(2, rect(40, 290, 190, 250, 'a', 0.08, { rx: 10, sc: 'a', sw: 2.5, dash: 1 }) + tagBg(240, 530, 'sheet 1 is often power: not where software starts', 'a', { s: 15 })) });

  add({ s: 0, ti: 'What does this schematic do?', b: '5.1',
    tech: 'The same schematic, dimmed. A question card drops into the centre: "What does this schematic do?". Step 1: under it, the plan in three lines with small icons: read it (boxes first, then a few symbols); keep it safe; measure it (a meter icon and a scope icon). Step 2: the title band: Boxes, Beeps and Probes · Purpose-Built · video 5 of 11.',
    mo: ['The question.', 'How to read it, and the tools.', 'Title: Boxes, Beeps and Probes · video 5 of 11.'],
    vo: "Sooner or later, someone hands you one and asks: what does this schematic do? {s1} By the end of this video you'll have a way to answer: where to look first, and which few symbols to read. Then we'll keep the board safe, and open a toolbox: a meter that beeps, and a scope with probes. {s2} Boxes, beeps and probes.",
    why: 'States the question the video answers, and names the video.',
    svg: () => hd('A schematic') + snippet({ lab: false, dense: true }) + dimAll(0.8) +
      rect(200, 96, 600, 86, BGc, 1, { rx: 14, sc: 'a', sw: 2.5 }) + t(500, 150, 'What does this schematic do?', { a: 'middle', s: 32, w: 800 }) +
      frag(1, fragOut(2, rect(200, 236, 600, 280, BGc, 0.96, { rx: 14, sc: 'k', sw: 1.5 }) +
        g(SN.u1('s', false), { x: 255 - 340 * 0.16, y: 268 - 170 * 0.16, k: 0.16 }) + t(300, 296, 'Read it: the biggest boxes first, then a few symbols', { s: 18, w: 600 }) +
        brd(256, 380, 0.42) + t(300, 388, 'Keep the board safe', { s: 18, w: 600 }) +
        meter(232, 466, { k: 0.5, v: '3.30' }) + scopeIcon(272, 474, { k: 0.34 }) + t(300, 478, 'Measure it: a meter that beeps, a scope with probes', { s: 18, w: 600 }))) +
      frag(2, titleCard()) });

  /* ============ S1 · The paper and the board ============ */
  const DOCS = [['user manual', 'the software view', 'ex'], ['datasheet', 'the electrical view', 'a'], ['app notes', 'how to do one job', 'pf'], ['errata', 'the known bugs', 'r']];
  add({ s: 1, ti: 'The paper, and the board', b: '5.2',
    tech: 'Left: four slim document cards fan in one per step, each with a name and a three-word tag (user manual: the software view · datasheet: the electrical view · app notes: how to do one job · errata: the known bugs). Right: the board (a flat board icon). Step 5: a hardware block diagram forms under it: three slate boxes (power, processor, connectors) joined by copper lines. Step 6: a fifth card slides onto the stack, drawn as copper lines on black: schematic: every wire. Caption: block diagram: the big picture · schematic: every wire.',
    mo: ['The board.', 'User manual.', 'Datasheet.', 'App notes.', 'Errata.', 'A hardware block diagram.', 'The schematic: every wire.'],
    vo: "First, a refresher on the paperwork. {s1} The processor's user manual is the software view. {s2} The datasheet is mostly the electrical view. {s3} App notes show how to do one specific job, often with code. {s4} And the errata list the chip's known bugs. {s5} For the board, a hardware block diagram draws the main parts as boxes, joined by lines. {s6} The schematic is the next piece of paper. The block diagram gives you the big picture; the schematic gives you every wire. Today, the schematic.",
    why: 'Stands the video alone: where a schematic sits among the documents.',
    svg: () => {
      const card = (i, nm, tg, c) => rect(48 + i * 10, 92 + i * 74, 360, 60, BGc, 1, { rx: 8, sc: c, sw: 2 }) + rect(48 + i * 10, 92 + i * 74, 8, 60, c, 0.9, { rx: 3 }) +
        t(72 + i * 10, 118 + i * 74, nm, { s: 19, w: 800, c }) + t(72 + i * 10, 140 + i * 74, tg, { s: 15, c: 'p' });
      const sch = 92 + 4 * 74;
      return hd('The paper, and the board') +
        brd(660, 190, 1.7) + t(660, 300, 'the board', { a: 'middle', s: 14, c: 'd' }) +
        DOCS.map(([n, tg, c], i) => frag(i + 1, card(i, n, tg, c))).join('') +
        frag(5, box(470, 340, 120, 54, 's', { l: 'power', ls: 16 }) + box(610, 340, 120, 54, 's', { l: 'processor', ls: 16 }) + box(750, 340, 120, 54, 's', { l: 'connectors', ls: 16 }) +
          line(590, 367, 610, 367, 'cu', { sw: 3 }) + line(730, 367, 750, 367, 'cu', { sw: 3 }) + t(670, 420, 'a hardware block diagram: boxes and lines', { a: 'middle', s: 15, c: 'd' })) +
        frag(6, rect(88, sch, 360, 60, DK, 1, { rx: 8, sc: 'cu', sw: 2 }) +
          path(`M100 ${sch + 30} H150 V${sch + 48} H180 M330 ${sch + 14} V${sch + 30} H380 M300 ${sch + 48} H340 V${sch + 40} H420`, 'cu', { sw: 1.6, op: 0.6 }) +
          t(204, sch + 26, 'schematic', { s: 19, w: 800, c: 'cu' }) + t(204, sch + 48, 'every wire', { s: 15, c: 'p' }) +
          t(500, 500, 'block diagram: the big picture   ·   schematic: every wire', { a: 'middle', s: 20, w: 700, c: 'p' }));
    } });

  /* ============ S2 · Find the big boxes ============ */
  const HALOS = [[674, 226, 56, 84], [780, 370, 34, 70], [635, 364, 48, 42], [188, 414, 36, 44], [74, 400, 32, 80], [410, 480, 70, 52], [722, 122, 124, 34]];
  add({ s: 2, ti: 'Comments first, then the biggest box', b: '5.3',
    tech: 'The example schematic redrawn with its labels: U1 (AT91R40008-66AI), J1 HEADER 10X2 with the JTAG nets, the Power In corner (J3, J4, D1, D2, SW1, U5), U8 → J5 DB9 with TXD/RXD, three LEDs with 110 Ω, a capacitor row, buses A0, A1, … and D0–D15 leaving the page, R1 100K to ground, and a text block "Processor I/Os". Step 1: the text block lights blue with /* */ around it; a lunch-bag icon and the tag "buy whoever drew it lunch". Step 2: the page dims and every box gets a gold halo sized by its wire count. Step 3: the small halos fade; U1 stays lit with the largest halo. Step 4: a callout card: U1 = component ID (often printed on the board); AT91R40008 + a grey -66AI = part number; -66AI: how it is packaged and mounted.',
    mo: ['A real schematic page, redrawn.', 'The notes in the corner: read them.', 'Halo every box by its wires.', 'The biggest: the processor.', 'Component ID and part number.'],
    vo: "Here's one page of a real schematic, redrawn. Where do you start? {s1} In the corners. Some schematics carry blocks of text there, titled something like Processor I-O's. They're comments, like a block comment in code, so read them. If your schematic has them, take whoever drew it out to lunch. {s2} Next, find the boxes with the most wires. A box grows with its number of connections, so the busiest parts are the biggest. {s3} The biggest is usually your processor, the center of the software world. Find it, and you'll find the peripherals you care about. {s4} Above it is the component ID, U-one, often printed on the board too. Inside is the part number, which may be longer than the one in your manual. The extra letters say how the chip is packaged and attached to the board.",
    why: 'The first two moves when reading a schematic: comments, then the processor.',
    svg: () => hd('Comments first, then the biggest box') + snippet() +
      frag(1, SN.note('ex', true) + t(36, 108, '/*', { s: 18, m: 1, c: 'ex', w: 800 }) + t(254, 172, '*/', { s: 18, m: 1, c: 'ex', w: 800 }) +
        fragOut(3, path('M86 206 h40 l6 46 h-52 Z', 'p', { fill: 'p', fo: 0.12, sw: 2 }) + path('M96 206 v-6 a10 6 0 0 1 20 0 v6', 'p', { sw: 2 }) + tagBg(146, 238, 'buy whoever drew it lunch', 'ex', { s: 15 }))) +
      frag(2, dimAll() + fragOut(3, HALOS.map(([x, y, rx, ry]) => ell(x, y, rx, ry, 'a', { dash: 1 })).join('')) + ell(410, 295, 106, 156, 'a', { dash: 1, fo: 0.05 })) +
      frag(3, SN.u1('a', true) + ell(410, 295, 106, 156, 'a', { sw: 3, fo: 0.04 }) + tagBg(60, 220, 'most wires = biggest box', 'a', { s: 15 }) + tagBg(60, 250, 'usually the processor', 'a', { s: 15 })) +
      frag(4, rect(540, 340, 300, 196, BGc, 0.97, { rx: 10, sc: 'a', sw: 2 }) + arr(430, 156, 540, 360, 'a', { sw: 2 }) +
        lb(556, 368, 'U1', 'a', { s: 16 }) + t(592, 368, 'component ID', { s: 15, w: 700 }) + t(556, 390, 'often printed on the board too', { s: 14, c: 'd' }) +
        t(556, 428, 'AT91R40008', { s: 18, m: 1, w: 700, c: 'p' }) + t(664, 428, '-66AI', { s: 18, m: 1, w: 700, c: 'd' }) + t(726, 428, 'part number', { s: 14, c: 'p' }) +
        t(556, 462, 'your manual says AT91R40008', { s: 14, c: 'd' }) + t(556, 494, '-66AI: how it’s packaged', { s: 15, c: 'a', w: 700 }) + t(556, 514, 'and attached to the board', { s: 15, c: 'a', w: 700 })) });

  add({ s: 2, ti: 'Buses, then connectors', b: '5.3',
    tech: 'The schematic dimmed, U1 lit. Step 1: the pin rows glow gold and bundle into two thick buses with tags: address bus A0, A1, … and data bus D0–D15 (16 lines). Step 2: a dotted ghost memory chip fades in between the buses at the top of the page. Step 3: it fades out; tag "memory inside the processor: no second big chip". Steps 4–6: the J connectors light in turn with tags: J1 debug; J3 / J4 power in; J5 serial port, with U8 and the nets TXD, RXD lit.',
    mo: ['The processor, lit.', 'Address and data buses.', 'A memory chip would sit on them.', 'Not here: the memory is inside.', 'J1: debug.', 'J3, J4: power in.', 'J5: a serial port.'],
    vo: "Now the processor's long rows of pins. {s1} Most run off in two bundles: the address bus, A zero, A one and on, and the data bus, D zero to D fifteen. {s2} Memory used to sit on these same lines, so a memory chip had almost as many connections, and was almost as big. {s3} Many processors now carry their memory inside. Here, the buses just leave the page. {s4} Next, the connectors, labelled J instead of U. J-one is the debug connector. {s5} J-three and J-four are in the corner marked Power In: at least power and ground. {s6} And J-five, beside a small chip, carries wires named R-X-D and T-X-D: a serial port. Connectors are how the outside world sees the board, and their wire names, the net labels, are hints.",
    why: 'The second pass: buses tell you about memory, connectors tell you about the outside world.',
    svg: () => hd('Buses, then connectors') + snippet() + dimAll() + SN.u1('s', true) +
      frag(1, SN.abus('a', false) + SN.dbus('a', false) + tagBg(282, 150, 'A0, A1, …', 'a', { s: 15, m: 1, a: 'end' }) + tagBg(282, 174, 'address bus', 'a', { s: 14, a: 'end' }) +
        tagBg(538, 150, 'D0–D15', 'a', { s: 15, m: 1 }) + tagBg(538, 174, 'data bus: 16 lines', 'a', { s: 14 })) +
      frag(2, fragOut(3, rect(330, 86, 160, 58, 's', 0.08, { rx: 8, sc: 's', sw: 2, dash: 1 }) + t(410, 112, 'memory?', { a: 'middle', s: 16, w: 700, c: 'p' }) +
        t(410, 132, 'would sit on both buses', { a: 'middle', s: 13, c: 'd' }) + line(296, 115, 330, 115, 'a', { dash: 1 }) + line(490, 115, 524, 115, 'a', { dash: 1 }))) +
      frag(3, rect(330, 86, 160, 58, DK, 0.95, { rx: 8, sc: 'g', sw: 2 }) + t(410, 111, 'memory is inside:', { a: 'middle', s: 14, w: 700, c: 'g' }) + t(410, 131, 'no second big chip', { a: 'middle', s: 14, w: 700, c: 'g' })) +
      frag(4, SN.j1('rd', true) + tagBg(712, 150, 'debug', 'rd', { s: 15 })) +
      frag(5, SN.power('a', true) + tagBg(60, 290, 'power in', 'a', { s: 15 })) +
      frag(6, SN.u8('pf', true) + tagBg(700, 472, 'serial port', 'pf', { s: 15 })) });

  add({ s: 2, ti: 'From the schematic to a block diagram', b: '5.3',
    tech: 'Left: the schematic, small and dimmed, the parts found so far lit (U1, J1, the power corner, U8/J5). Step 1: on the right, a processor box (U1). Step 2: power in (J3, J4), debug (J1) and serial (U8, J5) boxes join it with copper lines, and the buses run off the bottom. Step 3: caption "a hardware block diagram, from the schematic". Step 4: below, three dashed boxes for parts still unnamed: SENSOR → probably a sensor, ADC → an analog input, and "…" → read the name.',
    mo: ['What you found.', 'The processor.', 'Power, debug, serial.', 'A block diagram.', 'Then read the other names.'],
    vo: "Now put what you found into a picture. {s1} The processor in the middle. {s2} Power coming in, a debug connector, a serial port, and buses running off the page. {s3} That's a hardware block diagram, built from the schematic. If nobody gave you one, now you have one. {s4} Then go back to the unnamed boxes and read their names. Something called SENSOR or ADC tells you what it's for.",
    why: 'Reading a schematic ends in a block diagram you can reason about.',
    svg: () => {
      const k = 0.47, X0 = 30, Y0 = 110;
      return hd('From the schematic to a block diagram') +
        miniSnip(X0, Y0, k, snippet() + dimAll(0.7) + SN.u1('a', false) + SN.j1('rd', false) + SN.power('a', false) + SN.u8('pf', false)) +
        t(X0 + 4, Y0 + PH * k + 26, 'the schematic: what you found', { s: 14, c: 'd' }) +
        arr(436, 220, 476, 220, 'd') +
        frag(1, box(600, 180, 150, 80, 's', { l: 'processor', ls: 19, fo: 0.2 }) + t(675, 250, 'U1', { a: 'middle', s: 13, m: 1, c: 'd' })) +
        frag(2, box(486, 120, 96, 56, 'a', { l: 'power in', ls: 15 }) + t(534, 192, 'J3, J4', { a: 'middle', s: 13, m: 1, c: 'd' }) + line(582, 160, 600, 196, 'cu', { sw: 3 }) +
          box(626, 92, 100, 50, 'rd', { l: 'debug', ls: 15 }) + t(740, 122, 'J1', { s: 13, m: 1, c: 'd' }) + line(675, 142, 675, 180, 'cu', { sw: 3 }) +
          box(770, 196, 92, 50, 'pf', { l: 'serial', ls: 15 }) + t(816, 264, 'U8, J5', { a: 'middle', s: 13, m: 1, c: 'd' }) + line(750, 221, 770, 221, 'cu', { sw: 3 }) +
          line(650, 260, 650, 300, 'cu', { sw: 5 }) + line(700, 260, 700, 300, 'cu', { sw: 5 }) + t(675, 318, 'buses: off the page', { a: 'middle', s: 13, c: 'd' })) +
        frag(3, t(675, 350, 'a hardware block diagram, from the schematic', { a: 'middle', s: 17, w: 700, c: 'p' })) +
        frag(4, [['SENSOR', 'a sensor, probably'], ['ADC', 'an analog input'], ['…', 'read the name']].map(([n, gs], i) =>
          box(50 + i * 290, 420, 120, 50, 's', { dash: 1, l: n, lm: 1, ls: 17, fo: 0.04 }) + arr(174 + i * 290, 445, 196 + i * 290, 445, 'd') + t(202 + i * 290, 450, gs, { s: 15, c: 'p' })).join('') +
          t(500, 512, 'The names are meant as hints.', { a: 'middle', s: 18, w: 700, c: 'a' }));
    } });

  /* ============ S3 · The small symbols ============ */
  add({ s: 3, ti: 'Only a dot joins two wires', b: '5.4',
    tech: 'Three dark tiles side by side. Step 1: two copper wires cross in an X; a cursor ring hovers on the middle, no dot: "crossing: not connected". Step 2: a T-junction with a solid dot: "dot: connected" with a green ✓. Step 3: a four-way cross with a dot, a red ✗ and the tag "rare: a dot here is easy to lose when printed". Step 4: banner: only a dot joins two wires.',
    mo: ['Three tiles.', 'A plain crossing: not connected.', 'A T with a dot: connected.', 'A four-way dot: rare.', 'Only a dot joins two wires.'],
    vo: "Now the lines. {s1} When two wires simply cross, they are not connected. {s2} A dot makes a connection: here a wire meets another in a T, and the dot says they join. {s3} You'll seldom see a dot where four wires meet. Printed small, it's too easy to lose. {s4} So the rule is short: only a dot joins two wires.",
    why: 'The one rule about lines a software reader must not get wrong.',
    svg: () => {
      const T = i => rect(60 + i * 300, 110, 260, 280, DK, 1, { rx: 10, sc: 'k', sw: 1.5 });
      return hd('Only a dot joins two wires') + T(0) + T(1) + T(2) +
        frag(1, line(110, 160, 270, 340, 'cu', { sw: 3 }) + line(270, 160, 110, 340, 'cu', { sw: 3 }) + circ(190, 250, 22, 'a', { sw: 2, dash: 1 }) +
          t(190, 430, 'crossing', { a: 'middle', s: 19, w: 800 }) + t(190, 456, 'not connected', { a: 'middle', s: 16, c: 'd' })) +
        frag(2, line(400, 250, 580, 250, 'cu', { sw: 3 }) + line(490, 160, 490, 250, 'cu', { sw: 3 }) + dot(490, 250, 7, 'cu') + check(560, 340, 'g', 34) +
          t(490, 430, 'dot', { a: 'middle', s: 19, w: 800 }) + t(490, 456, 'connected', { a: 'middle', s: 16, c: 'g' })) +
        frag(3, line(700, 250, 880, 250, 'cu', { sw: 3 }) + line(790, 160, 790, 340, 'cu', { sw: 3 }) + dot(790, 250, 7, 'cu') + cross(860, 340, 'r', 34) +
          t(790, 430, 'four-way dot', { a: 'middle', s: 19, w: 800 }) + t(790, 456, 'rare: a dot here is easy', { a: 'middle', s: 16, c: 'd' }) + t(790, 478, 'to lose when printed', { a: 'middle', s: 16, c: 'd' })) +
        frag(4, t(500, 530, 'Only a dot joins two wires.', { a: 'middle', s: 24, w: 800, c: 'a' }));
    } });

  const LEG_L = [['capacitor', x => cap(x, 0)], ['resistor', x => res(x, 0)], ['inductor', x => ind(x, 0)], ['inverter', x => invS(x, 0)], ['op-amp', x => opamp(x, 0)],
    ['diode', x => diode(x, 0, { len: 56 })], ['LED', x => led(x, 0, { len: 56 })], ['switch', x => swS(x, 0, { len: 56 })], ['button', x => button(x, 6, { len: 56 })]];
  const LEG_R = [['power', x => vcc(x, 14, { l: '' })], ['ground', x => gnd(x, -12)], ['connected wires', x => line(x - 30, 0, x + 30, 0, 'cu', { sw: 2.5 }) + line(x, 0, x, -18, 'cu', { sw: 2.5 }) + dot(x, 0, 4.5, 'cu')],
    ['pull-up', x => pullS(x + 12, 0, true)], ['pull-down', x => pullS(x + 12, 0, false)], ['test point', x => tpS(x, 0)]];
  const LY = i => 112 + i * 40, RY = [116, 154, 198, 290, 342, 432];
  add({ s: 3, ti: 'The small symbols', b: '5.4',
    tech: 'A symbol card on black. Step 1: left column, nine rows: capacitor, resistor, inductor, inverter, op-amp, diode, LED, switch, button (slate symbols, copper leads). Step 2: right column: power, ground, connected wires, pull-up, pull-down, test point. Step 3: a strip of gates: AND, OR, NOT, NAND, NOR. Step 4: everything dims except LED, button, pull-up and pull-down, which get gold frames: "these three matter to software".',
    mo: ['An empty symbol card.', 'Parts.', 'Power, ground and pulls.', 'Logic gates.', 'Three matter now: LED, button, pull-up/down.'],
    vo: "Then the small symbols: everything that isn't a box. {s1} Capacitors, resistors, inductors, an inverter, an op-amp, diodes, LEDs, switches and buttons. {s2} Power, ground, connected wires, pull-ups, pull-downs and test points. {s3} And the logic gates. {s4} You don't need most of these yet. Know them well enough to ask what a particular resistor is for. But three matter to software right away: LEDs, buttons, and pull-ups, with their twin, pull-downs.",
    why: 'A legend to recognise, not memorise, and the three symbols to actually read.',
    svg: () => {
      const SX = 120, RX = 560;
      const dimL = i => rect(48, LY(i) - 19, 380, 38, DK, 0.8), dimR = i => rect(478, RY[i] - (i === 1 ? 14 : 20), 380, i === 1 ? 28 : 40, DK, 0.8);
      const gl = ['AND', 'OR', 'NOT', 'NAND', 'NOR'];
      return hd('The small symbols') + rect(40, 76, 830, 470, DK, 1, { rx: 10, sc: 'k', sw: 1.5 }) + line(455, 92, 455, 448, 'k', { sw: 1.5 }) +
        frag(1, LEG_L.map(([n, f], i) => g(f(SX), { y: LY(i) }) + t(200, LY(i) + 6, n, { s: 17, w: 600 })).join('')) +
        frag(2, LEG_R.map(([n, f], i) => g(f(RX), { y: RY[i] }) + t(640, RY[i] + 6, n, { s: 17, w: 600 })).join('')) +
        frag(3, line(56, 456, 854, 456, 'k', { sw: 1.5 }) + gl.map((k, i) => gate(130 + i * 165, 488, k) + t(130 + i * 165, 532, k, { a: 'middle', s: 15, w: 700, c: 'p' })).join('')) +
        frag(4, [0, 1, 2, 3, 4, 5, 7].map(dimL).join('') + [0, 1, 2, 5].map(dimR).join('') + rect(48, 460, 816, 82, DK, 0.8) +
          rect(52, LY(6) - 19, 300, 38, 'a', 0.06, { rx: 6, sc: 'a', sw: 2 }) + rect(52, LY(8) - 19, 300, 38, 'a', 0.06, { rx: 6, sc: 'a', sw: 2 }) +
          rect(482, 222, 300, 194, 'a', 0.05, { rx: 6, sc: 'a', sw: 2 }) + tagBg(650, 506, 'these three matter to software', 'a', { s: 17, a: 'middle' }));
    } });

  // the board for LEDs and buttons
  const BO = { pins: { l: ['P1.0', 'P1.1', 'P1.2', 'P1.3'], t: ['VCC'], b: ['GND'] }, sub: 'microcontroller' };
  const BX = 420, BY = 170, BP = (sd, i) => D.mcu.pin(BX, BY, BO, sd, i);
  add({ s: 3, ti: 'The schematic tells you which pin', b: '5.4',
    tech: 'The microcontroller (mcu) with pins P1.0–P1.3 on the left. Step 1: P1.0 → a 330 Ω resistor → an LED → ground. Step 2: P1.3 → a button → ground. Step 3: both pin labels glow gold and fly right into a blue card: turn on the LED → P1.0 (write) · read the button → P1.3 (read). Step 4: caption: when the code and the board disagree about a pin, the schematic settles it. Pin names illustrative.',
    mo: ['The processor.', 'An LED on a pin.', 'A button on another.', 'Which pin your code writes, which it reads.', 'The schematic settles it.'],
    vo: "LEDs, switches and buttons are often wired straight to the processor. {s1} Here's an LED on one pin. {s2} And a button on another. {s3} The schematic tells you which processor line each one is on: the pin your code writes to light the LED, and the pin it reads for the button. {s4} When code and board disagree about a pin, the schematic settles it.",
    why: 'Software reads a schematic mostly to find pins.',
    svg: () => {
      const [p0x, p0y] = BP('l', 0), [p3x, p3y] = BP('l', 3), [vx, vy] = BP('t', 0), [gx, gy] = BP('b', 0);
      return hd('The schematic tells you which pin') +
        D.mcu(BX, BY, BO) + vcc(vx, vy, { l: '3.3 V' }) + gnd(gx, gy) +
        frag(1, wire([[p0x, p0y], [350, p0y]]) + res(318, p0y, { l: '330 Ω' }) + wire([[286, p0y], [220, p0y], [220, 206]]) + led(220, 238, { v: 1, l: 'LED' }) + gnd(220, 270)) +
        frag(2, wire([[p3x, p3y], [300, p3y], [300, 360]]) + button(300, 392, { v: 1, l: 'button' }) + gnd(300, 424)) +
        frag(3, tagBg(BX + 10, p0y + 5, 'P1.0', 'a', { s: 14, m: 1 }) + tagBg(BX + 10, p3y + 5, 'P1.3', 'a', { s: 14, m: 1 }) +
          arr(470, p0y - 30, 690, 150, 'a', { dash: 1, sw: 2 }) + arr(470, p3y + 26, 690, 214, 'a', { dash: 1, sw: 2 }) +
          rect(690, 110, 270, 140, BGc, 1, { rx: 10, sc: 'ex', sw: 2 }) + t(706, 144, 'turn on the LED', { s: 16, c: 'ex', w: 700 }) + t(706, 168, '→ write P1.0', { s: 16, m: 1, c: 'i' }) +
          t(706, 206, 'read the button', { s: 16, c: 'ex', w: 700 }) + t(706, 230, '→ read P1.3', { s: 16, m: 1, c: 'i' })) +
        frag(4, t(500, 500, 'Code and board disagree about a pin? The schematic settles it.', { a: 'middle', s: 20, w: 700, c: 'p' }) +
          t(500, 528, 'pin names here are an example', { a: 'middle', s: 13, c: 'd' }));
    } });

  // a level meter: a vertical gauge with a gold marker at v (0 low … 1 high); haze draws a grey band instead
  const gauge = (x, y, v, o = {}) => rect(x, y, 26, 120, DK, 1, { rx: 6, sc: 's', sw: 1.8 }) + t(x + 34, y + 14, 'high', { s: 13, c: 'd' }) + t(x + 34, y + 116, 'low', { s: 13, c: 'd' }) +
    (o.haze ? rect(x + 3, y + 10, 20, 100, 'd', 0.3, { rx: 4 }) + t(x + 13, y + 66, '?', { a: 'middle', s: 22, w: 800, c: 'p' }) : '');
  const gmark = (x, y, v, c = 'a') => rect(x + 3, y + 6 + (1 - v) * 96, 20, 12, c, 0.95, { rx: 3 });
  add({ s: 3, ti: 'Pull-up, pull-down, floating', b: '5.4',
    tech: 'Three panels. Panel 1 "pull-up": a pin stub (slate edge, P1.3) with a resistor up to 3.3 V; a gold level gauge beside it at high. Step 1: the processor drives the pin low (chip "drive low"); the gauge drops; tag "weak resistor: the processor wins". Step 2: it lets go; back to high; tag "default: high". Step 3: panel 2 "pull-down": resistor to ground, gauge low. Step 4: panel 3 "floating": no resistor, the gauge a grey haze with "?" and the names hi-Z · high impedance · tri-stated. Step 5: an inset of the example schematic\'s R1 (100K to ground) flashes in: a pull-down, found in the wild.',
    mo: ['Pull-up: high by default.', 'The processor drives it low: it wins.', 'Let go: back to high.', 'Pull-down: low by default.', 'Floating: no default.', 'R1: a pull-down in the wild.'],
    vo: "Pull-ups are resistors from a processor pin to power. With nothing driving the pin, they pull it high. {s1} They're weak on purpose, a high resistance, so when the processor drives the pin low, the processor wins. {s2} Let go, and it's back to high. A pull-up gives a line a default, and many processors have them built in. {s3} A pull-down goes to ground instead, and its default is low. {s4} With neither, the line is floating, also called hi-Z, high impedance, or tri-stated. Read it, and you might get either value. {s5} And the schematic had one: R-one, a hundred-K resistor from a processor pin to ground. A pull-down, found in the wild.",
    why: 'Pull-ups and pull-downs decide what an input reads when nothing drives it.',
    svg: () => {
      const P = i => rect(40 + i * 280, 84, 260, 360, DK, 1, { rx: 10, sc: 'k', sw: 1.5 });
      const pin = (x, y) => rect(x - 50, y - 26, 30, 52, 's', 0.2, { rx: 4, sc: 's', sw: 2 }) + line(x - 20, y, x, y, 'cu', { sw: 3 }) + lb(x - 35, y + 44, 'pin', 'd', { a: 'middle' });
      const ttl = (i, s, c) => t(60 + i * 280, 114, s, { s: 20, w: 800, c });
      const gy = 250;
      return hd('Pull-up, pull-down, floating') + P(0) + P(1) + P(2) +
        ttl(0, 'pull-up', 'a') + pin(110, 300) + wire([[110, 300], [150, 300]], { j: [[150, 300]] }) + res(150, 248, { v: 1, len: 52, l: '' }) + vcc(150, 222, { l: '3.3 V' }) +
        gauge(210, 180, 1) + fragOut(1, gmark(210, 180, 1)) +
        frag(1, chip(66, 360, 'drive low', { l: 'drive low' }) + fragOut(2, gmark(210, 180, 0, 'a')) + t(60, 418, 'weak resistor: the processor wins', { s: 14, c: 'p' })) +
        frag(2, gmark(210, 180, 1) + rect(56, 400, 240, 26, DK, 1) + t(60, 418, 'let go: default is high', { s: 14, c: 'a', w: 700 })) +
        frag(3, ttl(1, 'pull-down', 'ex') + pin(390, 220) + wire([[390, 220], [430, 220]], { j: [[430, 220]] }) + res(430, 272, { v: 1, len: 52 }) + gnd(430, 298) +
          gauge(490, 180, 0) + gmark(490, 180, 0, 'ex') + t(340, 418, 'default is low', { s: 14, c: 'ex', w: 700 })) +
        frag(4, ttl(2, 'floating', 'd') + pin(670, 250) + wire([[670, 250], [700, 250]]) + gauge(770, 180, 0.5, { haze: 1 }) +
          t(620, 370, 'no default: hi-Z', { s: 15, w: 700, c: 'p' }) + t(620, 394, 'high impedance · tri-stated', { s: 14, c: 'd' }) + t(620, 418, 'reads as either value', { s: 14, c: 'd' })) +
        frag(5, rect(40, 456, 830, 86, BGc, 1, { rx: 10, sc: 'ex', sw: 2 }) +
          rect(60, 474, 40, 40, 's', 0.2, { rx: 4, sc: 's', sw: 2 }) + wire([[100, 484], [150, 484]], { c: 'ex', j: [[150, 484]] }) + res(150, 504, { v: 1, len: 32 }) + gnd(150, 520) +
          lb(164, 500, 'R1', 'ex') + lb(164, 516, '100K', 'd') +
          t(230, 494, 'R1, 100K, from a processor pin to ground', { s: 17, w: 700, c: 'ex' }) + t(230, 520, 'a pull-down, found in the wild', { s: 15, c: 'p' }));
    } });

  add({ s: 3, ti: 'Pause: what does the button pin read?', b: '5.4',
    tech: 'A pin labelled BUTTON on the processor, a pull-up resistor to 3.3 V, and a button from the pin to ground. Question on the right: "What does the pin read when the button is up? When it is pressed?" ' + PAUSE + ' Step 2: button up: the pin wire turns gold, gauge high, "up → high". Step 3: the button closes (pressed), the wire to ground copper, gauge low, "pressed → low". Step 4: a blue caption: pressed = low.',
    mo: ['The circuit and the question.', 'Pause: the ring counts down.', 'Up: the pull-up holds it high.', 'Pressed: the weak pull-up loses: low.', 'pressed = low.'],
    vo: "Try one. A pin called BUTTON, a pull-up to power, and a button from the pin to ground. What does the pin read with the button up? And pressed? {s1} <gap 4> {s2} Up: nothing drives the line, so the pull-up holds it high. {s3} Pressed: the button ties the pin to ground, and the weak pull-up loses. Low. {s4} So a press reads as a zero, and the schematic is where your code learns that.",
    why: 'Pause beat 1: combine the two exceptions into one prediction.',
    svg: () => {
      const MX = 60, MY = 150, MO = { pins: { r: ['BUTTON'] }, w: 180, h: 120, l: 'MCU' }, [px, py] = D.mcu.pin(MX, MY, MO, 'r', 0);
      return hd('What does the pin read?') +
        D.mcu(MX, MY, MO) + wire([[px, py], [330, py]], { j: [[300, py]] }) + res(300, py - 46, { v: 1, len: 60, l: 'pull-up' }) + vcc(300, py - 76, { l: '3.3 V' }) +
        wire([[330, py], [330, py + 40]]) + fragOut(3, button(330, py + 72, { v: 1, l: 'button' })) + frag(3, button(330, py + 72, { v: 1, pressed: 1, l: 'button' })) + gnd(330, py + 104) +
        t(470, 160, 'Button up: the pin reads … ?', { s: 21, w: 700 }) + t(470, 198, 'Button pressed: … ?', { s: 21, w: 700 }) + ringAt(1) +
        frag(2, wire([[px, py], [300, py]], { c: 'a' }) + gauge(560, 250, 1) + gmark(560, 250, 1) + t(470, 410, 'up', { s: 20, w: 800, c: 'p' }) + t(470, 436, '→ high', { s: 20, w: 800, c: 'a' }) +
          t(470, 462, 'the pull-up holds it', { s: 14, c: 'd' })) +
        frag(3, wire([[px, py], [330, py], [330, py + 40]], { c: 'cu' }) + gauge(760, 250, 0) + gmark(760, 250, 0) + t(680, 410, 'pressed', { s: 20, w: 800, c: 'p' }) +
          t(680, 436, '→ low', { s: 20, w: 800, c: 'a' }) + t(680, 462, 'tied to ground; the weak pull-up loses', { s: 14, c: 'd' })) +
        frag(4, rect(60, 470, 340, 56, BGc, 1, { rx: 10, sc: 'ex', sw: 2 }) + t(230, 506, 'pressed = low', { a: 'middle', s: 24, w: 800, c: 'ex' }));
    } });

  /* ============ S4 · Practice: an Arduino ============ */
  const ardBoard = (x, y) => rect(x, y, 300, 200, 's', 0.1, { rx: 12, sc: 's', sw: 2.5 }) +
    rect(x - 12, y + 26, 58, 44, 's', 0.35, { rx: 4, sc: 's', sw: 2 }) + rect(x - 10, y + 128, 50, 44, DK, 1, { rx: 8, sc: 's', sw: 2 }) + circ(x + 15, y + 150, 9, 's') +
    Array.from({ length: 18 }, (_, i) => rect(x + 84 + i * 11.5, y + 8, 8, 8, 'cu', 0.9, { rx: 1 })).join('') +
    Array.from({ length: 14 }, (_, i) => rect(x + 124 + i * 11.5, y + 184, 8, 8, 'cu', 0.9, { rx: 1 })).join('') +
    rect(x + 130, y + 110, 140, 34, 's', 0.35, { rx: 4, sc: 's', sw: 2 }) + rect(x + 70, y + 46, 28, 28, 's', 0.35, { rx: 3, sc: 's', sw: 1.8 }) +
    [0, 1, 2].map(i => dot(x + 120 + i * 14, y + 70, 4, i === 1 ? 'g' : 'sw', 0.7)).join('');
  add({ s: 4, ti: 'An Arduino, as three boxes', b: '5.5',
    tech: 'Left: a flat Arduino-shaped slate board (USB socket, round power jack, two rows of copper header pins, a long chip, a small chip, LEDs), no logo; caption "open design: a public schematic". Right, step 1: three slate boxes draw themselves. Step 2: Microcontroller (bottom right) with a narrow copper I/O box on its right edge: "the pins you wire to". Step 3: USB to serial (bottom left, large): your computer ↔ the chip / new code in, printouts out. Step 4: Power supply across the top: USB, a wall adapter, or both.',
    mo: ['The board, closed.', 'Three boxes.', 'Microcontroller and its I/O pins.', 'USB to serial.', 'Power supply.'],
    vo: "Time to practise on a real board: an Arduino, for many people the first hardware they ever program. Its design is open, so its schematic is public. {s1} Its block diagram has three boxes. {s2} Bottom right, the microcontroller you program, with its I-O pins in a box of their own, because those pins are what the board is for. {s3} Bottom left, USB to serial. It translates between your computer and the microcontroller, for loading new code and for printouts. It's drawn big because it takes that much room on the schematic. {s4} And across the top, power. You can plug in USB, a DC wall adapter, or both at once, so the power section is more complicated than usual.",
    why: 'A board many viewers own, reduced to three boxes before its schematic appears.',
    svg: () => hd('An Arduino, as three boxes') + ardBoard(60, 160) + t(210, 400, 'open design: a public schematic', { a: 'middle', s: 15, c: 'd' }) +
      frag(1, box(420, 110, 440, 80, 's', { dash: 1, fo: 0.03 }) + box(420, 220, 220, 210, 's', { dash: 1, fo: 0.03 }) + box(660, 220, 140, 210, 's', { dash: 1, fo: 0.03 }) + box(808, 220, 52, 210, 'cu', { dash: 1, fo: 0.03 })) +
      frag(2, box(660, 220, 140, 210, 'ex', { fo: 0.14 }) + t(730, 316, 'Micro-', { a: 'middle', s: 17, w: 700, c: 'ex' }) + t(730, 338, 'controller', { a: 'middle', s: 17, w: 700, c: 'ex' }) +
        t(730, 366, 'you program it', { a: 'middle', s: 13, c: 'd' }) + box(808, 220, 52, 210, 'cu', { fo: 0.2 }) + t(834, 330, 'I/O', { a: 'middle', s: 16, w: 800, c: 'cu' }) +
        t(860, 456, 'the pins you wire to', { a: 'end', s: 15, c: 'cu', w: 700 })) +
      frag(3, box(420, 220, 220, 210, 'pf', { fo: 0.12 }) + t(530, 300, 'USB to serial', { a: 'middle', s: 19, w: 700, c: 'pf' }) +
        t(530, 334, 'your computer ↔ the chip', { a: 'middle', s: 15, c: 'p' }) + t(530, 358, 'new code in,', { a: 'middle', s: 15, c: 'p' }) + t(530, 380, 'printouts out', { a: 'middle', s: 15, c: 'p' }) +
        line(640, 325, 660, 325, 'cu', { sw: 3 })) +
      frag(4, box(420, 110, 440, 80, 'a', { fo: 0.1 }) + t(640, 146, 'Power supply', { a: 'middle', s: 19, w: 700, c: 'a' }) + t(640, 172, 'USB, a wall adapter, or both', { a: 'middle', s: 15, c: 'p' }) +
        line(530, 190, 530, 220, 'cu', { sw: 3 }) + line(730, 190, 730, 220, 'cu', { sw: 3 }) +
        t(420, 500, 'Both at once, without damage: a bigger power section than usual.', { s: 16, c: 'd' })) });

  // the three pencil outlines, and the block-diagram boxes they become
  const R_BLUE = 'M462 298 H760 V222 H834 V542 H462 Z', R_TEAL = 'M40 300 H452 V542 H40 Z', R_GOLD = 'M40 84 H842 V246 H40 Z';
  add({ s: 4, ti: 'Coloured pencils', b: '5.5',
    tech: 'The Arduino schematic, simplified and landscape: copper wires on black, chips slate with real part numbers (ATMEGA16U2-MU(R) U3, ATMEGA328P-PU ZU4, NCP1117ST50T3G U1, LP2985-33DBVR U2, LMV358 U5, FDN340P T1), X1 and X2, the POWER, ICSP, ICSP1, IOH, IOL and AD headers, the TX/RX/L/ON LEDs, passives as faint grey ticks. Step 1: a blue outline around ZU4 and the header rows at the far right. Step 2: a teal outline around U3 and X2. Step 3: a gold ring finds POWER. Step 4: a gold outline over everything above it. Step 5: the schematic fades; the outlines fill in as the three-box block diagram: Power supply, USB to serial, Microcontroller + I/O.',
    mo: ['The schematic, simplified.', 'Blue: the microcontroller and its pins.', 'Teal: USB to serial.', 'Find POWER.', 'Gold: everything above it.', 'The outlines are the block diagram.'],
    vo: "Here's the schematic, simplified, with the passive parts faded out. Print it, and get out some coloured pencils. {s1} Bottom right, the microcontroller, and at the far right the header pins it feeds: the blue box. {s2} To the left, a second chip and the USB connector, X-two: USB to serial. {s3} Now find the connector marked POWER. {s4} Everything above it is power. {s5} Lift the outlines off the page, and they're the block diagram.",
    why: 'Turns the block diagram into a way of reading the schematic.',
    svg: () => hd('Coloured pencils') +
      fragOut(5, ardu({ lab: false }) +
        frag(1, path(R_BLUE, 'ex', { sw: 3.5, fill: 'ex', fo: 0.05 })) + frag(2, path(R_TEAL, 'pf', { sw: 3.5, fill: 'pf', fo: 0.05 })) +
        frag(3, ell(548, 225, 92, 24, 'a', { sw: 3, fo: 0.08 })) + frag(4, path(R_GOLD, 'a', { sw: 3.5, fill: 'a', fo: 0.06 }) + tagBg(300, 272, 'everything above POWER', 'a', { s: 14 }))) +
      frag(5, rect(PX, PY, PW, PH, DK, 1, { rx: 10, sc: 'k', sw: 1.5 }) + path(R_GOLD, 'a', { sw: 3, fill: 'a', fo: 0.12 }) + path(R_TEAL, 'pf', { sw: 3, fill: 'pf', fo: 0.12 }) +
        path('M462 298 H760 V542 H462 Z', 'ex', { sw: 3, fill: 'ex', fo: 0.12 }) + path('M770 262 H834 V542 H770 Z', 'cu', { sw: 3, fill: 'cu', fo: 0.14 }) +
        t(441, 172, 'Power supply', { a: 'middle', s: 24, w: 800, c: 'a' }) + t(246, 428, 'USB to serial', { a: 'middle', s: 24, w: 800, c: 'pf' }) +
        t(611, 428, 'Microcontroller', { a: 'middle', s: 22, w: 800, c: 'ex' }) + t(802, 390, 'I/O', { a: 'middle', s: 18, w: 800, c: 'cu' })) });

  add({ s: 4, ti: 'Pause: which chip runs your code?', b: '5.5',
    tech: 'The Arduino redraw dimmed, with the two big chips lit: ATMEGA16U2-MU(R) beside the USB connector X2, ATMEGA328P-PU beside the header rows. Question card over the power area: "Two big chips. Which one runs your program, and what is the other one for?" ' + PAUSE + ' Step 2: the traces from the 328P to the headers light gold: "runs your program". Step 3: D+ and D− light from X2 to the 16U2: "USB in". Step 4: M8RXD and M8TXD light from the 16U2 through two resistors to (RXD)PD0 and (TXD)PD1: "serial out: USB to serial".',
    mo: ['Two big chips.', 'Pause: the ring counts down.', 'The 328P: your program.', 'The 16U2 talks USB…', '…and serial to the 328P.'],
    vo: "Two big chips: an ATmega three-two-eight-P beside the header pins, and an ATmega sixteen-U-two beside the USB connector. Which one runs your program, and what's the other one for? {s1} <gap 4> {s2} The three-two-eight-P runs your code. Its pins go straight out to the headers. {s3} The sixteen-U-two talks USB to the connector on one side. {s4} On the other, two serial wires run through small resistors to the three-two-eight-P's receive and transmit pins. USB in, serial out: a whole second microcontroller, doing the job of a cable.",
    why: 'Pause beat 2: use the wiring to tell the two chips apart.',
    svg: () => hd('Two big chips') + ardu({ lab: true }) + dimAll(0.76) + AR.u3('pf') + AR.zu4('ex') + AR.x2() + AR.hdrs() +
      rect(48, 92, 794, 100, BGc, 0.97, { rx: 12, sc: 'a', sw: 2 }) + t(445, 132, 'Two big chips. Which one runs your program,', { a: 'middle', s: 22, w: 700 }) +
      t(445, 166, 'and what is the other one for?', { a: 'middle', s: 22, w: 700 }) + ringAt(1) +
      frag(2, AR.io('a') + AR.hdrs('a') + AR.zu4('ex') + tagBg(560, 530, 'runs your program', 'ex', { s: 16, a: 'middle' })) +
      frag(3, AR.usb('a', true) + AR.x2('a') + tagBg(76, 470, 'USB in', 'a', { s: 15, a: 'middle' })) +
      frag(4, AR.ser('a', true) + AR.u3('pf') + tagBg(250, 536, 'serial out: the USB-to-serial box', 'pf', { s: 15, a: 'middle' })) });

  add({ s: 4, ti: 'What else is on the board', b: '5.5',
    tech: 'The Arduino redraw dimmed. Step 1: a cursor ring on the LEDs; they light in their colours with names: L yellow, ON green, TX yellow, RX yellow (triangle with two arrows). Step 2: ICSP1 and ICSP, two 6-pin blocks above the chips, light up: "for programming in the factory". Step 3: in the power area, the op-amp U5 and transistor T1 glow gold: "lets USB and the wall adapter share".',
    mo: ['The board, dimmed.', 'LEDs: the colour is in the name.', 'ICSP, ICSP1: factory programming.', 'Op-amp and transistor: power sharing.'],
    vo: "What else is here? {s1} LEDs: the triangle with two arrows. Their names carry their colours: L, TX and RX are yellow, ON is green. {s2} Above the chips, I-C-S-P and I-C-S-P-one: connectors for programming the chips in manufacturing. {s3} And in the power section, an op-amp and a transistor: the circuit that lets USB and a wall adapter share. Knowing what it's for is enough.",
    why: 'A few quick finds that make the rest of the schematic less strange.',
    svg: () => hd('What else is on the board') + ardu({ lab: false }) + dimAll(0.72) +
      frag(1, AR.leds(true) + led(782, 126, { len: 44, c: 'g', on: 1 }) + lb(812, 131, 'ON', 'g') + circ(250, 494, 60, 'a', { dash: 1, sw: 2 }) +
        tagBg(250, 540, 'TX, RX: yellow', 'sw', { s: 14, a: 'middle' }) + tagBg(724, 494, 'L: yellow', 'sw', { s: 14 }) + tagBg(786, 172, 'ON: green', 'g', { s: 14, a: 'middle' })) +
      frag(2, AR.icsp('rd') + tagBg(410, 290, 'programming in the factory', 'rd', { s: 14, a: 'middle' })) +
      frag(3, opamp(580, 126, { c: 'a', fo: 0.3 }) + trans(680, 126, { c: 'a', fo: 0.3 }) + lb(580, 96, 'U5', 'a', { a: 'middle' }) + lb(704, 104, 'T1', 'a') +
        tagBg(630, 210, 'lets USB and the wall adapter share', 'a', { s: 14, a: 'middle' })) });

  const DS = ['summary: 2 dense pages', 'pin descriptions', 'similar processors', 'AVR core', 'memories: flash, RAM, EEPROM', 'one chapter per peripheral'];
  add({ s: 4, ti: 'The datasheet, briefly', b: '5.5',
    tech: 'The microcontroller datasheet as a fanned stack of chapter cards, one per step: summary (2 dense pages) · pin descriptions (a tiny chip outline) · similar processors · AVR core · memories: flash, RAM, EEPROM · one chapter per peripheral and protocol. At step 4 the core card is greyed with a blue tag "the compiler hides most of this". Step 7: on the right a shelf of vendor documents (spines): reference manual · errata · app note: ADC basics · …; caption "They want to sell chips. Use it."',
    mo: ['The datasheet.', 'Summary.', 'Pin descriptions.', 'Similar processors.', 'AVR core: the compiler hides it.', 'Memories.', 'One chapter per peripheral.', 'And a shelf of vendor documents.'],
    vo: "The microcontroller's datasheet is long, but it has a shape. {s1} Two dense pages of summary. {s2} Pin descriptions. {s3} Similar processors. {s4} The A-V-R core, which the compiler mostly hides. {s5} The memories: flash, RAM and EEPROM. {s6} Then one chapter per peripheral. {s7} The vendor also publishes reference manuals, errata, and app notes, like one on ADC basics. They want to sell chips. Use it.",
    why: 'Knowing a datasheet\'s shape makes it a reference, not a wall.',
    svg: () => {
      const cardD = i => { const x = 60 + i * 26, y = 100 + i * 64, core = i === 3;
        return rect(x, y, 360, 56, BGc, 1, { rx: 8, sc: core ? 'd' : 's', sw: 2 }) + rect(x + 356, y + 10, 40, 30, core ? 'd' : 's', 0.3, { rx: 4, sc: core ? 'd' : 's', sw: 1.5 }) +
          t(x + 18, y + 35, DS[i], { s: 18, w: 700, c: core ? 'd' : 'p' }) +
          (i === 1 ? rect(x + 290, y + 14, 40, 28, 's', 0.2, { rx: 3, sc: 's', sw: 1.5 }) + [0, 1, 2].map(j => line(x + 284, y + 20 + j * 8, x + 290, y + 20 + j * 8, 'cu', { sw: 2 }) + line(x + 330, y + 20 + j * 8, x + 336, y + 20 + j * 8, 'cu', { sw: 2 })).join('') : ''); };
      const spine = (i, s, c) => rect(650 + i * 56, 120, 48, 260, BGc, 1, { rx: 5, sc: c, sw: 2 }) + t(680 + i * 56, 364, s, { s: 15, w: 700, c, r: -90 });
      return hd('The datasheet, briefly') + t(60, 86, 'ATmega328 datasheet', { s: 14, c: 'd', m: 1 }) +
        DS.map((_, i) => frag(i + 1, cardD(i))).join('') +
        frag(4, t(258, 327, 'the compiler hides most of it', { s: 14, c: 'ex', w: 700 })) +
        frag(7, line(636, 382, 880, 382, 's', { sw: 3 }) + spine(0, 'reference manual', 'p') + spine(1, 'errata', 'r') + spine(2, 'app note: ADC basics', 'pf') + spine(3, '…', 'd') +
          t(760, 420, 'They want to sell chips.', { a: 'middle', s: 19, w: 700, c: 'p' }) + t(760, 446, 'Use it.', { a: 'middle', s: 19, w: 800, c: 'a' }));
    } });

  /* ============ S5 · Keep your board safe ============ */
  const fleece = (x, y) => path(`M${x - 30} ${y + 10} L${x - 22} ${y - 26} L${x} ${y - 18} L${x + 22} ${y - 26} L${x + 30} ${y + 10} L${x + 18} ${y + 14} L${x + 16} ${y + 40} L${x - 16} ${y + 40} L${x - 18} ${y + 14} Z`, 'd', { fill: 'd', fo: 0.25, sw: 2 });
  const cup = (x, y, a = 0) => rot(path(`M${x - 16} ${y - 22} H${x + 16} L${x + 12} ${y + 18} H${x - 12} Z`, 'p', { fill: 'p', fo: 0.12, sw: 2 }) + path(`M${x + 16} ${y - 12} a8 8 0 0 1 0 16`, 'p', { sw: 2 }), x, y + 18, a);
  add({ s: 5, ti: 'The board is the only one you have', b: '5.6',
    tech: 'Left: a stick figure pulls off a fleece; small yellow sparks crackle on it (step 1); a zigzag zap jumps to a pin on the board, red ✗ "a static zap" (step 2). Right: the board seen from the side, on the desk. Step 3: four standoffs lift it ("off the coffee"). Step 4: a grey antistatic bag ("carry it in this"). Step 5: an antistatic mat under it ("hardware lives here"), a wrist strap draped on the mat edge. Step 6: a coffee cup tips; the coffee runs under the board and misses it; green ✓.',
    mo: ['The board on a desk.', 'A fleece, and a charge.', 'A static zap.', 'Standoffs.', 'The antistatic bag.', 'A mat, and a wrist strap.', 'Coffee runs under, not in.'],
    vo: "Now the board is on your desk, and the first danger is you. {s1} Take off a fleece on a dry day, and you're carrying a charge. {s2} One touch, and a static zap can damage the board. {s3} Ask your hardware engineer for what keeps a board safe. Standoffs lift it off the desk. {s4} The bag it came in is probably antistatic: carry it in that. {s5} An antistatic mat is cheap, and claims part of your desk for hardware. Even without the wrist strap, it beats a falling book. {s6} And spilled coffee runs under the board, not into it.",
    why: 'Concrete, cheap habits before any measuring starts.',
    svg: () => {
      const SL = 520, SW_ = 280;
      return hd('The board is the only one you have') +
        line(40, 470, 940, 470, 'd', { sw: 2 }) + t(44, 494, 'your desk', { s: 13, c: 'd' }) +
        person(140, 330, { k: 1.6 }) + fleece(140, 250) + t(140, 420, 'a fleece, a dry day', { a: 'middle', s: 14, c: 'd' }) +
        fragOut(3, slab(SL, 456, SW_)) +
        frag(1, spark(96, 240, 'sw', 10) + spark(186, 226, 'sw', 9) + spark(168, 290, 'sw', 8)) +
        frag(2, fragOut(3, path('M210 300 L280 330 L268 342 L360 380 L350 392 L440 420 L430 430 L612 436', 'r', { sw: 3 }) + cross(640, 420, 'r', 30) + tagBg(500, 368, 'a static zap', 'r', { s: 15 }))) +
        frag(3, [0.06, 0.34, 0.66, 0.94].map(f => rect(SL + SW_ * f - 6, 418, 12, 40, 'p', 0.4, { rx: 2, sc: 'p', sw: 1.5 })).join('') + slab(SL, 404, SW_) + tagBg(SL + SW_ / 2, 350, 'standoffs: off the coffee', 'p', { s: 14, a: 'middle' })) +
        frag(4, rect(300, 120, 120, 150, 'd', 0.12, { rx: 10, sc: 'd', sw: 2 }) + line(300, 146, 420, 146, 'd', { sw: 2 }) + t(360, 214, 'anti-', { a: 'middle', s: 14, c: 'p' }) + t(360, 232, 'static', { a: 'middle', s: 14, c: 'p' }) +
          t(360, 294, 'carry it in this', { a: 'middle', s: 15, c: 'p', w: 700 })) +
        frag(5, rect(470, 458, 380, 12, 'pf', 0.35, { rx: 3, sc: 'pf', sw: 1.5 }) + t(660, 540, 'antistatic mat: hardware lives here', { a: 'middle', s: 15, c: 'pf', w: 700 }) +
          circ(470, 430, 14, 'd', { sw: 3 }) + path('M484 432 Q500 448 498 458', 'd', { sw: 2.5 }) + t(456, 404, 'wrist strap', { a: 'end', s: 13, c: 'd' })) +
        frag(6, cup(890, 420, 70) + path('M876 456 Q820 462 760 462 L560 462', 'ty', { sw: 4, op: 0.85 }) + check(704, 506, 'g', 26) + t(722, 506, 'under, not into', { s: 15, c: 'g', w: 700 }));
    } });

  const tile = (x, y, w, h, title) => rect(x, y, w, h, DK, 1, { rx: 10, sc: 'k', sw: 1.5 }) + t(x + 16, y + 28, title, { s: 17, w: 800, c: 'p' });
  add({ s: 5, ti: 'Wires, connectors, an off switch', b: '5.6',
    tech: 'Four tiles. Step 1, "rework wires": a board top view with a thin copper wire soldered across; a blob of glue lands on it: "glued and soldered". Step 2, "unkeyed connectors": a connector over its header with a curved flip arrow, a camera icon flashing: "photo of the right way". Step 3, "a switch for everything": two power strips, the board\'s plug in one with a big red switch, the laptop in another: "one switch stops everything". Step 4: a fire extinguisher icon. Step 5: a small grey puff of smoke over a chip: "usually: a puff of smoke".',
    mo: ['Four habits.', 'Glue rework wires down.', 'Photograph unkeyed connectors.', 'One switch for the hardware.', 'Know where the extinguisher is.', 'Usually, just a puff of smoke.'],
    vo: "Small habits save hours. {s1} Ask for rework wires to be glued down as well as soldered: broken ones eat days. {s2} If a connector isn't keyed, photograph the right way round. {s3} Power the hardware from a strip you can switch off, not the one your computer is on: one switch stops everything. {s4} Know where the fire extinguisher is. {s5} Though usually it isn't flames. It's a little puff of smoke, and a board that no longer works.",
    why: 'The everyday ways boards get broken, and the cheap fixes.',
    svg: () => {
      const strip = (x, y, sw_) => rect(x, y, 190, 34, 's', 0.15, { rx: 6, sc: 's', sw: 2 }) + [0, 1, 2].map(i => rect(x + 50 + i * 40, y + 9, 22, 16, DK, 1, { rx: 3, sc: 's', sw: 1.5 })).join('') +
        (sw_ ? rect(x + 10, y + 7, 26, 20, 'r', 0.7, { rx: 3, sc: 'r', sw: 2 }) : rect(x + 10, y + 7, 26, 20, 'd', 0.3, { rx: 3 }));
      return hd('Wires, connectors, an off switch') +
        tile(40, 80, 420, 220, 'rework wires') + tile(480, 116, 390, 184, 'unkeyed connectors') + tile(40, 316, 420, 226, 'a switch for everything') + tile(480, 316, 390, 226, 'fire, and smoke') +
        frag(1, rect(90, 130, 280, 140, 's', 0.08, { rx: 8, sc: 's', sw: 2 }) + rect(200, 168, 60, 50, 's', 0.3, { rx: 4, sc: 's', sw: 2 }) +
          path('M120 250 Q170 140 320 160', 'cu', { sw: 2 }) + dot(120, 250, 4, 'cu') + dot(320, 160, 4, 'cu') + ell(176, 184, 16, 10, 'p', { fo: 0.6, sw: 1.5 }) +
          t(384, 200, 'glued', { s: 15, c: 'p', w: 700 }) + t(384, 220, 'and', { s: 15, c: 'p', w: 700 }) + t(384, 240, 'soldered', { s: 15, c: 'p', w: 700 })) +
        frag(2, hdr(540, 240, 6, 1, { p: 16 }) + rect(536, 170, 110, 36, 's', 0.25, { rx: 4, sc: 's', sw: 2 }) + path('M660 170 a26 26 0 1 1 0 38', 'a', { sw: 2.5 }) + path('M656 202 l6 8 l6 -10', 'a', { sw: 2.5 }) +
          rect(740, 180, 70, 48, 'p', 0.12, { rx: 8, sc: 'p', sw: 2 }) + circ(775, 204, 13, 'p', { sw: 2 }) + rect(752, 172, 20, 10, 'p', 0.3, { rx: 2 }) +
          [[-26, -26], [26, -26], [0, -34]].map(([dx, dy]) => line(775 + dx * 0.8, 160 + dy * 0.2, 775 + dx, 160 + dy * 0.6, 'a', { sw: 2 })).join('') +
          t(775, 270, 'photo of the right way', { a: 'middle', s: 15, c: 'p', w: 700 })) +
        frag(3, strip(70, 380, true) + strip(70, 460, false) + brd(330, 396, 0.5) + line(250, 397, 290, 397, 'd', { sw: 2.5 }) +
          rect(300, 466, 60, 34, 'p', 0.1, { rx: 3, sc: 'p', sw: 1.5 }) + line(290, 500, 370, 500, 'p', { sw: 2.5 }) + line(250, 477, 300, 482, 'd', { sw: 2.5 }) +
          t(380, 486, 'laptop', { s: 13, c: 'd' }) + t(250, 532, 'one switch stops everything', { a: 'middle', s: 15, c: 'r', w: 700 })) +
        frag(4, rect(536, 380, 40, 110, 'r', 0.3, { rx: 12, sc: 'r', sw: 2.5 }) + rect(546, 364, 20, 18, 'd', 0.5, { rx: 3 }) + path('M566 370 q22 0 26 20', 'd', { sw: 3 }) +
          t(556, 514, 'know where it is', { a: 'middle', s: 14, c: 'p' })) +
        frag(5, rect(680, 444, 120, 50, 's', 0.25, { rx: 6, sc: 's', sw: 2 }) + cloud(744, 410, { k: 0.6, c: 'd' }) + cloud(770, 382, { k: 0.35, c: 'd', op: 0.7 }) +
          t(740, 520, 'usually: a puff of smoke', { a: 'middle', s: 15, c: 'd', w: 700 }));
    } });

  add({ s: 5, ti: 'Ask for a spare, or two', b: '5.6',
    tech: 'Three identical boards in a row, numbered 1–3. Step 1: board 1 ✗ FAIL. Step 2: board 2 ✓ PASS; a "?" hangs between them: which board is wrong? Step 3: board 3 ✗ FAIL; the "?" settles on board 2: "board-specific?". Step 4: board 1 lifts off to a demo stand with a gold spotlight: "the one you lose to demos"; caption "tests should pass on more than one board". Step 5: a small spark on a fourth faint board: "and you might break one".',
    mo: ['Three boards.', 'Board 1 fails.', 'Board 2 passes: which is wrong?', 'Board 3 breaks the tie.', 'The demo takes one.', 'You might break one.'],
    vo: "Ask for a spare board, or two. {s1} Early boards often have manufacturing faults, and solder joints are hard to test. So if a test fails on board one, {s2} try board two. If it passes, which board is wrong? {s3} A third breaks the tie: if it fails too, board two is the odd one out. {s4} Also, tests should pass on more than one board, and once things work, yours is the board taken away for demos. {s5} And, unspoken: you might damage the first one.",
    why: 'Why spares are a debugging tool, not a luxury.',
    svg: () => {
      const XS = [170, 420, 670], Y = 200;
      return hd('Ask for a spare, or two') +
        fragOut(4, brd(XS[0], Y, 1.2, { n: '1' })) + brd(XS[1], Y, 1.2, { n: '2' }) + brd(XS[2], Y, 1.2, { n: '3' }) +
        frag(1, verdict(XS[0] - 30, Y + 104, 'FAIL')) + frag(2, verdict(XS[1] - 30, Y + 104, 'PASS') + fragOut(3, t(295, Y + 12, '?', { a: 'middle', s: 44, w: 800, c: 'a' }))) +
        frag(3, verdict(XS[2] - 30, Y + 104, 'FAIL') + t(XS[1], Y - 76, '?', { a: 'middle', s: 40, w: 800, c: 'a' }) + tagBg(XS[1], Y + 150, 'board-specific?', 'a', { s: 16, a: 'middle' })) +
        frag(4, brd(170, 440, 0.9, { n: '1' }) + path('M170 330 L120 404 L220 404 Z', 'a', { fill: 'a', fo: 0.12, sw: 0.1 }) + rect(110, 486, 120, 14, 'd', 0.4, { rx: 3 }) +
          t(256, 446, 'the one you lose to demos', { s: 16, c: 'a', w: 700 }) + t(256, 470, 'tests should pass on more than one board', { s: 15, c: 'd' })) +
        frag(5, g(brd(0, 0, 0.7), { op: 0.5, x: 720, y: 450 }) + spark(740, 446, 'r', 16) + t(800, 520, 'and you might break one', { a: 'middle', s: 15, c: 'r', w: 700 }));
    } });

  /* ============ S6 · Your own toolbox ============ */
  const TOOLS = [
    ['needle-nose pliers', (x, y) => path(`M${x - 30} ${y + 18} L${x} ${y} L${x - 30} ${y + 6} M${x} ${y} L${x + 34} ${y - 4} M${x} ${y + 3} L${x + 34} ${y + 1}`, 'p', { sw: 3 }) + dot(x, y + 1, 4, 's')],
    ['tweezers × 2', (x, y) => path(`M${x - 34} ${y - 12} L${x - 2} ${y - 2} L${x - 34} ${y + 2} M${x + 2} ${y + 4} L${x + 34} ${y + 14} L${x + 2} ${y + 18}`, 'p', { sw: 2.5 })],
    ['box cutter', (x, y) => rect(x - 32, y - 8, 46, 18, 's', 0.3, { rx: 4, sc: 's', sw: 2 }) + path(`M${x + 14} ${y - 8} L${x + 34} ${y - 2} L${x + 14} ${y + 10} Z`, 'p', { fill: 'p', fo: 0.3, sw: 2 })],
    ['multimeter', (x, y) => meter(x, y, { k: 0.5 }) + circ(x, y, 34, 'a', { sw: 2.5 })],
    ['electrical tape', (x, y) => circ(x, y, 20, 'p', { fill: 'd', fo: 0.4, sw: 3 }) + circ(x, y, 9, 'p', { sw: 2 })],
    ['wire stripper', (x, y) => path(`M${x - 34} ${y + 16} L${x - 4} ${y} L${x - 34} ${y + 4} M${x - 4} ${y} L${x + 34} ${y - 8} M${x - 4} ${y + 3} L${x + 34} ${y + 8}`, 'p', { sw: 3 }) + [10, 18, 26].map(d => dot(x + d, y, 2.5, 'cu')).join('')],
    ['permanent markers', (x, y) => rect(x - 30, y - 12, 54, 10, 'p', 0.3, { rx: 3, sc: 'p', sw: 2 }) + rect(x + 24, y - 11, 8, 8, 'r', 0.9, { rx: 1 }) + rect(x - 30, y + 4, 54, 10, 'p', 0.3, { rx: 3, sc: 'p', sw: 2 }) + rect(x + 24, y + 5, 8, 8, 'ex', 0.9, { rx: 1 })],
    ['screwdriver, many bits', (x, y) => rect(x - 34, y - 9, 30, 18, 'a', 0.35, { rx: 6, sc: 'a', sw: 2 }) + line(x - 4, y, x + 34, y, 'p', { sw: 4 })],
    ['flashlight', (x, y) => rect(x - 32, y - 7, 36, 14, 's', 0.3, { rx: 3, sc: 's', sw: 2 }) + path(`M${x + 4} ${y - 7} L${x + 14} ${y - 12} V${y + 12} L${x + 4} ${y + 7}`, 's', { sw: 2 }) + path(`M${x + 18} ${y - 10} L${x + 36} ${y - 18} M${x + 18} ${y} H${x + 38} M${x + 18} ${y + 10} L${x + 36} ${y + 18}`, 'a', { sw: 2 })],
    ['magnifying glass', (x, y) => circ(x - 6, y - 4, 16, 'p', { sw: 3 }) + line(x + 6, y + 8, x + 26, y + 22, 'p', { sw: 5 })],
    ['safety glasses', (x, y) => circ(x - 16, y, 13, 'pf', { sw: 2.5, fill: 'pf', fo: 0.15 }) + circ(x + 16, y, 13, 'pf', { sw: 2.5, fill: 'pf', fo: 0.15 }) + line(x - 3, y - 2, x + 3, y - 2, 'pf', { sw: 2.5 }) + line(x - 29, y - 2, x - 38, y - 8, 'pf', { sw: 2.5 }) + line(x + 29, y - 2, x + 38, y - 8, 'pf', { sw: 2.5 })],
    ['cable ties', (x, y) => path(`M${x - 6} ${y - 18} a16 16 0 1 0 12 0 L${x + 34} ${y - 26}`, 'p', { sw: 2.5 }) + rect(x - 12, y - 22, 12, 8, 'p', 0.4, { rx: 2 })],
  ];
  add({ s: 6, ti: 'Your own toolbox', b: '5.7',
    tech: 'An open toolbox at the bottom; flat icons rise out of it into a 4 × 3 grid, one row per step, each labelled: needle-nose pliers · tweezers × 2 (one as pliers, one as tweezers) · box cutter · multimeter (gold ring, "next") / electrical tape · wire stripper · permanent markers · screwdriver, many bits / flashlight · magnifying glass · safety glasses · cable ties. Step 4: grey junk settles in the bottom of the box: a jumper wire, a serial adapter, a battery at 3%. Step 5: right of the box, a small board with a jumper; pliers move it.',
    mo: ['An open toolbox.', 'Row one.', 'Row two.', 'Row three.', 'The junk at the bottom.', 'Pliers move a jumper.'],
    vo: "Get a toolbox of your own. It gives you some independence, and makes small changes safer. {s1} Needle-nose pliers, two pairs of tweezers, a box cutter, and a digital multimeter. {s2} Electrical tape, a wire stripper, permanent markers, and screwdrivers. {s3} A flashlight, a magnifying glass, safety glasses, and cable ties. {s4} Not counting the jumper wires, adapters and half-dead batteries that collect at the bottom. {s5} Then you can move a jumper yourself, and pliers are kinder to a board than fingers.",
    why: 'A short, concrete kit that makes a software developer self-sufficient at the bench.',
    svg: () => {
      const CX = [140, 340, 540, 740], CY = [124, 236, 348];
      return hd('Your own toolbox') +
        path('M300 450 H640 L620 540 H320 Z', 's', { fill: 's', fo: 0.14, sw: 2.5 }) + path('M300 450 L270 420 H610 L640 450', 's', { sw: 2.5 }) + rect(430, 438, 80, 10, 's', 0.5, { rx: 3 }) +
        [0, 1, 2].map(r => frag(r + 1, [0, 1, 2, 3].map(c => { const [n, f] = TOOLS[r * 4 + c], x = CX[c], y = CY[r];
          return f(x, y) + t(x, y + 46, n, { a: 'middle', s: 15, w: 600, c: r === 0 && c === 3 ? 'a' : 'p' }); }).join('') +
          (r === 0 ? t(340, CY[0] + 66, 'one as pliers, one as tweezers', { a: 'middle', s: 13, c: 'd' }) + t(740, CY[0] + 66, 'next', { a: 'middle', s: 13, c: 'a', w: 700 }) : '') +
          (r === 2 ? t(740, CY[2] + 66, 'Velcro and zip ties', { a: 'middle', s: 13, c: 'd' }) : ''))).join('') +
        frag(4, path('M340 516 q12 -18 24 0 t24 0 t24 0', 'cu', { sw: 2.5, op: 0.7 }) + rect(420, 496, 50, 26, 'd', 0.3, { rx: 4, sc: 'd', sw: 1.5 }) + battery(500, 492, { c: 'd' }) +
          t(470, 480, 'jumpers · an adapter · a battery at 3%', { a: 'middle', s: 13, c: 'd' })) +
        frag(5, brd(730, 486, 0.7) + rect(744, 466, 16, 12, 'a', 0.9, { rx: 2 }) + TOOLS[0][1](800, 440) + arr(786, 456, 766, 470, 'a', { sw: 2, h: 8 }) +
          t(730, 542, 'pliers, not fingers', { a: 'middle', s: 14, c: 'a', w: 700 }));
    } });

  /* ============ S7 · The multimeter ============ */
  const MX7 = 50, MY7 = 110;
  const GOB = { pins: { l: 3, r: 3, t: ['VCC'] }, pitch: 26, len: 12 };
  const board7 = () => rect(420, 140, 460, 330, 's', 0.06, { rx: 14, sc: 's', sw: 2 }) +
    ic(500, 260, 150, 110, 'MCU', GOB) + ic(720, 300, 110, 80, 'flash', { pins: { l: 2, r: 2, t: ['VCC'] }, pitch: 26, len: 12 }) +
    hdr(450, 400, 2, 1, { p: 18 }) + lb(500, 418, 'GND', 'p') + lb(500, 236, 'VCC pin', 'd');
  const P_GND = [467, 413], P_VCC = ic.pin(500, 260, 150, 110, GOB, 't', 0), P_FL = ic.pin(720, 300, 110, 80, { pins: { l: 2, r: 2, t: ['VCC'] }, pitch: 26, len: 12 }, 't', 0);
  add({ s: 7, ti: 'Voltage: is it even powered?', b: '5.8',
    tech: 'Left: a slate digital multimeter with a dark readout and a dial (V, Ω with the beep arcs, mA, OFF); a price tag with a lunch-plate icon: "about a good lunch". Right: the board: MCU with its VCC pin, a flash chip, a GND header. Step 1: the dial clicks to V. Step 2: black probe on GND, red on the MCU\'s VCC pin; readout 3.30 V; green ✓ "powered". Step 3: the red probe moves to the flash chip\'s VCC: 0.00, red ✗ "no power: start here". Step 4: two range captions: 0.0–20.0 V in 0.1 V steps · 0.00–2.00 V in 0.01 V steps.',
    mo: ['A multimeter, and the board.', 'Dial to V.', 'Ground and power pin: 3.30 V.', 'The other chip: 0.00. Start here.', 'Two ranges.'],
    vo: "If you get one tool, get a digital multimeter. A cheap one costs about a good lunch. You need three positions on its dial. {s1} The first is volts. {s2} Black probe on ground, red on the processor's power pin: 3.3 V. It's powered. {s3} Move to another chip: zero. That's where to start looking. {s4} Most of the time, that's the question: is it even powered? Zero to 20 volts in tenths, and zero to 2 volts in hundredths, covers it.",
    why: 'The meter\'s most common job, in one move.',
    svg: () => hd('Voltage: is it even powered?') + dmm(MX7, MY7, { pos: 'V' }) + dmmRead(MX7, MY7, '', '') + board7() +
      rect(286, 120, 104, 52, 'a', 0.1, { rx: 6, sc: 'a', sw: 1.8 }) + t(338, 142, 'about a', { a: 'middle', s: 13, c: 'a' }) + t(338, 160, 'good lunch', { a: 'middle', s: 13, c: 'a', w: 700 }) +
      frag(1, dmmPtr(MX7, MY7, 'V')) +
      frag(2, lead(MX7 + 70, MY7 + 298, P_GND[0] - 26, P_GND[1] + 58, 'd', 10) + probe(P_GND[0], P_GND[1], 'd', -0.4, 0.92) +
        fragOut(3, lead(MX7 + 140, MY7 + 298, P_VCC[0] - 14, P_VCC[1] - 56, 'r', -260) + probe(P_VCC[0], P_VCC[1], 'r', -0.3, -0.95) + dmmRead(MX7, MY7, '3.30', 'V') +
          check(560, 200, 'g', 30) + t(580, 200, 'powered', { s: 17, c: 'g', w: 700 }))) +
      frag(3, lead(MX7 + 140, MY7 + 298, P_FL[0] - 14, P_FL[1] - 56, 'r', -300) + probe(P_FL[0], P_FL[1], 'r', -0.3, -0.95) + dmmRead(MX7, MY7, '0.00', 'V', 'r') +
        cross(750, 424, 'r', 26) + t(770, 418, 'no power:', { s: 16, c: 'r', w: 700 }) + t(770, 438, 'start here', { s: 16, c: 'r', w: 700 })) +
      frag(4, t(MX7, 470, '0.0–20.0 V', { s: 17, m: 1, c: 'a', w: 700 }) + t(MX7 + 128, 470, 'in 0.1 V steps', { s: 15, c: 'd' }) +
        t(MX7, 500, '0.00–2.00 V', { s: 17, m: 1, c: 'a', w: 700 }) + t(MX7 + 128, 500, 'in 0.01 V steps', { s: 15, c: 'd' }) +
        t(420, 520, 'Is the chip even powered? Most of the time, that is the question.', { s: 17, w: 700, c: 'p' })) });

  const ROW = (i) => 120 + i * 104;
  add({ s: 7, ti: 'Continuity: is it connected?', b: '5.8',
    tech: 'The meter, dial at Ω with the beep arcs lit. Step 1: a gold banner "board OFF". Right, four rows, one per step: (2) the probes touch each other: a beep icon pulses, "the beeper works"; (3) one end of a cable and the matching pin at the far end: beep, ✓ "connected"; (4) a trace with a hairline crack: silence, ✗ "broken"; (5) a probe sliding along a row of header pins, touching three: the slide freezes with ✗ "two points only, gently".',
    mo: ['Dial to Ω: resistance, with a beep.', 'Board off first.', 'Probes together: it beeps.', 'Cable end to end: beep, connected.', 'A cracked trace: silence.', 'Two points only.'],
    vo: "The second position is resistance, with the beep. You'll use it to ask: are these two points connected? {s1} Turn the board off first. The meter pushes a small current through the probes: safe on an unpowered board, risky on a powered one. {s2} Touch the probes together: a beep, so the beeper works. {s3} One end of a cable, then the matching pin at the other end. Beep: connected. {s4} A cracked trace: silence. {s5} And don't slide a probe along a row of pins hunting for the beep. That touches three points, and can bend a pin. Two points only, gently.",
    why: 'The beep answers the other common question: is it even connected?',
    svg: () => hd('Continuity: is it connected?') + dmm(MX7, MY7, { pos: 'O' }) + dmmPtr(MX7, MY7, 'O') + dmmRead(MX7, MY7, '', '') +
      frag(1, rect(620, 30, 250, 40, 'a', 0.14, { rx: 8, sc: 'a', sw: 2 }) + t(745, 57, 'board OFF first', { a: 'middle', s: 19, w: 800, c: 'a' })) +
      frag(2, probe(400, ROW(0) + 40, 'd', -0.6, -0.8) + probe(414, ROW(0) + 40, 'r', 0.6, -0.8) + beep(520, ROW(0) + 20) + t(560, ROW(0) + 28, 'the beeper works', { s: 17, w: 700, c: 'a' })) +
      frag(3, rect(340, ROW(1) + 6, 22, 30, 's', 0.3, { rx: 3, sc: 's', sw: 2 }) + path(`M362 ${ROW(1) + 21} C460 ${ROW(1) - 10} 520 ${ROW(1) + 60} 620 ${ROW(1) + 21}`, 'd', { sw: 5 }) +
        rect(620, ROW(1) + 6, 22, 30, 's', 0.3, { rx: 3, sc: 's', sw: 2 }) + probe(351, ROW(1) + 21, 'd', -0.5, -0.86) + probe(631, ROW(1) + 21, 'r', 0.5, -0.86) +
        beep(690, ROW(1) + 18) + check(740, ROW(1) + 28, 'g', 26) + t(762, ROW(1) + 28, 'connected', { s: 17, w: 700, c: 'g' })) +
      frag(4, line(340, ROW(2) + 24, 480, ROW(2) + 24, 'cu', { sw: 5 }) + line(486, ROW(2) + 24, 640, ROW(2) + 24, 'cu', { sw: 5 }) + path(`M480 ${ROW(2) + 16} l6 8 l-4 4 l6 8`, 'r', { sw: 1.5 }) +
        probe(346, ROW(2) + 24, 'd', -0.5, -0.86) + probe(634, ROW(2) + 24, 'r', 0.5, -0.86) + cross(700, ROW(2) + 32, 'r', 26) + t(722, ROW(2) + 32, 'silence: broken', { s: 17, w: 700, c: 'r' })) +
      frag(5, hdr(340, ROW(3) + 10, 8, 1, { p: 22 }) + probe(366, ROW(3) + 21, 'r', 0.3, -0.95) + arr(390, ROW(3) - 6, 470, ROW(3) - 6, 'r', { dash: 1, sw: 2 }) +
        circ(399, ROW(3) + 21, 22, 'r', { sw: 1.5, dash: 1 }) + cross(560, ROW(3) + 30, 'r', 26) + t(582, ROW(3) + 22, 'touches three pins:', { s: 16, c: 'p' }) + t(582, ROW(3) + 44, 'two points only, gently', { s: 17, w: 700, c: 'a' })) });

  add({ s: 7, ti: 'Current: how much does it draw?', b: '5.8',
    tech: 'The meter, dial at mA, wired into the supply line: a battery-style supply on the right, its + to the meter\'s red jack, the meter\'s COM to the board\'s power input. Step 1: readout 12.4 mA (an example), the supply line gold: "how much the system draws". Step 2: a smaller, pricier meter reading nA greys out: "for very low power, you need more than a meter anyway". Step 3: the three positions recap: V is it powered? · Ω is it connected? · mA how much does it draw?',
    mo: ['Dial to mA.', 'The draw, in milliamps.', 'Nanoamps: not worth it.', 'Three positions, three questions.'],
    vo: "The third position is current, in milliamps. {s1} In the supply line, it shows how much the whole system draws. {s2} Meters that read nanoamps cost far more, and very low-power work needs more than a meter anyway. Milliamps is enough. {s3} Three positions, three questions: is it powered, is it connected, how much does it draw?",
    why: 'Completes the meter, and sets a price ceiling on it.',
    svg: () => hd('Current: how much does it draw?') + dmm(MX7, MY7, { pos: 'A' }) + dmmPtr(MX7, MY7, 'A') + dmmRead(MX7, MY7, '', '') +
      battery(420, 130) + t(459, 118, 'supply', { a: 'middle', s: 14, c: 'd' }) + brd(760, 160, 0.9) + t(760, 230, 'the board', { a: 'middle', s: 14, c: 'd' }) +
      wire([[455, 166], [455, 200], [690, 200], [690, 176]]) + t(560, 192, 'ground', { a: 'middle', s: 13, c: 'd' }) +
      lead(MX7 + 140, MY7 + 298, 498, 148, 'r', -320) + lead(MX7 + 70, MY7 + 298, 692, 146, 'd', -310) + dot(498, 148, 5, 'r') + dot(692, 146, 5, 'd') +
      frag(1, dmmRead(MX7, MY7, '12.4', 'mA') + t(430, 290, 'how much the system draws', { s: 17, w: 700, c: 'a' }) + t(430, 312, 'reading shown is an example', { s: 13, c: 'd' })) +
      frag(2, g(meter(0, 0, { k: 0.8, v: '0.4nA' }), { op: 0.4, x: 450, y: 370 }) + t(510, 362, 'nanoamps: costly, not worth it', { s: 16, w: 700, c: 'd' }) +
        t(510, 386, 'for very low power you need', { s: 14, c: 'd' }) + t(510, 404, 'more than a meter anyway', { s: 14, c: 'd' })) +
      frag(3, rect(400, 446, 470, 92, BGc, 1, { rx: 10, sc: 'g', sw: 2 }) +
        [['V', 'is it powered?'], ['Ω', 'is it connected?'], ['mA', 'how much does it draw?']].map(([k, q], i) =>
          t(420, 472 + i * 26, k, { s: 17, m: 1, w: 800, c: 'a' }) + t(470, 472 + i * 26, q, { s: 17, w: 600 })).join('')) });

  /* ============ S8 · Scopes and analyzers ============ */
  const lanes = (x, y, w, n, h, seed) => { const R = rnd(seed); let s = '';
    for (let i = 0; i < n; i++) { let sp = ''; for (let j = 0; j < 16; j++) sp += R() > 0.5 ? '1' : '0'; s += wave(x, y + i * h, w, h * 0.6, sp, { sw: 1.4 }); }
    return s; };
  add({ s: 8, ti: 'Three ways to see a signal', b: '5.9',
    tech: 'Three dark scope panels with faint grids, titled. Step 1, Oscilloscope: two gold analog traces, a smooth curve and a digital line that hovers mid-screen with an amber "?": "stuck between high and low: a scope shows it"; "2 or 4 channels". Step 2, Logic analyzer: sixteen thin gold lanes of square waves: "digital only: 16 · 32 · 64 lines". Step 3, Mixed-signal oscilloscope: two analog traces on top, eight digital lanes below: "a couple analog + 8 or 16 digital".',
    mo: ['Three instruments.', 'Oscilloscope: analog detail.', 'Logic analyzer: many digital lines.', 'Mixed-signal: both.'],
    vo: "To see a signal change over time, you need a scope, and there are three kinds. {s1} An oscilloscope shows analog signals, usually two or four. A clean digital line is boring on it. But when a line is stuck between high and low, a scope shows you. {s2} A logic analyzer shows only digital signals, but many: 16, 32 or 64, often set up from a computer. {s3} A mixed-signal oscilloscope does both: a couple of analog channels and 8 or 16 digital ones, side by side.",
    why: 'Matches each instrument to the question it answers.',
    svg: () => {
      const XS = [40, 355, 670], Y = 140, W = 290, H = 290;
      const ttl = (i, s) => t(XS[i], Y - 22, s, { s: 19, w: 800, c: 'a' });
      return hd('Three ways to see a signal') + XS.map(x => scope(x, Y, W, H, { nx: 6, ny: 8 })).join('') +
        ttl(0, 'Oscilloscope') + ttl(1, 'Logic analyzer') + ttl(2, 'Mixed-signal') +
        frag(1, analog(XS[0] + 10, Y + 20, W - 20, 100, u => Math.sin(u * 9)) +
          wave(XS[0] + 10, Y + 170, W - 20, 70, [[0, 1], [0.22, 0], [0.4, 1], [0.52, 0], [0.66, 1], [0.8, 0]], { sw: 2.2 }) +
          line(XS[0] + 150, Y + 205, XS[0] + W - 10, Y + 205, 'a', { sw: 2.4 }) + rect(XS[0] + 140, Y + 166, W - 150, 78, 'a', 0.08, { rx: 6 }) +
          t(XS[0] + 215, Y + 196, '?', { a: 'middle', s: 26, w: 800, c: 'a' }) +
          t(XS[0], Y + H + 34, 'analog detail, 2 or 4 channels', { s: 15, c: 'p' }) + t(XS[0], Y + H + 56, 'stuck between high and low?', { s: 15, c: 'a', w: 700 }) + t(XS[0], Y + H + 76, 'a scope shows it', { s: 15, c: 'a', w: 700 })) +
        frag(2, lanes(XS[1] + 10, Y + 10, W - 20, 16, 17, 5) + t(XS[1], Y + H + 34, 'digital only, but many lines:', { s: 15, c: 'p' }) + t(XS[1], Y + H + 58, '16 · 32 · 64', { s: 18, m: 1, c: 'a', w: 700 })) +
        frag(3, analog(XS[2] + 10, Y + 14, W - 20, 50, u => Math.sin(u * 7) * 0.8) + analog(XS[2] + 10, Y + 70, W - 20, 50, u => Math.exp(-(((u - 0.5) * 6) ** 2)) * 1.6 - 0.8, { c: 'pf' }) +
          lanes(XS[2] + 10, Y + 134, W - 20, 8, 19, 9) + t(XS[2], Y + H + 34, 'a couple of analog channels', { s: 15, c: 'p' }) + t(XS[2], Y + H + 56, '+ 8 or 16 digital, side by side', { s: 15, c: 'p' }));
    } });

  // SPI-style lanes for 0x48 0x69 0x21: 24 bits, one clock pulse per bit
  const BYTES = [0x48, 0x69, 0x21];
  add({ s: 8, ti: 'A protocol analyzer reads the bytes', b: '5.9',
    tech: 'A logic-analyzer panel. Step 1: three lanes labelled CLK, DATA and SELECT: SELECT drops low around a burst; CLK pulses once per bit (24); DATA carries the bits of 0x48, 0x69, 0x21, MSB first. Step 2: three lilac boxes slide in above the data lane, one per 8 bits: 0x48 0x69 0x21. Step 3: tag "protocol analyzer: the bus, decoded". Step 4: a closing row: often shared · cheaper ones plug into a computer (limited in ways that aren\'t obvious) · saves days. Bytes illustrative; no claim about framing.',
    mo: ['A logic analyzer.', 'Three lanes of a bus.', 'The bytes, decoded.', 'The bus, decoded.', 'Expensive, shared, worth it.'],
    vo: "Many logic analyzers include a protocol analyzer. {s1} Here's a clock, a data line and a select line, from a bus like SPI. {s2} The analyzer reads the wiggles back into bytes: 0x48, 0x69, 0x21. {s3} So you can check the wire carries what your code meant. {s4} These tools are expensive and often shared. Cheap ones that plug into a computer can be limited in ways that aren't obvious, but the debugging time they save makes them worth it.",
    why: 'Shows the step from waveforms to data a programmer recognises.',
    svg: () => {
      const SX = 150, SY = 110, SW = 700, SH = 290, x0 = SX + 40, x1 = SX + SW - 30, bw = (x1 - x0) / 24;
      const bits = BYTES.flatMap(b => [7, 6, 5, 4, 3, 2, 1, 0].map(k => (b >> k) & 1));
      const tt = x => (x - SX) / SW;
      let clk = [[0, 0]]; bits.forEach((_, i) => { clk.push([tt(x0 + i * bw + bw * 0.5), 1], [tt(x0 + i * bw + bw * 0.95), 0]); });
      let dat = [[0, 0]]; bits.forEach((b, i) => dat.push([tt(x0 + i * bw), b])); dat.push([tt(x1), 0]);
      dat = dat.filter((p, i, a) => !i || p[1] !== a[i - 1][1]);
      const sel = [[0, 1], [tt(x0 - 14), 0], [tt(x1 + 10), 1]];
      return hd('A protocol analyzer reads the bytes') + scope(SX, SY, SW, SH, { nx: 12, ny: 6 }) +
        frag(1, wave(SX, SY + 30, SW, 34, clk, { lab: 'CLK' }) + wave(SX, SY + 150, SW, 34, dat, { lab: 'DATA' }) +
          wave(SX, SY + 230, SW, 34, sel, { lab: 'SELECT' })) +
        frag(2, BYTES.map((b, i) => rect(x0 + i * 8 * bw + 3, SY + 96, 8 * bw - 6, 34, 'sp', 0.2, { rx: 6, sc: 'sp', sw: 2 }) +
          t(x0 + i * 8 * bw + 4 * bw, SY + 120, D.hex(b), { a: 'middle', s: 18, m: 1, w: 700, c: 'sp' })).join('')) +
        frag(3, tagBg(500, 440, 'protocol analyzer: the bus, decoded', 'sp', { s: 18, a: 'middle' })) +
        frag(4, t(500, 494, 'often shared   ·   cheaper ones plug into a computer, with limits   ·   saves days', { a: 'middle', s: 16, c: 'p' }) +
          t(500, 520, 'You get what you pay for.', { a: 'middle', s: 16, c: 'd' }));
    } });

  /* ============ S9 · Setting up a scope ============ */
  const SBX = 70, SBY = 120;
  const BOP = { pins: { l: 6, r: 6, t: 4, b: 4 }, pitch: 14, len: 8 };
  const tpX = 380, tpY = 300;
  add({ s: 9, ti: 'Ground first, then the probes', b: '5.10',
    tech: 'The board (top view) with a fine-pitch processor, a gold-able signal trace from one of its pins to a connector, a test-point loop on that trace, a GND pin; a slate scope panel at the right with two probe leads. Step 1: ① the one useful trace highlights gold: "the signal that matters". Step 2: ② the ground clip snaps onto GND; beside it three ground symbols AC · DC · analog with an amber "?" and a speech bubble "ask". Step 3: ③ a probe hook reaches for a hair-thin processor pin and slips: ✗ "too tiny". Step 4: it finds the test-point loop on the same trace: ✓ "test point: put there for you".',
    mo: ['The board and a scope.', '① Pick the signal.', '② Ground clip to ground.', '③ The pin is too tiny…', '…the test point is there for you.'],
    vo: "Setting up a scope starts before you touch it. {s1} First, decide which signals will help. {s2} Then clip the ground lead to ground. If the board has several grounds, AC, DC, analog, and you're not sure which, ask: the wrong one can damage the scope. {s3} Then the probes. A processor pin may be too tiny for a hook. {s4} That's what test points are for: loops added for the software team. Or have wires soldered on, and clip to those.",
    why: 'The setup order that keeps both the board and the scope safe.',
    svg: () => {
      const [px, py] = ic.pin(170, 220, 120, 120, BOP, 'r', 2);
      const num = (x, y, n) => circ(x, y, 13, 'a', { fill: 'a', fo: 0.2, sw: 2 }) + t(x, y + 5, n, { a: 'middle', s: 14, w: 800, c: 'a' });
      return hd('Ground first, then the probes') +
        rect(SBX, SBY, 500, 380, 's', 0.06, { rx: 14, sc: 's', sw: 2 }) + ic(170, 220, 120, 120, 'MCU', BOP) +
        wire([[px, py], [tpX, py], [tpX, 410], [500, 410]]) + hdr(500, 398, 2, 1, { p: 16 }) + tpS(tpX + 2, tpY, 'cu') + lb(tpX + 22, tpY + 5, 'TP1', 'd') +
        hdr(110, 440, 2, 1, { p: 18 }) + lb(110, 486, 'GND', 'p') +
        scope(660, 150, 230, 170, { nx: 6, ny: 6 }) + t(775, 350, 'scope', { a: 'middle', s: 14, c: 'd' }) +
        frag(1, wire([[px, py], [tpX, py], [tpX, 410], [500, 410]], { c: 'a', sw: 4 }) + num(SBX - 18 + 30, SBY + 30, '1') + t(SBX + 32, SBY + 36, 'the signal that matters', { s: 15, c: 'a', w: 700 })) +
        frag(2, path('M127 454 L127 510 Q127 540 300 536 Q620 540 662 330', 'd', { sw: 2.5 }) + rect(118, 440, 18, 24, 'd', 0.6, { rx: 3 }) + num(160, 520, '2') +
          gnd(700, 420) + gnd(756, 420) + gnd(812, 420) + t(700, 466, 'AC', { a: 'middle', s: 13, m: 1, c: 'd' }) + t(756, 466, 'DC', { a: 'middle', s: 13, m: 1, c: 'd' }) + t(812, 466, 'analog', { a: 'middle', s: 13, m: 1, c: 'd' }) +
          t(846, 446, '?', { s: 30, w: 800, c: 'a' }) + rect(870, 420, 64, 34, 'p', 0.1, { rx: 10, sc: 'p', sw: 1.5 }) + t(902, 443, 'ask', { a: 'middle', s: 16, w: 700, c: 'p' })) +
        frag(3, fragOut(4, path(`M${px + 4} ${py - 4} q-10 -24 10 -40 L662 290`, 'a', { sw: 2.5 }) + circ(px + 4, py - 2, 6, 'a', { sw: 2 }) + cross(px + 26, py - 30, 'r', 24) +
          tagBg(px + 40, py - 60, 'too tiny for a hook', 'r', { s: 14 })) + num(px + 30, py + 34, '3')) +
        frag(4, path(`M${tpX + 11} ${tpY - 8} q0 -60 120 -80 L662 290`, 'a', { sw: 2.5 }) + check(tpX + 56, tpY + 12, 'g', 26) +
          tagBg(tpX + 30, tpY + 46, 'a test point: put there for you', 'g', { s: 14 }));
    } });

  const S27 = { x: 110, y: 110, w: 640, h: 352 };
  add({ s: 9, ti: 'Reading the screen', b: '5.10',
    tech: 'A scope screen redrawn from a real capture, gold traces, 10 × 8 divisions. Step 1: x axis labelled "time →", the bottom-right label 100 ms, caption "10 × 100 ms = 1 s across". Step 2: y axis "voltage ↑", labels "1 · 2.00 V" and "2 · 2.00 V". Step 3: channel 1: gold pulses about one division tall in the upper half; channel 2: a slow gold curve in the lower half. Step 4: zero markers on the left edge (1▸, 2▸), offset; tag "position: where each zero sits; switch off what you don\'t need". Step 5: caption: how much time and voltage fits in one square.',
    mo: ['A scope screen.', 'Time across: 10 × 100 ms = 1 s.', 'Voltage up: 2 V per division.', 'Channel 1 pulses, channel 2 a slow curve.', 'Each channel\'s zero, offset.', 'You choose what fits in a square.'],
    vo: "Now the screen: time left to right, voltage up and down. {s1} Ten divisions across, each 100 ms here, so the screen spans one second. {s2} Each channel has its own volts per division: both at 2 volts. {s3} Channel one is a digital line, pulses about a division tall. Channel two is a slow analog curve. {s4} A position knob sets each channel's zero. Offset them so you can see each one, and switch off the ones you don't need. {s5} Together, they decide how much signal fits in one square.",
    why: 'The three numbers on a scope screen, read off a real capture.',
    svg: () => {
      const { x, y, w, h } = S27, dx = w / 10, dy = h / 8, z1 = y + 3 * dy, z2 = y + 7 * dy;
      return hd('Reading the screen') + scope(x, y, w, h) +
        frag(1, arr(x, y + h + 46, x + 160, y + h + 46, 'a', { sw: 2 }) + t(x + 170, y + h + 52, 'time', { s: 16, c: 'a', w: 700 }) +
          lb(x + w, y + h + 26, '100 ms', 'a', { a: 'end', s: 15 }) + line(x, y + h + 8, x + dx, y + h + 8, 'a', { sw: 2 }) +
          t(x + w, y + h + 52, '10 × 100 ms = 1 s across', { a: 'end', s: 17, m: 1, c: 'a', w: 700 })) +
        frag(2, arr(x - 40, y + h, x - 40, y + h - 150, 'a', { sw: 2 }) + t(x - 46, y + h - 160, 'voltage', { s: 16, c: 'a', w: 700, r: -90 }) +
          lb(x + w + 26, y + 40, '1 · 2.00 V', 'a', { s: 15 }) + lb(x + w + 26, y + 66, '2 · 2.00 V', 'pf', { s: 15 })) +
        frag(3, wave(x, z1 - dy, w, dy, '0011000110001100011000', { slope: 2 }) + analog(x, z2 - 2.4 * dy, w, 2.4 * dy, u => 0.5 + 0.42 * Math.sin(u * 5.2 - 1), { uni: 1, c: 'pf' }) +
          lb(x + w + 26, z1 - 10, 'ch 1: pulses', 'a') + lb(x + w + 26, z1 + 10, 'about 1 div tall', 'd') + lb(x + w + 26, z2 - 120, 'ch 2: a slow', 'pf') + lb(x + w + 26, z2 - 100, 'analog curve', 'd')) +
        frag(4, path(`M${x - 14} ${z1 - 8} L${x - 2} ${z1} L${x - 14} ${z1 + 8} Z`, 'a', { fill: 'a', fo: 1, sw: 1 }) + t(x - 30, z1 + 5, '1', { s: 14, m: 1, w: 700, c: 'a' }) +
          path(`M${x - 14} ${z2 - 8} L${x - 2} ${z2} L${x - 14} ${z2 + 8} Z`, 'pf', { fill: 'pf', fo: 1, sw: 1 }) + t(x - 30, z2 + 5, '2', { s: 14, m: 1, w: 700, c: 'pf' }) +
          line(x, z1, x + w, z1, 'a', { sw: 1, dash: 1, op: 0.5 }) + line(x, z2, x + w, z2, 'pf', { sw: 1, dash: 1, op: 0.5 }) +
          lb(x + w + 26, y + 256, 'position knob:', 'p') + lb(x + w + 26, y + 276, 'zeros offset', 'p') + lb(x + w + 26, y + 300, 'unused channel?', 'd') + lb(x + w + 26, y + 320, 'switch it off', 'd')) +
        frag(5, tagBg(x + w / 2, y + 36, 'you choose what fits in one square', 'p', { s: 17, a: 'middle' }));
    } });

  const S28 = { x: 360, y: 116, w: 500, h: 300 };
  add({ s: 9, ti: 'Start wide, then zoom', b: '5.10',
    tech: 'Left: the time-base knob with a readout. Right: a scope screen with a pulse train at 100 ms/div. Step 1: the knob turns right through 100 ms → 50 ms → 1 ms → 1 µs; the pulses widen. Step 2: a single edge fills the screen as an analog curve: a slow, curved rise with ringing; tag "zoom in far enough and digital turns analog". Step 3: the knob snaps back; caption "start wide: the largest time base that still shows what you want". Step 4: the volts knob below: 5 V → 2 V → mV per division; a starting-point card: "not sure? 100 ms/div, 2 V/div".',
    mo: ['The time base, and a pulse train.', 'Turn right: less time per square.', 'Zoomed in: digital is analog.', 'Start wide, then zoom.', 'Volts per division; a starting point.'],
    vo: "The time-base knob sets the time per division. {s1} Turn it right, and each square holds less: 50 milliseconds, 1 millisecond, 1 microsecond. {s2} Zoom far enough into one edge, and digital shows its true colours: a slow, curved rise, with ringing. {s3} So start with the largest time base that still shows what you want, then zoom in. {s4} The volts knob works the same way. Not sure where to start? Try 100 milliseconds and 2 volts per division.",
    why: 'How not to get lost when zooming a scope.',
    svg: () => {
      const { x, y, w, h } = S28;
      return hd('Start wide, then zoom') + scope(x, y, w, h) + t(150, 100, 'time base', { a: 'middle', s: 15, c: 'd', w: 700 }) +
        fragOut(1, knob(150, 170, 44, -60) + lb(150, 244, '100 ms/div', 'a', { a: 'middle', s: 16 }) + wave(x + 10, y + 100, w - 20, 70, '010101010101010101', { slope: 1 })) +
        frag(1, fragOut(3, knob(150, 170, 44, 60) + lb(150, 244, '1 µs/div', 'a', { a: 'middle', s: 16 })) + lb(150, 270, '100 → 50 ms → 1 ms → 1 µs', 'd', { a: 'middle' }) +
          fragOut(2, wave(x + 10, y + 100, w - 20, 70, '0011100011', { slope: 4 }))) +
        frag(2, analog(x + 10, y + 40, w - 20, 200, u => u < 0.25 ? 0.05 : Math.min(1, 0.05 + (1 - Math.exp(-(u - 0.25) * 9)) * 0.85 + 0.12 * Math.exp(-(u - 0.25) * 6) * Math.sin((u - 0.25) * 60)), { uni: 1 }) +
          tagBg(x + w / 2, y + h - 22, 'zoom in far enough and digital turns analog', 'a', { s: 15, a: 'middle' })) +
        frag(3, knob(150, 170, 44, -60) + rect(80, 230, 140, 24, BGc, 1) + lb(150, 244, '100 ms/div', 'a', { a: 'middle', s: 16 }) +
          t(x, y + h + 40, 'Start wide: the largest time base that still shows what you want.', { s: 16, w: 700, c: 'p' })) +
        frag(4, t(150, 316, 'volts per division', { a: 'middle', s: 15, c: 'd', w: 700 }) + knob(150, 380, 40, -30) + lb(150, 446, '5 V → 2 V → mV', 'd', { a: 'middle' }) +
          rect(40, 470, 300, 64, 'a', 0.08, { rx: 10, sc: 'a', sw: 2 }) + t(190, 496, 'not sure? start at', { a: 'middle', s: 15, c: 'p' }) + t(190, 522, '100 ms/div, 2 V/div', { a: 'middle', s: 18, m: 1, w: 700, c: 'a' }));
    } });

  const S29 = { x: 50, y: 110, w: 560, h: 300 };
  add({ s: 9, ti: 'Where, when, freeze, trigger', b: '5.10',
    tech: 'A scope screen on the left, a column of buttons on the right. Step 1: the time-zero line (gold, centre) with ghost positions left ("after the event") and right ("before the event"). Step 2: Run (traces flow) and Stop ("now think"). Step 3: Single ("one trigger, then stop"). Step 4: an Auto button with a red-outlined warning: auto-trigger: fine · auto-set: changes your settings. Step 5: the trigger: a dashed horizontal line at a level on channel 1, a rising-edge chip, and the screen locked on the first pulse of a burst at time zero; caption on how often it triggers: a long wait shows the first change, a short one the last.',
    mo: ['The screen and its controls.', 'Time zero: before or after.', 'Run and Stop.', 'Single.', 'Auto: which auto?', 'The trigger holds the picture still.'],
    vo: "A few more controls. {s1} Time zero is the line in the middle. Slide it left to see more of what comes after an event, right to see what came before. {s2} Run updates the screen. Stop freezes it, so you can think. {s3} Single waits for one trigger, then stops. {s4} Careful with Auto. Auto-trigger is useful. Auto-set reconfigures the scope, often to something random. Check which it is. {s5} Then trigger on the channel that changes when the interesting thing starts, on a rising or falling edge. A long wait between triggers shows the first change, a short one the last. The picture holds still.",
    why: 'The controls that turn a moving blur into a picture you can read.',
    svg: () => {
      const { x, y, w, h } = S29, cx = x + w / 2, lvl = y + 120;
      const btn = (i, s, c, note) => rect(650, 120 + i * 58, 96, 40, c, 0.16, { rx: 8, sc: c, sw: 2 }) + t(698, 146 + i * 58, s, { a: 'middle', s: 17, w: 800, c }) + t(760, 146 + i * 58, note, { s: 15, c: 'p' });
      return hd('Where, when, freeze, trigger') + scope(x, y, w, h) + line(cx, y, cx, y + h, 'a', { sw: 2.5 }) + t(cx, y - 12, 'time zero', { a: 'middle', s: 14, c: 'a', w: 700 }) +
        fragOut(5, wave(x + 10, y + 120, w - 20, 50, '0110011001100110011001')) +
        frag(1, line(x + w * 0.18, y, x + w * 0.18, y + h, 'a', { sw: 1.5, dash: 1, op: 0.6 }) + line(x + w * 0.82, y, x + w * 0.82, y + h, 'a', { sw: 1.5, dash: 1, op: 0.6 }) +
          arr(cx - 10, y + 40, x + w * 0.18 + 8, y + 40, 'a', { sw: 2 }) + arr(cx + 10, y + 40, x + w * 0.82 - 8, y + 40, 'a', { sw: 2 }) +
          t(x, y + h + 34, '◂ slide left: see what happens after', { s: 15, c: 'p' }) + t(x + w, y + h + 34, 'slide right: see what came before ▸', { a: 'end', s: 15, c: 'p' })) +
        frag(2, btn(0, 'Run', 'g', 'traces flow') + btn(1, 'Stop', 'r', 'freeze: now think')) +
        frag(3, btn(2, 'Single', 'a', 'one trigger, then stop')) +
        frag(4, btn(3, 'Auto', 'd', 'which auto?') + rect(640, 360, 320, 64, 'r', 0.06, { rx: 8, sc: 'r', sw: 2 }) +
          t(654, 386, 'auto-trigger: fine', { s: 15, c: 'g', w: 700 }) + t(654, 410, 'auto-set: rewires your settings', { s: 15, c: 'r', w: 700 })) +
        frag(5, wave(x, y + 120, w, 50, [[0, 0], [0.5, 1], [0.54, 0], [0.58, 1], [0.62, 0], [0.66, 1], [0.7, 0]]) + line(x, lvl + 25, x + w, lvl + 25, 'r', { sw: 1.5, dash: 1 }) +
          lb(x + 8, lvl + 44, 'trigger level, ch 1', 'r') + chip(cx + 14, y + 200, 'rising edge', { l: '↑ rising edge' }) +
          t(x, y + h + 60, 'How often it triggers: a long wait shows the first change, a short one the last.', { s: 15, c: 'd' }) +
          t(640, 470, 'Trigger on the line that changes', { s: 16, w: 700, c: 'a' }) + t(640, 494, 'when the interesting thing starts.', { s: 16, w: 700, c: 'a' }) +
          t(640, 522, 'The picture holds still.', { s: 16, c: 'p' }));
    } });

  const S30 = { x: 400, y: 140, w: 440, h: 280 };
  add({ s: 9, ti: 'Pause: why is it 0.33 V?', b: '5.10',
    tech: 'Left: a probe on a wire labelled "the schematic says: 3.3 V". Right: a scope at 2 V/div (8 divisions of 35 px), the trace barely above its zero line (0.165 div ≈ 6 px). Question across the top: "The line is 3.3 V. The scope shows about 0.33 V. What\'s wrong?" ' + PAUSE + ' Step 2: the reading 0.33 V gets "= 3.3 ÷ 10": "off by exactly ten". Step 3: a probe icon with a 1x / 10x switch flips; the trace jumps to 1.65 divisions: "3.3 V ✓". Step 4: a grey line: AC mode shows only the changes, not the level: leave it off unless you know why. Step 5: a stick figure leans in: "If it still won\'t behave, ask someone who uses one every day."',
    mo: ['3.3 V on paper, 0.33 V on screen.', 'Pause: the ring counts down.', 'Off by exactly ten.', 'The 10x setting: 3.3 V.', 'And leave AC mode off.', 'Ask for help.'],
    vo: "One last puzzle. The schematic says this line is 3.3 V. The scope is at 2 volts per division, but it reads about 0.33 V. What's wrong? {s1} <gap 4> {s2} It's off by exactly ten. {s3} Probes can make a signal look ten times bigger or smaller. Find the ten-X setting, on the probe or in the menu, and flip it. Now it's 3.3 V, about one and two-thirds divisions. {s4} And leave AC mode off unless you know why: it shows only the changes, not the level. {s5} If it still won't behave, ask someone who uses a scope every day. Everyone finds it fiddly at first.",
    why: 'Pause beat 3: a factor-of-ten error that looks like a hardware fault.',
    svg: () => {
      const { x, y, w, h } = S30, dy = h / 8, z = y + 6 * dy;
      return hd('3.3 V on paper, 0.33 V on screen') +
        t(40, 96, 'The line is 3.3 V. The scope shows about 0.33 V. What’s wrong?', { s: 20, w: 700 }) + ringAt(1) +
        wire([[50, 240], [330, 240]], { c: 'cu', sw: 4 }) + tagBg(60, 214, 'the schematic says: 3.3 V', 'p', { s: 15 }) + probe(200, 240, 'r', 0.35, 0.94) +
        scope(x, y, w, h, { v: '2 V/div', t: '100 ms/div' }) + path(`M${x - 12} ${z - 7} L${x - 2} ${z} L${x - 12} ${z + 7} Z`, 'a', { fill: 'a', fo: 1, sw: 1 }) +
        fragOut(3, line(x, z - 0.165 * dy, x + w, z - 0.165 * dy, 'a', { sw: 2.5 }) + lb(x + w - 8, z - 14, '≈ 0.33 V', 'a', { a: 'end', s: 15 })) +
        frag(2, t(60, 336, '0.33 V = 3.3 ÷ 10', { s: 22, m: 1, w: 700, c: 'a' }) + t(60, 364, 'off by exactly ten', { s: 17, c: 'p', w: 700 })) +
        frag(3, line(x, z - 1.65 * dy, x + w, z - 1.65 * dy, 'a', { sw: 2.5 }) + line(x + 30, z, x + 30, z - 1.65 * dy, 'a', { sw: 1.5, dash: 1 }) +
          lb(x + 40, z - 1.65 * dy + 20, '1.65 div = 3.3 V', 'a', { s: 15 }) + check(x + w - 30, z - 1.65 * dy - 12, 'g', 26) +
          rect(60, 384, 300, 40, BGc, 1, { rx: 6, sc: 'k', sw: 1.5 }) + t(76, 410, 'probe:', { s: 15, c: 'd' }) + t(140, 410, '1x', { s: 16, m: 1, c: 'd', w: 700 }) +
          sw(196, 404, true, { l: '' }) + t(226, 410, '10x', { s: 16, m: 1, c: 'a', w: 700 }) + t(270, 410, 'flipped', { s: 14, c: 'g', w: 700 })) +
        frag(4, t(40, 470, 'AC mode: shows only the changes, not the level · leave it off unless you know why', { s: 15, c: 'd' })) +
        frag(5, person(70, 520, { k: 0.6 }) + t(104, 526, 'Still won’t behave? Ask someone who uses one every day. Everyone finds it fiddly at first.', { s: 15, c: 'p', w: 600 }));
    } });

  /* ============ S10 · Outro ============ */
  add({ s: 10, ti: 'What does this schematic do?', b: '5.11',
    tech: 'Top left: the cold open\'s schematic, small. Step 1: it resolves: the biggest box lights gold as "processor", the J connectors get their tags (debug, power in, serial), R1 lights as a pull-down. Step 2: the question card returns beside it, answered by a block diagram: processor with power in, debug, serial, LEDs, buses off the page. Steps 3–6: four recap lines with colour chips: read from the biggest box out; LEDs, buttons, pull-ups and pull-downs; look after the board; three questions, three tools. Step 7: everything fades to the board with the meter and scope beside it, the closing line, and the end card "Purpose-Built · video 5 of 11".',
    mo: ['The unreadable page.', 'It resolves: processor, connectors, a pull-down.', 'The answer: a block diagram.', 'Biggest box out.', 'LEDs, buttons, pulls.', 'Look after the board.', 'Three questions, three tools.', 'Measure it, and you know where the bug is.'],
    vo: "Back to the page that looked like an eye chart. {s1} The biggest box is the processor. The J connectors: debug, power in, a serial port. And a pull-down on one pin. {s2} So what does it do? It's a processor with its buses off the page, a debug port, a serial port, three LEDs and its own power input. That's the answer. {s3} Read a schematic from the biggest box out. {s4} Most small symbols can wait, but not LEDs, buttons and pulls: they tell your code which pin, and what it reads by default. {s5} Look after the board. {s6} And three questions, three tools: is it powered, is it connected, what is it doing? {s7} You don't have to fix the hardware yourself. But when you can measure it, you can tell whether the bug is in your code, or on the board.",
    why: 'Answers the opening question and leaves the viewer with a method and a kit.',
    svg: () => {
      const k = 0.46, X0 = 34, Y0 = 72;
      const rc = (i, c, h, d) => frag(3 + i, rect(40, 330 + i * 50, 14, 30, c, 0.9, { rx: 3 }) + t(66, 351 + i * 50, h, { s: 18, w: 800, c }) + t(66 + h.length * 9.6 + 14, 351 + i * 50, d, { s: 16, c: 'p' }));
      return fragOut(7, hd('What does this schematic do?') +
        miniSnip(X0, Y0, k, snippet({ lab: false, dense: true })) +
        frag(1, miniSnip(X0, Y0, k, dimAll(0.72) + SN.u1('a', false) + SN.j1('rd', false) + SN.power('a', false) + SN.u8('pf', false) + SN.r1('ex', false)) +
          tagBg(X0 + 180, Y0 + 112, 'processor', 'a', { s: 14, a: 'middle' }) + tagBg(X0 + 300, Y0 + 60, 'debug', 'rd', { s: 13 }) + tagBg(X0 + 8, Y0 + 228, 'power in', 'a', { s: 13 }) +
          tagBg(X0 + 300, Y0 + 186, 'serial', 'pf', { s: 13 }) + tagBg(X0 + 96, Y0 + 168, 'pull-down', 'ex', { s: 13, a: 'end' })) +
        frag(2, box(560, 160, 140, 64, 's', { l: 'processor', ls: 17, fo: 0.2 }) + box(440, 166, 90, 50, 'a', { l: 'power in', ls: 14 }) + line(530, 191, 560, 191, 'cu', { sw: 3 }) +
          box(580, 86, 100, 44, 'rd', { l: 'debug', ls: 14 }) + line(630, 130, 630, 160, 'cu', { sw: 3 }) + box(730, 166, 90, 50, 'pf', { l: 'serial', ls: 14 }) + line(700, 191, 730, 191, 'cu', { sw: 3 }) +
          box(580, 254, 100, 40, 'r', { l: '3 LEDs', ls: 14 }) + line(630, 224, 630, 254, 'cu', { sw: 3 }) + line(560, 210, 520, 260, 'cu', { sw: 4 }) + t(526, 282, 'buses off the page', { s: 13, c: 'd', a: 'end' })) +
        rc(0, 's', 'Biggest box out:', 'the processor (U), connectors (J), net labels, then names') +
        rc(1, 'cu', 'Read these symbols:', 'LEDs, buttons, pull-ups, pull-downs: which pin, what default') +
        rc(2, 'r', 'Look after the board:', 'bag, mat, standoffs, an off switch, a spare or two') +
        rc(3, 'a', 'Three questions:', 'powered? (volts) · connected? (beep, board off) · doing what? (scope)')) +
        frag(7, brd(500, 250, 2.2) + meter(230, 250, { k: 1.6, v: '3.30' }) + scopeIcon(770, 250, { k: 1.6 }) +
          t(500, 420, 'When you can measure it, you can tell whether', { a: 'middle', s: 22, w: 700 }) + t(500, 452, 'the bug is in your code, or on the board.', { a: 'middle', s: 22, w: 700 }) +
          t(500, 520, 'Purpose-Built · video 5 of 11', { a: 'middle', s: 16, c: 'd' }));
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
