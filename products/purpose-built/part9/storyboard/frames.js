/* Storyboard data: one entry per frame. Purpose-Built · video 9 of 11, "Divide by 200,000" (OUTLINE.md Part 9).
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§9.x)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap N> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   The video never mentions the documents it is drawn from. No code was compiled or run. Every timer number on screen is
   the outline's hand-checked arithmetic (4 MHz clock, divide-by amounts); the 13 Hz, 26 Hz, 8 Hz and 200 Hz numbers are the
   video's own, worked with the same method. Code that is the video's own (the loops, the ISR sketches, the commented-out
   example) is pseudo-code or marked "for example"; the outro's C function is the source's. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, check, cross, ring, cc, code, panel, cells, chip, R_, PA, pl, col, n1, BG,
    mcu, wire, led, button, gnd, reg, scope, wave, analog, mod, person } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Where the time comes from', fam: 'a' },
    { id: 'S2', name: 'Timer pieces', fam: 'sp' },
    { id: 'S3', name: 'The math: 20 Hz', fam: 'sp' },
    { id: 'S4', name: 'A difficult goal: 17 Hz', fam: 'a' },
    { id: 'S5', name: 'A long wait: 13 Hz', fam: 'rd' },
    { id: 'S6', name: 'Using the timer', fam: 'ex' },
    { id: 'S7', name: 'Pulse-width modulation', fam: 'a' },
    { id: 'S8', name: 'Shipping the product', fam: 'pf' },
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
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const mono = (x, y, s, o = {}) => t(x, y, s, { s: 16, m: 1, ...o });
  const ringAt = f => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }));
  const PAUSE = 'Pause beat: the question stays on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>); the answer appears at the next step.';
  // the example chip, as a header line on every math frame
  const hdr = (y = 80) => t(40, y, 'our example chip · 4 MHz clock · prescaler ≤ 1,023 (10 bits) · compare ≤ 255 (8-bit timer)', { s: 13, m: 1, c: 'd' });
  // the divide-by footnote (gold), kept on the math frames after it is introduced
  const foot = (y = 548) => t(40, y, 'In the math, prescaler and compare mean "divide by". A register that counts from 0 holds one less.', { s: 13, c: 'a', op: 0.85 });
  // an opaque ground, for overlays that replace what is under them
  const ground = (x, y, w, h, rx = 6) => R_(x, y, w, h, BG, 1, { rx, sw: 0 });
  // the title band
  const titleBand = () => ground(0, 196, 1000, 160, 0) +
    t(500, 282, 'Divide by 200,000', { a: 'middle', s: 58, w: 800 }) + t(500, 324, 'Purpose-Built · video 9 of 11', { a: 'middle', s: 18, c: 'd' });
  // a compact row of bit cells (a register's size at a glance): n cells, 'fill' of them set from the right; o: cw, ch, c, hi { i: colour }
  const bitbar = (x, y, n, c = 'sp', o = {}) => {
    const cw = o.cw || 14, ch = o.ch || 22, gp = 3, ng = 5, fill = o.fill != null ? o.fill : n;
    let s = '';
    for (let i = 0; i < n; i++) { // i = 0 is the leftmost (top) bit
      const b = n - 1 - i, xx = x + i * (cw + gp) + Math.floor(i / 4) * ng, C = (o.hi && o.hi[b]) || c;
      s += R_(xx, y, cw, ch, C, b < fill ? 0.5 : 0.06, { rx: 3, sw: 1.4 });
    }
    return s;
  };
  bitbar.w = (n, o = {}) => n * ((o.cw || 14) + 3) - 3 + Math.floor((n - 1) / 4) * 5;
  // the timer flowchart as a compact tracker column (right side of the 17 Hz and 13 Hz frames)
  const TRK = ['factors?', 'min prescaler', 'fits?', 'compare', 'error OK?', 'double it?', 'brute force'];
  const TOUT = { 0: 'done', 2: 'exception', 4: 'done' };
  const TX = 748, TY = 132, TW = 124, TS = 38;
  const tNode = (i, c = 'd') => ground(TX, TY + i * TS, TW, 26, 13) + pill(TX, TY + i * TS, TRK[i], c, { s: 13, h: 26, w: TW, fo: c === 'd' ? 0.05 : 0.2 });
  const tOut = (i, c = 'd') => { const w = TOUT[i] === 'exception' ? 92 : 62; return ground(TX + TW + 22, TY + i * TS, w, 26, 13) + pill(TX + TW + 22, TY + i * TS, TOUT[i], c, { s: 13, h: 26, w, fo: c === 'd' ? 0.05 : 0.2 }); };
  const track = (st = {}) => t(TX, TY - 14, 'the flowchart', { s: 13, c: 'd', w: 700 }) +
    TRK.map((_, i) => (i ? line(TX + TW / 2, TY + i * TS - 12, TX + TW / 2, TY + i * TS, 'k', { sw: 1.5 }) : '') + tNode(i, st[i])).join('') +
    Object.keys(TOUT).map(i => line(TX + TW, TY + i * TS + 13, TX + TW + 22, TY + i * TS + 13, 'k', { sw: 1.5 }) + tOut(+i, st['o' + i])).join('');
  // a marketing person holding a card
  const mkt = (x, y, o = {}) => person(x, y, { l: 'marketing', ...o });
  // a down-pointing factor tree: a number splitting into two
  const tree = (x, y, top, l, r, o = {}) => {
    const dx = o.dx || 110, dy = o.dy || 64, c = o.c || 'p';
    return t(x, y, top, { a: 'middle', s: o.s || 20, m: 1, c, w: 700 }) +
      line(x - 12, y + 10, x - dx + 12, y + dy - 22, o.lc || 'd', { sw: 2 }) + line(x + 12, y + 10, x + dx - 12, y + dy - 22, o.lc || 'd', { sw: 2 }) +
      t(x - dx, y + dy, l, { a: 'middle', s: o.s || 20, m: 1, c: o.cl || 'sp', w: 700 }) + t(x + dx, y + dy, r, { a: 'middle', s: o.s || 20, m: 1, c: o.cr || 'sp', w: 700 });
  };
  // a lilac register slot with its limit and the value dropped in
  const slot = (x, y, w, name, lim, v, ok) => box(x, y, w, 64, 'sp', { fo: 0.08, rx: 8 }) +
    t(x + 14, y + 26, name, { s: 15, c: 'sp', w: 700 }) + t(x + 14, y + 48, lim, { s: 13, c: 'd', m: 1 }) +
    (v != null ? t(x + w - 46, y + 42, v, { a: 'end', s: 22, m: 1, w: 700 }) + (ok ? check(x + w - 22, y + 42, 'g', 22) : '') : '');
  // PWM lane: a gold wave with its high share shaded and a dashed average line
  const pwmLane = (x, y, w, h, d, n = 3, o = {}) => wave(x, y, w, h, null, { duty: d, periods: n, ...o }) +
    (o.avg !== false ? line(x, y + h - d * h, x + w, y + h - d * h, 'a', { sw: 1.6, dash: true, op: 0.9 }) : '');
  // a glowing LED dot (brightness b from 0 to 1), drawn about its centre
  const glow = (x, y, b, c = 'ex', r = 16) => `<circle cx="${x}" cy="${y}" r="${r + 12}" fill="${col(c)}" fill-opacity="${n1(0.22 * b)}"/>` +
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${col(c)}" fill-opacity="${n1(0.12 + 0.8 * b)}" stroke="${col(c)}" stroke-width="2"/>`;
  // the brute-force sweep: every prescaler from 923 to 1,023, compare rounded to nearest, error in percent
  const SWEEP = (() => { const r = []; for (let p = 923; p <= 1023; p++) { const c = Math.round(4e6 / (17 * p)), a = 4e6 / (p * c); r.push([p, c, 100 * Math.abs(17 - a) / 17]); } return r; })();

  /* ============ S0 · Cold open ============ */
  const BO = { pins: { r: ['LED', 'BTN'] }, sub: 'microcontroller', w: 200, h: 170, pitch: 90 };
  add({ s: 0, ti: 'Where we are', b: '9.1',
    tech: 'Refresher. Left, inside a faint dashed board outline: the slate microcontroller with two copper pins (LED, BTN); an LED from one pin to ground, a push button from the other to ground. Step 1: the old main loop as a blue pseudo-code card (toggle when enough time has passed; a press halves the delay). Step 2: a lilac 8-bit register row, caption "an address whose bits drive the hardware". Step 3: a copper pin with a rose arrow into a rose function box, caption "the hardware calls your code".',
    mo: ['The board: an LED and a button.', 'The old main loop.', 'A register.', 'An interrupt.'],
    vo: "Here's where we are. A small board: a microcontroller, an LED on one pin, and a button on another. {s1} The main loop toggles the LED whenever it gets around to it, and a button press makes it blink faster. {s2} Two ideas carry everything that follows. A register is an address whose bits drive the hardware. {s3} And an interrupt is the hardware calling a function of yours, the moment something happens.",
    why: 'Gives a newcomer the four things the video builds on, without pointing anywhere else.',
    svg: () => {
      const MX = 70, MY = 120, [ax, ay] = mcu.pin(MX, MY, BO, 'r', 0), [bx, by] = mcu.pin(MX, MY, BO, 'r', 1);
      const [la, lb] = led.ends(400, ay), [ba, bb] = button.ends(400, by);
      return hd('Where we are') +
        box(40, 96, 500, 250, 's', { fo: 0.03, rx: 16, dash: 1, sw: 1.5 }) + t(56, 334, 'the board', { s: 13, c: 'd' }) +
        mcu(MX, MY, BO) + wire([[ax, ay], la]) + led(400, ay, { l: 'LED', c: 'ex' }) + wire([lb, [480, ay], [480, ay + 14]]) + gnd(480, ay + 14) +
        wire([[bx, by], ba]) + button(400, by, { l: 'button' }) + wire([bb, [480, by], [480, by + 14]]) + gnd(480, by + 14) +
        frag(1, code(570, 120, ['while (1) {', '    if (enough time has passed)', '        toggle the LED;', '    if (button pressed)', '        halve the delay;', '}'], 'ex', { s: 15, title: 'the main loop, so far' })) +
        frag(2, reg(190, 420, { n: 8, bits: 0b00100001, name: 'a register' }) + cap(190, 490, 'an address whose bits drive the hardware', { s: 16, c: 'sp' })) +
        frag(3, t(660, 440, 'pin', { a: 'end', s: 13, m: 1, c: 'cu' }) + R_(666, 432, 26, 7, 'cu', 0.9, { rx: 1.5, sw: 0 }) +
          arr(698, 436, 750, 436, 'rd', { sw: 2.5 }) + mod(756, 408, 190, 56, 'your function', { c: 'isr', ls: 16 }) +
          cap(640, 490, 'an interrupt: the hardware\ncalls your code', { s: 16, c: 'rd' }));
    } });

  const UNEVEN = [[0, 1], [0.07, 0], [0.19, 1], [0.24, 0], [0.4, 1], [0.47, 0], [0.55, 1], [0.69, 0], [0.75, 1], [0.86, 0], [0.92, 1]];
  add({ s: 0, ti: 'Three exact blink rates', b: '9.1',
    tech: 'Right: a small scope with the LED line toggling at uneven intervals, caption "whenever the loop gets to it". Step 1: the marketing icon and its card: 6.5 Hz · 8.5 Hz · 10 Hz, precisely. Step 2: a strip across the foot: one second of a 10 Hz blink (ten on-off periods), a tick under each of its 20 edges; "10 Hz blink = 20 toggles a second" in gold; under it the three rates doubled. Step 3: the title band.',
    mo: ['The blink is uneven.', 'Marketing: three exact rates.', 'A blink is two toggles.', 'Title: Divide by 200,000.'],
    vo: "Right now the blink is uneven. The LED toggles when the loop gets to it. {s1} Then marketing comes back. The button should step through three exact blink rates: six and a half, eight and a half, and ten hertz. Whenever it gets around to it isn't good enough any more. For the first time, the software has to keep time. {s2} One blink is an on and an off. So a 10 Hz blink means 20 toggles a second. Eight and a half means 17, and six and a half means 13. Hold on to that 20. {s3} This video is about hitting those numbers exactly, with a timer.",
    why: 'The hook: a precise-time requirement arrives, and the blink-to-toggle doubling is settled once.',
    svg: () => {
      const WX = 150, WW = 700;
      let ticks = '';
      for (let i = 0; i < 20; i++) ticks += line(WX + i * WW / 20, 418, WX + i * WW / 20, 428, 'a', { sw: 2 });
      return hd('A new request') +
        scope(560, 128, 360, 130, { ch: 'LED', t: 'whenever the loop gets to it' }) + wave(580, 160, 320, 70, UNEVEN, { c: 'a' }) +
        frag(1, mkt(100, 180) + box(170, 122, 340, 120, 'a', { fo: 0.06, rx: 8 }) + t(190, 156, 'Blink at exactly', { s: 17 }) +
          t(190, 192, '6.5 Hz · 8.5 Hz · 10 Hz', { s: 22, m: 1, c: 'a', w: 700 }) + t(190, 224, 'the button picks one', { s: 15, c: 'd' })) +
        frag(2, wave(WX, 340, WW, 60, '10'.repeat(10)) + ticks + line(WX, 438, WX + WW, 438, 'd', { sw: 1.5 }) + t(WX + WW / 2, 456, 'one second', { a: 'middle', s: 13, c: 'd' }) +
          t(WX - 12, 376, 'LED', { a: 'end', s: 14, m: 1, c: 'a', w: 600 }) +
          t(500, 494, '10 Hz blink = 20 toggles a second', { a: 'middle', s: 22, c: 'a', w: 700 }) +
          t(500, 526, '6.5 Hz ⇒ 13 · 8.5 Hz ⇒ 17 · 10 Hz ⇒ 20 interrupts a second', { a: 'middle', s: 15, m: 1, c: 'p' })) +
        frag(3, titleBand());
    } });

  /* ============ S1 · Where the time comes from ============ */
  add({ s: 1, ti: 'A timer is a counter', b: '9.2',
    tech: 'Left: a scope panel; along its foot a gold clock (eight cycles), above it a lilac cell per cycle counting 0 … 7; under the scope the 8-bit counter register holding 7, and a slate caption "runs in the silicon, beside your code, not in it". Step 1, right: a slate crystal can (8 MHz) on a copper trace into a chip outline; inside, a PLL box (× 9) whose fast gold wave fans out to the core and the timers; caption "8 MHz in, 72 MHz out (for example)". Step 2: an internal RC block, its gold wave drifting against a faint dashed reference.',
    mo: ['A clock feeds a counter.', 'A crystal and a PLL.', 'An internal RC oscillator drifts.'],
    vo: "A timer is a counter fed by a clock: every tick, the count goes up by one. It runs in the silicon, beside your code, so counting costs your code nothing. But it's only as precise as its clock. {s1} So where does that clock come from? Most chips multiply a slow, cheap crystal up with a phase-locked loop, a PLL. Eight megahertz in, seventy-two out, say. {s2} Many small chips skip the crystal and use an internal RC oscillator. It's cheaper, but it drifts, and drift becomes error in anything timed.",
    why: 'What a timer is, and why its precision is the clock\'s precision.',
    svg: () => {
      const SX = 48, SW = 420, cwid = SW / 8;
      const wob = u => Math.sin(2 * Math.PI * (9 * u + 1.6 * u * u));
      return hd('A timer is a counter') +
        scope(SX, 110, SW, 170) + t(SX + 10, 130, 'counter', { s: 13, m: 1, c: 'sp', w: 700 }) + t(SX + 10, 222, 'clock', { s: 13, m: 1, c: 'a', w: 700 }) +
        cells(SX + 5, 150, [0, 1, 2, 3, 4, 5, 6, 7], { w: cwid - 10, h: 34, gap: 10, c: 'sp', s: 16 }) +
        wave(SX + 8, 232, SW - 16, 36, '10'.repeat(8)) +
        reg(SX + 24, 346, { n: 8, bits: 7, name: 'counter = 7', np: 'top' }) +
        t(SX, 424, 'runs in the silicon,\nbeside your code, not in it', { s: 16, c: 's', w: 600 }) +
        frag(1, box(530, 120, 72, 46, 's', { fo: 0.2, rx: 12, l: '8 MHz', ls: 14, lm: 1 }) + t(566, 186, 'crystal', { a: 'middle', s: 13, c: 'd' }) +
          wire([[602, 143], [640, 143]]) + box(640, 120, 310, 190, 's', { fo: 0.04, rx: 12, sw: 1.8 }) + t(656, 296, 'inside the chip', { s: 13, c: 'd' }) +
          box(662, 136, 80, 44, 's', { fo: 0.18, l: 'PLL', ls: 16 }) + t(702, 198, '× 9', { a: 'middle', s: 14, m: 1, c: 'd' }) +
          arr(742, 158, 770, 158, 'a') + wave(774, 146, 60, 24, '10'.repeat(9), { sw: 1.6 }) + t(804, 140, '72 MHz', { a: 'middle', s: 13, m: 1, c: 'a', w: 700 }) +
          arr(840, 158, 868, 140, 'a', { sw: 2 }) + arr(840, 158, 868, 214, 'a', { sw: 2 }) +
          box(872, 124, 66, 32, 's', { l: 'core', ls: 14 }) + box(872, 200, 66, 32, 's', { l: 'timers', ls: 14 }) +
          cap(640, 336, '8 MHz in, 72 MHz out (for example)', { s: 15, c: 'a' })) +
        frag(2, box(530, 392, 110, 54, 's', { fo: 0.18, l: 'internal RC', ls: 15 }) +
          analog(660, 384, 290, 70, u => Math.sin(2 * Math.PI * 9 * u), { c: 'd', dash: 1, sw: 1.4, op: 0.6 }) +
          analog(660, 384, 290, 70, wob, { c: 'a' }) + t(660, 478, 'cheaper, no crystal, but it drifts', { s: 15, c: 'p' }) +
          t(660, 500, 'dashed: where the edges should be', { s: 13, c: 'd' }));
    } });

  add({ s: 1, ti: 'Divide by 200,000', b: '9.2',
    tech: 'Three stat lines in mono, the way engineers describe a chip (STM32F103 … 72 MHz; MSP430G2201 … 16 MHz) and a dim caption: the clock is the most instructions a second; real code can be slower. Step 1: the third line, our example chip, 8-bit, 4 MHz, in a gold box. Step 2: 4,000,000 Hz ÷ 20 Hz = 200,000, large. Step 3: three bit bars: the 8-bit timer (max 255, red ✗), the 16-bit timer (max 65,535, red ✗), and the 18 bits that 200,000 needs (gold). Step 4: a gold line: the fix, a prescaler.',
    mo: ['How engineers describe a chip.', 'Our example chip.', 'The division we need.', 'No timer counts that high.', 'The fix: a prescaler.'],
    vo: "Engineers describe a chip in one breath: the part, how many bits, and the clock. An STM32F103, 32-bit, 72 megahertz. An MSP430, 16-bit, 16 megahertz. {s1} Our example chip is small: 8-bit, with a 4 MHz clock. {s2} For a 20 Hz interrupt, the timer has to divide four million ticks a second down to twenty. That's dividing by two hundred thousand. {s3} The chip has two 8-bit timers and a 16-bit one. An 8-bit counter tops out at 255, the 16-bit one at 65,535. Two hundred thousand needs eighteen bits. None of them can count that high. {s4} The fix is called a prescaler.",
    why: 'States the example chip once, and the problem that the prescaler solves.',
    svg: () => {
      const BX = 250;
      const row = (y, lab, n, lim, c, ok) => t(BX - 16, y + 17, lab, { a: 'end', s: 15, c: 'p', w: 600 }) + bitbar(BX, y, n, c) +
        t(BX + bitbar.w(n) + 18, y + 17, lim, { s: 16, m: 1, c: ok ? 'a' : 'r', w: 700 }) + (ok ? '' : cross(BX + bitbar.w(n) + 18 + lim.length * 9.6 + 22, y + 18, 'r', 20));
      return hd('How fast, and how far') +
        mono(60, 110, 'STM32F103 (Cortex-M3), 32-bit, 72 MHz', { s: 17, c: 'p' }) + mono(60, 142, 'MSP430G2201, 16-bit, 16 MHz', { s: 17, c: 'p' }) +
        cap(560, 126, 'the clock: the most instructions\na second; real code can be slower', { s: 14 }) +
        frag(1, box(46, 156, 390, 36, 'a', { fo: 0.08, rx: 8 }) + mono(60, 180, 'our example chip, 8-bit, 4 MHz', { s: 17, c: 'a', w: 700 })) +
        frag(2, t(500, 254, '4,000,000 Hz ÷ 20 Hz = 200,000', { a: 'middle', s: 32, m: 1, w: 700 })) +
        frag(3, row(300, '8-bit timer', 8, 'max 255', 'sp') + row(344, '16-bit timer', 16, 'max 65,535', 'sp') + row(388, '200,000 needs', 18, '18 bits', 'a', 1)) +
        frag(4, t(500, 476, 'The fix: divide the clock before the counter sees it.', { a: 'middle', s: 20, c: 'a', w: 700 }) +
          t(500, 504, 'That divider is the prescaler.', { a: 'middle', s: 17, c: 'p' }));
    } });

  /* ============ S2 · Timer pieces ============ */
  // the four-lane panel shared by the prescaler frame and pause beat 1: 16 system-clock cycles, 8 prescaled cycles
  const LX = 226, LW = 720, LS = LW / 8;
  const L1 = 142, L2 = 214, L3 = 268, L4 = 332;
  const lanes = (o = {}) => {
    let guides = '';
    for (let k = 0; k <= 8; k++) guides += line(LX + k * LS, 132, LX + k * LS, o.low || 372, 'd', { sw: 1, dash: true, op: 0.45 });
    return scope(LX - 10, 122, LW + 20, 262, { nx: 16, ny: 6 }) + t(LX - 22, L1 + 22, 'system clock', { a: 'end', s: 15, c: 'a', w: 700 }) +
      wave(LX, L1, LW, 32, '10'.repeat(16)) +
      frag(o.f2 || 0, t(LX - 22, L2 + 22, 'prescaler = 2', { a: 'end', s: 15, c: 'sp', w: 700 }) + wave(LX, L2, LW, 32, '1100'.repeat(8)) + guides);
  };
  const tcells = (vals, o = {}) => cells(LX + 6, L3, vals, { w: LS - 12, h: 36, gap: 12, c: 'sp', s: 17, ...o });
  add({ s: 2, ti: 'Prescaler, counter, compare', b: '9.3',
    tech: 'Redraw of the prescaler diagram on one scope panel, built lane by lane: the system clock (16 cycles, gold); step 1: the prescaled clock (prescaler = 2) below it, faint dashed guides joining the slow edges; step 2: the timer\'s lilac cells 0 … 7, one per slow cycle; step 3: compare = 3: a mark under each cell, ≠ ≠ ≠ = ≠ ≠ ≠ ≠, the = cell outlined green. Caption under the panel: on a match, something happens; the timer keeps counting or resets.',
    mo: ['The system clock.', 'Prescaler 2: half speed.', 'The counter climbs.', 'Compare 3: a match.'],
    vo: "Here's how the pieces fit. Along the top, the system clock, ticking. {s1} The prescaler divides that clock before the counter ever sees it. With a prescaler of two, the counter's clock runs at half speed: one tick for every two above. {s2} The counter climbs on the slow clock: zero, one, two, three, and on up. {s3} And the compare register watches. Set it to three. On every tick, the timer asks: is the count equal to three? No, no, no, yes. That match is where something happens. Then the timer keeps counting, or resets to zero, depending on how you set it up.",
    why: 'The three parts of a timer, in the order a tick passes through them.',
    svg: () => hd('Prescaler, counter, compare') + lanes({ f2: 1 }) +
      frag(2, t(LX - 22, L3 + 24, 'timer', { a: 'end', s: 15, c: 'sp', w: 700 }) + tcells([0, 1, 2, 3, 4, 5, 6, 7])) +
      frag(3, t(LX - 22, L4 + 24, 'compare = 3', { a: 'end', s: 15, c: 'sp', w: 700 }) +
        [0, 1, 2, 3, 4, 5, 6, 7].map(k => t(LX + k * LS + LS / 2, L4 + 26, k === 3 ? '=' : '≠', { a: 'middle', s: 22, m: 1, c: k === 3 ? 'g' : 'd', w: 700 })).join('') +
        box(LX + 3 * LS + 3, L3 - 4, LS - 6, 44 + 64, 'g', { fo: 0.06, rx: 8, sw: 2.5 }) +
        t(LX + 3 * LS + LS / 2, L4 + 54, 'match', { a: 'middle', s: 14, c: 'g', w: 700 }) +
        t(500, 440, 'On a match, something happens. Then the timer keeps counting, or resets to 0.', { a: 'middle', s: 17, c: 'p' })) });

  add({ s: 2, ti: 'Pause: ticks between matches', b: '9.3',
    tech: 'The same panel; the timer lane now resets on a match: cells 0, 1, 2, 3, then four "?" cells. Step 1: the question under the panel. Step 2: the ring. Step 3: the ? cells fill 0, 1, 2, 3 (opaque overlay); = marks under both 3s; a gold bracket between the clock lanes from one match to the next, the eight system-clock ticks under it numbered 1 … 8; answer line: 8, not 6. ' + PAUSE,
    mo: ['Reset on match: 0, 1, 2, 3, then?', 'The question.', 'Pause: the ring counts down.', 'Eight ticks, not six.'],
    vo: "Now set the timer to reset on a match. The count goes zero, one, two, three, and then? {s1} Prescaler two, compare three, reset on match. How many ticks of the system clock pass from one match to the next? {s2} <gap 4> {s3} Not six. Eight. After three, the counter goes back to zero, so it visits zero, one, two and three: four counts, two clock ticks each. Counting from zero adds one.",
    why: 'Pause beat 1: the off-by-one that every later number depends on.',
    svg: () => {
      const b0 = LX + 4 * LS, b1 = LX + 8 * LS;
      let nums = '';
      for (let j = 0; j < 8; j++) nums += t(b0 + (j + 0.5) * LS / 2, 197, String(j + 1), { a: 'middle', s: 13, m: 1, c: 'a', w: 700 });
      return hd('Reset on match') + lanes() +
        t(LX - 22, L3 + 24, 'timer', { a: 'end', s: 15, c: 'sp', w: 700 }) + t(LX - 22, L3 + 44, 'reset at 3', { a: 'end', s: 13, c: 'd' }) +
        tcells([0, 1, 2, 3, '?', '?', '?', '?'], { tc: { 4: 'd', 5: 'd', 6: 'd', 7: 'd' } }) +
        frag(1, t(500, 430, 'Prescaler 2, compare 3, reset on match.', { a: 'middle', s: 19, w: 700 }) +
          t(500, 458, 'How many system-clock ticks from one match to the next?', { a: 'middle', s: 19, w: 700 })) +
        ringAt(2) +
        frag(3, ground(LX + 4 * LS, L3 - 2, 4 * LS, 42) + cells(LX + 4 * LS + 6, L3, [0, 1, 2, 3], { w: LS - 12, h: 36, gap: 12, c: 'sp', s: 17 }) +
          [3, 7].map(k => t(LX + k * LS + LS / 2, L4 + 26, '=', { a: 'middle', s: 22, m: 1, c: 'g', w: 700 }) + box(LX + k * LS + 3, L3 - 4, LS - 6, 44, 'g', { fo: 0.06, rx: 8, sw: 2.5 })).join('') +
          PA(`M${b0} 186 V180 H${b1} V186`, 'a', { sw: 2 }) + nums +
          t(500, 506, '8 ticks, not 6: the counter visits 0, 1, 2, 3, two clock ticks each.', { a: 'middle', s: 20, c: 'a', w: 700 }));
    } });

  add({ s: 2, ti: 'Counting from zero adds one', b: '9.3',
    tech: 'Top: four lilac cells 0 → 1 → 2 → 3 with a curved arrow back to 0: "compare 3 ⇒ divides by 4". Step 1: a two-column table, "the register holds" (lilac) vs "it divides by" (gold): compare 3 ⇒ 4; prescaler 1 ⇒ 2; compare 199 ⇒ 200; prescaler 999 ⇒ 1,000; a dim note: check your manual. Step 2: an 8-bit register all ones, "overflow-only timers: an implied match at 255, so they divide by 256". Step 3: the gold footnote, which stays on the math frames that follow.',
    mo: ['Reset at 3: four counts.', 'Registers hold one less.', 'Overflow: divide by 256.', 'The footnote.'],
    vo: "That off-by-one matters. A counter that starts at zero and resets at N takes N plus one steps, so compare three divides by four. {s1} Many prescaler registers work the same way. So from here on, prescaler and compare in the math mean how much each one divides by. The register holds one less: to divide by a thousand, write 999. Check your manual, because not every chip counts from zero. {s2} Some timers only act when they overflow. That's an implied match at 255 for an 8-bit timer, so they divide by 256. {s3} So: in the math, divide-by amounts. In the register, one less.",
    why: 'Turns pause beat 1 into the rule the arithmetic uses from here on.',
    svg: () => {
      const TX0 = 560;
      const trow = (y, a, b) => mono(TX0, y, a, { c: 'sp' }) + mono(TX0 + 250, y, '⇒  ÷ ' + b, { c: 'a', w: 700 });
      return hd('Counting from zero adds one') +
        cells(60, 110, [0, 1, 2, 3], { w: 56, h: 44, gap: 30, c: 'sp', s: 20 }) +
        [0, 1, 2].map(k => arr(60 + k * 86 + 58, 132, 60 + k * 86 + 84, 132, 'd', { sw: 2, h: 8 })).join('') +
        PA('M342 156 Q342 196 210 196 Q88 196 88 160', 'd', { sw: 2 }) + arr(88, 166, 88, 158, 'd', { sw: 2, h: 8 }) +
        t(60, 236, 'compare 3, reset on match ⇒ four counts ⇒ divides by 4', { s: 17, c: 'p' }) +
        frag(1, t(TX0, 112, 'the register holds', { s: 15, c: 'sp', w: 700 }) + t(TX0 + 250, 112, 'it divides by', { s: 15, c: 'a', w: 700 }) +
          line(TX0, 122, TX0 + 400, 122, 'k', { sw: 1.5 }) +
          trow(150, 'compare 3', '4') + trow(180, 'prescaler 1', '2') + trow(210, 'compare 199', '200') + trow(240, 'prescaler 999', '1,000') +
          cap(TX0, 272, 'Not every chip counts from 0: check your manual.', { s: 14 })) +
        frag(2, reg(220, 336, { n: 8, bits: 255, name: '8-bit' }) +
          t(60, 418, 'Overflow-only timers: an implied match at 255 (2^8 − 1),', { s: 16, c: 'p' }) +
          t(60, 442, 'so they wrap after 256 counts and divide by 256.', { s: 16, c: 'p' })) +
        frag(3, box(24, 474, 952, 62, 'a', { fo: 0.08 }) +
          t(44, 498, 'In the math, prescaler and compare mean "divide by". A register that counts from 0 holds one less:', { s: 15, c: 'a', w: 600 }) +
          t(44, 522, 'divide by 1,000 ⇒ write 999. Check your manual.', { s: 15, c: 'a', w: 600 }));
    } });

  const TREG = [['COUNTER', 'ticks so far'], ['COMPARE', 'the target (often 2 or 3)'], ['ACTION', 'what to do on a match'], ['CLOCK', 'which clock comes in'],
    ['PRESCALER', 'divides that clock'], ['CONTROL', 'start, reset'], ['INTERRUPT', 'enable, clear, status']];
  const RY = i => 124 + i * 54;
  add({ s: 2, ti: 'What a timer is made of', b: '9.3',
    tech: 'Left: a slate timer block holding seven register rows (lilac name, a small bit bar, a dim job). Each step lights the rows being named (a gold outline that fades at the next step). Step 2 also fans four chips out of ACTION: rose interrupt, gold stop / keep counting, gold reload the counter, copper pin: high · low · toggle. Step 5: a grey strip: names differ by vendor; read the vendor\'s sample code with the datasheet open.',
    mo: ['A timer is a set of registers.', 'Counter and compare.', 'Action: four things a match can do.', 'Clock and prescaler.', 'Control and interrupt.', 'Learn it from sample code.'],
    vo: "A timer is a handful of registers. Names differ by vendor; the jobs don't. {s1} The counter holds the ticks so far. The compare register holds the target; there are often two or three. {s2} The action register says what happens on a match. It can raise an interrupt, stop or keep counting, reload the counter, or drive an output pin, with no code running. {s3} A clock register picks which clock comes in, and the prescaler divides it. {s4} The control register starts it, and the interrupt registers enable, clear and report its interrupts. {s5} To learn a new chip's timer, read the vendor's sample code with the datasheet open.",
    why: 'The register set in one picture, with the action register as the one that does the work.',
    svg: () => {
      const lit = (rows, f) => frag(f, fragOut(f + 1, rows.map(i => box(52, RY(i) - 6, 452, 46, 'a', { fo: 0.07, rx: 8, sw: 2.2 })).join('')));
      const ay = RY(2) + 17, ch = [['interrupt', 'rd', 130], ['stop, or keep counting', 'a', 190], ['reload the counter', 'a', 250], ['pin: high · low · toggle', 'cu', 310]];
      return hd('What a timer is made of') +
        box(40, 96, 476, 396, 's', { fo: 0.06, rx: 12 }) + t(56, 116, 'timer', { s: 13, c: 's', w: 700 }) +
        TREG.map(([n, d], i) => t(64, RY(i) + 23, n, { s: 15, m: 1, c: 'sp', w: 700 }) + bitbar(176, RY(i) + 6, 8, 'sp', { cw: 11, ch: 22, fill: (i * 3 + 1) % 6 }) + t(330, RY(i) + 23, d, { s: 14, c: 'd' })).join('') +
        lit([0, 1], 1) + lit([2], 2) + lit([3, 4], 3) + lit([5, 6], 4) +
        frag(2, ch.map(([l, c, y]) => arr(506, ay, 600, y + 14, 'd', { sw: 1.8, h: 8 }) + pill(606, y, l, c, { s: 15, h: 30, fo: 0.18 })).join('') +
          t(606, 372, 'with no code running at all', { s: 15, c: 'p', it: 1 })) +
        frag(5, box(24, 506, 952, 44, 'd', { fo: 0.06 }) + t(44, 534, 'Names differ by vendor. Read the vendor\'s sample code line by line, with the datasheet open.', { s: 16, c: 'p' }));
    } });

  /* ============ S3 · Doing the math: 20 Hz ============ */
  add({ s: 3, ti: 'Two dividers in a row', b: '9.4',
    tech: 'Header line: our example chip. A machine left to right: a fast gold clockIn wave (4 MHz) → step 1: a lilac ÷ prescaler box and a slower gold wave → step 2: a lilac ÷ compare box and a sparse rose pulse train, interruptFrequency. Step 3: the formula in mono, large. Step 4: two lines: frequency is 1 / period (20 Hz = every 50 ms); you know clockIn and the goal; pick two whole numbers that fit.',
    mo: ['The clock comes in.', '÷ prescaler.', '÷ compare: the interrupt frequency.', 'The formula.', 'An optimisation problem.'],
    vo: "Now the math. A timer is two dividers in a row. Our example chip's four megahertz clock comes in on the left. {s1} The prescaler divides it first. {s2} Then the counter divides again: it counts up to compare, matches, and starts over. What comes out is the interrupt frequency. {s3} As a formula: interrupt frequency equals clock in, divided by prescaler times compare. {s4} You know the clock, and you know the goal. Frequency is one over the period, so 20 Hz means once every fifty milliseconds. Picking the two numbers is an optimisation problem.",
    why: 'The one equation the rest of the video solves.',
    svg: () => {
      const pulses = [[0, 0], [0.18, 1], [0.24, 0], [0.58, 1], [0.64, 0], [0.98, 1], [1, 0]];
      return hd('Two dividers in a row') + hdr() +
        t(40, 140, 'clockIn', { s: 15, m: 1, c: 'a', w: 700 }) + t(40, 160, '4 MHz', { s: 13, m: 1, c: 'd' }) +
        wave(40, 176, 170, 50, '10'.repeat(14), { sw: 1.8 }) + arr(216, 201, 246, 201, 'd') +
        frag(1, box(250, 172, 150, 58, 'sp', { fo: 0.12, l: '÷ prescaler', ls: 17, lm: 1 }) + arr(404, 201, 432, 201, 'd') +
          wave(436, 176, 150, 50, '1100'.repeat(5))) +
        frag(2, arr(590, 201, 616, 201, 'd') + box(620, 172, 150, 58, 'sp', { fo: 0.12, l: '÷ compare', ls: 17, lm: 1 }) + arr(774, 201, 800, 201, 'd') +
          wave(806, 176, 150, 50, pulses, { c: 'rd' }) + t(881, 254, 'interruptFrequency', { a: 'middle', s: 14, m: 1, c: 'rd', w: 700 })) +
        frag(3, box(90, 296, 820, 70, 'p', { fo: 0.04, rx: 10 }) + t(500, 340, 'interruptFrequency = clockIn / (prescaler × compare)', { a: 'middle', s: 24, m: 1, w: 700 })) +
        frag(4, t(90, 418, 'Frequency is 1 / period:', { s: 18, c: 'p' }) + mono(320, 418, '20 Hz = once every 50 ms', { s: 18, c: 'a' }) +
          t(90, 456, 'You know clockIn and the goal. Choose prescaler and compare:', { s: 18, c: 'p' }) +
          t(90, 490, 'whole numbers, close enough, and small enough to fit their registers.', { s: 18, c: 'sp', w: 700 }));
    } });

  const LAD = [[8, '0 … 255', ''], [10, '0 … 1,023', 'our prescaler'], [16, '0 … 65,535', 'our big timer'], [24, '0 … 16,777,215', '≈ 16.8 million'], [32, '0 … 4,294,967,295', '≈ 4.3 billion']];
  add({ s: 3, ti: 'Every register has a size', b: '9.4',
    tech: 'A ladder of lilac bit bars growing to the right: 8, 10 (tag: our prescaler), 16 (our big timer), 24 (≈ 16.8 million: the corrected value), 32 bits, each with its range; n bits hold 2^n values, the largest 2^n − 1. Step 1: a signed 8-bit row, its top bit rose, −128 … 127; a dim caption: a shuffled deck has ≈ 8 × 10^67 orders, 64 bits count ≈ 1.8 × 10^19. Step 2: three lilac constraint cards: whole numbers · compare ≤ 255 · prescaler ≤ 1,023.',
    mo: ['Unsigned sizes.', 'Signed, and a deck of cards.', 'Our three constraints.'],
    vo: "And every register has a size. N bits hold two to the N values, so the largest is one less. Eight bits go up to 255. Ten bits, 1,023: that's our prescaler. Sixteen bits, 65,535. Twenty-four bits, about sixteen point eight million. {s1} Signed numbers spend the top bit on the sign, so a signed 8-bit value runs from minus 128 to 127. Even 64 bits can't count the orders of a shuffled deck of cards. {s2} So for our timer, three rules. Whole numbers only. Compare at most 255. Prescaler at most 1,023.",
    why: 'Register sizes are the walls every timer setting has to fit inside.',
    svg: () => {
      const BX = 150, y0 = 104, st = 44;
      return hd('Every register has a size') + t(600, 50, 'n bits: 2^n values, largest 2^n − 1', { s: 15, m: 1, c: 'd' }) +
        LAD.map(([n, r, tag], i) => t(BX - 16, y0 + i * st + 17, n + ' bits', { a: 'end', s: 15, c: 'p', w: 600 }) + bitbar(BX, y0 + i * st, n, 'sp', { cw: 12 }) +
          t(BX + bitbar.w(n, { cw: 12 }) + 16, y0 + i * st + 17, r, { s: 15, m: 1, c: 'sp', w: 700 }) +
          (tag ? t(BX + bitbar.w(n, { cw: 12 }) + 26 + r.length * 9, y0 + i * st + 17, tag, { s: 14, c: i === 3 ? 'd' : 'a', w: 600 }) : '')).join('') +
        frag(1, t(BX - 16, y0 + 5 * st + 17, 'signed 8', { a: 'end', s: 15, c: 'p', w: 600 }) + bitbar(BX, y0 + 5 * st, 8, 'sp', { cw: 12, hi: { 7: 'rd' } }) +
          t(BX + bitbar.w(8, { cw: 12 }) + 16, y0 + 5 * st + 17, '−128 … 127', { s: 15, m: 1, c: 'sp', w: 700 }) + t(BX + bitbar.w(8, { cw: 12 }) + 140, y0 + 5 * st + 17, 'top bit: the sign', { s: 14, c: 'rd', w: 600 }) +
          box(560, y0 + 5 * st - 12, 26, 36, 'p', { fo: 0.1, rx: 3 }) + box(568, y0 + 5 * st - 6, 26, 36, 'p', { fo: 0.14, rx: 3 }) +
          t(608, y0 + 5 * st + 6, 'a shuffled deck: ≈ 8 × 10^67 orders', { s: 14, c: 'd' }) + t(608, y0 + 5 * st + 26, '64 bits count only ≈ 1.8 × 10^19', { s: 14, c: 'd' })) +
        frag(2, t(40, 420, 'Our timer\'s rules:', { s: 17, w: 700 }) +
          [['whole numbers', 40], ['compare ≤ 255', 300], ['prescaler ≤ 1,023', 560]].map(([l, x]) => box(x, 440, 240, 56, 'sp', { fo: 0.1, l, ls: 19, lm: 1 })).join(''));
    } });

  add({ s: 3, ti: 'Round it, or factor it', b: '9.4',
    tech: 'Two halves split by a hairline. Left, "Try 1: the minimum prescaler": compare pinned at 255; 4,000,000 / (255 × 20) = 784.31. Step 1: a number line from 784 to 785, a gold marker at .31. Step 2: round up 785 × 255 ⇒ 19.983 Hz, −0.087 %; round down 784 × 255 ⇒ 20.008 Hz, +0.040 %; dim: compare can\'t go past 255. Right, step 3: "Try 2: factor it": prescaler × compare = 4,000,000 / 20 = 200,000. Step 4: a factor tree 200,000 → 1,000 × 200, each into its lilac register slot with ✓. Step 5: green 20.000 Hz · 0 % error; gold footnote: zero-based registers hold 999 and 199.',
    mo: ['The minimum prescaler: 784.31.', 'Between two whole numbers.', 'Round up or down: close, not exact.', 'Factor: 200,000.', '1,000 × 200, both fit.', 'Exactly 20 Hz.'],
    vo: "First try: the smallest prescaler that could work. Pin compare at 255, and solve. Four million over 255 times 20 is 784.31. {s1} You have to round. {s2} Round up to 785: 19.983 hertz, under a tenth of a percent slow. Round down to 784: 20.008 hertz, four hundredths of a percent fast. Close, but not exact, and compare can't go past 255. {s3} Better: prescaler times compare has to equal four million over 20. That's two hundred thousand. {s4} And that splits into a thousand times two hundred. A thousand fits in ten bits, two hundred in eight. {s5} Exactly 20 hertz, zero error. When it splits into pieces that fit, you're done.",
    why: 'Two ways to choose the numbers; factoring wins when it can.',
    svg: () => {
      const NX0 = 70, NX1 = 430, NY = 230, mx = NX0 + 0.31 * (NX1 - NX0);
      return hd('Round it, or factor it') + hdr() + line(500, 100, 500, 520, 'k', { sw: 1.5 }) +
        t(40, 124, 'Try 1: the minimum prescaler', { s: 18, w: 700 }) + cap(40, 148, 'compare pinned at its maximum, 255') +
        mono(40, 184, '4,000,000 / (255 × 20) = 784.31', { s: 17, c: 'sp', w: 700 }) +
        frag(1, line(NX0, NY, NX1, NY, 'd', { sw: 2 }) + line(NX0, NY - 10, NX0, NY + 10, 'p', { sw: 2 }) + line(NX1, NY - 10, NX1, NY + 10, 'p', { sw: 2 }) +
          t(NX0, NY + 32, '784', { a: 'middle', s: 16, m: 1, c: 'sp', w: 700 }) + t(NX1, NY + 32, '785', { a: 'middle', s: 16, m: 1, c: 'sp', w: 700 }) +
          `<circle cx="${n1(mx)}" cy="${NY}" r="7" fill="${col('a')}"/>` + t(mx, NY - 16, '.31', { a: 'middle', s: 15, m: 1, c: 'a', w: 700 })) +
        frag(2, mono(40, 310, 'round up:   785 × 255 ⇒ 19.983 Hz', { s: 15 }) + mono(380, 310, '−0.087 %', { s: 15, c: 'a', w: 700 }) +
          mono(40, 340, 'round down: 784 × 255 ⇒ 20.008 Hz', { s: 15 }) + mono(380, 340, '+0.040 %', { s: 15, c: 'a', w: 700 }) +
          t(40, 384, 'Close, but neither is exact,', { s: 16, c: 'p' }) + t(40, 406, 'and compare can\'t go past 255.', { s: 16, c: 'p' })) +
        frag(3, t(530, 124, 'Try 2: factor it', { s: 18, w: 700 }) +
          mono(530, 168, 'prescaler × compare', { s: 16, c: 'sp' }) + mono(530, 194, '= 4,000,000 / 20 = 200,000', { s: 16, c: 'sp', w: 700 })) +
        frag(4, tree(740, 238, '200,000', '1,000', '200', { dx: 104, dy: 52 }) +
          slot(530, 312, 200, 'prescaler', '≤ 1,023', '1,000', 1) + slot(750, 312, 200, 'compare', '≤ 255', '200', 1)) +
        frag(5, check(548, 424, 'g', 26) + t(570, 424, '20.000 Hz · 0 % error', { s: 22, c: 'g', w: 700 }) +
          t(530, 456, 'zero-based registers would hold 999 and 199', { s: 14, c: 'a' })) +
        foot();
    } });

  // the full flowchart
  const FCX = 270, FCW = 400, FR = i => 92 + i * 64, FH = 40;
  const FN = [['factors?', 'clockIn / goal splits into prescaler × compare?'], ['step', 'Find the minimum prescaler, round up'], ['q', 'Does it fit the prescaler register?'],
    ['step', 'Calculate compare, round to nearest'], ['q', 'Is the error acceptable?'], ['q', 'Would doubling the prescaler fit?'], ['step', 'Brute force: try them all']];
  const fnode = (i, c) => {
    const [k, l] = FN[i], q = k !== 'step', C = c || (q ? 'pf' : 'ex');
    return box(FCX, FR(i), FCW, FH, C, { fo: c === 'g' ? 0.22 : 0.12, rx: q ? 20 : 8, sw: c === 'g' ? 3 : 2 }) + t(FCX + FCW / 2, FR(i) + 26, l, { a: 'middle', s: 15, c: C === 'g' ? 'g' : C, w: 700 });
  };
  const fdown = (i, l) => arr(FCX + FCW / 2, FR(i) + FH + 2, FCX + FCW / 2, FR(i + 1) - 2, 'd', { sw: 2, h: 9 }) + t(FCX + FCW / 2 + 10, FR(i) + FH + 17, l, { s: 13, c: 'd' });
  const fdone = (i, c = 'g') => arr(FCX - 4, FR(i) + 20, FCX - 52, FR(i) + 20, 'd', { sw: 2, h: 9 }) + t(FCX - 28, FR(i) + 13, 'yes', { a: 'middle', s: 13, c: 'd' }) +
    box(110, FR(i), 100, FH, c, { fo: 0.16, rx: 20, l: 'Done', ls: 16 });
  add({ s: 3, ti: 'The flowchart', b: '9.4',
    tech: 'Redrawn flowchart: teal decision pills, blue step boxes, top to bottom in one column. Step 0: factors? → yes → Done (left). Step 1: minimum prescaler, round up; fits? → no → Exception (red, right). Step 2: compare, round to nearest; error acceptable? → yes → Done. Step 3: would doubling fit? → yes → "× 2, new compare" (right), looping back up to the error test; → no → brute force. Step 4: the 20 Hz path lights green along the first arrow to Done, with "20 Hz: 200,000 = 1,000 × 200".',
    mo: ['Does it factor? Done.', 'Minimum prescaler; does it fit?', 'Compare; is the error OK?', 'Double it, or brute force.', '20 Hz: the first arrow.'],
    vo: "That's the first question of a little flowchart. Does clock over goal split into a prescaler and compare that fit? If yes, you're done. {s1} If not, find the minimum prescaler and round it up. If that doesn't fit the register, the timer can't do it: an exception. {s2} If it fits, calculate compare, round to nearest, and check the error. If you can live with it, you're done. {s3} If not, double the prescaler, if it fits, and go round again. Failing that, brute force: try them all. {s4} Twenty hertz took the shortest path. Straight down the first arrow, to done.",
    why: 'The method as a map; the next frames walk it for the harder rates.',
    svg: () => hd('The flowchart') + fnode(0) + fdone(0, 'd') +
      frag(1, fdown(0, 'no') + fnode(1) + fdown(1, '') + fnode(2) +
        arr(FCX + FCW + 4, FR(2) + 20, FCX + FCW + 56, FR(2) + 20, 'd', { sw: 2, h: 9 }) + t(FCX + FCW + 30, FR(2) + 13, 'no', { a: 'middle', s: 13, c: 'd' }) +
        box(FCX + FCW + 60, FR(2), 120, FH, 'r', { fo: 0.14, rx: 20, l: 'Exception', ls: 16 })) +
      frag(2, fdown(2, 'yes') + fnode(3) + fdown(3, '') + fnode(4) + fdone(4)) +
      frag(3, fdown(4, 'no') + fnode(5) + fdown(5, 'no') + fnode(6) +
        arr(FCX + FCW + 4, FR(5) + 20, FCX + FCW + 56, FR(5) + 20, 'd', { sw: 2, h: 9 }) + t(FCX + FCW + 30, FR(5) + 13, 'yes', { a: 'middle', s: 13, c: 'd' }) +
        box(FCX + FCW + 60, FR(5), 190, FH, 'ex', { fo: 0.12, l: '× 2, new compare', ls: 15 }) +
        PA(`M${FCX + FCW + 155} ${FR(5) - 2} V${FR(4) + 20} H${FCX + FCW + 10}`, 'd', { sw: 2 }) + arr(FCX + FCW + 18, FR(4) + 20, FCX + FCW + 4, FR(4) + 20, 'd', { sw: 2, h: 9 })) +
      frag(4, ground(FCX - 2, FR(0) - 2, FCW + 4, FH + 4, 20) + fnode(0, 'g') + ground(108, FR(0) - 2, 104, FH + 4, 20) + box(110, FR(0), 100, FH, 'g', { fo: 0.28, rx: 20, l: 'Done', ls: 16, sw: 3 }) +
        arr(FCX - 4, FR(0) + 20, FCX - 52, FR(0) + 20, 'g', { sw: 3, h: 10 }) +
        t(FCX + FCW + 24, FR(0) + 26, '20 Hz: 200,000 = 1,000 × 200', { s: 16, m: 1, c: 'g', w: 700 })) });

  /* ============ S4 · A difficult goal: 17 Hz ============ */
  add({ s: 4, ti: '17 Hz: no clean split', b: '9.5',
    tech: 'Header line; tracker column at the right (the flowchart in compact form). 8.5 Hz blink ⇒ 17 Hz interrupt; 4,000,000 / 17 = 235,294.1…. Step 1: a factor tree that crumbles (red dashed branches to "?" and ✗); tracker: factors? red. Step 2: minimum prescaler 922.72 ⇒ 923, ✓ fits; tracker: min prescaler, fits? green. Step 3: compare 254.92 ⇒ 255; actual 16.995 Hz; tracker compare green. Step 4: error % = 100 × |goal − actual| / goal = 0.030 %; tracker error OK? gold.',
    mo: ['17 Hz: 235,294.1…', 'It doesn\'t factor.', 'Minimum prescaler: 923. It fits.', 'Compare 255: 16.995 Hz.', 'Error: 0.030 %.'],
    vo: "Next rate. An 8.5 Hz blink needs a 17 Hz interrupt. Four million over seventeen is 235,294 point one, and a bit. {s1} It won't split cleanly. On the flowchart, the first answer is no. {s2} So find the minimum prescaler. Four million over seventeen times 255 is 922.72. Round up to 923. That fits in ten bits. {s3} Now compare: four million over seventeen times 923 is 254.92, which rounds to 255. And the actual frequency is 16.995 hertz. {s4} The error is a hundred times the difference from the goal, divided by the goal: three hundredths of a percent.",
    why: 'The flowchart\'s second path, worked with the corrected sample row.',
    svg: () => hd('17 Hz: no clean split') + hdr() + track() +
      mono(40, 130, '8.5 Hz blink ⇒ 17 Hz interrupt', { s: 16, c: 'a' }) + mono(40, 170, '4,000,000 / 17 = 235,294.1…', { s: 22, w: 700 }) +
      frag(1, t(530, 170, '235,294.1…', { a: 'middle', s: 18, m: 1, w: 700 }) +
        line(512, 182, 462, 220, 'r', { sw: 2, dash: true }) + line(548, 182, 598, 220, 'r', { sw: 2, dash: true }) +
        t(452, 242, '?', { a: 'middle', s: 22, m: 1, c: 'r', w: 700 }) + t(608, 242, '?', { a: 'middle', s: 22, m: 1, c: 'r', w: 700 }) + cross(530, 246, 'r', 22) +
        tNode(0, 'r') + tOut(0, 'd')) +
      frag(2, mono(40, 300, 'min prescaler = 4,000,000 / (17 × 255) = 922.72 ⇒ 923', { s: 15 }) + t(40, 326, '923 ≤ 1,023: it fits', { s: 15, c: 'g', w: 600 }) + check(196, 327, 'g', 18) +
        tNode(1, 'g') + tNode(2, 'g')) +
      frag(3, mono(40, 372, 'compare = 4,000,000 / (17 × 923) = 254.92 ⇒ 255', { s: 15 }) + mono(40, 402, 'actual  = 4,000,000 / (923 × 255) = 16.995 Hz', { s: 15 }) +
        tNode(3, 'g')) +
      frag(4, box(30, 428, 680, 76, 'a', { fo: 0.07, rx: 8 }) + mono(46, 458, 'error % = 100 × |goal − actual| / goal', { s: 16, c: 'a', w: 700 }) +
        mono(46, 488, '        = 100 × |17 − 16.995| / 17 = 0.030 %', { s: 16, c: 'a', w: 700 }) + tNode(4, 'a')) +
      foot(540) });

  add({ s: 4, ti: 'Both ends of the range', b: '9.5',
    tech: 'Header; tracker (factors? red; min prescaler, fits?, compare green). A gold ruler of prescaler values 923 … 1,023. Left end card: 923 × 255, 16.995 Hz · 0.030 %. Step 1: right end: compare = 4,000,000 / (17 × 1,023) = 230.004 ⇒ 230; card 1,023 × 230, 17.0003 Hz · 0.002 %. Step 2: a dashed ghost arrow from 923 to 1,846 runs past the end into a red wall at 1,023; tracker: double it? red, brute force gold.',
    mo: ['The smallest prescaler: 0.030 %.', 'The largest: 0.002 %.', 'Doubling doesn\'t fit: brute force.'],
    vo: "That's one end of the range of prescalers that work. {s1} The other end is the largest prescaler the register holds: 1,023. Then compare is 230, and the frequency is 17.0003 hertz. The error drops to two thousandths of a percent. The smallest prescaler gets within three hundredths of a percent. The largest does fifteen times better. {s2} What about doubling? 923 times two is 1,846, and the register stops at 1,023. That branch is closed, and the flowchart ends at brute force.",
    why: 'Shows the range the search lives in, and why the doubling branch closes.',
    svg: () => {
      const R0 = 80, R1 = 620, RY_ = 250;
      let tk = '';
      for (let v = 930; v <= 1020; v += 10) tk += line(R0 + (v - 923) / 100 * (R1 - R0), RY_ - 6, R0 + (v - 923) / 100 * (R1 - R0), RY_ + 6, 'a', { sw: 1.5, op: 0.6 });
      return hd('Both ends of the range') + hdr() + track({ 0: 'r', 1: 'g', 2: 'g', 3: 'g' }) +
        t(40, 136, 'every prescaler that fits, for 17 Hz', { s: 16, c: 'p' }) +
        line(R0, RY_, R1, RY_, 'a', { sw: 3 }) + tk + line(R0, RY_ - 14, R0, RY_ + 14, 'a', { sw: 3 }) + line(R1, RY_ - 14, R1, RY_ + 14, 'a', { sw: 3 }) +
        t(R0, RY_ - 24, '923', { a: 'middle', s: 17, m: 1, c: 'sp', w: 700 }) + t(R1, RY_ - 24, '1,023', { a: 'middle', s: 17, m: 1, c: 'sp', w: 700 }) +
        box(40, 286, 250, 70, 'sp', { fo: 0.08, rx: 8 }) + mono(56, 314, '923 × 255', { s: 17, c: 'sp', w: 700 }) + mono(56, 340, '16.995 Hz · 0.030 %', { s: 15, c: 'a' }) +
        frag(1, mono(40, 182, 'compare = 4,000,000 / (17 × 1,023) = 230.004 ⇒ 230', { s: 15 }) +
          box(430, 286, 270, 70, 'sp', { fo: 0.08, rx: 8 }) + mono(446, 314, '1,023 × 230', { s: 17, c: 'sp', w: 700 }) + mono(446, 340, '17.0003 Hz · 0.002 %', { s: 15, c: 'g', w: 700 })) +
        frag(2, arr(R0, 410, 700, 410, 'd', { sw: 2.5, dash: true }) + t(R0, 398, '923 × 2 = 1,846', { s: 16, m: 1, c: 'd' }) +
          line(R1, 380, R1, 440, 'r', { sw: 5 }) + t(R1 - 10, 462, 'the register stops at 1,023', { a: 'end', s: 15, c: 'r', w: 600 }) +
          t(40, 500, 'Doubling doesn\'t fit. What\'s left is brute force.', { s: 18, w: 700 }) +
          tNode(4, 'a') + tNode(5, 'r') + tNode(6, 'a')) +
        foot();
    } });

  add({ s: 4, ti: 'Brute force', b: '9.5',
    tech: 'Header; tracker (brute force gold). A blue pseudo-code loop card: for prescaler in 923 … 1,023: compare = round(…), actual = …, keep the smallest |17 − actual|. Step 1: a bar for every prescaler (101 bars, gold), height its error (0 … 0.21 %), over a ruler 923 … 1,023. Step 2: a gold cursor at 997; that bar green: 997 × 236 = 235,292 ⇒ 17.00015 Hz · 0.0009 %; tracker brute force green.',
    mo: ['The loop.', 'One bar per prescaler: its error.', 'The best: 997 × 236.'],
    vo: "Brute force sounds expensive, but here it's small. For every prescaler from 923 to 1,023, work out compare, round it, compute the actual frequency, and keep the pair with the smallest error. {s1} That's a hundred and one tries. Here's the error for each one. Most are around a tenth of a percent. A few are much shorter. {s2} The shortest is at 997. 997 times 236 is 235,292, just two away from the ideal. That's 17.00015 hertz: an error of nine ten-thousandths of a percent. There's no better pair in the range.",
    why: 'The search made visible: most choices are mediocre, one is excellent.',
    svg: () => {
      const X0 = 60, X1 = 690, BY = 470, BH = 150, mx = 0.22, bw = (X1 - X0) / 101;
      const bx = p => X0 + (p - 923) * bw;
      const bars = SWEEP.map(([p, , e]) => R_(bx(p) + 0.8, BY - e / mx * BH, bw - 1.6, e / mx * BH, 'a', 0.5, { rx: 1, sw: 0 })).join('');
      const best = SWEEP.find(r => r[0] === 997), bh = Math.max(3, best[2] / mx * BH);
      return hd('Brute force') + hdr() + track({ 0: 'r', 1: 'g', 2: 'g', 3: 'g', 4: 'a', 5: 'r', 6: 'a' }) +
        code(40, 100, ['for prescaler in 923 … 1,023:', '    compare = round(4,000,000 / (17 × prescaler))', '    actual  = 4,000,000 / (prescaler × compare)', '    keep the smallest |17 − actual|'], 'ex', { s: 14 }) +
        frag(1, bars + line(X0, BY, X1, BY, 'd', { sw: 1.5 }) + t(X0, BY + 22, '923', { a: 'middle', s: 14, m: 1, c: 'sp' }) + t(X1, BY + 22, '1,023', { a: 'middle', s: 14, m: 1, c: 'sp' }) +
          t(X0 - 8, BY - BH + 4, '0.2 %', { a: 'end', s: 13, m: 1, c: 'd' }) + t(X0 - 8, BY + 4, '0', { a: 'end', s: 13, m: 1, c: 'd' }) +
          t((X0 + X1) / 2, BY + 22, 'prescaler', { a: 'middle', s: 13, c: 'd' }) + t(X0, 296, 'error, for each prescaler', { s: 14, c: 'a', w: 600 })) +
        frag(2, line(bx(997) + bw / 2, 300, bx(997) + bw / 2, BY, 'a', { sw: 1.5, dash: true }) + R_(bx(997), BY - bh - 3, bw + 1, bh + 3, 'g', 1, { rx: 1, sw: 0 }) +
          t(bx(997) + bw / 2, BY + 22, '997', { a: 'middle', s: 14, m: 1, c: 'g', w: 700 }) +
          box(330, 262, 360, 58, 'g', { fo: 0.1, rx: 8 }) + mono(344, 286, '997 × 236 = 235,292', { s: 15, c: 'g', w: 700 }) + mono(344, 308, '⇒ 17.00015 Hz · 0.0009 %', { s: 15, c: 'g', w: 700 }) +
          tNode(6, 'g')) +
        foot();
    } });

  add({ s: 4, ti: 'Decide what error you can live with', b: '9.5',
    tech: 'Header; tracker. A three-row table: method, setting, frequency, error, cost. Minimum prescaler 923 × 255, 16.995 Hz, 0.030 %, one division. Maximum prescaler 1,023 × 230, 17.0003 Hz, 0.002 %, one more division. Brute force 997 × 236, 17.00015 Hz, 0.0009 %, a script and your time (green error, gold cost). Step 2: the grey closing line: decide what error you can live with, then stop.',
    mo: ['Three answers.', 'Their errors and their costs.', 'Decide, then stop.'],
    vo: "So which one do you pick? {s1} The minimum prescaler was one division, and three hundredths of a percent off. The maximum was one more division, and two thousandths. Brute force found the very best, nine ten-thousandths of a percent, but it cost you a script, and your time. For a blinking LED, nobody will ever see the difference between any of these. {s2} The error is a requirement, like anything else. Decide what error you can live with, then stop.",
    why: 'Puts the cost the source names, developer time, next to the error.',
    svg: () => {
      const rows = [['minimum prescaler', '923 × 255', '16.995 Hz', '0.030 %', 'one division'], ['maximum prescaler', '1,023 × 230', '17.0003 Hz', '0.002 %', 'one more division'], ['brute force', '997 × 236', '17.00015 Hz', '0.0009 %', 'a script, your time']];
      const cx = [40, 210, 330, 470, 570];
      return hd('Decide what error you can live with') + hdr() + track({ 0: 'r', 1: 'g', 2: 'g', 3: 'g', 4: 'a', 5: 'r', 6: 'g' }) +
        ['method', 'setting', 'actual', 'error', 'cost'].map((h, j) => t(cx[j], 140, h, { s: 14, c: 'd', w: 700 })).join('') + line(40, 152, 720, 152, 'k', { sw: 1.5 }) +
        rows.map((r, i) => t(cx[0], 196 + i * 58, r[0], { s: 16, c: 'p', w: 600 }) + mono(cx[1], 196 + i * 58, r[1], { s: 15, c: 'sp', w: 700 }) + mono(cx[2], 196 + i * 58, r[2], { s: 15, c: 'a' })).join('') +
        frag(1, rows.map((r, i) => mono(cx[3], 196 + i * 58, r[3], { s: 15, c: i === 2 ? 'g' : 'a', w: 700 }) + t(cx[4], 196 + i * 58, r[4], { s: 15, c: i === 2 ? 'a' : 'd' })).join('')) +
        frag(2, box(40, 404, 680, 64, 'd', { fo: 0.06 }) + t(380, 444, 'Decide what error you can live with, then stop.', { a: 'middle', s: 21, w: 700 })) +
        foot();
    } });

  /* ============ S5 · A long wait between ticks: 13 Hz ============ */
  add({ s: 5, ti: '13 Hz: too slow for this timer', b: '9.6',
    tech: 'Header; tracker. 6.5 Hz blink ⇒ 13 Hz interrupt; 4,000,000 / (13 × 255) = 1,206.6. Step 1: the 10-bit prescaler as a full lilac bar (1,023) and an eleventh cell bursting out of its left end in red: 1,206.6 needs 11 bits; tracker: fits? red → exception red. Step 2: fix 1, the 16-bit timer: a 16-cell bar 0 … 65,535; 4,000,000 / 13 = 307,692.3; min prescaler 307,692.3 / 65,535 = 4.695 ⇒ 5; compare 307,692.3 / 5 = 61,538.46 ⇒ 61,538. Step 3: green ✓ 5 × 61,538 ⇒ 13.0001 Hz · 0.0008 %.',
    mo: ['13 Hz needs a prescaler of 1,206.6.', 'It doesn\'t fit: exception.', 'A bigger timer.', '13.0001 Hz.'],
    vo: "Last rate. A 6.5 Hz blink needs a 13 Hz interrupt. Even with compare at 255, the minimum prescaler is four million over thirteen times 255: 1,206.6. {s1} Our prescaler stops at 1,023. Twelve hundred needs an eleventh bit. On the flowchart, that's the exception. {s2} The simplest fix is a bigger timer. With the 16-bit one, compare can go up to 65,535. The minimum prescaler is 4.7, so round it up to five. Then compare is 61,538. {s3} That gives 13.0001 hertz, eight ten-thousandths of a percent off. The compare does the heavy lifting, and the prescaler drops to five.",
    why: 'The exception branch, and the first fix: a counter big enough for the job.',
    svg: () => {
      const BX = 170;
      return hd('13 Hz: too slow for this timer') + hdr() + track({ 0: 'r', 1: 'g' }) +
        mono(40, 130, '6.5 Hz blink ⇒ 13 Hz interrupt', { s: 16, c: 'a' }) + mono(40, 166, '4,000,000 / (13 × 255) = 1,206.6', { s: 20, w: 700 }) +
        frag(1, t(BX - 44, 224, 'prescaler', { a: 'end', s: 15, c: 'sp', w: 700 }) + bitbar(BX, 205, 10, 'sp', { cw: 20, ch: 28 }) +
          R_(BX - 34, 205, 20, 28, 'r', 0.5, { rx: 3, sw: 2 }) + t(BX + bitbar.w(10, { cw: 20 }) + 16, 225, 'max 1,023', { s: 16, m: 1, c: 'sp', w: 700 }) +
          t(BX - 34, 262, '1,206.6 needs an 11th bit', { s: 15, c: 'r', w: 700 }) + tNode(2, 'r') + tOut(2, 'r')) +
        frag(2, line(40, 290, 700, 290, 'k', { sw: 1.5 }) + t(40, 320, 'Fix 1: a bigger timer', { s: 18, w: 700 }) +
          t(BX - 16, 357, '16-bit', { a: 'end', s: 15, c: 'sp', w: 700 }) + bitbar(BX, 340, 16, 'sp') + t(BX + bitbar.w(16) + 16, 358, '0 … 65,535', { s: 16, m: 1, c: 'sp', w: 700 }) +
          mono(40, 404, '4,000,000 / 13 = 307,692.3', { s: 15 }) +
          mono(40, 430, 'min prescaler = 307,692.3 / 65,535 = 4.695 ⇒ 5', { s: 15 }) +
          mono(40, 456, 'compare = 307,692.3 / 5 = 61,538.46 ⇒ 61,538', { s: 15 })) +
        frag(3, check(52, 500, 'g', 24) + mono(72, 500, '5 × 61,538 ⇒ 13.0001 Hz · 0.0008 %', { s: 18, c: 'g', w: 700 })) +
        foot(544);
    } });

  add({ s: 5, ti: 'Or count in software', b: '9.6',
    tech: 'Top left: a slate timer box (8-bit, 666 × 231 ⇒ 26.00003 Hz) with a copper line to the LED pin, cut by a gap and a slate "disconnected" tag. Step 1: a rose IRQ line down to a rose pseudo-code ISR card (count, toggle on every second interrupt); right: 26 interrupts a second ÷ 2 = 13 toggles ⇒ a 6.5 Hz blink. Step 2: a scope across the foot: rose interrupt ticks evenly spaced, the gold LED line toggling on every second tick; a second rose interrupt (dashed, "another interrupt") arrives just before one tick, and that toggle edge is drawn late and smeared. Step 3: caption: the average is right; a toggle can land late.',
    mo: ['Disconnect the pin.', 'Interrupt at 26 Hz; toggle every other time.', 'Another interrupt delays one toggle.', 'Right on average, late at times.'],
    vo: "If there's no bigger timer, there's another way. Disconnect the pin from the timer. {s1} Instead, have the timer interrupt you, and count in the handler. Set the 8-bit timer to 26 hertz: brute force finds 666 times 231. On every second interrupt, toggle the LED. That's 13 toggles a second, a 6.5 Hz blink. {s2} It works on the small timer. But now software is in the loop, and software can be kept waiting. If another interrupt is running when the timer fires, the toggle lands late. {s3} The average rate is still right. The edges just aren't as crisp.",
    why: 'The second fix, and its cost: timing that depends on software being free.',
    svg: () => {
      const SX = 70, SW = 860, SY = 372, n = 12, tx = k => SX + 20 + (k + 0.5) * (SW - 40) / n, late = 7, dl = 14;
      let ticks = '';
      for (let k = 0; k < n; k++) ticks += line(tx(k), SY + 24, tx(k), SY + 48, 'rd', { sw: 2.5 });
      const ed = []; let lv = 0; ed.push([0, 0]);
      for (let k = 1; k < n; k += 2) { lv = 1 - lv; const xx = tx(k) + (k === late ? dl : 0); ed.push([(xx - SX - 20) / (SW - 40), lv]); }
      let smear = '';
      for (let j = 1; j <= 3; j++) smear += line(tx(late) + dl - j * 4, SY + 68, tx(late) + dl - j * 4, SY + 108, 'a', { sw: 1.5, op: 0.5 - j * 0.12 });
      return hd('Or count in software') +
        mod(40, 96, 220, 64, 'timer', { c: 'hw', sub: '666 × 231 ⇒ 26.00003 Hz' }) +
        wire([[260, 128], [300, 128]]) + wire([[336, 128], [400, 128]]) + pill(278, 90, 'disconnected', 's', { s: 13, h: 24 }) +
        led(440, 128, { c: 'ex', l: 'LED pin' }) + wire([[472, 128], [500, 128], [500, 140]]) + gnd(500, 140) +
        frag(1, line(135, 162, 135, 196, 'rd', { sw: 2.5 }) + arr(135, 196, 135, 214, 'rd') + t(146, 192, 'IRQ', { s: 13, m: 1, c: 'rd', w: 700 }) +
          code(40, 218, ['timer interrupt (26 Hz):', '    count = count + 1', '    if count is 2: toggle LED, count = 0'], 'rd', { s: 15, bc: 'rd' }) +
          mono(560, 112, '26 interrupts a second', { s: 16, c: 'rd' }) + mono(560, 140, '÷ 2 = 13 toggles a second', { s: 16, c: 'a' }) +
          t(560, 172, '⇒ a 6.5 Hz blink', { s: 18, c: 'a', w: 700 })) +
        frag(2, scope(SX, SY, SW, 120, { nx: 12, ny: 4 }) + t(SX + 8, SY + 18, 'timer IRQ', { s: 13, m: 1, c: 'rd', w: 700 }) + ticks +
          t(SX + 8, SY + 70, 'LED', { s: 13, m: 1, c: 'a', w: 700 }) + wave(SX + 20, SY + 68, SW - 40, 40, ed) + smear +
          line(tx(late) - 26, SY + 14, tx(late) - 26, SY + 48, 'rd', { sw: 2.5, dash: true }) + t(tx(late) - 32, SY + 14, 'another interrupt', { a: 'end', s: 13, c: 'rd' }) +
          t(560, 222, 'Software is in the loop now,', { s: 16, c: 'p' }) + t(560, 246, 'and software can be kept waiting.', { s: 16, c: 'p' })) +
        frag(3, t(500, 530, 'The average rate is right. One toggle lands late.', { a: 'middle', s: 18, c: 'a', w: 700 }));
    } });

  /* ============ S6 · Using the timer ============ */
  const SET = [['10 Hz', '20 Hz', '8-bit', '1,000', '200', '0 %'], ['8.5 Hz', '17 Hz', '8-bit', '997', '236', '0.0009 %'], ['6.5 Hz', '13 Hz', '16-bit', '5', '61,538', '0.0008 %']];
  add({ s: 6, ti: 'Main picks a row', b: '9.7',
    tech: 'Left: the old blue main-loop card (pseudo-code). Step 1: it fades; the toggle line now sits in a rose ISR card ("timer interrupt: toggle the LED"), and a shorter blue main card: if button pressed, load the next timer setting. Step 2: right, the lilac settings table (blink, interrupt, timer, prescaler, compare, error), rows 10 Hz 1,000 × 200; 8.5 Hz 997 × 236; 6.5 Hz 5 × 61,538 on the 16-bit timer. Step 3: a gold cursor on the 8.5 Hz row; a scope across the foot: the LED line at three steady rates, rose button-press marks between them.',
    mo: ['The old loop toggles the LED.', 'The toggle moves into the ISR.', 'A table of settings.', 'Each press, the next row: no wobble.'],
    vo: "With the settings found, the hard part is over. The old main loop toggled the LED itself. {s1} That toggle moves out of main and into the timer's interrupt handler. What's left in main is short: when the button is pressed, load the next timer setting. {s2} The settings are a small table: a thousand and 200 for ten hertz, 997 and 236 for eight and a half, and five and 61,538, on the 16-bit timer, for six and a half. {s3} Each press moves to the next row, and the blink changes rate without a wobble. Main picks a row and writes two registers. The timer does the timing.",
    why: 'Shows where the timing code ends up: in hardware, with main reduced to a table lookup.',
    svg: () => {
      const TX0 = 470, cxs = [0, 70, 140, 214, 300, 380], SX = 60, SW = 880, SY = 400;
      const segs = [[0, 0.32, 10], [0.36, 0.66, 8.5], [0.7, 1, 6.5]];
      let ed = [[0, 0]], lv = 0, marks = '';
      segs.forEach(([a, b, f]) => { const st_ = (b - a) / (f * 1.2); for (let u = a; u < b; u += st_) { lv = 1 - lv; ed.push([u, lv]); } });
      ed = ed.filter((p, i, A) => !i || p[0] > A[i - 1][0]);
      [0.34, 0.68].forEach(u => { marks += line(SX + 20 + u * (SW - 40), SY + 10, SX + 20 + u * (SW - 40), SY + 92, 'rd', { sw: 2, dash: true }); });
      return hd('Main picks a row') +
        fragOut(1, code(40, 100, ['while (1) {', '    if (enough time has passed)', '        toggle the LED;', '    if (button pressed)', '        halve the delay;', '}'], 'ex', { s: 15, title: 'before' })) +
        frag(1, code(40, 100, ['while (1) {', '    if (button pressed)', '        load the next timer setting;', '}'], 'ex', { s: 15, title: 'main, now' }) +
          code(40, 246, ['timer interrupt:', '    toggle the LED;'], 'rd', { s: 15, bc: 'rd', title: 'the interrupt handler' })) +
        frag(2, box(TX0 - 14, 100, 500, 164, 'sp', { fo: 0.06, rx: 8 }) +
          ['blink', 'irq', 'timer', 'prescaler', 'compare', 'error'].map((h, j) => t(TX0 + cxs[j], 128, h, { s: 13, c: 'd', w: 700 })).join('') +
          SET.map((r, i) => r.map((v, j) => t(TX0 + cxs[j], 166 + i * 34, v, { s: 15, m: 1, c: j < 2 ? 'a' : j === 2 ? 's' : j === 5 ? 'g' : 'sp', w: j === 3 || j === 4 ? 700 : 500 })).join('')).join('') +
          t(TX0, 254, 'divide-by amounts · 4 MHz clock', { s: 13, c: 'd' })) +
        frag(3, box(TX0 - 10, 189, 492, 30, 'a', { fo: 0.1, rx: 6, sw: 2 }) + t(TX0 - 24, 210, '▶', { a: 'middle', s: 16, c: 'a' }) +
          scope(SX, SY, SW, 100, { nx: 16, ny: 4 }) + wave(SX + 20, SY + 24, SW - 40, 56, ed, { sw: 2 }) + marks +
          ['10 Hz', '8.5 Hz', '6.5 Hz'].map((l, i) => t(SX + 20 + ((segs[i][0] + segs[i][1]) / 2) * (SW - 40), SY + 128, l + ' blink', { a: 'middle', s: 14, m: 1, c: 'a' })).join('') +
          t(SX + 20 + 0.34 * (SW - 40), SY - 8, 'press', { a: 'middle', s: 13, c: 'rd' }) + t(SX + 20 + 0.68 * (SW - 40), SY - 8, 'press', { a: 'middle', s: 13, c: 'rd' }));
    } });

  add({ s: 6, ti: 'Four steps', b: '9.7',
    tech: 'Left: a column of four steps, each ticked green as it is named: remove the toggle from main · write the interrupt handler · connect the pin · configure and start the timer. Right: the board: a slate microcontroller with a slate timer block inside, a copper pin to a blue LED. At step 3 the pin turns gold and a slate note: some timers drive any pin; some only special ones; otherwise the handler toggles it. At step 4, PRESCALER and COMPARE chips on the timer block and a "start" chip.',
    mo: ['Four steps.', 'Take the toggle out of main.', 'Write the handler.', 'Connect the pin.', 'Configure and start.'],
    vo: "So the job comes down to four steps. {s1} Take the toggle out of the main loop. {s2} Write the interrupt handler that toggles the LED. {s3} Connect the pin. Some processors let any timer drive any output pin. Others allow it only on certain pins, with special settings. If your timer can't drive the pin, the interrupt handler toggles just that pin. {s4} Then configure the timer with your prescaler and compare, and start it.",
    why: 'A checklist the viewer can follow on any chip.',
    svg: () => {
      const items = ['Remove the toggle from main', 'Write the interrupt handler', 'Connect the pin', 'Configure and start the timer'];
      const MB = { pins: { r: ['OUT'] }, l: ' ', w: 250, h: 190 }, MX = 560, MY = 120, [px, py] = mcu.pin(MX, MY, MB, 'r', 0);
      return hd('Four steps') +
        items.map((s, i) => box(40, 110 + i * 72, 420, 54, 'd', { fo: 0.04, rx: 8 }) + t(70, 143 + i * 72, (i + 1) + '.', { s: 18, c: 'd', w: 700 }) + t(96, 143 + i * 72, s, { s: 18, c: 'p', w: 600 }) +
          frag(i + 1, check(436, 145 + i * 72, 'g', 24))).join('') +
        mcu(MX, MY, MB) + t(MX + 24, MY + 40, 'MCU', { s: 20, c: 'p', w: 800 }) + box(MX + 96, MY + 66, 104, 56, 's', { fo: 0.16, l: 'timer', ls: 15 }) +
        wire([[px, py], [870, py]]) + led(902, py, { c: 'ex', v: 0 }) + wire([[934, py], [948, py], [948, py + 20]]) + gnd(948, py + 20) +
        frag(3, line(MX + 200, py, MX + 212, py, 'a', { sw: 2.5 }) + wire([[px, py], [870, py]], { c: 'a' }) +
          box(560, 356, 400, 92, 's', { fo: 0.06, rx: 6 }) + t(576, 382, 'Some timers can drive any pin;', { s: 15, c: 'p' }) + t(576, 406, 'some only special ones. Otherwise,', { s: 15, c: 'p' }) + t(576, 430, 'the interrupt handler toggles it.', { s: 15, c: 'p' })) +
        frag(4, pill(MX + 14, MY + 140, 'COMPARE', 'sp', { s: 13, h: 24, m: 1 }) + pill(MX + 120, MY + 140, 'PRESCALER', 'sp', { s: 13, h: 24, m: 1 }) + chip(MX + 96, MY + 30, 'start', { c: 'g' }));
    } });

  /* ============ S7 · Pulse-width modulation ============ */
  const PL = [[0.2, 132], [0.5, 242], [0.8, 352]];
  add({ s: 7, ti: 'Too bright: duty cycle', b: '9.8',
    tech: 'Left: the marketing icon, a hand over its eyes, beside a blue LED glaring. Step 1: card 100 % · 80 % · 70 % · 50 %. Steps 2–4: a scope with three gold PWM lanes, built one at a time: 20 %, 50 %, 80 % duty, three periods each, the high share of each period shaded, a dashed gold average line; to the right a blue LED glowing at that brightness. Step 5: a line under the scope: 0 % = pin held low · 100 % = pin held high · brightness follows the average.',
    mo: ['Too bright.', 'Four brightness levels.', '20 % duty.', '50 %: the plain toggle.', '80 %: the average.', '0 % and 100 %.'],
    vo: "Then market research says the LED is blindingly bright. {s1} Marketing wants four brightness settings: 100, 80, 70 and 50 percent. But a pin is only on or off. So switch it fast, and choose how long it stays on: pulse-width modulation, PWM. {s2} Here's a pin that's high for 20 percent of every period. {s3} Here, 50 percent: the plain toggle the timer has been doing all along. {s4} And 80 percent. The share of each period spent high is the duty cycle, and it's also the signal's average. An LED's brightness follows that average. {s5} Zero percent is a pin held low. A hundred percent is a pin held high.",
    why: 'Duty cycle as the average, which is what an eye sees.',
    svg: () => {
      const SX = 350, SW = 440;
      return hd('Too bright') +
        mkt(110, 170) + PA('M92 146 Q110 136 128 146', 'p', { sw: 3 }) + glow(210, 150, 1, 'ex', 16) + t(210, 204, 'blinding', { a: 'middle', s: 13, c: 'd' }) +
        frag(1, box(40, 250, 236, 116, 'a', { fo: 0.06, rx: 8 }) + t(56, 280, 'Brightness, by button:', { s: 16 }) + t(56, 316, '100 % · 80 %', { s: 22, m: 1, c: 'a', w: 700 }) + t(56, 348, '70 % · 50 %', { s: 22, m: 1, c: 'a', w: 700 })) +
        frag(2, scope(SX, 112, SW, 340, { nx: 12, ny: 9 })) +
        PL.map(([d, y], i) => frag(i + 2, pwmLane(SX + 16, y, SW - 32, 64, d) + t(SX - 14, y + 38, Math.round(d * 100) + ' %', { a: 'end', s: 18, m: 1, c: 'a', w: 700 }) +
          glow(856, y + 32, d, 'ex', 14))).join('') +
        frag(4, t(SX + SW + 70, 470, 'brightness', { a: 'middle', s: 13, c: 'd' }) + t(SX + 16, 476, 'dashed: the average', { s: 13, c: 'a' })) +
        frag(5, t(500, 522, '0 % = pin held low  ·  100 % = pin held high  ·  brightness follows the average', { a: 'middle', s: 17, c: 'p', w: 600 }));
    } });

  const PP = ['timer interrupt 1:  LED on;  compare = ___;  reset timer', 'timer interrupt 2:  LED off; compare = ___;  reset timer'];
  add({ s: 7, ti: 'Pause: PWM from two interrupts', b: '9.8',
    tech: 'Top: a lilac panel, the 20 Hz setting: prescaler 1,000 (4,000 ticks a second), compare 200. A rose pseudo-code card: two interrupts that ping-pong, each with a blank compare. Step 1: the question. Step 2: the ring. Step 3: 160 and 40 drop into the blanks (opaque overlay); a gold trace below: 160 ticks high, 40 low, twice; a bracket over one cycle: 200 ticks = 50 ms; on 40 ms, off 10 ms. ' + PAUSE,
    mo: ['Ping-pong between two interrupts.', 'The question.', 'Pause: the ring counts down.', '160, then 40.'],
    vo: "You can build PWM out of interrupts. Take the 20 Hz setting: the counter ticks four thousand times a second, and compare is 200. Now ping-pong between two interrupts. The first turns the LED on and sets a new compare. The second turns it off and sets another. {s1} Keep the same 200-tick cycle, with the LED on for 80 percent of it. What goes in each blank? {s2} <gap 4> {s3} 160, then 40. The two halves still add up to 200 ticks, so the cycle still lasts 50 milliseconds: on for 40, off for 10.",
    why: 'Pause beat 2: duty cycle in timer ticks.',
    svg: () => {
      const CY = 196, col_ = PP[0].indexOf('___'), bx = cc.cx(40, col_, 16), WX = 60, WW = 800, WY = 400;
      return hd('PWM from two interrupts') +
        panel(40, 92, 520, ['prescaler 1,000 ⇒ 4,000 ticks a second', 'compare   200   ⇒ 20 cycles a second'], { s: 15, title: 'the 20 Hz setting' }) +
        code(40, CY, PP, 'rd', { s: 16, bc: 'rd' }) +
        frag(1, t(40, 316, 'Keep the same 200-tick cycle, with the LED on 80 % of it.', { s: 19, w: 700 }) + t(40, 344, 'What goes in each blank?', { s: 19, w: 700 })) +
        ringAt(2) +
        frag(3, [0, 1].map(i => ground(bx - 2, cc.ly(CY, i, 16) - 12, 34, 24, 4) + t(bx, cc.ly(CY, i, 16) + 6, i ? '40' : '160', { s: 16, m: 1, c: 'a', w: 800 })).join('') +
          wave(WX, WY, WW, 50, [[0, 1], [0.4, 0], [0.5, 1], [0.9, 0], [1, 0]], { shade: 1 }) +
          t(WX + 160, WY + 32, '160 ticks', { a: 'middle', s: 14, m: 1, c: 'p' }) + t(WX + 360, WY + 74, '40', { a: 'middle', s: 14, m: 1, c: 'p' }) +
          PA(`M${WX} ${WY - 10} V${WY - 16} H${WX + WW / 2} V${WY - 10}`, 'a', { sw: 2 }) + t(WX + WW / 4, WY - 24, '200 ticks = 50 ms', { a: 'middle', s: 15, m: 1, c: 'a', w: 700 }) +
          t(WX, WY + 120, 'on 40 ms, off 10 ms: 80 %, twenty times a second', { s: 17, c: 'a', w: 600 }));
    } });

  add({ s: 7, ti: 'Flashes, or too many interrupts', b: '9.8',
    tech: 'Two gold lanes. Top: 80 % duty at 20 cycles a second (four cycles across 200 ms), with an LED icon flashing (on, off) beside it: "you see flashes". Step 1: bottom: the same duty at 200 cycles a second (forty cycles across the same 200 ms), the LED a steady dim glow: "looks dim". Step 2: right, a rose counter: two interrupts per cycle: 20 cycles ⇒ 40 interrupts a second; 200 ⇒ 400. Step 3: "There\'s a better way."',
    mo: ['Twenty cycles a second: flashes.', 'Faster: a steady glow.', 'Every cycle costs two interrupts.', 'A better way.'],
    vo: "But look at it. Twenty cycles a second, and you see the LED flashing, not dimming. {s1} Shorten the cycle, and the flicker blurs into a steady, dim glow. {s2} The price is interrupts. Every cycle costs two of them. Twenty cycles a second is 40 interrupts. Two hundred is 400. The better it looks, the more time the processor spends answering the timer. {s3} There's a better way.",
    why: 'Why interrupt-driven PWM is a stopgap.',
    svg: () => {
      const X = 210, W = 440;
      return hd('Flashes, or too many interrupts') + t(X, 100, '200 ms of each · 80 % duty in both', { s: 14, c: 'd' }) +
        t(X - 20, 166, '20 a second', { a: 'end', s: 15, m: 1, c: 'a', w: 700 }) + wave(X, 130, W, 56, null, { duty: 0.8, periods: 4 }) +
        glow(700, 158, 1, 'ex', 14) + glow(760, 158, 0, 'ex', 14) + t(730, 212, 'you see flashes', { a: 'middle', s: 15, c: 'p' }) +
        frag(1, t(X - 20, 316, '200 a second', { a: 'end', s: 15, m: 1, c: 'a', w: 700 }) + wave(X, 280, W, 56, null, { duty: 0.8, periods: 40, sw: 1.4 }) +
          glow(730, 308, 0.55, 'ex', 14) + t(730, 362, 'looks dim', { a: 'middle', s: 15, c: 'p' })) +
        frag(2, box(820, 120, 150, 260, 'rd', { fo: 0.06, rx: 10 }) + t(895, 148, 'interrupts', { a: 'middle', s: 14, c: 'rd', w: 700 }) + t(895, 166, 'a second', { a: 'middle', s: 14, c: 'rd', w: 700 }) +
          t(895, 220, '40', { a: 'middle', s: 30, m: 1, c: 'rd', w: 700 }) + arr(895, 238, 895, 290, 'rd', { sw: 2.5 }) + t(895, 330, '400', { a: 'middle', s: 30, m: 1, c: 'rd', w: 700 }) +
          t(895, 362, '2 per cycle', { a: 'middle', s: 13, c: 'd' })) +
        frag(3, t(500, 460, 'There\'s a better way: let the timer switch the pin itself.', { a: 'middle', s: 21, c: 'a', w: 700 }));
    } });

  add({ s: 7, ti: 'PWM in hardware', b: '9.8',
    tech: 'Redrawn from the PWM figure\'s lower half. A scope: a gold sawtooth climbs from 0 over three periods. Step 1: a lilac dashed line A = 100 at the top; at each crossing the sawtooth snaps to 0, the output lane below goes high (gold), label "set high, reset counter". Step 2: a lilac dashed line B = 80; at each crossing the output drops low, label "set low, keep counting"; the high share shaded, 80 %. Step 3: right: "A: how often · B: how much of it high · no interrupts". Step 4: a gold caption, marked for example: 4 MHz ÷ (200 × 100) = 200 Hz switching, a 5 ms period.',
    mo: ['Two compare registers.', 'A resets: the period.', 'B sets the pin low: the duty cycle.', 'No interrupts.', 'For example: 200 Hz.'],
    vo: "Many timers have several compare registers, each with its own action. That's enough for PWM with no code at all. {s1} Watch the counter climb. Compare A is 100. When the count reaches A, the timer resets and sets the pin high. So A sets how often the cycle repeats. {s2} Compare B is 80. When the count reaches B, the timer sets the pin low and keeps counting. So B sets the duty cycle: here, 80 percent. {s3} The timer does both on its own. No interrupts. {s4} For example: with our 4 MHz clock, a prescaler of 200 and A at 100 switch at 200 hertz, one cycle every five milliseconds.",
    why: 'Hardware PWM: two compares, zero interrupts.',
    svg: () => {
      const SX = 60, SW = 620, SY = 104, top = SY + 30, base = SY + 190, H = base - top, n = 3, pw = (SW - 40) / n, x0 = SX + 20;
      const yv = v => base - v / 100 * H;
      let saw = [];
      for (let k = 0; k < n; k++) saw.push([x0 + k * pw, base], [x0 + (k + 1) * pw, top]);
      const sawPts = [];
      for (let k = 0; k < n; k++) { sawPts.push([x0 + k * pw, base], [x0 + (k + 1) * pw, top]); if (k < n - 1) sawPts.push([x0 + (k + 1) * pw, base]); }
      const OY = base + 50;
      let dots = '';
      for (let k = 0; k < n; k++) dots += `<circle cx="${n1(x0 + k * pw + 0.8 * pw)}" cy="${n1(yv(80))}" r="5" fill="${col('sp')}"/>` + `<circle cx="${n1(x0 + (k + 1) * pw)}" cy="${n1(top)}" r="5" fill="${col('sp')}"/>`;
      return hd('PWM in hardware') +
        scope(SX, SY, SW, 330, { nx: 12, ny: 6 }) + t(SX + 8, SY + 20, 'counter', { s: 13, m: 1, c: 'a', w: 700 }) + pl(sawPts, 'a', { sw: 2.5 }) +
        frag(1, line(x0, top, x0 + SW - 40, top, 'sp', { sw: 2, dash: true }) + t(SX + SW + 18, top - 2, 'A = 100', { s: 17, m: 1, c: 'sp', w: 700 }) +
          t(SX + SW + 18, top + 20, 'set high, reset counter', { s: 14, c: 'p' }) +
          t(SX + 8, OY + 2, 'output', { s: 13, m: 1, c: 'a', w: 700 })) +
        frag(2, line(x0, yv(80), x0 + SW - 40, yv(80), 'sp', { sw: 2, dash: true }) + t(SX + SW + 18, yv(80) + 30, 'B = 80', { s: 17, m: 1, c: 'sp', w: 700 }) +
          t(SX + SW + 18, yv(80) + 52, 'set low, keep counting', { s: 14, c: 'p' }) + dots +
          wave(x0, OY + 14, SW - 40, 46, null, { duty: 0.8, periods: 3 }) + t(SX + SW + 18, OY + 44, '80 % high', { s: 17, m: 1, c: 'a', w: 700 })) +
        frag(3, box(SX + SW + 14, 446, 270, 98, 'g', { fo: 0.06, rx: 8 }) + t(SX + SW + 30, 474, 'A: how often it repeats', { s: 15, c: 'p' }) +
          t(SX + SW + 30, 498, 'B: how much of it is high', { s: 15, c: 'p' }) + t(SX + SW + 30, 526, 'no interrupts at all', { s: 16, c: 'g', w: 700 })) +
        frag(4, t(SX, 486, 'for example:', { s: 14, c: 'd', it: 1 }) + mono(SX + 96, 486, '4 MHz ÷ (200 × 100) = 200 Hz switching, a 5 ms period', { s: 16, c: 'a', w: 700 }));
    } });

  const BLV = [[80, 0.8], [70, 0.7], [50, 0.5], [100, 1]];
  add({ s: 7, ti: 'One number per press', b: '9.8',
    tech: 'Four columns, one per brightness: a lilac B register value (80, 70, 50; the last "100 %: pin held on"), a mini sawtooth panel with the B line at that height and the output\'s high share shaded, and a blue LED dimming in steps. Step 1 lights the button presses between columns (rose). Step 2, bottom left: the "snoring" fade (a PWM line whose duty ramps up and down, the LED breathing); bottom right: a tricolour LED, three duty cycles mixing into a teal glow. Step 3: a grey strip: PWM-capable pins are usually a subset of timer pins · motors need their own flavours of PWM.',
    mo: ['B is the only number that changes.', 'Each press writes the next B.', 'Fades and colour mixing.', 'Two cautions.'],
    vo: "Once PWM is set up, a button press writes one number. {s1} B goes from 80 to 70 to 50, and the LED dims in steps. A hundred percent is just the pin held on. Main never touches the LED. {s2} The same trick does more. Step the duty cycle up and down, and the LED breathes in and out, a slow snoring fade. Give a tricolour LED three duty cycles, and you can mix colours. {s3} Two cautions. Which pins can do PWM depends on the processor, and it's usually a subset of the timer pins. And motors need their own flavours of PWM, with extra hardware.",
    why: 'What the application code is left with, and where PWM goes next.',
    svg: () => {
      const cw = 220, X0 = 40, PY = 176, PH = 104;
      const col_ = (k, [b, d]) => {
        const x = X0 + k * (cw + 10), top = PY + 12, base = PY + PH - 34, H = base - top, yB = base - (d < 1 ? d : 1) * H, n = 2, pw = (cw - 24) / n;
        const pts = []; for (let j = 0; j < n; j++) { pts.push([x + 12 + j * pw, base], [x + 12 + (j + 1) * pw, top]); if (j < n - 1) pts.push([x + 12 + (j + 1) * pw, base]); }
        return box(x, PY - 46, cw, 36, 'sp', { fo: 0.1, rx: 8, l: d < 1 ? 'B = ' + b : '100 %: held on', ls: 16, lm: 1 }) +
          box(x, PY, cw, PH, 's', { fo: 0.04, rx: 6, sw: 1.2 }) + (d < 1 ? pl(pts, 'a', { sw: 1.8, op: 0.7 }) + line(x + 12, yB, x + cw - 12, yB, 'sp', { sw: 1.8, dash: true }) : '') +
          wave(x + 12, base + 10, cw - 24, 16, d < 1 ? null : [[0, 1]], d < 1 ? { duty: d, periods: n, sw: 2 } : { sw: 2, shade: 1 }) +
          glow(x + cw / 2, PY + PH + 36, d * 0.9 + 0.1, 'ex', 14);
      };
      const breathe = Array.from({ length: 16 }, (_, j) => 0.1 + 0.8 * (0.5 - 0.5 * Math.cos(2 * Math.PI * j / 16)));
      return hd('One number per press') + BLV.map((v, k) => col_(k, v)).join('') +
        frag(1, [0, 1, 2].map(k => PA(`M${X0 + k * (cw + 10) + cw / 2 + 30} ${PY - 50} Q${X0 + k * (cw + 10) + cw + 5} ${PY - 80} ${X0 + (k + 1) * (cw + 10) + cw / 2 - 34} ${PY - 54}`, 'rd', { sw: 2 }) +
          arr(X0 + (k + 1) * (cw + 10) + cw / 2 - 42, PY - 58, X0 + (k + 1) * (cw + 10) + cw / 2 - 32, PY - 51, 'rd', { sw: 2, h: 8 }) +
          t(X0 + k * (cw + 10) + cw + 5, PY - 72, 'press', { a: 'middle', s: 13, c: 'rd' })).join('')) +
        frag(2, t(40, 360, 'the "snoring" fade', { s: 15, c: 'p', w: 700 }) + wave(40, 374, 420, 40, null, { duty: breathe, periods: 16, sw: 1.6 }) +
          analog(40, 374, 420, 40, u => 0.1 + 0.8 * (0.5 - 0.5 * Math.cos(2 * Math.PI * u)), { uni: 1, c: 'p', dash: 1, sw: 1.5 }) +
          t(540, 360, 'a tricolour LED', { s: 15, c: 'p', w: 700 }) +
          [['r', 0.1, 'R 10 %'], ['g', 0.7, 'G 70 %'], ['ex', 0.6, 'B 60 %']].map(([c, d, l], i) => glow(566 + i * 64, 396, d, c, 11) + t(566 + i * 64, 438, l, { a: 'middle', s: 13, m: 1, c: 'd' })).join('') +
          arr(762, 396, 812, 396, 'd') + glow(860, 396, 0.85, 'pf', 18) + t(860, 444, 'mixed', { a: 'middle', s: 13, c: 'pf' })) +
        frag(3, box(24, 478, 952, 44, 'd', { fo: 0.06 }) + t(500, 506, 'PWM-capable pins are usually a subset of timer pins  ·  motors need their own flavours of PWM', { a: 'middle', s: 15, c: 'p' }));
    } });

  /* ============ S8 · Shipping the product ============ */
  add({ s: 8, ti: 'Pause: the final blink rate', b: '9.9',
    tech: 'Top: the marketing icon with its final card: blue · 8 Hz · 100 %, a rose "?" by 8 Hz (it wasn\'t on the list). Right: the header card (4 MHz clock · compare ≤ 255 · prescaler ≤ 1,023) and the formula. Step 1: the question. Step 2: the ring. Step 3: 8 Hz blink ⇒ 16 Hz interrupt; 4,000,000 / 16 = 250,000. Step 4: the factor tree 250,000 → 1,000 × 250, both into lilac register slots with ✓; green 16.000 Hz, 0 % error; gold: zero-based registers hold 999 and 249. ' + PAUSE,
    mo: ['Marketing\'s final spec.', 'The question.', 'Pause: the ring counts down.', 'Double it: 250,000.', '1,000 × 250: exact.'],
    vo: "Marketing has decided. A blue LED, eight hertz, full brightness. Yes, eight. It wasn't one of the options. {s1} So: an 8 Hz blink, on our example chip. Find a prescaler and a compare. {s2} <gap 4> {s3} Double the blink rate first: a 16 Hz interrupt. Four million over sixteen is 250,000, a whole number. {s4} It splits cleanly into a thousand times 250. A thousand fits the prescaler, and 250 fits under 255. Exactly sixteen hertz, zero error. Zero-based registers would hold 999 and 249.",
    why: 'Pause beat 3: the viewer runs the method once, end to end.',
    svg: () => hd('The final spec') +
      mkt(90, 160) + box(150, 112, 300, 84, 'ex', { fo: 0.08, rx: 8 }) + t(170, 146, 'blue · 8 Hz · 100 %', { s: 21, m: 1, c: 'ex', w: 700 }) + t(170, 180, '8 Hz? It wasn\'t one of the options.', { s: 14, c: 'rd' }) +
      panel(520, 120, 420, ['4 MHz clock', 'compare ≤ 255 · prescaler ≤ 1,023', 'freq = clockIn / (prescaler × compare)'], { s: 14, c: 'sp', title: 'our example chip' }) +
      frag(1, t(40, 252, 'An 8 Hz blink. Find a prescaler and a compare.', { s: 22, w: 700 })) +
      ringAt(2) +
      frag(3, mono(40, 310, '8 Hz blink ⇒ 16 Hz interrupt', { s: 18, c: 'a' }) + mono(40, 346, '4,000,000 / 16 = 250,000', { s: 20, w: 700 }) +
        t(40, 376, 'a whole number', { s: 15, c: 'd' })) +
      frag(4, tree(740, 310, '250,000', '1,000', '250', { dx: 110, dy: 50 }) +
        slot(520, 384, 210, 'prescaler', '≤ 1,023', '1,000', 1) + slot(750, 384, 210, 'compare', '≤ 255', '250', 1) +
        check(56, 430, 'g', 26) + t(78, 430, '16.000 Hz · 0 % error', { s: 22, c: 'g', w: 700 }) +
        t(40, 470, 'zero-based registers: write 999 and 249', { s: 15, c: 'a' })) +
      foot(540) });

  // the prototype's modules, slightly askew (the spaghetti), and the shipped tree
  const SPAG = [['Main', 'app', 60, 110, -4], ['Init', 'app', 250, 100, 3], ['I/O mapping', 'if', 420, 116, -2], ['LED', 'app', 80, 214, 5], ['Button', 'app', 250, 200, -5],
    ['LED timer', 'app', 420, 226, 3], ['LED PWM', 'app', 70, 322, -3], ['I/O pin handler', 'if', 250, 312, 4], ['Processor HAL', 'if', 430, 336, -3]];
  const GONE = [1, 3, 4, 6, 7];
  const TAGS = { 6: '100 % needs no PWM', 4: 'nothing to choose', 7: 'LED never changes' };
  const tidy = (x, y, o = {}) => mod(x + 110, y, 160, 46, 'Main', { c: 'app' }) + arr(x + 190, y + 48, x + 190, y + 74, 'd', { sw: 2 }) +
    mod(x + 110, y + 78, 160, 46, 'LED timer', { c: 'app' }) + arr(x + 170, y + 126, x + 100, y + 156, 'd', { sw: 2 }) + arr(x + 210, y + 126, x + 280, y + 156, 'd', { sw: 2 }) +
    (o.glow ? box(x - 6, y + 154, 192, 92, 'a', { fo: 0.08, rx: 10, sw: 2.5 }) : '') +
    mod(x, y + 160, 180, 50, 'I/O mapping', { c: 'if' }) + pill(x + 20, y + 214, 'V1', o.glow ? 'a' : 'pf', { s: 13, h: 24, w: 52, fo: o.glow ? 0.3 : 0.14 }) + pill(x + 82, y + 214, 'V2', 'pf', { s: 13, h: 24, w: 52 }) +
    mod(x + 200, y + 160, 180, 50, 'Processor HAL', { c: 'if' }) + arr(x + 290, y + 212, x + 290, y + 236, 'd', { sw: 2 }) +
    mcu(x + 200, y + 240, { l: 'chip', w: 180, h: 46, ls: 16 });
  add({ s: 8, ti: 'Untangle before you ship', b: '9.9',
    tech: 'Redrawn from the comparison figure. Left two-thirds: nine loose blue and teal module boxes, slightly askew, joined by tangled faint lines (Main, Init, I/O mapping, LED, Button, LED timer, LED PWM, I/O pin handler, Processor HAL). Right: a slate "version control" drawer. Step 1: the lines fade; Init, LED, Button, LED PWM and I/O pin handler fade from the left and appear as small pills in the drawer, three with tags (100 % needs no PWM · nothing to choose · the LED never changes). Step 2: the remaining four fade and reappear as a tidy tree on the left: Main → LED timer → I/O mapping (V1, V2 tabs) and Processor HAL over a slate chip.',
    mo: ['The prototype\'s modules, tangled.', 'Five go into version control.', 'Four boxes ship.'],
    vo: "And they want to ship as soon as the parameters are set. But look at what the prototypes left behind. Nine modules, tangled together. {s1} At full brightness there's nothing for PWM to do. There's no rate to pick with the button, and no LED to choose. Those modules go into version control, tagged, where you can find them again. {s2} The shipped design keeps four boxes. Main starts the LED timer, which uses the I/O mapping and the processor's hardware layer.",
    why: 'Shipping code is prototype code with the exploration taken out.',
    svg: () => {
      const W = 150, H = 46, ctr = i => [SPAG[i][2] + W / 2, SPAG[i][3] + H / 2];
      const links = [[0, 1], [0, 5], [0, 4], [1, 2], [1, 8], [3, 7], [3, 5], [4, 7], [5, 6], [5, 8], [6, 7], [7, 2], [7, 8], [2, 5], [4, 0]];
      const sp = links.map(([a, b]) => { const [x1, y1] = ctr(a), [x2, y2] = ctr(b); return PA(`M${x1} ${y1} Q${(x1 + x2) / 2 + 40} ${(y1 + y2) / 2 - 30} ${x2} ${y2}`, 'd', { sw: 1.3, op: 0.5 }); }).join('');
      const bx = i => mod(SPAG[i][2], SPAG[i][3], W, H, SPAG[i][0], { c: SPAG[i][1], ls: 15 });
      const sk = i => g(bx(i), {}).replace('<g>', `<g transform="rotate(${SPAG[i][4]} ${ctr(i)[0]} ${ctr(i)[1]})">`);
      const DX = 650, DY = 220;
      return hd('Untangle before you ship') +
        fragOut(1, sp) + GONE.map(i => fragOut(1, sk(i))).join('') + [0, 2, 5, 8].map(i => fragOut(2, sk(i))).join('') +
        box(DX, DY, 310, 300, 's', { fo: 0.08, rx: 10 }) + t(DX + 16, DY + 28, 'version control', { s: 16, c: 's', w: 700 }) + t(DX + 16, DY + 48, 'tagged, and easy to find again', { s: 13, c: 'd' }) +
        frag(1, GONE.map((i, k) => pill(DX + 16, DY + 66 + k * 44, SPAG[i][0], SPAG[i][1] === 'if' ? 'pf' : 'ex', { s: 14, h: 30, fo: 0.1 }) +
          (TAGS[i] ? t(DX + 30 + pill.width(SPAG[i][0], 14), DY + 86 + k * 44, TAGS[i], { s: 13, c: 'd', it: 1 }) : '')).join('')) +
        frag(2, tidy(60, 110) + t(650, 140, 'What ships: four boxes.', { s: 18, w: 700 }) + t(650, 166, 'Main → LED timer → I/O mapping', { s: 14, c: 'd' }) + t(650, 186, 'and the processor HAL.', { s: 14, c: 'd' }));
    } });

  const COM = ['int main(void) {', '    LedTimerInit();', '//  ButtonInit();', '//  if (ButtonPressed()) {', '//      PwmSetDuty(gLevels[gNext]);', '//  }', '    for (;;) { }', '}'];
  add({ s: 8, ti: 'Delete it, and the hard call', b: '9.9',
    tech: 'Left: a short blue code card, titled "for example" (the video\'s own), with a block of greyed // lines. Step 1: red strike-throughs over the commented lines; caption: commented-out code tells the next person nothing about why; delete it, trust the history. Step 2, right: a balance on a slate post. Left pan: a teal plug "injected I/O handler", "flexible later". Right pan: a timer is wired to one pin anyway · a config file for every case · harder to read. Step 3: the beam tips toward "readable files" (green); a grey note: either choice is defensible.',
    mo: ['Commented-out code.', 'Delete it; trust the history.', 'Dependency injection, on a balance.', 'Readable files win, here.'],
    vo: "Don't keep the old code around as comments. {s1} Commented-out code tells the next person nothing about why it's there, or whether it still works. Delete it, and trust the history. {s2} The harder call is dependency injection: handing the LED code its pin through an I/O handler, so it can drive any LED. That's flexible. But once a timer is tied to one pin, the setup is processor-specific anyway, and keeping it flexible means a configuration file for every case. {s3} Here, readable files win, even at the cost of a few bugs at first. Either choice is respectable.",
    why: 'Two shipping decisions: delete dead code; drop flexibility that no longer pays.',
    svg: () => {
      const S = 15, X = 40, Y = 110, PX = 710, PY = 260, tilt = 9, L = 150, a = tilt * Math.PI / 180;
      const lx = PX - L * Math.cos(a), ly = PY - L * Math.sin(a), rx = PX + L * Math.cos(a), ry = PY + L * Math.sin(a);
      const strike = [2, 3, 4, 5].map(i => line(cc.cx(X, 0, S), cc.ly(Y, i, S), cc.cx(X, COM[i].length, S), cc.ly(Y, i, S), 'r', { sw: 2 })).join('');
      const pan = (x, y, w, h) => line(x, y, x - w / 2 + 8, y + 40, 's', { sw: 1.5 }) + line(x, y, x + w / 2 - 8, y + 40, 's', { sw: 1.5 }) + box(x - w / 2, y + 40, w, h, 's', { fo: 0.06, rx: 8 });
      const level = line(PX - L, PY, PX + L, PY, 's', { sw: 4 });
      return hd('Delete it, and the hard call') +
        cc(X, Y, COM, { s: S, dim: [2, 3, 4, 5], gut: 'aa    aa', title: 'for example' }) +
        frag(1, strike + t(X, 332, 'Commented-out code tells the next', { s: 16, c: 'p' }) + t(X, 354, 'person nothing about why.', { s: 16, c: 'p' }) +
          t(X, 388, 'Delete it. Version control remembers.', { s: 17, c: 'g', w: 700 })) +
        frag(2, PA(`M${PX} ${PY} L${PX - 26} ${PY + 210} L${PX + 26} ${PY + 210} Z`, 's', { fill: 's', fo: 0.12, sw: 2 }) + `<circle cx="${PX}" cy="${PY}" r="6" fill="${col('s')}"/>` +
          fragOut(3, level + pan(PX - L, PY, 170, 74) + pan(PX + L, PY, 200, 86) +
            pill(PX - L - 74, PY + 50, 'injected I/O handler', 'pf', { s: 13, h: 26 }) + t(PX - L, PY + 100, 'flexible later', { a: 'middle', s: 14, c: 'pf', w: 700 }) +
            t(PX + L, PY + 64, 'a timer wired to one pin', { a: 'middle', s: 13, c: 'p' }) + t(PX + L, PY + 84, 'a config file for every case', { a: 'middle', s: 13, c: 'p' }) + t(PX + L, PY + 104, 'harder to read', { a: 'middle', s: 13, c: 'p' }))) +
        frag(3, line(lx, ly, rx, ry, 's', { sw: 4 }) + pan(lx, ly, 170, 74) + pan(rx, ry, 200, 86) +
          pill(lx - 74, ly + 50, 'injected I/O handler', 'pf', { s: 13, h: 26 }) + t(lx, ly + 100, 'flexible later', { a: 'middle', s: 14, c: 'pf', w: 700 }) +
          t(rx, ry + 64, 'a timer wired to one pin', { a: 'middle', s: 13, c: 'p' }) + t(rx, ry + 84, 'a config file for every case', { a: 'middle', s: 13, c: 'p' }) + t(rx, ry + 104, 'harder to read', { a: 'middle', s: 13, c: 'p' }) +
          t(PX, 140, 'readable files win, here', { a: 'middle', s: 20, c: 'g', w: 700 }) + t(PX, 166, 'either choice is defensible', { a: 'middle', s: 14, c: 'd' }));
    } });

  add({ s: 8, ti: 'What stays', b: '9.9',
    tech: 'Left: the shipped tree (Main → LED timer → I/O mapping with V1, V2 tabs, and Processor HAL over a chip); the I/O mapping box outlined gold, its V1 tab glowing. Step 1, right: three short lines: one header file · costs nothing at run time · you\'ll inherit the old board. Step 2: a blue closing line across the foot: the prototype code wasn\'t wasted; it\'s why the final code can be this small.',
    mo: ['The I/O mapping stays.', 'Cheap, and likely to matter.', 'The prototype wasn\'t wasted.'],
    vo: "One thing stays: the I/O mapping header, old board included. {s1} It's a separate file, and it costs no cycles at run time. And embedded engineers tend to end up with the oldest hardware. {s2} The prototype code wasn't wasted. It helped marketing see the product, it taught you how the timer works, and it's why the final code can be this small. If you ever need a feature back, trust your future self to write it again.",
    why: 'Keep what is cheap and likely to matter; credit the exploration.',
    svg: () => hd('What stays') + tidy(60, 110, { glow: 1 }) +
      frag(1, [['one header file', 'p'], ['costs nothing at run time', 'g'], ['you\'ll inherit the old board', 'a']].map(([l, c], i) =>
        box(560, 130 + i * 70, 380, 52, c, { fo: 0.06, rx: 8 }) + t(580, 162 + i * 70, l, { s: 18, c, w: 700 })).join('')) +
      frag(2, box(24, 440, 952, 80, 'ex', { fo: 0.08 }) + t(500, 474, 'The prototype code wasn\'t wasted.', { a: 'middle', s: 21, c: 'ex', w: 700 }) +
        t(500, 502, 'It\'s why the final code can be this small.', { a: 'middle', s: 17, c: 'p' })) });

  /* ============ S9 · Outro ============ */
  const WAIT = ['void IOWaitForRegChange(unsigned int* reg, unsigned int bitmask){', '  unsigned int orig = *reg & bitmask;', '  while (orig == (*reg & bitmask)) { /* do nothing */ ; }', '}'];
  add({ s: 9, ti: 'A question worth answering', b: '9.10',
    tech: 'The source\'s C function on a code card, lilac gutter on the two *reg lines; the question under it; a 2 s held beat (no ring). Step 1: two grey ghost answers float up: no comment · no timeout, "fair points, not the bug". Step 2: a scope: the register bit goes high (gold edge) while a blue loop arrow keeps circling; slate tag "optimisations on". Step 3: a slate compiler box: what the optimiser may do: read *reg once, then spin on the copy. Step 4: the fix in lilac, volatile unsigned int* reg, and the caption: this can change behind your back; read it every time.',
    mo: ['What\'s wrong with it?', 'Not the bug.', 'The bit changes; the loop never ends.', 'The read moves out of the loop.', 'volatile.'],
    vo: "Here's a question worth being able to answer. This function waits for a register bit to change. What's wrong with it? <gap 2> {s1} No comment, and no timeout. Fair points, but not the bug. {s2} The clue: on a scope, the bit clearly changes, but the function never returns. And it was compiled with optimisations on. {s3} The loop never changes what reg points to, so the compiler may read it once, and spin on the copy forever. {s4} The fix is one word: volatile. It tells the compiler the value can change behind its back, so read it every time.",
    why: 'The closing question: volatile, the keyword that makes register polling work.',
    svg: () => {
      const SX = 40, SY = 270, SW = 400, SH = 130;
      return hd('What\'s wrong with this function?') +
        cc(40, 96, WAIT, { s: 14, gut: ' rr ' }) +
        frag(1, fragOut(2, t(60, 236, 'no comment?', { s: 18, c: 'd', it: 1 }) + t(240, 236, 'no timeout?', { s: 18, c: 'd', it: 1 }) + t(420, 236, 'fair points, not the bug', { s: 16, c: 'd' }))) +
        frag(2, scope(SX, SY, SW, SH, { nx: 8, ny: 4 }) + t(SX + 8, SY + 18, 'the register bit', { s: 13, m: 1, c: 'a', w: 700 }) +
          wave(SX + 16, SY + 40, SW - 32, 60, [[0, 0], [0.35, 1]]) +
          PA(`M${SX + SW - 60} ${SY + SH + 64} a 22 22 0 1 1 1 0`, 'ex', { sw: 2.5 }) + arr(SX + SW - 58, SY + SH + 64, SX + SW - 56, SY + SH + 66, 'ex', { h: 9 }) +
          t(SX + SW - 96, SY + SH + 52, 'still looping', { a: 'end', s: 15, c: 'ex' }) + pill(SX, SY + SH + 30, 'optimisations on', 's', { s: 13, h: 26 })) +
        frag(3, box(480, SY - 10, 480, 150, 's', { fo: 0.06, rx: 10 }) + t(496, SY + 14, 'what the optimiser may do', { s: 14, c: 's', w: 700 }) +
          code(492, SY + 26, ['orig = *reg & bitmask;', 'now  = *reg & bitmask;  // read once', 'while (orig == now) { }  // forever'], 'p', { s: 14 })) +
        frag(4, box(480, 440, 480, 92, 'sp', { fo: 0.08, rx: 10 }) + mono(500, 474, 'volatile unsigned int* reg', { s: 18, c: 'sp', w: 700 }) +
          t(500, 504, 'volatile: this can change behind your back;', { s: 15, c: 'p' }) + t(500, 524, 'read it every time.', { s: 15, c: 'p' }));
    } });

  const RECAP = [['a', 'A timer divides a clock:', 'interrupt frequency = clock ÷ (prescaler × compare).'],
    ['sp', 'Registers have sizes. Factor when you can, search when you can\'t,', 'and use a bigger timer when nothing fits.'],
    ['a', 'PWM: one compare sets the period, another the duty cycle,', 'and the hardware does the switching.'],
    ['ex', 'Before shipping, prune the prototype into version control', 'and keep what\'s cheap and likely to matter.']];
  add({ s: 9, ti: 'Recap', b: '9.10',
    tech: 'Four recap lines with colour chips (gold, lilac, gold, blue), one per step, left of a small board: a slate microcontroller with a timer block inside, a gold pin to a blue LED, the timer\'s PWM wave beside it. Step 5: the end card band: Divide by 200,000 · Purpose-Built · video 9 of 11.',
    mo: ['The board, with its timer.', 'A timer divides a clock.', 'Sizes: factor, search, or go bigger.', 'PWM in hardware.', 'Prune before shipping.', 'End card.'],
    vo: "So, four things to take away. {s1} A timer divides a clock: the interrupt frequency is the clock, divided by prescaler times compare. {s2} Registers have sizes. Factor when you can, search when you can't, and use a bigger timer when nothing fits. {s3} For PWM, one compare sets the period, another sets the duty cycle, and the hardware does the switching. {s4} And before shipping, prune the prototype into version control, and keep what's cheap and likely to matter. {s5} Know the hardware well enough to make it keep time for you.",
    why: 'The four ideas to keep, and the end card.',
    svg: () => {
      const MB = { pins: { r: ['OUT'] }, l: ' ', w: 170, h: 130 }, MX = 700, MY = 130, [px, py] = mcu.pin(MX, MY, MB, 'r', 0);
      return hd('Four things to keep') +
        mcu(MX, MY, MB) + t(MX + 24, MY + 40, 'MCU', { s: 18, c: 'p', w: 800 }) + box(MX + 20, MY + 66, 90, 46, 's', { fo: 0.16, l: 'timer', ls: 14 }) + wire([[px, py], [912, py]], { c: 'a' }) + led(944, py + 40, { c: 'ex', on: 1, v: 1 }) +
        wire([[912, py], [944, py], [944, py + 8]], { c: 'a' }) + wave(MX, 310, 260, 36, null, { duty: 0.8, periods: 4, sw: 2 }) + t(MX, 370, 'the timer drives the pin', { s: 13, c: 'd' }) +
        RECAP.map(([c, a, b], i) => frag(i + 1, box(40, 104 + i * 96, 10, b ? 62 : 40, c, { fo: 1, rx: 3, sw: 0 }) + t(64, 128 + i * 96, a, { s: 17, c: 'p', w: 600 }) +
          (b ? t(64, 154 + i * 96, b, { s: 17, c: 'p', w: 600 }) : ''))).join('') +
        frag(5, titleBand());
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
