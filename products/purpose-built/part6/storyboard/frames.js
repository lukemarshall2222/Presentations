/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 6)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from.
   Code on screen is the source's own C, read but never compiled or run, with the outline's corrections:
   FlashTest's first parameter is startAddress; test 1 logs "truncation on block read"; test 2's expected value is (i + 0x55), low byte;
   the switch cases call fir / iir and break; BKPT macros use straight quotes and are shown as per-processor alternatives.
   The errorCodes.h enum, the terminal output and the illustrative values (log lines, clamped number) are the video's own. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, ring, check, cross, spark, cc, tty, panel, note, banner, cells, sw, chip,
    R_, C_, PA, pl, mcu, ic, wire, led, button, res, gnd, vcc, hex, reg, scope, wave, analog, mod, person, sensor, scopeIcon, meter, col, n1, BG } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What you need first', fam: 'hw' },
    { id: 'S2', name: 'Three kinds of tests', fam: 'ok' },
    { id: 'S3', name: 'What to test', fam: 'cu' },
    { id: 'S4', name: 'A flash test', fam: 'sp' },
    { id: 'S5', name: 'Command and response', fam: 'pf' },
    { id: 'S6', name: 'The command pattern', fam: 'ex' },
    { id: 'S7', name: 'Degrade or stop', fam: 'er' },
    { id: 'S8', name: 'Error codes, one flow', fam: 'a' },
    { id: 'S9', name: 'Errors that hide', fam: 'rd' },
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
  const cp = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const ringAt = f => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => R_(x, y, w, h, c, fo, { rx: o.rx || 0, sw: o.sw || 0, dash: o.dash, op: o.op });
  const dot = (x, y, r, c, op = 1) => C_(x, y, r, c, op, { sw: 0 });
  const rad = d => d * Math.PI / 180;
  // an arc of a circle from angle a1 to a2 (degrees, clockwise on screen) with an arrowhead at a2
  const arcArrow = (cx, cy, r, a1, a2, c = 'd', o = {}) => {
    const ry = o.ry || r, p = a => [n1(cx + r * Math.cos(rad(a))), n1(cy + ry * Math.sin(rad(a)))];
    const [x1, y1] = p(a1), [x2, y2] = p(a2), [x0, y0] = p(a2 - 4);
    return `<path d="M${x1} ${y1} A${r} ${ry} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${x2} ${y2}" fill="none" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>` +
      arr(x0, y0, x2 + (x2 - x0) * 0.6, y2 + (y2 - y0) * 0.6, c, { sw: 0.1, h: o.h || 11 });
  };
  // a laptop: screen bezel around (x, y, w, h), a keyboard base under it
  const laptop = (x, y, w, h) => R_(x - 8, y - 8, w + 16, h + 16, 's', 0.08, { rx: 10, sw: 2 }) +
    pl([[x - 22, y + h + 10], [x + w + 22, y + h + 10], [x + w + 40, y + h + 28], [x - 40, y + h + 28]], 's', { fill: 's', fo: 0.12, sw: 2 });
  // a gold clock face, its minute hand at angle a (degrees from 12)
  const clock = (x, y, r, a = 60, c = 'a') => C_(x, y, r, c, 0.08, { sw: 2.5 }) +
    [0, 90, 180, 270].map(k => line(x + (r - 6) * Math.sin(rad(k)), y - (r - 6) * Math.cos(rad(k)), x + (r - 2) * Math.sin(rad(k)), y - (r - 2) * Math.cos(rad(k)), c, { sw: 2 })).join('') +
    line(x, y, x + r * 0.75 * Math.sin(rad(a)), y - r * 0.75 * Math.cos(rad(a)), c, { sw: 2.5 }) + line(x, y, x + r * 0.45 * Math.sin(rad(a / 12 + 120)), y - r * 0.45 * Math.cos(rad(a / 12 + 120)), c, { sw: 3 }) + dot(x, y, 3, c);
  // a power symbol
  const pwr = (x, y, r, c = 'g') => `<path d="M${n1(x - r * 0.7)} ${n1(y - r * 0.7)} A${r} ${r} 0 1 0 ${n1(x + r * 0.7)} ${n1(y - r * 0.7)}" fill="none" stroke="${col(c)}" stroke-width="3" stroke-linecap="round"/>` + line(x, y - r - 3, x, y - 2, c, { sw: 3 });
  // a red stop flag on a pole, the pole's foot at (x, y)
  const flag = (x, y, c = 'r') => line(x, y, x, y - 30, 'd', { sw: 2.5 }) + pl([[x, y - 30], [x + 22, y - 24], [x, y - 17]], c, { fill: c, fo: 0.85, sw: 1.5 });
  // a padlock
  const lock = (x, y, c = 'a') => `<path d="M${x - 7} ${y - 4} V${y - 10} A7 7 0 0 1 ${x + 7} ${y - 10} V${y - 4}" fill="none" stroke="${col(c)}" stroke-width="2.5"/>` + R_(x - 11, y - 5, 22, 17, c, 0.4, { rx: 3, sw: 2 });
  // an hourglass
  const hourglass = (x, y, c = 'a') => pl([[x - 16, y - 24], [x + 16, y - 24], [x, y], [x + 16, y + 24], [x - 16, y + 24], [x, y]], c, { fill: c, fo: 0.12, sw: 2.5 }) +
    pl([[x - 8, y + 18], [x + 8, y + 18], [x, y + 8]], c, { fill: c, fo: 0.7, sw: 1 }) + line(x - 20, y - 24, x + 20, y - 24, c, { sw: 3 }) + line(x - 20, y + 24, x + 20, y + 24, c, { sw: 3 });
  // a screen showing a test pattern
  const patternScreen = (x, y) => R_(x - 34, y - 24, 68, 46, 's', 0.1, { rx: 4, sw: 2 }) +
    ['r', 'a', 'g', 'pf', 'ex', 'sp'].map((c, k) => rect(x - 30 + k * 10, y - 20, 10, 38, c, 0.75)).join('') + line(x - 10, y + 22, x + 10, y + 22, 's', { sw: 2 }) + line(x, y + 22, x, y + 30, 's', { sw: 2.5 });
  // a face with crossed eyes
  const crossEyed = (x, y) => C_(x, y, 24, 'p', 0.12, { sw: 2.5 }) + C_(x - 9, y - 5, 6, 'p', 0, { sw: 2 }) + C_(x + 9, y - 5, 6, 'p', 0, { sw: 2 }) +
    dot(x - 5, y - 4, 2.6, 'p') + dot(x + 5, y - 4, 2.6, 'p') + PA(`M${x - 8} ${y + 11} Q${x} ${y + 15} ${x + 8} ${y + 11}`, 'p', { sw: 2 });
  // a crumpled card
  const crumpled = (x, y, c = 'd') => pl([[x - 26, y - 18], [x - 8, y - 26], [x + 6, y - 16], [x + 24, y - 22], [x + 28, y - 2], [x + 20, y + 14], [x + 26, y + 24], [x + 2, y + 20], [x - 14, y + 26], [x - 22, y + 10], [x - 30, y + 2]], c, { fill: c, fo: 0.15, sw: 2 }) +
    pl([[x - 14, y - 8], [x + 2, y - 2], [x + 12, y - 10]], c, { sw: 1.5 }) + pl([[x - 10, y + 10], [x + 6, y + 6]], c, { sw: 1.5 });
  // a scribbled test card
  const scribble = (x, y, w, h, c = 'p') => R_(x, y, w, h, c, 0.06, { rx: 6, sw: 2 }) +
    [0, 1, 2, 3].map(k => PA(`M${x + 12} ${y + 18 + k * 14} q8 -6 16 0 t16 0 t16 0 t${10 + (k % 2) * 8} 0`, c, { sw: 1.6, op: 0.7 })).join('');
  // the title band
  const titleCard = () => rect(0, 196, 1000, 160, BG, 0.97) + t(500, 282, 'Tests on Command', { a: 'middle', s: 58, w: 800 }) +
    t(500, 324, 'Purpose-Built · video 6 of 11', { a: 'middle', s: 18, c: 'd' });
  // a row of shelf tabs for the three kinds of tests, one lit
  const TABS = [['POST', 'g'], ['unit tests', 'ex'], ['bring-up tests', 'p']];
  const tabs = on => TABS.map(([l, c], k) => pill(40 + [0, 96, 228][k], 74, l, c, { s: 15, op: k === on ? 1 : 0.3, fo: k === on ? 0.22 : 0.08 })).join('');
  // a teal socket with a blue plug in it (function pointer motif)
  const plug = (x, y, l, o = {}) => line(x - 12, y + 12, x, y + 12, 'ex', { sw: 3 }) + line(x - 12, y + 26, x, y + 26, 'ex', { sw: 3 }) +
    box(x, y, o.w || 96, 38, 'ex', { fo: 0.2, rx: 6, l, ls: 15, lm: 1 });

  /* ---------------- the board used in the cold open ---------------- */
  const MO = { pins: { l: ['TX', 'RX'], b: ['CS#', 'SCLK', 'MOSI', 'MISO'] }, pitch: 40, sub: 'microcontroller' };
  const MX = 660, MY = 120;
  const FO = { pins: { t: ['CS#', 'SCLK', 'SI', 'SO'] }, pitch: 40, len: 12 }, FX = 680, FY = 330, FW = 180, FH = 90;
  const board = () => mcu(MX, MY, MO) + ic(FX, FY, FW, FH, 'flash', FO) +
    [0, 1, 2, 3].map(i => wire([mcu.pin(MX, MY, MO, 'b', i), ic.pin(FX, FY, FW, FH, FO, 't', i)])).join('');

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Change, rebuild, reload', b: '6.1',
    tech: 'Left: a laptop, its screen a few blue code bars. Middle: a loop of three pills (edit the code → rebuild → reload the board) joined by arc arrows, a lap counter in the middle. Right: the board: the slate microcontroller with its flash chip hanging off four copper SPI lines. Bottom left: a gold clock, "bench time". Steps 1–3: the counter goes 2, 3, 4; the "running" chip under the board changes flash test (✗ failed) → LED test → sensor test; the clock hand moves on.',
    mo: ['A new board, a laptop, the edit–rebuild–reload loop: lap 1.', 'The flash test fails: lap 2.', 'The LED test: lap 3.', 'The sensor test: lap 4, the clock keeps going.'],
    vo: "This is bring-up: the first time your software meets a new board. A special build runs every hardware test at power-up. {s1} The flash test fails. To run just that test again, you change the code, rebuild, reload. {s2} Now the LED test: change, rebuild, reload. {s3} Then the sensor. Every lap costs minutes, with you and the hardware engineer waiting.",
    why: 'A loop every embedded programmer has run, to make the case for building tests in once.',
    svg: () => {
      const CX = 450, CY = 300, R = 100;
      const node = (a, l, c) => { const x = CX + R * Math.cos(rad(a)), y = CY + R * Math.sin(rad(a)), w = pill.width(l, 15); return pill(x - w / 2, y - 15, l, c, { s: 15, fo: 0.18 }); };
      const lap = (k, f) => { const s = t(CX, CY + 14, String(k), { a: 'middle', s: 44, w: 800, c: 'a' }); return f == null ? fragOut(1, s) : f === 3 ? frag(3, s) : frag(f, fragOut(f + 1, s)); };
      const run = (f, l, c, bad) => { const s = chip(MX + 74, 452, l, { c, s: 14 }) + (bad ? cross(MX + 194, 472, 'r', 22) : ''); return f === 3 ? frag(3, s) : frag(f, fragOut(f + 1, s)); };
      const clk = (f, a) => { const s = clock(110, 430, 36, a); return f == null ? fragOut(1, s) : f === 3 ? frag(3, s) : frag(f, fragOut(f + 1, s)); };
      return hd('Change, rebuild, reload') +
        laptop(50, 150, 210, 140) + [0, 1, 2, 3, 4, 5].map(k => rect(66 + (k % 2) * 20, 168 + k * 19, [120, 90, 150, 70, 110, 60][k], 8, 'ex', 0.55, { rx: 3 })).join('') +
        arcArrow(CX, CY, R, -66, 6, 'd') + arcArrow(CX, CY, R, 54, 126, 'd') + arcArrow(CX, CY, R, 174, 246, 'd') +
        node(-90, 'edit the code', 'ex') + node(30, 'rebuild', 'ex') + node(150, 'reload the board', 's') +
        t(CX, CY - 30, 'lap', { a: 'middle', s: 14, c: 'd' }) + lap(1) + lap(2, 1) + lap(3, 2) + lap(4, 3) +
        board() + t(MX, 472, 'running:', { s: 15, c: 'd' }) +
        run(1, 'flash test', 'r', 1) + run(2, 'LED test', 'a') + run(3, 'sensor test', 'a') +
        clk(null, 40) + clk(1, 150) + clk(2, 250) + clk(3, 340) + t(160, 424, 'bench time', { s: 15, c: 'a', w: 700 }) + cp(160, 446, 'minutes, every lap', { s: 14 });
    } });

  add({ s: 0, ti: 'Just ask the board', b: '6.1',
    tech: 'Same board on the right. Opening: the loop from F1, faint, in the middle. Step 1: the loop fades; the laptop becomes a large serial terminal on the left, joined to the board\'s TX/RX pins by a copper cable labelled serial. Step 2: "> flashTest" typed; the flash chip lights gold; the reply "errors: 0" in green with a ✓. Step 3: "> help" and four help lines (the source\'s help strings, shortened). Step 4: three coloured words under the board: test · command · recover. Step 5: the title band: Tests on Command · Purpose-Built · video 6 of 11.',
    mo: ['The loop, still spinning.', 'A serial terminal, wired to the board.', '> flashTest → errors: 0.', '> help lists the commands.', 'test · command · recover.', 'Tests on Command · video 6 of 11.'],
    vo: "Wouldn't it be easier to just ask? {s1} Build the tests into the firmware once, and open a serial terminal to the board. {s2} Type flashTest. The board runs the test and sends back the number of errors. Zero. {s3} Type help, and it lists every command it knows. {s4} So: test the hardware, run the tests on command, and recover well when something fails. {s5} Tests on Command.",
    why: 'Shows the payoff first, a board that runs its tests when asked, and names the video.',
    svg: () => {
      const TX = 40, TY = 92, TW = 470, TH = 290;
      const rows = ['> flashTest', [['errors: 0', 'g']], '', '> help',
        [['ver        ', 'pf'], ['Display firmware version', 'p']],
        [['flashTest  ', 'pf'], ['Runs the flash unit test, prints …', 'p']],
        [['blinkLed   ', 'pf'], ['Sets the LED to blink at a desired …', 'p']],
        [['help       ', 'pf'], ['Prints out help messages', 'p']]];
      const [tx, ty] = mcu.pin(MX, MY, MO, 'l', 0), [rx, ry] = mcu.pin(MX, MY, MO, 'l', 1);
      return hd('Just ask the board') + board() +
        fragOut(1, g(arcArrow(330, 260, 90, -66, 6, 'd') + arcArrow(330, 260, 90, 54, 126, 'd') + arcArrow(330, 260, 90, 174, 246, 'd') +
          t(330, 274, '4', { a: 'middle', s: 44, w: 800, c: 'a' }), { op: 0.5 })) +
        frag(1, laptop(TX + 8, TY + 8, TW - 16, TH - 16) + tty(TX + 8, TY + 8, TW - 16, TH - 16, rows, { s: 15, title: 'serial terminal', f: { 0: 2, 1: 2, 3: 3, 4: 3, 5: 3, 6: 3, 7: 3 } }) +
          wire([[TX + TW + 6, 250], [600, 250], [600, ty], [tx, ty]]) + wire([[TX + TW + 6, 262], [614, 262], [614, ry], [rx, ry]]) +
          t(560, 240, 'serial', { a: 'middle', s: 14, c: 'cu', w: 700 })) +
        frag(2, box(FX - 8, FY - 8, FW + 16, FH + 16, 'a', { fo: 0.1, sw: 3, rx: 8 }) + check(TX + 140, TY + 79, 'g', 22) + t(FX + FW + 16, FY + 52, 'runs', { s: 15, c: 'a', w: 700 })) +
        frag(4, t(770, 478, '{g|test} · {pf|command} · {r|recover}', { a: 'middle', s: 24, w: 800 })) +
        frag(5, titleCard());
    } });

  /* ============ S1 · What you need first ============ */
  add({ s: 1, ti: 'Four things you need', b: '6.2',
    tech: 'Four panels, 2 × 2, each a slate outline with a bold title and a dim caption. Step 1, Bring-up: a blue firmware block, an arrow, onto a new slate board. Step 2, Tools: a multimeter reading 3.30 on one copper pin; a logic analyzer with four gold traces. Step 3, SPI: the processor and the flash joined by four labelled copper lines (CS#, SCLK in gold with a clock, MOSI →, ← MISO). Step 4, Logging: a one-line C card Log(LogUnitTest, LogLevelError, "…"); and a log window with one line.',
    mo: ['Four empty panels.', 'Bring-up.', 'A meter and a logic analyzer.', 'SPI: four wires.', 'A log call.'],
    vo: "Four things you'll need. {s1} Bring-up is the first time software meets a new board. {s2} A digital multimeter, or DMM, measures the voltage on one pin. A logic analyzer records several digital lines over time. {s3} SPI is a four-wire serial bus: the processor selects the chip, drives a clock, sends bits out on one line and reads them back on another. {s4} And test code reports through a log call: which part of the system, how serious, and a message.",
    why: 'The refresher: just enough hardware and logging vocabulary for the rest of the video.',
    svg: () => {
      const P = [[40, 104], [510, 104], [40, 318], [510, 318]], W = 450, H = 196;
      const pan = (k, title, capt) => box(P[k][0], P[k][1], W, H, 's', { fo: 0.03, rx: 12, sw: 1.5 }) + t(P[k][0] + 18, P[k][1] + 28, title, { s: 18, w: 800 }) + cp(P[k][0] + 18, P[k][1] + H - 16, capt, { s: 14 });
      const [ax, ay] = P[1], [sx, sy] = P[2], [lx, ly] = P[3];
      const lines = [['CS#', 'cu'], ['SCLK', 'a'], ['MOSI', 'cu'], ['MISO', 'cu']];
      return hd('Four things you need') +
        [0, 1, 2, 3].map(k => box(P[k][0], P[k][1], W, H, 's', { fo: 0.02, rx: 12, sw: 1, op: 0.5 })).join('') +
        frag(1, pan(0, 'Bring-up', 'the first time software meets a new board') +
          box(70, 160, 120, 56, 'ex', { fo: 0.2, l: 'firmware', ls: 16 }) + arr(198, 188, 262, 188, 'ex') +
          box(270, 146, 180, 90, 's', { fo: 0.12, rx: 8 }) + R_(330, 166, 60, 48, 's', 0.3, { rx: 4 }) +
          [0, 1, 2, 3].map(k => rect(322 - 8, 170 + k * 11, 8, 4, 'cu', 0.9) + rect(390, 170 + k * 11, 8, 4, 'cu', 0.9)).join('') + t(360, 256, 'new board', { a: 'middle', s: 14, c: 'p' })) +
        frag(2, pan(1, 'Tools', 'DMM: one pin · logic analyzer: many lines over time') +
          meter(ax + 70, ay + 96, { k: 0.8, v: '3.30' }) + t(ax + 70, ay + 156, 'DMM', { a: 'middle', s: 14, m: 1, c: 'p', w: 700 }) +
          box(ax + 150, ay + 46, 280, 112, 's', { fo: 0.05, rx: 8 }) + t(ax + 162, ay + 66, 'logic analyzer', { s: 14, c: 'd' }) +
          [0, 1, 2, 3].map(k => wave(ax + 170, ay + 78 + k * 20, 240, 12, ['0110100110', '0011001100', '0101010101', '0001111000'][k], { sw: 2 })).join('')) +
        frag(3, pan(2, 'SPI', 'the processor and the flash: select, clock, out, in') +
          box(sx + 26, sy + 44, 110, 112, 's', { fo: 0.14, rx: 8, l: 'MCU', ls: 17 }) + box(sx + 314, sy + 44, 110, 112, 's', { fo: 0.14, rx: 8, l: 'flash', ls: 17 }) +
          lines.map(([l, c], k) => {
            const y = sy + 62 + k * 26;
            return line(sx + 136, y, sx + 314, y, c, { sw: 2.5 }) + t(sx + 225, y - 5, l, { a: 'middle', s: 13, m: 1, c, w: 700 }) +
              (k === 2 ? arr(sx + 280, y, sx + 312, y, 'cu', { sw: 0.1, h: 9 }) : k === 3 ? arr(sx + 170, y, sx + 138, y, 'cu', { sw: 0.1, h: 9 }) : '');
          }).join('')) +
        frag(4, pan(3, 'Logging', 'which part of the system, how serious, and a message') +
          cc(lx + 18, ly + 44, ['Log(LogUnitTest, LogLevelError, "…");'], { s: 14, gut: 'a' }) +
          tty(lx + 18, ly + 96, 414, 66, [[['ERROR  ', 'r'], ['unit test: …', 'p']]], { s: 14 }));
    } });

  /* ============ S2 · Three kinds of tests ============ */
  add({ s: 2, ti: 'The power-on self-test', b: '6.3',
    tech: 'Top: three shelf tabs, POST (green) lit, unit tests and bring-up tests faint. Left: the board with a green power symbol. Step 1: three ticks (flash answers, sensor present, software version) and a short green boot bar. Step 2: each check adds a gold segment: the bar grows. Step 3: a person icon at the end of the bar, "the customer waits". Step 4: a drawer under the board slides open: a panel of what POST printed, kept for later.',
    mo: ['Three kinds of tests; the board.', 'POST: three checks at every boot.', 'Each check lengthens the boot.', 'The customer waits.', 'Keep what POST printed.'],
    vo: "The most useful thing you can build here is code that tests the hardware, and makes debugging easy. There are three kinds. {s1} The first is the power-on self-test, or POST. It runs at every boot, even in released code, and checks that the hardware is in working order. {s2} The more it checks, the longer the boot. {s3} And the customer waits through all of it, so a POST stays quick, and changes nothing. {s4} A tip: keep what it printed, like the software version and which sensor is attached, so you can read it later without cycling the power.",
    why: 'The first kind of test, and the trade-off the customer feels.',
    svg: () => {
      const BX = 380, BY = 330;
      return hd('Three kinds of tests') + tabs(0) +
        mcu(60, 150, { pins: { r: 3, l: 3 }, sub: 'at every boot' }) + pwr(170, 128, 12, 'g') +
        frag(1, ['flash answers', 'sensor present', 'software version'].map((l, k) => check(BX + 12, 178 + k * 40, 'g', 22) + t(BX + 36, 177 + k * 40, l, { s: 18 })).join('') +
          t(BX, BY - 14, 'boot', { s: 14, c: 'd' }) + rect(BX, BY, 130, 28, 'g', 0.5, { rx: 4 })) +
        frag(2, [0, 1, 2].map(k => rect(BX + 134 + k * 94, BY, 90, 28, 'a', 0.55, { rx: 4 })).join('') + arr(BX + 134, BY + 46, BX + 412, BY + 46, 'a', { sw: 2 }) +
          t(BX + 134, BY + 70, 'every check you add: a longer boot', { s: 15, c: 'a' })) +
        frag(3, person(BX + 480, BY + 10, { k: 0.8, l: 'the customer waits', ls: 14 })) +
        frag(4, panel(60, 420, 520, ['POST  flash: answers', 'POST  sensor attached: …', 'POST  software version: …'], { c: 'g', s: 14, title: 'kept for later: what POST printed' }) +
          t(600, 470, 'read it any time,', { s: 16 }) + t(600, 492, 'without a power cycle', { s: 16 }));
    } });

  add({ s: 2, ti: 'Unit tests and bring-up tests', b: '6.3',
    tech: 'Tabs: unit tests lit (bring-up lit at step 3). Left column, Unit tests: run before every release. Step 1: three reasons they don\'t run at boot: an hourglass (slow), a reset arrow (factory defaults), a test-pattern screen. Step 2: the hidden door: two pressed buttons + a cross-eyed face, "hold both buttons and cross your eyes at boot", and what it buys. Step 3, right column, Bring-up tests: a scribbled test card → version control → crumpled: "the goal is a working system, not perfect source". Step 4: a gold strip: what "unit test" means here.',
    mo: ['Unit tests: before every release.', 'Why not at every boot.', 'Left in, behind a hidden door.', 'Bring-up tests: temporary is fine.', 'What "unit test" means here.'],
    vo: "Unit tests run before every release, but maybe not at every boot. {s1} They can be slow, they may reset the unit to factory defaults, or they put test patterns on the screen. {s2} If you can, leave them in the product, behind a door only you know about: hold two buttons and cross your eyes as it boots. When a unit comes back from the field acting strangely, they're your first check. {s3} Bring-up tests exist because a subsystem doesn't work yet. Often they're thrown away later, and once they're in version control, that's fine. The goal is a working system, not perfect source. {s4} One warning: unit test means different things to different people. Here it means automated tests of the basic functions and the likely corner cases, not every path. Ask what your team means.",
    why: 'The other two kinds, and where each lives in the product.',
    svg: () => hd('Three kinds of tests') + fragOut(3, tabs(1)) + frag(3, tabs(2)) +
      t(40, 150, 'Unit tests', { s: 22, w: 800, c: 'ex' }) + cp(40, 174, 'run before every release', { s: 16 }) +
      frag(1, hourglass(90, 236) + cp(90, 288, 'slow', { a: 'middle', s: 14 }) +
        arcArrow(230, 236, 22, -60, 230, 'pf', { h: 10 }) + cp(230, 288, 'resets to factory', { a: 'middle', s: 14 }) + cp(230, 306, 'defaults', { a: 'middle', s: 14 }) +
        patternScreen(380, 232) + cp(380, 288, 'test patterns', { a: 'middle', s: 14 }) + cp(380, 306, 'on the screen', { a: 'middle', s: 14 })) +
      frag(2, box(40, 330, 430, 132, 'ex', { fo: 0.05, rx: 10, dash: 1 }) + t(56, 354, 'left in the product, behind a hidden door', { s: 15, c: 'ex', w: 700 }) +
        button(100, 396, { pressed: 1 }) + t(150, 404, '+', { a: 'middle', s: 22, c: 'd' }) + button(200, 396, { pressed: 1 }) + t(248, 404, '+', { a: 'middle', s: 22, c: 'd' }) + crossEyed(300, 392) +
        cp(56, 444, 'hold both buttons and cross your eyes at boot', { s: 14, c: 'p' })) +
      frag(3, line(500, 110, 500, 460, 'k', { sw: 1.5 }) +
        t(530, 150, 'Bring-up tests', { s: 22, w: 800, c: 'p' }) + cp(530, 174, 'because a subsystem doesn’t work yet', { s: 16 }) +
        scribble(540, 206, 110, 76) + arr(660, 244, 704, 244, 'd') +
        box(712, 210, 120, 68, 'pf', { fo: 0.1, l: 'version', ls: 15 }) + t(772, 266, 'control', { a: 'middle', s: 15, c: 'pf', w: 600 }) + arr(840, 244, 874, 244, 'd') + crumpled(910, 244) +
        cp(910, 296, 'deleted: fine', { a: 'middle', s: 14 }) +
        t(530, 350, 'often thrown away, or folded', { s: 17 }) + t(530, 374, 'into the unit tests later', { s: 17 }) +
        t(530, 424, 'The goal is a working system,', { s: 18, w: 700, c: 'g' }) + t(530, 448, 'not perfect source.', { s: 18, w: 700, c: 'g' })) +
      frag(4, box(70, 484, 860, 50, 'a', { fo: 0.08 }) + t(90, 515, '“unit test” here = basic functions + the likely corner cases, not every path. Ask what your team means.', { s: 16 })) });

  /* ============ S3 · What to test ============ */
  const SO = { pins: { r: ['CS#', 'SCLK', 'SI', 'SO'], l: ['WP#', 'RST#'], t: ['VCC'], b: ['VSS'] }, pitch: 40, len: 16, sub: '8 Mbit', ls: 18 };
  const SX = 200, SY = 170, SW = 170, SH = 190;
  const PO = { pins: { l: ['CS#', 'SCLK', 'MOSI', 'MISO'] }, pitch: 40, h: 190, sub: 'processor' };
  const PX = 640, PY = 170;
  const NETS = ['FlashCS#', 'uSCLK', 'uMOSI', 'uMISO'];
  const spiWire = (i, c) => { const a = ic.pin(SX, SY, SW, SH, SO, 'r', i), b = mcu.pin(PX, PY, PO, 'l', i); return wire([a, b], { c }) + t(530, a[1] - 7, NETS[i], { a: 'middle', s: 13, m: 1, c: 'd' }); };
  add({ s: 3, ti: 'Find the four wires', b: '6.4',
    tech: 'The schematic snippet, redrawn: the 8-pin flash chip (8 Mbit) on the left, its pins CS#, SCLK, SI, SO on the right side, WP#, RST# on the left, VCC on top, VSS below; the processor on the right with CS#, SCLK, MOSI, MISO. Step 1: CS# and SCLK drawn (net labels FlashCS#, uSCLK). Step 2: uMOSI → SI (arrow into the flash), SO → uMISO (arrow into the processor). Step 3: the quiet pins: VCC to a 3.3 V rail, VSS to ground, pull-up resistors on CS# and RST# to 3.3 V, "pull-ups: held high unless driven". Step 4: takeaway strip.',
    mo: ['A flash chip and a processor.', 'Chip select and clock.', 'Data out, data in.', 'Power, ground and two pull-ups.', 'Four wires matter to software.'],
    vo: "Test code often gets written from the schematic, before any board arrives. {s1} Here's an eight-megabit flash chip on an SPI bus. Chip select runs from a processor pin to the chip's CS pin, and beside it, the clock. {s2} Data out of the processor, MOSI, goes into the chip's serial input, and the chip's serial output comes back to MISO. {s3} The other pins are quiet: power, ground, and two pull-up resistors that hold chip select and reset high unless something drives them. {s4} Four wires matter to software. Find them on the schematic before the board exists.",
    why: 'Reading the one piece of schematic the flash test depends on.',
    svg: () => {
      const cs = ic.pin(SX, SY, SW, SH, SO, 'r', 0), rst = ic.pin(SX, SY, SW, SH, SO, 'l', 1), vt = ic.pin(SX, SY, SW, SH, SO, 't', 0), vb = ic.pin(SX, SY, SW, SH, SO, 'b', 0);
      const si = ic.pin(SX, SY, SW, SH, SO, 'r', 2), so = ic.pin(SX, SY, SW, SH, SO, 'r', 3), mi = mcu.pin(PX, PY, PO, 'l', 3);
      const JX = 420;
      return hd('Find the four wires') +
        ic(SX, SY, SW, SH, 'flash', SO) + mcu(PX, PY, PO) +
        frag(1, spiWire(0) + spiWire(1)) +
        frag(2, spiWire(2) + spiWire(3) + arr(si[0] + 60, si[1], si[0] + 4, si[1], 'cu', { sw: 0.1, h: 10 }) + arr(mi[0] - 60, mi[1], mi[0] - 4, mi[1], 'cu', { sw: 0.1, h: 10 }) +
          t(505, 404, 'out of the processor, into the chip; and back', { a: 'middle', s: 13, c: 'd' })) +
        frag(3, wire([[vt[0], vt[1]], [vt[0], vt[1] - 4]]) + vcc(vt[0], vt[1] - 4, { l: '3.3 V' }) + gnd(vb[0], vb[1]) +
          wire([[JX, cs[1]], [JX, 182]], { j: [[JX, cs[1]]] }) + res(JX, 150, { v: 1 }) + vcc(JX, 118, { l: '3.3 V' }) +
          wire([rst, [140, rst[1]], [140, 232]]) + res(140, 200, { v: 1 }) + vcc(140, 168, { l: '3.3 V' }) +
          t(444, 146, 'pull-ups: held high', { s: 14, c: 'p' }) + t(444, 164, 'unless driven', { s: 14, c: 'p' })) +
        frag(4, banner('Four wires matter to software. Find them on the schematic before the board exists.', { y: 470, label: 'Takeaway', tx: 140 }));
    } });

  add({ s: 3, ti: 'Three questions, three tools', b: '6.4',
    tech: 'A table builds row by row: what must work / how you\'ll know, with an outside/inside chip and the tool icon at the right (a meter, a scope-like analyzer, a blue log line). Step 4: a nesting drawing at the bottom: the flash test box contains SPI bytes, which contains the I/O lines; green caption: if the flash test passes, the other two did too. Step 5: red caption: if it fails, you need the other two to find out why.',
    mo: ['What needs testing?', 'The I/O lines: a DMM, outside.', 'SPI: a logic analyzer, outside.', 'Flash: the test reports it, inside.', 'The flash test contains the other two.', 'If it fails, you need them.'],
    vo: "What needs testing, and how will you know? {s1} First, the I/O lines are under software control. Check that from outside, with a meter on the pin. {s2} Second, SPI sends and receives bytes. Also outside: clip a logic analyzer onto the bus. {s3} Third, the flash can be read and written. The test checks that from inside, and reports through the debug output. {s4} You might run the flash test first. If it passes, the other two work, because it uses both. {s5} If it fails, you need the other two to find out why.",
    why: 'Matches each piece of the path to the tool that proves it.',
    svg: () => {
      const row = (k, what, how, io, icon) => {
        const y = 150 + k * 74;
        return box(40, y - 32, 780, 60, 'k', { fo: 0.04, rx: 8, sw: 1.5 }) + t(60, y + 6, what, { s: 19, w: 700 }) + t(440, y + 6, how, { s: 18, c: 'p' }) +
          chip(720, y - 13, io, { c: io === 'inside' ? 'ex' : 'cu', s: 13 }) + icon(890, y);
      };
      return hd('What to test, and how you’ll know') +
        t(60, 108, 'what must work', { s: 14, c: 'd', w: 700 }) + t(440, 108, 'how you’ll know', { s: 14, c: 'd', w: 700 }) +
        frag(1, row(0, 'the I/O lines move', 'a DMM on the pin', 'outside', (x, y) => meter(x, y - 4, { k: 0.62, v: '3.30' }))) +
        frag(2, row(1, 'SPI sends and receives bytes', 'a logic analyzer on the bus', 'outside', (x, y) => scopeIcon(x, y, { k: 0.62 }))) +
        frag(3, row(2, 'flash can be read and written', 'the test reports it', 'inside', (x, y) => box(x - 44, y - 16, 88, 32, 'ex', { fo: 0.15, l: 'log', ls: 15 }))) +
        frag(4, box(60, 380, 440, 160, 's', { fo: 0.06, rx: 12 }) + t(78, 404, 'the flash test', { s: 16, w: 700, c: 'p' }) +
          box(90, 416, 380, 110, 'cu', { fo: 0.06, rx: 10 }) + t(106, 440, 'SPI bytes', { s: 15, w: 700, c: 'cu' }) +
          box(120, 454, 320, 58, 'cu', { fo: 0.12, rx: 8, l: 'the I/O lines', ls: 15 }) +
          check(540, 436, 'g', 24) + t(564, 430, 'If the flash test passes,', { s: 17, c: 'g', w: 700 }) + t(564, 452, 'the other two did too.', { s: 17, c: 'g', w: 700 })) +
        frag(5, cross(540, 500, 'r', 24) + t(564, 494, 'If it fails, you need the other', { s: 17, c: 'r', w: 700 }) + t(564, 516, 'two to find out why.', { s: 17, c: 'r', w: 700 }));
    } });

  /* ============ S4 · A flash test ============ */
  // pseudo-random old bytes
  const rnd = seed => { let s = seed; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); };
  const oldBytes = (n, seed) => { const R = rnd(seed); return Array.from({ length: n }, () => hex(Math.floor(R() * 256)).slice(2)); };
  const grid = (x, y, cols, rows, vals, o = {}) => {
    const w = o.w || 34, h = o.h || 24, gp = 3;
    let s = '';
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const v = vals[r * cols + c], cx = x + c * (w + gp), cy = y + r * (h + gp);
      s += (o.opaque ? rect(cx, cy, w, h, BG, 1, { rx: 4 }) : '') + R_(cx, cy, w, h, o.c || 'sp', o.fo != null ? o.fo : 0.1, { rx: 4, sw: 1.3 }) +
        (v ? t(cx + w / 2, cy + h / 2 + 5, v, { a: 'middle', s: 13, m: 1, c: o.tc || 'p' }) : '');
    }
    return s;
  };
  add({ s: 4, ti: 'Flash keeps its bytes', b: '6.5',
    tech: 'Top left: a RAM grid and a flash grid (5 × 5 lilac byte cells each), a power switch between them. Step 1: the switch goes off: the RAM grid blanks (red "gone"), the flash grid keeps its values (green "kept"). Right, step 2: an EEPROM row with one cell rewritten (gold) and a flash row with one byte written (gold). Step 3: the whole flash row is erased at once, a dashed gold outline: "erase: the whole sector". Step 4, bottom: a 16 × 16 grid of sectors with one lit: sector = 4 KB = 4,096 bytes; 8 Mbit = 1 MB = 256 × 4 KB; "You can write a byte. You can only erase a sector."',
    mo: ['RAM and flash, power on.', 'Power off: RAM forgets, flash keeps.', 'EEPROM and flash both write a byte.', 'Flash erases a whole sector.', '256 sectors of 4 KB.'],
    vo: "The flash test is the heart of this, so first, what flash is. {s1} Cut the power, and RAM forgets everything. Flash keeps its bytes, like ROM and EEPROM. That's what nonvolatile means. {s2} Like EEPROM, flash can be erased and rewritten. Most EEPROMs erase and write a byte at a time, and flash lets you write a single byte too. {s3} But to erase flash, you must wipe a whole sector at once. {s4} Here a sector is 4 KB, 4,096 bytes. Eight megabits is one megabyte, so that's 256 sectors. You can write a byte. You can only erase a sector.",
    why: 'The one rule about flash that shapes the test: write bytes, erase sectors.',
    svg: () => {
      const RAMV = oldBytes(25, 3), FLV = oldBytes(25, 8);
      const EX = 540, RW = { w: 44, h: 34, s: 14, c: 'sp' };
      const ee = oldBytes(8, 5), fl = oldBytes(8, 9);
      return hd('Flash keeps its bytes') +
        t(60, 108, 'RAM', { s: 16, w: 700, c: 'sp' }) + grid(60, 120, 5, 5, RAMV) + t(310, 108, 'flash', { s: 16, w: 700, c: 'sp' }) + grid(310, 120, 5, 5, FLV) +
        fragOut(1, sw(276, 186, true, { l: 'power' })) +
        frag(1, sw(276, 186, false, { l: 'power' }) + grid(60, 120, 5, 5, Array(25).fill(''), { opaque: 1, c: 'd', fo: 0.05 }) +
          t(60, 282, 'volatile: gone', { s: 15, c: 'r', w: 700 }) + t(310, 282, 'nonvolatile: kept', { s: 15, c: 'g', w: 700 })) +
        frag(2, t(EX, 112, 'EEPROM', { s: 16, w: 700, c: 'sp' }) + cells(EX, 122, ee, { ...RW, hi: { 3: 'a' } }) + cp(EX, 176, 'erase and write one byte at a time', { s: 14 }) +
          t(EX, 214, 'flash', { s: 16, w: 700, c: 'sp' }) + cells(EX, 224, fl, { ...RW, hi: { 2: 'a' } }) + cp(EX, 278, 'write: one byte, fine', { s: 14 })) +
        frag(3, rect(EX - 2, 222, 386, 38, BG, 1) + cells(EX, 224, Array(8).fill(''), { ...RW, fo: 0.02 }) +
          box(EX - 6, 218, 390, 46, 'a', { fo: 0, dash: 1, rx: 8 }) + t(EX + 172, 278, 'erase: the whole sector at once', { s: 14, c: 'a', w: 700 })) +
        frag(4, (() => { let s = ''; for (let i = 0; i < 256; i++) s += rect(60 + (i % 16) * 12, 318 + Math.floor(i / 16) * 12, 10, 10, i === 37 ? 'a' : 'sp', i === 37 ? 0.95 : 0.35, { rx: 1.5 }); return s; })() +
          t(290, 344, 'one sector = 4 KB = 4,096 bytes', { s: 18, m: 1, c: 'a', w: 700 }) +
          t(290, 378, '8 Mbit = 1 MB = 256 × 4 KB', { s: 18, m: 1, c: 'sp', w: 700 }) +
          t(290, 450, 'You can write a byte.', { s: 22, w: 800 }) + t(290, 480, 'You can only erase a sector.', { s: 22, w: 800, c: 'a' }));
    } });

  add({ s: 4, ti: 'Who may touch the flash', b: '6.5',
    tech: 'Left: the flash chip. Right, three badges build: bring-up test, anything goes (green); POST, read only (gold, a padlock); unit test, leave it as you found it (blue, dashed). Step 4: a gold wear meter fills, "often ~100,000 erase/write cycles · the datasheet says", "so the full test stays out of POST". Step 5: a header row of lilac cells (key · version · checksum · data …): "at boot: a known header proves the flash answers".',
    mo: ['The flash.', 'Bring-up test: anything goes.', 'POST: read only.', 'Unit test: leave it as you found it.', 'Flash wears out.', 'At boot: check a header.'],
    vo: "Who may change the flash? {s1} A bring-up test can trash it. Nothing on it matters yet. {s2} A power-on self-test shouldn't change it at all: the system may keep version and graphics data there. {s3} A unit test should leave it exactly as it found it. {s4} And flash wears out, often after around a hundred thousand erase and write cycles; the datasheet gives the number. So the full test stays out of the POST: it wears the part, and can destroy data. {s5} At boot, it's enough to know the processor can talk to the flash: read a header with a known key, a version, or a checksum.",
    why: 'Why the full test runs on request, never at every boot.',
    svg: () => {
      const BX = 330, bw = 600;
      const badge = (k, who, rule, c, o = {}) => { const y = 120 + k * 62; return box(BX, y, bw, 48, c, { fo: 0.08, rx: 10, dash: o.dash }) + t(BX + 18, y + 31, who, { s: 18, w: 800, c }) + t(BX + 230, y + 31, rule, { s: 18 }) + (o.ex || ''); };
      return hd('Who may touch the flash') +
        ic(60, 150, 200, 150, 'flash', { pins: { l: 4, r: 4 }, pitch: 30, sub: 'nonvolatile' }) +
        frag(1, badge(0, 'bring-up test', 'anything goes', 'g')) +
        frag(2, badge(1, 'POST', 'read only', 'a', { ex: lock(BX + bw - 30, 120 + 62 + 26) })) +
        frag(3, badge(2, 'unit test', 'leave it as you found it', 'ex', { dash: 1 })) +
        frag(4, t(BX, 350, 'wear', { s: 15, c: 'a', w: 700 }) + box(BX + 50, 332, 420, 26, 'a', { fo: 0.03, rx: 5, sw: 1.5 }) + rect(BX + 52, 334, 290, 22, 'a', 0.55, { rx: 4 }) +
          t(BX + 486, 351, 'often ~100,000', { s: 15, m: 1, c: 'a', w: 700 }) + cp(BX + 50, 384, 'erase/write cycles; the datasheet gives the number', { s: 14 }) +
          t(BX + 50, 410, 'so the full test stays out of the POST', { s: 16, c: 'p' })) +
        frag(5, cells(60, 454, ['key', 'version', 'checksum', 'data …'], { w: 104, h: 38, s: 14, c: 'sp' }) +
          t(500, 480, 'at boot: a known header', { s: 17, w: 700 }) + t(500, 504, 'proves the flash answers', { s: 17, w: 700 }));
    } });

  const PROTO = ['int      FlashTest(uint32_t startAddress, uint8_t *memory, uint16_t memLength);',
    'uint16_t FlashRead(uint32_t addr, uint8_t *data, uint16_t dataLen);',
    'uint16_t FlashWrite(uint32_t addr, uint8_t *data, uint16_t dataLen);'];
  add({ s: 4, ti: 'The test, and the calls it uses', b: '6.5',
    tech: 'A teal interface card with the three prototypes (startAddress in FlashTest, corrected). Step 1: return labels at the right: errors found / bytes actually read / bytes actually written. Step 2: from startAddress, an arrow to a column of sectors with one marked "an unused sector". Step 3: from memory, an arrow to a RAM strip one sector long, "memory: 4,096 bytes, fits a uint16_t". Step 4: bottom: byte access (cells one at a time, simpler) and block access (one big block, faster).',
    mo: ['Three prototypes.', 'What each returns.', 'startAddress: an unused sector.', 'memory: a sector-sized RAM buffer.', 'Bytes or blocks.'],
    vo: "Here's the interface for the test, and the two flash calls it uses. {s1} FlashTest returns the number of errors. FlashRead and FlashWrite return how many bytes they actually moved, which can be fewer than you asked for. {s2} The test takes a start address, so it can run in a sector nobody is using. {s3} And a RAM buffer, with its length, to save what's in the flash and put it back afterwards. Make it a whole sector, 4,096 bytes, and nothing is lost. {s4} You can talk to flash a byte at a time, or a block at once. Blocks are faster; bytes are simpler, a good start for bring-up. This test uses both.",
    why: 'The shape of the test before its body: what goes in, what comes out.',
    svg: () => {
      const S = 14, X = 40, Y = 90;
      const ly = i => cc.ly(Y, i, S);
      return hd('The test, and the calls it uses') +
        cc(X, Y, PROTO, { s: S, gut: 'iii', bc: 'pf' }) +
        frag(1, ['errors found', 'bytes actually read', 'bytes actually written'].map((l, i) => t(752, ly(i) + 5, '→ ' + l, { s: 15, c: 'pf', w: 600 })).join('')) +
        frag(2, arr(cc.cx(X, 35, S), Y + 86, 140, 236, 'sp', { sw: 2 }) +
          [0, 1, 2, 3, 4].map(k => rect(60, 240 + k * 22, 160, 18, k === 2 ? 'a' : 'sp', k === 2 ? 0.6 : 0.25, { rx: 3 })).join('') +
          t(60, 366, 'flash: one sector per bar', { s: 14, c: 'd' }) + t(232, 297, '← an unused sector', { s: 15, c: 'a', w: 700 })) +
        frag(3, arr(cc.cx(X, 54, S), Y + 86, 560, 236, 'sp', { sw: 2 }) +
          box(440, 240, 480, 40, 'sp', { fo: 0.08, rx: 6 }) + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(k => line(440 + k * 40, 244, 440 + k * 40, 276, 'sp', { sw: 1, op: 0.5 })).join('') +
          t(440, 304, 'memory: a RAM buffer, memLength bytes', { s: 15, c: 'p' }) +
          t(440, 328, 'one sector = 4,096 bytes: fits a uint16_t (max 65,535)', { s: 15, c: 'd' })) +
        frag(4, line(40, 386, 960, 386, 'k', { sw: 1.5 }) +
          t(60, 420, 'byte access', { s: 18, w: 700, c: 'sp' }) + cells(60, 436, ['3A', '', '', ''], { w: 44, h: 34, s: 14, c: 'sp', hi: { 0: 'a' } }) + arr(258, 453, 300, 453, 'a', { sw: 2 }) +
          cp(60, 502, 'one byte per call: simpler, a start for bring-up', { s: 14 }) +
          t(520, 420, 'block access', { s: 18, w: 700, c: 'sp' }) + box(520, 436, 300, 34, 'sp', { fo: 0.4, rx: 6, l: 'many bytes, one call', ls: 14 }) +
          cp(520, 502, 'faster: what real code wants', { s: 14 }));
    } });

  const T1 = ['// Test 1: Read existing data in a block to make sure it\'s possible',
    'dataLen = FlashRead(startAddress, memory, memLength);',
    'if (dataLen != memLength) {',
    '    // read less than desired, note error',
    '    Log(LogUnitTest, LogLevelError, "Flash test: truncation on block read");',
    '    memLength = dataLen;',
    '    error++;',
    '}'];
  add({ s: 4, ti: 'Test 1: read what’s there', b: '6.5',
    tech: 'Top: the test 1 code card (blue gutter, the Log line teal), with the corrected log message "truncation on block read". Bottom: the flash chip, four copper SPI lines to a RAM strip memory[ ]. Step 1: the bytes stream in (cells fill). Step 2: three green ticks: pins set up as SPI · SPI configured · you speak its commands. Step 3: a gold highlight on the if-block and a note: short read → log it, count it, keep only what came back. Step 4: the caption: no data check; a block read returns every byte asked for.',
    mo: ['Test 1.', 'The sector comes into RAM.', 'One read proves three things.', 'A short read is an error.', 'No data check.'],
    vo: "Test one reads what's already in the sector, as one block, into the RAM buffer. {s1} The bytes come in over SPI. {s2} If that works, it proves three things: the pins are set up as an SPI port, SPI is configured, and you understand the chip's command protocol. {s3} If the read comes back short, the test logs it, counts an error, and keeps only what it really saved. {s4} It doesn't check the data, because the chip might be empty. All test one shows is that a block read returns every byte you asked for.",
    why: 'The first test: a read that proves the whole path works.',
    svg: () => {
      const S = 14, X = 40, Y = 72;
      const FLO = { pins: { r: 4 }, pitch: 18, len: 12 };
      const vals = oldBytes(10, 21);
      return hd('Test 1: read what’s there') +
        cc(X, Y, T1, { s: S, gut: 'aaaaiaaa' }) +
        ic(40, 330, 140, 96, 'flash', FLO) + [0, 1, 2, 3].map(k => { const [x, y] = ic.pin(40, 330, 140, 96, FLO, 'r', k); return wire([[x, y], [300, y], [300 + 12, 378]]); }).join('') +
        cells(330, 360, Array(10).fill(''), { w: 36, h: 34, gap: 4, c: 'sp', fo: 0.04 }) + t(330, 348, 'memory[ ] in RAM', { s: 14, c: 'sp', w: 700 }) +
        frag(1, cells(330, 360, vals, { w: 36, h: 34, gap: 4, s: 14, c: 'sp', fo: 0.18 }) + arr(196, 446, 300, 446, 'a', { sw: 2 }) + t(200, 466, 'SPI', { s: 13, m: 1, c: 'a', w: 700 })) +
        frag(2, ['pins set up as SPI', 'SPI configured', 'you speak its commands'].map((l, k) => check(752, 366 + k * 30, 'g', 20) + t(772, 364 + k * 30, l, { s: 16 })).join('')) +
        frag(3, cc(X, Y, T1, { s: S, only: 'hl', hl: [2, 3, 4, 5, 6, 7], hc: 'a' }) + t(730, cc.ly(Y, 2, S) + 4, 'short read:', { s: 15, c: 'a', w: 700 }) +
          t(730, cc.ly(Y, 3, S) + 6, 'log it, count it,', { s: 15, c: 'a' }) + t(730, cc.ly(Y, 4, S) + 8, 'keep what came back', { s: 15, c: 'a' })) +
        frag(4, box(70, 484, 860, 50, 'a', { fo: 0.07 }) + t(90, 515, 'No data check: the chip might be empty. Test 1 shows a block read returns every byte asked for.', { s: 16 }));
    } });

  const T2 = ['d|uint8_t value;',
    'FlashEraseSector(startAddress);',
    '// want to put in an incrementing value but don\'t want it to be',
    '// the address',
    'addValue = 0x55;',
    'for (i=0; i< memLength; i++) {',
    '    value = i + addValue;',
    '    dataLen = FlashWrite(startAddress + i, &value, 1);',
    '    if (dataLen != 1) {',
    '        Log(LogUnitTest, LogLevelError, "Flash test: byte write error.");',
    '        error++;',
    '    }',
    '}'];
  const ROW0 = Array.from({ length: 16 }, (_, i) => hex(i + 0x55).slice(2));
  const ROWA = Array.from({ length: 16 }, (_, i) => hex((0xA0 + i + 0x55) & 0xFF).slice(2));
  const OFF = (base, x, y, w = 52, gp = 4) => Array.from({ length: 16 }, (_, i) => t(x + i * (w + gp) + w / 2, y, hex(base + i).slice(2), { a: 'middle', s: 13, m: 1, c: 'd' })).join('');
  add({ s: 4, ti: 'Test 2: one byte at a time', b: '6.5',
    tech: 'Top: test 2\'s code card, with a faint uint8_t value; line above it. Bottom: the first 16 bytes of the sector, offsets 00–0F, holding old data. Step 1: FlashEraseSector lights; the cells blank ("erase: the whole sector blanks"). Step 2: the loop lights; the cells fill 55 56 57 … 64 in lilac; note at the value line: offset + 0x55. Step 3: caption: offset + 0x55, so a value is never just its own address.',
    mo: ['Test 2, and the sector\'s old bytes.', 'Erase the sector.', 'Write offset + 0x55, one byte per call.', 'Why add 0x55.'],
    vo: "Test two works one byte at a time. {s1} First, erase the sector. {s2} Then write a pattern, one byte per call: the offset into the sector, plus 0x55. Offset zero gets 0x55, offset one gets 0x56, and so on. Each write must report one byte, or it's logged as an error. {s3} Why add 0x55? So that when you read the pattern back, you aren't just reading each byte's own address.",
    why: 'The byte-access test: a changing pattern that can\'t be mistaken for addresses.',
    svg: () => {
      const S = 14, X = 40, Y = 76, CX0 = 54, CY = 424;
      return hd('Test 2: one byte at a time') +
        cc(X, Y, T2, { s: S, gut: ' aaaaaaaaiaaa' }) +
        t(CX0, CY - 26, 'the sector, offsets 0x00–0x0F', { s: 14, c: 'd' }) + OFF(0, CX0, CY - 6) +
        cells(CX0, CY, oldBytes(16, 31), { w: 52, h: 36, s: 14, c: 'sp', tcol: 'd', fo: 0.05 }) +
        frag(1, cc(X, Y, T2, { s: S, only: 'hl', hl: [1], hc: 'a' }) + t(720, cc.ly(Y, 1, S) + 5, '← erase: the whole sector blanks', { s: 14, c: 'a', w: 600 }) +
          rect(CX0 - 2, CY - 2, 16 * 56, 40, BG, 1) + cells(CX0, CY, Array(16).fill(''), { w: 52, h: 36, c: 'd', fo: 0.03 })) +
        frag(2, cc(X, Y, T2, { s: S, only: 'hl', hl: [5, 6, 7], hc: 'sp' }) + t(720, cc.ly(Y, 6, S) + 5, '← offset + 0x55', { s: 15, m: 1, c: 'sp', w: 700 }) +
          cells(CX0, CY, ROW0, { w: 52, h: 36, s: 14, c: 'sp', fo: 0.2 })) +
        frag(3, t(500, 498, 'offset + 0x55, so a value is never just its own address', { a: 'middle', s: 18, w: 700, c: 'p' }) +
          cp(500, 524, '0x55 = 0101 0101', { a: 'middle', s: 14, m: 1, c: 'sp' }));
    } });

  add({ s: 4, ti: 'Pause: offset 0xAB', b: '6.5',
    tech: 'Top: the two lines that matter (uint8_t value; value = i + addValue;) and "addValue = 0x55". Two rows of the sector: offsets 00–0F (55 … 64, faint) and A0–AF filled F5 … FF up to offset AA; AB and on empty, AB outlined gold with "?". The question under them. Step 1: ring. Step 2: the sum written out in binary, 0xAB + 0x55 = 0x100; an 8-bit register of zeros with a ninth cell in red, falling off; cells AB … AF fill 00 01 02 03 04. Step 3: green ticks under every A-row cell: expected (i + 0x55), low byte; pattern repeats every 256 bytes. ' + PAUSE,
    mo: ['The loop runs on to offset 0xAA: 0xFF. What at 0xAB?', 'Pause: the ring counts down.', '0xAB + 0x55 = 0x100: the ninth bit falls off; 0x00.', 'Read back: every cell matches (i + 0x55), low byte.'],
    vo: "Let the loop run on. At offset 0xAA, it writes 0xFF. But value is one byte. What does the loop write at offset 0xAB? {s1} <gap 4> {s2} Zero. 0xAB plus 0x55 is 0x100, and the ninth bit doesn't fit in a byte, so it falls off. Then one, two, and so on: the pattern wraps every 256 bytes. {s3} Then the test reads the sector back, byte by byte. The value to expect at offset i is i plus 0x55, low byte only. Every cell matches.",
    why: 'Pause beat 1: the wrap a one-byte counter makes, and the expected value it implies.',
    svg: () => {
      const X0 = 54, W = 52, GP = 4, R1 = 168, R2 = 262;
      const top = ROWA.map((v, i) => i <= 10 ? v : '');
      return hd('Test 2: what lands at 0xAB?') +
        cc(40, 68, ['d|uint8_t value;', 'value = i + addValue;'], { s: 15, gut: ' a' }) + t(320, 108, 'addValue = 0x55', { s: 16, m: 1, c: 'sp', w: 700 }) +
        OFF(0, X0, R1 - 6) + cells(X0, R1, ROW0, { w: W, h: 34, s: 14, c: 'sp', fo: 0.1, tcol: 'd' }) +
        t(500, 230, '⋮', { a: 'middle', s: 18, c: 'd' }) +
        OFF(0xA0, X0, R2 - 6) + cells(X0, R2, top, { w: W, h: 34, s: 14, c: 'sp', fo: 0.2 }) +
        fragOut(2, box(X0 + 11 * (W + GP) - 3, R2 - 3, W + 6, 40, 'a', { fo: 0.05, sw: 2.5, rx: 7 }) + t(X0 + 11 * (W + GP) + W / 2, R2 + 23, '?', { a: 'middle', s: 18, c: 'a', w: 800 })) +
        fragOut(2, t(500, 350, 'value is one byte. What does the loop write at offset 0xAB?', { a: 'middle', s: 21, w: 800 })) + ringAt(1) +
        frag(2, cells(X0 + 11 * (W + GP), R2, ROWA.slice(11), { w: W, h: 34, s: 14, c: 'sp', fo: 0.2, hi: { 0: 'a' } }) +
          t(60, 352, '  0xAB    1010 1011', { s: 17, m: 1, c: 'sp' }) + t(60, 378, '+ 0x55    0101 0101', { s: 17, m: 1, c: 'sp' }) +
          line(60, 388, 300, 388, 'd', { sw: 1.5 }) + t(60, 410, '= 0x100 1 0000 0000', { s: 17, m: 1, c: 'sp', w: 700 }) +
          reg(500, 362, { n: 8, bits: 0, idx: false }) + R_(442, 362, 46, 40, 'r', 0.35, { rx: 5, sw: 2 }) + t(465, 389, '1', { a: 'middle', s: 18, m: 1, c: 'i', w: 700 }) +
          arr(450, 408, 424, 436, 'r', { sw: 2, h: 9 }) + t(360, 456, 'bit 8 falls off', { s: 14, c: 'r', w: 700 }) +
          t(500 + reg.w({ n: 8 }) + 14, 388, '= 0x00', { s: 18, m: 1, c: 'sp', w: 700 })) +
        frag(3, Array.from({ length: 16 }, (_, i) => check(X0 + i * (W + GP) + W / 2, R2 + 58, 'g', 18)).join('') +
          box(70, 474, 860, 62, 'g', { fo: 0.07 }) + t(90, 500, 'Expected at offset i: (i + 0x55), low byte only.', { s: 18, w: 700 }) +
          t(90, 524, 'The pattern repeats every 256 bytes: 16 times across a 4,096-byte sector.', { s: 15, c: 'p' }));
    } });

  const T3 = ['FlashEraseSector(startAddress);',
    'dataLen = FlashWrite(startAddress, memory, memLength);',
    'if (dataLen != memLength) {',
    '    LogWithNum(LogUnitTest, LogLevelError,',
    '               "Flash test: block write error, len ", dataLen);',
    '    error++;',
    '}'];
  add({ s: 4, ti: 'Test 3: put it back as a block', b: '6.5',
    tech: 'Left: test 3\'s code card (LogWithNum line teal). Right: the RAM strip (saved in test 1) and the flash sector. Step 1: the sector blanks, then the RAM strip drops into it as one block (gold arrow). Step 2: byte-read compare: green ticks along the sector, badge "byte reads: known good from test 2". Step 3: "return error;" and a scorecard: byte write ✓ byte read ✓ (test 2), block write ✓ (test 3), block read: full length ✓ (test 1), the last in gold. Step 4: gold note: to check block-read data too, block-read the pattern after test 2.',
    mo: ['Test 3.', 'Erase, then write the saved buffer as one block.', 'Check it with byte reads.', 'Return the error count: the scorecard.', 'Block-read data: one more step.'],
    vo: "Test three puts the original data back. {s1} Erase the sector again, and write the saved buffer back as one block. A short write is logged, with its length, and counted. {s2} Then check it with byte reads, already known good from test two. Every byte matches. {s3} The function returns the error count. So far: byte writes and byte reads in test two, block writes in test three. {s4} And block reads? Test one only showed that a block read returns the full length; it never compared the data with anything known. To check that too, block-read the pattern after test two.",
    why: 'The last test restores the flash, and the scorecard shows exactly what was proved.',
    svg: () => {
      const S = 14, X = 40, Y = 76, RX = 640;
      const vals = oldBytes(8, 21);
      const sc = (k, l, wh, c = 'g') => { const y = 330 + k * 34; return check(56, y + 2, c, 20) + t(80, y, l, { s: 17, w: 600 }) + t(380, y, wh, { s: 15, c: 'd' }); };
      return hd('Test 3: put it back as a block') +
        cc(X, Y, T3, { s: S, gut: 'aaaiiaa' }) +
        t(RX, 100, 'memory[ ], saved in test 1', { s: 14, c: 'sp', w: 700 }) + cells(RX, 110, vals, { w: 36, h: 32, gap: 4, s: 13, c: 'sp', fo: 0.18 }) +
        t(RX, 212, 'the flash sector', { s: 14, c: 'sp', w: 700 }) + cells(RX, 222, Array(8).fill(''), { w: 36, h: 32, gap: 4, c: 'sp', fo: 0.03 }) +
        frag(1, arr(RX + 158, 148, RX + 158, 216, 'a', { sw: 3 }) + t(RX + 172, 188, 'one block', { s: 15, c: 'a', w: 700 }) +
          cells(RX, 222, vals, { w: 36, h: 32, gap: 4, s: 13, c: 'sp', fo: 0.18 })) +
        frag(2, vals.map((_, i) => check(RX + 18 + i * 40, 278, 'g', 17)).join('') + pill(RX, 290, 'byte reads: known good from test 2', 'g', { s: 13, h: 26 })) +
        frag(3, cc(X, 256, ['return error;'], { s: 15, gut: 'a' }) +
          sc(0, 'byte write', 'test 2') + sc(1, 'byte read', 'test 2') + sc(2, 'block write', 'test 3') + sc(3, 'block read: full length only', 'test 1', 'a')) +
        frag(4, note(500, 400, 460, 66, 'To check block-read data too,\nblock-read the pattern after test 2.', 'a', { s: 16 }));
    } });

  add({ s: 4, ti: 'A pattern for any memory', b: '6.5',
    tech: 'Left: a lilac sector box with five numbered pills around it on a circle, joined by arc arrows: 1 read the original → 2 write a formula → 3 verify → 4 write the original back → 5 verify again. Steps 1–2 build it (1–3, then 4–5). Right, step 3: grey note: this tests the driver, not the chip; a sticky bit is a manufacturing test\'s job. Step 4: a display showing colour bars, "checked by eye". Step 5: a sensor fed a made-up input trace, "checked with a made-up signal".',
    mo: ['A sector.', 'Read, write a formula, verify.', 'Write the original back, verify again.', 'The driver, not the chip.', 'A display: checked by eye.', 'A sensor: a made-up input.'],
    vo: "Keep the shape of that test: it works for most memories. {s1} Read the original. Write data that changes, but follows a formula. Verify it. {s2} Write the original back, and verify that too. {s3} One limit: this tests the driver, not the chip. A sticky bit, one that never changes when it should, is a job for the manufacturer's tests. {s4} Other parts need other tests. A display gets a pattern of colours and lines, checked by eye. {s5} A sensor may need a made-up input. Working out which test gives you confidence in each part is hard, and it's a big part of what makes software good.",
    why: 'The reusable recipe: read, write, verify, restore, verify.',
    svg: () => {
      const CX = 270, CY = 300, R = 196, RY = 150, A = [-90, -18, 54, 126, 198];
      const L = ['1  read the original', '2  write a formula', '3  verify', '4  write the original back', '5  verify again'];
      const node = k => { const x = CX + R * Math.cos(rad(A[k])), y = CY + RY * Math.sin(rad(A[k])), w = pill.width(L[k], 15); return pill(x - w / 2, y - 16, L[k], k % 2 ? 'sp' : 'ex', { s: 15, h: 32, fo: 0.18 }); };
      const ar = k => arcArrow(CX, CY, R, A[k] + 24, A[k] + 72 - 24, 'd', { sw: 2, h: 9, ry: RY });
      return hd('A pattern for any memory') +
        box(CX - 60, CY - 22, 120, 44, 'sp', { fo: 0.2, l: 'sector', ls: 17 }) +
        frag(1, node(0) + ar(0) + node(1) + ar(1) + node(2)) +
        frag(2, ar(2) + node(3) + ar(3) + node(4) + ar(4)) +
        frag(3, note(560, 120, 400, 86, 'This tests the driver, not the chip.\nA “sticky” bit that never changes is\na manufacturing test’s job.', 'd', { s: 15 })) +
        frag(4, R_(580, 248, 150, 92, 's', 0.1, { rx: 6, sw: 2 }) + ['r', 'a', 'g', 'pf', 'ex', 'sp'].map((c, k) => rect(588 + k * 22.3, 256, 22.3, 76, c, 0.7)).join('') +
          line(588, 294, 722, 294, 'i', { sw: 2 }) + line(655, 256, 655, 332, 'i', { sw: 2 }) +
          t(750, 286, 'a display:', { s: 17, w: 700 }) + t(750, 310, 'checked by eye', { s: 16, c: 'p' })) +
        frag(5, analog(580, 404, 110, 50, u => Math.sin(u * 14) * 0.7, { c: 'a' }) + arr(694, 429, 724, 429, 'a', { sw: 2, h: 9 }) + sensor(770, 424, { k: 0.85 }) +
          t(830, 420, 'a sensor:', { s: 17, w: 700 }) + t(830, 444, 'a made-up', { s: 16, c: 'p' }) + t(830, 466, 'input', { s: 16, c: 'p' }));
    } });

  /* ============ S5 · Command and response ============ */
  const BOX = { x: 330, y: 112, w: 630, h: 330 };
  add({ s: 5, ti: 'Five jobs for a command handler', b: '6.6',
    tech: 'Left: a laptop running a serial terminal with "> flashTest". A copper cable labelled serial to a large slate board outline on the right. Inside, five numbered rows light one per step: 1 buffer (characters f l a s h T e s t ↵ pile into cells), 2 parse (the word flashTest as a pill), 3 invoke (commands[ ] → CmdFlashTest()), 4 perform (the flash chip lit gold), 5 output (errors: 0 flies back along the cable; the terminal shows it). Caption under the board.',
    mo: ['A terminal, a serial cable, the board.', 'Buffer the characters.', 'Parse a command.', 'Invoke it.', 'Perform the action.', 'Output the result.'],
    vo: "Many embedded systems have no screen, just a command line. A PC runs a serial terminal, and a cable carries what you type to the board. The command handler has five jobs. {s1} Collect the characters into a buffer. {s2} Parse them into a command. {s3} Find the command, and invoke it. {s4} Perform the action: here, the flash test runs. {s5} And send the result back. Errors: zero.",
    why: 'The command handler\'s job, end to end, before any of its code.',
    svg: () => {
      const RY = k => BOX.y + 40 + k * 58;
      const lab = (k, l) => C_(BOX.x + 34, RY(k), 14, 'ex', 0.2, { sw: 2 }) + t(BOX.x + 34, RY(k) + 5, String(k + 1), { a: 'middle', s: 14, c: 'ex', w: 800 }) + t(BOX.x + 58, RY(k) + 6, l, { s: 18, w: 700, c: 'ex' });
      const chars = ['f', 'l', 'a', 's', 'h', 'T', 'e', 's', 't', '↵'];
      return hd('Command and response') +
        laptop(48, 170, 214, 130) + tty(48, 170, 214, 130, ['> flashTest', [['errors: 0', 'g']]], { s: 15, title: 'terminal', f: { 1: 5 } }) +
        wire([[270, 236], [BOX.x, 236]]) + t(300, 226, 'serial', { a: 'middle', s: 14, c: 'cu', w: 700 }) +
        box(BOX.x, BOX.y, BOX.w, BOX.h, 's', { fo: 0.03, rx: 14, dash: 1, sw: 1.5 }) + t(BOX.x + BOX.w - 16, BOX.y + BOX.h - 14, 'the board', { a: 'end', s: 14, c: 'd' }) +
        frag(1, lab(0, 'buffer') + cells(520, RY(0) - 16, chars, { w: 30, h: 32, gap: 3, s: 15, c: 'ex' })) +
        frag(2, lab(1, 'parse') + pill(520, RY(1) - 16, 'flashTest', 'ex', { s: 16, m: 1, h: 32 })) +
        frag(3, lab(2, 'invoke') + t(520, RY(2) + 6, 'commands[ ] → CmdFlashTest()', { s: 16, m: 1, c: 'pf', w: 600 })) +
        frag(4, lab(3, 'perform') + box(520, RY(3) - 18, 110, 36, 'a', { fo: 0.15, l: 'flash', ls: 15, sw: 2.5 }) + t(646, RY(3) + 6, 'the flash test runs', { s: 16, c: 'a' })) +
        frag(5, lab(4, 'output') + t(520, RY(4) + 6, 'errors: 0', { s: 17, m: 1, c: 'g', w: 700 }) +
          arr(BOX.x - 4, 252, 272, 252, 'g', { sw: 2.5 })) +
        t(500, 490, 'Collect the characters, find the command, call it, do the work, send the answer.', { a: 'middle', s: 17, c: 'p' });
    } });

  const SWC = ['switch (algorithm) {', 'case kFIRFilter:', '    fir(data, dataLen); break;', 'case kIIRFilter:', '    iir(data, dataLen); break;', '...', '}'];
  add({ s: 5, ti: 'A choice made at run time', b: '6.6',
    tech: 'Left: the switch card (corrected: the cases call fir / iir and break). Step 1: right, a stream of gold samples flows; above each sample a small gold diamond, "the switch runs on every sample, even when the choice hasn\'t changed". Step 2: "An object-oriented language: an interface. C: a function pointer." Step 3: the prototype void fir(uint16_t* data, uint16_t dataLen); on a teal card. Step 4: below it, the name struck out and (*filter) highlighted: void (*filter)(uint16_t* data, uint16_t dataLen); with the rule beside it.',
    mo: ['A switch picks the filter.', 'It runs on every sample.', 'Other languages: an interface. C: a function pointer.', 'Start from the prototype.', 'Swap the name for (*filter).'],
    vo: "Sometimes you don't know which function to run until the program is running. Say a command picks one of two signal filters. {s1} A switch works. But the data keeps coming, and the switch runs on every sample, even though the choice rarely changes. {s2} An object-oriented language would use an interface. C has the function pointer. {s3} Start from the prototype of a function you'd put in it: fir takes a data pointer and a length, and returns nothing. {s4} Take out the name, and put a star and a new name in parentheses. Now filter can point at any function with that shape.",
    why: 'Function pointers from first principles, starting with the switch they replace.',
    svg: () => {
      const P1 = ['void fir(uint16_t* data, uint16_t dataLen);'], P2 = ['void (*filter)(uint16_t* data, uint16_t dataLen);'];
      const Y1 = 330, Y2 = 432, S = 16;
      return hd('A choice made at run time') +
        cc(40, 90, SWC, { s: 15, gut: 'aaaaaaa' }) +
        frag(1, arr(420, 170, 950, 170, 'd', { sw: 1.5 }) + Array.from({ length: 10 }, (_, k) => dot(440 + k * 50, 170, 6, 'a') +
          pl([[440 + k * 50, 134], [447 + k * 50, 141], [440 + k * 50, 148], [433 + k * 50, 141]], 'a', { fill: 'a', fo: 0.5, sw: 1.5 })).join('') +
          t(420, 116, 'switch', { s: 13, m: 1, c: 'a', w: 700 }) + t(420, 204, 'the switch runs on every sample,', { s: 16, c: 'a' }) + t(420, 226, 'even when the choice hasn’t changed', { s: 16, c: 'd' })) +
        frag(2, t(420, 274, 'An object-oriented language: an interface.', { s: 18, c: 'p' }) + t(420, 300, 'C: a function pointer.', { s: 20, w: 800, c: 'pf' })) +
        frag(3, cc(40, Y1, P1, { s: S, gut: 'i', bc: 'pf', title: 'a prototype' })) +
        frag(4, line(cc.cx(40, 5, S) - 2, cc.ly(Y1, 0, S), cc.cx(40, 8, S) + 2, cc.ly(Y1, 0, S), 'r', { sw: 2.5 }) + arr(300, Y1 + 48, 300, Y2 - 4, 'pf', { sw: 2 }) +
          cc(40, Y2, P2, { s: S, gut: 'i', bc: 'pf', title: 'a function pointer' }) +
          box(cc.cx(40, 5, S) - 3, Y2 + 7, cc.cx(40, 14, S) - cc.cx(40, 5, S) + 6, 26, 'pf', { fo: 0.15, rx: 5, sw: 2 }) +
          t(590, Y2 + 14, 'take out the name;', { s: 16, c: 'p' }) + t(590, Y2 + 36, 'put (*name) in its place', { s: 16, c: 'pf', w: 700 }) +
          cp(590, Y2 + 70, 'filter: any function with this shape', { s: 15 }));
    } });

  add({ s: 5, ti: 'A socket for a function', b: '6.6',
    tech: 'Left: a teal socket labelled filter; two blue plugs, fir and iir, wait at the right. Right: a code card whose lines arrive by step: filter = fir; // or filter = &fir; then filter(data, dataLen); // or (*filter)(data,dataLen); then filter = iir;. Step 1: fir plugs in. Step 2: a gold data stream flows straight through the socket. Step 3: a pressed button; fir unplugs, iir plugs in. Step 4: three pills: command tables · completion callbacks · buttons → context-sensitive actions. Step 5: grey footnote strip on branch prediction.',
    mo: ['A socket, two plugs.', 'Plug in fir, once.', 'The data flows straight through.', 'A button swaps in iir.', 'Where you\'ll see this.', 'A note on speed.'],
    vo: "Think of a function pointer as a socket for a function. {s1} Plug fir into it, once. Ampersand fir means the same thing. {s2} Now the data flows straight through: call filter, and fir runs, with no decision on each sample. Calling through star filter is the same call. {s3} When a button changes the algorithm, plug in iir instead. Once. {s4} You'll see this in command tables, in completion callbacks, and in mapping buttons to actions that depend on context. {s5} Heavy use can slow a processor that predicts branches, but so does a switch. It's rarely worth worrying about.",
    why: 'The mental model: choose once, call many times.',
    svg: () => {
      const SKX = 60, SKY = 150, SKW = 150, SKH = 86;
      const sock = box(SKX, SKY, SKW, SKH, 'pf', { fo: 0.18, rx: 10 }) + t(SKX + 18, SKY + 30, 'filter', { s: 18, m: 1, c: 'pf', w: 700 }) +
        cp(SKX + 18, SKY + 56, 'a socket', { s: 14 }) + rect(SKX + SKW - 4, SKY + 22, 8, 42, 'pf', 0.5, { rx: 2 });
      const at = (l, x, y) => plug(x, y, l, { w: 80 });
      const IN = [SKX + SKW + 16, SKY + 24];
      return hd('A socket for a function') + sock +
        fragOut(1, at('fir', 320, 110)) + fragOut(3, at('iir', 320, 260)) +
        frag(1, fragOut(3, at('fir', IN[0], IN[1]))) +
        frag(2, arr(20, SKY + SKH / 2, SKX - 4, SKY + SKH / 2, 'a', { sw: 2.5 }) + arr(IN[0] + 96, SKY + SKH / 2, 440, SKY + SKH / 2, 'a', { sw: 2.5 }) +
          [0, 1, 2].map(k => dot(28 + k * 10, SKY + SKH / 2 - 12, 3.5, 'a')).join('') + t(380, SKY + SKH / 2 - 14, 'data', { s: 14, c: 'a' })) +
        frag(3, at('iir', IN[0], IN[1]) + at('fir', 320, 290) + cross(420, 316, 'd', 20) + button(130, 316, { pressed: 1, l: 'algorithm button', ls: 13 })) +
        cc(460, 130, ['+1filter = fir;           // or filter = &fir;', '+2filter(data, dataLen);  // or (*filter)(data,dataLen);', '+3filter = iir;'], { s: 14, gut: 'iai', title: 'choose once; call as often as you like' }) +
        frag(4, t(40, 404, 'You’ll see this in:', { s: 16, c: 'd' }) + pill(40, 418, 'command tables', 'pf', { s: 15 }) + pill(214, 418, 'completion callbacks', 'pf', { s: 15 }) +
          pill(436, 418, 'buttons → context-sensitive actions', 'pf', { s: 15 })) +
        frag(5, box(70, 474, 860, 48, 'd', { fo: 0.06 }) + t(90, 504, 'Heavy use can slow branch prediction, but so does a switch: rarely worth worrying about.', { s: 15, c: 'd' }));
    } });

  const STRUCT = ['typedef void(*functionPointerType)(void);', 'struct commandStruct {', '    char const *name;', '    functionPointerType execute;', '    char const *help;', '};'];
  const CMDS = [['ver', 'CmdVersion', 'Display firmware version'], ['flashTest', 'CmdFlashTest', 'Runs the flash unit test, prints number of errors upon completion'],
    ['blinkLed', 'CmdBlinkLed', 'Sets the LED to blink at a desired rate (parameter: frequency (Hz))'], ['help', 'CmdHelp', 'Prints out help messages']];
  // one row of the command table: a name chip, a teal socket with a blue plug, a grey help string
  const cmdRow = (x, y, [n, fn, help], o = {}) => pill(x, y, n, 'p', { s: 14, m: 1, w: 120, h: 32 }) +
    box(x + 132, y - 2, 170, 36, 'pf', { fo: 0.1, rx: 6 }) + box(x + 140, y + 3, 154, 26, 'ex', { fo: 0.22, rx: 5, l: fn, ls: 13, lm: 1 }) +
    (o.help === false ? '' : t(x + 318, y + 21, '"' + help + '"', { s: 14, c: 'st' }));
  add({ s: 5, ti: 'The command table', b: '6.6',
    tech: 'Top left: the teal typedef and struct commandStruct card. Top right: a command = a name + a function + a help string; C may be the scariest way, often smaller and faster. Below, the commands[] array builds row by row as three-part strips: a name chip, a teal socket holding a blue Cmd… plug, the grey help string (the source\'s text). Steps 1–3 add ver, flashTest, then blinkLed and help. Step 4: the end row {"",0,""} as an empty dashed strip with a red flag and MUST BE LAST!!!. Step 5: a teal note: every Cmd… takes (void); parameters come from the parser.',
    mo: ['A function-pointer type, and a struct.', 'commands[]: ver.', 'flashTest.', 'blinkLed and help.', 'The end row, and it must be last.', 'Parameters come from the parser.'],
    vo: "In C, a command is three things: a name, a function to call, and a help string. C may be the scariest language for this, but its version is often smaller and faster. A typedef names the function-pointer type, and a struct holds the three fields. {s1} A constant array of them is the command list. ver shows the firmware version. {s2} flashTest runs the flash test and prints the error count. {s3} blinkLed blinks the LED at a rate you give it, and help prints the help messages. {s4} The empty row marks the end of the table, so it must be last. {s5} Every command function takes nothing and returns nothing. A command that needs a parameter, like blinkLed's frequency, asks the parser for it, on its own terms.",
    why: 'The command handler\'s data: one table of names, function pointers and help strings.',
    svg: () => {
      const X = 40, RY = k => 296 + k * 44;
      return hd('The command table') +
        cc(X, 84, STRUCT, { s: 14, gut: 'iiiiii', bc: 'pf' }) +
        t(450, 130, 'A command = a name + a function + a help string.', { s: 18, w: 700 }) +
        t(450, 164, 'C may be the scariest way to build this,', { s: 16, c: 'p' }) + t(450, 186, 'but it is often smaller and faster.', { s: 16, c: 'p' }) +
        frag(1, t(X, 272, 'const struct commandStruct commands[] = {', { s: 15, m: 1, c: 'kw' }) + cmdRow(X + 20, RY(0), CMDS[0])) +
        frag(2, cmdRow(X + 20, RY(1), CMDS[1])) +
        frag(3, cmdRow(X + 20, RY(2), CMDS[2]) + cmdRow(X + 20, RY(3), CMDS[3])) +
        frag(4, box(X + 20, RY(4) - 2, 902, 36, 'r', { fo: 0.04, rx: 8, dash: 1, sw: 1.5 }) + flag(X + 44, RY(4) + 30) +
          t(X + 80, RY(4) + 21, '{"",0,""} //End of table indicator. MUST BE LAST!!!', { s: 15, m: 1, c: 'r', w: 600 }) + t(X, 548, '};', { s: 15, m: 1, c: 'p' })) +
        frag(5, t(450, 222, 'Every Cmd… takes (void): a parameter', { s: 16, c: 'pf', w: 600 }) + t(450, 244, 'comes from the parser, on the command’s terms.', { s: 16, c: 'pf', w: 600 }));
    } });

  add({ s: 5, ti: 'Look it up, call it', b: '6.6',
    tech: 'Left: the command table as name chips with sockets (help strings dropped), the red-flag end row. The terminal (right, bottom) shows "> blinkLed 2". The parsed word blinkLed, as a gold pill, slides down the name chips: ver ✗, flashTest ✗, blinkLed ✓ (steps 1–3); at step 3 its socket glows and an arrow runs to a blue CmdBlinkLed box. Step 4: the parameter 2 from the parser; the LED lights and a gold square wave at 2 Hz runs beside it. Step 5: help walks the whole table (a gold dashed bracket down the rows), printing each line into the terminal, and stops at the red flag; caption.',
    mo: ['The table; "> blinkLed 2".', 'ver? No.', 'flashTest? No.', 'blinkLed: a match. Call through its pointer.', 'It reads its parameter: the LED blinks at 2 Hz.', 'help walks the table to the end row.'],
    vo: "Now invoke one. You type blinkLed 2, and the parser hands over the word blinkLed. {s1} Walk down the table, comparing names. ver? No. {s2} flashTest? No. {s3} blinkLed: a match. Call through its function pointer. {s4} The blink command asks the parser for its parameter, 2, and the LED blinks twice a second. {s5} help is the same walk, printing each name and help string until the empty row. It seems almost too easy, and that's the point. The complexity can't go away, but it can be fenced into the table and the parser.",
    why: 'The invoker is a lookup: the work lives in the table and the parser.',
    svg: () => {
      const TX = 180, RY = k => 120 + k * 52;
      const word = (k, mark) => { const s = pill(40, RY(k), 'blinkLed', 'a', { s: 14, m: 1, h: 32, w: 116 }) + (mark === 'x' ? cross(TX + 330, RY(k) + 24, 'r', 22) : check(TX + 330, RY(k) + 24, 'g', 22)); return s; };
      return hd('Look it up, call it') +
        CMDS.map((c, k) => cmdRow(TX, RY(k), c, { help: false })).join('') +
        box(TX, RY(4) - 2, 302, 36, 'r', { fo: 0.04, rx: 8, dash: 1, sw: 1.5 }) + flag(TX + 20, RY(4) + 30) + t(TX + 44, RY(4) + 21, '{"",0,""}', { s: 14, m: 1, c: 'r' }) +
        tty(560, 330, 400, 186, ['> blinkLed 2', '> help', [['ver        ', 'pf'], ['Display firmware version', 'p']], [['flashTest  ', 'pf'], ['Runs the flash unit test, …', 'p']],
          [['blinkLed   ', 'pf'], ['Sets the LED to blink …', 'p']], [['help       ', 'pf'], ['Prints out help messages', 'p']]], { s: 14, title: 'serial terminal', f: { 1: 5, 2: 5, 3: 5, 4: 5, 5: 5 } }) +
        frag(1, fragOut(2, word(0, 'x'))) + frag(2, fragOut(3, word(1, 'x'))) +
        frag(3, word(2, 'v') + box(TX + 130, RY(2) - 4, 174, 40, 'a', { fo: 0, sw: 3, rx: 8 }) + arr(TX + 350, RY(2) + 16, 600, 194, 'ex', { sw: 2 }) +
          mod(604, 168, 170, 50, 'CmdBlinkLed', { c: 'app', lm: 1, ls: 15 })) +
        frag(4, pill(604, 238, 'parameter: 2', 'a', { s: 14, h: 28 }) + led(850, 194, { on: 1, c: 'r' }) +
          wave(790, 262, 160, 30, null, { duty: 0.5, periods: 4 }) + t(870, 314, '2 Hz', { a: 'middle', s: 14, m: 1, c: 'a', w: 700 })) +
        frag(5, PA(`M${TX - 14} ${RY(0)} H${TX - 22} V${RY(4) + 34} H${TX - 14}`, 'a', { sw: 2, dash: 1 }) +
          t(40, 548, 'The hard parts are fenced into the table and the parser.', { s: 18, w: 700 }));
    } });

  /* ============ S6 · The command pattern ============ */
  add({ s: 6, ti: 'Four roles', b: '6.7',
    tech: 'Four boxes in a row, each in its role colour, drawn one per step, with the C counterpart in mono under each: Client (teal, rounded, stacked rows inside) commands[] → Invoker (blue, "finds the command, runs it", the parser; a rose arrow labelled command-line input drops onto it) → Command (teal, "gets parameters, runs the receiver", struct commandStruct) → Receiver (blue, "does the work", CmdFlashTest). Step 5: a takeaway strip.',
    mo: ['The command pattern.', 'Client: the table.', 'Invoker: picks and runs.', 'Command: the uniform wrapper.', 'Receiver: does the work.', 'When to use it.'],
    vo: "Behind that handler is the command pattern: separate deciding to run a command from the work it does. It has four roles. {s1} The client builds the table that maps commands to code: here, an array set up at initialisation. {s2} The invoker is the parser code. It decides when a command runs, and runs it, without knowing what it does. {s3} The command is one item of the table, a uniform wrapper that gets parameters and runs the receiver. In C, a struct with a function pointer. {s4} And the receiver does the actual work. {s5} Use it whenever one part of a system makes requests of another, and the parts in between shouldn't need to know what the requests say.",
    why: 'Names the four roles and ties each one to a piece of the C.',
    svg: () => {
      const XS = [40, 280, 520, 760], Y = 220, W = 190, H = 112;
      const role = (k, name, sub, c, cn, o = {}) => box(XS[k], Y, W, H, c, { fo: 0.12, rx: o.rx || 12 }) + t(XS[k] + W / 2, Y + 34, name, { a: 'middle', s: 21, w: 800, c }) +
        t(XS[k] + W / 2, Y + 62, sub[0], { a: 'middle', s: 14, c: 'p' }) + t(XS[k] + W / 2, Y + 80, sub[1] || '', { a: 'middle', s: 14, c: 'p' }) +
        t(XS[k] + W / 2, Y + H + 32, cn, { a: 'middle', s: 15, m: 1, c, w: 600 }) + (o.ex || '');
      return hd('The command pattern') +
        t(40, 120, 'Separate deciding to run a command from the work it does.', { s: 18, c: 'p' }) +
        frag(1, role(0, 'Client', ['the table that maps', 'commands to code'], 'pf', 'commands[]', { rx: 28, ex: [0, 1, 2].map(k => line(XS[0] + 40, Y + 90 + k * 6, XS[0] + W - 40, Y + 90 + k * 6, 'pf', { sw: 1.5, op: 0.5 })).join('') })) +
        frag(2, arr(XS[0] + W + 4, Y + H / 2, XS[1] - 4, Y + H / 2, 'd') + role(1, 'Invoker', ['finds the command,', 'runs it'], 'ex', 'the parser') +
          arr(XS[1] + W / 2, 152, XS[1] + W / 2, Y - 4, 'rd', { sw: 2.5 }) + t(XS[1] + W / 2 + 12, 174, 'command-line input', { s: 14, c: 'rd', w: 700 })) +
        frag(3, arr(XS[1] + W + 4, Y + H / 2, XS[2] - 4, Y + H / 2, 'd') + role(2, 'Command', ['gets parameters,', 'runs the receiver'], 'pf', 'struct commandStruct')) +
        frag(4, arr(XS[2] + W + 4, Y + H / 2, XS[3] - 4, Y + H / 2, 'd') + role(3, 'Receiver', ['does the work'], 'ex', 'CmdFlashTest')) +
        frag(5, box(24, 432, 952, 76, 'g', { fo: 0.07 }) + t(44, 462, 'Use it whenever one part of a system makes requests of another,', { s: 18 }) +
          t(44, 490, 'and the parts in between shouldn’t need to know what the requests say.', { s: 18 }));
    } });

  const KB = [['Ver', 'Print("v.1.2.3")'], ['FlashTest', 'FlashTest()'], ['BlinkLED', 'read parameter "frequency" → BlinkLED(freq)']];
  const KX = 330, KW = 620, BAR = 470;
  const kbCard = (k, y) => box(KX, y, KW, 96, 'ex', { fo: 0.05, rx: 10 }) + t(KX + 16, y + 24, KB[k][0], { s: 16, w: 800, c: 'ex' }) +
    box(KX + 14, y + 38, 108, 42, 'pf', { fo: 0.25, rx: 6, l: 'Exec()', ls: 16, lm: 1 });
  add({ s: 6, ti: 'The knowledge barrier', b: '6.7',
    tech: 'Left: Input (rose arrow) into a blue Invoker box. Right: three concrete-command cards (Ver, FlashTest, BlinkLED), each with an identical teal Exec() tab on its left edge (step 1). Step 2: a dashed vertical line through all three just right of the tabs, labelled knowledge barrier; behind it, each card\'s own work in mono: Print("v.1.2.3"), FlashTest(), read parameter "frequency" → BlinkLED(freq). Step 3: a translucent gold spotlight from the invoker that stops at the line: "the invoker sees three identical Exec() tabs". Step 4: the tip strip.',
    mo: ['The invoker, fed by input.', 'Three commands, the same Exec() tab.', 'Behind the barrier, each is different.', 'The invoker sees only the tabs.', 'Make every command look alike.'],
    vo: "Draw it another way. Input reaches the invoker, which can run three commands. {s1} Each has the same handle on its left edge: Exec. {s2} Behind a dashed line, each does something different. Ver prints a version string. FlashTest runs the flash test. BlinkLED reads a frequency, then blinks. That line is a knowledge barrier. {s3} The invoker sees only three identical Exec handles. It can't tell them apart, and that's the design. {s4} Making every command look alike keeps the system's details private, and makes it easy to grow. And you will need to grow it.",
    why: 'Why the pattern decouples: the invoker cannot see past Exec().',
    svg: () => {
      const YS = [124, 244, 364];
      return hd('The knowledge barrier') +
        arr(40, 290, 86, 290, 'rd', { sw: 2.5 }) + t(40, 276, 'input', { s: 14, c: 'rd', w: 700 }) +
        mod(90, 250, 160, 80, 'Invoker', { c: 'app', ls: 20 }) +
        frag(3, pl([[250, 270], [KX - 4, YS[0]], [BAR, YS[0]], [BAR, YS[2] + 96], [KX - 4, YS[2] + 96], [250, 310]], 'a', { fill: 'a', fo: 0.1, sw: 0 }) +
          t(160, 380, 'the invoker sees', { a: 'middle', s: 15, c: 'a', w: 700 }) + t(160, 400, 'three identical', { a: 'middle', s: 15, c: 'a', w: 700 }) + t(160, 420, 'Exec() tabs', { a: 'middle', s: 15, c: 'a', w: 700 })) +
        frag(1, YS.map((y, k) => kbCard(k, y) + arr(254, 290, KX + 10, y + 59, 'd', { sw: 1.5 })).join('')) +
        frag(2, line(BAR, 110, BAR, 470, 'r', { sw: 2.5, dash: 1 }) + t(BAR, 496, 'knowledge barrier', { a: 'middle', s: 15, c: 'r', w: 700 }) +
          YS.map((y, k) => t(BAR + 18, y + 65, KB[k][1], { s: 15, m: 1, c: 'p' })).join('')) +
        frag(4, box(70, 512, 860, 40, 'g', { fo: 0.07 }) + t(90, 538, 'Make every command look alike: the details stay private, and the system is easy to grow.', { s: 16 }));
    } });

  const CT = ['const struct commandStruct commands[] = {', '    {"ver", CmdVersion, "…"},', '    {"flashTest", CmdFlashTest, "…"},', '    {"blinkLed", CmdBlinkLed, "…"},', '    {"help", CmdHelp, "…"},'];
  const CEND = ['    {"",0,""} //End of table indicator. MUST BE LAST!!!', '};'];
  add({ s: 6, ti: 'Pause: a new command', b: '6.7',
    tech: 'Left: the commands[] card (help strings shortened to "…"). Right: the blue Invoker box, a dashed barrier, and the receivers CmdVersion, CmdFlashTest, CmdBlinkLed, CmdHelp. The question under them. Step 1: ring. Step 2: the card is replaced by one with a new row {"reset", CmdReset, "…"} (green highlight) just above the end row; a new green-outlined receiver CmdReset behind the barrier. Step 3: the invoker gets a green ✓ unchanged; a terminal runs help and prints the new reset line by itself. ' + PAUSE,
    mo: ['The table, the invoker, the receivers. Which code changes?', 'Pause: the ring counts down.', 'One new row, one new function.', 'The invoker is unchanged; help lists reset on its own.'],
    vo: "Your turn. You need a new command: reset. Here's the table, and the invoker. Which code has to change? {s1} <gap 4> {s2} One new row, placed before the empty end row, and one new function, CmdReset, to do the work. {s3} The invoker doesn't change at all. Run help, and reset shows up by itself, because help just walks the table. One row and one function. Nothing in front of the barrier moves.",
    why: 'Pause beat 2: what the pattern buys when the system grows.',
    svg: () => {
      const S = 14, X = 40, Y = 90, RX = 790, RV = ['CmdVersion', 'CmdFlashTest', 'CmdBlinkLed', 'CmdHelp'];
      return hd('Add a command') +
        fragOut(2, cc(X, Y, [...CT, ...CEND], { s: S, gut: 'aaaaaa ' })) +
        frag(2, cc(X, Y, [...CT, 'g|    {"reset", CmdReset, "…"},', ...CEND], { s: S, gut: 'aaaaaaa ', hl: [5], hc: 'g' })) +
        mod(580, 150, 150, 60, 'Invoker', { c: 'app', ls: 18 }) + line(760, 124, 760, 340, 'r', { sw: 2, dash: 1 }) +
        RV.map((r, k) => mod(RX, 130 + k * 42, 160, 34, r, { c: 'app', ls: 14, lm: 1 }) + arr(732, 180, RX - 4, 147 + k * 42, 'd', { sw: 1.2, h: 7 })).join('') +
        fragOut(2, t(40, 330, 'You need a new command, reset.', { s: 22, w: 800 }) + t(40, 362, 'Which code has to change?', { s: 22, w: 800, c: 'a' })) + ringAt(1) +
        frag(2, mod(RX, 298, 160, 34, 'CmdReset', { c: 'g', ls: 14, lm: 1 }) + arr(732, 186, RX - 4, 315, 'g', { sw: 1.5, h: 8 }) + t(RX + 80, 352, 'new receiver', { a: 'middle', s: 13, c: 'g' })) +
        frag(3, check(600, 246, 'g', 24) + t(620, 244, 'unchanged', { s: 17, c: 'g', w: 700 }) +
          tty(40, 380, 600, 150, ['> help', [['ver        ', 'pf'], ['…', 'p']], [['flashTest  ', 'pf'], ['…', 'p']], [['blinkLed   ', 'pf'], ['…', 'p']], [['help       ', 'pf'], ['…', 'p']], [['reset      ', 'g'], ['…', 'g']]], { s: 13, title: 'serial terminal' }) +
          t(670, 470, 'One row, one function.', { s: 19, w: 800 }) + t(670, 496, 'Nothing in front of the', { s: 16, c: 'p' }) + t(670, 518, 'barrier moves.', { s: 16, c: 'p' }));
    } });

  /* ============ S7 · Degrade or stop ============ */
  add({ s: 7, ti: 'Code outlives you, then fails', b: '6.8',
    tech: 'Top: a gold timeline with ten year marks; a blue block "written at a start-up" at its start. Step 1: the block arrives as a small blue brick inside a large slate building at the right; a red spark on it: sooner or later, it fails. Bottom, split. Step 2, left: a sensor box on a pole with three sensor icons; one gets a red ✗, the others keep sending gold readings, a "degraded" tag; "graceful degradation". Step 3, right: a medical device with a trace; red ✗, the trace goes flat, an alarm; "fail loudly, now". Step 4: a green band: either way, fail safely.',
    mo: ['Code written at a start-up.', 'A decade later, inside a very large company; it fails.', 'Graceful degradation.', 'Fail loudly, now.', 'Either way, fail safely.'],
    vo: "Code lives a long time: something written at a small start-up can turn up a decade later inside a very large company. {s1} If it works well enough, it stays, and sooner or later it fails, from your own bug or from the world around it. {s2} There are two ways to respond. Graceful degradation: do the best you can. A long-running sensor system loses one sensor, and keeps reporting the rest. {s3} Or fail loudly, right away: a medical device that finds an error stops, and raises the alarm. {s4} Either way, fail safely. Choose per product, often per subsystem, and decide during design.",
    why: 'Failure is certain; the choice of how to fail is a design decision.',
    svg: () => {
      const MX_ = 520;
      return hd('When code fails') +
        line(60, 170, 660, 170, 'a', { sw: 2 }) + Array.from({ length: 11 }, (_, k) => line(60 + k * 60, 162, 60 + k * 60, 178, 'a', { sw: 2 })).join('') +
        t(360, 200, 'ten years', { a: 'middle', s: 14, c: 'a' }) +
        fragOut(1, box(60, 112, 150, 40, 'ex', { fo: 0.2, l: 'your code', ls: 15 }) + cp(220, 138, 'written at a start-up', { s: 14 })) +
        frag(1, box(720, 116, 230, 150, 's', { fo: 0.1, rx: 4 }) + Array.from({ length: 15 }, (_, k) => rect(736 + (k % 5) * 42, 130 + Math.floor(k / 5) * 40, 30, 24, 's', 0.25, { rx: 2 })).join('') +
          rect(820, 210, 30, 24, 'ex', 0.85, { rx: 2 }) + spark(850, 208, 'r', 12) + cp(835, 286, 'a very large company', { a: 'middle', s: 14 }) +
          arr(600, 140, 712, 140, 'd', { dash: 1, sw: 1.5 })) +
        frag(2, line(160, 370, 160, 384, 's', { sw: 4 }) + line(130, 386, 190, 386, 's', { sw: 3 }) + box(60, 300, 200, 70, 's', { fo: 0.12, rx: 8 }) +
          sensor(100, 336, { k: 0.5 }) + sensor(160, 336, { k: 0.5 }) + sensor(220, 336, { k: 0.5 }) + cross(220, 344, 'r', 30) +
          [0, 1, 2].map(k => arr(272 + k * 6, 320 + k * 12, 330 + k * 6, 320 + k * 12, 'a', { sw: 2, h: 8 })).join('') + chip(340, 322, 'degraded', { c: 'a' }) +
          t(60, 420, 'graceful degradation', { s: 20, w: 800, c: 'a' }) + cp(60, 444, 'do the best you can', { s: 15 })) +
        frag(3, box(MX_ + 20, 300, 200, 110, 's', { fo: 0.12, rx: 10 }) + R_(MX_ + 34, 312, 172, 60, BG, 1, { rx: 4, sw: 0 }) +
          analog(MX_ + 38, 318, 80, 48, u => Math.exp(-Math.pow((u * 2 % 1 - 0.5) * 9, 2)) * 0.9, { uni: 1, c: 'g' }) + line(MX_ + 118, 360, MX_ + 200, 360, 'r', { sw: 2.5 }) + cross(MX_ + 168, 398, 'r', 24) +
          pl([[MX_ + 300, 312], [MX_ + 330, 366], [MX_ + 270, 366]], 'r', { fill: 'r', fo: 0.25, sw: 2.5 }) + t(MX_ + 300, 360, '!', { a: 'middle', s: 22, c: 'r', w: 800 }) +
          t(MX_ + 20, 440, 'fail loudly, now', { s: 20, w: 800, c: 'r' }) + cp(MX_ + 20, 464, 'stop, and raise the alarm', { s: 15 })) +
        frag(4, box(70, 490, 860, 48, 'g', { fo: 0.1 }) + t(500, 521, 'Either way, fail safely. Decide which, per subsystem, during design.', { a: 'middle', s: 18, w: 700, c: 'g' }));
    } });

  add({ s: 7, ti: 'Handle, return, check', b: '6.8',
    tech: 'Left: a stack of three blue function boxes (its caller\'s caller, its caller, a function). Step 1: right: a lilac value outside a range bar snaps back to the end of the range, and a log line (the video\'s own) appears. Step 2: a red error token rises from the bottom box to its caller. Step 3: the caller checks it: a green ✓ "handle it", or the token goes on up, "pass it up". Step 4: rule card: not worth checking ⇒ not worth returning. Step 5: a grey note: a code only for testing is fine, if a comment says so (e.g. only for assert()).',
    mo: ['Three functions, one calling the next.', 'Handle what you can: fix it, log it.', 'Return an error.', 'The caller checks: handle it, or pass it up.', 'Not worth checking, not worth returning.', 'Test-only codes: say so.'],
    vo: "Pick one way of handling errors, and use it everywhere. {s1} A function handles what it can: if a variable is out of range, it fixes it, and logs the error. {s2} It can also return an error to its caller. {s3} The caller checks it, and either handles it or passes it up. {s4} A simple rule: if an error isn't important enough to check, it isn't important enough to return. {s5} A code that's only for testing is fine, if a comment says so: say, one that only feeds assert.",
    why: 'A consistent method: handle, return, check.',
    svg: () => {
      const BX = 60, BW = 280, YS = [130, 240, 350];
      return hd('Handle, return, check') +
        mod(BX, YS[0], BW, 64, 'its caller’s caller', { c: 'app' }) + mod(BX, YS[1], BW, 64, 'its caller', { c: 'app' }) + mod(BX, YS[2], BW, 64, 'a function', { c: 'app' }) +
        arr(BX + BW / 2 + 40, YS[0] + 66, BX + BW / 2 + 40, YS[1] - 2, 'd', { sw: 1.5 }) + arr(BX + BW / 2 + 40, YS[1] + 66, BX + BW / 2 + 40, YS[2] - 2, 'd', { sw: 1.5 }) +
        cp(BX + BW / 2 + 52, YS[1] + 92, 'calls', { s: 13, it: 1 }) +
        frag(1, line(420, 380, 700, 380, 'sp', { sw: 3 }) + line(420, 370, 420, 390, 'sp', { sw: 3 }) + line(700, 370, 700, 390, 'sp', { sw: 3 }) +
          cp(420, 408, 'min', { s: 13, m: 1 }) + cp(700, 408, 'max', { a: 'middle', s: 13, m: 1 }) +
          dot(800, 380, 7, 'sp', 0.4) + t(800, 362, '140', { a: 'middle', s: 15, m: 1, c: 'd' }) + arr(790, 380, 708, 380, 'sp', { sw: 2, dash: 1 }) + dot(700, 380, 7, 'sp') +
          t(718, 360, '100', { s: 15, m: 1, c: 'sp', w: 700 }) + cp(420, 350, 'out of range: fix the value', { s: 15, c: 'p' }) +
          tty(420, 424, 470, 56, [[['LOG  ', 'a'], ['value out of range, fixed', 'p']]], { s: 14 })) +
        frag(2, arr(BX + 50, YS[2] - 4, BX + 50, YS[1] + 70, 'r', { sw: 3 }) + pill(BX - 26, YS[2] - 44, 'error', 'r', { s: 13, h: 24 })) +
        frag(3, check(BX + BW + 22, YS[1] + 38, 'g', 22) + t(BX + BW + 40, YS[1] + 36, 'handle it', { s: 15, c: 'g', w: 700 }) +
          arr(BX + 50, YS[1] - 4, BX + 50, YS[0] + 70, 'r', { sw: 3, dash: 1 }) + t(BX + 62, YS[1] - 18, 'or pass it up', { s: 14, c: 'r', w: 700 })) +
        frag(4, note(440, 130, 500, 50, 'not worth checking  ⇒  not worth returning', 'a', { s: 18 })) +
        frag(5, t(440, 220, 'A code used only in testing is fine,', { s: 16, c: 'p' }) + t(440, 242, 'if a comment says so: e.g. only for assert().', { s: 16, c: 'p' }));
    } });

  const BK = ['#define BKPT() __asm__("BKPT")', '// or, on other processors:', '#define BKPT() __asm__("bkpt #0")', '#define BKPT() __asm__("break")'];
  add({ s: 7, ti: 'Ways to assert', b: '6.8',
    tech: 'Left: an assert(x) card fans out (step 1) to four outputs, each an icon and label: a debugger console line, a log line, a red stop sign BKPT, an LED on a copper pin lighting red. Step 2: a gold clock by the log, "printing takes time"; "almost free" in green by the LED; caption "keep error output separable". Step 3, right: the BKPT macro card (straight quotes), the two alternatives faded, titled "a programmatic breakpoint". Step 4: what it does with a debugger attached.',
    mo: ['assert(x).', 'Four things it can do.', 'Printing takes time; an LED is almost free.', 'A breakpoint compiled into the code.', 'It stops the processor, and costs no hardware breakpoint.'],
    vo: "assert may not exist on your system, but it's easy to write. When the check fails, it can do any of four things. {s1} Print to the debugger console. Write a log line. Stop at a breakpoint. Or toggle an I/O line, and light an LED. {s2} Printing takes time and changes your timing; an LED costs almost nothing. Keep error output you can separate out. {s3} The breakpoint can be compiled into the code: a macro around one assembly instruction, spelled differently on different processors. {s4} With a debugger attached, the processor stops right there, and it doesn't use up one of the few hardware breakpoints.",
    why: 'assert() on a small target, and the programmatic breakpoint.',
    svg: () => {
      const OX = 240, YS = [128, 208, 288, 368];
      const oct = (x, y, r) => pl(Array.from({ length: 8 }, (_, k) => [x + r * Math.cos(rad(22.5 + k * 45)), y + r * Math.sin(rad(22.5 + k * 45))]), 'r', { fill: 'r', fo: 0.3, sw: 2.5 });
      return hd('Ways to assert') +
        cc(40, 228, ['assert(x);'], { s: 18, gut: 'a' }) +
        frag(1, YS.map(y => arr(184, 250, OX - 6, y, 'd', { sw: 1.5 })).join('') +
          tty(OX, YS[0] - 22, 150, 44, [[['assert: x', 'r']]], { s: 13 }) + t(OX + 166, YS[0] + 6, 'debugger console', { s: 16 }) +
          box(OX, YS[1] - 20, 150, 40, 'ex', { fo: 0.12, rx: 6 }) + [0, 1].map(k => line(OX + 14, YS[1] - 6 + k * 12, OX + 120 - k * 30, YS[1] - 6 + k * 12, 'ex', { sw: 2.5 })).join('') + t(OX + 166, YS[1] + 6, 'a log line', { s: 16 }) +
          oct(OX + 26, YS[2], 22) + t(OX + 26, YS[2] + 5, 'BKPT', { a: 'middle', s: 13, m: 1, c: 'i', w: 700 }) + t(OX + 166, YS[2] + 6, 'stop at a breakpoint', { s: 16 }) +
          wire([[OX, YS[3]], [OX + 40, YS[3]]]) + led(OX + 80, YS[3], { on: 1, c: 'r' }) + t(OX + 166, YS[3] + 6, 'an LED on an I/O pin', { s: 16 })) +
        frag(2, clock(OX + 360, YS[1], 16) + t(OX + 384, YS[1] + 6, 'printing takes time', { s: 15, c: 'a', w: 700 }) +
          t(OX + 166, YS[3] + 30, 'almost free', { s: 15, c: 'g', w: 700 }) +
          t(40, 450, 'Printing changes the timing: keep error output separable.', { s: 17, c: 'p' })) +
        frag(3, cc(600, 300, BK, { s: 15, gut: 'a aa', dim: [2, 3], title: 'a programmatic breakpoint' })) +
        frag(4, t(40, 500, 'With a debugger attached, the processor stops right there,', { s: 17 }) + t(40, 524, 'and it uses none of the few hardware breakpoints.', { s: 17 }));
    } });

  /* ============ S8 · Error codes, one flow ============ */
  const EC = ['typedef enum {', '+1    NO_ERROR = 0,', '+1    ERROR_UNKNOWN,', '+2    PARAMETER_BAD,', '+2    INDEX_BAD,        // pointer out of range or null',
    '+3    UNINITIALIZED,    // variable or subsystem', '+3    CATASTROPHIC      // reset; in development: breakpoint', '+3} ErrorCode;'];
  add({ s: 8, ti: 'One set of error codes', b: '6.9',
    tech: 'Left: a teal header card titled errorCodes.h builds line by line (steps 1–3): NO_ERROR = 0, ERROR_UNKNOWN; PARAMETER_BAD, INDEX_BAD; UNINITIALIZED, CATASTROPHIC. A dim caption: one way to name them. Step 4, right: a long red name UART_FAILED_TO_INIT_SECOND_PARAM_TOO_HIGH, struck through, "too specific". Step 5: a PARAMETER_BAD pill with an arrow from a blue UART module box: "this tells you where to start looking"; takeaway strip.',
    mo: ['One header, one enumeration.', 'No error (always 0), unknown error.', 'Bad parameter, bad index.', 'Uninitialised, catastrophic.', 'Not too specific.', 'Generic, plus where: enough to start.'],
    vo: "Use one set of error codes across the whole codebase: one header, one enumeration. {s1} No error, which is always zero. Unknown error. {s2} A bad parameter. A bad index: a pointer out of range, or null. {s3} Something not yet initialised, a variable or a subsystem. And catastrophic failure, which might reset the processor, or in development, hit a breakpoint. {s4} Keep it small and generic: not a code saying the UART failed to start because its second parameter was too high. {s5} A bad parameter from the UART module already tells you where to start. The code says a bug exists; debugging finds the rest.",
    why: 'Few, generic error codes, shared by the whole codebase.',
    svg: () => hd('One set of error codes') +
      cc(40, 112, EC, { s: 15, gut: 'iiiiiiii', bc: 'pf', title: 'errorCodes.h', tm: 1, tc: 'pf' }) + cp(40, 340, 'one way to name them: few, and generic', { s: 14 }) +
      frag(4, t(610, 150, 'UART_FAILED_TO_INIT_SECOND_PARAM_TOO_HIGH', { s: 14, m: 1, c: 'r', w: 700 }) + line(606, 145, 958, 145, 'r', { sw: 2.5 }) +
        cross(622, 186, 'r', 22) + t(642, 184, 'too specific', { s: 16, c: 'r', w: 700 })) +
      frag(5, mod(610, 236, 130, 64, 'UART', { c: 'app', sub: 'uart.c' }) + arr(744, 268, 788, 268, 'sp', { sw: 2 }) + pill(792, 253, 'PARAMETER_BAD', 'sp', { s: 14, m: 1 }) +
        t(610, 340, 'generic, and from the UART:', { s: 16, c: 'p' }) + t(610, 362, 'this tells you where to start looking', { s: 16, c: 'p', w: 700 }) +
        banner('The code says a bug exists, and roughly where. Debugging finds the rest.', { y: 470, label: 'Takeaway', tx: 140 })) });

  const FLOW = ['error = FunctionSay();', 'if (error == NO_ERROR) {', '    error = FunctionHello();', '}', 'if (error == NO_ERROR) {', '    error = FunctionWorld();', '}', 'if (error != NO_ERROR) {', '    /* handle error state */', '}', 'return error;'];
  const FX_ = 130, FY_ = 80, FS = 15;
  const tok = (i, c) => C_(FX_ - 30, cc.ly(FY_, i, FS), 11, c, 0.5, { sw: 2.5 });
  add({ s: 8, ti: 'Let the error flow through', b: '6.9',
    tech: 'Left: the flow code on a blue card. A green token labelled error walks down the left of the card, one step per call: FunctionSay() (line 0), FunctionHello() (line 2), FunctionWorld() (line 5), each line lit green, and at the right each call\'s result: NO_ERROR. Step 4: the handle block stays dark (dim "skipped"); return error; returns NO_ERROR. A note at the right of the top: not nested if / else.',
    mo: ['The error-checking flow.', 'FunctionSay(): NO_ERROR.', 'FunctionHello() runs: NO_ERROR.', 'FunctionWorld() runs: NO_ERROR.', 'One check at the end; return NO_ERROR.'],
    vo: "Errors help no one unless they're handled, and handling each one separately gets tedious. So instead of nesting if and else, let the error flow through the function. {s1} Call the first function, and keep its error. {s2} Run the next call only if the error is still no error. {s3} And the next. {s4} At the end, check once, and return the error. The good path reads straight down, with the error carried along, almost invisible.",
    why: 'The error-checking flow: one variable, one check at the end.',
    svg: () => {
      const res_ = (i, s, c) => t(480, cc.ly(FY_, i, FS) + 5, s, { s: 15, m: 1, c, w: 700 });
      const step = (f, i, last) => { const s = tok(i, 'g') + t(FX_ - 30, cc.ly(FY_, i, FS) - 16, 'error', { a: 'middle', s: 13, c: 'g', w: 700 }); return last ? frag(f, s) : frag(f, fragOut(f + 1, s)); };
      return hd('Let the error flow through') +
        cc(FX_, FY_, FLOW, { s: FS, gut: 'aaaaaaaaaaa' }) +
        t(40, 486, 'Each call runs only while error is still NO_ERROR. No nested if / else.', { s: 16, c: 'd' }) +
        frag(1, cc(FX_, FY_, FLOW, { s: FS, only: 'hl', hl: [0], hc: 'g' }) + res_(0, '→ NO_ERROR', 'g')) +
        frag(2, cc(FX_, FY_, FLOW, { s: FS, only: 'hl', hl: [2], hc: 'g' }) + res_(2, '→ NO_ERROR', 'g')) +
        frag(3, cc(FX_, FY_, FLOW, { s: FS, only: 'hl', hl: [5], hc: 'g' }) + res_(5, '→ NO_ERROR', 'g')) +
        step(1, 0) + step(2, 2) + step(3, 5) + step(4, 10, 1) +
        frag(4, res_(8, 'skipped', 'd') + cc(FX_, FY_, FLOW, { s: FS, only: 'hl', hl: [10], hc: 'g' }) + res_(10, 'returns NO_ERROR', 'g') +
          t(40, 400, 'The good path reads straight down.', { s: 20, w: 800 }) + t(40, 428, 'The error is carried along, almost invisible: one check at the end.', { s: 17, c: 'p' }));
    } });

  add({ s: 8, ti: 'Pause: FunctionHello fails', b: '6.9',
    tech: 'The same card. Opening: FunctionSay() lit green with NO_ERROR; FunctionHello() lit, its result a red chip PARAMETER_BAD; the token red beside it. The question under the card. Step 1: ring. Step 2: at the second if, a dashed red path skips FunctionWorld(), which greys out with ✗ not called. Step 3: the != NO_ERROR block lights red ("handled"); return error; returns PARAMETER_BAD in red; the takeaway line. ' + PAUSE,
    mo: ['FunctionHello returns PARAMETER_BAD. Does FunctionWorld run? What comes back?', 'Pause: the ring counts down.', 'FunctionWorld is skipped.', 'The error is handled; the function returns PARAMETER_BAD.'],
    vo: "Now say FunctionHello fails, with PARAMETER_BAD. Does FunctionWorld run? And what does the function return? {s1} <gap 4> {s2} FunctionWorld never runs: the error isn't no error any more, so its if is false. {s3} The last check is true, so the error is handled, and the function returns PARAMETER_BAD. The first failure skips everything after it, and its code is the one that comes out. One check at the end, not one per call.",
    why: 'Pause beat 3: what the flow does when the middle call fails.',
    svg: () => {
      const res_ = (i, s, c) => t(480, cc.ly(FY_, i, FS) + 5, s, { s: 15, m: 1, c, w: 700 });
      const y5 = cc.ly(FY_, 5, FS);
      return hd('When the middle call fails') +
        cc(FX_, FY_, FLOW, { s: FS, gut: 'aaaaaaaaaaa' }) +
        cc(FX_, FY_, FLOW, { s: FS, only: 'hl', hl: [0], hc: 'g' }) + res_(0, '→ NO_ERROR', 'g') +
        cc(FX_, FY_, FLOW, { s: FS, only: 'hl', hl: [2], hc: 'r' }) + pill(480, cc.ly(FY_, 2, FS) - 14, '→ PARAMETER_BAD', 'r', { s: 14, m: 1, h: 28 }) +
        fragOut(2, tok(2, 'r')) +
        fragOut(2, t(40, 436, 'FunctionHello fails with PARAMETER_BAD.', { s: 20, w: 800 }) + t(40, 466, 'Does FunctionWorld run? What does the function return?', { s: 20, w: 800, c: 'a' })) + ringAt(1) +
        frag(2, PA(`M${FX_ - 30} ${cc.ly(FY_, 2, FS) + 12} V${cc.ly(FY_, 4, FS)} Q${FX_ - 62} ${y5} ${FX_ - 30} ${cc.ly(FY_, 7, FS) - 4}`, 'r', { sw: 2.5, dash: 1 }) +
          rect(FX_ + 6, y5 - 11, 300, 22, BG, 0.65) + cross(500, y5 + 7, 'r', 20) + t(518, y5 + 5, 'not called', { s: 15, c: 'r', w: 700 })) +
        frag(3, tok(7, 'r') + cc(FX_, FY_, FLOW, { s: FS, only: 'hl', hl: [7, 8, 9], hc: 'r' }) + res_(8, 'handled', 'r') +
          cc(FX_, FY_, FLOW, { s: FS, only: 'hl', hl: [10], hc: 'r' }) + res_(10, 'returns PARAMETER_BAD', 'r') +
          box(24, 420, 952, 70, 'r', { fo: 0.06 }) + t(44, 448, 'The first failure skips everything after it, and its code comes out.', { s: 18, w: 700 }) +
          t(44, 474, 'One check at the end, not one per call.', { s: 16, c: 'p' }));
    } });

  /* ============ S9 · Errors that hide ============ */
  add({ s: 9, ti: 'An error library', b: '6.10',
    tech: 'Left: a teal library box with four drawers: ErrorSet, ErrorGet, ErrorPrint, ErrorClear. Middle: a blue card of three ErrorSet(&globalErrorCode, Function…()); calls, one per step. Right: a lilac slot globalErrorCode: step 1 NO_ERROR (green) lands; step 2 PARAMETER_BAD (red) lands; step 3 a green NO_ERROR bounces off, ✗: a success never erases an earlier failure. Step 4: ErrorPrint changes costume: a serial log in development → shipped: one copper pin toggling (gold wave). Step 5: grey strip: standard C does the same with fopen, NULL and errno; perror / strerror; clear it.',
    mo: ['An error library: four functions.', 'ErrorSet: a success lands.', 'A failure lands.', 'A later success bounces off.', 'Keep it in the product; shrink what it prints.', 'Standard C: errno.'],
    vo: "An error library makes this easier: set, get, print, and clear. {s1} Wrap each call in ErrorSet, with the address of one global error code. The first call succeeds. {s2} The second fails, and its error lands. {s3} The third succeeds, but a success never overwrites an earlier failure. So run several calls, and check once. {s4} Keep the mechanism in the product, and just shrink what it prints: a serial log in development, maybe one toggling pin once it ships. {s5} Standard C works the same way: fopen returns NULL and puts a code in errno, and perror or strerror turns it into text. If you don't clear errno, you may read an old error.",
    why: 'The flow, packaged: set errors once, check once, keep it in the product.',
    svg: () => {
      const SX_ = 720, SY_ = 226;
      const slot = (f, l, c, last) => { const s = t(SX_ + 115, SY_ + 28, l, { a: 'middle', s: 15, m: 1, c, w: 700 }); return last ? frag(f, s) : frag(f, fragOut(f + 1, s)); };
      return hd('An error library') +
        box(40, 100, 250, 214, 'pf', { fo: 0.05, rx: 10 }) + t(56, 126, 'error library', { s: 15, c: 'pf', w: 700 }) +
        ['ErrorSet', 'ErrorGet', 'ErrorPrint', 'ErrorClear'].map((n, k) => box(56, 140 + k * 42, 218, 34, 'pf', { fo: 0.16, rx: 6, l: n, ls: 15, lm: 1 })).join('') +
        cc(320, 120, ['+1ErrorSet(&globalErrorCode, FunctionA());', '+2ErrorSet(&globalErrorCode, FunctionB());', '+3ErrorSet(&globalErrorCode, FunctionC());'], { s: 14, gut: 'aaa' }) +
        t(SX_, SY_ - 10, 'globalErrorCode', { s: 14, m: 1, c: 'sp', w: 700 }) + box(SX_, SY_, 230, 44, 'sp', { fo: 0.1, rx: 8 }) +
        slot(1, 'NO_ERROR', 'g') + slot(2, 'PARAMETER_BAD', 'r', 1) +
        frag(1, arr(700, cc.ly(120, 0, 14), SX_ + 40, SY_ - 26, 'g', { sw: 1.8, h: 8 })) +
        frag(2, arr(700, cc.ly(120, 1, 14), SX_ + 115, SY_ - 26, 'r', { sw: 2.2, h: 9 })) +
        frag(3, pill(SX_ + 60, SY_ + 58, 'NO_ERROR', 'g', { s: 13, m: 1, h: 26 }) + arcArrow(SX_ + 200, SY_ + 60, 18, 90, 270, 'g', { sw: 2, h: 8 }) + cross(SX_ + 40, SY_ + 78, 'r', 20) +
          t(SX_, SY_ + 112, 'a success never erases', { s: 14, c: 'p' }) + t(SX_, SY_ + 130, 'an earlier failure', { s: 14, c: 'p' })) +
        frag(4, t(40, 352, 'ErrorPrint', { s: 15, m: 1, c: 'pf', w: 700 }) + t(40, 374, 'in the product', { s: 14, c: 'd' }) +
          tty(180, 334, 300, 82, [[['ERR ', 'r'], ['PARAMETER_BAD in …', 'p']], [['ERR ', 'r'], ['…', 'p']]], { s: 13, title: 'development: a serial log' }) +
          arr(492, 376, 540, 376, 'd') + t(552, 352, 'shipped: one pin', { s: 14, c: 'd' }) +
          wire([[552, 390], [600, 390]]) + wave(606, 366, 150, 28, '0110011010', { sw: 2 })) +
        frag(5, box(24, 444, 952, 70, 'd', { fo: 0.06 }) + t(44, 472, 'Standard C does the same: fopen returns NULL and puts a code in errno; perror and strerror give text.', { s: 15, c: 'p' }) +
          t(44, 496, 'Clear it first, or you may be reading an old error.', { s: 15, c: 'p' }));
    } });

  add({ s: 9, ti: 'The bug that hides', b: '6.10',
    tech: 'Left: a scope with two traces, event A and event B; their overlap is the bug (red shading, "the bug: they overlap"). Step 1: a printf is added: B shifts later and the overlap is gone. Step 2: the printf removed: B back, the red overlap back. Caption: your tool changed the timing, and the bug moved. Right, step 3: a ring of eight lilac byte cells (a RAM buffer); rose markers ASSERT / ErrorSet drop one-byte codes 1–8 into it. Step 4: 9, 10, 11 land on the slots that held 1, 2, 3 (gold); the ring holds events 4–11; the write position points at the slot holding 4. Caption: 4–16 bytes of RAM; read it out after the time-critical part.',
    mo: ['Two events overlap: the bug.', 'Add a printf: the bug is gone.', 'Remove it: the bug is back.', 'Record in RAM instead: events 1–8.', '9, 10, 11 overwrite the oldest: 4–11 kept.'],
    vo: "Some bugs hide from you. Here, two events overlap, and that's the bug. {s1} Add a printf to find it. The printf takes time, the second event moves, and the overlap is gone. {s2} Take it out, and the bug is back. Your tool changed the timing, and the bug moved. {s3} So record, don't print. Keep four to sixteen bytes of RAM, and at interesting points, like an assert or an ErrorSet, write a one-byte code. That barely moves the timing. {s4} Make it circular to keep the last few events. After eleven, these eight slots hold four through eleven, and the next lands on four. Read it out after the time-critical code.",
    why: 'Printing moves timing bugs; a RAM record doesn\'t.',
    svg: () => {
      const X = 40, Y = 104, W = 440, H = 210;
      const A = [[0, 0], [0.2, 1], [0.52, 0]], B0 = [[0, 0], [0.44, 1], [0.76, 0]], B1 = [[0, 0], [0.62, 1], [0.94, 0]];
      const wa = (spec, c) => wave(X + 70, Y + 34, W - 90, 50, spec, { c }), wb = (spec, c) => wave(X + 70, Y + 130, W - 90, 50, spec, { c });
      const ov = rect(X + 70 + 0.44 * (W - 90), Y + 26, 0.08 * (W - 90), 162, 'r', 0.28);
      const CX = 740, CY = 250, R = 100;
      const pos = k => [CX + R * Math.sin(rad(k * 45)), CY - R * Math.cos(rad(k * 45))];
      const cell = (k, v, c = 'sp', o = {}) => { const [x, y] = pos(k); return (o.opaque ? rect(x - 23, y - 17, 46, 34, BG, 1, { rx: 6 }) : '') + box(x - 23, y - 17, 46, 34, c, { fo: o.fo != null ? o.fo : 0.15, rx: 6, sw: 1.6 }) + (v ? t(x, y + 6, String(v), { a: 'middle', s: 16, m: 1, c: c === 'sp' ? 'i' : c, w: 700 }) : ''); };
      return hd('The bug that hides') +
        scope(X, Y, W, H, { ny: 6 }) + t(X + 12, Y + 64, 'A', { s: 15, m: 1, c: 'a', w: 700 }) + t(X + 12, Y + 160, 'B', { s: 15, m: 1, c: 'a', w: 700 }) + wa(A) +
        fragOut(1, wb(B0) + ov) + frag(1, fragOut(2, wb(B1) + t(X + W - 10, Y + 22, '+ printf', { a: 'end', s: 14, m: 1, c: 'a', w: 700 }))) + frag(2, wb(B0) + ov) +
        t(X, Y + H + 40, 'the bug: A and B overlap', { s: 15, c: 'r', w: 700 }) +
        frag(1, fragOut(2, t(X + 240, Y + H + 40, 'printf added: gone?', { s: 15, c: 'a', w: 700 }))) +
        frag(2, t(X + 240, Y + H + 40, 'printf removed: back', { s: 15, c: 'r', w: 700 }) +
          t(X, Y + H + 72, 'Your tool changed the timing,', { s: 18, w: 700 }) + t(X, Y + H + 96, 'and the bug moved.', { s: 18, w: 700 })) +
        Array.from({ length: 8 }, (_, k) => cell(k, '', 'sp', { fo: 0.04 })).join('') + t(CX, CY + 6, 'RAM: 8 bytes', { a: 'middle', s: 14, c: 'd' }) +
        frag(3, Array.from({ length: 8 }, (_, k) => cell(k, k + 1)).join('') +
          pill(534, 112, 'ASSERT', 'rd', { s: 13, m: 1, h: 26 }) + pill(534, 146, 'ErrorSet', 'rd', { s: 13, m: 1, h: 26 }) + arr(662, 140, 690, 156, 'rd', { sw: 2, h: 8 })) +
        frag(4, [0, 1, 2].map(k => cell(k, k + 9, 'a', { opaque: 1, fo: 0.2 })).join('') + arr(pos(3)[0] + 64, pos(3)[1], pos(3)[0] + 28, pos(3)[1], 'a', { sw: 2.5 }) +
          t(pos(3)[0] + 70, pos(3)[1] + 5, 'next', { s: 14, c: 'a', w: 700 }) +
          rect(CX - 56, CY - 14, 112, 28, BG, 1) + t(CX, CY + 6, 'holds 4–11', { a: 'middle', s: 15, c: 'sp', w: 700 }) +
          t(560, 404, '4–16 bytes of RAM, written at interesting points:', { s: 15, c: 'p' }) + t(560, 426, 'keeps the last few events. Read it out', { s: 15, c: 'p' }) +
          t(560, 448, 'after the time-critical part.', { s: 15, c: 'p' }));
    } });

  add({ s: 9, ti: 'Test points', b: '6.10',
    tech: 'Left: the board outline with the slate microcontroller. Step 1: three spare pins wired to a small header on the board\'s edge, labelled test points. Step 2: a scope probe from one test-point pin to a scope at the right; a gold pulse: high when the code enters a routine, low when it leaves. Step 3: the pulse width marked "time spent". Step 4: three uses as pills, and "the best hardware engineers ask how many you need".',
    mo: ['The board.', 'Spare pins on a header: test points.', 'A probe: high on entry, low on exit.', 'The width is the time spent.', 'What they\'re for.'],
    vo: "If you have any say in the board design, ask for test points. {s1} A few spare processor pins, brought out to a header you can reach. {s2} Clip a scope probe on. Set the pin high when the code enters a routine, and low when it leaves. {s3} The pulse width is the time spent inside, measured without the delay a print would add. {s4} Test points help debug timing, show status during testing, and profile where the cycles go. The best hardware engineers ask how many you need.",
    why: 'A spare pin and a scope beat a print statement for timing bugs.',
    svg: () => {
      const MOt = { pins: { r: ['', '', ''], l: 3 }, sub: 'microcontroller' }, MXt = 90, MYt = 180;
      const HX = 400, HY = 196;
      const sx = 560, sy = 130, sw_ = 380, sh = 200;
      const wx = sx + 30, ww = sw_ - 60;
      return hd('Test points') +
        box(40, 112, 440, 320, 's', { fo: 0.03, rx: 14, dash: 1, sw: 1.5 }) + t(56, 420, 'the board', { s: 14, c: 'd' }) + mcu(MXt, MYt, MOt) +
        frag(1, [0, 1, 2].map(k => { const [x, y] = mcu.pin(MXt, MYt, MOt, 'r', k); return wire([[x, y], [x + 40, y], [x + 40, HY + 20 + k * 30], [HX, HY + 20 + k * 30]]) + dot(HX + 14, HY + 20 + k * 30, 6, 'cu'); }).join('') +
          box(HX - 4, HY, 36, 100, 's', { fo: 0.15, rx: 5 }) + t(HX + 14, HY + 124, 'test points', { a: 'middle', s: 15, c: 'cu', w: 700 })) +
        frag(2, PA(`M${HX + 20} ${HY + 20} C${HX + 90} ${HY - 40} ${sx - 70} ${sy + 40} ${sx - 8} ${sy + 70}`, 'a', { sw: 2 }) + dot(HX + 14, HY + 20, 7, 'a') +
          scope(sx, sy, sw_, sh, { ny: 6, ch: 'test point' }) + wave(wx, sy + 60, ww, 90, [[0, 0], [0.25, 1], [0.7, 0]], { c: 'a' }) +
          t(wx + 0.25 * ww - 6, sy + sh + 30, 'enter: high', { a: 'end', s: 14, c: 'a' }) + t(wx + 0.7 * ww + 6, sy + sh + 30, 'leave: low', { s: 14, c: 'a' })) +
        frag(3, arr(wx + 0.25 * ww + 4, sy + 110, wx + 0.7 * ww - 4, sy + 110, 'p', { sw: 2, h: 9 }) + arr(wx + 0.7 * ww - 4, sy + 110, wx + 0.25 * ww + 4, sy + 110, 'p', { sw: 2, h: 9 }) +
          t(wx + 0.475 * ww, sy + 132, 'time spent', { a: 'middle', s: 16, c: 'i', w: 700 })) +
        frag(4, pill(40, 456, 'timing problems', 'a', { s: 15 }) + pill(204, 456, 'status during testing', 'a', { s: 15 }) + pill(418, 456, 'profiling cycles', 'a', { s: 15 }) +
          t(40, 526, 'The best hardware engineers ask how many you need.', { s: 18, w: 700 }));
    } });

  /* ============ S10 · Outro ============ */
  add({ s: 10, ti: 'Recap, and a question', b: '6.11',
    tech: 'Four recap rows build, each with a colour bar, a bold title and a line: green Three kinds of tests; lilac For memory; teal Tests on command; red Errors. Step 5: a gold-edged card with the closing question, no countdown. Step 6: a dark end band: "Build the tests in once. Then ask for them." and "Purpose-Built · video 6 of 11".',
    mo: ['Tests on command.', 'Three kinds of tests.', 'For memory.', 'On command.', 'Errors.', 'A question worth answering.', 'Purpose-Built · video 6 of 11.'],
    vo: "So, tests on command. {s1} Three kinds of tests: a quick power-on self-test that changes nothing, unit tests before release, left in behind a hidden door, and bring-up tests you can throw away. {s2} For memory: read the original, write a formula, verify, write the original back, verify again. {s3} Run them on command, from a table of names, function pointers and help strings; the invoker never knows what a command does. {s4} And for errors: degrade or stop per subsystem, a few generic codes, one check at the end of a flow, and timing clues recorded in RAM or on a test point, not printed. {s5} A question worth being ready for. Tell me about a project that went well, then one that didn't. What happened, and how did you work through it? It's really about whether you can say why it failed: requirements, risk, communication, not just who to blame. Every project has something that went wrong, and noticing it is part of the job. {s6} Build the tests in once, then ask for them.",
    why: 'The video in four lines, and a question to carry away.',
    svg: () => {
      const R = (f, y, c, title, body) => frag(f, rect(40, y - 22, 10, 50, c, 0.9, { rx: 2 }) + t(66, y - 1, title, { s: 20, w: 700 }) + t(66, y + 22, body, { s: 15, c: 'p' }));
      return hd('Tests on command') +
        R(1, 104, 'g', 'Three kinds of tests', 'POST at every boot: quick, changes nothing · unit tests before release, left in · bring-up tests: throw away') +
        R(2, 172, 'sp', 'For memory', 'read the original → write a formula → verify → write the original back → verify again') +
        R(3, 240, 'pf', 'Tests on command', 'a table of name, function pointer and help string; the invoker never knows what a command does') +
        R(4, 308, 'r', 'Errors', 'degrade or stop, per subsystem · few generic codes · check once at the end · record timing clues, don’t print') +
        frag(5, box(40, 352, 920, 92, 'a', { fo: 0.07, rx: 12 }) + t(64, 386, '“Tell me about a project that went well. Then one that didn’t:', { s: 20, w: 700 }) +
          t(64, 416, 'what happened, and how did you work through it?”', { s: 20, w: 700 }) + t(940, 436, 'requirements · risk · communication', { a: 'end', s: 13, c: 'a' })) +
        frag(6, rect(0, 462, 1000, 100.5, BG, 0.97) + t(500, 502, 'Build the tests in once. Then ask for them.', { a: 'middle', s: 22, w: 700 }) +
          t(500, 534, 'Purpose-Built · video 6 of 11', { a: 'middle', s: 15, c: 'd' }));
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
