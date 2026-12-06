/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 11)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from.
   Code on screen is the source's own C, read but never compiled or run, with the outline's corrections:
   (1<<28) for timer 2 (interrupt 28), not (1<<2); TimePassed, not TimeSince; struct Task without the empty typedef. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, ring, check, cross, spark, cc, code, note, cells, sw, chip,
    mcu, wire, button, led, reg, hex, scope, wave, analog, mod, lifeline, msg, vtable, person, chicken, cow, col, n1, R_, C_, PA } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'The interrupt path', fam: 'rd' },
    { id: 'S2', name: 'Mask, set up, unmask', fam: 'sp' },
    { id: 'S3', name: 'When to use interrupts', fam: 'rd' },
    { id: 'S4', name: 'Polling', fam: 'ex' },
    { id: 'S5', name: 'The system tick', fam: 'a' },
    { id: 'S6', name: 'TimePassed and rollover', fam: 'a' },
    { id: 'S7', name: 'Time-based events', fam: 'ex' },
    { id: 'S8', name: 'A small scheduler', fam: 'pf' },
    { id: 'S9', name: 'Publish and subscribe', fam: 'pf' },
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
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const ringAt = f => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const BG = '#111318';
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.rx || 0}" fill="${col(c)}" fill-opacity="${fo}"${o.sw ? ` stroke="${col(o.sc || c)}" stroke-width="${o.sw}"` : ''}${o.dash ? ' stroke-dasharray="6 5"' : ''}/>`;
  const dot = (x, y, r, c, op = 1) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${col(c)}" fill-opacity="${op}"/>`;
  // a timer dial: gold face, the share of time left (fr, 0 … 1) as a filled sector, a hand at its edge
  const dial = (x, y, r, fr) => {
    const th = 2 * Math.PI * fr, ex = x + r * Math.sin(th), ey = y - r * Math.cos(th);
    const sec = fr <= 0 ? '' : fr >= 1 ? dot(x, y, r, 'a', 0.3) : `<path d="M${n1(x)} ${n1(y)} L${n1(x)} ${n1(y - r)} A${r} ${r} 0 ${fr > 0.5 ? 1 : 0} 1 ${n1(ex)} ${n1(ey)} Z" fill="${col('a')}" fill-opacity=".3"/>`;
    return C_(x, y, r, 'a', 0.06) + sec + line(x, y, x + (ex - x) * 0.85, y + (ey - y) * 0.85, 'a', { sw: 2.5 }) + dot(x, y, 3, 'a');
  };
  // a stopwatch (gold)
  const stopwatch = (x, y, r = 18) => C_(x, y, r, 'a', 0.1) + R_(x - 4, y - r - 7, 8, 6, 'a', 0.6, { rx: 1, sw: 1 }) + line(x, y, x + r * 0.45, y - r * 0.6, 'a', { sw: 2.5 }) + dot(x, y, 2.5, 'a');
  // the feeder: a slate hopper (centre x, top y) with grain inside; grain(x, y) falls from its chute
  const feeder = (x, y, o = {}) => PA(`M${x - 34} ${y} H${x + 34} L${x + 12} ${y + 44} H${x - 12} Z`, 's', { fill: 's', fo: 0.14, sw: 2.2 }) +
    R_(x - 7, y + 44, 14, 12, 's', 0.3, { rx: 2, sw: 1.5 }) + [[-16, 12], [-4, 10], [9, 12], [-10, 22], [3, 22], [-3, 32], [17, 13]].map(([dx, dy]) => dot(x + dx, y + dy, 3, 'nu', 0.9)).join('') +
    (o.l ? t(x, y - 12, o.l, { a: 'middle', s: 14, c: 'd', w: 600 }) : '');
  const grain = (x, y) => [[-6, 0], [5, 9], [-2, 19], [7, 28], [-6, 36], [2, 46], [-3, 56]].map(([dx, dy]) => dot(x + dx, y + dy, 3, 'nu', 0.9)).join('');
  // the main loop as a blue circle with an arrowhead; o: c, l, sub, op, dash
  const loopC = (cx, cy, r, o = {}) => {
    const c = o.c || 'ex', a1 = -60 * Math.PI / 180, a2 = 240 * Math.PI / 180, p = a => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    const [x1, y1] = p(a1), [x2, y2] = p(a2), tx = -Math.sin(a2), ty = Math.cos(a2);
    return g(PA(`M${n1(x1)} ${n1(y1)} A${r} ${r} 0 1 1 ${n1(x2)} ${n1(y2)}`, c, { sw: 3, dash: o.dash }) +
      arr(x2 - tx * 14, y2 - ty * 14, x2 + tx * 6, y2 + ty * 6, c, { sw: 3, h: 13 }) +
      (o.l != null ? t(cx, cy + (o.sub ? -2 : 6), o.l, { a: 'middle', s: o.ls || 18, c, w: 700 }) : '') +
      (o.sub ? t(cx, cy + 20, o.sub, { a: 'middle', s: 13, c: 'd' }) : ''), { op: o.op });
  };
  // a point on the loop circle at angle a (degrees, clockwise from 3 o'clock)
  const onC = (cx, cy, r, a) => [n1(cx + r * Math.cos(a * Math.PI / 180)), n1(cy + r * Math.sin(a * Math.PI / 180))];
  // a check on the loop: a dot on the circle, a connector and a pill
  const chk = (cx, cy, r, a, px, py, label, c = 'ex', o = {}) => { const [x, y] = onC(cx, cy, r, a); return dot(x, y, 5, c) + line(x, y, px, py + 15, c, { sw: 1.5, op: 0.6 }) + pill(px, py, label, c, { s: o.s || 15, m: o.m, dash: o.dash, fo: o.fo }); };
  // an egg in a nest
  const egg = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="17" fill="${col('p')}" fill-opacity=".85" stroke="${col('p')}" stroke-width="1.5"/>` +
    PA(`M${x - 30} ${y + 8} Q${x} ${y + 34} ${x + 30} ${y + 8}`, 'nu', { sw: 3 }) + PA(`M${x - 26} ${y + 14} Q${x} ${y + 30} ${x + 26} ${y + 14}`, 'nu', { sw: 2, op: 0.6 });
  // a small newspaper
  const paper = (x, y, c = 'a') => R_(x, y, 30, 22, c, 0.25, { rx: 2, sw: 1.6 }) + line(x + 5, y + 7, x + 25, y + 7, c, { sw: 1.6 }) + line(x + 5, y + 12, x + 25, y + 12, c, { sw: 1, op: 0.7 }) + line(x + 5, y + 16, x + 19, y + 16, c, { sw: 1, op: 0.7 });
  // a speech bubble with a tail pointing down-left
  const bubble = (x, y, label, c = 'p', o = {}) => { const w = o.w || pill.width(label, o.s || 14); return PA(`M${x + 14} ${y + 28} l -6 10 l 14 -10`, c, { sw: 1.6, fill: c, fo: 0.12 }) + box(x, y, w, 28, c, { rx: 12, fo: o.fo != null ? o.fo : 0.12, sw: 1.6, l: label, ls: o.s || 14, lw: 600, lm: o.m }); };
  // a lightning bolt (gold): a race
  const bolt = (x, y) => PA(`M${x} ${y} l -10 18 h 10 l -8 18`, 'a', { sw: 3 });
  // the title band
  const titleCard = () => rect(0, 196, 1000, 160, BG, 0.96) + t(500, 282, 'Wait for the Tick', { a: 'middle', s: 58, w: 800 }) +
    t(500, 324, 'Purpose-Built · video 11 of 11', { a: 'middle', s: 18, c: 'd' });

  /* ---------------- the chicken board (cold open) ---------------- */
  const MO = { pins: { l: ['PA0', 'PA1', 'PA2'], r: ['PB0', 'PB1', 'PB2'] }, sub: 'microcontroller' };
  const MX = 390, MY = 200;
  const farm = (o = {}) => {
    const [ax, ay] = mcu.pin(MX, MY, MO, 'l', 1), [bx, by] = mcu.pin(MX, MY, MO, 'r', 1);
    return mcu(MX, MY, MO) +
      box(420, 96, 160, 66, 's', { fo: 0.12, rx: 8 }) + (o.dialOut ? '' : dial(454, 129, 21, o.fr != null ? o.fr : 0.3)) + t(486, 126, 'TIM2', { s: 18, m: 1, w: 700, c: 'p' }) + t(486, 146, 'feed timer', { s: 13, c: 'd' }) +
      wire([[ax, ay], [292, ay]]) + button(260, ay, { l: 'fox button', pressed: 0 }) + wire([[228, ay], [208, ay], [208, ay + 30]]) + D.gnd(208, ay + 30) +
      chicken(118, ay - 8, { k: 0.8 }) +
      wire([[bx, by], [748, by]]) + feeder(774, by - 30, { l: 'feeder' });
  };
  const irqLine = (c = 'rd', o = {}) => arr(500, 164, 500, 196, c, { sw: 3.5, h: 10, dash: o.dash }) + t(512, 186, 'IRQ', { s: 14, m: 1, c, w: 700 });
  const FISR = ['void TIM2_IRQHandler(void) {', '    gFeedChicken = TRUE;', '}'];

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'One timer, one fed chicken', b: '11.1',
    tech: 'The board: slate microcontroller, copper pins. Left: the fox button on PA1, to ground, a chicken icon beside it. Right: the feeder (a slate hopper with grain) on PB1. Above the chip: the TIM2 block with a gold timer dial. Step 1: the dial empties and a rose IRQ arrow runs from TIM2 into the chip. Step 2: the rose ISR card (TIM2_IRQHandler, gFeedChicken = TRUE) and a "flag set" chip. Step 3: grain drops from the feeder; four dim pills list what it took.',
    mo: ['A board with one job: feed the chicken.', 'The timer runs out: an interrupt.', 'The handler sets a flag.', 'Grain drops. Four things it took.'],
    vo: "Here's a small board with one job: feeding a chicken. A button, in case a fox shows up. A feeder. And a timer, timer 2, that says when it's time to feed. {s1} The timer runs out, and raises an interrupt. {s2} The processor runs the timer's interrupt handler, which sets one flag: feed the chicken. {s3} The main loop sees the flag, and grain drops. One timer, one interrupt, one fed chicken. It took registers in two parts of the manual, a handler, a vector table entry, and a shared flag.",
    why: 'A familiar, finished interrupt to question for the rest of the video.',
    svg: () => hd('One timer, one fed chicken') + farm({ fr: 0.3 }) +
      frag(1, R_(431, 106, 46, 46, BG, 1, { rx: 23, sw: 0 }) + dial(454, 129, 21, 0) + irqLine()) +
      frag(2, cc(40, 396, FISR, { s: 15, gut: 'sss', bc: 'rd' }) + chip(350, 430, 'set', { l: 'flag set' })) +
      frag(3, grain(774, 290) + t(812, 330, 'fed', { s: 15, c: 'g', w: 700 }) + check(852, 331, 'g', 18) +
        t(470, 412, 'what it took:', { s: 14, c: 'd' }) +
        pill(470, 424, 'registers in two parts of the manual', 's', { s: 14 }) + pill(470, 462, 'a handler', 'rd', { s: 14 }) +
        pill(584, 462, 'a vector-table entry', 'rd', { s: 14 }) + pill(470, 500, 'a shared flag', 'ex', { s: 14 })) });

  add({ s: 0, ti: 'Should this be an interrupt?', b: '11.1',
    tech: 'The same board, the IRQ arrow rose, the handler card below. Step 1: the rose arrow fades to grey and a big gold "?" hangs beside it; the question line under the board. Step 2: the title band: Wait for the Tick · Purpose-Built · video 11 of 11.',
    mo: ['The same board, the interrupt lit.', 'Should this be an interrupt at all?', 'Wait for the Tick · video 11 of 11.'],
    vo: "But look at what that interrupt is for. {s1} It waits for time to pass. That's all. So should it be an interrupt at all? This video sets one up properly, then asks whether you should have. {s2} Wait for the Tick.",
    why: 'The framing question, then the title.',
    svg: () => hd('Should this be an interrupt?') + farm({ fr: 0 }) + fragOut(1, irqLine()) +
      cc(40, 396, FISR, { s: 15, gut: 'sss', bc: 'rd' }) +
      frag(1, irqLine('d', { dash: 1 }) + t(560, 196, '?', { s: 64, c: 'a', w: 800 }) +
        t(500, 470, 'It only waits for time to pass.', { a: 'middle', s: 18, c: 'p' }) +
        t(500, 510, 'Should it be an interrupt at all?', { a: 'middle', s: 26, w: 800 })) +
      frag(2, titleCard()) });

  /* ============ S1 · The interrupt path ============ */
  const SX = [100, 280, 470, 680, 880], TY = 330;
  const stack = (x, y) => ['R0', 'R1', '…', 'PC'].map((r, i) => box(x, y + i * 26, 60, 22, 's', { fo: 0.16, rx: 4, l: r, ls: 13, lm: 1, lc: 'p' })).join('');
  add({ s: 1, ti: 'The interrupt path', b: '11.2',
    tech: 'A rose track across the frame at y 330, five station dots (numbered) with a verb under each: request · save · look up · handle · restore. A blue main-loop line at the bottom runs from the left and breaks where the interrupt arrives. Step 1: the chicken and a pressed button over station 1, a rose IRQ label. Step 2: a stack of slate register boxes (R0, R1, …, PC), "context saved". Step 3: a mini vector table, row 28 TIM2_IRQHandler lit. Step 4: the rose ISR card with gFeedChicken = TRUE;. Step 5: the slate boxes back, a rose "rti" pill, and the blue main loop continuing to the right ("picks up where it stopped"); the five-word caption.',
    mo: ['The main loop runs.', 'Request: an IRQ.', 'Save the context.', 'Look up the handler.', 'Handle: the ISR runs.', 'Restore, return from interrupt; the loop carries on.'],
    vo: "First, a quick map of an interrupt. The main loop is running. {s1} The chicken presses the button, and an interrupt request, an IRQ, reaches the processor. {s2} The processor saves its context: the registers it was using. {s3} It looks up the handler's address in the vector table. {s4} It runs the interrupt service routine, the ISR: here, one line that sets the flag. {s5} Then it restores the context, with a return from interrupt rather than a normal return, and the main loop picks up exactly where it stopped. If your compiler doesn't make you mark the handler, it adds that return for you. Request, save, look up, handle, restore. This video is about what comes before step one, and when to skip the whole path.",
    why: 'A refresher of the five-step path so the video stands alone.',
    svg: () => {
      const verbs = ['request', 'save', 'look up', 'handle', 'restore'];
      let s = hd('What happens when an interrupt fires') + line(40, TY, 960, TY, 'rd', { sw: 3, op: 0.5 });
      SX.forEach((x, i) => {
        s += frag(i + 1, C_(x, TY, 14, 'rd', 0.9, { sw: 0 }) + t(x, TY + 5, String(i + 1), { a: 'middle', s: 14, w: 800, c: '#16181d' }) +
          t(x, TY + 38, verbs[i], { a: 'middle', s: 17, w: 700, c: 'rd' }));
      });
      SX.forEach(x => { s += dot(x, TY, 5, 'rd', 0.5); });
      return s +
        line(40, 470, 240, 470, 'ex', { sw: 5 }) + t(40, 456, 'main loop', { s: 15, c: 'ex', w: 700 }) +
        frag(1, chicken(62, 220, { k: 0.62 }) + button(140, 240, { pressed: 1 }) + t(100, 300, 'IRQ', { a: 'middle', s: 15, m: 1, c: 'rd', w: 700 }) +
          line(240, 452, 240, 488, 'rd', { sw: 3 })) +
        frag(2, stack(250, 186) + t(280, 310, 'context saved', { a: 'middle', s: 13, c: 'p' })) +
        frag(3, vtable(388, 196, [['27', '…'], ['28', 'TIM2_IRQHandler'], ['29', '…']], { cw: [38, 146, 0], head: false, hi: 1, s: 13, rh: 28 }) +
          t(470, 300, 'vector table', { a: 'middle', s: 13, c: 'rd' })) +
        frag(4, cc(582, 218, ['gFeedChicken = TRUE;'], { s: 14, gut: 's', bc: 'rd' }) + t(682, 290, 'the ISR', { a: 'middle', s: 13, c: 'rd' })) +
        frag(5, stack(816, 186) + pill(884, 220, 'rti', 'rd', { s: 15, m: 1 }) + t(880, 310, 'return from interrupt', { a: 'middle', s: 13, c: 'p' }) +
          line(250, 470, 960, 470, 'ex', { sw: 5 }) + t(600, 456, 'picks up exactly where it stopped', { a: 'middle', s: 15, c: 'ex' }) +
          t(500, 530, 'request · save · look up · handle · restore', { a: 'middle', s: 20, w: 700 }));
    } });

  /* ============ S2 · Mask, set up, unmask ============ */
  add({ s: 2, ti: 'Turn it off first', b: '11.3',
    tech: 'Left: the TIM2 block (slate, gold dial). Right: the microcontroller. Between them a dashed rose IRQ line with a small gate (a switch, off) on it. Top: a dim line, fault exceptions are set up for you; peripheral interrupts you configure. Step 1: a gold note, power-up already disables and clears interrupts. Step 2: the gate flips on and the line goes solid rose into a half-built rose handler card; red ✗ and a spark, "crash". Step 3: the takeaway line: step one, disable it anyway.',
    mo: ['Peripheral interrupts must be configured.', 'Power-up already turned it off.', 'If it is on: it fires into a handler that isn’t ready.', 'Step one: disable it anyway.'],
    vo: "Fault exceptions are set up for you. Most peripheral interrupts you configure yourself. {s1} The first step is odd: turn the interrupt off. Power-up already disabled it, so why bother? {s2} Because if it's somehow on, it could fire halfway through your setup, into a handler that isn't ready. That's a crash. {s3} So step one: disable it, before anything else.",
    why: 'Why setup starts by masking the interrupt.',
    svg: () => {
      const MP = { pins: { l: 3, r: 3 }, sub: 'processor' };
      return hd('Step one: turn it off') +
        cap(40, 92, 'Fault exceptions: set up for you.   Peripheral interrupts: you configure them.', { s: 16 }) +
        box(60, 150, 180, 90, 's', { fo: 0.12, rx: 8 }) + dial(102, 195, 24, 0.6) + t(140, 190, 'TIM2', { s: 20, m: 1, w: 700, c: 'p' }) + t(140, 212, 'timer 2', { s: 13, c: 'd' }) +
        mcu(620, 130, MP) +
        fragOut(2, line(240, 195, 380, 195, 'rd', { sw: 3, dash: 1 }) + line(440, 195, 600, 195, 'rd', { sw: 3, dash: 1 }) + sw(410, 195, false, { k: 1.5 })) +
        t(410, 236, 'IRQ', { a: 'middle', s: 14, m: 1, c: 'rd', w: 700 }) +
        frag(1, note(60, 290, 420, 66, 'Power-up already disables and clears\ninterrupts. Do it again anyway.', 'a', { s: 16 })) +
        frag(2, line(240, 195, 380, 195, 'rd', { sw: 3.5 }) + line(440, 195, 600, 195, 'rd', { sw: 3.5 }) + sw(410, 195, true, { k: 1.5, c: 'rd' }) +
          arr(730, 272, 730, 318, 'rd', { sw: 3 }) +
          cc(580, 324, ['void TIM2_IRQHandler(void) {', '    // … not set up yet', '}'], { s: 15, gut: 'sss', bc: 'r' }) +
          spark(900, 360, 'r', 16) + t(900, 400, 'crash', { a: 'middle', s: 17, c: 'r', w: 700 }) + cross(560, 378, 'r', 30)) +
        frag(3, t(40, 500, 'Step one: disable the interrupt, before you touch anything else.', { s: 22, w: 700, c: 'sp' }));
    } });

  const LINE1 = ['NVIC->ICER[0] = (1<<28);  // disable timer 2 interrupt'];
  const DEFS = ['#define SCS_BASE   (0xE000E000UL)', '#define NVIC_BASE  (SCS_BASE + 0x0100UL)', '#define NVIC       ((NVIC_Type *) NVIC_BASE)'];
  const NVT = ['typedef struct {', '  __IO uint32_t ISER[8];      // Offset: 0x000', '       uint32_t RESERVED0[24];', '  __IO uint32_t ICER[8];      // Offset: 0x080', '  …', '} NVIC_Type;'];
  add({ s: 2, ti: 'One line, taken apart', b: '11.3',
    tech: 'Top: the line NVIC->ICER[0] = (1<<28); on a lilac-gutter card (16 px). Step 1: an arrow from NVIC to the three #defines (comments cut), each evaluated at the right in lilac: 0xE000E000; + 0x100 = 0xE000E100; a pointer to NVIC_Type. Step 2: the NVIC_Type struct card (ISER[8], RESERVED0[24], ICER[8], …), ICER line highlighted; beside it a memory strip to scale: eight lilac ISER words (0x20 bytes), a grey RESERVED0 block (0x60 bytes), ICER[0] lit gold at offset 0x80. Step 3: the sums: 0x20 + 0x60 = 0x80; 0xE000E100 + 0x80 = 0xE000E180. Step 4: dim caption, no header? write the struct from the manual.',
    mo: ['One line of setup.', 'NVIC: a pointer, 0xE000E100.', 'The struct lays out the registers.', 'ICER[0] is at 0xE000E180.', 'No header? Write the struct yourself.'],
    vo: "Interrupts are set up through memory-mapped registers, and vendors ship a header so you don't write raw addresses. Take one line apart. {s1} NVIC, the interrupt controller, is a pointer: 0xE000E000, plus 0x100, is 0xE000E100, cast to a pointer to a struct. {s2} The struct lays the registers out in order: eight set-enable words, thirty-two bytes; twenty-four reserved words, ninety-six bytes; then the clear-enable words. {s3} Thirty-two plus ninety-six is 0x80, as the comment says. So the first clear-enable word is at 0xE000E180. {s4} A header turns an address into a name. And if no one wrote one for you, you can build this struct from the manual.",
    why: 'Shows that a vendor name is an address, with the arithmetic checked on screen.',
    svg: () => {
      const SX0 = 490, SY0 = 330, u = 100 / 0x20;
      return hd('One line, taken apart') +
        cc(40, 72, LINE1, { s: 16, gut: 'r' }) +
        frag(1, arr(76, 116, 76, 156, 'sp', { sw: 2, h: 8 }) + cc(40, 160, DEFS, { s: 14, gut: 'rrr' }) +
          t(466, cc.ly(160, 0) + 5, '= 0xE000E000', { s: 15, m: 1, c: 'sp' }) +
          t(466, cc.ly(160, 1) + 5, '= 0xE000E000 + 0x100 = 0xE000E100', { s: 15, m: 1, c: 'sp' }) +
          t(466, cc.ly(160, 2) + 5, '= a pointer to NVIC_Type at 0xE000E100', { s: 15, m: 1, c: 'sp', w: 700 })) +
        frag(2, cc(40, 276, NVT, { s: 14, gut: ' rrr  ' }) + cc(40, 276, NVT, { s: 14, only: 'hl', hl: [3] }) +
          t(SX0, SY0 - 12, '0x000', { s: 13, m: 1, c: 'd' }) + t(SX0 + 0x20 * u, SY0 - 12, '0x020', { s: 13, m: 1, c: 'd', a: 'middle' }) + t(SX0 + 0x80 * u + 20, SY0 - 12, '0x080', { s: 13, m: 1, c: 'a', a: 'middle', w: 700 }) +
          [0, 1, 2, 3, 4, 5, 6, 7].map(k => R_(SX0 + k * 12.5, SY0, 12.5, 40, 'sp', 0.35, { rx: 2, sw: 1 })).join('') +
          R_(SX0 + 0x20 * u, SY0, 0x60 * u, 40, 'd', 0.12, { rx: 3, sw: 1.2 }) + t(SX0 + 0x20 * u + 0x30 * u, SY0 + 25, 'RESERVED0[24]', { a: 'middle', s: 13, m: 1, c: 'd' }) +
          R_(SX0 + 0x80 * u, SY0, 40, 40, 'a', 0.3, { rx: 3, sw: 2.4, fill: 'sp' }) +
          t(SX0 + 50, SY0 + 62, 'ISER[0..7]', { a: 'middle', s: 13, m: 1, c: 'sp' }) + t(SX0 + 50, SY0 + 80, '0x20 bytes', { a: 'middle', s: 13, m: 1, c: 'd' }) +
          t(SX0 + 0x50 * u, SY0 + 80, '0x60 bytes', { a: 'middle', s: 13, m: 1, c: 'd' }) +
          t(SX0 + 0x80 * u + 20, SY0 + 62, 'ICER[0]', { a: 'middle', s: 13, m: 1, c: 'a', w: 700 })) +
        frag(3, t(SX0, 452, '0x20 + 0x60 = 0x80', { s: 17, m: 1, c: 'sp' }) + t(SX0, 482, 'ICER[0] = 0xE000E100 + 0x80 = 0xE000E180', { s: 17, m: 1, c: 'sp', w: 700 })) +
        frag(4, cap(40, 530, 'No header? You can write this struct yourself from the manual.', { s: 16 }));
    } });

  const R32 = { n: 32 }, RX = 130;
  add({ s: 2, ti: 'Set, clear, and the right bit', b: '11.3',
    tech: 'Two 32-bit lilac rows: ICER[0] (clear-enable, write 1 to disable) and ISER[0] (set-enable, write 1 to enable), all zeros. Under them the code line NVIC->ICER[0] = (1<<28);. Step 1: bit 28 of ICER[0] lands gold, "(1<<28) = 0x10000000", "timer 2: masked". Step 2: a red dashed ring on bit 2; a gold correction note: a tempting slip, (1<<2) struck through, sets bit 2; timer 2 is interrupt 28 in this processor’s vector table; a mini vector table, row 28 TIM2_IRQHandler lit. Step 3: a gold line under ICER: every 0 written changes nothing.',
    mo: ['Two registers: set-enable and clear-enable.', 'A 1 in bit 28: timer 2 is masked.', 'Bit 28, not bit 2.', 'Zeros change nothing.'],
    vo: "Every interrupt here has two bits: one in a set-enable register, one in a clear-enable register. Writing a 1 to the clear bit disables it. That's called masking. {s1} Timer 2's bit goes in, and its interrupt is masked. {s2} But which bit? It's tempting to shift by two, for timer 2. But the bit is the interrupt's number, and this processor's vector table lists timer 2 as interrupt 28. So shift by 28: 0x10000000. {s3} Writing zeros does nothing, so you can't switch off another interrupt by accident.",
    why: 'Set and clear registers, masking, and the correct bit for timer 2.',
    svg: () => {
      const W = reg.w(R32), Y1 = 120, Y2 = 250, b2 = reg.cx(RX, R32, 2), b28 = reg.cx(RX, R32, 28);
      return hd('Set, clear, and the right bit') +
        reg(RX, Y1, { ...R32, bits: 0, name: 'ICER[0]', ns: 15 }) +
        cap(RX, Y1 + 62, 'clear-enable: write 1 to disable (mask)', { s: 15, c: 'p' }) +
        reg(RX, Y2, { ...R32, bits: 0, name: 'ISER[0]', ns: 15 }) +
        cap(RX, Y2 + 62, 'set-enable: write 1 to enable', { s: 15, c: 'p' }) +
        cc(40, 340, LINE1, { s: 16, gut: 'r' }) +
        frag(1, reg(RX, Y1, { ...R32, bits: 1 << 28, only: [28], hi: [28] }) +
          t(RX + W, Y1 + 62, '(1<<28) = 0x10000000', { a: 'end', s: 16, m: 1, c: 'sp', w: 700 }) +
          t(b28, Y1 - 30, 'timer 2: masked', { a: 'middle', s: 14, c: 'a', w: 700 })) +
        frag(2, `<rect x="${n1(b2 - 15)}" y="${Y1 - 5}" width="30" height="44" rx="6" fill="none" stroke="${col('r')}" stroke-width="2.2" stroke-dasharray="4 4"/>` +
          box(40, 404, 560, 118, 'a', { fo: 0.08, rx: 8 }) +
          t(58, 432, 'a tempting slip:', { s: 15, c: 'a', w: 700 }) + t(196, 432, '(1<<2)', { s: 16, m: 1, c: 'd' }) + line(194, 427, 256, 427, 'r', { sw: 2.2 }) + t(268, 432, 'sets bit 2', { s: 15, c: 'd' }) +
          t(58, 462, 'Timer 2 is interrupt 28 in this processor’s', { s: 16 }) + t(58, 484, 'vector table: shift by 28, not 2.', { s: 16 }) +
          t(58, 510, 'NVIC->ICER[0] = (1<<28);', { s: 15, m: 1, c: 'sp', w: 700 }) +
          vtable(630, 410, [['…', '…', ''], ['28', 'TIM2_IRQHandler', 'TIM2 global'], ['…', '…', '']], { cw: [44, 160, 120], head: ['#', 'vector', 'comment'], hi: 1, s: 13, rh: 28, title: 'this processor’s vector table' })) +
        frag(3, t(RX, Y1 + 86, 'Every 0 written changes nothing: another interrupt can’t be switched off by accident.', { s: 15, c: 'a' }));
    } });

  // the two-switch path: timer → switch A (peripheral) → switch B (interrupt controller) → processor
  const PY = 210, SA = 330, SB_ = 540;
  const pathBase = (o = {}) => box(60, PY - 40, 170, 80, 's', { fo: 0.12, rx: 8 }) + dial(96, PY, 22, o.fr != null ? o.fr : 0.6) + t(128, PY - 4, 'TIM2', { s: 20, m: 1, w: 700, c: 'p' }) + t(128, PY + 18, 'timer 2', { s: 13, c: 'd' }) +
    line(230, PY, SA - 26, PY, 'd', { sw: 2.5 }) + line(SA + 26, PY, SB_ - 26, PY, 'd', { sw: 2.5 }) + line(SB_ + 26, PY, 650, PY, 'd', { sw: 2.5 }) +
    box(650, PY - 40, 190, 80, 's', { fo: 0.14, rx: 8, l: 'processor', ls: 18, lc: 'p' }) +
    t(SA, PY + 46, 'peripheral', { a: 'middle', s: 15, w: 700 }) + t(SA, PY + 66, 'TIM2->DIER bit 0', { a: 'middle', s: 14, m: 1, c: 'sp' }) +
    t(SB_, PY + 46, 'interrupt controller', { a: 'middle', s: 15, w: 700 }) + t(SB_, PY + 66, 'NVIC->ISER[0] bit 28', { a: 'middle', s: 14, m: 1, c: 'sp' });
  const swA = on => sw(SA, PY, on, { k: 1.5 }), swB = on => sw(SB_, PY, on, { k: 1.5 });
  const CFG = ['TIM2->DIER |= 0x01;               // interrupt definition reg, on update', 'TIM2->CR1  |= TIM_OPMODE_SINGLE;  // stop incrementing after it expires'];
  add({ s: 2, ti: 'Two switches', b: '11.3',
    tech: 'The path drawn left to right: TIM2 (slate, gold dial) → switch A (peripheral: TIM2->DIER bit 0) → switch B (interrupt controller: NVIC->ISER[0] bit 28) → processor. Both switches off. Step 1: the DIER line types in on a lilac-gutter card; switch A flips on. Step 2: the CR1 line; a gold pill under the timer, "one-shot: count once, then stop". Step 3: two slate manual tabs hover over the switches, "peripheral pages" and "interrupt pages", dashed to each switch; the takeaway line.',
    mo: ['The path: timer, two switches, processor.', 'DIER bit 0: the peripheral’s switch.', 'CR1: single-shot mode.', 'Two switches, two places in the manual.'],
    vo: "Next, the peripheral. Picture the path from the timer to the processor. {s1} The timer's interrupt-enable register: set bit 0, and the timer asks for an interrupt when it expires. That's the first switch. {s2} Its control register gets single-shot mode: count once, then stop. {s3} But that doesn't turn the interrupt on. Many processors have a second switch, in the interrupt controller, documented in a different part of the manual. Both have to be on.",
    why: 'The two enables every peripheral interrupt needs.',
    svg: () => hd('Two switches') + pathBase() + fragOut(1, swA(false)) + swB(false) +
      cc(40, 360, ['+1' + CFG[0], '+2' + CFG[1]], { s: 15, gut: 'rr' }) +
      frag(1, swA(true)) +
      frag(2, pill(60, PY + 86, 'one-shot: count once, then stop', 'a', { s: 13 })) +
      frag(3, pill(SA - 74, 92, 'peripheral pages', 's', { s: 14 }) + line(SA, 122, SA, PY - 16, 's', { dash: 1, sw: 1.5 }) +
        pill(SB_ - 70, 92, 'interrupt pages', 's', { s: 14 }) + line(SB_, 122, SB_, PY - 16, 's', { dash: 1, sw: 1.5 }) +
        t(40, 490, 'Two switches, in two places in the manual. Both have to be on.', { s: 22, w: 700, c: 'sp' })) });

  add({ s: 2, ti: 'Pause: the timer expires, masked', b: '11.3',
    tech: 'The two-switch path again: switch A on, switch B off (from the mask). A small scope under the timer shows the gold count rising toward its limit. The rose ISR card on the right, dimmed. Bottom left: the setup so far (ICER, DIER, CR1). The question under the heading. ' + PAUSE + ' Step 2: a rose line from the timer to switch B, a red ✗ there, "masked: stops here"; the answer, no (all three fade at step 3). Step 3: two lines type in (ISER (1<<28), CR1 |= TIM_CR1_CEN); switch B closes. Step 4: the rose line runs all the way into the processor, the ISR card lights with ✓; the strip mask → configure → unmask → start.',
    mo: ['The timer expires now. Does the handler run?', 'Pause: 4 s.', 'No: the controller still masks it.', 'Unmask (ISER bit 28), then start (CEN).', 'The next expiry runs the handler. Mask, configure, unmask, start.'],
    vo: "Here's where things stand. The timer's switch is on, and it's counting. The controller's switch is still off, from the masking step. The timer expires now. Does its handler run? {s1} <gap 4> {s2} No. The timer asked, but the controller was still masking it. Nothing runs, and no grain drops. {s3} The last two lines fix that: set bit 28 in the set-enable register to unmask it, and set the counter-enable bit to start the timer. {s4} Now the next expiry reaches the handler. Mask, configure, unmask, start.",
    why: 'Pause beat 1: predict whether a masked interrupt reaches its handler.',
    svg: () => {
      const SC = [40, 300, 190, 70];
      return hd('Your turn') + t(40, 104, 'The timer expires now. Does TIM2_IRQHandler run?', { s: 20, w: 700 }) +
        pathBase({ fr: 0.05 }) + swA(true) + fragOut(3, swB(false)) +
        scope(...SC, { nx: 6, ny: 3 }) + analog(SC[0] + 6, SC[1] + 12, SC[2] - 30, SC[3] - 18, u => u, { uni: 1, n: 20 }) + line(SC[0] + 4, SC[1] + 12, SC[0] + SC[2] - 4, SC[1] + 12, 'a', { dash: 1, sw: 1.2 }) +
        t(SC[0] + SC[2] + 14, SC[1] + 26, 'count', { s: 13, c: 'a' }) + t(SC[0] + SC[2] + 14, SC[1] + 44, 'near its limit', { s: 13, c: 'a' }) +
        cc(650, 290, FISR, { s: 14, gut: 'sss', dim: [0, 1, 2] }) +
        cc(40, 404, ['NVIC->ICER[0] = (1<<28);', CFG[0].slice(0, 19), CFG[1].slice(0, 32), '+3NVIC->ISER[0] = (1<<28);     // enable timer 2 interrupt', '+3TIM2->CR1    |= TIM_CR1_CEN;  // start the timer counting'], { s: 14, gut: 'rrrrr' }) +
        ringAt(1) +
        fragOut(3, frag(2, line(230, PY, SB_ - 26, PY, 'rd', { sw: 4 }) + cross(SB_, PY - 22, 'r', 26) + t(SB_ - 22, PY - 26, 'masked: stops here', { a: 'end', s: 15, c: 'r', w: 700 }) +
          t(600, 410, 'No. The handler never runs.', { s: 19, w: 700, c: 'p' }))) +
        frag(3, swB(true) + chip(SB_ - 40, PY + 76, 'set', { l: 'bit 28 set' })) +
        frag(4, line(230, PY, 650, PY, 'rd', { sw: 4 }) + cc(650, 290, FISR, { s: 14, gut: 'sss', bc: 'rd' }) + check(940, 336, 'g', 26) +
          pill(600, 470, 'mask', 'sp', { s: 14 }) + arr(660, 485, 676, 485, 'd', { sw: 2, h: 7 }) + pill(680, 470, 'configure', 'sp', { s: 14 }) + arr(780, 485, 796, 485, 'd', { sw: 2, h: 7 }) +
          pill(800, 470, 'unmask', 'sp', { s: 14 }) + pill(800, 508, 'start', 'a', { s: 14 }) + arr(838, 501, 838, 507, 'd', { sw: 2, h: 7 }));
    } });

  /* ============ S3 · When to use interrupts ============ */
  add({ s: 3, ti: 'Their power, and their price', b: '11.4',
    tech: 'Two columns. Left, green ✓ "reach for an interrupt": (1) a UART buffer, a row of blue slots that a rose ISR fills from the right while the blue main loop reads from the left; (2) a button line with a gold stopwatch, must react fast; (3) a magnifier over a clock, checking would eat time. Right, red ✗ "what it costs": (3) rose overhead blocks growing; a blue x → y timeline cut by rose slices, with a dim RTOS footnote; (4) two threads crossing at a gold bolt, race conditions; two slate chips with a swap arrow, less portable. Step 4 also: the gold takeaway line.',
    mo: ['When is an interrupt the right tool?', 'A buffer to fill or empty.', 'Fast inputs; costly checks.', 'Costs: overhead, determinism.', 'Costs: races, portability.'],
    vo: "So when is an interrupt the right tool? {s1} When a buffer needs filling or emptying, like a serial port's: the interrupt is a background task that feeds it while the main loop uses the data. {s2} When an input must be handled fast. And when checking for an event would steal time from other work. {s3} But interrupts cost something. Overhead each time, and it adds up. And determinism: without interrupts you can say, once x happens, y happens. With them, you can't. {s4} The code stops being linear, so debugging is harder, and races that depend on exact timing are very hard to find. And the setup is compiler- and processor-specific, so it's less portable. That's the price of a background task you can't see.",
    why: 'What interrupts are good for, and what they cost.',
    svg: () => {
      const L = (y, a, b) => t(250, y, a, { s: 16, w: 600 }) + (b ? t(250, y + 21, b, { s: 14, c: 'd' }) : '');
      const R = (y, a, b) => t(660, y, a, { s: 16, w: 600 }) + (b ? t(660, y + 21, b, { s: 14, c: 'd' }) : '');
      return hd('When is an interrupt the right tool?') +
        t(40, 104, '✓ reach for an interrupt', { s: 20, c: 'g', w: 700 }) + t(530, 104, '✗ what it costs', { s: 20, c: 'r', w: 700 }) +
        line(505, 90, 505, 470, 'k', { sw: 1.5 }) +
        frag(1, t(70, 140, 'UART buffer', { s: 13, c: 'd' }) + cells(70, 150, ['A', 'B', 'C', ''], { w: 28, h: 30, gap: 3, s: 14 }) +
          arr(226, 165, 196, 165, 'rd', { sw: 2.5, h: 8 }) + t(206, 200, 'ISR fills', { a: 'middle', s: 13, c: 'rd' }) +
          arr(68, 165, 42, 165, 'ex', { sw: 2.5, h: 8 }) + t(70, 200, 'loop reads', { a: 'middle', s: 13, c: 'ex' }) +
          L(160, 'a buffer to fill or empty', 'a background task feeds it')) +
        frag(2, wave(50, 254, 110, 30, '110000', { c: 'rd' }) + stopwatch(196, 268) + L(264, 'an input that must react fast', 'the more real-time, the better the fit') +
          C_(110, 380, 24, 'a', 0.06) + line(110, 380, 110, 366, 'a', { sw: 2 }) + line(110, 380, 120, 386, 'a', { sw: 2 }) +
          C_(150, 368, 20, 'p', 0.05, { sw: 2.5 }) + line(164, 382, 184, 402, 'p', { sw: 4 }) + L(370, 'an event costly to check for', 'checking would eat other work\u2019s time')) +
        frag(3, [0, 1, 2, 3, 4].map(k => R_(540 + k * 18, 182 - k * 8, 14, 10 + k * 8, 'rd', 0.4, { rx: 2, sw: 1 })).join('') + R(160, 'overhead on every interrupt', 'with many, it adds up') +
          line(540, 270, 566, 270, 'ex', { sw: 4 }) + R_(568, 262, 8, 16, 'rd', 0.7, { sw: 0 }) + line(578, 270, 600, 270, 'ex', { sw: 4 }) + R_(602, 262, 8, 16, 'rd', 0.7, { sw: 0 }) + line(612, 270, 636, 270, 'ex', { sw: 4 }) +
          t(540, 256, 'x', { s: 14, m: 1, c: 'ex' }) + t(630, 256, 'y', { s: 14, m: 1, c: 'ex' }) +
          R(262, 'less deterministic', 'no longer “once x happens, y happens”') + cap(660, 305, 'some real-time OSes are; usually the costly ones', { s: 13 })) +
        frag(4, PA('M540 340 C 570 340, 600 400, 630 400', 'ex', { sw: 2.5 }) + PA('M540 400 C 570 400, 600 340, 630 340', 'rd', { sw: 2.5 }) + bolt(592, 354) +
          R(362, 'race conditions', 'code isn’t linear: harder to debug') +
          box(540, 430, 34, 30, 's', { fo: 0.16, rx: 4 }) + box(600, 430, 34, 30, 's', { fo: 0.16, rx: 4 }) + arr(576, 445, 598, 445, 'd', { sw: 2, h: 7 }) +
          R(442, 'less portable', 'compiler- and processor-specific') +
          t(500, 530, 'Every interrupt is a little background task you can’t see in the main loop.', { a: 'middle', s: 19, w: 700, c: 'a' }));
    } });

  add({ s: 3, ti: 'Save them for their special power', b: '11.4',
    tech: 'A rule card (rose border): "Save interrupts for their special power", three lines appearing one per step, each with a numbered rose chip: time-critical · expensive to check, and rare · a short background task that smooths things out. Step 3 also: the line under the card, try it without an interrupt first. Step 4: the feed timer (gold dial and the feeder) at the right; a red ✗ and a short reason beside each rule line.',
    mo: ['The rule card.', 'Time-critical.', 'Expensive to check, and rare.', 'A short background task. Otherwise, try without.', 'The feed timer fits none of the three.'],
    vo: "Interrupts can cost more to build and maintain than another solution. So save them for their special power. {s1} The system is time-critical. {s2} Or an event is expensive to check for, and rare. {s3} Or a short background task makes the system run more smoothly. If it's none of these, try it without an interrupt first. {s4} Now hold up the feed timer. Feeding a chicken isn't time-critical, it's cheap to check, and it runs on a schedule. None of the three fits.",
    why: 'A rule of thumb, applied to the cold open’s timer.',
    svg: () => {
      const RL = (f, y, n, txt) => frag(f, C_(80, y - 6, 15, 'rd', 0.3) + t(80, y, String(n), { a: 'middle', s: 15, w: 800, c: 'rd' }) + t(108, y, txt, { s: 20, w: 600 }));
      const X = (y, txt) => cross(640, y + 2, 'r', 22) + t(660, y, txt, { s: 16, c: 'p' });
      return hd('Save them for their special power') +
        box(40, 96, 560, 300, 'rd', { fo: 0.05, rx: 12 }) + t(64, 138, 'Use an interrupt when…', { s: 22, w: 800, c: 'rd' }) +
        RL(1, 200, 1, 'the system is time-critical') + RL(2, 268, 2, 'an event is expensive to check for,') + frag(2, t(108, 292, 'and happens rarely', { s: 20, w: 600 })) +
        RL(3, 352, 3, 'a short background task smooths things out') +
        frag(3, t(40, 450, 'None of these? Try it without an interrupt first.', { s: 22, w: 700, c: 'a' })) +
        frag(4, dial(700, 150, 24, 0.4) + feeder(790, 128) + t(746, 210, 'the feed timer', { a: 'middle', s: 14, c: 'd', w: 600 }) +
          X(240, 'not time-critical') + X(284, 'cheap to check;') + t(660, 306, 'on a schedule', { s: 16, c: 'p' }) + X(354, 'nothing to smooth out'));
    } });

  /* ============ S4 · Polling ============ */
  add({ s: 4, ti: 'Are you done yet?', b: '11.5',
    tech: 'Top right, dim: some needs are met in hardware (a faster processor keeps up); the rest in software. Two rows on the left. Step 1: a person asks another person "Done yet?" five times (stacked bubbles); the other’s reply bubble turns red; "rude between people". Step 2: a blue main-loop box asks a slate peripheral five times; calm replies "not yet … done"; "fine for a processor" green. Step 3: right column, polling costs processor time even with no events; in an idle loop, it’s free.',
    mo: ['Hardware fixes some needs; software the rest.', 'A person gets annoyed.', 'A peripheral doesn’t mind.', 'Polling costs time, except in an idle loop.'],
    vo: "Some needs can be met in hardware, like a faster processor. The rest you solve in software, and the simplest way is polling. {s1} Ask a person 'are you done yet?' five times, and they'll get annoyed. {s2} Ask a peripheral five thousand times, and it doesn't mind. That's polling. {s3} It costs processor time, even when nothing happens. But in an idle loop, that time is free anyway.",
    why: 'Polling, introduced as asking politely and often.',
    svg: () => {
      const asks = (x, y, c) => [0, 1, 2, 3, 4].map(k => bubble(x + k * 8, y + k * 26, 'Done yet?', c, { s: 13 })).join('');
      return hd('Are you done yet?') +
        cap(600, 100, 'Some needs: hardware (a faster', { s: 15 }) + cap(600, 120, 'processor keeps up). The rest: software.', { s: 15 }) +
        frag(1, person(80, 200, { l: 'you' }) + asks(130, 110, 'p') + person(420, 200, { l: 'a person' }) + bubble(450, 118, 'Stop asking!', 'r', { s: 14 }) +
          t(130, 278, 'rude between people', { s: 16, c: 'r', w: 700 })) +
        frag(2, mod(40, 360, 110, 60, 'main loop', { c: 'app', ls: 15 }) + asks(160, 320, 'ex') +
          box(400, 360, 110, 60, 's', { fo: 0.16, rx: 6, l: 'peripheral', ls: 15, lc: 'p' }) + bubble(420, 318, 'not yet', 's', { s: 13 }) + bubble(470, 440, 'done', 'g', { s: 13 }) +
          t(160, 520, 'fine for a processor', { s: 16, c: 'g', w: 700 }) + check(330, 521, 'g', 20)) +
        frag(3, box(600, 200, 360, 150, 'ex', { fo: 0.06, rx: 10 }) + t(620, 236, 'Polling costs processor time,', { s: 17, w: 600 }) + t(620, 260, 'even when nothing happens.', { s: 17, w: 600 }) +
          t(620, 300, 'In an idle loop, that time', { s: 17, c: 'g', w: 600 }) + t(620, 324, 'is free anyway.', { s: 17, c: 'g', w: 600 }));
    } });

  const LC = [250, 300, 112];
  add({ s: 4, ti: 'The idle loop', b: '11.5',
    tech: 'A blue main-loop circle (left). Step 1: three checks hang off it, each a blue pill with a lilac status-bit cell: fox button pressed? · time to feed? · hardware done?; dim note at the right: everything the system waits for, in the code. Step 2: a gold stopwatch on "hardware done?", "add a timeout"; a red ✗ "missed the event, or the command never arrived", caught: "timeout ends the wait" ✓. Step 3: a dim caption at the foot: one case you can’t poll, a sleeping processor needs an interrupt to wake; and the gold line, for the chicken, all we need is to wait for time to pass.',
    mo: ['The main loop, going round.', 'Three checks, each a status bit.', 'Waiting on hardware: add a timeout.', 'Sleep needs an interrupt. The chicken just needs time.'],
    vo: "For the chicken, the fox button and feed timer were interrupts sending events to the main loop. If that's all the system does, make them checks in the loop. {s1} Each time round, read a status bit. Fox button pressed? Time to feed? Hardware finished? Everything the system waits for is right there in the code. {s2} When you poll hardware, add a timeout, in case you missed the event or the hardware never got the command. {s3} One case you can't poll: a sleeping processor needs an interrupt to wake it. But the chicken only needs us to wait for time to pass, which is what many embedded systems spend their cycles doing.",
    why: 'The idle loop as the place to poll, with the timeout rule.',
    svg: () => {
      const [cx, cy, r] = LC;
      const bit = (x, y, v) => box(x, y, 30, 30, 'sp', { fo: v ? 0.5 : 0.08, rx: 4, l: String(v), ls: 15, lm: 1, lc: v ? 'i' : 'd' });
      return hd('Poll in the idle loop') + loopC(cx, cy, r, { l: 'main loop', sub: 'going round' }) +
        frag(1, chk(cx, cy, r, -40, 400, 166, 'fox button pressed?') + bit(596, 166, 0) +
          chk(cx, cy, r, 0, 400, 286, 'time to feed?') + bit(546, 286, 0) +
          chk(cx, cy, r, 40, 400, 406, 'hardware done?') + bit(556, 406, 1) +
          t(590, 130, 'status bits', { s: 13, c: 'sp', a: 'middle' }) +
          t(680, 190, 'Everything the system', { s: 16, c: 'p' }) + t(680, 212, 'waits for, right there', { s: 16, c: 'p' }) + t(680, 234, 'in the code.', { s: 16, c: 'p' })) +
        frag(2, stopwatch(624, 421, 16) + t(650, 414, 'add a timeout', { s: 17, c: 'a', w: 700 }) +
          cross(658, 448, 'r', 18) + t(676, 448, 'missed the event?', { s: 14, c: 'r' }) +
          check(658, 472, 'g', 18) + t(676, 472, 'the timeout ends the wait', { s: 14, c: 'g' })) +
        frag(3, cap(40, 512, 'One case you can’t poll: a sleeping processor needs an interrupt to wake it.', { s: 15 }) +
          t(40, 540, 'For the chicken, all we need is to wait for time to pass.', { s: 18, c: 'a', w: 700 }));
    } });

  /* ============ S5 · The system tick ============ */
  add({ s: 5, ti: 'The system tick', b: '11.6',
    tech: 'A scope across the top with a gold pulse train, one pulse per millisecond (1 ms/div). Step 1: small rose marks under every pulse, a rose arrow down to a lilac counter "gSystemTicks = 41207 → +1"; right, a dim side note, needn’t be 1 ms: an audio system might tick at 44,100 Hz; "still an interrupt, but a general one". Step 2: a blue card, void DelayMs(tTime delay);. Step 3: beside it, "waits about that long": poor for 1 ms, fine for 10 or 100 ms; for 1 ms accuracy a faster tick, more overhead; gold: fenceposts and jitter.',
    mo: ['A tick: a pulse every millisecond.', 'Each tick adds one to a counter.', 'DelayMs.', 'About that long: fenceposts and jitter.'],
    vo: "Many systems have a tick: a timer interrupt that marks time passing, often once a millisecond. {s1} Each tick adds one to a counter. It needn't be a millisecond: an audio system might tick at 44,100 Hz. It's still an interrupt, but a general one that every timing need can ride on. {s2} The first thing it gives you is a delay: DelayMs. {s3} It waits about that long. Poor for one millisecond, fine for ten or a hundred. Need better? Use a faster tick, and pay more interrupt overhead. The error comes from fenceposts and jitter.",
    why: 'The system tick, and the delay function it gives.',
    svg: () => {
      const S0 = [40, 92, 560, 130];
      return hd('The system tick') + scope(...S0, { nx: 10, ny: 4, ch: 'tick · 1 ms/div' }) +
        wave(S0[0] + 4, S0[1] + 34, S0[2] - 8, 70, null, { duty: 0.14, periods: 10 }) +
        frag(1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => dot(S0[0] + 4 + (k + 0.07) * (S0[2] - 8) / 10, 246, 4, 'rd')).join('') +
          arr(160, 256, 160, 290, 'rd', { sw: 2.5, h: 9 }) + t(176, 280, 'each tick: an interrupt adds one', { s: 14, c: 'rd' }) +
          box(40, 300, 360, 50, 'sp', { fo: 0.1, rx: 8 }) + t(58, 332, 'gSystemTicks = 41207', { s: 18, m: 1, c: 'sp', w: 700 }) + pill(320, 311, '+1', 'rd', { s: 15, m: 1 }) +
          t(640, 120, 'needn’t be 1 ms:', { s: 16, c: 'd', w: 600 }) + t(640, 142, 'an audio system might', { s: 16, c: 'd' }) + t(640, 164, 'tick at 44,100 Hz', { s: 16, c: 'd' }) +
          t(640, 220, 'Still an interrupt,', { s: 17, c: 'p', w: 600 }) + t(640, 242, 'but a general one.', { s: 17, c: 'p', w: 600 })) +
        frag(2, cc(40, 390, ['void DelayMs(tTime delay);'], { s: 18, gut: 'a', bc: 'ex' })) +
        frag(3, t(400, 400, 'waits about that long:', { s: 17, w: 700 }) +
          t(400, 426, 'poor for 1 ms · fine for 10 or 100 ms', { s: 16, c: 'p' }) +
          t(400, 452, 'need 1 ms accuracy? a faster tick, more interrupt overhead', { s: 15, c: 'd' }) +
          t(400, 500, 'Why only about: fenceposts and jitter.', { s: 19, c: 'a', w: 700 }));
    } });

  const FX = k => 100 + k * 80;
  add({ s: 5, ti: 'Fenceposts', b: '11.6',
    tech: 'A 100 m fence: two dim rails from 0 m to 100 m, a ground line, "10 m" between the first two posts; the question at the top. Step 1: gold posts 1–10 at 0–90 m, numbered; at 100 m a red ✗ "10 posts? the end has none". Step 2: the red fades; post 11 lands at 100 m, green ✓ "11 posts: 10 gaps". Step 3: a gold tick line under the fence, ticks 1–11 aligned with the posts, each gap "1 ms"; caption: ticks are posts, milliseconds are the gaps.',
    mo: ['A 100 m fence, a post every 10 m. How many posts?', 'Ten? The end has none.', 'Eleven: ten gaps, eleven posts.', 'Ticks are posts; milliseconds are the gaps.'],
    vo: "Fenceposts first. A fence a hundred metres long, with a post every ten metres. How many posts? {s1} Ten, says the quick answer. But then the end has no post. {s2} Ten gaps need eleven posts. {s3} Ticks work the same way: ticks are the posts, milliseconds are the gaps. To cover a whole delay, count one more tick than you'd think.",
    why: 'The fencepost error, made concrete before the tick timing.',
    svg: () => {
      const post = (k, c = 'a') => R_(FX(k) - 5, 196, 10, 78, c, 0.55, { rx: 2, sw: 1.5 }) + t(FX(k), 186, String(k + 1), { a: 'middle', s: 14, m: 1, c, w: 700 });
      return hd('Fenceposts') + t(40, 104, 'A 100 m fence with a post every 10 m. How many posts?', { s: 20, w: 600 }) +
        line(90, 220, 910, 220, 'p', { sw: 2, op: 0.5 }) + line(90, 248, 910, 248, 'p', { sw: 2, op: 0.5 }) + line(60, 274, 940, 274, 'd', { sw: 1.5 }) +
        t(100, 298, '0 m', { a: 'middle', s: 14, m: 1, c: 'd' }) + t(900, 298, '100 m', { a: 'middle', s: 14, m: 1, c: 'd' }) +
        arr(140, 292, 106, 292, 'd', { sw: 1.5, h: 6 }) + arr(140, 292, 174, 292, 'd', { sw: 1.5, h: 6 }) + t(140, 316, '10 m', { a: 'middle', s: 13, m: 1, c: 'd' }) +
        frag(1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => post(k)).join('')) +
        fragOut(2, frag(1, cross(900, 240, 'r', 34) + t(900, 344, '10 posts? the end has none', { a: 'end', s: 16, c: 'r', w: 700 }))) +
        frag(2, post(10, 'g') + check(940, 238, 'g', 26) + t(900, 344, '11 posts: 10 gaps', { a: 'end', s: 17, c: 'g', w: 700 })) +
        frag(3, line(90, 420, 910, 420, 'a', { sw: 2 }) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(k => line(FX(k), 406, FX(k), 434, 'a', { sw: 3 }) + t(FX(k), 454, String(k + 1), { a: 'middle', s: 13, m: 1, c: 'a' })).join('') +
          [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => t(FX(k) + 40, 412, '1 ms', { a: 'middle', s: 13, m: 1, c: 'd' })).join('') +
          t(40, 398, 'ticks', { s: 14, c: 'a', w: 700 }) +
          t(500, 512, 'Ticks are the posts. Milliseconds are the gaps.', { a: 'middle', s: 22, w: 700 }));
    } });

  add({ s: 5, ti: 'Pause: five ticks from half-way', b: '11.6',
    tech: 'A gold tick line, ticks 1–11, 1 ms apart. A blue arrow drops half-way between ticks 3 and 4: "DelayMs(5) called here". The question at the top. ' + PAUSE + ' Step 2: a blue span from the call; under ticks 4–8, the counted ticks 1–5 (gold) and the real time 0.5, 1.5, 2.5, 3.5, 4.5 ms; 4.5 in red with ✗ "short by 0.5 ms". Step 3: tick 9: count 6 at 5.5 ms, green ✓ "at least 5". Step 4: the rule box: count n ticks ⇒ between n − 1 and n ms; count n + 1 ⇒ at least n ms.',
    mo: ['DelayMs(5) starts half-way between ticks. How long does it wait?', 'Pause: 4 s.', '4.5 ms: short by half a millisecond.', 'Six ticks: 5.5 ms, at least 5.', 'n ticks: between n − 1 and n ms. Add one.'],
    vo: "Now jitter. A call to DelayMs almost never lands on a tick. Say you call it with five, half-way between two ticks, and it counts five ticks. How long does it really wait? {s1} <gap 4> {s2} Four and a half milliseconds. The first tick comes after only half a millisecond, so you're short by half. {s3} Count six, and you wait five and a half: at least five. {s4} Counting n ticks gives between n minus one and n milliseconds. Count one extra for at least n.",
    why: 'Pause beat 2: predict the real length of a five-tick delay.',
    svg: () => {
      const TX = i => 100 + (i - 1) * 80, Y = 240, call = (TX(3) + TX(4)) / 2;
      const col2 = (i, n, ms, c, w) => t(TX(i), 300, String(n), { a: 'middle', s: 16, m: 1, c: 'a', w: 700 }) + t(TX(i), 334, ms, { a: 'middle', s: 16, m: 1, c: c || 'p', w: w || 500 });
      return hd('Your turn') + t(40, 100, 'It counts 5 ticks. How long does it really wait?', { s: 20, w: 700 }) +
        line(70, Y, 930, Y, 'a', { sw: 2 }) + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => line(TX(i), Y - 14, TX(i), Y + 14, 'a', { sw: 3 }) + t(TX(i), Y - 22, String(i), { a: 'middle', s: 14, m: 1, c: 'a' })).join('') +
        t(40, Y - 22, 'tick', { s: 13, c: 'a' }) +
        arr(call, 152, call, Y - 4, 'ex', { sw: 3 }) + t(call, 142, 'DelayMs(5) called here', { a: 'middle', s: 15, m: 1, c: 'ex', w: 700 }) +
        ringAt(1) +
        frag(2, rect(call, Y - 6, TX(8) - call, 12, 'ex', 0.3) +
          t(40, 300, 'counted', { s: 14, c: 'd' }) + t(40, 334, 'ms', { s: 14, c: 'd' }) +
          col2(4, 1, '0.5') + col2(5, 2, '1.5') + col2(6, 3, '2.5') + col2(7, 4, '3.5') + col2(8, 5, '4.5', 'r', 700) +
          cross(TX(8), 370, 'r', 22) + t(TX(8) - 20, 368, 'short by 0.5 ms', { a: 'end', s: 15, c: 'r', w: 700 })) +
        frag(3, rect(TX(8), Y - 6, TX(9) - TX(8), 12, 'g', 0.3) + col2(9, 6, '5.5', 'g', 700) + check(TX(9), 370, 'g', 22) + t(TX(9) + 18, 368, 'at least 5', { s: 15, c: 'g', w: 700 })) +
        frag(4, box(40, 420, 920, 96, 'a', { fo: 0.06, rx: 10 }) +
          t(64, 458, 'count n ticks   ⇒  between n − 1 and n ms', { s: 21, w: 700 }) +
          t(64, 494, 'count n + 1     ⇒  at least n ms', { s: 21, w: 700, c: 'g' }));
    } });

  add({ s: 5, ti: 'Pick your side', b: '11.6',
    tech: 'A time axis 0, 1 ms, 2 ms (gold ticks). Two gold range bars for a 1 ms delay. Step 1: "count 1": from one processor cycle to 1 ms, labelled at the right. Step 2: "count 2": from 1 ms to 2 ms minus a cycle. Step 3: the takeaway line, and a dim caption: for 10 or 100 ms, the error hardly matters.',
    mo: ['A 1 ms delay: two choices.', 'Count 1: never more than 1 ms.', 'Count 2: never less than 1 ms.', 'Choose, and say so in the code.'],
    vo: "So for a one-millisecond delay, you choose. {s1} Count one tick: never more than a millisecond, but maybe less than one processor cycle. {s2} Count two: at least a millisecond, but up to two, less a cycle. {s3} Neither is wrong. Pick the one your application can live with, and make the code say which. For ten or a hundred milliseconds, it hardly matters.",
    why: 'The fencepost choice made explicit for the worst case, 1 ms.',
    svg: () => {
      const X0 = 180, U = 290, AY = 370;
      const bar = (y, a, b, lab, l1, l2) => t(40, y + 24, lab, { s: 18, m: 1, w: 700, c: 'a' }) + rect(X0 + a * U, y, (b - a) * U, 36, 'a', 0.35, { rx: 6, sw: 2 }) +
        t(X0 + 2 * U + 30, y + 14, l1, { s: 16, c: 'p' }) + t(X0 + 2 * U + 30, y + 36, l2, { s: 16, c: 'p' });
      return hd('Pick your side') + t(40, 104, 'How long does a 1 ms delay really wait?', { s: 20, w: 600 }) +
        line(X0, AY, X0 + 2 * U + 10, AY, 'd', { sw: 1.8 }) + [0, 1, 2].map(k => line(X0 + k * U, AY - 10, X0 + k * U, AY + 10, 'a', { sw: 3 }) + t(X0 + k * U, AY + 30, ['0', '1 ms', '2 ms'][k], { a: 'middle', s: 15, m: 1, c: 'a' })).join('') +
        frag(1, bar(170, 0.01, 1, 'count 1', 'at most 1 ms,', 'maybe less than one cycle')) +
        frag(2, bar(250, 1, 1.99, 'count 2', 'at least 1 ms,', 'up to 2 ms minus a cycle')) +
        frag(3, t(40, 462, 'Neither is wrong. Choose what your application can live with,', { s: 20, w: 700 }) +
          t(40, 490, 'and say so in the code.', { s: 20, w: 700 }) + cap(40, 530, 'For 10 or 100 ms, the error hardly matters.', { s: 16 }));
    } });

  /* ============ S6 · TimeNow, TimePassed, rollover ============ */
  add({ s: 6, ti: 'Don’t block', b: '11.7',
    tech: 'The main-loop circle in the middle; above it a blue card DelayMs(FEED_TIME);. The feeder at the right. Step 1: the loop dims and dashes, a gold "waiting…" inside and a frozen pause mark. Step 2: at the left, the chicken and the fox button pressed, rose rings pulsing out from it, unanswered; red ✗ "no one answers".',
    mo: ['Wait for the next feed with DelayMs.', 'The main loop is stuck.', 'The fox button goes unanswered.'],
    vo: "Back to the chicken. The obvious way is to call DelayMs until the next feed. {s1} But while it waits, the main loop is stuck. {s2} And if a fox turns up and the chicken presses the button, nothing answers. While you wait with a delay, nothing else happens.",
    why: 'Why a blocking delay is the wrong tool for long waits.',
    svg: () => {
      const cx = 520, cy = 330, r = 100;
      return hd('Don’t block') + cc(392, 90, ['DelayMs(FEED_TIME);'], { s: 18, gut: 'a', bc: 'ex' }) + arr(520, 140, 520, 222, 'ex', { sw: 2.5 }) +
        fragOut(1, loopC(cx, cy, r, { l: 'main loop' })) + feeder(820, 270, { l: 'feeder' }) +
        frag(1, loopC(cx, cy, r, { c: 'd', dash: 1 }) + t(cx, cy - 8, 'waiting…', { a: 'middle', s: 20, c: 'a', w: 700 }) +
          R_(cx - 12, cy + 10, 8, 26, 'a', 0.6, { sw: 0 }) + R_(cx + 4, cy + 10, 8, 26, 'a', 0.6, { sw: 0 })) +
        frag(2, chicken(100, 300, { k: 0.8 }) + button(220, 340, { pressed: 1 }) + t(220, 410, 'fox button', { a: 'middle', s: 14, c: 'p', w: 600 }) +
          [22, 40, 58].map((rr, k) => C_(220, 330, rr, 'rd', 0, { sw: 2.5 - k * 0.6, fill: 'none', op: 1 - k * 0.25 })).join('') +
          cross(220, 446, 'r', 28) + t(220, 478, 'no one answers', { a: 'middle', s: 17, c: 'r', w: 700 }) +
          t(500, 520, 'While you wait with a delay, nothing else happens.', { a: 'middle', s: 20, w: 700 }));
    } });

  add({ s: 6, ti: 'Ask the clock instead', b: '11.7',
    tech: 'Left: two blue cards appearing in turn, tTime TimeNow(); "ticks since boot" and tTime TimePassed(tTime since); "ticks since then", with a dim note: code never reads the counter directly. Step 3: right, the main-loop circle returns with a gold check "TimePassed(start) > delay?" among other checks that keep turning; left, a small blue pseudo-card: start = TimeNow(); then check TimePassed(start) each time round. Step 4: the gold takeaway: polling, against a clock.',
    mo: ['Two small functions on the tick.', 'TimeNow: ticks since boot.', 'TimePassed: ticks since then.', 'The delay becomes a check in the loop.', 'Polling, against a clock.'],
    vo: "Instead, add two small functions to the tick. {s1} TimeNow returns the counter: ticks since boot. {s2} TimePassed takes a saved time, and says how many ticks have gone by since. Code never reads the counter directly. {s3} Now a delay is just: note the time, then keep checking TimePassed against the delay. Between checks, the loop does other work, fox button included. {s4} It's polling, against a clock.",
    why: 'TimeNow and TimePassed turn waiting into a check.',
    svg: () => {
      const cx = 600, cy = 320, r = 96;
      return hd('Ask the clock instead') +
        frag(1, cc(40, 90, ['tTime TimeNow();'], { s: 18, gut: 'a', bc: 'ex' }) + t(270, 118, 'how many ticks since boot', { s: 16, c: 'p' })) +
        frag(2, cc(40, 160, ['tTime TimePassed(tTime since);'], { s: 18, gut: 'a', bc: 'ex' }) + t(412, 188, 'how many since then', { s: 16, c: 'p' }) +
          cap(40, 240, 'Code never reads the counter directly: it asks TimePassed.', { s: 15 })) +
        frag(3, code(40, 300, ['start = TimeNow();', 'each time round the loop:', '  TimePassed(start) > delay?', '  if not, do other work'], 'ex', { s: 15 }) +
          loopC(cx, cy, r, { l: 'main loop' }) +
          chk(cx, cy, r, -40, 720, 214, 'TimePassed(start) > delay?', 'a', { s: 14, m: 1 }) +
          chk(cx, cy, r, 10, 720, 314, 'fox button pressed?', 'ex', { s: 14 }) +
          chk(cx, cy, r, 55, 720, 400, 'anything else?', 'ex', { s: 14 })) +
        frag(4, t(500, 520, 'Note the time, do other work, look again later: polling, against a clock.', { a: 'middle', s: 19, w: 700, c: 'a' }));
    } });

  add({ s: 6, ti: 'Rollover', b: '11.7',
    tech: 'Header: the counter counts ticks since boot, then rolls over to 0. Lilac odometers, hex digits, each spinning from all ones back to zero, with the time to roll over at 1 ms a tick in gold. Step 1: 16-bit: FFFF → 0000, 65,536 ms ≈ 65.5 s. Step 2: under it, a lilac bar 0–65.5 s and a gold 70 s bar that overhangs it in red, ✗ "can’t measure 70 s". Step 3: 32-bit: FFFFFFFF → 00000000, ≈ 49.7 days. Step 4: 64-bit: sixteen Fs → 0, ≈ 0.58 billion years, "no power cut before then?"; the takeaway line.',
    mo: ['The counter rolls over.', '16-bit: 65.5 seconds.', 'So 70 s can’t be measured.', '32-bit: 49.7 days.', '64-bit: 0.58 billion years. Size sets the longest time.'],
    vo: "There's a catch: the counter counts from boot, and sooner or later rolls over to zero. {s1} A 16-bit millisecond counter rolls over every 65.5 seconds. {s2} So it can never measure seventy seconds. {s3} A 32-bit counter lasts about 49.7 days. {s4} A 64-bit one, about 0.58 billion years. Will there really be no power cut before then? The counter's size sets the longest time you can measure.",
    why: 'Rollover, and how the counter’s size bounds what it can measure.',
    svg: () => {
      const od = (x, y, s) => cells(x, y, s.split(''), { w: 20, h: 32, gap: 2, c: 'sp', s: 15, tcol: 'sp' });
      const row = (y, nbits, n, z) => t(40, y + 22, nbits, { s: 18, w: 700, c: 'sp' }) + od(140, y, 'F'.repeat(n)) + arr(140 + n * 22 + 4, y + 16, 140 + n * 22 + 28, y + 16, 'sp', { sw: 2, h: 8 }) + od(140 + n * 22 + 34, y, z);
      const U = 6;
      return hd('Rollover') + cap(40, 90, 'The counter counts ticks since boot, then rolls over to 0. At 1 ms a tick:', { s: 16 }) +
        frag(1, row(112, '16-bit', 4, '0000') + t(620, 134, '65,536 ms ≈ 65.5 seconds', { s: 19, c: 'a', w: 700 })) +
        frag(2, rect(140, 172, 65.5 * U, 18, 'sp', 0.2, { rx: 3, sw: 1.5 }) + t(140 + 65.5 * U, 166, '65.5 s', { a: 'end', s: 13, m: 1, c: 'sp' }) +
          rect(140, 196, 65.5 * U, 14, 'a', 0.5, { rx: 3 }) + rect(140 + 65.5 * U, 196, 4.5 * U, 14, 'r', 0.8, { rx: 3 }) + t(140 + 70 * U + 10, 208, '70 s', { s: 14, m: 1, c: 'a', w: 700 }) +
          cross(620, 206, 'r', 20) + t(640, 206, 'can’t measure 70 s', { s: 16, c: 'r', w: 700 })) +
        frag(3, row(260, '32-bit', 8, '00000000') + t(620, 282, '≈ 49.7 days', { s: 19, c: 'a', w: 700 })) +
        frag(4, row(348, '64-bit', 16, '0') + t(620, 370, '≈ 0.58 billion years', { s: 19, c: 'a', w: 700 }) + cap(620, 394, 'no power cut before then?', { s: 15 }) +
          t(40, 510, 'The size of the counter sets the longest time you can measure.', { s: 21, w: 700 }));
    } });

  const TP = ['tTime TimePassed(tTime since) {', '  tTime now = gSystemTicks;', '  if (now >= since) {return (now - since);}', '  // rollover has occurred', '  return (now + (1 + TIME_MAX - since));', '}'];
  add({ s: 6, ti: 'Pause: after the rollover', b: '11.7',
    tech: 'Left: the TimePassed code card (15 px). Right: the question, with a 16-bit lilac odometer: since = 65530 and now = 5. ' + PAUSE + ' Step 2: the if line lights red (5 >= 65530 is false), the rollover line gold; under the card the evaluation: 1 + 65535 - 65530 ⇒ 6, 5 + 6 ⇒ 11; "TimePassed returns 11" in green. Step 3: a gold ruler from 65530 to 5 with brackets 5 + 1 + 5 = 11. Step 4: a dim caption: with an unsigned tTime, plain now - since already wraps to 11.',
    mo: ['16-bit ticks: since 65530, now 5. What does TimePassed return?', 'Pause: 4 s.', '11, by the rollover branch.', 'Count them: 5 + 1 + 5.', 'Unsigned now - since gives 11 too.'],
    vo: "Here's the measuring function, written for rollover. If now is at least since, it subtracts. Otherwise it adds the ticks to the top, plus one for the wrap. Say the counter is 16 bits, so TIME_MAX is 65,535. You saved since at 65,530, and now reads 5. What does TimePassed return? {s1} <gap 4> {s2} Eleven. Five isn't at least 65,530, so it takes the rollover branch: one plus 65,535 minus 65,530 is six, and five plus six is eleven. {s3} Count them: five to the top, one to wrap, five more. The counter went backwards; time didn't. {s4} With an unsigned type, plain now minus since gives eleven too.",
    why: 'Pause beat 3: predict TimePassed across a rollover.',
    svg: () => {
      const od = (x, y, s) => cells(x, y, s.split(''), { w: 28, h: 34, gap: 3, c: 'sp', s: 17, tcol: 'sp' });
      const RU = k => 70 + k * 76, vals = ['65530', '65531', '65532', '65533', '65534', '65535', '0', '1', '2', '3', '4', '5'];
      const br = (a, b, lab) => PA(`M${RU(a)} 436 V444 H${RU(b)} V436`, 'a', { sw: 2 }) + t((RU(a) + RU(b)) / 2, 466, lab, { a: 'middle', s: 16, m: 1, c: 'a', w: 700 });
      return hd('Your turn') + cc(40, 84, TP, { s: 15, gut: 'aaaaaa' }) +
        t(500, 112, '16-bit ticks: TIME_MAX = 65535.', { s: 18, m: 0, c: 'p' }) +
        t(500, 140, 'since was 65,530; now it reads 5.', { s: 18, c: 'p' }) +
        t(500, 172, 'What does TimePassed return?', { s: 20, w: 700 }) +
        t(500, 208, 'since', { s: 14, m: 1, c: 'd' }) + od(500, 216, '65530') + t(700, 208, 'now', { s: 14, m: 1, c: 'd' }) + od(700, 216, '00005') +
        ringAt(1) +
        frag(2, cc(40, 84, TP, { s: 15, only: 'hl', hl: [2], hc: 'r' }) + cc(40, 84, TP, { s: 15, only: 'hl', hl: [4] }) +
          t(40, 282, '5 >= 65530           ⇒ false', { s: 16, m: 1, c: 'r' }) +
          t(40, 308, '1 + 65535 - 65530    ⇒ 6', { s: 16, m: 1, c: 'p' }) +
          t(40, 334, '5 + 6                ⇒ 11', { s: 16, m: 1, c: 'g', w: 700 }) +
          t(500, 310, 'TimePassed returns 11', { s: 24, c: 'g', w: 800 })) +
        frag(3, line(RU(0) - 20, 410, RU(11) + 20, 410, 'a', { sw: 2 }) + vals.map((v, k) => line(RU(k), 400, RU(k), 420, 'a', { sw: 2.5 }) + t(RU(k), 392, v, { a: 'middle', s: 13, m: 1, c: 'sp' })).join('') +
          br(0, 5, '5') + br(5, 6, '1') + br(6, 11, '5') + t(RU(11) + 10, 470, '= 11', { s: 17, m: 1, c: 'g', w: 700 }) +
          t(40, 500, 'The counter went backwards; time didn’t.', { s: 18, w: 700 })) +
        frag(4, cap(40, 534, 'With an unsigned tTime, plain now - since already wraps round to 11.', { s: 15 }));
    } });

  /* ============ S7 · Time-based events ============ */
  add({ s: 7, ti: 'A time-based event', b: '11.8',
    tech: 'Top left: the code card (blue gutter, 16 px), lines appearing by step: lastFoodTime = TimeNow(); then … and the if (TimePassed(lastFoodTime) > CHICKEN_FEED_TIMEOUT) line with its comment. Right: the feeder. A gold timeline below from "food dispensed" to "timeout passed". Step 1: grain drops; the left marker. Step 2: the if line; the right marker; a gold correction tag under the card. Step 3: small icons pop up along the timeline: a command bubble, the fox button check, a falling-blocks game. Step 4: the takeaway line.',
    mo: ['The feed timer as a time-based event.', 'Save the time when food drops.', 'In housekeeping: has the timeout passed?', 'In between: anything else.', 'One line in the loop.'],
    vo: "Now the feed timer becomes a time-based event. {s1} After dispensing food, save the time. {s2} Then, in the loop's housekeeping, check whether the feed timeout has passed. {s3} In between, the system does whatever it needs: listens for commands, checks the panic button, maybe plays a game of falling blocks. {s4} The feed timer isn't an interrupt any more. It's one line in the loop, and you can see what it's waiting for.",
    why: 'The cold open’s interrupt, rewritten as a check on the tick.',
    svg: () => {
      const TL = 330, tet = (x, y) => [[0, 0], [16, 0], [32, 0], [16, -16]].map(([dx, dy]) => R_(x + dx, y + dy, 14, 14, 'ex', 0.4, { rx: 2, sw: 1.2 })).join('');
      return hd('A time-based event') +
        cc(40, 86, ['+1lastFoodTime = TimeNow();', '+2…', '+2if (TimePassed(lastFoodTime) > CHICKEN_FEED_TIMEOUT)', '+2    // dispense some food'], { s: 16, gut: 'aaaa' }) +
        feeder(830, 120, { l: 'feeder' }) +
        line(100, TL, 880, TL, 'a', { sw: 3 }) +
        frag(1, grain(830, 182) + line(100, TL - 14, 100, TL + 14, 'a', { sw: 3 }) + t(100, TL + 36, 'food dispensed', { a: 'middle', s: 14, c: 'a' }) + t(100, TL + 54, 'lastFoodTime', { a: 'middle', s: 13, m: 1, c: 'd' })) +
        frag(2, line(880, TL - 14, 880, TL + 14, 'a', { sw: 3 }) + t(880, TL + 36, 'timeout passed', { a: 'middle', s: 14, c: 'a' }) + t(880, TL + 54, 'dispense again', { a: 'middle', s: 13, c: 'd' }) +
          note(40, 214, 470, 34, 'corrected: TimePassed, defined above (not TimeSince)', 'a', { s: 14 })) +
        frag(3, bubble(240, TL - 64, '> cmd', 'ex', { s: 14, m: 1 }) + t(270, TL + 36, 'commands', { a: 'middle', s: 14, c: 'p' }) +
          button(480, TL - 34, { pressed: 0 }) + t(480, TL + 36, 'panic button?', { a: 'middle', s: 14, c: 'p' }) +
          tet(670, TL - 34) + t(694, TL + 36, 'falling blocks', { a: 'middle', s: 14, c: 'p' })) +
        frag(4, t(500, 470, 'Not its own interrupt any more: one line in the loop,', { a: 'middle', s: 21, w: 700 }) +
          t(500, 500, 'and you can see exactly what it’s waiting for.', { a: 'middle', s: 21, w: 700 }));
    } });

  /* ============ S8 · A small scheduler ============ */
  add({ s: 8, ti: 'Why a scheduler', b: '11.9',
    tech: 'The main-loop circle with three checks: feed due? · fox button? · commands?. Step 1: a fourth, dashed check "egg? blink red, slowly"; at the right an egg in a nest and a red LED, lit. Step 2: the teal line: or let the tick drive a small scheduler that calls a task when it’s due.',
    mo: ['The loop is filling up.', 'Add an egg check: blink a red light.', 'Or: a small scheduler.'],
    vo: "Time-based events are fine for one or two things. But the loop is filling up. {s1} Now add an egg check: if there's an egg, slowly blink a red light. {s2} You could write another time-based event, or stop writing them one at a time: for things that recur, let the timer drive a small scheduler that calls a task when it's due.",
    why: 'Motivates a scheduler for recurring work.',
    svg: () => {
      const [cx, cy, r] = [230, 290, 104];
      return hd('The loop is filling up') + loopC(cx, cy, r, { l: 'main loop' }) +
        chk(cx, cy, r, -50, 380, 140, 'feed due?') + chk(cx, cy, r, -15, 380, 210, 'fox button?') + chk(cx, cy, r, 20, 380, 280, 'commands?') +
        frag(1, chk(cx, cy, r, 55, 380, 350, 'egg? blink red, slowly', 'ex', { dash: 1 }) +
          egg(760, 340) + led(760, 230, { on: 1, l: 'red LED', v: 1 }) + t(760, 400, 'the nest', { a: 'middle', s: 14, c: 'd' })) +
        frag(2, box(40, 440, 920, 80, 'pf', { fo: 0.07, rx: 10 }) + t(64, 474, 'Another time-based event? Or stop writing them one at a time:', { s: 18, w: 600 }) +
          t(64, 502, 'let the timer drive a small scheduler that calls each task when it’s due.', { s: 18, w: 700, c: 'pf' }));
    } });

  const PSEUDO = ['Run the scheduler after initialization is complete', 'LastScheduleTime = TimeNow()', '', 'Loop forever:', '  if TimePassed(LastScheduleTime) > ONE_SECOND',
    '    Run the scheduler, it will call the functions (tasks) when they are due', '    LastScheduleTime = TimeNow()'];
  add({ s: 8, ti: 'Once a second', b: '11.9',
    tech: 'Top left: the pseudo-code on a one-colour blue card (14 px). Right: a gold metronome ticking "1 s". Step 1: a teal SchedulerRun(now) box lights and a gold arrow runs down a list of three task slips; dim note: or call it whenever nothing else is running. Step 2: the caption, once a second: plenty for a slow blink (✓), far too slow for the fox (✗).',
    mo: ['The scheduler loop.', 'SchedulerRun looks down its list.', 'Fine for a blink, too slow for the fox.'],
    vo: "Here's a scheduler loop that runs about once a second. Note the time. Then forever: if a second has passed, run the scheduler and note the time again. {s1} The scheduler looks down its list and calls the tasks that are due. Its one main interface is SchedulerRun. You could also call it whenever nothing else is running. {s2} Once a second is plenty for a slow blink, and far too slow for the fox.",
    why: 'The scheduler’s loop and its one call.',
    svg: () => {
      const mx = 850, my = 250;
      return hd('A scheduler, once a second') + code(40, 86, PSEUDO, 'ex', { s: 14, title: 'the main loop (pseudo-code)' }) +
        PA(`M${mx - 44} ${my} L${mx - 18} ${my - 118} H${mx + 18} L${mx + 44} ${my} Z`, 'a', { fill: 'a', fo: 0.1, sw: 2.2 }) +
        line(mx, my - 14, mx + 28, my - 104, 'a', { sw: 3 }) + dot(mx + 18, my - 72, 6, 'a') + t(mx, my + 26, '1 s', { a: 'middle', s: 16, m: 1, c: 'a', w: 700 }) +
        frag(1, mod(40, 300, 250, 56, 'SchedulerRun(now)', { c: 'if', lm: 1, ls: 16 }) + arr(292, 328, 336, 328, 'pf', { sw: 2.5 }) +
          ['feed chicken', 'egg check', 'disabled task'].map((n, k) => box(340, 292 + k * 46, 230, 38, k === 2 ? 'd' : 'ex', { fo: 0.08, rx: 6, l: n, ls: 15, lc: k === 2 ? 'd' : 'p' })).join('') +
          arr(590, 296, 590, 420, 'a', { sw: 2.5 }) + t(604, 362, 'calls the', { s: 14, c: 'a' }) + t(604, 380, 'ones due', { s: 14, c: 'a' }) +
          cap(690, 330, 'or call it whenever', { s: 15 }) + cap(690, 350, 'nothing else is running', { s: 15 })) +
        frag(2, t(40, 490, 'Once a second:', { s: 19, w: 700 }) + check(206, 490, 'g', 20) + t(222, 490, 'plenty for a slow blink', { s: 19, c: 'g' }) +
          cross(470, 490, 'r', 20) + t(486, 490, 'far too slow for the fox', { s: 19, c: 'r' }));
    } });

  const TASK = ['+3struct Task;                                // forward declaration of the struct', '+3typedef void (*TaskCallback)(struct Task *); // type of the callback function', '',
    'struct Task {', '+1  tTime runNextAt;        // next timer tick at which to run this task', '+1  tTime timeBetweenRuns;  // for periodic tasks', '+2  TaskCallback callback;', '+2  int enabled;            // current status', '};'];
  const TIF = ['void TaskResetPeriodic(struct Task *t);', 'void TaskSetNextTime(struct Task *t, tTime timeFromNow, tTime now);', 'void TaskDisable(struct Task *t);'];
  add({ s: 8, ti: 'A task', b: '11.9',
    tech: 'The corrected struct Task card (14 px, blue gutter) built in steps, with a gold tag by "struct Task {": plain struct, the empty typedef dropped. Icons at the right of each field: step 1 runNextAt (gold clock), timeBetweenRuns (gold loop arrow); step 2 callback (teal arrow to a small blue function box), enabled (a switch). Step 3: the forward declaration and the TaskCallback typedef type in above (teal gutter). Step 4: the teal interface card (three Task functions) with a blue "calling code" box under it and a note: callers never touch the fields.',
    mo: ['A task is a small struct.', 'When to run next; how often.', 'What to call; on or off.', 'The callback’s type.', 'An interface: callers never touch the fields.'],
    vo: "Each task is a small struct. {s1} When to run next, in ticks, and for a periodic task, the time between runs. {s2} A callback, the function to call, and whether the task is enabled. {s3} Above it, the callback's type: a pointer to a function that takes the task and returns nothing. {s4} Callers shouldn't know what's inside, so tasks get an interface: reset, set the next time, disable. Callers go through these, and never touch the fields.",
    why: 'The task record, its callback type, and its interface.',
    svg: () => {
      const Y = 72, S = 14, ly = i => cc.ly(Y, i, S), IX = 800, RY = [150, 194, 238, 282];
      const lead = (i, k) => line(748, ly(i), IX - 20, RY[k], 'd', { sw: 1.2, op: 0.6 });
      const clock = (x, y) => C_(x, y, 13, 'a', 0.1) + line(x, y, x, y - 8, 'a', { sw: 2 }) + line(x, y, x + 6, y + 3, 'a', { sw: 2 });
      const loopA = (x, y) => PA(`M${x - 12} ${y} A12 9 0 1 1 ${x + 4} ${y + 8}`, 'a', { sw: 2 }) + arr(x - 2, y + 9, x - 10, y + 6, 'a', { sw: 2, h: 7 });
      return hd('A task') +
        cc(40, Y, TASK, { s: S, gut: 'ii aaaaaa' }) + pill(178, ly(3) - 12, 'corrected: plain struct, no empty typedef', 'a', { s: 13, h: 24 }) +
        frag(1, lead(4, 0) + clock(IX, RY[0]) + t(IX + 24, RY[0] + 5, 'when next', { s: 15, c: 'a' }) + lead(5, 1) + loopA(IX, RY[1]) + t(IX + 24, RY[1] + 5, 'how often', { s: 15, c: 'a' })) +
        frag(2, lead(6, 2) + arr(IX - 14, RY[2], IX + 16, RY[2], 'pf', { sw: 2.5 }) + box(IX + 20, RY[2] - 13, 104, 26, 'ex', { fo: 0.14, rx: 4, l: 'eggBlink()', ls: 14, lm: 1 }) +
          lead(7, 3) + sw(IX, RY[3], true, { k: 1 }) + t(IX + 24, RY[3] + 5, 'on / off', { s: 15, c: 'p' })) +
        frag(3, t(IX - 14, ly(1) + 5, 'a function pointer', { s: 14, c: 'pf' })) +
        frag(4, cc(40, 330, TIF, { s: S, gut: 'iii', bc: 'pf', title: 'the interface' }) +
          mod(40, 450, 300, 46, 'calling code', { c: 'app', ls: 16 }) + arr(190, 450, 190, 416, 'ex', { sw: 2.5 }) +
          t(660, 362, 'Callers set times and switch', { s: 16, c: 'p' }) + t(660, 384, 'tasks off through these.', { s: 16, c: 'p' }) +
          t(660, 414, 'They never touch the fields.', { s: 17, c: 'pf', w: 700 }));
    } });

  const TL3 = [['feed chicken', 'every few hours'], ['egg check', 'blink every second'], ['disabled task', 'enabled = 0']];
  add({ s: 8, ti: 'Run, add, and stay polite', b: '11.9',
    tech: 'Left: the scheduler’s two calls on a teal card (SchedulerAddTask, SchedulerRun), with the attach steps under it. Middle: a list of task cards: feed chicken (every few hours) and a grey disabled task. Step 1: the egg-check card slides in between them, a teal arrow from SchedulerAddTask. Step 2: a gold arrow walks the list: "not due: pass", "due: run" ✓, "disabled: skip"; the red LED by the nest lights. Step 3: two limit lines: not interrupt-level; cooperative. Step 4: a slow task card holds the loop while the fox button’s rose rings pulse, ✗. Step 5: dim tip: you are writing an operating system; consider using one.',
    mo: ['Attach: allocate, set, hand over.', 'The egg check joins the list.', 'SchedulerRun walks the list.', 'Not interrupt-level; cooperative.', 'One slow task holds everyone up.', 'Growing? Consider an operating system.'],
    vo: "To attach a task, set its callback, first run time and period, and hand it over with SchedulerAddTask. {s1} Now the egg check is in the list. {s2} SchedulerRun walks the list. A task that isn't due is passed over. A due task's callback runs, and the light blinks. A disabled task is skipped. {s3} Two limits. Tasks aren't interrupt-level, so no real-time work. And they must give control back quickly, because nothing will take it away. {s4} One slow task holds up the loop, and the fox waits. {s5} And if your scheduler keeps growing, you're writing an operating system. Consider using a real one.",
    why: 'How tasks are added and run, and the limits of cooperative tasks.',
    svg: () => {
      const LX = 440, ly = k => 96 + k * 56, card = (k, c, tc) => box(LX, ly(k), 260, 46, c, { fo: 0.08, rx: 6 }) + t(LX + 14, ly(k) + 20, TL3[k][0], { s: 16, w: 700, c: tc }) + t(LX + 14, ly(k) + 38, TL3[k][1], { s: 13, c: 'd' });
      return hd('Run, add, and stay polite') +
        cc(40, 96, ['void SchedulerAddTask(struct Task* t);', 'void SchedulerRun(tTime now);'], { s: 14, gut: 'ii', bc: 'pf' }) +
        cap(40, 182, 'allocate · set callback, first run, period', { s: 14 }) + cap(40, 202, '· hand it over', { s: 14 }) +
        card(0, 'ex', 'p') + card(2, 'd', 'd') +
        frag(1, arr(396, 112, LX - 6, ly(1) + 22, 'pf', { sw: 2.5 }) + card(1, 'ex', 'p')) +
        frag(2, arr(LX - 20, ly(0), LX - 20, ly(2) + 44, 'a', { sw: 2.5 }) +
          t(LX + 276, ly(0) + 28, 'not due: pass', { s: 14, c: 'd' }) + t(LX + 276, ly(1) + 28, 'due: run', { s: 14, c: 'g', w: 700 }) + check(LX + 356, ly(1) + 29, 'g', 18) +
          t(LX + 276, ly(2) + 28, 'disabled: skip', { s: 14, c: 'd' }) +
          led(900, 200, { on: 1, v: 1, l: 'blink' }) + egg(900, 290)) +
        frag(3, t(40, 316, 'Not interrupt-level: no real-time work.', { s: 18, w: 600 }) +
          t(40, 344, 'Cooperative: a task must give control back quickly; nothing will take it away.', { s: 18, w: 600 })) +
        frag(4, box(40, 380, 300, 50, 'r', { fo: 0.08, rx: 6, l: 'a slow task… still running', ls: 16, lc: 'r' }) +
          button(450, 412, { pressed: 1 }) + t(450, 466, 'fox button', { a: 'middle', s: 14, c: 'p', w: 600 }) + [20, 36].map((rr, k) => C_(450, 404, rr, 'rd', 0, { sw: 2.4 - k * 0.8, fill: 'none', op: 1 - k * 0.35 })).join('') +
          cross(530, 414, 'r', 26) + t(552, 414, 'the fox waits', { s: 17, c: 'r', w: 700 })) +
        frag(5, cap(40, 500, 'If this keeps growing, you’re writing an operating system. Consider using a real one.', { s: 17 }));
    } });

  /* ============ S9 · Publish and subscribe ============ */
  const SUBS = [['feeder', 'every few hours'], ['egg blinker', 'every second'], ['Sunday-only reader', 'takes only part'], ['a new subscriber', 'added later']];
  add({ s: 9, ti: 'Publish and subscribe', b: '11.10',
    tech: 'Left: a blue press box "scheduler", sub "publishes: time passed". A teal channel runs right and branches to subscriber boxes. Step 1: identical gold papers travel along the channel; three subscribers: feeder (every few hours), egg blinker (every second), Sunday-only reader. Step 2: a fourth subscriber is added (dashed then solid), the press unchanged; caption: loose coupling. Step 3: the papers turn into kinds (gold time, rose button events, blue sensor readings); each subscriber shows a dot for the kind it takes; the closing line.',
    mo: ['A publisher.', 'Subscribers take papers at their own rate.', 'Add one: nothing upstream changes.', 'Many kinds of news: a message system.'],
    vo: "That scheduler is a case of a common pattern: publish and subscribe, also called observer. {s1} The scheduler publishes how much time has passed. Tasks subscribe at their own intervals, like newspaper readers, some taking only the Sunday edition. {s2} The publisher doesn't know its subscribers; it just sends. Add one, and nothing upstream changes. That's loose coupling. {s3} With several kinds of news, like button events and sensor readings, each part takes only what it cares about. One kind of news: a scheduler. Many kinds: a message system.",
    why: 'The scheduler as publish/subscribe, and where the pattern goes next.',
    svg: () => {
      const BX = 640, by = k => 120 + k * 76, CH = 255, J = 600;
      const sub = k => box(BX, by(k), 250, 56, 'ex', { fo: 0.08, rx: 8, dash: k === 3 }) + t(BX + 16, by(k) + 24, SUBS[k][0], { s: 16, w: 700, c: 'p' }) + t(BX + 16, by(k) + 44, SUBS[k][1], { s: 13, c: 'd' }) +
        line(J, by(k) + 28, BX, by(k) + 28, 'pf', { sw: 2.5 });
      return hd('Publish and subscribe') +
        mod(40, CH - 46, 220, 92, 'scheduler', { c: 'app', sub: 'publishes: time passed', ls: 19 }) +
        line(260, CH, J, CH, 'pf', { sw: 4 }) + line(J, by(0) + 28, J, by(2) + 28, 'pf', { sw: 2.5 }) +
        frag(1, paper(320, CH - 30) + paper(410, CH - 30) + paper(500, CH - 30) + sub(0) + sub(1) + sub(2)) +
        frag(2, line(J, by(2) + 28, J, by(3) + 28, 'pf', { sw: 2.5 }) + sub(3) +
          t(40, 360, 'The press doesn’t change.', { s: 17, w: 700 }) + t(40, 384, 'Add a subscriber: nothing upstream changes.', { s: 16, c: 'p' }) +
          t(40, 408, 'Loose coupling.', { s: 16, c: 'pf', w: 700 })) +
        frag(3, paper(410, CH - 30, 'rd') + paper(500, CH - 30, 'ex') +
          dot(BX + 234, by(0) + 14, 6, 'a') + dot(BX + 234, by(1) + 14, 6, 'a') + dot(BX + 234, by(2) + 14, 6, 'rd') + dot(BX + 234, by(3) + 14, 6, 'ex') +
          dot(272, 296, 6, 'a') + t(284, 301, 'time', { s: 14, c: 'a' }) + dot(334, 296, 6, 'rd') + t(346, 301, 'button events', { s: 14, c: 'rd' }) + dot(458, 296, 6, 'ex') + t(470, 301, 'sensor readings', { s: 14, c: 'ex' }) +
          t(40, 470, 'One kind of news: a scheduler. Many kinds: a message system.', { s: 21, w: 700 }) +
          cap(40, 504, 'When one part has information that many others want, consider this pattern.', { s: 16 }));
    } });

  /* ============ S10 · Outro ============ */
  const MEX = 300, YOU = 640;
  add({ s: 10, ti: 'The interrupting cow', b: '11.11',
    tech: 'A sequence diagram: two lifelines, Me (rose, the interrupter) and You (blue, the main code), time running down; a cow icon by Me. Messages one per step: Knock! Knock! (Me → You); Who’s there? (You → Me); Interrupting cow (Me → You); Interrupting… cow… (You → Me); Moooo! (rose, bold, Me → You) tagged "asynchronous"; who? (You → Me, dashed, "too late"). Step 7: a faint overlay at the right maps it: Me = the IRQ · Moooo! = the ISR · who? = the main loop carrying on.',
    mo: ['Me and You, time running down.', 'Knock! Knock!', 'Who’s there?', 'Interrupting cow.', 'Interrupting… cow…', 'Moooo! Asynchronous.', 'who? Too late.', 'It’s an interrupt.'],
    vo: "One last thing: a joke, as a sequence diagram. Me and you, with time running down. {s1} Knock knock. {s2} Who's there? {s3} Interrupting cow. {s4} Interrupting cow... {s5} Moooo! {s6} Who? {s7} That's an interrupt. It doesn't wait for you to finish your sentence. And your code finishes it afterwards, exactly where it stopped.",
    why: 'An interrupt as a joke everyone knows, in a sequence diagram.',
    svg: () => hd('The interrupting cow') + cow(150, 150, { k: 0.9 }) +
      lifeline(MEX, 76, 460, 'Me', { c: 'isr', w: 110 }) + lifeline(YOU, 76, 460, 'You', { c: 'app', w: 110 }) +
      frag(1, msg(MEX, YOU, 150, 'Knock!', { c: 'rd' }) + msg(MEX, YOU, 192, 'Knock!', { c: 'rd' })) +
      frag(2, msg(YOU, MEX, 238, 'Who’s there?', { c: 'ex' })) +
      frag(3, msg(MEX, YOU, 284, 'Interrupting cow', { c: 'rd' })) +
      frag(4, msg(YOU, MEX, 330, 'Interrupting…', { c: 'ex' }) + msg(YOU, MEX, 372, 'cow…', { c: 'ex' })) +
      frag(5, arr(MEX + 7, 424, YOU - 7, 424, 'rd', { sw: 4, h: 13 }) + t((MEX + YOU) / 2, 414, 'Moooo!', { a: 'middle', s: 20, c: 'rd', w: 800 }) +
        t(MEX - 14, 430, 'asynchronous', { a: 'end', s: 15, c: 'rd', it: 1, w: 600 })) +
      frag(6, msg(YOU, MEX, 480, 'who?', { c: 'ex', dash: 1 }) + t(YOU + 14, 486, 'too late', { s: 14, c: 'd', it: 1 })) +
      frag(7, box(712, 220, 260, 130, 'd', { fo: 0.05, rx: 10, sw: 1.5 }) +
        t(730, 254, 'Me = the IRQ', { s: 16, c: 'rd', w: 600 }) + t(730, 284, 'Moooo! = the ISR', { s: 16, c: 'rd', w: 600 }) +
        t(730, 314, 'who? = the main loop,', { s: 16, c: 'ex', w: 600 }) + t(730, 336, 'carrying on', { s: 16, c: 'ex', w: 600 })) });

  add({ s: 10, ti: 'A question not to ask', b: '11.11',
    tech: 'A card with "Know any good jokes?" and a red ✗. Step 1: what an interview asks (two questions), and a green ✓ line: ask what matters to the job. Step 2: a red ✗ line, don’t ask about what people can’t control; a slate "mystery device" box with a "?" and the test line. Step 3: right, a lunch table with two figures; "So, do you have kids?" struck through in red; "Any interesting hobbies?" with a green ✓; let them bring it up. Step 4: the closing line in gold.',
    mo: ['Know any good jokes? Not in an interview.', 'Ask what matters to the job.', 'Not what people can’t control. The mystery-device test.', 'Lunch too: let them bring it up.', 'Different minds solve problems you can’t.'],
    vo: "Speaking of jokes: if you interview someone for an embedded job, don't ask, know any good jokes? {s1} An interview asks two things: can they do the work, and can you work together? Ask about what matters to the job. {s2} Not about things that don't, or that people can't control. A test: would you ask a clever mystery device the same question? {s3} That goes for lunch, too. Kids? Don't ask. Hobbies are fine. Let them bring up what they want. {s4} Different minds solve problems you can't. Hiring people just like you is fast, and short-sighted.",
    why: 'The closing question, as a plain question about interviewing.',
    svg: () => hd('A question not to ask') +
      box(40, 84, 520, 76, 'r', { fo: 0.06, rx: 10 }) + t(64, 132, '“Know any good jokes?”', { s: 28, w: 800 }) + cross(520, 134, 'r', 34) +
      frag(1, t(40, 206, 'An interview asks: can they do the work?', { s: 18, w: 700 }) + t(40, 230, 'And can you work together?', { s: 18, w: 700 }) +
        check(52, 272, 'g', 20) + t(72, 271, 'ask about what matters to the job', { s: 18, c: 'g' })) +
      frag(2, cross(52, 312, 'r', 20) + t(72, 311, 'don’t ask about what people can’t control', { s: 18, c: 'r' }) +
        box(46, 336, 46, 46, 's', { fo: 0.16, rx: 8, l: '?', ls: 24, lc: 'a' }) + t(108, 357, 'Would you ask a clever mystery device', { s: 17, c: 'p' }) + t(108, 379, 'the same question?', { s: 17, c: 'p' })) +
      frag(3, R_(650, 250, 220, 14, 's', 0.3, { rx: 3 }) + line(680, 264, 680, 300, 's', { sw: 3 }) + line(840, 264, 840, 300, 's', { sw: 3 }) +
        person(640, 218, { k: 0.8 }) + person(880, 218, { k: 0.8 }) + t(760, 236, 'lunch', { a: 'middle', s: 13, c: 'd' }) +
        t(600, 120, '“So, do you have kids?”', { s: 18, c: 'd' }) + line(596, 114, 812, 114, 'r', { sw: 2.5 }) + cross(830, 121, 'r', 20) +
        t(600, 160, '“Any interesting hobbies?”', { s: 18, c: 'p' }) + check(840, 161, 'g', 20) +
        t(600, 346, 'Let them bring up what', { s: 17, c: 'p' }) + t(600, 368, 'they want to talk about.', { s: 17, c: 'p' })) +
      frag(4, t(500, 470, 'Different minds solve problems you can’t.', { a: 'middle', s: 24, w: 800, c: 'a' }) +
        cap(500, 502, 'Hiring people just like you is fast, and short-sighted.', { a: 'middle', s: 17 })) });

  add({ s: 10, ti: 'Recap', b: '11.11',
    tech: 'A faint board (the microcontroller, low opacity) at the right behind the text. Four recap rows build, each with a colour bar, a bold title and a line: lilac mask/configure/unmask/start; rose save interrupts for their power; gold poll against a tick; teal a small scheduler, pub/sub. Step 5: a dark end band with the one-line answer and "Purpose-Built · video 11 of 11".',
    mo: ['Wait for the tick.', 'Mask, configure, unmask, start.', 'Save interrupts for their special power.', 'Otherwise, poll against a tick.', 'A small scheduler: polite periodic tasks.', 'Purpose-Built · video 11 of 11.'],
    vo: "So, to wrap up. {s1} To configure an interrupt: mask, configure, unmask, start, with both switches on and the right bit. {s2} Save interrupts for their special power: time-critical, rare and costly to check, or a short background task. {s3} Otherwise, poll against a tick, handling fenceposts, jitter and rollover. {s4} And for things that recur, a small scheduler runs polite periodic tasks: publish and subscribe in miniature. {s5} Know the hardware well enough to hide it, and design the software so the hiding pays off.",
    why: 'The video in four lines, and the closing answer.',
    svg: () => {
      const R = (f, y, c, title, body) => frag(f, rect(40, y - 22, 10, 48, c, 0.9, { rx: 2 }) + t(66, y - 2, title, { s: 20, w: 700 }) + t(66, y + 22, body, { s: 16, c: 'p' }));
      return hd('Wait for the tick') + g(mcu(700, 150, { pins: { l: 3, r: 3, t: 4, b: 4 }, w: 220, h: 160, sub: 'microcontroller' }), { op: 0.18 }) +
        R(1, 112, 'sp', 'Mask, configure, unmask, start', 'both enables, the peripheral’s and the controller’s, and the right bit (bit 28)') +
        R(2, 184, 'rd', 'Save interrupts for their special power', 'time-critical · rare and costly to check · a short background task') +
        R(3, 256, 'a', 'Otherwise, poll against a tick', 'TimeNow and TimePassed, with fenceposts, jitter and rollover handled') +
        R(4, 328, 'pf', 'A small scheduler runs polite, periodic tasks', 'cooperative tasks on the tick: publish and subscribe in miniature') +
        frag(5, rect(0, 400, 1000, 162.5, BG, 0.97) +
          t(500, 466, 'Know the hardware well enough to hide it,', { a: 'middle', s: 24, w: 700 }) +
          t(500, 498, 'and design the software so the hiding pays off.', { a: 'middle', s: 24, w: 700 }) +
          t(500, 536, 'Purpose-Built · video 11 of 11', { a: 'middle', s: 15, c: 'd' }));
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
