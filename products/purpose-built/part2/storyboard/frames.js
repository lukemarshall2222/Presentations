/* Storyboard data: one entry per frame. Purpose-Built · video 2 of 11, "Draw It Four Ways" (OUTLINE.md Part 2).
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§2.x)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   The video stands alone and never mentions the documents it is drawn from. No code was compiled or run: the code on
   screen is the source's own driver forms and the Unix call shape from the outline's corrections (open takes a path and
   returns the descriptor). Every diagram draws one device with the same box names, in clean vector boxes (§10 decisions):
   Backlight → PWM out is in the organigram, Generated graphics sits under Rendering in the layering diagram, beat 2's answer
   keeps the SPI "why not", the closing test-tab beat is cut, and SPI is voiced S-P-I.
   Spoken forms the deck needs (not yet in gen-narr SPOKEN): ioctl "eye-octal", POSIX "pozz-ix", mmap "em-map". */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, ring, check, cross, cc, chip, mcu, ic, wire, elbow, scope, wave,
    person, toy, server, col, n1, BG, R_, C_, PA, pl } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'The board and its parts', fam: 'hw' },
    { id: 'S2', name: 'Build it, or take it apart', fam: 'ex' },
    { id: 'S3', name: 'The context diagram', fam: 'a' },
    { id: 'S4', name: 'The block diagram', fam: 'cu' },
    { id: 'S5', name: 'The organigram', fam: 'rd' },
    { id: 'S6', name: 'The layering diagram', fam: 'sp' },
    { id: 'S7', name: 'Designing for change', fam: 'ok' },
    { id: 'S8', name: 'Delegation', fam: 'ex' },
    { id: 'S9', name: 'The driver interface', fam: 'pf' },
    { id: 'S10', name: 'Adapters and stacked drivers', fam: 'pf' },
    { id: 'S11', name: 'Outro', fam: 'in' },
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
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const ringAt = f => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const LC = c => (c === 's' ? 'p' : c);
  // bx: a box with a centred label that may run over several lines ('\n')
  const bx = (x, y, w, h, label, c = 'ex', o = {}) => {
    const ls = o.ls || 15, n = String(label).split('\n').length, lh = 1.18;
    const y0 = y + h / 2 + ls * 0.36 - (n - 1) * ls * lh / 2;
    return box(x, y, w, h, c, { fo: o.fo != null ? o.fo : (c === 'pf' ? 0.2 : 0.14), rx: o.rx != null ? o.rx : 8, sw: o.sw || 2, dash: o.dash, op: o.op }) +
      (label ? t(x + w / 2, y0, label, { a: 'middle', s: ls, c: o.lc || LC(c), w: o.lw || 700, lh, op: o.op, m: o.m }) : '');
  };
  const B4 = (r, label, c, o) => bx(r[0], r[1], r[2], r[3], label, c, o);
  // an outline drawn round a rect [x, y, w, h] (a glow, a red ring)
  const ol = (r, c = 'a', o = {}) => { const p = o.p != null ? o.p : 4; return R_(r[0] - p, r[1] - p, r[2] + 2 * p, r[3] + 2 * p, c, o.fo || 0, { rx: o.rx || 11, sw: o.sw || 3, dash: o.dash }); };
  // an opaque patch, to draw a new state over an old one
  const cover = (x, y, w, h) => R_(x, y, w, h, BG, 1, { sw: 0, rx: 0 });
  // a flag on a pole; (x, y) the foot of the pole
  const flag = (x, y, c = 'r', l, o = {}) => line(x, y, x, y - 28, 'p', { sw: 2 }) +
    `<polygon points="${x},${y - 28} ${x + 18},${y - 22} ${x},${y - 16}" fill="${col(c)}"/>` +
    (l ? t(x + (o.dx || 24), y - (o.dy || 16), l, { s: o.s || 13, c: o.lc || c, w: 700 }) : '');
  // a tree edge: down, across, down
  const ed = (x1, y1, x2, y2, c = 'd', o = {}) => { const ym = o.ym != null ? o.ym : (y1 + y2) / 2; return pl([[x1, y1], [x1, ym], [x2, ym], [x2, y2]], c, { sw: o.sw || 1.8, dash: o.dash, op: o.op }); };
  // a source file
  const fileIc = (x, y, c = 'd', fo = 0.1) => PA(`M${x} ${y} h24 l10 10 v34 h-34 Z`, c, { fill: c, fo, sw: 1.8 }) + PA(`M${x + 24} ${y} v10 h10`, c, { sw: 1.8 }) +
    line(x + 6, y + 21, x + 26, y + 21, c, { sw: 1.5, op: 0.6 }) + line(x + 6, y + 29, x + 22, y + 29, c, { sw: 1.5, op: 0.6 }) + line(x + 6, y + 37, x + 25, y + 37, c, { sw: 1.5, op: 0.6 });
  // the device: a slate case with a screen showing a picture and a line of text; (x, y) top-left, 150 × 112 at k = 1
  const device = (x, y, k = 1) => g(box(0, 0, 150, 112, 's', { fo: 0.16, rx: 14, sw: 2.5 }) + R_(14, 12, 122, 72, 's', 1, { fill: '#0a0c10', sw: 1.5, rx: 4 }) +
    pl([[22, 62], [48, 34], [66, 52], [82, 40], [110, 62]], 'ex', { sw: 2.2, fill: 'ex', fo: 0.25 }) + C_(112, 28, 6, 'a', 0.9, { sw: 0 }) +
    line(24, 74, 92, 74, 'p', { sw: 2.5, op: 0.8 }) + C_(75, 98, 5, 's', 0.6, { sw: 0 }), { x, y, k });
  // a card that drops in: a change or a requirement
  const card = (x, y, w, s, o = {}) => cover(x, y, w, o.h || 46) + box(x, y, w, o.h || 46, o.c || 'p', { fo: 0.08, rx: 6, sw: 1.8 }) + t(x + 16, y + (o.ty || (o.h ? 24 : 29)), s, { s: o.s || 17, w: 700, c: o.tc || 'i', lh: 1.3 });
  // red ripples spreading from a point
  const ripple = (x, y, rs, c = 'r') => rs.map((r, i) => C_(x, y, r, c, 0, { sw: 2, op: Math.max(0.15, 0.7 - i * 0.18) })).join('');
  // an empty sketch frame with its name under it
  const sheet = (x, y, w, h, label, c = 'p') => box(x, y, w, h, c, { fo: 0.03, rx: 6, sw: 1.6, dash: 1 }) + t(x + w / 2, y + h + 24, label, { a: 'middle', s: 17, w: 700, c });
  // a lightning strike (an interrupt), top at (x, y)
  const bolt = (x, y, c = 'rd') => `<polygon points="${[[x, y], [x + 16, y], [x + 8, y + 22], [x + 20, y + 22], [x - 2, y + 56], [x + 4, y + 30], [x - 8, y + 30]].map(p => p.map(n1).join(',')).join(' ')}" fill="${col(c)}" fill-opacity=".85" stroke="${col(c)}" stroke-width="1.5" stroke-linejoin="round"/>`;
  // a speech bubble, tail at the bottom left
  const bubble = (x, y, w, h, s, o = {}) => PA(`M${x + 10} ${y} H${x + w - 10} Q${x + w} ${y} ${x + w} ${y + 10} V${y + h - 10} Q${x + w} ${y + h} ${x + w - 10} ${y + h} H${x + 44} L${x + 24} ${y + h + 16} L${x + 28} ${y + h} H${x + 10} Q${x} ${y + h} ${x} ${y + h - 10} V${y + 10} Q${x} ${y} ${x + 10} ${y} Z`, o.c || 'p', { fill: o.c || 'p', fo: 0.07, sw: 1.8 }) +
    t(x + 16, y + 26, s, { s: o.s || 15, c: o.tc || 'i', it: o.it, lh: 1.3 });
  // the title band
  const titleCard = (y = 330) => R_(0, y, 1000, 150, '#111318', 0.96, { sw: 0, rx: 0 }) + t(500, y + 80, 'Draw It Four Ways', { a: 'middle', s: 56, w: 800 }) +
    t(500, y + 118, 'Purpose-Built · video 2 of 11', { a: 'middle', s: 18, c: 'd' });

  /* ---------------- the block diagram (§2.5): one geometry, used by F10, F20 ---------------- */
  const PRC = [220, 96, 560, 380];
  const BK = {
    spi: [236, 262, 80, 50], fd: [330, 250, 96, 74], im: [444, 128, 124, 50], tf: [444, 262, 124, 50], gg: [444, 396, 124, 56],
    rd: [584, 128, 84, 324], sb: [680, 128, 86, 56], pl: [680, 200, 86, 76], bm: [680, 300, 86, 50], pw: [680, 370, 86, 50],
    fl: [50, 196, 140, 168], lcd: [820, 186, 130, 90], blh: [820, 304, 130, 50] };
  const ln = (x1, y1, x2, y2) => line(x1, y1, x2, y2, 'd', { sw: 2 });
  const blkBase = () => B4(PRC, '', 's', { fo: 0.05, rx: 14, sw: 2.5 }) + t(236, 120, 'main processor', { s: 14, c: 's', w: 700 }) +
    bx(...BK.fl.slice(0, 2), BK.fl[2], BK.fl[3], '', 's', { fo: 0.14, rx: 8, sw: 2.5 }) + t(120, 222, 'Flash', { a: 'middle', s: 17, c: 'p', w: 800 }) +
    wire([[190, 287], [236, 287]]) + B4(BK.spi, 'SPI', 'pf') + ln(316, 287, 330, 287) + B4(BK.fd, 'Flash\ndriver', 'pf', { ls: 14 });
  const blkP1 = () => B4(BK.im, 'Images', 'ex', { ls: 14 }) + B4(BK.tf, 'Text and fonts', 'ex', { ls: 14 }) + ln(426, 262, 444, 153) + ln(426, 287, 444, 287);
  const blkP2 = () => B4(BK.gg, 'Generated\ngraphics', 'ex', { ls: 14 }) + B4(BK.rd, 'Rendering', 'ex', { ls: 14 }) + B4(BK.sb, 'Screen\nbuffer', 'ex', { ls: 14 }) +
    ln(568, 153, 584, 153) + ln(568, 287, 584, 287) + ln(568, 424, 584, 424) + ln(668, 156, 680, 156);
  const blkP3 = () => B4(BK.pl, 'Parallel\nLCD driver', 'pf', { ls: 14 }) + B4(BK.bm, 'Backlight', 'ex', { ls: 14 }) + B4(BK.pw, 'PWM out', 'pf', { ls: 14 }) +
    ln(723, 184, 723, 200) + ln(668, 325, 680, 325) + ln(723, 350, 723, 370);
  const stripes = () => ['Version', 'Image data', 'Font data'].map((s, i) => bx(60, 238 + i * 40, 120, 34, s, 's', { ls: 14, fo: 0.22, rx: 4, sw: 1.5 })).join('');
  const lcdIc = (x, y, w, h, l = 'LCD') => box(x, y, w, h, 's', { fo: 0.16, rx: 8, sw: 2.5 }) + R_(x + 12, y + 12, w - 24, h - 40, 's', 1, { fill: '#0a0c10', sw: 1.5, rx: 3 }) +
    pl([[x + 20, y + h - 34], [x + w * 0.35, y + h * 0.42], [x + w * 0.5, y + h * 0.6], [x + w * 0.65, y + h * 0.48], [x + w - 20, y + h - 34]], 'ex', { sw: 2, fill: 'ex', fo: 0.2 }) + t(x + w / 2, y + h - 10, l, { a: 'middle', s: 15, c: 'p', w: 800 });
  const blkExt = () => lcdIc(...BK.lcd) + B4(BK.blh, 'Backlight', 's', { ls: 15, sw: 2.5 }) +
    wire([[766, 238], [820, 238]]) + wire([[766, 395], [796, 395], [796, 329], [820, 329]]);
  const blkAll = () => blkBase() + blkP1() + blkP2() + blkP3() + blkExt() + stripes();

  /* ---------------- the organigram (§2.6): F12–F15, F23 ---------------- */
  const OG = {
    main: [460, 76, 120, 40], disp: [299, 144, 120, 40], sens: [480, 144, 100, 40], logg: [635, 144, 110, 40], rend: [289, 212, 140, 40],
    tf: [40, 280, 118, 44], im: [170, 280, 118, 44], gg: [300, 280, 118, 44], lcd: [430, 280, 118, 44], bl: [560, 280, 118, 44],
    fl: [96, 360, 136, 44], par: [430, 360, 118, 44], pwm: [560, 360, 118, 44], spi: [104, 452, 120, 40], psn: [660, 212, 124, 40] };
  const tie = (x, y) => `<polygon points="${x - 5},${y} ${x + 5},${y} ${x + 3},${y + 5} ${x + 7},${y + 22} ${x},${y + 29} ${x - 7},${y + 22} ${x - 3},${y + 5}" fill="${col('ex')}" fill-opacity=".8"/>`;
  const ogTop = () => B4(OG.main, 'Main', 'ex') + tie(474, 82) + ed(520, 116, 359, 144) + ed(520, 116, 530, 144) + ed(520, 116, 690, 144) +
    B4(OG.disp, 'Display', 'ex') + B4(OG.sens, 'Sensor', 'ex') + B4(OG.logg, 'Logging', 'ex') +
    ed(530, 184, 530, 220) + t(530, 240, '…', { a: 'middle', s: 18, c: 'd', w: 700 }) + ed(690, 184, 622, 220) + t(622, 240, '…', { a: 'middle', s: 18, c: 'd', w: 700 });
  const ogRend = () => ed(359, 184, 359, 212) + B4(OG.rend, 'Rendering', 'ex');
  const ogRow4 = () => [99, 229, 359, 489, 619].map(x => ed(359, 252, x, 280, 'd', { ym: 266 })).join('') +
    B4(OG.tf, 'Text and fonts', 'ex', { ls: 14 }) + B4(OG.im, 'Images', 'ex', { ls: 14 }) + B4(OG.gg, 'Generated\ngraphics', 'ex', { ls: 14 }) +
    B4(OG.lcd, 'LCD', 'ex', { ls: 14 }) + B4(OG.bl, 'Backlight', 'ex', { ls: 14 });
  const ogDrv = () => ed(99, 324, 128, 360, 'd', { ym: 342 }) + ed(229, 324, 164, 360, 'd', { ym: 342 }) +
    line(128, 404, 128, 452, 'd', { sw: 1.8 }) + line(164, 404, 164, 452, 'd', { sw: 1.8 }) +
    line(489, 324, 489, 360, 'd', { sw: 1.8 }) + line(619, 324, 619, 360, 'd', { sw: 1.8 }) +
    B4(OG.fl, 'Flash', 'pf', { ls: 14 }) + B4(OG.spi, 'SPI', 'pf', { ls: 14 }) + B4(OG.par, 'Parallel\ninterface', 'pf', { ls: 14 }) + B4(OG.pwm, 'PWM out', 'pf', { ls: 14 });
  const PSN_PATH = [[722, 252], [722, 428], [250, 428], [250, 382], [232, 382]];
  const ogPsnBox = () => ed(690, 184, 722, 212) + B4(OG.psn, 'Print serial\nnumber', 'ex', { ls: 13 });
  const ogPsnLine = (c = 'd') => pl(PSN_PATH, c, { sw: 1.8 }) + arr(250, 382, 234, 382, c, { sw: 1.8, h: 8 }) + line(200, 404, 200, 452, c, { sw: 1.8 });
  const orgAll = (psn) => ogTop() + ogRend() + ogRow4() + ogDrv() + (psn ? ogPsnBox() + ogPsnLine() : '');

  /* ---------------- the layering diagram (§2.7): F16–F19, F22 ---------------- */
  const LH = 58;
  const LB = {
    log: [120, 176, 76], rend: [202, 176, 530], sn: [120, 240, 76], tf: [202, 240, 120], im: [328, 240, 98], gg: [432, 240, 100], lcd: [538, 240, 88], bl: [632, 240, 100],
    fl: [120, 304, 306], par: [538, 304, 88], pwm: [632, 304, 100], spi: [120, 368, 100] };
  const lb = (k, label, c, o = {}) => bx(LB[k][0], LB[k][1], LB[k][2], LH, label, c, { ls: 14, ...o });
  const LR = k => [LB[k][0], LB[k][1], LB[k][2], LH];
  const lyFloor = () => line(110, 452, 742, 452, 'd', { sw: 1.5, dash: 1 }) + t(110, 474, 'off the processor', { s: 13, c: 'd', it: 1 }) +
    wire([[170, 426], [170, 452]]) + wire([[582, 362], [582, 452]]) + wire([[682, 362], [682, 452]]);
  const ruler = () => line(84, 176, 84, 426, 'd', { sw: 1.5 }) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => line(78, 176 + i * 31.25, 90, 176 + i * 31.25, 'd', { sw: 1.2 })).join('') +
    t(64, 301, 'size = how hard', { a: 'middle', s: 13, c: 'd', r: -90, it: 1 });
  const lyL1 = () => lb('spi', 'SPI', 'pf') + lb('par', 'Parallel\nI/O', 'pf') + lb('pwm', 'PWM out', 'pf');
  const lyFlash = () => lb('fl', 'Flash', 'pf') + lb('sn', 'Serial\nnumber', 'ex') + lb('tf', 'Text and\nfonts', 'ex') + lb('im', 'Images', 'ex');
  const lyLcd = () => lb('lcd', 'LCD', 'ex') + lb('bl', 'Backlight', 'ex');
  const lyGg = () => lb('gg', 'Generated\ngraphics', 'ex');
  const lyLog = () => lb('log', 'Logging', 'ex');
  const lyRend = (o = {}) => lb('rend', 'Rendering', 'ex', { sw: o.sw || 3.5, ls: 16 });
  const layAll = () => ruler() + lyFloor() + lyL1() + lyFlash() + lyLcd() + lyGg() + lyLog() + lyRend();

  /* ---------------- the driver stack (§2.11): F29, F31 ---------------- */
  const CALLS = 'open close read write ioctl';
  const stack = (x, w, o = {}) => {
    const bar = y => R_(x + 20, y, w - 40, 28, 'pf', 0.22, { rx: 5, sw: 1.5 }) + t(x + w / 2, y + 19, CALLS, { a: 'middle', s: 14, m: 1, c: 'pf', w: 600 });
    return bx(x, 96, w, 50, 'Display', 'ex', { ls: 17 }) + bar(152) + bx(x, 186, w, 50, 'Flash', 'pf', { ls: 17 }) + bar(242) + bx(x, 276, w, 50, 'SPI', 'pf', { ls: 17 }) +
      [0.3, 0.43, 0.57, 0.7].map(u => wire([[x + w * u, 326], [x + w * u, 360]])).join('') +
      bx(x + 30, 360, w - 60, 60, o.chip || 'flash chip', 's', { ls: 16, sw: 2.5 });
  };

  /* ============ S0 · Cold open ============ */
  const FILES = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) FILES.push([410 + c * 74, 150 + r * 88]);
  const HIT1 = [1, 2, 4, 8, 9, 13, 16], HIT2 = [2, 5, 9, 10, 14, 17];
  add({ s: 0, ti: 'Two small changes', b: '2.1',
    tech: 'Left: the device as a flat icon (slate case, a screen with a blue picture and a line of text). Right: its code, a grid of 18 grey file icons. Step 1: card "The flash chip is changing." drops in above the files; red ripples spread from it, and seven files get red outlines. Step 2: card "Every unit needs a serial number." below the files; ripples from it; six files go red, some the same ones. Step 3: the question across the foot of the frame.',
    mo: ['A device with a screen, and its code.', 'Change one: the flash chip.', 'Change two: a serial number.', 'Which code do they touch?'],
    vo: "Here's a small device with a screen. It shows a picture and a line of text, and behind it sits its code: a pile of source files. {s1} A change arrives. The flash chip that stores the pictures is being replaced. Which files does that touch? This one, this one, and a few over there. {s2} Then a second change: every unit needs its own serial number. More files light up, some of them the same ones. {s3} Which code do they touch? If you can't answer that before you start typing, the code will answer it for you.",
    why: 'Opens on a problem every programmer recognises: a small change that touches everything.',
    svg: () => hd('One device, two changes') +
      device(70, 196, 1.3) + cap(167, 370, 'the device', { a: 'middle' }) + cap(410, 404, 'its code') +
      FILES.map(([x, y]) => fileIc(x, y)).join('') +
      frag(1, ripple(620, 130, [60, 120, 190]) + card(470, 84, 300, 'The flash chip is changing.') +
        HIT1.map(i => fileIc(FILES[i][0], FILES[i][1], 'r', 0.18)).join('')) +
      frag(2, ripple(630, 452, [70, 140]) + card(450, 452, 360, 'Every unit needs a serial number.') +
        HIT2.map(i => fileIc(FILES[i][0], FILES[i][1], 'r', 0.28)).join('')) +
      frag(3, t(40, 530, 'Which code do they touch?', { s: 22, w: 800, c: 'a' })) });

  add({ s: 0, ti: 'Four sketches first', b: '2.1',
    tech: 'Four empty dashed sketch frames appear across the top, one per step, each named underneath: context · block · organigram · layering. Step 5: the title band across the lower half: Draw It Four Ways · Purpose-Built · video 2 of 11.',
    mo: ['A better place to start.', 'Context.', 'Block.', 'Organigram.', 'Layering.', 'Draw It Four Ways · video 2 of 11.'],
    vo: "There's a better place to start: four quick sketches of the same system, each from a different side. {s1} A context diagram: the device and the world around it. {s2} A block diagram: the chips, the wires, and the code from the wires up. {s3} An organigram: who gives orders to whom. {s4} And a layering diagram: what sits on what, and how big each piece is. Then you can make each change land in one box, instead of everywhere. {s5} Sketch the system, then design it for change.",
    why: 'Names the four diagrams the video builds, and the title.',
    svg: () => hd('Start with four sketches') +
      ['context', 'block', 'organigram', 'layering'].map((n, i) => frag(i + 1, sheet(40 + i * 236, 100, 212, 150, n))).join('') +
      frag(5, titleCard(330)) });

  /* ============ S1 · The board and its parts ============ */
  const MO = { pins: { l: ['CS', 'SCK', 'MOSI', 'MISO'], r: ['', '', '', '', '', '', '', '', 'PWM'] }, l: 'processor', w: 260, h: 240, pitch: 18 };
  const MX = 370, MY = 110;
  add({ s: 1, ti: 'The device, and what hangs off it', b: '2.2',
    tech: 'Centre: the slate processor (mcu) with four SPI pins on the left and nine on the right (eight data lines and PWM). Step 1: a flash chip (ic) on the left, four copper lines to CS, SCK, MOSI, MISO, a teal SPI tag over the bundle, its caption. Step 2: an LCD on the right, a ribbon of eight copper lines, "parallel" tag, caption. Step 3: the backlight below the LCD on one copper line from PWM; a small scope under the processor shows a gold PWM wave at 70 % duty, high share shaded; caption. Step 4: inside the processor, blue "your code lives here"; a teal line at the foot defines a driver.',
    mo: ['A processor.', 'Flash, on SPI.', 'An LCD, on a parallel interface.', 'The backlight, on PWM.', 'Your code lives in the processor; drivers talk to hardware.'],
    vo: "First, the device. In the middle, a processor. {s1} On the left, a flash chip: cheap memory that stores the pictures and fonts. It talks over SPI, the Serial Peripheral Interface: a few wires, one bit at a time. Most processors can't run code from a chip like this, so it's just storage. {s2} On the right, the LCD screen, wired through a parallel interface: many wires switching at once. {s3} Below it, the backlight, on one wire carrying PWM: a pin switched on and off quickly. The more of the time it's on, the brighter the light. {s4} Your code lives inside the processor, and the code that talks to one piece of hardware is called a driver. This video is about arranging that code so the chips around it can change.",
    why: 'The one refresher: the running example and the three ways its parts are wired.',
    svg: () => {
      const FX = 80, FY = 175, FW = 150, FH = 110, FLo = { pins: { r: 4 }, pitch: 18, len: 14, sub: 'storage' };
      const pin = (sd, i) => mcu.pin(MX, MY, MO, sd, i);
      const lcd = [770, 136, 170, 160], [px, py] = pin('r', 8);
      return hd('The device, and what hangs off it') + mcu(MX, MY, MO) +
        frag(1, [0, 1, 2, 3].map(i => wire([ic.pin(FX, FY, FW, FH, FLo, 'r', i), pin('l', i)])).join('') + ic(FX, FY, FW, FH, 'Flash', FLo) +
          pill(256, 112, 'SPI', 'pf', { s: 15 }) + cap(40, 300, 'cheap storage for pictures and fonts;\ndata goes over a few wires,\none bit at a time', { s: 14, lh: 1.35 })) +
        frag(2, [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const [x, y] = pin('r', i); return wire([[x, y], [770, y]]); }).join('') + lcdIc(...lcd) +
          pill(672, 112, 'parallel', 'pf', { s: 14 }) + cap(770, 320, 'many wires at once', { s: 14 })) +
        frag(3, wire([[px, py], [730, py], [730, 430], [770, 430]]) + bx(770, 405, 170, 50, 'Backlight', 's', { sw: 2.5 }) +
          scope(400, 396, 290, 86, { nx: 8, ny: 3 }) + wave(412, 410, 266, 58, null, { duty: 0.7, periods: 4 }) + t(700, 470, 'PWM', { s: 14, m: 1, c: 'a', w: 700 }) +
          cap(770, 480, 'on and off fast;\nmore on-time, more light', { s: 14, lh: 1.35 })) +
        frag(4, t(500, 262, 'your code lives here', { a: 'middle', s: 16, c: 'ex', w: 700 }) +
          t(40, 540, 'driver: the code that talks to one piece of hardware', { s: 16, c: 'pf', w: 700 }));
    } });

  /* ============ S2 · Build it, or take it apart ============ */
  add({ s: 2, ti: 'Two ways in', b: '2.3',
    tech: 'Left half "composition": a blank sheet; step 1 a gold star "goal" in it; step 2 blue boxes grow out from the star on thin lines. Right half "decomposition": step 3 the device icon; step 4 it fades and its parts come apart into five blue boxes settling into a rough diagram; step 5 three grey tags under it (close deadline · lots of code · little documentation) and a line across the foot.',
    mo: ['Two ways in.', 'A blank page and a goal.', 'Boxes grow from the goal.', 'An existing product.', 'It comes apart into boxes.', 'The usual case; same sketches.'],
    vo: "There are two ways into a system. {s1} The first is composition. You start from a blank page, with a goal and nothing in place. {s2} You work outward from the goal, box by box, and the blank page can feel huge. {s3} The second is decomposition. You start from a product that already exists, {s4} and break it into parts to see how it works inside. {s5} That's the usual case when you join a team: a close deadline, lots of code, and little documentation. Either way, you end up with the same sketches.",
    why: 'Composition and decomposition, so viewers on either side see their case.',
    svg: () => {
      const star = (x, y, r) => `<polygon points="${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; return n1(x + q * Math.cos(a)) + ',' + n1(y + q * Math.sin(a)); }).join(' ')}" fill="${col('a')}" fill-opacity=".85"/>`;
      return hd('Two ways in') +
        t(250, 104, 'composition', { a: 'middle', s: 20, w: 800, c: 'ex' }) + t(750, 104, 'decomposition', { a: 'middle', s: 20, w: 800, c: 'ex' }) +
        line(500, 90, 500, 460, 'k', { sw: 1.5 }) +
        box(70, 124, 360, 290, 'p', { fo: 0.04, rx: 4, sw: 1.5 }) +
        frag(1, star(250, 268, 22) + t(250, 312, 'goal', { a: 'middle', s: 15, c: 'a', w: 700 })) +
        frag(2, line(250, 246, 250, 196, 'ex', { sw: 1.5 }) + line(226, 268, 170, 268, 'ex', { sw: 1.5 }) + line(274, 268, 330, 268, 'ex', { sw: 1.5 }) + line(250, 316, 250, 350, 'ex', { sw: 1.5 }) +
          bx(204, 160, 92, 36, '', 'ex') + bx(96, 250, 74, 36, '', 'ex') + bx(330, 250, 74, 36, '', 'ex') + bx(214, 350, 72, 36, '', 'ex') +
          cap(250, 440, 'from nothing: an idea, an end goal', { a: 'middle', s: 14 })) +
        frag(3, fragOut(4, device(675, 200, 1))) +
        frag(4, [[560, 150, 110, 40], [690, 150, 110, 40], [820, 150, 110, 40]].map(r => B4(r, '', 'ex')).join('') +
          B4([600, 236, 290, 46], '', 'ex') + B4([640, 326, 210, 40], '', 'pf') +
          [615, 745, 875].map(x => line(x, 190, x, 236, 'd', { sw: 1.5 })).join('') + line(745, 282, 745, 326, 'd', { sw: 1.5 }) +
          cap(750, 400, 'from somebody else\'s code', { a: 'middle', s: 14 })) +
        frag(5, ['close deadline', 'lots of code', 'little documentation'].map((s, i) => pill([540, 676, 798][i], 420, s, 'd', { s: 13 })).join('') +
          t(500, 520, 'Both end up with the same sketches.', { a: 'middle', s: 19, w: 700 }));
    } });

  add({ s: 2, ti: 'Sketches, not documents', b: '2.3',
    tech: 'Top left: a small sketch with three boxes; step 1 one box gets a red ✗ and is redrawn bigger beside it, "pencil and paper are fine". Top right: step 2 two sheets side by side, "local: your piece" (small) and "global: the product" (bigger, the local sheet\'s box marked in gold inside it). Bottom left: step 3 three boxes on a sheet bundle into one box with a "+" badge, and an arrow opens it onto a sheet of its own. Bottom right: step 4 a slate chip outline with a "?" inside, "some processor that does what you need", and an up arrow "start at the hardware, work up".',
    mo: ['Sketches, not documents.', 'Cross it out, draw it again.', 'Local and global.', 'Bundle boxes, expand elsewhere.', 'Start at the hardware; the exact part can wait.'],
    vo: "These drawings are sketches, not documentation. Each one looks at the system from one side. {s1} Keep them rough enough that redrawing one is easy. Pencil and paper are fine. If a box is wrong, cross it out and draw it again. {s2} You may want two: a local one for your piece, and a global one for the whole product, to see where your piece fits. {s3} When a drawing gets too busy, bundle some boxes into one, and expand it on its own sheet. {s4} We'll start from the hardware and work up, because everything above depends on it. Top-down works too, and is often better. Either way, the exact part can wait. Assume some processor exists that does what you need.",
    why: 'Sets the attitude: rough, redrawable sketches, and archetypal hardware.',
    svg: () => hd('Sketches, not documents') +
      box(40, 90, 430, 200, 'p', { fo: 0.03, rx: 4, sw: 1.5, dash: 1 }) +
      bx(70, 120, 100, 44, '', 'ex') + bx(220, 120, 80, 44, '', 'ex') + bx(120, 210, 120, 44, '', 'pf') + line(120, 164, 160, 210, 'd', { sw: 1.5 }) + line(260, 164, 200, 210, 'd', { sw: 1.5 }) +
      frag(1, line(214, 114, 306, 170, 'r', { sw: 3 }) + line(306, 114, 214, 170, 'r', { sw: 3 }) + bx(330, 112, 120, 70, '', 'ex', { sw: 2.5 }) +
        arr(306, 142, 326, 142, 'd', { sw: 1.5, h: 7 }) + cap(330, 230, 'pencil and paper\nare fine', { s: 14, lh: 1.3 })) +
      frag(2, box(530, 110, 120, 90, 'a', { fo: 0.06, rx: 4, sw: 1.8 }) + bx(548, 132, 84, 46, 'yours', 'ex', { ls: 14 }) + t(590, 226, 'local: your piece', { a: 'middle', s: 14, c: 'a', w: 700 }) +
        box(680, 90, 280, 160, 'p', { fo: 0.03, rx: 4, sw: 1.5 }) + [[700, 108], [790, 108], [880, 108], [700, 190], [880, 190]].map(([x, y]) => bx(x, y, 66, 40, '', 'ex')).join('') +
        bx(790, 190, 66, 40, '', 'a', { fo: 0.25 }) + t(820, 276, 'global: the product', { a: 'middle', s: 14, c: 'p', w: 700 })) +
      frag(3, box(40, 320, 250, 150, 'p', { fo: 0.03, rx: 4, sw: 1.5, dash: 1 }) +
        [[60, 340], [150, 340], [60, 410]].map(([x, y]) => bx(x, y, 70, 40, '', 'ex', { op: 0.45, dash: 1 })).join('') + arr(230, 380, 246, 380, 'd', { sw: 1.5, h: 7 }) +
        bx(180, 396, 90, 50, '', 'ex', { sw: 2.5 }) + C_(270, 396, 12, 'a', 1, { sw: 0 }) + t(270, 402, '+', { a: 'middle', s: 18, c: '#111318', w: 800 }) +
        arr(290, 420, 336, 420, 'a', { sw: 2 }) + box(340, 330, 140, 130, 'a', { fo: 0.04, rx: 4, sw: 1.5 }) +
        [[352, 346], [418, 346], [352, 400], [418, 400]].map(([x, y]) => bx(x, y, 54, 40, '', 'ex')).join('') + cap(40, 494, 'too busy? bundle, then expand on its own sheet', { s: 14 })) +
      frag(4, bx(560, 330, 200, 120, '', 's', { sw: 2.5, dash: 1 }) + t(660, 404, '?', { a: 'middle', s: 48, c: 's', w: 800 }) +
        [0, 1, 2, 3].map(i => line(560 + 40 + i * 40, 450, 560 + 40 + i * 40, 464, 'cu', { sw: 4 })).join('') +
        t(776, 370, 'some processor that', { s: 15 }) + t(776, 390, 'does what you need', { s: 15 }) +
        arr(950, 480, 950, 330, 'a', { sw: 2.5 }) + t(936, 440, 'start at the hardware,', { a: 'end', s: 14, c: 'a', w: 700 }) + t(936, 460, 'work up', { a: 'end', s: 14, c: 'a', w: 700 })) });

  /* ============ S3 · The context diagram ============ */
  add({ s: 3, ti: 'A toy and its world', b: '2.4',
    tech: 'Centre: the flat toy icon, large. Step 1: two plain figures to its left, an adult and a smaller child. Step 2: a speech bubble from the toy: "Hello, my name is Toy. I mean you no harm!". Step 3: a small arrow to its paws, "activity buttons" (rose dots on the paws). Step 4: caption: that is the whole context diagram.',
    mo: ['The context diagram; a toy.', 'Its users: a child and an adult.', 'It talks to them.', 'They press its activity buttons.', 'The whole context diagram.'],
    vo: "The first sketch is the context diagram: how the system fits into the world. {s1} For a children's toy, the world is small: a child, and an adult nearby. {s2} The toy talks to them. {s3} And they talk to it through some activity buttons on its paws. {s4} That's the whole context diagram, and it's still worth drawing. Don't worry about what's inside the toy. Focus on who uses it, and what goes in and out.",
    why: 'The smallest possible context diagram, so the idea is clear before the big one.',
    svg: () => hd('The context diagram') + cap(40, 80, 'how the system fits into the world', { s: 16 }) +
      toy(560, 300, { k: 2, on: 1 }) +
      frag(1, person(200, 300, { k: 1.7, l: 'adult' }) + person(330, 330, { k: 1.15, l: 'child' })) +
      frag(2, bubble(640, 130, 300, 66, 'Hello, my name is Toy.\nI mean you no harm!', { c: 'ty', s: 16 })) +
      frag(3, C_(507, 302, 6, 'rd', 0.9, { sw: 0 }) + C_(613, 302, 6, 'rd', 0.9, { sw: 0 }) + arr(760, 370, 624, 312, 'rd', { sw: 2 }) +
        t(770, 376, 'activity buttons', { s: 16, c: 'rd', w: 700 })) +
      frag(4, t(500, 500, 'For a toy, the world is a child and some buttons.', { a: 'middle', s: 20, w: 700 }) +
        cap(500, 530, 'nothing inside the box: just who uses it, and what goes in and out', { a: 'middle', s: 15 })) });

  add({ s: 3, ti: 'A sensor in a network', b: '2.4',
    tech: 'Built left to right. Step 1: blue box "My device" with a faint "?" inside. Step 2: two-way arrow to slate "Server", then another to a stack of three slate boxes "Someone else\'s devices". Step 3: down from My device, a two-way arrow to a person icon "Local scientist". Step 4: down from Server, a one-way gold arrow "Early warning" to a person icon "Emergency service". Step 5: the "?" fades; caption "nothing inside the boxes". Step 6: the questions type in at the right.',
    mo: ['A seismic sensor network.', 'My device.', 'Server, and other devices.', 'A local scientist.', 'Early warning to emergency services.', 'Nothing inside the boxes.', 'The questions to ask.'],
    vo: "For a bigger system, the diagram reaches past the piece you're building. Take a device in a network of seismic sensors. {s1} Draw it as a box. {s2} It talks both ways with a server, and the server with other people's devices. {s3} Down from the device, an extra output: a local scientist, who can talk back. {s4} And from the server, one way only, an early warning to the emergency services. {s5} Nothing inside the boxes, not even yours. Just who talks to whom. {s6} Ask what problem it solves, and what goes in and out. In practice, it's the sketch you come back to when you've lost track of what the device is for.",
    why: 'The full context diagram: relationships and directions, and the questions behind it.',
    svg: () => {
      const two = (x1, y1, x2, y2, c = 'p') => arr(x1, y1, x2, y2, c, { sw: 2 }) + arr(x2, y2, x1, y1, c, { sw: 2 });
      return hd('The context diagram, bigger') +
        frag(1, bx(60, 130, 160, 70, 'My device', 'ex', { ls: 17 }) + fragOut(5, t(140, 194, '?', { a: 'middle', s: 16, c: 'd', op: 0.6 }))) +
        frag(2, two(228, 165, 342, 165) + bx(350, 130, 140, 70, 'Server', 's', { ls: 17, sw: 2.5 }) + two(498, 165, 600, 165) +
          box(624, 118, 170, 62, 's', { fo: 0.08, sw: 1.5 }) + box(616, 126, 170, 62, 's', { fo: 0.1, sw: 1.5 }) + bx(608, 134, 170, 62, 'Someone else\'s\ndevices', 's', { ls: 14, sw: 2 })) +
        frag(3, two(140, 208, 140, 286) + person(140, 330, { k: 1.1 }) + t(140, 392, 'Local scientist', { a: 'middle', s: 15, w: 700, c: 'p' })) +
        frag(4, arr(420, 208, 420, 286, 'a', { sw: 2.5 }) + t(432, 252, 'Early warning', { s: 14, c: 'a', w: 700 }) + person(420, 330, { k: 1.1, c: 'r' }) +
          t(420, 392, 'Emergency service', { a: 'middle', s: 15, w: 700, c: 'p' })) +
        frag(5, cap(40, 446, 'Nothing inside the boxes, not even yours:', { s: 16, c: 'p' }) + cap(40, 470, 'just who talks to whom, and what crosses each line.', { s: 16 })) +
        frag(6, box(620, 250, 340, 160, 'a', { fo: 0.06, rx: 8, sw: 1.5 }) + t(640, 280, 'What problem does it solve?', { s: 16, w: 700 }) +
          t(640, 312, 'Inputs and outputs:', { s: 16, w: 700 }) + t(656, 338, '· of the device\n· of the users\n· of the whole system', { s: 15, c: 'p', lh: 1.35 }));
    } });

  /* ============ S4 · The block diagram ============ */
  add({ s: 4, ti: 'From schematic to block diagram', b: '2.5',
    tech: 'Three rows, row names at the left. Step 1, schematic: a slate flash chip ("1M × 8 flash") and a slate processor, four copper lines between them labelled CS#, SCLK, MOSI, MISO in the gaps. Step 2, hardware block: slate Flash box, copper line labelled SPI, slate Processor box. Step 3, software block: the same, but SPI is now a teal box inside a larger processor box; a gold dashed arrow shows the label moving in. Step 4: caption at the foot.',
    mo: ['Objects: chips and wires.', 'The schematic.', 'The hardware block diagram.', 'The software block diagram: SPI moves inside.', 'It mirrors the hardware, for now.'],
    vo: "The block diagram starts with the physical parts. Think in objects: each chip is one, and each set of wires is another. {s1} Here's what the hardware designer draws: a flash chip on the processor, with four signals: chip select, a clock, and data each way. {s2} A hardware block diagram simplifies that: flash, a line labelled SPI, and the processor. {s3} The software block diagram makes one change. SPI moves inside the processor, because that's code you'll write. {s4} For now it mirrors the hardware. It won't for long.",
    why: 'Shows how the software view grows out of the hardware view, one change at a time.',
    svg: () => {
      const FO = { pins: { r: 4 }, pitch: 20, len: 14, sub: '1M × 8 flash' }, PO = { pins: { l: 4 }, pitch: 20, len: 14 };
      const sig = ['CS#', 'SCLK', 'MOSI', 'MISO'];
      return hd('From schematic to block diagram') +
        frag(1, t(40, 124, 'schematic', { s: 17, w: 700, c: 'p' }) + cap(40, 146, 'the hardware designer\'s', { s: 14 }) +
          ic(300, 76, 150, 100, 'Flash', FO) + ic(640, 76, 160, 100, 'Processor', PO) +
          sig.map((s, i) => { const a = ic.pin(300, 76, 150, 100, FO, 'r', i), b = ic.pin(640, 76, 160, 100, PO, 'l', i);
            return wire([a, [510, a[1]]]) + wire([[580, b[1]], b]) + t(545, a[1] + 5, s, { a: 'middle', s: 13, m: 1, c: 'cu', w: 600 }); }).join('')) +
        frag(2, t(40, 246, 'hardware block', { s: 17, w: 700, c: 'p' }) +
          bx(300, 214, 150, 50, 'Flash', 's', { ls: 17, sw: 2.5 }) + wire([[450, 239], [640, 239]]) + t(545, 230, 'SPI', { a: 'middle', s: 15, m: 1, c: 'cu', w: 700 }) +
          bx(640, 214, 160, 50, 'Processor', 's', { ls: 17, sw: 2.5 })) +
        frag(3, t(40, 352, 'software block', { s: 17, w: 700, c: 'p' }) +
          bx(300, 320, 150, 54, 'Flash', 's', { ls: 17, sw: 2.5 }) + wire([[450, 347], [656, 347]]) +
          box(640, 300, 260, 140, 's', { fo: 0.05, rx: 12, sw: 2.5 }) + t(884, 322, 'Processor', { a: 'end', s: 14, c: 's', w: 700 }) +
          bx(656, 330, 90, 50, 'SPI', 'pf', { ls: 17 }) + arr(560, 296, 700, 326, 'a', { sw: 1.8, dash: 1 }) + t(545, 292, 'SPI', { a: 'middle', s: 14, m: 1, c: 'a', op: 0.7 }) +
          t(760, 410, 'code you write', { s: 14, c: 'pf', it: 1 })) +
        frag(4, t(40, 492, 'Same picture, one change: the SPI box is inside the processor.', { s: 18, w: 700 }) +
          cap(40, 520, 'For now it mirrors the hardware. It won\'t for long.', { s: 16 }));
    } });

  add({ s: 4, ti: 'Keep the bus apart from the chip', b: '2.5',
    tech: 'A slate processor box with a teal SPI box inside; the slate Flash chip outside on the left, wired to SPI. Step 1: a teal Flash driver box appears beside SPI. Step 2: a grey dashed "another SPI chip" below the flash, its copper line running into the same SPI box; SPI gets a red flag "shared: who goes first?" and a note "performance · contention". Step 3: the grey chip, its wire and the flag fade out; a caption at the foot.',
    mo: ['Flash on SPI.', 'A flash driver, apart from SPI.', 'A second chip shares the bus: a red flag.', 'Not in this example; keep details out.'],
    vo: "Start with the flash chip and its SPI box. {s1} Then add a flash driver, for the code that knows this particular chip. SPI is the bus. The flash driver is the chip. Keep them apart. {s2} Why? Because a bus can be shared. Put a second chip on the same lines, and it runs into the same SPI box. The diagram warns you: one resource, two users. Who goes first, and is it fast enough? {s3} Here, only the flash is on SPI, so the second chip goes away. And keep details out: each box gets a summary short enough to fit inside it.",
    why: 'Separating the bus from the chip, and the first shared-resource flag.',
    svg: () => hd('Keep the bus apart from the chip') +
      box(330, 96, 440, 330, 's', { fo: 0.05, rx: 14, sw: 2.5 }) + t(346, 120, 'main processor', { s: 14, c: 's', w: 700 }) +
      bx(70, 190, 160, 100, 'Flash', 's', { ls: 18, sw: 2.5 }) + wire([[230, 240], [360, 240]]) + bx(360, 212, 100, 56, 'SPI', 'pf', { ls: 18 }) +
      frag(1, line(460, 240, 500, 240, 'd', { sw: 2 }) + bx(500, 206, 150, 68, 'Flash driver', 'pf', { ls: 17 }) +
        t(396, 298, 'the bus', { a: 'middle', s: 14, c: 'd', it: 1 }) + t(575, 298, 'the chip', { a: 'middle', s: 14, c: 'd', it: 1 })) +
      frag(2, fragOut(3, bx(70, 340, 160, 70, 'another\nSPI chip', 'd', { ls: 15, dash: 1 }) + wire([[230, 375], [446, 375], [446, 268]], { dash: 1 }) +
        flag(470, 196, 'r', 'shared: who goes first?', { s: 14 }) + t(460, 360, 'performance · contention', { s: 14, c: 'r' }))) +
      frag(3, t(40, 480, 'Keep the bus and the chip in separate boxes.', { s: 19, w: 700 }) +
        cap(40, 508, 'Keep details out: summarise each chunk so it fits in a box.', { s: 16 })) });

  add({ s: 4, ti: 'Up to what the product does', b: '2.5',
    tech: 'The block diagram from the wires up (one fixed geometry, reused in F20). Opening: processor box, external Flash chip wired to SPI, Flash driver. Step 1: blue Images and Text and fonts. Step 2: Generated graphics, a tall Rendering, Screen buffer, with dim connectors. Step 3: teal Parallel LCD driver and PWM out, blue Backlight beside PWM out. Step 4: outside, a slate LCD and slate Backlight wired to their drivers; the Flash chip gains three stripes: Version · Image data · Font data.',
    mo: ['SPI and the flash driver.', 'Images, text and fonts.', 'Generated graphics, rendering, a screen buffer.', 'The LCD driver, backlight and PWM out.', 'The parts outside; what the flash holds.'],
    vo: "Now add what the product does. The flash holds pictures for the screen. {s1} So inside go boxes for images, and for text and fonts. {s2} Some graphics are generated on the fly. A tall rendering box pulls them together into a screen buffer. {s3} The screen needs a parallel LCD driver, and the backlight a box of its own, over PWM out. {s4} Outside, the LCD and backlight hang off their drivers, and the flash shows what it holds: a version, image data and font data. Too many boxes is better than too few. You can merge them later. Aim for everything from the wires up to what the product does.",
    why: 'The full block diagram, the reference picture for the rest of the video.',
    svg: () => hd('Up to what the product does') + blkBase() +
      frag(1, blkP1()) + frag(2, blkP2()) + frag(3, blkP3()) + frag(4, blkExt() + stripes()) });

  add({ s: 4, ti: 'Inheriting code', b: '2.5',
    tech: 'Left: a folder tree in a mono panel (src/ with spi/, flash/, images/, fonts/, render/, lcd/, backlight/, pwm/, main.c). Step 1: each name pops out into a blue or teal box at the right, in a loose pile. Step 2: the boxes settle into rough layers with dim lines between them, a gold "?" on two lines: placing them is the puzzle. Step 3: a takeaway line.',
    mo: ['A folder tree.', 'Each name becomes a box.', 'Placing them is the puzzle.', 'Start from the names.'],
    vo: "What if the code already exists? {s1} List the source files, or the directories if there are too many. Someone decided these were modules, so each becomes a box. {s2} Placing them, and working out what touches what, is the puzzle. {s3} The file and directory names are someone's idea of the modules. Start there.",
    why: 'A practical way into the block diagram for an existing codebase.',
    svg: () => {
      const names = ['spi/', 'flash/', 'images/', 'fonts/', 'render/', 'lcd/', 'backlight/', 'pwm/', 'main.c'];
      const rows = ['src/', ...names.map((n, i) => (i === names.length - 1 ? '└─ ' : '├─ ') + n)];
      const pile = { 'main.c': [690, 96, 'ex'], 'render/': [640, 176, 'ex'], 'images/': [520, 256, 'ex'], 'fonts/': [640, 256, 'ex'], 'lcd/': [760, 256, 'pf'],
        'backlight/': [860, 256, 'ex'], 'flash/': [560, 336, 'pf'], 'pwm/': [860, 336, 'pf'], 'spi/': [560, 416, 'pf'] };
      const bw = n => n.length * 9 + 28;
      return hd('Inheriting code') +
        box(40, 96, 260, 330, 's', { fo: 0.06, rx: 8, sw: 1.5 }) + rows.map((r, i) => t(60, 128 + i * 30, r, { s: 16, m: 1, c: i ? 'p' : 'd' })).join('') +
        frag(1, arr(310, 260, 470, 260, 'd', { sw: 2 }) + names.map(n => { const [x, y, c] = pile[n]; return bx(x, y, bw(n), 40, n, c, { ls: 15, m: 1 }); }).join('')) +
        frag(2, [[730, 136, 690, 176], [690, 216, 560, 256], [690, 216, 690, 256], [690, 216, 800, 256], [690, 216, 910, 256], [560, 296, 600, 336], [690, 296, 620, 336], [910, 296, 900, 336], [600, 376, 600, 416], [800, 296, 800, 312]]
          .map(([a, b, c, d]) => line(a, b, c, d, 'd', { sw: 1.5 })).join('') + t(642, 314, '?', { s: 20, c: 'a', w: 800 }) + t(812, 318, '?', { s: 20, c: 'a', w: 800 }) +
          cap(520, 492, 'what touches what? that is the puzzle', { s: 15, c: 'a' })) +
        frag(3, t(40, 492, 'The names are someone\'s idea', { s: 19, w: 700 }) + t(40, 518, 'of the modules. Start there.', { s: 19, w: 700 }));
    } });

  /* ============ S5 · The organigram ============ */
  add({ s: 5, ti: 'The organigram', b: '2.6',
    tech: 'An org chart (fixed geometry, reused in F13–F15 and F23). Step 1: blue Main with a small tie, lines down to Display, Sensor, Logging; Sensor and Logging have "…" children. Step 2: Rendering under Display. Step 3: under Rendering, Text and fonts, Images, Generated graphics, LCD, Backlight. Step 4: teal drivers: Flash (one line from Text and fonts, one from Images), SPI under Flash (the two lines continue, one per user), Parallel interface under LCD, PWM out under Backlight. Step 5: right column legend, a down arrow "orders" and an up arrow "answers, errors".',
    mo: ['An org chart.', 'Main, and the features.', 'Display hands work to rendering.', 'Rendering\'s team.', 'The drivers they use.', 'Orders down, answers and errors up.'],
    vo: "The third sketch is the organigram. It looks like an organisation chart, so read it as one. {s1} Main sits at the top, the boss, with the features under it: display, sensor and logging. {s2} The display hands its work to rendering. {s3} Rendering runs text and fonts, images, generated graphics, the LCD and the backlight. {s4} Under them, the pieces they use. Text and images both use the flash, which uses SPI. The LCD uses the parallel interface, the backlight PWM out. {s5} Orders go down. Answers come back up, and so do errors, especially when something goes wrong.",
    why: 'The organigram: control and dependency as a hierarchy, with main on top.',
    svg: () => hd('The organigram') +
      frag(1, ogTop()) + frag(2, ogRend()) + frag(3, ogRow4()) + frag(4, ogDrv()) +
      frag(5, arr(820, 150, 820, 290, 'p', { sw: 2.5 }) + t(836, 214, 'orders', { s: 17, w: 700 }) +
        arr(900, 290, 900, 150, 'a', { sw: 2.5 }) + t(890, 320, 'answers,\nerrors', { a: 'middle', s: 16, w: 700, c: 'a', lh: 1.2 })) });

  add({ s: 5, ti: 'One boss, two workers', b: '2.6',
    tech: 'The organigram as built. Step 1: the two lines from Text and fonts and Images into Flash (and on to SPI) glow gold; Flash gets a red flag; right column: "shared: a red flag" with "contention" and "is it free?". Step 2: Rendering gets a gold outline, with gold lines down to both users. Step 3: a green ✓ settles on the flag: "one boss decides who goes first".',
    mo: ['The flash.', 'Two users: a red flag.', 'Both have the same boss.', 'One boss decides who goes first.'],
    vo: "Look at the flash. {s1} Two lines come into it, from text and fonts, and from images. Sharing is often necessary, but it's a red flag. Two users can contend for one resource, so you must make sure it's free when each one asks. {s2} Here, though, both users have the same boss: rendering. {s3} Rendering can make sure only one of them asks at a time. One boss decides who goes first.",
    why: 'Shared resources as a red flag, and why this one is safe.',
    svg: () => hd('One boss, two workers') + orgAll(false) +
      frag(1, ed(99, 324, 128, 360, 'a', { ym: 342, sw: 3 }) + ed(229, 324, 164, 360, 'a', { ym: 342, sw: 3 }) + line(128, 404, 128, 452, 'a', { sw: 3 }) + line(164, 404, 164, 452, 'a', { sw: 3 }) +
        flag(244, 404, 'r') + t(790, 160, 'shared:', { s: 17, c: 'r', w: 700 }) + t(790, 184, 'a red flag', { s: 17, c: 'r', w: 700 }) +
        t(790, 214, '· contention\n· is it free\n   when asked?', { s: 15, c: 'p', lh: 1.3 })) +
      frag(2, ol(OG.rend, 'a') + ed(359, 252, 99, 280, 'a', { ym: 266, sw: 3 }) + ed(359, 252, 229, 280, 'a', { ym: 266, sw: 3 }) +
        t(790, 330, 'same boss:', { s: 17, c: 'a', w: 700 }) + t(790, 354, 'Rendering', { s: 17, c: 'a', w: 700 })) +
      frag(3, check(276, 392, 'g', 24) + t(790, 408, 'one boss decides', { s: 17, c: 'g', w: 700 }) + t(790, 432, 'who goes first', { s: 17, c: 'g', w: 700 }) + check(790 + 140, 432, 'g', 22)) });

  add({ s: 5, ti: 'Pause: two bosses', b: '2.6',
    tech: 'The organigram. Step 1: a card in the right column: "New: every unit has a serial number, written at the factory, reported on request." Step 2: two options below it: a small slate chip crossed out (more cost, more board, more code) and "into the existing Flash ✓ it fits"; a tiny grey "(Sigh.)". Step 3: under Logging, blue "Print serial number" with a dashed line hanging down; the question in the right column. Step 4: the ring. Step 5: the reveal: the line runs round the LCD branch and lands on Flash; a third line Flash → SPI; Flash and SPI ringed red; the two boss chains traced, gold up to Rendering, blue up to Logging; "two bosses".',
    mo: ['A new requirement.', 'A serial number, in every unit.', 'New chip, or the flash?', 'Print serial number. Which box answers to two bosses?', 'Pause: the ring counts down.', 'The flash, and SPI under it: two bosses.'],
    vo: "Now a new requirement. {s1} Every unit gets a serial number, written at the factory and reported on request. {s2} A new memory chip would add cost, board space and code. The flash has room, so the number goes there. {s3} Logging gets a new box: print serial number. It needs the flash. Which box now answers to two bosses? {s4} <gap 4> {s5} The flash, and the SPI under it. Rendering keeps text and images in line, but it doesn't manage logging. Two bosses, and nobody in charge of both.",
    why: 'Pause beat 1: the viewer finds the shared box before the diagram shows it.',
    svg: () => hd('Pause: two bosses') + orgAll(false) +
      frag(1, card(796, 118, 176, 'New: every unit\nhas a serial number,\nwritten at the\nfactory, reported\non request.', { h: 112, s: 14, ty: 22 })) +
      frag(2, bx(800, 254, 54, 34, '', 's', { sw: 2 }) + cross(827, 278, 'r', 22) + t(862, 268, 'new chip:', { s: 13, c: 'r', w: 700 }) + t(862, 284, 'cost, board, code', { s: 13, c: 'd' }) +
        t(800, 316, 'the flash: it fits', { s: 14, c: 'g', w: 700 }) + check(940, 317, 'g', 18) + t(800, 338, '(Sigh.)', { s: 13, c: 'd', it: 1 })) +
      frag(3, ogPsnBox() + line(722, 252, 722, 300, 'ex', { sw: 1.8, dash: 1 }) +
        t(800, 380, 'The serial number', { s: 15, w: 700 }) + t(800, 400, 'lives in the flash.', { s: 15, w: 700 }) +
        t(800, 428, 'Which box now', { s: 16, w: 800, c: 'a' }) + t(800, 450, 'answers to', { s: 16, w: 800, c: 'a' }) + t(800, 472, 'two bosses?', { s: 16, w: 800, c: 'a' })) +
      ringAt(4) +
      frag(5, ogPsnLine('ex') + ol(OG.fl, 'r', { sw: 3 }) + ol(OG.spi, 'r', { sw: 3 }) +
        ol(OG.rend, 'a', { sw: 2.5 }) + ol(OG.logg, 'ex', { sw: 2.5 }) + line(690, 184, 722, 212, 'ex', { sw: 2.5 }) +
        t(800, 516, 'Flash + SPI:', { s: 16, c: 'r', w: 800 }) + t(800, 538, 'two bosses', { s: 16, c: 'r', w: 800 })) });

  add({ s: 5, ti: 'A collision, and a flag', b: '2.6',
    tech: 'The organigram with Print serial number wired to Flash. Step 1: a rose bolt strikes Images ("used in an interrupt"); Print serial number is mid-read (blue line lit); Flash flickers red ✗ "collision". Step 2: a small teal owner flag "owner: rendering | logging" clips onto Flash; the ✗ turns green ✓. Step 3: a grey note in the right column: "A and B, but watch out for C". Step 4: the debugger aside: a mono call stack grows from main() at the bottom right, "step in from main(), draw who calls whom".',
    mo: ['Both bosses, one flash.', 'An interrupt mid-read: collision.', 'A flag fixes it.', 'But every shared box costs you.', 'Inheriting code: step through it.'],
    vo: "Here's how it goes wrong. Say images are used in an interrupt, or the two run in separate threads. {s1} Print serial number is halfway through a read when images grabs the flash. The reads collide, and one gets corrupted data. {s2} Here a simple flag fixes it: a marker for who owns the flash right now. {s3} But every rule like 'A and B, but watch out for C' makes the system less robust, and it's hard to write down. Every shared box deserves a second thought. {s4} Inheriting code? Step through it from main in a debugger, and draw who calls whom.",
    why: 'What two bosses cost: a collision, a fix, and the general warning.',
    svg: () => hd('A collision, and a flag') + orgAll(true) +
      frag(1, bolt(232, 214) + t(222, 230, 'used in an interrupt', { a: 'end', s: 13, c: 'rd', w: 700 }) + ol(OG.im, 'rd', { sw: 2.5 }) +
        pl(PSN_PATH, 'ex', { sw: 3 }) + fragOut(2, cross(70, 392, 'r', 24) + ol(OG.fl, 'r', { sw: 3 }) + t(18, 432, 'collision', { s: 14, c: 'r', w: 700 }))) +
      frag(2, flag(110, 362, 'pf') + R_(30, 412, 64, 34, 'pf', 0.15, { rx: 5, sw: 1.5 }) + t(62, 427, 'owner:', { a: 'middle', s: 13, c: 'pf', w: 700 }) +
        t(62, 441, 'R | L', { a: 'middle', s: 13, m: 1, c: 'pf' }) + check(70, 392, 'g', 24) +
        t(800, 160, 'owner flag:', { s: 16, c: 'pf', w: 700 }) + t(800, 182, 'rendering | logging', { s: 14, c: 'pf' })) +
      frag(3, t(800, 226, '"A and B, but', { s: 15, c: 'p', it: 1 }) + t(800, 246, 'watch out for C"', { s: 15, c: 'p', it: 1 }) +
        t(800, 272, 'less robust,', { s: 14, c: 'd' }) + t(800, 290, 'hard to write down', { s: 14, c: 'd' })) +
      frag(4, box(790, 316, 180, 186, 's', { fo: 0.06, rx: 8, sw: 1.5 }) + t(804, 338, 'debugger: step in', { s: 13, c: 'd', w: 700 }) +
        ['main()', '└ Display', '  └ Rendering', '    └ Images', '      └ Flash'].map((r, i) => t(804, 364 + i * 24, r, { s: 14, m: 1, c: i ? 'ex' : 'p' })).join('') +
        t(790, 524, 'draw who calls whom', { s: 14, c: 'p', w: 700 })) });

  /* ============ S6 · The layering diagram ============ */
  add({ s: 6, ti: 'Layers, built from the bottom', b: '2.7',
    tech: 'A sheet with a faint ruler down the left ("size = how hard"), a dashed floor "off the processor" with copper stubs. Step 1: teal SPI (small, bottom row), Parallel I/O and PWM out. Step 2: a wide teal Flash on SPI, with Serial number, Text and fonts and Images on it; Flash spans all three. Step 3: LCD on Parallel I/O, Backlight on PWM out. Step 4: Generated graphics in the same row, nothing under it. Step 5: Logging on Serial number. Right column notes per step.',
    mo: ['The layering diagram: size means difficulty.', 'Off the processor: SPI, parallel I/O, PWM out.', 'Flash, and its three users.', 'LCD and backlight.', 'Generated graphics.', 'Logging.'],
    vo: "The last sketch is the layering diagram. Each box is drawn at its estimated size, and size means how hard it is to build. {s1} Start at the bottom, with what goes off the processor: SPI, the parallel I/O, and PWM out. {s2} The flash sits on SPI, and its users land on it: the serial number, text and fonts, and images. Each box should touch everything it uses, so the flash stretches under all three. {s3} The LCD sits on the parallel I/O, the backlight on PWM out. {s4} Generated graphics joins the row, with nothing below it. {s5} And logging lands on the serial number.",
    why: 'Builds the layering diagram so the viewer sees why each box has its size and place.',
    svg: () => hd('The layering diagram') + cap(120, 100, 'every box at its estimated size:', { s: 16, c: 'p' }) + cap(120, 124, 'bigger means harder to build', { s: 16 }) +
      ruler() + lyFloor() +
      frag(1, lyL1() + t(770, 400, 'start at the bottom:', { s: 15, w: 700 }) + t(770, 420, 'what goes off the processor', { s: 14, c: 'd' })) +
      frag(2, lyFlash() + t(770, 320, 'touch everything', { s: 15, w: 700 }) + t(770, 340, 'you use: Flash', { s: 14, c: 'd' }) + t(770, 358, 'stretches to all three', { s: 14, c: 'd' })) +
      frag(3, lyLcd()) +
      frag(4, lyGg() + t(770, 262, 'Generated graphics:', { s: 15, w: 700 }) + t(770, 282, 'nothing below it', { s: 14, c: 'd' })) +
      frag(5, lyLog()) });

  add({ s: 6, ti: 'The sneaky part', b: '2.7',
    tech: 'The layering diagram without its top. Step 1: a small blue Rendering box drops on Images ("easy: flash to screen"). Step 2: it fades and a wide Rendering spans from Text and fonts to Backlight, outline thickened; gold ticks on the five boxes it touches. Step 3: a dashed line splits Rendering into two halves: "on a real project: a large module, then two".',
    mo: ['Rendering is next.', 'It starts small.', 'It has to touch five boxes: it grows.', 'A large module, then two.'],
    vo: "Now rendering. {s1} It starts small. Moving pixels from the flash to the screen is easy. {s2} But it has to reach text and fonts, images, generated graphics, the LCD and the backlight, so it stretches across. That's the sneaky part. A box that many things touch has to be big, and big means complicated. Each job is simple. Coordinating them isn't. {s3} On a real project, rendering became a large module, and then two.",
    why: 'Size as complexity: the coordinator grows because of what it touches.',
    svg: () => hd('The sneaky part') + ruler() + lyFloor() + lyL1() + lyFlash() + lyLcd() + lyGg() + lyLog() +
      frag(1, fragOut(2, bx(332, 176, 90, LH, 'Rendering', 'ex', { ls: 14 })) + t(770, 196, 'easy: flash', { s: 15, w: 700 }) + t(770, 216, 'to screen', { s: 15, w: 700 })) +
      frag(2, lyRend({ sw: 4 }) + ['tf', 'im', 'gg', 'lcd', 'bl'].map(k => check(LB[k][0] + LB[k][2] / 2, 252, 'a', 16)).join('') +
        t(770, 262, 'touches five boxes:', { s: 15, w: 700, c: 'a' }) + t(770, 282, 'big means complicated', { s: 14, c: 'a' })) +
      frag(3, line(560, 182, 560, 228, 'p', { sw: 2.5, dash: 1 }) + t(770, 330, 'on a real project:', { s: 15, w: 700 }) + t(770, 350, 'a large module,', { s: 14, c: 'd' }) + t(770, 368, 'and then two', { s: 14, c: 'd' })) });

  add({ s: 6, ti: 'Pause: what can fold?', b: '2.7',
    tech: 'The finished layering diagram, still, question in the right column. Step 1: the ring. Step 2: Parallel I/O merges up into LCD, and PWM out into Backlight: each pair redrawn as one tall blue box with a teal lower part, ✓. Step 3: SPI glows gold as a third candidate; it stays; two notes: "the flash chip may change" and "other chips on the same bus would share it".',
    mo: ['Which low-level boxes have one user?', 'Pause: the ring counts down.', 'Parallel I/O into LCD; PWM out into Backlight.', 'SPI has one user too, but stays.'],
    vo: "Here's the finished layering diagram. Which low-level boxes have exactly one user, and could fold into the box above? {s1} <gap 4> {s2} The parallel I/O only touches the LCD, and PWM out only touches the backlight. Each pair can become one module. {s3} SPI has one user too, but keep it. The flash chip is the part most likely to change, and other chips on the same bus would share SPI.",
    why: 'Pause beat 2: reading the layering diagram for boxes that can be bundled.',
    svg: () => {
      const merged = (k1, k2, l1, l2) => { const x = LB[k1][0], w = LB[k1][2];
        return cover(x - 3, 237, w + 6, 128) + R_(x, 240, w, 122, 'ex', 0.14, { rx: 8, sw: 2.5 }) + R_(x + 6, 316, w - 12, 40, 'pf', 0.25, { rx: 5, sw: 1.5 }) +
          t(x + w / 2, 282, l1, { a: 'middle', s: 14, c: 'ex', w: 700 }) + t(x + w / 2, 341, l2, { a: 'middle', s: 13, c: 'pf', w: 600 }); };
      return hd('Pause: what can fold?') + layAll() +
        t(770, 150, 'Which low-level', { s: 17, w: 800, c: 'a' }) + t(770, 172, 'boxes have exactly', { s: 17, w: 800, c: 'a' }) +
        t(770, 194, 'one user, and could', { s: 17, w: 800, c: 'a' }) + t(770, 216, 'fold into the box', { s: 17, w: 800, c: 'a' }) + t(770, 238, 'above?', { s: 17, w: 800, c: 'a' }) +
        ringAt(1) +
        frag(2, merged('lcd', 'par', 'LCD', 'par. I/O') + merged('bl', 'pwm', 'Backlight', 'PWM out') + check(582, 228, 'g', 22) + check(682, 228, 'g', 22) +
          t(770, 290, 'two pairs that only', { s: 15, c: 'g', w: 700 }) + t(770, 310, 'touch each other:', { s: 15, c: 'g', w: 700 }) + t(770, 330, 'one module each', { s: 15, c: 'g', w: 700 })) +
        frag(3, ol(LR('spi'), 'a', { sw: 3 }) + t(232, 392, 'one user too', { s: 14, c: 'a', w: 700 }) + t(232, 410, 'but it stays', { s: 14, c: 'a' }) +
          t(770, 380, 'SPI stays:', { s: 15, c: 'a', w: 700 }) + t(770, 402, '· the flash chip', { s: 14, c: 'p' }) + t(770, 420, '   may change', { s: 14, c: 'p' }) +
          t(770, 442, '· other chips on the', { s: 14, c: 'p' }) + t(770, 460, '   bus would share it', { s: 14, c: 'p' }));
    } });

  add({ s: 6, ti: 'Sideways, and splitting', b: '2.7',
    tech: 'The finished layering diagram. Step 1: Text and fonts and Images get gold outlines together; gold ticks on their shared neighbours above (Rendering) and below (Flash); note "same inputs, same outputs: one module?". Step 2: Flash gets a red ring and a red flag "two bosses", with its three users marked. Step 3: Flash splits: a slim teal sliver under Serial number ("SN flash"), the rest still Flash; the red flag fades; note "read once at start-up: the display keeps the flash".',
    mo: ['Read it sideways too.', 'Same connections: one module?', 'Several users: consider splitting.', 'A small flash driver for the serial number.'],
    vo: "Read the diagram sideways, too. {s1} Text and fonts and images touch the same things: rendering above, the flash below. Maybe they're one module. {s2} And when several modules reach for one lower box, think about splitting it. The flash has three users and two bosses. {s3} So give the serial number its own small flash driver. It reads the number once at start-up, and the display keeps the flash to itself. A good design saves time and money, in building and in maintenance.",
    why: 'Two more readings of the layering diagram: merge sideways, split what is shared.',
    svg: () => hd('Sideways, and splitting') + layAll() +
      frag(1, ol(LR('tf'), 'a', { sw: 3 }) + ol(LR('im'), 'a', { sw: 3 }) + check(262, 216, 'a', 16) + check(377, 216, 'a', 16) + check(240, 322, 'a', 16) + check(377, 322, 'a', 16) +
        t(770, 200, 'same inputs,', { s: 15, c: 'a', w: 700 }) + t(770, 220, 'same outputs:', { s: 15, c: 'a', w: 700 }) + t(770, 240, 'one module?', { s: 15, c: 'a', w: 700 })) +
      frag(2, fragOut(3, ol(LR('fl'), 'r', { sw: 3 }) + flag(404, 358, 'r') + t(770, 300, 'three users,', { s: 15, c: 'r', w: 700 }) + t(770, 320, 'two bosses', { s: 15, c: 'r', w: 700 }))) +
      frag(3, cover(118, 302, 310, 62) + bx(120, 304, 76, LH, 'SN\nflash', 'pf', { ls: 13 }) + bx(202, 304, 224, LH, 'Flash', 'pf', { ls: 14 }) +
        t(770, 380, 'SN flash: read once', { s: 15, c: 'pf', w: 700 }) + t(770, 400, 'at start-up:', { s: 15, c: 'pf', w: 700 }) + t(770, 420, 'the display keeps', { s: 14, c: 'p' }) +
        t(770, 438, 'the flash to itself', { s: 14, c: 'p' }) + t(120, 500, 'SN flash: a small driver that reads the serial number once', { s: 14, c: 'pf', w: 600 })) });

  /* ============ S7 · Designing for change ============ */
  add({ s: 7, ti: 'What will change?', b: '2.8',
    tech: 'The full block diagram (same geometry as F10). Gold "likely to change" pills appear one step at a time: step 1 "the flash chip" over the Flash chip; step 2 "the LCD" over the LCD; step 3 "image data", "font data" and "how they\'re stored" under the Flash chip. Step 4: blue "safe bet" pills: "a display" under the Backlight, "SPI flash" under the SPI box. A legend at the foot.',
    mo: ['What is going to change?', 'The flash chip.', 'The LCD.', 'The data, and how it\'s stored.', 'Safe bets.'],
    vo: "With the drawings done, ask one question before designing any interface: what is going to change? {s1} The flash chip probably will. {s2} So might the LCD. {s3} So might the image data, the font data, and how they're stored. {s4} Some things are safe bets. The device needs a display, flash is the best way to feed it pictures, and many flash chips speak SPI. The exact chip isn't a safe bet. Harden the design against the changes you can see coming.",
    why: 'The design-for-change question, asked of the diagram the viewer already knows.',
    svg: () => hd('What is going to change?') + blkAll() +
      frag(1, pill(46, 156, 'the flash chip', 'a', { s: 14 })) +
      frag(2, pill(826, 146, 'the LCD', 'a', { s: 14 })) +
      frag(3, pill(40, 378, 'image data', 'a', { s: 14 }) + pill(40, 414, 'font data', 'a', { s: 14 }) + pill(40, 450, 'how they\'re stored', 'a', { s: 14 })) +
      frag(4, pill(820, 372, 'a display', 'ex', { s: 14 }) + pill(232, 330, 'SPI flash', 'ex', { s: 14 })) +
      t(40, 526, '{a|gold}: likely to change    {ex|blue}: a safe bet', { s: 16, c: 'p' }) });

  add({ s: 7, ti: 'The idea of a flash chip', b: '2.8',
    tech: 'Left: a slate Flash box with a grey part label "M25P80". Step 1: the label lifts away and the box becomes a dashed outline "flash: stores bytes, gives them back". Step 2: two different chip silhouettes (one tall, one wide) sit below, each with an arrow into the outline and a ✓; "encapsulation" in teal. Right: a checklist card, one item per step (3–6), each with a small tag naming the diagram to look at; item 2 has "hardware abstraction layer" in teal.',
    mo: ['A particular flash chip.', 'The idea of a flash chip.', 'A swap, not a rewrite: encapsulation.', 'Used by one box: combine if they change together.', 'Always used together: one interface (a HAL).', 'Tangled: break apart or group.', 'A few sentences: draw an interface.'],
    vo: "Draw each box as the idea of the thing, not one particular part. {s1} The flash box isn't this exact chip. It's a flash chip: it stores bytes and gives them back. {s2} Then a different chip is a swap, not a rewrite. That's encapsulation: interfaces that don't depend on what's behind them. Four places to look. {s3} A box used by only one other box. If they change together, combine them. If not, don't. {s4} Boxes always used together. Put one interface over them: a hardware abstraction layer. {s5} Boxes tangled up with each other: break them apart, or group them. {s6} And neighbours whose interface fits in a few sentences. That's a good place for an interface, for reuse and testing.",
    why: 'Encapsulation, the Platonic box, and the four places to put interfaces.',
    svg: () => {
      const item = (i, f, txt, tag, tc = 'p') => frag(f, C_(480, 136 + i * 92, 13, 'a', 0.2, { sw: 1.5 }) + t(480, 141 + i * 92, String(i + 1), { a: 'middle', s: 15, c: 'a', w: 800 }) +
        t(504, 132 + i * 92, txt, { s: 15, c: tc, lh: 1.3 }) + pill(806, 112 + i * 92, tag, 'd', { s: 13 }));
      return hd('The idea of a flash chip') +
        fragOut(1, bx(80, 110, 220, 110, 'Flash', 's', { ls: 20, sw: 2.5 }) + t(190, 200, 'M25P80', { a: 'middle', s: 14, m: 1, c: 'd' })) +
        frag(1, bx(80, 110, 220, 110, '', 's', { dash: 1, fo: 0.02 }) + t(190, 156, 'flash', { a: 'middle', s: 20, c: 'p', w: 800 }) +
          t(190, 182, 'stores bytes,', { a: 'middle', s: 15, c: 'p' }) + t(190, 202, 'gives them back', { a: 'middle', s: 15, c: 'p' }) +
          arr(250, 96, 330, 84, 'd', { sw: 1.5, dash: 1 }) + t(336, 90, 'M25P80', { s: 14, m: 1, c: 'd', op: 0.6 })) +
        frag(2, bx(70, 290, 80, 120, 'chip A', 's', { ls: 14, sw: 2.5 }) + bx(200, 320, 150, 64, 'chip B', 's', { ls: 14, sw: 2.5 }) +
          arr(110, 284, 150, 228, 'g', { sw: 2 }) + arr(275, 314, 240, 228, 'g', { sw: 2 }) + check(110, 438, 'g', 20) + check(275, 412, 'g', 20) +
          t(40, 470, 'encapsulation:', { s: 17, c: 'pf', w: 800 }) + t(40, 494, 'interfaces that don\'t depend', { s: 15, c: 'p' }) + t(40, 514, 'on what\'s behind them', { s: 15, c: 'p' })) +
        box(450, 96, 510, 380, 'p', { fo: 0.04, rx: 10, sw: 1.5 }) + t(470, 88, 'four places to look', { s: 14, c: 'd', w: 700 }) +
        item(0, 3, 'used by only one other box:\nchanges with it? combine', 'organigram') +
        item(1, 4, 'always used together: put one\ninterface over them', 'layering') +
        frag(4, t(504, 270, 'hardware abstraction layer', { s: 15, c: 'pf', w: 800 })) +
        item(2, 5, 'tangled, many dependencies:\nbreak apart, or group them', 'any diagram') +
        item(3, 6, 'interface fits in a few\nsentences: draw one there', 'neighbours');
    } });

  add({ s: 7, ti: 'Hide it, or make a mess', b: '2.8',
    tech: 'Left "hide it": blue LCD over teal Parallel I/O, as in the layering diagram. Step 1: they redraw merged: Parallel I/O inside the LCD box. Step 2: a teal bar "LCD interface" closes over the top. Right "without a boss": blue Rendering over four blue boxes (Text and fonts, Images, LCD, Backlight) with four clean lines. Step 3: Rendering and the clean lines fade; a red tangle of six curved lines joins the four boxes to each other. Step 4: Rendering returns with its four clean lines; the tangle fades. Caption.',
    mo: ['LCD uses parallel I/O; nothing else does.', 'Hide it inside the LCD.', 'One LCD interface.', 'Take rendering away: a tangle.', 'Put it back: four clean lines.'],
    vo: "In this device, the LCD uses the parallel interface, and nothing else does. {s1} So hide the parallel interface inside the LCD module. {s2} Everything else sees one LCD interface. {s3} Now take rendering away. Fonts, images, the LCD and the backlight reach for each other, and you get a tangle. {s4} Put rendering back, and the tangle becomes four clean lines. A cleaner drawing and cleaner code are the same thing.",
    why: 'Encapsulation shown twice: hiding a private part, and a coordinator preventing a tangle.',
    svg: () => {
      const RX = [520, 640, 760, 860], RW = [110, 100, 80, 100], RN = ['Text and\nfonts', 'Images', 'LCD', 'Backlight'], cx = i => RX[i] + RW[i] / 2;
      const four = RX.map((x, i) => bx(x, 330, RW[i], 54, RN[i], 'ex', { ls: 14 })).join('');
      const clean = () => bx(560, 160, 380, 56, 'Rendering', 'ex', { ls: 17, sw: 3 }) + RX.map((x, i) => line(cx(i), 216, cx(i), 330, 'd', { sw: 2 })).join('');
      const pairs = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
      const tangle = pairs.map(([a, b], k) => PA(`M${cx(a)} 330 Q${(cx(a) + cx(b)) / 2} ${250 - k * 14} ${cx(b)} 330`, 'r', { sw: 2.2 })).join('');
      return hd('Hide it, or make a mess') +
        t(180, 100, 'hide it', { a: 'middle', s: 18, w: 800, c: 'pf' }) + t(740, 100, 'without one box in charge', { a: 'middle', s: 18, w: 800, c: 'r' }) +
        line(460, 90, 460, 470, 'k', { sw: 1.5 }) +
        fragOut(1, bx(100, 180, 160, 60, 'LCD', 'ex', { ls: 17 }) + bx(100, 246, 160, 60, 'Parallel I/O', 'pf', { ls: 15 })) +
        frag(1, R_(90, 170, 180, 170, 'ex', 0.12, { rx: 10, sw: 2.5 }) + t(180, 222, 'LCD', { a: 'middle', s: 18, c: 'ex', w: 800 }) +
          bx(110, 250, 140, 54, 'Parallel I/O', 'pf', { ls: 14 }) + t(180, 326, 'private', { a: 'middle', s: 13, c: 'd', it: 1 })) +
        frag(2, R_(80, 136, 200, 28, 'pf', 0.3, { rx: 5, sw: 1.8 }) + t(180, 155, 'LCD interface', { a: 'middle', s: 15, c: 'pf', w: 800 }) +
          cap(60, 390, 'the rest of the system sees\none LCD interface, never the pins', { s: 14, lh: 1.3 })) +
        four + fragOut(3, clean()) +
        frag(3, fragOut(4, tangle + t(740, 440, 'everything touches everything', { a: 'middle', s: 15, c: 'r', w: 700 }))) +
        frag(4, clean() + check(950, 200, 'g', 22)) +
        t(500, 520, 'A cleaner drawing and cleaner code are the same thing.', { a: 'middle', s: 19, w: 700 });
    } });

  /* ============ S8 · Delegation ============ */
  add({ s: 8, ti: 'Hand off a whole branch', b: '2.9',
    tech: 'The organigram (with Print serial number) on the left. A plain helper icon in the right column. Step 1: a speech bubble across the foot: "Here, minion: write my test code, do my documentation, fold my laundry." Step 2: a red ✗ stamps it. Step 3: the subtree from Display down (Rendering and everything under it) gets a teal dashed outline, and an arrow carries it to the helper, ✓ "a whole branch".',
    mo: ['Who could build which piece?', 'Not just the chores.', '✗', 'A whole box, or a whole branch.'],
    vo: "The diagrams also help you split the work. {s1} Don't hand off just the chores: write my test code, do my documentation, fold my laundry. {s2} That drives good people away. {s3} Hand off a whole box, or a whole branch, like the display and everything under it. Then try describing where it connects to the rest. If you can't in a few sentences, you've learned something about your design. Sometimes a simple flag for who owns a resource, a semaphore, is enough to start.",
    why: 'Delegation as a design test: whole branches, described by their connections.',
    svg: () => hd('Hand off a whole branch') + orgAll(true) + person(880, 330, { k: 1.3, l: 'a helper' }) +
      frag(1, bubble(40, 502, 740, 40, '"Here, minion: write my test code, do my documentation, fold my laundry."', { s: 15, it: 1 })) +
      frag(2, stamp(872, 494, '✗ chores only', 'r', { s: 15 })) +
      frag(3, pl([[290, 136], [430, 136], [430, 270], [690, 270], [690, 498], [30, 498], [30, 270], [290, 270]], 'pf', { sw: 2.5, dash: 1, fill: 'pf', fo: 0.05 }) +
        arr(696, 380, 836, 350, 'pf', { sw: 2.5 }) + check(880, 430, 'g', 24) + t(880, 460, 'a whole branch', { a: 'middle', s: 15, c: 'g', w: 700 })) });

  add({ s: 8, ti: 'Build a wall, with one gate', b: '2.9',
    tech: 'Left, a teal dashed region "the helper\'s branch" (Display, Rendering, Images, Text and fonts). Right, "your code" (Main, Logging, Print serial number). Step 1: a teal wall between them with one narrow gate. Step 2: small lilac data chips try to cross: most bounce back off the wall (dim return arrows, small red ✗), two pass through the gate (green ✓), "the minimum that must cross"; three questions in the right region. Step 3: the Flash box at the border gets its owner flag, labelled "semaphore". Step 4: a grey strip at the foot: no helpers? do it anyway.',
    mo: ['Assume their code is a little wrong.', 'A wall, with one gate.', 'The least data that must cross.', 'The flash at the border: a semaphore.', 'No helpers? Do it anyway.'],
    vo: "Now assume your helper's code is a little bit wrong, and protect yours from it. {s1} Picture a wall between the modules, with one narrow gate. {s2} What's the least data that has to cross? Would moving a box to one side cut it down? And how can it be stored so it stays safe? {s3} The flash sits at the border, so it carries its owner flag: a semaphore. {s4} No helpers? Do the thought experiment anyway. It finds the places where a simple interface fits.",
    why: 'Defensive boundaries: the minimum data between modules.',
    svg: () => {
      const W = 486, chipD = (x, y) => R_(x, y, 22, 14, 'sp', 0.5, { rx: 3, sw: 1.5 });
      return hd('Build a wall, with one gate') +
        pl([[40, 100], [440, 100], [440, 470], [40, 470]], 'pf', { sw: 2.2, dash: 1, fill: 'pf', fo: 0.04 }) + t(56, 124, 'the helper\'s branch', { s: 14, c: 'pf', w: 700 }) +
        bx(80, 146, 150, 44, 'Display', 'ex') + bx(80, 214, 150, 44, 'Rendering', 'ex') + bx(60, 290, 120, 44, 'Text and fonts', 'ex', { ls: 13 }) + bx(196, 290, 110, 44, 'Images', 'ex', { ls: 14 }) +
        line(155, 190, 155, 214, 'd') + line(155, 258, 120, 290, 'd') + line(155, 258, 251, 290, 'd') +
        bx(320, 400, 104, 44, 'Flash', 'pf', { ls: 15 }) + line(120, 334, 340, 400, 'd', { sw: 1.5 }) + line(251, 334, 360, 400, 'd', { sw: 1.5 }) +
        t(560, 124, 'your code', { s: 14, c: 'ex', w: 700 }) + bx(560, 146, 130, 44, 'Main', 'ex') + bx(560, 214, 130, 44, 'Logging', 'ex') + bx(560, 282, 130, 44, 'Print serial\nnumber', 'ex', { ls: 13 }) +
        line(625, 190, 625, 214, 'd') + line(625, 258, 625, 282, 'd') + PA('M560 304 H520 V422 H424', 'd', { sw: 1.5 }) +
        frag(1, R_(W - 10, 100, 20, 164, 'pf', 0.45, { rx: 3, sw: 2 }) + R_(W - 10, 300, 20, 170, 'pf', 0.45, { rx: 3, sw: 2 }) + t(432, 292, 'one gate', { a: 'end', s: 13, c: 'pf', w: 700 })) +
        frag(2, [[330, 150], [360, 196], [340, 246], [356, 344]].map(([x, y]) => chipD(x + 70, y) + PA(`M${x + 92} ${y + 7} q20 -16 -6 -22`, 'd', { sw: 1.5 }) + cross(x + 60, y + 14, 'r', 15)).join('') +
          chipD(W - 11, 276) + chipD(W + 24, 276) + arr(W + 50, 283, W + 64, 283, 'g', { sw: 1.5, h: 7 }) + check(W + 80, 290, 'g', 18) +
          t(720, 160, 'the minimum', { s: 15, c: 'sp', w: 700 }) + t(720, 180, 'that must cross', { s: 15, c: 'sp', w: 700 }) +
          t(720, 214, '· least data across?', { s: 14, c: 'p' }) + t(720, 234, '· move a box over?', { s: 14, c: 'p' }) + t(720, 254, '· stored safe, usable?', { s: 14, c: 'p' })) +
        frag(3, flag(334, 402, 'pf') + t(360, 386, 'semaphore', { s: 14, c: 'pf', w: 700 })) +
        frag(4, R_(40, 482, 860, 44, 'd', 0.1, { rx: 6, sw: 1.2 }) + t(60, 510, 'No helpers? Do it anyway: it finds the places where a simple interface fits.', { s: 16, c: 'p' }));
    } });

  /* ============ S9 · The driver interface ============ */
  add({ s: 9, ti: 'Down, up, yo-yo', b: '2.10',
    tech: 'Left: step 1 a down arrow from "what you want" to "what you need", labelled top-down (blue). Middle: step 2 an up arrow from three slate chips to "what you can build", labelled bottom-up. Right: step 3 a yo-yo on a string, with motion ticks above and below, labelled "yo-yo design". Step 4: a teal bar "drivers: the modules that talk to hardware" over the chips.',
    mo: ['So far: top-down.', 'Top-down.', 'Bottom-up.', 'Yo-yo design.', 'Now up from the drivers.'],
    vo: "So far, the design went top-down. {s1} Top-down means thinking about what you want, and digging into what you need. {s2} Bottom-up means building what you can from what you have. {s3} Real designs go both ways: yo-yo design. {s4} Now let's come up from the bottom, from the modules that talk to hardware: the drivers.",
    why: 'Turns the design around: from here the video works up from the drivers.',
    svg: () => hd('Down, up, yo-yo') +
      frag(1, t(200, 120, 'what you want', { a: 'middle', s: 17, w: 700 }) + arr(200, 136, 200, 360, 'ex', { sw: 3 }) + t(200, 386, 'what you need', { a: 'middle', s: 17, w: 700 }) +
        t(214, 252, 'top-down', { s: 18, c: 'ex', w: 800 })) +
      frag(2, [440, 500, 560].map(x => bx(x, 400, 50, 40, '', 's', { sw: 2 })).join('') + arr(525, 390, 525, 140, 'a', { sw: 3 }) +
        t(525, 120, 'what you can build', { a: 'middle', s: 17, w: 700 }) + t(539, 270, 'bottom-up', { s: 18, c: 'a', w: 800 }) + t(525, 466, 'what you have', { a: 'middle', s: 14, c: 'd' })) +
      frag(3, line(800, 110, 800, 260, 'p', { sw: 1.5 }) + C_(800, 284, 26, 'pf', 0.25, { sw: 2.5 }) + C_(800, 284, 8, 'pf', 0.7, { sw: 0 }) +
        line(870, 240, 870, 320, 'd', { sw: 1.5, dash: 1 }) + arr(870, 296, 870, 324, 'd', { sw: 1.5, h: 7 }) + arr(870, 264, 870, 236, 'd', { sw: 1.5, h: 7 }) +
        t(800, 350, 'yo-yo design', { a: 'middle', s: 18, c: 'pf', w: 800 }) + cap(800, 374, 'a mix of both', { a: 'middle', s: 14 })) +
      frag(4, R_(400, 480, 260, 34, 'pf', 0.25, { rx: 6, sw: 2 }) + t(530, 503, 'drivers', { a: 'middle', s: 16, c: 'pf', w: 800 }) +
        t(680, 503, 'the modules that talk to hardware', { s: 15, c: 'p' })) });

  add({ s: 9, ti: 'Five calls', b: '2.10',
    tech: 'A slate "device" block, a teal "driver" bar on it. Five teal tabs drop onto the bar, one per step, each with its meaning above it: open (get it ready, often init) · close (clean up) · read (data in) · write (data out) · ioctl (everything else). Step 5 adds a gold "?" tag on ioctl: catch-all, little structure. A line at the top: modelled on the POSIX / Unix device interface.',
    mo: ['The POSIX device interface.', 'open', 'close', 'read', 'write', 'ioctl: everything else.'],
    vo: "Many embedded drivers copy one shape: the POSIX device interface from Unix. It fits almost any device. {s1} Open gets the driver ready. It's often called init. {s2} Close cleans up. {s3} Read takes data in. {s4} Write sends data out. {s5} And ioctl covers everything else. It's popular, but it has little structure. Think of it as the junk drawer: useful, and easy to abuse.",
    why: 'The five calls a driver can offer, and the warning about the fifth.',
    svg: () => {
      const TX = [230, 340, 450, 560, 670], N = ['open', 'close', 'read', 'write', 'ioctl'], M = ['get it ready\n(often init)', 'clean up', 'data in', 'data out', 'everything\nelse'];
      return hd('Five calls') + t(40, 92, 'modelled on the POSIX device interface from Unix', { s: 16, c: 'p' }) +
        bx(220, 420, 560, 70, 'device', 's', { ls: 18, sw: 2.5 }) + R_(220, 370, 560, 40, 'pf', 0.25, { rx: 6, sw: 2 }) + t(500, 396, 'driver', { a: 'middle', s: 16, c: 'pf', w: 800 }) +
        N.map((n, i) => frag(i + 1, R_(TX[i], 300, 100, 60, 'pf', 0.2, { rx: 8, sw: 2.2 }) + t(TX[i] + 50, 337, n, { a: 'middle', s: 18, m: 1, c: 'pf', w: 700 }) +
          t(TX[i] + 50, 220 + (M[i].includes('\n') ? 0 : 20), M[i], { a: 'middle', s: 15, c: 'p', lh: 1.3 }) + line(TX[i] + 50, 262, TX[i] + 50, 294, 'd', { sw: 1.5 }))).join('') +
        frag(5, pill(800, 312, '? catch-all', 'a', { s: 14 }) + t(800, 366, 'little structure;', { s: 14, c: 'a' }) + t(800, 386, 'easy to abuse', { s: 14, c: 'a' }));
    } });

  add({ s: 9, ti: 'Unix shape, no Unix', b: '2.10',
    tech: 'Top: a C code card with teal gutters, the Unix shape: int fd = open("/dev/…", …); read(fd, …); write(fd, …); ioctl(fd, …); close(fd); Step 1: gold bars on every line (fd), a note "fd: a number that stands for the device; open takes a path and returns it". Step 2: a second card below with the five embedded forms, as written (no semicolons): spi.open() · spi_open() · SpiOpen(WITH_LOCK) · spi.ioctl_changeFrequency(THIRTY_MHz) · SpiIoctl(kChangeFrequency, THIRTY_MHz). Step 3: a grey style tag beside each line. Step 4: a grey aside strip (select/poll, mmap) and a round peg over a square hole: if it doesn\'t fit, don\'t force it.',
    mo: ['In Unix, a driver lives in the kernel.', 'The file descriptor.', 'No OS: keep the shape, drop the descriptor.', 'Five spellings.', 'Sometimes more; don\'t force it.'],
    vo: "In Unix, a driver lives in the kernel. {s1} Open takes the device's path and returns a file descriptor: a number that stands for the device. Read, write, ioctl and close all take that number. {s2} With no operating system, keep the shape and drop the descriptor. {s3} The spelling varies: an object, a prefix, or CamelCase. A control can be its own function, or a code passed to one ioctl function. Either way, readers know what to expect. {s4} Unix drivers sometimes add select or poll, to wait for the device to change, and mmap, to share memory with the caller. And if your device doesn't fit the shape, don't force it.",
    why: 'The Unix call shape, corrected, and how embedded drivers keep it without an OS.',
    svg: () => {
      const UX = ['int fd = open("/dev/…", …);', 'read(fd, …);', 'write(fd, …);', 'ioctl(fd, …);', 'close(fd);'];
      const EM = ['spi.open()', 'spi_open()', 'SpiOpen(WITH_LOCK)', 'spi.ioctl_changeFrequency(THIRTY_MHz)', 'SpiIoctl(kChangeFrequency, THIRTY_MHz)'];
      const TG = ['object', 'prefix', 'CamelCase', 'one function per control', 'one control function, with a code'];
      const S = 15;
      return hd('Unix shape, no Unix') +
        cc(40, 84, UX, { s: S, gut: 'iiiii', title: 'in Unix' }) +
        frag(1, cc(40, 84, UX, { s: S, only: 'hl', hl: [0, 1, 2, 3, 4] }) +
          t(380, 112, 'fd: a number that stands', { s: 16, c: 'a', w: 700 }) + t(380, 134, 'for the device', { s: 16, c: 'a', w: 700 }) +
          t(380, 164, 'open takes a path and returns it;', { s: 14, c: 'p' }) + t(380, 184, 'the other four take it', { s: 14, c: 'p' })) +
        frag(2, cc(40, 260, EM, { s: S, gut: 'iiiii', title: 'no operating system: keep the shape, drop the descriptor' })) +
        frag(3, TG.map((s, i) => t(440, cc.ly(260, i, S) + 5, s, { s: 14, c: 'd', it: 1 })).join('')) +
        frag(4, R_(40, 430, 560, 34, 'd', 0.1, { rx: 6, sw: 1.2 }) + t(56, 452, 'sometimes also: select / poll (wait for a change) · mmap (share memory)', { s: 13, c: 'p' }) +
          R_(740, 300, 120, 90, 's', 0.14, { rx: 4, sw: 2 }) + R_(774, 300, 52, 46, 's', 1, { fill: '#0a0c10', sw: 2, rx: 0 }) + C_(800, 258, 34, 'ex', 0.2, { sw: 2.5 }) +
          cross(860, 262, 'r', 22) + t(800, 420, 'if it doesn\'t fit,', { a: 'middle', s: 15, c: 'p' }) + t(800, 440, 'don\'t force it', { a: 'middle', s: 15, c: 'p' }));
    } });

  /* ============ S10 · Adapters and stacked drivers ============ */
  add({ s: 10, ti: 'Every driver is an adapter', b: '2.11',
    tech: 'Puzzle pieces. Step 1: two slate hardware blocks on the left with different jagged right edges: SPI (three notches) and I2C (one wide notch); "adaptee: what the hardware offers". Step 2: a teal adapter slots into each: its left edge mirrors the notches, its right edge is a flat bar listing open close read write ioctl; "adapter: what your code sees". Step 3: a blue "client" box on the right touches both flat edges: same shape ✓.',
    mo: ['Why a common shape matters.', 'Adaptees: the hardware\'s awkward shapes.', 'Adapters: one side fits, the other is standard.', 'The client sees the same shape twice.'],
    vo: "Why does a common driver shape matter? {s1} Hardware hands you an awkward shape. SPI looks like this, and I2C like that. They're the adaptees. {s2} A driver fits that shape on one side, and offers a clean, standard one on the other: open, close, read, write, ioctl. {s3} The client can't tell them apart. That's the adapter pattern, or wrapper: it turns an interface into one that's easier to use, and it often hides an ugly API, or one that keeps changing. Every driver is an adapter.",
    why: 'The adapter pattern, as puzzle pieces in the role colours.',
    svg: () => {
      const notch = (y0, ns) => { let d = ''; let y = y0; ns.forEach(([a, b]) => { d += ` V${y0 + a} H220 V${y0 + b} H240`; }); return d; };
      const blk = (y0, ns, l) => PA(`M80 ${y0} H240${notch(y0, ns)} V${y0 + 120} H80 Z`, 's', { fill: 's', fo: 0.16, sw: 2.5 }) + t(130, y0 + 66, l, { a: 'middle', s: 20, c: 'p', w: 800 });
      const adp = (y0, ns) => { let d = `M240 ${y0}`; ns.forEach(([a, b]) => { d += ` V${y0 + a} H220 V${y0 + b} H240`; }); d += ` V${y0 + 120} H520 V${y0} Z`;
        return PA(d, 'pf', { fill: 'pf', fo: 0.2, sw: 2.5 }) + R_(500, y0, 20, 120, 'pf', 0.5, { rx: 0, sw: 0 }) +
          ['open', 'close', 'read', 'write', 'ioctl'].map((n, i) => t(484, y0 + 22 + i * 20, n, { a: 'end', s: 14, m: 1, c: 'pf', w: 600 })).join('') + t(330, y0 + 66, 'driver', { a: 'middle', s: 17, c: 'pf', w: 800 }); };
      const N1 = [[15, 35], [50, 70], [85, 105]], N2 = [[30, 90]];
      return hd('Every driver is an adapter') +
        frag(1, blk(120, N1, 'SPI') + blk(300, N2, 'I2C') + t(160, 456, 'adaptee:', { a: 'middle', s: 16, c: 's', w: 800 }) + t(160, 478, 'what the hardware offers', { a: 'middle', s: 14, c: 'd' })) +
        frag(2, adp(120, N1) + adp(300, N2) + t(380, 456, 'adapter:', { a: 'middle', s: 16, c: 'pf', w: 800 }) + t(380, 478, 'what your code sees', { a: 'middle', s: 14, c: 'd' })) +
        frag(3, bx(640, 196, 180, 150, 'client', 'ex', { ls: 20 }) + arr(636, 240, 526, 180, 'ex', { sw: 2 }) + arr(636, 300, 526, 360, 'ex', { sw: 2 }) +
          t(730, 380, 'same shape, twice', { a: 'middle', s: 15, c: 'g', w: 700 }) + check(730, 410, 'g', 24) +
          t(600, 470, 'adapter (or wrapper): converts an interface', { s: 15, c: 'p' }) + t(600, 490, 'into one easier for the client to use', { s: 15, c: 'p' }));
    } });

  add({ s: 10, ti: 'Drivers stack', b: '2.11',
    tech: 'A vertical stack: blue Display, teal bar with the five calls, teal Flash, teal bar, teal SPI, copper lines, the slate flash chip. A gold pulse runs down the right side, one step each: step 1 display_open(); step 2 a faint dashed blue box at the left, "Rendering, Text and fonts, Images: init"; step 3 flash_open(); step 4 spi_open(). Step 5: "three adapters deep" and a line on portability.',
    mo: ['Display over flash over SPI.', 'Open the display.', 'Its pieces start up.', 'They open the flash.', 'The flash opens SPI.', 'Three adapters deep.'],
    vo: "Drivers stack. The display uses the flash, the flash uses SPI, and each joint is the same five calls. {s1} Open the display, {s2} and it starts its own pieces, like rendering. {s3} They open the flash, {s4} and the flash opens SPI. {s5} Three adapters deep. Ideally, you could move to a new platform and rework only the bottom.",
    why: 'Stacked adapters, and the open call running down through them.',
    svg: () => {
      const X = 300, W = 300, call = (y, s) => t(660, y + 5, s, { s: 16, m: 1, c: 'a', w: 700 }) + arr(650, y, 610, y, 'a', { sw: 2 });
      return hd('Drivers stack') + stack(X, W) +
        frag(1, call(121, 'display_open()') + ol([X, 96, W, 50], 'a', { sw: 2.5 })) +
        frag(2, box(40, 160, 220, 80, 'ex', { fo: 0.05, rx: 8, sw: 1.8, dash: 1, op: 0.75 }) + t(150, 192, 'Rendering, Text and fonts,', { a: 'middle', s: 13, c: 'ex' }) +
          t(150, 212, 'Images: init', { a: 'middle', s: 13, c: 'ex' }) + arr(290, 128, 220, 160, 'a', { sw: 1.8, dash: 1 }) + arr(220, 240, 290, 210, 'a', { sw: 1.8, dash: 1 })) +
        frag(3, call(211, 'flash_open()') + ol([X, 186, W, 50], 'a', { sw: 2.5 })) +
        frag(4, call(301, 'spi_open()') + ol([X, 276, W, 50], 'a', { sw: 2.5 })) +
        frag(5, t(660, 380, 'three adapters deep', { s: 19, w: 800 }) + t(660, 406, 'portable, maintainable:', { s: 15, c: 'p' }) + t(660, 426, 'change platforms, rework', { s: 15, c: 'p' }) +
          t(660, 446, 'only the bottom', { s: 15, c: 'p' }));
    } });

  add({ s: 10, ti: 'The price of layers', b: '2.11',
    tech: 'A balance on a stand. Step 1: the beam level, grey weights on the left pan: more code, memory, a little delay. Step 2: the level balance fades; the beam tips right, green chips on the right pan: simpler, maintainable, testable, portable. Step 3: footnote "unless you\'re very short on resources" and a teal line on immunity to change.',
    mo: ['Layers aren\'t free.', 'The costs.', 'What you get: it tips green.', 'Usually a good trade.'],
    vo: "Layers aren't free. {s1} Each adapter is more code, and may cost memory and a little delay. {s2} In return, the code is simpler, and easier to maintain, test, and move. {s3} Unless you're very short on resources, that's a good trade. With a consistent interface at each level, the code above is nearly immune to change.",
    why: 'The trade-off, stated honestly.',
    svg: () => {
      const L = ['more code', 'memory', 'a little delay'], R = ['simpler', 'maintainable', 'testable', 'portable'];
      const bal = (dy, withR) => {
        // pans sit on short posts at the beam ends; the weights stack on the pans
        const ly = 290 - dy, ry = 290 + dy, pan = (x, y) => line(x, y, x, y - 26, 'p', { sw: 3 }) + line(x - 90, y - 26, x + 90, y - 26, 'p', { sw: 3 });
        return line(270, ly, 730, ry, 'p', { sw: 4 }) + pan(270, ly) + pan(730, ry) +
          L.map((s, i) => pill(270 - pill.width(s, 14) / 2, ly - 60 - i * 34, s, 'd', { s: 14 })).join('') +
          (withR ? R.map((s, i) => pill(730 - pill.width(s, 14) / 2, ry - 60 - i * 34, s, 'g', { s: 14 })).join('') : '');
      };
      return hd('The price of layers') +
        `<polygon points="500,290 470,470 530,470" fill="${col('s')}" fill-opacity=".14" stroke="${col('s')}" stroke-width="2"/>` + C_(500, 290, 7, 'p', 1, { sw: 0 }) +
        frag(1, fragOut(2, bal(0, false))) + frag(2, bal(36, true)) +
        frag(3, t(500, 506, 'usually a good trade, unless you\'re very short on resources', { a: 'middle', s: 16, c: 'p' }) +
          t(500, 534, 'consistent interfaces at each level: the code above is nearly immune to change', { a: 'middle', s: 15, c: 'pf' }));
    } });

  add({ s: 10, ti: 'Pause: a new memory chip', b: '2.11',
    tech: 'The stack on the left (Display, Flash, SPI, flash chip). Right: a card "The SPI flash is replaced by an I2C EEPROM." and the question "Which layers have to change?". Step 1: the ring. Step 2: the chip redraws as "EEPROM chip"; SPI is covered by a teal "I2C" box and Flash by a teal "EEPROM" box, each with a small red struck old name and ✗ beside it; both bars stay. Step 3: Display gets a green outline ✓ and a grey note: at most, flash calls renamed to EEPROM calls.',
    mo: ['SPI flash → I2C EEPROM. Which layers change?', 'Pause: the ring counts down.', 'The bottom two change.', 'The display doesn\'t.'],
    vo: "Let's test that. The SPI flash is replaced by an I2C EEPROM: a different bus, and a different memory. Which layers have to change? {s1} <gap 4> {s2} Only the bottom two. SPI becomes I2C, and the flash driver becomes an EEPROM driver, with the same five calls on top. {s3} The display talks to open, read and write, and those didn't change. At most, its flash calls get renamed. That's the payoff of everything in this video.",
    why: 'Pause beat 3: the viewer predicts how far a hardware change reaches.',
    svg: () => {
      const X = 140, W = 300, swap = (y, nw, old) => cover(X - 2, y - 2, W + 4, 54) + bx(X, y, W, 50, nw, 'pf', { ls: 17 }) +
        t(X - 14, y + 30, old, { a: 'end', s: 14, c: 'r', w: 700 }) + line(X - 16 - old.length * 7.6, y + 25, X - 12, y + 25, 'r', { sw: 2 }) + cross(X - 30 - old.length * 7.6, y + 32, 'r', 18);
      return hd('Pause: a new memory chip') + stack(X, W) +
        card(520, 110, 360, 'The SPI flash is replaced\nby an I2C EEPROM.', { h: 76, s: 18 }) +
        t(520, 240, 'Which layers have to change?', { s: 21, w: 800, c: 'a' }) +
        ringAt(1) +
        frag(2, cover(X + 28, 358, W - 56, 64) + bx(X + 30, 360, W - 60, 60, 'EEPROM chip', 's', { ls: 16, sw: 2.5 }) +
          swap(276, 'I2C', 'SPI') + swap(186, 'EEPROM', 'Flash') +
          t(520, 300, 'only the bottom two:', { s: 17, c: 'r', w: 700 }) + t(520, 324, 'same five calls on top', { s: 16, c: 'pf' })) +
        frag(3, ol([X, 96, W, 50], 'g', { sw: 3 }) + check(X + W + 24, 128, 'g', 26) +
          t(520, 380, 'Display: unchanged', { s: 17, c: 'g', w: 700 }) + t(520, 404, 'at most: flash calls renamed', { s: 15, c: 'd' }) + t(520, 424, 'to EEPROM calls', { s: 15, c: 'd' }));
    } });

  /* ============ S11 · Outro ============ */
  add({ s: 11, ti: 'Four sketches, two changes', b: '2.12',
    tech: 'Left: four recap cells (2 × 2), one per step, each a small box-only thumbnail of its diagram and a short line. Step 5: a teal bar across the foot with two lines. Right: a compact layering diagram (with the serial-number flash split off). Step 6: the two cold-open cards drop above it; the first lights only the flash driver boxes in gold, the second only the serial-number boxes; nothing else lights. Step 7: the end line "Purpose-Built · video 2 of 11".',
    mo: ['Four sketches.', 'Context.', 'Block.', 'Organigram.', 'Layering.', 'Hide what changes; every driver is an adapter.', 'The two changes land in one place each.', 'Purpose-Built · video 2 of 11.'],
    vo: "So, four sketches. {s1} Context: who and what the device talks to. {s2} Block: the chips, the wires, and the code from the wires up. {s3} Organigram: who tells whom what to do. Watch for two bosses. {s4} Layering: size is complexity, and boxes that only touch each other can merge. {s5} Ask what will change, and hide it in one box. Every driver is an adapter. {s6} Back to the two changes. The new flash chip stops at the flash drivers. The serial number stops at its own small boxes. {s7} Same two changes. This time, you know exactly where they land.",
    why: 'The video in four lines, and the cold open answered.',
    svg: () => {
      const cell = (i, f, c, name, body, thumb) => { const x = 40, y = 80 + i * 80;
        return frag(f, box(x, y, 90, 64, c, { fo: 0.05, rx: 6, sw: 1.5 }) + thumb(x, y) + t(x + 106, y + 26, name, { s: 17, w: 800, c }) + t(x + 106, y + 50, body, { s: 14, c: 'p' })); };
      const mb = (x, y, w, h, c) => R_(x, y, w, h, c, 0.25, { rx: 2, sw: 1.2 });
      const thC = (x, y) => mb(x + 8, y + 10, 22, 14, 'ex') + mb(x + 56, y + 10, 24, 14, 's') + mb(x + 8, y + 42, 22, 14, 'p') + mb(x + 56, y + 42, 24, 14, 'p') +
        line(x + 30, y + 17, x + 56, y + 17, 'd', { sw: 1.2 }) + line(x + 19, y + 24, x + 19, y + 42, 'd', { sw: 1.2 }) + line(x + 68, y + 24, x + 68, y + 42, 'a', { sw: 1.2 });
      const thB = (x, y) => mb(x + 4, y + 22, 14, 22, 's') + R_(x + 24, y + 8, 50, 48, 's', 0.05, { rx: 3, sw: 1.2 }) + mb(x + 28, y + 26, 10, 12, 'pf') + mb(x + 42, y + 14, 12, 10, 'ex') + mb(x + 42, y + 30, 12, 10, 'ex') + mb(x + 58, y + 14, 10, 34, 'ex') + mb(x + 78, y + 22, 8, 22, 's');
      const thO = (x, y) => mb(x + 36, y + 6, 18, 10, 'ex') + [14, 38, 62].map(u => mb(x + u, y + 26, 14, 10, 'ex') + line(x + 45, y + 16, x + u + 7, y + 26, 'd', { sw: 1 })).join('') +
        mb(x + 14, y + 46, 14, 10, 'pf') + mb(x + 62, y + 46, 14, 10, 'pf') + line(x + 21, y + 36, x + 21, y + 46, 'd', { sw: 1 }) + line(x + 69, y + 36, x + 69, y + 46, 'd', { sw: 1 });
      const thL = (x, y) => mb(x + 8, y + 6, 74, 10, 'ex') + [8, 28, 48, 66].map(u => mb(x + u, y + 20, 16, 12, 'ex')).join('') + mb(x + 8, y + 36, 56, 10, 'pf') + mb(x + 66, y + 36, 16, 10, 'pf') + mb(x + 8, y + 50, 20, 8, 'pf');
      // the compact layering diagram, right
      const MY = [214, 258, 302, 346], mh = 40, m = (x, w, r, l, c, o = {}) => bx(x, MY[r], w, mh, l, c, { ls: 13, ...o });
      const lay = m(560, 60, 0, 'Logging', 'ex') + m(624, 332, 0, 'Rendering', 'ex') +
        m(560, 60, 1, 'Serial\nnumber', 'ex') + m(624, 66, 1, 'Text and\nfonts', 'ex') + m(694, 56, 1, 'Images', 'ex') + m(754, 76, 1, 'Generated\ngraphics', 'ex') + m(834, 42, 1, 'LCD', 'ex') + m(880, 76, 1, 'Backlight', 'ex') +
        m(560, 60, 2, 'SN\nflash', 'pf') + m(624, 126, 2, 'Flash', 'pf') + m(834, 42, 2, 'I/O', 'pf') + m(880, 76, 2, 'PWM', 'pf') + m(560, 190, 3, 'SPI', 'pf');
      return hd('Four sketches, two changes') +
        cell(0, 1, 'a', 'Context', 'who and what it talks to; nothing inside the boxes', thC) +
        cell(1, 2, 'cu', 'Block', 'the chips, the wires, and the code from the wires up', thB) +
        cell(2, 3, 'rd', 'Organigram', 'who tells whom what to do; watch for two bosses', thO) +
        cell(3, 4, 'sp', 'Layering', 'size is complexity; boxes that only touch can merge', thL) +
        lay +
        frag(5, R_(40, 410, 500, 74, 'pf', 0.12, { rx: 8, sw: 1.8 }) + t(56, 440, 'Ask what will change, and hide it in one box.', { s: 16, w: 700 }) +
          t(56, 466, 'Every driver is an adapter: open, close, read, write, ioctl.', { s: 15, c: 'pf', w: 600 })) +
        frag(6, card(560, 124, 186, 'The flash chip\nis changing.', { s: 14, h: 52, ty: 22, c: 'a' }) + card(762, 124, 194, 'Every unit needs\na serial number.', { s: 14, h: 52, ty: 22, c: 'g' }) +
          ol([560, MY[2], 60, mh], 'a', { sw: 3, p: 3 }) + ol([624, MY[2], 126, mh], 'a', { sw: 3, p: 3 }) +
          ol([560, MY[1], 60, mh], 'g', { sw: 3, p: 3 }) + ol([560, MY[2], 60, mh], 'g', { sw: 2, p: 7 }) +
          t(560, 410, 'each change lands in one place;', { s: 15, c: 'p', w: 700 }) + t(560, 430, 'nothing else lights up', { s: 15, c: 'p', w: 700 })) +
        frag(7, R_(0, 500, 1000, 62.5, '#111318', 0.97, { sw: 0, rx: 0 }) + t(500, 528, 'Same two changes. This time, you know exactly where they land.', { a: 'middle', s: 19, w: 700 }) +
          t(500, 552, 'Purpose-Built · video 2 of 11', { a: 'middle', s: 14, c: 'd' }));
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
