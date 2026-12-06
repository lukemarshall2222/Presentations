/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 8)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from.
   Nothing was compiled or run. The pseudocode is the source's, laid out as on its pages, with the outline's corrections:
   bool (not boolean), the ISR heading "(rising edge: on release)", "reset the counter (to 5)", "rising-edge" (not falling-edge).
   The one-line volatile declaration and the injection sketch are the video's own, minimal and marked as such (OUTLINE §10).
   The bouncy trace (cold open, three views, interrupt ticks) has 5 bounces as the button goes down and 4 rising edges as it
   comes up (the release edge plus 3 bounces): 5 + 4 = 9 rising edges, and the counters on screen say 9. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, ring, check, cross, cc, code, panel, note, cells, chip,
    mcu, wire, led, button, res, gnd, vcc, reg, scope, wave, analog, mod, layers, person, col, n1, pl, R_, C_, PA, BG } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'The output side', fam: 'sp' },
    { id: 'S2', name: 'A button on the board', fam: 'cu' },
    { id: 'S3', name: 'Polling, or an interrupt', fam: 'ex' },
    { id: 'S4', name: 'Edges, a flag, volatile', fam: 'rd' },
    { id: 'S5', name: 'Configuring the interrupt', fam: 'hw' },
    { id: 'S6', name: 'Debouncing', fam: 'a' },
    { id: 'S7', name: 'Which LED?', fam: 'ok' },
    { id: 'S8', name: 'Dependency injection', fam: 'pf' },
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
  const ringAt = f => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }));
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of silence (<gap 4>). Only the ring moves during the pause.';
  // pseudocode card: one colour (paper), role gutter, coloured border
  const pseudo = (x, y, lines, o = {}) => code(x, y, lines, 'p', { s: 15, ...o });
  // a finger pointing down, its tip at (x, y) (local helper: the kit has no finger icon)
  const finger = (x, y, o = {}) => {
    const C = col(o.c || 'p'), k = o.k || 1;
    return g(`<rect x="-12" y="-66" width="24" height="66" rx="12" fill="${BG}" stroke="none"/>` +
      `<rect x="-12" y="-66" width="24" height="66" rx="12" fill="${C}" fill-opacity=".22" stroke="${C}" stroke-width="2.2"/>` +
      `<rect x="-7" y="-22" width="14" height="15" rx="5" fill="${C}" fill-opacity=".35" stroke="${C}" stroke-width="1.5"/>` +
      `<path d="M-7 -40 H7 M-7 -46 H7" stroke="${C}" stroke-width="1.4" opacity=".6"/>`, { x, y, k });
  };
  // a bouncy digital trace (local helper, so the edges can be counted and marked). Box (x, y, w, h), high at the top.
  // o: f, r (fall and release times, 0 … 1), nf bounces after the fall, nr bounces after the release, bw / bwr chatter widths px.
  // Returns { s, up: [x of every rising edge], dn: [x of every falling edge] }.
  const chatter = (x, y, w, h, o = {}) => {
    const H = y, L = y + h, pts = [[x, H]], up = [], dn = [];
    const wts = n => { const a = []; for (let j = 0; j < n; j++) a.push(0.72 ** j); const s = a.reduce((p, q) => p + q, 0); return a.map(v => v / s); };
    const xf = x + o.f * w; pts.push([xf, H], [xf, L]); dn.push(xf);
    let xx = xf;
    wts(o.nf || 0).forEach(k => { const u = k * (o.bw || 80); xx += u * 0.55; pts.push([xx, L], [xx, H]); up.push(xx); xx += u * 0.45; pts.push([xx, H], [xx, L]); dn.push(xx); });
    const xr = x + o.r * w; pts.push([xr, L], [xr, H]); up.push(xr);
    xx = xr;
    wts(o.nr || 0).forEach(k => { const u = k * (o.bwr || o.bw || 80); xx += u * 0.55; pts.push([xx, H], [xx, L]); dn.push(xx); xx += u * 0.45; pts.push([xx, L], [xx, H]); up.push(xx); });
    pts.push([x + w, H]);
    return { s: pl(pts, o.c || 'a', { sw: o.sw || 2.4 }), up, dn };
  };
  // a keyboard and a stopwatch (local icons)
  const keyboard = (x, y) => {
    let s = R_(x - 90, y - 40, 180, 80, 's', 0.12, { rx: 10, sw: 2.2 });
    for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) s += R_(x - 80 + c * 18 + r * 4, y - 30 + r * 18, 13, 13, 's', 0.3, { rx: 2, sw: 1 });
    return s + R_(x - 46, y + 24, 92, 10, 's', 0.3, { rx: 3, sw: 1 });
  };
  const stopwatch = (x, y) => C_(x, y, 36, 's', 0.12, { sw: 2.5 }) + R_(x - 7, y - 50, 14, 10, 's', 0.4, { rx: 2, sw: 1.5 }) +
    line(x, y, x + 18, y - 20, 'a', { sw: 3 }) + C_(x, y, 3.5, 'a', 1, { sw: 0 }) +
    [0, 90, 180, 270].map(a => { const r = a * Math.PI / 180; return line(x + 30 * Math.sin(r), y - 30 * Math.cos(r), x + 34 * Math.sin(r), y - 34 * Math.cos(r), 's', { sw: 2 }); }).join('');
  // a car, side view, facing right, with an engine bay at the front (local icon)
  const car = (x, y, c = 'ex') => {
    const C = col(c);
    return `<path d="M${x - 120} ${y + 16} V${y - 18} Q${x - 120} ${y - 28} ${x - 108} ${y - 30} L${x - 70} ${y - 32} L${x - 44} ${y - 66} H${x + 28} L${x + 56} ${y - 32} L${x + 110} ${y - 26} Q${x + 124} ${y - 22} ${x + 124} ${y - 8} V${y + 16} Z" fill="${C}" fill-opacity=".16" stroke="${C}" stroke-width="2.5" stroke-linejoin="round"/>` +
      `<path d="M${x - 36} ${y - 58} H${x - 6} V${y - 34} H${x - 54} Z M${x + 4} ${y - 58} H${x + 24} L${x + 42} ${y - 34} H${x + 4} Z" fill="${C}" fill-opacity=".25" stroke="${C}" stroke-width="1.5"/>` +
      C_(x - 72, y + 18, 20, 's', 0.3, { sw: 2.5 }) + C_(x + 74, y + 18, 20, 's', 0.3, { sw: 2.5 }) + C_(x - 72, y + 18, 6, 's', 0.8, { sw: 0 }) + C_(x + 74, y + 18, 6, 's', 0.8, { sw: 0 });
  };
  // the title band
  const titleCard = () => R_(0, 196, 1000, 160, '#111318', 0.96, { rx: 0, sw: 0 }) + t(500, 282, 'Every Button Bounces', { a: 'middle', s: 58, w: 800 }) +
    t(500, 324, 'Purpose-Built · video 8 of 11', { a: 'middle', s: 18, c: 'd' });
  // a bracket under a span: ticks at both ends and a label below
  const span = (x1, x2, y, label, c = 'a', o = {}) => PA(`M${n1(x1)} ${n1(y - 6)} V${n1(y)} H${n1(x2)} V${n1(y - 6)}`, c, { sw: 2 }) +
    (label ? t((x1 + x2) / 2, y + (o.dy || 18), label, { a: 'middle', s: o.s || 14, c, w: 700, m: o.m }) : '');

  /* ---------------- shared pseudocode (the source's, as laid out on its pages) ---------------- */
  const LOOP1 = ['main:', '  initialize LED', '  initialize button', 'loop:', '  if button pressed, turn LED off', '  else toggle LED', '  do nothing for a period of time', '  repeat'];
  const LOOP2 = ['loop:', '  if button pressed, turn LED off', '  else', '    if enough time has passed,', '      toggle LED', '      clear how much time has passed', '  repeat'];
  const LOOP3 = ['loop:', '  if button not pressed, toggle LED', '  do nothing for a period of time', '  repeat'];
  const ISR = ['interrupt on a button press (rising edge: on release):', '  set global button pressed = true'];
  const LOOPF = ['loop:', '  if global button pressed,', '    set the delay period (reset or decrease it)', '    set global button pressed = false', '    turn LED off',
    '  if enough time has passed,', '    toggle LED', '    clear how much time has passed', '  repeat'];
  const READ = ['read button:', '  if raw reading is the same as debounced button value,', '    reset the counter (to 5)', '  else', '    decrement the counter',
    '    if the counter is zero,', '      set debounced button value to raw reading', '      set changed to true', '      reset the counter (to 5)'];
  const MAINL = ['main loop:', '  if time to read button,', '    read button', '    if button changed and button is no longer pressed,', '      set button changed to false',
    '      set the delay period (reset or halve it)', '  if time to toggle the LED,', '    toggle LED', '  repeat'];
  const MAINV = MAINL.map((l, i) => i === 5 ? '      change LED variable' : l);
  const GA = n => 'a'.repeat(n);

  /* ============ S0 · Cold open ============ */
  // the board: chip, LED on IO1_2, button on IO2_2
  const M1 = { pins: { r: ['IO1_2', 'IO2_2'] }, w: 220, h: 150, sub: 'microcontroller' }, M1X = 70, M1Y = 150;
  add({ s: 0, ti: 'One tap, nine presses', b: '8.1',
    tech: 'Left: the board. A slate chip with two copper pins: IO1_2 → 1 kΩ → LED (lit, "blinking") → ground; IO2_2 → push button → ground. Right: a blue code card "// on every rising edge of the pin: presses = presses + 1;" and a big mono counter "presses: 0". Step 1: a flat finger presses the button (button drawn pressed). Step 2: the counter jumps 0 → 9 (red), with a row of nine rose count cells 1 … 9 under it (in the deck the cells tick in one by one). Step 3: the caption.',
    mo: ['A board: an LED blinking, a button.', 'A finger taps the button, once.', 'The counter rattles up to 9.', 'One tap, nine presses.'],
    vo: "Here's a small board: a microcontroller, an LED blinking on one pin, and a push button on another. {s1} Tap the button, once. {s2} The code adds one to a counter on every rising edge of the button's pin. One tap, and the counter runs up to nine. {s3} You pressed once. The code counted nine presses. What happened?",
    why: 'A familiar bug as the hook: one press, many counts.',
    svg: () => {
      const [ax, ay] = mcu.pin(M1X, M1Y, M1, 'r', 0), [bx, by] = mcu.pin(M1X, M1Y, M1, 'r', 1);
      return hd('One tap') + mcu(M1X, M1Y, M1) +
        wire([[ax, ay], [340, ay]]) + res(372, ay, { l: '1 kΩ' }) + wire([[404, ay], [430, ay]]) + led(462, ay, { on: 1, l: 'LED' }) + wire([[494, ay], [530, ay]]) + gnd(530, ay) +
        t(462, 246, 'blinking', { a: 'middle', s: 13, c: 'a' }) +
        wire([[bx, by], [330, by], [330, 330], [368, 330]]) + wire([[432, 330], [470, 330]]) + gnd(470, 330) + t(400, 372, 'button', { a: 'middle', s: 14, c: 'p', w: 600 }) +
        fragOut(1, button(400, 330)) + frag(1, button(400, 330, { pressed: 1 }) + finger(400, 302)) +
        cc(600, 124, ['// on every rising edge of the pin:', 'presses = presses + 1;'], { s: 15, gut: ' a' }) +
        t(600, 252, 'presses:', { s: 32, m: 1, w: 700 }) + fragOut(2, t(790, 252, '0', { s: 32, m: 1, w: 800 })) +
        frag(2, t(790, 252, '9', { s: 40, m: 1, w: 800, c: 'r' }) + cells(600, 286, ['1', '2', '3', '4', '5', '6', '7', '8', '9'], { w: 34, h: 34, gap: 4, c: 'rd', s: 16 })) +
        frag(3, t(500, 470, 'You pressed once. The code counted nine.', { a: 'middle', s: 26, w: 700 }));
    } });

  const SC = { x: 60, y: 100, w: 600, h: 300 };
  add({ s: 0, ti: 'The pin, zoomed in', b: '8.1',
    tech: 'A scope screen (60, 100, 600 × 300). Step 1: the gold trace of the tap: high, then 5 bounces as the button goes down, low, then the release edge and 3 bounces (local chatter helper); "press" and "release" rose labels under the two bursts. Step 2: every rising edge gets a rose tick numbered 1 … 9 (5 at the press, 4 at the release). Right column: "9 rising edges for one press". Step 3: "Every mechanical button bounces." Step 4: the title band, Every Button Bounces · Purpose-Built · video 8 of 11.',
    mo: ['A scope on the button pin.', 'Not one clean step: chatter at both ends.', 'Nine rising edges.', 'Every button bounces.', 'Every Button Bounces · video 8 of 11.'],
    vo: "Put a scope on the button's pin, and zoom in on that tap. {s1} It isn't one clean step down and back up. It chatters at both ends, as the contacts bounce. {s2} Count the rising edges: five going down, four more coming back up. Nine. {s3} You pressed once; the pin said nine. Every mechanical button bounces, and software has to work out what the person meant. {s4} This video is about reading a button, and then using it to choose which LED to drive.",
    why: 'Shows the cause, names the video.',
    svg: () => {
      const ch = chatter(SC.x + 20, 150, SC.w - 40, 170, { f: 0.2, r: 0.62, nf: 5, nr: 3, bw: 170, bwr: 120 });
      return hd('The pin, zoomed in') + scope(SC.x, SC.y, SC.w, SC.h, { ch: 'button pin' }) +
        frag(1, ch.s + t(250, 386, 'press', { a: 'middle', s: 15, c: 'rd', w: 700 }) + t(510, 386, 'release', { a: 'middle', s: 15, c: 'rd', w: 700 }) +
          t(700, 160, 'Not one clean step:', { s: 18, w: 700 }) + t(700, 186, 'it chatters at both ends.', { s: 17 })) +
        frag(2, ch.up.map((x, i) => line(x, 128, x, 142, 'rd', { sw: 2.5 }) + t(x, 124, String(i + 1), { a: 'middle', s: 13, m: 1, c: 'rd', w: 700 })).join('') +
          t(700, 250, '9', { s: 44, m: 1, w: 800, c: 'r' }) + t(740, 238, 'rising edges', { s: 17, w: 700 }) + t(740, 260, 'for one press', { s: 16, c: 'd' })) +
        frag(3, t(360, 460, 'Every mechanical button bounces.', { a: 'middle', s: 26, w: 700, c: 'a' })) +
        frag(4, titleCard());
    } });

  /* ============ S1 · Refresher ============ */
  const RO = { n: 8, cw: 28 };
  add({ s: 1, ti: 'The output side, in three pictures', b: '8.2',
    tech: 'Three strips. Left (registers): an 8-bit lilac P1OUT row, bits numbered from the right, all 0; a small LED. Step 1: line "P1OUT |= BIT2;" and bit 2 fills (gold), the LED lights; "BIT2 = 1 << 2 = 0x04". Step 2: "P1OUT &= ~BIT2;" and bit 2 empties, the LED goes dark. Middle (step 3): ioMapping_v1.h (LED_PORT 1, LED_PIN 2) and ioMapping_v2.h (LED_PIN 3, highlighted): one header per board. Right (step 4): layers main / LED facade (LEDInit · LEDBlink) / I/O module (IOSetDir · IOToggle) / processor. Step 5: the caption.',
    mo: ['P1OUT: eight bits, all clear.', '|= BIT2 sets bit 2: the LED lights.', '&= ~BIT2 clears it: dark.', 'The pin lives in one header per board.', 'Layers: main never touches a register.', 'Now the input.'],
    vo: "First, the output side, in three pictures. A pin is a bit in a register, like P1OUT here. {s1} P1OUT |= BIT2 sets bit two, and the LED lights. {s2} P1OUT &= ~BIT2 clears it, and the LED goes dark. {s3} Which pin the LED uses lives in one header per board: pin two on one board, pin three on the next. {s4} And the rest of the code never touches a register: main asks a facade to blink, and only the I-O module talks to the processor. {s5} That was the output side. Now the input.",
    why: 'The one-frame refresher the input side builds on.',
    svg: () => {
      const RX = 54, RY = 158, cx2 = reg.cx(RX, RO, 2);
      return hd('The output side') +
        t(40, 98, 'A pin is a bit', { s: 18, w: 700, c: 'sp' }) +
        reg(RX, RY, { ...RO, bits: 0, name: 'P1OUT', np: 'top' }) +
        frag(1, fragOut(2, reg(RX, RY, { ...RO, bits: 0x04, only: [2], hi: [2] }))) +
        cc(40, 222, ['+1P1OUT |= BIT2;', '+2P1OUT &= ~BIT2;'], { s: 15, gut: 'rr' }) +
        frag(1, t(40, 306, 'BIT2 = 1 << 2 = 0x04', { s: 14, m: 1, c: 'sp' })) +
        led(130, 372, { l: 'LED' }) + frag(1, fragOut(2, led(130, 372, { l: 'LED', on: 1 }))) +
        line(332, 86, 332, 420, 'k', { sw: 1.5 }) + line(664, 86, 664, 420, 'k', { sw: 1.5 }) +
        frag(3, t(352, 98, 'One header per board', { s: 18, w: 700, c: 'ex' }) +
          cc(352, 150, ['#define LED_PORT 1', '#define LED_PIN  2'], { s: 15, title: 'ioMapping_v1.h' }) +
          cc(352, 256, ['#define LED_PORT 1', '#define LED_PIN  3'], { s: 15, title: 'ioMapping_v2.h', hl: [1] }) +
          t(352, 354, 'ioMapping.h includes one of them', { s: 14, c: 'd' })) +
        frag(4, t(684, 98, 'Layers hide it', { s: 18, w: 700, c: 'pf' }) +
          layers(684, 124, 280, ['main', 'facade: LEDInit · LEDBlink', 'I/O: IOSetDir · IOToggle', 'processor'], { ls: 15 })) +
        frag(5, t(500, 490, 'That was the output side. Now the input.', { a: 'middle', s: 24, w: 700 }));
    } });

  /* ============ S2 · A button on the board ============ */
  const RP = ['ADC3/IO2_3', 'IO1_3', 'SCLK/IO1_2', 'ADC2/IO2_2', 'AREF', 'ADC1/IO2_1'], RPN = ['12', '11', '10', '9', '8', '7'];
  const M4 = { w: 380, h: 230, l: '', pins: { r: RP } }, M4X = 120, M4Y = 100;
  add({ s: 2, ti: 'A button, a pin and a pull-up', b: '8.3',
    tech: 'Redrawn schematic. A wide slate chip (no logo) with six right-hand pins as read from the page (12 ADC3/IO2_3 … 7 ADC1/IO2_1), pin numbers above the stubs. The LED circuit on pin 10 (SCLK/IO1_2): LED → 1 kΩ → ground. Step 1: pin 9 (ADC2/IO2_2) boxed gold, a copper wire to switch S1 and on to ground; caption under the chip: pin 9 is also ADC2. Step 2: inside the chip, an internal pull-up resistor from the pin up to 3V3, labelled; "pin = 1" in gold by the wire. Step 3: an aside box: the mirror circuit, switch to 3V3 and a pull-down to ground, "the same idea, upside down"; footnote on microamps.',
    mo: ['The chip, pins 7–12, the LED on pin 10.', 'S1 on pin 9 (IO2_2), to ground.', 'An internal pull-up holds the pin at 1.', 'Pull-downs: the same idea, upside down.'],
    vo: "Now the input. Here's the chip, pins seven to twelve down its right side, with the LED on pin ten. {s1} The button, S1, goes on pin nine: port two, pin two. Pressed, it connects the pin to ground. Pin nine can also be an analog input, so make sure it's set up as plain I-O. {s2} Released, nothing drives the pin at all. That's what the internal pull-up is for: a resistor inside the chip, up to the supply, that holds an input pin at one. {s3} Most chips also have pull-downs; then the switch goes to power instead. And pull-ups draw a little current, so a low-power design turns off the ones it doesn't need.",
    why: 'The hardware of an input: where the button goes, and why the pin has a value when nobody presses.',
    svg: () => {
      const P = i => mcu.pin(M4X, M4Y, M4, 'r', i), [lx, ly] = P(2), [bx, by] = P(3);
      return hd('A button on the board') + mcu(M4X, M4Y, M4) + t(140, 128, 'microcontroller', { s: 14, c: 'd', w: 600 }) +
        RPN.map((n, i) => t(i === 1 || i === 4 ? 448 : 400, P(i)[1] + 5, n, { a: 'end', s: 13, m: 1, c: 'd' })).join('') +
        wire([[lx, ly], [548, ly]]) + led(580, ly, { l: 'LED' }) + wire([[612, ly], [638, ly]]) + res(670, ly, { l: '1 kΩ' }) + wire([[702, ly], [740, ly]]) + gnd(740, ly) +
        frag(1, box(406, by - 13, 90, 25, 'a', { fo: 0.14, rx: 5 }) + wire([[bx, by], [560, by], [560, 330], [588, 330]]) + button(620, 330, { l: 'S1' }) + wire([[652, 330], [700, 330]]) + gnd(700, 330) +
          cap(120, 372, 'Pin 9 is also ADC2: make sure it is set up as I/O.')) +
        frag(2, vcc(330, 154, { l: '3V3' }) + res(330, 186, { v: 1 }) + wire([[330, 218], [330, by], [384, by]], { j: [[384, by]] }) +
          t(256, 182, 'internal', { s: 14, c: 'p', w: 600 }) + t(256, 200, 'pull-up', { s: 14, c: 'p', w: 600 }) +
          t(574, 272, 'pin = 1', { s: 16, m: 1, c: 'a', w: 700 })) +
        frag(3, box(770, 236, 190, 272, 'd', { fo: 0.04, rx: 10, dash: 1 }) + t(784, 260, 'pull-down instead', { s: 15, w: 700 }) +
          vcc(865, 306, { l: '3V3' }) + button(865, 338, { v: 1 }) + wire([[865, 370], [865, 380]]) + wire([[865, 376], [800, 376]], { j: [[865, 376]] }) + t(786, 368, 'pin', { s: 13, m: 1, c: 'cu' }) +
          res(865, 412, { v: 1 }) + gnd(865, 444) + t(884, 416, 'pull-down', { s: 13, c: 'd' }) + t(784, 496, 'same idea, upside down', { s: 14, c: 'a', it: 1 }) +
          cap(40, 534, 'Pull-ups draw a few microamps: a low-power design turns off the ones it doesn’t need.', { s: 15 }));
    } });

  const M5 = { w: 230, h: 240, l: '', pins: { r: ['IO2_2'] } };
  add({ s: 2, ti: 'Pause: what does IOGet return?', b: '8.3',
    tech: 'Left: the button circuit, simplified: the chip with IO2_2 and its internal pull-up to 3V3, the wire to S1 and ground; under it "IO2_2 level: 1" in gold. Right: the three setup steps as a checklist. Step 1: a teal-gutter card "bool IOGet(uint8_t port, uint8_t pin);" (bool, not the source\'s boolean). Step 2: a finger holds the button; the question box. Step 3: ring. Step 4: the switch closes, the path from pin to ground turns gold, the level drops to 0 (fade swap), stamp "false", "pressed = low · active low". ' + PAUSE,
    mo: ['The input pin, and three setup steps.', 'bool IOGet(port, pin).', 'Button held down: what does IOGet(2, 2) return?', 'Pause: 4 s.', 'false: pressed is low. Active low.'],
    vo: "Setting the pin up takes three steps: add it to the I-O map header, make it an input that no other peripheral is using, and turn on a pull-up if it needs one. {s1} Then a function to read it: I-O get returns true if the pin is high, false if it's low. {s2} Now hold the button down. What does I-O get, port two, pin two, return? {s3} <gap 4> {s4} False. The button ties the pin to ground, so it reads low. That's called active low.",
    why: 'Pause beat 1: the viewer works out that a pressed button reads as false.',
    svg: () => {
      const [px, py] = mcu.pin(40, 100, M5, 'r', 0);
      const path = c => wire([[px, py], [320, py], [320, 330], [338, 330]], { c }) + wire([[402, 330], [430, 330]], { c });
      return hd('Reading the button') + mcu(40, 100, M5) + t(56, 322, 'microcontroller', { s: 13, c: 'd', w: 600 }) +
        vcc(170, 143, { l: '3V3' }) + res(170, 175, { v: 1 }) + wire([[170, 207], [170, py], [210, py]], { j: [[210, py]] }) + t(62, 180, 'pull-up', { s: 14, c: 'p', w: 600 }) +
        path() + gnd(430, 330) + t(410, 312, 'S1', { s: 14, m: 1, c: 'p', w: 600 }) + fragOut(4, button(370, 330)) +
        t(40, 396, 'IO2_2 level:', { s: 16, c: 'd' }) + fragOut(4, t(150, 400, '1', { s: 34, m: 1, c: 'a', w: 800 })) +
        t(480, 110, 'Setting up an input pin', { s: 20, w: 700 }) +
        t(480, 146, '1  Add it to the I/O map header.', { s: 16 }) + t(480, 174, '2  Make it an input, not part of another peripheral.', { s: 16 }) + t(480, 202, '3  Turn on a pull-up, if it needs one.', { s: 16 }) +
        frag(1, cc(480, 246, ['bool IOGet(uint8_t port, uint8_t pin);'], { s: 15, gut: 'i', title: 'read the pin: true = high, false = low' })) +
        frag(2, finger(370, 304) + box(480, 320, 470, 78, 'a', { fo: 0.06 }) + t(500, 350, 'Button held down.', { s: 18, w: 700 }) +
          t(500, 380, 'What does {sp|IOGet(2, 2)} return?', { s: 18 })) + ringAt(3) +
        frag(4, path('a') + button(370, 330, { pressed: 1, c: 'a' }) + t(150, 400, '0', { s: 34, m: 1, c: 'a', w: 800 }) +
          stamp(590, 456, 'false', 'a', { s: 26 }) + t(690, 448, 'pressed = low', { s: 18, w: 700, c: 'a' }) + t(690, 474, 'that’s active low', { s: 16, c: 'p' }) +
          cap(40, 520, 'Holding the button ties the pin to ground.'));
    } });

  // the architecture with the button (redrawn): links as elbows, like the page
  const ARCH = (o = {}) => {
    const L = (pts, c = 'd') => pl(pts, c, { sw: 2.2 });
    const btn = mod(830, 210, 130, 46, 'Button') + L([[800, 143], [895, 143], [895, 208]], o.bc || 'd') + L([[830, 236], [792, 236]], o.bc || 'd') + L([[895, 258], [895, 290], [760, 290], [760, 318]], o.bc || 'd');
    return mod(650, 120, 150, 46, 'Main') +
      L([[650, 143], [565, 143], [565, 208]]) +
      mod(500, 210, 130, 46, 'LED') + L([[632, 236], [658, 236]]) + L([[565, 258], [565, 318]]) +
      box(672, 172, 44, 24, 'pf', { l: 'V1', ls: 13, fo: 0.2, rx: 6 }) + box(728, 172, 44, 24, 'pf', { l: 'V2', ls: 13, fo: 0.2, rx: 6 }) +
      L([[694, 196], [705, 216]]) + L([[750, 196], [740, 216]]) + mod(660, 216, 130, 40, 'I/O mapping', { c: 'if', ls: 15 }) +
      mod(500, 320, 290, 46, 'I/O pin handler', { c: 'if' }) + L([[790, 343], [828, 343]]) +
      mod(830, 320, 130, 46, 'Processor HAL', { c: 'if', ls: 14 }) + L([[895, 366], [895, 398]]) + mod(830, 400, 130, 40, 'processor', { c: 'hw', ls: 15 }) +
      (o.f ? frag(o.f, btn) : btn);
  };
  add({ s: 2, ti: 'A facade for the button', b: '8.3',
    tech: 'Left, bottom up: the pin level IO2_2 = 0 (gold), a teal bar "IOGet(2, 2) → false". Step 1: a teal facade bar over it, "void ButtonInit()  bool ButtonPressed()", with "! → true" inside (the level inverted into the action, true in blue), and a blue main box on top asking ButtonPressed(). Step 2: right, the architecture redrawn: Main; LED; I/O mapping with V1, V2 tabs; I/O pin handler; Processor HAL over the slate processor. Step 3: the Button box and its three links draw in last (blue), tracing the links the LED already had. Step 4: the caption.',
    mo: ['IOGet reports a level: false.', 'The button facade turns it into an action: pressed.', 'The architecture, LED only.', 'The button reuses the same modules.', 'That is what the layers were for.'],
    vo: "I-O get reports the level of the pin, but the rest of the program wants to know what the person did. {s1} So put a facade on top: button init sets the pin up, and button pressed returns true while the button is down, by inverting the level. Nobody else has to remember that pressed means zero. {s2} Here's the architecture: main, the LED module, the I-O mapping header with one version per board, and the pin handler over the processor. {s3} Now add the button. It uses the same mapping and the same pin handler. {s4} That's what the layers were for.",
    why: 'The facade idea, applied to an input; reuse through the layers.',
    svg: () => hd('A facade for the button') +
      t(56, 446, 'IO2_2 level:', { s: 15, c: 'd' }) + t(160, 450, '0', { s: 26, m: 1, c: 'a', w: 800 }) + arr(240, 424, 240, 384, 'd') +
      box(40, 334, 400, 48, 'pf', { fo: 0.2, rx: 6 }) + t(60, 364, 'IOGet(2, 2)  →  false', { s: 16, m: 1, c: 'pf', w: 700 }) +
      frag(1, arr(240, 332, 240, 304, 'd') + box(40, 228, 400, 74, 'pf', { fo: 0.26, rx: 6 }) + t(56, 252, 'button facade', { s: 14, c: 'pf', w: 700 }) +
        t(56, 282, 'void ButtonInit()  bool ButtonPressed()', { s: 14, m: 1 }) + t(424, 252, '! → {ex|true}', { a: 'end', s: 16, m: 1, c: 'a', w: 700 }) +
        arr(240, 226, 240, 190, 'd') + mod(40, 128, 400, 60, 'main: if (ButtonPressed()) …', { lm: 1, ls: 16 })) +
      line(470, 96, 470, 460, 'k', { sw: 1.5 }) +
      frag(2, ARCH({ f: 3, bc: 'ex' })) +
      frag(4, t(500, 508, 'The button reuses what the LED built.', { a: 'middle', s: 22, w: 700 })) });

  /* ============ S3 · Polling, and the first interrupt ============ */
  // a timeline: X0 + k * P are the main loop's checks and toggles
  const TX0 = 160, TP = 250, TW = 780;
  const rowLab = (y, s, c = 'd') => t(140, y, s, { a: 'end', s: 15, c, w: 600 });
  add({ s: 3, ti: 'Poll once a lap', b: '8.4',
    tech: 'Left: the first main loop (pseudocode, blue border). Step 1: a timeline under it. Row "loop": a check-and-toggle tick every lap (160, 410, 660, 910) with a gold "wait" bar between. Row "button": a rose press just after the check at 410 (at 430), held. Row "LED": the LED toggles on at 410 and goes off only at 660. Red bracket from the press to LED-off: "lag: up to one whole delay" (no delay value is given, so none is shown). Step 2: right, a response-time scale 0–300 ms: under 50 ms snappy (green), 100 ms better but noticeable, 250 ms sluggish (red).',
    mo: ['Loop 1: check, toggle, wait.', 'A press just after a check waits a whole delay.', 'How slow is too slow: 50, 100, 250 ms.'],
    vo: "First request: while the button is held down, stop blinking. The simplest main loop: if the button is pressed, turn the LED off, otherwise toggle it, then wait a while. {s1} But the button is checked only once a lap. Press just after a check, and the LED carries on until the wait is over: up to one whole delay. {s2} How much lag is too much? Under fifty milliseconds feels snappy. A hundred, people notice. Two hundred and fifty, a quarter of a second, feels sluggish.",
    why: 'The first polling loop, and the yardstick for response time.',
    svg: () => {
      const xs = [0, 1, 2, 3].map(k => TX0 + k * TP), px = 430, ms = v => 450 + v * 1.6;
      return hd('Poll once a lap') + pseudo(40, 84, LOOP1, { gut: GA(8), bc: 'ex' }) +
        frag(1, rowLab(350, 'loop') + xs.map((x, k) => line(x, 334, x, 360, 'p', { sw: 2.5 }) + (k < 3 ? box(x + 8, 337, TP - 16, 20, 'a', { fo: 0.16, rx: 4, sw: 1.2, l: 'wait', ls: 13 }) : '')).join('') +
          rowLab(404, 'button', 'rd') + line(TX0, 404, TX0 + TW, 404, 'k') + box(px, 396, TX0 + TW - px, 16, 'rd', { fo: 0.25, rx: 4, sw: 1.2 }) + arr(px, 374, px, 394, 'rd') + t(px + 10, 386, 'press', { s: 14, c: 'rd', w: 700 }) +
          rowLab(452, 'LED') + wave(TX0, 436, TW, 30, [[0, 0], [(410 - TX0) / TW, 1], [(660 - TX0) / TW, 0]], { c: 'r' }) +
          span(px, 660, 486, 'lag: up to one whole delay', 'r')) +
        frag(2, t(450, 112, 'How fast must it answer?', { s: 18, w: 700 }) +
          box(ms(0), 186, ms(50) - ms(0), 20, 'g', { fo: 0.4, rx: 3, sw: 0 }) + box(ms(50), 186, ms(250) - ms(50), 20, 'a', { fo: 0.25, rx: 0, sw: 0 }) + box(ms(250), 186, ms(300) - ms(250), 20, 'r', { fo: 0.4, rx: 3, sw: 0 }) +
          [0, 50, 100, 250].map(v => line(ms(v), 182, ms(v), 212, 'p', { sw: 1.5 }) + t(ms(v), 230, v ? v + ' ms' : '0', { a: 'middle', s: 13, m: 1, c: 'p' })).join('') +
          t(ms(25), 172, 'snappy', { a: 'middle', s: 14, c: 'g', w: 700 }) + t(ms(100) - 4, 172, 'better, still noticeable', { s: 14, c: 'a', w: 700 }) + t(ms(275), 172, 'sluggish', { a: 'middle', s: 14, c: 'r', w: 700 }) +
          cap(450, 262, 'A quarter of a second, and it feels broken.', { s: 14 }));
    } });

  add({ s: 3, ti: 'Poll all the time', b: '8.4',
    tech: 'Left: the second main loop as laid out on the page (the else wraps the timing check). Right: "Check the button every lap; toggle only when enough time has passed". Timeline as before, but the loop row is a dense comb of tiny checks (every 12 px); toggles still every 250 px (gold). Step 1: the press at 430 is caught at the very next check; the LED goes off at once (tiny green bracket "next check"). Step 2: "polling: keep asking" in blue, and a mono line "button pressed? no no no no no … yes".',
    mo: ['Loop 2: check constantly.', 'The press is caught at the next check.', 'Polling: keep asking.'],
    vo: "Second try: check constantly. If the button is pressed, turn the LED off; otherwise, toggle only when enough time has passed. {s1} Now a press is caught at the very next check, and the LED goes off at once. {s2} This continuous asking is called polling. It's easy to read, top to bottom. But the loop spends its life asking a question whose answer is almost always no.",
    why: 'Polling, named; its strength and its cost.',
    svg: () => {
      const xs = [0, 1, 2, 3].map(k => TX0 + k * TP), px = 430;
      let comb = ''; for (let x = TX0; x <= TX0 + TW; x += 12) comb += line(x, 340, x, 354, 'd', { sw: 1.2 });
      return hd('Poll all the time') + pseudo(40, 84, LOOP2, { gut: GA(7), bc: 'ex' }) +
        t(450, 120, 'Check the button every lap.', { s: 18, w: 700 }) + t(450, 146, 'Toggle only when enough time has passed.', { s: 16, c: 'd' }) +
        rowLab(350, 'loop') + comb + xs.map(x => line(x, 330, x, 364, 'a', { sw: 3 })).join('') + t(TX0 + TW, 322, 'gold: toggle · grey: check', { a: 'end', s: 13, c: 'd' }) +
        rowLab(404, 'button', 'rd') + line(TX0, 404, TX0 + TW, 404, 'k') +
        rowLab(452, 'LED') +
        fragOut(1, wave(TX0, 436, TW, 30, [[0, 0], [(410 - TX0) / TW, 1], [(660 - TX0) / TW, 0], [(910 - TX0) / TW, 1]], { c: 'r', op: 0.5 })) +
        frag(1, box(px, 396, TX0 + TW - px, 16, 'rd', { fo: 0.25, rx: 4, sw: 1.2 }) + arr(px, 374, px, 394, 'rd') + t(px + 10, 386, 'press', { s: 14, c: 'rd', w: 700 }) +
          wave(TX0, 436, TW, 30, [[0, 0], [(410 - TX0) / TW, 1], [(436 - TX0) / TW, 0]], { c: 'r' }) + span(px, 440, 486, '', 'g') + t(448, 500, 'caught at the next check', { s: 14, c: 'g', w: 700 })) +
        frag(2, t(450, 204, 'polling: keep asking', { s: 26, w: 800, c: 'ex' }) + t(450, 238, 'button pressed?  no no no no no … {g|yes}', { s: 15, m: 1, c: 'd' }));
    } });

  add({ s: 3, ti: 'Let the button interrupt', b: '8.4',
    tech: 'Left: the third main loop (4 lines). Step 1: under it, a pressed button → rose line → rose ISR box → rose arrow → blue LED module "off". Step 2: right, the architecture (Main; LED and Button; I/O pin handler), and a new rose dashed link from Button to LED with a gold glow behind it: "a new, hidden link". Step 3: the caption.',
    mo: ['Loop 3: almost nothing left.', 'The ISR turns the LED off at once.', 'But Button now reaches into LED.', 'Sometimes that is the price of speed.'],
    vo: "For the fastest response, let the button interrupt the program. The main loop shrinks: if the button's not pressed, toggle, wait, repeat. {s1} When the button is pressed, the hardware pauses the loop and runs a short function, an interrupt service routine, or ISR, which turns the LED off at once. {s2} But now the button code switches off the LED behind the main loop's back: a hidden link between two modules. {s3} Sometimes that's the price of being fast enough.",
    why: 'The interrupt as the fast option, and its coupling cost.',
    svg: () => hd('Let the button interrupt') + pseudo(40, 84, LOOP3, { gut: GA(4), bc: 'ex' }) +
      frag(1, button(84, 300, { pressed: 1 }) + t(84, 340, 'button', { a: 'middle', s: 14, c: 'p', w: 600 }) + wire([[116, 300], [196, 300]], { c: 'rd' }) + arr(170, 300, 198, 300, 'rd') +
        mod(200, 276, 110, 48, 'ISR', { c: 'isr' }) + arr(312, 300, 350, 300, 'rd') + mod(352, 276, 110, 48, 'LED', { sub: 'off' }) +
        t(40, 396, 'The ISR turns the LED off, at once.', { s: 17 })) +
      frag(2, line(490, 96, 490, 440, 'k', { sw: 1.5 }) +
        mod(660, 110, 150, 44, 'Main') + pl([[660, 132], [590, 132], [590, 198]], 'd', { sw: 2.2 }) + pl([[810, 132], [880, 132], [880, 198]], 'd', { sw: 2.2 }) +
        mod(520, 200, 140, 46, 'LED') + mod(810, 200, 140, 46, 'Button') +
        pl([[590, 248], [590, 318]], 'd', { sw: 2.2 }) + pl([[880, 248], [880, 318]], 'd', { sw: 2.2 }) + mod(520, 320, 430, 46, 'I/O pin handler', { c: 'if' }) +
        line(664, 223, 806, 223, 'a', { sw: 10, op: 0.3 }) + arr(806, 223, 664, 223, 'rd', { dash: 1 }) + t(735, 272, 'a new, hidden link', { a: 'middle', s: 15, c: 'rd', w: 700 })) +
      frag(3, t(500, 490, 'Sometimes that’s the price of being fast enough.', { a: 'middle', s: 22, w: 700 })) });

  /* ============ S4 · A momentary press ============ */
  add({ s: 4, ti: 'Edges and levels', b: '8.5',
    tech: 'Top: the new request as gold bars, each half the one before, a rose tap dot by each; the sixth snaps back to full length (green). Step 1: a scope with the ideal button signal: high, falls, low for 50 ms (bracket under the scope), rises. Step 2: the falling edge marked "pressed", the rising edge "released" (rose rings). Step 3: the low stretch shaded rose, labelled "level: low", with a row of rose interrupt ticks all along it; one green tick on the rising edge: "edge: rising, one interrupt, on release".',
    mo: ['Each tap halves the delay.', 'The ideal signal: 50 ms low.', 'Falling edge = press; rising edge = release.', 'Level: many interrupts. Rising edge: one.'],
    vo: "New request: each tap halves the blink delay, and near zero it starts again. {s1} Now the program needs each press and its release. On an ideal button, the pin drops when you press, stays low, here for fifty milliseconds, and comes back up. {s2} With an active-low button, the falling edge is the press, and the rising edge is the release. {s3} Pins can interrupt on an edge, or on a level. On the low level, you get interrupt after interrupt while the button is held. On the rising edge, you get exactly one, when it's let go.",
    why: 'Why the trigger is the rising edge.',
    svg: () => {
      const W0 = 300, WX = 80, WY = 340, WW = 520, WH = 100, xf = WX + 0.3 * WW, xr = WX + 0.7 * WW;
      let ticks = ''; for (let x = xf + 10; x < xr - 4; x += 16) ticks += line(x, 448, x, 462, 'rd', { sw: 2.2 });
      return hd('Edges and levels') +
        [0, 1, 2, 3, 4].map(k => C_(52, 118 + k * 20, 5, 'rd', 0.8, { sw: 0 }) + box(70, 112 + k * 20, W0 / 2 ** k, 12, 'a', { fo: 0.6, rx: 3, sw: 0 })).join('') +
        C_(52, 218, 5, 'rd', 0.8, { sw: 0 }) + box(70, 212, W0, 12, 'g', { fo: 0.6, rx: 3, sw: 0 }) +
        t(420, 140, 'Tap: blink twice as fast.', { s: 18 }) + t(420, 168, 'Near zero: start again.', { s: 18 }) + cap(420, 196, 'rose dot: a tap · bar: the delay', { s: 14 }) +
        frag(1, scope(60, 290, 560, 190, { ch: 'ideal' }) + wave(WX, WY, WW, WH, [[0, 1], [0.3, 0], [0.7, 1]]) + span(xf, xr, 504, '50 ms', 'a', { s: 15 })) +
        frag(2, C_(xf, WY + WH / 2, 12, 'rd', 0.15, { sw: 2.2 }) + t(xf - 16, 328, 'pressed', { a: 'end', s: 14, c: 'rd', w: 700 }) +
          C_(xr, WY + WH / 2, 12, 'rd', 0.15, { sw: 2.2 }) + t(xr + 16, 328, 'released', { s: 14, c: 'rd', w: 700 })) +
        frag(3, box(xf, WY, xr - xf, WH, 'rd', { fo: 0.1, rx: 0, sw: 0 }) + ticks + line(xr, 448, xr, 466, 'g', { sw: 3.5 }) +
          t(660, 330, 'level: low', { s: 18, w: 700, c: 'rd' }) + t(660, 354, 'interrupt after interrupt,', { s: 15 }) + t(660, 374, 'all the time it is held', { s: 15 }) +
          t(660, 424, 'edge: rising', { s: 18, w: 700, c: 'g' }) + t(660, 448, 'one interrupt, on release', { s: 15 }));
    } });

  add({ s: 4, ti: 'The ISR raises a flag', b: '8.5',
    tech: 'Top left: the ISR pseudocode, rose gutter and border, heading corrected to "interrupt on a button press (rising edge: on release):". Step 1: the main loop below it, blue, with the "if global button pressed" block highlighted. Step 2: right, a lilac box "button pressed" (the shared global); a rose arrow in from the ISR ("ISR writes true"), blue arrows out to the loop\'s read and clear lines ("loop reads it, clears it"). Step 3: the caption.',
    mo: ['The ISR only sets a global.', 'The main loop acts on it.', 'One shared flag between them.', 'The button and the LED no longer call each other.'],
    vo: "So the interrupt does almost nothing. On a press, which with a rising-edge trigger means on release, it sets one global: button pressed equals true. {s1} The main loop does the rest: if the global is set, change the delay, clear the global, and turn the LED off. Then toggle the LED when it's time. {s2} Between them sits one shared flag. The interrupt writes it; the loop reads and clears it. {s3} The interrupt raises a flag, and the main loop decides what it means.",
    why: 'The flag pattern: keep the ISR tiny, let the loop decide.',
    svg: () => {
      const LY = 186, ly = i => cc.ly(LY, i, 14);
      return hd('The ISR raises a flag') + pseudo(40, 96, ISR, { s: 14, gut: 'ss', bc: 'rd' }) +
        frag(1, pseudo(40, LY, LOOPF, { s: 14, gut: GA(9), bc: 'ex' }) + cc(40, LY, LOOPF, { s: 14, only: 'hl', hl: [1, 2, 3, 4], hc: 'ex' })) +
        frag(2, box(640, 236, 240, 64, 'sp', { fo: 0.12, rx: 8 }) + t(760, 274, 'button pressed', { a: 'middle', s: 17, m: 1, c: 'sp', w: 700 }) + cap(640, 322, 'one shared global', { s: 13 }) +
          arr(536, 126, 720, 232, 'rd') + t(640, 152, 'ISR writes true', { s: 14, c: 'rd', w: 700 }) +
          arr(638, 284, 470, ly(1), 'ex') + arr(638, 292, 470, ly(3), 'ex') + t(640, 346, 'loop reads it, clears it', { s: 14, c: 'ex', w: 700 })) +
        frag(3, t(500, 450, 'The ISR only raises a flag. The main loop decides what it means.', { a: 'middle', s: 20, w: 700 }) +
          t(500, 480, 'The button and the LED no longer call each other.', { a: 'middle', s: 16, c: 'd' }));
    } });

  add({ s: 4, ti: 'volatile', b: '8.5',
    tech: 'Centre: the flag in RAM (lilac box, value 0); left, the blue main loop; right, the rose ISR. Step 1: the compiler keeps a copy: an arrow "read once" from RAM down to a slate "CPU register: a copy" box (0), and dashed arrows from the copy to the loop, "reads the copy, again and again". Step 2: the ISR writes 1 into RAM (value swaps to gold 1); the copy still says 0: red ✗ "never sees it". Step 3: a lilac "volatile" badge on the RAM box; the copy and its arrows fade out; blue arrows from the loop straight to RAM, ✓. Step 4: the one-line C declaration (the video\'s own, minimal): volatile bool buttonPressed; and the rule. Step 5: the footnote.',
    mo: ['The loop, the flag in RAM, the ISR.', 'The compiler reads it once, into a register.', 'The ISR writes 1; the loop never sees it.', 'volatile: every read goes to memory.', 'volatile bool buttonPressed;', 'Works unoptimized, fails optimized?'],
    vo: "One catch, and it's a C catch. Look at the loop through the compiler's eyes. {s1} Nothing in the loop changes the flag, so an optimizing compiler may read it once, keep a copy in a register, and check that copy forever. {s2} The interrupt sets the flag in memory, but the loop never sees it. {s3} The fix is the keyword volatile: something else can change this, so every read must go to memory. {s4} Every register, and every global shared with an interrupt, gets it. {s5} If code works unoptimized and fails optimized, look for a missing volatile.",
    why: 'volatile, shown as the bug it prevents.',
    svg: () => hd('volatile') +
      mod(60, 250, 180, 60, 'main loop', { sub: 'if (flag) …' }) +
      box(400, 130, 230, 64, 'sp', { fo: 0.1, rx: 8 }) + t(414, 152, 'RAM', { s: 13, c: 'd', w: 600 }) + t(414, 180, 'button pressed', { s: 16, m: 1, c: 'sp' }) +
      fragOut(2, t(612, 180, '0', { a: 'end', s: 20, m: 1, w: 800 })) +
      mod(760, 130, 170, 64, 'ISR', { c: 'isr', sub: 'flag = true' }) +
      frag(1, fragOut(3, box(400, 290, 230, 64, 's', { fo: 0.12, rx: 8 }) + t(414, 312, 'CPU register: a copy', { s: 13, c: 'd', w: 600 }) + t(414, 340, 'button pressed', { s: 16, m: 1, c: 'p' }) +
        t(612, 340, '0', { a: 'end', s: 20, m: 1, w: 800 }) + arr(515, 196, 515, 286, 'sp') + t(526, 246, 'read once', { s: 14, c: 'sp', w: 700 }) +
        arr(398, 306, 244, 272, 'd', { dash: 1 }) + arr(398, 320, 244, 286, 'd', { dash: 1 }) + arr(398, 334, 244, 300, 'd', { dash: 1 }) +
        t(60, 350, 'reads the copy, again and again', { s: 14, c: 'd' }))) +
      frag(2, arr(758, 162, 634, 162, 'rd') + t(696, 150, 'writes 1', { a: 'middle', s: 14, c: 'rd', w: 700 }) + t(612, 180, '1', { a: 'end', s: 20, m: 1, w: 800, c: 'a' }) +
        fragOut(3, cross(660, 330) + t(678, 336, 'still 0: never sees it', { s: 15, c: 'r', w: 700 }))) +
      frag(3, pill(400, 96, 'volatile', 'sp', { m: 1, s: 15 }) + arr(244, 262, 398, 176, 'ex') + arr(244, 274, 398, 188, 'ex') + check(300, 196) + t(40, 232, 'every read goes to memory', { s: 14, c: 'ex', w: 700 })) +
      frag(4, cc(60, 400, ['volatile bool buttonPressed;'], { s: 18, gut: 'a', title: 'in C: one word on the declaration' }) +
        t(440, 418, 'Every register, and every global', { s: 17 }) + t(440, 442, 'shared with an interrupt, gets volatile.', { s: 17 })) +
      frag(5, t(60, 516, 'Works unoptimized, fails optimized? Look for a missing volatile.', { s: 17, c: 'a', w: 700 })) });

  /* ============ S5 · Configuring the interrupt ============ */
  add({ s: 5, ti: 'Configuring the interrupt', b: '8.6',
    tech: 'Top: the teal I/O module, two sections: "pins" (IOSetDir · IOGet · IOToggle) and, step 1, a separate "interrupts" section with the three functions typing in, parameter names in words as in the source. Bottom, three panels. Step 2: trigger grid, edge (rising / falling, small gold waves with an arrow on the edge) and level (high / low, shaded stretch). Step 3: edge · rising lights gold, "our button". Step 4: who gets called: a rose arrow into a teal "callback" socket with a blue function plugged in; a rose arrow into a fixed name plate with your code inside. Step 5: per pin (four pins, four rose lines, four ISRs) vs per bank (four pins merge into one ISR that reads a lilac row of status bits, "which pin?").',
    mo: ['The I/O module: pin functions.', 'A separate section for interrupts.', 'Trigger: edge or level.', 'Our button: edge, rising.', 'A callback, or a fixed handler name.', 'Per pin, or per bank.'],
    vo: "Making a pin interrupt is a separate job from making it an input, so it gets its own functions. Pins that never interrupt never pay for them. {s1} There are three: configure interrupt, with a port, a pin, a trigger type and a trigger state; then enable, and disable. {s2} The trigger type is edge or level. An edge is rising or falling; a level is high or low. {s3} For our button: edge, rising. {s4} When it fires, some systems call a callback you hand over; others call a function with a fixed name, and you fill it in. {s5} And interrupts may be per pin, or one per bank. With one per bank, the handler must work out which pin fired, so per-pin interrupts keep modules more loosely coupled.",
    why: 'The interrupt-setup interface, and the choices behind it.',
    svg: () => {
      const cell = (x, y, kind, lab) => {
        let s = box(x, y, 124, 84, 'd', { fo: 0.04, rx: 6, sw: 1.2 }) + t(x + 62, y + 76, lab, { a: 'middle', s: 14, c: 'p', w: 600 });
        if (kind === 'rise') s += wave(x + 14, y + 14, 96, 36, '0011', { sw: 2.2 }) + arr(x + 62, y + 46, x + 62, y + 18, 'a', { sw: 2, h: 8 });
        if (kind === 'fall') s += wave(x + 14, y + 14, 96, 36, '1100', { sw: 2.2 }) + arr(x + 62, y + 18, x + 62, y + 46, 'a', { sw: 2, h: 8 });
        if (kind === 'high') s += wave(x + 14, y + 14, 96, 36, '0110', { sw: 2.2, shade: 1 });
        if (kind === 'low') s += box(x + 38, y + 14, 48, 36, 'a', { fo: 0.16, rx: 0, sw: 0 }) + wave(x + 14, y + 14, 96, 36, '1001', { sw: 2.2 });
        return s;
      };
      const pinsAt = (x, ys) => ys.map(y => line(x, y, x + 26, y, 'cu', { sw: 5 })).join('');
      const P1 = [298, 318, 338, 358], P2 = [422, 440, 458, 476];
      return hd('Configuring the interrupt') +
        box(40, 76, 826, 158, 'pf', { fo: 0.07, rx: 10 }) + t(56, 102, 'I/O module', { s: 16, c: 'pf', w: 700 }) +
        cap(56, 132, 'pins', { s: 14 }) + ['IOSetDir', 'IOGet', 'IOToggle'].map((f, i) => t(56, 160 + i * 24, f, { s: 15, m: 1 })).join('') +
        frag(1, line(300, 116, 300, 222, 'pf', { sw: 1.5 }) + t(320, 132, 'interrupts: set up separately', { s: 14, c: 'pf', w: 700 }) +
          ['IOConfigureInterrupt(port, pin, trigger type, trigger state)', 'IOInterruptEnable(port, pin)', 'IOInterruptDisable(port, pin)'].map((f, i) => t(320, 160 + i * 24, f, { s: 14, m: 1 })).join('')) +
        frag(2, t(40, 268, 'Trigger', { s: 17, w: 700 }) + t(102, 292, 'edge', { a: 'middle', s: 14, c: 'a', w: 700 }) + t(238, 292, 'level', { a: 'middle', s: 14, c: 'a', w: 700 }) +
          cell(40, 302, 'rise', 'rising') + cell(176, 302, 'high', 'high') + cell(40, 394, 'fall', 'falling') + cell(176, 394, 'low', 'low')) +
        frag(3, box(40, 302, 124, 84, 'a', { fo: 0.12, rx: 6, sw: 3 }) + t(40, 506, 'our button: {a|edge · rising}', { s: 15, w: 700 })) +
        frag(4, line(326, 256, 326, 520, 'k', { sw: 1.5 }) + t(346, 268, 'Who gets called', { s: 17, w: 700 }) +
          arr(346, 326, 386, 326, 'rd') + box(390, 306, 96, 40, 'pf', { fo: 0.12, rx: 6, dash: 1, l: 'callback', ls: 13, lm: 1 }) + box(494, 309, 110, 34, 'ex', { fo: 0.2, rx: 6, l: 'your function', ls: 13 }) +
          cap(346, 372, 'you hand over a function', { s: 14 }) +
          arr(346, 424, 386, 424, 'rd') + box(390, 400, 236, 50, 's', { fo: 0.1, rx: 6 }) + t(402, 420, 'a handler name the vendor chose', { s: 13, c: 'd' }) +
          t(402, 440, '{ your code here }', { s: 13, m: 1, c: 'ex' }) + cap(346, 474, 'you fill in a fixed name', { s: 14 })) +
        frag(5, line(646, 256, 646, 520, 'k', { sw: 1.5 }) + t(666, 268, 'Per pin, or per bank', { s: 17, w: 700 }) +
          pinsAt(666, P1) + P1.map(y => line(694, y, 774, y, 'rd', { sw: 2 }) + box(776, y - 9, 44, 18, 'rd', { fo: 0.2, rx: 3, sw: 1.2 }) + t(798, y + 4.5, 'ISR', { a: 'middle', s: 13, m: 1, c: 'rd' })).join('') +
          t(838, 336, 'per pin', { s: 14, c: 'rd', w: 700 }) +
          pinsAt(666, P2) + P2.map(y => line(694, y, 742, 449, 'rd', { sw: 2 })).join('') + arr(742, 449, 770, 449, 'rd') + box(772, 431, 50, 36, 'rd', { fo: 0.2, rx: 4, l: 'ISR', ls: 13 }) +
          arr(822, 449, 846, 449, 'rd') + reg(850, 437, { n: 4, cw: 22, ch: 24, ng: 0, bits: '0100', idx: false, ds: 13 }) + t(850, 484, 'which pin?', { s: 13, c: 'sp', w: 700 }) +
          t(666, 506, 'per bank: the handler untangles it', { s: 14, c: 'd' }));
    } });

  /* ============ S6 · Debouncing ============ */
  // the analog view of one press: high, a slow sag through the uncertain band, low, a slow climb back
  const lerp = (a, b, u) => a + (b - a) * u;
  const fA = u => {
    const wob = (a, b) => 0.02 * Math.sin((u - a) / (b - a) * Math.PI * 5);
    if (u < 0.155) return 0.9 + 0.01 * Math.sin(u * 60);
    if (u < 0.175) return lerp(0.9, 0.6, (u - 0.155) / 0.02);
    if (u < 0.3) return lerp(0.6, 0.4, (u - 0.175) / 0.125) + wob(0.175, 0.3);
    if (u < 0.32) return lerp(0.4, 0.08, (u - 0.3) / 0.02);
    if (u < 0.68) return 0.08 + 0.01 * Math.sin(u * 60);
    if (u < 0.7) return lerp(0.08, 0.4, (u - 0.68) / 0.02);
    if (u < 0.825) return lerp(0.4, 0.6, (u - 0.7) / 0.125) + wob(0.7, 0.825);
    if (u < 0.845) return lerp(0.6, 0.9, (u - 0.825) / 0.02);
    return 0.9 + 0.01 * Math.sin(u * 60);
  };
  const READS = '1 1 1 ? ? ? 0 0 0 0 0 0 0 ? ? ? 1 1 1'.split(' ');
  add({ s: 6, ti: 'Three views of one press', b: '8.7',
    tech: 'One scope, three traces on the same time axis, labelled at the left. Top: ideal (clean step, 50 ms bracket). Step 1: bouncy digital (5 bounces down, release edge + 3 bounces up). Step 2: analog: a gold line that sags slowly through a shaded band between two dashed thresholds ("uncertain"), stays low, climbs back through it. Step 3: under the scope, one read per sample time (gold dots on the analog trace at the same x): 1 1 1 ? ? ? 0 0 0 0 0 0 0 ? ? ? 1 1 1, the ? cells gold. The reads follow from the drawn curve and match the 19 values read from the page.',
    mo: ['Ideal: one clean step, 50 ms low.', 'Bouncy: bursts of edges at both ends.', 'Analog: a slow sag through an uncertain band.', 'What the input reads: 1, ?, 0, ?, 1.'],
    vo: "Real buttons aren't that clean. Here are three views of one press. On top, the ideal: one clean step down and back up. {s1} In the middle, what a bouncy button gives a digital input: a burst of edges going down, and another coming back up. {s2} At the bottom, the analog view. The voltage sags slowly through a band between high and low, and later climbs back through it. In that band, the logic level is uncertain. {s3} But a digital input must say one or zero, so in the band each reading is a guess: ones, then guesses, zeros, guesses, and ones again.",
    why: 'Why a button needs debouncing: the signal is not digital at the edges.',
    svg: () => {
      const X = 170, W = 640, ux = i => X + W * (i + 0.5) / 19, AY = 290, AH = 120, ay = u => AY + AH - fA(u) * AH;
      const ch = chatter(X, 206, W, 50, { f: 0.18, r: 0.70, nf: 5, nr: 3, bw: 76, bwr: 64 });
      const lab = (y, s) => t(132, y, s, { a: 'end', s: 15, c: 'a', w: 700 });
      return hd('Three views of one press') + scope(150, 92, 680, 340) +
        lab(142, 'ideal') + wave(X, 112, W, 50, [[0, 1], [0.24, 0], [0.76, 1]]) + span(X + 0.24 * W, X + 0.76 * W, 182, '50 ms', 'a', { s: 13, dy: 16 }) +
        frag(1, lab(236, 'bouncy') + ch.s) +
        frag(2, lab(356, 'analog') + R_(150, AY + AH - 0.65 * AH, 680, 0.3 * AH, 'a', 0.08, { rx: 0, sw: 0 }) +
          line(150, AY + AH - 0.65 * AH, 830, AY + AH - 0.65 * AH, 'd', { dash: 1, sw: 1.2 }) + line(150, AY + AH - 0.35 * AH, 830, AY + AH - 0.35 * AH, 'd', { dash: 1, sw: 1.2 }) +
          analog(X, AY, W, AH, fA, { uni: 1, n: 400 }) + t(498, AY + AH - 0.5 * AH + 5, 'uncertain', { a: 'middle', s: 14, c: 'a', w: 700, it: 1 })) +
        frag(3, READS.map((v, i) => C_(ux(i), ay((i + 0.5) / 19), 3.2, 'a', 1, { sw: 0 })).join('') +
          t(132, 472, 'reads', { a: 'end', s: 15, c: 'p', w: 700 }) +
          cells(ux(0) - 15, 450, READS, { w: 30, h: 34, gap: W / 19 - 30, c: 'd', s: 16, hi: Object.fromEntries(READS.map((v, i) => [i, v === '?' ? 'a' : null]).filter(p => p[1])), tc: Object.fromEntries(READS.map((v, i) => [i, v === '?' ? 'a' : 'i'])) }) +
          cap(150, 512, 'In the band, the input has to say 1 or 0, so it guesses.', { s: 15 }));
    } });

  add({ s: 6, ti: 'Don’t interrupt on chatter', b: '8.7',
    tech: 'Top: a scope with the bouncy trace (5 down, release + 3 up). Step 1: a rose tick over every rising edge; a rose ISR box "× 9". Step 2: three red ✗ lines: wasted cycles, phantom presses, possible instability; "Back to polling, on purpose." Step 3: bottom scope, an analog press, gold sample dots at a steady pace. Step 4: a green bracket over a long run of agreeing samples; three boxes: raw reading, counter, debounced value. Step 5: caption: switches have datasheets; batches differ.',
    mo: ['The bouncy signal.', 'Rising-edge interrupts: nine for one press.', 'Wasted cycles, phantom presses: back to polling.', 'Sample at a steady pace.', 'Accept a change only after a run that agrees.', 'Switches have datasheets too.'],
    vo: "What if you interrupt on the rising edge of a bouncy button? {s1} Every bounce has a rising edge, so one press fires the interrupt nine times. {s2} That's wasted cycles and phantom presses, and it can even make the processor unstable. So, back to polling, on purpose. {s3} The fix is debouncing. Sample the pin at a steady pace, several times faster than you need to respond. {s4} Only when enough samples in a row agree, tell the rest of the system. That takes three variables: the raw reading, a counter, and the debounced value. {s5} Switches have datasheets, and batches differ, so don't size this by trying two buttons.",
    why: 'Turns the problem into a method: sample, count, then believe.',
    svg: () => {
      const ch = chatter(80, 130, 520, 80, { f: 0.15, r: 0.6, nf: 5, nr: 3, bw: 130, bwr: 100 });
      const AX = 80, AW = 520, AY = 326, AH = 110, n = 19, sx = i => AX + AW * (i + 0.5) / n, sy = u => AY + AH - fA(u) * AH;
      const vbox = (y, name, desc) => box(660, y, 300, 40, 'ex', { fo: 0.08, rx: 6 }) + t(674, y + 26, name, { s: 16, m: 1, c: 'ex', w: 700 }) + t(946, y + 26, desc, { a: 'end', s: 14, c: 'd' });
      return hd('Don’t interrupt on chatter') + scope(60, 104, 560, 130) + ch.s +
        frag(1, ch.up.map(x => line(x, 112, x, 124, 'rd', { sw: 2.5 })).join('') + mod(660, 116, 110, 50, 'ISR', { c: 'isr' }) + t(786, 152, '× 9', { s: 30, m: 1, c: 'rd', w: 800 })) +
        frag(2, ['wasted cycles', 'phantom presses', 'possible instability'].map((s, i) => cross(672, 200 + i * 24, 'r', 18) + t(690, 206 + i * 24, s, { s: 16, c: 'r' })).join('') +
          t(660, 286, 'Back to polling, on purpose.', { s: 17, w: 700, c: 'ex' })) +
        frag(3, scope(60, 314, 560, 136) + analog(AX, AY, AW, AH, fA, { uni: 1, n: 400 }) +
          Array.from({ length: n }, (_, i) => line(sx(i), AY - 6, sx(i), AY + AH + 6, 'a', { sw: 1, op: 0.35, dash: 1 }) + C_(sx(i), sy((i + 0.5) / n), 3.6, 'a', 1, { sw: 0 })).join('')) +
        frag(4, span(sx(6), sx(12), 314, 'seven agree: now believe it', 'g', { dy: -12 }) +
          vbox(330, 'raw', 'this sample') + vbox(378, 'counter', 'how long it has agreed') + vbox(426, 'debounced', 'what the rest sees')) +
        frag(5, cap(60, 520, 'Switches have datasheets too. Batches differ, so don’t size this by trying two buttons.', { s: 16, c: 'a' }));
    } });

  add({ s: 6, ti: 'Pause: how long is a key down?', b: '8.7',
    tech: 'Left: flat keyboard and stopwatch icons. Right: the question (120 words a minute, 5 characters a word, each key down about half the time). Step 1: ring. Steps 2–5: the arithmetic, one gold mono line per step: 120 × 5 = 600 keys/min · 600 / 60 = 10 keys/s · one key per 100 ms · down half: 50 ms (bigger). Step 6: the conclusion line. ' + PAUSE,
    mo: ['How long is a typed key held down?', 'Pause: 4 s.', '600 keys a minute.', '10 keys a second.', 'One key per 100 ms.', 'Down half the time: 50 ms.', 'A button must see a 50 ms press.'],
    vo: "How long should debouncing take? Think about typing. A fast typist does a hundred and twenty words a minute, five characters a word, and each key is down about half the time. How long is a key held down? {s1} <gap 4> {s2} A hundred and twenty times five: six hundred keys a minute. {s3} Divide by sixty: ten a second. {s4} One key every hundred milliseconds. {s5} Down for half of that: fifty milliseconds. {s6} If your button can't see a fifty-millisecond press, it can't keep up with a typist.",
    why: 'Pause beat 2: the 50 ms target, derived by the viewer.',
    svg: () => {
      const L = (f, y, s, o = {}) => frag(f, t(140, y, s, { s: o.s || 22, m: 1, c: 'a', w: o.w || 600 }));
      return hd('How long is a key held down?') + keyboard(160, 170) + stopwatch(320, 172) +
        t(440, 128, 'A fast typist: {a|120} words a minute,', { s: 19 }) + t(440, 156, '{a|5} characters a word.', { s: 19 }) + t(440, 184, 'Each key is down about {a|half} the time.', { s: 19 }) +
        t(440, 224, 'How long is a key held down?', { s: 21, w: 700 }) + ringAt(1) +
        L(2, 300, '120 × 5   = 600 keys/min') + L(3, 340, '600 / 60  = 10 keys/s') + L(4, 380, 'one key per 100 ms') + L(5, 424, 'down half: 50 ms', { s: 28, w: 800 }) +
        frag(6, t(500, 500, 'If your button can’t see a 50 ms press, it can’t keep up with a typist.', { a: 'middle', s: 19, w: 700 }));
    } });

  // sizing timeline: t in ms → x
  const tx = v => 110 + (v + 5) * 11.4;
  add({ s: 6, ti: 'Sizing the debounce', b: '8.7',
    tech: 'Timeline −5 … 65 ms (axis in ms). The press: low from 0 to 50 ms, with up to 12.5 ms of ringing at its start (hatched, chatter drawn), then 37.5 ms of steady signal (gold bracket). Step 1: samples every 10 ms (5, 15 … 55 ms; dashed lines, gold dots), "10 ms apart: 100 Hz". Step 2: a five-sample bracket from 15 to 55 ms (40 ms first to last): the part past 50 ms red, ✗ "doesn\'t fit in 37.5 ms". Step 3: a three-sample bracket 15–35 ms (20 ms), green ✓; note: 12.5 ms of ringing covers at most 2 samples. Step 4: the balance strip. (Outline correction: five can miss the shortest presses; three fits.)',
    mo: ['A 50 ms press with 12.5 ms of ringing.', 'Samples every 10 ms: 100 Hz.', 'Five in a row: 40 ms. Doesn’t fit.', 'Three in a row: 20 ms. Fits.', 'Cost of wrong vs cost of slow.'],
    vo: "Now size it. Say the switch rings for at most twelve and a half milliseconds, and we must catch any press of fifty milliseconds. That leaves thirty-seven and a half milliseconds of steady signal. {s1} Sample every ten milliseconds: a hundred times a second. {s2} A cautious plan is five samples in a row. But five samples span forty milliseconds, and that doesn't fit in thirty-seven and a half, so five can miss the shortest presses. {s3} Three samples span twenty, which fits. And the ringing can cover two samples at most, so it can't fake three. {s4} In the end, balance the cost of being wrong against the cost of being slow.",
    why: 'The sample count, sized from the ringing and the shortest press, with the arithmetic checked.',
    svg: () => {
      const Y = 190, H = 80, ch = chatter(tx(-5), Y, tx(65) - tx(-5), H, { f: (tx(0) - tx(-5)) / (tx(65) - tx(-5)), r: (tx(50) - tx(-5)) / (tx(65) - tx(-5)), nf: 4, nr: 0, bw: tx(11) - tx(0) });
      let hatch = ''; for (let x = tx(0); x < tx(12.5) - 4; x += 10) hatch += line(x, Y + H, Math.min(x + 18, tx(12.5)), Y + H - 18, 'r', { sw: 1, op: 0.5 });
      const S = [5, 15, 25, 35, 45, 55];
      return hd('Sizing the debounce') + cap(40, 92, 'switch datasheet: rings ≤ 12.5 ms · we must catch presses ≥ 50 ms', { s: 16, c: 'p' }) +
        box(tx(0), Y - 10, tx(12.5) - tx(0), H + 20, 'r', { fo: 0.08, rx: 0, sw: 0 }) + hatch + t(tx(6.25), Y - 18, 'ringing ≤ 12.5 ms', { a: 'middle', s: 14, c: 'r', w: 700 }) +
        ch.s + t(tx(31), Y - 18, 'pressed (low)', { a: 'middle', s: 14, c: 'a' }) + span(tx(12.5), tx(50), Y + H + 22, '37.5 ms steady', 'a', { s: 14 }) +
        line(tx(-5), 330, tx(65), 330, 'd', { sw: 1.5 }) + [0, 10, 20, 30, 40, 50, 60].map(v => line(tx(v), 326, tx(v), 334, 'd', { sw: 1.5 }) + t(tx(v), 350, String(v), { a: 'middle', s: 13, m: 1, c: 'd' })).join('') +
        t(tx(65), 350, 'ms', { a: 'end', s: 13, m: 1, c: 'd' }) +
        frag(1, S.map(v => line(tx(v), Y - 6, tx(v), 324, 'a', { sw: 1.2, dash: 1, op: 0.6 }) + C_(tx(v), v < 50 ? Y + H : Y, 5, 'a', 1, { sw: 0 })).join('') +
          t(tx(65), 374, '10 ms apart: 100 Hz', { a: 'end', s: 14, c: 'a', w: 700 })) +
        frag(2, span(tx(15), tx(50), 396, '', 'a') + PA(`M${n1(tx(50))} 396 H${n1(tx(55))} V390`, 'r', { sw: 2.5 }) +
          cross(tx(15) - 22, 404, 'r', 18) + t(tx(15), 418, 'five in a row: 40 ms first to last, doesn’t fit in 37.5', { s: 15, c: 'r', w: 700 })) +
        frag(3, span(tx(15), tx(35), 448, '', 'g') + check(tx(15) - 22, 456, 'g', 18) + t(tx(15), 470, 'three in a row: 20 ms, fits', { s: 15, c: 'g', w: 700 }) +
          t(tx(65), 470, '12.5 ms of ringing covers ≤ 2 samples', { a: 'end', s: 14, c: 'd' })) +
        frag(4, box(24, 492, 800, 46, 'a', { fo: 0.08 }) + t(44, 521, 'Balance the cost of being wrong (annoyance or catastrophe?) against the cost of answering slowly.', { s: 16 }));
    } });

  add({ s: 6, ti: 'The debounce counter', b: '8.7',
    tech: 'Left: "read button" pseudocode (laid out as on the page; "reset the counter (to 5)"). Right: three variable boxes, raw 0, counter 5, debounced 1. Step 1: highlight the "same" branch (green), note "same → counter back to 5". Step 2: highlight else / decrement (gold). Step 3: highlight the zero branch (rose), note "accept it". Step 4: a fourth box, changed, appears; the caption "As with the rising-edge interrupt, the change matters more than the state" (the source\'s "falling-edge" corrected).',
    mo: ['read button, and its variables.', 'Same as debounced: back to 5.', 'Different: count down.', 'At zero: accept the new reading.', 'A fourth variable: changed.'],
    vo: "Here's the counter, in pseudocode. Each read compares the raw reading with the debounced value. {s1} If they're the same, nothing is changing: reset the counter to its start, five here. {s2} If they differ, count down. {s3} When the counter reaches zero, the new reading has held long enough: copy it into the debounced value, and start again. {s4} One more variable: changed. As with the rising-edge interrupt, the change matters more than the state.",
    why: 'The method as code the viewer can trace.',
    svg: () => {
      const V = (x, y, name, val, c = 'ex') => box(x, y, 175, 70, c, { fo: 0.08, rx: 8 }) + t(x + 14, y + 24, name, { s: 14, c: 'd', w: 600 }) + t(x + 14, y + 56, val, { s: 24, m: 1, w: 800 });
      const HL = (f, l, c) => frag(f, cc(40, 84, READ, { s: 14, only: 'hl', hl: l, hc: c }));
      return hd('The debounce counter') + pseudo(40, 84, READ, { s: 14, gut: GA(9), bc: 'ex' }) +
        V(590, 120, 'raw', '0') + V(780, 120, 'counter', '5') + V(590, 206, 'debounced', '1') +
        HL(1, [1, 2], 'g') + frag(1, t(40, 340, 'same as debounced → nothing is changing → counter back to 5', { s: 16 })) +
        HL(2, [3, 4], 'a') + frag(2, t(40, 372, 'different → count down: 5, 4, 3, …', { s: 16 })) +
        HL(3, [5, 6, 7, 8], 'rd') + frag(3, t(40, 404, 'reaches 0 → the new reading held long enough: accept it', { s: 16 })) +
        frag(4, V(780, 206, 'changed', 'true', 'rd') + t(40, 456, 'As with the rising-edge interrupt, the change matters more than the state.', { s: 17, w: 700, c: 'ex' }) +
          cap(40, 484, 'The counter’s start value sets how long a reading must hold: 5 samples here.', { s: 15 }));
    } });

  const RAW = ['1', '0', '1', '0', '0', '0', '0', '0', '0'], CNT = ['5', '4', '5', '4', '3', '2', '1', '0→5', '5'], DEB = ['1', '1', '1', '1', '1', '1', '1', '0', '0'];
  add({ s: 6, ti: 'Pause: when does it flip?', b: '8.7',
    tech: 'Top: the rules in short (blue panel); the start state: debounced = 1 (released), counter = 5. The question. A table: samples s1 … s9 (10 … 90 ms), raw row 1 0 1 0 0 0 0 0 0 (gold). Step 1: ring. Step 2: the counter row 5 4 5 4 3 2 1 0→5 5 (s3\'s reset flashed gold, s8 rose) and the debounced row 1 … 1 0 0; a rose column box round s8, "changed = true"; answer "sample 8 · 80 ms". Step 3: the caption about the glitch. Trace checked by hand (OUTLINE 8.7). ' + PAUSE,
    mo: ['Counter at 5, debounced 1; nine samples.', 'Pause: 4 s.', 'Sample 8: the fifth 0 in a row.', 'The glitch at s2 never counted.'],
    vo: "Let's run it. The counter starts at five, debounced is one, and nine samples arrive: one, zero, one, then six zeros. At which sample does debounced become zero? {s1} <gap 4> {s2} Sample eight. Sample two disagrees: four. Sample three agrees again, so the counter goes back to five. Then four, three, two, one, and at sample eight, zero: debounced flips, and changed goes true. {s3} That's the fifth zero in a row. The glitch at sample two didn't count, because sample three reset the counter.",
    why: 'Pause beat 3: the viewer runs the counter by hand.',
    svg: () => {
      const cx = i => 202 + 80 * i, C = { w: 64, h: 40, gap: 16, s: 17 };
      return hd('When does it flip?') +
        panel(40, 76, 500, ['same as debounced?   counter = 5', 'different?           counter - 1', 'counter hits 0?      debounced = raw,', '                     changed = true, counter = 5'], { c: 'ex', s: 15, title: 'read button, in short' }) +
        t(580, 120, 'start', { s: 14, c: 'd', w: 600 }) + t(580, 150, 'debounced = 1  (released)', { s: 16, m: 1 }) + t(580, 176, 'counter   = 5', { s: 16, m: 1 }) +
        t(40, 246, 'At which sample does {sp|debounced} become 0?', { s: 20, w: 700 }) +
        RAW.map((v, i) => t(cx(i), 284, 's' + (i + 1), { a: 'middle', s: 15, m: 1, w: 700 }) + t(cx(i), 302, (i + 1) * 10 + ' ms', { a: 'middle', s: 13, m: 1, c: 'd' })).join('') +
        t(150, 345, 'raw', { a: 'end', s: 16, w: 700, c: 'a' }) + cells(170, 320, RAW, { ...C, c: 'a', tcol: 'a' }) + ringAt(1) +
        frag(2, box(cx(7) - 38, 268, 76, 212, 'rd', { fo: 0.06, rx: 8, sw: 2.5 }) +
          t(150, 401, 'counter', { a: 'end', s: 16, w: 700, c: 'ex' }) + cells(170, 376, CNT, { ...C, c: 'ex', hi: { 2: 'a', 7: 'rd' } }) +
          t(150, 457, 'debounced', { a: 'end', s: 16, w: 700, c: 'ex' }) + cells(170, 432, DEB, { ...C, c: 'ex', hi: { 7: 'rd' } }) +
          t(cx(7), 500, 'changed = true', { a: 'middle', s: 14, m: 1, c: 'rd', w: 700 }) + t(700, 246, 'sample 8 · 80 ms', { s: 20, w: 800, c: 'rd' })) +
        frag(3, t(40, 536, 'The glitch at s2 never counted: s3 put the counter back to 5.', { s: 16, c: 'a' }));
    } });

  add({ s: 6, ti: 'The main loop acts on release', b: '8.7',
    tech: 'Left: the "main loop" pseudocode, as laid out on the page. Step 1: right, panel "On the press": debounced → 0, changed = true; still pressed, nothing yet (dim). Step 2: panel "On the release": debounced → 1, changed = true → the if line glows gold; changed = false, the delay halves (a gold bar and one half its length). Step 3: a strip with two notes: the counter can be asymmetric; reading the button and toggling the LED could each run from a timer. Step 4: the closing line (green).',
    mo: ['The main loop.', 'On the press: changed, but still pressed.', 'On the release: act, halve the delay.', 'Asymmetric counters; timers.', 'One tap means one tap.'],
    vo: "And the main loop. When it's time, read the button. If it changed and it's no longer pressed, clear changed and reset or halve the delay. And when it's time, toggle the LED. {s1} On the press, changed goes true, but the button is pressed, so nothing happens yet. {s2} On the release, it has changed and is no longer pressed: clear the flag, and halve the delay. {s3} The counter needn't be symmetric: quick on a press, slow on a release. And reading the button, or toggling the LED, could each run from a timer. {s4} Now one tap means one tap.",
    why: 'Closes the debouncing arc: the press is now one clean event.',
    svg: () => hd('The main loop acts on release') + pseudo(40, 84, MAINL, { gut: GA(9), bc: 'ex' }) +
      frag(1, box(590, 120, 370, 84, 'd', { fo: 0.05, rx: 8 }) + t(606, 146, 'On the press', { s: 16, w: 700 }) + t(606, 170, 'debounced → 0, changed = true', { s: 14, m: 1 }) +
        t(606, 192, 'still pressed: nothing yet', { s: 14, c: 'd' })) +
      frag(2, cc(40, 84, MAINL, { s: 15, only: 'hl', hl: [3, 4, 5], hc: 'a' }) + box(590, 216, 370, 84, 'g', { fo: 0.06, rx: 8 }) + t(606, 242, 'On the release', { s: 16, w: 700, c: 'g' }) +
        t(606, 266, 'debounced → 1, changed = true', { s: 14, m: 1 }) + t(606, 288, 'act: changed = false, delay halved', { s: 14, c: 'g' }) +
        t(40, 340, 'delay', { s: 14, c: 'd' }) + box(100, 330, 360, 14, 'a', { fo: 0.25, rx: 3, sw: 0 }) + box(100, 352, 180, 14, 'a', { fo: 0.7, rx: 3, sw: 0 }) + t(292, 364, 'halved', { s: 14, c: 'a', w: 700 })) +
      frag(3, box(24, 392, 952, 80, 'ex', { fo: 0.05 }) + t(44, 422, '• The counter can be asymmetric: quick to react to a press, slow to accept a release.', { s: 16 }) +
        t(44, 452, '• Reading the button, and toggling the LED, could each run from a timer instead.', { s: 16 })) +
      frag(4, t(500, 520, 'One tap now means exactly one tap.', { a: 'middle', s: 24, w: 700, c: 'g' })) });

  /* ============ S7 · Which LED? ============ */
  const M7 = { pins: { r: 3 }, w: 200, h: 150, sub: 'microcontroller' }, M7X = 40, M7Y = 100;
  const LC = ['ex', 'r', 'sw'], LN = ['blue', 'red', 'yellow'];
  const board3 = (lit, o = {}) => {
    const ys = [0, 1, 2].map(i => mcu.pin(M7X, M7Y, M7, 'r', i));
    let s = mcu(M7X, M7Y, M7) + ys.map(([x, y], i) => wire([[x, y], [298, y]]) + led(330, y, { c: LC[i] }) + wire([[362, y], [400, y]]) + t(416, y + 5, LN[i], { s: 14, c: LC[i], w: 700 })).join('') +
      wire([[400, ys[0][1]], [400, 236]], { j: [[400, ys[1][1]]] }) + gnd(400, 236);
    if (lit != null) s += led(330, ys[lit][1], { c: LC[lit], on: 1 });
    return s;
  };
  add({ s: 7, ti: 'Which LED?', b: '8.8',
    tech: 'Left: the board with three LEDs (blue, red, yellow) on three pins (unnamed: the source gives no pin names), common ground. Blue lit. Step 1: the highlight moves to red; a row of pills: blue → red → yellow → blue, a tap on each arrow (wraps; the source gives no wrap code). Step 2: right, the source\'s three-line conditional (blue border), each line tied by a thin dashed line to its LED. Step 3: two options below: left, three LED module boxes stamped "copied code" ✗; right, one LED module with a colour parameter and a lookup table inside, a gold cycles meter ticking up on every toggle.',
    mo: ['Three LEDs; blue is current.', 'Each tap moves to the next, wrapping round.', 'Choose every time in the main loop.', 'Copied modules, or a lookup on every blink.'],
    vo: "Next request: several LEDs on different pins, and the button cycles through them. Blue, {s1} then red, then yellow, then back to blue. {s2} The main loop could choose every time round: if the count of presses is zero, toggle blue; if one, red; if two, yellow. {s3} But that needs three LED modules, which is a lot of copied code, or one toggle that looks up the colour's pin on every single blink, which costs cycles every time.",
    why: 'Runtime uncertainty: the two naive answers and their costs.',
    svg: () => {
      const ys = [0, 1, 2].map(i => mcu.pin(M7X, M7Y, M7, 'r', i)[1]), CY = 120;
      const seq = [0, 1, 2, 0];
      return hd('Which LED?') + board3(null) + fragOut(1, led(330, ys[0], { c: 'ex', on: 1 })) + frag(1, led(330, ys[1], { c: 'r', on: 1 }) +
        seq.map((k, i) => pill(40 + i * 112, 278, LN[k], LC[k], { w: 80, s: 14 }) + (i < 3 ? arr(122 + i * 112, 293, 150 + i * 112, 293, 'rd', { sw: 2, h: 8 }) + t(136 + i * 112, 274, 'tap', { a: 'middle', s: 13, c: 'rd' }) : '')).join('')) +
        frag(2, pseudo(500, CY, ['if count button presses == 0, toggle blue LED', 'if count button presses == 1, toggle red LED', 'if count button presses == 2, toggle yellow LED'], { s: 14, gut: 'aaa', bc: 'ex' }) +
          ys.map((y, i) => line(498, cc.ly(CY, i, 14), 470, y, LC[i], { sw: 1.2, dash: 1, op: 0.8 })).join('') + cap(500, 234, 'choose every time round the loop', { s: 14 })) +
        frag(3, box(40, 330, 430, 200, 'r', { fo: 0.04, rx: 10 }) + t(56, 356, 'Three LED modules', { s: 17, w: 700 }) +
          LN.map((n, i) => mod(56 + i * 136, 372, 126, 50, 'LED ' + n, { ls: 15 })).join('') + stamp(250, 474, 'copied code', 'r', { s: 18 }) +
          box(500, 330, 460, 200, 'a', { fo: 0.04, rx: 10 }) + t(516, 356, 'One LED module, one parameter', { s: 17, w: 700 }) +
          mod(516, 372, 190, 64, 'LED toggle', { sub: '(colour)' }) +
          panel(724, 368, 220, ['blue   → its pin', 'red    → its pin', 'yellow → its pin'], { c: 'pf', s: 13, title: 'lookup, every toggle' }) +
          [0, 1, 2, 3, 4, 5, 6].map(i => box(516 + i * 22, 506 - (i + 1) * 6, 14, (i + 1) * 6, 'a', { fo: 0.6, rx: 2, sw: 0 })).join('') + t(686, 504, 'processor cycles, on every blink', { s: 14, c: 'a', w: 700 }));
    } });

  add({ s: 7, ti: 'Choose once: a state variable', b: '8.8',
    tech: 'Left: the source\'s main loop with "change LED variable" in the button branch and a plain "toggle LED". Step 1: both lines highlighted blue; a lilac RAM cell "current LED: red"; the tap line writes it (arrow in), the toggle line reads it (arrow out). Step 2: a balance: "a little RAM" (lilac) vs "fewer cycles" (gold), labelled state variable. Step 3: the catch: a tall column of code (grey bars) with the line that sets the variable at the top and the line that uses it far below, joined by a long faint thread; "Cheap for the processor, a puzzle for whoever fixes the next bug." and a "Comment it." note.',
    mo: ['Change a variable on the tap.', 'Toggle reads the variable.', 'A little RAM for fewer cycles.', 'Set here, used way down there: comment it.'],
    vo: "Better: choose once. When the button is released, change a variable that says which LED is current. {s1} The toggle doesn't care which LED it is. The tap writes the variable; the toggle reads it. {s2} That's a state variable: a little RAM, traded for fewer cycles and a simpler toggle. {s3} The catch is that the line that sets it can be far from the line that uses it, and whoever fixes the next bug has to connect the two. Comment it.",
    why: 'The state variable and its trade-off.',
    svg: () => {
      const ly = i => cc.ly(84, i, 15);
      let bars = ''; for (let k = 0; k < 12; k++) bars += box(52, 356 + k * 14, 60 + ((k * 37) % 120), 6, k === 0 || k === 11 ? 'ex' : 'd', { fo: k === 0 || k === 11 ? 0.8 : 0.3, rx: 2, sw: 0 });
      return hd('Choose once: a state variable') + pseudo(40, 84, MAINV, { gut: GA(9), bc: 'ex' }) +
        frag(1, cc(40, 84, MAINV, { s: 15, only: 'hl', hl: [5, 7], hc: 'ex' }) + box(620, 150, 220, 62, 'sp', { fo: 0.12, rx: 8 }) + t(636, 172, 'RAM: current LED', { s: 13, c: 'd', w: 600 }) +
          t(636, 200, 'red', { s: 20, m: 1, c: 'r', w: 800 }) + arr(562, ly(5), 618, 186, 'ex') + arr(618, 202, 562, ly(7), 'ex') +
          t(852, 178, 'tap writes', { s: 14, c: 'ex', w: 700 }) + t(852, 202, 'toggle reads', { s: 14, c: 'ex', w: 700 })) +
        frag(2, line(640, 272, 920, 272, 'p', { sw: 2.5 }) + pl([[780, 274], [766, 300], [794, 300]], 'p', { fill: 'p', fo: 0.3 }) +
          t(650, 262, 'a little RAM', { s: 16, c: 'sp', w: 700 }) + t(910, 262, 'fewer cycles', { a: 'end', s: 16, c: 'a', w: 700 }) + t(780, 324, 'a state variable', { a: 'middle', s: 15, c: 'd' })) +
        frag(3, box(40, 346, 200, 186, 'd', { fo: 0.04, rx: 8 }) + bars +
          PA('M200 359 C 290 380, 290 500, 200 513', 'a', { sw: 1.5, dash: 1, op: 0.7 }) + t(256, 364, 'set here', { s: 14, c: 'ex', w: 700 }) + t(256, 520, 'used way down here', { s: 14, c: 'ex', w: 700 }) +
          t(470, 410, 'Cheap for the processor,', { s: 19 }) + t(470, 438, 'a puzzle for whoever fixes the next bug.', { s: 19 }) + note(470, 462, 160, 42, 'Comment it.', 'a', { s: 17 }));
    } });

  /* ============ S8 · Dependency injection ============ */
  add({ s: 8, ti: 'Dependency injection', b: '8.9',
    tech: 'Left ("Before"): a blue LED module with a teal pin block "I/O pin IO1_2" welded under it. Step 1: right ("After"): blue Main top left, blue LED bottom left with an empty dashed teal socket "I/O handler". Step 2: a box "LED dependencies" with three teal cards (blue / red / yellow pin handler), linked to teal I/O mapping and Processor HAL over the slate processor; three LEDs on the board below (as read from the page: LED has no link to the mapping or the HAL). Step 3: a dashed blue arrow from Main "choose one" to the blue card, a dashed line from the card to the socket, the socket filled "blue", the blue LED lit. Step 4: a tap: the socket now holds "red", the red LED lights.',
    mo: ['Before: the pin is built into the LED.', 'After: the LED has a socket.', 'The handlers live outside it.', 'Main chooses one and plugs it in.', 'Each tap: main swaps the handler.'],
    vo: "Dependency injection goes one step further. Until now, the pin was built into the LED code, so changing it meant changing that code, or at least recompiling. {s1} Now take the pin out. The LED module gets a socket instead: when it's initialized, it's handed an I-O handler. {s2} The handlers live outside it, one per LED. Each knows which pin to drive, and how. The LED module only knows how to call the one it was given. {s3} Main picks a handler and plugs it in. {s4} Each tap, main swaps in the next one, and a different LED blinks. The choice is made at runtime.",
    why: 'Dependency injection, built up from the same architecture.',
    svg: () => {
      const cardY = [176, 228, 280], ledX = [660, 760, 860];
      return hd('Dependency injection') +
        t(40, 100, 'Before', { s: 18, w: 700, c: 'd' }) + mod(50, 126, 220, 56, 'LED') + box(50, 182, 220, 40, 'pf', { fo: 0.3, rx: 0, l: 'I/O pin IO1_2', ls: 14, lm: 1 }) +
        cap(50, 248, 'the pin is built into the LED code', { s: 14 }) +
        t(50, 296, 'Change the pin: change', { s: 15 }) + t(50, 316, 'the LED code, or at least', { s: 15 }) + t(50, 336, 'recompile it.', { s: 15 }) +
        frag(1, line(304, 84, 304, 520, 'k', { sw: 1.5 }) + t(330, 100, 'After', { s: 18, w: 700, c: 'pf' }) +
          mod(340, 126, 160, 52, 'Main') + mod(340, 400, 160, 60, 'LED') + box(502, 410, 86, 40, 'pf', { fo: 0.04, rx: 6, dash: 1 }) + t(545, 470, 'I/O handler', { a: 'middle', s: 13, c: 'pf', w: 700 })) +
        frag(2, box(604, 132, 208, 200, 'pf', { fo: 0.03, rx: 10, dash: 1 }) + t(616, 156, 'LED dependencies', { s: 14, c: 'pf', w: 700 }) +
          LN.map((n, i) => box(618, cardY[i], 180, 42, 'pf', { fo: 0.18, rx: 6, l: n + ' pin handler', ls: 14 })).join('') +
          mod(836, 132, 124, 46, 'I/O mapping', { c: 'if', ls: 14 }) + mod(836, 206, 124, 46, 'Processor HAL', { c: 'if', ls: 13 }) + mod(836, 280, 124, 44, 'processor', { c: 'hw', ls: 14 }) +
          line(812, 160, 834, 155, 'd', { sw: 2 }) + line(812, 232, 834, 229, 'd', { sw: 2 }) + line(898, 252, 898, 278, 'd', { sw: 2 }) +
          [0, 1, 2].map(i => led(ledX[i], 470, { c: LC[i] }) + t(ledX[i], 506, LN[i], { a: 'middle', s: 13, c: LC[i], w: 700 })).join('')) +
        frag(3, arr(500, 152, 614, 196, 'ex', { dash: 1 }) + t(506, 214, 'choose one', { s: 14, c: 'ex', w: 700, it: 1 }) + arr(618, 214, 566, 406, 'ex', { dash: 1 }) +
          fragOut(4, box(504, 412, 82, 36, 'pf', { fo: 0.4, rx: 6, l: 'blue', ls: 14 }) + led(ledX[0], 470, { c: 'ex', on: 1 }))) +
        frag(4, box(504, 412, 82, 36, 'pf', { fo: 1, fill: BG, rx: 6 }) + box(504, 412, 82, 36, 'pf', { fo: 0.4, rx: 6, l: 'red', ls: 14 }) + led(ledX[1], 470, { c: 'r', on: 1 }) +
          t(340, 518, 'each tap: main swaps the handler', { s: 15, c: 'rd', w: 700 }));
    } });

  add({ s: 8, ti: 'The car and the engine', b: '8.9',
    tech: 'Flat icons. A blue car with an empty, dashed engine bay at the front. A plain person icon (the manufacturer) holding two teal engines, 800 hp and 20 hp. Step 1: the 800 hp engine drops into the bay (dashed arrow; the bay fills). Step 2: speed lines: the car drives off. Step 3: the mapping row: car = LED code (blue), engine = I/O pin handler (teal), manufacturer = main (blue), and "installed at runtime, not hard-coded at compile time".',
    mo: ['A car needs an engine, but does not choose it.', 'The manufacturer installs one.', 'Off it goes.', 'car = LED code · engine = pin handler · manufacturer = main.'],
    vo: "Think of a car and its engine. The car needs an engine, but it doesn't choose one. {s1} The manufacturer installs one: eight hundred horsepower, or twenty, and the car works with either. {s2} And off it goes. {s3} The LED code is the car, the I-O pin handler is the engine, and main is the manufacturer, installing the pin at runtime instead of hard-coding it at compile time.",
    why: 'A concrete picture for an abstract idea.',
    svg: () => hd('The car and the engine') + car(300, 250) +
      fragOut(1, box(342, 223, 58, 22, 'pf', { fo: 0.02, rx: 4, dash: 1 })) + t(371, 306, 'engine bay', { a: 'middle', s: 13, c: 'd' }) +
      person(720, 170, { k: 1.3, l: 'manufacturer' }) +
      fragOut(1, box(620, 250, 92, 46, 'pf', { fo: 0.2, rx: 6, l: '800 hp', ls: 15 })) + box(730, 250, 92, 46, 'pf', { fo: 0.2, rx: 6, l: '20 hp', ls: 15 }) +
      frag(1, arr(620, 262, 406, 234, 'pf', { dash: 1 }) + box(342, 223, 58, 22, 'pf', { fo: 0.45, rx: 4, l: '800 hp', ls: 13 })) +
      frag(2, [222, 242, 262].map((y, i) => line(120 - i * 10, y, 160 - i * 10, y, 'd', { sw: 2.5 })).join('') + arr(450, 336, 530, 336, 'ex') + t(460, 358, 'off it goes', { s: 14, c: 'ex', it: 1 })) +
      frag(3, line(40, 380, 960, 380, 'k', { sw: 1.5 }) +
        t(60, 424, 'car', { s: 22, w: 800, c: 'ex' }) + t(60, 452, '= the LED code', { s: 17 }) +
        t(360, 424, 'engine', { s: 22, w: 800, c: 'pf' }) + t(360, 452, '= the I/O pin handler', { s: 17 }) +
        t(680, 424, 'manufacturer', { s: 22, w: 800, c: 'ex' }) + t(680, 452, '= main', { s: 17 }) +
        t(500, 512, 'Installed at runtime, not hard-coded at compile time.', { a: 'middle', s: 19, w: 700 })) });

  const DI = ['typedef void (*IOHandler)(void);   // a pin handler', '', 'static IOHandler ledPin;   // set at init', 'void LEDInit(IOHandler handler) { ledPin = handler; }',
    'void LEDBlink(void)             { ledPin(); }', '', '// in main, on each release:', 'LEDInit(ToggleRedPin);'];
  add({ s: 8, ti: 'What it costs', b: '8.9',
    tech: 'Left: a minimal C sketch, titled "a minimal sketch in C, not a listing" (the video\'s own, OUTLINE §10): a function-pointer type IOHandler (teal gutter), a static ledPin set by LEDInit, LEDBlink calls it, main re-inits with another handler. Step 1: LEDBlink and the main line highlighted; "The LED code never learns which pin, or how." Step 2: object-oriented note: pass a new pin-handler object to the LED on each press. Step 3: under the card, the LED module with its filled socket and two lilac RAM cells (ledPin, the handler\'s own pin) "set at init"; a gold note: these are variables too: RAM, and a little clutter. Step 4: the closing line.',
    mo: ['A handler is a function pointer.', 'The LED never learns which pin.', 'In an OO language: a handler object.', 'These are variables too: RAM.', 'Flexibility is paid in RAM and indirection.'],
    vo: "Here's a sketch of that in C. A handler is a pointer to a function. The LED module keeps one, set at initialization, and blinking just calls it. {s1} The LED code never learns which pin it drives, and main can hand it a different handler whenever the button says so. {s2} In an object-oriented language, you'd pass a new handler object on each press. {s3} But that choice lives somewhere: these are variables, costing RAM and adding clutter. {s4} Flexibility is paid for in RAM and indirection, the same trade as the state variable, made on purpose.",
    why: 'Makes injection concrete in C, and names its cost.',
    svg: () => hd('What it costs') + cc(40, 100, DI, { s: 15, gut: 'i iaa  a', title: 'a minimal sketch in C, not a listing' }) +
      frag(1, cc(40, 100, DI, { s: 15, only: 'hl', hl: [4, 7], hc: 'pf' }) + t(600, 130, 'The LED code never learns', { s: 18 }) + t(600, 156, 'which pin, or how.', { s: 18 })) +
      frag(2, box(600, 190, 360, 92, 'ex', { fo: 0.05, rx: 8 }) + t(616, 216, 'In an object-oriented language:', { s: 15, w: 700 }) +
        t(616, 242, 'pass a new pin-handler object', { s: 15 }) + t(616, 264, 'to the LED on each press.', { s: 15 })) +
      frag(3, mod(40, 340, 150, 56, 'LED') + box(192, 348, 92, 40, 'pf', { fo: 0.35, rx: 6, l: 'handler', ls: 13 }) +
        box(320, 348, 100, 40, 'sp', { fo: 0.15, rx: 6, l: 'ledPin', ls: 14, lm: 1 }) + box(430, 348, 110, 40, 'sp', { fo: 0.15, rx: 6, l: 'its pin', ls: 14 }) +
        t(320, 412, 'RAM, set at init', { s: 14, c: 'sp', w: 700 }) + note(600, 330, 360, 70, 'These are variables too:\nRAM, and a little clutter.', 'a', { s: 17 })) +
      frag(4, t(500, 484, 'Flexibility isn’t free: it’s paid in RAM and indirection.', { a: 'middle', s: 22, w: 700 }) +
        t(500, 514, 'the same trade as the state variable, made on purpose', { a: 'middle', s: 16, c: 'd' })) });

  /* ============ S9 · Outro ============ */
  add({ s: 9, ti: 'Recap', b: '8.10',
    tech: 'Right: a faint board (chip, three LEDs, a button). Left: four recap rows build, each a colour chip, a bold title and a line: lilac input bit, rose poll or interrupt, gold every button bounces, teal choose once. Step 5: halving gold delay bars, and a dark end band: the closing line and "Purpose-Built · video 8 of 11".',
    mo: ['Reading a button.', 'An input is a register bit too.', 'Poll or interrupt.', 'Every button bounces.', 'Choose once, not every time.', 'A timer can keep the time.'],
    vo: "So, reading a button. {s1} An input is a register bit too: a pull-up holds it high, the button pulls it low, and a facade turns the level into pressed. {s2} Polling is simple to read; an interrupt is faster, but couples modules. Keep the interrupt to a volatile flag, on the edge you mean. {s3} Every button bounces: sample steadily, count samples that agree, then change the debounced value, sized from the ringing and the shortest press. {s4} And choose once: a state variable, or an injected pin handler. {s5} One last thing: the main loop still counts its own time between blinks. A hardware timer can keep that time for it.",
    why: 'The video in four lines, and a true close.',
    svg: () => {
      const R = (f, y, c, title, body) => frag(f, R_(40, y - 22, 10, 48, c, 0.9, { rx: 2, sw: 0 }) + t(66, y - 2, title, { s: 20, w: 700 }) + t(66, y + 22, body, { s: 15, c: 'p' }));
      const ys = [0, 1, 2].map(i => 150 + i * 32);
      return hd('Every button bounces') +
        g(mcu(740, 110, { pins: { r: 3, b: 1 }, w: 120, h: 130, l: 'MCU' }) + ys.map((y, i) => led(912, y + 9, { c: LC[i] })).join('') + button(800, 290, { v: 1 }), { op: 0.35 }) +
        R(1, 112, 'sp', 'An input is a register bit too', 'A pull-up holds the pin high; the button pulls it low (active low); a facade says “pressed”.') +
        R(2, 184, 'rd', 'Poll, or interrupt', 'Polling reads simply; an interrupt is faster but couples modules. Set a volatile flag.') +
        R(3, 256, 'a', 'Every button bounces', 'Sample steadily, count agreeing samples, then change the debounced value.') +
        R(4, 328, 'pf', 'Choose once, not every time', 'A state variable trades RAM for cycles; injection hands the LED its pin handler.') +
        frag(5, [240, 120, 60, 30].map((w, i) => box(66 + [0, 260, 400, 480][i], 388, w, 14, 'a', { fo: 0.6, rx: 3, sw: 0 })).join('') + t(600, 400, 'the delay, halving', { s: 14, c: 'a' }) +
          R_(0, 446, 1000, 116.5, '#111318', 0.97, { rx: 0, sw: 0 }) +
          t(500, 492, 'The main loop still counts its own time. A hardware timer can keep it instead.', { a: 'middle', s: 19, w: 700 }) +
          t(500, 526, 'Purpose-Built · video 8 of 11', { a: 'middle', s: 15, c: 'd' }));
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
