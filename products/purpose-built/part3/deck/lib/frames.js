/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 3)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from.
   Code: the source's own C (and its one C++ listing), read line by line and never compiled or run, with the outline's
   corrections: struct sLogStruct { … }; as a tag, the missing ';' on LogSetOutputLevel and LogVersion, nullptr in both
   places and a body for Singleton(), no stray space in logData->outputLevel. The level order eDebug … eNoLogging and the
   subsystem names are the video's own (outline §3.5). The version is shown as its three fields only (outline §10). */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, ring, check, cross, spark, cc, tty, panel, note, banner, cells, sw, chip, verdict,
    mcu, ic, wire, led, gnd, scope, wave, analog, mod, layers, person, cloud, sensor, col, n1, R_, C_, PA } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Modules and init', fam: 'pf' },
    { id: 'S2', name: 'A logging module', fam: 'a' },
    { id: 'S3', name: 'The interface', fam: 'pf' },
    { id: 'S4', name: 'Versions', fam: 'sp' },
    { id: 'S5', name: 'State, and hiding it', fam: 'ex' },
    { id: 'S6', name: 'One instance, a back door', fam: 'cu' },
    { id: 'S7', name: 'Model, view, controller', fam: 'ex' },
    { id: 'S8', name: 'The sandbox', fam: 'ok' },
    { id: 'S9', name: 'Back to the sketches', fam: 'hw' },
    { id: 'S10', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  // d defaults to an estimate from the narration: ~14.5 spoken characters a second, plus lead-in and the gaps' seconds
  const add = f => {
    if (!f.d) {
      const words = f.vo.replace(/\{s\d+\}\s*/g, '').replace(/<gap [\d.]+>\s*/g, '');
      const gaps = [...f.vo.matchAll(/<gap ([\d.]+)>/g)].reduce((a, m) => a + +m[1], 0);
      f.d = Math.round(words.length / 14.5 + 2.5 + gaps);
    }
    F.push(f);
  };

  /* ---------------- local helpers ---------------- */
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const sub = (s, y = 82) => t(40, y, s, { s: 16, c: 'd' });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const ringAt = f => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const DARK = '#111318';
  const cover = (x, y, w, h) => R_(x, y, w, h, DARK, 1, { sw: 0, rx: 6 });
  const titleCard = () => R_(0, 196, 1000, 160, DARK, 0.96, { sw: 0, rx: 0 }) + t(500, 282, 'One Interface, Any Pipe', { a: 'middle', s: 58, w: 800 }) +
    t(500, 324, 'Purpose-Built · video 3 of 11', { a: 'middle', s: 18, c: 'd' });
  // a document icon (36 × 46, top-left x, y) with an optional label to its right
  const fileIc = (x, y, c = 'p', l, o = {}) => PA(`M ${x} ${y} h 26 l 10 10 v 36 h -36 Z`, c, { fill: c, fo: 0.12, sw: 2 }) + PA(`M ${x + 26} ${y} v 10 h 10`, c, { sw: 2 }) +
    [0, 1, 2].map(k => line(x + 7, y + 20 + k * 8, x + 29, y + 20 + k * 8, c, { sw: 1.5, op: 0.6 })).join('') +
    (l ? t(x + 46, y + (o.ly || 20), l, { s: o.s || 14, c: o.lc || 'p', w: 600, lh: 1.2 }) : '');
  // a laptop about its centre
  const laptop = (x, y, o = {}) => R_(x - 48, y - 40, 96, 60, 's', 0.12, { rx: 5 }) + R_(x - 40, y - 33, 80, 46, '#0a0c10', 1, { sw: 0, rx: 2 }) +
    PA(`M ${x - 60} ${y + 26} h 120 l -8 10 h -104 Z`, 's', { fill: 's', fo: 0.25, sw: 2 }) + (o.txt ? t(x - 34, y - 12, o.txt, { s: 13, m: 1, c: 'g' }) : '') +
    (o.l ? t(x, y + 58, o.l, { a: 'middle', s: 13, c: 'd', w: 600 }) : '');
  // a clipboard (a test harness) about its centre
  const clipboard = (x, y, o = {}) => R_(x - 28, y - 34, 56, 70, 'p', 0.1, { rx: 6 }) + R_(x - 13, y - 41, 26, 13, 'p', 0.45, { rx: 3 }) +
    [0, 1, 2].map(k => check(x - 14, y - 7 + k * 17, 'g', 13) + line(x - 5, y - 11 + k * 17, x + 17, y - 11 + k * 17, 'p', { sw: 2, op: 0.7 })).join('') +
    (o.l ? t(x, y + 60, o.l, { a: 'middle', s: 14, c: 'd', w: 600 }) : '');
  // a clock (gold) about its centre
  const clock = (x, y, r = 15) => C_(x, y, r, 'a', 0.12, { sw: 2.2 }) + line(x, y, x, y - r * 0.62, 'a', { sw: 2 }) + line(x, y, x + r * 0.5, y + 2, 'a', { sw: 2 });
  // the log levels, chattiest first (the video's own names; eNoLogging is the source's)
  const LV = ['eDebug', 'eInfo', 'eWarning', 'eError', 'eCritical', 'eNoLogging'];
  const lvY = (y, gap, i) => y + (5 - i) * gap;
  // a ladder of the levels, eNoLogging on top; o.mark: the threshold rung (gold), rungs below it dimmed
  // (the spine runs only between the rungs, so it never shows through a level's name)
  const ladder = (x, y, w, gap, o = {}) => [0, 1, 2, 3, 4].map(k => line(x + w / 2, y + k * gap + 14, x + w / 2, y + (k + 1) * gap - 14, 'k', { sw: 3 })).join('') + LV.map((nm, i) => {
    const ry = lvY(y, gap, i), c = i === 5 ? 'd' : i === 4 ? 'r' : 'p', dim = o.mark != null && i < o.mark;
    return box(x, ry - 14, w, 28, c, { fo: i === 5 ? 0.06 : 0.12, rx: 6, l: nm, ls: 13, lm: 1, op: dim ? 0.38 : 1, sw: 1.6 }) +
      (o.mark === i ? box(x - 4, ry - 18, w + 8, 36, 'a', { fo: 0, rx: 8, sw: 2.6 }) + t(x - 12, ry + 5, '▸', { a: 'end', s: 16, c: 'a', w: 800 }) : '');
  }).join('');
  // a pair of opposite arrows a → b and b → a, offset either side of the line between them
  const parr = (x1, y1, x2, y2, off, c1, c2, o = {}) => {
    const L = Math.hypot(x2 - x1, y2 - y1), px = -(y2 - y1) / L * off, py = (x2 - x1) / L * off;
    return arr(x1 + px, y1 + py, x2 + px, y2 + py, c1, { sw: o.sw || 2.2, h: o.h || 10 }) + arr(x2 - px, y2 - py, x1 - px, y1 - py, c2, { sw: o.sw || 2.2, h: o.h || 10 });
  };
  // a conference phone about its centre
  const confPhone = (x, y) => PA(`M ${x - 110} ${y + 46} L ${x - 40} ${y - 52} L ${x + 40} ${y - 52} L ${x + 110} ${y + 46} Q ${x} ${y + 64} ${x - 110} ${y + 46} Z`, 's', { fill: 's', fo: 0.16, sw: 2.5 }) +
    R_(x - 30, y - 40, 60, 20, 'p', 0.2, { rx: 3, sw: 1.5 }) + [-2, -1, 0, 1, 2].map(k => C_(x + k * 14, y - 2, 3, 's', 0.8, { sw: 0 })).join('') +
    [-1, 0, 1].map(k => C_(x + k * 34, y + 30, 8, 's', 0.3, { sw: 1.8 })).join('');

  /* ============ S0 · Cold open ============ */
  // Morse "SOS" on one pin: dot 1 slot, dash 3, gap 1, letter gap 3
  const SOS = '00' + '10101' + '000' + '11101110111' + '000' + '10101' + '00';
  add({ s: 0, ti: 'One LED, in Morse code', b: '3.1',
    tech: 'Top: the board: a slate microcontroller (pins P1.0–P1.2), P1.0 → 330 Ω → an LED → ground, wired in copper. Step 1: the LED lights (gold) and a scope under the board shows P1.0 blinking S-O-S: dots and dashes in gold. Step 2: the dots and dashes resolve into letters under the trace, S O S, and a "no joke" tag. Step 3: a line at the foot: most of the time you get to write text to some interface.',
    mo: ['The board: one LED on one pin.', 'The pin blinks: dots and dashes.', 'They spell S O S.', 'Usually you get text, to some interface.'],
    vo: "Sometimes the only debug output a system has is one pin, with an LED on it. {s1} So you blink your messages out in Morse code. Dot dot dot, dash dash dash, dot dot dot. {s2} S, O, S. No joke: this really happens. {s3} Most of the time you get more than that. You get to write text messages to some interface. But which interface it is changes over the life of a product.",
    why: 'A memorable, true worst case: the pipe for debug output can be very small.',
    svg: () => {
      const MO = { pins: { r: ['P1.0', 'P1.1', 'P1.2'] }, sub: 'microcontroller' }, MX = 60, MY = 84;
      const [px, py] = mcu.pin(MX, MY, MO, 'r', 0);
      const SX = 60, SY = 250, SW = 880, SH = 150, WX = 80, WW = 840, N = SOS.length, sl = WW / N;
      const runs = []; for (let i = 0; i < N;) { if (SOS[i] === '1') { let j = i; while (SOS[j] === '1') j++; runs.push([i, j]); i = j; } else i++; }
      const marks = runs.map(([a, b]) => { const cx = WX + (a + b) / 2 * sl; return b - a === 1 ? C_(cx, SY + 108, 4.5, 'a', 1, { sw: 0 }) : R_(cx - sl * 1.2, SY + 105, sl * 2.4, 6, 'a', 1, { sw: 0, rx: 3 }); }).join('');
      const letters = [[2, 7, 'S'], [10, 21, 'O'], [24, 29, 'S']].map(([a, b, L]) => t(WX + (a + b) / 2 * sl, SY + 140, L, { a: 'middle', s: 22, m: 1, c: 'a', w: 800 })).join('');
      return hd('Sometimes this is all you get') +
        mcu(MX, MY, MO) + wire([[px, py], [328, py]]) + D.res(360, py, { l: '330 Ω' }) + wire([[392, py], [438, py]]) +
        fragOut(1, led(470, py, { l: 'LED' })) + wire([[502, py], [560, py]]) + gnd(560, py) +
        t(620, 140, 'the only debug output:', { s: 17, c: 'p' }) + t(620, 164, 'one LED on one pin', { s: 17, w: 700 }) +
        frag(1, led(470, py, { l: 'LED', on: 1, c: 'a' }) + scope(SX, SY, SW, SH, { ch: 'P1.0' }) + wave(WX, SY + 34, WW, 50, SOS, { sw: 2.5 }) + marks) +
        frag(2, letters + pill(820, 196, 'no joke', 'a', { s: 15 })) +
        frag(3, t(500, 470, 'Most of the time you get to write text messages to some interface.', { a: 'middle', s: 19 }) +
          t(500, 502, 'Which interface changes over the life of a product.', { a: 'middle', s: 17, c: 'pf', w: 700 }));
    } });

  add({ s: 0, ti: 'One line, three pipes', b: '3.1',
    tech: 'Top: one blue code card, Log(eDisplay, eWarning, "frame late");, over a teal bar "logging interface". Steps 1–3: three slate destinations slide in under the bar, each with a gold arrow as the call reaches it: a UART with a copper cable to a laptop (dev kit), an LED (custom board), a RAM chip read by a JTAG probe (processor stopped). Step 4: the takeaway lines. Step 5: the title band: One Interface, Any Pipe · Purpose-Built · video 3 of 11.',
    mo: ['One line of code over a logging interface.', 'A serial port to a PC.', 'An LED on the custom board.', 'A RAM buffer, read over JTAG.', 'Same line, three pipes.', 'One Interface, Any Pipe · video 3 of 11.'],
    vo: "Here's one line of C. Log, for the display subsystem, a warning: frame late. {s1} On the development kit, that line goes out a spare serial port, to a computer. {s2} On the custom board, maybe all you have is an LED or two. {s3} Or the message lands in a buffer in RAM, and you read it over JTAG, with the processor stopped. {s4} The same line of code, three different pipes. The code that logs shouldn't care which one is underneath. {s5} That's this video: one interface, any pipe.",
    why: 'States the problem the logging interface solves, and names the video.',
    svg: () => {
      const CW = cc.size(['Log(eDisplay, eWarning, "frame late");'], 18).w, CX = 500 - CW / 2;
      return hd('The same line, wherever it goes') +
        cc(CX, 84, ['Log(eDisplay, eWarning, "frame late");'], { s: 18, gut: 'a' }) +
        box(200, 150, 600, 40, 'pf', { fo: 0.2, rx: 6, l: 'logging interface', ls: 16 }) +
        frag(1, arr(300, 192, 190, 250, 'a') + ic(70, 266, 90, 56, 'UART', { pins: { r: 2 }, ls: 15 }) + wire([[172, 283], [196, 283], [196, 296], [214, 296]]) +
          laptop(268, 296, { txt: 'frame late' }) + t(175, 384, 'a spare serial port, to a PC', { a: 'middle', s: 16, w: 600 }) + cap(175, 406, 'on the development kit', { a: 'middle', s: 14 })) +
        frag(2, arr(500, 192, 500, 250, 'a') + wire([[440, 296], [468, 296]]) + led(500, 296, { on: 1, c: 'a' }) + wire([[532, 296], [560, 296]]) + gnd(560, 296) +
          t(500, 384, 'an LED or two', { a: 'middle', s: 16, w: 600 }) + cap(500, 406, 'on the custom board', { a: 'middle', s: 14 })) +
        frag(3, arr(700, 192, 790, 250, 'a') + ic(700, 262, 110, 70, 'RAM', { pins: { r: 2, l: 2 }, ls: 16 }) + wire([[822, 286], [850, 286]]) +
          box(850, 270, 90, 34, 's', { fo: 0.2, rx: 6, l: 'JTAG', ls: 14, lm: 1 }) + t(825, 384, 'a buffer in RAM, read over JTAG', { a: 'middle', s: 16, w: 600 }) +
          cap(825, 406, 'with the processor stopped', { a: 'middle', s: 14 })) +
        frag(4, t(500, 466, 'Same line of code, three different pipes.', { a: 'middle', s: 22, w: 700 }) +
          t(500, 498, 'The code that logs shouldn’t care which one is underneath.', { a: 'middle', s: 17, c: 'pf' })) +
        frag(5, titleCard());
    } });

  /* ============ S1 · Modules and init ============ */
  const STACK = ['Application', 'pf|interface', 'ex|Display', 'pf|interface', 'ex|Flash', 'pf|open · close · read · write · ioctl', 'ex|SPI driver'];
  const hwRow = (y, f) => [['SPI peripheral', 40], ['flash chip', 197], ['display', 354]].map(([l, x]) =>
    [0, 1, 2, 3].map(k => R_(x + 30 + k * 26, y - 9, 6, 9, 'cu', 0.9, { sw: 0, rx: 1 })).join('') + box(x, y, 136, 46, 's', { fo: 0.14, rx: 6, l, ls: 15, lc: 'p' })).join('');
  add({ s: 1, ti: 'Refresher: boxes, doors, one shape', b: '3.2',
    tech: 'Left: a layering stack (layers, 450 wide) over three slate hardware boxes with copper pins (SPI peripheral, flash chip, display). Step 1: the blue modules (Application, Display, Flash, SPI driver). Step 2: the teal interface bars between them. Step 3: a gold outline on the driver bar, open · close · read · write · ioctl. Step 4: a teal bracket "adapter" from Flash down to the driver bar. Captions build down the right, one per step; step 5: only the box that touches hardware changes.',
    mo: ['The hardware.', 'Modules hide how they work.', 'Interfaces are the only door in.', 'Drivers share one shape.', 'An adapter stacks one interface on another.', 'Hardware changes: one box changes.'],
    vo: "A quick refresher on how the software is built. At the bottom, hardware: the SPI peripheral, a flash chip, a display. {s1} The software is boxes. Each module hides how it works. {s2} Between the boxes sit interfaces. An interface is the only door into a module. {s3} Drivers share one shape: open, close, read, write, and I-O control. {s4} And an adapter lets one interface sit on top of another, so the flash looks like any other driver. {s5} If the hardware changes, only the box that touches it has to change.",
    why: 'Brings back the vocabulary the rest of the video builds on, without assuming any other video.',
    svg: () => {
      const RX = 580, cp = (f, y, a, b, c = 'p') => frag(f, t(RX, y, a, { s: 18, w: 700, c }) + (b ? t(RX, y + 24, b, { s: 15, c: 'd' }) : ''));
      return hd('Refresher: modules, interfaces, drivers') + hwRow(472) +
        layers(40, 84, 450, STACK, { f: [1, 2, 1, 2, 1, 2, 1] }) +
        frag(3, box(34, 350, 462, 50, 'a', { fo: 0, rx: 9, sw: 2.6 })) +
        frag(4, PA('M 502 300 h 12 v 92 h -12', 'pf', { sw: 2.5 }) + t(522, 352, 'adapter', { s: 14, c: 'pf', w: 700 })) +
        cp(1, 120, 'A module hides how it works.', 'the boxes are the software') +
        cp(2, 210, 'An interface is the only door in.', 'callers use it, and nothing else', 'pf') +
        cp(3, 300, 'Drivers share one shape:', 'open · close · read · write · ioctl') +
        cp(4, 390, 'An adapter lets one interface', 'sit on top of another') +
        cp(5, 480, 'Hardware changes?', 'only the box that touches it changes', 'a');
    } });

  // the init stack: Application → Display → Flash → SPI driver → SPI peripheral
  const SX = 560, SW = 240, SY = [92, 190, 288, 386];
  const SN = [['Application', 'app'], ['Display', 'app'], ['Flash', 'app'], ['SPI driver', 'if']];
  const CALLS = ['DisplayInit()', 'FlashInit()', 'SpiOpen()'];
  const initStack = (steps = [0, 0, 0], lit = [0, 0, 0]) =>
    SN.map(([l, c], i) => mod(SX, SY[i], SW, 52, l, { c })).join('') +
    wire([[SX + SW / 2, 438], [SX + SW / 2, 470]]) + box(SX + 40, 470, SW - 80, 44, 's', { fo: 0.14, rx: 6, l: 'SPI peripheral', ls: 15, lc: 'p' }) +
    CALLS.map((c, i) => frag(steps[i], arr(SX + SW / 2, SY[i] + 54, SX + SW / 2, SY[i + 1] - 4, 'ex') + t(SX + SW / 2 + 12, SY[i] + 78, c, { s: 15, m: 1, c: 'ex', w: 700 }) +
      frag(lit[i], box(SX - 4, SY[i + 1] - 4, SW + 8, 60, 'a', { fo: 0, rx: 10, sw: 2.6 }) + chip(SX + SW + 16, SY[i + 1] + 13, 'ok', { l: 'up' })))).join('');
  add({ s: 1, ti: 'Start with init: who calls whom', b: '3.3',
    tech: 'Right: a column of module boxes, Application, Display, Flash, SPI driver (teal), over a slate SPI peripheral. Left: almost every module needs an init; drivers call it open; at start-up or as a call during system initialization. Steps 1–3: blue arrows drop one level at a time, DisplayInit() → FlashInit() → SpiOpen(), each box gaining a gold outline and an "up" chip. Step 4: the rule, bottom left.',
    mo: ['Every module needs an init.', 'The application inits the display.', 'The display inits the flash.', 'The flash opens the SPI driver.', 'Each module inits what it depends on.'],
    vo: "Now fill in each box's interface. Almost every module needs one thing: an initialization function. Drivers usually call it open. {s1} Who calls it? The application calls the display's init. {s2} The display depends on the flash, so its init calls the flash's init. {s3} And the flash depends on the SPI bus, so it opens the SPI driver. {s4} Each module initializes what it depends on. The application calls one init, and never needs to know there's an SPI bus under the display.",
    why: 'Init is the one function every interface needs, and who calls it keeps modules reusable.',
    svg: () => hd('Start with init') +
      t(40, 124, 'Almost every module needs', { s: 21, w: 700 }) + t(40, 152, 'an initialization function.', { s: 21, w: 700 }) +
      t(40, 196, 'Drivers often call it open.', { s: 17, c: 'pf' }) +
      cap(40, 236, 'It may run as objects are created at start-up,') + cap(40, 258, 'or as a call while the system initializes.') +
      initStack([1, 2, 3], [1, 2, 3]) +
      frag(4, t(40, 396, 'Each module initializes', { s: 21, w: 700, c: 'ex' }) + t(40, 424, 'what it depends on.', { s: 21, w: 700, c: 'ex' }) +
        t(40, 466, 'The application calls one init, and never', { s: 16 }) + t(40, 488, 'needs to know there’s an SPI bus underneath.', { s: 16 })) });

  add({ s: 1, ti: 'Called twice, and after a fault', b: '3.3',
    tech: 'The same stack, every box up. Step 1: a second blue module, Logging, top right, calls SpiOpen() on the SPI driver: the box flashes gold, "✓ already up"; a teal note on the left: one way, a flag inside the init (already open? then return), drawn as a sketch, not code. Step 2: a red spark on Flash, "partial failure". Step 3: FlashInit() again (gold), Flash back to green, "reset to a known good state". Step 4: the takeaway.',
    mo: ['Every box is up.', 'Logging opens SPI too: already up.', 'The flash fails partway.', 'Init again: back to a known good state.', 'Good init, very good init.'],
    vo: "Several modules can share one dependency. Here a logging module needs the SPI driver too, so it calls open as well. {s1} A good init can be called more than once: the second call finds the driver already up, and does no harm. One common way is a flag: already open? Then just return. {s2} Now suppose the flash fails partway through something. {s3} A very good init can be called again, to reset the subsystem and its hardware to a known good state. {s4} A good init survives being called twice. A very good one puts things right after a fault.",
    why: 'The two properties that make an init safe to share.',
    svg: () => hd('Called twice, and after a fault') +
      t(40, 124, 'Several modules can share', { s: 21, w: 700 }) + t(40, 152, 'one dependency.', { s: 21, w: 700 }) +
      initStack([0, 0, 0], [0, 0, 0]) +
      SY.slice(1).map(y => chip(SX + SW + 16, y + 13, 'ok', { l: 'up' })).join('') +
      frag(1, mod(872, 190, 88, 52, 'Logging', { c: 'app', ls: 15 }) + arr(916, 244, 808, 398, 'ex') + t(876, 356, 'SpiOpen()', { s: 15, m: 1, c: 'ex', w: 700 }) +
        box(SX - 4, SY[3] - 4, SW + 8, 60, 'a', { fo: 0.12, rx: 10, sw: 3 }) + t(548, 418, '✓ already up', { a: 'end', s: 16, c: 'g', w: 700 }) +
        note(40, 196, 440, 74, 'one way: a flag inside the init\nalready open?  then just return', 'pf', { s: 16 }) + cap(40, 292, 'a sketch, not the only way', { s: 14 })) +
      frag(2, fragOut(3, box(SX - 4, SY[2] - 4, SW + 8, 60, 'r', { fo: 0.14, rx: 10, sw: 3 }) + spark(SX + SW - 20, SY[2] + 12, 'r', 14) +
        t(548, 320, 'partial failure', { a: 'end', s: 16, c: 'r', w: 700 }))) +
      frag(3, arr(SX + SW / 2, SY[1] + 54, SX + SW / 2, SY[2] - 4, 'a', { sw: 3 }) + box(SX - 4, SY[2] - 4, SW + 8, 60, 'g', { fo: 0.1, rx: 10, sw: 3 }) +
        t(548, 310, 'FlashInit() again:', { a: 'end', s: 15, m: 1, c: 'a', w: 700 }) + t(548, 332, 'a known good state', { a: 'end', s: 16, c: 'g', w: 700 })) +
      frag(4, t(40, 462, 'A good init survives being called twice.', { s: 19, w: 700 }) +
        t(40, 492, 'A very good one puts things right after a fault.', { s: 19, w: 700, c: 'g' })) });

  /* ============ S2 · A logging module ============ */
  const SUBS = ['Comms', 'Display', 'System', 'Sensor', 'Firmware update'];
  const rnd = seed => { let s = seed; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); };
  // blue message dots inside a funnel from (x1, top..bot) to (x2, mid)
  const funnelDots = (x1, top, bot, x2, mid, n, seed) => {
    const R = rnd(seed); let s = '';
    for (let i = 0; i < n; i++) { const u = R(), v = R(), x = x1 + 14 + u * (x2 - x1 - 30), yt = top + (mid - 3 - top) * u, yb = bot + (mid + 3 - bot) * u; s += C_(x, yt + 6 + v * Math.max(0, yb - yt - 12), 3, 'ex', 0.85, { sw: 0 }); }
    return s;
  };
  add({ s: 2, ti: 'The pipe looks smaller', b: '3.4',
    tech: 'Left: module boxes (blue) stacked; their messages (blue dots) pour into a funnel that narrows into one thin copper serial line to a laptop. Step 1: three more modules slide in; the funnel widens (the narrow one fades), the copper line stays the same width. Step 2: the caption "as the system grows, the pipe looks smaller". Step 3: want vs get.',
    mo: ['Two modules, one serial line.', 'More modules: the funnel widens, the pipe doesn’t.', 'The pipe looks smaller.', 'You want a mind meld; you get a serial port.'],
    vo: "So, a logging module, built to be reused. Making a system debuggable is part of making it maintainable: the next person to add a feature needs to see inside. {s1} The trouble is, you always want to push a lot through a small pipe. And as the system grows, more modules want to talk. {s2} The pipe doesn't grow. As the system gets bigger, the pipe looks smaller. {s3} You'd like a complete mind meld with the device. What you get is a serial port, if you're lucky.",
    why: 'Why logging needs design at all: output always outgrows the pipe.',
    svg: () => {
      const MY = i => 112 + i * 52, X2 = 620, MID = 240;
      const fun = (top, bot) => PA(`M 236 ${top} L ${X2} ${MID - 3} L ${X2} ${MID + 3} L 236 ${bot} Z`, 'ex', { fill: 'ex', fo: 0.08, sw: 2 });
      return hd('A lot to say, a small pipe') + sub('Goal: a robust logging module you can reuse in the next system.') +
        SUBS.map((nm, i) => frag(i < 2 ? 0 : 1, mod(40, MY(i), 180, 42, nm, { c: 'app', ls: 16 }) + arr(222, MY(i) + 21, 240, MY(i) + 21, 'ex', { sw: 2, h: 8 }))).join('') +
        fragOut(1, fun(108, 208) + funnelDots(236, 108, 208, X2, MID, 24, 3)) +
        frag(1, fun(108, 364) + funnelDots(236, 108, 364, X2, MID, 70, 7)) +
        wire([[X2, MID], [830, MID]], { sw: 5 }) + t(725, MID - 14, 'serial line', { a: 'middle', s: 14, c: 'cu', w: 700 }) + laptop(892, MID + 6) +
        frag(2, t(500, 440, 'As the system grows, the pipe looks smaller.', { a: 'middle', s: 24, w: 700, c: 'a' })) +
        frag(3, t(500, 486, 'you want:  everything, a complete mind meld', { a: 'middle', s: 17, c: 'p' }) +
          t(500, 514, 'you get:  a serial port, if you’re lucky', { a: 'middle', s: 17, c: 'cu', w: 700 }));
    } });

  add({ s: 2, ti: 'Logging takes time', b: '3.4',
    tech: 'A scope, two channels of the same periodic task (gold pulses). CH1 "logging off": evenly spaced. Step 1: CH2 "logging on": a blue Log(…) segment stretches the second pulse. Step 2: dashed gold lines where the later pulses should start; the late start shaded gold, "late". Step 3: a gold note: logging can slow a processor a lot; if behaviour changes with logging on or off, look at how the timing fits together.',
    mo: ['A task on a steady beat.', 'A log call stretches the pulse.', 'The next one starts late.', 'If the bug goes away with logging off…'],
    vo: "Before any design, a warning. Here's a task that runs on a steady beat, every pulse on time. {s1} Turn logging on, and put a log call inside the task. Sending that message takes time, so the pulse stretches. {s2} And the next pulse starts late. {s3} Logging can slow a processor down a lot. If the system behaves differently with logging on and off, look at how the subsystems' timing fits together. If the bug goes away when you turn logging off, the logging was part of the bug.",
    why: 'Logging is not free; it can change the timing it is meant to observe.',
    svg: () => {
      const X = 80, W = 560, C1 = 140, C2 = 282, H = 60;
      const off = [[0, 0], [0.04, 1], [0.1, 0], [0.24, 1], [0.3, 0], [0.44, 1], [0.5, 0], [0.64, 1], [0.7, 0], [0.84, 1], [0.9, 0]];
      const on = [[0, 0], [0.04, 1], [0.1, 0], [0.24, 1], [0.38, 0], [0.52, 1], [0.58, 0], [0.72, 1], [0.78, 0], [0.92, 1], [0.98, 0]];
      const ux = u => X + u * W;
      return hd('Logging takes time') +
        scope(60, 104, 600, 290, {}) +
        t(70, C1 - 14, 'CH1  task, logging off', { s: 13, m: 1, c: 'a', w: 700 }) + wave(X, C1, W, H, off) +
        frag(1, t(70, C2 - 14, 'CH2  task, logging on', { s: 13, m: 1, c: 'a', w: 700 }) + wave(X, C2, W, H, on) +
          R_(ux(0.3), C2, ux(0.38) - ux(0.3), H, 'ex', 0.35, { sw: 0, rx: 0 }) + t(ux(0.34), C2 + H + 22, 'Log(…)', { a: 'middle', s: 14, m: 1, c: 'ex', w: 700 })) +
        frag(2, [0.44, 0.64, 0.84].map(u => line(ux(u), C2 - 8, ux(u), C2 + H + 4, 'a', { dash: 1, sw: 1.5 })).join('') +
          R_(ux(0.44), C2, ux(0.52) - ux(0.44), H, 'a', 0.3, { sw: 0, rx: 0 }) + t(ux(0.48), C2 - 14, 'late', { a: 'middle', s: 14, c: 'a', w: 700 })) +
        frag(1, t(690, 286, 'a log call inside the task:', { s: 16 }) + t(690, 308, 'the pulse stretches', { s: 16, c: 'ex', w: 700 })) +
        frag(2, t(690, 350, 'and the next one', { s: 16 }) + t(690, 372, 'starts late', { s: 16, c: 'a', w: 700 })) +
        frag(3, note(60, 420, 880, 100, 'Logging can slow a processor down a lot.\nIf behaviour changes with logging on or off, look at how the subsystems’ timing fits together.\nIf the bug goes away with logging off, the logging was part of the bug.', 'a', { s: 16 }));
    } });

  add({ s: 2, ti: 'Three requirements', b: '3.4',
    tech: 'Three cards build down the frame, each with an icon left and its text right. (1) A teal bar over three slate pipes (UART, LED, RAM): any implementation underneath. (2) Five blue subsystem boxes, only Display lit: per subsystem. (3) A ladder of levels, the top working rung red (critical): by priority.',
    mo: ['What must the logging module do?', 'Any implementation underneath.', 'Per subsystem.', 'By priority.'],
    vo: "So what must the logging module do? Three requirements. {s1} One: it has to work over different implementations underneath. A serial port, a debug packet on the network, a RAM buffer read over JTAG, or something only the development kit has. {s2} Two: logging is per subsystem. Working on the display, you don't want everyone else's chatter, but you still need to hear about a catastrophe elsewhere. {s3} Three: priority levels, so you see every detail of your own subsystem without losing critical messages from the rest.",
    why: 'The requirements the interface will be built from.',
    svg: () => {
      const Y = [112, 252, 392], H = 126;
      const card = (f, y, c, n, title, body, icon) => frag(f, box(40, y, 920, H, c, { fo: 0.05, rx: 10, sw: 1.6 }) + icon +
        t(440, y + 46, n + '  ' + title, { s: 21, w: 700, c }) + t(440, y + 76, body[0], { s: 16, c: 'p' }) + t(440, y + 100, body[1], { s: 16, c: 'p' }));
      const i1 = box(70, Y[0] + 22, 300, 28, 'pf', { fo: 0.2, rx: 5, l: 'Log(…)', ls: 14, lm: 1 }) +
        [['UART', 70], ['LED', 180], ['RAM', 290]].map(([l, x]) => line(x + 40, Y[0] + 52, x + 40, Y[0] + 72, 'cu', { sw: 2.5 }) + box(x, Y[0] + 72, 80, 36, 's', { fo: 0.16, rx: 5, l, ls: 14, lc: 'p' })).join('');
      const i2 = SUBS.map((nm, i) => box(64 + i * 68, Y[1] + 38, 62, 50, 'ex', { fo: i === 1 ? 0.32 : 0.06, rx: 6, op: i === 1 ? 1 : 0.4, sw: i === 1 ? 2.6 : 1.6 }) +
        t(95 + i * 68, Y[1] + (nm.length > 8 ? 59 : 68), nm === 'Firmware update' ? 'Firmware\nupdate' : nm, { a: 'middle', s: 13, c: 'ex', w: 700, op: i === 1 ? 1 : 0.5, lh: 1.15 })).join('');
      const i3 = line(150, Y[2] + 14, 150, Y[2] + 112, 'k', { sw: 3 }) +
        ['d', 'r', 'p', 'p', 'p'].map((c, k) => box(80, Y[2] + 14 + k * 20, 140, 14, c, { fo: c === 'r' ? 0.5 : 0.15, rx: 4, sw: 1.4 })).join('') +
        t(236, Y[2] + 52, 'critical', { s: 14, c: 'r', w: 700 }) + t(236, Y[2] + 112, 'detail', { s: 14, c: 'd' });
      return hd('Three requirements') + sub('A reusable logging module must handle:') +
        card(1, Y[0], 'pf', '1', 'Any implementation underneath', ['a serial port, a network debug packet, RAM read over JTAG,', 'or something only the development kit has'], i1) +
        card(2, Y[1], 'ex', '2', 'Per subsystem', ['see your own area’s messages, not everyone’s chatter,', 'and still hear about a catastrophe elsewhere'], i2) +
        card(3, Y[2], 'a', '3', 'By priority', ['every detail of your own subsystem,', 'without losing critical messages from the rest'], i3);
    } });

  /* ============ S3 · The interface ============ */
  const LOG = 'void Log(enum eLogSubSystem sys, enum eLogLevel level, char *msg);';
  add({ s: 3, ti: 'Three requirements, one line of C', b: '3.5',
    tech: 'Centre: the Log prototype on a teal-gutter card (17 px). Above it, the three requirement pills (teal, blue, gold). Steps 1–3: each pill drops an arrow onto its part of the line, underlined in its colour, with a label under the card: Log itself (whatever is underneath), sys (which subsystem), level (how important). Step 4: the subsystem enum (the video’s own names, captioned "for example") and the shorthand line.',
    mo: ['Three requirements over one prototype.', 'The name is the interface.', 'sys: which subsystem.', 'level: how important.', 'The subsystems; shorthand for the team.'],
    vo: "Those three requirements fit in one line of C. {s1} The function name is the interface itself. Whatever is underneath, you call Log. {s2} The first argument says which subsystem is talking. {s3} The second says how important the message is. And then the message itself, a plain string. {s4} Which subsystems there are depends on your product: here, communications, display, system, sensor and firmware update. This prototype will change, but it's useful shorthand to hand to the rest of the team.",
    why: 'Turns the requirements into an interface the team can code against.',
    svg: () => {
      const S = 17, CX = 500 - cc.size([LOG], S).w / 2, CY = 222, col_ = w => LOG.indexOf(w);
      const tok = [['Log', 'pf', '1 · any implementation', 'whatever is underneath'], ['sys', 'ex', '2 · per subsystem', 'which subsystem'], ['level', 'a', '3 · by priority', 'how important']];
      const BL = CY + 9 + S + 5;
      return hd('One line of C') +
        cc(CX, CY, [LOG], { s: S, gut: 'i' }) +
        tok.map(([w, c, p, l], i) => {
          const x0 = cc.cx(CX, col_(w === 'Log' ? 'Log(' : w + ','), S), x1 = x0 + w.length * S * 0.6, xm = (x0 + x1) / 2, pw = pill.width(p, 15);
          return pill(xm - pw / 2, 112, p, c, { s: 15 }) + frag(i + 1, arr(xm, 144, xm, CY - 4, c) + line(x0, BL, x1, BL, c, { sw: 3 }) +
            t(xm, 296, l, { a: 'middle', s: 16, c, w: 700 }));
        }).join('') +
        frag(4, cc(CX, 384, ['enum eLogSubSystem { eComms, eDisplay, eSystem, eSensor, eFirmwareUpdate };'], { s: 15, gut: 'i', title: 'the subsystems, for example' }) +
          t(500, 496, 'The line will change. It’s shorthand you can hand to the team.', { a: 'middle', s: 19, w: 600 }));
    } });

  add({ s: 3, ti: 'Levels, and no printf', b: '3.5',
    tech: 'Left: the level ladder, eDebug at the bottom, eCritical red, eNoLogging a grey cap. Right: the eLogLevel enum in this order (the video’s own names; eNoLogging is the source’s). Step 1: the threshold rule as two gold comment lines. Step 2: printf and a code-space bar, printf taking a big share. Step 3: the bar is cut, red ✗, "first to go". Step 4: Log and LogWithNum on one card.',
    mo: ['The levels, chattiest at the bottom.', 'The threshold rule.', 'Why not printf?', 'It’s the first thing cut.', 'A string, and one number.'],
    vo: "Now the levels. Their order matters. Debug is the chattiest, then information, warning, error and critical. At the top, no logging: a setting no message ever uses. {s1} The rule: a message goes out if logging is on, and its level is at or above its subsystem's output level. {s2} And the message is a plain string, not printf with a variable list of arguments. {s3} When space runs short, printf is one of the first things to go, so the interface carries the bare minimum. {s4} You usually need at least one number, so a second version, log with num, takes one integer too.",
    why: 'Fixes the level order the threshold needs, and keeps the interface small.',
    svg: () => hd('Levels, and no printf') +
      ladder(60, 128, 170, 52) + cap(145, 434, 'chattiest', { a: 'middle', s: 14 }) +
      cc(290, 96, ['enum eLogLevel { eDebug, eInfo, eWarning,', '                 eError, eCritical, eNoLogging };', '+1a|// a message is output if logging is on globally', '+1a|// and its level >= its subsystem\'s output level'], { s: 15, gut: 'iiii' }) +
      frag(2, box(290, 238, 110, 38, 'p', { fo: 0.08, rx: 6, l: 'printf', ls: 16, lm: 1 }) +
        R_(420, 244, 520, 26, 's', 0.08, { rx: 4, sw: 1.5 }) + R_(420, 244, 300, 26, 'p', 0.3, { rx: 4, sw: 0 }) +
        t(430, 262, 'printf + formatting', { s: 13, c: 'i', w: 600 }) + t(732, 262, 'code space', { s: 13, c: 'd' })) +
      frag(3, line(570, 234, 570, 280, 'r', { sw: 3 }) + cross(570, 228, 'r', 24) + t(420, 302, 'one of the first things to go when space runs out', { s: 15, c: 'r', w: 600 })) +
      frag(4, cc(290, 340, [LOG, 'void LogWithNum(enum eLogSubSystem sys, enum eLogLevel level, char *msg,', '                int number);'], { s: 14, gut: 'iii' }) +
        t(290, 462, 'a plain string, plus one number when you need it', { s: 18, c: 'pf', w: 700 })) });

  add({ s: 3, ti: 'Pause: which messages get through?', b: '3.5',
    tech: 'Top left: the setup (LogGlobalOn(); and two LogSetOutputLevel calls, with their ;). Below: three Log calls. Right: two level ladders, Display marked at eDebug, Comms at eError (gold outline; rungs below dimmed). Question under the code. ' + PAUSE + ' Step 2: ✓ output / ✗ dropped / ✓ output beside the calls; numbered dots land on the ladders (1 green at Display eDebug, 2 grey at Comms eWarning, 3 red at Comms eCritical); two messages slide onto the copper pipe at the foot. Step 3: requirement 3 at work.',
    mo: ['Which of these three reach the pipe?', 'Pause: 4 s.', 'The first and third.', 'Comms is quiet; critical news still arrives.'],
    vo: "Your turn. Logging is on. The display is set to debug, so it shows everything. Comms has been turned down to errors. Here are three calls. Which of these messages reach the pipe? {s1} <gap 4> {s2} Two of the three. The display's debug message is right at its threshold, so it goes out. The warning from comms is below error, so it's dropped. But losing the link is critical, and critical is above error, so it gets through. {s3} That's requirement three at work: comms is quiet, but its critical news still arrives.",
    why: 'Pause beat 1: apply the threshold rule to three calls.',
    svg: () => {
      const CY = 214, S = 15, LY = 140, GP = 46, DX = 600, KX = 770, W = 120;
      const CALLS = ['Log(eDisplay, eDebug,    "redraw row 12");', 'Log(eComms,   eWarning,  "retrying packet");', 'Log(eComms,   eCritical, "link lost");'];
      const dot = (x, y, n, c) => C_(x, y, 11, c, 0.9, { sw: 0 }) + t(x, y + 5, n, { a: 'middle', s: 13, c: '#111318', w: 800 });
      const ry = i => cc.ly(CY, i, S);
      return hd('Your turn') +
        cc(40, 92, ['LogGlobalOn();', 'LogSetOutputLevel(eDisplay, eDebug);', 'LogSetOutputLevel(eComms, eError);'], { s: S, gut: 'iii', title: 'setup' }) +
        cc(40, CY, CALLS, { s: S, gut: 'aaa', title: 'three calls' }) +
        t(DX + W / 2, 112, 'Display', { a: 'middle', s: 16, c: 'ex', w: 700 }) + t(KX + W / 2, 112, 'Comms', { a: 'middle', s: 16, c: 'ex', w: 700 }) +
        ladder(DX, LY, W, GP, { mark: 0 }) + ladder(KX, LY, W, GP, { mark: 3 }) +
        t(40, 344, 'Which of these three messages', { s: 24, w: 700 }) + t(40, 376, 'reach the pipe?', { s: 24, w: 700, c: 'a' }) +
        wire([[40, 478], [930, 478]], { sw: 4 }) + t(40, 466, 'the pipe', { s: 14, c: 'cu', w: 700 }) +
        ringAt(1) +
        frag(2, verdict(490, ry(0) + 7, 'PASS', { l: 'output' }) + cross(490, ry(1) + 7, 'd', 20) + t(506, ry(1) + 6, 'dropped', { s: 14, c: 'd', w: 700, m: 1 }) +
          verdict(490, ry(2) + 7, 'PASS', { l: 'output' }) +
          dot(DX + W + 18, lvY(LY, GP, 0), '1', 'g') + dot(KX + W + 18, lvY(LY, GP, 2), '2', 'd') + dot(KX + W + 18, lvY(LY, GP, 4), '3', 'r') +
          R_(300, 465, pill.width('"redraw row 12"', 14, 1), 30, DARK, 1, { sw: 0, rx: 15 }) + pill(300, 465, '"redraw row 12"', 'g', { s: 14, m: 1, fo: 0.25 }) + R_(520, 465, pill.width('"link lost"', 14, 1), 30, DARK, 1, { sw: 0, rx: 15 }) + pill(520, 465, '"link lost"', 'r', { s: 14, m: 1, fo: 0.25 })) +
        frag(3, t(40, 530, 'Requirement 3 at work: Comms is quiet, but its critical news still arrives.', { s: 17, c: 'a', w: 600 }));
    } });

  add({ s: 3, ti: 'An off switch, and the boundary', b: '3.5',
    tech: 'Left: three blue modules (Display, Comms, Sensor) call down into a teal bar listing the five logging functions; under it the blue Logging box (LogInit() opens what it needs); under that a slate pipe, "serial port". Right: LogGlobalOn(); / LogGlobalOff(); a gold switch, and a small scope with the stretched pulse. Step 1: the switch flips off; the trace snaps back to even spacing. Step 2: the pipe swaps from serial port to LED; nothing above moves (✓). Step 3: the test of a good interface, as a banner.',
    mo: ['Five functions, one door; a global switch.', 'Off: logging isn’t the problem.', 'Swap the pipe: nothing above moves.', 'The test of an interface.'],
    vo: "Two more functions: a global switch, on and off. {s1} With logging off everywhere, you know for sure it isn't what's changing the timing. {s2} All logging goes through these five functions; callers get no other way in. The log's own init sets up what it depends on, like the serial driver. So swap the serial port for an LED, and nothing above the bar moves. {s3} The other subsystems don't depend on how logging is done; they just call the interface. If you can say that sentence about a module, you've designed its interface.",
    why: 'The global switch for timing doubts, and the boundary that makes the pipe swappable.',
    svg: () => {
      const on = [[0, 0], [0.04, 1], [0.1, 0], [0.24, 1], [0.38, 0], [0.52, 1], [0.58, 0], [0.72, 1], [0.78, 0], [0.92, 1], [0.98, 0]];
      const off = [[0, 0], [0.04, 1], [0.1, 0], [0.24, 1], [0.3, 0], [0.44, 1], [0.5, 0], [0.64, 1], [0.7, 0], [0.84, 1], [0.9, 0]];
      const FN = [['Log(sys, level, msg)', 56, 214], ['LogWithNum(…, number)', 56, 240], ['LogSetOutputLevel(sys, level)', 56, 266], ['LogGlobalOn()', 340, 214], ['LogGlobalOff()', 340, 240]];
      return hd('An off switch, and the boundary') +
        [['Display', 40], ['Comms', 205], ['Sensor', 370]].map(([l, x]) => mod(x, 96, 150, 44, l, { c: 'app', ls: 16 }) + arr(x + 75, 142, x + 75, 184, 'ex', { sw: 2 })).join('') +
        box(40, 188, 480, 94, 'pf', { fo: 0.16, rx: 6 }) + FN.map(([s, x, y]) => t(x, y, s, { s: 14, m: 1, c: 'pf', w: 600 })).join('') +
        mod(40, 292, 480, 60, 'Logging', { c: 'app', sub: 'LogInit() opens what it needs' }) +
        line(280, 354, 280, 398, 'cu', { sw: 3 }) +
        fragOut(2, box(180, 400, 200, 48, 's', { fo: 0.14, rx: 6, l: 'serial port', ls: 16, lc: 'p' })) +
        frag(2, box(180, 400, 200, 48, 's', { fo: 0.14, rx: 6, l: 'an LED', ls: 16, lc: 'p' }) + led(440, 424, { on: 1, c: 'a' }) +
          check(530, 432, 'g', 22) + t(548, 418, 'nothing above', { s: 15, c: 'g', w: 700 }) + t(548, 438, 'the bar moves', { s: 15, c: 'g', w: 700 })) +
        cc(610, 116, ['void LogGlobalOn();', 'void LogGlobalOff();'], { s: 15, gut: 'ii' }) +
        fragOut(1, sw(880, 140, true, { l: 'on', k: 1.3 })) + frag(1, sw(880, 140, false, { l: 'off', k: 1.3 })) +
        scope(610, 214, 330, 110, { ch: 'task' }) + wave(626, 248, 300, 52, on) +
        frag(1, R_(616, 240, 318, 68, '#0a0c10', 1, { sw: 0, rx: 0 }) + wave(626, 248, 300, 52, off) +
          t(610, 362, 'logging off everywhere:', { s: 15 }) + t(610, 384, 'you know it isn’t the problem', { s: 15, c: 'a', w: 700 })) +
        frag(3, banner('Other subsystems don’t depend on how logging is done; they just call the interface.', { label: 'The test', c: 'pf', y: 492, tx: 126 }));
    } });

  /* ============ S4 · Versions ============ */
  add({ s: 4, ti: 'Version your code: where to find it', b: '3.6',
    tech: 'Left: the microcontroller (TX, RX) wired in copper to a laptop terminal. Step 1: the terminal shows "firmware 1.3.45" at boot. Step 2: "> version?" and the reply. Step 3: a flash strip with one lilac block, version.o, pinned at a fixed address, "a debugger can find it". A numbered list builds bottom left, one line per step.',
    mo: ['The board and its main channel.', 'Print it at boot.', 'Or answer when asked.', 'Or put it at a fixed address.'],
    vo: "Someone will need to know exactly which version of the code is running. So make the version available over the main path you talk to the device on: USB, WiFi, a UART, some other bus. {s1} Best: print it at boot. {s2} If you can't, answer when asked. {s3} And if you can't do that either, compile the version into its own object file, placed at a fixed address, so someone with a debugger can find it.",
    why: 'Three fallbacks for making the running version visible.',
    svg: () => {
      const MO = { pins: { r: ['TX', 'RX'] }, sub: 'microcontroller' }, MX = 60, MY = 124;
      const [ax, ay] = mcu.pin(MX, MY, MO, 'r', 0), [bx, by] = mcu.pin(MX, MY, MO, 'r', 1);
      const L = (f, y, n, s) => frag(f, t(40, y, n, { s: 18, c: 'sp', w: 800 }) + t(70, y, s, { s: 18 }));
      return hd('Version your code') + sub('Make it available over the main path you talk to the device on: USB, WiFi, UART, another bus.') +
        mcu(MX, MY, MO) + wire([[ax, ay], [420, ay]]) + wire([[bx, by], [420, by]]) + t(358, ay - 10, 'UART', { a: 'middle', s: 14, c: 'cu', w: 700 }) +
        tty(420, 124, 480, 134, [[['boot: ', 'd'], ['firmware 1.3.45', 'g']], [['> ', 'd'], ['version?', 'p']], [['1.3.45', 'g']]], { s: 16, title: 'laptop terminal', f: { 0: 1, 1: 2, 2: 2 } }) +
        L(1, 330, '1', 'Print it at boot.') + L(2, 370, '2', 'If you can’t, answer when asked.') + L(3, 410, '3', 'If you can’t do that, put it at a fixed address.') +
        frag(3, t(500, 452, 'flash', { s: 13, c: 'd', w: 600 }) +
          [['vectors', 0, 90, 's'], ['code', 94, 150, 's'], ['version.o', 248, 110, 'sp'], ['…', 362, 78, 's']].map(([l, dx, w, c]) =>
            box(500 + dx, 462, w, 40, c, { fo: c === 'sp' ? 0.3 : 0.08, rx: 4, l, ls: 14, lm: 1, lc: c === 'sp' ? 'sp' : 'd', sw: c === 'sp' ? 2.4 : 1.4 })).join('') +
          t(803, 530, 'fixed address: a debugger can find it', { a: 'middle', s: 14, c: 'sp', w: 600 }));
    } });

  add({ s: 4, ti: 'Major, minor, build; and every part', b: '3.6',
    tech: 'Left: three lilac field boxes: major (1 byte, 0–255), minor (1 byte, 0–255), build (2 bytes, 0–65,535); no byte picture. Step 1: 1 . 3 . 45 drops into the fields. Step 2: under build, "numbers are cheap: increment often". Step 3: void LogVersion(struct sFirmwareVersion *v); (with its ;). Right, steps 4–5: a slate EEPROM with a lilac version tag, read by the blue firmware first: ✓ matches → use it; ✗ doesn’t → leave it unused.',
    mo: ['Three fields.', '1.3.45: major 1, minor 3, build 45.', 'Numbers are cheap.', 'A log call for it.', 'A separately programmed part: check, then use.', 'Mismatch: leave it alone.'],
    vo: "Use a three-part version: major, minor, build. Major and minor get a byte each; the build number gets two bytes. {s1} So one dot three dot forty-five is major one, minor three, build forty-five. {s2} If your build system doesn't bump the build number, bump it often. Numbers are cheap: two bytes go up to sixty-five thousand, five hundred and thirty-five. {s3} Logging can have a call for it, too. {s4} And anything built or programmed separately gets its own version. Say an EEPROM is programmed in the factory: the code reads its version first, and if it matches, uses it. {s5} If not, it leaves it alone. Whatever else you can afford, check that the pieces fit.",
    why: 'A version scheme that fits in a word, and versions as part of the protocol.',
    svg: () => {
      const FX = [[40, 140, 'major', '1 byte', '0 – 255', '1'], [196, 140, 'minor', '1 byte', '0 – 255', '3'], [352, 170, 'build', '2 bytes', '0 – 65,535', '45']];
      return hd('Major, minor, build') +
        FX.map(([x, w, n, b, r, v], i) => box(x, 200, w, 100, 'sp', { fo: 0.1, rx: 8 }) + t(x + w / 2, 232, n, { a: 'middle', s: 19, w: 700, c: 'sp' }) +
          t(x + w / 2, 258, b, { a: 'middle', s: 15, m: 1 }) + t(x + w / 2, 282, r, { a: 'middle', s: 14, m: 1, c: 'd' }) +
          frag(1, t(x + w / 2, 166, v, { a: 'middle', s: 40, m: 1, c: 'sp', w: 700 }) + (i < 2 ? t(x + w + 8, 166, '.', { a: 'middle', s: 40, m: 1, c: 'sp', w: 700 }) : '') +
            arr(x + w / 2, 174, x + w / 2, 196, 'sp', { sw: 2, h: 8 }))).join('') +
        frag(2, t(437, 330, 'numbers are cheap:', { a: 'middle', s: 16, c: 'p' }) + t(437, 352, 'increment often', { a: 'middle', s: 16, c: 'sp', w: 700 })) +
        frag(3, cc(40, 420, ['void LogVersion(struct sFirmwareVersion *v);'], { s: 15, gut: 'i', title: 'log it, too' })) +
        line(560, 110, 560, 520, 'k', { sw: 1.5 }) +
        frag(4, cap(600, 124, 'built or programmed separately?', { s: 15 }) +
          ic(600, 180, 150, 84, 'EEPROM', { pins: { l: 2, r: 2 } }) + pill(612, 138, 'version', 'sp', { s: 14, m: 1, fo: 0.3 }) + line(650, 168, 650, 180, 'sp', { sw: 2 }) +
          mod(820, 180, 120, 84, 'firmware', { c: 'app', ls: 16 }) + arr(818, 210, 766, 210, 'ex', { sw: 2 }) + t(792, 202, 'read', { a: 'middle', s: 13, c: 'ex' }) +
          cap(600, 288, 'programmed in the factory', { s: 14 }) +
          check(612, 336, 'g', 24) + t(636, 334, 'matches what the code expects:', { s: 16 }) + t(636, 356, 'use it', { s: 16, c: 'g', w: 700 })) +
        frag(5, cross(612, 398, 'r', 24) + t(636, 396, 'doesn’t match:', { s: 16 }) + t(636, 418, 'leave it unused', { s: 16, c: 'r', w: 700 }) +
          t(600, 470, 'Backward compatibility may be unaffordable,', { s: 15, c: 'd' }) + t(600, 492, 'but you can always check that the pieces fit.', { s: 15, c: 'p', w: 600 }));
    } });

  /* ============ S5 · State, and hiding it ============ */
  const ROW = ['Display', 'Flash', 'Logging', 'Sensor', 'Comms'];
  add({ s: 5, ti: 'Bring them along together', b: '3.7',
    tech: 'A row of five dashed blue module outlines at sketch level, each with a teal interface bar on top. Step 1: Logging gets polished: it fills in, grows details and gold sparkles, its teal bar rises out of line with its neighbours, and a red mark shows the gap. Step 2: the rule. Step 3: next, state: less is better, but you usually can’t remove all of it.',
    mo: ['Five modules at sketch level.', 'One gets gold-plated: it no longer fits.', 'Same level of definition.', 'Next: each module’s state.'],
    vo: "Once the boxes have interfaces, there's a pull to build the fun, easy module first. Logging is a classic. {s1} Resist it. A module polished far beyond the others may not fit them when they catch up: its edges no longer line up. {s2} Keep all the modules at the same level of definition, and bring them along together. {s3} The next question for each module is its state: what it must remember between calls. Less is better, since a function without state does the same thing every time. But you usually can't remove all of it.",
    why: 'A process warning before diving into one module’s implementation.',
    svg: () => {
      const X = i => 50 + i * 188, W = 150;
      const plain = i => box(X(i), 200, W, 22, 'pf', { fo: 0.2, rx: 4 }) + mod(X(i), 230, W, 110, ROW[i], { c: 'app', dash: 1, fo: 0.04 });
      return hd('Bring them along together') + sub('Sketch level: every interface drawn, no insides yet.') +
        [0, 1, 3, 4].map(plain).join('') + fragOut(1, plain(2)) +
        frag(1, box(X(2) - 12, 156, W + 24, 22, 'pf', { fo: 0.3, rx: 4 }) + box(X(2) - 12, 186, W + 24, 190, 'ex', { fo: 0.24, rx: 8, sw: 2.6 }) +
          t(X(2) + W / 2, 216, 'Logging', { a: 'middle', s: 18, c: 'ex', w: 800 }) +
          [0, 1, 2, 3, 4, 5].map(k => line(X(2) + 4, 240 + k * 20, X(2) + 40 + ((k * 37) % 90), 240 + k * 20, 'ex', { sw: 3, op: 0.7 })).join('') +
          spark(X(2) + 130, 250, 'a', 10) + spark(X(2) - 6, 340, 'a', 8) + spark(X(2) + 150, 330, 'a', 9) +
          line(X(3) - 22, 167, X(3) - 22, 211, 'r', { sw: 2.5 }) + line(X(3) - 28, 167, X(3) - 16, 167, 'r', { sw: 2.5 }) + line(X(3) - 28, 211, X(3) - 16, 211, 'r', { sw: 2.5 }) +
          t(X(2) + W / 2, 404, 'gold-plated: its edges no longer line up', { a: 'middle', s: 15, c: 'r', w: 600 })) +
        frag(2, t(500, 452, 'Keep every module at the same level of definition.', { a: 'middle', s: 22, w: 700 })) +
        frag(3, t(500, 496, 'Then: what does each module have to remember?', { a: 'middle', s: 18, c: 'ex', w: 700 }) +
          t(500, 522, 'Less state is better, but you usually can’t remove all of it.', { a: 'middle', s: 16, c: 'd' }));
    } });

  add({ s: 5, ti: 'The state, and where to keep it', b: '3.7',
    tech: 'Left: the Logging box opened: a switch logOn, and five subsystems each with a level pill (the video’s own example settings). Step 1: right, a call tree of blue functions with a lilac "log" token handed down every edge, including ones that only pass it along. Step 2: below it, an open file handle: read/write position, buffer, where the file is on the drive. Step 3: the verdict, bottom left.',
    mo: ['Logging’s state: one switch, one level each.', 'Pass it to every function?', 'A file handle works exactly this way.', 'Normal for files; ceremony for logging.'],
    vo: "Logging's state is small: one on-off switch, and one output level per subsystem. With five subsystems, that's six values. Where do they live? {s1} One option: a structure that every caller holds and passes in. That means passing the logging object to every function that might log, and every function that calls one, even if it only passes it along. {s2} An open file handle works exactly this way. It carries the read and write position, a buffer, and where the file is on the drive. {s3} For files, carrying state around is normal. For logging, it's a lot of ceremony.",
    why: 'Names the state and the first way to hold it.',
    svg: () => {
      const SET = ['eError', 'eDebug', 'eWarning', 'eDebug', 'eError'];
      const N = { main: [670, 116], ui: [520, 190], au: [820, 190], dr: [450, 266], ke: [590, 266], de: [750, 266], pl: [890, 266] };
      const nm = { main: 'main()', ui: 'ui()', au: 'audio()', dr: 'draw()', ke: 'keys()', de: 'decode()', pl: 'play()' };
      const E = [['main', 'ui'], ['main', 'au'], ['ui', 'dr'], ['ui', 'ke'], ['au', 'de'], ['au', 'pl']];
      return hd('Logging’s state') +
        box(40, 96, 300, 300, 'ex', { fo: 0.06, rx: 10 }) + t(60, 124, 'Logging', { s: 18, c: 'ex', w: 800 }) +
        sw(78, 156, true, { k: 1.2 }) + t(110, 161, 'logOn', { s: 16, m: 1, w: 600 }) +
        SUBS.map((s, i) => t(60, 206 + i * 38, s, { s: 15 }) + pill(214, 188 + i * 38, SET[i], i === 0 || i === 4 ? 'r' : 'p', { s: 13, m: 1, w: 110, h: 26, fo: 0.12 })).join('') +
        cap(40, 424, 'one switch + one level per subsystem', { s: 15 }) + cap(40, 446, 'five subsystems: six values', { s: 15, c: 'p' }) +
        frag(1, E.map(([a, b]) => line(N[a][0], N[a][1] + 16, N[b][0], N[b][1] - 16, 'ex', { sw: 1.8, op: 0.7 })).join('') +
          Object.keys(N).map(k => box(N[k][0] - 52, N[k][1] - 16, 104, 32, 'ex', { fo: 0.14, rx: 6, l: nm[k], ls: 14, lm: 1 })).join('') +
          E.map(([a, b]) => { const mx = (N[a][0] + N[b][0]) / 2, my = (N[a][1] + N[b][1]) / 2; return pill(mx - 19, my - 11, 'log', 'sp', { s: 13, m: 1, h: 22, w: 38, fo: 0.35 }); }).join('') +
          t(670, 318, 'every function that might log, and every one that calls it', { a: 'middle', s: 14, c: 'sp' })) +
        frag(2, fileIc(400, 372, 'ex') + panel(460, 352, 480, ['FILE *f   an open file handle carries:', '  the read and write position', '  a buffer', '  where the file is on the drive'], { c: 'ex', s: 14 })) +
        frag(3, t(40, 490, 'For files: normal.', { s: 18, w: 700 }) + t(40, 516, 'For logging: a lot of ceremony.', { s: 18, w: 700, c: 'sp' }));
    } });

  const PUB = ['// Anyone can see this global if they have', '// "extern tBoolean gLogOnPublic;"', 'tBoolean gLogOnPublic;'];
  add({ s: 5, ti: 'Private data in C: static', b: '3.8',
    tech: 'Left: log.c with the source’s public global (tBoolean gLogOnPublic;). Right: display.c’s extern line. Step 1: three more files (comms.c, sensor.c, main.c) with the same extern; lilac lines tangle from the global to all four ("spaghetti"). Step 2: the source’s private version (static tBoolean gLogOnPrivate;) in a teal-bordered log.c below; the tangle fades; ✗ no other file can see it, ✓ only log.c can.',
    mo: ['A public global, and one extern.', 'More externs: spaghetti.', 'static: private to its file.'],
    vo: "Where to keep it, then? Embedded code is often C, and the object-oriented ideas still apply. The most important one is data hiding. {s1} Here's a public global in the logging file. Any other file that declares it extern can read it and write it. Then another does, and another. This is what spaghetti code is built on. {s2} Add static at file scope, and the variable is private to its file. It's still a global, but only this file can see it.",
    why: 'Data hiding in C starts with file-scope static.',
    svg: () => {
      const FILES = ['display.c', 'comms.c', 'sensor.c', 'main.c'], FY = i => 124 + i * 58, ext = 'extern tBoolean gLogOnPublic;';
      const card = i => cc(560, FY(i), [ext + '  // ' + FILES[i]], { s: 14, gut: 'a' });
      const gy = cc.ly(110, 2, 15);
      const R = rnd(5), tangle = FILES.map((_, i) => { const y2 = FY(i) + 19.5, c1 = 470 + R() * 60, c2 = 470 + R() * 60; return PA(`M 452 ${gy} C ${c1} ${gy + (R() - 0.5) * 120}, ${c2} ${y2 + (R() - 0.5) * 120}, 556 ${y2}`, 'sp', { sw: 2 }); }).join('');
      return hd('Private data in C') + sub('C, not C++: lots of existing C, matching it, or speed. The big idea still applies: data hiding.') +
        cc(40, 110, PUB, { s: 15, gut: '  a', title: 'log.c' }) + card(0) + fragOut(2, line(452, gy, 556, FY(0) + 19.5, 'sp', { sw: 2 })) +
        frag(1, card(1) + card(2) + card(3) + fragOut(2, tangle + t(500, 380, 'spaghetti', { a: 'middle', s: 17, c: 'sp', w: 700, it: 1 }))) +
        frag(2, box(26, 368, 532, 112, 'pf', { fo: 0.05, rx: 10, sw: 2.6 }) + t(42, 392, 'log.c', { s: 14, c: 'pf', w: 700, m: 1 }) +
          cc(40, 402, ['// file variables are globals with some encapsulation', 'static tBoolean gLogOnPrivate;'], { s: 15, gut: ' a' }) +
          cross(610, 450, 'r', 24) + t(634, 448, 'no other file can see it', { s: 17, c: 'r', w: 700 }) +
          check(610, 486, 'g', 24) + t(634, 484, 'only log.c can', { s: 17, c: 'g', w: 700 }));
    } });

  add({ s: 5, ti: 'static means two things', b: '3.8',
    tech: 'Split frame. Left, outside a function: log.c with static tBoolean gLogOnPrivate; above a function; step 1 a teal wall closes round the file, "hide me from other files". Right, inside a function: a four-line sketch (static int count; count++;), marked as a sketch; step 2 three calls, count reads 1, 2, 3 in lilac cells, "keep my value between calls". Step 3: same keyword, two jobs.',
    mo: ['Two places static can go.', 'Outside a function: hide me.', 'Inside a function: keep my value.', 'Same keyword, two jobs.'],
    vo: "A warning about static: it means two different things. {s1} Outside a function, it means hide me. No other file can see this. {s2} Inside a function, it means keep my value between calls. Call this function three times, and the count is one, then two, then three. It's a global variable whose scope is just that one function. {s3} Same keyword, two jobs. You'll see both everywhere.",
    why: 'Heads off the most common confusion about static.',
    svg: () => hd('static means two things') +
      line(500, 96, 500, 420, 'k', { sw: 1.5 }) +
      t(40, 112, 'outside a function', { s: 18, w: 700 }) + t(540, 112, 'inside a function', { s: 18, w: 700 }) +
      cc(60, 150, ['static tBoolean gLogOnPrivate;', '', 'void Log(…) { … }'], { s: 15, gut: 'a a' }) +
      cc(540, 150, ['void Tick(void) {', '    static int count;', '    count++;', '}'], { s: 15, gut: 'aaaa', title: 'a sketch' }) +
      frag(1, box(42, 132, 360, 112, 'pf', { fo: 0.04, rx: 10, sw: 3 }) + t(56, 278, 'hide me from other files', { s: 20, c: 'pf', w: 700 }) +
        cap(56, 302, 'visible only inside this file', { s: 15 })) +
      frag(2, ['call 1', 'call 2', 'call 3'].map((c, i) => t(563 + i * 76, 290, c, { a: 'middle', s: 13, c: 'd', w: 600 })).join('') +
        cells(540, 300, ['1', '2', '3'], { w: 46, h: 40, gap: 30, c: 'sp' }) + t(540, 378, 'keep my value between calls', { s: 20, c: 'sp', w: 700 }) +
        cap(540, 402, 'a global whose scope is just this function', { s: 15 })) +
      frag(3, t(500, 478, 'Same keyword, two jobs.', { a: 'middle', s: 26, w: 800 }) + t(500, 510, 'You’ll see both everywhere.', { a: 'middle', s: 17, c: 'd' })) });

  const STRUCT = ['// gather the module\'s private variables into one structure', 'struct sLogStruct {', '  tBoolean logOn;', '  enum eLogLevel outputLevel[NUM_LOG_SUBSYSTEMS];', '};', 'static struct sLogStruct gLogData;'];
  const INIT = ['struct sLogStruct* LogInit(){', '  int i;', '  struct sLogStruct *logData = malloc(sizeof(*logData));', '  logData->logOn = FALSE;', '  for (i=0; i < NUM_LOG_SUBSYSTEMS; i++) {', '    logData->outputLevel[i] = eNoLogging;', '  }', '  return logData;', '}'];
  add({ s: 5, ti: 'One structure, then an object', b: '3.8',
    tech: 'Right top: the loose private variables as two blue pills. Step 1: they slide into one structure, left: the corrected struct sLogStruct { … }; and static struct sLogStruct gLogData; (teal gutter for the struct, blue for the variable). Step 2: LogInit() as the source writes it (no stray space), and a heap strip on the right where malloc draws a fresh lilac block; the caller holds the pointer. Step 3: plus a function to free it; and we’re back to passing it around.',
    mo: ['Loose private variables.', 'One structure, one private instance.', 'Or: create it in init, hand it out.', 'And a way to free it.'],
    vo: "Loose private variables are hard to keep track of. {s1} So gather them into one structure, with one private, static instance. The module's whole state, in one place, hidden in one file. {s2} To make it more like an object, create the structure in init instead: allocate it, turn logging off, set every subsystem to no logging, and hand the pointer back. {s3} Add one more function to free it. Now the caller holds the object, which brings us right back to passing it around.",
    why: 'From a loose static to a module structure, and on to an object made in init.',
    svg: () => hd('One structure, then an object') +
      cap(610, 114, 'loose private variables', { s: 14 }) +
      fragOut(1, pill(610, 126, 'tBoolean logOn', 'ex', { s: 14, m: 1 }) + pill(610, 166, 'enum eLogLevel outputLevel[…]', 'ex', { s: 14, m: 1 })) +
      frag(1, cc(40, 100, STRUCT, { s: 14, gut: ' iiiia' }) + pill(610, 126, 'tBoolean logOn', 'ex', { s: 14, m: 1, op: 0.4 }) + pill(610, 166, 'enum eLogLevel outputLevel[…]', 'ex', { s: 14, m: 1, op: 0.4 }) +
        arr(606, 141, 586, 156, 'ex', { sw: 2 }) + arr(606, 181, 586, 176, 'ex', { sw: 2 })) +
      frag(2, cc(40, 282, INIT, { s: 14, gut: 'iaaaaaaaa' }) +
        t(620, 300, 'heap', { s: 14, c: 'd', w: 600 }) + R_(620, 310, 330, 44, 's', 0.06, { rx: 4, sw: 1.4 }) +
        box(720, 314, 140, 36, 'sp', { fo: 0.3, rx: 4, l: 'sLogStruct', ls: 14, lm: 1 }) +
        arr(560, cc.ly(282, 2, 14), 716, 334, 'sp', { sw: 2, dash: 1 }) + t(640, 386, 'malloc in LogInit:', { s: 15 }) + t(640, 408, 'the caller gets the pointer', { s: 15, c: 'sp', w: 700 })) +
      frag(3, t(620, 462, '+ one more function to free it', { s: 17, w: 700 }) + t(620, 490, 'which brings us back to', { s: 15, c: 'd' }) + t(620, 512, 'passing it around', { s: 15, c: 'd' })) });

  /* ============ S6 · One instance, a back door ============ */
  const SGL = ['class Singleton {', 'public:', '    static Singleton* GetInstance() {', '        if (instance_ == nullptr) {', '            instance_ = new Singleton;', '        }', '        return instance_;', '    }',
    'protected:', '    Singleton() {} // no one can create this except itself', 'private:', '    static Singleton* instance_; // the one single instance', '};', '// Define the one and only Singleton pointer', 'Singleton* Singleton::instance_ = nullptr;'];
  add({ s: 6, ti: 'The singleton', b: '3.9',
    tech: 'Right: the source’s C++ singleton (14 px), corrected: nullptr in both places, Singleton() {} given a body. Left: three blue modules (Display, Comms, Sensor) over an empty spot. Step 1: GetInstance() highlighted teal; Display’s call builds the Logging box (one teal door). Step 2: Comms and Sensor get arrows to the same box. Step 3: a ghost second box (dashed) with ✗: new Singleton outside the class won’t compile. Step 4: built on first use; one serial port, many users.',
    mo: ['A C++ singleton.', 'First call: GetInstance builds it.', 'Every later call: the same one.', 'No one else can make a second.', 'Built on first use.'],
    vo: "Another way to make sure everyone uses the same log is a pattern called the singleton. Here it is in C++. {s1} The first time anyone asks for the logger, get instance creates it. {s2} Every call after that gets the same one. {s3} And nobody can make a second: the constructor isn't public, so new Singleton only works inside the class. {s4} It suits logging, and any single resource several parts share, like the one serial port. And since it's built on first use, an unused module costs nothing.",
    why: 'The singleton pattern, as a way to share one logging object.',
    svg: () => {
      const MS = [['Display', 40], ['Comms', 160], ['Sensor', 280]];
      return hd('One instance: the singleton') +
        cc(440, 112, SGL, { s: 14 }) + frag(1, cc(440, 112, SGL, { s: 14, only: 'hl', hl: [2, 3, 4, 5, 6, 7], hc: 'pf' })) +
        MS.map(([l, x]) => mod(x, 112, 110, 44, l, { c: 'app', ls: 15 })).join('') +
        frag(1, mod(100, 290, 220, 70, 'Logging', { c: 'app', sub: 'the one instance' }) + R_(190, 282, 40, 10, 'pf', 0.8, { sw: 0, rx: 3 }) +
          arr(120, 158, 196, 280, 'pf') + t(40, 258, 'GetInstance()', { s: 14, m: 1, c: 'pf', w: 700 }) + t(40, 278, 'builds it', { s: 14, c: 'd' })) +
        frag(2, arr(215, 158, 210, 280, 'pf') + arr(335, 158, 224, 280, 'pf') + t(300, 236, 'the same one', { s: 14, c: 'pf', w: 700 })) +
        frag(3, box(100, 392, 220, 50, 'd', { fo: 0.03, rx: 8, dash: 1, l: 'a second logger?', ls: 15, lc: 'd' }) + cross(336, 424, 'r', 26) +
          t(40, 470, 'new Singleton outside the class:', { s: 15, m: 0, c: 'r' }) + t(40, 492, 'won’t compile', { s: 15, c: 'r', w: 700 })) +
        frag(4, t(440, 480, 'built on first use: unused modules cost nothing', { s: 15, c: 'p' }) + t(440, 504, 'one serial port, many users: one instance for all', { s: 15, c: 'pf', w: 600 }));
    } });

  add({ s: 6, ti: 'A back door to private data', b: '3.9',
    tech: 'Left: log.c inside its teal wall, static struct sLogStruct gLogData;. A dim note on the right: C++ would use a friend class. Step 1: LogInternalState() types in under it, returning &gLogData; a lilac hatch opens in the wall. Step 2: a test harness (clipboard icon) reaches through the hatch. Step 3: another module borrows the RAM through it. Step 4: the rule: don’t drop static; hand out a pointer, sparingly, and guard it.',
    mo: ['Private data in its wall.', 'A function that returns a pointer.', 'A test reaches in.', 'Or the RAM is borrowed.', 'Use it sparingly; guard it.'],
    vo: "Sometimes you need to get in from outside. To test the module from a harness, or to borrow its RAM for something else. In C++ you'd make a friend class. {s1} In C, don't drop static. Leave the data private, and add a function that returns a pointer to it. {s2} Now a test can reach through that one hatch and inspect the state. {s3} Or another part of the system can borrow that memory while logging isn't using it. {s4} It's a back door, so use it sparingly. And guard it.",
    why: 'Sharing private state on purpose, through one visible function.',
    svg: () => hd('A back door') +
      box(40, 110, 480, 220, 'pf', { fo: 0.04, rx: 10, sw: 3 }) + t(58, 136, 'log.c', { s: 15, c: 'pf', w: 700, m: 1 }) +
      cc(64, 156, ['static struct sLogStruct gLogData;', '+1struct sLogStruct* LogInternalState() {', '+1    return &gLogData;', '+1}'], { s: 15, gut: 'aiii' }) +
      cap(600, 136, 'in C++: a friend class', { s: 15 }) +
      frag(1, R_(512, 196, 18, 54, 'sp', 0.6, { rx: 3, sw: 2 }) + t(540, 186, 'the hatch', { s: 15, c: 'sp', w: 700 })) +
      frag(2, clipboard(800, 214, { l: 'test harness' }) + arr(764, 214, 536, 214, 'sp', { dash: 1 }) + t(650, 204, 'inspect the state', { a: 'middle', s: 14, c: 'sp' })) +
      frag(3, cells(620, 300, ['', '', '', ''], { w: 50, h: 34, c: 'sp' }) + t(620, 360, 'another module borrows the RAM', { s: 15, c: 'sp' }) +
        PA('M 616 317 C 570 317, 560 240, 534 236', 'sp', { sw: 2, dash: 1 })) +
      frag(4, t(40, 430, 'Don’t drop static. Hand out a pointer.', { s: 22, w: 700 }) + t(40, 466, 'Use it sparingly, and guard it.', { s: 20, c: 'sp', w: 700 })) });

  const GUARD = ['static struct sLogStruct gLogData;', 'struct sLogStruct* LogInternalState() {', '#if PRODUCTION', '#error "Internal state of logging protected!"', '#else', '    return &gLogData;', '#endif /* PRODUCTION */', '}'];
  add({ s: 6, ti: 'Pause: does production build?', b: '3.9',
    tech: 'Left: the guarded LogInternalState (15 px), the #if … #endif lines on a lilac bar. Right: build setting PRODUCTION = 1, and a teal note: nothing in the product calls LogInternalState(). The question. ' + PAUSE + ' Step 2: the #error line lights red; a terminal shows error: "Internal state of logging protected!"; ✗ production build. Step 3: PRODUCTION = 0: ✓ the development build, the back door works.',
    mo: ['Does the production build succeed?', 'Pause: 4 s.', 'No: #error fires because the code is there.', 'The development build goes through.'],
    vo: "Here's the guarded version. If PRODUCTION is set, the preprocessor stops with an error; otherwise the function returns the pointer. Build the product with PRODUCTION set to one. Nothing in the product calls this function. Does the build succeed? {s1} <gap 4> {s2} No. The preprocessor runs before anything is compiled. It reaches the pound-error line and stops the build. The error fires just because the code is there. {s3} So the back door can't ship by accident: to build the product, you take the function out. With PRODUCTION at zero, the development build goes through.",
    why: 'Pause beat 2: the preprocessor acts on the code that is there, not the code that runs.',
    svg: () => hd('Your turn') +
      cc(40, 100, GUARD, { s: 15, gut: 'aiiiiiii', hl: [2, 3, 4, 5, 6], hc: 'sp' }) +
      cap(540, 120, 'build setting', { s: 14 }) + pill(540, 130, 'PRODUCTION = 1', 'sp', { s: 16, m: 1, fo: 0.25 }) +
      note(540, 184, 400, 62, 'nothing in the product calls\nLogInternalState()', 'pf', { s: 16 }) +
      t(540, 300, 'Does the production build', { s: 24, w: 700 }) + t(540, 332, 'succeed?', { s: 24, w: 700, c: 'a' }) +
      ringAt(1) +
      frag(2, cc(40, 100, GUARD, { s: 15, only: 'hl', hl: [3], hc: 'r' }) +
        tty(40, 360, 600, 74, [[['log.c: error: ', 'r'], ['"Internal state of logging protected!"', 'p']]], { s: 15 }) +
        verdict(680, 402, 'FAIL', { l: 'production build', ls: 16 })) +
      frag(3, pill(40, 462, 'PRODUCTION = 0', 'sp', { s: 16, m: 1, fo: 0.2 }) + verdict(230, 484, 'PASS', { l: 'development build: the back door works', ls: 16 }) +
        t(40, 530, 'The back door can’t ship by accident: to build the product, take it out.', { s: 16, c: 'p' })) });

  /* ============ S7 · Model, view, controller ============ */
  const CB = [400, 112, 200, 64], VB = [120, 380, 200, 64], MB = [680, 380, 200, 64];
  add({ s: 7, ti: 'Model, view, controller', b: '3.10',
    tech: 'A triangle built one box at a time: Model (blue, bottom right: data, state, the algorithm; music player: song database + codec), View (paper, bottom left: what goes in and comes out; buttons and sensors in, a screen out), Controller (teal, top: the glue). Steps 4–6: the six labelled arrows draw on in pairs, each in its sender’s colour: change display / user action (button press); change state, take action / notify errors; notify data change / request data and state.',
    mo: ['The algorithm boxes are left.', 'The model.', 'The view.', 'The controller.', 'Controller and view.', 'Controller and model.', 'Model and view.'],
    vo: "The low-level boxes have interfaces now. What's left are the algorithm boxes, and you want those kept apart. Model-view-controller does that. {s1} The model is the data, the state and the logic: often the algorithm that makes the product special. In a music player, the song database and the codec. {s2} The view is what goes in and comes out. Here the user may be hardware: buttons and sensors in, a screen out. {s3} The controller is the glue. It turns a button press into an event for the model. {s4} The controller changes the display; the view reports what the user did. {s5} The controller changes the model's state; the model reports errors back. {s6} And the model tells the view when data changes, while the view asks the model for data and state.",
    why: 'The three parts of MVC and the six messages between them.',
    svg: () => {
      const [cx, cy, cw, ch] = CB, [vx, vy, vw, vh] = VB, [mx, my, mw, mh] = MB;
      return hd('Model, view, controller') + sub('Left to design: the algorithm boxes. Keep them as separate as possible.') +
        frag(1, mod(mx, my, mw, mh, 'Model', { c: 'app', ls: 20 }) + t(mx + mw / 2, 470, 'data, state, the algorithm', { a: 'middle', s: 15 }) +
          t(mx + mw / 2, 492, 'music player: song database + codec', { a: 'middle', s: 14, c: 'd' })) +
        frag(2, mod(vx, vy, vw, vh, 'View', { c: 'p', ls: 20 }) + t(vx + vw / 2, 470, 'what goes in and comes out', { a: 'middle', s: 15 }) +
          t(vx + vw / 2, 492, 'buttons, sensors in · a screen out', { a: 'middle', s: 14, c: 'd' })) +
        frag(3, mod(cx, cy, cw, ch, 'Controller', { c: 'if', ls: 20 }) + t(cx - 14, 136, 'the glue: a button press', { a: 'end', s: 15 }) +
          t(cx - 14, 158, 'becomes an event for the model', { a: 'end', s: 15, c: 'd' })) +
        frag(4, parr(cx + 40, cy + ch + 4, vx + 130, vy - 6, 9, 'pf', 'p') + t(262, 262, 'change display', { a: 'end', s: 15, c: 'pf', w: 600 }) +
          t(262, 284, 'user action (button press)', { a: 'end', s: 15, c: 'p', w: 600 })) +
        frag(5, parr(cx + cw - 40, cy + ch + 4, mx + 70, my - 6, 9, 'pf', 'ex') + t(738, 262, 'change state / take action', { s: 15, c: 'pf', w: 600 }) +
          t(738, 284, 'notify errors', { s: 15, c: 'ex', w: 600 })) +
        frag(6, arr(vx + vw + 6, vy + 22, mx - 6, my + 22, 'p', { sw: 2.2, h: 10 }) + arr(mx - 6, my + 44, vx + vw + 6, vy + 44, 'ex', { sw: 2.2, h: 10 }) +
          t(500, vy + 12, 'request data and state', { a: 'middle', s: 15, c: 'p', w: 600 }) + t(500, vy + 66, 'notify data change', { a: 'middle', s: 15, c: 'ex', w: 600 }));
    } });

  // a miniature MVC: C top, V bottom left, M bottom right; arrows from 'cv vc cm mc mv vm'
  const mini = (x, y, set, noC) => {
    const C = [x + 80, y, 60, 34], V = [x, y + 116, 60, 34], M = [x + 160, y + 116, 60, 34];
    const bx = (b, l, c, o = {}) => box(b[0], b[1], b[2], b[3], c, { fo: 0.16, rx: 6, l, ls: 16, ...o });
    const A = { cv: [[x + 92, y + 36], [x + 36, y + 114]], cm: [[x + 128, y + 36], [x + 184, y + 114]], vm: [[x + 62, y + 127], [x + 158, y + 127]] };
    const one = (k, rev, c) => { const [[a, b], [p, q]] = A[k]; const L = Math.hypot(p - a, q - b), ox = -(q - b) / L * 5, oy = (p - a) / L * 5;
      return rev ? arr(p - ox, q - oy, a - ox, b - oy, c, { sw: 2, h: 8 }) : arr(a + ox, b + oy, p + ox, q + oy, c, { sw: 2, h: 8 }); };
    return bx(C, 'C', 'pf', { op: noC ? 0.35 : 1 }) + bx(V, 'V', 'p') + bx(M, 'M', 'ex') + (noC ? cross(x + 110, y + 26, 'r', 30) : '') +
      (set.includes('cv') ? one('cv', 0, 'pf') : '') + (set.includes('vc') ? one('cv', 1, 'p') : '') +
      (set.includes('cm') ? one('cm', 0, 'pf') : '') + (set.includes('mc') ? one('cm', 1, 'ex') : '') +
      (set.includes('vm') ? one('vm', 0, 'p') : '') + (set.includes('mv') ? one('vm', 1, 'ex') : '');
  };
  add({ s: 7, ti: 'Many MVCs', b: '3.10',
    tech: 'Four miniature triangles in a row, each landing at its step with a caption: (1) the one drawn, six arrows; (2) the model takes data only from the controller: no view → model arrow, model → view stays, controller ↔ model both ways; (3) controller is a translator: no view–model arrows; (4) model-view: the C box crossed out, V ↔ M both ways. Step 4: a dictionary card, sanguine. Step 5: read the arrows, not the name.',
    mo: ['The version drawn.', 'Model takes data only from the controller.', 'Controller as translator.', 'No controller: model-view.', 'Like "sanguine".', 'Read the arrows.'],
    vo: "Everyone agrees model-view-controller has three parts. That may be the only thing they agree on. Here's the version just drawn. {s1} In another, the model takes data only from the controller. The view no longer asks the model directly. {s2} In another, the controller is a translator, and the view and the model never talk at all. {s3} And some drop the controller entirely: a model-view pattern. {s4} The name is like the word sanguine, which can mean murderous, or cheerfully optimistic. Either way, it's about someone's mood. {s5} So when someone says M-V-C, read the arrows, not the name.",
    why: 'MVC is a family; the arrows say which member is meant.',
    svg: () => {
      const X = [40, 280, 520, 760], Y = 128;
      const capn = (i, a, b) => t(X[i] + 110, 312, a, { a: 'middle', s: 15, w: 600 }) + (b ? t(X[i] + 110, 332, b, { a: 'middle', s: 15, w: 600 }) : '');
      return hd('Many MVCs') +
        mini(X[0], Y, 'cv vc cm mc mv vm') + capn(0, 'the one drawn') +
        frag(1, mini(X[1], Y, 'cv vc cm mc mv') + capn(1, 'model takes data', 'only from the controller')) +
        frag(2, mini(X[2], Y, 'cv vc cm mc') + capn(2, 'controller is', 'a translator')) +
        frag(3, mini(X[3], Y, 'mv vm', true) + capn(3, 'model-view:', 'no controller')) +
        frag(4, box(40, 380, 520, 120, 'p', { fo: 0.05, rx: 8 }) + t(62, 418, 'sanguine', { s: 24, w: 800, it: 1 }) +
          t(62, 450, '(1) murderous    (2) cheerfully optimistic', { s: 17 }) + t(62, 480, 'either way, it’s about someone’s mood', { s: 15, c: 'd' })) +
        frag(5, t(780, 430, 'Read the arrows,', { a: 'middle', s: 28, w: 800, c: 'a' }) + t(780, 466, 'not the name.', { a: 'middle', s: 28, w: 800, c: 'a' }));
    } });

  add({ s: 7, ti: 'Same model, two worlds', b: '3.10, 3.11',
    tech: 'Centre: one blue Model box, shared. Left, "on the device": a view wired in copper to slate hardware (buttons, display, DAC with a gold audio wave). Step 1: the embedded reason, as a caption. Step 2: right, "on a PC": a second view wired to three file icons (input, display, DAC files); the model is the same object in both halves. Step 3: the takeaway banner.',
    mo: ['On the device: the view is hardware.', 'If the algorithm only talks to a view…', 'On a PC: the same model, with files.', 'Run the real algorithm on your desk.'],
    vo: "Here's why this matters in embedded work. On the device, the view is hardware: the buttons, the display, the DAC that drives the speaker. {s1} If the algorithm only ever talks to a view, the view doesn't have to be the hardware. {s2} On a PC, the same model can read its inputs from files, and write its outputs to files. {s3} Put every input and output of the algorithm behind a view, and you can run the real algorithm on your desk.",
    why: 'The embedded payoff of MVC: the algorithm can leave the hardware.',
    svg: () => hd('Same model, two worlds') +
      t(40, 124, 'on the device', { s: 18, c: 's', w: 800 }) +
      [['buttons', 150], ['display', 222], ['DAC', 294]].map(([l, y]) => box(40, y, 130, 48, 's', { fo: 0.14, rx: 6, l, ls: 15, lc: 'p' }) + wire([[170, y + 24], [230, y + 24]])).join('') +
      analog(40, 350, 130, 34, u => Math.sin(u * 18) * 0.8) +
      mod(230, 150, 120, 192, 'view', { c: 'p' }) + arr(352, 232, 418, 232, 'pf') + arr(418, 262, 352, 262, 'pf') +
      mod(420, 206, 160, 82, 'Model', { c: 'app', ls: 20, sub: 'the algorithm' }) +
      line(500, 110, 500, 196, 'k', { dash: 1, sw: 1.5 }) + line(500, 300, 500, 410, 'k', { dash: 1, sw: 1.5 }) +
      frag(1, t(500, 446, 'If the algorithm only talks to a view, the view can be something other than the hardware.', { a: 'middle', s: 17, c: 'p' })) +
      frag(2, t(640, 124, 'on a PC', { s: 18, c: 'p', w: 800 }) + arr(582, 232, 648, 232, 'pf') + arr(648, 262, 582, 262, 'pf') +
        mod(650, 150, 120, 192, 'view', { c: 'p' }) +
        [['input file', 150], ['display file', 222], ['DAC file', 294]].map(([l, y]) => line(772, y + 24, 812, y + 24, 'p', { sw: 2 }) + fileIc(816, y + 1, 'p', l.replace(' ', '\n'), { s: 13, ly: 18 })).join('')) +
      frag(3, banner('Put every input and output behind a view, and run the real algorithm on your desk.', { label: 'The payoff', c: 'ex', y: 486, tx: 150 })) });

  /* ============ S8 · The sandbox ============ */
  // the music-player sandbox; st: steps for [controller, UI view, DAC view, boundary]; o.out: fade everything but the model at that step
  const sandbox = (st = [0, 0, 0, 0], o = {}) => {
    const out = s => o.out ? fragOut(o.out, s) : s;
    const MODEL = box(520, 250, 440, 112, 'ex', { fo: 0.1, rx: 8 }) + t(536, 276, 'Model', { s: 18, c: 'ex', w: 800 }) +
      t(536, 304, 'class player: SetAudioID(id), Play()', { s: 14, m: 1 }) + t(536, 326, 'Play() { buf = readAudio(handle)', { s: 14, m: 1 }) +
      t(536, 346, '         writeDAC(buf) }', { s: 14, m: 1 });
    return MODEL +
      out(frag(st[0], mod(390, 100, 240, 70, 'Controller', { c: 'if', sub: 'sends actions to the model' }) + clock(664, 128) +
        t(686, 133, 'virtual system time', { s: 13, c: 'a', w: 600 }) +
        arr(540, 172, 540, 248, 'pf') + arr(600, 248, 600, 172, 'ex') +
        t(530, 214, 'change state: play song', { a: 'end', s: 13, c: 'pf', w: 600 }) + t(612, 214, 'notify: song complete', { s: 13, c: 'ex', w: 600 }))) +
      out(frag(st[1], fileIc(40, 152, 'p', 'File: Button\npresses', { s: 13, ly: 18 }) + arr(58, 200, 58, 246, 'p', { sw: 2 }) +
        mod(40, 250, 200, 70, 'UI view', { c: 'p', sub: 'reads in · writes out' }) + arr(58, 322, 58, 366, 'p', { sw: 2 }) +
        fileIc(40, 370, 'p', 'File: Virtual\ndisplay', { s: 13, ly: 18 }) +
        PA('M 200 248 V 120 H 386', 'p', { sw: 2 }) + arr(370, 120, 388, 120, 'p', { sw: 2, h: 9 }) + t(230, 112, 'button pressed', { s: 13, c: 'p', w: 600 }) +
        PA('M 388 150 H 226 V 240', 'pf', { sw: 2 }) + arr(226, 230, 226, 248, 'pf', { sw: 2, h: 9 }) + t(236, 142, 'update UI, time update', { s: 13, c: 'pf', w: 600 }) +
        arr(518, 276, 242, 276, 'ex', { sw: 2 }) + t(380, 268, 'model changed / update display', { a: 'middle', s: 13, c: 'ex', w: 600 }) +
        arr(242, 306, 518, 306, 'p', { sw: 2 }) + t(380, 326, 'get current state', { a: 'middle', s: 13, c: 'p', w: 600 }))) +
      out(frag(st[2], arr(650, 364, 650, 428, 'ex', { sw: 2 }) + t(640, 402, 'model changes as song plays', { a: 'end', s: 13, c: 'ex', w: 600 }) +
        mod(560, 430, 180, 56, 'DAC view', { c: 'p', sub: 'writes all it’s sent' }) + arr(742, 458, 786, 458, 'p', { sw: 2 }) +
        fileIc(790, 436, 'p', 'File: Bitstream\nsent to DAC', { s: 13, ly: 18 }))) +
      frag(st[3], R_(508, 236, 464, 140, 'g', 0, { rx: 10, dash: 1, sw: 2 }));
  };
  add({ s: 8, ti: 'A sandbox for a music player', b: '3.11',
    tech: 'The music-player sandbox redrawn in the series colours, built in order. mo[0]: the blue Model with its player class (SetAudioID(id), Play(); Play() reads audio and calls writeDAC(buf), the seam the DAC view supplies). Step 1: the teal Controller with a gold clock (virtual system time); change state: play song / notify: song complete. Step 2: the UI view with File: Button presses in and File: Virtual display out; button pressed / update UI, time update; model changed / update display, get current state. Step 3: the DAC view and File: Bitstream sent to DAC; model changes as song plays. Step 4: a dashed line round the model, its labels still hidden.',
    mo: ['The model: a player class.', 'The controller, with virtual time.', 'The UI view and its files.', 'The DAC view and its file.', 'One dashed line.'],
    vo: "Here's a sandbox for a music player. In the middle, the model: a player class. Set the audio ID, then play: read the audio, and write it to the DAC. {s1} The controller sends actions to the model and keeps a virtual system time. Play the song; the model reports back, song complete. {s2} The UI view reads a file of button presses, passes them on, and writes what it would have shown into a virtual display file. {s3} The DAC view writes everything sent to the DAC into a file: the bitstream. {s4} And one dashed line splits the picture in two.",
    why: 'A full sandbox, part by part, before the question of what is real.',
    svg: () => hd('The sandbox: a music player') + sandbox([1, 2, 3, 4]) });

  add({ s: 8, ti: 'Pause: what gets replaced?', b: '3.11',
    tech: 'The whole sandbox from the previous frame, the dashed line round the model still unlabelled. Bottom left: the question. ' + PAUSE + ' Step 2: the line’s labels appear: Keep (green, use unmodified) by the model, Replace (sandbox-only code) bottom left; the two views, the controller, the files and their arrows fade, and slate hardware takes their places: buttons, a display, a DAC with a speaker wave; device versions of the views and controller as dashed teal boxes. The model does not move. Step 3: the point.',
    mo: ['Which boxes get replaced?', 'Pause: 4 s.', 'Everything but the model.', 'The tested code is the shipped code.'],
    vo: "Now move this from the PC to the real player. Which boxes get replaced, and which must stay exactly as they are? {s1} <gap 4> {s2} Everything but the model. The model is kept, unmodified. The views, the controller and the files are sandbox-only code; on the device, real buttons, a real display and a real DAC take their place. {s3} That's the point: the code you tested on the PC is the code that ships. And the parts you replace need strict interfaces.",
    why: 'Pause beat 3: the keep/replace line is the reason for the sandbox.',
    svg: () => hd('Your turn') + sandbox([0, 0, 0, 0], { out: 2 }) +
      fragOut(2, t(40, 470, 'Moving to the real player: which boxes', { s: 20, w: 700 }) + t(40, 498, 'get replaced, and which stay exactly as they are?', { s: 20, w: 700, c: 'a' })) +
      ringAt(1) +
      frag(2, t(964, 230, 'Keep: use unmodified', { a: 'end', s: 16, c: 'g', w: 800 }) +
        box(40, 150, 200, 56, 's', { fo: 0.16, rx: 6, l: 'buttons', ls: 16, lc: 'p' }) + box(40, 370, 200, 56, 's', { fo: 0.16, rx: 6, l: 'display', ls: 16, lc: 'p' }) +
        mod(40, 260, 200, 60, 'UI view · device', { c: 'if', dash: 1, ls: 15 }) + mod(390, 100, 240, 70, 'controller · device', { c: 'if', dash: 1, ls: 16 }) +
        mod(560, 430, 180, 56, 'DAC view · device', { c: 'if', dash: 1, ls: 15 }) + box(790, 430, 150, 56, 's', { fo: 0.16, rx: 6, l: 'DAC', ls: 16, lc: 'p' }) +
        analog(800, 500, 130, 24, u => Math.sin(u * 20) * 0.8) +
        t(40, 476, 'Replace: sandbox-only code', { s: 18, c: 'r', w: 800 }) + t(40, 500, 'both views, the controller, the files', { s: 15, c: 'd' })) +
      frag(3, t(40, 536, 'The code you tested on the PC is the code that ships.', { s: 17, c: 'g', w: 700 })) });

  const IN = ['{d|Time, Action, Variable arguments // comment}', '{a|00:00.00}, PowerOnClean           {d|// do all of the initialization}', '{a|00:01.00}, PlayPressed            {d|// no action, no song loaded}',
    '{a|00:02.00}, Search, {st|"Still Alive"}  {d|// expect list back based on available matches}', '{a|00:02.50}, PlayPressed            {d|// expect song to be played}'];
  const OUT = ['{d|Time, Subsystem, Log message}', '{a|00:00.01}, System, Initialization: sandbox version 1.3.45', '{a|00:01.02}, Controller, Minor error: no song loaded',
    '{a|00:02.02}, Controller, 4 songs found for {st|"Still Alive"} search, selecting ID {sp|0x1234}', '{a|00:02.51}, Controller, Loading player class to play ID {sp|0x1234}'];
  const DT = ['+10 ms', '+20 ms', '+20 ms', '+10 ms'];
  add({ s: 8, ti: 'The script and the log', b: '3.11',
    tech: 'Top: the input file as a script card (times gold, comments dim, as the source writes it). Below: the output log card, header only. Steps 1–4: each input line lights (gold bar) and its output line appears in the log, a gold "+10 ms" / "+20 ms" tag at its right (output follows input by 10–20 ms, checked). Step 5: two captions: print the song ID on every line; same script, same result, every run.',
    mo: ['The script: times and actions.', 'Power on: the sandbox version.', 'Play with no song: minor error.', 'Search: 4 found, one selected.', 'Play: load the player.', 'Same script, same result.'],
    vo: "To drive the sandbox, write an input file like a movie script: a time, an action, any arguments. {s1} At zero, power on. The log shows the system starting: sandbox version one dot three dot forty-five. {s2} At one second, play, with no song loaded: a minor error. {s3} At two seconds, a search: four songs found, one selected by its ID. {s4} Half a second later, play: the controller loads the player for that ID. {s5} If the wrong song plays, print the song ID on every line. And the same script gives the same run every time, so rerun it after every small change.",
    why: 'What a sandbox run looks like, line by line.',
    svg: () => {
      const S = 14, LH = 21, card = (y, rows, title, f) => box(40, y, 720, rows.length * LH + 16, 'k', { fo: 1, fill: '#1b1f27', rx: 10, sw: 1.5 }) + t(42, y - 8, title, { s: 13, c: 'd' }) +
        rows.map((r, i) => frag(f ? f[i] : 0, t(54, y + 8 + S + i * LH, r, { s: S, m: 1, c: 'p' }))).join('');
      const IY = 104, OY = 280;
      return hd('The script, and the log') +
        [1, 2, 3, 4].map(k => frag(k, R_(46, IY + 8 + k * LH - 3, 708, LH, 'a', 0.16, { sw: 0, rx: 4 }))).join('') +
        card(IY, IN, 'input: a script of what the user does') +
        card(OY, OUT, 'output: what the system did', [0, 1, 2, 3, 4]) +
        DT.map((d, i) => frag(i + 1, t(776, OY + 8 + S + (i + 1) * LH, d, { s: 14, m: 1, c: 'a', w: 700 }))).join('') +
        frag(5, t(40, 452, 'Bug playing the wrong song? Print the song ID on every line.', { s: 18, w: 600 }) +
          t(40, 484, 'Same script, same result, every run: rerun it after every small change.', { s: 18, c: 'g', w: 600 }));
    } });

  add({ s: 8, ti: 'Any scale, at a cost', b: '3.11',
    tech: 'Left: MVC zoomed into one path, a song in memory → the DAC: View (filename in · bitstream out), Model (the conversion: logic and data), Controller (file handler), joined by plain lines. Step 1: the controller’s note: it changes between platforms. Step 2: a teal note on inputs and lower sandboxes. Step 3: right, a gold card: what a sandbox costs. Step 4: the closing pair of lines.',
    mo: ['MVC on one small path.', 'The file handler is what changes.', 'Inputs, and lower sandboxes.', 'What a sandbox costs.', 'A trade, and a design question.'],
    vo: "The pattern works at any scale. Say you only want to test the code that sends a song from memory to the DAC. Then the file name in and the bitstream out are the view, and the conversion is the model. {s1} The file handler is the controller, because that's what changes between PC and device. {s2} Some inputs need their own interface object, or several files. {s3} But a sandbox costs time, and a PC isn't the device: an int may be a different width, and the compiler may behave differently. Hold off unless the algorithm is complex, or the hardware is far away. {s4} Building it now is a trade. Being able to build one is a design question.",
    why: 'MVC at a small scale, and an honest account of the sandbox’s cost.',
    svg: () => hd('Any scale, at a cost') + sub('Zoom in on one path: a song in memory → the DAC.') +
      line(170, 176, 158, 290, 'd', { sw: 2 }) + line(320, 176, 414, 290, 'd', { sw: 2 }) + line(276, 325, 296, 325, 'd', { sw: 2 }) +
      mod(140, 110, 220, 64, 'Controller', { c: 'if', sub: 'file handler' }) +
      mod(40, 290, 236, 70, 'View', { c: 'p', sub: 'filename in · bitstream out' }) +
      mod(296, 290, 236, 70, 'Model', { c: 'app', sub: 'conversion logic + data' }) +
      frag(1, t(372, 136, 'changes between', { s: 15, c: 'pf', w: 700 }) + t(372, 156, 'PC and device', { s: 15, c: 'pf', w: 700 })) +
      frag(2, note(40, 392, 470, 92, 'Some inputs need their own interface object,\nor more than one file. A sandbox lower down\nputs more code in the model, and tests more of it.', 'pf', { s: 15 })) +
      frag(3, box(560, 110, 400, 270, 'a', { fo: 0.07, rx: 8 }) + t(580, 140, 'What a sandbox costs', { s: 19, c: 'a', w: 800 }) +
        t(580, 176, '· time to build', { s: 16 }) + t(580, 208, '· a PC isn’t the device: an int’s width', { s: 16 }) + t(594, 230, 'and the compiler may differ', { s: 16 }) +
        t(580, 262, '· build one if the algorithm is complex,', { s: 16 }) + t(594, 284, 'or the hardware is far off', { s: 16 }) +
        t(580, 318, '· either way: design so you could', { s: 16, w: 700 })) +
      frag(4, t(560, 440, 'Building it now is a trade.', { s: 20, w: 700 }) + t(560, 472, 'Being able to is a design question.', { s: 20, w: 700, c: 'ex' })) });

  /* ============ S9 · Back to the sketches ============ */
  const CELL = [[40, 112], [520, 112], [40, 324], [520, 324]], CW = 440, CH = 196;
  add({ s: 9, ti: 'Four sketches, four questions', b: '3.12',
    tech: 'A 2×2 grid of thumbnails, clean vector, in the series colours; each gains its drawing and its question at its step. Context: a device inside its world (person, cloud), a blue "you are here" pin. Block: slate boxes for generic parts, "chip TBD". Organigram: a boss chart, one module with two bosses and a red spark at the shared resource. Layering: a small stack.',
    mo: ['Four sketches of one system.', 'Context: what are we building?', 'Block: what pieces, and what for?', 'Organigram: who is bossing this around?', 'Layering: what can be hidden?'],
    vo: "Now look again at the four standard sketches of a system. Sketches are cheap: change them before you change a system's worth of code. {s1} The context diagram is a you-are-here map: what are we building? It helps when you're talking requirements. {s2} The block diagram shows the pieces and what each is for. Start with generic boxes; the chips will change. {s3} The organigram asks who is bossing this component around. It shows where subsystems fight over a resource, and helps with weird bugs. {s4} The layering diagram shows what can be hidden, and when a module has grown too big. Ask these questions now, while changing an answer costs an eraser.",
    why: 'The design sketches, reread with this video’s ideas.',
    svg: () => {
      const T = ['Context diagram', 'Block diagram', 'Organigram', 'Layering diagram'];
      const Q = [['What are we\nbuilding?', 'a you-are-here map;', 'for requirements'], ['What pieces,\nand what for?', 'generic boxes:', 'chips will change'],
        ['Who is bossing\nthis around?', 'control flow, conflicts,', 'weird bugs'], ['What can\nbe hidden?', 'and which module', 'is too big']];
      const th = [
        (x, y) => `<ellipse cx="${x + 130}" cy="${y + 112}" rx="112" ry="70" fill="none" stroke="${col('d')}" stroke-width="1.8" stroke-dasharray="6 5"/>` +
          box(x + 100, y + 96, 60, 36, 's', { fo: 0.18, rx: 5, l: 'device', ls: 13, lc: 'p' }) + person(x + 50, y + 116, { k: 0.45 }) + cloud(x + 208, y + 108, { k: 0.5 }) +
          PA(`M ${x + 130} ${y + 90} c -10 -12 -12 -18 -12 -24 a 12 12 0 1 1 24 0 c 0 6 -2 12 -12 24 Z`, 'ex', { fill: 'ex', fo: 0.8, sw: 1.5 }) +
          t(x + 148, y + 80, 'you are here', { s: 13, c: 'ex', w: 700 }),
        (x, y) => [['MCU', 20, 44], ['flash', 140, 44], ['display', 20, 114], ['sensor', 140, 114]].map(([l, dx, dy]) => box(x + dx, y + dy, 100, 52, 's', { fo: 0.14, rx: 5 }) +
          t(x + dx + 50, y + dy + 23, l, { a: 'middle', s: 14, c: 'p', w: 700 }) + t(x + dx + 50, y + dy + 42, 'chip TBD', { a: 'middle', s: 13, c: 'd' })).join('') +
          line(x + 120, y + 70, x + 140, y + 70, 'cu', { sw: 2.5 }) + line(x + 70, y + 96, x + 70, y + 114, 'cu', { sw: 2.5 }) + line(x + 120, y + 96, x + 140, y + 114, 'cu', { sw: 2.5 }),
        (x, y) => box(x + 90, y + 40, 80, 30, 'ex', { fo: 0.16, rx: 5, l: 'main', ls: 14, lm: 1 }) +
          box(x + 20, y + 96, 80, 30, 'ex', { fo: 0.16, rx: 5, l: 'ui', ls: 14, lm: 1 }) + box(x + 160, y + 96, 80, 30, 'ex', { fo: 0.16, rx: 5, l: 'audio', ls: 14, lm: 1 }) +
          line(x + 130, y + 70, x + 60, y + 96, 'd') + line(x + 130, y + 70, x + 200, y + 96, 'd') +
          box(x + 90, y + 150, 80, 30, 's', { fo: 0.16, rx: 5, l: 'SPI', ls: 14, lm: 1, lc: 'p' }) + line(x + 60, y + 126, x + 116, y + 150, 'r', { sw: 2.2 }) + line(x + 200, y + 126, x + 144, y + 150, 'r', { sw: 2.2 }) +
          spark(x + 190, y + 166, 'r', 11),
        (x, y) => layers(x + 20, y + 42, 230, ['Application', 'pf|interface', 'ex|drivers', 'hardware'], { h: 32, ih: 22, gap: 6, ls: 14 }),
      ];
      return hd('Four sketches, four questions') +
        CELL.map(([x, y], i) => box(x, y, CW, CH, 'k', { fo: 0.02, rx: 10, sw: 1.5 }) + t(x + 16, y + 26, T[i], { s: 17, w: 700, c: 'p' }) +
          frag(i + 1, th[i](x, y) + t(x + 270, y + 72, Q[i][0], { s: 16, w: 700, c: 'a' }) + t(x + 270, y + 124, Q[i][1], { s: 14, c: 'd' }) + t(x + 270, y + 144, Q[i][2], { s: 14, c: 'd' }))).join('');
    } });

  add({ s: 9, ti: 'Subsystems all the way down', b: '3.12',
    tech: 'Left: a block diagram with one dense box, Audio, packed with inner lines. Step 1: Audio gets a gold dashed outline and is lifted onto its own page (right), where it becomes a fresh block diagram (codec, buffer, DAC, amplifier: generic parts). Step 2: a note: not every diagram is updated with every change; a few become documentation. Step 3: a strip: other ways to draw it, C4 model · 4+1 views.',
    mo: ['A crowded top-level picture.', 'Give the big box its own page.', 'Diagrams are for thinking and talking.', 'Other ways to draw it.'],
    vo: "Systems are made of subsystems, all the way down. Don't cram everything into the top-level picture. {s1} When one box gets crowded, give it its own page, where it becomes a fresh block diagram of its own. {s2} Designs don't stay still, and you don't need to update every diagram with every change. A few become documentation. Most are for your own understanding, and for talking with the team. {s3} And there are other ways to draw an architecture, like the C-four model, or the four-plus-one view model.",
    why: 'Keeps the top-level sketch readable as the design deepens.',
    svg: () => {
      const bx = (x, y, w, h, l) => box(x, y, w, h, 's', { fo: 0.14, rx: 6, l, ls: 15, lc: 'p' });
      return hd('Subsystems all the way down') +
        box(40, 100, 440, 300, 'k', { fo: 0.02, rx: 10, sw: 1.5 }) + t(56, 126, 'the system', { s: 15, c: 'd', w: 700 }) +
        bx(70, 150, 130, 60, 'MCU') + bx(240, 150, 110, 50, 'flash') + bx(70, 300, 110, 50, 'buttons') + bx(370, 150, 90, 50, 'display') +
        wire([[200, 175], [240, 175]]) + wire([[350, 175], [370, 175]]) + wire([[125, 210], [125, 300]]) + wire([[200, 200], [250, 280]]) +
        box(250, 260, 200, 110, 's', { fo: 0.16, rx: 6 }) + t(350, 284, 'Audio', { a: 'middle', s: 16, c: 'p', w: 700 }) +
        [0, 1, 2, 3].map(k => R_(266 + (k % 2) * 92, 296 + Math.floor(k / 2) * 34, 76, 24, 's', 0.2, { rx: 3, sw: 1.2 })).join('') +
        frag(1, box(244, 254, 212, 122, 'a', { fo: 0, rx: 8, dash: 1, sw: 2.5 }) + PA('M 458 300 C 500 300, 500 250, 536 250', 'a', { sw: 2.5 }) + arr(526, 250, 540, 250, 'a') +
          PA('M 540 110 h 390 l 30 30 v 260 h -420 Z', 'p', { fill: 'p', fo: 0.03, sw: 1.8 }) + PA('M 930 110 v 30 h 30', 'p', { sw: 1.8 }) +
          t(560, 140, 'Audio, on its own page', { s: 16, w: 700 }) +
          bx(570, 170, 140, 56, 'codec') + bx(770, 170, 140, 56, 'buffer') + bx(570, 290, 140, 56, 'DAC') + bx(770, 290, 140, 56, 'amplifier') +
          wire([[710, 198], [770, 198]]) + wire([[840, 226], [840, 260], [640, 260], [640, 290]]) + wire([[710, 318], [770, 318]])) +
        frag(2, note(40, 420, 520, 70, 'You don’t update every diagram with every change. A few\nbecome documentation; most are for thinking, and the team.', 'p', { s: 15 })) +
        frag(3, t(600, 450, 'other ways to draw it:', { s: 15, c: 'd' }) + t(600, 478, 'C4 model  ·  4+1 views', { s: 20, w: 700, c: 'ex' }));
    } });

  /* ============ S10 · Outro ============ */
  add({ s: 10, ti: 'Recap', b: '3.13',
    tech: 'Right: the Logging box faint, its teal bar on top and three slate pipes under it (serial, LED, RAM). Left: four recap rows build, each with a colour chip, a bold title and a line: teal init, blue one line of code, lilac static, green keep the model.',
    mo: ['One interface, any pipe.', 'Init that can run twice.', 'Requirements become one line.', 'Hide state; share it on purpose.', 'Keep the model, replace the rest.'],
    vo: "So: one interface, any pipe. {s1} Start every interface with an init. A good one can run twice, and it initializes what it depends on. {s2} Requirements become one line of code: log, with a subsystem, a level and a message. The pipe underneath can change. {s3} Hide state with static, and share it on purpose: one structure, a singleton, or a guarded back door. {s4} And keep the model, replace the rest. Model-view-controller turns your product's algorithm into something you can run in a sandbox, on a PC.",
    why: 'The video in four lines.',
    svg: () => {
      const R = (f, y, c, title, body) => frag(f, R_(40, y - 22, 10, 52, c, 0.9, { rx: 2, sw: 0 }) + t(66, y, title, { s: 20, w: 700 }) + t(66, y + 24, body, { s: 16, c: 'p' }));
      return hd('One interface, any pipe') +
        g(box(700, 150, 250, 34, 'pf', { fo: 0.2, rx: 5, l: 'Log(sys, level, msg)', ls: 14, lm: 1 }) + mod(700, 192, 250, 90, 'Logging', { c: 'app', ls: 20 }) +
          [['serial', 700], ['LED', 790], ['RAM', 880]].map(([l, x]) => line(x + 35, 284, x + 35, 320, 'cu', { sw: 2.5 }) + box(x, 320, 70, 40, 's', { fo: 0.16, rx: 5, l, ls: 14, lc: 'p' })).join(''), { op: 0.5 }) +
        R(1, 130, 'pf', 'Start every interface with an init', 'one that can run twice, and inits what it depends on') +
        R(2, 220, 'ex', 'Requirements become one line of code', 'Log(sys, level, msg): the pipe underneath can change') +
        R(3, 310, 'sp', 'Hide state with static; share it on purpose', 'one structure, a singleton, or a guarded back door') +
        R(4, 400, 'g', 'Keep the model, replace the rest', 'MVC lets the product’s algorithm run in a sandbox on a PC');
    } });

  add({ s: 10, ti: 'A question worth answering', b: '3.13',
    tech: 'Centre: a flat conference-phone icon; above it the question "Describe the architecture of this phone." A short silent beat (2 s, no ring). Step 1: outputs (speaker, display) right and inputs (buttons, microphone) left as slate boxes with copper lines; the cable at the bottom, both ways. Step 2: under the microphone a small ADC box with a gold "?", and "power button → software?". Step 3: teal driver bars along the bottom, blue objects above, one marked "reuse in the next phone" (made-up details allowed). Step 4: the end band: draw it, even badly; Purpose-Built · video 3 of 11.',
    mo: ['Describe the architecture of this phone.', 'Inputs and outputs.', 'How does each piece work?', 'Drivers below, objects above.', 'Draw it. Purpose-Built · video 3 of 11.'],
    vo: "Here's a question worth being able to answer. Pick an object in the room, say a conference phone, and describe its architecture. <gap 2> {s1} Start with what goes in and out. The speaker and display are outputs; the buttons and microphone are inputs; the cable is both. {s2} Then ask how each piece works. How does the power button reach the software? A microphone means an analog-to-digital converter. {s3} Drivers at the bottom, objects above, and notice what you could reuse in the next phone. Make up the details you don't know. {s4} And draw it, even badly. The drawing is the answer.",
    why: 'An open question for the viewer to try with what the video taught.',
    svg: () => {
      const PX = 500, PY = 236;
      return hd('A question worth answering') +
        t(500, 104, 'Describe the architecture of this phone.', { a: 'middle', s: 24, w: 700, c: 'a' }) + confPhone(PX, PY) +
        frag(1, box(80, 160, 150, 44, 's', { fo: 0.14, rx: 6, l: 'buttons', ls: 15, lc: 'p' }) + box(80, 250, 150, 44, 's', { fo: 0.14, rx: 6, l: 'microphone', ls: 15, lc: 'p' }) +
          box(770, 160, 150, 44, 's', { fo: 0.14, rx: 6, l: 'speaker', ls: 15, lc: 'p' }) + box(770, 250, 150, 44, 's', { fo: 0.14, rx: 6, l: 'display', ls: 15, lc: 'p' }) +
          wire([[232, 182], [400, 210]]) + wire([[232, 272], [390, 250]]) + wire([[600, 210], [768, 182]]) + wire([[610, 250], [768, 272]]) +
          wire([[PX, 300], [PX, 330]]) + t(PX + 10, 324, 'cable: in and out', { s: 14, c: 'cu', w: 700 }) +
          t(155, 146, 'inputs', { a: 'middle', s: 14, c: 'd', w: 700 }) + t(845, 146, 'outputs', { a: 'middle', s: 14, c: 'd', w: 700 })) +
        frag(2, box(105, 312, 100, 34, 's', { fo: 0.2, rx: 5, l: 'ADC ?', ls: 15, lm: 1, lc: 'a' }) + line(155, 296, 155, 312, 'cu', { sw: 2.5 }) +
          t(770, 326, 'power button', { s: 14, c: 'p' }) + t(770, 344, '→ software?', { s: 14, c: 'a', w: 700 })) +
        frag(3, [['UI', 80], ['call control', 270], ['contacts', 460], ['networking', 650]].map(([l, x]) => mod(x, 362, 170, 40, l, { c: 'app', ls: 15 })).join('') +
          box(80, 410, 740, 30, 'pf', { fo: 0.2, rx: 5, l: 'drivers: keys · audio in · audio out · display · network', ls: 14 }) +
          box(646, 358, 178, 48, 'g', { fo: 0, rx: 10, sw: 2.6 }) + pill(836, 367, 'reuse next time', 'g', { s: 13 })) +
        frag(4, R_(0, 456, 1000, 106.5, DARK, 0.97, { sw: 0, rx: 0 }) + t(500, 498, 'Draw it, even badly: the drawing is the answer.', { a: 'middle', s: 22, w: 700 }) +
          t(500, 532, 'Purpose-Built · video 3 of 11', { a: 'middle', s: 15, c: 'd' }));
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
