/* Storyboard data: one entry per frame. Purpose-Built · video 7 of 11, "Flip One Bit" (OUTLINE.md Part 7).
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 7)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from.
   Code on screen is the source's C, cut with "…", with the outline's corrections (bit n counts from 0; the STM32 direction
   line is a note, not code; the STM32 "off" comment says IOA_2). Nothing was compiled or run. Every hex, binary and address
   value matches the outline's hand-checked arithmetic. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, check, cross, ring, cc, code, note, cells, sw, chip, verdict,
    mcu, wire, led, res, gnd, vcc, hex, reg, scope, wave, mod, person, button, scopeIcon, meter, spark, hl, col, n1, P } = D;
  const COVER = D.BG; // an opaque ground for overlays

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Binary and hex', fam: 'sp' },
    { id: 'S2', name: 'Bitwise operators', fam: 'sp' },
    { id: 'S3', name: 'Test, set, clear, toggle', fam: 'sp' },
    { id: 'S4', name: 'Making the pin an output', fam: 'cu' },
    { id: 'S5', name: 'On, off, blink', fam: 'a' },
    { id: 'S6', name: "When the LED won't light", fam: 'er' },
    { id: 'S7', name: 'The pin moves', fam: 'pf' },
    { id: 'S8', name: 'An I/O module', fam: 'ex' },
    { id: 'S9', name: 'The facade', fam: 'pf' },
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
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.rx || 0}" fill="${col(c)}" fill-opacity="${fo}"${o.sw ? ` stroke="${col(o.sc || c)}" stroke-width="${o.sw}"` : ''}${o.dash ? ' stroke-dasharray="6 5"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const path = (d, c, o = {}) => `<path d="${d}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.2}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}${o.rule ? ` fill-rule="${o.rule}"` : ''}/>`;
  const dot = (x, y, r, c, op = 1) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${col(c)}" fill-opacity="${op}"/>`;
  // a mono line of C at (x, y), highlighted like the code card (for a line that changes on its own)
  const cline = (x, y, src, s = 14, o = {}) => `<text x="${n1(x)}" y="${n1(y)}" font-size="${s}" class="mono" xml:space="preserve" fill="${col('i')}"${o.op != null ? ` opacity="${o.op}"` : ''}>${hl(src, {})}</text>`;
  // baseline of line i in a code card at y
  const BL = (y, i, s = 14) => n1(y + 9 + s + i * s * 1.5);
  // an opaque strip that covers one line of a code card (so a new line can be written over it)
  const blank = (x, y, i, w, s = 14) => rect(x + 12, y + 9 + i * s * 1.5, w - 18, s * 1.5, '#1b1f27', 1);
  const cover = (x, y, w, h) => rect(x, y, w, h, COVER, 1);
  // a code card whose ALL_CAPS names (macros for numbers, not registers) are not lilac
  const ccPlain = (x, y, lines, o) => cc(x, y, lines, o).replace(/<tspan fill="#b39dff">/g, `<tspan fill="${P.p}">`);
  // a speech bubble with its tail pointing at (tx, ty)
  const bubble = (x, y, w, h, tx, ty, c = 'p', r = 18) => path(`M ${x + r} ${y} H ${x + w - r} Q ${x + w} ${y} ${x + w} ${y + r} V ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} H ${x + 70} L ${tx} ${ty} L ${x + 36} ${y + h} H ${x + r} Q ${x} ${y + h} ${x} ${y + h - r} V ${y + r} Q ${x} ${y} ${x + r} ${y} Z`, c, { fill: c, fo: 0.05, sw: 2 });
  // a four-point sparkle
  const sparkle = (x, y, r, c = 'a') => path(`M ${x} ${y - r} Q ${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y} Q ${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r} Q ${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y} Q ${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r} Z`, c, { fill: c, fo: 0.7, sw: 1.5 });
  // a small rocket, pointing up and right
  const rocket = (x, y) => `<g transform="rotate(35 ${x} ${y})">` + g(path('M 0 -30 Q 12 -14 10 12 L -10 12 Q -12 -14 0 -30 Z', 'p', { fill: 'p', fo: 0.2, sw: 2 }) + dot(0, -8, 5, 'ex') +
    path('M -10 2 L -20 18 L -10 12 M 10 2 L 20 18 L 10 12', 'p', { sw: 2 }) + path('M -5 14 Q 0 30 5 14', 'a', { fill: 'a', fo: 0.6, sw: 2 }), { x, y }) + '</g>';
  // a manual: a page with ruled lines; o.word highlights one word on it
  const manual = (x, y, o = {}) => path(`M ${x} ${y} h 64 l 18 18 v 82 h -82 Z`, 's', { fill: 's', fo: 0.12, sw: 2 }) + path(`M ${x + 64} ${y} v 18 h 18`, 's', { sw: 2 }) +
    [26, 40, 54, 82, 92].map(dy => line(x + 10, y + dy, x + 70, y + dy, 's', { sw: 2, op: 0.5 })).join('') +
    (o.word ? rect(x + 4, y + 60, 76, 18, 'a', 0.25, { rx: 3 }) + t(x + 8, y + 74, o.word, { s: 13, c: 'a', w: 800 }) : '') + (o.l ? t(x + 41, y + 118, o.l, { a: 'middle', s: 13, c: 'd' }) : '');
  // a clock face
  const clockIc = (x, y, r = 18, c = 'a') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col(c)}" fill-opacity=".12" stroke="${col(c)}" stroke-width="2.2"/>` + line(x, y, x, y - r * 0.6, c, { sw: 2.2 }) + line(x, y, x + r * 0.45, y + r * 0.2, c, { sw: 2.2 });
  // a power plug
  const plug = (x, y, c = 's') => rect(x - 14, y - 12, 28, 24, c, 0.2, { rx: 5, sw: 2 }) + line(x - 6, y - 12, x - 6, y - 24, c, { sw: 3 }) + line(x + 6, y - 12, x + 6, y - 24, c, { sw: 3 }) + path(`M ${x} ${y + 12} Q ${x} ${y + 30} ${x - 24} ${y + 30}`, 'cu', { sw: 2.5 });
  // a person with a moustache (the nemesis), and a plain alien
  const nemesis = (x, y, o = {}) => person(x, y, { c: 'd', ...o }) + path(`M ${x - 9 * (o.k || 1)} ${y - 13 * (o.k || 1)} q ${5 * (o.k || 1)} ${-4 * (o.k || 1)} ${9 * (o.k || 1)} 0 q ${4 * (o.k || 1)} ${-4 * (o.k || 1)} ${9 * (o.k || 1)} 0`, '#16181d', { sw: 2.5 });
  const alien = (x, y, o = {}) => { const k = o.k || 1, C = col('g');
    return g(`<path d="M-22 26 Q-22 4 0 4 Q22 4 22 26 Z" fill="${C}" fill-opacity=".3" stroke="${C}" stroke-width="2.2"/>` +
      `<ellipse cx="0" cy="-16" rx="17" ry="20" fill="${C}" fill-opacity=".3" stroke="${C}" stroke-width="2.2"/>` +
      `<ellipse cx="-7" cy="-17" rx="5" ry="7" fill="#16181d"/><ellipse cx="7" cy="-17" rx="5" ry="7" fill="#16181d"/>` +
      `<path d="M-8 -34 L-14 -48 M8 -34 L14 -48" stroke="${C}" stroke-width="2.2" stroke-linecap="round"/><circle cx="-14" cy="-49" r="3" fill="${C}"/><circle cx="14" cy="-49" r="3" fill="${C}"/>`, { x, y, k }) +
      (o.l ? t(x, y + 48 * k, o.l, { a: 'middle', s: 14, c: 'd', w: 600 }) : ''); };
  // made-up glyphs (the alien's language): little strokes, deterministic
  const glyphs = (x, y, n, c = 'g') => { let s = ''; for (let i = 0; i < n; i++) { const gx = x + i * 22, v = (i * 7 + 3) % 5;
    s += path([`M ${gx} ${y + 8} L ${gx + 8} ${y - 8} L ${gx + 16} ${y + 8}`, `M ${gx} ${y - 8} Q ${gx + 16} ${y - 8} ${gx + 8} ${y} Q ${gx} ${y + 8} ${gx + 16} ${y + 8}`,
      `M ${gx + 8} ${y - 9} V ${y + 9} M ${gx} ${y} H ${gx + 16}`, `M ${gx} ${y - 8} H ${gx + 16} L ${gx} ${y + 8} H ${gx + 16}`, `M ${gx + 2} ${y + 8} V ${y - 8} L ${gx + 14} ${y + 8} V ${y - 8}`][v], c, { sw: 2.2 }); }
    return s; };
  // an eye, open, or with a question mark
  const eye = (x, y, q) => path(`M ${x - 22} ${y} Q ${x} ${y - 18} ${x + 22} ${y} Q ${x} ${y + 18} ${x - 22} ${y} Z`, 'p', { fill: 'p', fo: 0.08, sw: 2 }) +
    (q ? t(x, y + 7, '?', { a: 'middle', s: 20, c: 'a', w: 800 }) : dot(x, y, 6, 'p'));
  // a gear
  const gear = (x, y, r = 16, c = 's') => { let s = ''; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; s += line(x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8, x + Math.cos(a) * r * 1.25, y + Math.sin(a) * r * 1.25, c, { sw: 5 }); }
    return s + `<circle cx="${x}" cy="${y}" r="${r}" fill="${col(c)}" fill-opacity=".2" stroke="${col(c)}" stroke-width="2.5"/>` + dot(x, y, r * 0.35, c); };
  // a file card (name under it)
  const fileIc = (x, y, label, c = 'pf') => path(`M ${x} ${y} h 34 l 14 14 v 48 h -48 Z`, c, { fill: c, fo: 0.12, sw: 2 }) + path(`M ${x + 34} ${y} v 14 h 14`, c, { sw: 2 }) +
    (label ? t(x + 24, y + 80, label, { a: 'middle', s: 13, m: 1, c: 'd' }) : '');
  // a spreadsheet grid
  const sheet = (x, y) => { let s = rect(x, y, 84, 60, 'g', 0.08, { rx: 4, sw: 1.8 }); for (let i = 1; i < 4; i++) s += line(x, y + i * 15, x + 84, y + i * 15, 'g', { sw: 1, op: 0.6 }); for (let j = 1; j < 3; j++) s += line(x + j * 28, y, x + j * 28, y + 60, 'g', { sw: 1, op: 0.6 }); return s; };
  // a labelled bar meter: fraction 0 … 1
  const bar = (x, y, w, frac, c, label, val) => t(x, y + 14, label, { s: 14, c: 'p' }) + rect(x + 112, y, w, 18, 'k', 1, { rx: 4 }) + rect(x + 112, y, w * frac, 18, c, 0.75, { rx: 4 }) +
    (val ? t(x + 122 + w, y + 14, val, { s: 13, c: 'd' }) : '');
  // the title band
  const titleCard = () => rect(0, 196, 1000, 160, BG, 0.96) + t(500, 282, 'Flip One Bit', { a: 'middle', s: 58, w: 800 }) +
    t(500, 324, 'Purpose-Built · video 7 of 11', { a: 'middle', s: 18, c: 'd' });

  // registers: an 8-bit row (default geometry), and a compact one
  const R8 = { n: 8 };
  const RS = { n: 8, cw: 22, ch: 22, gap: 2, ng: 5 };

  // the redrawn 12-pin schematic: numbers outside the box (over the stubs), names inside
  const SL = ['VCC', 'IO1_0/MOSI', 'RESET', 'IO1_1/MISO', 'IO2_0/ADC0', 'GND'];
  const SR = ['ADC3/IO2_3', 'IO1_3', 'SCLK/IO1_2', 'ADC2/IO2_2', 'AREF', 'ADC1/IO2_1'];
  const SO = { pins: { l: SL, r: SR }, w: 260, h: 216, len: 30, l: '' };
  const spin = (x, y, sd, i) => mcu.pin(x, y, SO, sd, i);
  function schem(x, y, o = {}) {
    let s = mcu(x, y, { ...SO, hi: o.hi || {} });
    SL.forEach((_, i) => { const [px, py] = spin(x, y, 'l', i); s += t(px + 15, py - 6, String(i + 1), { a: 'middle', s: 13, m: 1, c: 'd' }); });
    SR.forEach((_, i) => { const [px, py] = spin(x, y, 'r', i); s += t(px - 15, py - 6, String(12 - i), { a: 'middle', s: 13, m: 1, c: 'd' }); });
    const [, ry] = spin(x, y, 'l', 2); s += line(x + 9, ry - 11, x + 48, ry - 11, 'cu', { sw: 1.4 }); // RESET's overbar
    const [vx, vy] = spin(x, y, 'l', 0), [gx, gy] = spin(x, y, 'l', 5);
    s += wire([[vx, vy], [vx - 26, vy], [vx - 26, vy - 18]]) + vcc(vx - 26, vy - 18, { l: '3V3' }) + wire([[gx, gy], [gx - 26, gy], [gx - 26, gy + 8]]) + gnd(gx - 26, gy + 8);
    s += t(x + 130, y + h0(o) - 14, 'processor', { a: 'middle', s: 13, c: 'd' });
    return s;
  }
  const h0 = () => SO.h;
  // the LED circuit hanging off a right-side pin: trace → LED (vertical) → 1 kΩ → ground; returns svg
  function ledOff(x, y, i, X, o = {}) {
    const [px, py] = spin(x, y, 'r', i), LY = o.ly || py + 70;
    return wire([[px, py], [X, py], [X, LY - 32]], { c: o.c }) + led(X, LY, { v: 1, on: o.on, c: 'r', l: 'LED' }) + wire([[X, LY + 32], [X, LY + 52]]) +
      res(X, LY + 84, { v: 1, l: '1 kΩ' }) + gnd(X, LY + 116);
  }

  // an architecture column: rows at fixed heights so the layers line up across diagrams
  const AY = { main: 136, led: 212, pin: 288, hal: 364, chip: 436 };
  function arch(x, w, rows, o = {}) {
    const H = { main: 48, led: 48, pin: 42, hal: 42, chip: 40 };
    const nm = { main: ['Main', 'app'], led: ['LED', 'app'], pin: ['I/O pin handler', 'if'], hal: ['Processor HAL', 'if'], chip: [o.chipL || 'processor', 'hw'] };
    let s = '';
    rows.forEach((r, k) => {
      if (k) { const p = rows[k - 1]; s += line(x + w / 2, AY[p] + H[p], x + w / 2, AY[r], 'd', { sw: 2 }); }
      s += mod(x, AY[r], w, H[r], nm[r][0], { c: r === 'led' ? 'ex' : nm[r][1], ls: 15, fo: r === 'led' ? 0.16 : undefined }) +
        (r === 'led' ? rect(x + 6, AY[r] + H[r] - 8, w - 12, 4, 'pf', 0.9, { rx: 2 }) : '');
    });
    return s;
  }
  // the I/O mapping card with its V1 / V2 tabs, a dotted feed to the box at (fx, fy)
  const mapCard = (x, y, fx, fy) => box(x, y, 96, 70, 'pf', { fo: 0.08, rx: 6, dash: 1, sw: 1.6 }) + t(x + 48, y + 22, 'I/O mapping', { a: 'middle', s: 13, c: 'pf', w: 700 }) +
    pill(x + 8, y + 34, 'V1', 'pf', { s: 13, w: 38, h: 24 }) + pill(x + 50, y + 34, 'V2', 'pf', { s: 13, w: 38, h: 24 }) +
    (fx != null ? arr(x, y + 35, fx, fy, 'pf', { dash: 1, sw: 1.8, h: 8 }) : '');

  // the main loop, as printed (with the I/O module)
  const MAIN = ['void main(void){', '    IOSetDir(LED_PORT, LED_PIN, OUTPUT);', '    while (1) { // spin forever', '        IOToggle(LED_PORT, LED_PIN);', '        DelayMs(DELAY_TIME);', '    }', '}'];
  const MAIN_G = 'aiaiiaa';

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'All they need is a blinking light', b: '7.1',
    tech: 'Left: a flat person icon ("marketing") with a big speech bubble full of gold sparkles, buzzwords (smart, connected, AI, cloud) and a rocket. Step 1: the bubble contents fade out and leave one small lit LED; caption under the bubble, italic: all they need is for a light to blink. Step 2: right, the slate board: an mcu with pins P1.0–P1.3 on its right side; P1.2 → LED (vertical) → resistor → ground. Step 3: a code card with one lilac-gutter line, P1OUT |= BIT2;. The LED lights, the trace turns gold, a HIGH chip by the pin; a three-line caption. Step 4: the title band, Flip One Bit · Purpose-Built · video 7 of 11.',
    mo: ['Marketing has a big idea.', 'All they need is a blinking light.', 'The board, and an LED on one pin.', 'One line of C lights it.', 'Flip One Bit · video 7 of 11.'],
    vo: "Marketing has an idea for a product. It's smart, it's connected, it's going to change everything. {s1} But for now, all they need is for a light to blink. {s2} Here's the board: a microcontroller, and an LED on one of its pins. {s3} And here's the line of C that turns it on: P1OUT |= BIT2. Behind that one line: which pin, which register, which bit, and what happens when the board changes. {s4} Let's flip one bit, and know exactly which one.",
    why: 'A familiar, tiny goal with a lot of hidden questions behind it; names the video.',
    svg: () => {
      const MX = 560, MY = 120, MO = { pins: { r: ['P1.0', 'P1.1', 'P1.2', 'P1.3'] }, sub: 'microcontroller' };
      const [px, py] = mcu.pin(MX, MY, MO, 'r', 2), X = 850;
      const trace = c => wire([[px, py], [X, py], [X, py + 26]], { c });
      return hd('A new product') +
        person(110, 300, { k: 1.25, l: 'marketing' }) + bubble(180, 96, 320, 190, 150, 296) +
        fragOut(1, sparkle(222, 140, 13) + sparkle(460, 136, 10) + sparkle(250, 262, 9) + sparkle(470, 254, 12, 'rd') + sparkle(360, 266, 8, 'pf') +
          t(214, 192, 'smart', { s: 22, w: 800, c: 'ex' }) + t(300, 158, 'connected', { s: 18, w: 700, c: 'pf' }) + t(330, 222, 'AI', { s: 26, w: 800, c: 'rd' }) +
          t(232, 246, 'cloud', { s: 18, w: 700, c: 'p' }) + rocket(430, 200)) +
        frag(1, led(340, 196, { on: 1, c: 'r' }) + t(340, 350, 'all they need is for a light to blink.', { a: 'middle', s: 18, it: 1 })) +
        frag(2, mcu(MX, MY, MO) + trace() + led(X, py + 58, { v: 1, l: 'LED' }) + wire([[X, py + 90], [X, py + 110]]) + res(X, py + 142, { v: 1 }) + gnd(X, py + 174)) +
        frag(3, cc(MX, 380, ['P1OUT |= BIT2;'], { s: 18, gut: 'r' }) + trace('a') + led(X, py + 58, { v: 1, on: 1, c: 'r', l: 'LED' }) + chip(MX + 140, 290, 'high') +
          t(MX, 460, 'One line of C. Behind it: which pin,', { s: 16 }) + t(MX, 482, 'which register, which bit, and what', { s: 16 }) + t(MX, 504, 'happens when the board changes.', { s: 16 })) +
        frag(4, titleCard());
    } });

  add({ s: 0, ti: 'Four words to start with', b: '7.1',
    tech: 'Four refresher cards in a 2 × 2 grid, one per step. Register (lilac): an address whose bits configure or control the hardware; a mini 8-bit row. Memory-mapped (lilac): writing to the address writes the register; "an address" pill → arrow → row. HAL (teal): vendor code that hides addresses behind names; a teal "P1OUT" bar over a slate "address" bar. Adapter (teal): translates one interface into another; two boxes joined through a teal adapter.',
    mo: ['What this video assumes.', 'Register.', 'Memory-mapped.', 'HAL.', 'Adapter.'],
    vo: "Four words first. {s1} A register is a memory address whose bits configure or control the hardware; the chip's manual lists them all. {s2} Registers are memory-mapped: writing to that address writes the register. {s3} A HAL, a hardware abstraction layer, is code, often from the chip vendor, that hides those addresses behind names. {s4} And an adapter translates one interface into another. That's all this video assumes.",
    why: 'The refresher: the four terms the rest of the video leans on.',
    svg: () => {
      const C = (f, x, y, c, title, body, pic) => frag(f, box(x, y, 450, 200, c, { fo: 0.05, rx: 10, sw: 1.6 }) + t(x + 20, y + 34, title, { s: 21, w: 800, c }) +
        t(x + 20, y + 64, body, { s: 15, c: 'p', lh: 1.35 }) + pic);
      return hd('Four words to start with') + cap(40, 76, 'all this video assumes', { s: 15 }) +
        C(1, 40, 92, 'sp', 'register', 'a memory address whose bits configure\nor control the hardware; the manual lists them', reg(90, 222, { ...RS, bits: 0x24, idx: false }) + t(300, 238, 'bits = switches', { s: 14, c: 'sp' })) +
        C(2, 510, 92, 'sp', 'memory-mapped', 'writing to that address is how\nyou write to the register', pill(530, 224, 'an address', 's', { s: 14 }) + arr(650, 239, 704, 239, 'd') + reg(714, 228, { ...RS, n: 8, cw: 18, bits: 0x24, idx: false })) +
        C(3, 40, 312, 'pf', 'HAL', 'hardware abstraction layer: code, often from\nthe chip vendor, that hides addresses behind names', box(70, 444, 180, 30, 'pf', { fo: 0.2, rx: 6, l: 'P1OUT, P1DIR, …', ls: 14, lm: 1 }) + box(70, 478, 180, 26, 's', { fo: 0.12, rx: 6, l: 'addresses', ls: 13 }) + t(270, 466, 'names over numbers', { s: 14, c: 'pf' })) +
        C(4, 510, 312, 'pf', 'adapter', 'a layer that translates one interface\ninto another', box(530, 444, 110, 50, 'ex', { l: 'caller', ls: 14 }) + arr(640, 469, 680, 469, 'd') + box(684, 444, 110, 50, 'pf', { fo: 0.2, l: 'adapter', ls: 14 }) + arr(794, 469, 834, 469, 'd') + box(838, 444, 100, 50, 's', { l: 'other API', ls: 14, lc: 'p' }));
    } });

  /* ============ S1 · Registers in binary and hex ============ */
  add({ s: 1, ti: 'Registers are an API', b: '7.2',
    tech: 'Left: a slate chip ("microcontroller") holding a column of seven thin lilac register rows, each with a small "0x…" address tag. Step 1: the fourth row lifts out (gold outline, an arrow) into a full 8-bit lilac row on the right, indices 7 … 0 above, "bit 7 … bit 0" under the ends. Step 2: copper leads from four cells to small labels (a pin, a clock, a mode, an enable), "each bit: a switch wired to something". Step 3: two lines: binary to read them, hex to write them quickly; 0b00000100 = 0x04.',
    mo: ['Registers: memory-mapped, listed in the manual.', 'One register: eight bits, bit 0 at the right.', 'Each bit is a switch.', 'Read in binary, write in hex.'],
    vo: "Registers are the API to the hardware. The chip's manual describes them, and they're memory-mapped: each lives at an address. {s1} Pull one out: eight bits, numbered from the right, bit 0 to bit 7. {s2} Often each bit means something on its own: a switch wired to a pin, a clock, a mode. {s3} So to read registers you need binary, and to write them quickly, hex.",
    why: 'Why a C programmer suddenly needs binary and hex.',
    svg: () => {
      const RX = 470, RY = 200;
      let rows = '';
      for (let k = 0; k < 7; k++) rows += rect(84, 112 + k * 46, 150, 26, 'sp', k === 3 ? 0.35 : 0.14, { rx: 4, sw: 1.5 }) + t(244, 130 + k * 46, '0x…', { s: 13, m: 1, c: 'd' });
      const leads = [[7, 'a pin'], [5, 'a clock'], [2, 'a mode'], [0, 'enable']].map(([b, l]) => { const cx = reg.cx(RX, R8, b);
        return line(cx, RY + 40, cx, RY + 92, 'cu', { sw: 2 }) + dot(cx, RY + 92, 4, 'cu') + t(cx, RY + 114, l, { a: 'middle', s: 14, c: 'p' }); }).join('');
      return hd('Registers are an API') +
        box(60, 92, 240, 360, 's', { fo: 0.08, rx: 12, sw: 2.5 }) + rows + t(180, 440, 'microcontroller', { a: 'middle', s: 14, c: 'd' }) +
        frag(1, rect(80, 246, 196, 34, 'a', 0, { rx: 6, sw: 2 }) + arr(300, 264, RX - 20, RY + 20, 'a', { dash: 1 }) +
          reg(RX, RY, { ...R8, bits: 0x24, name: '' }) + t(reg.cx(RX, R8, 7), RY - 30, 'bit 7', { a: 'middle', s: 13, c: 'd' }) + t(reg.cx(RX, R8, 0), RY - 30, 'bit 0', { a: 'middle', s: 13, c: 'd' })) +
        frag(2, leads + t(RX, RY + 160, 'each bit: a switch somebody wired to something', { s: 16, c: 'p' })) +
        frag(3, t(RX, 430, 'read them in {sp|binary}:  {sp|0b00000100}', { s: 18 }) + t(RX, 466, 'write them in {sp|hex}:  {sp|0x04}', { s: 18 }) +
          t(RX, 500, 'same value, fewer digits', { s: 14, c: 'd' }));
    } });

  add({ s: 1, ti: 'The nibble table', b: '7.2',
    tech: 'Left: the full 0–F table, 16 rows: hex digit (lilac), a 4-cell lilac row, decimal. Right: nibble = four bits = one hex digit, half a byte. Step 1: gold stripes behind the bit 0, bit 1 and bit 2 columns; text: bit 0 flips every row, bit 1 every two, bit 2 every four. Step 2: gold tags beside rows 1, 2, 4, 8 (1 << 0 … 1 << 3): a single 1 walking left; each shift left doubles. Step 3: lilac tags on rows 3, 5, 6, 9, A, C, F (1 + 2, every other bit, 3 << 1, 8 + 1, every other bit, 8 + 4, all set). Step 4: a ghost fifth cell under the table, 1 0000, dashed red, drops off: 16 values, but no 16; zero-based.',
    mo: ['Sixteen nibbles: hex, binary, decimal.', 'The stripes: rebuild the table.', '1 << n: a single 1 walking left.', 'The rows worth remembering.', 'Sixteen values, but no 16.'],
    vo: "Each hex digit is exactly four bits, called a nibble. Yes, half a byte. Here are all sixteen, in hex, binary and decimal. {s1} You don't need to memorize the table; you can rebuild it. Bit 0 flips every row, bit 1 every two rows, and bit 2 every four. {s2} One, two, four and eight are a single one walking left: one shifted left by n. Each shift left doubles the number. {s3} A few more worth knowing. Hex five and hex A have every other bit set. Six is three shifted left by one. C is eight plus four. F has every bit set. {s4} Four bits give sixteen values, but not the number sixteen: that needs a fifth bit. Counting starts at zero, and so do addresses.",
    why: 'The one table that makes hex readable, and how to rebuild it.',
    svg: () => {
      const Y0 = 100, PH = 22, RX = 112, N4 = { n: 4, cw: 22, ch: 19, gap: 2, ng: 0, idx: false };
      let rows = t(66, 90, 'hex', { s: 13, c: 'd' }) + t(RX, 90, 'binary', { s: 13, c: 'd' }) + t(250, 90, 'dec', { s: 13, c: 'd', a: 'end' });
      for (let v = 0; v < 16; v++) rows += t(70, Y0 + v * PH + 15, v.toString(16).toUpperCase(), { s: 16, m: 1, c: 'sp', w: 700 }) + reg(RX, Y0 + v * PH, { ...N4, bits: v }) + t(250, Y0 + v * PH + 15, String(v), { s: 15, m: 1, c: 'p', a: 'end' });
      const stripe = b => rect(RX + (3 - b) * 24 - 2, Y0 - 4, 26, 16 * PH + 4, 'a', 0.1, { rx: 4, sw: 1.5 });
      const tag = (v, s, c) => t(268, Y0 + v * PH + 15, '← ' + s, { s: 13, m: 1, c });
      return hd('Sixteen nibbles') + rows +
        t(470, 112, '{sp|nibble} = four bits = one hex digit', { s: 20, w: 700 }) + t(470, 140, 'two of them make a byte', { s: 16, c: 'd' }) +
        frag(1, stripe(0) + stripe(1) + stripe(2) +
          t(470, 196, 'bit 0 flips every row: even, odd', { s: 17, c: 'a' }) + t(470, 222, 'bit 1 flips every two rows', { s: 17, c: 'a' }) + t(470, 248, 'bit 2 flips every four', { s: 17, c: 'a' })) +
        frag(2, [[1, '1 << 0'], [2, '1 << 1'], [4, '1 << 2'], [8, '1 << 3']].map(([v, s]) => tag(v, s, 'a')).join('') +
          t(470, 304, '{a|1 << n}: a single 1 walking left', { s: 17 }) + t(470, 330, 'each shift left doubles the number', { s: 16, c: 'd' })) +
        frag(3, [[3, '1 + 2'], [5, 'every other bit'], [6, '3 << 1'], [9, '8 + 1'], [10, 'every other bit'], [12, '8 + 4'], [15, 'all set']].map(([v, s]) => tag(v, s, 'sp')).join('') +
          t(470, 386, 'five and A: every other bit', { s: 17, c: 'sp' }) + t(470, 412, 'C is 8 + 4;  F has every bit set', { s: 17, c: 'sp' })) +
        frag(4, reg(RX - 24, Y0 + 16 * PH + 12, { ...N4, n: 5, bits: 16 }) + rect(RX - 26, Y0 + 16 * PH + 10, 26, 23, 'r', 0, { rx: 4, sw: 2, dash: 1 }) +
          cross(RX - 13, Y0 + 16 * PH + 62, 'r', 20) + t(250, Y0 + 16 * PH + 27, '16?', { s: 15, m: 1, c: 'r', a: 'end' }) +
          t(470, 470, 'four bits: sixteen values, but no {r|16}', { s: 18, w: 700 }) + t(470, 496, 'counting starts at zero, addresses too', { s: 16, c: 'd' }));
    } });

  add({ s: 1, ti: 'Bytes, words and test patterns', b: '7.2',
    tech: 'Left column. A byte row (8 cells) = 0x80, nibble labels 8 | 0 above it, "0x8 << 4 = 0x80 = 128". Step 1: a 16-bit row with byte labels 0x12 | 0x34, "0x1234 = (0x12 << 8) + 0x34 = 4660". Step 2: eight lilac hex-digit cells D E A D B E E F, "= 3735928559: 8 hex digits, 10 decimal"; markers 0xDEADBEEF, 0xDEADC0DE; caption: hex is binary, four bits at a time. Step 3: right, the scope: CH1 0xAA and CH2 0x55 as gold square waves, one bit per slot, slot numbers 7 … 0; "bit 7 first" strip; mirror images, every bit changes: good test values.',
    mo: ['A byte is two nibbles.', 'A 16-bit word is two bytes.', 'A 32-bit word: 8 hex digits.', '0xAA and 0x55 on a scope.'],
    vo: "A byte is two nibbles: 0x8 << 4 is 0x80, a hundred and twenty-eight. {s1} A sixteen-bit word is two bytes: 0x12 << 8, plus 0x34, is 0x1234. {s2} A thirty-two-bit word is eight hex digits, but up to ten in decimal. Hex dead-beef, for instance, is a marker value: write it into memory, and it's easy to spot in a dump. Hex is really just a way to read binary. {s3} Two more to know: 0xAA and 0x55. Their bits alternate, mirror images of each other. On a scope they're easy to spot, and lots of bits change, so they make good test values.",
    why: 'Hex scales up without losing the bits; and two patterns every embedded engineer recognises.',
    svg: () => {
      const BX = 100, B8 = { n: 8, cw: 30, ch: 30, gap: 2, ng: 6, idx: false };
      const W16 = { n: 16, cw: 22, ch: 26, gap: 2, ng: 6, idx: false };
      const SX = 560, SY = 140, SW = 380, SH = 250, w8 = reg.w(B8);
      const slots = (y, v) => [7, 6, 5, 4, 3, 2, 1, 0].map((b, i) => t(SX + 20 + (i + 0.5) * (SW - 40) / 8, y + 18, String(b), { a: 'middle', s: 13, m: 1, c: 'd' })).join('') + t(SX + 10, y, v, { s: 13, m: 1, c: 'a', w: 700 });
      return hd('Bytes, words and test patterns') +
        t(BX + reg.cx(0, B8, 5), 112, '8', { a: 'middle', s: 15, m: 1, c: 'sp', w: 700 }) + t(BX + reg.cx(0, B8, 1), 112, '0', { a: 'middle', s: 15, m: 1, c: 'sp', w: 700 }) +
        reg(BX, 120, { ...B8, bits: 0x80 }) + t(BX + w8 + 16, 141, '= 0x80', { s: 17, m: 1, c: 'sp', w: 700 }) +
        t(BX, 180, '0x8 << 4 = 0x80 = 128', { s: 16, m: 1, c: 'p' }) +
        frag(1, t(40 + reg.cx(0, W16, 12), 224, '0x12', { a: 'middle', s: 15, m: 1, c: 'sp', w: 700 }) + t(40 + reg.cx(0, W16, 4), 224, '0x34', { a: 'middle', s: 15, m: 1, c: 'sp', w: 700 }) +
          reg(40, 232, { ...W16, bits: 0x1234 }) + t(40, 286, '0x1234 = (0x12 << 8) + 0x34 = 4660', { s: 16, m: 1, c: 'p' })) +
        frag(2, cells(40, 320, ['D', 'E', 'A', 'D', 'B', 'E', 'E', 'F'], { w: 40, h: 38, c: 'sp', s: 18 }) +
          t(40, 384, '0xDEADBEEF = 3735928559', { s: 16, m: 1, c: 'p' }) + cap(40, 406, '8 hex digits, 10 decimal digits', { s: 14 }) +
          t(40, 440, 'markers: {sp|0xDEADBEEF}, {sp|0xDEADC0DE}', { s: 15 }) + cap(40, 460, 'easy to spot in a memory dump', { s: 14 }) +
          t(40, 506, 'hex is binary, four bits at a time', { s: 19, w: 700, c: 'sp' })) +
        frag(3, scope(SX, SY, SW, SH, { t: 'one bit per slot' }) + slots(SY + 20, 'CH1 0xAA') + wave(SX + 20, SY + 48, SW - 40, 56, '10101010') +
          slots(SY + 134, 'CH2 0x55') + wave(SX + 20, SY + 162, SW - 40, 56, '01010101') +
          pill(SX, SY + SH + 36, 'bit 7 first', 'a', { s: 13 }) + t(SX + 110, SY + SH + 56, 'mirror images; lots of change:', { s: 15 }) + t(SX + 110, SY + SH + 78, 'good test values', { s: 15, c: 'a', w: 700 }));
    } });

  /* ============ S2 · Bitwise operations ============ */
  add({ s: 2, ti: 'Logical or bitwise?', b: '7.3',
    tech: 'Left: a code card if (a && b) { … }. Step 1: a and b each collapse to one chip, "true" (green), then a && b → true: one question, zero or not? Right: 0xF0 and 0xAA as two 8-bit lilac rows with & between them. Step 2: a gold column sweep box over the rows and the result row 1010 0000 = 0xA0. Step 3: caption across the foot: logical asks one question; bitwise answers eight at once, one per column.',
    mo: ['Logical && on the left; bitwise & on the right.', 'Logical: each side becomes true or false.', 'Bitwise: every column answers on its own.', 'One question, or eight.'],
    vo: "C has two kinds of operators that sound alike. The logical ones, and, or and not, treat zero as false and anything else as true. {s1} So in a double-ampersand b, each side first collapses to a single true or false. {s2} The bitwise operators work on every bit separately. 0xF0 AND 0xAA: line the bits up in columns, and each column answers on its own. The result is 0xA0. {s3} Logical operators ask one question: zero or not? Bitwise operators answer eight at once, one per column.",
    why: 'Separates && from & before the bitwise operators take over.',
    svg: () => {
      const RX = 530, R = { ...R8, cw: 40, ch: 36 }, W = reg.w(R);
      return hd('Logical or bitwise?') +
        t(40, 92, 'logical', { s: 16, c: 'd', w: 700 }) + t(RX - 60, 92, 'bitwise', { s: 16, c: 'd', w: 700 }) +
        cc(40, 110, ['if (a && b) {', '    …', '}'], { s: 18 }) +
        frag(1, t(60, 270, 'a', { s: 20, m: 1, w: 700 }) + arr(84, 264, 124, 264, 'd') + chip(132, 250, 'true', { c: 'g' }) + cap(214, 270, 'zero or not?', { s: 14 }) +
          t(60, 320, 'b', { s: 20, m: 1, w: 700 }) + arr(84, 314, 124, 314, 'd') + chip(132, 300, 'true', { c: 'g' }) + cap(214, 320, 'zero or not?', { s: 14 }) +
          t(60, 376, 'a && b', { s: 20, m: 1, w: 700 }) + arr(150, 370, 190, 370, 'd') + chip(198, 356, 'true', { c: 'g' }) + t(60, 414, 'one answer', { s: 15, c: 'p' })) +
        reg(RX, 140, { ...R, bits: 0xF0, name: '0xF0' }) + t(RX - 84, 238, '&', { s: 24, m: 1, c: 'sp', w: 700 }) + reg(RX, 210, { ...R, bits: 0xAA, name: '0xAA', idx: false }) +
        frag(2, line(RX - 4, 264, RX + W + 4, 264, 'd', { sw: 1.5 }) + rect(reg.cx(RX, R, 7) - 24, 136, 48, 184, 'a', 0.06, { rx: 6, sw: 2, dash: 1 }) +
          reg(RX, 280, { ...R, bits: 0xA0, idx: false, hi: [7, 5] }) + t(RX + W + 14, 304, '= 0xA0', { s: 18, m: 1, c: 'sp', w: 700 }) +
          t(RX, 352, 'eight columns, eight answers', { s: 15, c: 'a' })) +
        frag(3, box(40, 448, 920, 70, 'sp', { fo: 0.06 }) + t(60, 478, 'Logical operators ask one question: {a|zero or not?}', { s: 18 }) +
          t(60, 504, 'Bitwise operators answer eight at once, {a|one per column}.', { s: 18 }));
    } });

  add({ s: 2, ti: 'The four bitwise operators', b: '7.3',
    tech: 'Four legend cards in a 2 × 2 grid, one per step, kept as the key for the rest of the video. Each: the operator and its rule in a word (gold), two compact 8-bit lilac rows and a result row, hex names at the left, and the source\'s three examples at the right. AND both: 0x01 & 0x03 = 0x01. OR either: 0x01 | 0x02 = 0x03. XOR exactly one: 0x01 ^ 0x03 = 0x02. NOT flip: ~0x55 = 0xAA, labelled (8 bits). Step 5: the four rule words in a strip.',
    mo: ['Four operators.', 'AND: both.', 'OR: either.', 'XOR: exactly one.', 'NOT: flip (8 bits).', 'Both, either, exactly one, flip.'],
    vo: "Here are the four bitwise operators, each with a one-word rule. {s1} AND: one only where both inputs are one. 0x01 AND 0x03 is 0x01. {s2} OR: one where either is one. 0x01 OR 0x02 is 0x03. {s3} XOR, exclusive or: one where exactly one is one. 0x01 XOR 0x03 is 0x02. {s4} NOT flips every bit: ~0x55 is 0xAA. In C, NOT works on a whole int, so these are the low eight bits. {s5} Both, either, exactly one, flip.",
    why: 'A legend of the four operators, reused for the rest of the video.',
    svg: () => {
      const CARD = (f, x, y, op, name, rule, rows, ex) => {
        const rx = x + 80;
        let s = box(x, y, 450, 176, 'sp', { fo: 0.04, rx: 10, sw: 1.4 }) + t(x + 18, y + 32, name, { s: 20, w: 800, c: 'sp' }) + t(x + 18 + name.length * 13 + 14, y + 32, rule, { s: 18, w: 700, c: 'a' });
        rows.forEach(([v, nm, top], k) => { const ry = y + 52 + k * 34 + (k === rows.length - 1 ? 8 : 0);
          if (k === rows.length - 1) s += line(rx - 2, ry - 7, rx + reg.w(RS) + 2, ry - 7, 'd', { sw: 1.4 });
          s += reg(rx, ry, { ...RS, bits: v, idx: false, name: nm, ns: 14, hi: k === rows.length - 1 ? reg.bits(v, 8).map((b, i) => b ? i : -1).filter(i => i >= 0) : [] }); });
        if (op) s += t(rx - 66, y + 52 + 34 + 16, op, { s: 18, m: 1, c: 'sp', w: 700 });
        ex.forEach((e, k) => { s += t(x + 292, y + 70 + k * 24, e, { s: 14, m: 1, c: k === 1 || (name === 'NOT' && k === 2) ? 'i' : 'd' }); });
        return frag(f, s);
      };
      return hd('The four bitwise operators') +
        CARD(1, 30, 80, '&', 'AND', 'both', [[0x01, '0x01'], [0x03, '0x03'], [0x01, '0x01']], ['0x01 & 0x02 = 0x00', '0x01 & 0x03 = 0x01', '0xF0 & 0xAA = 0xA0']) +
        CARD(2, 520, 80, '|', 'OR', 'either', [[0x01, '0x01'], [0x02, '0x02'], [0x03, '0x03']], ['0x01 | 0x02 = 0x03', '0x01 | 0x03 = 0x03', '0xFF | 0x00 = 0xFF']) +
        CARD(3, 30, 272, '^', 'XOR', 'exactly one', [[0x01, '0x01'], [0x03, '0x03'], [0x02, '0x02']], ['0x01 ^ 0x02 = 0x03', '0x01 ^ 0x03 = 0x02', '0xAA ^ 0xF5 = ?']) +
        CARD(4, 520, 272, null, 'NOT', 'flip', [[0x55, '~0x55'], [0xAA, '0xAA']], ['~0x01 = 0xFE', '~0x00 = 0xFF', '~0x55 = 0xAA', '(8 bits)']) +
        frag(5, t(500, 500, '{sp|AND} both  ·  {sp|OR} either  ·  {sp|XOR} exactly one  ·  {sp|NOT} flip', { a: 'middle', s: 21, w: 700 }));
    } });

  add({ s: 2, ti: 'XOR, at the movies', b: '7.3',
    tech: 'Top: four small cinema panels, each a dark screen (gold when the movie plays) above the people who went: none (dark), you (lit), the nemesis with a moustache (lit), both (dark, an usher with a red ✗). Step 1 panel 1, step 2 panels 2–3, step 3 panel 4. Step 4: the 2 × 2 truth table (A, B, out) bottom left. Step 5: the Venn diagram bottom right: two teal-outlined circles A and B, each crescent gold (= 1), the overlap and the outside dark (= 0); C has no ^^ operator.',
    mo: ['You, a nemesis and a cinema.', 'Nobody goes: no movie.', 'One of you goes: it plays.', 'Both go: it doesn’t.', 'The truth table.', 'Exactly one: the two crescents.'],
    vo: "C has no logical XOR, no double caret, which is one reason XOR is easy to forget. Here's a way to remember it. You and your nemesis might each go to the movies. {s1} If neither goes, there's no audience: the movie doesn't play. {s2} If you go, it plays. If your nemesis goes, it plays. {s3} If you both go, it doesn't: the theatre remembers last time. {s4} As a truth table: zero and zero give zero, exactly one input on gives one, both on gives zero. {s5} Or as two circles: true in each on its own, false where they overlap, false outside. Exactly one.",
    why: 'Makes XOR memorable before it gets used for toggling.',
    svg: () => {
      const PW = 196, PY = 84;
      const panel = (f, k, you, nem, plays) => { const x = 40 + k * (PW + 14);
        let s = box(x, PY, PW, 190, 's', { fo: 0.05, rx: 10, sw: 1.4 }) + rect(x + 30, PY + 16, PW - 60, 62, plays ? 'a' : '#0a0c10', plays ? 0.5 : 1, { rx: 4, sw: 2, sc: plays ? 'a' : 's' }) +
          t(x + PW / 2, PY + 54, plays ? 'the movie' : '', { a: 'middle', s: 14, c: 'i', w: 700 });
        if (you) s += person(x + 62, PY + 128, { k: 0.8, l: 'you', c: 'ex', lc: 'ex' });
        if (nem) s += nemesis(x + 134, PY + 128, { k: 0.8, l: 'nemesis' });
        if (!you && !nem) s += t(x + PW / 2, PY + 136, 'nobody', { a: 'middle', s: 15, c: 'd', it: 1 });
        if (you && nem) s += cross(x + PW - 22, PY + 46, 'r', 24);
        s += t(x + PW / 2, PY + 210, plays ? 'plays: 1' : 'no movie: 0', { a: 'middle', s: 15, c: plays ? 'a' : 'd', w: 700 });
        return frag(f, s); };
      const TT = [['A', 'B', 'out'], ['0', '0', '0'], ['0', '1', '1'], ['1', '0', '1'], ['1', '1', '0']];
      const tt = TT.map((r, i) => r.map((v, j) => t(90 + j * 70, 340 + i * 34, v, { a: 'middle', s: 18, m: 1, w: i ? 500 : 700, c: i === 0 ? 'd' : j === 2 ? (v === '1' ? 'a' : 'd') : 'p' })).join('')).join('') +
        line(60, 350, 290, 350, 'k', { sw: 1.5 }) + line(190, 316, 190, 486, 'k', { sw: 1.5 });
      const cx1 = 600, cx2 = 690, cy = 410, r = 72;
      const venn = rect(470, 316, 350, 190, '#0a0c10', 1, { rx: 8, sw: 1.2, sc: 's' }) +
        `<path d="M ${cx1 - r} ${cy} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z M ${cx2 - r} ${cy} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z" fill="${P.a}" fill-opacity=".55" fill-rule="evenodd" stroke="${P.pf}" stroke-width="2.5"/>` +
        t(cx1 - 40, cy + 6, 'A', { a: 'middle', s: 20, w: 800, c: 'i' }) + t(cx2 + 40, cy + 6, 'B', { a: 'middle', s: 20, w: 800, c: 'i' }) +
        t(cx1 + 45, cy + 6, '0', { a: 'middle', s: 18, m: 1, c: 'd', w: 700 }) + t(490, 338, '0 outside', { s: 13, c: 'd' }) +
        t(840, 380, '= 1 in A only', { s: 15, c: 'a' }) + t(840, 404, '= 1 in B only', { s: 15, c: 'a' }) + t(840, 428, '= 0 in both', { s: 15, c: 'd' }) + t(840, 452, '= 0 outside', { s: 15, c: 'd' });
      return hd('XOR, at the movies') +
        panel(1, 0, 0, 0, 0) + panel(2, 1, 1, 0, 1) + panel(2, 2, 0, 1, 1) + panel(3, 3, 1, 1, 0) +
        frag(4, tt) + frag(5, venn + t(470, 532, 'exactly one. (C has no logical XOR: no ^^.)', { s: 15, c: 'p' }));
    } });

  add({ s: 2, ti: 'Pause: 0xAA ^ 0xF5', b: '7.3',
    tech: 'Two 8-bit lilac rows, 0xAA = 1010 1010 and 0xF5 = 1111 0101, with ^ between them; the question above. ' + PAUSE + ' Step 2: the result row 0101 1111, the set bits gold (exactly one), nibble chips 5 and F under it, "= 0x5F". Step 3: the 1s of 0xF5 outlined gold; a note: where 0xF5 has a 1 the bit flipped, where it has a 0 the bit came through; that is how you toggle.',
    mo: ['0xAA ^ 0xF5 = ? (in hex)', 'Pause: 4 s.', '0101 1111 = 0x5F.', 'A 1 in the mask flips; a 0 lets it through.'],
    vo: "Your turn. Here's hex A A, and hex F five. XOR them together. What do you get, in hex? {s1} <gap 4> {s2} Column by column, mark where exactly one bit is set: zero-one-zero-one, one-one-one-one. That's 0x5F. {s3} Look again. Wherever 0xF5 has a one, the bit from 0xAA flipped. Wherever it has a zero, the bit came through untouched. That's how you toggle a bit.",
    why: 'Pause beat 1: predict an XOR, and notice that XOR with a mask flips bits.',
    svg: () => {
      const RX = 300, W = reg.w(R8);
      return hd('Your turn') + t(500, 104, '{sp|0xAA ^ 0xF5} = ?   (in hex)', { a: 'middle', s: 26, w: 700 }) +
        reg(RX, 160, { ...R8, bits: 0xAA, name: '0xAA' }) + t(RX - 108, 258, '^', { s: 26, m: 1, c: 'sp', w: 700 }) + reg(RX, 230, { ...R8, bits: 0xF5, name: '0xF5', idx: false }) +
        ringAt(1) +
        frag(2, line(RX - 4, 286, RX + W + 4, 286, 'd', { sw: 1.5 }) + reg(RX, 300, { ...R8, bits: 0x5F, idx: false, hi: [6, 4, 3, 2, 1, 0] }) +
          pill(RX + 72, 352, '5', 'sp', { s: 16, m: 1, w: 50 }) + pill(RX + 274, 352, 'F', 'sp', { s: 16, m: 1, w: 50 }) +
          t(RX + W + 18, 328, '= 0x5F', { s: 26, m: 1, c: 'sp', w: 800 }) + t(RX + W + 18, 356, 'exactly one, per column', { s: 14, c: 'a' })) +
        frag(3, reg(RX, 230, { ...R8, bits: 0xF5, only: [7, 6, 5, 4, 2, 0], hi: [7, 6, 5, 4, 2, 0] }) +
          note(190, 404, 620, 100, 'Where {a|0xF5} has a 1, the bit of 0xAA flipped.\nWhere it has a 0, the bit came through untouched.\nThat’s how you {a|toggle} a bit.', 'a', { s: 17 }));
    } });

  /* ============ S3 · Test, set, clear, toggle ============ */
  add({ s: 3, ti: 'Test and set', b: '7.4',
    tech: 'Two columns, both starting from a register at 0xAA. Left, TEST: code test = register & 0x08; rows register, mask 0x08 (bit 3 gold), result. Step 1: the mask slides in. Step 2: the result row, only bit 3 survives: 0x08; a note: 0x08, not 1; if (test) works, test == 1 would be a bug. Right, SET: register |= 0x04;. Step 3: the mask 0x04. Step 4: the result 0xAE, bit 2 gold, green ✓ over the other seven cells: unchanged.',
    mo: ['Test: AND with a one-bit mask.', 'The mask 0x08.', 'Only bit 3 survives: 0x08.', 'Set: OR in 0x04.', 'Bit 2 on; the other seven unchanged.'],
    vo: "Now four things you can do to one bit while leaving the others alone. Start with a register holding 0xAA. To test bit 3, AND it with a mask that has only bit 3 set: 0x08. {s1} Every other column of the mask is zero, so those bits come out zero. {s2} Only bit 3 survives. The result is 0x08, not one. That works in an if, which only checks zero against nonzero, but comparing it to one would be a bug. {s3} To set a bit, OR it in: register |= 0x04. {s4} Bit 2 turns on. Where the mask is zero, OR keeps what was there, so the other seven bits don't move.",
    why: 'Test and set: the two easy verbs, and the test == 1 trap.',
    svg: () => {
      const R = { ...R8, cw: 34, ch: 34 }, W = reg.w(R), LX = 116, RX = 600;
      const col_ = (x, title, src, mask, res, hiRes, f1, f2) =>
        t(x - 76, 96, title, { s: 18, w: 800, c: 'sp' }) + cc(x - 76, 108, [src], { s: 16, gut: 'r' }) +
        reg(x, 196, { ...R, bits: 0xAA, name: 'reg', ns: 15 }) + t(x + W + 10, 220, '0xAA', { s: 15, m: 1, c: 'sp' }) +
        frag(f1, reg(x, 250, { ...R, bits: mask, name: 'mask', ns: 15, idx: false, hi: [Math.log2(mask)] }) + t(x + W + 10, 274, hex(mask), { s: 15, m: 1, c: 'sp' })) +
        frag(f2, line(x - 2, 296, x + W + 2, 296, 'd', { sw: 1.4 }) + reg(x, 306, { ...R, bits: res, idx: false, hi: hiRes }) + t(x + W + 10, 330, '= ' + hex(res), { s: 17, m: 1, c: 'sp', w: 700 }));
      return hd('Test and set') +
        col_(LX, 'TEST', 'test = register & 0x08;', 0x08, 0x08, [3], 1, 2) +
        frag(2, note(40, 380, 420, 96, '{sp|0x08}, not 1: nonzero means set.\n{g|if (test)} works: it checks zero or not.\n{r|test == 1} would be a bug.', 'sp', { s: 17 })) +
        col_(RX, 'SET', 'register |= 0x04;', 0x04, 0xAE, [2], 3, 4) +
        frag(4, [7, 6, 5, 4, 3, 1, 0].map(b => check(reg.cx(RX, R, b), 372, 'g', 18)).join('') + t(RX, 404, 'the other seven: {g|unchanged}', { s: 17 }) +
          t(RX, 432, 'where the mask is 0, OR keeps the bit', { s: 15, c: 'd' }));
    } });

  add({ s: 3, ti: 'Clear', b: '7.4',
    tech: 'Code: register &= ~0x08; and its long form register = register & ~bit; (dim). Rows: register 0xAA; step 1 the mask 0x08 (bit 3 gold); step 2 the mask flipped under ~: 1111 0111 = 0xF7 (8 bits), bit 3 the only 0, gold; step 3 the AND: result 1010 0010 = 0xA2, bit 3 empty and gold-outlined. Step 4: a lilac note on the right: flip the mask first, then AND.',
    mo: ['Clear: register &= ~0x08.', 'The mask: bit 3.', 'NOT flips it: 0xF7.', 'AND: bit 3 cleared, 0xA2.', 'Flip the mask first, then AND.'],
    vo: "Clearing takes one more step: register &= ~0x08. {s1} Start with the mask: only bit 3. {s2} NOT flips it: every bit is one except bit 3. 0xF7, in eight bits. {s3} AND the register with that. Every bit comes through except bit 3, which becomes zero. The register holds 0xA2. {s4} This is the one people get wrong. Flip the mask first, then AND.",
    why: 'Clear, the verb that needs both NOT and AND.',
    svg: () => {
      const R = { ...R8, cw: 40, ch: 34 }, W = reg.w(R), X = 200;
      return hd('Clear') + cc(40, 76, ['register &= ~0x08;'], { s: 18, gut: 'r' }) + cap(300, 104, 'the long way:  register = register & ~bit;', { s: 14, m: 1 }) +
        reg(X, 168, { ...R, bits: 0xAA, name: 'register', ns: 15 }) + t(X + W + 14, 191, '0xAA', { s: 16, m: 1, c: 'sp' }) +
        frag(1, reg(X, 226, { ...R, bits: 0x08, name: '0x08', ns: 15, idx: false, hi: [3] }) + t(X + W + 14, 249, 'the mask', { s: 15, c: 'd' })) +
        frag(2, reg(X, 284, { ...R, bits: 0xF7, name: '~0x08', ns: 15, idx: false, hi: [3] }) + t(X + W + 14, 307, '= 0xF7  (8 bits)', { s: 15, m: 1, c: 'sp' })) +
        frag(3, t(X - 100, 360, '&', { s: 22, m: 1, c: 'sp', w: 700 }) + line(X - 2, 330, X + W + 2, 330, 'd', { sw: 1.4 }) +
          reg(X, 342, { ...R, bits: 0xA2, idx: false, hi: [3] }) + t(X + W + 14, 366, '= 0xA2', { s: 18, m: 1, c: 'sp', w: 700 }) +
          [7, 6, 5, 4, 2, 1, 0].map(b => check(reg.cx(X, R, b), 412, 'g', 16)).join('') + t(X, 440, 'bit 3 cleared; nothing else moved', { s: 16, c: 'p' })) +
        frag(4, note(680, 410, 280, 92, 'Clearing is the one\npeople get wrong:\n{a|flip the mask first, then AND.}', 'sp', { s: 16 }));
    } });

  const TOG = ['test = register & bit;', 'if (test) {                    // bit is set, need to clear it', '    register = register & ~bit;',
    '} else {                       // bit is not set, need to set it', '    register = register | bit;', '}'];
  add({ s: 3, ti: 'Toggle', b: '7.4',
    tech: 'Top: the long way, the source\'s six-line if/else card (14 px), comments on the if and else lines, labelled "the long way: test, then clear or set". Step 1: the card dims; a gold arrow to the one-liner register ^= 0x08; (18 px). Step 2: rows: register 0xAA → after one ^= 0x08: 0xA2 (bit 3 gold, now 0). Step 3: after another: 0xAA (bit 3 back). Step 4: caption: five lines become one; XOR flips exactly the bits in the mask.',
    mo: ['The long way: test, then clear or set.', 'The short way: one XOR.', 'Bit 3 was 1: it turns off.', 'Again: it comes back.', 'Five lines become one.'],
    vo: "Toggling is where XOR earns its place. The long way: test the bit; if it's set, clear it, otherwise set it. A branch and five lines. {s1} The short way is one line: register ^= 0x08. {s2} Bit 3 was one, so XOR sees two ones and outputs zero. {s3} Run it again, and it comes back. The mask's other bits are zero, so nothing else changes. {s4} Five lines become one. XOR flips exactly the bits in the mask.",
    why: 'Toggle, and the payoff of XOR.',
    svg: () => {
      const R = { ...R8, cw: 34, ch: 30 }, X = 230, W = reg.w(R);
      return hd('Toggle') + cc(40, 92, TOG, { s: 14, gut: 'rrrrrr', title: 'the long way: test, then clear or set' }) +
        frag(1, rect(36, 88, 570, 152, COVER, 0.6, { rx: 10 }) + arr(610, 165, 668, 165, 'a', { sw: 2.5 }) + cc(680, 140, ['register ^= 0x08;'], { s: 18, gut: 'r', bc: 'a' }) +
          cap(680, 214, 'the short way', { s: 14 }) +
          reg(X, 286, { ...R, bits: 0xAA, name: 'register', ns: 15, hi: [3] }) + t(X + W + 14, 307, '0xAA', { s: 16, m: 1, c: 'sp' })) +
        frag(2, reg(X, 344, { ...R, bits: 0xA2, name: '^= 0x08', ns: 15, idx: false, hi: [3] }) + t(X + W + 14, 365, '0xA2', { s: 16, m: 1, c: 'sp' }) + cap(X + W + 80, 365, '1 ^ 1 = 0: off', { s: 15, c: 'a' })) +
        frag(3, reg(X, 396, { ...R, bits: 0xAA, name: '^= 0x08', ns: 15, idx: false, hi: [3] }) + t(X + W + 14, 417, '0xAA', { s: 16, m: 1, c: 'sp' }) + cap(X + W + 80, 417, '0 ^ 1 = 1: on again', { s: 15, c: 'a' })) +
        frag(4, t(500, 480, 'Five lines become one.', { a: 'middle', s: 22, w: 800 }) + t(500, 512, 'XOR flips exactly the bits in the mask.', { a: 'middle', s: 18, c: 'sp' }));
    } });

  add({ s: 3, ti: 'Pause: three lines on 0xAA', b: '7.4',
    tech: 'Left: the question and a three-line card (18 px, lilac gutter): register |= 0x04; register &= ~0x08; register ^= 0x01;. Right: the register row at 0xAA. ' + PAUSE + ' Steps 2–4: a result row per line, one cell changing each time (gold): bit 2 fills → 0xAE; bit 3 empties → 0xA6; bit 0 fills → 0xA7; a matching gold highlight bar on each code line. Step 5: green ✓ under the five untouched columns (bits 7, 6, 5, 4, 1).',
    mo: ['Starts at 0xAA: what after three lines?', 'Pause: 4 s.', '|= 0x04 sets bit 2: 0xAE.', '&= ~0x08 clears bit 3: 0xA6.', '^= 0x01 toggles bit 0: 0xA7.', 'Five bits never moved.'],
    vo: "Your turn again. The register starts at hex A A. Set with |= 0x04, clear with &= ~0x08, toggle with ^= 0x01. What does it hold at the end? {s1} <gap 4> {s2} |= 0x04 sets bit 2: 0xAE. {s3} &= ~0x08 clears bit 3: 0xA6. {s4} ^= 0x01 toggles bit 0, which was zero: 0xA7. {s5} Three operations, three bits, and bits 7, 6, 5, 4 and 1 never moved. That's the whole job.",
    why: 'Pause beat 2: run set, clear and toggle by hand.',
    svg: () => {
      const X = 520, R = { ...R8, cw: 38, ch: 34 }, W = reg.w(R), L = ['register |= 0x04;', 'register &= ~0x08;', 'register ^= 0x01;'];
      const row = (f, y, v, nm, b) => frag(f, reg(X, y, { ...R, bits: v, name: nm, ns: 15, idx: false, hi: [b] }) + t(X + W + 12, y + 23, hex(v), { s: 17, m: 1, c: 'sp', w: 700 }) +
        cc(40, 214, L, { s: 18, only: 'hl', hl: [f - 2] }));
      return hd('Your turn') + t(40, 110, 'The register starts at {sp|0xAA}.', { s: 21, w: 700 }) + t(40, 140, 'What does it hold after these three lines?', { s: 19 }) +
        cc(40, 214, L, { s: 18, gut: 'rrr' }) +
        reg(X, 196, { ...R, bits: 0xAA, name: 'start', ns: 15 }) + t(X + W + 12, 219, '0xAA', { s: 17, m: 1, c: 'sp' }) +
        ringAt(1) +
        row(2, 252, 0xAE, '|= 0x04', 2) + row(3, 304, 0xA6, '&= ~0x08', 3) + row(4, 356, 0xA7, '^= 0x01', 0) +
        frag(5, [7, 6, 5, 4, 1].map(b => check(reg.cx(X, R, b), 422, 'g', 18)).join('') + t(X, 456, 'bits 7, 6, 5, 4 and 1 never moved', { s: 17, c: 'g' }) +
          t(40, 470, 'Three operations, three bits,', { s: 19, w: 700 }) + t(40, 496, 'everything else left alone.', { s: 19, w: 700 }));
    } });

  /* ============ S4 · Making the pin an output ============ */
  add({ s: 4, ti: 'Driving a pin: two steps', b: '7.5',
    tech: 'Left: an mcu with pins IO1_0 … IO1_3 on its right; IO1_2 → LED (vertical) → resistor → ground. Step 1: four name tags around the pin, GPIO · DIO · I/O pin · GIO, "same thing". Step 2: chip 1. make the pin an output (an "output" chip by the pin). Step 3: chip 2. drive it high (on) / low (off): the trace turns gold, the LED lights, HIGH chip. Step 4: a dim note: an LED can be wired to light on low (inverted logic); not here.',
    mo: ['Pins software can read or drive.', 'GPIO, DIO, I/O pin, GIO.', '1. Make the pin an output.', '2. Drive it high: on.', 'Inverted logic: not here.'],
    vo: "Back to the LED. Most processors have pins that software can read, as inputs, or drive, as outputs. {s1} They're called I/O pins, GPIO, D-I-O, or occasionally G-I-O. Same thing. {s2} Driving an LED takes two steps. First, make the pin an output. {s3} Then drive it high for on, and low for off. {s4} An LED can also be wired to light when the pin is low: inverted logic, a classic trap that comes back below. Here, high means on.",
    why: 'The two steps every LED needs, before any register names.',
    svg: () => {
      const MX = 90, MY = 150, MO = { pins: { r: ['IO1_0', 'IO1_1', 'IO1_2', 'IO1_3'] }, sub: 'processor' };
      const [px, py] = mcu.pin(MX, MY, MO, 'r', 2), X = 380;
      const tr = c => wire([[px, py], [X, py], [X, py + 32]], { c });
      return hd('Driving a pin: two steps') +
        mcu(MX, MY, MO) + tr() + led(X, py + 64, { v: 1, l: 'LED' }) + wire([[X, py + 96], [X, py + 112]]) + res(X, py + 144, { v: 1 }) + gnd(X, py + 176) +
        frag(1, pill(250, 92, 'GPIO', 'cu', { s: 14, m: 1 }) + pill(330, 92, 'DIO', 'cu', { s: 14, m: 1 }) + pill(400, 92, 'I/O pin', 'cu', { s: 14, m: 1 }) + pill(500, 92, 'GIO', 'cu', { s: 14, m: 1 }) +
          t(580, 112, 'same thing', { s: 15, c: 'd', it: 1 }) + line(px + 4, py - 8, 330, 124, 'cu', { sw: 1.4, dash: 1 })) +
        frag(2, box(540, 180, 400, 64, 'ex', { fo: 0.08 }) + t(560, 220, '1.  make the pin an {ex|output}', { s: 20, w: 700 }) + chip(px - 96, MY + 160, 'output')) +
        frag(3, box(540, 262, 400, 64, 'a', { fo: 0.08 }) + t(560, 302, '2.  drive it {a|high} (on) / low (off)', { s: 20, w: 700 }) +
          tr('a') + led(X, py + 64, { v: 1, on: 1, c: 'r', l: 'LED' }) + chip(X + 24, py + 6, 'high')) +
        frag(4, note(540, 360, 400, 80, 'An LED can be wired to light when the\npin is {a|low}: inverted logic. Not here.', 's', { s: 16 }));
    } });

  add({ s: 4, ti: 'Reading the schematic', b: '7.5',
    tech: 'The schematic redrawn: a slate 12-pin package, numbers over the copper stubs outside the box, names inside. Left 1 VCC (to 3V3), 2 IO1_0/MOSI, 3 RESET (overbar), 4 IO1_1/MISO, 5 IO2_0/ADC0, 6 GND (to ground). Right 12 ADC3/IO2_3, 11 IO1_3, 10 SCLK/IO1_2, 9 ADC2/IO2_2, 8 AREF, 7 ADC1/IO2_1. Step 1: a trace from pin 10 to the LED anode, then 1 kΩ, then ground. Step 2: pin 10 boxed: the number 10 with a grey ✗ (where it is on the package), the name SCLK/IO1_2 with a lilac ✓ (what the software calls it). Step 3: the name split: SCLK dimmed (SPI, another peripheral sharing the pin), IO1_2 → port 1 · pin 2. Step 4: IO1_0 and IO1_1 gold inside the package: counting starts at 0; pin 2 ⇒ bit 2 ⇒ 1 << 2 = 0x04.',
    mo: ['Numbers outside, names inside.', 'The LED hangs off pin 10.', 'Not the number: the name.', 'SCLK / IO1_2: a shared pin; port 1, pin 2.', 'Pin 2 ⇒ bit 2 ⇒ 0x04.'],
    vo: "To find the pin, read the schematic. Here's the processor as a box with twelve pins. The numbers outside say where each pin sits on the package; the names inside say what it does. {s1} The LED hangs off pin 10, then through a one-kilohm resistor to ground. So the pin drives high to light it. {s2} The software doesn't care about the number 10. It needs the name: S-C-L-K slash I-O-one-two. {s3} That name is shared. S-C-L-K is the SPI clock, another peripheral that can use this pin. I-O-one-two means port 1, pin 2. The manual says which is the default; assume plain I/O. {s4} Port 1 also has pins zero and one, so counting starts at zero. Pin 2 means bit 2: one shifted left by two, 0x04.",
    why: 'Pin name versus pin number, and where the bit number comes from.',
    svg: () => {
      const X = 140, Y = 140, [px, py] = spin(X, Y, 'r', 2), RP = 580;
      return hd('Reading the schematic') + schem(X, Y) +
        frag(1, ledOff(X, Y, 2, 500, { ly: py + 70 })) +
        frag(2, rect(px - 28, py - 22, 28, 18, 'd', 0, { rx: 4, sw: 1.6, dash: 1 }) + rect(X + 160, py - 12, 94, 24, 'sp', 0, { rx: 4, sw: 2 }) +
          cross(RP + 10, 122, 'd', 20) + t(RP + 32, 120, '10: the pin {d|number}', { s: 17, c: 'p' }) + cap(RP + 32, 142, 'where it is on the package', { s: 14 }) +
          check(RP + 10, 182, 'sp', 20) + t(RP + 32, 180, 'SCLK/IO1_2: the pin {sp|name}', { s: 17, c: 'p' }) + cap(RP + 32, 202, 'what the software calls it', { s: 14 })) +
        frag(3, t(RP, 256, 'SCLK', { s: 20, m: 1, c: 'd', w: 700 }) + cap(RP + 70, 256, 'the SPI clock: another', { s: 14 }) + cap(RP + 70, 274, 'peripheral sharing this pin', { s: 14 }) +
          t(RP, 312, 'IO1_2', { s: 20, m: 1, c: 'sp', w: 700 }) + arr(RP + 70, 306, RP + 100, 306, 'd', { sw: 2, h: 8 }) +
          pill(RP + 108, 292, 'port 1', 'cu', { s: 14 }) + pill(RP + 196, 292, 'pin 2', 'cu', { s: 14 }) +
          cap(RP, 348, 'default function: in the manual (assume I/O)', { s: 14 })) +
        frag(4, rect(X + 6, spin(X, Y, 'l', 1)[1] - 11, 90, 22, 'a', 0.15, { rx: 4, sw: 1.5 }) + rect(X + 6, spin(X, Y, 'l', 3)[1] - 11, 90, 22, 'a', 0.15, { rx: 4, sw: 1.5 }) +
          t(RP, 404, 'IO1_0, IO1_1, {sp|IO1_2}: counting starts at 0', { s: 16 }) +
          t(RP, 446, 'pin 2 ⇒ bit 2 ⇒ {sp|1 << 2 = 0x04}', { s: 20, m: 1, w: 700 }));
    } });

  add({ s: 4, ti: 'Finding the direction register', b: '7.5',
    tech: 'Top left: a manual page with the word "direction" highlighted gold. Step 1: the hardcoded line *((int*)0x0070C1) |= (1 << 2); on a card, a red ✗ and "please don\'t". Step 2: P1DIR |= BIT2; // set IO1_2 to be an output, labelled MSP430 · 16-bit; a compact lilac row beside it, bit 2 filling gold. Step 3: DDRB |= 0x4; // set IOB_2 to be an output, ATtiny · 8-bit, the same row. Step 4: the 32-bit STM32F103 slot is a note, not code: a 32-cell row grouped in 4-bit fields per pin (pin 7 … pin 0), pin 2\'s field (bits 8–11) gold: this chip packs 4 configuration bits per pin: a field, not one bit. Step 5: closing line.',
    mo: ['Search the manual for “direction”.', 'A raw address: please don’t.', 'MSP430: P1DIR |= BIT2.', 'ATtiny: DDRB |= 0x4.', 'STM32: a 4-bit field per pin.', 'One register says which way the pin points.'],
    vo: "Next, find the register that makes the pin an output. Look in the manual under I/O configuration or I/O ports, or search for the word direction. {s1} You could write straight to the address: cast it to a pointer and OR in bit 2. Please don't. {s2} Use the vendor's header, or write one, so registers read like variables. On a sixteen-bit MSP430: P1DIR |= BIT2. {s3} On an eight-bit ATtiny: D-D-R-B |= 0x4. A different name, the same bit. {s4} A thirty-two-bit STM32 is different: it packs four configuration bits per pin, so pin 2's setting is a field, bits 8 to 11, not one bit. {s5} Different names, different widths, one idea: a register says which way the pin points.",
    why: 'Named registers instead of raw addresses, and how chips differ.',
    svg: () => {
      const RX = 510, RR = { ...RS };
      const R32 = { n: 32, cw: 12, ch: 22, gap: 1, ng: 8, idx: false, vals: false };
      const fields = [7, 6, 5, 4, 3, 2, 1, 0].map(p => ({ hi: p * 4 + 3, lo: p * 4, l: 'pin ' + p, c: p === 2 ? 'a' : 'd' }));
      return hd('Finding the direction register') + manual(40, 76, { word: 'direction' }) +
        frag(1, cc(170, 92, ['*((int*)0x0070C1) |= (1 << 2);'], { s: 15 }) + cross(500, 118, 'r', 30) + t(526, 116, 'please don’t', { s: 17, c: 'r', w: 700 })) +
        frag(2, cc(40, 216, ['P1DIR |= BIT2;   // set IO1_2 to be an output'], { s: 15, gut: 'r' }) + t(42, 208, 'MSP430 · 16-bit', { s: 13, c: 'd' }) +
          reg(RX, 220, { ...RR, bits: 0x04, hi: [2], idx: false })) +
        frag(3, cc(40, 288, ['DDRB |= 0x4;     // set IOB_2 to be an output'], { s: 15, gut: 'r' }) + t(42, 280, 'ATtiny · 8-bit', { s: 13, c: 'd' }) +
          reg(RX, 292, { ...RR, bits: 0x04, hi: [2], idx: false })) +
        frag(4, t(42, 354, 'STM32F103 · 32-bit', { s: 13, c: 'd' }) + box(40, 362, 920, 108, 's', { fo: 0.05, rx: 8, sw: 1.4 }) +
          t(60, 392, 'This chip packs {a|4 configuration bits per pin}: a field, not one bit.', { s: 17 }) +
          reg(60, 408, { ...R32, bits: 0, hi: [11, 10, 9, 8], fields }) + t(560, 424, 'pin 2: bits 8–11', { s: 15, c: 'a', w: 700 })) +
        frag(5, t(500, 516, 'Different names, different widths: {sp|one register says which way the pin points.}', { a: 'middle', s: 18, w: 700 }));
    } });

  add({ s: 4, ti: 'Read, modify, write', b: '7.5',
    tech: 'Top: P1DIR |= BIT2; and a gold timeline with four ticks: read, modify, (something else), write. Two rows of compact 8-bit cells under the ticks: "register" (top) and "our copy" (bottom). Step 1: read: register 0x00 copied down. Step 2: modify: copy | 0x04 = 0x04, bit 2 gold. Step 3: a rose bolt between modify and write: an interrupt sets bit 5: register 0x20 (bit 5 rose). Step 4: write: the copy goes up, register 0x04; bit 5 lost, red ✗. Step 5: caption: atomic: nothing may happen between the read and the write.',
    mo: ['|= is three steps.', 'Read.', 'Modify.', 'Something else runs: bit 5 set.', 'Write: bit 5 wiped out.', 'Atomic.'],
    vo: "That or-equals looks like one operation, but it's three. {s1} Read the register into the processor. {s2} Modify the copy: OR in bit 2. {s3} Now suppose an interrupt handler runs right here, and sets bit 5 of the same register. {s4} Our write lands with the old copy, and bit 5 is wiped out. {s5} So a read-modify-write must be atomic: nothing may happen between the read and the write.",
    why: 'Read-modify-write, and why it must not be interrupted.',
    svg: () => {
      const R = { n: 8, cw: 16, ch: 24, gap: 2, ng: 5, idx: false, ds: 13 }, W = reg.w(R);
      const TX = [205, 425, 630, 850], TY = 170, RY = 236, CY = 356;
      const at = (k, y, v, o = {}) => reg(TX[k] - W / 2, y, { ...R, bits: v, ...o }) + t(TX[k], y + 46, hex(v), { a: 'middle', s: 15, m: 1, c: 'sp', w: 700 });
      return hd('Read, modify, write') + cc(40, 70, ['P1DIR |= BIT2;'], { s: 18, gut: 'r' }) +
        line(70, TY, 930, TY, 'a', { sw: 2 }) + TX.map((x, k) => line(x, TY - 8, x, TY + 8, 'a', { sw: 2.5 }) +
          t(x, TY - 16, ['read', 'modify', 'meanwhile…', 'write'][k], { a: 'middle', s: 16, c: k === 2 ? 'rd' : 'a', w: 700 })).join('') +
        t(40, RY + 17, 'register', { s: 14, c: 'sp', w: 700 }) + t(40, CY + 17, 'our copy', { s: 14, c: 'ex', w: 700 }) +
        frag(1, at(0, RY, 0x00) + arr(TX[0], RY + 54, TX[0], CY - 6, 'd', { sw: 2, h: 8 }) + at(0, CY, 0x00)) +
        frag(2, at(1, CY, 0x04, { hi: [2] }) + t(TX[1], CY - 12, '| 0x04', { a: 'middle', s: 14, m: 1, c: 'sp' })) +
        frag(3, path(`M ${TX[2] + 4} ${TY + 14} l -12 22 h 12 l -10 24`, 'rd', { sw: 3 }) + at(2, RY + 36, 0x20, { hi: { 5: 'rd' } }) + t(TX[2], RY + 106, 'other code sets bit 5', { a: 'middle', s: 14, c: 'rd' })) +
        frag(4, arr(TX[3], CY - 6, TX[3], RY + 58, 'ex', { sw: 2, h: 8 }) + at(3, CY, 0x04, { hi: [2] }) + at(3, RY, 0x04) +
          cross(TX[3] - W / 2 + reg.cx(0, R, 5), RY - 6, 'r', 20) + t(TX[3], RY - 30, 'bit 5 lost', { a: 'middle', s: 14, c: 'r', w: 700 })) +
        frag(5, box(40, 456, 920, 56, 'sp', { fo: 0.06 }) + t(500, 491, '{a|atomic}: nothing may happen between the read and the write.', { a: 'middle', s: 20, w: 700 }));
    } });

  /* ============ S5 · On, off, blink ============ */
  const ON = ['GPIOA->ODR |= (1 << 2); // IOA_2 high', 'P1OUT |= BIT2;          // IO1_2 high', 'PORTB |= 0x4;           // IOB_2 high'];
  add({ s: 5, ti: 'Turning it on', b: '7.6',
    tech: 'Three code lines (16 px, lilac gutter) appear one per step, each with its chip label (STM32F103, MSP430, ATtiny) and a small lit LED beside it. Above: "same pattern, a different register: the output register". Step 4: a two-column strip: direction register (P1DIR, DDRB) vs output register (P1OUT, PORTB, ODR), both "bit 2".',
    mo: ['The output register.', 'STM32F103.', 'MSP430.', 'ATtiny.', 'Direction, then output: bit 2 both times.'],
    vo: "Turning the LED on is the same pattern, on the output register. {s1} On the STM32: G-P-I-O-A arrow O-D-R |= (1 << 2). {s2} On the MSP430: P1OUT |= BIT2. {s3} On the ATtiny: port B |= 0x4. {s4} So each chip has two registers for this pin, one for direction and one for output, and both times it's bit 2.",
    why: 'On is the same set-a-bit move, on the output register.',
    svg: () => {
      const Y = 120, S = 17, w = cc.size(ON, S).w;
      const row = (f, i, lab) => frag(f, cc(40, Y + i * 64, [ON[i]], { s: S, gut: 'r' }) + t(42, Y + i * 64 - 8, lab, { s: 13, c: 'd' }) + led(w + 110, Y + i * 64 + 22, { on: 1, c: 'r' }));
      return hd('Turning it on') + t(40, 84, 'Same pattern, a different register: the {sp|output register}.', { s: 18 }) +
        row(1, 0, 'STM32F103') + row(2, 1, 'MSP430') + row(3, 2, 'ATtiny') +
        frag(4, box(40, 340, 440, 140, 'ex', { fo: 0.05 }) + t(60, 372, 'direction register', { s: 18, w: 700, c: 'ex' }) + t(60, 404, 'P1DIR · DDRB', { s: 17, m: 1, c: 'sp' }) + t(60, 436, 'which way the pin points', { s: 15, c: 'd' }) +
          box(520, 340, 440, 140, 'a', { fo: 0.05 }) + t(540, 372, 'output register', { s: 18, w: 700, c: 'a' }) + t(540, 404, 'P1OUT · PORTB · ODR', { s: 17, m: 1, c: 'sp' }) + t(540, 436, 'high or low', { s: 15, c: 'd' }) +
          t(500, 518, 'bit 2, both times', { a: 'middle', s: 18, w: 700, c: 'sp' }));
    } });

  const DEFS = ['#define PERIPH_BASE      0x40000000UL', '#define APB2PERIPH_BASE  (PERIPH_BASE + 0x00010000UL)', '#define GPIOA_BASE       (APB2PERIPH_BASE + 0x00000800UL)', '#define GPIOA            ((GPIO_TypeDef *)GPIOA_BASE)'];
  const SLOTS = ['CRL', 'CRH', 'IDR', 'ODR', 'BSRR', 'BRR', 'LCKR'];
  add({ s: 5, ti: 'Where GPIOA comes from', b: '7.6',
    tech: 'Top left: the vendor header\'s four defines (14 px). Step 1: a lilac ledger on the right: 0x40000000 + 0x00010000 + 0x00000800 = 0x40010800 (GPIOA_BASE). Step 2: the port\'s struct as a memory strip of seven 4-byte slots (CRL, CRH, IDR, ODR, BSRR, BRR, LCKR, each 32-bit) with offsets +0x00 … +0x18, starting at 0x40010800. Step 3: a gold arrow "GPIOA->ODR" lands on the ODR slot: 0x4001080C. Step 4: the hardcoded line flickers in with its ✗ (same thing, minus the names) and the closing caption.',
    mo: ['The vendor header builds the address.', '0x40010800.', 'A struct laid over it.', '->ODR: 0x4001080C.', 'An address with names on it.'],
    vo: "Where does a name like G-P-I-O-A come from? The vendor's header. A few defines build the address. {s1} Add them up, and G-P-I-O-A's registers start at 0x40010800. {s2} G-P-I-O-A is that address, cast to a pointer to a struct. The struct lays out the port's registers in order, four bytes each: C-R-L, C-R-H, I-D-R, O-D-R, and three more. Grouping them lets you treat one port like another. {s3} So arrow O-D-R is twelve bytes in: 0x4001080C. {s4} A name is just an address with a struct laid over it, and the header does the arithmetic. A hardcoded address is the same thing, minus the names.",
    why: 'Demystifies the vendor header: names are addresses plus a struct.',
    svg: () => {
      const SX = 60, SY = 330, SWd = 122, LX = 640;
      const led_ = (y, a, b, c) => t(LX, y, a, { s: 17, m: 1, c: c || 'sp', w: 700 }) + (b ? t(LX + 140, y, b, { s: 14, m: 1, c: 'd' }) : '');
      return hd('Where GPIOA comes from') + cc(40, 76, DEFS, { s: 14, gut: 'rrrr', title: '' }) +
        frag(1, led_(110, '  0x40000000', 'PERIPH_BASE') + led_(136, '+ 0x00010000', '') + led_(162, '+ 0x00000800', '') + line(LX, 172, LX + 136, 172, 'sp', { sw: 1.5 }) +
          led_(196, '= 0x40010800', 'GPIOA_BASE', 'a')) +
        frag(2, t(SX, SY - 34, 'the port’s registers, as a struct: seven 32-bit fields, in order', { s: 15, c: 'p' }) + t(SX, SY - 10, '0x40010800', { s: 13, m: 1, c: 'a' }) +
          SLOTS.map((s, i) => box(SX + i * (SWd + 4), SY, SWd, 54, 'sp', { fo: i === 3 ? 0.2 : 0.07, rx: 4, sw: 1.5, l: s, ls: 16, lm: 1 }) +
            t(SX + i * (SWd + 4) + SWd / 2, SY + 74, '+' + hex(i * 4), { a: 'middle', s: 13, m: 1, c: 'd' })).join('')) +
        frag(3, arr(SX + 3 * (SWd + 4) + SWd / 2, 252, SX + 3 * (SWd + 4) + SWd / 2, SY - 4, 'a', { sw: 2.5 }) + t(SX + 3 * (SWd + 4) + SWd / 2 + 12, 262, 'GPIOA->ODR', { s: 15, m: 1, c: 'a', w: 700 }) +
          t(SX + 3 * (SWd + 4) + SWd / 2, SY + 100, '= 0x4001080C', { a: 'middle', s: 18, m: 1, c: 'a', w: 800 })) +
        frag(4, cc(40, 460, ['*((int*)0x0070C1) |= (1 << 2);'], { s: 14 }) + cross(370, 486, 'r', 24) + cap(392, 486, 'same thing, minus the names', { s: 15 }) +
          t(960, 486, 'An address, with a struct laid over it.', { a: 'end', s: 17, w: 700, c: 'sp' }));
    } });

  const OFF = ['GPIOA->ODR &= ~(1 << 2); // IOA_2 low', 'P1OUT &= ~(BIT2);        // IO1_2 low', 'PORTB &= ~0x4;           // IOB_2 low'];
  add({ s: 5, ti: 'Off, and blink', b: '7.6',
    tech: 'Top left: the three "off" lines (14 px, lilac gutter), the STM32 comment corrected to IOA_2. Step 1: a dark LED beside them and "~0x4 = 0xFB: bit 2 cleared". Step 2: left, the blink loop as a blue cycle: direction (once) → on → wait → off → wait → back. Step 3: right, the scope: the LED pin as a gold square wave, each half labelled "wait". Step 4: a second channel squeezed into a blur, a "delay" slider dragged left, an eye with a "?". Step 5: gold sums, captioned "for example": 1 MHz × 50 ms = 50,000 cycles (a quick flicker); 1 MHz × 0.5 s = 500,000 cycles.',
    mo: ['Off: clear bit 2.', 'The LED goes dark.', 'Blink: on, wait, off, wait.', 'On a scope: a square wave.', 'Too short a wait: a blur.', 'For example: 500,000 cycles.'],
    vo: "Off is a clear with the same mask: and-equals NOT bit 2. {s1} Bit 2 empties, and the LED goes dark. {s2} Now blink. Set the direction once, then loop forever: on, wait, off, wait the same. {s3} On a scope, the pin is a square wave: high for one wait, low for the next. {s4} Make the wait too short, and the wave squeezes faster than your eye can follow. The LED doesn't blink; it just looks dim. {s5} The delay needs at least tens of thousands of cycles. For example, at 1 MHz, fifty thousand cycles is 50 ms, a quick flicker. A calm half-second on, half-second off takes five hundred thousand.",
    why: 'Off, and why a blink needs a long, deliberate delay.',
    svg: () => {
      const SX = 520, SY = 210, SW = 420, SH = 190;
      const step_ = (x, y, w, l, c) => box(x, y, w, 36, c, { fo: 0.12, rx: 8, l, ls: 15 });
      return hd('Off, and blink') + cc(40, 76, OFF, { s: 14, gut: 'rrr' }) +
        frag(1, led(490, 108, { c: 'r' }) + t(570, 104, '~0x4 = 0xFB', { s: 15, m: 1, c: 'sp' }) + cap(570, 126, 'bit 2 cleared: off', { s: 14 })) +
        frag(2, t(40, 214, 'blink', { s: 16, c: 'ex', w: 700 }) + step_(40, 226, 200, 'direction (once)', 'ex') + arr(140, 262, 140, 280, 'd', { sw: 2, h: 7 }) +
          step_(40, 282, 200, 'LED on', 'ex') + arr(140, 318, 140, 336, 'd', { sw: 2, h: 7 }) + step_(40, 338, 200, 'wait', 'a') + arr(140, 374, 140, 392, 'd', { sw: 2, h: 7 }) +
          step_(40, 394, 200, 'LED off', 'ex') + arr(140, 430, 140, 448, 'd', { sw: 2, h: 7 }) + step_(40, 450, 200, 'wait', 'a') +
          path('M 240 468 H 290 V 300 H 248', 'ex', { sw: 2 }) + arr(262, 300, 244, 300, 'ex', { sw: 2, h: 8 }) + cap(300, 390, 'forever', { s: 14, it: 1 })) +
        frag(3, scope(SX, SY, SW, SH, {}) + t(SX + 10, SY + 20, 'CH1 LED pin', { s: 13, m: 1, c: 'a', w: 700 }) +
          wave(SX + 20, SY + 34, SW - 40, 50, '10101010') + [0, 1].map(k => t(SX + 20 + (k + 0.5) * (SW - 40) / 8, SY + 102, 'wait', { a: 'middle', s: 13, c: 'a' })).join('')) +
        frag(4, t(SX + 10, SY + 124, 'CH2 too short', { s: 13, m: 1, c: 'a', w: 700 }) + wave(SX + 20, SY + 132, SW - 40, 44, '1010101010101010101010101010101010101010', { sw: 1.6 }) +
          line(SX + 40, SY + SH + 30, SX + 200, SY + SH + 30, 'k', { sw: 4 }) + dot(SX + 60, SY + SH + 30, 9, 'a') + arr(SX + 130, SY + SH + 30, SX + 76, SY + SH + 30, 'a', { sw: 2, h: 8 }) +
          t(SX + 210, SY + SH + 35, 'delay', { s: 14, c: 'a' }) + eye(SX + 300, SY + SH + 30, 1) + t(SX + 330, SY + SH + 35, 'just dim', { s: 14, c: 'd' })) +
        frag(5, box(SX, 470, SW, 64, 'a', { fo: 0.06, rx: 8, sw: 1.4 }) + t(SX + 14, 488, 'for example', { s: 13, c: 'd', it: 1 }) +
          t(SX + 14, 508, '1 MHz × 50 ms = 50,000 cycles: a flicker', { s: 15, m: 1, c: 'a' }) + t(SX + 14, 527, '1 MHz × 0.5 s = 500,000 cycles: calm', { s: 15, m: 1, c: 'a' }));
    } });

  /* ============ S6 · When the LED won't light ============ */
  const CHECKS = ['check your math', 'shared pin?', 'pin configuration', 'is your code running?', 'inverted logic', 'hardware'];
  const checklist = on => CHECKS.map((c, i) => { const y = 100 + i * 58, lit = on.includes(i);
    return box(40, y, 270, 44, lit ? 'r' : 'k', { fo: lit ? 0.1 : 0.04, rx: 8, sw: lit ? 2 : 1.4 }) + t(60, y + 28, String(i + 1), { s: 18, w: 800, c: lit ? 'r' : 'd' }) + t(88, y + 28, c, { s: 17, c: lit ? 'i' : 'd', w: lit ? 700 : 500 }); }).join('');
  add({ s: 6, ti: "When the LED won't light", b: '7.7',
    tech: 'Left: the six-item checklist (dim), a dark LED icon under it. Each step lights one item (red outline) and draws its vignette on the right. Step 1: a code card P1OUT |= (1 << 3); with the 3 struck red and "meant 1 << 2"; a compact row with bit 3 lit red and bit 2 dashed gold; a plug icon "power?" and "right pin on the schematic?". Step 2: the pin name split SCLK | IO1_2, a toggle switched to I/O: an alternate function set in a configuration register? Step 3: a manual page and a clock feeding an "I/O" block: extra setup (power control), a feature on by default (not an interrupt by accident), low-power subsystems off, clocks; compare with the vendor’s examples.',
    mo: ['The LED stays dark: work by elimination.', '1. Check your math, the pin, the power.', '2. Is the pin shared?', '3. Does the pin need more setup?'],
    vo: "The LED won't light. With a JTAG debugger you'd step through and look. Without one, work by elimination, cheapest question first. {s1} One: check your math. Typos in hex and shifts are among the hardest bugs to see: a shift by three when you meant two lights the wrong bit. Check it's the right pin on the schematic, and that the board has power. You'd be surprised. {s2} Two: is the pin shared? If an alternate function, like the SPI clock, is switched on in a configuration register, the pin isn't plain I/O. {s3} Three: does the pin need more setup? A power control, or a feature that's on by default: don't make it an interrupt by accident. Low-power parts may keep subsystems off, and clocks may need configuring. Compare with the vendor's examples.",
    why: 'A cheapest-first checklist: math, sharing, configuration.',
    svg: () => {
      const VX = 360, R = { ...RS }, Y1 = 112, Y2 = 248, Y3 = 358;
      return hd("When the LED won't light") + checklist([]) + led(175, 480, { l: '' }) + t(220, 486, 'still dark', { s: 14, c: 'd' }) +
        frag(1, checklist([0]) + box(VX, Y1, 600, 126, 'r', { fo: 0.03, rx: 10, sw: 1.2 }) +
          cc(VX + 16, Y1 + 12, ['P1OUT |= (1 << 3);'], { s: 16, gut: 'r' }) + line(cc.cx(VX + 16, 15, 16) - 1, Y1 + 34, cc.cx(VX + 16, 16, 16) + 1, Y1 + 20, 'r', { sw: 2.5 }) + t(VX + 236, Y1 + 36, 'meant 1 << 2', { s: 15, m: 1, c: 'a' }) +
          reg(VX + 16, Y1 + 74, { ...R, bits: 0x08, hi: { 3: 'r' }, idx: false }) + rect(VX + 16 + reg.cx(0, R, 2) - 11, Y1 + 74, 22, 22, 'a', 0, { rx: 5, sw: 2, dash: 1 }) +
          plug(VX + 470, Y1 + 40) + t(VX + 500, Y1 + 44, 'power?', { s: 15, c: 'p' }) + t(VX + 250, Y1 + 90, 'right pin on the schematic?', { s: 15, c: 'p' })) +
        frag(2, checklist([0, 1]) + box(VX, Y2, 600, 100, 'r', { fo: 0.03, rx: 10, sw: 1.2 }) +
          t(VX + 20, Y2 + 40, 'SCLK', { s: 20, m: 1, c: 'd', w: 700 }) + t(VX + 80, Y2 + 40, '/', { s: 20, m: 1, c: 'd' }) + t(VX + 100, Y2 + 40, 'IO1_2', { s: 20, m: 1, c: 'sp', w: 700 }) +
          sw(VX + 230, Y2 + 34, true, { l: 'I/O' }) + t(VX + 270, Y2 + 40, 'alternate function', { s: 15, c: 'p' }) + t(VX + 270, Y2 + 62, 'switched on in a config register?', { s: 15, c: 'p' }) +
          cap(VX + 20, Y2 + 84, 'then the pin isn’t plain I/O', { s: 14 })) +
        frag(3, checklist([0, 1, 2]) + box(VX, Y3, 600, 160, 'r', { fo: 0.03, rx: 10, sw: 1.2 }) +
          manual(VX + 16, Y3 + 12) + clockIc(VX + 140, Y3 + 48) + arr(VX + 160, Y3 + 48, VX + 196, Y3 + 48, 'a', { sw: 2, h: 8 }) + box(VX + 200, Y3 + 28, 70, 40, 's', { l: 'I/O', ls: 15, lc: 'p' }) +
          t(VX + 290, Y3 + 32, 'a power control to turn on?', { s: 15, c: 'p' }) + t(VX + 290, Y3 + 54, 'a feature on by default?', { s: 15, c: 'p' }) +
          t(VX + 290, Y3 + 76, '(don’t make it an interrupt)', { s: 14, c: 'd' }) + t(VX + 290, Y3 + 98, 'subsystems off? clocks set up?', { s: 15, c: 'p' }) +
          t(VX + 140, Y3 + 142, 'compare with the vendor’s examples', { s: 15, c: 'a' }));
    } });

  add({ s: 6, ti: 'Still dark: code, wiring, parts', b: '7.7',
    tech: 'The same checklist on the left. Step 0 lights item 4: a code card shrinking to three lines (main, setup, the LED line), chips interrupts off · asserts off · watchdog off; "bump a version number on a debug serial port; build for the right processor". Step 1 lights item 5: a small preview, two arrows (source / sink) and "write 0 for on?", more in a moment. Step 2 lights item 6: an LED drawn backwards, two pins bridged by a solder blob (red), "try several boards", "enough current? the datasheet says". Step 3: a multimeter and a scope icon, "ask for help".',
    mo: ['4. Is your code even running?', '5. Inverted logic.', '6. The hardware.', 'Get help, or get out the meter.'],
    vo: "Four: is your code even running? Bump a version number on a debug serial port, and check the build targets the right processor. Then strip it down: drop unneeded peripheral setup, and turn off interrupts, asserts and the watchdog. {s1} Five: inverted logic. That gets its own picture in a moment. {s2} Six: the hardware. Is the LED on the pin you think? Try several boards, in case of assembly defects. LEDs go in backwards easily. The pin may not supply enough current; check the datasheet. Look for broken parts, or shorted pins. {s3} Still dark? Ask for help, or get out the multimeter or the scope.",
    why: 'The rest of the checklist, ending at the hardware itself.',
    svg: () => {
      const VX = 360, Y4 = 112, Y5 = 262, Y6 = 332;
      return hd('Still dark') + checklist([3]) + led(175, 480, { l: '' }) + t(220, 486, 'still dark', { s: 14, c: 'd' }) +
        box(VX, Y4, 600, 140, 'r', { fo: 0.03, rx: 10, sw: 1.2 }) +
        cc(VX + 16, Y4 + 14, ['int main(void) {', '    LED on', '}'], { s: 14, gut: 'aaa' }) + t(VX + 16, Y4 + 122, 'strip it down', { s: 14, c: 'd' }) +
        chip(VX + 190, Y4 + 14, 'interrupts off', { c: 'd' }) + chip(VX + 190, Y4 + 48, 'asserts off', { c: 'd' }) + chip(VX + 190, Y4 + 82, 'watchdog off', { c: 'd' }) +
        t(VX + 340, Y4 + 30, 'bump a version number', { s: 15, c: 'p' }) + t(VX + 340, Y4 + 52, 'on a debug serial port', { s: 15, c: 'p' }) +
        t(VX + 340, Y4 + 88, 'built for the right', { s: 15, c: 'p' }) + t(VX + 340, Y4 + 110, 'processor?', { s: 15, c: 'p' }) +
        frag(1, checklist([3, 4]) + box(VX, Y5, 600, 60, 'r', { fo: 0.03, rx: 10, sw: 1.2 }) +
          t(VX + 20, Y5 + 28, 'write {a|0} for on?', { s: 18, w: 700 }) + t(VX + 20, Y5 + 49, 'more in a moment', { s: 14, c: 'd' }) +
          arr(VX + 260, Y5 + 30, VX + 330, Y5 + 30, 'cu', { sw: 2.5 }) + t(VX + 340, Y5 + 36, 'sources', { s: 15, c: 'p' }) + arr(VX + 520, Y5 + 30, VX + 450, Y5 + 30, 'cu', { sw: 2.5 }) + t(VX + 440, Y5 + 36, 'sinks', { s: 15, c: 'p', a: 'end' })) +
        frag(2, checklist([3, 4, 5]) + box(VX, Y6, 600, 120, 'r', { fo: 0.03, rx: 10, sw: 1.2 }) +
          `<g transform="rotate(180 ${VX + 60} ${Y6 + 44})">` + led(VX + 60, Y6 + 44, {}) + '</g>' + t(VX + 60, Y6 + 92, 'backwards?', { a: 'middle', s: 14, c: 'r' }) +
          rect(VX + 150, Y6 + 28, 6, 30, 'cu', 0.9, { rx: 1 }) + rect(VX + 176, Y6 + 28, 6, 30, 'cu', 0.9, { rx: 1 }) + `<ellipse cx="${VX + 166}" cy="${Y6 + 54}" rx="20" ry="9" fill="${P.s}" fill-opacity=".8"/>` + t(VX + 166, Y6 + 92, 'shorted?', { a: 'middle', s: 14, c: 'r' }) +
          t(VX + 240, Y6 + 36, 'is the LED on the pin you think?', { s: 15, c: 'p' }) + t(VX + 240, Y6 + 58, 'try several boards (assembly defects)', { s: 15, c: 'p' }) +
          t(VX + 240, Y6 + 80, 'enough current? the datasheet says', { s: 15, c: 'p' }) + t(VX + 240, Y6 + 102, 'broken parts?', { s: 15, c: 'p' })) +
        frag(3, meter(VX + 110, 500, { k: 0.55 }) + scopeIcon(VX + 210, 502, { k: 0.55 }) + t(VX + 270, 508, 'ask for help, or get out the meter or the scope', { s: 15, c: 'a' }));
    } });

  add({ s: 6, ti: 'Inverted logic', b: '7.7',
    tech: 'Two little circuits side by side. Left: a slate pin block (IO1_2) → LED (anode at the pin) → 1 kΩ → ground; "pin sources current: write 1 for on". Right: 3V3 → 1 kΩ → LED (anode at 3V3) → the pin; "pin sinks current: write 0 for on". Step 1: the left loop: a copper current dot, the LED lit. Step 2: the right circuit, with "many pins sink more than they source". Step 3: the same code card under both, P1OUT |= BIT2; the left LED lit with a green ✓; the right LED dark: it\'s off: you turned it on by turning it off. Step 4: closing line.',
    mo: ['The pin sources current.', 'Write 1: on.', 'The pin sinks current.', 'The same line: on, and off.', 'Check the schematic first.'],
    vo: "Here's inverted logic. On the left, the pin drives the LED's anode, through a resistor to ground. The pin sources current. {s1} Write a one, current flows out of the pin, and the LED lights. {s2} On the right, the anode goes to the supply, and the cathode comes back into the pin. Now the pin sinks current, and many pins can sink more than they source, so this wiring is common. Writing a zero turns it on. {s3} So the same line, P1OUT |= BIT2, lights the left LED and turns the right one off. You turned it on by turning it off. {s4} Check the schematic before you check your sanity.",
    why: 'Inverted logic, drawn: same code, opposite result.',
    svg: () => {
      const Y = 200;
      const pinBlk = (x, y, side) => box(x, y - 40, 90, 80, 's', { fo: 0.14, rx: 8, l: 'IO1_2', ls: 14, lm: 1, lc: 'sp' }) + (side === 'r' ? rect(x + 90, y - 3, 16, 6, 'cu', 0.9, { rx: 1 }) : rect(x - 16, y - 3, 16, 6, 'cu', 0.9, { rx: 1 }));
      const left = on => wire([[166, Y], [216, Y]], { c: on ? 'a' : undefined }) + led(248, Y, { on, c: 'r' }) + wire([[280, Y], [304, Y]]) + res(336, Y, { l: '1 kΩ' }) + wire([[368, Y], [400, Y], [400, Y + 20]]) + gnd(400, Y + 20);
      const right = on => vcc(560, Y - 14, { l: '3V3' }) + wire([[560, Y - 14], [560, Y], [592, Y]]) + res(624, Y, { l: '1 kΩ' }) + wire([[656, Y], [690, Y]]) + led(722, Y, { on, c: 'r' }) + wire([[754, Y], [834, Y]], { c: on ? 'a' : undefined });
      return hd('Inverted logic') + cap(40, 84, 'the same LED, wired two ways', { s: 16 }) + pinBlk(60, Y, 'r') + left(0) + t(60, 300, 'pin {cu|sources} current', { s: 18, w: 700 }) + t(60, 326, 'write {a|1} for on', { s: 17, c: 'p' }) +
        frag(1, left(1) + dot(196, Y, 6, 'cu') + arr(186, Y - 18, 214, Y - 18, 'cu', { sw: 2, h: 7 })) +
        frag(2, pinBlk(850, Y, 'l') + right(0) + t(560, 300, 'pin {cu|sinks} current', { s: 18, w: 700 }) + t(560, 326, 'write {a|0} for on', { s: 17, c: 'p' }) +
          cap(560, 352, 'many pins sink more current than they source', { s: 14 })) +
        frag(3, cc(60, 380, ['P1OUT |= BIT2;'], { s: 18, gut: 'r' }) + cc(560, 380, ['P1OUT |= BIT2;'], { s: 18, gut: 'r' }) +
          led(300, 452, { on: 1, c: 'r' }) + check(360, 460, 'g', 26) + t(60, 460, 'lit', { s: 17, c: 'g', w: 700 }) +
          led(800, 452, {}) + t(560, 456, 'it’s {r|off}:', { s: 17, w: 700 }) + t(560, 478, 'you turned it on by', { s: 15 }) + t(560, 498, 'turning it off', { s: 15 })) +
        frag(4, t(500, 538, 'Check the schematic before you check your sanity.', { a: 'middle', s: 19, w: 700, c: 'a' }));
    } });

  /* ============ S7 · The pin moves ============ */
  add({ s: 7, ti: 'The LED moved', b: '7.8',
    tech: 'The schematic from before, redrawn: the LED on pin 10 (SCLK/IO1_2). Step 1: a dashed PCB outline slides under it, labelled "prototype → PCB". Step 2: the old trace fades and a gold trace now runs from pin 11 (IO1_3) to the LED; pin 11 highlighted gold. Step 3: a caption on the right: the LED moved; both boards must still work; in a larger system pins get scrambled to make room for features.',
    mo: ['Marketing liked it. The LED on pin 10.', 'Prototype → PCB.', 'The LED moves to pin 11, IO1_3.', 'Both boards must keep working.'],
    vo: "Good news: marketing liked the prototype, with its LED on pin 10. {s1} Now the design moves to a real printed circuit board. {s2} And on the way, the LED moved, to pin 11, I-O-one-three. {s3} Both boards must keep working. With one LED that's trivial, but in a larger system pins get scrambled to make room for features, and code that names pins everywhere must change everywhere.",
    why: 'The product story turns a register write into a design problem.',
    svg: () => {
      const X = 140, Y = 140, [p10x, p10y] = spin(X, Y, 'r', 2), [p11x, p11y] = spin(X, Y, 'r', 1), LX = 500, LY = p10y + 70;
      const tail = wire([[LX, LY + 32], [LX, LY + 52]]) + res(LX, LY + 84, { v: 1, l: '1 kΩ' }) + gnd(LX, LY + 116);
      return hd('The LED moved') +
        frag(1, box(60, 84, 520, 450, 's', { fo: 0.04, rx: 18, dash: 1, sw: 1.6 }) + t(80, 522, 'PCB', { s: 14, c: 's', w: 700 })) +
        schem(X, Y) + tail +
        fragOut(2, wire([[p10x, p10y], [LX, p10y], [LX, LY - 32]]) + led(LX, LY, { v: 1, l: 'LED' })) +
        frag(2, wire([[p11x, p11y], [LX, p11y], [LX, LY - 32]], { c: 'a' }) + led(LX, LY, { v: 1, l: 'LED' }) +
          rect(X + 190, p11y - 11, 62, 22, 'a', 0.2, { rx: 4, sw: 1.5 }) ) +
        frag(1, t(620, 160, 'prototype → PCB', { s: 22, w: 800 })) +
        frag(2, t(620, 210, 'the LED moved:', { s: 18, c: 'p' }) + t(620, 240, 'IO1_2 → {a|IO1_3}', { s: 20, m: 1, w: 700 })) +
        frag(3, t(620, 300, 'Both boards must', { s: 20, w: 700 }) + t(620, 326, 'still work.', { s: 20, w: 700 }) +
          t(620, 380, 'In a larger system, pins get', { s: 16, c: 'p' }) + t(620, 402, 'scrambled to make room for', { s: 16, c: 'p' }) + t(620, 424, 'new features.', { s: 16, c: 'p' }));
    } });

  const HDR = ['#define LED_SET_DIRECTION (P1DIR)', '#define LED_REGISTER      (P1OUT)', '#define LED_BIT           (1 << 2)'];
  const APP = ['LED_SET_DIRECTION |= LED_BIT;  // set the I/O to be output', 'LED_REGISTER |= LED_BIT;       // turn the LED on', 'LED_REGISTER &= ~LED_BIT;      // turn the LED off'];
  add({ s: 7, ti: 'Pause: what changes?', b: '7.8',
    tech: 'Top: a teal-bordered board-specific header (16 px): LED_SET_DIRECTION (P1DIR), LED_REGISTER (P1OUT), LED_BIT (1 << 2), labelled "board header (old board: IO1_2)". Below, a blue-bordered card of the three application lines (15 px). Right: the question. ' + PAUSE + ' Step 2: the 2 in the header flips to a gold 3 (an overlay line); a lilac row moves its one set cell from bit 2 to bit 3: 0x04 → 0x08. Step 3: green ✓ by each blue line: none change; "one number, in one file".',
    mo: ['A board header; the code uses only its names.', 'Pause: 4 s.', 'LED_BIT: (1 << 3) = 0x08.', 'None of the blue lines change.'],
    vo: "Here's the fix: a board-specific header with three names, for the direction register, the output register, and the LED's bit. On the old board, the bit is one shifted left by two. The application code uses only the names. Now the LED is on I-O-one-three. What's the new LED bit, in hex? And how many of the blue lines change? {s1} <gap 4> {s2} In the header, the two becomes a three: 0x08. {s3} And the blue lines? None of them change. One number, in one file.",
    why: 'Pause beat 3: the payoff of a board-specific header.',
    svg: () => {
      const HY = 112, AY = 268, S = 16, RX = 620, R = { ...R8, cw: 28, ch: 30 };
      const aw = cc.size(APP, 15).w;
      return hd('Your turn') + cc(40, HY, HDR, { s: S, gut: 'iii', bc: 'pf', title: 'board header (old board: IO1_2)', tc: 'pf' }) +
        cc(40, AY, APP, { s: 15, gut: 'aaa', bc: 'ex', title: 'application code', tc: 'ex' }) +
        t(40, 420, 'The LED is now on {sp|IO1_3}.', { s: 20, w: 700 }) + t(40, 450, 'What is the new LED_BIT, in hex?', { s: 18 }) + t(40, 478, 'And how many of the blue lines change?', { s: 18 }) +
        ringAt(1) +
        frag(2, blank(40, HY, 2, cc.size(HDR, S).w, S) + cline(56, BL(HY, 2, S), '#define LED_BIT           (1 << 3)', S) +
          rect(cc.cx(40, 32, S) - 2, HY + 9 + 2 * S * 1.5, S * 0.6 + 4, S * 1.5, 'a', 0.3, { rx: 3 }) +
          reg(RX, 160, { ...R, bits: 0x04, name: 'old', ns: 14, hi: [2] }) + t(RX + reg.w(R) + 10, 182, '0x04', { s: 16, m: 1, c: 'sp' }) +
          reg(RX, 208, { ...R, bits: 0x08, name: 'new', ns: 14, idx: false, hi: [3] }) + t(RX + reg.w(R) + 10, 230, '0x08', { s: 18, m: 1, c: 'sp', w: 800 })) +
        frag(3, [0, 1, 2].map(i => check(40 + aw + 22, cc.ly(AY, i, 15) + 8, 'g', 22)).join('') + t(40 + aw + 44, cc.ly(AY, 1, 15) + 6, 'none change', { s: 19, c: 'g', w: 800 }) +
          t(600, 440, 'One number, in one file.', { s: 22, w: 800, c: 'pf' }));
    } });

  const MAP = ['// ioMapping.h', '#if COMPILING_FOR_V1', '#include "ioMapping_v1.h"', '#elif COMPILING_FOR_V2', '#include "ioMapping_v2.h"', '#else',
    '#error "No I/O map selected for the board. What is your target?"', '#endif /* COMPILING_FOR_*/'];
  add({ s: 7, ti: 'Two boards, one build switch', b: '7.8',
    tech: 'Right: two teal file cards, ioMapping_v1.h (#define LED_PORT 1, #define LED_PIN 2) and ioMapping_v2.h (LED_PORT 1, LED_PIN 3): same names, different numbers. Step 1: left, the generic ioMapping.h with its #if / #elif / #else / #error chain (14 px), and main.c (blue) above it, including only ioMapping.h. Step 2: a build-settings strip with -DCOMPILING_FOR_V2=1 and a lit switch; teal arrows route through the #elif line to the v2 card. Step 3: the switch off: a red arrow into the #error line, which flashes red; "main never knows which board it\'s on". Step 4: the spreadsheet tip: a grid → CSV → a script gear → ioMapping_v2.h; one table both teams agree on, generated into code.',
    mo: ['One header per board: same names.', 'ioMapping.h picks one; main includes only it.', 'The build defines the board.', 'No board defined: #error.', 'Generate the header from the I/O spreadsheet.'],
    vo: "With many pins, three defines each gets unwieldy. So each board header gives just a port and a pin, and code works out the register and the bit. Version 1 says port 1, pin 2; version 2, port 1, pin 3. Same names, different numbers. {s1} A third header, I-O-mapping dot h, picks one, and main includes only that. {s2} The build says which board, for example with a compiler flag: compiling for V-two equals one. The chain follows the pound-el-if to version 2. {s3} Forget to choose, and the pound-error line stops the build. Main never knows which board it's on. {s4} A tip: teams often keep the I/O map in a spreadsheet. Export it as CSV, and a script can generate the header, so it always matches the schematic.",
    why: 'Board selection at build time, with a loud failure when it is missing.',
    svg: () => {
      const MY = 176, S = 14, mw = cc.size(MAP, S).w, VX = 680;
      const v = (y, nm, pin) => cc(VX, y, ['#define LED_PORT 1', '#define LED_PIN  ' + pin], { s: S, gut: 'ii', bc: 'pf', title: nm, tc: 'pf' });
      return hd('Two boards, one build switch') + v(108, 'ioMapping_v1.h', 2) + v(210, 'ioMapping_v2.h', 3) + t(VX, 300, 'same names, different numbers', { s: 14, c: 'd' }) +
        frag(1, cc(40, 84, ['#include "ioMapping.h"'], { s: S, gut: 'a', bc: 'ex', title: '' }) + t(260, 106, 'main.c', { s: 14, c: 'ex', w: 700 }) +
          arr(120, 124, 120, MY - 4, 'ex', { sw: 2, h: 8 }) + cc(40, MY, MAP, { s: S, gut: 'iiiiiiii', bc: 'pf' })) +
        frag(2, box(40, 384, 560, 40, 'a', { fo: 0.07, rx: 8, sw: 1.4 }) + t(56, 409, 'build:', { s: 14, c: 'd' }) + t(110, 409, '-DCOMPILING_FOR_V2=1', { s: 15, m: 1, c: 'a', w: 700 }) +
          sw(560, 404, true) + cc(40, MY, MAP, { s: S, only: 'hl', hl: [3, 4], hc: 'pf' }) +
          arr(40 + mw + 4, cc.ly(MY, 4, S), VX - 4, 244, 'pf', { sw: 2.2 })) +
        frag(3, cover(536, 390, 50, 28) + sw(560, 404, false) + line(108, 404, 300, 404, 'r', { sw: 2 }) + cc(40, MY, MAP, { s: S, only: 'hl', hl: [6], hc: 'r' }) +
          rect(36, MY + 9 + 6 * 21 - 2, mw + 8, 25, 'r', 0, { rx: 5, sw: 2 }) + t(VX, 344, 'build stops: {r|#error}', { s: 16, w: 700 }) +
          t(VX, 372, 'Main never knows', { s: 17, w: 700, c: 'ex' }) + t(VX, 394, 'which board it’s on.', { s: 17, w: 700, c: 'ex' })) +
        frag(4, sheet(40, 456) + t(82, 534, 'I/O map', { a: 'middle', s: 13, c: 'd' }) + arr(132, 486, 172, 486, 'd', { sw: 2, h: 8 }) +
          fileIc(180, 450, '', 'g') + t(204, 494, 'CSV', { a: 'middle', s: 13, m: 1, c: 'g', w: 700 }) + arr(236, 486, 276, 486, 'd', { sw: 2, h: 8 }) +
          gear(306, 486) + t(306, 534, 'a script', { a: 'middle', s: 13, c: 'd' }) + arr(336, 486, 376, 486, 'd', { sw: 2, h: 8 }) +
          fileIc(384, 450, '', 'pf') + t(410, 534, 'ioMapping_v2.h', { a: 'middle', s: 13, m: 1, c: 'pf' }) +
          t(500, 482, 'one table both teams agree on,', { s: 16 }) + t(500, 504, 'generated into code', { s: 16, c: 'g' }));
    } });

  /* ============ S8 · An I/O module ============ */
  add({ s: 8, ti: 'Each module brings its own setup', b: '7.9',
    tech: 'Bottom: a teal I/O module bar: make a pin an output (plain I/O, not a peripheral) · set it high · set it low. Step 1: three blue module boxes above it, LED (full), button and display (ghosted), each holding its own setup line (LED: IOSetDir(LED_PORT, …)), arrows down to the bar. Step 2: a tempting init_all() box with copper lines to every pin, crossed out red: pull out a module and its setup comes with it. Step 3: the one shared exception, the I/O map card (ioMapping.h), off to the right: all pins in one place, on purpose.',
    mo: ['An I/O module handles pins generically.', 'Each subsystem sets up its own pins.', 'One big init_all()? No.', 'Except the I/O map: all pins together.'],
    vo: "Instead of writing registers everywhere, handle pins through an I/O module. It makes a pin an output, plain I/O rather than a peripheral, and sets it high or low. {s1} Who calls the setup? Let each subsystem initialize its own pins: the LED module sets up the LED pin, the button module the button. {s2} One big init function for every pin is tempting, and saves a little space. But pull a module out to reuse it, and its setup stays behind. Per-module setup comes along. {s3} The one exception is the I/O map: all the pins stay together in one header, on purpose, so the hardware interface is easy to see.",
    why: 'Per-module initialisation, and the one deliberate exception.',
    svg: () => {
      const MY = 100, BY = 270;
      const m = (x, l, sub, op) => g(mod(x, MY, 200, 84, l, { c: 'app', sub, ls: 18 }) + arr(x + 100, MY + 86, x + 100, BY - 4, 'd', { sw: 2, h: 8 }), { op });
      return hd('Each module brings its own setup') +
        box(40, BY, 680, 66, 'pf', { fo: 0.16, rx: 8 }) + t(60, BY + 28, 'I/O module', { s: 18, w: 800, c: 'pf' }) +
        t(60, BY + 52, 'make a pin an output (plain I/O, not a peripheral) · set it high · set it low', { s: 15, c: 'p' }) +
        frag(1, m(40, 'LED', 'IOSetDir(LED_PORT, …)') + m(280, 'button', 'its own pin setup', 0.45) + m(520, 'display', 'its own pin setup', 0.45) +
          t(740, 150, 'each subsystem', { s: 16, c: 'p' }) + t(740, 172, 'sets up its own pins', { s: 16, c: 'p' })) +
        frag(2, box(40, 380, 220, 56, 's', { fo: 0.08, l: 'init_all()', ls: 17, lm: 1, lc: 'p' }) +
          [0, 1, 2, 3, 4, 5].map(k => wire([[260, 408], [320, 372 + k * 15], [400, 372 + k * 15]])).join('') + t(408, 412, 'every pin', { s: 14, c: 'd' }) +
          cross(150, 470, 'r', 34) + t(40, 516, 'pull out a module and its setup {g|comes with it}', { s: 17 })) +
        frag(3, box(740, 380, 220, 110, 'pf', { fo: 0.08, rx: 8, dash: 1 }) + t(760, 408, 'ioMapping.h', { s: 16, m: 1, c: 'pf', w: 700 }) +
          t(760, 436, 'all pins in one place,', { s: 15, c: 'p' }) + t(760, 458, 'on purpose', { s: 15, c: 'a', w: 700 }));
    } });

  add({ s: 8, ti: 'Two shapes for the interface', b: '7.9',
    tech: 'Two columns. Left: a teal bar IOWrite(port, pin, level) and a blue "state" variable; meters: code space low, stack higher (three parameters), RAM +1 variable. Right: teal bars IOSet(port, pin), IOClear(port, pin), IOToggle(port, pin); meters: code space higher (three functions), stack lower, no state. Step 3: two slate memory blocks under each column, flash and RAM, filled to match. Step 4: caption: neither is wrong; they spend different memory; design so you can optimise later.',
    mo: ['Two shapes.', 'IOWrite: one function, more RAM.', 'IOSet / IOClear / IOToggle: more code, less RAM.', 'Flash versus RAM.', 'Neither is wrong.'],
    vo: "There are two common shapes for that interface. {s1} One function: I-O-write, with a port, a pin and a level. Less code space. But three parameters per call means more stack, which is RAM, and the caller keeps the pin's state in a variable: more RAM. {s2} Or several functions: I-O-set and I-O-clear, with I-O-toggle wrapped around them. More code space, but fewer parameters and maybe no state: less RAM. And a toggle costs no more cycles than a set. {s3} So the choice is flash versus RAM. {s4} Neither is wrong; they spend different memory. Prototyping is too early to optimize, but never too early to pick an interface that lets you optimize later.",
    why: 'Interface shape as a memory trade-off, not a matter of taste.',
    svg: () => {
      const LX = 40, RX = 520, MW = 180;
      const mem = (x, fl, ram) => box(x, 404, 190, 64, 's', { fo: 0.06, rx: 6 }) + rect(x, 404 + 64 * (1 - fl), 190, 64 * fl, 's', 0.35, { rx: 6 }) + t(x + 95, 442, 'flash', { a: 'middle', s: 15, c: 'p', w: 700 }) +
        box(x + 210, 404, 190, 64, 's', { fo: 0.06, rx: 6 }) + rect(x + 210, 404 + 64 * (1 - ram), 190, 64 * ram, 'ex', 0.3, { rx: 6 }) + t(x + 305, 442, 'RAM', { a: 'middle', s: 15, c: 'p', w: 700 });
      return hd('Two shapes for the interface') +
        frag(1, t(LX, 96, 'one function', { s: 16, c: 'd', w: 700 }) + box(LX, 108, 440, 40, 'pf', { fo: 0.2, rx: 6, l: 'IOWrite(port, pin, level)', ls: 17, lm: 1 }) +
          box(LX, 160, 160, 36, 'ex', { fo: 0.14, rx: 6, l: 'state', ls: 15, lm: 1 }) + t(LX + 172, 184, 'the caller remembers high or low', { s: 14, c: 'd' }) +
          bar(LX, 224, MW, 0.3, 'pf', 'code space', 'one function') + bar(LX, 258, MW, 0.7, 'a', 'stack', 'three parameters') + bar(LX, 292, MW, 0.6, 'ex', 'RAM', '+1 variable')) +
        frag(2, t(RX, 96, 'several functions', { s: 16, c: 'd', w: 700 }) + box(RX, 108, 440, 40, 'pf', { fo: 0.2, rx: 6, l: 'IOSet(port, pin)  IOClear(port, pin)', ls: 16, lm: 1 }) +
          box(RX, 160, 440, 36, 'pf', { fo: 0.12, rx: 6, l: 'IOToggle(port, pin): no more cycles', ls: 15, lm: 1 }) +
          bar(RX, 224, MW, 0.7, 'pf', 'code space', 'three functions') + bar(RX, 258, MW, 0.4, 'a', 'stack', 'two parameters') + bar(RX, 292, MW, 0.15, 'ex', 'RAM', 'no state')) +
        frag(3, t(LX, 384, 'where the bytes go', { s: 14, c: 'd' }) + mem(LX, 0.35, 0.65) + mem(RX, 0.7, 0.3)) +
        frag(4, t(500, 506, 'Neither is wrong. They spend {a|different memory}.', { a: 'middle', s: 20, w: 700 }) +
          t(500, 534, 'Too early to optimize; never too early to leave room to.', { a: 'middle', s: 16, c: 'p' }));
    } });

  add({ s: 8, ti: 'The main loop, and the architecture', b: '7.9',
    tech: 'Left: the source\'s main loop (15 px): blue lines for main, teal gutter for IOSetDir / IOToggle / DelayMs; the macros shown in plain ink, not lilac. Step 1: a faint lilac highlight sweeps every line; "no register names: main no longer touches the hardware". Step 2: a small scope under it: the LED pin, each half labelled DELAY_TIME. Right: the architecture, redrawn in layers. Step 3: (a) blue Main straight on a teal Processor HAL over a slate processor. Step 4: (b) the same with a teal I/O pin handler between Main and the HAL, and the I/O mapping card (V1 / V2) docked beside Main with a dotted feed. Step 5: caption: more boxes, clearer jobs.',
    mo: ['main, with the I/O module.', 'No register names in main.', 'The pin flips every DELAY_TIME.', '(a) Main on the HAL.', '(b) An I/O pin handler and the I/O map.', 'More boxes, clearer jobs.'],
    vo: "Here's the main loop with the I/O module. Set the LED pin's direction once, then spin forever: toggle the pin, wait DELAY_TIME milliseconds, repeat. {s1} Look for a register name in main. There isn't one. Main no longer depends on the processor. {s2} On a scope, the pin flips every DELAY_TIME. {s3} Now the architecture. Before, main sat right on the processor's HAL. {s4} Now main talks to an I/O pin handler, which sits on the HAL, and the I/O mapping, with its version 1 and 2 headers, feeds in the port and pin. {s5} More boxes, but each has a clearer job.",
    why: 'Main is now hardware-free; the architecture shows why.',
    svg: () => {
      const S = 15, w = cc.size(MAIN, S).w, AX = 470, BX = 670;
      return hd('The main loop') + ccPlain(40, 84, MAIN, { s: S, gut: MAIN_G }) +
        frag(1, cc(40, 84, MAIN, { s: S, only: 'hl', hl: [0, 1, 2, 3, 4, 5, 6], hc: 'sp' }) + t(40, 276, 'no register names:', { s: 15, c: 'sp', w: 700 }) +
          t(40, 296, 'main no longer touches the hardware', { s: 15, c: 'p' })) +
        frag(2, scope(56, 330, w - 32, 120, {}) + t(66, 350, 'LED pin', { s: 13, m: 1, c: 'a', w: 700 }) + wave(70, 364, w - 60, 46, '1010') +
          [0, 1].map(k => t(70 + (k + 0.5) * (w - 60) / 4, 428 + k * 16, 'DELAY_TIME', { a: 'middle', s: 13, m: 1, c: 'a' })).join('')) +
        frag(3, t(AX, 116, '(a)', { s: 16, c: 'd', w: 700 }) + arch(AX, 160, ['main', 'hal', 'chip'])) +
        frag(4, t(BX, 116, '(b)', { s: 16, c: 'd', w: 700 }) + arch(BX, 160, ['main', 'pin', 'hal', 'chip']) + mapCard(BX + 172, 140, BX + 164, AY.main + 24)) +
        frag(5, t(AX, 516, 'More boxes, clearer jobs.', { s: 20, w: 700, c: 'ex' }));
    } });

  /* ============ S9 · The facade ============ */
  add({ s: 9, ti: 'Translate, or simplify?', b: '7.10',
    tech: 'Two rows of three flat icons: a scientist (paper), an interpreter (teal badge), a green alien. The scientist\'s bubble in both rows: x = y + 2, where y = 1. Step 1, top row: the interpreter wears an "adapter" badge and passes on the same statement in made-up alien glyphs; the alien looks puzzled ("?"). Step 2, bottom row: the interpreter wears a "facade" badge and passes on just x = 3; the alien gets a green ✓. Step 3: caption: an adapter changes the language; a facade changes how much you have to know.',
    mo: ['A facade: a simpler interface. A scientist, an interpreter, an alien.', 'Adapter: the same thing, translated.', 'Facade: just x = 3.', 'Language, or how much you have to know.'],
    vo: "The I/O interface will grow with the features. To keep it easy to use, there's a standard pattern: the facade, a simplified interface to a piece of code, like a wrapper around a complicated library. Here, the library is the processor. How does it differ from an adapter? A scientist says, through an interpreter, to an alien: x equals y plus two, where y is one. {s1} An adapter translates: the same statement, in the alien's language. {s2} A facade simplifies: x equals three. The alien is happy. {s3} An adapter changes the language. A facade changes how much you have to know.",
    why: 'Facade versus adapter, in one picture.',
    svg: () => {
      const row = (y, badge, out, ok) => person(90, y + 40, { k: 1, l: 'scientist' }) +
        box(140, y, 250, 48, 'p', { fo: 0.05, rx: 14, sw: 1.6 }) + t(265, y + 30, 'x = y + 2, where y = 1', { a: 'middle', s: 16, m: 1 }) +
        arr(394, y + 24, 444, y + 24, 'd', { sw: 2, h: 8 }) + person(490, y + 40, { k: 1, l: 'interpreter' }) + pill(450, y - 30, badge, 'pf', { s: 14, w: 82 }) +
        arr(536, y + 24, 584, y + 24, 'd', { sw: 2, h: 8 }) + box(590, y, 230, 48, 'g', { fo: 0.05, rx: 14, sw: 1.6 }) + out +
        alien(890, y + 40, { k: 0.9, l: 'alien' }) + (ok ? check(930, y + 2, 'g', 28) : t(930, y + 8, '?', { s: 26, c: 'a', w: 800 }));
      return hd('Translate, or simplify?') +
        t(40, 84, 'A {pf|facade}: a simplified interface to a piece of code, like a wrapper around a library.', { s: 16, c: 'p' }) +
        frag(1, row(160, 'adapter', glyphs(606, 184, 9), 0)) +
        frag(2, row(330, 'facade', t(705, 354, 'x = 3', { a: 'middle', s: 20, m: 1, w: 700 }), 1)) +
        frag(3, t(500, 512, 'An {pf|adapter} changes the language. A {pf|facade} changes how much you have to know.', { a: 'middle', s: 19, w: 700 }));
    } });

  add({ s: 9, ti: 'The LED facade', b: '7.10',
    tech: 'Left top: the main loop with the I/O module (14 px), lines 1 and 3 highlighted gold. Below it, the same loop with the two substitutions the source states: step 1, IOSetDir(LED_PORT, LED_PIN, OUTPUT); → LEDInit(); step 2, IOToggle(LED_PORT, LED_PIN); → LEDBlink(); (written over the old line); LED_PORT and LED_PIN are gone from main. A dim note: each LEDBlink() call flips the LED once; the delay stays in main. Right: step 3, a stack: blue main over a teal facade bar "LEDInit() · LEDBlink()", and behind it, dimmed, the I/O pin handler, the I/O map and the HAL. Step 4: caption: main doesn\'t know there are pins; it knows there\'s an LED.',
    mo: ['main, with the I/O module.', 'IOSetDir(…) → LEDInit().', 'IOToggle(…) → LEDBlink().', 'A facade in front of the pins.', 'Main knows there’s an LED.'],
    vo: "Apply it to the LED. Here's the main loop with the I/O module. {s1} The direction call becomes L-E-D-init. {s2} The toggle becomes L-E-D-blink. Each call flips the LED once; the delay stays in main. The port and the pin are gone from main. {s3} Underneath sits a thin facade with those two functions. Behind it, out of sight, are the pin handler, the I/O map and the HAL. They can change; main doesn't. {s4} Main doesn't know there are pins. It knows there's an LED. And when requirements change, a facade makes the code easier to extend.",
    why: 'The facade applied: main loses every trace of the pins.',
    svg: () => {
      const S = 14, Y2 = 292, w = cc.size(MAIN, S).w, NEW = ['void main(void){', '    LEDInit();', '    while (1) { // spin forever', '        IOToggle(LED_PORT, LED_PIN);', '        DelayMs(DELAY_TIME);', '    }', '}'];
      const RX = 560;
      return hd('The LED facade') + ccPlain(40, 84, MAIN, { s: S, gut: MAIN_G, hl: [1, 3], title: '' }) +
        frag(1, arr(200, 260, 200, Y2 - 6, 'a', { sw: 2, h: 8 }) + ccPlain(40, Y2, NEW, { s: S, gut: 'aiaiiaa', w }) + cc(40, Y2, NEW, { s: S, only: 'hl', hl: [1], hc: 'pf' })) +
        frag(2, blank(40, Y2, 3, w, S) + cline(56, BL(Y2, 3, S), '        LEDBlink();', S) + cc(40, Y2, NEW, { s: S, only: 'hl', hl: [3], hc: 'pf' }) +
          cap(40, 488, 'each LEDBlink() call flips the LED once;', { s: 14 }) + cap(40, 506, 'the delay stays in main', { s: 14 })) +
        frag(3, mod(RX, 110, 400, 56, 'main', { c: 'app' }) + arr(RX + 200, 168, RX + 200, 190, 'd', { sw: 2, h: 7 }) +
          box(RX, 192, 400, 44, 'pf', { fo: 0.25, rx: 6, l: 'LEDInit() · LEDBlink()', ls: 17, lm: 1 }) +
          g(mod(RX, 268, 250, 44, 'I/O pin handler', { c: 'if', ls: 15 }) + mapCard(RX + 290, 256) + mod(RX, 330, 250, 44, 'Processor HAL', { c: 'if', ls: 15 }) +
            mod(RX, 392, 250, 40, 'processor', { c: 'hw', ls: 15 }), { op: 0.35 }) + t(RX + 290, 360, 'out of sight', { s: 14, c: 'd', it: 1 })) +
        frag(4, t(RX, 476, 'Main doesn’t know there are pins.', { s: 19, w: 700 }) + t(RX, 502, 'It knows there’s an {ex|LED}.', { s: 19, w: 700 }));
    } });

  add({ s: 9, ti: 'Increasing abstraction', b: '7.10',
    tech: 'Three architectures side by side, layers aligned in rows. (a) blue Main on a teal Processor HAL on a slate processor. (b) Main, a teal I/O pin handler, the HAL, the processor; the I/O mapping card (V1 / V2) docked beside Main with a dotted feed. Step 1: (c) an LED box (blue, teal underline) drops in between Main and the I/O pin handler. Step 2: in (c) the I/O mapping card feeds LED, not Main. Step 3: a gold arrow under all three: increasing abstraction. Step 4: the processor at the bottom of (c) swaps for "a different chip" (the old box fades out); a gold bracket on everything above the HAL: unchanged.',
    mo: ['(a) and (b).', '(c) An LED module between main and the pins.', 'The map feeds the LED module.', 'Increasing abstraction.', 'Swap the chip: the top stays still.'],
    vo: "Here are the architectures side by side: main directly on the HAL, then with the I/O pin handler and the I/O map. {s1} The facade adds one more box: an LED module between main and the pin handler. {s2} And the I/O map now feeds the LED module, not main. {s3} Left to right, each layer hides a little more of the hardware. {s4} Here's the payoff. Swap the chip at the bottom. Below the HAL, things change. Above it, main and the LED module don't move.",
    why: 'The three architectures together, and what the layers buy.',
    svg: () => {
      const W = 160, XA = 40, XB = 290, XC = 660;
      return hd('Increasing abstraction') +
        t(XA, 116, '(a)', { s: 16, c: 'd', w: 700 }) + arch(XA, W, ['main', 'hal', 'chip']) +
        t(XB, 116, '(b)', { s: 16, c: 'd', w: 700 }) + arch(XB, W, ['main', 'pin', 'hal', 'chip']) + mapCard(XB + 180, AY.main - 10, XB + W + 4, AY.main + 24) +
        frag(1, t(XC, 116, '(c)', { s: 16, c: 'd', w: 700 }) + arch(XC, W, ['main', 'led', 'pin', 'hal', 'chip'])) +
        frag(2, mapCard(XC + 184, AY.led - 22, XC + W + 4, AY.led + 24)) +
        frag(3, arr(40, 506, 950, 506, 'a', { sw: 3 }) + t(500, 534, 'increasing abstraction', { a: 'middle', s: 18, c: 'a', w: 700 })) +
        frag(4, cover(XC - 4, AY.chip - 4, W + 8, 48) + mod(XC, AY.chip, W, 40, 'a different chip', { c: 'hw', ls: 15 }) + spark(XC + W + 16, AY.chip + 6, 'a', 9) +
          path(`M ${XC - 12} ${AY.main} h -8 V ${AY.pin + 42} h 8`, 'a', { sw: 2 }) + t(XC - 26, AY.led + 30, 'still', { a: 'end', s: 15, c: 'a', w: 700 }));
    } });

  /* ============ S10 · Outro ============ */
  add({ s: 10, ti: 'Recap', b: '7.11',
    tech: 'A faint lilac 8-bit register row across the top as the motif. Four recap rows build, each with a colour chip, a bold title and a line: lilac hex is binary in nibbles; lilac test / set / clear / toggle; copper a pin has a name, a direction and an output register; teal hide the hardware in layers. Step 5: the tease: the board with the LED and, appearing beside it, a button; "marketing has a new idea: a button". Step 6: a dark end band: "Know the hardware well enough to hide it." and "Purpose-Built · video 7 of 11".',
    mo: ['Flip one bit.', 'Hex is binary in nibbles.', 'Test, set, clear, toggle.', 'Name, direction, output register.', 'Hide the hardware in layers.', 'Next idea: a button.', 'Purpose-Built · video 7 of 11.'],
    vo: "So: flip one bit, and know exactly which one. {s1} Hex is binary in nibbles, and one shifted left by n is bit n, counting from zero. {s2} Test with AND, set with or-equals, clear with and-equals NOT, toggle with x-or-equals, and keep each read-modify-write in one uninterrupted piece. {s3} A pin has a name, a direction and an output register. Find all three, and check the schematic before you blame the code. {s4} Hide the hardware in layers: a board header, an I/O module, and a facade, so main only knows there's an LED. {s5} And marketing has a new idea: a button. Reading a pin turns out to be harder than driving one. {s6} Know the hardware well enough to hide it.",
    why: 'The video in four lines, and a true tease.',
    svg: () => {
      const Rw = (f, y, c, title, body) => frag(f, rect(40, y - 22, 10, 48, c, 0.9, { rx: 2 }) + t(66, y - 2, title, { s: 20, w: 700 }) + t(66, y + 22, body, { s: 16, c: 'p' }));
      return hd('Flip one bit') + g(reg(560, 34, { ...RS, bits: 0xA7, idx: false }), { op: 0.35 }) +
        Rw(1, 112, 'sp', 'Hex is binary in nibbles', 'one hex digit, four bits; 1 << n is bit n, counting from 0') +
        Rw(2, 182, 'sp', 'Test &, set |=, clear &= ~, toggle ^=', 'touch one bit, leave the rest; read-modify-write in one piece') +
        Rw(3, 252, 'cu', 'A pin has a name, a direction and an output register', 'find all three in the manual; check the schematic before the code') +
        Rw(4, 322, 'pf', 'Hide the hardware in layers', 'a board header for pins, an I/O module for registers, a facade for main') +
        frag(5, box(40, 368, 920, 90, 'a', { fo: 0.05, rx: 10, sw: 1.2 }) + led(110, 412, { on: 1, c: 'r', l: '' }) + button(210, 418, { l: '' }) +
          t(270, 406, 'Marketing has a new idea: {rd|a button}.', { s: 19, w: 700 }) + t(270, 432, 'Reading a pin turns out to be harder than driving one.', { s: 16, c: 'p' })) +
        frag(6, rect(0, 470, 1000, 92.5, BG, 0.97) + t(500, 506, 'Know the hardware well enough to hide it.', { a: 'middle', s: 21, w: 700 }) +
          t(500, 536, 'Purpose-Built · video 7 of 11', { a: 'middle', s: 15, c: 'd' }));
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
