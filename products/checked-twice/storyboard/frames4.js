/* Storyboard frames, S12–S15, then numbering and totals (see frames.js for the format). */
(function (G) {
  const D = G.SB_DRAW;
  const { P, t, box, pill, arr, line, frag, stamp, check, cross, spark, rs, tty, TL, note, devboard,
    badge, badges, trust, mutant, ladder5, bracket, ecard, rreport, analyzer } = D;
  const { hd, cap, path, tbl, pause, mini, titleCard } = G.SB_H;
  const add = f => G.SB_F.push(f);

  /* ============ S12 · Proofs about applications ============ */
  add({ s: 12, d: 30, ti: 'The demo\'s Partitions', b: 'S12.1',
    tech: 'Two orchid code cards: a Resource declared with its invariant, and a loop carrying its invariant and variant attributes. Then the card, with the trusted API contracts as its assumption.',
    mo: ['A Resource declared with an invariant: in_cs is 0 or 1, and every Critical Section must keep it so.', 'Every loop carries a variant: it terminates within its declared bound.', 'The card: 26 proof members, each under two solver pairs.'],
    vo: "Application code is proved with Creusot. A resource can be declared with an invariant, here, that a flag is only ever zero or one, and every critical section that touches it must keep it so. Every loop carries a variant, so it provably ends within its declared bound. And there's no overflow anywhere. Twenty-six proof members cover the demo and the rig configurations, each proved under both solver pairs. The kernel calls they make are trusted on this side, and proved on the kernel's.",
    why: 'Method I on real application code.',
    svg: () => rs(40, 70, ['resource in_cs: u32 = 0,', 'cr|    invariant |v: u32| v@ <= 1;'], { s: 14, title: 'the declaration' }) +
      t(520, 98, 'every Critical Section that\nwrites in_cs must keep 0 ≤ v ≤ 1', { s: 14, c: 'p' }) +
      frag(1, rs(40, 170, ['cr|#[cfg_attr(creusot, invariant(i@ <= N))]', 'cr|#[cfg_attr(creusot, variant(N - i@))]', 'while i < N {', '    c = c.saturating_add(1);', '    i += 1;', '}'], { s: 14, title: 'a Task body' }) +
        t(520, 220, 'the variant shrinks every turn:\nthe loop ends within its bound', { s: 14, c: 'p' }) + t(520, 278, 'saturating_add: no overflow\nobligation left open', { s: 14, c: 'p' })) +
      frag(2, ecard(40, 360, 920, 'Partition code meets its declared contracts and invariants; every loop terminates within its declared bound; no overflow.', 'C', { s: 14, as: 'the rsk API\'s contracts (trusted on this side, proved on the Kernel\'s)' }) +
        path('proofs/creusot · 26 members · each under Alt-Ergo/Z3 and CVC5/CVC4', 40, 466)) });

  add({ s: 12, d: 40, ti: 'PACEMAKER: two safety properties', b: 'S12.2',
    tech: 'Two Chambers drawn as small boxes (atrium, ventricle) beside a two-lane cardiac Timeline with ventricular Pace spikes. After each Pace: a red window (the upper-rate interval: no Pace allowed) and an amber bracket (the escape interval: a Pace must be pending within it). Then the P1 and P2 cards with their open suppositions. Intervals illustrative.',
    mo: ['An experimental pacemaker application, built from a published specification: therapy, comms and diag Partitions. Two Chambers; Paces on a cardiac Timeline.', 'P1: no ventricular Pace within the upper-rate interval.', 'P2: a Pace is pending within the escape interval, across changes of State and commands.', 'Assumes: two suppositions not yet discharged for every Mode.'],
    vo: "The second application is an experimental pacemaker, built from a published pacemaker specification as an exercise in verification, not as a medical device. Its pacing step is proved with Creusot. Two properties matter most. P1: the ventricle is never paced within the upper-rate interval, so the heart is never driven too fast. P2: a pace is always pending within the escape interval, so it's never left too slow, across every change of state and every command from the programmer. Two suppositions behind them are stated and not yet discharged for every mode.",
    why: 'The application-level safety claims, with their stated edges.',
    svg: () => {
      const T = TL({ x: 250, y: 70, w: 710, t0: 0, t1: 2400, lanes: [['atrium', 'cr'], ['ventricle', 'cr']], lh: 50, tick: 400, lw: 90 });
      const V = [200, 1000, 1800];
      return box(40, 70, 170, 50, 'cr', { l: 'atrium', ls: 14 }) + box(40, 126, 170, 50, 'cr', { l: 'ventricle', ls: 14 }) + t(40, 206, 'therapy · comms · diag', { s: 12, c: 'd' }) +
        T.axis() + V.map(v => line(T.X(v), T.Y(1) + 14, T.X(v), T.Y(1) + 42, 'cr', { sw: 3 })).join('') + [600, 1400, 2200].map(v => line(T.X(v), T.Y(0) + 18, T.X(v), T.Y(0) + 42, 'cr', { sw: 2, op: 0.6 })).join('') +
        t(T.X(2300), 66, 'intervals illustrative', { a: 'end', s: 11, c: 'd' }) +
        frag(1, V.map(v => T.win(1, v, v + 500, 'r', 0.15)).join('') + t(T.X(450), 210, 'upper-rate interval: no ventricular Pace', { a: 'middle', s: 12.5, c: 'r', w: 700 })) +
        frag(2, `<path d="M${T.X(200)} 236 v6 H${T.X(1200)} v-6" fill="none" stroke="${P.a}" stroke-width="2"/>` + t(T.X(700), 260, 'escape interval: a Pace pending within it', { a: 'middle', s: 12.5, c: 'a', w: 700 }) +
          ecard(40, 290, 450, 'P1 · No ventricular Pace within the\nupper-rate interval.', 'C', { s: 15 }) + ecard(510, 290, 450, 'P2 · A Pace is pending within the escape\ninterval, across changes of State and commands.', 'C', { s: 15 })) +
        frag(3, trust(60, 410, { s: 1.2, l: 'two suppositions not yet discharged for every Mode: url_floor, the order of events', ls: 14 }) +
          path('pm-core · 197 files · both solver pairs · not a medical device', 40, 450));
    } });

  add({ s: 12, d: 30, ti: 'PACEMAKER: more proved, one tested', b: 'S12.2',
    tech: 'Three more cards (the step\'s instructions, the decoder\'s CRC, Pace accounting) and a P8 card on the therapy Partition\'s Resource. Then one card outlined amber, not green: tested, not proved, with the randomized test that found finding B52.',
    mo: ['Also proved: the step\'s instructions are those of the Pace its state has pending; a decoded frame had its CRC; only a Pace a compare can have delivered is accounted.', 'P8, on the therapy Partition: kept as the invariant of the Resource timing by every Critical Section.', 'Not proved: "an unconfirmed Chamber has a report to come". A randomized test checks it in ten Modes; it found finding B52 in the step before its fix.'],
    vo: "Also proved: the instructions each step returns are those of the pace its state has pending; a frame from the decoder really had its checksum; and only a pace a timer compare could have delivered is counted as delivered. On the hardware side, a timing property is the declared invariant of a resource, kept by every critical section. And one property is only tested: that an unconfirmed chamber always has a report to come. A randomized test checks it in ten modes, and it found a real bug, now fixed: a late ventricular report could leave the atrium unpaced.",
    why: 'Separates what is proved from what is only tested, on screen.',
    svg: () => ecard(40, 64, 920, 'The instructions the step returns are of the Pace its state has pending; a frame the decoder returns had its CRC;\nonly a Pace a compare can have delivered is accounted.', 'C', { s: 14 }) +
      frag(1, ecard(40, 164, 920, 'P8 · The PVARP is extended in at most one of two successive cycles: kept as the declared invariant\nof the Resource timing by every Critical Section (pm-hw, three therapy builds, comms, diag).', 'C', { s: 14, as: 'the registers\' behaviour' })) +
      frag(2, box(40, 300, 920, 150, 'a', { fo: 0.06, sw: 2.5 }) + t(60, 330, 'tested, not proved', { s: 15, c: 'a', w: 800 }) +
        t(60, 358, '"An unconfirmed Chamber has a report to come."', { s: 15, c: 'i', w: 600 }) +
        t(60, 386, 'a randomized test of step against a model of the driver · no violation in ten Modes', { s: 13.5, c: 'p' }) +
        t(60, 412, 'it found finding B52 in the step before the fix: a late ventricular report could leave the atrium unpaced', { s: 13.5, c: 'p' }) + badge(60, 422, 'T') +
        path('crates/pm-core/tests/unconfirmed_invariant.rs', 120, 437)) });

  add({ s: 12, d: 40, ti: 'On the rig: a heart simulator', b: 'S12.3',
    tech: 'The Rig Bench again, the stimulus board relabelled "heart simulator"; the analyzer captures pace and sense lines; a judge written from the requirements reads the capture. A shelf of record binders fills, each stamped PASS, under a ribbon with the dates. Then the measured figures.',
    mo: ['A heart-simulator board plays the heart; the analyzer captures the pace and sense lines; a judge written from the requirements reads them.', 'The records: stages E1 to E5, hour-long runs, the programmer link, injected faults. Every run PASS, before the last change to the pacing step.', 'Measured: release lag, sense to timestamp, hold, and the longest responses.'],
    vo: "On the rig, a second board plays the heart, and a judge written from the requirements reads the pace and sense lines off the analyzer. Single-chamber pacing across the parameter table, the inhibition window, hour-long runs in two modes, dual-chamber pacing with six hundred and thirteen paces judged against the instant each was due, the programmer link, injected faults, rate adaptation, the magnet and battery states. Every run passed. They were made before the pacing step's last change, and haven't been repeated since.",
    why: 'The application, tested end to end on hardware.',
    svg: () => devboard(40, 70, 'Target · PACEMAKER', { w: 150, h: 70 }) + devboard(40, 200, 'heart simulator', { w: 150, h: 70 }) + analyzer(240, 130, { w: 140, h: 64, live: [0, 1, 2] }) +
      line(190, 105, 240, 150, 'cr') + line(190, 235, 240, 175, 'a') + t(240, 222, 'pace · sense lines', { s: 12, c: 'd' }) +
      frag(1, [['E1 single-Chamber', 37], ['inhibition window', 24], ['hour: VVI · DDD', 3], ['E2 dual-Chamber', 16], ['programmer link', '2–4 each'], ['E3 injected faults', 16], ['E4 rate-adaptive', 29], ['E5 magnet · battery', 12]].map(([n, k], i) => {
        const x = 430 + (i % 4) * 134, y = 64 + Math.floor(i / 4) * 116;
        return box(x, y, 124, 96, 'cr', { fo: 0.06, rx: 4 }) + t(x + 10, y + 24, n, { s: 11.5, c: 'p', w: 700 }) + t(x + 10, y + 46, k + (typeof k === 'number' ? ' runs' : ''), { s: 12, c: 'd' }) + stamp(x + 62, y + 74, 'PASS', 'g', { s: 11, r: -5 });
      }).join('') + D.ribbon(966, 318, '2026-11-22 to 11-29; the step changed 12-04 (B52)')) +
      frag(2, rreport(40, 340, 920, 'measured on those runs', null, ['release lag ≤ 108.0 µs · sense edge to the Kernel\'s timestamp ≤ 64.4 µs · hold ≤ 81.4 µs', 'longest responses: pace 0.363 ms · sense_v 0.521 ms · sense_a 0.482 ms · control 1.080 ms'], { s: 13.5, rib: false }) +
        t(40, 470, 'E2: 613 Paces judged against the instant each was due', { s: 13, c: 'd' })) });

  /* ============ S13 · Keeping the proofs honest ============ */
  add({ s: 13, d: 40, ti: 'A ✓ that means something', b: 'S13',
    tech: 'An "ensures true" card earning a hollow ✓. Then the mutant montage: bugs crawl into Rust source, a Lean file, the Generator and a configuration; each is killed by its named proof or checker. A terminal prints killed lines; the counter spins to 915.',
    mo: ['A ✓ is easy to get if the statement says nothing.', 'Mutants: a planted bug in the source, a Lean file, the Generator, a configuration. Each named proof must reject its bug.', 'cargo xtask mutations: every one killed. 915.'],
    vo: "A green check is easy to get if the statement says nothing. 'Ensures true' always proves. So every proof here has at least one planted bug it must catch: a change to the Rust source, to a Lean file, to the generator, or to a configuration, each registered with the proof that must reject it. Nine hundred and fifteen of them. If a proof still passed with its bug in place, its statement would be shown to be empty.",
    why: 'Why the proofs are not vacuous.',
    svg: () => rs(40, 70, ['fn plan_frame(…) -> Option<u32>', 've|    ensures true'], { s: 15 }) + `<circle cx="420" cy="100" r="18" fill="none" stroke="${P.g}" stroke-width="2.5" stroke-dasharray="4 4"/>` + t(450, 106, 'proves, and says nothing', { s: 15, c: 'd' }) +
      frag(1, [['Rust source', 've', 'frame % 8 → % 4'], ['a Lean file', 'ln', 'a premise dropped'], ['the Generator', 'l', 'a Ceiling off by one'], ['a configuration', 'l', 'a region overlap']].map(([w, c, d], i) => {
        const x = 40 + i * 232;
        return box(x, 170, 216, 120, c, { fo: 0.05 }) + t(x + 14, 196, w, { s: 14, w: 700, c }) + t(x + 14, 222, d, { s: 13, m: 1, c: 'p' }) + mutant(x + 190, 200) + cross(x + 30, 268, 'r', 22) + t(x + 50, 268, 'killed', { s: 14, c: 'r', w: 700 });
      }).join('')) +
      frag(2, D.tty(40, 320, 600, 150, [[['$ ', 'g'], ['cargo xtask mutations', 'p']], [['killed  ', 'r'], ['plan-frame-align-4', 'p']], [['killed  ', 'r'], ['pm-step-p8-pvarp-extended-twice', 'p']], [['killed  ', 'r'], ['safe-state-serve-slot-…', 'p']], ['…']], { s: 13 }) +
        t(800, 410, '915', { a: 'middle', s: 64, w: 800, c: 'r' }) + t(800, 444, 'mutants, each killed', { a: 'middle', s: 14, c: 'd' })) });

  add({ s: 13, d: 30, ti: 'And the rest of the bookkeeping', b: 'S13',
    tech: 'Three tiles: disjoint solvers and two provers (a reminder), registered assumptions (a padlock dropping into a ledger), and coverage on the rig (an instrumented run, six records PASS).',
    mo: ['Two solver pairs for every Creusot goal; two provers for every Kernel function.', 'Every trusted item registered; the check fails on an unregistered one.', 'Coverage: the rig cases rerun on an instrumented build; six records, all PASS.'],
    vo: "Three more habits. Every Creusot goal is proved by two disjoint sets of solvers, and every kernel function by two provers. Every trusted item is written in a register, and the check fails on one that isn't. And the rig reruns its cases on an instrumented build, to measure which lines of the kernel the tests actually exercised.",
    why: 'Closes S13 with the remaining honesty mechanisms.',
    svg: () => {
      const tile = (x, c, title, body) => box(x, 70, 296, 300, c, { fo: 0.05 }) + t(x + 16, 98, title, { s: 16, w: 700, c }) + body;
      return tile(30, 'ln', 'twice, independently', pill(46, 130, 'Alt-Ergo or Z3', 'cr', { s: 13 }) + pill(46, 170, 'CVC5 or CVC4', 'cr', { s: 13 }) + t(46, 226, 'every Creusot goal', { s: 13, c: 'p' }) +
        pill(46, 250, 'Verus · source', 've', { s: 13 }) + pill(46, 290, 'Lean · compiled', 'ln', { s: 13 }) + t(46, 346, 'every Kernel function', { s: 13, c: 'p' })) +
        frag(1, tile(352, 'tr', 'every assumption registered', trust(500, 170, { s: 3 }) + arr(500, 210, 500, 250, 'tr') + box(420, 256, 160, 50, 'tr', { fo: 0.08, l: 'the register', ls: 14 }) +
          t(368, 340, 'cargo xtask check fails on\nan unregistered external_body', { s: 13, c: 'p' }))) +
        frag(2, tile(674, 'g', 'coverage on the rig', t(690, 140, 'the same runs, instrumented;\ncounters read back and merged\ninto a source-coverage report', { s: 13, c: 'p' }) +
          ['coverage', 'isolation', 'measure', 'response', 'stress short', 'timing short'].map((n, i) => t(690, 222 + i * 22, n, { s: 13, m: 1, c: 'p' }) + t(930, 222 + i * 22, 'PASS', { a: 'end', s: 12, c: 'g', w: 700 })).join(''))) +
        D.ribbon(970, 400, 'coverage 2026-12-04');
    } });

  /* ============ S14 · What no proof covers ============ */
  add({ s: 14, d: 60, ti: 'What no proof covers', b: 'S14',
    tech: 'The Ladder one last time, every bracket in place. Then the gaps light up in red outline, one per beat, each with what stands in for a proof, listed to the right.',
    mo: ['The Ladder, with every bracket.', 'The compiler, assembler and linker; the provers\' own soundness; the Aeneas translation. Assumed, and reduced where a checker reads the binary or two provers agree.', 'That the chip is the hardware model: one differential test per rule.', 'Every Kernel overhead, execution time and jitter: measured. The model\'s side of a run: hypotheses of the theorem.', 'Parsing, report text, main functions, the lint\'s completeness, test tooling: tests and read-back.', 'And the top shelf: that the specification says what was meant.'],
    vo: "Now the edges, all of them. The compiler, assembler and linker, the provers themselves, and the translation into Lean are assumed. That's reduced where a checker reads the binary, and where two provers prove the same function. That the chip is the hardware model is tested, one rule at a time. Every timing figure is measured, not derived. What a run supposes, arrivals and execution times, are hypotheses of the theorem. The parsers, reports and test tools are tested, not proved. And at the top: that the specification says what was meant. No tool checks that. People do, by reading it.",
    why: 'Shown before the guarantees, so the guarantees are read with their edges in view.',
    svg: () => {
      const x = 40, y = 64, w = 220, h = 74;
      const gap = (i, a, b, c = 'r') => `<rect x="${x - 6}" y="${y + a * h - 2}" width="${w + 12}" height="${(b - a) * h + 4}" rx="8" fill="none" stroke="${P[c]}" stroke-width="3" stroke-dasharray="7 5"/>`;
      const row = (k, txt, sub) => t(430, 96 + k * 72, txt, { s: 14.5, w: 700, c: 'r' }) + t(430, 118 + k * 72, sub, { s: 13, c: 'p' });
      return ladder5(x, y, { w, h, ls: 15, crack: 1 }) + bracket(270, y, 1, 1, 've', '', { h, bw: 8 }) + bracket(284, y, 1, 1, 'cr', '', { h, bw: 8 }) + bracket(270, y, 2, 2, 'ln', '', { h, bw: 8 }) +
        bracket(284, y, 2, 2, 'ka', '', { h, bw: 8, dash: 1 }) + bracket(270, y, 3, 3, 'l', '', { h, bw: 8 }) + bracket(284, y, 3, 3, 'ln', '', { h, bw: 6 }) + bracket(270, y, 4, 4, 's', '', { h, bw: 8 }) +
        frag(1, `<path d="M${x - 4} ${y + 3 * h} h${w + 8}" stroke="${P.r}" stroke-width="5"/>` + row(0, 'compiler · assembler · linker · the provers · the translation', 'assumed; reduced where a checker reads the binary, or two provers agree')) +
        frag(2, gap(1, 4, 5) + row(1, 'that the chip is the hardware model', 'one differential test per rule on the rig')) +
        frag(3, `<rect x="${x + 4}" y="${y + 4 * h + 6}" width="${w - 8}" height="${h - 12}" rx="6" fill="${P.a}" fill-opacity=".22"/>` + row(2, 'every Kernel overhead, execution time and jitter', 'measured on the rig') +
          row(3, 'arrivals, the execution a Job needs, that the run follows the machine', 'hypotheses of the deadline theorem')) +
        frag(4, row(4, 'parsing · report text · main · the lint\'s completeness · test tooling', 'tests, read-back, a conformance suite; none of the tooling runs in the product')) +
        frag(5, gap(0, 0, 1, 'i') + row(5, 'that the specification says what was meant', 'nothing mechanical: reading, and one shared statement where both sides use it'));
    } });

  add({ s: 14, d: 35, ti: 'What the rig does not show', b: 'S14',
    tech: 'A slate list, quick, each line with a small icon. The last line, "a worst case", in amber and larger.',
    mo: ['Anything about the present binaries, until the runs are repeated. The chain case of a stack exhaustion. The lockup reset with a probe attached. That an ENABLE write of 0 moves no byte, and the write service\'s new refusal. A late ventricular report.', 'A worst case: every timing figure is the largest seen in a run, not a bound.'],
    vo: "And the rig has its own edges. Nothing it says is about the present binaries until the runs are repeated. Some cases no configuration produces, or the probe prevents. And above all: it never shows a worst case. Every timing figure is the largest seen in a run, not a bound. That's why the theorem takes those figures as hypotheses, and why they carry a margin.",
    why: 'The rig\'s limits, stated as plainly as the proofs\'.',
    svg: () => ['anything about the present binaries, until the runs are repeated', 'the chain case of a stack exhaustion (no declared configuration produces it; run on the host)',
      'the lockup reset after a main-stack overflow, with a probe attached', 'that an ENABLE write of 0 moves no byte; the EasyDMA write service\'s new refusal',
      'a late ventricular report in the pacemaker: it needs a pace Job hundreds of ms late'].map((s, i) => `<circle cx="56" cy="${92 + i * 46}" r="6" fill="${P.s}"/>` + t(76, 98 + i * 46, s, { s: 15, c: 'p' })).join('') +
      frag(1, box(40, 340, 920, 110, 'a', { fo: 0.07, sw: 2.5 }) + t(500, 386, 'a worst case', { a: 'middle', s: 28, w: 800, c: 'a' }) +
        t(500, 422, 'every timing figure is the largest seen in a run, not a bound', { a: 'middle', s: 16, c: 'p' })) });

  /* ============ S15 · The guarantees ============ */
  const GUAR = [
    ['The Kernel cannot crash.', 'No Kernel function overflows, indexes out of range or panics; every entry returns and keeps the invariant.', 'VLK'],
    ['The right Job runs.', 'The dispatched Task is the most urgent eligible one; preempted Jobs resume last in, first out.', 'VL'],
    ['Locks are safe.', 'Mutual exclusion and the ceiling protocol; the ceiling restored at every unlock; no deadlock; one blocking section at most.', 'VL'],
    ['Time is kept.', 'Releases at offset + k·period with no drift; every armed, due slot served; the 64-bit clock exact across wraps.', 'VL'],
    ['Sporadic work cannot flood.', 'At most one intake per MIT, the line masked in between, the number of intakes bounded.', 'VL'],
    ['Budgets are enforced.', 'Time charged only to the executing Job; an overrun detected and reported once per Job.', 'VL'],
    ['Faults stay where they start.', 'Recorded first; a response changes only its own Partition; the safe state releases nothing; last resort reaches it.', 'VLKM'],
    ['Memory is walled.', 'No shared writable memory; no Partition reaches the Kernel; a stack overflow faults; DMA only to owned buffers.', 'VKXL'],
    ['Context switches are exact.', 'The stubs\' machine code restores every register; no exception splits a stub; no re-entry; reset masks first.', 'LVX'],
    ['Messages and protocols behave.', 'Whole messages, oldest first; refusals change nothing; both sides read each call alike; no protocol deadlock.', 'VLXR'],
    ['The binary is the declaration.', 'Nothing generated outside the rules; derived = declared; the image checked is the one run; no stack overflows its bound.', 'XVL'],
    ['Deadlines are met.', 'A Task reported schedulable with bound R finishes every Job within R, from reset, given the measured times.', 'LV'],
    ['Applications meet their contracts.', 'Invariants kept, loops end, no overflow; the pacemaker paces neither too fast (P1) nor too slow (P2).', 'C'],
  ];
  const gline = (k, y) => { const [h, s, keys] = GUAR[k];
    return t(40, y, String(k + 1), { a: 'end', s: 16, w: 800, c: 'g' }) + t(54, y, h, { s: 16, w: 800 }) + t(54, y + 21, s, { s: 12.5, c: 'p' }) + badges(960 - D.badges.w(keys, 10), y - 14, keys, { s: 10, h: 18 }); };

  add({ s: 15, d: 60, ti: 'The guarantees: the Kernel', b: 'S15',
    tech: 'The Evidence Card stacks of S4–S7 fly in and merge, one line per VO sentence: number, headline, one-line summary, tool badges at the right.',
    mo: ['1 · The Kernel cannot crash.', '2 · The right Job runs.', '3 · Locks are safe.', '4 · Time is kept.', '5 · Sporadic work cannot flood.', '6 · Budgets are enforced.', '7 · Faults stay where they start.'],
    vo: "So here is what is proved. The kernel cannot crash. The right job runs. Locks are safe and never deadlock. Time is kept, without drift, across every wrap. Sporadic work cannot flood the system. Budgets are enforced. And faults stay in the partition where they start.",
    why: 'The closing list, first half.',
    svg: () => t(30, 46, 'Proved', { s: 22, w: 800, c: 'g' }) + [0, 1, 2, 3, 4, 5, 6].map(k => frag(k, gline(k, 92 + k * 64))).join('') });

  add({ s: 15, d: 55, ti: 'The guarantees: memory, the build, deadlines, applications', b: 'S15',
    tech: 'The second half of the list, built the same way from the stacks of S7–S12.',
    mo: ['8 · Memory is walled.', '9 · Context switches are exact.', '10 · Messages and protocols behave.', '11 · The binary is the declaration.', '12 · Deadlines are met.', '13 · Applications meet their contracts.'],
    vo: "Memory is walled. Context switches are exact, down to the machine code. Messages and protocols behave. The binary is the declaration. Deadlines are met, for every task the analyzer reports schedulable, given the measured times. And applications meet their contracts, including a pacemaker that paces neither too fast nor too slow.",
    why: 'The closing list, second half.',
    svg: () => t(30, 46, 'Proved', { s: 22, w: 800, c: 'g' }) + [7, 8, 9, 10, 11, 12].map((k, i) => frag(i, gline(k, 92 + i * 72))).join('') });

  add({ s: 15, d: 30, ti: 'Checked Twice', b: 'S15',
    tech: 'All thirteen headlines in a compact two-column list under "Proved", with the footnote. Then the title card fades in over it; the list dims behind. Hold ~1.5 s.',
    mo: ['The whole list, with its footnote.', 'Title card: Checked Twice.'],
    vo: "Thirteen guarantees, each with its proof, and each with its edges written down. Verus checked the code as written. Lean checked it as compiled. The checkers re-read the binary. And real boards measured the rest. Checked twice.",
    why: 'Ends on the list the user asked to close with, then the title.',
    svg: () => t(500, 56, 'Proved', { a: 'middle', s: 26, w: 800, c: 'g' }) +
      GUAR.map(([h], k) => { const c = k < 7 ? 0 : 1, r = k < 7 ? k : k - 7; return t(80 + c * 450, 104 + r * 44, `${k + 1}`, { a: 'end', s: 15, w: 800, c: 'g' }) + t(94 + c * 450, 104 + r * 44, h, { s: 17, w: 700 }); }).join('') +
      t(500, 432, 'of the source and the compiled code · under the assumptions shown · with times measured on the rig', { a: 'middle', s: 14, c: 'tr' }) +
      frag(1, `<rect x="0" y="0" width="1000" height="562.5" fill="#111318" opacity=".97"/>` + t(500, 270, 'Checked Twice', { a: 'middle', s: 56, w: 800 }) +
        t(500, 310, 'What IronOxide proves, what it tests on real boards, and how', { a: 'middle', s: 17, c: 'd' })) });

  /* ---------- numbering and totals ---------- */
  const F = G.SB_F;
  let acc = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = acc; acc += f.d; });
  G.SB = { SECTIONS: G.SB_H.SECTIONS, FRAMES: F, TOTAL: acc };
})(typeof window !== 'undefined' ? window : globalThis);
