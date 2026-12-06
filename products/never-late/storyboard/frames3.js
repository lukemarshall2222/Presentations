/* Storyboard frames, S9–S12 (see frames.js for the format). */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, stamp, check, cross, rs, tty, letters, TL, ladder, meter, panel, note, chip } = D;
  const { hd, cap, path, tbl, pause } = G.SB_H;
  const add = f => G.SB_F.push(f);

  /* ============ S9 · Getting set up ============ */
  add({ s: 9, d: 40, ti: 'The toolchain and the first run', b: 'S9.1, S9.2',
    tech: 'Left: a slate checklist; the verification tools greyed. Right: the Terminal runs cargo xtask check, then cargo xtask qemu; a three-box strip shows what qemu does; the output fills in, coloured by Partition.',
    mo: ['Rust 1.95.0 pinned · every dependency vendored, builds run --frozen · rustup target add thumbv7em-none-eabihf · qemu-system-arm.', 'Verus, Kani and Creusot: only for the full verification job.', 'cargo xtask check (about a minute), then cargo xtask qemu.', 'qemu builds the demo in release, launches qemu-system-arm -M mps2-an386 -cpu cortex-m4 with semihosting. No cycle counter there.', 'The output: one letter per Job, then RSK-SAFE-STATE, the counters, RSK-OK. We\'ll decode it at the end.'],
    vo: "To follow along you need very little. Rust is pinned by the repository and every dependency is vendored, so builds need no network. Add the Cortex-M4 target, and put QEMU on your path. The proof tools are only needed for the full verification job. Run the static checks, then cargo xtask qemu: it builds the demo and runs it on an emulated Arm board. Each letter is one Job finishing; we'll decode them at the end.",
    why: 'Gets the viewer to a first successful run before any declaration is written.',
    svg: () => {
      const items = ['Rust 1.95.0, pinned by rust-toolchain.toml', 'every dependency vendored: builds run --frozen', 'rustup target add thumbv7em-none-eabihf', 'qemu-system-arm on PATH (xPack 9.2 or Homebrew)'];
      return items.map((s, i) => check(54, 104 + i * 36, 'g', 18) + t(72, 104 + i * 36, s, { s: 14, m: i === 2 })).join('') +
        frag(1, t(72, 250, 'Verus · Kani · Creusot: only for the full verification job', { s: 13, c: 'd', it: 1 })) +
        frag(2, tty(500, 70, 460, 140, ['$ cargo xtask check', [['  static checks … ok', 'g']], '$ cargo xtask qemu'], { title: 'terminal' })) +
        frag(3, ['build the demo,\nrelease', 'qemu-system-arm\n-M mps2-an386\n-cpu cortex-m4\n+ semihosting', 'an Arm eval\nboard model;\nno cycle counter'].map((s, i) => box(40 + i * 155, 290, 145, 100, 's', { fo: 0.06 }) + t(50 + i * 155, 314, s, { s: 11, c: 'p', m: i === 1 })).join('') +
          [0, 1].map(i => arr(186 + i * 155, 335, 194 + i * 155, 335, 's', { h: 6 })).join('')) +
        frag(4, tty(500, 230, 460, 220, [letters('AFCGABDAEABFDACAEBFDAABDFAECA'), letters('BDAFGAEBDACABDFAEDABFADCAEBFAA'), 'RSK-SAFE-STATE', 'control=20', 'sensor=9', '…', [['RSK-OK', 'g']]]) +
          t(730, 476, 'one letter per Job · decoded in the last section', { a: 'middle', s: 12, c: 'd' }));
    } });

  add({ s: 9, d: 35, ti: 'An application on disk, and two habits', b: 'S9.3, S9.4',
    tech: 'A folder tree under apps/<name>/ grows with a "you write" note per folder; gen/ is lilac and marked "never by hand". A caption points at apps/hil-stimulus/. Then two sticky notes.',
    mo: ['apps/<name>/decl/ — the rsk::app! block only.', 'system/ — rsk_system!() plus the safe-state function · part/ — the manifest plus the Task bodies · bin/ — use rsk_entry as _; and a 30-line build.rs.', 'gen/ — written by the generator; never edited by hand.', 'The smallest real one: apps/hil-stimulus/ (one Partition, one Task).', 'Habit 1: after any declaration change, cargo xtask gen and read gen/summary.txt.', 'Habit 2: cheap checks before the forty-minute job.'],
    vo: "Every application is four crates in one folder, plus a generated folder you never touch. The declaration crate holds only the app block. The system crate holds the safe state. One crate per partition holds the task bodies. And the binary crate has no code at all. Two habits save a lot of time. After any change to the declaration, regenerate and read the summary file. And run the cheap checks before the forty-minute verification job.",
    why: 'The layout every later example follows.',
    svg: () => {
      const rows = [['apps/<name>/', '', 'i', 0], ['decl/', 'the rsk::app! block only', 'l', 0], ['system/', 'rsk_system!() + the safe-state fn', 'i', 1], ['part/', 'the manifest + the Task bodies', 'pa', 1], ['bin/', 'use rsk_entry as _;  + build.rs', 's', 1], ['gen/', 'written by the generator: never by hand', 'l', 2]];
      return rows.map(([n, s, c, f], i) => frag(f, t(i ? 70 : 40, 90 + i * 40, (i ? '├─ ' : '') + n, { s: 16, m: 1, c, w: 700 }) + (s ? t(240, 90 + i * 40, s, { s: 14, c: 'p', m: /[!;]/.test(s) }) : ''))).join('') +
        frag(3, t(40, 330, 'the smallest real one:\napps/hil-stimulus/  (one Partition, one Task)', { s: 14, c: 'd', m: 1 })) +
        frag(4, note(600, 80, 360, 120, 'After any declaration change:\ncargo xtask gen, then read\ngen/summary.txt', 'a', { s: 15 })) +
        frag(5, note(600, 230, 360, 120, 'Cheap checks before the\nforty-minute verification job:\ncheck · gen --check · tests · qemu', 'a', { s: 15 }));
    } });

  /* ============ S10 · The smallest application ============ */
  add({ s: 10, d: 35, ti: 'The shape of a declaration', b: 'S10.1',
    tech: 'A lilac skeleton of rsk::app! with "…" in place of values. Then a units shelf, header-field chips and Partition-attribute chips appear in turn beside it. Then one example error with its rule number.',
    mo: ['rsk::app! { header; partition … { … } protocol … endpoint … chain … }', 'Units: cycles, ticks, ns, us, ms, s, min, h · B, KiB, MiB.', 'Header: target (qemu_mps2_an386 | nrf52840) · profile = Ravenscar (Jorvik reserved) · operating_duration · safe_state · log_capacity · fp_flush_to_zero.', 'Partition: level · crate · code · ram · stack · fault · overrun · deadline_miss · mit_threshold · peripherals. Inside: resource, state, signal, task.', 'Every validation error names its rule, at the exact span.'],
    vo: "A declaration has a header, then partitions, protocols, endpoints and chains. Every quantity carries its unit. The header names the board, the profile, how long the application runs, and where the safe state is. Each partition names its level, its crate, its memory sizes, its three responses, and the peripherals it owns. Inside it go resources, per-task state, signals and tasks. And every mistake is reported at the exact place, naming the rule it breaks.",
    why: 'A map of the grammar before reading a real declaration.',
    svg: () => rs(40, 70, [
      'rsk::app! {',
      '    target = …, profile = Ravenscar, operating_duration = …,',
      '    safe_state = …, log_capacity = …;',
      '',
      '    partition <name> (level = …, crate = …, code = …, ram = …, stack = …,',
      '                      fault = …, overrun = …, deadline_miss = …,',
      '                      mit_threshold = …) {',
      '        peripherals = [ … ];',
      '        resource …;   state …;   signal …;',
      '        task … (periodic, …);   task … (sporadic, …);',
      '    }',
      '    protocol …   endpoint …   chain …',
      '}'], { s: 13, bc: 'l' }) +
      frag(1, t(40, 375, 'units', { s: 13, c: 'a', w: 700 }) + (() => { let x = 90; return ['cycles', 'ticks', 'ns', 'us', 'ms', 's', 'min', 'h', 'B', 'KiB', 'MiB'].map(u => { const l = '.' + u + '()', w = l.length * 6.8 + 16, o = pill(x, 357, l, 'a', { s: 11, h: 26, w, m: 1 }); x += w + 5; return o; }).join(''); })()) +
      frag(2, t(700, 90, 'header', { s: 13, c: 'l', w: 700 }) + ['target', 'profile', 'operating_duration', 'safe_state', 'log_capacity', 'fp_flush_to_zero'].map((u, i) => pill(700, 100 + i * 32, u, 'l', { s: 12, h: 26, m: 1 })).join('')) +
      frag(3, t(40, 418, 'Partition', { s: 13, c: 'pa', w: 700 }) + ['level', 'crate', 'code', 'ram', 'stack', 'fault', 'overrun', 'deadline_miss', 'mit_threshold', 'peripherals'].map((u, i) => pill(120 + (i % 5) * 130, 400 + Math.floor(i / 5) * 32, u, 'pa', { s: 12, h: 26, m: 1, w: 122 })).join('')) +
      frag(4, box(40, 478, 920, 40, 'r', { fo: 0.1 }) + t(56, 504, 'error: [PR-03] a Task declares exactly one Priority', { s: 14, m: 1, c: 'r', w: 700 }) + t(944, 504, 'at the offending span', { a: 'end', s: 12, c: 'p' })) });

  add({ s: 10, d: 30, ti: 'One Partition, one Task', b: 'S10.2',
    tech: 'The real declaration, revealed a clause at a time with the current clause highlighted and a margin note. Then a bare 10 replaces 10.ms() and turns red with its error.',
    mo: ['The header: QEMU target, runs 100 ms, then calls crate::halt.', 'Partition main: level C, 32 KiB code and RAM, a 4 KiB stack, its three responses.', 'state tick.count: per-Task state; survives between Jobs; needs no lock.', 'task tick: every 10 ms, deadline 10 ms, Budget 1 ms, priority 1.', 'A bare 10 instead of 10.ms(): an error at that number.'],
    vo: "Here's the smallest real application. It runs for a hundred milliseconds and then calls halt. One partition, main, at level C, with thirty-two kilobytes of code and RAM. One piece of per-task state: a counter that only tick touches, so it needs no lock. And one task: every ten milliseconds, a one-millisecond budget, lowest priority. Every number carries its unit. A bare ten that meant milliseconds to you and ticks to the generator is exactly the kind of bug this whole project exists to stop.",
    why: 'Every attribute from the theory sections, in one real block.',
    svg: () => {
      const L = ['rsk::app! {',
        '    target = qemu_mps2_an386, profile = Ravenscar, operating_duration = 100.ms(),',
        '    safe_state = crate::halt, log_capacity = 16;',
        '',
        '    partition main (level = C, crate = tutorial_part, code = 32.KiB(), ram = 32.KiB(),',
        '                    stack = 4.KiB(), fault = RESTART_PARTITION, overrun = END_JOB,',
        '                    deadline_miss = RECORD_ONLY, mit_threshold = 10) {',
        '        peripherals = [];',
        '        state tick.count: u32 = 0;',
        '        task tick (periodic, period = 10.ms(), deadline = 10.ms(), budget = 1.ms(), priority = 1);',
        '    }',
        '}'];
      const H = (i, hl) => rs(30, 60, L, { s: 12.5, only: 'hl', hl });
      return rs(30, 60, L, { s: 12.5, title: 'apps/tutorial/decl/src/lib.rs' }) + D.fragOut(1, H(0, [1, 2])) +
        frag(1, D.fragOut(2, H(1, [4, 5, 6]))) +
        frag(2, D.fragOut(3, H(2, [8]) + t(30, 350, 'per-Task state: only tick touches it, so no lock is needed', { s: 14, c: 'a' }))) +
        frag(3, H(3, [9]) + t(30, 375, 'the four numbers from the theory: period, deadline, Budget, priority', { s: 14, c: 'a' })) +
        frag(4, box(30, 420, 940, 70, 'r', { fo: 0.1 }) + t(46, 448, 'task tick (periodic, period = 10, …', { s: 14, m: 1, c: 'r' }) +
          t(46, 474, 'error: a unit takes no arguments: write `10.ms()`', { s: 14, m: 1, c: 'r', w: 700 }));
    } });

  add({ s: 10, d: 30, ti: 'The body, and a safe state that checks itself', b: 'S10.3, S10.4',
    tech: 'Two code cards: the Partition crate (manifest + tick body) and the system crate (halt). Notes: cx holds only what the declaration gave; saturating_add; halt is privileged and runs after every Partition stopped.',
    mo: ['tutorial_decl::rsk_partition_main!(); then fn tick(mut cx: rsk_ctx::Tick).', 'cx holds exactly what the declaration gave this Task. saturating_add: the prover will ask that nothing overflows.', 'halt(): read TICK_COUNT.peek(), print RSK-SAFE-STATE, exit 0 if the count is 10.', 'It runs privileged, after every Partition stopped; on a device with no debugger it idles forever. Count the Jobs, compare with the schedule.'],
    vo: "The partition crate pulls in its generated manifest, and defines one function per task. The body gets a context holding exactly what the declaration gave it, here just the counter. It adds one, saturating, and prints a T. The system crate supplies the safe state: it peeks at the counter, prints a marker, and exits with success if there were exactly ten Jobs. Count the Jobs and compare with what the schedule predicts: every example checks itself this way.",
    why: 'Shows the two crates the viewer actually writes code in.',
    svg: () => rs(30, 70, ['#![no_std]', '#![forbid(unsafe_code)]', '', 'tutorial_decl::rsk_partition_main!();', '', 'pub fn tick(mut cx: rsk_ctx::Tick) {', '    cx.count.with(|c| *c = c.saturating_add(1));', "    rsk::debug(&[b'T']);", '}'], { s: 13, title: 'part/src/lib.rs', w: 450 }) +
      frag(1, t(30, 330, 'cx: exactly what the declaration gave tick', { s: 14, c: 'a' }) + t(30, 354, 'saturating_add: the prover will ask that nothing overflows', { s: 14, c: 'a' })) +
      frag(2, rs(510, 70, ['tutorial_decl::rsk_system!();', '', 'pub fn halt() -> ! {', '    let n = tutorial_part::rsk_state::TICK_COUNT.peek();', '    if !hw::debugger_attached() {', '        loop { hw::safe_state_idle() }', '    }', '    hw::semihosting_write(b"\\nRSK-SAFE-STATE\\n");', '    hw::semihosting_exit(if n == 10 { 0 } else { 1 });', '}'], { s: 11.5, title: 'system/src/lib.rs', hl: [3, 8] })) +
      frag(3, t(510, 330, 'privileged · after every Partition has stopped', { s: 14, c: 'ru' }) + cap('Count the Jobs. Compare with what the schedule predicts.', 'i', 430)) });

  add({ s: 10, d: 25, ti: 'Wiring it in', b: 'S10.5',
    tech: 'The bin crate\'s three-line main and its build.rs flags. Then a mini workspace map with five edit markers lighting one by one. Caption about expected adjustments.',
    mo: ['bin/: three attributes and use rsk_entry as _; · build.rs adds ../gen and passes -Tlink.x --nmagic (copy hil-stimulus\'s).', 'Five edits: members · [workspace.metadata.rsk.crates] · qemu-mps2 features · an app-<name> feature in the Kernel\'s entry crate · the bin points at it.', 'The existing apps show the pattern; expect to adjust a name on the first build.'],
    vo: "The binary crate has no code of its own: just a use of the kernel's entry crate, and a build script that points the linker at the generated files. Copy it from the smallest existing app. Then five small edits wire it into the workspace: add the crates, register them, give them a QEMU feature, and add one feature to the kernel's entry crate so it binds your application. The existing apps show the pattern.",
    why: 'Honest about the one fiddly step, without walking through TOML.',
    svg: () => rs(40, 70, ['#![no_std]', '#![no_main]', 'use rsk_entry as _;'], { s: 14, title: 'bin/src/main.rs' }) +
      rs(40, 190, ['// build.rs', '// search ../gen, link with -Tlink.x and --nmagic'], { s: 13, title: 'bin/build.rs (copy apps/hil-stimulus/bin/build.rs)' }) +
      frag(1, ['add the four crates to members', 'register them in [workspace.metadata.rsk.crates]', 'a default qemu-mps2 feature on system and bin', 'an app-<name> feature in rsk-entry  (the one edit outside apps/)', 'the bin enables that feature'].map((s, i) =>
        pill(470, 70 + i * 50, String(i + 1), 'l', { s: 13, w: 30 }) + t(512, 91 + i * 50, s, { s: 14, c: 'p' })).join('')) +
      frag(2, cap('The existing apps show the pattern. Expect to adjust a name on the first build.', 'a', 400)) });

  add({ s: 10, d: 30, ti: 'Read the summary, run it, and pause and try', b: 'S10.6, S10.7',
    tech: 'A lilac summary.txt panel with the converted numbers, and the hand check 10 ms × 25 MHz = 250,000. The Terminal prints ten T\'s, RSK-SAFE-STATE, exit 0 (green). Then the pause: period 7 ms. Reveal: fifteen. Two follow-ups.',
    mo: ['summary.txt: code at 0x00030000, RAM at 0x20008000, the Task on vector 36, 10 ms → 250,000 ticks, 1 ms → 25,000 cycles.', 'cargo xtask qemu --bin tutorial: ten T\'s, RSK-SAFE-STATE, exit 0.', '"Change the period to seven milliseconds. How many T\'s now?" Pause: 4 s.', 'Releases at 0, 7, …, 98: fifteen.', 'Duration 95 ms at period 10: ten again. Delete budget: "requires budget = … (PR-27 …)".'],
    vo: "Generate, and read the summary. Everything you wrote in milliseconds has become an integer: ten milliseconds is two hundred and fifty thousand ticks of a twenty-five megahertz time base. Run it, and you get ten T's and a clean exit. Your turn: change the period to seven milliseconds. How many T's now? … Releases at zero, seven, fourteen, all the way to ninety-eight. Fifteen.",
    why: 'The first complete loop: declare, generate, read, run, predict.',
    svg: () => panel(40, 70, 440, ['Partition main (crate tutorial_part, level C)', '  code 32768 bytes at 0x00030000', '  ram  32768 bytes at 0x20008000; stack 4096', 'Task main.tick, Priority 1, vector 36', '  period 250000 ticks · Budget 25000 cycles'], { title: 'gen/summary.txt', s: 12.5 }) +
      t(40, 250, '10 ms × 25 MHz = 250,000 ✓', { s: 15, c: 'a', m: 1 }) +
      frag(1, tty(500, 100, 400, 130, [[['TTTTTTTTTT', 'pa']], 'RSK-SAFE-STATE', [['exit 0', 'g']]], { title: 'cargo xtask qemu --bin tutorial' })) +
      pause(2, 'Period 7 ms instead of 10. How many T\'s now?') +
      frag(3, t(520, 260, '0, 7, 14, … , 98', { s: 18, m: 1 }) + t(520, 300, 'fifteen', { s: 30, c: 'g', w: 800 })) +
      frag(4, t(40, 340, 'duration 95 ms, period 10 ms → ten again', { s: 14, c: 'p' }) + box(40, 370, 920, 44, 'r', { fo: 0.1 }) +
        t(56, 398, 'task tick requires `budget = ...` (PR-27: the required attributes are declared up front)', { s: 13, m: 1, c: 'r' })) });

  /* ============ S11 · Timing in practice ============ */
  add({ s: 11, d: 35, ti: 'What the manifest gives you, and what a body can use', b: 'S11.1, S11.2',
    tech: 'Six labelled drawers for the generated modules (the last one marked "not for you"). Then an API shelf. Then an empty slot labelled sleep / wait / timers / wall clock, struck through.',
    mo: ['gen/partition_main.rs: about seventy lines. Read it once.', 'rsk_ctx · rsk_state · rsk_resources · rsk_roles · rsk_target · rsk_jobs (not for you).', 'PerTask<T> (get, set, with) · rsk::now() · rsk_target::ms(n) · rsk::debug · rsk::mmio::read / write.', 'No sleep, no wait, no timers, no wall clock. Periodic behaviour comes from declaring a periodic Task.'],
    vo: "Open the generated partition file once: it's about seventy lines, and it removes most of the mystery. It defines a context type per task, read-only handles for the safe state, typestate modules for endpoints, the board's clocks, and the Job wrappers the kernel calls. From a body you can use per-task state, the time base, a millisecond converter, debug output, and memory-mapped I/O inside your own windows. There is no sleep, no wait and no timer. Periodic behaviour comes from declaring a periodic task, and nothing else.",
    why: 'The full surface a Task body can touch, in one frame.',
    svg: () => {
      const M = [['rsk_ctx', 'one context per Task'], ['rsk_state', 'read-only state, for the safe state'], ['rsk_resources', 'read-only Resource handles'], ['rsk_roles', 'typestate per Endpoint role'], ['rsk_target', 'clocks, memory map'], ['rsk_jobs', 'Job wrappers: not for you']];
      return t(40, 70, 'gen/partition_main.rs  ·  ~70 lines', { s: 14, c: 'l', m: 1 }) +
        frag(1, M.map(([n, s], i) => box(40 + (i % 3) * 310, 90 + Math.floor(i / 3) * 80, 296, 66, 'l', { fo: i === 5 ? 0.03 : 0.08, op: i === 5 ? 0.6 : 1 }) +
          t(56 + (i % 3) * 310, 118 + Math.floor(i / 3) * 80, n, { s: 15, m: 1, c: 'l', w: 700 }) + t(56 + (i % 3) * 310, 140 + Math.floor(i / 3) * 80, s, { s: 12, c: 'p' })).join('')) +
        frag(2, ['PerTask<T>: get · set · with', 'rsk::now()', 'rsk_target::ms(n)', 'rsk::debug(&[u8])', 'rsk::mmio::read / write'].map((s, i) => pill(40 + [0, 260, 400, 570, 760][i], 280, s, 'i', { s: 12, m: 1 })).join('') +
          t(40, 340, 'ticks: 25 MHz on QEMU, 16 MHz on the nRF52840: always convert with rsk_target::ms', { s: 13, c: 'd' })) +
        frag(3, box(40, 380, 920, 60, 'd', { fo: 0.03, dash: 1 }) + t(500, 417, 'sleep · wait · timers · wall clock', { a: 'middle', s: 18, c: 'd' }) + line(320, 410, 680, 410, 'r', { sw: 3 }) +
          cap('Periodic behaviour comes from declaring a periodic Task, and nothing else.', 'a', 480));
    } });

  add({ s: 11, d: 35, ti: 'Busy for 3 ms, and what you can\'t write', b: 'S11.3, S11.4',
    tech: 'The bounded loop with the second guard glowing. A Budget Meter: 1 ms declared vs 3 ms of work; on QEMU nothing, on the board END_JOB. Then a rack of seven one-line error cards. Then the gen --check line.',
    mo: ['while rsk::now() - start < ms(3) && i < 10_000_000: every loop needs a visible bound, or it has no WCET. Or annotate #[rsk::bounds(\'scan = 8)].', 'Budget 1 ms vs 3 ms of work: on QEMU nothing; on the board the Job is cut and count never moves. Raise it to 4.ms().', 'async fn → no · keep a lock\'s &mut → borrow error · re-lock → E0499 · static mut → [PR-05] · loop {} → [PR-16] · recursion → Link Checker · no priority → [PR-03].', 'cargo xtask gen --check: has gen/ drifted from the declaration?'],
    vo: "To be busy for three milliseconds, loop on the time base, but every loop also needs a bound the lint can see, or it has no worst-case time. Now the budget of one millisecond is too small. On QEMU nothing happens, since budgets aren't enforced. On the board, the kernel cuts the Job after one millisecond and the counter never moves. Raise it to four. And here's what you can't write, and the error you get for each.",
    why: 'The first place a viewer will see the Profile push back.',
    svg: () => rs(40, 60, ["#[allow(unused_labels)]", 'pub fn tick(mut cx: rsk_ctx::Tick) {', '    let start = rsk::now();', '    let mut i = 0u32;', "    'busy: while rsk::now().wrapping_sub(start) < rsk_target::ms(3) && i < 10_000_000 {", '        i += 1;', '    }', '    cx.count.with(|c| *c = c.saturating_add(1));', '}'], { s: 12, hl: [4] }) +
      t(40, 270, 'every loop needs a bound the lint can see   ·   or  #[rsk::bounds(\'scan = 8)]', { s: 13, c: 'a' }) +
      frag(1, meter(40, 292, 0.33, { l: 'budget 1 ms' }) + t(110, 305, 'vs 3 ms of work:  QEMU → nothing  ·  board → END_JOB, count never moves  ·  fix: 4.ms()', { s: 13, c: 'p' })) +
      frag(2, [['async fn', 'doesn\'t compile'], ['keep a lock\'s &mut', 'borrow error'], ['re-lock inside lock', 'E0499'], ['static mut', '[PR-05]'], ['loop {}', '[PR-16]'], ['recursion', 'Link Checker'], ['no priority', '[PR-03]']].map(([a, b], i) =>
        box(40 + (i % 4) * 232, 340 + Math.floor(i / 4) * 62, 220, 52, 'r', { fo: 0.07 }) + t(54 + (i % 4) * 232, 362 + Math.floor(i / 4) * 62, a, { s: 13, m: 1 }) + t(54 + (i % 4) * 232, 382 + Math.floor(i / 4) * 62, '→ ' + b, { s: 12, c: 'r', w: 700 })).join('')) +
      frag(3, t(736, 430, 'cargo xtask gen --check', { s: 13, m: 1, c: 'l' }) + t(736, 450, 'has gen/ drifted?', { s: 12, c: 'p' })) });

  add({ s: 11, d: 25, ti: 'The timing contract', b: 'S11.5',
    tech: 'A five-row table: attribute → meaning → what happens when broken. Then a caption: the same numbers feed the analysis. Then the hardware note about supervisor calls counting against the Budget.',
    mo: ['period / mit · offset · deadline · budget · priority, each with what happens when broken.', 'The same numbers feed the analysis: they are the contract between the application and the proof.', 'On the board, every slice of a Job counts, including its supervisor calls: the demo\'s Budgets went up after the first measurements.'],
    vo: "Each timing attribute is a promise with a consequence. A release inside the MIT is deferred, and too many in a row is a fault. The offset just spreads releases out. A missed deadline triggers the deadline response; an exhausted budget, the overrun response. And the same numbers feed the analysis, so they are the contract between your application and the proof. On the board, even the kernel calls a Job makes count against its budget.",
    why: 'Ties each attribute to its run-time consequence.',
    svg: () => tbl(40, 90, [{ w: 150, m: 1 }, { w: 330 }, { w: 440 }], [
      ['attribute', 'meaning', 'when broken'],
      ['a|period / mit', 'release interval / min. inter-arrival', 'inside the MIT: deferred; > mit_threshold in a row: a fault'],
      ['a|offset', 'delay of the first release', 'never broken; spreads releases'],
      ['a|deadline', 'Release → finished by', 'the deadline_miss response'],
      ['a|budget', 'execution time per Job', 'the overrun response'],
      ['a|priority', '1–7, 7 most urgent', 'shared priorities allowed; earlier release first']], { s: 14, rh: 40 }) +
      frag(1, cap('The same numbers feed the analysis: the contract between the application and the proof.', 'a', 360)) +
      frag(2, t(500, 410, 'on the board, every slice of a Job counts, including its supervisor calls', { a: 'middle', s: 14, c: 'p' }) + t(500, 434, '(the demo\'s Budgets went up after the first measurements)', { a: 'middle', s: 13, c: 'd' })) });

  add({ s: 11, d: 35, ti: 'Two Tasks collide', b: 'S11.6',
    tech: 'Two Timelines (0–30 ms): offset 5 (no overlap) and offset 8 (tick\'s Release at 10 lands inside slow; slow\'s block splits). Terminal snippet s T S. Then priorities swapped: T after S, 1 ms late. Then the by-hand calculation, labelled as such.',
    mo: ['tick (P2, every 10 ms, 1 ms) and slow (P1, every 25 ms, 3 ms of work). Offset 5: slow 5–8; no tick lands inside.', 'Offset 8: tick\'s Releases at 10 and 60 land inside slow. The block splits; the Terminal shows s T S.', 'Swap the priorities: the T moves after the S, 1 ms late, well inside its deadline.', 'By hand, with the 3 ms of work: R_tick = 1, R_slow = 3 → 4 → 4.', 'Budget 2 ms with 3 ms of work: clean on QEMU; on the board END_JOB cuts it and S never prints.'],
    vo: "Add a second task, slow, every twenty-five milliseconds with three milliseconds of work. With an offset of five, the two never meet. Move it to eight, and tick's release at ten lands in the middle of slow's Job. Tick has the higher priority, so it preempts, and the terminal shows a T between slow's start and end markers. Swap the priorities and the T moves after the S, one millisecond late, still well inside its deadline.",
    why: 'The viewer sees preemption in their own terminal, then checks it with arithmetic.',
    svg: () => {
      const A = TL({ x: 40, y: 70, w: 600, t0: 0, t1: 30, lanes: [['tick', 'pa'], ['slow', 'pc']], lh: 44, tick: 5, lw: 60 });
      const B = TL({ x: 40, y: 230, w: 600, t0: 0, t1: 30, lanes: [['tick', 'pa'], ['slow', 'pc']], lh: 44, tick: 5, lw: 60 });
      return t(40, 62, 'offset 5', { s: 13, c: 'a', w: 700 }) + A.axis() + [0, 10, 20].map(v => A.rel(0, v) + A.job(0, v, v + 1)).join('') + A.rel(1, 5) + A.job(1, 5, 8) +
        frag(1, t(40, 222, 'offset 8', { s: 13, c: 'a', w: 700 }) + B.axis() + [0, 10, 20].map(v => B.rel(0, v) + B.job(0, v, v + 1)).join('') + B.rel(1, 8) + B.job(1, 8, 10) + B.job(1, 11, 12) + B.brk(1, 8, 12) +
          tty(680, 230, 280, 80, [[['s', 'pc'], [' T ', 'pa'], ['S', 'pc']]], { s: 22 })) +
        frag(2, t(680, 350, 'priorities swapped:', { s: 14, c: 'a', w: 700 }) + t(680, 374, 's S T  · tick 1 ms late (10 → 11)', { s: 14, m: 1, c: 'p' })) +
        frag(3, t(680, 70, 'by hand, with the 3 ms of work', { s: 13, c: 'd', it: 1 }) + t(680, 98, 'R_tick = 1', { s: 16, m: 1, c: 'pa' }) + t(680, 124, 'R_slow = 3 → 4 → 4', { s: 16, m: 1, c: 'pc' }) + check(900, 124)) +
        frag(4, t(40, 430, 'budget 2 ms, loop still 3 ms:  QEMU → clean  ·  board → END_JOB, S never prints', { s: 14, c: 'p' }));
    } });

  add({ s: 11, d: 35, ti: 'The event log, and where the Analyzer fits', b: 'S11.7, S11.8',
    tech: 'The safe state\'s loop over the log; a clean log of two events. A legend of kinds. Then slow with a 2 ms deadline: four kind-7 events; with STOP_PARTITION: 7 then 17 and tick\'s count freezes. Then the Analyzer card with the sensor/control before-after.',
    mo: ['The safe state walks the log (kind, Task, Partition). A clean run: kind 10 (operating end), kind 18 (safe state).', 'Kinds you\'ll meet: 1 panic · 2 MemManage · 6 overrun · 7 deadline miss · 9 MIT violation · 16 restart · 17 stop · 19 Job ended.', 'slow\'s deadline 2 ms: four kind-7 events. deadline_miss = STOP_PARTITION: one 7, then 17; tick\'s count freezes.', 'cargo xtask verify runs the Analyzer on the Task Model; it fails the job if any R > D.', 'Blocking comes from Critical Sections: a long low section is a deadline problem of the high Task. sensor\'s 8 ms section put control at exactly 10 ms; it\'s now 5 ms.'],
    vo: "The kernel keeps a log of events, and the safe state can read it. A clean run has exactly two: the operating time ended, and the safe state was entered. Give slow a two-millisecond deadline and there's a deadline miss for each of its four releases. Make misses stop the partition, and you get one miss, then a stop, and tick's counter freezes too. The verification job runs the Analyzer on the same numbers, and a resource held too long by a low task shows up as a deadline problem for a high one. That's exactly what happened in the demo.",
    why: 'Shows both kinds of evidence a viewer gets: the run-time log and the static analysis.',
    svg: () => tty(40, 60, 420, 120, ['events=2', '  kind 10  EV_OPERATING_END', '  kind 18  EV_SAFE_STATE'], { title: 'safe state report' }) +
      frag(1, [['1', 'panic'], ['2', 'MemManage'], ['6', 'overrun'], ['7', 'deadline miss'], ['9', 'MIT violation'], ['16', 'restart'], ['17', 'stop'], ['19', 'Job ended']].map(([k, n], i) =>
        pill(490 + (i % 4) * 118, 70 + Math.floor(i / 4) * 40, `${k} ${n}`, 'd', { s: 12, w: 110, h: 28 })).join('')) +
      frag(2, tty(40, 200, 420, 120, [[['7 7 7 7', 'r'], ['   four misses, one per Release', 'p']], '', [['7 ', 'r'], ['17', 'r'], ['   STOP_PARTITION: tick freezes too', 'p']]], { title: 'slow: deadline 2 ms' })) +
      frag(3, box(490, 200, 470, 90, 'a', { fo: 0.06 }) + t(506, 228, 'cargo xtask verify → the Analyzer', { s: 15, m: 1, w: 700 }) + t(506, 254, 'Task Model + WCET records (or placeholders)', { s: 13, c: 'p' }) + t(506, 276, 'fails the job if any R > D', { s: 13, c: 'r' })) +
      frag(4, box(40, 350, 920, 110, 'ru', { fo: 0.05 }) + t(56, 380, 'blocking comes from Critical Sections', { s: 16, c: 'ru', w: 700 }) +
        t(56, 408, 'a long section in a low Task shows up as a deadline problem of the high Task', { s: 14, c: 'p' }) +
        t(56, 438, 'demo: sensor\'s 8 ms section put control at exactly its 10 ms deadline → now 5 ms', { s: 14, c: 'a' })) });

  /* ============ S12 · Sharing for real ============ */
  add({ s: 12, d: 35, ti: 'Declaring Resources, and lock as a closure', b: 'S12.1, S12.2',
    tech: 'The small declaration with two Resources, a Signal and three Tasks; Ceiling badges compute to 7 and 7. Then the alpha body: lock closures highlighted as Critical Sections, with the supervisor-call sequence as a caption. Then a re-lock turning red: E0499.',
    mo: ['resource state, resource other, signal tick; alpha (7) uses both and raises tick; beta (5) uses state; gamma is sporadic on tick.', 'Ceilings: state → 7 (alpha, beta) · other → 7 (alpha alone).', 'cx.state.lock(|s| *s += 1): the closure is the Critical Section. The Kernel checks, raises the bar, runs it, lowers the bar.', 'Locking state inside its own closure: E0499, a borrow error, not a run-time deadlock. Nested locks on different Resources unwind last-in, first-out.'],
    vo: "Here are two resources, a signal and three tasks. The generator computes each ceiling from the tasks that use it: both come out at seven. In the body, lock takes a closure, and the closure is the Critical Section. The lock is a kernel call: it checks that this task declared the resource, raises the bar, runs the closure and lowers the bar again. Try to lock the same resource inside its own closure, and you get a borrow error at compile time, not a deadlock at run time.",
    why: 'The Ceiling and the Critical Section, as the viewer will actually write them.',
    svg: () => rs(30, 60, ['resource state: u32 = 0;', 'resource other: u32 = 0;', 'signal tick;', 'task alpha (periodic, period = 10.ms(), …, priority = 7,', '            resources = [state, other], raises = [tick]);', 'task beta  (periodic, period = 20.ms(), …, priority = 5, resources = [state]);', 'task gamma (sporadic, signal = tick, mit = 5.ms(), …, priority = 3);'], { s: 12.5 }) +
      frag(1, pill(700, 64, 'state: Ceiling 7', 'ru', { s: 13 }) + pill(700, 102, 'other: Ceiling 7', 'ru', { s: 13 })) +
      frag(2, rs(30, 250, ['pub fn alpha(mut cx: rsk_ctx::Alpha) {', '    Mutex::lock(&mut cx.state, |s| *s += 1);', '    let n = cx.other.lock(|o| { *o += 1; *o });', '    if n > 3 { let _ = cx.tick.raise(); }', '}'], { s: 13, hl: [1, 2], hc: 'ru' }) +
        t(560, 290, 'lock = a supervisor call:', { s: 14, c: 'ru', w: 700 }) + t(560, 314, 'check the declaration → raise the bar\n→ run the closure → lower the bar', { s: 14, c: 'p' })) +
      frag(3, box(30, 420, 940, 64, 'r', { fo: 0.1 }) + t(46, 446, 'cx.state.lock(|s| cx.state.lock(|t| …))', { s: 14, m: 1, c: 'r' }) +
        t(46, 470, 'error[E0499]: a borrow error at compile time, not a deadlock at run time', { s: 13, c: 'r', w: 700 })) });

  add({ s: 12, d: 55, ti: 'The ceiling at work', b: 'S12.3',
    tech: 'Two stacked Timelines (8–20 ms), same three Tasks: alpha (P7, every 10 ms), mid (P6, offset 11, 5 ms), beta (P5, offset 9, holds state 9–12). Mutex world: alpha preempts, blocks, mid runs 11–16, alpha finishes ~18. SRP world: alpha and mid both wait; beta unlocks at 12; alpha 12–13, mid 13–18. Then the in_cs counter and the invariant. Numbers are ours (see OUTLINE Appendix A).',
    mo: ['alpha (7), mid (6, no Resources), beta (5, holds state 9–12). Released: beta at 9, alpha at 10, mid at 11.', 'With a mutex: alpha blocks on the lock, mid runs 11–16, beta finishes its section, alpha finishes at 18. Response 8 ms.', 'With SRP: at 10 alpha (7) is not above the bar (7); at 11 mid (6) isn\'t either. beta unlocks at 12; alpha 12–13; mid 13–18. Response 3 ms.', 'alpha\'s blocking: 2 ms, whatever mid does. The demo counts these moments as blocked_releases, via an in_cs flag.', 'invariant |v: u32| v@ <= 1: optional, for the prover, later.'],
    vo: "Let's watch the ceiling work, side by side with a mutex. Beta takes the shared state at nine. Alpha is released at ten, and a middle task, mid, at eleven. With a mutex, alpha blocks on the lock, mid barges in and runs for five milliseconds, and alpha finishes at eighteen. With the ceiling, neither alpha nor mid may start while beta holds the state. Beta unlocks at twelve, alpha runs at once and finishes at thirteen, then mid. Alpha's blocking is two milliseconds, whatever mid does.",
    why: 'The payoff of S5: the same scenario, both policies, real Task names.',
    svg: () => {
      const L = [['alpha 7', 'pa'], ['mid 6', 'pb'], ['beta 5', 'pc']];
      const A = TL({ x: 40, y: 70, w: 600, t0: 8, t1: 20, lanes: L, lh: 38, tick: 2, lw: 80 });
      const B = TL({ x: 40, y: 290, w: 600, t0: 8, t1: 20, lanes: L, lh: 38, tick: 2, lw: 80 });
      const base = T => T.axis() + T.rel(2, 9) + T.rel(0, 10) + T.rel(1, 11);
      return t(40, 62, 'with a mutex', { s: 14, c: 'r', w: 700 }) + base(A) + t(40, 282, 'with SRP', { s: 14, c: 'g', w: 700 }) + base(B) +
        frag(1, A.job(2, 9, 10, { cs: [9, 10] }) + A.job(0, 10, 10.3) + cross(A.X(10.3) + 10, A.by(0) + 15, 'r', 15) + A.job(2, 10.3, 11, { cs: [10.3, 11] }) + A.job(1, 11, 16) + A.job(2, 16, 17.3, { cs: [16, 17.3] }) + A.job(0, 17.3, 18.3) +
          t(A.X(18.3) + 8, A.by(0) + 15, 'done at ~18', { s: 12, c: 'r', w: 700 })) +
        frag(2, B.job(2, 9, 12, { cs: [9, 12] }) + B.job(0, 12, 13) + B.job(1, 13, 18) + t(B.X(13) + 8, B.by(0) + 15, 'done at 13', { s: 12, c: 'g', w: 700 }) +
          ladder(790, 290, { h: 26, w: 120, ceil: 7, cl: 'Ceiling', tasks: { 7: ['alpha', 'pa'], 6: ['mid', 'pb'], 5: ['beta', 'pc'] }, pend: [7, 6] }).replace(/font-size="13"/g, 'font-size="10"')) +
        frag(3, B.span(10, 12, 'blocking 2 ms', 'ru') + t(680, 110, 'in_cs flag: beta sets it during\nits section; alpha reads it.\nThe demo reports the count\nas blocked_releases.', { s: 13, c: 'p' })) +
        frag(4, t(680, 220, 'resource in_cs: u32 = 0', { s: 12, m: 1 }) + t(680, 238, '    invariant |v: u32| v@ <= 1;', { s: 12, m: 1, c: 'l' }) + t(680, 258, 'optional: for the prover, later', { s: 12, c: 'd' }));
    } });

  add({ s: 12, d: 45, ti: 'Signals', b: 'S12.4',
    tech: 'A Timeline: alpha raises tick (a lilac lightning glyph), gamma is released. When gamma is more urgent it runs at once; when less, after the raiser ends. A raise inside the MIT returns false (red), with a kind-9 event. Two numbered examples side by side.',
    mo: ['A Signal is the software release source: cx.tick.raise() releases gamma.', 'It takes effect at once if gamma is more urgent than the raiser, or after the raising Job ends if it\'s less.', 'A raise inside gamma\'s MIT is deferred: raise returns false, the log gets kind 9. Too many in a row: the fault response.', 'Demo: control raises every 30 ms vs echo\'s 20 ms MIT — all accepted. Small example: every 10 ms vs 5 ms — all accepted; MIT 15 ms — some deferred.'],
    vo: "A signal is the software way to release a sporadic task. Alpha calls raise, and gamma is released. If gamma is more urgent, it runs at once; if not, it runs after alpha's Job ends. Raise inside gamma's minimum inter-arrival time, and the release is deferred: raise returns false so the raiser knows, and the log records it. Too many deferrals in a row and the partition's fault response fires.",
    why: 'Completes the set of release sources: clock, interrupt, signal.',
    svg: () => {
      const T = TL({ x: 40, y: 80, w: 920, t0: 0, t1: 40, lanes: [['alpha 7', 'pa'], ['gamma 3', 'pb']], lh: 56, tick: 5, lw: 80 });
      return T.axis() + [0, 10, 20, 30].map(v => T.rel(0, v) + T.job(0, v, v + 1)).join('') +
        t(T.X(0.6), T.Y(0) + 10, 'raise', { a: 'middle', s: 11, c: 'l', w: 700 }) + T.rel(1, 1, 'l') + T.job(1, 1, 2) +
        frag(1, t(40, 240, 'more urgent than the raiser → at once  ·  less urgent → after the raising Job ends', { s: 14, c: 'p' })) +
        frag(2, t(T.X(10.6), T.Y(0) + 10, 'raise → false', { a: 'middle', s: 11, c: 'r', w: 700 }) + T.rel(1, 11, 'r') + pill(T.X(11) + 8, T.Y(1) + 8, 'kind 9', 'r', { s: 11, h: 22 }) +
          t(40, 268, 'inside the MIT: deferred; raise returns false; too many in a row → the fault response', { s: 14, c: 'r' })) +
        frag(3, box(40, 300, 440, 120, 'pa', { fo: 0.05 }) + t(56, 328, 'demo', { s: 14, c: 'pa', w: 700 }) + t(56, 354, 'control raises tick every 30 ms\necho\'s MIT: 20 ms → every raise accepted', { s: 14, c: 'p' }) +
          box(520, 300, 440, 120, 'pb', { fo: 0.05 }) + t(536, 328, 'small example', { s: 14, c: 'pb', w: 700 }) + t(536, 354, 'alpha raises every 10 ms; MIT 5 ms → all accepted\nMIT 15 ms → some raises deferred', { s: 14, c: 'p' }) +
          t(500, 450, '(exact deferral counts: checked against a run before narrating)', { a: 'middle', s: 12, c: 'd', it: 1 }));
    } });
})(typeof window !== 'undefined' ? window : globalThis);
