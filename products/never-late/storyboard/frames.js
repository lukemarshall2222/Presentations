/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never says "the tutorial", "Step N", "Section N" or "Part N".
   Split over frames.js (S0–S4), frames2.js (S5–S8), frames3.js (S9–S12), frames4.js (S13–S16, totals). */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, stamp, ring, check, cross, rs, tty, letters, TL, ladder, meter, chip, wheel, panel, note } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Software that must not be late', fam: 'in' },
    { id: 'S2', name: "Why threads don't fit, and Ravenscar", fam: 'ke' },
    { id: 'S3', name: 'Tasks, Jobs and Releases', fam: 'tm' },
    { id: 'S4', name: 'Scheduling, and the arithmetic of "on time"', fam: 'tm' },
    { id: 'S5', name: 'Sharing without waiting: SRP', fam: 'ke' },
    { id: 'S6', name: 'Walls in time and in space', fam: 'sp' },
    { id: 'S7', name: 'Messages between Partitions', fam: 'sp' },
    { id: 'S8', name: 'From one declaration to a checked binary', fam: 'de' },
    { id: 'S9', name: 'Getting set up', fam: 'de' },
    { id: 'S10', name: 'The smallest application', fam: 'de' },
    { id: 'S11', name: 'Timing in practice', fam: 'tm' },
    { id: 'S12', name: 'Sharing for real', fam: 'ke' },
    { id: 'S13', name: 'Interrupts, walls and conversations', fam: 'sp' },
    { id: 'S14', name: 'The whole system', fam: 'ok' },
    { id: 'S15', name: 'Reference and next steps', fam: 'in' },
    { id: 'S16', name: 'Outro', fam: 'in' },
  ];

  /* ---------- shared frame helpers ---------- */
  // frame heading, top left
  const hd = (s, sub) => t(28, 40, s, { s: 22, w: 800 }) + (sub ? t(28, 62, sub, { s: 14, c: 'd' }) : '');
  // caption along the bottom
  const cap = (s, c = 'd', y = 540) => t(500, y, s, { a: 'middle', s: 15, c, w: 600 });
  // a small file-path caption, bottom left
  const path = s => t(28, 548, s, { s: 11, c: 'd', m: 1 });
  // a simple table: cols [{ w, a }], rows of cells; cell 'c|text' colours it
  function tbl(x, y, cols, rows, o = {}) {
    const fs = o.s || 14, rh = o.rh || fs * 1.9;
    let s = '';
    rows.forEach((r, i) => {
      let cx = x;
      const ry = y + i * rh;
      if (i === 0 && o.head !== false) s += line(x, ry + rh * 0.35, x + cols.reduce((a, c) => a + c.w, 0), ry + rh * 0.35, 'k', { sw: 1.5 });
      r.forEach((cell, j) => {
        let c = i === 0 && o.head !== false ? 'd' : (o.c || 'i'), txt = String(cell);
        const m = /^([a-z]{1,2})\|/.exec(txt); if (m && D.P[m[1]]) { c = m[1]; txt = txt.slice(m[0].length); }
        const ax = cols[j].a === 'middle' ? cx + cols[j].w / 2 : cols[j].a === 'end' ? cx + cols[j].w - 8 : cx;
        s += t(ax, ry, txt, { s: fs, c, a: cols[j].a, m: cols[j].m, w: i === 0 && o.head !== false ? 700 : (cols[j].b ? 700 : 500) });
        cx += cols[j].w;
      });
    });
    return s;
  }
  // the pause-and-try corner: ring + cue
  const pause = (f, cue = 'pause the video and try it') => frag(f, ring(940, 58, 4, { l: 'pause · 4 s' }) + t(500, 522, cue, { a: 'middle', s: 18, c: 'a', w: 700 }));
  // demo Task colours
  const TK = { control: 'pa', echo: 'pa', sensor: 'pa', pulse: 'pc', log: 'pc', filter: 'pb', sampler: 'pb' };

  const F = [];
  const add = f => F.push(f);

  /* ============ S0 · Cold open ============ */
  add({ s: 0, d: 25, ti: 'Late is wrong', b: 'S0.1',
    tech: 'A one-lane Timeline (0–60 ms) for a brake controller: amber ↑ every 10 ms and a short Job after each. Then one answer arrives 30 ms late: a long red-outlined block, a red ✗ at its deadline, and the wheel icon turns red with a LOCKED stamp.',
    mo: ['The wheel, the controller and an empty Timeline.', 'Releases every 10 ms, a quick answer after each.', 'One answer arrives 30 ms late: ✗ at its deadline; the wheel locks.', 'Caption: late is the same as wrong.'],
    vo: "A brake controller checks the wheel every ten milliseconds. If its answer is right but thirty milliseconds late, the wheel has already locked. In this kind of software, late is the same as wrong.",
    why: 'States the whole problem in one picture before any vocabulary.',
    svg: () => {
      const T = TL({ x: 400, y: 170, w: 560, t0: 0, t1: 60, lanes: [['brake', 'pa']], lh: 70, tick: 10, lw: 70 });
      return wheel(140, 250, 62) + chip(300, 250, 70, { l: 'ECU' }) + arr(210, 250, 252, 250, 's') +
        t(140, 345, 'wheel speed', { a: 'middle', s: 13, c: 'd' }) + t(300, 345, 'brake controller', { a: 'middle', s: 13, c: 'd' }) +
        T.axis() +
        frag(1, [0, 10, 20, 30, 40, 50].map(v => T.rel(0, v)).join('') + T.job(0, 0.4, 2.6) + T.job(0, 10.4, 12.6, { op: 0.4 })) +
        frag(2, T.job(0, 20.4, 60, { c: 'r', fo: 0.25 }) + T.dl(0, 30, 'r') + T.miss(0, 30) + t(T.X(45), 305, 'answer: right, but 30 ms late', { s: 14, c: 'r', a: 'middle' }) +
          `<circle cx="140" cy="250" r="72" fill="none" stroke="#ff6b6b" stroke-width="4"/>` + stamp(140, 420, 'LOCKED', 'r', { s: 20 })) +
        frag(3, cap('In hard real-time software, late is the same as wrong.', 'i', 500));
    } });

  add({ s: 0, d: 25, ti: 'The promise', b: 'S0.2',
    tech: 'The Terminal streams the demo\'s real QEMU output (letters coloured by Partition hue). The first four letters lift off and land on four Timeline lanes at 0 ms (schematic; only these four are pinned to times). Then the title card.',
    mo: ['The Terminal: the demo\'s letters, RSK-SAFE-STATE, counters, RSK-OK.', 'The letters lift onto seven lanes in three Partition hues.', 'Title: Never Late.'],
    vo: "Here are seven tasks on one small chip, in three walled-off partitions. Before it ever runs, arithmetic shows that every deadline holds. While it runs, the hardware holds every wall. Let's see how to build one.",
    why: 'Shows the finished thing first, so every later piece has a place to land.',
    svg: () => {
      const run = 'AFCGABDAEABFDACAEBFDAABDFAECABDAFGAEBDACABDFAEDABFADCAEBFAA';
      const lanes = [['control', 'pa'], ['echo', 'pa'], ['sensor', 'pa'], ['pulse', 'pc'], ['filter', 'pb'], ['log', 'pc'], ['sampler', 'pb']];
      const T = TL({ x: 560, y: 90, w: 410, t0: 0, t1: 12, lanes, lh: 34, tick: 2, lw: 76 });
      return tty(28, 90, 500, 300, [letters(run.slice(0, 30)), letters(run.slice(30)), '', 'RSK-SAFE-STATE', 'control=20', 'sensor=9', 'blocked_releases=9', '…', [['RSK-OK', 'g']]], { title: 'cargo xtask qemu' }) +
        frag(1, T.axis({ s: 12 }) + T.job(0, 0, 1, { l: 'A' }) + T.job(4, 1, 2.2, { l: 'F' }) + T.job(5, 2.2, 3.6, { l: 'C' }) + T.job(6, 3.6, 4.4, { l: 'G' }) + T.job(0, 10, 11, { l: 'A', op: 0.5 }) +
          t(765, 362, 'schematic: the first four letters, at 0 ms', { a: 'middle', s: 11, c: 'd' })) +
        frag(2, t(500, 470, 'Never Late', { a: 'middle', s: 50, w: 800 }) + t(500, 505, 'Rust on a Cortex-M4 that can show it meets every deadline', { a: 'middle', s: 17, c: 'd' }));
    } });

  /* ============ S1 · Software that must not be late ============ */
  add({ s: 1, d: 20, ti: 'The chip', b: 'S1.1',
    tech: 'One chip drawn large with six labelled parts around it. A spec line underneath. Then a row of five application pills (no clip-art needed; small slate icons optional).',
    mo: ['A microcontroller: core, flash, RAM, timers, serial ports, pins.', 'Cortex-M4: tens of MHz, no cache, no operating system, a few hundred KB.', 'Where they live: pacemakers, insulin pumps, brakes, actuators, railway signals.'],
    vo: "A microcontroller is a whole small computer on one chip: a core, flash for the program, some RAM, and peripherals like timers, serial ports and pins. The Cortex-M4 runs at tens of megahertz, with no cache and no operating system. Chips like this sit inside pacemakers, insulin pumps, brakes and railway signals.",
    why: 'Grounds the audience in the hardware the whole video runs on.',
    svg: () => {
      const parts = [['core', 380, 150], ['flash', 620, 150], ['RAM', 680, 270], ['timers', 620, 390], ['serial ports', 380, 390], ['pins', 320, 270]];
      return chip(500, 270, 140, { l: 'Cortex-M4', ls: 16 }) + parts.map(([l, x, y]) => pill(x - pill.width(l) / 2, y - 15, l, 's', { s: 14 })).join('') +
        frag(1, t(500, 462, 'tens of MHz · no cache · no operating system · a few hundred KB', { a: 'middle', s: 16, c: 's' })) +
        frag(2, ['pacemaker', 'insulin pump', 'brakes', 'aircraft actuator', 'railway signal'].map((l, i) => pill(70 + i * 178, 492, l, 'd', { s: 13, w: 160 })).join(''));
    } });

  add({ s: 1, d: 30, ti: 'Two ways to fail, and why testing is not enough', b: 'S1.2, S1.3',
    tech: 'Two failure cards; the second gets the term "hard real-time". Then a fan of interleavings (a wedge of thin lines) with a tiny lit sliver labelled "a week of tests". Then two standards cards and the caption.',
    mo: ['Two cards: wrong value · right value, too late.', 'Hard real-time: every piece of work has a deadline; missing it is a failure.', 'A fan of interleavings; a week of tests lights a sliver.', 'DO-178C (aircraft), IEC 62304 (medical): an argument that the worst case meets every deadline.'],
    vo: "A program like this can fail in two ways: a wrong value, or the right value too late. That second kind is what hard real-time means. And you can't test your way to confidence: a timing bug can hide in one interleaving out of billions. So safety standards don't ask for more testing. They ask for an argument that covers the worst case.",
    why: 'Motivates analysis over testing, which is the premise of everything after.',
    svg: () => {
      let fan = '';
      for (let i = 0; i <= 40; i++) { const a = -0.55 + i * 1.1 / 40; fan += line(560, 300, 560 + Math.cos(a) * 340, 300 + Math.sin(a) * 340, i === 22 ? 'a' : 'k', { sw: i === 22 ? 3 : 1 }); }
      return box(40, 90, 220, 80, 'r', { l: 'wrong value', ls: 18 }) + box(290, 90, 220, 80, 'a', { l: 'right value, too late', ls: 18 }) +
        frag(1, t(290, 205, 'hard real-time:', { s: 15, c: 'a', w: 700 }) + t(290, 228, 'every piece of work has a deadline,\nand missing it is a failure', { s: 15, c: 'p' })) +
        frag(2, fan + t(880, 186, 'a week of tests', { s: 13, c: 'a', w: 700 }) + t(560, 290, 'possible interleavings', { a: 'end', s: 13, c: 'd' })) +
        frag(3, box(40, 330, 200, 60, 's', { l: 'DO-178C · aircraft', ls: 15 }) + box(40, 404, 200, 60, 's', { l: 'IEC 62304 · medical', ls: 15 }) +
          t(40, 500, 'They ask for a written argument\nthat the worst case meets every deadline.', { s: 15, c: 'i', w: 600 }));
    } });

  add({ s: 1, d: 25, ti: 'One chip, mixed importance', b: 'S1.4',
    tech: 'Inside one chip outline: brake logic (level A, sky) and a logger (level E, sand). A cost staircase A–E beside it. Then a wall between them labelled spatial | temporal. Then the IronOxide card with three parts.',
    mo: ['Brake logic and a logger on one chip; levels A to E as a cost staircase.', 'Robust partitioning: spatial (memory, peripherals) and temporal (processor time).', 'IronOxide: a kernel, code generators and a verification toolchain, for Rust on the Cortex-M4. Crate prefix rsk.'],
    vo: "One chip often carries work of very different importance: the brake logic, and a diagnostic logger. The logger may have bugs; it must not be able to hurt the brakes, in memory or in time. That's robust partitioning. IronOxide is a kernel, a set of code generators and a verification toolchain that let you write this kind of software in Rust.",
    why: 'Introduces the two kinds of wall the video builds later, and names the project.',
    svg: () => box(40, 90, 440, 250, 's', { fo: 0.04 }) + t(52, 112, 'one chip', { s: 12, c: 's' }) +
      box(70, 140, 160, 90, 'pa', { l: 'brake logic', ls: 16 }) + pill(105, 240, 'level A', 'pa', { s: 12 }) +
      box(300, 140, 150, 90, 'pc', { l: 'logger', ls: 16 }) + pill(335, 240, 'level E', 'pc', { s: 12 }) +
      ['A', 'B', 'C', 'D', 'E'].map((l, i) => box(560 + i * 70, 300 - (5 - i) * 40, 56, (5 - i) * 40, 'a', { fo: 0.15 }) + t(588 + i * 70, 322, l, { a: 'middle', s: 15, c: 'a', w: 700 })).join('') +
      t(735, 90, 'cost of assurance', { a: 'middle', s: 13, c: 'd' }) +
      frag(1, line(265, 120, 265, 320, 'ru', { sw: 5 }) + t(265, 362, 'spatial: memory, peripherals', { a: 'middle', s: 14, c: 'ru', w: 700 }) + t(265, 382, 'temporal: processor time', { a: 'middle', s: 14, c: 'ru', w: 700 })) +
      frag(2, box(40, 420, 920, 90, 'ru', { fo: 0.07 }) + t(60, 455, 'IronOxide', { s: 26, w: 800 }) +
        ['a kernel', 'code generators', 'a verification toolchain'].map((l, i) => pill(240 + i * 190, 436, l, 'ru', { s: 14, w: 176 })).join('') +
        t(60, 490, 'for Rust on the Cortex-M4 · crate prefix rsk', { s: 14, c: 'd', m: 1 })) });

  /* ============ S2 · Why threads don't fit, and Ravenscar ============ */
  add({ s: 2, d: 30, ti: 'Four questions with no answer', b: 'S2.1, S2.2',
    tech: 'Left: three thread lines tangled with two lock icons. Right: four question cards, each with a red "?". Then a Mars Pathfinder card. Then the headline line.',
    mo: ['Threads, mutexes, queues, timers: convenient.', 'How long can a high-priority thread wait for a mutex? · Can two threads deadlock?', 'How big will the queue get? · How many threads will exist?', 'Mars Pathfinder, 1997: priority inversion stalled the lander until a watchdog reset it.', 'The answer: a smaller language. Restrict programs until they have a model, then prove things about it.'],
    vo: "Ordinary threads and mutexes are convenient, and impossible to analyse. How long can an urgent thread wait for a lock? Can two threads deadlock? How big will the queue get? How many threads will there be? On Mars Pathfinder in 1997, the first question stalled the lander until a watchdog reset it. The real-time community's answer wasn't a cleverer scheduler. It was a smaller language: restrict programs until they have a mathematical model, then prove things about the model.",
    why: 'Each question maps to a Ravenscar restriction on the next frame.',
    svg: () => {
      const th = [130, 190, 250].map((y, i) => `<path d="M40 ${y} C 140 ${y - 40}, 200 ${y + 50}, 330 ${y - 10}" fill="none" stroke="${D.col(['pa', 'pb', 'pc'][i])}" stroke-width="3"/>`).join('');
      const lock = (x, y) => box(x - 12, y - 6, 24, 20, 's', { rx: 3, fo: 0.3 }) + `<path d="M${x - 7} ${y - 6} V${y - 13} a7 7 0 0 1 14 0 V${y - 6}" fill="none" stroke="${D.P.s}" stroke-width="2.5"/>`;
      const q = (x, y, s) => box(x, y, 270, 58, 'r', { fo: 0.06 }) + t(x + 14, y + 35, s, { s: 15 }) + t(x + 252, y + 37, '?', { a: 'middle', s: 24, c: 'r', w: 800 });
      return th + lock(180, 170) + lock(250, 215) + t(40, 300, 'threads · mutexes · queues · timers', { s: 14, c: 'd' }) +
        frag(1, q(390, 90, 'How long can it wait for a lock') + q(690, 90, 'Can two threads deadlock')) +
        frag(2, q(390, 162, 'How big will the queue get') + q(690, 162, 'How many threads will exist')) +
        frag(3, box(390, 250, 570, 70, 's', { fo: 0.08 }) + t(406, 278, 'Mars Pathfinder, 1997', { s: 16, w: 700 }) + t(406, 302, 'priority inversion stalled the lander until a watchdog reset it', { s: 14, c: 'p' })) +
        frag(4, cap('Restrict programs until they have a mathematical model. Then prove things about the model.', 'a', 400));
    } });

  add({ s: 2, d: 40, ti: 'Ravenscar', b: 'S2.3',
    tech: 'A two-column table, each row a card that flips from "removes" (dim, struck) to "buys" (green). Rows arrive in four groups to keep the beat count down.',
    mo: ['Ravenscar, North Yorkshire, 1997: a subset of Ada\'s concurrency features.', 'Tasks declared once; one fixed priority each.', 'One wait point per task.', 'Shared data only under ceiling locks; no waiting inside a lock.', 'Delays to absolute instants; queues of length one, no dynamic memory.', 'Used in satellites, avionics and railways.'],
    vo: "In 1997, a workshop in the Yorkshire village of Ravenscar defined a subset of Ada's concurrency features that fits that model. Each restriction removes one feature that would break the analysis, and buys one guarantee. Tasks declared once, with fixed priorities. One wait point per task. Shared data only under ceiling locks. Delays to absolute times, and no dynamic memory. It's the standard profile for high-integrity Ada.",
    why: 'The restrictions here reappear later as rules the Profile Lint enforces.',
    svg: () => {
      const rows = [
        ['tasks declared once, never created at run time', 'a finite set to analyse, no allocation', 1],
        ['one fixed priority each', 'a fixed schedule', 1],
        ['one wait point per task', 'each run has one execution time', 2],
        ['shared data only under ceiling locks', 'bounded blocking, no deadlock', 3],
        ['no waiting inside a lock', 'the same', 3],
        ['delays to absolute instants', 'no drift', 4],
        ['queues of length one, no dynamic memory', 'memory known at build time', 4],
      ];
      return t(40, 70, 'Ravenscar, 1997', { s: 26, w: 800 }) + t(260, 70, 'a subset of Ada\'s concurrency features', { s: 15, c: 'd' }) +
        t(60, 108, 'removes', { s: 13, c: 'd', w: 700 }) + t(560, 108, 'buys', { s: 13, c: 'g', w: 700 }) +
        rows.map(([r, b, f], i) => frag(f, box(40, 118 + i * 50, 920, 42, 'k', { fo: 0.15 }) + t(60, 145 + i * 50, r, { s: 15, c: 'p' }) +
          arr(470, 139 + i * 50, 530, 139 + i * 50, 'd', { h: 8 }) + t(560, 145 + i * 50, b, { s: 15, c: 'g', w: 600 }))).join('') +
        frag(5, cap('satellites · avionics · railways', 'd', 490));
    } });

  add({ s: 2, d: 35, ti: 'What IronOxide adds', b: 'S2.4',
    tech: 'Three badges slide in. Then a side card comparing with RTIC. Then a PR-number chip that will recur in error messages.',
    mo: ['Spatial partitioning: unprivileged Jobs behind the MPU.', 'Temporal partitioning: Budgets enforced, MITs enforced.', 'Generated, cross-checked configuration and proofs: Verus for the Kernel, Creusot for Task bodies, the Analyzer\'s own arithmetic.', 'Closest relative: RTIC. Same mechanism; different privilege model, a Kernel above every ceiling, generated and checked config.', 'The Profile: PR-01 to PR-39. You\'ll meet those numbers in error messages.'],
    vo: "IronOxide carries Ravenscar to Rust on the Cortex-M4, and adds three things. Spatial partitioning: every task runs unprivileged behind the memory protection unit. Temporal partitioning: the kernel enforces time budgets. And configuration generated from one declaration, then re-checked by independent tools, with the kernel proven correct. Its closest relative is RTIC, which uses the same interrupt-controller trick. The restrictions are called the Profile, and you'll meet their numbers in error messages.",
    why: 'Names the three additions that S6 and S8 develop.',
    svg: () => {
      const badge = (f, y, c, h, s) => frag(f, box(40, y, 600, 84, c, { fo: 0.08 }) + t(60, y + 34, h, { s: 20, w: 800, c }) + t(60, y + 62, s, { s: 15, c: 'p' }));
      return badge(0, 80, 'pa', 'Spatial partitioning', 'every Job runs unprivileged, behind the MPU') +
        badge(1, 180, 'a', 'Temporal partitioning', 'Budgets enforced, MITs enforced') +
        badge(2, 280, 'l', 'Generated, cross-checked configuration', 'one declaration in · independent checkers · Verus · Creusot · a proven Analyzer') +
        frag(3, box(670, 80, 290, 284, 's', { fo: 0.06 }) + t(690, 112, 'closest relative: RTIC', { s: 16, w: 700 }) +
          t(690, 142, 'same: interrupt controller as\nscheduler, ceilings by masking', { s: 14, c: 'p' }) +
          t(690, 212, 'different:', { s: 14, c: 'a', w: 700 }) + t(690, 236, '· unprivileged Jobs\n· a Kernel above every ceiling\n· generated, checked config', { s: 14, c: 'p' })) +
        frag(4, pill(40, 400, 'PR-01 … PR-39', 'r', { s: 16, m: 1 }) + t(220, 421, 'the Profile: you\'ll meet these numbers in error messages', { s: 15, c: 'd' }));
    } });

  /* ============ S3 · Tasks, Jobs and Releases ============ */
  add({ s: 3, d: 25, ti: 'A Task is not a thread', b: 'S3.1',
    tech: 'A Task card (name, priority, body fn) beside a struck-through thread icon. Below, a one-lane Timeline: each Release ↑ starts a Job block that runs to its return, labelled "start → return".',
    mo: ['A Task: a name, a priority, a body function. Not a thread.', 'A Job is one run of the body, from its first statement to its return.', 'The only wait point is the return.'],
    vo: "A Task is a recurring activity: read the sensor, update the output. It has a name, a priority and a body function. It is not a thread: no stack between runs, no loop you write. A Job is one run of the body, start to return. It can't pause or sleep in the middle. Its only wait point is the return.",
    why: 'The Task/Job split is the vocabulary every later frame depends on.',
    svg: () => {
      const T = TL({ x: 40, y: 300, w: 920, t0: 0, t1: 40, lanes: [['sensor', 'pa']], lh: 70, tick: 10, lw: 90 });
      return box(40, 80, 330, 160, 'pa', { fo: 0.08 }) + t(60, 112, 'Task', { s: 15, c: 'd', w: 700 }) + t(60, 144, 'sensor', { s: 24, w: 800, m: 1 }) +
        t(60, 176, 'priority 5', { s: 15, c: 'p' }) + t(60, 202, 'body: fn sensor(cx)', { s: 15, c: 'p', m: 1 }) +
        box(430, 100, 180, 110, 'd', { fo: 0.04, dash: 1 }) + t(520, 150, 'thread', { a: 'middle', s: 18, c: 'd' }) + t(520, 176, 'own stack, own loop', { a: 'middle', s: 12, c: 'd' }) + line(440, 205, 600, 105, 'r', { sw: 3 }) +
        frag(1, T.axis() + [0, 20].map(v => T.rel(0, v)).join('') + T.job(0, 0.5, 6, { l: 'Job' }) + T.job(0, 20.5, 26, { l: 'Job' }) +
          t(T.X(0.5), 296, 'first statement', { s: 12, c: 'd' }) + t(T.X(6), 296, '→ return', { s: 12, c: 'd' })) +
        frag(2, cap('one wait point: the return', 'a', 470));
    } });

  add({ s: 3, d: 25, ti: 'Where Releases come from', b: 'S3.2',
    tech: 'Two Timelines. Periodic: ↑ on a fixed grid; one Job runs long but the next ↑ still lands on its grid point ("no drift"). Sporadic: events at irregular times; MIT brackets; an event inside the window is held (dashed) until the window ends.',
    mo: ['Periodic: released by the clock at offset, offset + period, … — absolute instants.', 'A late Job doesn\'t move the next Release: no drift.', 'Sporadic: released by an event, never closer together than the MIT.', 'An event inside the MIT is deferred; the Kernel enforces the promise.'],
    vo: "Where do Releases come from? A periodic Task is released by the clock on a fixed grid. If one Job runs late, the next Release still lands on its grid point, so it never drifts. A sporadic Task is released by an event: a timer, a pin edge, a signal from another Task. Events can come at any time, so the declaration promises a minimum inter-arrival time, the MIT, and the Kernel enforces it.",
    why: 'Periodic vs sporadic sets up the two shapes of task in every declaration.',
    svg: () => {
      const P1 = TL({ x: 40, y: 80, w: 920, t0: 0, t1: 50, lanes: [['periodic', 'pa']], lh: 70, tick: 10, lw: 100 });
      const S1 = TL({ x: 40, y: 300, w: 920, t0: 0, t1: 50, lanes: [['sporadic', 'pc']], lh: 70, tick: 10, lw: 100 });
      return P1.axis() + [0, 10, 20, 30, 40, 50].map(v => P1.rel(0, v)).join('') + P1.job(0, 0.3, 3) +
        frag(1, P1.job(0, 10.3, 17, { c: 'a' }) + P1.job(0, 20.3, 23) + P1.job(0, 30.3, 33) + t(P1.X(20), 76, 'still on the grid', { a: 'middle', s: 12, c: 'a', w: 700 }) + t(P1.X(13.5), 76, 'late Job', { a: 'middle', s: 12, c: 'a' })) +
        frag(2, S1.axis() + [3, 21, 41].map(v => S1.rel(0, v, 'pc')).join('') + S1.job(0, 3.3, 5) + S1.job(0, 21.3, 23) + S1.job(0, 41.3, 43) +
          `<rect x="${S1.X(3)}" y="${S1.Y(0) + 2}" width="${S1.X(15) - S1.X(3)}" height="8" fill="${D.P.pc}" opacity=".35"/>` + t(S1.X(9), 296, 'MIT', { a: 'middle', s: 12, c: 'pc', w: 700 })) +
        frag(3, S1.rel(0, 11, 'r') + t(S1.X(11), 450, 'too soon: deferred to 15', { a: 'middle', s: 12, c: 'r' }) + S1.job(0, 15.3, 17, { dash: 1, fo: 0.35 }));
    } });

  add({ s: 3, d: 25, ti: 'Three more numbers', b: 'S3.3',
    tech: 'The canonical picture: period 10 ms, deadline 10 ms, a 3 ms Job in each window. Labels attach one at a time: the deadline ▼, a Budget Meter on a Job, a priority badge.',
    mo: ['Period 10 ms; a 3 ms Job in each window.', 'Deadline: at most the period, so one Job of a Task is in flight at a time.', 'Budget: the most one Job may run; at least its measured WCET.', 'Priority: 1 to 7, 7 most urgent, fixed at build time.'],
    vo: "Each Task carries three more numbers. A deadline: how long after its Release the Job must be finished, at most the period. A budget: the most execution time one Job may use. It has to cover the body's worst-case execution time, measured on the real hardware. And a priority, one to seven, fixed when you build.",
    why: 'These four numbers are exactly what a task line in a declaration holds.',
    svg: () => {
      const T = TL({ x: 40, y: 120, w: 920, t0: 0, t1: 30, lanes: [['tick', 'pa']], lh: 90, tick: 5, lw: 80 });
      return T.axis() + [0, 10, 20, 30].map(v => T.rel(0, v)).join('') + [0, 10, 20].map(v => T.job(0, v + 0.2, v + 3.2, { l: '3 ms' })).join('') +
        T.span(0, 10, 'period 10 ms') +
        frag(1, [10, 20, 30].map(v => T.dl(0, v)).join('') + t(T.X(10), 112, 'deadline', { a: 'middle', s: 13, c: 'a', w: 700 })) +
        frag(2, meter(T.X(10.2) + 6, 150, 0.55, { l: 'Budget' }) + t(500, 330, 'Budget ≥ WCET (worst-case execution time, measured on hardware)', { a: 'middle', s: 15, c: 'a' })) +
        frag(3, ladder(820, 380, { h: 18, w: 120, kernel: false, tasks: { 7: ['tick', 'pa'] } }).replace(/font-size="13"/g, 'font-size="11"') + t(630, 420, 'priority 1–7\n7 most urgent\nfixed at build time', { s: 14, c: 'p' }));
    } });

  /* ============ S4 · Scheduling, and the arithmetic of "on time" ============ */
  add({ s: 4, d: 35, ti: 'Preemption, done by the hardware', b: 'S4.1, S4.2',
    tech: 'Top: a two-lane Timeline: L runs, H is released, L\'s block splits (dashed bracket joins the halves). Caption with rate-monotonic. Bottom right: the Priority Ladder with the NVIC chip as referee and pending bulbs; the Kernel rung glows above 7.',
    mo: ['Always run the most urgent released Job; a more urgent arrival suspends the current one at once.', 'Rate-monotonic: shorter period, higher priority (Liu & Layland, 1973). Equal priorities: declared first goes first.', 'On a Cortex-M4 the NVIC does it: each Task owns an interrupt vector; releasing it lights the pending bit.', 'The Kernel\'s rung sits above 7: nothing a Task declares can mask it.'],
    vo: "The scheduling rule is one sentence: always run the most urgent released Job, and if a more urgent one arrives, suspend the current one at once. A good default is rate-monotonic: shorter period, higher priority. And on a Cortex-M4, the scheduler isn't a loop in software. The interrupt controller already knows how to run the most urgent thing first. IronOxide just gives every Task its own interrupt, with the kernel one level above them all.",
    why: 'The NVIC-as-scheduler idea is what makes the system small enough to prove.',
    svg: () => {
      const T = TL({ x: 40, y: 80, w: 540, t0: 0, t1: 12, lanes: [['H  7', 'pa'], ['L  2', 'pc']], lh: 56, tick: 2, lw: 70 });
      return T.axis() + T.rel(1, 0) + T.job(1, 0, 4) + T.rel(0, 4) + T.job(0, 4, 7) + T.job(1, 7, 10) + T.brk(1, 0, 10) +
        t(40, 270, 'run the most urgent released Job;\nsuspend the current one the moment a more urgent one arrives', { s: 14, c: 'p' }) +
        frag(1, t(40, 340, 'rate-monotonic: shorter period → higher priority', { s: 15, c: 'a', w: 700 }) + t(40, 364, 'equal priorities never preempt: the one declared first goes first', { s: 14, c: 'd' })) +
        frag(2, ladder(720, 110, { h: 40, w: 180, tasks: { 7: ['H', 'pa'], 2: ['L', 'pc'] }, pend: [7, 2] }) + chip(810, 470, 50, { l: 'NVIC' }) + arr(810, 440, 810, 404, 's') +
          t(610, 520, 'releasing a Task = lighting its interrupt\'s pending bit', { s: 13, c: 's' })) +
        frag(3, `<rect x="700" y="${ladder.y(110, 8, 40) - 16}" width="220" height="32" rx="6" fill="${D.P.ru}" fill-opacity=".18"/>` + t(920, ladder.y(110, 8, 40) - 24, 'never masked', { s: 13, c: 'ru', w: 700, a: 'end' }));
    } });

  add({ s: 4, d: 40, ti: 'Response-time analysis', b: 'S4.3',
    tech: 'The equation builds term by term with plain-English labels under each part. Then the A/B/C table. Then the Growing Window on B: window 0–3 opens, A\'s Job at 0 drops in, window widens to 4, nothing new lands, ✓ R_B = 4.',
    mo: ['R_i = C_i + Σ ⌈R_i / T_j⌉ · C_j over the Tasks above i.', 'Read: your own work, plus every higher Job that can land while you wait. Iterate until it stops changing.', 'Three Tasks: A (7, T 10, C 1), B (5, T 20, C 3), C (2, T 40, C 5). R_A = 1.', 'B\'s window: 3 → one A lands → 4 → nothing new → stable. R_B = 4 ✓.'],
    vo: "Here's the arithmetic that answers: will every deadline be met? A task's worst-case response time is its own work, plus every higher-priority Job that can land while it's still waiting. R appears on both sides, so you iterate until it stops changing. Take three tasks. A has nothing above it, so its response is one. B starts at three. In three milliseconds one A can land, so four. Still one A in four milliseconds, so B's response is four.",
    why: 'The Growing Window makes the fixed-point iteration visible instead of algebraic.',
    svg: () => {
      const T = TL({ x: 460, y: 250, w: 500, t0: 0, t1: 20, lanes: [['A', 'pa'], ['B', 'pc']], lh: 56, tick: 5, lw: 40 });
      return t(500, 60, 'R  =  C  +  Σ ⌈ R / T ⌉ · C', { a: 'middle', s: 30, m: 1, w: 700 }) +
        t(370, 86, 'own work', { a: 'middle', s: 12, c: 'a' }) + t(590, 86, 'higher Jobs that land while you wait', { a: 'middle', s: 12, c: 'a' }) +
        frag(1, t(500, 118, 'R is on both sides: start at C, repeat until it stops changing', { a: 'middle', s: 14, c: 'd' })) +
        frag(2, tbl(40, 180, [{ w: 70 }, { w: 80, a: 'middle' }, { w: 70, a: 'middle' }, { w: 70, a: 'middle' }, { w: 70, a: 'middle' }],
          [['Task', 'Priority', 'T', 'C', 'D'], ['pa|A', '7', '10', '1', '10'], ['pc|B', '5', '20', '3', '20'], ['pb|C', '2', '40', '5', '40']], { s: 15 }) +
          t(40, 330, 'R_A = 1', { s: 16, c: 'pa', m: 1, w: 700 })) +
        frag(3, T.axis() + T.rel(0, 0) + T.rel(0, 10) + T.rel(1, 0) + T.job(0, 0, 1) + T.job(1, 1, 4) + T.dl(1, 20) +
          T.win(1, 0, 4) + t(T.X(2), 242, '3 → 4 → 4', { a: 'middle', s: 14, c: 'a', w: 700 }) + t(40, 360, 'R_B: 3 → 3 + 1 = 4 → 4', { s: 16, c: 'pc', m: 1, w: 700 }) + check(275, 355));
    } });

  add({ s: 4, d: 30, ti: 'Pause and try: R for C', b: 'S4.4',
    tech: 'Pause frame. The table stays; C\'s row glows. The ring counts 4-3-2-1 through <gap 4>. Reveal: C\'s lane with A and B Jobs dropping into its window: 5 → 9 → 9. Then the two variations flash by as one-liners.',
    mo: ['"C has work 5, period 40. What\'s its worst-case response time?"', 'Pause: 4 s countdown.', 'Reveal: 5 → 5 + 1 + 3 = 9 → 9. R_C = 9, slack 31. All three ✓.', 'Variations: C = 12 → 17; B = 9 → C = 16. Same few lines of arithmetic.'],
    vo: "Your turn. C has five milliseconds of work and a period of forty. What's its worst-case response time? … Start at five. In five milliseconds, one A and one B can land: five plus one plus three is nine. In nine, still one of each. So nine, with thirty-one to spare. Three tasks or thirty, it's the same few lines of arithmetic.",
    why: 'Lets the viewer run the iteration once themselves before the real Analyzer appears.',
    svg: () => {
      const T = TL({ x: 400, y: 120, w: 560, t0: 0, t1: 40, lanes: [['A', 'pa'], ['B', 'pc'], ['C', 'pb']], lh: 52, tick: 10, lw: 40 });
      return tbl(40, 120, [{ w: 60 }, { w: 60, a: 'middle' }, { w: 60, a: 'middle' }, { w: 60, a: 'middle' }, { w: 60, a: 'middle' }],
        [['Task', 'P', 'T', 'C', 'D'], ['pa|A', '7', '10', '1', '10'], ['pc|B', '5', '20', '3', '20'], ['pb|C', '2', '40', '5', '40']], { s: 15 }) +
        box(36, 180, 304, 30, 'a', { fo: 0.08, op: 0.8 }) + t(40, 250, 'R_C = ?', { s: 22, c: 'pb', m: 1, w: 700 }) +
        pause(1, 'C has work 5, period 40. Its worst-case response time?') +
        frag(2, T.axis() + T.rel(0, 0) + T.rel(0, 10) + T.rel(0, 20) + T.rel(0, 30) + T.rel(1, 0) + T.rel(1, 20) + T.rel(2, 0) +
          T.job(0, 0, 1) + T.job(0, 10, 11) + T.job(1, 1, 4) + T.job(2, 4, 9) + T.win(2, 0, 9) + T.dl(2, 40) +
          t(40, 300, 'R_C: 5 → 5 + 1 + 3 = 9 → 9', { s: 16, c: 'pb', m: 1, w: 700 }) + check(330, 302) + t(40, 326, 'slack 31 · all three schedulable', { s: 14, c: 'g' })) +
        frag(3, t(40, 380, 'C = 12:  12 → 12 + 2 + 3 = 17 → 17  ✓', { s: 14, m: 1, c: 'p' }) + t(40, 404, 'B = 9:   R_B = 10; C: 5 → 15 → 16 → 16  ✓', { s: 14, m: 1, c: 'p' }) +
          t(40, 440, 'three Tasks or thirty: the same few lines', { s: 14, c: 'd' }));
    } });

  add({ s: 4, d: 30, ti: 'What the real Analyzer adds', b: 'S4.5',
    tech: 'The equation again; four chips attach to it with leader lines: B (blocking), J (jitter), O (Kernel overheads), overrun. Then a green caption: proven to compute the least fixed point; its verdict is an evidence item.',
    mo: ['The simple equation.', '+ B: blocking from shared data (next).', '+ J: release jitter, measured on the hardware · + O: the Kernel\'s own overheads.', '+ overrun: a lower-criticality Task may overrun before the Kernel stops it.', 'Proven to compute the least fixed point. Its verdict becomes evidence.'],
    vo: "The real Analyzer uses the same equation, with four additions. A blocking term from shared data, which is next. Release jitter, measured on the hardware. The kernel's own overheads. And room for a less trusted task to overrun before the kernel stops it. The Analyzer itself is proven to compute the right answer, and its verdict becomes one of the pieces of evidence.",
    why: 'Bridges the toy equation to the report the viewer will read in S14.',
    svg: () => t(500, 150, 'R  =  C  +  Σ ⌈ R / T ⌉ · C', { a: 'middle', s: 30, m: 1, w: 700 }) +
      frag(1, pill(110, 210, '+ B  blocking from shared data', 'ru', { s: 15 })) +
      frag(2, pill(400, 210, '+ J  release jitter (measured)', 'a', { s: 15 }) + pill(110, 260, '+ O  Kernel overheads', 'ru', { s: 15 })) +
      frag(3, pill(400, 260, '+ overrun before the Kernel stops it', 'r', { s: 15 })) +
      frag(4, box(200, 340, 600, 80, 'g', { fo: 0.08 }) + t(500, 372, 'proven to compute the least fixed point', { a: 'middle', s: 18, c: 'g', w: 700 }) + t(500, 400, 'its verdict is an evidence item of the verification job', { a: 'middle', s: 14, c: 'p' })) });

  G.SB_F = F;
  G.SB_H = { SECTIONS, hd, cap, path, tbl, pause, TK };
})(typeof window !== 'undefined' ? window : globalThis);
