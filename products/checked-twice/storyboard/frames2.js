/* Storyboard frames, S4–S7 (see frames.js for the format). */
(function (G) {
  const D = G.SB_DRAW;
  const { P, t, box, pill, arr, line, frag, stamp, check, cross, spark, rs, tty, TL, ladder, meter, memmap, mailbox, chip, panel,
    badge, badges, trust, mutant, bracket, ecard, rreport, bound } = D;
  const { hd, cap, path, tbl, pause, mini } = G.SB_H;
  const add = f => G.SB_F.push(f);

  /* ============ S4 · The Kernel's logic ============ */
  add({ s: 4, d: 30, ti: 'Nothing goes wrong in any function', b: 'S4.1',
    tech: 'The crate as a grid of 24 function tiles. Three waves pass over it: a teal dot in every tile (Verus), a periwinkle dot in every tile (Lean: each returns), a tangerine dashed dot in a subset (Kani). A legend line lands with each wave. Then the Evidence Card.',
    mo: ['crates/rsk-logic: the scheduling logic, no hardware, no assembly.', 'Verus: no overflow, no bad index, no panic, the invariant kept. 353 verified.', 'Lean, on the compiled code: each function returns.', 'Kani: 17 harnesses at the demo\'s sizes.', 'The card: no Kernel function overflows, indexes out of range or panics, and every one keeps the invariant.'],
    vo: "Start with the kernel's logic: the scheduling code, with no hardware and no assembly in it. It's the most thoroughly proved part. Verus checks every function for overflow, bad indexes and panics, and that each keeps the invariant: three hundred and fifty-three items. Lean proves, on the compiled code, that each function returns. And Kani runs seventeen harnesses at the demo's sizes.",
    why: 'Shows the full three-prover pattern once, so later sections can move faster.',
    svg: () => {
      const fns = ['select', 'start', 'lock', 'unlock', 'finish_top', 'make_pending', 'dispatch', 'timer_event', 'periodic_due', 'advance_periodic', 'intake', 'intake_decision',
        'charge', 'overrun', 'arm', 'disarm', 'fault', 'end_job', 'enter_safe_state', 'record_event', 'settle', 'recompute_ceiling', 'mask', 'try_unmask'];
      const kani = new Set([0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 12, 13, 17, 18, 19, 20, 23]);
      const xy = i => [40 + (i % 6) * 152, 70 + Math.floor(i / 6) * 50];
      const tiles = fns.map((f, i) => { const [x, y] = xy(i); return box(x, y, 142, 40, 'ru', { fo: 0.06, rx: 6 }) + t(x + 10, y + 31, f, { s: 11.5, m: 1, c: 'p' }); }).join('');
      const dots = (c, set, dash) => fns.map((f, i) => { if (set && !set.has(i)) return ''; const [x, y] = xy(i); const k = { ve: 0, ln: 1, ka: 2 }[c];
        return `<rect x="${x + 104 + k * 12}" y="${y + 4}" width="9" height="9" rx="2" fill="${P[c]}" fill-opacity="${dash ? 0.25 : 1}" stroke="${P[c]}"${dash ? ' stroke-dasharray="2 2"' : ''}/>`; }).join('');
      return t(40, 52, 'crates/rsk-logic', { s: 14, m: 1, c: 'd' }) + tiles +
        frag(1, dots('ve') + badge(40, 290, 'V') + t(110, 305, 'no overflow · no bad index · no panic · invariant kept — 353 verified', { s: 14, c: 'p' })) +
        frag(2, dots('ln') + badge(40, 322, 'L') + t(110, 337, 'every function returns, on the compiled code (Sched/Total*.lean)', { s: 14, c: 'p' })) +
        frag(3, dots('ka', kani, 1) + badge(40, 354, 'K') + t(110, 369, '17 harnesses, at the demo\'s sizes', { s: 14, c: 'p' })) +
        frag(4, ecard(150, 410, 700, 'No Kernel function overflows, indexes out of range or panics,\nand every one keeps the Kernel invariant.', 'VLK', { s: 15 }));
    } });

  add({ s: 4, d: 40, ti: 'The right Job runs', b: 'S4.2',
    tech: 'Left: the Priority Ladder (H on 6, M on 4, L on 2). Right: a three-lane Timeline. L runs and enters a Critical Section (rust outline); H is released and blocked once, until L leaves the section (the Ceiling Bar on the ladder); H runs; M, released meanwhile, runs next; L resumes last. Then five function pills with a teal and a periwinkle ✓ each, and three Evidence Cards.',
    mo: ['The ladder: L, M and H, and an empty Timeline.', 'L is released and runs; it enters a Critical Section.','H is released: blocked once, by one lower Critical Section, until L leaves it. The Ceiling Bar shows why.', 'H runs; M, released meanwhile, runs next; L resumes last. Preempted Jobs resume last in, first out.', 'select, start, lock, unlock, finish_top: each proved in Verus and again in Lean.', 'Three cards.'],
    vo: "Next, the scheduler. The task dispatched is always the one the selection function returns, and it's eligible to run. While L holds a resource, the ceiling is raised, so H, released now, waits: blocked once, by one lower critical section, and never more. Then H runs, M runs, and L resumes last: preempted jobs come back last in, first out. Each of these is a postcondition of a scheduler function in Verus, and proved again on the compiled functions in Lean.",
    why: 'The scheduler claims, in the same picture language as the system\'s own explainer.',
    svg: () => {
      const T = TL({ x: 380, y: 66, w: 590, t0: 0, t1: 12, lanes: [['H 6', 'pa'], ['M 4', 'pb'], ['L 2', 'pc']], lh: 44, tick: 2, lw: 56 });
      const lx = 90, ly = 76, lh = 24;
      const Ly = L => ladder.y(ly, L, lh);
      return ladder(lx, ly, { h: lh, w: 190, tasks: { 6: ['H', 'pa'], 4: ['M', 'pb'], 2: ['L', 'pc'] } }) + T.axis() +
        frag(1, T.rel(2, 0) + T.job(2, 0, 3, { cs: [1.5, 3] }) + t(T.X(2.25), T.Y(2) + 8, 'section', { a: 'middle', s: 11, c: 'ru' })) +
        frag(2, T.rel(0, 2) + T.brk(0, 2, 3, 'r') + t(T.X(2.5), T.Y(0) + 12, 'blocked once', { a: 'middle', s: 11, c: 'r', w: 700 }) +
          `<rect x="${lx - 6}" y="${Ly(6) - lh * 0.42}" width="202" height="${Ly(1) - Ly(6) + lh * 0.84}" rx="6" fill="${P.ru}" fill-opacity=".14" stroke="${P.ru}" stroke-width="2"/>` +
          line(lx - 14, Ly(6) - lh * 0.42, lx + 204, Ly(6) - lh * 0.42, 'ru', { sw: 4 }) + t(lx + 210, Ly(6) - lh * 0.42 + 5, 'ceiling', { s: 12, c: 'ru', w: 700 })) +
        frag(3, T.job(0, 3, 6) + T.rel(1, 4) + T.job(1, 6, 9) + T.job(2, 9, 11) + t(T.X(9), 254, 'preempted Jobs resume last in, first out', { a: 'middle', s: 13, c: 'p' })) +
        frag(4, ['select', 'start', 'lock', 'unlock', 'finish_top'].map((f, i) => pill(60 + i * 182, 282, f, 'ru', { s: 13, m: 1, w: 120 }) + check(196 + i * 182, 303, 've', 18) + check(214 + i * 182, 303, 'ln', 18)).join('')) +
        frag(5, ecard(30, 336, 300, 'The Task dispatched is the one\nselect returns, and it is eligible.', 'VL') +
          ecard(350, 336, 300, 'A preempted Job resumes\nlast in, first out.', 'VL') +
          ecard(670, 336, 300, 'Mutual exclusion; the ceiling protocol;\nat most one lower section blocks.', 'VL') + path('Sched/Select.lean · Sched/Blocking.lean', 30, 470));
    } });

  add({ s: 4, d: 30, ti: 'Over a whole run', b: 'S4.3',
    tech: 'A ribbon of five Kernel states, each with a small ceiling gauge: idle → lock A (4) → lock B (6) → unlock B (back to 4) → unlock A (back to 0). Arcs above join each lock to its unlock, and each restore lands exactly on the old level. Then the two routes, and two Evidence Cards.',
    mo: ['A run: lock A, lock B, unlock B, unlock A. The ceiling rises and falls.', 'Each unlock restores exactly the level its matching lock found.', 'Verus: lemmas over a ghost history of the run. Lean: induction over the run of the Kernel\'s functions.', 'Two cards: the ceiling is restored; no deadlock.'],
    vo: "A claim about one call isn't a claim about a run. So over a whole run: every unlock restores exactly the ceiling its matching lock found, and the system never deadlocks. Verus proves this with lemmas over a ghost history of the run; Lean proves it by induction over the run of the kernel's own functions. The only thing assumed is what the boot already checks.",
    why: 'Run-level properties, and why a ghost history or an induction is needed for them.',
    svg: () => {
      const S = [['idle', 0], ['lock A', 4], ['lock B', 6], ['unlock B', 4], ['unlock A', 0]];
      const sx = i => 60 + i * 182;
      const st = S.map(([op, c], i) => box(sx(i), 120, 140, 150, 'ru', { fo: 0.05 }) + t(sx(i) + 70, 146, op, { a: 'middle', s: 14, m: 1, c: 'p' }) +
        `<rect x="${sx(i) + 55}" y="160" width="30" height="96" rx="4" fill="#20242c" stroke="${P.k}"/>` +
        (c ? `<rect x="${sx(i) + 55}" y="${256 - c * 13.7}" width="30" height="${c * 13.7}" rx="4" fill="${P.ru}" fill-opacity=".7"/>` : '') +
        t(sx(i) + 100, 260 - c * 13.7, String(c), { s: 13, c: 'ru', w: 700 }) + (i < 4 ? arr(sx(i) + 144, 195, sx(i) + 178, 195, 'd', { h: 7 }) : '')).join('');
      const arc = (a, b, y, c) => `<path d="M${sx(a) + 70} 116 C${sx(a) + 70} ${y}, ${sx(b) + 70} ${y}, ${sx(b) + 70} 116" fill="none" stroke="${P[c]}" stroke-width="2.5"/>`;
      return st + frag(1, arc(1, 4, 50, 'g') + arc(2, 3, 80, 'g') + t(500, 66, 'each unlock restores exactly what its lock found', { a: 'middle', s: 14, c: 'g', w: 700 })) +
        frag(2, badge(60, 296, 'V') + t(126, 311, 'lemmas over a ghost history of the run', { s: 14, c: 'p' }) + badge(540, 296, 'L') + t(600, 311, 'induction over the Kernel\'s run', { s: 14, c: 'p' }) +
          path('Sched/Restore.lean · Sched/RestoreK.lean', 600, 336)) +
        frag(3, ecard(60, 370, 420, 'The System Ceiling is restored by the\nunlock that matches a lock.', 'VL') +
          ecard(520, 370, 420, 'No deadlock.', 'VL', { as: 'only what the boot\'s own validate checks' }));
    } });

  add({ s: 4, d: 30, ti: 'Pause: why prove it twice?', b: 'S4.4',
    tech: 'A question card. The 4-second ring and the amber cue. Then the answer: a small Ladder with the teal and periwinkle brackets flashing on their different shelves.',
    mo: ['The question: every Kernel function is proved to return. Why prove the same thing again in Lean?', 'Pause: the ring counts down from 4.', 'Answer: the two proofs read different text, checked by different kernels.'],
    vo: "A question to try. Every kernel function is already proved, by Verus, to return. Why prove the same thing again in Lean? … The two proofs read different text. Verus reads the source. Lean reads what the compiler made of it. A mistake would have to slip past both, and each is checked by a different kernel.",
    why: 'Pause-and-try beat on the idea that holds S1 together.',
    svg: () => box(120, 90, 760, 150, 'a', { fo: 0.06 }) + t(500, 150, 'Every Kernel function is proved to return.', { a: 'middle', s: 22, w: 700 }) +
      t(500, 192, 'Why prove the same thing again in Lean?', { a: 'middle', s: 22, w: 700, c: 'a' }) + pause(1) +
      frag(2, D.ladder5(170, 280, { w: 220, h: 38, ls: 12, lit: [1, 2] }) + bracket(400, 280, 1, 1, 've', 'Verus reads the source', { h: 38 }) + bracket(400, 280, 2, 2, 'ln', 'Lean reads what the compiler made', { h: 38 }) +
        t(660, 360, 'a mistake must slip past both,\neach checked by a different kernel', { s: 15, c: 'g', w: 700 })) });

  add({ s: 4, d: 25, ti: 'Boot validation, and the smoke test', b: 'S4.5',
    tech: 'Two small tiles: validate (accepted ⟹ well formed) and refinement (slots, Endpoint index state and the event log each behave as a map or a sequence). Then the first Rig Report: the self-test.',
    mo: ['A configuration the boot\'s validate accepts is well formed.', 'Slots, Endpoint index state and the event log each behave as their abstract map or sequence.', 'On the rig: the self-test. Boards found, the binary read back, the Kernel boots.'],
    vo: "Two smaller results. A configuration the boot's validation accepts is well formed. And the kernel's slot tables, channel indexes and event log each behave exactly like an abstract map or sequence. And the first touch of the rig: the self-test. It finds the boards, reads the flash back against the manifest, and sees the kernel boot and count pulses.",
    why: 'Closes S4 and shows the first Rig Report.',
    svg: () => ecard(40, 70, 440, 'A configuration validate accepts\nis well formed.', 'VL', { s: 15 }) + path('ok ==> self.wf() · Sched/Boot.lean', 40, 168) +
      frag(1, ecard(520, 70, 440, 'Slots, Endpoint index state and the event\nlog each behave as a map or a sequence.', 'V', { s: 15 }) + path('a view() for each, and postconditions against it', 520, 168)) +
      frag(2, rreport(160, 220, 680, 'cargo xtask hil · self-test', 'PASS', ['boards found by serial ......... 3, and the analyzer', 'flash read back ................ = Build_Manifest hash',
        'target prints ................. RSK-OK after 9.4 s', 'pulse Releases counted ......... 11'], { s: 14, date: '2026-11-16' })) });

  /* ============ S5 · Time ============ */
  add({ s: 5, d: 35, ti: 'Releases that do not drift', b: 'S5.1',
    tech: 'Two lanes: a ghost lane where each Release lands a little later than the last and the error grows; the real lane, where Releases sit exactly on O + kT. Right: a ring of eight timer slots and a sweep hand; armed and due slots fill green as it passes, unarmed ones stay grey. Then two Evidence Cards and a small "not claimed" note.',
    mo: ['Drift: each Release a little late, and the error adds up. The real Releases sit on offset + k·period.', 'A timer entry sweeps the slots: it serves only armed, due slots, and reaches every one.', 'Two cards.', 'Not claimed: that no slot is due when the entry returns.'],
    vo: "Time. A periodic task is released at its offset plus a whole number of periods, exactly, with no drift: errors never add up. And when the timer fires, the kernel's sweep visits every slot and serves only the ones that are armed and due. Verus states it in the timer function's postcondition; Lean proves the sweep reaches every slot on the compiled code. One thing is carefully not claimed: that nothing is due when the sweep ends. A handler may arm a slot the sweep has passed, and then the hardware simply fires again.",
    why: 'The time-base claims, including the precise edge of what is claimed.',
    svg: () => {
      const T = TL({ x: 40, y: 70, w: 600, t0: 0, t1: 60, lanes: [['drift', 'r'], ['O + kT', 'a']], lh: 50, tick: 10, lw: 80 });
      const drift = [5, 15.8, 26.6, 37.4, 48.2, 59].map(v => T.rel(0, v, 'r')).join('');
      const exact = [5, 15, 25, 35, 45, 55].map(v => T.rel(1, v)).join('');
      const slot = (k, c, fill) => { const a = -Math.PI / 2 + k * Math.PI / 4, x = 830 + Math.cos(a) * 78, y = 140 + Math.sin(a) * 78;
        return `<circle cx="${D.n1(x)}" cy="${D.n1(y)}" r="15" fill="${P[c]}" fill-opacity="${fill}" stroke="${P[c]}" stroke-width="2"/>`; };
      return `<g opacity=".55">${T.axis()}</g>` + drift + exact + t(T.X(50), 82, 'error accumulates', { a: 'middle', s: 12, c: 'r' }) +
        frag(1, [['g', 0.7], ['d', 0.1], ['a', 0.1], ['g', 0.7], ['d', 0.1], ['d', 0.1], ['g', 0.7], ['a', 0.1]].map(([c, f], k) => slot(k, c, f)).join('') +
          line(830, 140, 830 + 60, 140 - 34, 'i', { sw: 3 }) + `<circle cx="830" cy="140" r="5" fill="${P.i}"/>` +
          t(830, 250, 'green: armed, due, served · amber: armed · grey: unarmed', { a: 'middle', s: 11, c: 'd' })) +
        frag(2, ecard(40, 290, 440, 'A periodic Task is released at\noffset + k·period, with no drift.', 'VL', { s: 14 }) +
          ecard(520, 290, 440, 'A timer entry serves only armed, due slots,\nand its sweep reaches every slot.', 'VL', { s: 14 }) +
          path('periodic_release_served · Sched/Timer.lean · Sched/TimerAll.lean', 40, 400)) +
        frag(3, D.note(40, 430, 920, 64, 'not claimed: that no slot is due when the entry returns. A handler may arm one the sweep has passed;\nthe compare then pends the time base again at once.', 'd', { s: 13 }));
    } });

  add({ s: 5, d: 25, ti: 'A 64-bit clock from a 32-bit counter', b: 'S5.2',
    tech: 'Two odometers: the 32-bit counter rolls from FFFF FFFE over to 0000 0001; the 64-bit instant above it counts on smoothly. Then the Evidence Card with its assumption, and a chip saying the assumption is itself proved.',
    mo: ['The hardware counter wraps at 32 bits; the Kernel\'s instant does not.', 'The card: the 64-bit instant is the true tick count across every wrap. Assumes: readings less than one period apart.', 'That assumption is itself proved: a compare is always armed within 2,000,000 ticks.'],
    vo: "The hardware counter is thirty-two bits wide, and it wraps. The kernel keeps a sixty-four-bit instant that is the true count of ticks across every wrap, proved in Verus and in Lean, assuming two readings are never a whole counter period apart. And that assumption is proved as well: after every entry, the kernel has a housekeeping compare armed within two million ticks.",
    why: 'A small proof with an explicit, and then discharged, assumption.',
    svg: () => {
      const odo = (x, y, digits, c, lab) => t(x - 16, y + 30, lab, { a: 'end', s: 14, c: 'd' }) + [...digits].map((d, i) => d === ' ' ? '' :
        box(x + i * 30, y, 26, 40, c, { fo: 0.1, rx: 4 }) + t(x + i * 30 + 13, y + 28, d, { a: 'middle', s: 20, m: 1, c, w: 700 })).join('');
      return odo(330, 80, '0000 0000 FFFF FFFE', 'g', '64-bit instant') + odo(630, 150, 'FFFF FFFE', 's', '32-bit counter') +
        frag(1, arr(500, 210, 500, 236, 'd') + odo(330, 240, '0000 0001 0000 0001', 'g', '') + odo(630, 300, '0000 0001', 's', '') + t(615, 326, 'wrapped', { a: 'end', s: 13, c: 's' }) +
          ecard(150, 370, 700, 'The 64-bit instant is the true tick count across every wrap.', 'VL', { s: 15, as: 'two readings less than one counter period apart' })) +
        frag(2, pill(250, 486, 'proved too: a housekeeping compare is armed within 2,000,000 ticks', 'g', { s: 13 })) + path('ArchState::extend · Hw/TimeBaseProofs.lean', 28, 548);
    } });

  add({ s: 5, d: 30, ti: 'Sporadic arrivals cannot flood', b: 'S5.3',
    tech: 'A storm of interrupt edges on one lane, faster than the MIT. Then grey MIT windows close after each accepted edge (amber ↑); the edges inside them are grey with small ✗. Then the Evidence Card.',
    mo: ['An interrupt line, storming: an edge every 3 ms.', 'The first edge is accepted; the line is masked for one MIT (15 ms); edges inside bounce off.', 'The card: accepted only with none held and one MIT since the last; masked for one MIT; the count bounded.'],
    vo: "Sporadic tasks are released by events, and events can come in storms. The kernel accepts a release only when none is held and a whole minimum inter-arrival time has passed since the last. It masks the interrupt line for that long, so edges inside the window bounce off. And the number of intakes is bounded. That's a clause of the kernel invariant in Verus, and a theorem on the compiled code in Lean.",
    why: 'The intake rule, which the stress test later hammers.',
    svg: () => {
      const T = TL({ x: 40, y: 90, w: 900, t0: 0, t1: 60, lanes: [['pulse', 'pc']], lh: 70, tick: 15, lw: 70 });
      const edges = []; for (let v = 2; v < 60; v += 3) edges.push(v);
      const acc = [2, 17, 32, 47];
      return T.axis() + edges.map(v => line(T.X(v), T.Y(0) + 20, T.X(v), T.Y(0) + 58, 'd', { sw: 2 })).join('') + t(T.X(30), 82, 'edges every 3 ms', { a: 'middle', s: 13, c: 'd' }) +
        frag(1, acc.map(v => T.win(0, v, Math.min(60, v + 15), 's', 0.18) + T.rel(0, v)).join('') + edges.filter(v => !acc.includes(v)).map(v => cross(T.X(v), T.Y(0) + 18, 'r', 11)).join('') +
          T.span(2, 17, 'one MIT: 15 ms, line masked', 's')) +
        frag(2, ecard(100, 300, 800, 'A Release is accepted only when none is held and one MIT has passed;\nthe interrupt source is masked for one MIT; the number of intakes is bounded.', 'VL', { s: 15 }) +
          path('intakes_linked (a clause of inv) · Sched/Intakes.lean · Sched/MaskFrame.lean', 100, 410));
    } });

  add({ s: 5, d: 35, ti: 'Budgets and deadlines', b: 'S5.4',
    tech: 'A two-lane Timeline (H, L). L\'s Budget Meter is drawn three times under the moments it matters: draining while L runs, frozen while H runs, empty with one OVERRUN stamp. Then two Evidence Cards; the first carries an assumption (the cycle-counter read).',
    mo: ['L runs and its Budget drains; H preempts, and L\'s meter freezes.', 'L resumes, the Budget hits zero: one OVERRUN, reported once.', 'Two cards: Budget accounting; deadline slots.'],
    vo: "Budgets. Time is charged only to the job that's actually executing, so a preempted job's meter freezes. When it hits zero, the overrun is detected and reported once per job, not over and over. And an armed deadline slot always belongs to a task with a release pending or a job in progress. One thing is trusted here: the single read of the cycle counter.",
    why: 'The Budget claims, and the first trusted item on a card.',
    svg: () => {
      const T = TL({ x: 40, y: 64, w: 600, t0: 0, t1: 12, lanes: [['H', 'pa'], ['L', 'pc']], lh: 46, tick: 2, lw: 40 });
      return T.axis() + T.rel(1, 0) + T.job(1, 0, 4) + T.rel(0, 4) + T.job(0, 4, 7) +
        D.meter(700, 80, 0.55, { w: 60, h: 22, l: 'L running: drains' }) + D.meter(700, 130, 0.55, { w: 60, h: 22, c: 's', l: 'H running: frozen' }) +
        frag(1, T.job(1, 7, 10, { c: 'r', fo: 0.3 }) + D.meter(700, 180, 0, { w: 60, h: 22, l: 'zero', lc: 'r' }) + stamp(860, 196, 'OVERRUN ×1', 'r', { s: 15 })) +
        frag(2, ecard(40, 260, 440, 'Time is charged only to the executing Job;\nan overrun is detected and reported once\nper Job; an armed Budget slot is the top Job\'s.', 'VL', { s: 14, as: 'the cycle-counter read' }) +
          ecard(520, 260, 440, 'An armed deadline slot belongs to a Task\nwith a Release pending or a Job in progress.', 'VL', { s: 14 }) +
          path('Sched/Overrun.lean · Sched/Slots.lean · Sched/Deadline.lean', 40, 420));
    } });

  add({ s: 5, d: 45, ti: 'On the rig: release timing', b: 'S5.5',
    tech: 'A Rig Report spanning the frame, with two columns (short: 180 s; hour: 3,660 s), both PASS. Rows fill in. Then bound bars for the hour run\'s release lag and hold. Last, the "13 wraps" cell lights up, tying back to the 64-bit clock.',
    mo: ['--release-timing: stimulus pulsing throughout, SPIM0 chaining EasyDMA transfers. Both runs PASS.', 'Releases all at O + kT; release lag and the hold against their bounds.', 'Every pulse answered; pulse to response; counter wraps; compares left to the hardware.', 'The hour run\'s lag and hold as bars against their bounds.', '13 wraps: where the clock proof meets the real clock.'],
    vo: "On the rig, the release-timing test runs for three minutes, or for an hour, with the stimulus pulsing and DMA transfers loading the bus. In the hour run: eight hundred and twenty-three thousand periodic releases, every one at its nominal instant. The largest release lag was under a hundred and forty microseconds, against a bound of about a hundred and ninety-five. The longest a kernel interrupt had to wait: a hundred and nine. Every one of two hundred thousand pulses answered. And thirteen counter wraps, handled: the proof said the clock is right across every wrap; the hour run is where wraps actually happen.",
    why: 'The first big rig result, beside the proofs it supports.',
    svg: () => rreport(30, 54, 940, 'cargo xtask hil --release-timing', null, [], { date: '2026-12-04', h: 340 }) + stamp(540, 80, 'PASS · PASS', 'g', { s: 14 }) +
      tbl(48, 106, [{ w: 400 }, { w: 250, m: 1, s: 13 }, { w: 250, m: 1, s: 13 }], [
        ['', 'short · 180 s', 'hour · 3,660 s'],
        ['periodic Releases, all at O + kT', '40,487', '823,330'],
        ['largest release lag (bound 12,500 cycles)', '7,986 · 124.8 µs', '8,866 · 138.5 µs'],
        ['hold: longest a Kernel interrupt waited (bound 11,000)', '6,821 · 106.6 µs', '6,980 · 109.1 µs'],
        ['stimulus pulses answered', '9,999 / 9,999', '203,333 / 203,333'],
        ['pulse to response, median', '2,380 µs', '2,450 µs'],
        ['counter wraps handled', '0', 'a|13'],
        ['compares left to hardware · closest', '237,527 · 2 ticks', '4,835,881 · 1 tick']], { s: 13.5, rh: 34, f: [0, 1, 1, 1, 2, 2, 2, 2] }) +
      frag(3, bound(120, 430, 520, 8866, 12500, { l: 'hour: largest release lag', v: '8,866', b: '12,500 cycles' }) + bound(120, 494, 520, 6980, 11000, { l: 'hour: hold', v: '6,980', b: '11,000 cycles' })) +
      frag(4, `<rect x="690" y="290" width="56" height="28" rx="6" fill="none" stroke="${P.a}" stroke-width="2.5"/>` + t(830, 452, '13 wraps:\nthe clock proof,\nmet in practice', { s: 14, c: 'a', w: 700 })) });

  add({ s: 5, d: 20, ti: 'The pulse that was missed', b: 'S5.5',
    tech: 'A side card: the first hour run (2026-11-01), FAIL. A trace with one stimulus pulse and no response under it, at 587.879 s. Every Kernel-side check green. Then: analysed, the Kernel changed, passed since. The card keeps a red dot: an open observation.',
    mo: ['The first hour run, 2026-11-01: one pulse of 203,333 not answered, 587.879 s in. Every Kernel-side check passed.', 'Analysed; the Kernel changed; the run has passed since. The pulse stays recorded as an open observation.'],
    vo: "That run wasn't always green. The first hour run, in November, failed one step: one pulse in two hundred thousand went unanswered, nine minutes and forty-eight seconds in, while every kernel-side check passed. It was analysed, the kernel changed, and the run has passed since. But that one pulse stays on the record as an open observation.",
    why: 'Shows a failure honestly, as the records do.',
    svg: () => {
      const tr = `<path d="M80 150 h60 v-24 h8 v24 h120 v-24 h8 v24 h120 v-24 h8 v24 h120 v-24 h8 v24 h120 v-24 h8 v24 h120" fill="none" stroke="${P.a}" stroke-width="2"/>` +
        `<path d="M80 220 h80 v-24 h40 v24 h88 v-24 h40 v24 h88 v-24 h0 v0 h40 v0 h88 v-24 h40 v24 h88 v-24 h40 v24 h40" fill="none" stroke="${P.pa}" stroke-width="2"/>`;
      return rreport(40, 50, 920, 'hour run 1 · 2026-11-01', 'FAIL', [], { rib: false, h: 210 }) +
        t(60, 154, 'D6', { s: 12, m: 1, c: 'a' }) + t(60, 224, 'D0', { s: 12, m: 1, c: 'pa' }) + tr +
        `<rect x="516" y="182" width="50" height="48" rx="6" fill="none" stroke="${P.r}" stroke-width="2.5" stroke-dasharray="5 4"/>` + t(541, 250, '587.879 s: no answer', { a: 'middle', s: 13, c: 'r', w: 700 }) +
        t(60, 296, '1 of 203,333 pulses not answered', { s: 18, c: 'r', w: 700 }) + t(60, 324, 'every Kernel-side check: pass', { s: 15, c: 'g' }) +
        frag(1, D.note(60, 360, 880, 90, 'analysed · the Kernel changed · the run has passed since\nthat one pulse stays recorded as an open observation', 'r', { s: 15 }) + `<circle cx="920" cy="380" r="9" fill="${P.r}"/>`);
    } });

  /* ============ S6 · Faults and the safe state ============ */
  add({ s: 6, d: 40, ti: 'Containment', b: 'S6.1',
    tech: 'Three Partition columns (sky, rose, sand), each with Job blocks, flags, a Budget Meter and timer slots. A fault zaps sand. The Health Monitor (copper) writes the event into a log strip first (✓ "recorded first"), then applies the response: sand\'s Jobs end and its flags reset. Sky and rose get a green outline and an "=" sign.',
    mo: ['Three Partitions, each with Jobs, flags, a Budget account and timer slots.', 'A fault in part1.', 'The Health Monitor records the event first.', 'Then the response: only part1\'s Tasks change. part0 and part2 are exactly as they were.', 'The card.'],
    vo: "Faults. When something goes wrong in one partition, the health monitor records the event first, and then applies that partition's response. A response other than the safe state changes only its own partition's tasks. Every other partition's jobs, flags, budget accounts and timer slots are exactly as they were. That's proved in Verus of the functions, and in Lean for every state a run can reach.",
    why: 'Containment: the claim that makes mixed criticality possible.',
    svg: () => {
      const col = (x, c, name, faulty) => box(x, 64, 250, 230, c, { fo: 0.05 }) + t(x + 16, 90, name, { s: 16, m: 1, c, w: 700 }) +
        [0, 1].map(k => box(x + 16, 104 + k * 34, 140, 24, c, { fo: 0.5, rx: 4 })).join('') + t(x + 170, 121, 'Jobs', { s: 12, c: 'd' }) +
        [0, 1, 2].map(k => `<rect x="${x + 16 + k * 26}" y="182" width="18" height="18" rx="3" fill="${P[c]}" fill-opacity="${k === 1 ? 0.8 : 0.2}" stroke="${P[c]}"/>`).join('') + t(x + 100, 196, 'flags', { s: 12, c: 'd' }) +
        D.meter(x + 16, 214, 0.6, { w: 50, h: 16 }) + t(x + 80, 227, 'Budget', { s: 12, c: 'd' }) +
        [0, 1, 2, 3].map(k => `<circle cx="${x + 26 + k * 24}" cy="262" r="8" fill="none" stroke="${P.a}" stroke-width="2"/>`).join('') + t(x + 130, 266, 'timer slots', { s: 12, c: 'd' });
      return col(40, 'pa', 'part0') + col(330, 'pb', 'part2') + col(620, 'pc', 'part1') +
        frag(1, D.spark(740, 116, 'r', 26) + t(800, 96, 'fault', { s: 15, c: 'r', w: 700 })) +
        frag(2, box(160, 316, 680, 40, 'ru', { fo: 0.1 }) + t(176, 341, 'Health Monitor · log:', { s: 14, c: 'ru', w: 700 }) + pill(350, 321, 'EV_MEMMANAGE · part1', 'ru', { s: 12, h: 30, m: 1 }) + check(560, 344, 'g', 20) + t(582, 342, 'recorded first', { s: 14, c: 'g' })) +
        frag(3, `<rect x="620" y="64" width="250" height="230" rx="10" fill="#111318" opacity=".55"/>` + t(745, 284, 'Jobs ended · flags reset', { a: 'middle', s: 13, c: 'pc', w: 700 }) +
          [40, 330].map(x => `<rect x="${x - 4}" y="60" width="258" height="238" rx="12" fill="none" stroke="${P.g}" stroke-width="3"/>` + t(x + 230, 92, '=', { a: 'middle', s: 26, c: 'g', w: 800 })).join('')) +
        frag(4, ecard(60, 380, 880, 'The event is recorded first; a response other than the safe state changes only its own Partition\'s Tasks.\nOther Partitions\' Jobs, flags, Budget accounts and timer slots are as they were.', 'VL', { s: 14 }) +
          path('response_applied · violation_applied · Sched/Contain*.lean (every state a run reaches)', 60, 490));
    } });

  add({ s: 6, d: 35, ti: 'The safe state is really safe', b: 'S6.2',
    tech: 'The frame desaturates inside a copper border: the safe state. A deadline event and a Budget event bounce off; a Release looks for a slot and finds none. Two mutants crawl into serve_slot and are killed. The Evidence Card. Last, the last-resort funnel: any Kernel state in, the safe state out.',
    mo: ['The safe state.', 'A deadline event and a Budget event arrive: no effect. A Release finds nothing to start.', 'Two mutants planted in serve_slot: both killed.', 'The card, carried by the invariant clause from earlier.', 'Handlers of last resort: from any Kernel state, even a garbled log index, they end in the safe state.'],
    vo: "The safe state is where the system goes when a fault escalates, and it's proved to be safe. Nothing is pending or deferred in it. A deadline or budget event that arrives there has no effect, and an entry that starts in it changes nothing. Two planted bugs that break this are caught. And the handlers of last resort, the code that runs when something is badly wrong, are proved to reach the safe state from any kernel state at all.",
    why: 'A recent, mutation-tested guarantee, and the last-resort path.',
    svg: () => `<rect x="30" y="54" width="600" height="250" rx="12" fill="#1a1c20" stroke="${P.ru}" stroke-width="3"/>` + t(50, 84, 'safe state', { s: 18, c: 'ru', w: 800 }) +
      frag(1, pill(60, 110, 'deadline event', 'a', { s: 13 }) + arr(200, 125, 270, 125, 'a') + `<path d="M276 112 v26" stroke="${P.d}" stroke-width="4"/>` + t(290, 130, 'no effect', { s: 14, c: 'd' }) +
        pill(60, 160, 'Budget event', 'a', { s: 13 }) + arr(190, 175, 270, 175, 'a') + `<path d="M276 162 v26" stroke="${P.d}" stroke-width="4"/>` + t(290, 180, 'no effect', { s: 14, c: 'd' }) +
        pill(60, 210, 'Release', 'a', { s: 13 }) + arr(150, 225, 270, 225, 'a', { dash: 1 }) + t(290, 230, 'nothing pending or deferred', { s: 14, c: 'd' })) +
      frag(2, rs(660, 70, ['fn serve_slot(…) {', '    …', '}'], { s: 13, w: 300, title: 'serve_slot' }) + mutant(900, 100) + mutant(930, 120) + cross(700, 190, 'r', 22) + cross(730, 190, 'r', 22) + t(752, 190, '2 mutants killed', { s: 14, c: 'r', w: 700 })) +
      frag(3, ecard(30, 318, 600, 'In the safe state no Release is pending or deferred; a deadline or\nBudget event served in it takes no effect; an entry that starts in it\nchanges nothing.', 'VM', { s: 14 }) + path('&&& (self.safe_state ==> self.no_release())', 30, 448)) +
      frag(4, `<path d="M680 250 h260 l-90 100 v60 h-80 v-60 z" fill="${P.ru}" fill-opacity=".12" stroke="${P.ru}" stroke-width="2"/>` + t(810, 274, 'any Kernel state', { a: 'middle', s: 13, c: 'p' }) +
        t(810, 296, 'even a garbled log index', { a: 'middle', s: 12, c: 'd' }) + t(810, 400, 'safe state', { a: 'middle', s: 14, c: 'ru', w: 700 }) + badges(724, 430, 'LK') + path('Sched/LastResort.lean', 690, 476)) });

  add({ s: 6, d: 30, ti: 'On the rig: corrupted boots', b: 'S6.3',
    tech: 'A Rig Report with the judge\'s rule on top, then case rows flipping one by one: each corruption and the single boot-check bit it must set. The unmutated build last, to RSK-OK.',
    mo: ['--boot-checks: for each case, the rig writes a mutation number and resets; the boot corrupts one thing before its checks. The judge requires: safe state, exactly one boot-check bit, no Task released.', 'Cases 1 to 4.', 'Cases 11 and 12, added on the last day.', 'And the unmutated build runs to RSK-OK.'],
    vo: "The boot checks are tested by breaking the boot on purpose. For each case, the rig writes a mutation number over the probe and resets, and the boot corrupts one thing before its checks run. The judge requires the safe state, exactly the one matching check bit, and no task released. A wrong chip ID, wrong priority bits, the wrong clock source, a changed priority grouping. Lazy floating-point stacking switched on. The main stack overflowing below RAM. And the untouched build has to boot normally.",
    why: 'The boot checks, tested by corrupting the boot.',
    svg: () => rreport(40, 54, 920, 'cargo xtask hil --boot-checks', 'PASS', [
      'judge: safe state · exactly one boot-check bit · no Task released',
      '+1case 1   a recorded CPUID that differs ............... bit 8',
      '+1case 2   priority bits: 8 recorded, 3 implemented ..... bit 4',
      '+1case 3   the wrong clock source ...................... bit 10',
      '+1case 4   PRIGROUP changed ............................ bit 9',
      '+2case 11  lazy FP stacking switched on ................ bit 17 alone',
      '+2case 12  main stack overflows below RAM .............. HardFault from a BusFault',
      '+3g|unmutated build ...................................... RSK-OK'], { s: 14, date: '2026-12-04' }) +
      t(40, 420, 'not shown on the rig: the lockup reset after case 12 (the chip gives none with a probe attached)', { s: 13, c: 'd' }) });

  add({ s: 6, d: 30, ti: 'On the rig: injected faults', b: 'S6.4',
    tech: 'Left: a Rig Report listing the injected faults in order, ending "45 events in the expected order". Right: part0\'s counters ticking on, untouched, until the safe state at 1.9 s. Below: a small finding card about the stacking fault reproduced with two witness builds and then fixed.',
    mo: ['--response: Tasks inject each kind of fault at a fixed instant. 45 events in the expected order, each with the declared response.', 'part0, which injects nothing, keeps running: control 190 Jobs, echo 63, sensor 90, until the safe state at 1.9 s.', 'A finding along the way: a stacking fault left pending behind an entry that ended a Job. Reproduced on the rig, then fixed.'],
    vo: "Fault responses are tested by injecting faults. Tasks overrun under each kind of response, touch memory they shouldn't, overrun inside a critical section, restart, stop, and finally enter the safe state. Forty-five events, recorded in the expected order. Meanwhile the partition that injects nothing just keeps running: a hundred and ninety control jobs, exactly as expected. Along the way, this test helped pin down a real bug: a stacking fault left pending behind an entry that ended a job. Two witness builds reproduced it on the rig, and then it was fixed.",
    why: 'Containment, tested end to end on the chip.',
    svg: () => rreport(30, 54, 560, 'cargo xtask hil --response', 'PASS', ['overruns under each Overrun_Response', 'a memory fault', 'an overrun inside a Critical Section', 'a restart · a stop', 'the safe state', 'g|45 events, in the expected order'], { s: 14, date: '2026-11-29' }) +
      frag(1, box(620, 54, 350, 230, 'pa', { fo: 0.06 }) + t(640, 84, 'part0 · injects nothing', { s: 15, c: 'pa', w: 700 }) +
        [['control', '190 Jobs (189–190 expected)'], ['echo', '63'], ['sensor', '90']].map(([n, v], i) => t(640, 124 + i * 36, n, { s: 15, m: 1, c: 'pa' }) + t(740, 124 + i * 36, v, { s: 15, c: 'i', w: 700 })).join('') +
        t(640, 250, 'until the safe state at 1.9 s', { s: 13, c: 'd' })) +
      frag(2, D.note(30, 330, 940, 110, 'finding: a stacking fault left pending behind an entry that ended a Job\nwitness builds --stack-probe intake | spin reproduced it: safe state 0.86 ms after an intake\'s stack violation\nthen fixed; the witnesses are not part of the suite', 'r', { s: 14 })) });

  /* ============ S7 · Walls in memory ============ */
  add({ s: 7, d: 40, ti: 'What the MPU views guarantee', b: 'S7.1',
    tech: 'Left: a Memory Map (Kernel RAM copper; part0, part1, part2 RAM; peripheral windows; a read-only window). Each Partition\'s view highlights in turn as a stencil; hatched "no write" bands under each stack. Right: Kani\'s beat — the 32-bit RASR word as 32 cells flipping through symbolic values, then settling into fields with a ✓. Then the Evidence Card with its assumption.',
    mo: ['The memory map.', 'Each Partition\'s view: never a writable byte shared, never a byte of the Kernel\'s; nothing writable below a stack.', 'Kani: the RBAR and RASR words encode the view, bit for bit.', 'The card. Assumes: the MPU decides as the hardware model says.'],
    vo: "Memory. Each partition runs inside a view the memory protection unit enforces. Verus proves, from the layout's well-formedness, that views share nothing writable, that no view grants kernel memory or a kernel peripheral, that a read-only window isn't writable, and that nothing below a partition's stack is writable, so a stack overflow faults instead of corrupting something. Kani then checks, bit for bit, that the two hardware words programming each region encode exactly that view.",
    why: 'Spatial isolation, from the layout proof down to the register bits.',
    svg: () => {
      const rooms = [{ l: 'Kernel RAM', h: 50, c: 'ru' }, { l: 'part0 RAM', h: 62, c: 'pa', stack: 1 }, { l: 'part1 RAM', h: 50, c: 'pc', stack: 1 }, { l: 'part2 RAM', h: 50, c: 'pb', stack: 1 }, { gap: 18 }, { l: 'Kernel peripherals', h: 40, c: 'ru' }, { l: 'part0 window', h: 36, c: 'pa' }, { l: 'read-only window', h: 36, c: 's' }];
      const ys = memmap.ys(64, rooms);
      const hatch = i => `<rect x="44" y="${ys[i] + rooms[i].h - 2}" width="192" height="8" fill="none" stroke="${P.r}" stroke-width="1.5" stroke-dasharray="3 3"/>`;
      return memmap(40, 64, rooms, { w: 200 }) +
        frag(1, `<rect x="34" y="${ys[1] - 4}" width="212" height="70" rx="6" fill="none" stroke="${P.pa}" stroke-width="3.5"/>` + `<rect x="34" y="${ys[6] - 4}" width="212" height="44" rx="6" fill="none" stroke="${P.pa}" stroke-width="3.5"/>` +
          hatch(1) + hatch(2) + hatch(3) + t(256, ys[1] + 30, 'part0\'s view', { s: 13, c: 'pa', w: 700 }) + t(256, ys[0] + 30, 'never in a view', { s: 13, c: 'ru' }) + t(256, ys[2] + 46, '- - no write below a stack', { s: 12, c: 'r' })) +
        frag(2, t(470, 84, 'RASR', { s: 15, m: 1, c: 'ka', w: 700 }) + Array.from({ length: 32 }, (_, i) => `<rect x="${470 + i * 15}" y="94" width="13" height="26" rx="2" fill="${P.ka}" fill-opacity="${[0.15, 0.6][(i * 7) % 3 === 0 ? 1 : 0]}" stroke="${P.ka}" stroke-width="1"/>`).join('') +
          [['XN', 470, 2], ['AP', 545, 3], ['TEX S C B', 620, 6], ['SRD', 740, 8], ['SIZE', 875, 5]].map(([l, x, n]) => line(x, 128, x + n * 15 - 2, 128, 'ka', { sw: 2 }) + t(x, 146, l, { s: 11, c: 'ka' })).join('') +
          check(960, 116, 'g', 24) + t(470, 180, 'every bit of RBAR and RASR encodes the view', { s: 14, c: 'p' }) + badge(470, 194, 'K')) +
        frag(3, ecard(400, 250, 570, 'Partition views share nothing writable; no view grants Kernel\nmemory or a Kernel peripheral; a read-only window is not\nwritable; nothing below a stack is writable, so an overflow faults.', 'VK', { s: 14, as: 'the MPU decides as the hardware model says (tested on the rig)' }) +
          path('lemma_below_stack_faults · PartitionLayout::wf', 400, 410));
    } });

  add({ s: 7, d: 35, ti: 'Buffers, EasyDMA, and Kernel RAM', b: 'S7.2',
    tech: 'A Partition asks for an EasyDMA transfer; the Kernel\'s dma_permitted check passes its own buffer (✓) and refuses another Partition\'s (✗). Then three Evidence Cards stack: the buffer check, the write service, and Kernel RAM kept between entries.',
    mo: ['An EasyDMA request: the Kernel checks the buffer. Its own permitted buffer ✓, another Partition\'s ✗.', 'Cards: requests granted only for the owner\'s permitted buffer; the write service touches only the caller\'s own peripheral.', 'Card: a Job that writes only what its view grants leaves Kernel RAM as it was, so a stored message is the one a later receive copies out.'],
    vo: "Peripherals with their own DMA can write memory behind the MPU's back, so the kernel checks every transfer. A request is granted only for the owner's permitted buffer, proved in Verus and checked bit for bit by Kani. The DMA write service reaches only the caller's own peripheral, and never a pointer or count register; four planted bugs in it are caught. And a job that writes only what its view grants leaves kernel RAM untouched, so a message stored in a kernel mailbox is the one a later receive copies out.",
    why: 'The memory claims that the MPU alone cannot make.',
    svg: () => box(40, 70, 150, 50, 'pb', { l: 'part2 · sampler', ls: 13, lm: 1 }) + arr(192, 95, 260, 95, 'd') + box(262, 66, 180, 58, 'ru', { l: 'dma_permitted', ls: 14, lm: 1 }) +
      arr(444, 84, 520, 70, 'g') + pill(526, 56, 'own permitted buffer', 'pb', { s: 13 }) + check(730, 76, 'g', 22) +
      arr(444, 106, 520, 120, 'r') + pill(526, 106, 'part0\'s RAM', 'pa', { s: 13 }) + cross(660, 126, 'r', 22) +
      frag(1, ecard(40, 170, 440, 'An EasyDMA request is granted only\nfor the owner\'s permitted buffer.', 'VK', { s: 14 }) +
        ecard(520, 170, 440, 'The write service reaches only the caller\'s\nown peripheral: never a pointer, count or\nlist register.', 'VM', { s: 14 })) +
      frag(2, ecard(40, 310, 920, 'A Job that writes only what its view grants leaves Kernel RAM as it was,\nso a stored message is the one a later receive copies out.', 'VXL', { s: 14 }) +
        path('lemma_kernel_ram_kept_between_entries · storage_in_kernel_ram_ok (each binary) · Sched/StorageJoin.lean', 40, 420)) });

  add({ s: 7, d: 45, ti: 'On the rig: the access matrix', b: 'S7.3',
    tech: 'A Rig Report: a walker per Partition steps through a grid of forbidden addresses; every attempt with an address lands on a red fault spark and END_JOB. Counters per walker. An EasyDMA row: 5 of 5 refused, 2 of 2 accepted. Then the HW-15 footprint beat: a 64-byte buffer with 8-byte guards, four transfers, guards untouched.',
    mo: ['--isolation: each walker tries what it must not do: other RAM and code, Kernel RAM and peripherals, below its own stack, a read-only window.', 'Every attempt with an address faults and ends the Job. Attempts this configuration has no window for are skipped. No walker survived an attempt.', 'EasyDMA: 5 bad requests refused, 2 good ones accepted.', 'The footprint: a 64-byte buffer with 8-byte guards; four transfers; the guards untouched.'],
    vo: "On the rig, a task in each partition walks an access matrix: reads, writes and jumps to places it must not reach. Every attempt that has an address faults, and ends the job; the ones this configuration has no such window for are skipped. No walker survived. Five bad DMA requests are refused and two good ones accepted. And one hardware fact the proofs assume is measured directly: a DMA transfer into a sixty-four-byte buffer with eight-byte guards on both sides, at three bit rates and on a second peripheral. The guards are never touched.",
    why: 'Isolation, tested on the chip, plus the EasyDMA footprint rule.',
    svg: () => {
      const W = [['part0.control', 'pa', 25, 23, 2], ['part1.log', 'pc', 24, 22, 2], ['part2.sampler', 'pb', 24, 0, 0]];
      return rreport(30, 54, 940, 'cargo xtask hil --isolation', 'PASS', [], { date: '2026-11-29', h: 300 }) +
        W.map(([n, c], i) => t(50, 120 + i * 50, n, { s: 14, m: 1, c, w: 700 }) + Array.from({ length: 14 }, (_, k) => `<rect x="${210 + k * 26}" y="${104 + i * 50}" width="20" height="20" rx="3" fill="#20242c" stroke="${P.k}"/>`).join('')).join('') +
        frag(1, W.map(([n, c, f, mm, bf], i) => Array.from({ length: 14 }, (_, k) => k === 13 && i === 1 ? '' : D.spark(220 + k * 26, 114 + i * 50, 'r', 7)).join('') +
          t(590, 120 + i * 50, `27 attempts · ${f} with an address · ${f} faults`, { s: 13, c: 'p' })).join('') +
          t(50, 268, 'each fault followed by END_JOB · skipped: no such window in this configuration · no walker survived an attempt', { s: 13, c: 'g' })) +
        frag(2, t(50, 304, 'EasyDMA:', { s: 14, w: 700, c: 'p' }) + t(130, 304, '5 of 5 bad requests refused · 2 of 2 good ones accepted', { s: 14, c: 'g' })) +
        frag(3, `<rect x="120" y="396" width="40" height="40" rx="3" fill="${P.g}" fill-opacity=".2" stroke="${P.g}" stroke-width="2"/>` + `<rect x="160" y="396" width="320" height="40" fill="${P.a}" fill-opacity=".45" stroke="${P.a}" stroke-width="2"/>` +
          `<rect x="480" y="396" width="40" height="40" rx="3" fill="${P.g}" fill-opacity=".2" stroke="${P.g}" stroke-width="2"/>` + t(140, 456, 'guard 8 B', { a: 'middle', s: 11, c: 'g' }) + t(320, 422, '64-byte buffer', { a: 'middle', s: 13, c: 'i', w: 700 }) +
          t(500, 456, 'guard 8 B', { a: 'middle', s: 11, c: 'g' }) + t(560, 404, 'SPIM0 at 8 Mbps, 1 Mbps, 125 kbps · SPIM1 at 8 Mbps', { s: 13, c: 'p' }) + t(560, 428, 'guards untouched in all four', { s: 14, c: 'g', w: 700 }) + check(780, 432, 'g', 20) +
          t(560, 452, 'measurement configuration · 2026-12-04', { s: 12, c: 'd' }));
    } });
})(typeof window !== 'undefined' ? window : globalThis);
