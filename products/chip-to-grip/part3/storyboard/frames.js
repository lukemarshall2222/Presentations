/* Storyboard data for "A Computer on a Chip" (From Chip to Grip, video 3 of 6): one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids (OUTLINE.md part 4)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there)
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text, and stands alone. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, fm, box, pill, arr, line, g, frag, fragOut, stamp, card, check, banner, pl, col,
    R_, C_, PA, chip, led, motor, hbridge, loopD, lamps, code, battery, pswitch, doc } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What a microcontroller is', fam: 'em' },
    { id: 'S2', name: 'Four ways to sort them', fam: 'em' },
    { id: 'S3', name: 'From text to a blinking light', fam: 'em' },
    { id: 'S4', name: 'Two bits drive a motor', fam: 'ac' },
    { id: 'S5', name: 'The usual chips', fam: 'em' },
    { id: 'S6', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });

  // the inside of a microcontroller, 400 x 270 at (0, 0)
  const dieBody = () => R_(0, 0, 400, 270, 'b', 0.05, { rx: 10, sw: 2.5 }) +
    box(15, 15, 150, 100, 'b', { l: 'CPU', ls: 24, fo: 0.22 }) +
    box(180, 15, 95, 45, 'b', { l: 'flash', ls: 15, fo: 0.1 }) + box(290, 15, 95, 45, 'b', { l: 'RAM', ls: 15, fo: 0.1 }) +
    box(180, 70, 95, 45, 'b', { l: 'timers', ls: 15, fo: 0.1 }) + box(290, 70, 95, 45, 'b', { l: 'ADC', ls: 15, fo: 0.1 }) +
    box(15, 130, 150, 45, 'b', { l: 'serial (UART)', ls: 15, fo: 0.1 }) + box(180, 130, 205, 45, 'b', { l: 'I/O pins (GPIO)', ls: 15, fo: 0.1 }) +
    [90, 282].map(x => line(x, 175, x, 205, 'b', { sw: 2 })).join('') + line(8, 65, 8, 225, 'b', { sw: 2 }) + line(8, 65, 15, 65, 'b', { sw: 2 }) +
    R_(15, 205, 370, 40, 'b', 0.12, { rx: 6, dash: 1 }) + t(200, 231, 'buses: address · data · control', { a: 'middle', s: 14, c: 'b', w: 600 });
  const die = (x, y, k = 1) => g(dieBody(), { x, y, k });
  // a little delivery truck facing left (o.r: facing right)
  const truck = (x, y, c, l, o = {}) => {
    const f = o.r ? -1 : 1;
    return `<g transform="translate(${x} ${y}) scale(${f} 1)">` + R_(0, -26, 62, 26, c, 0.35, { rx: 3 }) + R_(-20, -20, 20, 20, c, 0.6, { rx: 4 }) +
      C_(-8, 3, 6, c, 1, { sw: 0 }) + C_(48, 3, 6, c, 1, { sw: 0 }) + '</g>' + t(x + (o.r ? -31 : 31), y - 9, l, { a: 'middle', s: 12, c: 'i', w: 700 });
  };
  // a road from x1 to x2 centred on y
  const road = (x1, x2, y) => R_(x1, y - 22, x2 - x1, 44, 's', 0.08, { rx: 4, sw: 1.5 }) + line(x1 + 8, y, x2 - 8, y, 's', { dash: 1, sw: 1.5 });
  // a row of clock ticks
  const ticks = (x, y, n, c = 'b') => Array.from({ length: n }, (_, i) => R_(x + i * 30, y, 22, 22, c, 0.5, { rx: 4 })).join('');
  // a highlight bar over code lines a..b (inclusive) of a code card at (x, y) with title
  const hiL = (x, y, w, a, b, o = {}) => { const lh = o.lh || 24, top = o.title === false ? 14 : 34; return R_(x + 6, y + top + a * lh - 2, w - 12, (b - a + 1) * lh, o.c || 'a', 0.16, { rx: 4, sw: 1.2 }); };
  // a crystal (the clock)
  const xtal = (x, y) => R_(x - 16, y - 10, 32, 20, 'p', 0.15, { rx: 10 }) + line(x - 24, y, x - 16, y, 'p') + line(x + 16, y, x + 24, y, 'p');

  /* ============ S0 · Cold open ============ */
  add({ s: 0, d: 27, ti: 'Into the controller', b: '4.hook',
    tech: 'Top: the robot loop, small (sensor amber, controller blue, actuator lilac). Step 1: dashed zoom lines from the controller box down to a slate circuit board with a chip, a crystal and some parts, "the controller board". Step 2: dashed zoom lines from the chip to a large die diagram on the right: CPU, flash, RAM, timers, ADC, serial, I/O pins and a bus band, "inside the chip: a whole computer".',
    mo: ['The robot loop: sensor, controller, actuator.', 'Inside the controller: a board.', 'Inside the chip: a whole computer.'],
    vo: "Every robot runs the same loop: sensors read the world, a controller decides, and actuators move. Look inside that middle box. {s1} You'll find a small circuit board, and at its heart, a single chip. {s2} Inside that chip is a whole computer: a processor, memory for the program and the data, timers, and connections to the outside world. It's called a microcontroller, and it's the robot's brain.",
    why: 'Zooms from the familiar loop into the chip, so the microcontroller arrives as the part of the robot that decides.',
    svg: () => loopD(272, 60, { k: 0.7, power: false }) +
      frag(1, line(440, 109, 120, 200, 'b', { dash: 1, sw: 1.4 }) + line(559, 109, 440, 200, 'b', { dash: 1, sw: 1.4 }) +
        R_(120, 200, 320, 220, 's', 0.08, { rx: 12 }) + chip(220, 260, 120, 100, { l: 'MCU', ls: 22 }) + xtal(170, 390) +
        [0, 1, 2].map(i => R_(380, 240 + i * 34, 36, 14, 'p', 0.25, { rx: 3 })).join('') + Array.from({ length: 10 }, (_, i) => R_(150 + i * 26, 212, 12, 12, 'p', 0.4, { rx: 2 })).join('') +
        cap(280, 445, 'the controller board', { a: 'middle' })) +
      frag(2, line(340, 260, 540, 150, 'b', { dash: 1, sw: 1.4 }) + line(340, 360, 540, 420, 'b', { dash: 1, sw: 1.4 }) + die(540, 150) +
        t(740, 455, 'inside the chip: a whole computer', { a: 'middle', s: 18, c: 'b', w: 700 })) });

  add({ s: 0, d: 21, ti: 'Title and road map', b: '4.hook',
    tech: 'Title "A Computer on a Chip" large, centred, subtitle. Steps 1–3: three numbered rows (blue): 1 what a microcontroller is, 2 from text to a blinking light, 3 two bits that turn a motor.',
    mo: ['A Computer on a Chip.', 'What a microcontroller is, and how they differ.', 'From typed text to a blinking light.', 'Two bits that turn a motor.'],
    vo: "This video opens that chip. {s1} First, what a microcontroller is, and the few ways they differ from each other. {s2} Then, how text you type on a computer ends up inside one, and makes a light blink. {s3} And finally, how two bits in the chip's memory make a motor turn.",
    why: 'Three parts, each ending in something the viewer can picture.',
    svg: () => t(500, 150, 'A Computer on a Chip', { a: 'middle', s: 60, w: 800 }) + t(500, 192, 'microcontrollers, from C to a blinking LED and a turning motor', { a: 'middle', s: 20, c: 'd' }) +
      ['What a microcontroller is', 'From text to a blinking light', 'Two bits that turn a motor'].map((l, i) =>
        frag(i + 1, box(250, 240 + i * 74, 500, 56, i === 2 ? 'v' : 'b', { fo: 0.08 }) + t(285, 276 + i * 74, String(i + 1), { s: 24, c: i === 2 ? 'v' : 'b', w: 800 }) + t(325, 276 + i * 74, l, { s: 22, w: 600 }))).join('') });

  /* ============ S1 · What a microcontroller is ============ */
  const gl = (y, name, gloss) => t(520, y, name, { s: 17, c: 'b', w: 700 }) + t(660, y, gloss, { s: 15 });
  add({ s: 1, d: 47, ti: 'A whole computer on one chip', b: '4.1',
    tech: 'The die diagram large on the left. A glossary builds on the right, one group per step: (1) CPU: runs the instructions · flash: the program, kept with the power off · RAM: working data, lost at power-off; (2) timers: count clock ticks · ADC: a voltage into a number; (3) I/O pins: wires to the world, each on or off · serial: bytes to other chips, a bit at a time. Step 4: three green pills along the bottom: cheap · small · low power.',
    mo: ['The parts of a microcontroller.', 'A processor and two memories.', 'Timers and an analog-to-digital converter.', 'Pins and a serial port.', 'Cheap, small, low power.'],
    vo: "Here are the parts. {s1} The CPU runs the program's instructions, one after another. The program itself lives in flash memory, which keeps it with the power off. The working data lives in RAM, which forgets when the power goes. {s2} Timers count the ticks of the clock, for delays and for switching things at exact moments. An analog-to-digital converter turns a sensor's voltage into a number the CPU can use. {s3} Input and output pins are the chip's wires to the world, each one either on or off. And a serial port sends bytes to other chips, one bit at a time. {s4} All of it on one chip, so it's cheap, small, and sips very little power.",
    why: 'Each block gets one plain line; the ADC and the pins are the two that matter most for the rest of the video.',
    svg: () => hd('A whole computer on one chip') + die(40, 110, 1.1) +
      frag(1, gl(150, 'CPU', 'runs the instructions') + gl(184, 'flash', 'the program, kept with the power off') + gl(218, 'RAM', 'working data, lost at power-off')) +
      frag(2, gl(262, 'timers', 'count clock ticks') + gl(296, 'ADC', 'turns a voltage into a number')) +
      frag(3, gl(340, 'I/O pins', 'wires to the world, each on or off') + gl(374, 'serial', 'bytes to other chips, a bit at a time')) +
      frag(4, pill(520, 420, 'cheap', 'g', { s: 17, w: 110 }) + pill(645, 420, 'small', 'g', { s: 17, w: 110 }) + pill(770, 420, 'low power', 'g', { s: 17, w: 140 })) });

  add({ s: 1, d: 35, ti: 'Microprocessor or microcontroller', b: '4.1',
    tech: 'Split frame. Step 1, left: a slate board with a blue CPU chip wired to four separate chips (RAM, ROM, I/O, timer), "microprocessor: the CPU alone; memory and I/O are separate chips". Step 2, right: one blue chip labelled "MCU" with the sublabel CPU · memory · I/O · timers, "microcontroller: all of it on one chip". Step 3: two grey captions under them: a laptop · a washing machine.',
    mo: ['Two ways to build a computer.', 'A microprocessor: the CPU alone, with other chips around it.', 'A microcontroller: everything on one chip.', 'A laptop, and a washing machine.'],
    vo: "That's the difference between a microcontroller and a microprocessor. {s1} A microprocessor is just the CPU. Memory, input and output, and timers are separate chips around it on the board. That's flexible and powerful, and it's how a laptop is built. {s2} A microcontroller puts all of them on one chip. It's far less powerful, but it's cheap, small and frugal, and for one fixed job, that's exactly right. {s3} So a laptop runs on a microprocessor, and a washing machine, or a small robot, runs on a microcontroller.",
    why: 'The two words are easy to confuse; one picture each settles it.',
    svg: () => hd('Microprocessor or microcontroller') + line(500, 90, 500, 470, 'k') +
      frag(1, t(255, 105, 'microprocessor', { a: 'middle', s: 20, c: 'b', w: 700 }) + R_(40, 125, 430, 270, 's', 0.05, { rx: 12 }) + chip(90, 200, 120, 90, { l: 'CPU', ls: 22 }) +
        [['RAM', 145], ['ROM', 210], ['I/O', 275], ['timer', 340]].map(([l, y]) => line(220, 245, 320, y + 20, 'b', { sw: 1.6 }) + chip(330, y, 90, 40, { l, ls: 14, pins: 3, c: 's' })).join('') +
        t(255, 425, 'the CPU alone; memory and I/O are separate chips', { a: 'middle', s: 14, c: 'd' })) +
      frag(2, t(745, 105, 'microcontroller', { a: 'middle', s: 20, c: 'b', w: 700 }) + chip(645, 190, 200, 140, { l: 'MCU', ls: 30, sub: 'CPU · memory · I/O · timers', pins: 7 }) +
        t(745, 425, 'all of it on one chip', { a: 'middle', s: 14, c: 'd' })) +
      frag(3, t(255, 470, 'a laptop', { a: 'middle', s: 22, c: 'p', w: 700 }) + t(745, 470, 'a washing machine, a small robot', { a: 'middle', s: 22, c: 'p', w: 700 })) });

  const cells = [['0x28', '0x00'], ['0x29', '0x7C'], ['0x2A', '0x3F'], ['0x2B', '0x15'], ['0x2C', '0xA2'], ['0x2D', '0x09']];
  add({ s: 1, d: 36, ti: 'Three buses', b: '4.1',
    tech: 'A blue CPU box on the left; a memory column on the right: six cells with addresses 0x28–0x2D in mono beside them, values inside. Three lanes between. Step 1: the address lane lights, an arrow → carrying "0x2A", and cell 0x2A outlines blue. Step 2: the control lane, an arrow → carrying "read". Step 3: the data lane, an arrow ← carrying "0x3F" back to the CPU. Step 4: caption: where · what to do · the value itself.',
    mo: ['The CPU and memory talk over three sets of wires.', 'Address: which box.', 'Control: read it.', 'Data: the value comes back.', 'Where, what to do, and the value.'],
    vo: "Inside the chip, the CPU talks to memory over three sets of wires, called buses. Memory is a long row of numbered boxes. Say the CPU needs the number in box 2A. {s1} It puts that box number, the address, on the address bus. {s2} On the control bus, it signals what it wants to do: read. {s3} And the value in the box, 3F, comes back along the data bus. {s4} Where, what to do, and the value itself. Every instruction the chip runs is made of moves like this.",
    why: 'Makes "bus" concrete as one read, told in three moves.',
    svg: () => hd('Three buses') + box(60, 180, 170, 160, 'b', { l: 'CPU', ls: 28, fo: 0.15 }) + t(820, 108, 'memory', { a: 'middle', s: 16, c: 'b', w: 700 }) +
      cells.map(([a, v], i) => fm(705, 148 + i * 44, a, { s: 15, c: 'd', a: 'end' }) + R_(720, 120 + i * 44, 200, 40, 'b', 0.06, { rx: 4 }) + fm(820, 146 + i * 44, v, { s: 17, a: 'middle' })).join('') +
      [200, 260, 320].map(y => line(240, y, 640, y, 'k', { sw: 6 })).join('') +
      frag(1, arr(240, 200, 640, 200, 'b', { sw: 3 }) + t(260, 190, 'address bus', { s: 14, c: 'b', w: 700 }) + pill(440, 152, '0x2A', 'b', { s: 15 }) + R_(718, 206, 204, 44, 'b', 0, { rx: 5, sw: 3.5 })) +
      frag(2, arr(240, 260, 640, 260, 'b', { sw: 3 }) + t(260, 250, 'control bus', { s: 14, c: 'b', w: 700 }) + pill(440, 212, 'read', 'b', { s: 15 })) +
      frag(3, arr(640, 320, 240, 320, 'b', { sw: 3 }) + t(260, 345, 'data bus', { s: 14, c: 'b', w: 700 }) + pill(440, 330, '0x3F', 'g', { s: 15 })) +
      frag(4, t(500, 460, 'where  ·  what to do  ·  the value itself', { a: 'middle', s: 22, w: 700 })) });

  /* ============ S2 · Four ways to sort them ============ */
  add({ s: 2, d: 45, ti: 'Word size: how many lamps', b: '4.1.1',
    tech: 'Row 1: "8 bits": eight amber lamps with place values 128 … 1 under them, showing 00000101 and "= 4 + 1 = 5". Step 1: the lamps swap to all on, 11111111, "= 255: 256 patterns, 0 to 255". Step 2: row 2, 16 smaller lamps, "16 bits: 65 536 patterns". Step 3: row 3, 32 small lamps, "32 bits: about 4.3 billion". Step 4: chips row along the bottom: 8-bit: 8051 · 16-bit: 68HC12 · 32-bit: ARM Cortex-M.',
    mo: ['Eight bits: eight lamps, each on or off.', 'All on: 255. Eight bits make 256 patterns.', 'Sixteen bits: 65 536.', 'Thirty-two bits: about 4.3 billion.', 'One chip for each size.'],
    vo: "The first way to sort microcontrollers is by how many bits they handle at once. Think of eight lamps, each on or off. Each lamp is worth double the one to its right, so this pattern, the 4 lamp and the 1 lamp, means 5. {s1} Turn them all on and you get 255. Counting zero, that's 256 different patterns from eight bits. {s2} Sixteen bits give 65,536 patterns. {s3} Thirty-two give about 4.3 billion. A wider chip handles bigger and more precise numbers in a single step. {s4} The classic 8051 is an 8-bit chip, the 68HC12 is a 16-bit one, and the ARM Cortex-M family, inside most modern robot controllers, is 32-bit.",
    why: 'The lamps make "256, not 255" visible, and give word size a picture.',
    svg: () => hd('Word size: how many lamps') + t(40, 156, '8 bits', { s: 18, c: 'a', w: 700 }) +
      fragOut(1, lamps(150, 150, '00000101', { d: 44, w: 1 }) + t(520, 157, '= 4 + 1 = 5', { s: 20, m: 1 })) +
      frag(1, lamps(150, 150, '11111111', { d: 44, w: 1 }) + t(520, 157, '= 255: 256 patterns, 0 to 255', { s: 20, w: 600 })) +
      frag(2, t(40, 266, '16 bits', { s: 18, c: 'a', w: 700 }) + lamps(150, 260, '0110100111010010', { d: 28 }) + t(600, 267, '65 536 patterns', { s: 20, w: 600 })) +
      frag(3, t(40, 356, '32 bits', { s: 18, c: 'a', w: 700 }) + lamps(150, 350, '01101001110100100011010111001010', { d: 24 }) + t(150, 400, 'about 4.3 billion patterns', { s: 20, w: 600 })) +
      frag(4, t(500, 480, '8-bit: 8051   ·   16-bit: 68HC12   ·   32-bit: ARM Cortex-M', { a: 'middle', s: 20, c: 'b', w: 700 })) });

  add({ s: 2, d: 44, ti: 'One road or two', b: '4.1.1',
    tech: 'Top: "von Neumann: one road". A blue CPU box, a slate road, one memory box "instructions + data". Step 1: a blue instruction truck drives along the road; a grey data truck waits at the far end, "waits". Bottom: "Harvard: two roads". Step 2: the CPU with two roads, to "instruction memory" and "data memory", a truck on each, both moving. Step 3: caption: both at once: faster; most microcontrollers are built this way.',
    mo: ['Two ways to wire memory to the CPU.', 'One road: instructions and data take turns.', 'Two roads: both at once.', 'Most microcontrollers use two.'],
    vo: "The second way to sort them is how memory is wired to the CPU. {s1} In the von Neumann design, instructions and data share one memory and one road. Fetch an instruction, then fetch its data. They take turns. {s2} The Harvard design gives instructions and data separate memories, each with its own road. The next instruction can arrive while the data for this one is still on the move. {s3} That's faster, and it's how most microcontrollers are built. A third way to sort them is simpler: whether the program memory is on the chip itself, as it is in almost all of them today, or on a separate chip.",
    why: 'Trucks on roads make the bottleneck visible; the on-chip versus external memory point is one line at the end.',
    svg: () => hd('One road or two') + t(40, 105, 'von Neumann: one road', { s: 18, c: 'b', w: 700 }) + box(40, 130, 120, 90, 'b', { l: 'CPU', ls: 20 }) + road(170, 690, 175) +
      box(700, 130, 260, 90, 'p', { l: 'instructions + data', ls: 16, fo: 0.08 }) +
      frag(1, truck(280, 190, 'b', 'instr') + truck(610, 190, 'p', 'data') + t(640, 150, 'waits', { a: 'middle', s: 13, c: 'r', w: 700 })) +
      t(40, 280, 'Harvard: two roads', { s: 18, c: 'b', w: 700 }) + box(40, 300, 120, 140, 'b', { l: 'CPU', ls: 20 }) +
      road(170, 690, 335) + road(170, 690, 405) + box(700, 312, 260, 46, 'p', { l: 'instruction memory', ls: 15, fo: 0.08 }) + box(700, 382, 260, 46, 'p', { l: 'data memory', ls: 15, fo: 0.08 }) +
      frag(2, truck(300, 350, 'b', 'instr') + truck(480, 420, 'p', 'data', { r: 1 }) + arr(380, 300, 330, 300, 'b', { sw: 2 }) + arr(420, 452, 470, 452, 'p', { sw: 2 })) +
      frag(3, t(500, 500, 'both at once: faster. Most microcontrollers are built this way.', { a: 'middle', s: 18, c: 'g', w: 700 })) });

  add({ s: 2, d: 43, ti: 'Many small steps or fewer big ones', b: '4.1.1',
    tech: 'Header: the task, "c = a × b, with a, b and c in memory". Step 1, left card "CISC": one mono line "MUL c, a, b" and a row of six clock-tick squares under it: one rich instruction, several ticks. Step 2, right card "RISC": four mono lines LOAD r1, a / LOAD r2, b / MUL r3, r1, r2 / STORE c, r3, with four tick squares, one per line: simple instructions, about one tick each; memory only by load and store. Step 3: a line across the bottom: CISC: fewer instructions per program · RISC: fewer ticks per instruction.',
    mo: ['One task: multiply two numbers in memory.', 'CISC: one rich instruction, several clock ticks.', 'RISC: four simple instructions, about one tick each.', 'The trade-off.'],
    vo: "The fourth way is the instruction set, the chip's own vocabulary. Take one job: multiply two numbers stored in memory, and store the answer. {s1} A CISC chip, a complex instruction set computer, has one rich instruction that does all of it: fetch both numbers, multiply, store. It takes several ticks of the clock. {s2} A RISC chip, a reduced instruction set computer, only has simple instructions. Load one number, load the other, multiply, store: four instructions, each taking about one tick. Only loads and stores ever touch memory. {s3} So CISC needs fewer instructions per program, and RISC needs fewer clock ticks per instruction. Most modern microcontrollers are RISC.",
    why: 'One concrete task shows the trade-off as counts the viewer can see.',
    svg: () => hd('Many small steps or fewer big ones') + t(500, 105, 'the task: c = a × b, with a, b and c in memory', { a: 'middle', s: 18, c: 'd' }) +
      frag(1, box(40, 140, 430, 280, 'b', { fo: 0.04 }) + t(60, 172, 'CISC: complex instructions', { s: 18, c: 'b', w: 700 }) + code(60, 195, 390, ['MUL c, a, b'], { s: 18 }) +
        ticks(60, 300, 6) + t(60, 350, 'one instruction, several clock ticks', { s: 15 })) +
      frag(2, box(530, 140, 430, 280, 'b', { fo: 0.04 }) + t(550, 172, 'RISC: reduced instructions', { s: 18, c: 'b', w: 700 }) + code(550, 195, 390, ['LOAD  r1, a', 'LOAD  r2, b', 'MUL   r3, r1, r2', 'STORE c, r3'], { s: 16, lh: 22 }) +
        ticks(550, 320, 4) + t(550, 370, 'four instructions, about one tick each', { s: 15 }) + t(550, 395, 'only LOAD and STORE touch memory', { s: 14, c: 'd' })) +
      frag(3, t(500, 470, 'CISC: fewer instructions per program   ·   RISC: fewer ticks per instruction', { a: 'middle', s: 18, w: 700 })) });

  /* ============ S3 · From text to a blinking light ============ */
  add({ s: 3, d: 44, ti: 'From text to a running chip', b: '4.2',
    tech: 'A conveyor in two rows, snaking right then back left. Step 1, row 1: an editor code card (C) → a blue "compiler" box. Step 2: → a HEX file card with three mono lines of hex records. Step 3, row 2 (right to left): a "programmer" box with a cable → the chip, its flash block lit. Step 4: a battery, a crystal and a lit LED: "power + clock → it runs". Step 5: a power switch toggles OFF/ON beside the chip; caption: still there: flash keeps it.',
    mo: ['How code gets into the chip.', 'Write it in C; the compiler translates it.', 'Out comes a HEX file: machine code, written as text.', 'A programmer writes it into the chip\'s flash.', 'Power and a clock: it runs.', 'Switch off and on: the program is still there.'],
    vo: "So how does a program get into the chip? {s1} You write it on an ordinary computer, usually in C, in an integrated development environment, or IDE, made for that family of chips. The compiler translates it into the chip's own machine code, {s2} and saves it as a HEX file: the machine code written out as text. {s3} A programmer, a small cable and circuit, writes that file into the chip's flash memory. {s4} Give the chip power and a clock, usually a little quartz crystal, and it starts running the program. {s5} Switch it off and on again, and the program is still there, because flash keeps what's written into it.",
    why: 'The whole tool chain as one conveyor, ending in flash, which is why the program survives a power cut.',
    svg: () => hd('From text to a running chip') +
      frag(1, code(40, 100, 250, ['led = 1;', 'delay(100);'], { title: 'editor · C' }) + arr(295, 150, 355, 150, 'd', { sw: 3 }) + box(360, 115, 170, 70, 'b', { l: 'compiler', ls: 20 })) +
      frag(2, arr(535, 150, 595, 150, 'd', { sw: 3 }) + R_(600, 95, 360, 125, 'b', 0.05, { rx: 8 }) + t(615, 120, 'HEX file: machine code as text', { s: 14, c: 'b', w: 700 }) +
        [':0300000002003EB9', ':0B003E00C2907F647E04DFFEDEFC', ':00000001FF'].map((l, i) => fm(615, 150 + i * 24, l, { s: 14 })).join('')) +
      frag(3, arr(780, 225, 780, 300, 'd', { sw: 3 }) + box(700, 305, 180, 70, 'b', { l: 'programmer', ls: 18 }) + PA('M700 340 C640 340 640 360 590 360', 'b', { sw: 3 }) +
        chip(420, 300, 160, 110, { l: 'MCU', ls: 20 }) + R_(440, 380, 120, 22, 'g', 0.3, { rx: 4 }) + t(500, 396, 'flash', { a: 'middle', s: 13, c: 'g', w: 700 })) +
      frag(4, battery(60, 330) + xtal(110, 410) + line(140, 348, 408, 348, 'p', { sw: 1.5, dash: 1 }) + line(134, 410, 408, 390, 'p', { sw: 1.5, dash: 1 }) +
        led(260, 300, true, { r: 13 }) + line(274, 312, 408, 325, 'p', { sw: 1.5, dash: 1 }) + t(260, 455, 'power + clock → it runs', { a: 'middle', s: 16, c: 'g', w: 700 })) +
      frag(5, pswitch(500, 450, true) + t(560, 456, 'off and on: still there; flash keeps it', { s: 15, c: 'g', w: 600 })) });

  add({ s: 3, d: 55, ti: 'C on a diet', b: '4.2.2',
    tech: 'Three cards across. Step 1, "memory is tiny": a big grey square "laptop: 16 GB" next to a tiny blue square "chip: 2 KB"; "no growing and shrinking: everything sized up front". Step 2, "you talk to the hardware": mono "P1 = 0x01;" and eight small lamps with only the last lit; "a pin is one bit in a register". Step 3, "tied to its chip": two chip icons labelled P1 and PORTB; "register names change from family to family". Step 4: a card along the bottom: on a small 8-bit chip, char 8 bits · int 16 · float 32 · bit 1.',
    mo: ['Embedded C: ordinary C, with three differences.', 'Memory is tiny.', 'You talk to the hardware directly.', 'The code is tied to its chip.', 'Even the sizes of numbers differ.'],
    vo: "The language is usually embedded C: ordinary C, on a diet. Three things change. {s1} Memory is tiny. A small chip might have two kilobytes of RAM, millions of times less than a laptop. So programs don't grow and shrink their memory as they run; everything is sized up front. {s2} You talk to the hardware directly. Each pin is a single bit in a special memory location called a register. Write a one to it, and a wire on the chip goes high. {s3} And the code is tied to its chip. Register names and libraries change from one family to the next, so the program won't simply run elsewhere. {s4} Even the sizes of numbers differ. On a small 8-bit chip, an int is often just 16 bits, and some compilers add a type that's a single bit.",
    why: 'Three contrasts, each with a picture, instead of a comparison table.',
    svg: () => hd('C on a diet') +
      frag(1, box(40, 100, 290, 270, 'b', { fo: 0.04 }) + t(58, 130, 'memory is tiny', { s: 18, c: 'b', w: 700 }) + R_(60, 155, 130, 130, 'p', 0.1) + t(125, 226, 'laptop: 16 GB', { a: 'middle', s: 13, c: 'p' }) +
        R_(230, 255, 30, 30, 'b', 0.4) + t(245, 305, 'chip: 2 KB', { a: 'middle', s: 13, c: 'b', w: 700 }) + t(58, 340, 'everything sized up front', { s: 14, c: 'd' })) +
      frag(2, box(355, 100, 290, 270, 'b', { fo: 0.04 }) + t(373, 130, 'you talk to the hardware', { s: 18, c: 'b', w: 700 }) + fm(375, 185, 'P1 = 0x01;', { s: 22 }) +
        lamps(390, 240, '00000001', { d: 32 }) + t(373, 300, 'a pin is one bit', { s: 15 }) + t(373, 322, 'in a register', { s: 15 })) +
      frag(3, box(670, 100, 290, 270, 'b', { fo: 0.04 }) + t(688, 130, 'tied to its chip', { s: 18, c: 'b', w: 700 }) + chip(705, 165, 90, 60, { l: 'P1', ls: 16, pins: 3, lm: 1 }) + chip(840, 165, 90, 60, { l: 'PORTB', ls: 14, pins: 3, lm: 1 }) +
        t(688, 290, 'register names change', { s: 15 }) + t(688, 312, 'from family to family', { s: 15 })) +
      frag(4, box(40, 400, 920, 80, 'p', { fo: 0.05 }) + t(60, 432, 'on a small 8-bit chip', { s: 15, c: 'd', w: 700 }) +
        fm(60, 462, 'char 8 bits  ·  int 16  ·  float 32  ·  bit 1', { s: 18 })) });

  const BL = ['// blink an LED on pin P1.0', '#include <reg51.h>', 'sbit led = P1^0;', 'void delay(unsigned int ms);', 'void main(void) {', '  while (1) {', '    led = 0; delay(100);', '    led = 1; delay(100);', '  }', '}',
    'void delay(unsigned int ms) {', '  unsigned int i, j;', '  for (i = 0; i < ms; i++)', '    for (j = 0; j < 1275; j++);', '}'];
  add({ s: 3, d: 40, ti: 'The shape of a program', b: '4.2.6',
    tech: 'A full 8051 blink listing in a code card on the left (15 lines). Four highlight bars and bracketed labels on the right build in turn: (1) lines 1–2 "comment + pre-processor: the chip\'s register names"; (2) lines 3–4 "globals: led is bit 0 of port 1; delay declared"; (3) lines 5–10 "main: an endless loop"; (4) lines 11–15 "a subprogram: wait by counting".',
    mo: ['A whole program, start to finish.', 'A comment, and the chip\'s register names.', 'Globals: name a pin.', 'Main: a loop that never ends.', 'A subprogram: wait by counting.'],
    vo: "Here's a complete program for a classic 8051 chip. It blinks an LED. {s1} At the top, a comment saying what it does, and an include line that pulls in the names of this chip's registers. {s2} Then the global names. This line says: call bit 0 of port 1 'led'. That bit is wired to pin P1.0. {s3} Then main, the program itself. Its heart is while one, a loop that never ends, because an embedded program never finishes. It switches the LED, waits, switches it back, waits, forever. {s4} And at the bottom, a subprogram called delay, which waits by counting.",
    why: 'Shows a whole, compilable program once, so the structure is concrete. The listing is corrected from common printed versions (lower-case main and while, a matching delay declaration, an empty inner loop body).',
    svg: () => hd('The shape of a program') + code(40, 80, 460, BL, { s: 14.5, lh: 23, title: 'blink.c · 8051' }) +
      [[0, 1, 'comment + pre-processor', 'the chip’s register names'], [2, 3, 'globals', 'led is bit 0 of port 1'], [4, 9, 'main', 'an endless loop'], [10, 14, 'a subprogram', 'wait by counting']].map(([a, b, l1, l2], i) => {
        const y1 = 112 + a * 23, y2 = 112 + (b + 1) * 23, ym = (y1 + y2) / 2;
        return frag(i + 1, hiL(40, 80, 460, a, b, { lh: 23 }) + PA(`M515 ${y1 + 2} h10 V${y2 - 2} h-10`, 'a', { sw: 2 }) + t(540, ym - 2, l1, { s: 17, c: 'a', w: 700 }) + t(540, ym + 20, l2, { s: 14, c: 'd' }));
      }).join('') });

  const blinkState = (bit, on, hl) => lamps(490, 170, '1111111' + bit, { d: 40 }) + (hl != null ? hiL(40, 100, 380, hl, hl, { lh: 26, title: false }) : '') +
    C_(720, 330, 14, on ? 'a' : 'd', on ? 0.9 : 0.12) + (on ? C_(720, 330, 30, 'a', 0.15, { sw: 0 }) : '') +
    t(610, 320, bit === '1' ? 'high' : 'low', { a: 'middle', s: 13, c: bit === '1' ? 'r' : 'd', w: 700 });
  add({ s: 3, d: 46, ti: 'The blink, bit by bit', b: '4.2.6',
    tech: 'Left: the loop of the listing (4 lines). Middle top: port P1 as eight amber lamps labelled P1.7 … P1.0. Below: a blue 8051 chip; pin P1.0 wired → an LED → a resistor → "+5 V". Starts with bit 0 = 1, the pin high, the LED dark. Step 1: "led = 0;" highlights; bit 0 goes dark, the pin is "low", the LED lights. Step 2: "led = 1;" highlights; bit 0 lit, the LED dark. Step 3: a counting card along the bottom: for (j = 0; j < 1275; j++); 1275 counts ≈ 1 ms with an 11.0592 MHz crystal, so delay(100) ≈ 100 ms.',
    mo: ['Port 1 is eight bits, and eight pins.', 'led = 0: the pin goes low, and the LED lights.', 'led = 1: the pin goes high, and it goes dark.', 'Waiting is just counting, very fast.'],
    vo: "Watch the bit. Port 1 is a register of eight bits, and each bit is a real pin on the chip. Here the LED is wired from the supply into pin P1.0, so it lights when the pin goes low. {s1} led equals zero: bit 0 is cleared, the pin drops to zero volts, current flows, and the LED lights. {s2} led equals one: the pin goes high, and the LED goes dark. Writing a bit is switching a wire. {s3} And the delay? The chip just counts. With an 11.0592 megahertz crystal, counting to 1275 takes about one millisecond, so delay of 100 is about a tenth of a second. The chip waits by being busy.",
    why: 'The register lamp and the LED change together, which is the point: a variable here is a wire.',
    svg: () => hd('The blink, bit by bit') + code(40, 100, 380, ['while (1) {', '  led = 0; delay(100);', '  led = 1; delay(100);', '}'], { s: 16, lh: 26 }) +
      t(470, 140, 'port P1', { s: 15, c: 'a', w: 700 }) + t(490, 215, 'P1.7', { a: 'middle', s: 12, c: 'd', m: 1 }) + t(770, 215, 'P1.0', { a: 'middle', s: 12, c: 'd', m: 1 }) +
      chip(410, 280, 130, 100, { l: '8051', ls: 18, pins: 4 }) + t(560, 345, 'P1.0', { s: 12, c: 'd', m: 1 }) + line(552, 330, 706, 330, 'b', { sw: 2 }) + line(734, 330, 760, 330, 'b', { sw: 2 }) +
      PA('M760 330 h10 l6 -10 l12 20 l12 -20 l12 20 l12 -20 l6 10 h10', 'p', { sw: 2 }) + line(840, 330, 880, 330, 'r', { sw: 2 }) + t(888, 335, '+5 V', { s: 14, c: 'r', w: 700 }) +
      fragOut(1, blinkState('1', false, null)) + frag(1, fragOut(2, blinkState('0', true, 1))) + frag(2, blinkState('1', false, 2)) +
      frag(3, box(40, 410, 920, 100, 'b', { fo: 0.05 }) + fm(60, 445, 'for (j = 0; j < 1275; j++);', { s: 17 }) +
        t(60, 482, '1275 counts ≈ 1 ms (11.0592 MHz crystal), so delay(100) ≈ 100 ms', { s: 16, w: 600 }) + t(560, 445, 'the chip waits by counting', { s: 16, c: 'g', w: 700 })) });

  const AB = ['void setup() {', '  pinMode(LED_BUILTIN, OUTPUT);', '}', 'void loop() {', '  digitalWrite(LED_BUILTIN, HIGH);', '  delay(1000);', '  digitalWrite(LED_BUILTIN, LOW);', '  delay(1000);', '}'];
  const ardLed = on => C_(860, 230, 14, on ? 'a' : 'd', on ? 0.9 : 0.12) + (on ? C_(860, 230, 30, 'a', 0.15, { sw: 0 }) : '') + t(712, 212, on ? '5 V' : '0 V', { a: 'middle', s: 14, c: on ? 'r' : 'd', w: 700 });
  add({ s: 3, d: 31, ti: 'The same blink, friendlier', b: '4.4',
    tech: 'Left: the Arduino-style blink in a code card (setup / loop, 9 lines). Right: a blue board box "pin 13" → a resistor → an LED → a ground symbol. Step 1: the setup lines highlight, "pin 13 is an output". Step 2: the HIGH line and its delay highlight; "5 V" over the wire, the LED lights. Step 3: the LOW line and its delay; "0 V", the LED dark. Step 4: caption: same idea, friendlier names; underneath, digitalWrite sets one bit in a register.',
    mo: ['The same blink, in the style of a popular hobby board.', 'setup runs once: pin 13 is an output.', 'loop: high, wait a second.', 'Low, wait a second, repeat.', 'Underneath, it\'s still one bit in a register.'],
    vo: "On a hobby board like the Arduino Uno, which runs an ATmega328P microcontroller, the same blink looks friendlier. {s1} setup runs once, at power-on, and makes pin 13 an output. {s2} loop runs forever. Write the pin high, five volts, and the LED, wired through a resistor to ground, lights. Wait a thousand milliseconds. {s3} Write it low, and wait again. {s4} It's the same idea with friendlier names. Underneath, digitalWrite still sets one bit in one register.",
    why: 'The version most viewers will actually type, tied back to the register picture.',
    svg: () => hd('The same blink, friendlier') + code(40, 100, 470, AB, { s: 16, lh: 26, title: 'blink' }) +
      box(560, 190, 130, 80, 'b', { l: 'pin 13', ls: 18, lm: 1 }) + line(690, 230, 730, 230, 'b', { sw: 2 }) +
      PA('M730 230 h8 l6 -10 l12 20 l12 -20 l12 20 l12 -20 l6 10 h8', 'p', { sw: 2 }) + line(806, 230, 846, 230, 'b', { sw: 2 }) + line(874, 230, 900, 230, 'b', { sw: 2 }) +
      line(900, 230, 900, 290, 'd', { sw: 2 }) + line(880, 290, 920, 290, 'd', { sw: 2.5 }) + line(887, 298, 913, 298, 'd', { sw: 2 }) + line(894, 306, 906, 306, 'd', { sw: 1.5 }) + t(900, 330, 'ground', { a: 'middle', s: 12, c: 'd' }) +
      fragOut(2, ardLed(false)) + frag(2, fragOut(3, ardLed(true))) + frag(3, ardLed(false)) +
      frag(1, fragOut(2, hiL(40, 100, 470, 0, 2, { lh: 26 })) + t(560, 400, 'setup: pin 13 is an output', { s: 15, c: 'a', w: 600 })) +
      frag(2, fragOut(3, hiL(40, 100, 470, 4, 5, { lh: 26 }))) + frag(3, hiL(40, 100, 470, 6, 7, { lh: 26 })) +
      frag(4, t(500, 470, 'the same idea, friendlier names: underneath, one bit in a register', { a: 'middle', s: 18, c: 'g', w: 700 })) });

  /* ============ S4 · Two bits drive a motor ============ */
  const BITS = { off: '00000000', fwd: '00000001', rev: '00000010' };
  const motorState = (st, hl, label) => lamps(70, 135, BITS[st], { d: 26 }) + hbridge(620, 150, st) +
    line(220, 225, 560, 225, BITS[st][7] === '1' ? 'a' : 'd', { sw: 2.5 }) + line(220, 285, 560, 285, BITS[st][6] === '1' ? 'a' : 'd', { sw: 2.5 }) +
    (hl != null ? hiL(40, 380, 520, hl, hl, { lh: 22, title: false }) : '') + t(740, 112, label, { a: 'middle', s: 18, c: st === 'off' ? 'd' : 'g', w: 700 });
  add({ s: 4, d: 44, ti: 'Two bits turn a motor', b: '4.3.pic',
    tech: 'Left: register PORTB as eight small amber lamps, labelled RB1 and RB0 over the last two; a blue PIC chip below with two wires (RB0, RB1) running right to a dashed "driver chip" box around the H-bridge (switches S1–S4, motor in the middle). Bottom left: a code card: while(1) with PORTB = 0x01 / 0x00 / 0x02 and delays. Starts all off. Step 1: 0x01 highlights; RB0 lamp and wire light; the bridge swaps to S1 + S4, the motor spins clockwise, "RB0 on → clockwise". Step 2: 0x00, all off, "stop". Step 3: 0x02, RB1 lit, S3 + S2, anticlockwise. Step 4: green caption at bottom right: the robot\'s first motion: two bits in a register.',
    mo: ['Two pins, a driver chip, a motor.', 'RB0 on: clockwise.', 'Both off: stop.', 'RB1 on: anticlockwise.', 'The robot\'s first motion: two bits in a register.'],
    vo: "Now make something move. A chip's pins can't power a motor directly; they're far too weak. So two pins, RB0 and RB1, feed a driver chip with an H-bridge inside: four switches with the motor across the middle. {s1} Write 1 into the register. RB0 goes high, the driver closes the top-left and bottom-right switches, current flows through the motor from left to right, and it turns clockwise for two seconds. {s2} Write 0, both pins low, and it stops. {s3} Write 2, and now RB1 is high. The other two switches close, the current reverses, and the motor turns anticlockwise. {s4} That's a robot's very first motion: two bits in a register.",
    why: 'Joins the register picture to the H-bridge, so writing a number visibly turns a motor. The driver is drawn because a pin cannot drive a motor on its own.',
    svg: () => hd('Two bits turn a motor') + t(40, 105, 'PORTB', { s: 14, c: 'a', w: 700, m: 1 }) + t(226, 113, 'RB1', { a: 'middle', s: 11, c: 'd', m: 1 }) + t(252, 113, 'RB0', { a: 'middle', s: 11, c: 'd', m: 1 }) +
      chip(70, 190, 140, 130, { l: 'PIC', ls: 22, pins: 5 }) + t(225, 218, 'RB0', { s: 12, c: 'd', m: 1 }) + t(225, 278, 'RB1', { s: 12, c: 'd', m: 1 }) +
      R_(560, 125, 380, 270, 's', 0.02, { rx: 12, dash: 1 }) + t(750, 418, 'driver chip (an H-bridge)', { a: 'middle', s: 14, c: 'd' }) +
      t(300, 218, 'to the left half', { s: 12, c: 'd' }) + t(300, 304, 'to the right half', { s: 12, c: 'd' }) +
      code(40, 380, 520, ['while (1) {', '  PORTB = 0x01; delay_ms(2000);  // clockwise', '  PORTB = 0x00; delay_ms(2000);  // stop', '  PORTB = 0x02; delay_ms(2000);  // anticlockwise', '}'], { s: 13.5, lh: 22 }) +
      fragOut(1, motorState('off', null, '')) + frag(1, fragOut(2, motorState('fwd', 1, 'RB0 on → clockwise'))) + frag(2, fragOut(3, motorState('off', 2, 'both off → stop'))) + frag(3, motorState('rev', 3, 'RB1 on → anticlockwise')) +
      frag(4, t(760, 470, 'the robot’s first motion:', { a: 'middle', s: 18, c: 'g', w: 700 }) + t(760, 496, 'two bits in a register', { a: 'middle', s: 18, c: 'g', w: 700 })) });

  /* ============ S5 · The usual chips ============ */
  const chipCard = (i, name, sub, lines) => {
    const x = 30 + i * 240;
    return box(x, 100, 220, 330, 'b', { fo: 0.04 }) + chip(x + 50, 125, 120, 70, { l: name, ls: name.length > 6 ? 15 : 20, pins: 4 }) +
      t(x + 110, 225, sub, { a: 'middle', s: 14, c: 'b', w: 700 }) + lines.map((l, k) => t(x + 16, 262 + k * 26, l, { s: 14 })).join('');
  };
  add({ s: 5, d: 41, ti: 'The usual chips', b: '4.3',
    tech: 'Four blue chip cards, one per step, each a chip icon with a name, a one-line tag and three facts. (1) 8051 · "the classic": 8-bit · CISC, Harvard · from 1980; still taught everywhere. (2) PIC · "the workhorse": 8-, 16- and 32-bit lines · RISC, Harvard · built-in PWM, ADC, serial. (3) AVR · "the hobbyist\'s": 8-bit · RISC, Harvard · inside the classic Arduino Uno. (4) ARM Cortex-M · "today\'s robots": 32-bit · RISC · far more speed and memory.',
    mo: ['Four families you will meet.', 'The 8051.', 'PIC.', 'AVR.', 'ARM Cortex-M.'],
    vo: "Four families of chips come up again and again. {s1} The 8051, introduced by Intel in 1980: an 8-bit CISC chip that's still taught everywhere, and still made by many companies. {s2} PIC, a line that began at General Instrument in the 1970s and is now made by Microchip. RISC, Harvard, with lines from 8 to 32 bits, and built-in extras like PWM, analog inputs and serial ports. {s3} AVR, also RISC and Harvard, best known as the ATmega chip inside the classic Arduino Uno. {s4} And the 32-bit ARM Cortex-M family, in boards like the STM32, which runs most robot controllers built today.",
    why: 'A lineup for recognition, with one honest fact each; dates and origins are the corrected ones.',
    svg: () => hd('The usual chips') +
      [['8051', 'the classic', ['8-bit', 'CISC, Harvard', 'from 1980; still taught']], ['PIC', 'the workhorse', ['8-, 16- and 32-bit lines', 'RISC, Harvard', 'built-in PWM, ADC, serial']],
       ['AVR', 'the hobbyist’s', ['8-bit', 'RISC, Harvard', 'inside the classic Uno']], ['Cortex-M', 'today’s robots', ['32-bit (ARM)', 'RISC', 'far more speed and memory']]]
        .map(([n, s, l], i) => frag(i + 1, chipCard(i, n, s, l))).join('') });

  /* ============ S6 · Outro ============ */
  add({ s: 6, d: 32, ti: 'Recap', b: 'recap',
    tech: 'Four small cards in a row build: (1) the die, mini: "a whole computer on one chip"; (2) eight lamps: "bits, buses, one road or two"; (3) code → HEX → flash, three small boxes and arrows: "text in, flash keeps it"; (4) two lamps beside a mini H-bridge: "a pin is a bit". Step 5: the green takeaway banner.',
    mo: ['In short.', 'A whole computer on one chip.', 'Sorted by bits, memory and instructions.', 'Compiled, then written to flash.', 'Every pin is a bit.', 'The takeaway.'],
    vo: "So, in short. {s1} A microcontroller is a whole computer on one chip: processor, memory, timers and pins. {s2} They differ in how many bits they handle at once, how their memory is wired, and what their instructions are like. {s3} You write the program in C, compile it to machine code, and write it into flash, where it stays. {s4} And every pin is a bit in a register: {s5} programming a microcontroller means writing the bits that are its pins.",
    why: 'Four pictures from the video, then the one sentence to keep.',
    svg: () => t(60, 65, 'In short', { s: 24, w: 800 }) +
      frag(1, box(30, 100, 225, 300, 'b', { fo: 0.04 }) + die(45, 140, 0.49) + t(142, 340, 'a whole computer', { a: 'middle', s: 17, w: 700 }) + t(142, 362, 'on one chip', { a: 'middle', s: 17, w: 700 })) +
      frag(2, box(270, 100, 225, 300, 'b', { fo: 0.04 }) + lamps(300, 200, '01101001', { d: 24 }) + t(382, 340, 'bits, buses,', { a: 'middle', s: 17, w: 700 }) + t(382, 362, 'one road or two', { a: 'middle', s: 17, w: 700 })) +
      frag(3, box(510, 100, 225, 300, 'b', { fo: 0.04 }) + box(530, 150, 60, 36, 's', { l: 'C', ls: 15, lm: 1 }) + arr(595, 168, 620, 168, 'd') + box(625, 150, 70, 36, 's', { l: 'HEX', ls: 14, lm: 1 }) +
        arr(660, 190, 660, 220, 'd') + box(600, 225, 120, 40, 'g', { l: 'flash', ls: 15, fo: 0.2 }) + t(622, 340, 'text in,', { a: 'middle', s: 17, w: 700 }) + t(622, 362, 'flash keeps it', { a: 'middle', s: 17, w: 700 })) +
      frag(4, box(750, 100, 220, 300, 'v', { fo: 0.04 }) + lamps(800, 140, '01', { d: 30 }) + g(hbridge(0, 0, 'fwd'), { x: 812, y: 175, k: 0.38 }) + t(860, 340, 'a pin', { a: 'middle', s: 17, w: 700 }) + t(860, 362, 'is a bit', { a: 'middle', s: 17, w: 700 })) +
      frag(5, banner('A microcontroller is a whole computer on one chip; programming it means writing the bits that are its pins.', { label: 'In short', y: 440 })) });

  add({ s: 6, d: 3, ti: 'Title card', b: 'end',
    tech: 'The die diagram, faint, centred. Step 1: the title in large type over it.',
    mo: ['The chip.', 'A Computer on a Chip.'],
    vo: "Text in, {s1} light out.",
    why: 'Closes on the title, over the chip it named.',
    svg: () => g(die(300, 90), { op: 0.25 }) + frag(1, t(500, 440, 'A Computer on a Chip', { a: 'middle', s: 58, w: 800 })) });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
