/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 10)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from.
   Code on screen is the source's own C (or pseudo-code), cut with "…", with the outline's corrections applied. Nothing was compiled or run.
   Numbers follow the outline's checked arithmetic: 44,100 × 10 = 441,000 (1.47 %); 10 + 5 × 10 + 275 = 335 cycles; 44,100 × 335 = 14,773,500
   of 30,000,000 = 49.2 %; 335 / 30 MHz = 11.17 µs; 20 × 4 = 80 = 0x50; 21 × 4 = 84 = 0x54; 0x80 | 0x04 = 0x84; swap trace a = 7, b = 1. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, ring, check, cross, spark, cc, code, note, banner, cells, chip, sw,
    mcu, wire, button, reg, hex, mod, chicken, col, n1, R_, C_, PA, pl } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What you need first', fam: 'ex' },
    { id: 'S2', name: 'Five steps', fam: 'rd' },
    { id: 'S3', name: 'An IRQ happens', fam: 'rd' },
    { id: 'S4', name: 'Save the context', fam: 'a' },
    { id: 'S5', name: 'The vector table', fam: 'pf' },
    { id: 'S6', name: 'Call the ISR', fam: 'ex' },
    { id: 'S7', name: 'Acknowledge it', fam: 'sp' },
    { id: 'S8', name: 'Interrupts off', fam: 'er' },
    { id: 'S9', name: 'Restore', fam: 'ok' },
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

  /* ---------------- local helpers (small icons the kit lacks: fox, bookmark, loop, padlock, clock, feeder) ---------------- */
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const ringAt = f => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }));
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of silence (<gap 4>); only the ring moves.';
  const BGc = '#13151a';
  const opq = (x, y, w, h, rx = 6) => R_(x, y, w, h, BGc, 1, { rx, sw: 0 });
  // a value cell (opaque, so a later one can sit on top of it)
  const cellV = (x, y, v, c, w = 56, h = 40, s = 18) => opq(x, y, w, h) + box(x, y, w, h, c, { fo: 0.16, rx: 6, l: String(v), lm: 1, ls: s, lc: 'i' });
  // text on an opaque patch (to replace a value at a step)
  const tv = (x, y, s, o = {}) => opq(x - 4, y - (o.s || 17) - 2, o.w || 130, (o.s || 17) + 10, 3) + t(x, y, s, { s: 17, m: 1, w: 700, ...o });
  // a bookmark tab
  const bm = (x, y, c = 'd') => PA(`M${x} ${y} h16 v26 l-8 -7 l-8 7 Z`, c, { fill: c, fo: 0.55, sw: 1.5 });
  // the main loop: a blue circular arrow with a label inside
  const loopIc = (x, y, r = 44, o = {}) => {
    const c = o.c || 'ex', rad = a => a * Math.PI / 180, P_ = a => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];
    const [x0, y0] = P_(-60), [x1, y1] = P_(235), [xa, ya] = P_(222);
    return `<path d="M${n1(x0)} ${n1(y0)} A${r} ${r} 0 1 1 ${n1(x1)} ${n1(y1)}" fill="none" stroke="${col(c)}" stroke-width="3" stroke-linecap="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>` +
      arr(xa, ya, x1, y1, c, { sw: 3, h: 12 }) + (o.l !== '' ? t(x, y + 5, o.l || 'while (1)', { a: 'middle', s: o.s || 14, m: 1, c, w: 700 }) : '');
  };
  // a padlock (open: the shackle stays up)
  const lock = (x, y, open, c = 'p') => R_(x - 12, y, 24, 19, c, 0.25, { rx: 3 }) +
    PA(`M${x - 7} ${y}${open ? ` V${y - 16} A7 7 0 0 1 ${x + 7} ${y - 16} V${y - 10}` : ` V${y - 8} A7 7 0 0 1 ${x + 7} ${y - 8} V${y}`}`, c, { sw: 2.5 });
  // a clock (the feed timer)
  const clock = (x, y, r = 20) => C_(x, y, r, 'a', 0.12, { sw: 2.5 }) + line(x, y, x, y - r * 0.6, 'a', { sw: 2.5 }) + line(x, y, x + r * 0.45, y + r * 0.2, 'a', { sw: 2.5 });
  // a feeder: a slate hopper dropping gold grain
  const feeder = (x, y) => PA(`M${x - 26} ${y - 22} H${x + 26} L${x + 8} ${y + 8} H${x - 8} Z`, 's', { fill: 's', fo: 0.18 }) +
    [[-3, 16], [4, 22], [-5, 28], [2, 33], [6, 14]].map(([dx, dy]) => C_(x + dx, y + dy, 2.6, 'a', 1, { sw: 0 })).join('');
  // a fox: flat icon, side view facing right, drawn about (x, y); o: k scale, l label
  const fox = (x, y, o = {}) => {
    const C = col(o.c || 'p'), k = o.k || 1, S = (fo = 0.3) => `fill="${C}" fill-opacity="${fo}" stroke="${C}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;
    const body = `<path d="M-30 2 Q-54 -4 -58 -24 Q-44 -14 -30 -8" ${S(0.3)}/><path d="M-57 -23 L-52 -18" stroke="${C}" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M-10 14 L-12 30 M-24 12 L-26 30 M10 14 L12 30 M20 12 L22 30" fill="none" stroke="${C}" stroke-width="2.5" stroke-linecap="round"/>` +
      `<ellipse cx="-4" cy="2" rx="30" ry="14" fill="#16181d" stroke="none"/><ellipse cx="-4" cy="2" rx="30" ry="14" ${S(0.28)}/>` +
      `<path d="M18 -8 L22 -34 L32 -18 L42 -34 L44 -10 L62 0 L44 8 L24 6 Z" fill="#16181d" stroke="none"/><path d="M18 -8 L22 -34 L32 -18 L42 -34 L44 -10 L62 0 L44 8 L24 6 Z" ${S(0.34)}/>` +
      `<circle cx="38" cy="-8" r="2.4" fill="#16181d"/><circle cx="61" cy="0" r="2.5" fill="${C}"/>`;
    return g(body, { x, y, k }) + (o.l ? t(x, y + 50 * k, o.l, { a: 'middle', s: 14, c: 'd', w: 600 }) : '');
  };
  // a curly bracket-ish marker: a vertical bracket from y1 to y2 at x, label to its right
  const vbr = (x, y1, y2, c, label, o = {}) => PA(`M${x} ${y1} h8 V${y2} h-8`, c, { sw: 2 }) + (label ? t(x + 16, (y1 + y2) / 2 + 5, label, { s: o.s || 14, c, w: 700, lh: 1.2 }) : '');
  // a horizontal bracket over [x1, x2] at y, label above (o.below puts it under)
  const hbr = (x1, x2, y, c, label, o = {}) => {
    const d = o.below ? 1 : -1;
    return PA(`M${x1} ${y - d * 8} V${y} H${x2} V${y - d * 8}`, c, { sw: 2 }) + (label ? t(o.lx != null ? o.lx : (x1 + x2) / 2, y + d * (o.below ? 22 : 10), label, { a: o.la || 'middle', s: o.s || 14, c, w: 700 }) : '');
  };
  // a stack frame block in the RAM column
  const sframe = (x, y, w, h, name, c = 'ex', o = {}) => opq(x, y, w, h, 6) + box(x, y, w, h, c, { fo: 0.16, rx: 6, sw: 2 }) +
    t(x + 12, y + 22, name, { s: 15, m: 1, w: 700, c }) + (o.sub !== false ? t(x + 12, y + 42, o.sub || 'locals · parameters · return address', { s: 13, c: 'p' }) : '');
  // the context frame the processor pushes: a gold PC cell and lilac register cells, rose edge, a bookmark tab
  const ctxFrame = (x, y, w = 220) => opq(x, y, w, 62, 6) + box(x, y, w, 62, 'rd', { fo: 0.1, rx: 6, sw: 2.5 }) +
    t(x + 10, y + 18, 'context', { s: 13, c: 'rd', w: 700 }) +
    box(x + 10, y + 26, 46, 28, 'a', { fo: 0.3, rx: 4, l: 'PC', ls: 14, lm: 1, lc: 'i' }) +
    [0, 1, 2, 3].map(i => box(x + 66 + i * 34, y + 26, 30, 28, 'sp', { fo: 0.35, rx: 4 })).join('') + bm(x + w - 26, y - 14);

  /* ---------------- the five stations ---------------- */
  const STN = ['IRQ', 'save', 'look up', 'call', 'restore'];
  const stIcon = (i, cx, cy) => {
    if (i === 0) return R_(cx - 40, cy - 3, 30, 6, 'cu', 0.9, { rx: 1.5, sw: 0 }) + pl([[cx + 6, cy - 26], [cx - 6, cy - 1], [cx + 8, cy - 1], [cx - 4, cy + 24]], 'rd', { sw: 3.5 }) + arr(cx - 2, cy + 14, cx - 4, cy + 26, 'rd', { sw: 0.1, h: 9 });
    const stack = (dy = 0) => [0, 1, 2].map(k => R_(cx - 30, cy + dy + k * 12, 60, 10, 's', 0.3, { rx: 2, sw: 1.2 })).join('');
    if (i === 1) return stack(0) + R_(cx - 30, cy - 16, 60, 12, 'rd', 0.25, { rx: 2, sw: 2 }) + bm(cx + 16, cy - 28) + arr(cx - 44, cy - 30, cx - 34, cy - 14, 'rd', { sw: 2, h: 8 });
    if (i === 2) return [0, 1, 2, 3].map(k => R_(cx - 30, cy - 24 + k * 13, 60, 10, k === 2 ? 'rd' : 's', k === 2 ? 0.7 : 0.2, { rx: 2, sw: 1.2 })).join('');
    if (i === 3) return box(cx - 32, cy - 24, 64, 46, 'rd', { fo: 0.1, rx: 5 }) + [0, 1, 2].map(k => line(cx - 22, cy - 12 + k * 11, cx + (k === 1 ? 18 : 6), cy - 12 + k * 11, k === 1 ? 'sp' : 'd', { sw: 3 })).join('');
    return stack(6) + R_(cx - 30, cy - 26, 60, 12, 'rd', 0.12, { rx: 2, sw: 2, dash: 1 }) + arr(cx, cy + 2, cx, cy - 12, 'g', { sw: 2.5, h: 8 }) + arr(cx + 40, cy + 8, cx + 40, cy - 22, 'g', { sw: 2, h: 8 });
  };
  const station = (i, x, y, w = 150, h = 128, o = {}) => box(x, y, w, h, 'rd', { fo: o.lit ? 0.2 : 0.06, sw: o.lit ? 3 : 2, op: o.op }) +
    g(C_(x + 20, y + 20, 13, 'rd', 0.3) + t(x + 20, y + 25, String(i + 1), { a: 'middle', s: 14, w: 800, c: 'rd' }) +
      stIcon(i, x + w / 2 + 6, y + h / 2 - 6) + t(x + w / 2, y + h - 14, STN[i], { a: 'middle', s: 17, w: 700 }), { op: o.op });

  /* ---------------- the title band ---------------- */
  const titleCard = () => R_(0, 196, 1000, 160, '#111318', 0.96, { rx: 0, sw: 0 }) + t(500, 282, 'Save, Look Up, Call, Restore', { a: 'middle', s: 54, w: 800 }) +
    t(500, 324, 'Purpose-Built · video 10 of 11', { a: 'middle', s: 18, c: 'd' });

  /* ================= S0 · Cold open ================= */
  const MO1 = { pins: { l: ['P1.0', 'P1.1', 'P1.2', 'P1.3'] }, l: 'MCU', sub: 'your program' }, MX1 = 330, MY1 = 150;
  add({ s: 0, ti: 'Something changed a variable', b: '10.1',
    tech: 'Centre: the slate board (mcu) with four copper pins on the left. Far left: a flat chicken at a push button wired to P1.3. Right: the blue main loop (a circular arrow, "while (1)") and, above it, a lilac variable cell gFeedChicken = FALSE. Step 1: the button is pressed, the wire turns rose, an IRQ arrow runs into the pin. Step 2: the loop freezes (a grey bookmark tab pops out, "paused"), a rose arrow jumps to a short rose handler card with one line, gFeedChicken = TRUE;, and the cell flips to TRUE. Step 3: a dashed rose arrow jumps back; the loop resumes, a green tick: "next turn: the flag is set". Bottom line: "Something changed a variable, and your code never called anything."',
    mo: ['A board, a loop, and a chicken at a button.', 'The chicken presses: a signal runs into the processor.', 'The loop freezes; a tiny handler sets the variable.', 'Back to the loop, which finds the variable set.'],
    vo: "Here's a board running your program: a loop, going round and round, checking for work. A chicken stands at a button wired to one of the pins. Your code has no idea it exists. {s1} The chicken presses. A signal runs down the wire into the processor. {s2} The processor stops your loop where it is, marks its place, and jumps to a tiny piece of code that sets one variable: the feed-chicken flag. {s3} Then it jumps back. On its next turn, your loop finds the flag set. Your code never called anything. That's an interrupt.",
    why: 'The whole video in one picture, before any terms.',
    svg: () => {
      const [px, py] = mcu.pin(MX1, MY1, MO1, 'l', 3);
      const B = { x: 190, y: py };
      const [ba, bb] = button.ends(B.x, B.y);
      const LX = 780, LY = 400;
      return hd('A chicken, a button and a loop') +
        box(40, 96, 560, 330, 's', { fo: 0.03, rx: 16, dash: 1, sw: 1.5 }) + t(56, 414, 'the board', { s: 13, c: 'd' }) +
        mcu(MX1, MY1, MO1) + chicken(96, py - 74, { k: 0.75 }) +
        wire([bb, [px, py]]) + wire([ba, [ba[0] - 20, ba[1]], [ba[0] - 20, py + 50]]) + D.gnd(ba[0] - 20, py + 50) +
        fragOut(1, button(B.x, B.y, { l: 'button' })) +
        loopIc(LX, LY, 52, { s: 15 }) + t(LX, LY + 82, 'your code: the main loop', { a: 'middle', s: 14, c: 'ex' }) +
        cellV(596, 250, 'gFeedChicken = FALSE', 'sp', 230, 36, 14) +
        frag(1, button(B.x, B.y, { pressed: 1, c: 'rd', l: 'button' }) + wire([bb, [px, py]], { c: 'rd' }) + arr(bb[0] + 4, py - 14, px - 6, py - 14, 'rd', { sw: 2.5 }) +
          t((bb[0] + px) / 2, py - 24, 'IRQ', { a: 'middle', s: 14, m: 1, c: 'rd', w: 700 })) +
        frag(2, bm(LX - 70, LY - 74, 'd') + t(LX - 78, LY - 54, 'paused', { a: 'end', s: 14, c: 'd', it: 1 }) +
          cc(640, 112, ['gFeedChicken = TRUE;'], { s: 16, gut: 's', bc: 'rd', title: 'a tiny handler' }) +
          arr(MX1 + 230, 200, 634, 140, 'rd', { sw: 2.5 }) + cellV(596, 250, 'gFeedChicken = TRUE', 'sp', 230, 36, 14)) +
        frag(3, arr(880, 140, LX + 52, LY - 26, 'rd', { dash: 1, sw: 2.5 }) + check(LX + 84, LY + 8, 'g', 26) +
          t(LX + 100, LY + 6, 'next turn:', { s: 14, c: 'g' }) + t(LX + 100, LY + 24, 'flag is set', { s: 14, c: 'g' }) +
          t(500, 520, 'Something changed a variable, and your code never called anything.', { a: 'middle', s: 19, w: 700 }));
    } });

  const SCARY = [['Out of nowhere', 'they change the flow of your code'], ['Only some functions', 'are safe to call (usually not debug ones)'], ['Must be fast', 'some still written in assembly'], ['Hard-to-find bugs', 'they happen asynchronously']];
  add({ s: 0, ti: 'Not a monster', b: '10.1',
    tech: 'Step 1: four rose-edged cards in a 2 × 2 grid, the reasons interrupts look scary. Step 2: a green line under them: know what happens when one fires, and it becomes a design tool. Step 3: the title band, Save, Look Up, Call, Restore · Purpose-Built · video 10 of 11.',
    mo: ['Interrupts have a reputation.', 'Four reasons they look scary.', 'Know the steps, and they are a tool.', 'Title: Save, Look Up, Call, Restore.'],
    vo: "Interrupts have a reputation. {s1} They swoop in from nowhere and change the flow of your code. They can safely call only some functions, usually not the ones you'd debug with. They must be fast. And their bugs are hard to find, because they happen asynchronously, out of step with the rest of your program. {s2} But they aren't monsters. Know what happens when one fires, and an interrupt becomes a useful design tool. {s3} So let's follow one, all the way round. Save, look up, call, restore.",
    why: 'Names the fear, then promises the cure: the five steps.',
    svg: () => hd('Why interrupts look scary') +
      frag(1, fragOut(3, SCARY.map(([a, b], i) => {
        const x = 60 + (i % 2) * 450, y = 100 + Math.floor(i / 2) * 120;
        return box(x, y, 420, 96, 'rd', { fo: 0.07 }) + t(x + 22, y + 40, a, { s: 21, w: 700, c: 'rd' }) + t(x + 22, y + 70, b, { s: 16, c: 'p' });
      }).join(''))) +
      frag(2, fragOut(3, box(60, 362, 870, 70, 'g', { fo: 0.07 }) + t(495, 405, 'Know what happens when one fires, and it becomes a design tool.', { a: 'middle', s: 20, w: 700, c: 'g' }))) +
      frag(3, titleCard()) });

  /* ================= S1 · What you need first ================= */
  const R3 = { n: 8, cw: 36 };
  add({ s: 1, ti: 'Three ideas', b: '10.2',
    tech: 'Three rows, each a title and a caption on the left and a drawing on the right. Row 1: a code card *REG |= 0x01; and an 8-bit lilac register REG (bits 7…0); step 1 sets bit 0 (gold overlay). Row 2 (step 2): void (*handler)(void) = FeedTheChicken; with a teal arrow from handler to a blue FeedTheChicken box; step 3 adds handler(); and a second arrow "follows it". Row 3 (step 4): the blue main loop and a grey pseudo-code card. Step 5: a closing line.',
    mo: ['A register is an address.', 'Writing it sets bit 0.', 'A function pointer.', 'Call through it.', 'The main loop.', 'An interrupt is built from all three.'],
    vo: "Three ideas first. {s1} One: a register is an address. Peripherals are controlled through registers in memory, so REG |= 0x01 sets bit zero, and the hardware responds. {s2} Two: a function pointer is a variable holding a function's address. Here, handler holds the address of feed the chicken. {s3} Call through it, and you call whatever it points at. {s4} Three: the main loop. Most embedded programs are one loop that never ends, checking for work and doing it. {s5} An interrupt is built from all three.",
    why: 'Restates the three things the rest of the video leans on, so it stands alone.',
    svg: () => {
      const rx = 620, ry = 118;
      const fp = ['void (*handler)(void) = FeedTheChicken;', '+3handler();'];
      return hd('What you need first') +
        t(40, 108, 'A register is an address', { s: 20, w: 700, c: 'sp' }) + cap(40, 134, 'Peripherals are controlled by reading and\nwriting memory-mapped registers.') +
        cc(400, 104, ['*REG |= 0x01;'], { s: 15, gut: 'r' }) + reg(rx, ry, { ...R3, bits: 0, name: 'REG', ns: 15 }) +
        frag(1, reg(rx, ry, { ...R3, bits: 1, only: [0], hi: [0] }) + t(reg.cx(rx, R3, 0), ry + 62, 'bit 0 set', { a: 'middle', s: 13, c: 'a', w: 700 })) +
        line(40, 198, 960, 198, 'k', { sw: 1 }) +
        frag(2, t(40, 236, 'A function pointer holds an address', { s: 20, w: 700, c: 'pf' }) + cap(40, 262, 'Call through it, and you call\nwhatever it points at.') +
          cc(410, 222, fp, { s: 14, gut: 'ia' }) +
          mod(820, 222, 140, 48, 'FeedTheChicken', { c: 'app', ls: 14 }) + arr(cc.cx(410, 39, 14) + 4, cc.ly(222, 0, 14), 812, 240, 'pf', { sw: 2.2 })) +
        frag(3, arr(cc.cx(410, 10, 14) + 4, cc.ly(222, 1, 14), 812, 258, 'pf', { sw: 2.2, dash: 1 }) + t(640, 292, 'follows the pointer', { s: 13, c: 'pf', it: 1 })) +
        line(40, 318, 960, 318, 'k', { sw: 1 }) +
        frag(4, t(40, 356, 'The main loop', { s: 20, w: 700, c: 'ex' }) + cap(40, 382, 'Most embedded programs are one loop that\nnever ends: it checks for work and does it.') +
          loopIc(480, 400, 42) + code(570, 346, ['while (1) {', '    check for work', '    do it', '}'], 'p', { s: 14 })) +
        frag(5, t(500, 520, 'Three ideas, and an interrupt is built from all of them.', { a: 'middle', s: 20, w: 700 }));
    } });

  /* ================= S2 · Five steps ================= */
  const SX = i => 40 + i * 186;
  add({ s: 2, ti: 'Five steps', b: '10.3',
    tech: 'A horizontal strip of five rose-numbered stations (station helper), each built on its step with a small icon: 1 IRQ (a rose lightning tick on a copper pin), 2 save (a rose frame dropping onto a stack, a bookmark), 3 look up (a table with one row lit), 4 call (a rose code card), 5 restore (the frame lifting off, green arrows back). Arrows between stations. Step 6: the title words Save · Look Up · Call · Restore in gold under stations 2–5, and a caption.',
    mo: ['An empty rail.', '1 · IRQ', '2 · save the context', '3 · look up the handler', '4 · call the ISR', '5 · restore the context', 'Save, Look Up, Call, Restore.'],
    vo: "When an interrupt fires, five things happen. {s1} One: an interrupt request, an IRQ, happens inside the processor. {s2} Two: the processor saves its context: where it was, and the registers it was using. {s3} Three: it looks up which function to call, in the vector table. {s4} Four: it calls that function, the interrupt service routine, or ISR. {s5} Five: it restores the context and goes back, as if nothing had happened. {s6} Save, look up, call, restore. The rest of this video takes them one at a time.",
    why: 'The map for the whole video; every later section is one station.',
    svg: () => hd('What happens when an interrupt fires') +
      line(40, 204, 934, 204, 'k', { sw: 2, dash: 1 }) +
      [0, 1, 2, 3, 4].map(i => frag(i + 1, station(i, SX(i), 140) + (i < 4 ? arr(SX(i) + 154, 204, SX(i + 1) - 4, 204, 'rd', { sw: 2.5, h: 10 }) : ''))).join('') +
      frag(6, ['Save', 'Look Up', 'Call', 'Restore'].map((w, k) => t(SX(k + 1) + 75, 316, w, { a: 'middle', s: 28, w: 800, c: 'a' })).join('') +
        t(500, 410, 'Every interrupt goes through these five steps.', { a: 'middle', s: 20, w: 700 }) +
        cap(500, 440, 'The details differ from processor to processor; the steps do not.', { a: 'middle' })) });

  const DEF = [['IRQ', 'from outside the chip, from the software, or from a fault'], ['save the context', 'where it was, and the registers it was using'],
    ['vector table', 'one entry per interrupt: where its handler is'], ['ISR', 'interrupt service routine = interrupt handler: a function you write'], ['restore', 'the save, run backwards; the program carries on']];
  add({ s: 2, ti: 'Each step, in a line', b: '10.3',
    tech: 'Left: five numbered rows (rose number chips), one per step, each a bold term and a one-line gloss, built one per step. Step 6, right: a vertical scale of three processors: simpler: ATtiny (grey), the example processor STM32F103 (slate chip, highlighted), more complex: MSP430 (grey).',
    mo: ['Each step has more to it.', 'IRQ: three sources.', 'Context: the bookmark.', 'Vector table: one entry per interrupt.', 'ISR = interrupt handler.', 'Restore: the save, backwards.', 'The example processor sits in the middle.'],
    vo: "Each step has a little more to it. {s1} The request can come from outside the chip, like our button; from the software; or from a fault. {s2} The context is a bookmark: where the processor was, and what it was holding. {s3} The vector table has one entry per interrupt, saying where its handler lives. {s4} The handler is a function you write: an interrupt service routine, ISR, or interrupt handler. {s5} Restoring is the save, run backwards. {s6} Details vary by processor. A-T-tiny parts are simpler, M-S-P four-thirties more involved. Our example, an S-T-M thirty-two F one-oh-three, sits in the middle.",
    why: 'Puts a name and a one-line meaning on each station, and picks the example processor.',
    svg: () => hd('Each step, in a line') +
      DEF.map(([a, b], i) => frag(i + 1, C_(62, 118 + i * 74, 15, 'rd', 0.3) + t(62, 124 + i * 74, String(i + 1), { a: 'middle', s: 16, w: 800, c: 'rd' }) +
        t(92, 114 + i * 74, a, { s: 19, w: 700 }) + t(92, 138 + i * 74, b, { s: 15, c: 'p' }))).join('') +
      frag(6, line(670, 120, 670, 440, 'd', { sw: 2 }) + arr(670, 420, 670, 452, 'd', { sw: 2 }) +
        pill(690, 120, 'simpler: ATtiny', 'd', { s: 14 }) +
        box(690, 230, 250, 90, 's', { fo: 0.16, sw: 2.5 }) + t(815, 268, 'STM32F103', { a: 'middle', s: 20, m: 1, w: 700, c: 'p' }) + t(815, 296, 'the example processor', { a: 'middle', s: 14, c: 'd' }) +
        pill(690, 420, 'more complex: MSP430', 'd', { s: 14 }) + t(690, 478, 'interrupt-handling complexity', { s: 13, c: 'd', it: 1 })) });

  /* ================= S3 · An IRQ happens ================= */
  add({ s: 3, ti: 'Two kinds of interrupt', b: '10.4',
    tech: 'Split frame. Step 1, left: the blue loop, a rose arrow out to a small ISR card and a rose arrow back; caption "task-like: comes back" over timers, inputs, communication, ADCs. Step 2, right: the loop, a red arrow out that never returns, ending in a red spinning loop (a ✗) or a reset chip; caption "exception-like" over memory error, divide by zero, invalid instruction, brownout. Step 3, bottom: a blue application bar and, sliding in under it, a slate startup-code block: runs before main: clocks, default fault handlers.',
    mo: ['An interrupt request: two kinds.', 'Task-like: comes back.', 'Exception-like: does not.', 'Who set it up: you, or the startup code.'],
    vo: "Step one: an interrupt request. There are two kinds. {s1} Most behave like small, urgent tasks: a timer ticks, an input changes, a byte arrives. The handler runs, and the main code carries on as though nothing happened. {s2} Others behave like exceptions: a memory error, a divide by zero, an invalid instruction, or a brownout, when the supply voltage is too low. These never return. The system loops forever, or resets. {s3} Who switched interrupts on? Usually you. If not, the vendor's startup code did. It runs before main, sets up the clocks, and installs default handlers, usually for the faults.",
    why: 'Separates the everyday interrupts from the fatal ones, and says where interrupts come from.',
    svg: () => hd('Step 1: an interrupt request') +
      line(500, 96, 500, 380, 'k', { sw: 1.5 }) +
      frag(1, loopIc(130, 220, 44) + box(290, 160, 150, 60, 'rd', { fo: 0.12, l: 'ISR', ls: 18 }) +
        arr(166, 190, 284, 178, 'rd', { sw: 2.5 }) + arr(284, 206, 172, 236, 'rd', { sw: 2.5, dash: 1 }) + check(366, 262, 'g', 24) + t(380, 262, 'back', { s: 14, c: 'g' }) +
        t(40, 322, 'task-like: comes back', { s: 20, w: 700, c: 'rd' }) + cap(40, 348, 'timers, inputs, communication, ADCs')) +
      frag(2, loopIc(600, 220, 44) + arr(646, 220, 770, 220, 'r', { sw: 2.5 }) + loopIc(836, 220, 34, { c: 'r', l: '' }) + cross(836, 228, 'r', 22) +
        chip(800, 268, 'or reset', { c: 'r' }) +
        t(540, 322, 'exception-like: never comes back', { s: 20, w: 700, c: 'r' }) + cap(540, 348, 'memory error, divide by zero, invalid instruction,') + cap(540, 368, 'brownout (supply voltage too low)')) +
      frag(3, box(40, 410, 920, 44, 'ex', { fo: 0.12, l: 'your application: main()', ls: 17, lm: 0 }) +
        opq(40, 462, 920, 66) + box(40, 462, 920, 66, 's', { fo: 0.16 }) + t(500, 490, 'startup code', { a: 'middle', s: 18, w: 700, c: 'p' }) +
        t(500, 514, 'runs before main: sets up the clocks and default interrupts (usually the faults)', { a: 'middle', s: 14, c: 'd' })) });

  add({ s: 3, ti: 'Can’t be switched off; who goes first', b: '10.4',
    tech: 'Left panel, step 1: a copper "on button" pin with a rose line into a slate processor; an open padlock over the line that will not close; caption: nonmaskable. Right panel, step 2: a gold clock (feed timer) and a chicken at a fox button, a fox icon at the edge; two rose lines reach a second processor at the same instant. Step 3: a priority ladder beside it, fox on the top rung, the feed line dimmed and waiting: "predators beat lunch". Step 4: two small orderings at the foot: fixed by peripheral (timer 1 > timer 2 > timer 3) or set per interrupt.',
    mo: ['Some interrupts cannot be switched off.', 'NMI: nonmaskable.', 'Two interrupts at the same instant.', 'Priority: the fox wins.', 'Fixed by peripheral, or set per interrupt.'],
    vo: "Some interrupts can't be switched off. {s1} A nonmaskable interrupt, an NMI, gets through even in your most critical code. Processor faults are one kind, and often one pin can be tied to it, usually for an on button. {s2} Interrupts also have priorities. The chicken now has a button for when it spots a fox. And a timer interrupt feeds the chicken. Suppose both fire at once. {s3} The fox wins. Predators beat lunch. {s4} Some processors fix the order by peripheral: timer one, then two, then three. Others let you set each priority yourself.",
    why: 'Two properties of a request before it is handled: whether it can be masked, and its priority.',
    svg: () => {
      const PX = 720, PY = 160;
      return hd('Can’t be switched off · who goes first') + line(440, 96, 440, 460, 'k', { sw: 1.5 }) +
        frag(1, R_(50, 244, 30, 10, 'cu', 0.9, { rx: 2, sw: 0 }) + t(50, 232, 'on button', { s: 14, c: 'cu', w: 600 }) +
          wire([[80, 249], [250, 249]], { c: 'rd' }) + arr(200, 249, 250, 249, 'rd', { sw: 2.5 }) + lock(160, 212, true, 'p') +
          mod(254, 194, 150, 110, 'processor', { c: 'hw' }) + t(160, 186, 'NMI', { a: 'middle', s: 16, m: 1, c: 'rd', w: 700 }) +
          t(40, 352, 'nonmaskable interrupt', { s: 19, w: 700, c: 'rd' }) + cap(40, 378, "can't be switched off,") + cap(40, 398, 'even in your most critical code') + cap(40, 418, 'processor faults are one kind')) +
        frag(2, clock(500, 176) + t(530, 181, 'feed timer', { s: 14, c: 'a', w: 600 }) +
          chicken(500, 296, { k: 0.6 }) + R_(556, 314, 30, 10, 'cu', 0.9, { rx: 2, sw: 0 }) + t(548, 348, 'fox button', { s: 14, c: 'rd', w: 600 }) +
          fox(520, 420, { k: 0.6 }) +
          wire([[620, 188], [PX, 188]], { c: 'rd' }) + wire([[586, 319], [660, 319], [660, 262], [PX, 262]], { c: 'rd' }) +
          mod(PX, PY, 110, 130, 'CPU', { c: 'hw' })) +
        frag(3, [0, 1, 2].map(k => line(866, 176 + k * 44, 946, 176 + k * 44, 's', { sw: 3 })).join('') + line(866, 162, 866, 280, 's', { sw: 3 }) + line(946, 162, 946, 280, 's', { sw: 3 }) +
          t(906, 170, 'fox', { a: 'middle', s: 15, c: 'rd', w: 800 }) + t(906, 214, 'feed', { a: 'middle', s: 15, c: 'd', w: 700 }) + t(906, 236, 'waits', { a: 'middle', s: 13, c: 'd', it: 1 }) +
          arr(PX + 114, 262, 862, 172, 'rd', { sw: 2 }) + t(906, 312, 'predators', { a: 'middle', s: 14, c: 'p' }) + t(906, 330, 'beat lunch', { a: 'middle', s: 14, c: 'p' })) +
        frag(4, t(620, 400, 'fixed by peripheral:', { s: 15, c: 'd' }) + t(620, 422, 'timer 1 > timer 2 > timer 3', { s: 16, m: 1, c: 'p' }) +
          t(620, 462, 'or set per interrupt', { s: 15, c: 'd' }));
    } });

  // the nesting timeline
  const TL = { x0: 170, x1: 930, y: 450 };
  const lane = (y, x1, x2, c, label, o = {}) => box(x1, y, x2 - x1, 34, c, { fo: o.dash ? 0.02 : 0.2, rx: 5, dash: o.dash, sw: o.dash ? 1.5 : 2, l: label, ls: 14, lc: c === 'ex' ? 'ex' : c === 'd' ? 'd' : 'i' });
  add({ s: 3, ti: 'Nested interrupts', b: '10.4',
    tech: 'A gold time axis along the foot; three lanes (main loop blue, feed ISR rose, fox ISR rose), labels on the left. Opening: the main loop runs. Step 1: the feed IRQ arrives; main pauses (dashed), the feed ISR runs. Step 2: the fox IRQ arrives; the fox ISR card slides on top and runs; feed is paused (dashed). Step 3: feed finishes, then main resumes. Step 4: grey caption: nested interrupts: powerful, and usually more complexity than you need. Step 5: the fox card fades and a rule replaces it: customary: other interrupts off while an ISR runs.',
    mo: ['The main loop runs.', 'The feed ISR runs.', 'The fox interrupts the feed ISR.', 'Feed finishes after.', 'Powerful, and complex.', 'Customary: other interrupts off while an ISR runs.'],
    vo: "What if the fox fires while the feed handler is running? {s1} The feed handler has started. {s2} On some processors, a higher-priority interrupt can interrupt a running handler. The fox handler drops on top and runs to the end, {s3} and only then does feeding finish. Those are nested interrupts. {s4} Powerful, but usually more complexity than you need. {s5} So unless nesting solves a clear problem, the custom is to keep other interrupts off while a handler runs.",
    why: 'Shows nesting on a timeline, and the usual rule against it.',
    svg: () => {
      const Ym = 380, Yf = 320, Yx = 260;
      return hd('Nested interrupts') +
        arr(TL.x0, TL.y, TL.x1 + 10, TL.y, 'a', { sw: 2, h: 9 }) + t(TL.x1, TL.y + 24, 'time', { a: 'end', s: 13, c: 'a', it: 1 }) +
        t(40, Ym + 22, 'main loop', { s: 15, c: 'ex', w: 700 }) + t(40, Yf + 22, 'feed ISR', { s: 15, c: 'rd', w: 700 }) + t(40, Yx + 22, 'fox ISR', { s: 15, c: 'rd', w: 700 }) +
        lane(Ym, TL.x0, 300, 'ex', 'running') +
        frag(1, arr(300, 170, 300, Yf - 2, 'rd', { sw: 2, dash: 1 }) + t(300, 160, 'feed IRQ', { a: 'middle', s: 14, m: 1, c: 'rd', w: 700 }) +
          lane(Ym, 300, 700, 'd', 'paused', { dash: 1 }) + lane(Yf, 300, 440, 'rd', 'feed')) +
        frag(2, arr(440, 170, 440, Yx - 2, 'rd', { sw: 2, dash: 1 }) + t(440, 160, 'fox IRQ', { a: 'middle', s: 14, m: 1, c: 'rd', w: 700 }) +
          lane(Yf, 440, 600, 'd', 'paused', { dash: 1 }) + fragOut(5, lane(Yx, 440, 600, 'rd', 'fox'))) +
        frag(3, lane(Yf, 600, 700, 'rd', 'feed') + lane(Ym, 700, TL.x1, 'ex', 'running')) +
        frag(4, cap(TL.x0, 500, 'Nested interrupts: powerful, and usually more complexity than you need.', { s: 16 })) +
        frag(5, box(TL.x0, 96, 600, 46, 'g', { fo: 0.08 }) + t(TL.x0 + 300, 126, 'Customary: other interrupts off while an ISR runs.', { a: 'middle', s: 17, w: 700, c: 'g' }));
    } });

  /* ================= S4 · Save the context ================= */
  const RC = { x: 160, y: 90, w: 230, h: 420 };
  const ramCol = () => R_(RC.x, RC.y, RC.w, RC.h, 's', 0.06, { rx: 8, sw: 2 }) + t(RC.x + RC.w / 2, RC.y - 8, 'RAM', { a: 'middle', s: 14, c: 's', w: 700 }) +
    t(RC.x - 12, RC.y + 18, 'high', { a: 'end', s: 13, c: 'd' }) + t(RC.x - 12, RC.y + 34, 'addresses', { a: 'end', s: 13, c: 'd' }) +
    t(RC.x - 12, RC.y + RC.h - 22, 'low', { a: 'end', s: 13, c: 'd' }) + t(RC.x - 12, RC.y + RC.h - 6, 'addresses', { a: 'end', s: 13, c: 'd' });
  const spArr = y => arr(RC.x + RC.w + 70, y, RC.x + RC.w + 6, y, 'a', { sw: 3 }) + t(RC.x + RC.w + 76, y + 5, 'stack pointer', { s: 14, c: 'a', w: 700 });
  add({ s: 4, ti: 'The stack', b: '10.5',
    tech: 'Left: a slate RAM column, high addresses at the top, "RAM" above. A gold stack-pointer arrow at the top. Step 1: a blue frame main drops in (locals · parameters · return address); the pointer moves below it. Step 2: FeedLoop() stacks under it; the pointer moves down. Step 3: FeedLoop returns: its frame fades and the pointer moves back up. Right: text builds with the steps; step 4: "Last in, first out" and "the stack grows down" with a dim arrow down the column.',
    mo: ['The RAM column and the stack pointer.', 'main is called: a frame is pushed.', 'main calls FeedLoop(): another frame.', 'FeedLoop returns: its frame is popped.', 'Last in, first out; the stack grows down.'],
    vo: "Step two: save the context, onto the stack. {s1} Every program has a call stack, a set area of RAM, drawn with high addresses at the top. The stack pointer marks the next free slot. Call main, and a stack frame drops in: locals, parameters, and the return address. The pointer moves down. {s2} Main calls FeedLoop: a second frame. {s3} FeedLoop returns: its frame comes off, and the pointer moves back up. {s4} Last in, first out. Calls push, returns pop, and the stack grows down.",
    why: 'The stack, drawn the right way up, because the context is saved there.',
    svg: () => {
      const f0 = RC.y + 4, fh = 66;
      return hd('Step 2: save the context · the stack') + ramCol() +
        fragOut(1, spArr(RC.y + 4)) +
        frag(1, sframe(RC.x + 6, f0, RC.w - 12, fh - 4, 'main', 'ex') + fragOut(2, spArr(f0 + fh)) +
          t(570, 200, 'A call pushes a stack frame:', { s: 17, w: 700 }) + t(570, 226, 'locals · parameters · return address', { s: 16, c: 'p' })) +
        frag(2, fragOut(3, sframe(RC.x + 6, f0 + fh, RC.w - 12, fh - 4, 'FeedLoop()', 'ex')) + fragOut(3, spArr(f0 + 2 * fh)) +
          t(570, 266, 'main calls FeedLoop(): push another.', { s: 17, w: 700 })) +
        frag(3, spArr(f0 + fh) + t(570, 306, 'FeedLoop() returns: pop it.', { s: 17, w: 700 })) +
        frag(4, arr(RC.x + RC.w / 2, 260, RC.x + RC.w / 2, 380, 'd', { sw: 2, dash: 1 }) + t(RC.x + RC.w / 2 + 10, 330, 'grows down', { s: 14, c: 'd', it: 1 }) +
          box(540, 360, 420, 110, 'a', { fo: 0.06 }) + t(560, 398, 'Last in, first out.', { s: 22, w: 800, c: 'a' }) +
          t(560, 428, 'Every call pushes a frame, every return pops one.', { s: 16 }) + t(560, 452, 'The stack grows down, toward lower addresses.', { s: 16, c: 'p' }));
    } });

  add({ s: 4, ti: 'Stack overflow', b: '10.5',
    tech: 'The same RAM column: main and FeedLoop frames, and lower down a lilac global array (rows of small cells). Step 1: three more frames stack down. Step 2: a fifth frame crosses into the array; the overlapped cells turn red with a ✗: stack overflow, the bug shows up as bad data elsewhere. Step 3: the other way round: the array writes past its end into a frame\'s return address (a red cell in the frame); the return arrow points into nowhere; a red spark: crash.',
    mo: ['Below the stack: a global array.', 'Frames keep stacking.', 'Overflow: the stack overwrites the array.', 'The array overwrites a return address: crash.'],
    vo: "Below the stack sits other memory, like this global array. {s1} Keep calling, and frames keep stacking down. {s2} Too far, and the stack overwrites the array. That's a stack overflow, and it shows up as bad data somewhere else. {s3} It can go the other way, too. Write past the end of the array, and you can corrupt a return address. The function returns to a bogus address, and the program crashes.",
    why: 'Why stack space matters on a small chip, and what overflow looks like.',
    svg: () => {
      const f0 = RC.y + 4, fh = 60, AY = 396;
      const arrCells = (c = 'sp') => [0, 1, 2].map(r => [0, 1, 2, 3, 4].map(k => box(RC.x + 14 + k * 42, AY + r * 36, 38, 30, c, { fo: 0.25, rx: 4, sw: 1.4 })).join('')).join('');
      return hd('Stack overflow') + ramCol() +
        sframe(RC.x + 6, f0, RC.w - 12, fh - 4, 'main', 'ex', { sub: false }) + sframe(RC.x + 6, f0 + fh, RC.w - 12, fh - 4, 'FeedLoop()', 'ex', { sub: false }) +
        arrCells() + t(RC.x + RC.w + 14, AY + 58, 'global array', { s: 15, c: 'sp', w: 700 }) +
        t(500, 150, 'Below the stack: other memory,', { s: 17 }) + t(500, 174, 'such as a global array.', { s: 17 }) +
        frag(1, [2, 3, 4].map(k => sframe(RC.x + 6, f0 + k * fh, RC.w - 12, fh - 4, 'call ' + (k + 1), 'ex', { sub: false })).join('')) +
        frag(2, sframe(RC.x + 6, f0 + 5 * fh, RC.w - 12, fh - 4, 'call 6', 'r', { sub: false }) +
          [0, 1].map(r => [0, 1, 2, 3, 4].map(k => box(RC.x + 14 + k * 42, AY + r * 36, 38, 30, 'r', { fo: 0.5, rx: 4, sw: 1.6 })).join('')).join('') + t(RC.x + 18, f0 + 5 * fh + 22, 'call 6', { s: 15, m: 1, w: 700, c: 'i' }) + cross(RC.x + RC.w + 30, AY + 24, 'r', 24) +
          t(500, 236, 'Stack overflow:', { s: 18, w: 700, c: 'r' }) + t(500, 262, 'the stack runs into the array.', { s: 17 }) +
          cap(500, 290, 'The bug shows up as bad data somewhere else.', { s: 15 })) +
        frag(3, box(RC.x + RC.w - 70, f0 + 2 * fh + 14, 52, 28, 'r', { fo: 0.55, rx: 4, l: 'ret', ls: 13, lm: 1, lc: 'i' }) +
          arr(RC.x + RC.w - 10, f0 + 2 * fh + 28, 470, 340, 'r', { sw: 2.5, dash: 1 }) + spark(484, 352, 'r', 16) +
          t(510, 360, 'the other way: the array overwrites', { s: 16 }) + t(510, 384, "a frame's return address", { s: 16 }) +
          t(510, 414, '→ returns to a bogus address: crash', { s: 17, w: 700, c: 'r' }));
    } });

  const MLOOP = ['while (1) {', '    check for work', '    do it', '}'];
  add({ s: 4, ti: 'The bookmark', b: '10.5',
    tech: 'Left: a grey pseudo-code card of the main loop with a gold PC marker at line 2. Middle: the slate processor with a gold PC cell and four lilac register cells. Right: the stack column with main\'s frame. Step 1: a rose IRQ arrow arrives at the processor. Step 2: the processor pushes a rose-edged context frame (gold PC cell, lilac register cells, a grey bookmark tab) onto the stack; arrows from the processor. Step 3: two captions: program counter = the next instruction to run; a subset of registers = the processor\'s working storage, so the ISR can use them.',
    mo: ['The loop is running; the PC points at the next instruction.', 'An IRQ arrives.', 'The context is pushed: PC and some registers.', 'Why: the handler can use them safely.'],
    vo: "Back to the running loop. The processor's program counter holds the address of the next instruction. {s1} An interrupt request arrives. {s2} Before anything else, the processor pushes its own frame onto the stack: the program counter, and a handful of its registers, its small working storage. That's its bookmark. {s3} Now the handler can use those registers without wrecking what the main code was doing. Where it was, and what it was holding: that's the context.",
    why: 'What exactly is saved, and why.',
    svg: () => {
      const PX = 330, PY = 150, SXc = 700, SY = 110;
      return hd('Saving where it was') +
        code(40, 150, MLOOP, 'p', { s: 15, title: 'main loop' }) + arr(250, cc.ly(150, 2, 15), 210, cc.ly(150, 2, 15), 'a', { sw: 3 }) + t(256, cc.ly(150, 2, 15) + 5, 'PC', { s: 14, m: 1, c: 'a', w: 700 }) +
        mod(PX, PY, 260, 170, '', { c: 'hw' }) + t(PX + 130, PY + 28, 'processor', { a: 'middle', s: 16, c: 'p', w: 700 }) +
        box(PX + 20, PY + 50, 80, 40, 'a', { fo: 0.3, rx: 5, l: 'PC', ls: 16, lm: 1, lc: 'i' }) + cap(PX + 110, PY + 75, 'next instruction', { s: 13 }) +
        [0, 1, 2, 3].map(i => box(PX + 20 + i * 58, PY + 108, 50, 34, 'sp', { fo: 0.35, rx: 5 })).join('') + cap(PX + 20, PY + 162, 'registers', { s: 13, c: 'sp' }) +
        R_(SXc, SY, 240, 380, 's', 0.06, { rx: 8 }) + t(SXc + 120, SY - 8, 'stack', { a: 'middle', s: 14, c: 's', w: 700 }) +
        sframe(SXc + 10, SY + 6, 220, 58, 'main', 'ex', { sub: 'locals · return address' }) +
        frag(1, arr(PX + 220, 470, PX + 220, PY + 176, 'rd', { sw: 3 }) + t(PX + 230, 460, 'IRQ', { s: 16, m: 1, c: 'rd', w: 700 })) +
        frag(2, ctxFrame(SXc + 10, SY + 84) + arr(PX + 264, PY + 70, SXc + 4, SY + 110, 'a', { sw: 2.2 }) + arr(PX + 264, PY + 124, SXc + 4, SY + 130, 'sp', { sw: 2.2 }) +
          t(SXc + 120, SY + 176, 'pushed by the processor', { a: 'middle', s: 13, c: 'rd' })) +
        frag(3, t(40, 400, '{a|program counter}: the address of the next instruction', { s: 16 }) +
          t(40, 428, '{sp|a subset of registers}: the processor’s small working storage', { s: 16 }) +
          t(40, 470, 'Saved first, so the handler can use them without', { s: 16, c: 'p' }) + t(40, 494, 'wrecking what the main code was in the middle of.', { s: 16, c: 'p' }));
    } });

  add({ s: 4, ti: 'Two latencies', b: '10.5',
    tech: 'Two gold time rows. Row 1 (step 1): a rose IRQ tick, a gold bracket to the ISR\'s first instruction: interrupt latency, the processor\'s fixed cost in cycles; the rose ISR block. Row 2 (step 2): the same IRQ while a grey block "another ISR still running: interrupts off" is in progress; the new ISR starts after it plus the latency; a longer bracket under it: system latency, the worst case. Step 3: "Keep interrupts short." in gold. Step 4: a strip: the processor saves as little as it can; the compiler saves the rest your handler needs, adding to the latency.',
    mo: ['Saving takes time.', 'Interrupt latency: IRQ to the first instruction.', 'System latency: the worst case.', 'Keep interrupts short.', 'The processor saves little; the compiler saves the rest.'],
    vo: "Saving takes time. {s1} From the request to your handler's first instruction is the interrupt latency: a fixed cost, given in the user manual as a number of cycles. {s2} That's the best case. If another handler is running with interrupts off, the new one waits. System latency is the worst case: interrupt latency, plus the longest time interrupts are ever off. {s3} So keep interrupts short. {s4} To keep latency low, the processor saves as little as it can. The compiler saves the rest your handler needs, and that adds to it.",
    why: 'Two kinds of latency, and the rule that follows from them.',
    svg: () => {
      const Y1 = 190, Y2 = 340, x0 = 80, x1 = 920, ev = 200;
      const axis = y => line(x0, y, x1, y, 'a', { sw: 2 }) + t(x1, y + 22, 'time', { a: 'end', s: 13, c: 'a', it: 1 });
      const irq = y => line(ev, y - 34, ev, y + 6, 'rd', { sw: 3 }) + t(ev, y - 40, 'IRQ', { a: 'middle', s: 14, m: 1, c: 'rd', w: 700 });
      return hd('Two latencies') +
        frag(1, axis(Y1) + irq(Y1) + box(340, Y1 - 30, 200, 30, 'rd', { fo: 0.25, rx: 4, l: 'your ISR', ls: 14, lc: 'i' }) +
          hbr(ev, 340, Y1 + 16, 'a', '', { below: 1 }) + t(270, Y1 + 46, 'interrupt latency', { a: 'middle', s: 15, c: 'a', w: 700 }) +
          t(560, Y1 - 34, "the processor's fixed cost, in cycles", { s: 15, c: 'p' }) + t(560, Y1 - 12, '(the user manual gives the number)', { s: 14, c: 'd' })) +
        frag(2, axis(Y2) + box(110, Y2 - 30, 470, 30, 'd', { fo: 0.18, rx: 4, l: 'another ISR still running: interrupts off', ls: 14, lc: 'p' }) + irq(Y2) +
          box(720, Y2 - 30, 180, 30, 'rd', { fo: 0.25, rx: 4, l: 'your ISR', ls: 14, lc: 'i' }) + hbr(580, 720, Y2 - 40, 'a', 'latency', { s: 13 }) +
          hbr(ev, 720, Y2 + 16, 'a', '', { below: 1 }) + t(460, Y2 + 46, 'system latency: the worst case', { a: 'middle', s: 15, c: 'a', w: 700 }) +
          cap(460, Y2 + 68, 'interrupt latency + the longest time interrupts are off', { a: 'middle', s: 14 })) +
        frag(3, t(500, 456, 'Keep interrupts short.', { a: 'middle', s: 26, w: 800, c: 'a' })) +
        frag(4, banner('The processor saves as little as it can; the compiler saves the rest your handler needs, and that adds latency.', { y: 490, c: 's', label: 'Saving', tx: 110 }));
    } });

  const BAR = { x: 60, y: 122, w: 880, h: 34 };
  const CH = ['5 %', '25 %', '50 %', '75 %'];
  add({ s: 4, ti: 'What it costs', b: '10.5',
    tech: 'Top: a gold cycle bar, one second of a 30 MHz processor = 30,000,000 cycles. Step 1: thin rose slivers spread along it (44,100 a second, 10 cycles each); a small rose slice under it: 441,000 cycles = 1.47 %: just getting in. Step 2: one interrupt\'s full cost as a stacked bar: rose 10 entry + blue 5 calls × 10 + blue 275 work = 335 cycles. Step 3: the question and four choice pills (5 % · 25 % · 50 % · 75 %). Step 4: the ring. Step 5: 44,100 × 335 = 14,773,500 of 30,000,000 = 49.2 %; the top bar fills 49 % rose; the 50 % pill turns green; a gold side note: for 335 cycles (11.17 µs) at a time, no other interrupt can start.',
    mo: ['One second of a 30 MHz processor.', '1.47 %: just getting in.', 'One interrupt: 335 cycles.', 'Question: what share goes to the interrupt?', 'Pause: the ring counts down.', 'About half: 49 %.'],
    vo: "Put numbers on it. A 30 MHz processor runs thirty million cycles a second. {s1} It's handling audio: 44,100 interrupts a second, at 10 cycles just to get in. That's 1.47 percent, before your handler does anything. {s2} Now the handler: five short function calls at 10 cycles each, and 275 cycles of work. 335 cycles per interrupt. {s3} 44,100 of those a second. What share of the processor goes to the interrupt? Five, twenty-five, fifty, or seventy-five percent? {s4} <gap 4> {s5} About half. 44,100 times 335 is nearly 14.8 million cycles, out of thirty million: 49 percent. And for 335 cycles at a time, about eleven microseconds, no other interrupt can start. Short handlers, few function calls.",
    why: 'Pause beat 1: latency turned into a share of the processor.',
    svg: () => {
      let sl = '';
      for (let k = 0; k < 90; k++) sl += line(BAR.x + 6 + k * (BAR.w - 12) / 89, BAR.y + 2, BAR.x + 6 + k * (BAR.w - 12) / 89, BAR.y + BAR.h - 2, 'rd', { sw: 1, op: 0.8 });
      const SY_ = 238, px = 1.6, bx = 140;
      const seg = (x, w, c, l1, ly) => box(x, SY_, w, 34, c, { fo: 0.35, rx: 3, sw: 1.5 }) + t(x + w / 2, ly, l1, { a: 'middle', s: 14, c: c === 'rd' ? 'rd' : 'ex', w: 600 });
      const pills = (win) => CH.map((c, k) => pill(560 + k * 98, 372, c, win && k === 2 ? 'g' : 'a', { s: 15, w: 84, m: 1 })).join('');
      return hd('What it costs') +
        t(BAR.x, BAR.y - 12, 'one second of a 30 MHz processor: 30,000,000 cycles', { s: 15, c: 'a' }) + box(BAR.x, BAR.y, BAR.w, BAR.h, 'a', { fo: 0.1, rx: 4 }) +
        frag(1, sl + box(BAR.x, BAR.y + 44, 13, 18, 'rd', { fo: 0.8, rx: 2, sw: 1 }) +
          t(BAR.x + 22, BAR.y + 59, '44,100 × 10 = 441,000 cycles = 1.47 %: just getting in', { s: 15, m: 1, c: 'rd', w: 600 })) +
        frag(2, t(40, SY_ + 23, 'one interrupt', { s: 15, w: 700 }) +
          seg(bx, 10 * px * 2, 'rd', '10 entry', SY_ + 54) + seg(bx + 32, 50 * px, 'ex', '5 calls × 10', SY_ - 8) + seg(bx + 32 + 80, 275 * px, 'ex', '275 cycles of work', SY_ - 8) +
          t(bx + 32 + 80 + 440 + 14, SY_ + 23, '= 335 cycles', { s: 18, m: 1, c: 'a', w: 700 })) +
        frag(3, t(40, 340, '30 MHz. 44,100 interrupts a second. 335 cycles each.', { s: 17 }) +
          t(40, 394, 'What share of the processor', { s: 19, w: 700 }) + t(40, 418, 'goes to the interrupt?', { s: 19, w: 700 }) + pills(false)) + ringAt(4) +
        frag(5, box(BAR.x, BAR.y, BAR.w * 0.4925, BAR.h, 'rd', { fo: 0.55, rx: 4, sw: 0 }) + tv(BAR.x + BAR.w * 0.4925 + 10, BAR.y + 24, '49 %', { s: 17, c: 'rd', w: 60 }) +
          pills(true) + t(40, 468, '44,100 × 335 = 14,773,500 of 30,000,000 cycles = 49.2 %', { s: 17, m: 1, c: 'a', w: 700 }) +
          t(40, 498, 'About half the processor is in the interrupt; about half is left.', { s: 17, w: 700, c: 'g' }) +
          t(40, 528, 'And for 335 cycles (11.17 µs) at a time, no other interrupt can start.', { s: 15, c: 'a' }));
    } });

  /* ================= S5 · The vector table ================= */
  const VT_N = [['timer', 'TimerISR'], ['button', 'ButtonISR'], ['UART', 'UartISR'], ['ADC', 'AdcISR'], ['fault', 'FaultISR'], ['…', '…']];
  add({ s: 5, ti: 'An array of function pointers', b: '10.6',
    tech: 'Top: the refresher line void (*handler)(void) = FeedTheChicken; with a teal arrow to a blue FeedTheChicken box. Step 1: it multiplies into a column of rose rows (timer, button, UART, ADC, fault, …), each a pointer with a teal arrow to its own small blue handler card (illustrative names). Step 2: caption: the vector table: one function pointer per interrupt, at a fixed place in memory, often written in assembly.',
    mo: ['One function pointer.', 'A list of them, one per interrupt.', 'That is the vector table.'],
    vo: "Step three: look up the handler. Remember the function pointer. {s1} Make a list of them, one per interrupt, each pointing at its own handler. {s2} That's the interrupt vector table. It sits at a fixed place in memory, and the processor looks in it to find what to call. It's often written in assembly, but secretly it's an array of function pointers. You already know this data structure.",
    why: 'Connects the vector table to something the viewer already knows.',
    svg: () => {
      const Y0 = 160, RH = 46;
      return hd('Step 3: look up the handler') +
        cc(40, 76, ['void (*handler)(void) = FeedTheChicken;'], { s: 15, gut: 'i' }) + arr(cc.cx(40, 39, 15) + 6, 94, 600, 94, 'pf', { sw: 2.2 }) + mod(606, 74, 150, 40, 'FeedTheChicken', { c: 'app', ls: 14 }) +
        frag(1, t(60, Y0 - 10, 'vector table', { s: 14, c: 'rd', w: 700 }) +
          VT_N.map(([n, h], i) => box(60, Y0 + i * RH, 300, RH - 6, 'rd', { fo: 0.1, rx: 5 }) + t(76, Y0 + i * RH + 26, n, { s: 15, c: 'p', w: 600 }) +
            t(240, Y0 + i * RH + 26, 'void (*)(void)', { s: 13, m: 1, c: 'pf' }) +
            (h !== '…' ? arr(364, Y0 + i * RH + 20, 600, Y0 + i * RH + 20, 'pf', { sw: 1.8, h: 9 }) + mod(606, Y0 + i * RH + 2, 150, 34, h, { c: 'app', ls: 14 }) : '')).join('') +
          cap(606, Y0 + 6 * RH + 18, 'illustrative names', { s: 13, it: 1 })) +
        frag(2, box(780, 180, 180, 210, 'rd', { fo: 0.06 }) + t(796, 212, 'the vector table:', { s: 15, w: 700, c: 'rd' }) +
          t(796, 238, 'one function', { s: 15 }) + t(796, 258, 'pointer per', { s: 15 }) + t(796, 278, 'interrupt', { s: 15 }) +
          t(796, 316, 'at a fixed place', { s: 14, c: 'p' }) + t(796, 334, 'in memory', { s: 14, c: 'p' }) + t(796, 364, 'often in assembly', { s: 14, c: 'd' }));
    } });

  add({ s: 5, ti: 'Placeholders', b: '10.6',
    tech: 'Left: the rose table column; step 1: every row\'s teal arrow points at one grey card, void Default_Handler(void) { while (1); }. Step 2, right top: lane "while debugging": the loop spins with a red ✗ halo, "you\'ll notice". Step 3, right bottom: lane "shipped": the card becomes return;, a small gold slowdown tick, "still a bug, but no reboot".',
    mo: ['Who fills the table in?', 'The startup code: placeholder handlers.', 'Debugging: an infinite loop you will notice.', 'Shipped: return, a slowdown, no reboot.'],
    vo: "Who fills the table in? {s1} The startup code, with placeholder handlers. Every entry you haven't claimed points at the same default. {s2} While debugging, make that default an infinite loop. An unhandled interrupt stops the system dead, and you'll notice. {s3} In a shipped product, a frozen device is worse. You might let unhandled interrupts simply return instead. It's still a bug, but the customer sees a slight slowdown, not a reboot.",
    why: 'What an unhandled interrupt does, and why the answer changes when you ship.',
    svg: () => {
      const Y0 = 110, RH = 52, DX = 330, DY = 230;
      return hd('Placeholders') + t(40, Y0 - 10, 'vector table', { s: 14, c: 'rd', w: 700 }) +
        [0, 1, 2, 3, 4, 5].map(i => box(40, Y0 + i * RH, 160, RH - 8, 'rd', { fo: 0.1, rx: 5, l: 'entry', ls: 14, lc: 'd' })).join('') +
        frag(1, [0, 1, 2, 3, 4, 5].map(i => arr(204, Y0 + i * RH + 22, DX - 6, DY + 40, 'pf', { sw: 1.6, h: 8 })).join('') +
          code(DX, DY, ['void Default_Handler(void) {', '    while (1);', '}'], 'p', { s: 14, title: 'the startup code’s placeholder' })) +
        frag(2, line(640, 96, 640, 520, 'k', { sw: 1.5 }) + t(670, 120, 'while debugging', { s: 18, w: 700 }) +
          loopIc(720, 196, 34, { c: 'r', l: '' }) + C_(720, 196, 48, 'r', 0.05, { sw: 1.5 }) + cross(720, 204, 'r', 22) +
          t(790, 190, 'stops dead:', { s: 16, c: 'r', w: 700 }) + t(790, 212, "you'll notice", { s: 16 })) +
        frag(3, t(670, 320, 'shipped', { s: 18, w: 700 }) + code(670, 336, ['void Default_Handler(void) {', '    return;', '}'], 'p', { s: 13 }) +
          line(670, 456, 940, 456, 'a', { sw: 2 }) + box(800, 446, 26, 20, 'a', { fo: 0.5, rx: 3, sw: 1 }) + t(670, 488, 'a slight slowdown, no reboot', { s: 15, c: 'a' }) +
          t(670, 512, 'still a bug', { s: 15, c: 'd' }));
    } });

  const AT91 = ['interrupt void Timer1ISR(){', '…', '}', 'void FoodTimerInit(){', '…', '// Set TC1 IRQ handler address in the IVT', '// Source Vector Register, slot AT91C_ID_TC1',
    'AT91C_BASE_AIC->AIC_SVR[AT91C_ID_TC1] =', '    (unsigned long)Timer1ISR;', '…', '}'];
  add({ s: 5, ti: 'Two ways in', b: '10.6',
    tech: 'Top band, step 1: the STM32 way: void TIM2_IRQHandler(void) { … } and a teal linker box; step 2: an arrow drops its address into the TIM2_IRQHandler row of a small rose table: "same name: the tools wire it up". Bottom, step 3: the manual way: the AT91SAM7S code card (rose gutter on the ISR, lilac on the register write; comment "(12)" dropped). Step 4: the (unsigned long)Timer1ISR value flies into one slot of a lilac AIC_SVR[ ] array; caption: before the interrupt is enabled.',
    mo: ['How does your handler get into the table?', 'Match the name…', '…and the linker puts it in.', 'Or write the address yourself.', 'Before the interrupt is enabled.'],
    vo: "How does your handler get into the table? {s1} On the STM32, with the vendor's HAL, you name your function to match the table's entry: TIM2 IRQ Handler. {s2} The linker puts its address in that slot. Same name, and the tools wire it up. {s3} On other processors, you write the address in yourself. Here, one line puts the timer handler's address into the interrupt controller's Source Vector Register array, in the slot for timer channel one. {s4} Do it when you initialize the interrupt, before you enable it.",
    why: 'The two ways an ISR gets into the table.',
    svg: () => {
      const CY = 252, TX = 640, TY = 96;
      return hd('Two ways in') +
        frag(1, t(40, 100, 'match the name', { s: 16, w: 700, c: 'pf' }) + cc(40, 112, ['void TIM2_IRQHandler(void) { … }'], { s: 15, gut: 's' }) +
          arr(374, 133, 424, 133, 'd') + mod(430, 112, 110, 42, 'linker', { c: 'if', ls: 16 })) +
        frag(2, [['…', 0], ['TIM2_IRQHandler', 1], ['TIM3_IRQHandler', 0]].map(([n, on], i) => box(TX, TY + 8 + i * 36, 280, 32, 'rd', { fo: on ? 0.3 : 0.06, rx: 4, sw: on ? 2.4 : 1.4, l: n, ls: 14, lm: 1, lc: on ? 'i' : 'd' })).join('') +
          arr(544, 133, TX - 4, TY + 58, 'pf', { sw: 2.2 }) + t(TX, TY + 128, 'same name: the tools wire it up', { s: 15, c: 'pf' })) +
        line(40, 235, 960, 235, 'k', { sw: 1 }) +
        frag(3, t(40, CY + 4, 'or write the address yourself', { s: 16, w: 700, c: 'sp' }) +
          cc(40, CY + 16, AT91, { s: 14, gut: 'sss    rr  ' })) +
        frag(4, t(560, 360, 'AIC_SVR[ ]', { s: 16, m: 1, c: 'sp', w: 700 }) + t(560, 380, 'Source Vector Registers', { s: 13, c: 'd' }) +
          [0, 1, 2, 3, 4, 5].map(k => box(560 + k * 60, 396, 54, 40, 'sp', { fo: k === 2 ? 0.45 : 0.08, rx: 4, sw: k === 2 ? 2.6 : 1.4, l: k === 2 ? '&ISR' : '', ls: 13, lm: 1, lc: 'i' })).join('') +
          arr(446, cc.ly(CY + 16, 8, 14), 704, 440, 'sp', { sw: 2, dash: 1 }) + t(707, 458, 'slot AT91C_ID_TC1', { a: 'middle', s: 13, m: 1, c: 'sp' }) +
          box(560, 478, 360, 40, 'a', { fo: 0.08, l: 'before the interrupt is enabled', ls: 16, lc: 'a' }));
    } });

  const VEC = ['__attribute__ ((section(".isr_vector")))', 'void (* const g_pfnVectors[])(void) = {', '  // Core Level - CM3',
    '  (void (*)(void))&_estack, // The initial stack pointer', '  Reset_Handler,     // This is the very beginning of running', '  NMI_Handler,       // Nonmaskable fault handler', '  …',
    '  TIM2_IRQHandler,   // TIM2 global interrupt', '  TIM3_IRQHandler,', '  TIM4_IRQHandler,', '  …', '}'];
  const VY = 80;
  const VW = cc.size(VEC, 15).w, VTX = 40 + VW + 22;
  const vtag = (i, s, c) => line(40 + VW + 4, cc.ly(VY, i, 15), VTX - 6, cc.ly(VY, i, 15), c, { sw: 1.5, dash: 1 }) + t(VTX, cc.ly(VY, i, 15) + 5, s, { s: 13, c, w: 600 });
  add({ s: 5, ti: 'The table in startup code', b: '10.6',
    tech: 'The STM32 startup listing on a code card, built in five steps (the comment numbers 28/29/30 dropped; &_estack shown with its cast). One-line tags on the right, joined by dashed leaders: line 0 → section .isr_vector, placed where the manual says (0x00000000); line 1 → an array of constant function pointers; line 3 → initial stack pointer: an address, not a function (lilac); line 4 → reset vector: runs at power-on and every reset; lines 7–9 → peripheral interrupts. Step 6: a strip at the foot: even reset is an interrupt: power up → read entry 1 → jump there.',
    mo: ['The startup code builds the table.', 'A special section, placed by the linker.', 'An array of function pointers.', 'Entry 0: the initial stack pointer.', 'Entry 1: the reset vector.', 'Faults, then peripherals.', 'Even reset is an interrupt.'],
    vo: "Here's the table in the STM32's startup code. {s1} The attribute puts this array in a special section, ISR vector, which the linker script places where the manual says the table must be: address zero. {s2} The array holds constant function pointers. {s3} The first entry is the odd one out: the initial stack pointer. An address, not a function, so real code casts it. {s4} Next, the reset vector: the code that runs at power-on and after every reset. {s5} Then the other faults, and further down, the peripherals. {s6} So even reset is an interrupt. The processor powers up, reads entry one, and jumps there.",
    why: 'The real table, read line by line.',
    svg: () => {
      const L = VEC.map((l, i) => i === 0 ? l : i === 1 ? '+2' + l : i === 2 || i === 3 ? '+3' + l : i === 4 ? '+4' + l : i === 11 ? '+2' + l : '+5' + l);
      return hd('The table in startup code') +
        frag(1, cc(40, VY, L, { s: 15, gut: 'rrssssssssss' }) + vtag(0, '.isr_vector → 0x00000000', 'sp') +
          cap(40, VY + cc.size(VEC, 15).h + 26, 'The linker script places the .isr_vector section where the user manual says the table must be.', { s: 14 })) +
        frag(2, vtag(1, 'constant function pointers', 'pf')) +
        frag(3, vtag(3, 'an address, not a function', 'sp') + t(VTX, cc.ly(VY, 3, 15) + 5 - 17, 'initial stack pointer:', { s: 13, c: 'sp', w: 600 })) +
        frag(4, vtag(4, 'reset vector: runs at power-on', 'rd') + t(VTX, cc.ly(VY, 4, 15) + 5 + 17, 'and after every reset', { s: 13, c: 'rd', w: 600 })) +
        frag(5, vbr(VTX - 4, cc.ly(VY, 7, 15) - 10, cc.ly(VY, 9, 15) + 10, 'rd', 'peripheral\ninterrupts')) +
        frag(6, box(40, 446, 920, 70, 'rd', { fo: 0.07 }) + t(60, 476, 'Even reset is an interrupt.', { s: 20, w: 800, c: 'rd' }) +
          t(60, 502, 'The processor powers up, reads entry 1 of the table, and jumps there.', { s: 16 }));
    } });

  const CS = [['0x00', 'initial stack pointer', '0'], ['0x04', 'Reset_Handler', '1'], ['0x08', 'NMI_Handler', '2'], ['…', '…', '…'],
    ['0x50', 'Timer3_IRQHandler', '20'], ['0x54', 'UART0_IRQHandler', '21'], ['…', '…', '…']];
  const CSY = 106, CSH = 42, CSX = 150, CSW = 290;
  const csRow = (i, o = {}) => {
    const y = CSY + i * CSH, [a, n, k] = CS[i];
    return (o.lit ? opq(CSX + 2, y + 2, CSW - 4, CSH - 4, 4) + box(CSX + 2, y + 2, CSW - 4, CSH - 4, o.c || 'rd', { fo: 0.3, rx: 4, sw: 2.4 }) : '') +
      (i && !o.lit ? line(CSX + 8, y, CSX + CSW - 8, y, 'k', { sw: 1 }) : '') +
      t(CSX - 12, y + 27, a, { a: 'end', s: 16, m: 1, c: 'sp', w: o.lit ? 700 : 500 }) + t(CSX + 16, y + 27, n, { s: 15, m: 1, c: o.lit ? 'i' : 'p', w: 600 }) +
      t(CSX + CSW + 18, y + 27, k, { s: 16, m: 1, c: 'rd', w: 700 });
  };
  add({ s: 5, ti: 'The lookup', b: '10.6',
    tech: 'Left: a slate code-space column from address 0x00: addresses on the left (lilac mono), names inside, entry numbers on the right (rose); rows 0x00 initial stack pointer 0, 0x04 Reset_Handler 1, 0x08 NMI_Handler 2, …, 0x50 Timer3_IRQHandler 20, 0x54 UART0_IRQHandler 21, …; brackets: exceptions (top), peripheral interrupts (below); caption: each entry is one 32-bit address, 4 bytes. Step 1: a rose token "IRQ 20" arrives. Step 2: a lilac calculation 20 × 4 = 80 = 0x50. Step 3: the 0x50 row lights, a rose arrow jumps to "Timer3_IRQHandler runs". Step 4: the question: interrupt number 21 arrives; which address? Step 5: the ring. Step 6: 21 × 4 = 84 = 0x54; the 0x54 row lights, UART0_IRQHandler.',
    mo: ['The table in code space, 4 bytes an entry.', 'An interrupt arrives as a number: 20.', '20 × 4 = 80 = 0x50.', 'Read entry 20 and jump.', 'Question: interrupt 21, which address?', 'Pause: the ring counts down.', '21 × 4 = 84 = 0x54: UART0_IRQHandler.'],
    vo: "How does the processor find the right entry? Here's the table in code space, from address zero. Each entry is one 32-bit address, four bytes. Exceptions first, then the peripherals. {s1} An interrupt arrives as just a number. Timer three's is twenty. {s2} Twenty entries of four bytes is eighty bytes in: 0x50. {s3} The processor reads that entry, and jumps to the timer three handler. Multiply, and read. {s4} Your turn. Interrupt twenty-one arrives. Which address does the processor read? {s5} <gap 4> {s6} Twenty-one times four is eighty-four: 0x54. The UART zero handler.",
    why: 'Pause beat 2: the lookup is just multiplication.',
    svg: () => hd('The lookup') +
      t(CSX - 12, CSY - 12, 'address', { a: 'end', s: 13, c: 'd' }) + t(CSX + 16, CSY - 12, 'code space', { s: 13, c: 's', w: 700 }) + t(CSX + CSW + 18, CSY - 12, '#', { s: 13, c: 'rd', w: 700 }) +
      R_(CSX, CSY, CSW, CS.length * CSH, 's', 0.06, { rx: 6 }) + CS.map((_, i) => csRow(i)).join('') +
      vbr(CSX + CSW + 52, CSY + 4, CSY + 4 * CSH - 4, 'rd', 'exceptions') + vbr(CSX + CSW + 52, CSY + 4 * CSH + 4, CSY + 7 * CSH - 4, 'rd', 'peripheral\ninterrupts') +
      cap(40, CSY + 7 * CSH + 34, 'each entry: one 32-bit address, 4 bytes · entry n is at n × 4', { s: 15 }) +
      frag(1, pill(640, 104, 'IRQ 20', 'rd', { s: 16, m: 1 }) + arr(636, 119, 600, 119, 'rd', { sw: 2 })) +
      frag(2, t(640, 180, '20 × 4 = 80 = 0x50', { s: 22, m: 1, c: 'sp', w: 700 })) +
      frag(3, csRow(4, { lit: 1 }) + arr(484, CSY + 4 * CSH + 14, 636, 224, 'rd', { sw: 2.5 }) + box(640, 206, 270, 36, 'rd', { fo: 0.14, rx: 6, l: 'Timer3_IRQHandler runs', ls: 15, lc: 'rd' })) +
      frag(4, box(620, 290, 330, 92, 'a', { fo: 0.06 }) + t(640, 322, 'Interrupt number 21 arrives.', { s: 18, w: 700 }) + t(640, 350, 'Which address does the', { s: 18, w: 700 }) + t(640, 372, 'processor read?', { s: 18, w: 700 })) +
      ringAt(5) +
      frag(6, csRow(5, { lit: 1, c: 'g' }) + t(640, 430, '21 × 4 = 84 = 0x54', { s: 22, m: 1, c: 'sp', w: 700 }) + check(650, 468, 'g', 22) + t(668, 468, 'UART0_IRQHandler', { s: 17, m: 1, c: 'g', w: 700 })) });

  /* ================= S6 · Call the ISR ================= */
  add({ s: 6, ti: 'Three rules for a handler', b: '10.7',
    tech: 'Three rose-edged cards built one per step. Short: a gold latency bar that grows with each line added (three bars). Few function calls: a call that opens a trapdoor to more calls (nested boxes), "hidden depth". Nothing non-reentrant: printf and malloc in red pills with ✗. Step 4: a blue strip: reentrant = safe to call again while it is already running.',
    mo: ['Step 4: call the handler.', 'Short.', 'Few function calls.', 'Nothing non-reentrant.', 'Reentrant: safe to call again while running.'],
    vo: "Step four: call the handler. Three rules. {s1} Keep it short. Every line can be time when no other interrupt runs. {s2} Avoid function calls. Each costs cycles, and each can hide more calls beneath it. {s3} And never call a function that isn't reentrant, like printf or malloc. {s4} Reentrant means safe to call again while it's already running. That third rule needs a picture.",
    why: 'The rules for writing an ISR, before the example that shows why.',
    svg: () => {
      const X = [40, 357, 674], Y = 100, W = 286, H = 300;
      const head = (i, s) => box(X[i], Y, W, H, 'rd', { fo: 0.05 }) + t(X[i] + 20, Y + 38, s, { s: 21, w: 800, c: 'rd' });
      return hd('Step 4: call the handler') +
        frag(1, head(0, 'Short') + [0, 1, 2].map(k => line(X[0] + 22, Y + 74 + k * 18, X[0] + 140, Y + 74 + k * 18, 'd', { sw: 4 })).join('') +
          [1, 2, 3].map(k => box(X[0] + 22, Y + 140 + (k - 1) * 34, 60 * k + 20, 22, 'a', { fo: 0.4, rx: 3, sw: 1 })).join('') +
          t(X[0] + 22, Y + 262, 'more lines, more latency', { s: 15, c: 'a' })) +
        frag(2, head(1, 'Few function calls') + box(X[1] + 22, Y + 70, 240, 150, 'ex', { fo: 0.06, rx: 6 }) + t(X[1] + 34, Y + 92, 'Helper()', { s: 14, m: 1, c: 'ex' }) +
          box(X[1] + 42, Y + 104, 200, 100, 'ex', { fo: 0.08, rx: 6, dash: 1 }) + t(X[1] + 54, Y + 126, 'Inner()', { s: 14, m: 1, c: 'ex' }) +
          box(X[1] + 62, Y + 138, 160, 52, 'ex', { fo: 0.1, rx: 6, dash: 1 }) + t(X[1] + 74, Y + 160, 'Deeper() …', { s: 14, m: 1, c: 'ex' }) +
          t(X[1] + 22, Y + 262, 'hidden depth, hidden cost', { s: 15, c: 'p' })) +
        frag(3, head(2, 'Nothing non-reentrant') + pill(X[2] + 30, Y + 90, 'printf', 'r', { s: 16, m: 1 }) + cross(X[2] + 150, Y + 112, 'r', 24) +
          pill(X[2] + 30, Y + 150, 'malloc', 'r', { s: 16, m: 1 }) + cross(X[2] + 150, Y + 172, 'r', 24) +
          t(X[2] + 22, Y + 262, 'unsafe to call twice at once', { s: 15, c: 'p' })) +
        frag(4, box(40, 430, 920, 64, 'ex', { fo: 0.08 }) + t(500, 470, 'Reentrant: safe to call again while it is already running.', { a: 'middle', s: 20, w: 700, c: 'ex' }));
    } });

  const SWAP = ['int t;', 'void swap(int* x, int* y) {', '  t = *x;', '  *x = *y;', '  // hardware interrupt might invoke isr() here while', '  // the function has been called from main …', '  *y = t;', '}',
    'void isr(void) {', '  int x=1, y=2;', '  swap(&x, &y);', '}'];
  const SWY = 178;
  add({ s: 6, ti: 'Not safe to interrupt', b: '10.7',
    tech: 'Top left: the main code card int a = 5, b = 7; swap(&a, &b); (added caller). Below: the swap card (blue gutter on swap, rose on isr; isr corrected to isr(void)), the global t drawn as a lilac cell on the right. Value cells: t (lilac), a and b (blue). Step 1: the marked comment line glows rose: an interrupt can land here. Step 2: the trace runs main\'s swap to the mark: t = 5, a = 7; freeze. Step 3: the question. Step 4: the ring. Step 5: the ISR\'s swap: t flips 5 → 1; its x, y become 2, 1 (green ✓). Step 6: back in main, *y = t → b = 1; final a = 7, b = 1 with a red ✗ and a ghost "expected b = 5".',
    mo: ['A swap with a global temporary; main swaps 5 and 7.', 'An interrupt can land here.', 'Main’s swap so far: t = 5, a = 7.', 'Question: what are a and b?', 'Pause: the ring counts down.', 'The ISR’s swap: t = 1; its own result is right.', 'Main finishes: a = 7, b = 1. Wrong.'],
    vo: "Here's an everyday swap, using a global temporary, t. A handler calls swap on its own two variables. And main calls swap on a and b: five and seven. {s1} Suppose an interrupt lands right here, in the middle of main's swap. {s2} So far, t is five, and a is seven. Then it freezes. {s3} The handler swaps its own one and two. When main's swap finishes, what are a and b? {s4} <gap 4> {s5} The handler's swap sets t to one, and its own result is right. {s6} Back in main, the last line writes t into b. But t is now one. So a is seven, and b is one, not five. Nothing crashed. One number is wrong, and only when the interrupt lands in exactly that spot. That's why interrupt bugs are hard to find.",
    why: 'Pause beat 3: reentrancy, as a wrong answer you can trace.',
    svg: () => {
      const VX = 590;
      return hd('Not safe to interrupt') +
        cc(40, 88, ['int a = 5, b = 7;', 'swap(&a, &b);'], { s: 15, gut: 'aa', title: 'main code' }) +
        cc(40, SWY, SWAP, { s: 14, gut: ' aaaaaaassss' }) +
        t(VX, 108, 't · global', { s: 14, m: 1, c: 'sp', w: 700 }) + cellV(VX, 116, '–', 'sp') +
        t(VX + 150, 108, 'a', { s: 14, m: 1, c: 'ex', w: 700 }) + t(VX + 216, 108, 'b', { s: 14, m: 1, c: 'ex', w: 700 }) + t(VX + 232, 108, '· main', { s: 13, c: 'ex' }) +
        cellV(VX + 150, 116, 5, 'ex') + cellV(VX + 216, 116, 7, 'ex') +
        frag(1, cc(40, SWY, SWAP, { s: 14, only: 'hl', hl: [4, 5], hc: 'rd' }) + t(VX - 40, cc.ly(SWY, 4, 14) + 5, '← an interrupt can land here', { s: 14, c: 'rd', w: 700 })) +
        frag(2, cc(40, SWY, SWAP, { s: 14, only: 'hl', hl: [2, 3], hc: 'ex' }) + cellV(VX, 116, 5, 'sp') + cellV(VX + 150, 116, 7, 'ex') + t(VX, 186, 'main’s swap so far: t = 5, a = 7', { s: 14, m: 1, c: 'ex' })) +
        frag(3, box(VX - 40, 298, 410, 96, 'a', { fo: 0.06 }) + t(VX - 24, 324, 'The interrupt fires here; the ISR', { s: 16, w: 700 }) +
          t(VX - 24, 346, 'swaps its own 1 and 2.', { s: 16, w: 700 }) + t(VX - 24, 376, "What are a and b when main's swap finishes?", { s: 15, c: 'a' })) +
        ringAt(4) +
        frag(5, cellV(VX, 116, 1, 'rd') + t(VX, 216, 'ISR’s swap: t = 1, x = 2, y = 1', { s: 14, m: 1, c: 'rd' }) + check(VX + 300, 216, 'g', 18)) +
        frag(6, cc(40, SWY, SWAP, { s: 14, only: 'hl', hl: [6], hc: 'r' }) + cellV(VX + 216, 116, 1, 'r') + cross(VX + 290, 144, 'r', 24) +
          t(VX - 40, 430, 'a = 7, b = 1', { s: 22, m: 1, c: 'r', w: 800 }) + t(VX + 150, 430, '(expected b = 5)', { s: 15, m: 1, c: 'd' }) +
          t(VX - 40, 462, 'Nothing crashed. One number is just wrong,', { s: 15 }) + t(VX - 40, 482, 'and only when the interrupt lands right there.', { s: 15 }));
    } });

  add({ s: 6, ti: 'What isn’t reentrant', b: '10.7',
    tech: 'Left, step 1: three red-marked rows: uses a static or global variable (unprotected); many C++ objects (private data); malloc / new, printf, any I/O or file function. Step 2: a slate note: the saved context is a bare minimum, not a clean slate. Step 3, right: a lilac global cell between a rose ISR box and a blue main box, arrows both ways: a global or two is how the ISR tells the main code; protect it. Step 4: a red warning strip: count on interrupts to occur at the worst time.',
    mo: ['Which functions are not safe?', 'Globals, statics, C++ objects, malloc, printf.', 'The saved context is a bare minimum.', 'A global is also how an ISR talks to main.', 'Count on the worst time.'],
    vo: "So which functions aren't safe? {s1} Anything using a static or global variable without protection. Many C++ objects, with their private data. And library calls like malloc, new, printf, and any I/O. {s2} The saved context is a bare minimum, not a clean slate. {s3} Yet a global or two is exactly how a handler tells the main code something happened. Just protect what touches it. {s4} And count on interrupts to occur at the worst time.",
    why: 'Turns the swap example into a rule the viewer can apply.',
    svg: () => {
      const rows = [['uses a static or global variable', 'without protecting it'], ['many C++ objects', 'their private data'], ['malloc / new, printf', 'any I/O or file function']];
      return hd('What isn’t reentrant') +
        frag(1, rows.map(([a, b], i) => cross(60, 130 + i * 70, 'r', 24) + t(84, 122 + i * 70, a, { s: 18, w: 700 }) + t(84, 146 + i * 70, b, { s: 15, c: 'p' })).join('')) +
        frag(2, note(40, 346, 420, 64, 'The saved context is a bare minimum,\nnot a clean slate. Globals are shared.', 's', { s: 16 })) +
        frag(3, mod(560, 120, 160, 60, 'ISR', { c: 'isr' }) + mod(800, 120, 160, 60, 'main loop', { c: 'app' }) +
          box(670, 250, 180, 50, 'sp', { fo: 0.3, l: 'gFeedChicken', ls: 16, lm: 1, lc: 'i' }) +
          arr(640, 184, 700, 244, 'rd', { sw: 2.2 }) + arr(820, 244, 880, 184, 'ex', { sw: 2.2, dash: 1 }) +
          t(760, 332, 'a global or two: how a handler', { a: 'middle', s: 15 }) + t(760, 352, 'tells main something happened', { a: 'middle', s: 15 }) +
          t(760, 380, 'protect what it touches', { a: 'middle', s: 15, c: 'a', w: 700 })) +
        frag(4, banner('Count on interrupts to occur at the worst time.', { y: 452, c: 'r', label: 'Warning', tx: 130 }));
    } });

  const FEED = ['// global variable set by the interrupt handler, which is', '// cleared by normal code when event handled', 'volatile tBoolean gFeedChicken = FALSE;',
    '// disallow nesting of interrupts', 'void TIM2_IRQHandler(void){', '    __disable_irq();', '    gFeedChicken = TRUE;', "+3pf|    // acknowledge the timer's interrupt (see the manual)", '    __enable_irq();', '}'];
  const FY = 78;
  add({ s: 6, ti: 'The feed-the-chicken handler', b: '10.7',
    tech: 'The source\'s ISR on a code card (lines tidied: __disable_irq(); and gFeedChicken = TRUE; on separate lines; lilac gutter on the flag, rose on the handler). Right-hand notes joined to their lines. Step 1: volatile → changes outside the normal flow; read it fresh every time. Step 2: __disable_irq() / __enable_irq() → no nesting while we\'re in here. Step 3: the added teal comment line appears: acknowledge the timer\'s interrupt (see the manual) → otherwise it fires again as soon as the handler returns. Step 4, foot: the split of work: a rose ISR box sets a lilac flag; a grey pseudo-code main loop (if gFeedChicken: clear it, run the feeder) and a feeder icon on the loop\'s side.',
    mo: ['The handler sets one flag.', 'volatile: always re-read it.', 'Interrupts off and on: no nesting.', 'An acknowledge line it still needs.', 'The main loop does the feeding.'],
    vo: "Here's the feed-the-chicken handler, for timer two. It sets one flag. {s1} The flag is volatile, because it changes outside the normal flow, so the compiler reads it fresh every time. {s2} The handler turns interrupts off and back on, so nothing nests. {s3} And it still needs one line: many processors want the handler to acknowledge the timer's interrupt, or it fires again as soon as it returns. {s4} No debug message, no feeding in here. The main loop sees the flag, clears it, and runs the feeder. The interrupt says it's time. The main loop does the feeding.",
    why: 'A real handler that follows the rules, and the split of work it implies.',
    svg: () => {
      const NX = 600, ly = i => cc.ly(FY, i, 14);
      const lead = (i, c) => line(560, ly(i), NX - 8, ly(i), c, { sw: 1.5, dash: 1 });
      return hd('The feed-the-chicken handler') + cc(40, FY, FEED, { s: 14, gut: '  r ssssss' }) +
        frag(1, lead(2, 'sp') + t(NX, ly(2) - 4, 'volatile: changes outside the', { s: 14, c: 'sp', w: 700 }) + t(NX, ly(2) + 14, 'normal flow; read it fresh every time', { s: 14, c: 'p' })) +
        frag(2, lead(5, 'rd') + lead(8, 'rd') + line(NX - 8, ly(5), NX - 8, ly(8), 'rd', { sw: 1.5 }) +
          t(NX + 6, ly(6) + 4, 'interrupts off, then on:', { s: 14, c: 'rd', w: 700 }) + t(NX + 6, ly(6) + 22, "no nesting while we're in here", { s: 14, c: 'p' })) +
        frag(3, t(NX + 6, ly(8) + 34, 'acknowledge it, or it fires', { s: 14, c: 'pf', w: 700 }) + t(NX + 6, ly(8) + 52, 'again as soon as it returns', { s: 14, c: 'pf' })) +
        frag(4, line(40, 330, 960, 330, 'k', { sw: 1 }) + mod(40, 372, 200, 60, 'ISR', { c: 'isr', sub: 'set the flag, return' }) +
          arr(244, 402, 300, 402, 'rd', { sw: 2.2 }) + box(306, 380, 150, 44, 'sp', { fo: 0.3, l: 'gFeedChicken', ls: 15, lm: 1, lc: 'i' }) +
          arr(460, 402, 516, 402, 'ex', { sw: 2.2, dash: 1 }) +
          code(522, 352, ['if gFeedChicken:', '    clear it', '    run the feeder'], 'd', { s: 15, title: 'main loop (pseudo-code)', bc: 'ex' }) +
          feeder(880, 400) + t(880, 460, 'feeder', { a: 'middle', s: 13, c: 'd' }) +
          t(500, 524, "The interrupt says it's time. The main loop does the feeding.", { a: 'middle', s: 18, w: 700 }));
    } });

  /* ================= S7 · Acknowledge it ================= */
  const R8 = { n: 8 }, RX8 = 200;
  add({ s: 7, ti: 'Read, modify, write, interrupted', b: '10.8',
    tech: 'A line at the top: many processors need the ISR to acknowledge (clear) the interrupt, often by reading a status register. A lilac 8-bit register at 0x80 (bit 7 set). Step 1 read: a blue copy row val = 0x80 below it, arrow "read". Step 2 modify: bit 2 set in the copy: val | 0x04 = 0x84. Step 3: a rose ISR sets bit 0 in the real register: 0x81. Step 4 write: *(REGISTER_ADDRESS) = val; the register becomes 0x84; bit 0 blinks out red ✗: lost. Step 5: caption: illustration; must be atomic: one instruction.',
    mo: ['Acknowledging; a register at 0x80.', 'Read: a copy, 0x80.', 'Modify: 0x84 in the copy.', 'An ISR slips in: 0x81.', 'Write: 0x84. Bit 0 is lost.', 'Must be atomic.'],
    vo: "Acknowledging often means reading or writing a status register, and registers don't always act like variables. A line like memoryReg |= 0x01 hides three steps. {s1} Read: the value, 0x80, is copied into the processor. {s2} Modify: bit two is set in the copy: 0x84. {s3} Now an interrupt slips in, and its handler sets bit zero in the real register: 0x81. {s4} Write: the copy goes back, 0x84, and bit zero is lost. {s5} Three steps, two gaps. That's a race condition, so for registers that control interrupts, the change has to be atomic: one instruction.",
    why: 'Why acknowledging, and register writes in general, need care.',
    svg: () => {
      const Y1 = 190, Y2 = 330, W = reg.w(R8);
      return hd('Read, modify, write, interrupted') +
        t(40, 92, 'Step 4 again: many processors need the ISR to {pf|acknowledge} (clear) the interrupt,', { s: 16 }) + t(40, 114, 'often by reading a status register. Registers don’t always act like variables.', { s: 16 }) +
        reg(RX8, Y1, { ...R8, bits: 0x80, name: 'register' }) + tv(RX8 + W + 16, Y1 + 27, '= 0x80', { c: 'sp' }) +
        frag(1, arr(RX8 - 40, Y1 + 46, RX8 - 40, Y2 - 6, 'ex', { sw: 2.5 }) + t(RX8 - 52, (Y1 + Y2) / 2 + 22, 'read', { a: 'end', s: 16, c: 'ex', w: 700 }) +
          reg(RX8, Y2, { ...R8, bits: 0x80, name: 'val', c: 'ex', idx: false }) + tv(RX8 + W + 16, Y2 + 27, '= 0x80', { c: 'ex' })) +
        frag(2, reg(RX8, Y2, { ...R8, bits: 0x84, only: [2], hi: [2], c: 'ex' }) + tv(RX8 + W + 16, Y2 + 27, '= 0x84', { c: 'ex' }) + t(RX8, Y2 + 70, 'modify: val | 0x04', { s: 15, m: 1, c: 'ex' })) +
        frag(3, reg(RX8, Y1, { ...R8, bits: 0x81, only: [0], hi: { 0: 'rd' } }) + tv(RX8 + W + 16, Y1 + 27, '= 0x81', { c: 'rd' }) +
          t(RX8 + W + 140, Y1 + 18, 'an ISR sets bit 0', { s: 15, c: 'rd', w: 700 }) + t(RX8 + W + 140, Y1 + 38, '(illustration)', { s: 13, c: 'd', it: 1 })) +
        frag(4, arr(RX8 + W + 60, Y2 - 6, RX8 + W + 60, Y1 + 50, 'ex', { sw: 2.5 }) + t(RX8 + W + 74, (Y1 + Y2) / 2 + 16, 'write:', { s: 15, c: 'ex', w: 700 }) + t(RX8 + W + 74, (Y1 + Y2) / 2 + 38, '*(REGISTER_ADDRESS) = val;', { s: 14, m: 1, c: 'ex' }) +
          reg(RX8, Y1, { ...R8, bits: 0x84, only: [2, 0], hi: { 0: 'r' } }) + tv(RX8 + W + 16, Y1 + 27, '= 0x84', { c: 'sp' }) + cross(reg.cx(RX8, R8, 0), Y1 + 70, 'r', 22) +
          t(RX8 + W + 140, Y1 + 58, 'bit 0: lost', { s: 15, c: 'r', w: 700 })) +
        frag(5, box(40, 446, 920, 70, 'sp', { fo: 0.06 }) + t(60, 476, 'Three steps, two gaps an interrupt can fit in: a race condition.', { s: 18, w: 700 }) +
          t(60, 502, 'For registers that control interrupts, the change must be atomic: one instruction.', { s: 16, c: 'p' }));
    } });

  const R6 = { n: 8, cw: 36 }, IX = 160;
  add({ s: 7, ti: 'Set, clear, and read-to-clear', b: '10.8',
    tech: 'Left: three stacked lilac rows: SET, the functional register at 0x80, CLEAR. Step 1: 0x04 written to SET; bit 2 fills below: 0x84 (zero bits draw as no-ops). Step 2: 0x80 written to CLEAR; bit 7 empties: 0x04. Step 3: a grey caption: write-only? keep a shadow copy in RAM and write it whole. Step 4, right: a status register at 0000 0010; the code line status = *(STATUS_REG_ADDRESS); runs; a blue status = 0x02; the register drops to 0000 0000 (corrected from the source\'s 0000 0010 = 0x00); caption: reading it is the acknowledgement.',
    mo: ['Indirect registers: SET, functional, CLEAR.', 'Write 0x04 to SET: 0x84.', 'Write 0x80 to CLEAR: 0x04.', 'Write-only: keep a shadow copy.', 'Read-to-clear: reading is the acknowledgement.'],
    vo: "Hardware avoids the race with indirect registers: a set register, a clear register, and between them the functional register, holding 0x80. {s1} Write 0x04 to set: bit two sets below, 0x84. Zero bits do nothing. {s2} Write 0x80 to clear: bit seven clears, 0x04. One write, nothing to interrupt. {s3} If a register is write-only, keep a shadow copy in RAM and write it whole. {s4} And some registers clear when you read them. Reading this status register gives 0x02, and clears it. Reading it is the acknowledgement. Your manual says which registers do this.",
    why: 'The hardware answers to the race: set and clear registers, and read-to-clear.',
    svg: () => {
      const Ys = 120, Yf = 210, Yc = 300, W = reg.w(R6), vx = IX + W + 14;
      const SX_ = 600, SY_ = 160, R7 = { n: 8, cw: 34 };
      return hd('Set, clear, and read-to-clear') +
        reg(IX, Ys, { ...R6, bits: 0, name: 'SET', idx: false }) + reg(IX, Yf, { ...R6, bits: 0x80, name: 'functional', ns: 15 }) + reg(IX, Yc, { ...R6, bits: 0, name: 'CLEAR', idx: false }) +
        tv(vx, Yf + 26, '0x80', { c: 'sp', w: 80 }) +
        frag(1, reg(IX, Ys, { ...R6, bits: 0x04, only: [2], hi: [2] }) + t(vx, Ys + 26, '← 0x04', { s: 16, m: 1, c: 'a', w: 700 }) +
          arr(reg.cx(IX, R6, 2), Ys + 44, reg.cx(IX, R6, 2), Yf - 20, 'a', { sw: 2.2, h: 8 }) +
          reg(IX, Yf, { ...R6, bits: 0x84, only: [2], hi: [2] }) + tv(vx, Yf + 26, '0x84', { c: 'sp', w: 80 })) +
        frag(2, reg(IX, Yc, { ...R6, bits: 0x80, only: [7], hi: [7] }) + t(vx, Yc + 26, '← 0x80', { s: 16, m: 1, c: 'a', w: 700 }) +
          arr(reg.cx(IX, R6, 7), Yc - 4, reg.cx(IX, R6, 7), Yf + 44, 'a', { sw: 2.2, h: 8 }) +
          reg(IX, Yf, { ...R6, bits: 0x04, only: [7], hi: [7] }) + tv(vx, Yf + 26, '0x04', { c: 'sp', w: 80 }) +
          t(40, 384, 'One write, one instruction, nothing to interrupt.', { s: 17, w: 700, c: 'g' })) +
        frag(3, cap(40, 420, 'write-only register? keep a shadow copy in RAM,', { s: 15 }) + cap(40, 440, 'change it, and write the whole value', { s: 15 })) +
        frag(4, line(560, 96, 560, 470, 'k', { sw: 1.5 }) + t(SX_, 110, 'read-to-clear', { s: 18, w: 700, c: 'sp' }) +
          reg(SX_ + 30, SY_, { ...R7, bits: 0x02, name: 'status register', np: 'top', idx: false }) +
          cc(SX_, 230, ['status = *(STATUS_REG_ADDRESS);'], { s: 15, gut: 'r' }) +
          box(SX_, 300, 170, 40, 'ex', { fo: 0.16, l: 'status = 0x02', ls: 16, lm: 1, lc: 'i' }) +
          reg(SX_ + 30, 370, { ...R7, bits: 0, name: 'after the read: 0x00', np: 'top', idx: false }) +
          t(SX_, 450, 'Reading it is the acknowledgement.', { s: 16, w: 700 }) + cap(SX_, 472, 'Your manual says which registers do this.', { s: 14 }));
    } });

  const CAUSE = ['T1', 'T2', 'UART', 'SPI', 'ADC', 'GPIO', '…', '…'];
  const RC9 = { n: 8, cw: 46 };
  add({ s: 7, ti: 'One interrupt, many causes', b: '10.8',
    tech: 'Top half: a single rose line into a slate processor; beside it a lilac cause register, bits labelled T1, T2, UART, SPI, ADC, GPIO, …; T2 and ADC set. Step 1: a gold walker steps over the bits left to right with a speech tag: Timer 1, was it you? No. Timer 2? Step 2: both set bits light; "don\'t stop at the first hit; then: which first?". Step 3, bottom half: the larger processor: separate rose lines per peripheral; timer 3\'s status register with bit 0 lit; the code if (TIM3->SR & 0x1) { … } with its comment (counter updated). Step 4: tags: SPI: sent, received, error · GPIO: which pin in the bank?',
    mo: ['One interrupt line.', 'Ask each cause in turn.', 'Don’t stop at the first hit.', 'A second level: timer 3’s status register.', 'SPI and GPIO work the same way.'],
    vo: "One interrupt can have many causes. Some processors have only one interrupt, because the machinery costs silicon and power. {s1} The handler reads a cause register, bit by bit. Timer one, was it you? No. Timer two? {s2} Don't stop at the first hit. Two can be set at once, and you decide which to handle first. {s3} Bigger processors give each peripheral its own interrupt, but timer three may serve several purposes, so its handler checks timer three's status register. Bit zero flags a counter update. {s4} SPI is the same: sent, received, or error. GPIO may share one interrupt per bank of pins.",
    why: 'Acknowledging means finding every cause, not just the first.',
    svg: () => {
      const CX_ = 320, CY_ = 150, W = reg.w(RC9);
      return hd('One interrupt, many causes') +
        wire([[50, 170], [150, 170]], { c: 'rd' }) + arr(110, 170, 150, 170, 'rd') + t(50, 158, 'one IRQ', { s: 14, m: 1, c: 'rd', w: 700 }) +
        mod(154, 130, 120, 80, 'CPU', { c: 'hw' }) +
        reg(CX_, CY_, { ...RC9, bits: '01001000', name: '', lab: CAUSE, idx: false }) + t(CX_, CY_ - 12, 'cause register', { s: 14, c: 'sp', w: 700 }) +
        frag(1, arr(reg.cx(CX_, RC9, 7), CY_ + 88, reg.cx(CX_, RC9, 7), CY_ + 66, 'a', { sw: 2.5 }) + arr(reg.cx(CX_, RC9, 6), CY_ + 88, reg.cx(CX_, RC9, 6), CY_ + 66, 'a', { sw: 2.5 }) +
          note(CX_ + W + 20, CY_ - 10, 200, 80, 'Timer 1, was it you?\nNo. Timer 2?', 'a', { s: 15 })) +
        frag(2, reg(CX_, CY_, { ...RC9, bits: '01001000', only: [6, 3], hi: [6, 3] }) + t(CX_, CY_ + 112, "Don't stop at the first hit. Then: which one first?", { s: 16, w: 700, c: 'a' })) +
        line(40, 290, 960, 290, 'k', { sw: 1 }) +
        frag(3, t(40, 322, 'bigger processors: one interrupt per peripheral, then a second level', { s: 16, w: 700 }) +
          ['TIM2', 'TIM3', 'UART'].map((n, k) => wire([[50, 360 + k * 34], [140, 360 + k * 34]], { c: 'rd' }) + t(46, 356 + k * 34, n, { a: 'end', s: 13, m: 1, c: 'rd' })).join('') +
          mod(144, 344, 100, 100, 'CPU', { c: 'hw' }) + arr(248, 394, 290, 394, 'd') +
          reg(300, 374, { n: 8, cw: 30, bits: 1, hi: [0], name: '', idx: false }) + t(300, 362, 'TIM3->SR', { s: 14, m: 1, c: 'sp', w: 700 }) + t(reg.cx(300, { n: 8, cw: 30 }, 0), 434, 'bit 0', { a: 'middle', s: 13, c: 'a' }) +
          cc(600, 334, ['// interrupt occurs when', "// timer's counter is updated", 'if (TIM3->SR & 0x1) {', '  …', '}'], { s: 14, gut: '  rss' })) +
        frag(4, pill(300, 478, 'SPI: sent · received · error', 'rd', { s: 14 }) + pill(560, 478, 'GPIO: which pin in the bank?', 'rd', { s: 14 }));
    } });

  /* ================= S8 · Interrupts off ================= */
  const PRX = 340, PRY = 120;
  add({ s: 8, ti: 'The master switch', b: '10.9',
    tech: 'A slate processor with a rose master switch "all interrupts" (sw, on). Three rose IRQ lines arrive from the left; an NMI line from below. Right: a code card __disable_irq(); … __enable_irq(); with a gold pill "one instruction each". Step 1: the switch flips off; the IRQ lines stop short with small red bars. Step 2: the NMI line goes straight through: nonmaskable. Step 3, bottom: a blue pseudo-code block with a lilac shared variable and a rose bracket: critical section: interrupts off. Step 4: caption: all interrupts unless you have a reason; disabling just one has traps of its own (priority inversion).',
    mo: ['A master switch for all interrupts.', 'Off: one instruction, and IRQs bounce.', 'Except the NMI.', 'Critical sections.', 'Off for all; one alone has traps.'],
    vo: "On the STM32, disable IRQ and enable IRQ come from the vendor's support code, one instruction each. {s1} Flip the switch off, and incoming interrupts bounce. Preventing nesting costs almost nothing. {s2} Except the NMI. It goes straight through. {s3} The same switch protects critical sections: code touching shared data, where an interrupt would cause a race. {s4} Turn off all interrupts there. Disabling just one has its own trap: priority inversion.",
    why: 'Turning interrupts off: cheap, total except for the NMI, and the tool for critical sections.',
    svg: () => {
      const W = 220, H = 160, ys = [150, 190, 230];
      return hd('Turning interrupts off') +
        mod(PRX, PRY, W, H, '', { c: 'hw' }) + t(PRX + W / 2, PRY + 30, 'processor', { a: 'middle', s: 16, c: 'p', w: 700 }) +
        t(PRX + W / 2, PRY + 132, 'all interrupts', { a: 'middle', s: 14, c: 'rd', w: 700 }) +
        fragOut(1, sw(PRX + W / 2, PRY + 92, true, { k: 1.8, c: 'rd' })) + frag(1, sw(PRX + W / 2, PRY + 92, false, { k: 1.8 })) +
        ys.map(y => fragOut(1, wire([[60, y], [PRX, y]], { c: 'rd' }) + arr(PRX - 40, y, PRX - 2, y, 'rd'))).join('') + t(60, 138, 'IRQs', { s: 14, m: 1, c: 'rd', w: 700 }) +
        cc(640, 120, ['__disable_irq();', '…', '__enable_irq();'], { s: 16, gut: 'iai' }) + pill(640, 222, 'one instruction each', 'a', { s: 14 }) +
        frag(1, ys.map(y => wire([[60, y], [PRX - 80, y]], { c: 'rd' }) + line(PRX - 74, y - 10, PRX - 74, y + 10, 'r', { sw: 3 })).join('') + t(PRX - 160, 270, 'bounced', { s: 14, c: 'r', it: 1 })) +
        frag(2, wire([[PRX + W / 2, 330], [PRX + W / 2, PRY + H]], { c: 'rd', sw: 3.5 }) + arr(PRX + W / 2, 320, PRX + W / 2, PRY + H + 2, 'rd', { sw: 3.5 }) +
          t(PRX + W / 2 + 14, 326, 'NMI: straight through (nonmaskable)', { s: 15, c: 'rd', w: 700 })) +
        frag(3, code(80, 370, ['disable interrupts', '    read shared data, change it', 'enable interrupts'], 'ex', { s: 15 }) +
          vbr(430, 380, 448, 'rd', 'critical section:\ninterrupts off') + box(640, 384, 130, 40, 'sp', { fo: 0.3, l: 'shared', ls: 15, lc: 'i' }) + arr(400, 404, 634, 404, 'sp', { dash: 1, sw: 1.8 })) +
        frag(4, cap(80, 500, 'All interrupts off, unless you have a reason: disabling just one has traps of its own (priority inversion).', { s: 15 }));
    } });

  const BUG_C = ['CriticalFunction:', '  disable interrupts', '  call HandyHelperFunction', '  do supposedly critical things // unprotected!', '  enable interrupts'];
  const BUG_H = ['HandyHelperFunction:', '  disable interrupts', '  do critical things', '  enable interrupts'];
  const CXc = 40, HXc = 560, CYc = 110;
  const swState = (on, x = 500, y = 440) => sw(x, y, on, { k: 1.8, c: 'rd' }) + t(x, y + 34, on ? 'interrupts on' : 'interrupts off', { a: 'middle', s: 14, c: on ? 'rd' : 'd', w: 700 });
  add({ s: 8, ti: 'Critical code inside critical code', b: '10.9',
    tech: 'Two grey pseudo-code cards side by side: CriticalFunction (left) and HandyHelperFunction (right). A big switch at the foot (interrupts on). A gold highlight bar walks the trace. Step 1: the caller\'s disable; the switch goes off. Step 2: call → an arrow into the helper; its disable (already off) and its critical things light. Step 3: the helper\'s enable lights and the switch flips ON. Step 4: back in the caller, "do supposedly critical things // unprotected!" glows red and a rose interrupt arrow slips in; caption: the helper turned interrupts back on for someone else.',
    mo: ['A helper with its own critical section.', 'The caller disables.', 'The helper disables (already off).', 'The helper enables: on!', 'The caller is unprotected.'],
    vo: "Critical sections have a trap. A handy helper turns interrupts off, does something critical, and turns them on. A critical function does the same, and calls the helper in the middle. {s1} The caller turns interrupts off. {s2} It calls the helper, which turns them off again, and does its critical things. {s3} Then the helper turns interrupts back on, and returns. {s4} Now the caller's critical things run unprotected, and an interrupt can walk right in. Keep critical sections short, don't nest them, and name functions so it's clear they turn interrupts off.",
    why: 'The classic bug of nested critical sections, traced.',
    svg: () => hd('Critical code inside critical code') +
      code(CXc, CYc, BUG_C, 'p', { s: 15, bc: 'ex' }) + code(HXc, CYc, BUG_H, 'p', { s: 15, bc: 'ex' }) +
      fragOut(1, swState(true)) +
      frag(1, code(CXc, CYc, BUG_C, 'p', { s: 15, only: 'hl', hl: [1] }) + fragOut(3, swState(false))) +
      frag(2, code(CXc, CYc, BUG_C, 'p', { s: 15, only: 'hl', hl: [2] }) + arr(cc.cx(CXc, 27, 15), cc.ly(CYc, 2, 15), HXc - 6, cc.ly(CYc, 0, 15), 'd', { sw: 2 }) +
        code(HXc, CYc, BUG_H, 'p', { s: 15, only: 'hl', hl: [1, 2] }) + t(HXc + 260, cc.ly(CYc, 1, 15) + 5, '(already off)', { s: 14, c: 'd', it: 1 })) +
      frag(3, code(HXc, CYc, BUG_H, 'p', { s: 15, only: 'hl', hl: [3], hc: 'r' }) + swState(true) + t(600, 445, 'on!', { s: 20, c: 'r', w: 800 }) +
        arr(HXc - 6, cc.ly(CYc, 3, 15), CXc + cc.size(BUG_C, 15).w + 4, cc.ly(CYc, 3, 15) + 4, 'd', { sw: 2, dash: 1 }) + t(HXc - 60, cc.ly(CYc, 3, 15) + 34, 'return', { s: 13, c: 'd', it: 1 })) +
      frag(4, code(CXc, CYc, BUG_C, 'p', { s: 15, only: 'hl', hl: [3], hc: 'r' }) + arr(320, 330, 320, cc.ly(CYc, 3, 15) + 14, 'rd', { sw: 3 }) + t(332, 330, 'an IRQ walks in', { s: 14, c: 'rd', w: 700 }) +
        t(40, 384, 'The helper turned interrupts back on for someone else.', { s: 18, w: 700, c: 'r' }) +
        cap(40, 524, 'Keep critical sections short, try not to nest them, and name functions that turn interrupts off.', { s: 15 })) });

  const FIX_C = ['CriticalFunction:', '  interrupt status = disable interrupts()', '  call HandyHelperFunction', '  do critical things', '  enable interrupts(interrupt status)'];
  const FIX_H = ['HandyHelperFunction:', '  interrupt status = disable interrupts()', '  do critical things', '  enable interrupts(interrupt status)'];
  const FXc = 40, FHc = 530;
  const tok = (x, y, s, c = 'sp') => pill(x, y, s, c, { s: 14, h: 28 });
  add({ s: 8, ti: 'Put back what you found', b: '10.9',
    tech: 'Same two cards, now with save-and-restore: each disable returns a status, each enable takes it back. A lilac token appears beside each disable: the caller gets "was on", the helper "was off". Step 1: caller disables → token was on, switch off. Step 2: helper disables → token was off. Step 3: the helper\'s enable(status) with was off: the switch stays off ("nothing changes"). Step 4: the caller\'s critical things, still protected; its enable(status) with was on switches back on; green ✓ on both cards. Step 5: "Put back what you found." and a tip strip: no save-and-restore? then don\'t nest, and name the functions that turn interrupts off.',
    mo: ['Disable returns the old state; enable restores it.', 'Caller: was on.', 'Helper: was off.', 'Helper restores off: nothing changes.', 'Caller restores on.', 'Put back what you found.'],
    vo: "If your processor allows it, there's a fix: disable returns the state it found, and enable puts that state back. {s1} The caller disables, and gets back: they were on. {s2} The helper disables, and gets back: they were off. {s3} The helper finishes and restores off. Nothing changes. {s4} The caller does its critical things, still protected, then restores on. {s5} Put back what you found. Can't do that on your processor? Then don't nest, and name the functions that turn interrupts off.",
    why: 'The fix: save and restore the interrupt state.',
    svg: () => {
      const s = 14, ly = (y, i) => cc.ly(y, i, s);
      return hd('Put back what you found') +
        code(FXc, CYc, FIX_C, 'p', { s, bc: 'ex' }) + code(FHc, CYc, FIX_H, 'p', { s, bc: 'ex' }) +
        fragOut(1, swState(true, 500, 400)) +
        frag(1, code(FXc, CYc, FIX_C, 'p', { s, only: 'hl', hl: [1] }) + tok(FXc + 40, 240, 'status: was on') + fragOut(4, swState(false, 500, 400))) +
        frag(2, code(FHc, CYc, FIX_H, 'p', { s, only: 'hl', hl: [1] }) + tok(FHc + 40, 220, 'status: was off') + arr(FXc + cc.size(FIX_C, s).w + 4, ly(CYc, 2), FHc - 6, ly(CYc, 0), 'd', { sw: 2 })) +
        frag(3, code(FHc, CYc, FIX_H, 'p', { s, only: 'hl', hl: [3] }) + t(FHc + 40, 280, 'restores off: nothing changes', { s: 15, c: 'g', w: 700 })) +
        frag(4, code(FXc, CYc, FIX_C, 'p', { s, only: 'hl', hl: [3, 4], hc: 'g' }) + swState(true, 500, 400) + check(FXc + 380, 300, 'g', 26) + check(FHc + 380, 280, 'g', 26) +
          t(FXc + 40, 300, 'still protected, then restores on', { s: 15, c: 'g', w: 700 })) +
        frag(5, t(500, 476, 'Put back what you found.', { a: 'middle', s: 24, w: 800, c: 'g' }) +
          cap(500, 508, "No save-and-restore on your processor? Then don't nest, and name the functions that turn interrupts off.", { a: 'middle', s: 15 }));
    } });

  /* ================= S9 · Restore ================= */
  add({ s: 9, ti: 'Restore the context', b: '10.10',
    tech: 'Top: the five-station strip, small, station 5 lit. Middle left: the slate processor with its PC and register cells; middle right: the stack with main and the rose context frame. Step 1: the context frame lifts off (fades) and gold/lilac arrows carry PC and registers back into the processor; the bookmark goes. Step 2: a code card interrupt void Timer1ISR() with the keyword highlighted: marks a handler, so its start and return get special treatment. Step 3: the chain replays at speed along the foot: press → IRQ → save → look up 20 × 4 = 0x50 → call gFeedChicken = TRUE; → restore. Step 4: the blue loop resumes, sees the flag, feeds the chicken ✓.',
    mo: ['Step 5: restore.', 'The context comes off the stack.', 'interrupt: a keyword that marks a handler.', 'The whole chain, once more.', 'The loop resumes and feeds the chicken.'],
    vo: "Step five: restore the context. {s1} The handler finishes. The saved frame comes off the stack, and the program counter and registers go back where they were. {s2} Some compilers mark handlers with a keyword, like interrupt, so their start and return get special treatment. A handler has to undo what the processor did on the way in. {s3} The whole chain, once more: the chicken presses. Request. Save. Look up: twenty times four, 0x50. Call: the flag is set. Restore. {s4} The loop resumes where it stopped, sees the flag, and feeds the chicken.",
    why: 'Closes the loop: the save undone, and the five steps replayed.',
    svg: () => {
      const PX = 60, PY = 150, SXc = 640, SY = 150;
      const mini = i => box(40 + i * 162, 70, 150, 46, 'rd', { fo: i === 4 ? 0.22 : 0.04, sw: i === 4 ? 3 : 1.5, op: i === 4 ? 1 : 0.5 }) +
        t(60 + i * 162, 99, String(i + 1), { s: 15, w: 800, c: 'rd', op: i === 4 ? 1 : 0.5 }) + t(115 + i * 162, 99, STN[i], { a: 'middle', s: 16, w: 700, op: i === 4 ? 1 : 0.5 });
      const chain = [['press', 'p'], ['IRQ', 'rd'], ['save', 'rd'], ['look up: 20 × 4 = 0x50', 'sp'], ['call: gFeedChicken = TRUE;', 'rd'], ['restore', 'g']];
      let cx = 40, chs = '';
      chain.forEach(([s, c], k) => { const w = pill.width(s, 13, 1); chs += pill(cx, 420, s, c, { s: 13, m: 1 }) + (k < chain.length - 1 ? arr(cx + w + 2, 435, cx + w + 14, 435, 'd', { sw: 1.8, h: 7 }) : ''); cx += w + 16; });
      return hd('Step 5: restore the context') +
        [0, 1, 2, 3, 4].map(mini).join('') +
        mod(PX, PY, 250, 120, '', { c: 'hw' }) + t(PX + 125, PY + 24, 'processor', { a: 'middle', s: 15, c: 'p', w: 700 }) +
        box(PX + 16, PY + 40, 70, 34, 'a', { fo: 0.3, rx: 5, l: 'PC', ls: 15, lm: 1, lc: 'i' }) + [0, 1, 2, 3].map(i => box(PX + 16 + i * 56, PY + 82, 48, 28, 'sp', { fo: 0.35, rx: 4 })).join('') +
        R_(SXc, SY, 300, 200, 's', 0.06, { rx: 8 }) + t(SXc + 150, SY - 8, 'stack', { a: 'middle', s: 14, c: 's', w: 700 }) +
        sframe(SXc + 10, SY + 8, 280, 56, 'main', 'ex', { sub: 'locals · return address' }) +
        fragOut(1, ctxFrame(SXc + 10, SY + 84, 280)) +
        frag(1, R_(SXc + 10, SY + 84, 280, 62, 'rd', 0.02, { rx: 6, sw: 1.5, dash: 1 }) + arr(SXc + 4, SY + 110, PX + 254, PY + 56, 'a', { sw: 2.2 }) + arr(SXc + 4, SY + 132, PX + 254, PY + 96, 'sp', { sw: 2.2 }) +
          t(SXc + 150, SY + 172, 'popped: back into the processor', { a: 'middle', s: 13, c: 'g' })) +
        frag(2, cc(330, 292, ['interrupt void Timer1ISR()'], { s: 15, gut: 's', hl: [0], hc: 'rd' }) + t(330, 360, 'a compiler keyword: marks a handler,', { s: 14, c: 'p' }) + t(330, 378, 'so its start and return are special', { s: 14, c: 'p' })) +
        frag(3, chs) +
        frag(4, loopIc(80, 500, 26, { l: '' }) + t(122, 506, 'the loop resumes, sees the flag, and feeds the chicken', { s: 16, w: 700, c: 'ex' }) + check(600, 506, 'g', 22) + chicken(680, 492, { k: 0.55 }) + feeder(760, 490));
    } });

  /* ================= S10 · Outro ================= */
  const REC = [['IRQ', 'task-like ones come back; faults may not; NMIs can’t be switched off; priority picks who goes first'],
    ['Save', 'PC and some registers go on the stack; latency adds up, so keep handlers short'],
    ['Look up', 'the vector table is an array of function pointers; number × 4 bytes finds the entry; reset is in it'],
    ['Call', 'set a flag and get out; nothing non-reentrant; acknowledge it, and check every cause'],
    ['Restore', 'put back what was saved and carry on; critical sections put back what they found']];
  add({ s: 10, ti: 'Recap', b: '10.11',
    tech: 'Five recap rows, one per station, each with a rose number chip, a bold title and one line, built in turn. Step 6: a dark end band with the chicken at its button, the close line "Interrupts aren\'t magic: five steps you can now name." and "Purpose-Built · video 10 of 11".',
    mo: ['So: what happens when an interrupt fires.', 'IRQ.', 'Save.', 'Look up.', 'Call.', 'Restore.', 'End card.'],
    vo: "So, what happens when an interrupt fires. {s1} The request: most interrupts come back, faults may not, NMIs can't be switched off, and priority picks who goes first. {s2} Save: the program counter and some registers go on the stack, and latency adds up. Keep handlers short. {s3} Look up: an array of function pointers; the number times four finds the entry. {s4} Call: set a flag and get out, nothing non-reentrant, acknowledge it, check every cause. {s5} Restore, and put back what you found. {s6} Interrupts aren't magic. They're five steps you can name. What's left is telling the processor which events should start them.",
    why: 'The five steps in five lines, and a true close.',
    svg: () => hd('Save, look up, call, restore') +
      REC.map(([a, b], i) => frag(i + 1, C_(58, 108 + i * 64, 15, 'rd', 0.3) + t(58, 114 + i * 64, String(i + 1), { a: 'middle', s: 16, w: 800, c: 'rd' }) +
        t(88, 106 + i * 64, a, { s: 19, w: 700 }) + t(88, 130 + i * 64, b, { s: 15, c: 'p' }))).join('') +
      frag(6, R_(0, 438, 1000, 124.5, '#111318', 0.97, { rx: 0, sw: 0 }) + chicken(110, 494, { k: 0.7 }) +
        t(560, 486, "Interrupts aren't magic: five steps you can now name.", { a: 'middle', s: 22, w: 700 }) +
        t(560, 518, 'Purpose-Built · video 10 of 11', { a: 'middle', s: 15, c: 'd' })) });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
