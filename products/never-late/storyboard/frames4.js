/* Storyboard frames, S13–S16, then frame numbers and totals (see frames.js for the format). */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, stamp, check, cross, spark, rs, tty, letters, TL, ladder, meter, memmap, mailbox, scard, chip, devboard, panel, note, wheel } = D;
  const { SECTIONS, hd, cap, path, tbl, pause } = G.SB_H;
  const add = f => G.SB_F.push(f);

  /* ============ S13 · Interrupts, walls and conversations ============ */
  add({ s: 13, d: 35, ti: 'An interrupt-released Task', b: 'S13.1',
    tech: 'Peripheral names per board as chips (QEMU, nRF52840; Kernel-owned greyed). part1\'s window at 0x40002000. The intake sequence as a rust strip of five boxes, then the Job\'s acknowledge, then the unmask. The pulse_source code beside it.',
    mo: ['Each owned peripheral becomes an MPU window only its Partition can reach. QEMU: CMSDK_TIMER0/1, CMSDK_DUALTIMER, CMSDK_UART0/1, CMSDK_GPIO0. nRF52840: GPIOTE, P0, SPIM0, TIMER1, RTC1, PWM0, SAADC, UARTE0.', 'part1: peripherals = [CMSDK_DUALTIMER] → a 4 KiB window at 0x40002000. pulse binds the timer\'s interrupt, MIT 15 ms.', 'Intake: take the interrupt → timestamp → mask the line → check the MIT → release pulse.', 'The Job acknowledges the event itself (TIMER1_INTCLR); the line unmasks after the MIT. log starts the timer at 18 ms per tick: every event accepted.'],
    vo: "A partition lists the peripherals it owns, and each becomes a window in the memory protection unit that only that partition can reach. Here, part1 owns the dual timer, and pulse is bound to its interrupt. When it fires, the kernel's intake handler takes it, timestamps it, masks the line, checks the minimum inter-arrival time, and releases pulse. The Job acknowledges the event in the timer itself, because the kernel knows nothing about the timer's registers. The timer ticks every eighteen milliseconds, longer than the fifteen-millisecond MIT, so every event is accepted.",
    why: 'The third release source, end to end.',
    svg: () => {
      const q = ['CMSDK_TIMER0', 'CMSDK_TIMER1', 'CMSDK_DUALTIMER', 'CMSDK_UART0', 'CMSDK_UART1', 'CMSDK_GPIO0'], n = ['GPIOTE', 'P0', 'SPIM0', 'TIMER1', 'RTC1', 'PWM0', 'SAADC', 'UARTE0'];
      return t(40, 62, 'QEMU', { s: 13, c: 's', w: 700 }) + q.map((p, i) => pill(100 + i * 140, 46, p, i === 2 ? 'pc' : 's', { s: 11, h: 24, w: 132, m: 1 })).join('') +
        t(40, 98, 'nRF52840', { s: 13, c: 's', w: 700 }) + n.map((p, i) => pill(124 + i * 82, 82, p, 's', { s: 11, h: 24, w: 76, m: 1 })).join('') + t(800, 98, '… Kernel owns the rest', { s: 12, c: 'ru' }) +
        frag(1, box(40, 130, 300, 70, 'pc', { fo: 0.06 }) + t(56, 156, 'part1 · peripherals = [CMSDK_DUALTIMER]', { s: 12, m: 1 }) + t(56, 182, 'window 0x40002000 · 4 KiB', { s: 13, c: 'pc', m: 1, w: 700 }) +
          t(360, 160, 'task pulse (sporadic, binds = CMSDK_DUALTIMER, mit = 15.ms(), …)', { s: 12, m: 1, c: 'p' })) +
        frag(2, ['interrupt', 'timestamp', 'mask line', 'check MIT', 'release pulse'].map((s, i) => box(40 + i * 150, 230, 136, 50, 'ru', { l: s, ls: 14 }) + (i < 4 ? arr(178 + i * 150, 255, 188 + i * 150, 255, 'ru', { h: 6 }) : '')).join('')) +
        frag(3, rs(40, 310, ['pub fn pulse(mut cx: rsk_ctx::Pulse) {', '    pulse_source::acknowledge();   // TIMER1_INTCLR = 1', '    cx.count.with(|c| *c = c.saturating_add(1));', '}'], { s: 13, hl: [1] }) +
          t(620, 330, 'the Job acknowledges the event itself:\nthe Kernel knows nothing about\nthe timer\'s registers', { s: 13, c: 'p' }) +
          t(620, 400, 'line unmasks one MIT after the event', { s: 13, c: 'ru' }) + t(40, 450, 'log starts the timer in its first Job: 18 ms per tick > 15 ms MIT → every event accepted', { s: 14, c: 'g' }));
    } });

  add({ s: 13, d: 35, ti: 'Too often, and why 15 ms', b: 'S13.2, S13.3',
    tech: 'Top: the timer at 10 ms; events inside the MIT go dashed (deferred); pulse\'s lane thins while the other lanes stay green. Bottom: a Timeline explaining pulse\'s 15 ms deadline (sensor with its section above it, control twice in the window); two failed stamps; the current analysed figure. Footnote: the nRF52840 trigger.',
    mo: ['Timer at 10 ms: events inside the MIT are deferred; pulse runs less often; every other lane keeps its deadlines. (Narrate qualitatively until the run is checked.)', 'Why 15 ms for a sub-millisecond Job? sensor (higher priority) can run with its section held; control lands twice in any 15 ms.', 'Tried 2 ms: a miss at every Release that met sensor\'s section. Tried 10 ms: the Analyzer rejected the set.', 'Today\'s analysis: about 12.8 ms (placeholder timing). Under 15 ✓. On the nRF52840 the same Task is released by a GPIOTE edge on P1.01.'],
    vo: "Make the timer fire every ten milliseconds, faster than the MIT, and events start getting deferred: pulse runs less often, and every other task keeps its deadlines. That's the kernel protecting the system from a peripheral that fires too often. And why does pulse, whose Job takes well under a millisecond, have a fifteen-millisecond deadline? Because a higher-priority task can run for several milliseconds first. Two milliseconds gave a miss every time they met; ten made the Analyzer reject the set. This is response-time analysis telling you the deadline you can actually promise.",
    why: 'The best real example of the analysis shaping a declaration.',
    svg: () => {
      const T = TL({ x: 40, y: 70, w: 560, t0: 0, t1: 60, lanes: [['timer', 'pc'], ['pulse', 'pc'], ['control', 'pa']], lh: 38, tick: 10, lw: 76 });
      const W = TL({ x: 40, y: 300, w: 560, t0: 0, t1: 15, lanes: [['control', 'pa'], ['sensor', 'pa'], ['pulse', 'pc']], lh: 38, tick: 5, lw: 76 });
      return T.axis() + [0, 10, 20, 30, 40, 50].map(v => line(T.X(v), T.Y(0) + 10, T.X(v), T.Y(0) + 28, 'pc', { sw: 2.5 })).join('') +
        [0, 15, 30, 45].map(v => T.job(1, v, v + 1.2)).join('') + [10, 40].map(v => T.job(1, v, v + 1.2, { dash: 1, fo: 0.1, op: 0.5 })).join('') +
        [0, 10, 20, 30, 40, 50].map(v => T.job(2, v, v + 1)).join('') + t(640, 140, 'events inside the MIT: deferred\npulse runs less often\nother lanes: every deadline met ✓', { s: 13, c: 'p' }) +
        frag(1, W.axis() + W.job(1, 0, 5, { cs: [0, 5] }) + W.job(0, 5, 6) + W.job(0, 10, 11) + W.rel(2, 0, 'pc') + W.job(2, 6, 7) + W.dl(2, 15) +
          t(640, 320, 'pulse\'s Job: well under 1 ms', { s: 13, c: 'pc' })) +
        frag(2, stamp(700, 380, '2 ms: misses', 'r', { s: 13 }) + stamp(860, 380, '10 ms: rejected', 'r', { s: 13 })) +
        frag(3, t(640, 438, 'analysis today: ≈ 12.8 ms (placeholder) ✓ < 15', { s: 13, c: 'g', w: 700 }) +
          t(40, 520, 'on the nRF52840: released by a GPIOTE edge on P1.01; a cargo feature swaps the source, the declaration stays', { s: 12, c: 'd' }));
    } });

  add({ s: 13, d: 20, ti: 'A second Partition, and a stray write', b: 'S13.4',
    tech: 'Memory Map with three Partitions in their hues. A level-B Job writes to 0x4000_2000, part1\'s timer window: arrow, red spark, kind-2 chip on the writer. part1\'s count keeps ticking green.',
    mo: ['A second Partition: another partition block, its own crate and manifest, its own disjoint rooms. The only way across is an Endpoint.', 'A level-B Task does rsk::mmio::write(0x4000_2000, 0): part1\'s timer.', 'MemManage (kind 2), charged to the writer. part1 carries on unaffected.'],
    vo: "A second partition is just another partition block, with its own crate and its own memory. Partitions share nothing. So when a task in the level-B partition writes to the timer that part1 owns, it hits a wall. The fault is charged to the writer, its own response applies, and part1 carries on as if nothing happened.",
    why: 'Spatial partitioning demonstrated, not just described.',
    svg: () => {
      const rooms = [{ l: 'part0 RAM', h: 50, c: 'pa' }, { l: 'part1 RAM', h: 50, c: 'pc' }, { l: 'part2 RAM', h: 50, c: 'pb' }, { gap: 24 }, { l: 'part1 window 0x40002000', h: 40, c: 'pc' }];
      const ys = memmap.ys(90, rooms);
      return memmap(560, 90, rooms, { w: 260 }) + box(40, 100, 300, 100, 'pb', { fo: 0.06 }) + t(56, 130, 'part2 · level B', { s: 16, w: 700, c: 'pb' }) + t(56, 156, 'own crate, own manifest,\nown disjoint rooms', { s: 13, c: 'p' }) +
        frag(1, rs(40, 240, ['rsk::mmio::write(0x4000_2000, 0);'], { s: 14 }) + arr(380, 255, 552, ys[4] + 20, 'r')) +
        frag(2, spark(560, ys[4] + 20, 'r', 16) + pill(40, 320, 'kind 2 · MemManage · charged to part2', 'r', { s: 13 }) + t(560, 360, 'part1: count=9 … 10 … 11 ✓', { s: 14, c: 'g', m: 1 }));
    } });

  add({ s: 13, d: 30, ti: 'A plain Endpoint', b: 'S13.5',
    tech: 'The endpoint line; send and drain code beside the Mailbox. Capacity 4: four cards accumulate and drain. Capacity 2: two bounce back per 40 ms. PeerChanged note. Then the validation turnstile on the C→A direction.',
    mo: ['endpoint telemetry: u32 { ctl => part0.control, sink => part1.log ops = 4 } capacity = 4, payload = 4;', 'control sends every 10 ms (match on Ok / PeerChanged / full); log drains up to four every 40 ms. Capacity 4 is exactly enough.', 'Capacity 2: two sends refused per period; control is never delayed. PeerChanged: the other side restarted.', 'Lower → higher needs validate = crate::f, a total fn(&T) -> bool. A rejection is the sender\'s fault. ctl declares one because the C→A direction exists.'],
    vo: "Here's a real endpoint. Control sends its count every ten milliseconds; log drains up to four messages every forty. Four messages pile up between drains, so a capacity of four is exactly enough. Make it two, and two sends a period are refused. Control is never delayed; it just learns its message wasn't taken. And because this channel can carry data from level C up to level A, the receiving role names a validation function, and a rejected message counts as a fault of the sender.",
    why: 'Endpoints with real numbers, and the validation rule in context.',
    svg: () => rs(30, 50, ['endpoint telemetry: u32 { ctl => part0.control, sink => part1.log ops = 4 }', '    capacity = 4, payload = 4;'], { s: 12.5 }) +
      frag(1, rs(30, 130, ['match cx.telemetry.send(&cx.count.get()) {', '    Ok(()) => {}', '    Err(rsk::SendError::PeerChanged) => { /* peer restarted */ }', '    Err(_) => cx.telemetry_full.with(|f| *f = f.saturating_add(1)),', '}'], { s: 11.5, title: 'control' }) +
        mailbox(620, 150, 4, 4, { c: 'pa', lab: ['10', '20', '30', '40'] }) + t(706, 236, 'messages from 10, 20, 30, 40 ms', { a: 'middle', s: 12, c: 'd' })) +
      frag(2, mailbox(620, 290, 2, 2, { c: 'pa', l: 'capacity 2' }) + stamp(820, 318, 'Full ×2', 'r', { s: 13 }) + t(620, 378, 'control is never delayed', { s: 13, c: 'g' }) +
        t(30, 290, 'PeerChanged: the other Partition restarted or stopped;\nstale state is never mistaken for fresh messages', { s: 13, c: 'p' })) +
      frag(3, box(30, 420, 940, 70, 'g', { fo: 0.06 }) + t(46, 448, 'validate = crate::f   — a total fn(&T) -> bool on the receiving role', { s: 14, m: 1, c: 'g' }) +
        t(46, 474, 'lower → higher level only · a rejected message is a fault of the sender\'s Partition', { s: 13, c: 'p' })) });

  add({ s: 13, d: 35, ti: 'A Protocol in code', b: 'S13.6',
    tech: 'The endpoint declaration line, then role a\'s body with each arm highlighted in turn, with the matching typestate card lit beside it. Then a one-line note about role b and the two misuses that fail to compile.',
    mo: ['endpoint ping: protocol Ping { a => part0.alpha, b => part0.beta } capacity = 1, payload = 8;', 'take the state; in S0, send_req: success → S1, failure → S0 handed back inside the error.', 'In S1, try_recv: Rep → S0; Empty / Unexpected / Rejected → S1 handed back; PeerChanged → start over at S0.', 'store the next state. b mirrors it. Reusing a state, or calling a missing method: compile errors. Forgetting store: kind 12 at run time.'],
    vo: "In code, each Job takes the role's state out of its slot, does one step, and stores the next state back. In state zero, send a request: on success you hold a state-one value; on failure, the state-zero value comes back inside the error, so nothing is lost. In state one, try to receive: a reply takes you back to zero; an error hands state one back; and if the other partition restarted, the conversation starts over. Every arm ends in a state that gets stored.",
    why: 'The typestate API as the viewer will write it.',
    svg: () => {
      const L = ['let next = match cx.ping.take(State::Empty) {', '    State::S0(a) => match a.send_req(1) {', '        Ok(a1) => State::S1(a1),', '        Err(NotSent::Full(a0)) | Err(…(a0)) => State::S0(a0),', '    },', '    State::S1(a) => match a.try_recv() {', '        Ok(RecvS1::Rep(_, a0)) => State::S0(a0),', '        Err(NotReceived::Empty(a1)) | … => State::S1(a1),', '        Err(NotReceived::PeerChanged(a0)) => State::S0(a0),', '    },', '    other => other,', '};', 'cx.ping.store(next);'];
      const H = hl => rs(30, 90, L, { s: 12, only: 'hl', hl });
      return rs(30, 40, ['endpoint ping: protocol Ping { a => part0.alpha, b => part0.beta } capacity = 1, payload = 8;'], { s: 11.5 }) +
        rs(30, 90, L, { s: 12 }) +
        frag(1, D.fragOut(2, H([0, 1, 2, 3])) + D.fragOut(2, scard(700, 110, 'S0', ['send_req(u32)', 'send_stop()'], { w: 220 }))) +
        frag(2, D.fragOut(3, H([5, 6, 7, 8])) + D.fragOut(3, scard(700, 110, 'S1', ['try_recv()', null], { w: 220 }))) +
        frag(3, H([12]) + t(560, 400, 'b mirrors it.\nUsing a state twice, or a method the state\nlacks: compile errors (protocol_state,\nprotocol_reuse). Forgetting store: kind 12.', { s: 13, c: 'p' }));
    } });

  add({ s: 13, d: 25, ti: 'Starting from a skeleton', b: 'S13.7',
    tech: 'gen/skeletons/ping_a.rs on the left with todo!()s in amber; the filled copy on the right, the todo!()s fading one by one and the allow attribute going with the last. Notes about copies and regeneration; a footnote about triangle, after and chain.',
    mo: ['cargo xtask gen also writes gen/skeletons/ping_a.rs: every state, every message, every failure, a todo!() wherever the decision is yours. It compiles as it stands.', 'Fill it in: one send_req(1); store each Rep in state. The todo!()s go, and the allow goes with the last. Every error arm stays as generated.', 'No build reads gen/skeletons/; gen rewrites it. Edit a copy: after a protocol change, the fresh skeleton shows what your copy must now cover.', 'Same machinery, more roles: triangle (three parties), after = gating (call the gating role first), chain deadlines.'],
    vo: "You don't have to write that match from nothing. The generator also writes a skeleton for every role: an arm for every state, every message and every way a step can fail, with a to-do wherever the decision is yours. It compiles as it stands. Copy it, and fill in the to-dos one at a time. And when the protocol changes, the fresh skeleton shows you which states your copy now has to cover.",
    why: 'The practical way in to protocols.',
    svg: () => rs(30, 60, ['#[allow(unreachable_code, unused_variables, …)]', 'pub fn ping_a(cx: &mut rsk_ctx::Alpha) {', '  // S0: send Req or Stop to `b`.', '  State::S0(role) => {', '    if todo!("whether to send Req") {', '      match role.send_req(todo!("the Req payload: u32")) {', '  // S1: receive Rep from `b`.', '    Ok(RecvS1::Rep(m, s0)) => {', '      todo!("use the Rep payload `m`: u32");'], { s: 11.5, title: 'gen/skeletons/ping_a.rs', hl: [4, 5, 8] }) +
      frag(1, arr(470, 160, 520, 160, 'l') + rs(530, 60, ['pub fn ping_a(cx: &mut rsk_ctx::Alpha) {', '  // S0: send Req to `b`.', '  State::S0(role) => match role.send_req(1) {', '  // S1: receive Rep from `b`.', '    Ok(RecvS1::Rep(m, s0)) => {', '      cx.state.lock(|v| *v = m);', '      State::S0(s0)'], { s: 11.5, title: 'your copy, filled in', hl: [2, 5], hc: 'g' })) +
      frag(2, t(30, 330, 'no build reads gen/skeletons/ · gen rewrites it on every change', { s: 14, c: 'p' }) + t(30, 356, 'edit a copy: after a protocol change, the fresh skeleton shows what to cover', { s: 14, c: 'a' })) +
      frag(3, t(30, 420, 'same machinery, more roles:  triangle (three parties)  ·  after = gating (call the gating role first)  ·  chain deadlines', { s: 13, c: 'd' })) });

  /* ============ S14 · The whole system ============ */
  add({ s: 14, d: 30, ti: 'The demo', b: 'S14.1',
    tech: 'The seven-Task table builds row by row, rows tinted by Partition hue. Then three annotations: rate-monotonic priorities (with pulse\'s deliberate exception), level responses, validation on upward messages.',
    mo: ['Everything at once: three Partitions at three levels, seven Tasks, two Resources with invariants, a Signal, a timer-bound Task, an FPU Task, EasyDMA, one plain and four Protocol Endpoints, a chain deadline.', 'The seven Tasks, by priority.', 'Rate-monotonic (10, 20, 25, 40, 100 ms), sporadics slotted by MIT — pulse below sensor on purpose.', 'Level A: RECORD_AND_CONTINUE; the others END_JOB. Every message from level C upward is validated.'],
    vo: "The demo puts everything together: three partitions at three levels, seven tasks, shared resources with invariants, a signal, a timer-driven task, a floating-point task, a DMA request, five endpoints and an end-to-end deadline. The priorities are rate-monotonic, with one deliberate exception that the declaration's comments explain. The most trusted partition may finish an overrunning Job; the others are cut off. And every message travelling upward is validated. Nearly every number in this declaration was changed at least once after a measurement or an analysis.",
    why: 'The capstone application, read as a whole.',
    svg: () => t(40, 60, '3 Partitions · 7 Tasks · 2 Resources with invariants · a Signal · a timer Task · an FPU Task · EasyDMA · 5 Endpoints · a chain', { s: 13, c: 'd' }) +
      frag(1, tbl(40, 100, [{ w: 110, m: 1 }, { w: 150 }, { w: 60, a: 'middle' }, { w: 330 }, { w: 70, a: 'middle', m: 1 }], [
        ['Task', 'Partition', 'Prio', 'Release', 'letter'],
        ['pa|control', 'pa|part0 (A)', '7', 'every 10 ms', 'pa|A'], ['pa|echo', 'pa|part0 (A)', '6', 'sporadic · Signal tick · MIT 20 ms', 'pa|E'],
        ['pa|sensor', 'pa|part0 (A)', '5', 'every 20 ms, offset 5 · holds state 5 ms', 'pa|B'], ['pc|pulse', 'pc|part1 (C)', '4', 'sporadic · dual timer · MIT 15 ms', 'pc|D'],
        ['pb|filter', 'pb|part2 (B)', '3', 'every 25 ms · FPU', 'pb|F'], ['pc|log', 'pc|part1 (C)', '2', 'every 40 ms', 'pc|C'], ['pb|sampler', 'pb|part2 (B)', '1', 'every 100 ms · EasyDMA', 'pb|G']], { s: 14, rh: 36 })) +
      frag(2, t(800, 130, 'rate-monotonic\n10 · 20 · 25 · 40 · 100 ms\nsporadics by MIT\n(pulse below sensor\non purpose)', { s: 13, c: 'a' })) +
      frag(3, t(40, 420, 'A: RECORD_AND_CONTINUE · B, C: END_JOB · every upward message validated', { s: 14, c: 'p' }) + path('apps/p1-demo/decl/src/lib.rs: nearly every number was changed after a measurement or an analysis')) });

  add({ s: 14, d: 40, ti: 'The run, decoded', b: 'S14.2',
    tech: 'The Terminal replays the real run; a legend pins each letter to its Task. The first four letters drop onto lanes at 0 ms in priority order, then control at 10 ms. Counters tick green. Then --flood: the lower Partition flashes red with restarts, control\'s lane stays green.',
    mo: ['The run, with a legend: A control · E echo · B sensor · D pulse · F filter · C log · G sampler.', 'At 0 ms: control, filter, log, sampler, in priority order. Then control at 10 ms.', 'Counters against expectations: control=20, blocked_releases=9, filter=8, … RSK-OK. Plus an FP check, an injected rejection and its Partition stop, two injected protocol violations.', 'cargo xtask qemu --flood: every reply invalid. The lower Partition restarts again and again; control keeps every deadline.'],
    vo: "Now the letters make sense. Each one is a Job finishing. At zero milliseconds, control, filter, log and sampler all run, in priority order, then control again at ten. The safe state checks every counter: twenty control Jobs, nine blocked releases, eight filter Jobs, and more. And with the flood option, every reply is invalid: the lower partition is rejected and restarted again and again, and control keeps every deadline. That's temporal partitioning made concrete.",
    why: 'Closes the loop opened in the cold open, and shows isolation under stress.',
    svg: () => {
      const run = 'AFCGABDAEABFDACAEBFDAABDFAECABDAFGAEBDACABDFAEDABFADCAEBFAA';
      const T = TL({ x: 560, y: 70, w: 400, t0: 0, t1: 12, lanes: [['control', 'pa'], ['filter', 'pb'], ['log', 'pc'], ['sampler', 'pb']], lh: 34, tick: 2, lw: 76 });
      return tty(40, 60, 480, 110, [letters(run.slice(0, 30)), letters(run.slice(30))]) +
        [['A', 'control'], ['E', 'echo'], ['B', 'sensor'], ['D', 'pulse'], ['F', 'filter'], ['C', 'log'], ['G', 'sampler']].map(([k, n], i) => pill(40 + i * 69, 184, `${k} ${n}`, D.P[{ A: 'pa', E: 'pa', B: 'pa', D: 'pc', F: 'pb', C: 'pc', G: 'pb' }[k]], { s: 10, h: 22, w: 66 })).join('') +
        frag(1, T.axis({ s: 12 }) + T.job(0, 0, 1, { l: 'A' }) + T.job(1, 1, 2.2, { l: 'F' }) + T.job(2, 2.2, 3.6, { l: 'C' }) + T.job(3, 3.6, 4.4, { l: 'G' }) + T.job(0, 10, 11, { l: 'A' })) +
        frag(2, tty(40, 230, 480, 200, [[['control=20', 'g']], [['blocked_releases=9', 'g']], [['filter=8', 'g']], 'protocol_violations=2', 'pingpong_rejected=1', '…', [['RSK-OK', 'g']]], { title: 'safe state' })) +
        frag(3, box(560, 260, 400, 170, 'r', { fo: 0.05 }) + t(576, 290, 'cargo xtask qemu --flood', { s: 14, m: 1, w: 700 }) + t(576, 316, 'every reply invalid', { s: 13, c: 'p' }) +
          [0, 1, 2, 3, 4].map(i => pill(576 + i * 74, 330, '↻', 'r', { s: 14, w: 60, h: 26 })).join('') + t(576, 384, 'control: every deadline met', { s: 15, c: 'g', w: 700 }) + check(830, 386) +
          t(576, 412, 'temporal partitioning, made concrete', { s: 13, c: 'a' }));
    } });

  add({ s: 14, d: 25, ti: "The Analyzer's verdict", b: 'S14.3',
    tech: 'A report card for control with its terms; a bar of R against D with a thin green sliver of slack. Then a large amber PLACEHOLDER stamp. Caption with where the report lives.',
    mo: ['control: C 25,000 · B 212,500 (from sensor\'s section) · overheads 12,200 · R 249,700 cycles vs D 250,000.', 'Slack: 300 cycles, 12 µs. PASS, utilisation 89%.', 'PLACEHOLDER TIMING: NOT EVIDENCE. Real numbers come from the rig.', 'target/xtask-verify/evidence/ (analysis-rta-*) · cargo run -p rsk-analyzer … --placeholders.'],
    vo: "Here's the Analyzer's verdict on the most urgent task. Its own work, the blocking from sensor's critical section, the kernel's overheads: two hundred and forty-nine thousand seven hundred cycles, against a deadline of two hundred and fifty thousand. Twelve microseconds of slack, on paper. And notice the stamp: these are placeholder timings. The real numbers come from measuring the hardware.",
    why: 'Shows the real report, honestly labelled.',
    svg: () => {
      const W = 800, x0 = 80, sc = W / 250000;
      return panel(40, 50, 920, ['part0.control (level A, Priority 7): T=250000 D=250000', '  C=25000  B=212500 (from part0.sensor#cs:state)  O=8400  J=500  + intake/housekeeping 3300', '  R=249700  schedulable  slack=300'], { title: 'rsk analysis report — result: PASS', s: 13 }) +
        `<rect x="${x0}" y="210" width="${n(25000 * sc)}" height="34" fill="${D.P.pa}" opacity=".8"/><rect x="${x0 + n(25000 * sc)}" y="210" width="${n(212500 * sc)}" height="34" fill="${D.P.ru}" opacity=".7"/>` +
        `<rect x="${x0 + n(237500 * sc)}" y="210" width="${n(12200 * sc)}" height="34" fill="${D.P.s}" opacity=".7"/>` + line(x0 + W, 196, x0 + W, 258, 'a', { sw: 3 }) +
        t(x0 + 40, 272, 'C', { a: 'middle', s: 12, c: 'pa' }) + t(x0 + 360, 272, 'B: sensor\'s section', { a: 'middle', s: 12, c: 'ru' }) + t(x0 + W - 20, 272, 'O, J', { a: 'end', s: 12, c: 's' }) + t(x0 + W, 190, 'D', { a: 'middle', s: 13, c: 'a', w: 700 }) +
        frag(1, `<rect x="${x0 + n(249700 * sc)}" y="206" width="3" height="42" fill="${D.P.g}"/>` + t(500, 312, 'slack 300 cycles = 12 µs · PASS · utilisation 89%', { a: 'middle', s: 17, c: 'g', w: 700 })) +
        frag(2, stamp(500, 380, 'PLACEHOLDER TIMING: NOT EVIDENCE', 'a', { s: 20, r: -4 })) +
        frag(3, t(500, 470, 'target/xtask-verify/evidence/ (analysis-rta-*)  ·  cargo run -p rsk-analyzer -- --model … --manifest … --placeholders', { a: 'middle', s: 12, c: 'd', m: 1 }));
      function n(v) { return Math.round(v * 10) / 10; }
    } });

  add({ s: 14, d: 25, ti: 'On the hardware', b: 'S14.4',
    tech: 'A board variant card (decl/src/nrf52840.rs → gen-nrf52840/). The rig: boards and a logic analyzer. Five hil mode chips. Records flow to docs/hil/. The isolation suite: a small Memory Map where every forbidden access sparks red.',
    mo: ['Same declaration, a board variant: decl/src/nrf52840.rs (feature nrf52840) → gen-nrf52840/; build.rs picks the directory.', 'The rig: two or three nRF52840-DKs and a logic analyzer (hil-rig.toml).', '--spike-only · --release-timing · --response · --isolation · --cycles: each its own variant and gen-<variant>/.', 'The rig writes WCET and Kernel timing records to docs/hil/. The isolation suite: every forbidden access, checked to fault.'],
    vo: "The same declaration has a board variant for the nRF52840. A rig of two or three development kits and a logic analyzer drives it: flash and run, measure release latency, inject faults, check isolation, and measure the kernel's own costs. Those measurements become the records the Analyzer reads. The isolation suite is worth knowing about even without the hardware: every partition tries every forbidden access, to every other partition and to the kernel, and each one must fault.",
    why: 'Where real timing evidence comes from.',
    svg: () => {
      const rooms = [{ l: 'Kernel', h: 30, c: 'ru' }, { l: 'part0', h: 30, c: 'pa' }, { l: 'part1', h: 30, c: 'pc' }, { l: 'part2', h: 30, c: 'pb' }];
      return box(40, 60, 420, 70, 'l', { fo: 0.06 }) + t(56, 88, 'decl/src/nrf52840.rs  (feature nrf52840)', { s: 13, m: 1, c: 'l' }) + t(56, 112, '→ gen-nrf52840/ · bin/build.rs picks it', { s: 13, m: 1, c: 'p' }) +
        frag(1, devboard(520, 60, 'nRF52840-DK') + devboard(660, 60, 'stimulus') + box(810, 62, 130, 66, 's', { fo: 0.06, l: 'logic analyzer', ls: 12 }) + t(700, 170, 'hil-rig.toml', { a: 'middle', s: 12, c: 'd', m: 1 })) +
        frag(2, ['--spike-only', '--release-timing', '--response', '--isolation', '--cycles'].map((m, i) => pill(40 + i * 186, 200, 'hil ' + m, 's', { s: 12, m: 1, w: 176 })).join('') +
          t(40, 262, 'flash, run, read the report · latency vs the stimulus board · fault injection · the MPU access matrix · Kernel entry costs', { s: 12, c: 'p' })) +
        frag(3, t(40, 310, 'records → docs/hil/ → the Analyzer', { s: 14, c: 'a', m: 1 }) + memmap(600, 300, rooms, { w: 200 }) +
          [[0, 1], [1, 2], [2, 3], [3, 1], [1, 0]].map(([a, b], i) => arr(560, 315 + a * 30, 596, 315 + b * 30, 'r', { h: 6, sw: 1.5 })).join('') + [0, 1, 2, 3].map(i => spark(588, 315 + i * 30, 'r', 7)).join('') +
          t(830, 360, 'every forbidden\naccess: a fault ✓', { s: 13, c: 'g' }));
    } });

  add({ s: 14, d: 30, ti: 'The verification job', b: 'S14.5',
    tech: 'A progress bar steps through the verify stages, one evidence item each. The cheap four before it; a "never two at once" note. Then the four App Prover idioms with a tiny code snippet each, and the Creusot member footnote.',
    mo: ['cargo xtask verify, about forty minutes: static checks · sandbox · builds · drift · tests · Verus · Kani · Creusot · Analyzer · QEMU. One evidence item per step.', 'Before it: check · gen --check · tests · a QEMU run. Never two verifies at once: they share a working tree and a proof session.', 'Panic-free = no overflow, no out-of-bounds index, no failing unwrap, every loop terminates. Idioms: saturating_add · loop invariant + variant · ensures on lock closures · generated helpers with contracts.', 'Each Partition × configuration is one member of proofs/creusot/Cargo.toml: cargo creusot -p <member> -- --offline.'],
    vo: "The full verification job takes about forty minutes. It runs the static checks, the builds, the tests, the kernel proofs in Verus and Kani, the Creusot proofs for every task body, the Analyzer, and the QEMU run, writing one piece of evidence per step. Do the cheap checks first, and never run two at once. For your own bodies, the prover asks for panic freedom, and four habits get you there: saturating arithmetic, loop invariants and variants, contracts on lock closures, and the generated helpers, which carry contracts of their own.",
    why: 'What "verified" concretely means, and what it asks of the viewer\'s code.',
    svg: () => {
      const S = ['static', 'sandbox', 'builds', 'drift', 'tests', 'Verus', 'Kani', 'Creusot', 'Analyzer', 'QEMU'];
      return t(40, 62, 'cargo xtask verify  ·  ~40 min', { s: 16, m: 1, w: 700 }) + S.map((s, i) => box(40 + i * 92, 80, 86, 40, i < 5 ? 'g' : 'a', { fo: 0.15, l: s, ls: 12 }) + t(83 + i * 92, 138, '▣', { a: 'middle', s: 12, c: 'd' })).join('') +
        t(960, 156, 'one evidence item each', { a: 'end', s: 11, c: 'd' }) +
        frag(1, t(40, 180, 'first: check · gen --check · tests · qemu   ·   never two verifies at once', { s: 14, c: 'p' })) +
        frag(2, t(40, 230, 'panic-free: no overflow · no out-of-bounds · no failing unwrap · every loop terminates', { s: 14, c: 'a' }) +
          rs(40, 250, ['c.saturating_add(1)'], { s: 12, title: '1' }) + rs(280, 250, ['#[cfg_attr(creusot, invariant(i@ <= N))]', '#[cfg_attr(creusot, variant(N - i@))]'], { s: 11, title: '2' }) +
          rs(40, 340, ['#[cfg_attr(creusot, ensures(…))] |s| { … }'], { s: 11, title: '3' }) + rs(450, 340, ['rsk_target::ms(3)  // carries a contract'], { s: 11, title: '4' })) +
        frag(3, t(40, 440, 'one proof member per Partition × configuration  ·  cargo creusot -p <member> -- --offline', { s: 13, c: 'd', m: 1 }));
    } });

  /* ============ S15 · Reference and next steps ============ */
  add({ s: 15, d: 20, ti: 'The event log', b: 'S15.1',
    tech: 'A full-screen, pause-able reference card: kind, name, raised when. The accessors along the bottom.',
    mo: ['Every event kind you\'ll meet, and when it\'s raised.', 'Accessors: log_len · log_kind · log_task · log_partition.'],
    vo: "Here's the event log on one card, if you want to pause and keep it: every kind you're likely to meet, and when the kernel raises it.",
    why: 'Reference card.',
    svg: () => tbl(40, 60, [{ w: 60, a: 'end' }, { w: 290, m: 1 }, { w: 560 }], [
      ['kind', 'name', 'raised when'], ['1', 'EV_PANIC', 'a Task body panicked'], ['2', 'EV_MEMMANAGE', 'an access outside the Partition\'s view'], ['6', 'EV_OVERRUN', 'a Job exhausted its Budget'],
      ['7', 'EV_DEADLINE_MISS', 'a Job was still running at its deadline'], ['9', 'EV_MIT_VIOLATION', 'a sporadic event arrived inside the MIT'], ['10', 'EV_OPERATING_END', 'the operating duration elapsed'],
      ['12', 'EV_PROTOCOL_VIOLATION', 'a role slot left empty, or an unexpected label'], ['16', 'EV_PARTITION_RESTART', 'a Partition was restarted'], ['17', 'EV_PARTITION_STOP', 'a Partition was stopped'],
      ['18', 'EV_SAFE_STATE', 'the safe state was entered'], ['19', 'EV_END_JOB', 'a Job was ended by a response'], ['25', 'EV_ENDPOINT_FULL', 'a send found the channel full'], ['26', 'EV_MESSAGE_REJECTED', 'a validation function rejected a message']], { s: 14, rh: 31 }) +
      frag(1, t(500, 520, 'k.log_len() · k.log_kind(i) · k.log_task(i) · k.log_partition(i)', { a: 'middle', s: 14, m: 1, c: 'a' })) });

  add({ s: 15, d: 40, ti: 'When something goes wrong', b: 'S15.2',
    tech: 'Twelve symptom → fix cards in a 3 × 4 grid, flipping in four groups (about 2 s per card in the deck), then the whole grid holds for a pause.',
    mo: ['[PR-xx] → read the rule in docs/profile.md · requires priority = … → add the attribute · write 10.ms() → add the unit.', 'generated files are stale → gen, commit gen/ · E0499 on nested lock → read the value out first · lint rejects a static → declare state or a resource.', 'QEMU exits 2, no report → run through cargo xtask qemu · kind 2 at mmio::write → add the peripheral · binds exactly one Application → one app-* feature.', 'Creusot fails on + or / → saturating_add · Analyzer FAILs a short Task → read the B term · board count < QEMU count → compare Budget with the WCET record.'],
    vo: "And here are the twelve things most likely to go wrong, with what each one means and how to fix it. Most of them are one attribute, one unit, or one regenerate away. Pause on this one if you're about to start.",
    why: 'The troubleshooting table, as a pause-able card.',
    svg: () => {
      const C = [['[PR-xx] at a declaration line', 'read the rule in docs/profile.md'], ['requires priority = …', 'a required attribute is missing'], ['write `10.ms()`', 'add the unit'],
        ['generated files are stale', 'cargo xtask gen; commit gen/'], ['E0499 on a nested lock', 'read the value out first'], ['the lint rejects a static', 'declare state or a resource'],
        ['QEMU exits 2, no report', 'semihosting off: use cargo xtask qemu'], ['kind 2 at mmio::write', 'add the peripheral, or check the offset'], ['binds exactly one Application', 'one app-* feature per binary'],
        ['Creusot fails on + or /', 'saturating_add; divide by a contracted value'], ['Analyzer FAIL for a short Task', 'read the B term and its section'], ['board count < QEMU count', 'Budget overruns: compare with WCET']];
      return C.map(([a, b], i) => frag(Math.floor(i / 3), box(40 + (i % 3) * 310, 60 + Math.floor(i / 3) * 112, 296, 98, 'r', { fo: 0.05 }) +
        t(56 + (i % 3) * 310, 92 + Math.floor(i / 3) * 112, a, { s: 13.5, m: 1, c: 'r', w: 700 }) + t(56 + (i % 3) * 310, 122 + Math.floor(i / 3) * 112, '→ ' + b, { s: 13, c: 'g' }))).join('');
    } });

  add({ s: 15, d: 30, ti: 'Where to go next', b: 'S15.3',
    tech: 'A shelf of document spines (repository docs), a row of book and paper cards (background reading), and three idea cards for a next experiment.',
    mo: ['In the repository: design.md · requirements.md · docs/profile.md · docs/verification_plan.md · docs/traceability_matrix.md · the demo\'s declaration.', 'Background: Burns & Wellings · Joseph & Pandya 1986 · Audsley et al. 1993 · Baker 1991 · Honda, Yoshida & Carbone 2008 · Ada RM §D.13 and the ISO Ravenscar guide.', 'Next experiments: a chain across telemetry · the Resource example at level B with END_JOB and a long Job · a third Partition on the Triangle protocol.'],
    vo: "To go further, the repository has the design decisions, every rule with its rationale, the profile table, the verification plan, and a matrix from requirement to code to evidence. For the theory, there's Burns and Wellings, the original response-time papers, Baker on the stack resource policy, and the multiparty session-types paper. And three experiments to try next.",
    why: 'Hands the viewer onward.',
    svg: () => {
      const docs = ['design.md', 'requirements.md', 'profile.md', 'verification_\nplan.md', 'traceability_\nmatrix.md', 'p1-demo\ndecl'];
      const refs = ['Burns & Wellings', 'Joseph & Pandya 1986', 'Audsley et al. 1993', 'Baker 1991', 'Honda, Yoshida & Carbone 2008', 'Ada RM §D.13 · ISO guide'];
      return t(40, 62, 'in the repository', { s: 14, c: 'l', w: 700 }) + docs.map((d, i) => box(40 + i * 152, 74, 140, 110, 'l', { fo: 0.08, rx: 4 }) + t(110 + i * 152, d.includes('\n') ? 126 : 134, d, { a: 'middle', s: 12, m: 1, r: 0 })).join('') +
        frag(1, t(40, 222, 'background reading', { s: 14, c: 'a', w: 700 }) + refs.map((r, i) => box(40 + (i % 3) * 310, 234 + Math.floor(i / 3) * 52, 296, 42, 'a', { fo: 0.06, l: r, ls: 13 })).join('')) +
        frag(2, t(40, 368, 'next experiments', { s: 14, c: 'g', w: 700 }) + ['add a chain across telemetry;\nwatch the Analyzer bound it', 'the Resource example at level B,\nEND_JOB, and an injected long Job', 'a third Partition joining\nthe first two via Triangle'].map((s, i) =>
          box(40 + i * 310, 380, 296, 80, 'g', { fo: 0.06 }) + t(56 + i * 310, 410, s, { s: 13, c: 'p' })).join(''));
    } });

  /* ============ S16 · Outro ============ */
  add({ s: 16, d: 45, ti: 'Never late', b: 'S16',
    tech: 'The three motifs side by side, small: a Timeline, the Priority Ladder with its Ceiling Bar, the Memory Map. The recap line by line. A pause-able card of the cheap checks. The title card holds ~1.5 s.',
    mo: ['A Timeline, the Ladder with its Ceiling Bar, the Memory Map.', 'Restrict the program until it has a model. The interrupt controller schedules; the ceiling replaces the mutex; the MPU and the Budget build the walls. Generate it from one declaration; check it again, independently.', 'The cheap checks: cargo xtask check · gen --check · cargo test -p rsk-gen -p xtask · cargo xtask qemu.', 'Title card: Never Late.'],
    vo: "Restrict the program until it has a model. Let the interrupt controller schedule, let the ceiling replace the mutex, and let the MPU and the budget build the walls. Then generate everything from one declaration, and check it all again, independently.",
    why: 'Closes on the three motifs that carried the whole video.',
    svg: () => {
      const T = TL({ x: 40, y: 80, w: 300, t0: 0, t1: 20, lanes: [['H', 'pa'], ['L', 'pc']], lh: 40, tick: 5, lw: 30 });
      return T.axis() + T.rel(1, 0) + T.job(1, 0, 6) + T.rel(0, 6) + T.job(0, 6, 10) + T.job(1, 10, 14) + T.dl(0, 16) +
        ladder(420, 70, { h: 18, w: 140, ceil: 5, cl: 'ceiling' }).replace(/font-size="13"/g, 'font-size="10"') +
        memmap(720, 70, [{ l: 'part0', h: 34, c: 'pa', lit: 1 }, { l: 'part1', h: 34, c: 'pc', dim: 1 }, { l: 'part2', h: 34, c: 'pb', dim: 1 }, { l: 'Kernel', h: 34, c: 'ru', dim: 1 }], { w: 220 }) +
        frag(1, t(500, 290, 'Restrict the program until it has a model.', { a: 'middle', s: 18, w: 700 }) + t(500, 318, 'schedule with the interrupt controller · replace the mutex with a ceiling · wall with the MPU and the Budget', { a: 'middle', s: 14, c: 'p' }) +
          t(500, 344, 'generate from one declaration · check it again, independently', { a: 'middle', s: 14, c: 'l' })) +
        frag(2, box(80, 370, 840, 50, 'a', { fo: 0.06 }) + t(500, 401, 'cargo xtask check · cargo xtask gen --check · cargo test -p rsk-gen -p xtask · cargo xtask qemu', { a: 'middle', s: 12, m: 1, c: 'a' })) +
        frag(3, t(500, 490, 'Never Late', { a: 'middle', s: 48, w: 800 }) + t(500, 522, 'Rust on a Cortex-M4 that can show it meets every deadline', { a: 'middle', s: 15, c: 'd' }));
    } });

  /* ---------- numbering and totals ---------- */
  const F = G.SB_F;
  let acc = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = acc; acc += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: acc };
})(typeof window !== 'undefined' ? window : globalThis);
