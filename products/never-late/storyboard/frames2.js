/* Storyboard frames, S5–S8 (see frames.js for the format). */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, stamp, check, cross, spark, rs, TL, ladder, meter, memmap, mailbox, scard, life, msg, chip, devboard, panel } = D;
  const { hd, cap, path, tbl, pause } = G.SB_H;
  const add = f => G.SB_F.push(f);

  /* ============ S5 · Sharing without waiting: SRP ============ */
  add({ s: 5, d: 35, ti: 'The mutex, and what goes wrong', b: 'S5.1, S5.2',
    tech: 'A Resource card first. Then a three-lane Timeline (H 7, M 5, L 2): L locks (rust outline marks the Critical Section), H is released, preempts, tries the lock and blocks (red); M is released and runs on; H waits. A red bracket on H\'s lane: unbounded.',
    mo: ['A Resource: declared data, a declared list of users. A Critical Section: the closure that gets exclusive access.', 'L locks a mutex. H is released, tries the lock, and blocks.', 'M, which needs nothing, preempts L and runs as long as it likes. H waits for M.', 'Unbounded: the response-time equation has no term for this.'],
    vo: "Two Tasks that share a counter share it through a Resource, and touch it inside a Critical Section. The obvious tool is a mutex. Here's what goes wrong. L takes the lock. H, the most urgent task, is released, tries the lock, and blocks. Then M, which needs nothing, preempts L and runs as long as it likes. The most urgent work in the system is now waiting for something that has nothing to do with it.",
    why: 'The failure has to be felt before the fix means anything.',
    svg: () => {
      const T = TL({ x: 40, y: 190, w: 920, t0: 0, t1: 20, lanes: [['H  7', 'pa'], ['M  5', 'pb'], ['L  2', 'pc']], lh: 56, tick: 2, lw: 70 });
      return box(40, 70, 440, 80, 'pa', { fo: 0.06 }) + t(56, 98, 'resource state: u32', { s: 16, m: 1, w: 700 }) + t(56, 126, 'used by: H, L · touched only inside lock(|s| …)', { s: 14, c: 'p' }) +
        T.axis() +
        frag(1, T.rel(2, 0) + T.job(2, 0, 3, { cs: [1, 3] }) + T.rel(0, 3) + T.job(0, 3, 3.6) + cross(T.X(3.6) + 14, T.by(0) + 17, 'r', 18) + t(T.X(3.6) + 26, T.by(0) + 15, 'blocks on the lock', { s: 12, c: 'r' }) + T.job(2, 3.6, 4.5, { cs: [3.6, 4.5] })) +
        frag(2, T.rel(1, 4.5) + T.job(1, 4.5, 15) + T.job(2, 15, 16.5, { cs: [15, 16.5] }) + T.job(0, 16.5, 18) + T.brk(2, 0, 16.5)) +
        frag(3, `<path d="M${T.X(3)} ${T.Y(0) + 6} H${T.X(16.5)}" stroke="${D.P.r}" stroke-width="3"/>` + t(T.X(9.7), T.Y(0) + 2, 'H waits for M: unbounded', { a: 'middle', s: 14, c: 'r', w: 700 }) +
          cap('The response-time equation has no term for this.', 'r', 470));
    } });

  add({ s: 5, d: 30, ti: 'Ceilings', b: 'S5.3',
    tech: 'The Priority Ladder with H (7), M (5), L (2). The Resource gets a Ceiling badge: 7, the highest priority among its users. L locks: the rust Ceiling Bar rises to 7 and rungs at or below it grey out. The one rule appears as a large card.',
    mo: ['A Ceiling: the highest priority of any Task that uses the Resource. Users H (7) and L (2) → Ceiling 7.', 'The System Ceiling: the highest Ceiling currently held. L locks: the bar rises to 7.', 'The one rule: a Job may start only if its priority is strictly above the System Ceiling.'],
    vo: "IronOxide uses the Stack Resource Policy. Every Resource gets a Ceiling when you build: the highest priority of any Task that uses it. While a Resource is held, the System Ceiling rises to its Ceiling. And there is exactly one rule: a Job may start only if its priority is strictly above the System Ceiling.",
    why: 'Introduces the Ceiling Bar, the motif that carries every locking explanation after this.',
    svg: () => box(40, 90, 330, 110, 'pa', { fo: 0.06 }) + t(56, 120, 'resource state', { s: 16, m: 1, w: 700 }) + t(56, 148, 'users: H (7), L (2)', { s: 14, c: 'p' }) +
      pill(56, 160, 'Ceiling 7', 'ru', { s: 14 }) +
      ladder(560, 90, { h: 42, w: 200, tasks: { 7: ['H', 'pa'], 5: ['M', 'pb'], 2: ['L', 'pc'] } }) +
      frag(1, ladder(560, 90, { h: 42, w: 200, ceil: 7, tasks: { 7: ['H', 'pa'], 5: ['M', 'pb'], 2: ['L', 'pc'] } }) + t(400, 430, 'L holds state:\nthe bar rises to 7', { s: 14, c: 'ru', w: 700 })) +
      frag(2, box(40, 240, 330, 130, 'a', { fo: 0.08 }) + t(56, 272, 'the one rule', { s: 14, c: 'a', w: 700 }) + t(56, 302, 'A Job may start only if\nits priority is strictly above\nthe System Ceiling.', { s: 17, w: 700 })) });

  add({ s: 5, d: 25, ti: 'Pause and try: who runs next?', b: 'S5.4',
    tech: 'Pause frame. The ladder with the bar at 7 and pending bulbs on H and M. The question, the ring through <gap 4>. Reveal: a Timeline where L finishes its section, the bar drops, then H runs, then M. H\'s delay is bracketed: one Critical Section.',
    mo: ['L holds the Resource; the bar is at 7. H is released, then M. Who runs next?', 'Pause: 4 s countdown.', 'Neither: 7 and 5 are not above 7. L finishes its section; the bar drops; H runs, then M.', 'H waited for exactly one Critical Section.'],
    vo: "Your turn. L is holding the Resource it shares with H, so the bar is at seven. H is released, then M. Who runs next? … Neither of them. Seven isn't above seven, and five isn't either. L finishes its Critical Section, the bar drops, H runs, then M. H waited for exactly one Critical Section, and M couldn't make it worse.",
    why: 'The viewer applies the one rule themselves; the answer is the key property of SRP.',
    svg: () => {
      const T = TL({ x: 420, y: 250, w: 540, t0: 0, t1: 10, lanes: [['H  7', 'pa'], ['M  5', 'pb'], ['L  2', 'pc']], lh: 50, tick: 2, lw: 60 });
      return ladder(90, 90, { h: 36, w: 180, ceil: 7, tasks: { 7: ['H', 'pa'], 5: ['M', 'pb'], 2: ['L', 'pc'] }, pend: [7, 5] }) +
        t(420, 110, 'L holds the Resource (bar at 7).', { s: 17 }) + t(420, 140, 'H is released, then M.', { s: 17 }) + t(420, 180, 'Who runs next?', { s: 22, c: 'a', w: 800 }) +
        pause(1, 'Who runs next, and why?') +
        frag(2, T.axis() + T.rel(2, 0) + T.job(2, 0, 4, { cs: [1, 4] }) + T.rel(0, 2) + T.rel(1, 2.5) + T.job(0, 4, 6) + T.job(1, 6, 9) + T.job(2, 9, 10) +
          t(T.X(4), 238, 'unlock', { a: 'middle', s: 12, c: 'ru', w: 700 })) +
        frag(3, T.span(2, 4, 'H waited one Critical Section', 'ru'));
    } });

  add({ s: 5, d: 30, ti: 'What that buys, and what it costs', b: 'S5.5',
    tech: 'Four property cards, each with a ✓ and "proven in Verus". Then the ladder\'s bar relabelled BASEPRI with a one-line hardware note. Then the cost: a long section in a low Task, drawn as a long rust bracket delaying a high Task.',
    mo: ['Bounded blocking: at most one Critical Section (the B in the equation). No deadlock: nobody waits for a lock.', 'No lock queues: lock never blocks. Jobs nest like a stack: hence the name.', 'In hardware the bar is BASEPRI; a lock is a supervisor call that raises it. Bodies are unprivileged and can\'t touch it.', 'The cost: a long Critical Section in a low Task delays every high Task that shares the Resource.'],
    vo: "That one rule buys a lot, and each property is proven for the kernel, not assumed. Blocking is bounded: at most one Critical Section, which is the B in the equation. There's no deadlock, because nobody ever waits for a lock. No lock queues at all. And running Jobs nest like a stack, which is where the name comes from. In hardware, the bar is the BASEPRI register. The cost: a long Critical Section in a low task delays every high task that shares the Resource.",
    why: 'Connects the policy to the proofs and to the hardware register.',
    svg: () => {
      const c = (f, x, y, h, s) => frag(f, box(x, y, 440, 74, 'g', { fo: 0.07 }) + t(x + 16, y + 30, h, { s: 17, w: 700 }) + t(x + 16, y + 55, s, { s: 13, c: 'p' }) + check(x + 412, y + 32) + t(x + 424, y + 62, 'Verus', { a: 'end', s: 11, c: 'g' }));
      return c(0, 40, 80, 'bounded blocking', 'at most one Critical Section: the B term') + c(0, 520, 80, 'no deadlock', 'a Job never waits for a lock') +
        c(1, 40, 170, 'no lock queues', 'lock never blocks') + c(1, 520, 170, 'Jobs nest like a stack', 'hence "Stack Resource Policy"') +
        frag(2, ladder(110, 300, { h: 22, w: 160, ceil: 5, cl: 'BASEPRI' }).replace(/font-size="13"/g, 'font-size="11"') + t(450, 330, 'lock = a supervisor call that raises BASEPRI;\nunlock restores it', { s: 14, c: 'p' }) +
          t(450, 380, 'Task bodies are unprivileged: they can\'t touch it', { s: 14, c: 'ru', w: 700 })) +
        frag(3, cap('The cost: a long Critical Section in a low Task delays every high Task that shares the Resource.', 'a', 500));
    } });

  /* ============ S6 · Walls in time and in space ============ */
  add({ s: 6, d: 35, ti: 'Budgets', b: 'S6.1',
    tech: 'A Job block with a Budget Meter draining; when it empties a stamp lands. Then the stamp rack of six responses with a glyph each. The last one is highlighted: only the most trusted Partition may use it.',
    mo: ['Every Job is charged to its Budget by a hardware timer.', 'The meter empties: the Partition\'s overrun response lands.', 'END_JOB · RESTART_PARTITION · STOP_PARTITION · SAFE_STATE · RECORD_ONLY · RECORD_AND_CONTINUE.', 'RECORD_AND_CONTINUE: only for the most trusted Partition. Everyone else is cut off: that\'s temporal partitioning.'],
    vo: "The analysis assumes every Job stays within its time. A buggy, less trusted task might not. So the kernel charges every Job to its budget with a hardware timer, and when the budget runs out, it applies the partition's declared response: end the Job, restart or stop the partition, go to the safe state, or just record it. Only the most trusted partition may keep running past its budget, because stopping it would be worse. Every other partition gets cut off when its time runs out. That's what lets the analysis of the important code ignore what the unimportant code does.",
    why: 'Temporal partitioning in one picture: a meter and a stamp.',
    svg: () => {
      const R = [['END_JOB', '✂', 'end this Job (escalates if it held a Resource)'], ['RESTART_PARTITION', '↻', 'wipe and restart the Partition'], ['STOP_PARTITION', '■', 'restart, then stay stopped'],
        ['SAFE_STATE', '⛨', 'the whole system to its safe state'], ['RECORD_ONLY', '✎', 'log it (deadline misses only)'], ['RECORD_AND_CONTINUE', '✎', 'log once, let the Job finish (most trusted only)']];
      return box(40, 90, 300, 40, 'pc', { fo: 0.6 }) + t(56, 116, 'Job', { s: 15, c: '#111318', w: 800 }) + meter(270, 102, 0.6) +
        frag(1, meter(270, 102, 0) + stamp(190, 190, 'END_JOB', 'r', { s: 18 })) +
        frag(2, R.map(([n, g, s], i) => box(400, 70 + i * 66, 560, 56, i === 5 ? 'a' : 'k', { fo: 0.1 }) + t(424, 106 + i * 66, g, { a: 'middle', s: 22, c: 'a' }) +
          t(450, 96 + i * 66, n, { s: 15, m: 1, w: 700 }) + t(450, 116 + i * 66, s, { s: 13, c: 'p' })).join('')) +
        frag(3, t(40, 300, 'Every other Partition is cut off\nwhen its time runs out.', { s: 17, w: 700 }) + t(40, 360, 'So the analysis of the important code\ndoesn\'t depend on the unimportant code.', { s: 15, c: 'a' }) +
          t(40, 430, 'temporal partitioning', { s: 18, c: 'a', w: 800 }));
    } });

  add({ s: 6, d: 30, ti: 'Budgets come from measurement; taming interrupts', b: 'S6.2, S6.3',
    tech: 'Left: the HIL rig (two boards and a logic analyzer) writing a WCET record; the Analyzer refuses a Budget below it. A warning card about QEMU. Right: a chattering interrupt line (many ticks); the rust intake handler masks the line for one MIT, so only one Release per window gets through.',
    mo: ['The HIL rig measures every Job: the record is the longest run plus a margin.', 'The Analyzer refuses a Budget below the record.', 'Warning: QEMU has no cycle counter. Budgets aren\'t enforced there; a long Job only misses its deadline.', 'A chattering line: the intake handler timestamps the event and masks the line for one MIT. At most one intake per window.', 'Too many deferrals in a row (more than mit_threshold) is a fault of the Partition.'],
    vo: "Budgets come from measurement. A hardware rig runs every Job on the real board and records the longest run plus a margin, and the Analyzer refuses any budget below that record. One warning: the QEMU emulator has no cycle counter, so budgets aren't enforced there. The same idea tames interrupts. A chattering sensor line can fire as often as it likes; the kernel's intake handler masks it for one minimum inter-arrival time after each event, so it costs at most one intake per window.",
    why: 'Covers the two remaining temporal walls and the QEMU caveat that later frames rely on.',
    svg: () => {
      const T = TL({ x: 520, y: 150, w: 440, t0: 0, t1: 45, lanes: [['line', 'pc'], ['Task', 'pc']], lh: 56, tick: 15, lw: 60 });
      const ticks = [2, 5, 7, 9, 12, 17, 18, 21, 26, 33, 36, 38, 41];
      return devboard(40, 90, 'nRF52840') + devboard(180, 90, 'stimulus') + box(330, 92, 110, 66, 's', { fo: 0.06, l: 'logic\nanalyzer', ls: 12 }) +
        arr(240, 190, 240, 230, 's') + box(110, 240, 260, 46, 'a', { l: 'WCET = longest run + margin', ls: 14 }) +
        frag(1, t(40, 320, 'Analyzer: Budget ≥ record, or reject', { s: 15, c: 'a', w: 700 })) +
        frag(2, box(40, 350, 420, 70, 'r', { fo: 0.06 }) + t(56, 378, 'QEMU has no cycle counter', { s: 16, c: 'r', w: 700 }) + t(56, 402, 'Budgets aren\'t enforced; a long Job only misses its deadline', { s: 13, c: 'p' })) +
        frag(3, T.axis() + ticks.map(v => line(T.X(v), T.Y(0) + 18, T.X(v), T.Y(0) + 44, 'pc', { sw: 2 })).join('') +
          [0, 15, 30].map(v => `<rect x="${T.X(v + 2)}" y="${T.Y(0) + 10}" width="${T.X(15) - T.X(0)}" height="6" fill="${D.P.ru}" opacity=".7"/>`).join('') +
          [2, 17, 33].map(v => T.rel(1, v, 'ru') + T.job(1, v + 0.3, v + 2.5)).join('') + t(740, 132, 'masked for one MIT after each accepted event', { a: 'middle', s: 12, c: 'ru', w: 700 })) +
        frag(4, t(520, 420, 'more than mit_threshold deferrals in a row\n= a fault of the Partition', { s: 14, c: 'p' }));
    } });

  add({ s: 6, d: 30, ti: "The MPU's walls", b: 'S6.4',
    tech: 'A Partition card, then the Memory Map: flash rooms above RAM rooms, a peripheral window. A part0 Job starts and its view lights (shared code, part0 code, part0 RAM with stack, its window): at most eight regions. Then a stray pointer from part0 bounces off part1\'s RAM with a red spark.',
    mo: ['A Partition: a level A–E, its own crate, a code room, a RAM room, up to five peripheral windows, its own responses. Resources never cross Partitions.', 'A part0 Job starts: its view lights up — shared read-only code, its code, its RAM, its windows. At most eight MPU regions.', 'Unprivileged: it can\'t change the MPU, mask interrupts, or reach the Kernel or another Partition.', 'A stray pointer hits a wall: MemManage fault, charged to its own Partition.'],
    vo: "A partition is the unit of isolation. It has a criticality level, its own crate, its own code and RAM, its own peripherals and its own fault responses. When a Job starts, the kernel loads its partition's view into the memory protection unit: shared read-only code, its own code, its own RAM and its peripheral windows. The Job runs unprivileged, so it can't change that view. A stray pointer hits a wall, and the fault is charged to the partition that made it.",
    why: 'Spatial partitioning, drawn as the Memory Map motif.',
    svg: () => {
      const rooms0 = [{ l: 'Kernel code', h: 40, c: 'ru' }, { l: 'core + rsk (shared, read-only)', h: 40, c: 's' }, { l: 'part0 code', h: 40, c: 'pa' }, { l: 'part1 code', h: 40, c: 'pc' }, { l: 'part2 code', h: 40, c: 'pb' },
        { gap: 20 }, { l: 'Kernel RAM', h: 36, c: 'ru' }, { l: 'part0 RAM', h: 52, c: 'pa', stack: 1 }, { l: 'part1 RAM', h: 52, c: 'pc', stack: 1 }, { l: 'part2 RAM', h: 52, c: 'pb', stack: 1 }, { gap: 16 }, { l: 'part0 window: timer', h: 30, c: 'pa' }];
      const lit = new Set(['core + rsk (shared, read-only)', 'part0 code', 'part0 RAM', 'part0 window: timer']);
      const on = rooms0.map(r => r.gap ? r : { ...r, lit: lit.has(r.l), dim: !lit.has(r.l) });
      const ys = memmap.ys(60, rooms0);
      return box(40, 80, 380, 150, 'pa', { fo: 0.06 }) + t(56, 108, 'Partition part0', { s: 17, w: 800 }) +
        t(56, 134, 'level A · crate p1_demo_part0\ncode 32 KiB · RAM 32 KiB · stack 4 KiB\nperipherals: up to five windows\nfault / overrun / deadline-miss responses', { s: 13, c: 'p', lh: 1.4 }) +
        memmap(640, 60, rooms0, { w: 230 }) +
        frag(1, memmap(640, 60, on, { w: 230 }) + t(640, 52, "a part0 Job's view: ≤ 8 regions", { s: 12, c: 'pa', w: 700 })) +
        frag(2, t(40, 270, 'unprivileged Thread mode:', { s: 15, c: 'ru', w: 700 }) + t(40, 296, '✗ change the MPU\n✗ mask interrupts\n✗ reach the Kernel or another Partition', { s: 14, c: 'p', lh: 1.45 })) +
        frag(3, arr(560, ys[7] + 26, 628, ys[8] + 26, 'r') + t(560, ys[7] + 18, 'stray pointer', { a: 'end', s: 12, c: 'r' }) + spark(640, ys[8] + 26, 'r', 14) +
          t(40, 430, 'MemManage fault, charged to part0', { s: 16, c: 'r', w: 700 }) + t(40, 452, 'part0\'s fault response applies; the others carry on', { s: 13, c: 'p' }));
    } });

  add({ s: 6, d: 25, ti: 'Three details that shape declarations', b: 'S6.5',
    tech: 'Four small panels: a RAM room with the stack at its floor (an overflow arrow hits the wall); power-of-two rooms placed largest first; a DMA arrow checked by the Kernel; an upward message stopped at a validation turnstile.',
    mo: ['The stack sits on the floor of the RAM room: an overflow hits the wall before it corrupts anything.', 'Rooms are powers of two (32.KiB()), placed largest first; a layout that doesn\'t fit is rejected at generation time.', 'DMA could write past the MPU, so the Kernel checks every DMA buffer lies in the Partition\'s own RAM.', 'Upward messages are validated: lower level → higher level needs a validation function; a rejected message is the sender\'s fault.'],
    vo: "A few details shape how you declare a partition. Its stack sits at the floor of its RAM, so an overflow hits the wall before it corrupts anything. Rooms are powers of two, and a layout that doesn't fit is rejected when the code is generated, not discovered when it links. Peripherals with direct memory access could write past the walls, so the kernel checks every DMA buffer. And when data crosses from a less trusted partition to a more trusted one, the receiver must validate it.",
    why: 'Explains the stack, size and validate attributes the viewer will type in S10 and S13.',
    svg: () => {
      const P1 = box(40, 80, 210, 170, 'pa', { fo: 0.05, rx: 4 }) + t(56, 104, 'part0 RAM', { s: 13, c: 'pa', w: 700 }) + `<rect x="46" y="218" width="198" height="26" fill="${D.P.pa}" opacity=".4"/>` +
        t(145, 236, 'stack', { a: 'middle', s: 12, c: 'i' }) + arr(145, 218, 145, 266, 'r') + spark(145, 252, 'r', 12) + t(145, 290, 'overflow hits the wall', { a: 'middle', s: 12, c: 'r' });
      const P2 = [64, 32, 32, 16].map((k, i) => box(300 + [0, 0, 100, 0][i], 80 + [0, 110, 110, 165][i], [190, 90, 90, 90][i], [100, 50, 50, 26][i], 'l', { fo: 0.08, rx: 3, l: `${k} KiB`, ls: 12 })).join('') +
        t(395, 290, 'powers of two, largest first', { a: 'middle', s: 12, c: 'l' });
      return P1 + frag(1, P2) +
        frag(2, chip(600, 150, 50, { l: 'DMA' }) + arr(632, 150, 720, 150, 'ru') + box(730, 120, 110, 60, 'pb', { l: 'own RAM?', ls: 13 }) + check(868, 158) + t(600, 290, 'the Kernel checks every DMA buffer', { s: 12, c: 'ru' })) +
        frag(3, box(40, 340, 220, 70, 'pc', { l: 'level C sender', ls: 14 }) + arr(262, 375, 410, 375, 'pc') + `<rect x="420" y="345" width="16" height="60" rx="4" fill="${D.P.g}"/>` +
          box(450, 340, 220, 70, 'pa', { l: 'level A receiver', ls: 14 }) + t(428, 430, 'validate = crate::f', { a: 'middle', s: 13, c: 'g', m: 1 }) +
          t(700, 370, 'rejected → a fault of\nthe sender\'s Partition', { s: 14, c: 'r' }));
    } });

  /* ============ S7 · Messages between Partitions ============ */
  add({ s: 7, d: 25, ti: 'Endpoints', b: 'S7.1',
    tech: 'Two Partition boxes (level A sky, level C sand) and the Mailbox between them. A send drops a card in; with the box full, a card bounces back stamped Full. A recv pulls the oldest card; on an empty box it gets None. Declared numbers along the bottom.',
    mo: ['A bounded channel whose storage belongs to the Kernel.', 'send copies in and never waits; a full box returns an error.', 'recv copies out the oldest message, or returns None.', 'Declared: capacity, payload, ops per Job. Messages are Plain: Copy, no pointers, every bit pattern valid.'],
    vo: "Resources never cross partitions, so tasks in different partitions talk through Endpoints: bounded message channels whose storage belongs to the kernel, so neither side can corrupt it. A send copies the message in and never waits; if the box is full, it gets an error back. A receive copies out the oldest message, or gets nothing. You declare the capacity, the message size, and how many operations a Job may make.",
    why: 'Introduces the Mailbox motif before the protocol layer goes on top.',
    svg: () => box(40, 120, 220, 160, 'pa', { fo: 0.06, l: 'part0 · level A', ls: 15 }) + box(740, 120, 220, 160, 'pc', { fo: 0.06, l: 'part1 · level C', ls: 15 }) +
      mailbox(380, 180, 4, 2, { c: 'pa' }) +
      frag(1, arr(262, 190, 370, 190, 'pa') + t(316, 180, 'send', { a: 'middle', s: 14, m: 1, c: 'pa' }) + mailbox(380, 180, 4, 4, { c: 'pa' }) +
        arr(370, 228, 262, 228, 'r') + stamp(316, 258, 'Full', 'r', { s: 13 })) +
      frag(2, arr(558, 200, 738, 200, 'pa') + t(648, 190, 'recv → oldest', { a: 'middle', s: 14, m: 1, c: 'pa' }) + t(648, 230, 'empty → None', { a: 'middle', s: 13, m: 1, c: 'd' })) +
      frag(3, t(500, 360, 'capacity · payload · ops', { a: 'middle', s: 18, m: 1, c: 'l' }) + t(500, 392, 'Plain messages: Copy, no pointers, every bit pattern valid (u32, arrays, #[repr(C)] structs)', { a: 'middle', s: 14, c: 'p' }) +
        cap('Neither side waits. Neither side can corrupt the box.', 'i', 450)) });

  add({ s: 7, d: 30, ti: 'A contract about order', b: 'S7.2',
    tech: 'The Conversation: a sequence chart for Ping with lifelines a and b, a loop bracket "rec L", and two branches (choice at a). Then a projection lens splits it into two local views. Then the checker\'s two results.',
    mo: ['Ping: repeatedly, a chooses: send Req, get Rep back, loop — or send Stop and end.', 'Projection: a sees "send Req then receive Rep, or send Stop"; b sees the mirror image.', 'The checker proves the protocol can\'t deadlock, and sizes each channel\'s buffer.'],
    vo: "A Protocol adds a contract about order. Here's the smallest useful one. Role a repeatedly chooses: either send a request, get a reply back and go round again, or send stop, and the conversation ends. The checker projects this onto each role: a sees send a request then receive a reply, or send stop. b sees the mirror image. It also proves the protocol can't deadlock, and works out how big each channel must be.",
    why: 'Session types made visual before any generated code appears.',
    svg: () => {
      const ax = 160, bx = 420;
      return life(ax, 70, 360, 'a') + life(bx, 70, 360, 'b') +
        `<rect x="${ax - 60}" y="116" width="${bx - ax + 120}" height="290" rx="8" fill="none" stroke="${D.P.l}" stroke-dasharray="5 4"/>` + t(ax - 52, 134, 'rec L · choice at a', { s: 12, c: 'l', w: 700 }) +
        msg(ax, bx, 170, 'Req(u32)') + msg(bx, ax, 215, 'Rep(u32)') + t(ax + 130, 250, 'continue L', { a: 'middle', s: 12, c: 'd' }) +
        line(ax - 50, 272, bx + 50, 272, 'l', { dash: 1 }) + t(ax - 52, 290, 'or', { s: 12, c: 'l' }) + msg(ax, bx, 330, 'Stop()') + t(ax + 130, 370, 'end', { a: 'middle', s: 12, c: 'd' }) +
        frag(1, arr(530, 250, 590, 250, 'l') + box(600, 110, 360, 110, 'l', { fo: 0.06 }) + t(616, 138, "a's view", { s: 14, c: 'l', w: 700 }) + t(616, 168, 'send Req, then receive Rep\n— or send Stop, then end', { s: 15, m: 1 }) +
          box(600, 240, 360, 110, 'l', { fo: 0.06 }) + t(616, 268, "b's view", { s: 14, c: 'l', w: 700 }) + t(616, 298, 'receive Req, then send Rep\n— or receive Stop, then end', { s: 15, m: 1 })) +
        frag(2, t(600, 392, '✓ deadlock-free', { s: 16, c: 'g', w: 700 }) + t(600, 420, '✓ buffer: one message in flight each way', { s: 16, c: 'g', w: 700 }));
    } });

  add({ s: 7, d: 35, ti: 'Typestate', b: 'S7.3',
    tech: 'Typestate cards for role a: S0 [send_req, send_stop], S1 [try_recv] (blank slots where a method is missing), S2 [finish]. Arrows show which method moves to which state. Then a red compile-error ribbon for try_recv on S0. Then a footnote about chain and after.',
    mo: ['Each protocol state is its own Rust type. S0 has send_req and send_stop; S1 has only try_recv.', 'Every method consumes the state and returns the next one.', 'try_recv on S0: the button isn\'t there. A compile error.', 'Same machinery, more roles: chain (end-to-end deadlines) and after (gating one role on another\'s receive).'],
    vo: "The generator turns each role into a typestate API: one Rust type per protocol state. In state zero, role a's value has two methods, send request and send stop. Send request gives you a state-one value, which has only try-receive. Calling try-receive in state zero is a compile error: the method simply isn't there. A task can't send the wrong message at the wrong time. And the checker has already shown that the right messages at the right times never deadlock.",
    why: 'Shows how the protocol becomes something the compiler enforces.',
    svg: () => scard(60, 120, 'S0', ['send_req(u32)', 'send_stop()']) + scard(400, 120, 'S1', ['try_recv()', null]) + scard(740, 120, 'S2', ['finish()', null]) +
      frag(1, arr(252, 175, 398, 175, 'l') + t(325, 165, 'send_req', { a: 'middle', s: 12, m: 1, c: 'l' }) + `<path d="M480 240 C 480 300, 160 300, 160 244" fill="none" stroke="${D.P.l}" stroke-width="2.5"/>` +
        t(320, 312, 'Rep → back to S0', { a: 'middle', s: 12, m: 1, c: 'l' }) + `<path d="M252 211 C 450 260, 650 120, 738 175" fill="none" stroke="${D.P.l}" stroke-width="2" stroke-dasharray="5 4"/>` + t(640, 112, 'send_stop', { a: 'middle', s: 12, m: 1, c: 'l' })) +
      frag(2, box(60, 350, 880, 64, 'r', { fo: 0.1 }) + t(80, 376, 'error[E0599]: no method named `try_recv` found for the S0 state type', { s: 14, m: 1, c: 'r', w: 700 }) +
        t(80, 400, 'the wrong message at the wrong time doesn\'t compile', { s: 13, c: 'p' })) +
      frag(3, t(60, 460, 'same machinery, more roles:  chain = an end-to-end deadline across Tasks  ·  after = gate one role on another\'s receive', { s: 13, c: 'd' })) });

  /* ============ S8 · From one declaration to a checked binary ============ */
  add({ s: 8, d: 30, ti: 'The Pipeline', b: 'S8.1',
    tech: 'The Pipeline left to right: the lilac rsk::app! card → the generator → a fan of gen/ files; below, the four crates and how they meet in one binary → QEMU or the board. The three-step flow appears as numbered captions.',
    mo: ['One rsk::app! declaration.', 'The generator writes gen/: task_model.json, link.x, memory.x, manifests, summary.txt, skeletons/.', 'Four crates: decl/, part/ (one per Partition), system/, bin/ → one binary → QEMU or the board.', 'Why four: the linker places each crate in its Partition\'s room; one app per Kernel binary.', 'Flow: the macro checks every rule and exports manifests; Partition crates expand them; gen writes gen/; verify runs everything.'],
    vo: "Everything is configured from one place: the app declaration. A generator turns it into tables, a memory map, a linker script, typed contexts for every task, and a task model for the Analyzer. The code lives in four crates: the declaration, one crate per partition holding the task bodies, a system crate with the safe state, and a binary that just links the kernel. Four, because the linker places each crate in its own partition's memory.",
    why: 'The map of files the viewer will create in S10.',
    svg: () => box(40, 90, 180, 70, 'l', { l: 'rsk::app! { … }', ls: 15, lm: 1 }) +
      frag(1, arr(222, 125, 290, 125, 'l') + box(296, 95, 140, 60, 'l', { fo: 0.2, l: 'rsk-gen', ls: 16 }) + arr(438, 125, 500, 125, 'l') +
        ['task_model.json', 'link.x · memory.x', 'manifests', 'summary.txt', 'skeletons/'].map((f, i) => pill(506, 70 + i * 34, f, 'l', { s: 12, m: 1, w: 180, h: 28 })).join('') +
        t(596, 60, 'gen/  (never edited by hand)', { a: 'middle', s: 12, c: 'l' })) +
      frag(2, [['decl/', 'the declaration'], ['part/', 'Task bodies (one per Partition)'], ['system/', 'the safe state'], ['bin/', 'no code: links the Kernel']].map(([n, s], i) =>
        box(40 + i * 180, 280, 168, 64, 'k', { fo: 0.2 }) + t(52 + i * 180, 304, n, { s: 15, m: 1, w: 700 }) + t(52 + i * 180, 328, s, { s: 11, c: 'p' })).join('') +
        arr(760, 312, 800, 312, 'd') + box(806, 282, 150, 60, 's', { l: 'one binary', ls: 15 }) + t(881, 362, 'QEMU or the board', { a: 'middle', s: 12, c: 's' })) +
      frag(3, t(40, 400, 'four crates: the linker places each Partition crate in its own room;\nexactly one application per Kernel binary', { s: 14, c: 'p' })) +
      frag(4, t(40, 460, '1  the macro checks every Profile rule, exports rsk_system! and rsk_partition_<name>!\n2  each Partition crate expands its manifest, then defines one fn per Task\n3  cargo xtask gen writes gen/ · cargo xtask verify runs every checker, proof and analysis', { s: 13, c: 'd', m: 1, lh: 1.5 })) });

  add({ s: 8, d: 40, ti: 'The Gauntlet', b: 'S8.2, S8.3',
    tech: 'A column of gates, cheapest at the top. Each gate names its tool and what it catches; bug cards drop in from the left and stop at their gate. Brackets on the right mark what cargo xtask verify and cargo xtask hil run. Then the honest-limits caption.',
    mo: ['Compile errors · Profile Lint · Link Checker · Config Checker: the cheap gates.', 'Boot checks · Verus and Kani · the Analyzer · Creusot · the HIL rig.', 'cargo xtask verify lights the middle gates; cargo xtask hil lights the last.', 'The type system gives the first gate. Deadlock freedom, timing, panic freedom and stack bounds each come from a proof or an analysis.'],
    vo: "Every property is checked by the cheapest tool that can check it. Compile errors catch touching what you didn't declare. A lint catches unbounded loops and unsafe code. A link checker catches recursion. A config checker recomputes the memory map independently. Then the expensive gates: proofs of the kernel, the Analyzer, panic-freedom proofs for task bodies, and measurements on real hardware. Rust's types do a lot of the work, but not all of it, and the project never pretends otherwise.",
    why: 'The single best map of "what catches my mistake, and when".',
    svg: () => {
      const gates = [['compile error', 'undeclared state, keeping a lock\'s &mut, async bodies', 'g'], ['Profile Lint', 'static mut, unbounded loop, unsafe   → [PR-xx]', 'g'],
        ['Link Checker', 'recursion, an allocator, FP without fpu', 'g'], ['Config Checker', 'Ceilings, capacities, memory map ≠ declaration', 'g'],
        ['boot checks', 'the wrong chip', 'a'], ['Verus · Kani', 'Kernel scheduling, locking, timing; its unsafe layer', 'a'], ['Analyzer', 'a missed deadline', 'a'], ['Creusot', 'a body that can panic', 'a'], ['HIL rig', 'real latencies and WCETs', 'r']];
      const row = (i, f) => { const [n, s, c] = gates[i]; const y = 62 + i * 46;
        return frag(f, box(160, y, 180, 38, c, { fo: 0.12, l: n, ls: 14 }) + t(356, y + 25, s, { s: 13, c: 'p' }) + pill(40, y + 4, 'bug', 'r', { s: 11, h: 26, w: 60, fo: 0.25 }) + arr(102, y + 17, 154, y + 17, 'r', { h: 7, sw: 2 })); };
      return [0, 1, 2, 3].map(i => row(i, 0)).join('') + [4, 5, 6, 7, 8].map(i => row(i, 1)).join('') +
        t(28, 50, 'cheap', { s: 11, c: 'g' }) + t(28, 490, 'costly', { s: 11, c: 'r' }) +
        frag(2, `<path d="M880 62 h12 V422 h-12" fill="none" stroke="${D.P.a}" stroke-width="2"/>` + t(900, 246, 'verify', { s: 13, c: 'a', m: 1, w: 700 }) +
          `<path d="M880 430 h12 V462 h-12" fill="none" stroke="${D.P.r}" stroke-width="2"/>` + t(900, 450, 'hil', { s: 13, c: 'r', m: 1, w: 700 })) +
        frag(3, cap('Types give the first gate. Deadlock freedom, timing, panic freedom and stack bounds each come from a proof or an analysis.', 'i', 530));
    } });

  add({ s: 8, d: 35, ti: 'The words the tools use', b: 'S8.4',
    tech: 'A vocabulary card in two columns, built a row at a time and held long enough to pause on. Each term in mono, its meaning beside it.',
    mo: ['App_Declaration · Kernel · Health_Monitor · Generator · Task_Model.', 'Analyzer · App_Prover · Profile_Lint · Link_Checker · Config_Checker.', 'Flight_Build · HIL rig · semihosting · safe state · operating duration.'],
    vo: "These are the names you'll see in generated files, reports and error messages. The app declaration. The kernel, and its health monitor, which detects overruns, misses and faults. The generator and the task model it writes. The Analyzer and the app prover. The three static checkers. A flight build, the hardware rig, semihosting, the safe state, and the operating duration. Pause here if you want to keep this card.",
    why: 'A pause-able glossary at the hinge between the ideas and the build.',
    svg: () => {
      const V = [['App_Declaration', 'the rsk::app! block'], ['Kernel', 'privileged code; the only unsafe in a build'], ['Health_Monitor', 'detects overruns, misses, MIT violations, faults'], ['Generator', 'rsk-gen: tables, types, linker script'], ['Task_Model', 'the JSON the Analyzer reads'],
        ['Analyzer', 'the response-time analysis'], ['App_Prover', 'Creusot on the Partition crates'], ['Profile_Lint', 'rejects what the Profile forbids'], ['Link_Checker', 'inspects the linked ELF'], ['Config_Checker', 'recomputes the config independently'],
        ['Flight_Build', 'a device build, debug output removed'], ['HIL rig', 'boards + logic analyzer that measure timing'], ['semihosting', 'how the emulator prints and exits'], ['safe state', 'where the system goes at the end, or on escalation'], ['operating duration', 'how long it runs before the safe state']];
      return hd('The words the tools use') + V.map(([k, v], i) => frag(Math.floor(i / 5), t(40 + (i % 2) * 470, 100 + Math.floor(i / 2) * 52, k, { s: 15, m: 1, c: 'l', w: 700 }) +
        t(40 + (i % 2) * 470, 122 + Math.floor(i / 2) * 52, v, { s: 13, c: 'p' }))).join('');
    } });
})(typeof window !== 'undefined' ? window : globalThis);
