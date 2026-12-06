/* Storyboard data for "Sense, Decide, Act" (From Chip to Grip, video 1 of 6): one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids (OUTLINE.md parts 1–2)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there)
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text, and stands alone. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, fm, box, pill, arr, line, g, frag, fragOut, stamp, card, result, check, cross, banner, pl, samp, col,
    rover, arm, drone, vacuum, walker, person, pswitch, doc, sat,
    R_, C_, PA, rad, chip, led, motor, loopD, arm2, frame2, servo, gear, lamps, code, hand, battery, sonar, iso, axes3, vec3, seg3, poly3 } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What an embedded system is', fam: 'em' },
    { id: 'S2', name: 'Kinds, traits and where they live', fam: 'em' },
    { id: 'S3', name: 'What a robot is', fam: 'ac' },
    { id: 'S4', name: 'The words for a robot body', fam: 'ge' },
    { id: 'S5', name: 'Robots at work', fam: 'pe' },
    { id: 'S6', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });

  /* ---- appliance icons (paper grey; drawn about their centre) ---- */
  const washer = (x, y) => R_(x - 50, y - 60, 100, 120, 'p', 0.07, { rx: 10 }) + line(x - 50, y - 34, x + 50, y - 34, 'p', { sw: 1.5 }) +
    C_(x + 30, y - 47, 5, 'p', 0.6, { sw: 0 }) + C_(x + 14, y - 47, 5, 'p', 0.6, { sw: 0 }) + C_(x, y + 12, 32, 'p', 0.1) + C_(x, y + 12, 21, 'b', 0.16);
  const pacer = (x, y) => PA(`M${x + 30} ${y - 18} C${x + 70} ${y - 70} ${x + 110} ${y - 20} ${x + 90} ${y + 30}`, 'p', { sw: 3 }) +
    R_(x - 40, y - 30, 80, 60, 'p', 0.14, { rx: 28, sw: 2.5 }) + R_(x - 16, y - 42, 32, 14, 'p', 0.3, { rx: 4 });
  const microwave = (x, y) => R_(x - 75, y - 45, 150, 90, 'p', 0.07, { rx: 8 }) + R_(x - 63, y - 33, 90, 66, 'a', 0.12, { rx: 4 }) +
    [0, 1, 2, 3].map(i => [0, 1].map(j => C_(x + 42 + j * 14, y - 22 + i * 14, 4, 'p', 0.5, { sw: 0 })).join('')).join('');
  const laptop = (x, y) => R_(x - 85, y - 70, 170, 110, 'p', 0.07, { rx: 8 }) + PA(`M${x - 100} ${y + 52} L${x - 85} ${y + 40} H${x + 85} L${x + 100} ${y + 52} Z`, 'p', { fill: 'p', fo: 0.12, sw: 2 });
  const clockI = (x, y, r = 22, c = 'p') => C_(x, y, r, c, 0.08) + line(x, y, x, y - r * 0.7, c, { sw: 2.5 }) + line(x, y, x + r * 0.5, y + r * 0.1, c, { sw: 2.5 });
  const phone = (x, y) => R_(x - 22, y - 40, 44, 80, 'p', 0.08, { rx: 8 }) + R_(x - 16, y - 32, 32, 58, 'b', 0.12, { rx: 3 });
  const camera = (x, y) => R_(x - 40, y - 24, 80, 52, 'p', 0.08, { rx: 8 }) + R_(x - 30, y - 34, 24, 10, 'p', 0.2, { rx: 3 }) + C_(x + 4, y + 2, 17, 'p', 0.12) + C_(x + 4, y + 2, 8, 'b', 0.3);
  const shield = (x, y, c = 'g') => PA(`M${x} ${y - 30} L${x + 26} ${y - 20} V${y + 2} Q${x + 24} ${y + 24} ${x} ${y + 34} Q${x - 24} ${y + 24} ${x - 26} ${y + 2} V${y - 20} Z`, c, { fill: c, fo: 0.15 }) + check(x, y + 10, c, 24);
  const minichip = (x, y, l = '') => chip(x - 30, y - 18, 60, 36, { pins: 3, l, ls: 12 });

  /* ============ S0 · Cold open ============ */
  add({ s: 0, d: 29, ti: 'Three machines, one idea', b: '1.hook',
    tech: 'Three paper-grey machines on a shelf line: a washing machine, a pacemaker with its lead, a robot arm (blue). Step 1: a small blue chip pops out above each, joined by a dashed line, "a small computer inside". Step 2: three pills along the bottom: one job · forever · on time.',
    mo: ['A washing machine, a pacemaker, a robot arm.', 'Inside each: a small computer.', 'One job, forever, on time.'],
    vo: "A washing machine. A pacemaker. A robot arm on a factory line. {s1} Open any of them up and you'll find the same thing: a small computer, built right into the machine. {s2} Each one does a single job, over and over, and does it on time. That kind of computer is called an embedded system. And a robot is what you get when you give one a body that moves.",
    why: 'Starts from machines the viewer already owns, so "embedded system" lands as something familiar before it is defined.',
    svg: () => line(60, 360, 940, 360, 'k') + washer(200, 290) + cap(200, 392, 'washing machine', { a: 'middle' }) +
      pacer(470, 300) + cap(500, 392, 'pacemaker', { a: 'middle' }) + arm(800, 300, { k: 1.5 }) + cap(800, 392, 'robot arm', { a: 'middle' }) +
      frag(1, [200, 470, 800].map(x => minichip(x, 120) + line(x, 140, x, x === 470 ? 262 : 226, 'b', { dash: 1, sw: 1.5 })).join('') + t(500, 82, 'a small computer inside', { a: 'middle', s: 18, c: 'b', w: 700 })) +
      frag(2, pill(280, 440, 'one job', 'b', { s: 18 }) + pill(455, 440, 'forever', 'b', { s: 18 }) + pill(625, 440, 'on time', 'b', { s: 18 })) });

  add({ s: 0, d: 25, ti: 'Title and road map', b: '1.hook',
    tech: 'Title "Sense, Decide, Act" large, centred. Steps 1–3: three numbered road-map rows build under it: 1 what an embedded system is (blue), 2 what turns one into a robot (lilac), 3 the words for a robot body (teal).',
    mo: ['Sense, Decide, Act.', 'What an embedded system is.', 'What turns one into a robot.', 'The words for a robot body.'],
    vo: "This video is about both halves of that sentence. {s1} First, what an embedded system is, what's inside one, and what makes it different from a laptop. {s2} Then, what turns one into a robot, with a little history along the way. {s3} And finally, the handful of words roboticists use to describe a robot's body. Almost everything in robotics is built on them.",
    why: 'Sets out the three-part shape of the video so the viewer knows where the definitions are heading.',
    svg: () => t(500, 150, 'Sense, Decide, Act', { a: 'middle', s: 60, w: 800 }) + t(500, 192, 'what embedded systems and robots are', { a: 'middle', s: 20, c: 'd' }) +
      [['What an embedded system is', 'b'], ['What turns one into a robot', 'v'], ['The words for a robot body', 'c']].map(([l, c], i) =>
        frag(i + 1, box(250, 240 + i * 74, 500, 56, c, { fo: 0.08 }) + t(285, 276 + i * 74, String(i + 1), { s: 24, c, w: 800 }) + t(325, 276 + i * 74, l, { s: 22, w: 600 }))).join('') });

  /* ============ S1 · What an embedded system is ============ */
  add({ s: 1, d: 26, ti: 'Hardware plus software, for one job', b: '1.1',
    tech: 'Heading. Step 1: a hardware card on the left: a blue chip, small memory and port blocks. Step 2: a software card on the right: four lines of C; an arrow "compile → upload" from the card into the chip. Step 3: a green stamp across the middle: "one specific task".',
    mo: ['An embedded system: a computer built into a machine.', 'Hardware: a processor, memory, connections.', 'Software: a program, compiled and loaded onto the chip.', 'Programmed for one specific task.'],
    vo: "An embedded system is a computer built into a machine to do one specific job. {s1} It has two halves. The hardware: a processor, with memory, and connections to the outside world. {s2} And the software: a program, usually written in a language like C, compiled into machine code and loaded onto the chip. {s3} Together, they're built and programmed for one task, and nothing else.",
    why: 'The definition, split into its two halves so each can be opened up later.',
    svg: () => hd('An embedded system') + cap(40, 80, 'a computer built into a machine') +
      frag(1, box(60, 130, 360, 270, 'b', { fo: 0.05 }) + t(80, 160, 'hardware', { s: 18, c: 'b', w: 700 }) + chip(150, 200, 150, 90, { l: 'CPU', ls: 22 }) +
        box(90, 320, 120, 44, 'b', { l: 'memory', ls: 15, fo: 0.1 }) + box(240, 320, 150, 44, 'b', { l: 'inputs / outputs', ls: 15, fo: 0.1 })) +
      frag(2, code(560, 140, 380, ['void loop() {', '  read_sensor();', '  decide();', '  drive_motor();', '}'], { title: 'software · C' }) +
        arr(560, 250, 430, 250, 'b', { sw: 3 }) + t(495, 238, 'compile → upload', { a: 'middle', s: 14, c: 'b', w: 600 })) +
      frag(3, stamp(500, 460, 'one specific task', 'g', { s: 26 })) });

  add({ s: 1, d: 30, ti: 'A laptop versus a microwave', b: '1.1',
    tech: 'Split frame. Step 1, left: a laptop with four small window cards jostling on its screen (video, document, browser, music), a "+ new app" pill. Step 2, right: a microwave with one program card on a loop arrow: read keys → heat → count down → beep. Step 3: captions "general-purpose" (grey) and "embedded" (blue) under each.',
    mo: ['Compare it with a laptop.', 'A laptop: many programs at once, and new ones tomorrow.', 'A microwave: one program, for its whole life.', 'General-purpose versus embedded.'],
    vo: "Compare that with a laptop. {s1} A laptop is general-purpose. Right now it might be playing a video, holding a document open and running a browser, all at once, and tomorrow you'll install something new. {s2} A microwave runs one program. Read the keypad, heat, count down, beep. It will run that same program for its whole life. {s3} That's the difference. A general-purpose computer is for anything. An embedded one is married to its job.",
    why: 'The contrast makes "one specific task" concrete; viewers know both machines.',
    svg: () => line(500, 90, 500, 470, 'k') +
      frag(1, laptop(250, 230) + [['video', 175, 180], ['document', 250, 205], ['browser', 200, 240], ['music', 290, 172]].map(([l, x, y]) => box(x - 45, y - 16, 90, 32, 'p', { l, ls: 13, fo: 0.12 })).join('') + pill(205, 320, '+ new app tomorrow', 'p', { s: 13 })) +
      frag(2, microwave(750, 220) + box(640, 300, 220, 120, 'b', { fo: 0.06 }) + ['read keys', 'heat', 'count down', 'beep'].map((l, i) => t(750, 326 + i * 24, l, { a: 'middle', s: 15, c: 'b', w: 600 })).join('') +
        PA('M862 320 C912 330 912 400 862 410', 'b', { sw: 2.5 }) + arr(870, 405, 862, 410, 'b', { sw: 0.1, h: 10 })) +
      frag(3, t(250, 470, 'general-purpose', { a: 'middle', s: 24, c: 'p', w: 800 }) + t(750, 470, 'embedded', { a: 'middle', s: 24, c: 'b', w: 800 })) });

  add({ s: 1, d: 29, ti: 'The embedded loop', b: '1.loop',
    tech: 'The key diagram of the video. Step 1: amber inputs box (a button, a thermometer, a sensor). Step 2: blue processor box with a memory strip. Step 3: lilac outputs box (a motor, an LED, a display). Step 4: a curved arrow from outputs back to inputs, "again", and a clock under the processor ticking; the caption "read · decide · act · repeat".',
    mo: ['Every embedded system runs one loop.', 'Read the inputs.', 'Decide: the processor runs its program.', 'Act: drive the outputs.', 'Again, thousands of times a second, paced by a clock.'],
    vo: "Every embedded system runs the same basic loop. {s1} Read the inputs: a button press, a temperature, a sensor value. {s2} Decide: the processor runs its program, with memory to hold the code and the data. {s3} Act: drive the outputs, a motor, a light, a display. {s4} Then do it again, thousands of times a second, paced by a clock. Read, decide, act, repeat. A robot is built around exactly this loop.",
    why: 'The one picture every later frame hangs on; it returns as the robot diagram.',
    svg: () => hd('The loop') +
      frag(1, box(50, 170, 240, 160, 'a', { fo: 0.08 }) + t(170, 200, 'inputs', { a: 'middle', s: 20, c: 'a', w: 800 }) + pill(80, 225, 'button', 'a', { s: 14 }) + pill(170, 225, 'temperature', 'a', { s: 14 }) + pill(110, 270, 'sensor value', 'a', { s: 14 })) +
      frag(2, arr(295, 250, 375, 250, 'd', { sw: 3 }) + box(380, 170, 240, 160, 'b', { fo: 0.08 }) + t(500, 200, 'processor', { a: 'middle', s: 20, c: 'b', w: 800 }) + chip(445, 220, 110, 56, { pins: 4, l: 'CPU', ls: 16 }) + box(420, 292, 160, 26, 'b', { l: 'memory: code + data', ls: 12, fo: 0.12 })) +
      frag(3, arr(625, 250, 705, 250, 'd', { sw: 3 }) + box(710, 170, 240, 160, 'v', { fo: 0.08 }) + t(830, 200, 'outputs', { a: 'middle', s: 20, c: 'v', w: 800 }) + motor(770, 260, { r: 22 }) + led(860, 250, true, { r: 11 }) + R_(892, 236, 44, 30, 'v', 0.2)) +
      frag(4, PA('M830 335 C830 440 170 440 170 335', 'g', { sw: 3 }) + arr(176, 352, 170, 336, 'g', { sw: 0.1, h: 13 }) + t(500, 445, 'again', { a: 'middle', s: 18, c: 'g', w: 700 }) + clockI(500, 365, 18, 'b') +
        t(500, 505, 'read  ·  decide  ·  act  ·  repeat', { a: 'middle', s: 26, w: 800 })) });

  add({ s: 1, d: 40, ti: 'Inside the box', b: '1.3',
    tech: 'A big blue chip in the centre. Callouts appear one per step: (1) CPU, top-left, "runs the instructions: microcontroller, microprocessor or DSP"; (2) memory, top-right, "program + data"; (3) I/O ports, bottom-left, two rows: communication (USB, radio, infrared) and user interface (keys, lights, displays); (4) power + timers, bottom-right, a battery and a crystal-clock icon.',
    mo: ['Open the box.', 'The processor runs the instructions.', 'Memory holds the program and the data.', 'Ports talk to devices and to people.', 'Power and timers: steady voltage, exact time.'],
    vo: "Open the box and you'll find a handful of parts. {s1} The processor, or CPU. Usually it's a microcontroller or a microprocessor, sometimes a digital signal processor. It runs the instructions. {s2} Memory, to hold the program and the data it's working on. {s3} Input and output ports. Some talk to other devices, like USB or a radio link. Others talk to people, through keys, lights and displays. {s4} And the support crew: a power supply to keep the voltage steady, and timers driven by a crystal clock, so the system can measure time and wait exactly as long as it needs to.",
    why: 'Names the parts once, on one picture, without turning it into a list to memorise.',
    svg: () => chip(400, 210, 200, 130, { l: 'embedded system', ls: 17, pins: 7 }) +
      frag(1, card(40, 90, 300, 100, 'CPU', ['runs the instructions', 'microcontroller · microprocessor · DSP'], 'b', { sans: 1, bs: 14 }) + line(340, 150, 395, 230, 'b', { dash: 1 })) +
      frag(2, card(660, 90, 300, 100, 'memory', ['the program (kept)', 'the data (working)'], 'b', { sans: 1, bs: 14 }) + line(660, 150, 605, 230, 'b', { dash: 1 })) +
      frag(3, card(40, 360, 330, 120, 'input / output ports', ['to devices: USB · radio · infrared', 'to people: keys · lights · displays'], 'a', { sans: 1, bs: 14 }) + line(370, 400, 395, 320, 'a', { dash: 1 })) +
      frag(4, card(640, 360, 320, 120, 'power and timers', ['steady voltage', 'a crystal clock: exact delays'], 'p', { sans: 1, bs: 14 }) + battery(870, 420) + line(640, 400, 605, 320, 'p', { dash: 1 })) });

  const bits = (x, y, full, c) => [0, 1, 2, 3].map(r => [0, 1, 2, 3, 4, 5].map(k => R_(x + k * 26, y + r * 26, 20, 20, c, full ? ((r * 7 + k * 3) % 5 < 3 ? 0.85 : 0.15) : 0.03, { rx: 3, sw: 1.2 })).join('')).join('');
  add({ s: 1, d: 51, ti: 'Memory and the off switch', b: '1.3.mem',
    tech: 'Two memory blocks, each a 6 × 4 grid of bit squares, both patterned: "flash / ROM" (blue) and "RAM" (amber), a green ON switch above. Step 1: the switch flips OFF; the RAM grid empties to blank squares, flash keeps its pattern; labels "non-volatile: keeps" / "volatile: forgets". Step 2: below RAM, two small cards: SRAM (a loop of transistors: fast, bulky) and DRAM (a leaky capacitor, refreshed: cheaper, denser). Step 3: below flash, a row of family pills: ROM → PROM → EPROM → EEPROM → flash.',
    mo: ['Two kinds of memory, power on.', 'Power off: RAM forgets, flash keeps.', 'Static RAM versus dynamic RAM.', 'The non-volatile family, from ROM to flash.'],
    vo: "Memory comes in two kinds, and you can tell them apart the moment the power goes off. {s1} Volatile memory, RAM, forgets everything. Non-volatile memory, like ROM or flash, keeps it. That's why the program lives in flash: switch the machine back on and it's still there. {s2} RAM comes in two flavours. Static RAM holds each bit in a little loop of transistors: fast, but bulky. Dynamic RAM stores each bit as charge on a tiny capacitor that slowly leaks, so it has to be refreshed constantly. It's slower, but cheaper and denser. {s3} The non-volatile family grew up over the decades, from memory fixed at the factory, through chips you could erase with ultraviolet light or with electricity, to the flash in almost every device today.",
    why: 'The off switch makes volatile and non-volatile visible instead of a definition.',
    svg: () => hd('Memory') + fragOut(1, pswitch(500, 90, true)) + frag(1, pswitch(500, 90, false)) +
      t(255, 140, 'flash / ROM', { a: 'middle', s: 18, c: 'b', w: 700 }) + bits(180, 155, true, 'b') +
      t(745, 140, 'RAM', { a: 'middle', s: 18, c: 'a', w: 700 }) + fragOut(1, bits(670, 155, true, 'a')) +
      frag(1, bits(670, 155, false, 'a') + t(255, 280, 'non-volatile: keeps', { a: 'middle', s: 17, c: 'g', w: 700 }) + t(745, 280, 'volatile: forgets', { a: 'middle', s: 17, c: 'r', w: 700 })) +
      frag(2, card(560, 310, 190, 120, 'SRAM', ['a loop of transistors', 'fast · bulky'], 'a', { sans: 1, bs: 13 }) + card(770, 310, 190, 120, 'DRAM', ['a leaky capacitor,', 'refreshed: cheaper,', 'denser'], 'a', { sans: 1, bs: 13 })) +
      frag(3, ['ROM', 'PROM', 'EPROM', 'EEPROM', 'flash'].map((l, i) => pill(40 + i * 95, 330, l, 'b', { s: 14, w: 82 }) + (i < 4 ? t(125 + i * 95, 351, '→', { s: 14, c: 'd' }) : '')).join('') +
        cap(40, 395, 'fixed at the factory → erasable by UV light or electricity → flash')) });

  add({ s: 1, d: 40, ti: 'The software layers', b: '1.3.sw',
    tech: 'A stack builds bottom-up on the left: hardware (grey) → firmware (blue) → real-time OS (blue, dashed: optional) → the program (blue, bright). Each layer gets a one-line gloss on its right. Step 4: an IDE window on the right with three tabs: editor, compiler, debugger.',
    mo: ['Software comes in layers.', 'Firmware: ships with the hardware.', 'A real-time OS: tasks meet their deadlines.', 'The program for this one machine.', 'Written in an IDE: editor, compiler, debugger.'],
    vo: "The software side has layers too. {s1} Firmware is the low-level software that ships with the hardware and gets it running. On modern devices it can usually be updated. {s2} Some systems add a real-time operating system: a small operating system whose whole job is to make sure every task finishes before its deadline. {s3} On top sits the program for this one machine, written for its exact hardware. {s4} Developers write it in an integrated development environment: an editor to write the code, a compiler to turn it into machine code, and a debugger to step through it while it runs.",
    why: 'Gives firmware and RTOS honest one-line meanings, so they are not mysteries later.',
    svg: () => hd('Layers of software') + box(60, 400, 330, 56, 'p', { l: 'hardware', ls: 18, fo: 0.06 }) +
      frag(1, box(60, 330, 330, 56, 'b', { l: 'firmware', ls: 18, fo: 0.1 }) + t(410, 364, 'ships with the hardware; often updatable', { s: 15, c: 'd' })) +
      frag(2, box(60, 260, 330, 56, 'b', { l: 'real-time OS (optional)', ls: 18, fo: 0.06, dash: 1 }) + t(410, 294, 'makes every task meet its deadline', { s: 15, c: 'd' })) +
      frag(3, box(60, 190, 330, 56, 'b', { l: 'the program', ls: 18, fo: 0.2, sw: 3 }) + t(410, 224, 'written for this exact hardware', { s: 15, c: 'd' })) +
      frag(4, box(700, 110, 260, 200, 's', { fo: 0.05 }) + t(716, 136, 'IDE', { s: 15, c: 'd', w: 700 }) + ['editor', 'compiler', 'debugger'].map((l, i) => pill(716 + i * 80, 150, l, 'b', { s: 12, w: 74 })).join('') +
        code(716, 196, 228, ['x = read();', 'if (x > 30) fan();'], { s: 13, lh: 22 })) });

  /* ============ S2 · Kinds, traits and where they live ============ */
  const WS = [[4, '1970s calculators'], [8, 'early microcontrollers'], [16, 'industrial control'], [32, 'most robot controllers today'], [64, 'phones: systems on a chip']];
  add({ s: 2, d: 34, ti: 'Word size grows', b: '1.2.1',
    tech: 'A horizontal bar chart: bars of length ∝ bits, 4 · 8 · 16 · 32 · 64, each with a row of that many tiny lamps (64 drawn as two rows of 32) and a short label. Steps reveal 8, 16, 32, 64; the 32-bit bar is highlighted blue "most robots".',
    mo: ['Since the 1960s; the first microprocessor systems used 4 bits.', '8 bits.', '16 bits.', '32 bits: most robot controllers today.', '64 bits: phones, whole systems on one chip.'],
    vo: "Embedded systems go back to the 1960s, when a computer helped guide the Apollo spacecraft to the Moon. The first ones built on microprocessors, in the 1970s, handled just 4 bits at a time. {s1} Then 8, {s2} then 16, {s3} then 32, which is where most of the controllers inside robots sit today. {s4} And 64 bits in phones, where a whole system, with several processor cores, sits on a single chip. That number, the word size, is how much data the processor handles in one go.",
    why: 'Replaces a list of "generations" with the one quantity that actually grew.',
    svg: () => hd('Word size: bits handled at once') +
      WS.map(([b, l], i) => {
        const y = 110 + i * 78, row = n => Array.from({ length: n }, (_, k) => C_(160 + k * 11, y + 14, 4, b === 32 ? 'b' : 'a', 0.75, { sw: 0 })).join('');
        const body = t(110, y + 20, String(b), { a: 'end', s: 24, w: 800, c: b === 32 ? 'b' : 'i' }) + (b === 64 ? row(32) + Array.from({ length: 32 }, (_, k) => C_(160 + k * 11, y + 30, 4, 'a', 0.75, { sw: 0 })).join('') : row(b)) +
          t(b === 64 ? 530 : 175 + b * 11, y + 20, l, { s: 15, c: b === 32 ? 'b' : 'd', w: 600 });
        return i ? frag(i, body) : body;
      }).join('') });

  add({ s: 2, d: 39, ti: 'Four kinds', b: '1.2.2',
    tech: 'Four bins in a row, each with an icon: stand-alone (a camera), real-time (a jet with a stopwatch), networked (a house with signal waves), mobile (a phone with a battery). One bin per step. Step 5: a small blue rover drops in front; four green ticks light, one in each bin, "a robot: all four at once".',
    mo: ['Sorted by what they need to do.', 'Stand-alone: works by itself.', 'Real-time: must finish within a deadline.', 'Networked: shares data over a network.', 'Mobile: carries its own power.', 'A robot is usually all four.'],
    vo: "Embedded systems are also sorted by what they need to do. {s1} Stand-alone systems work by themselves, like a digital camera. {s2} Real-time systems must finish each task within a deadline. For a flight controller, an answer that comes late is a wrong answer. {s3} Networked systems share data over a network, like a home security system. {s4} Mobile systems run on batteries, like the phone in your pocket. {s5} A robot is usually all four at once. It works on its own, it must react in time, it often talks to a network, and it carries its own power.",
    why: 'The sorting ends on the robot, which ties the classification back to the video\'s subject.',
    svg: () => hd('Four kinds') +
      [['stand-alone', camera], ['real-time', (x, y) => clockI(x, y, 30, 'r')], ['networked', (x, y) => R_(x - 30, y - 10, 60, 40, 'p', 0.1) + PA(`M${x - 38} ${y - 8} L${x} ${y - 40} L${x + 38} ${y - 8}`, 'p') + [16, 26].map(r => PA(`M${x + 40} ${y - 30 - r * 0.3} Q${x + 40 + r} ${y - 30} ${x + 40} ${y - 30 + r * 0.3}`, 'c', { sw: 2 })).join('')], ['mobile', phone]].map(([l, ic], i) =>
        frag(i + 1, box(40 + i * 235, 110, 215, 230, 'b', { fo: 0.04 }) + ic(147 + i * 235, 200) + t(147 + i * 235, 300, l, { a: 'middle', s: 19, w: 700 }))).join('') +
      frag(5, rover(500, 440, { k: 1.2 }) + [0, 1, 2, 3].map(i => check(147 + i * 235, 140, 'g', 26)).join('') + t(600, 450, 'a robot: all four at once', { s: 20, c: 'g', w: 700 })) });

  add({ s: 2, d: 38, ti: 'Four traits that matter in a robot', b: '1.4',
    tech: 'Four cards in a 2 × 2 grid build one per step: real time (pacemaker icon, "every beat on schedule"), power (battery, "years on one battery"), size and weight (drone, "everything must be lifted"), reliability (a green shield, "a medicine pump can\'t crash"). Step 5: a strip below: "also: specialised · distributed · tough · built on a microcontroller".',
    mo: ['Four traits matter most in a robot.', 'Real time.', 'Power.', 'Size and weight.', 'Reliability.', 'And a few more: the designer\'s checklist.'],
    vo: "Four traits matter most when the embedded system is inside a robot. {s1} Real time: a pacemaker has to fire each beat on schedule, not roughly on schedule. {s2} Power: it also has to last for years on one small battery, so every bit of current counts. {s3} Size and weight: whatever you put on a drone, it has to lift. {s4} Reliability: a pump that delivers medicine can't crash. {s5} Add a few more, being specialised, working as part of a larger system, and coping with heat, cold and wind, and you have the designer's checklist.",
    why: 'Keeps four of the eight characteristics, each with one memorable example, and names the rest in passing.',
    svg: () => hd('Four traits') +
      [['real time', 'every beat on schedule', (x, y) => pacer(x, y)], ['power', 'years on one battery', (x, y) => battery(x - 35, y - 18)], ['size and weight', 'everything has to be lifted', (x, y) => drone(x, y, { k: 0.9 })], ['reliability', 'a medicine pump can\'t crash', (x, y) => shield(x, y)]].map(([l, s, ic], i) => {
        const x = 50 + (i % 2) * 460, y = 90 + Math.floor(i / 2) * 175;
        return frag(i + 1, box(x, y, 440, 155, 'b', { fo: 0.05 }) + ic(x + (i ? 90 : 60), y + 80) + t(x + 210, y + 66, l, { s: 22, w: 800 }) + t(x + 210, y + 96, s, { s: 16, c: 'd' }));
      }).join('') +
      frag(5, t(500, 470, 'also: specialised  ·  part of a larger system  ·  tough enough for heat, cold and wind', { a: 'middle', s: 17, c: 'p', w: 600 })) });

  add({ s: 2, d: 43, ti: 'Everywhere, and where next', b: '1.5–1.7',
    tech: 'A montage row of eight paper pills: home · work · sport · health · entertainment · shopping · travel · security. Step 1: three trend cards: Internet of Things (sensors → big data → algorithms + computing power → decisions on the device), cyber-physical (remote surgery, space), context-aware (a smart speaker that knows who\'s talking). Step 2: the loop diagram slides in at the bottom and a lilac arm is attached to its outputs: "put the loop in a body that moves → a robot".',
    mo: ['Embedded systems are everywhere.', 'Three trends push them further.', 'Put the loop in a body that moves: a robot.'],
    vo: "Embedded systems are everywhere: at home, at work, in sports watches and hospitals, in cars, cash machines and security cameras. {s1} Three trends are pushing them further. The internet of things connects them, so billions of sensors produce big data, and better algorithms and faster chips turn that data into decisions on the device itself. Cyber-physical systems tie computing tightly to the physical world, as in remote surgery or space exploration. And context-aware systems sense their surroundings and adapt, like a smart speaker that knows who's talking. {s2} But the biggest step is a simple one. Put the loop inside a body that moves, and you have a robot.",
    why: 'A fast montage, then the bridge from embedded systems to robots.',
    svg: () => ['home', 'work', 'sport', 'health', 'entertainment', 'shopping', 'travel', 'security'].map((l, i) => pill(40 + i * 114, 60, l, 'p', { s: 14, w: 104 })).join('') +
      frag(1, card(40, 120, 300, 140, 'Internet of Things', ['sensors → big data', 'algorithms + computing power', '→ decisions on the device'], 'b', { sans: 1, bs: 14 }) +
        card(350, 120, 300, 140, 'Cyber-physical', ['computing tied to the', 'physical world: remote', 'surgery, space'], 'b', { sans: 1, bs: 14 }) +
        card(660, 120, 300, 140, 'Context-aware', ['senses its surroundings', 'and adapts: a speaker that', 'knows who is talking'], 'b', { sans: 1, bs: 14 })) +
      frag(2, loopD(60, 330, { k: 0.75, power: false }) + arm2(700, 470, 80, 65, 70, -55, { sw: 10 }) + arr(555, 356, 650, 410, 'v', { sw: 2.5 }) + t(500, 530, 'put the loop in a body that moves → a robot', { a: 'middle', s: 22, c: 'v', w: 800 })) });

  /* ============ S3 · What a robot is ============ */
  add({ s: 3, d: 29, ti: 'Where the word comes from', b: '2.1',
    tech: 'A playbill card: "R.U.R." in large type, "1921 · Karel Čapek", a row of three grey figures. Step 1: the word "robota" with its gloss "forced labour", and a small note "suggested by his brother, Josef". Step 2: the modern meaning in a blue box: "a machine that senses, decides and moves".',
    mo: ['The word is about a century old.', 'From the Czech robota: forced labour.', 'Today: a machine that senses, decides and moves.'],
    vo: "The word robot is about a century old. It comes from a 1921 play by the Czech writer Karel Čapek, called R.U.R., about factory-made workers who eventually rebel. {s1} The word came from the Czech robota, meaning forced labour, and it was Čapek's brother Josef who suggested it. {s2} Today the word means something more precise: a machine that senses its surroundings, decides what to do, and moves to do it.",
    why: 'A quick, true origin story that ends on the working definition.',
    svg: () => box(80, 100, 340, 300, 'p', { fo: 0.05 }) + t(250, 190, 'R.U.R.', { a: 'middle', s: 64, w: 800 }) + t(250, 230, '1921 · a play by Karel Čapek', { a: 'middle', s: 16, c: 'd' }) +
      [190, 250, 310].map(x => person(x, 330, { k: 1, c: 'd' })).join('') +
      frag(1, t(500, 180, 'robota', { s: 44, w: 800, c: 'a', it: 1 }) + t(500, 220, '= forced labour (Czech)', { s: 20, c: 'a' }) + cap(500, 250, 'suggested by his brother, Josef')) +
      frag(2, box(480, 300, 440, 100, 'b', { fo: 0.08 }) + t(700, 340, 'today: a machine that', { a: 'middle', s: 18, c: 'd' }) + t(700, 375, 'senses · decides · moves', { a: 'middle', s: 26, c: 'b', w: 800 })) });

  const MS = [[1921, 'R.U.R.', 'the word'], [1942, 'Three Laws', 'Asimov'], [1961, 'Unimate', 'first industrial robot'], [1966, 'Shakey', 'mobile robot that reasons'], [1985, 'surgery', 'robot-guided biopsy'],
    [2000, 'ASIMO', 'walking humanoid'], [2002, 'Roomba', 'robot vacuum'], [2005, 'BigDog', 'four legs, rough ground'], [2012, 'Curiosity', 'rover on Mars']];
  const msIcon = (i, x, y) => [() => t(x, y + 8, '“…”', { a: 'middle', s: 26, c: 'p', w: 800 }), () => doc(x - 18, y - 22, 36, 44, null, null, { c: 'p' }), () => arm(x, y, { k: 0.55 }),
    () => rover(x, y + 4, { k: 0.55 }), () => arm(x, y, { k: 0.55, c: 'r' }), () => person(x, y + 8, { k: 0.75, c: 'b' }), () => vacuum(x, y, { k: 0.55 }), () => walker(x, y, { k: 0.55 }), () => rover(x, y + 4, { k: 0.55, c: 'a' })][i]();
  add({ s: 3, d: 47, ti: 'A century of milestones', b: '2.1.timeline',
    tech: 'A winding road in two rows (left→right, then right→left). Nine milestones as dots with a year, an icon and a two-line label. Shown at start: 1921. Steps add 1942 + 1961, 1966 + 1985, 2000 + 2002, 2005 + 2012. Icons are generic, no product art.',
    mo: ['1921: the word.', '1942 Three Laws; 1961 Unimate.', '1966 Shakey; 1985 robot-assisted surgery.', '2000 ASIMO; 2002 Roomba.', '2005 BigDog; 2012 Curiosity on Mars.'],
    vo: "From there, the milestones come quickly. {s1} In 1942 the writer Isaac Asimov set out his Three Laws of Robotics. The first industrial robot, Unimate, was patented in the 1950s and went to work on a General Motors line in 1961, lifting hot metal out of die-casting machines. {s2} From 1966, Shakey, at the Stanford Research Institute, was the first mobile robot that could reason about its own actions. In 1985 a robot arm helped guide a needle during brain surgery. {s3} Honda's walking humanoid, ASIMO, arrived in 2000, and the Roomba vacuum in 2002. {s4} BigDog, a four-legged robot that kept its balance on rough ground, came in 2005. And in 2012 the Curiosity rover landed on Mars.",
    why: 'Nine milestones instead of eighteen, chosen so each era has one recognisable machine.',
    svg: () => {
      const pos = i => i < 5 ? [90 + i * 205, 170] : [910 - (i - 5) * 205 - 102, 400];
      const road = PA('M50 170 H930 C990 170 990 400 930 400 H120', 'k', { sw: 6 });
      const m = i => { const [x, y] = pos(i), [yr, a, b] = MS[i]; return C_(x, y, 8, 'g', 1, { sw: 0 }) + t(x, y + 32, String(yr), { a: 'middle', s: 17, w: 800 }) + msIcon(i, x, y - 50) + t(x, y + 54, a, { a: 'middle', s: 15, w: 700 }) + t(x, y + 72, b, { a: 'middle', s: 12, c: 'd' }); };
      const grp = [[0], [1, 2], [3, 4], [5, 6], [7, 8]];
      return road + grp.map((gi, k) => k ? frag(k, gi.map(m).join('')) : gi.map(m).join('')).join('');
    } });

  add({ s: 3, d: 41, ti: 'The Three Laws, and why they stay fiction', b: '2.2',
    tech: 'Three stacked paper cards, one per step, each with a large numeral. Step 4: a red-bordered box below: a sensor icon pointing at the word "harm" with a red ✗, "no sensor measures harm"; the caption "a robot knows only what it senses and what it is programmed to do".',
    mo: ['Asimov\'s Three Laws.', 'One: do not harm a human.', 'Two: obey, unless that breaks law one.', 'Three: protect yourself, unless that breaks one or two.', 'No sensor measures harm.'],
    vo: "Asimov's laws are the most famous rules ever written for robots. {s1} One: a robot may not injure a human being or, through inaction, allow a human being to come to harm. {s2} Two: it must obey orders given by human beings, unless they conflict with the first law. {s3} Three: it must protect its own existence, unless that conflicts with the first two. {s4} But they're fiction, and nobody knows how to build them in. No sensor measures harm. A real robot only knows what its sensors tell it and what its program decides, which is exactly why sensing and control matter so much.",
    why: 'The famous laws, and the honest twist that sets up the rest of robotics as sensing and control.',
    svg: () => hd('The Three Laws of Robotics') + cap(40, 78, 'Isaac Asimov, 1942') +
      [['1', 'May not injure a human, or by inaction allow a human to come to harm.'], ['2', 'Must obey human orders, unless that conflicts with the First Law.'], ['3', 'Must protect itself, unless that conflicts with the First or Second Law.']].map(([n, s], i) =>
        frag(i + 1, box(60, 100 + i * 82, 880, 66, 'p', { fo: 0.05 }) + t(96, 145 + i * 82, n, { a: 'middle', s: 34, w: 800, c: 'a' }) + t(130, 140 + i * 82, s, { s: 19 }))).join('') +
      frag(4, box(60, 360, 880, 130, 'r', { fo: 0.05 }) + sonar(150, 425) + arr(210, 425, 330, 425, 'a', { dash: 1 }) + t(345, 435, '“harm”', { s: 30, w: 800, c: 'r' }) + cross(480, 436, 'r', 34) +
        t(530, 415, 'no sensor measures harm', { s: 22, w: 800, c: 'r' }) + t(530, 448, 'a robot knows only what it senses', { s: 16, c: 'd' }) + t(530, 470, 'and what it is programmed to do', { s: 16, c: 'd' })) });

  add({ s: 3, d: 46, ti: 'A robot: the loop with a body', b: '2.3.robot',
    tech: 'A quote card at the top: the 1979 Robot Institute of America definition, shortened with an ellipsis. Step 1: the loop diagram (sensor, controller, actuator, power), the controller blue, sensor amber, actuator lilac. Step 2: a lilac arm grows out of the actuator box; a dashed green arrow runs from the arm back to the sensor: "moving changes what it senses". Step 3: a small "learns and adapts" pill above the controller.',
    mo: ['A formal definition, 1979.', 'Four parts: sensors, controller, actuators, power.', 'The difference: the outputs move the machine itself.', 'Today we also expect it to adapt.'],
    vo: "In 1979 the Robot Institute of America wrote a formal definition: a reprogrammable, multi-functional manipulator, designed to move material, parts, tools or specialised devices through variable programmed motions, for a variety of tasks. {s1} Strip that down and a robot has four parts: sensors, a controller, actuators and a power supply. Sensors feed the controller, the controller drives the actuators, and power runs all three. {s2} It's the same read, decide, act loop as any embedded system. The difference is the body. Here the outputs move the machine itself, and that changes what the sensors see next. {s3} And today we expect more: a robot that learns and reacts, even in places it was never programmed for.",
    why: 'The block diagram that every later video zooms into; drawn as the embedded loop so the two ideas fuse.',
    svg: () => box(40, 30, 920, 86, 'p', { fo: 0.05 }) + t(60, 58, '“A reprogrammable, multi-functional manipulator designed to move material, parts,', { s: 16, it: 1 }) +
      t(60, 82, 'tools, or specialized devices through variable programmed motions …”', { s: 16, it: 1 }) + t(940, 104, 'Robot Institute of America, 1979', { a: 'end', s: 13, c: 'd' }) +
      frag(1, loopD(40, 230, { k: 0.85 })) +
      frag(2, arm2(780, 470, 95, 75, 75, -55, { sw: 11 }) + arr(600, 262, 720, 360, 'v', { sw: 3 }) + PA('M870 345 C960 230 900 180 640 180 H112 V225', 'g', { sw: 2.5, dash: 1 }) + arr(112, 212, 112, 228, 'g', { sw: 0.1, h: 12 }) +
        t(640, 170, 'moving changes what it senses', { a: 'middle', s: 15, c: 'g', w: 600 })) +
      frag(3, pill(245, 190, 'learns and adapts', 'b', { s: 14 })) });

  /* ============ S4 · The words for a robot body ============ */
  add({ s: 4, d: 24, ti: 'Links and joints', b: '2.3.vocab',
    tech: 'A large two-link arm on the left (lilac). Step 1: the two links glow and are labelled "link". Step 2: the two joints get rings, "joint". Step 3, right top: a revolute joint inset, a hinge with a curved arrow, "revolute: rotates". Step 4, right bottom: a prismatic joint inset, a rod sliding in a sleeve with a straight arrow, "prismatic: slides".',
    mo: ['Take a simple arm.', 'The rigid pieces are links.', 'The connections are joints.', 'A revolute joint rotates.', 'A prismatic joint slides.'],
    vo: "Now the words for a robot's body. Take a simple arm. {s1} The rigid pieces are called links. {s2} The connections between them are joints. A joint lets one link move relative to the one before it. {s3} There are two basic kinds. A revolute joint rotates, like your elbow. {s4} A prismatic joint slides, like a drawer, or a telescope.",
    why: 'Builds the two words every later diagram uses, on the arm that recurs.',
    svg: () => arm2(220, 440, 170, 140, 62, -50, { sw: 16 }) +
      frag(1, t(195, 370, 'link', { s: 20, c: 'v', w: 800 }) + t(420, 220, 'link', { s: 20, c: 'v', w: 800 })) +
      frag(2, (() => { const p = arm2.pts(220, 440, 170, 140, 62, -50); return C_(220, 440, 22, 'c', 0, { fill: 'none', sw: 3 }) + C_(p.e[0], p.e[1], 22, 'c', 0, { fill: 'none', sw: 3 }) + t(p.e[0] - 30, p.e[1] - 30, 'joint', { a: 'end', s: 20, c: 'c', w: 800 }) + t(258, 470, 'joint', { s: 20, c: 'c', w: 800 }); })()) +
      frag(3, box(580, 80, 380, 180, 'c', { fo: 0.04 }) + line(640, 200, 720, 200, 'v', { sw: 12 }) + line(720, 200, 790, 140, 'v', { sw: 12 }) + C_(720, 200, 12, 'c', 0.5) +
        PA('M760 205 A40 40 0 0 0 752 168', 'a', { sw: 3 }) + arr(756, 176, 752, 166, 'a', { sw: 0.1, h: 12 }) + t(820, 200, 'revolute', { s: 22, w: 800, c: 'c' }) + t(820, 228, 'rotates', { s: 16, c: 'd' })) +
      frag(4, box(580, 290, 380, 180, 'c', { fo: 0.04 }) + R_(620, 360, 120, 36, 'v', 0.12, { rx: 6 }) + line(700, 378, 790, 378, 'v', { sw: 12 }) + arr(720, 425, 790, 425, 'a', { sw: 3 }) +
        t(820, 385, 'prismatic', { s: 22, w: 800, c: 'c' }) + t(820, 413, 'slides', { s: 16, c: 'd' })) });

  add({ s: 4, d: 25, ti: 'End-effector and workspace', b: '2.3.vocab',
    tech: 'The arm, base at (380, 430). Step 1: the gripper glows; label "end-effector" with three small tool pills: gripper · welding torch · paint nozzle. Step 2: six ghost poses fan out (dashed arms). Step 3: the reachable region shades in teal (an annulus sector: radius from |L1 − L2| to L1 + L2 above the floor), "workspace: every point the hand can reach".',
    mo: ['The end of the arm.', 'The tool there is the end-effector.', 'Swing the joints through their range…', '…and the hand sweeps out the workspace.'],
    vo: "Now look at the very end of the arm. {s1} The tool there is the end-effector: a gripper, a welding torch, a paint nozzle, whatever does the actual work. {s2} Swing the joints through all their positions, {s3} and the end-effector sweeps out a region. That region is the workspace: every place the robot can reach. Anything outside it, the robot simply cannot touch.",
    why: 'Shows the workspace as something the arm makes by moving, not a definition.',
    svg: () => {
      const bx = 380, by = 430, L1 = 160, L2 = 120;
      const ws = pl([...samp(a => [bx + (L1 + L2) * Math.cos(a), by - (L1 + L2) * Math.sin(a)], 0, Math.PI, 60), ...samp(a => [bx + (L1 - L2) * Math.cos(a), by - (L1 - L2) * Math.sin(a)], Math.PI, 0, 30)], 'c', { fill: 'c', fo: 0.14, sw: 2 });
      const tip = arm2.pts(bx, by, L1, L2, 55, -40).t;
      return line(80, 440, 920, 440, 'k') + frag(3, ws + t(bx, 120, 'workspace: every point the hand can reach', { a: 'middle', s: 20, c: 'c', w: 700 })) +
        frag(2, [[20, 30], [40, 80], [100, -30], [130, 20], [160, -60], [75, 60]].map(([a, b]) => arm2(bx, by, L1, L2, a, b, { ghost: 1, sw: 8, nobase: 1 })).join('')) +
        arm2(bx, by, L1, L2, 55, -40, { sw: 14 }) +
        frag(1, C_(tip[0], tip[1], 30, 'a', 0, { fill: 'none', sw: 3 }) + t(tip[0] + 40, tip[1] - 10, 'end-effector', { s: 20, c: 'a', w: 800 }) +
          pill(tip[0] + 40, tip[1] + 6, 'gripper', 'a', { s: 12 }) + pill(tip[0] + 120, tip[1] + 6, 'welding torch', 'a', { s: 12 }) + pill(tip[0] + 40, tip[1] + 44, 'paint nozzle', 'a', { s: 12 }));
    } });

  add({ s: 4, d: 35, ti: 'Position, orientation, pose, degrees of freedom', b: '2.3.pose',
    tech: 'Left: 3-D axes x, y, z with a blue point P and dashed drop-lines to the three axes, "position: x, y, z". Step 1: a small box beside it with three curved arrows (turn about each axis), "orientation: three angles". Step 2: the brace "position + orientation = pose". Step 3, right: two DoF tallies: a point with 3 straight arrows, "3 degrees of freedom"; a box with 3 straight + 3 curved arrows, "6".',
    mo: ['Position: three numbers along three axes.', 'Orientation: three angles.', 'Together: the pose.', 'Degrees of freedom: a point has 3, a solid object 6.'],
    vo: "To say where something is, you need its position: three numbers, x, y and z, measured along three axes. {s1} To say which way it's facing, you need its orientation: three more numbers, the angles it's turned about each axis. {s2} Position and orientation together are called its pose. {s3} And the number of independent ways something can move is its degrees of freedom. A point floating in space has three: it can slide along x, y and z. A solid object has six: three slides, and three turns.",
    why: 'Six numbers for a pose is the idea the arm frames and every later kinematics part rely on.',
    svg: () => {
      const M = iso(130, 300, 55);
      const P = [1.5, 2.2, 2];
      const pz = M(P[0], P[1], 0);
      return axes3(M, [2.6, 3.4, 3.2]) + seg3(M, P, [P[0], P[1], 0], 'd', { dash: 1, sw: 1.5 }) + seg3(M, [P[0], P[1], 0], [P[0], 0, 0], 'd', { dash: 1, sw: 1.5 }) + seg3(M, [P[0], P[1], 0], [0, P[1], 0], 'd', { dash: 1, sw: 1.5 }) +
        C_(...M(...P), 7, 'b', 1, { sw: 0 }) + t(M(...P)[0] + 12, M(...P)[1] - 8, 'P (x, y, z)', { s: 18, c: 'b', w: 700 }) + t(60, 450, 'position: x, y, z', { s: 18, c: 'b', w: 700 }) + C_(pz[0], pz[1], 3, 'd', 1, { sw: 0 }) +
        frag(1, R_(420, 150, 80, 56, 'v', 0.2, { rx: 6 }) + PA('M410 200 A50 22 0 0 0 510 200', 'a', { sw: 2.5 }) + PA('M460 130 A22 50 0 0 1 460 230', 'a', { sw: 2.5 }) + PA('M415 170 A45 45 0 0 1 505 150', 'a', { sw: 2.5 }) +
          t(460, 270, 'orientation: three angles', { a: 'middle', s: 18, c: 'a', w: 700 })) +
        frag(2, box(330, 330, 260, 70, 'g', { fo: 0.08 }) + t(460, 360, 'position + orientation', { a: 'middle', s: 16, c: 'd' }) + t(460, 386, '= pose', { a: 'middle', s: 22, c: 'g', w: 800 })) +
        frag(3, box(640, 100, 320, 150, 'c', { fo: 0.04 }) + C_(700, 175, 7, 'b', 1, { sw: 0 }) + arr(700, 175, 760, 175, 'c') + arr(700, 175, 700, 120, 'c') + arr(700, 175, 670, 205, 'c') + t(790, 170, 'a point', { s: 18, w: 700 }) + t(790, 198, '3 degrees of freedom', { s: 16, c: 'c', w: 700 }) +
          box(640, 280, 320, 170, 'c', { fo: 0.04 }) + R_(680, 340, 50, 40, 'v', 0.25, { rx: 4 }) + arr(730, 360, 775, 360, 'c') + arr(705, 340, 705, 300, 'c') + arr(690, 380, 665, 410, 'c') + PA('M672 330 A40 20 0 0 1 742 330', 'a', { sw: 2 }) +
          t(790, 360, 'a solid object', { s: 18, w: 700 }) + t(790, 388, '6: 3 slides + 3 turns', { s: 16, c: 'c', w: 700 }));
    } });

  add({ s: 4, d: 33, ti: 'Why arms have six joints', b: '2.3.dof',
    tech: 'Left: a planar two-joint arm reaching a green target dot, with two ghost alternatives showing the hand forced to different angles; "2 joints → 2 DoF: reach a point, but not choose the angle". Step 2, right: a six-joint industrial arm silhouette (base swivel, shoulder, elbow, three wrist joints, each joint ringed teal and numbered 1–6): "a pose needs 6 numbers → 6 joints".',
    mo: ['Degrees of freedom usually match the number of joints.', 'Two joints in a plane: a point, but not an angle too.', 'Six joints: reach a point and face any direction there.'],
    vo: "A robot's degrees of freedom usually equal its number of joints. {s1} This arm has two joints, moving in a flat plane, so it has two degrees of freedom. It can put its hand on a point, but then it can't also choose which way the hand points. {s2} That's why so many industrial arms have six joints. A full pose takes six numbers, so with six joints the hand can reach a point and face any direction there, anywhere inside its workspace.",
    why: 'Connects DoF to a design choice the viewer has seen on every factory arm.',
    svg: () => hd('Degrees of freedom = joints') +
      frag(1, arm2(130, 420, 170, 150, 70, -95, { sw: 12 }) + C_(324, 323, 10, 'g', 0.9, { sw: 0 }) + t(345, 318, 'target', { s: 14, c: 'g', w: 700 }) + t(140, 470, '2 joints → 2 degrees of freedom', { s: 18, w: 700 }) + t(140, 495, 'a point, but not the angle too', { s: 15, c: 'd' })) +
      frag(2, (() => {
        const pts = [[720, 440], [720, 380], [690, 250], [830, 200], [870, 205], [905, 215], [930, 240]];
        let s = R_(670, 440, 100, 22, 'p', 0.25, { rx: 4 }) + R_(690, 380, 60, 60, 'v', 0.15, { rx: 8 });
        s += pl(pts.slice(1), 'v', { sw: 14, op: 0.85 });
        pts.slice(1).forEach((p, i) => { s += C_(p[0], p[1], 11, 'c', 0.35, { sw: 2.5 }) + t(p[0] + (i === 1 ? -22 : 14), p[1] - 14, String(i + 1), { s: 15, c: 'c', w: 800 }); });
        return s + t(800, 498, 'a pose needs 6 numbers', { a: 'middle', s: 18, w: 700 }) + t(800, 523, '→ 6 joints', { a: 'middle', s: 18, c: 'c', w: 800 });
      })()) });

  add({ s: 4, d: 37, ti: 'Kinematics, dynamics, and three more words', b: '2.3.kd',
    tech: 'Split frame. Step 1, left: the arm in three faint successive poses with a dotted teal path of the hand, "kinematics: motion, without forces: where, and how fast". Step 2, right: the same arm with red-free lilac torque arcs at the joints and a grey gravity arrow on each link, "dynamics: the forces and torques that make it move". Step 3: a strip of three word cards across the bottom: actuator · sensor · co-robot, each with a one-line meaning.',
    mo: ['Two words for how a robot moves.', 'Kinematics: motion without forces.', 'Dynamics: the forces and torques behind it.', 'Actuator, sensor, co-robot.'],
    vo: "Two words describe how a robot moves. {s1} Kinematics is motion without forces: where the joints are, where the hand goes, and how fast. {s2} Dynamics adds the forces and torques: how hard each motor has to push to make that motion happen, against gravity and the arm's own weight. {s3} And three more words to finish. An actuator is whatever makes a part move: electric, hydraulic or pneumatic. A sensor turns a physical quantity into an electrical signal. And a co-robot, or collaborative robot, is one designed to work right next to people.",
    why: 'Separates the two kinds of motion maths before either is used, then closes the vocabulary.',
    svg: () => line(500, 70, 500, 380, 'k') +
      frag(1, [[20, 50], [45, 20], [70, -10]].map(([a, b], i) => arm2(130, 360, 110, 90, a, b, { sw: 9, op: 0.35 + i * 0.3, nobase: i < 2 })).join('') +
        pl([20, 45, 70].map((a, i) => arm2.pts(130, 360, 110, 90, a, [50, 20, -10][i]).t), 'c', { sw: 2.5, dash: 1 }) + t(250, 100, 'kinematics', { a: 'middle', s: 26, c: 'c', w: 800 }) + t(250, 128, 'motion without forces: where, how fast', { a: 'middle', s: 14, c: 'd' })) +
      frag(2, arm2(620, 360, 110, 90, 45, 20, { sw: 11 }) + PA('M584 350 A38 38 0 0 1 652 330', 'v', { sw: 3 }) + arr(646, 322, 654, 334, 'v', { sw: 0.1, h: 11 }) + t(560, 330, 'torque', { a: 'end', s: 13, c: 'v', w: 700 }) +
        arr(659, 300, 659, 350, 'p', { sw: 2 }) + arr(735, 230, 735, 280, 'p', { sw: 2 }) + t(745, 270, 'gravity', { s: 13, c: 'p' }) + t(750, 100, 'dynamics', { a: 'middle', s: 26, c: 'v', w: 800 }) + t(750, 128, 'the forces and torques behind it', { a: 'middle', s: 14, c: 'd' })) +
      frag(3, card(40, 400, 290, 90, 'actuator', ['makes a part move:', 'electric, hydraulic, pneumatic'], 'v', { sans: 1, bs: 13 }) + card(355, 400, 290, 90, 'sensor', ['turns a physical quantity', 'into an electrical signal'], 'a', { sans: 1, bs: 13 }) +
        card(670, 400, 290, 90, 'co-robot', ['built to work right', 'next to people'], 'p', { sans: 1, bs: 13 })) });

  /* ============ S5 · Robots at work ============ */
  add({ s: 5, d: 43, ti: 'Where robots work', b: '2.4',
    tech: 'A sorting tree: root "robots" at the top. Step 1: left branch "industrial" with two leaves: manufacturing (arm icon; weld · paint · assemble · pick and place) and logistics (rover icon; warehouse carts). Step 2: right branch "service": home (vacuum), medical (arm in red-free teal + a prosthetic hand), military (drone). Step 3: three more service leaves: entertainment (walker pet), space (rover, amber), education (a small kit robot with a code card).',
    mo: ['Where do robots work?', 'Industrial: factories and warehouses.', 'Service: home, hospital, military.', 'Service: entertainment, space, education.'],
    vo: "So where do robots work? {s1} Industrial robots came first. In factories, articulated arms weld, paint, assemble, and pick and place, over and over, in carefully controlled surroundings. In warehouses, mobile robots carry the goods, and there are more of them every year as online shopping grows. {s2} Service robots help people more directly: at home, cleaning floors or helping older people live independently; in hospitals, as surgical robots and prosthetic limbs; and in the military, defusing bombs and flying drones. {s3} Others entertain, like robot pets. Others explore, like the rovers on Mars. And some teach: kits that let students watch their code move something in the real world.",
    why: 'A two-branch tree turns a long list into a shape the viewer can hold.',
    svg: () => {
      const leaf = (ic, x, y, l, sub) => ic + t(x, y + 62, l, { a: 'middle', s: 15, w: 700 }) + t(x, y + 80, sub, { a: 'middle', s: 12, c: 'd' });
      return pill(440, 30, 'robots', 'p', { s: 18, w: 120 }) +
        frag(1, line(500, 62, 190, 110, 'd') + pill(110, 110, 'industrial', 'b', { s: 16, w: 160 }) + line(190, 142, 110, 190, 'd') + line(190, 142, 280, 190, 'd') +
          leaf(arm(110, 230, { k: 0.85 }), 110, 240, 'manufacturing', 'weld · paint · assemble') + leaf(rover(280, 238, { k: 0.85 }), 280, 240, 'logistics', 'warehouse carts')) +
        frag(2, line(500, 62, 690, 110, 'd') + pill(610, 110, 'service', 'v', { s: 16, w: 160 }) + line(690, 142, 690, 165, 'd') + line(480, 165, 880, 165, 'd') +
          [480, 680, 880].map(x => line(x, 165, x, 190, 'd')).join('') +
          leaf(vacuum(480, 232, { k: 0.75 }), 480, 240, 'home', 'cleaning · elder care') + leaf(hand(680, 250, { k: 0.5, c: 'v' }), 680, 240, 'medical', 'surgery · prosthetics') +
          leaf(drone(880, 232, { k: 0.75 }), 880, 240, 'military', 'bomb disposal · drones')) +
        frag(3, line(960, 165, 960, 360, 'd') + line(880, 165, 960, 165, 'd') + line(480, 360, 960, 360, 'd') + [480, 680, 880].map(x => line(x, 360, x, 385, 'd')).join('') +
          leaf(walker(480, 425, { k: 0.7 }), 480, 430, 'entertainment', 'robot pets') + leaf(rover(680, 430, { k: 0.7, c: 'a' }), 680, 430, 'space', 'Mars rovers') +
          leaf(rover(860, 430, { k: 0.6 }) + t(912, 420, '</>', { s: 16, c: 'b', w: 800, m: 1 }), 880, 430, 'education', 'kits that make code move'));
    } });

  /* ============ S6 · Outro ============ */
  add({ s: 6, d: 28, ti: 'Recap', b: 'recap',
    tech: 'Three recap cards build left to right: (1) a blue chip with a loop arrow, "an embedded system: one job, on time, forever"; (2) the loop diagram miniature with a lilac arm, "a robot: the loop with a body"; (3) a teal word cloud: link · joint · end-effector · workspace · pose · degrees of freedom.',
    mo: ['In short.', 'An embedded system: one job, on time.', 'A robot: the loop with a body.', 'Its body, in six words.'],
    vo: "So, in short. {s1} An embedded system is a small computer married to one job: read, decide, act, on time, for as long as the machine runs. {s2} A robot is that loop with a body: sensors in, a controller deciding, actuators moving. {s3} And a robot's body is described with a short list of words: links and joints, the end-effector and its workspace, its pose, and its degrees of freedom.",
    why: 'Three takeaways, each a picture from the video.',
    svg: () => t(60, 65, 'In short', { s: 24, w: 800 }) +
      frag(1, box(40, 100, 290, 300, 'b', { fo: 0.05 }) + chip(125, 150, 120, 80, { l: 'MCU', ls: 20 }) + PA('M140 260 C140 300 230 300 230 260', 'g', { sw: 2.5 }) + arr(234, 270, 230, 258, 'g', { sw: 0.1, h: 11 }) +
        t(185, 340, 'one job,', { a: 'middle', s: 20, w: 700 }) + t(185, 366, 'on time, forever', { a: 'middle', s: 20, w: 700 })) +
      frag(2, box(355, 100, 290, 300, 'v', { fo: 0.05 }) + loopD(370, 150, { k: 0.4, power: false }) + arm2(560, 300, 50, 40, 70, -50, { sw: 7 }) +
        t(500, 340, 'a robot: the loop', { a: 'middle', s: 20, w: 700 }) + t(500, 366, 'with a body', { a: 'middle', s: 20, w: 700 })) +
      frag(3, box(670, 100, 290, 300, 'c', { fo: 0.05 }) + ['link', 'joint', 'end-effector', 'workspace', 'pose', 'degrees of freedom'].map((w, i) => t(815, 150 + i * 36, w, { a: 'middle', s: 19, c: 'c', w: 700 })).join('')) });

  add({ s: 6, d: 5, ti: 'Title card', b: 'end',
    tech: 'The loop diagram, faint, centred. Step 1: the title in large type over it.',
    mo: ['The loop.', 'Sense, Decide, Act.'],
    vo: "Sense. Decide. Act. {s1} And then do it all again.",
    why: 'Closes on the title, which is the loop.',
    svg: () => g(loopD(155, 180, { power: false }), { op: 0.3 }) + frag(1, t(500, 420, 'Sense, Decide, Act', { a: 'middle', s: 58, w: 800 })) });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
