/* Storyboard frames, S8–S11 (see frames.js for the format). */
(function (G) {
  const D = G.SB_DRAW;
  const { P, t, box, pill, arr, line, frag, stamp, check, cross, spark, rs, tty, TL, mailbox, life, msg, panel, note,
    badge, badges, trust, mutant, ladder5, bracket, ecard, rreport, bound, code } = D;
  const { hd, cap, path, tbl, pause, mini } = G.SB_H;
  const add = f => G.SB_F.push(f);

  /* ============ S8 · Down to the metal ============ */
  add({ s: 8, d: 40, ti: 'Entry cores over a hardware model', b: 'S8.1',
    tech: 'Six entry paths fan into a copper "entry cores" box sitting on a dashed slate blueprint, the hardware model. Four dials on the right: BASEPRI, the pended vector, the MPU view, the per-level records. Then the Evidence Card, and a small card for stack exhaustion.',
    mo: ['Every way into the Kernel: supervisor call, interrupt, time base, unwind, fault, start and boot. Each has a core, proved over the hardware model.', 'What each core leaves set: BASEPRI, the one vector pended, the MPU view loaded, the per-level records.', 'The card.', 'A dispatch into a Partition with no stack room is that Partition\'s fault, not the Kernel\'s.'],
    vo: "Now the layer where Rust meets the hardware. Every way into the kernel, a supervisor call, an interrupt, the time base, a fault, the boot, has an entry core, and each is proved in Verus over a model of the hardware: four hundred and eighty-nine items. After every entry, the priority mask is the value the kernel's state calls for, the one vector pended is the selected task's, and the memory view loaded is the dispatched job's partition's. And if a partition runs out of stack at dispatch, that's the partition's fault, not the kernel's.",
    why: 'The architecture layer\'s main claims.',
    svg: () => ['supervisor call', 'interrupt', 'time base', 'unwind', 'fault', 'start · boot'].map((p, i) => pill(40, 70 + i * 36, p, 'ru', { s: 13, w: 150 }) + arr(194, 85 + i * 36, 286, 150, 'd', { sw: 1.5, h: 7 })).join('') +
      box(290, 100, 250, 100, 'ru', { fo: 0.12 }) + t(415, 142, 'entry cores', { a: 'middle', s: 18, w: 700, c: 'ru' }) + t(415, 168, '489 verified', { a: 'middle', s: 14, c: 've' }) +
      box(270, 214, 290, 46, 's', { fo: 0.06, dash: 1 }) + t(415, 243, 'hardware model', { a: 'middle', s: 14, c: 's', w: 700 }) +
      frag(1, [['BASEPRI', '= what the state calls for'], ['pended vector', '= the selected Task\'s'], ['MPU view', '= the dispatched Partition\'s'], ['per-level records', '= the preemption stack']].map(([n, v], i) =>
        `<circle cx="610" cy="${86 + i * 46}" r="15" fill="none" stroke="${P.s}" stroke-width="2.5"/>` + line(610, 86 + i * 46, 620, 76 + i * 46, 'i', { sw: 2.5 }) +
        t(636, 82 + i * 46, n, { s: 14, w: 700, c: 'i' }) + t(636, 100 + i * 46, v, { s: 12.5, c: 'p' })).join('') + arr(544, 150, 588, 150, 'd')) +
      frag(2, ecard(40, 290, 920, 'Every entry core: no overflow, no panic; the per-level records agree with the preemption stack; BASEPRI is the value\nthe Kernel\'s state calls for; the one vector pended is the selected Task\'s; the view loaded is the dispatched Job\'s Partition\'s.', 'VLK', { s: 13.5 }) +
        path('rsk-kernel · Sched/CoreTotal.lean · arch_records_match_the_stack_over_kernel_entries', 40, 386)) +
      frag(3, ecard(40, 410, 600, 'A dispatch into a Partition with no stack room\nis that Partition\'s fault, not the Kernel\'s.', 'VT', { s: 14 }) +
        t(660, 440, 'a host test runs the real cores through it:\nno rig configuration produces that order of Jobs', { s: 13, c: 'd' })) });

  add({ s: 8, d: 30, ti: 'The edge of the proofs: trusted leaves', b: 'S8.2',
    tech: 'A call tree narrowing down: entry core → drivers → the Cm4Hw trait → thirteen leaves, each a single volatile access or instruction, each with a padlock. A dashed line under them: below it, nothing for a Rust prover to read. Then three cards for what sits just above the line and is proved.',
    mo: ['Down the call tree, to its leaves.', 'Thirteen leaves: one register access or one instruction each. Trusted, and each has a differential test on the rig.', 'Just above them, proved: what each driver writes; that the action-to-driver match is the model\'s step; no line\'s priority changed and no Kernel vector disabled after boot.'],
    vo: "Follow the calls all the way down and you reach the leaves: ten functions of the hardware trait, plus a plain read and write. Each is a single register access or a single instruction. Below that line there's nothing for a Rust prover to read, so each is stated as one step of the model and trusted, and each has a test on the rig. Just above the line, though, everything is proved: what each driver writes to the registers, that choosing a driver for an action is exactly the model's step, and that after boot no interrupt's priority changes and no kernel vector is ever disabled.",
    why: 'Shows precisely where proof stops and trust begins.',
    svg: () => {
      const leaves = ['apply', 'ram_read', 'ram_write', 'read_label', 'svc_clear_pending', 'stacking_fault_discard', 'now', 'cycles', 'boot_checks', 'boot_info', 'read', 'write', 'write_u8'];
      const row = i => i < 5 ? 0 : i < 9 ? 1 : 2, col = i => i < 5 ? i : i < 9 ? i - 5 : i - 9;
      const lx = i => (row(i) ? 125 : 30) + col(i) * 190, ly = i => 196 + row(i) * 30;
      return box(420, 54, 160, 34, 'ru', { l: 'entry core', ls: 13 }) + arr(500, 90, 500, 104, 'd', { h: 7 }) + box(420, 106, 160, 34, 'ru', { l: 'drivers', ls: 13 }) + arr(500, 142, 500, 156, 'd', { h: 7 }) +
        box(400, 158, 200, 30, 's', { l: 'Cm4Hw (the hardware trait)', ls: 12 }) +
        frag(1, leaves.map((l, i) => pill(lx(i), ly(i), l, 'tr', { s: 11, h: 24, m: 1, w: 180 }) + trust(lx(i) + 168, ly(i) + 7, { s: 0.7 })).join('') +
          line(30, 288, 970, 288, 'tr', { dash: 1, sw: 2 }) + t(500, 306, 'below this line: nothing for a Rust prover to read · each leaf has a differential test on the rig', { a: 'middle', s: 13, c: 'tr' })) +
        frag(2, ecard(30, 324, 300, 'What each driver writes to a\nregister file, and that it returns.', 'VLK', { s: 13 }) +
          ecard(350, 324, 300, 'The match from an action to a\ndriver is the model\'s step.', 'L', { s: 13 }) +
          ecard(670, 324, 300, 'After boot, no line\'s priority changes\nand no Kernel vector is disabled.', 'L', { s: 13 }) +
          path('Hw/Model.lean · Sched/ApplyHw.lean · Sched/VecPrio.lean · Sched/NeverDisabled.lean', 30, 430));
    } });

  add({ s: 8, d: 45, ti: 'The hardware model, tested against the chip', b: 'S8.3',
    tech: 'Fifteen rule cards in a 5 × 3 grid. Three lemma pills of the model flash under them. Then a note on how the differential tests work. Last, the cards flip green one by one; HW-04, HW-09 and HW-14 get a small "parts not tested" tag; HW-15 points to the EasyDMA footprint test; the summary line with its stamp and ribbon.',
    mo: ['The hardware model: fifteen rules the proofs assume about the chip.', 'Lemmas of the model: the NVIC takes exactly the admitted Task\'s vector; a Kernel exception is never masked by BASEPRI; a Job cannot set PRIMASK.', 'That the chip is the model can only be tested: code performs each rule on the real chip and records what happened; the judge compares.', '14 matched, 0 mismatched; 3 with parts not tested. HW-15 is the footprint test.'],
    vo: "The hardware model is fifteen rules about the chip: how priorities are encoded, how the priority mask works, how the interrupt controller arbitrates, what an exception pushes on the stack, how the MPU matches regions, how the timer compare behaves, and so on. From the model come lemmas the kernel proofs rely on. That the chip really is this model can't be proved; it can only be tested. So code in the boot and in probe tasks performs each rule on the real chip, records what happened, and the judge compares. Fourteen matched, none mismatched. Three have parts the rig doesn't exercise, and the fifteenth, the DMA footprint, is the measurement we already saw.",
    why: 'The bridge between proved model and real silicon.',
    svg: () => {
      const R = ['priority encoding', 'execution priority', 'BASEPRI · _MAX', 'PRIMASK · privilege', 'NVIC arbitration', 'exception frame', 'exception return', 'Handler privilege', 'MPU match · overlap', 'eager FP stacking',
        'precise BusFaults', 'timer compare rule', 'cycle counter', 'tail-chain · late arrival', 'EasyDMA footprint'];
      const xy = i => [34 + (i % 5) * 188, 56 + Math.floor(i / 5) * 62];
      const card = (i, c, fo) => { const [x, y] = xy(i); return box(x, y, 180, 52, c, { fo, rx: 6 }) + t(x + 10, y + 20, 'HW-' + String(i + 1).padStart(2, '0'), { s: 12, m: 1, c, w: 700 }) + t(x + 10, y + 40, R[i], { s: 12.5, c: 'p' }); };
      const part = new Set([3, 8, 13]);
      return R.map((_, i) => card(i, 's', 0.06)).join('') +
        frag(1, ['NVIC takes exactly the admitted Task\'s vector', 'a Kernel exception is never masked by BASEPRI', 'a Job cannot set PRIMASK'].map((s, i) => pill(34 + i * 314, 252, s, 've', { s: 12, w: 304 })).join('')) +
        frag(2, note(34, 298, 932, 64, 'code in the Kernel\'s two boot phases and in Task probes performs each rule on the chip and records what happened;\nthe judge compares the record with what the model says', 's', { s: 13 })) +
        frag(3, R.map((_, i) => i === 14 ? '' : card(i, 'g', 0.12)).join('') + [...part].map(i => { const [x, y] = xy(i); return pill(x + 84, y + 6, 'parts not tested', 'a', { s: 10, h: 18, w: 90 }); }).join('') +
          (([x, y]) => pill(x + 70, y + 6, '→ footprint test', 'a', { s: 10, h: 18, w: 104 }))(xy(14)) +
          rreport(34, 384, 932, 'hardware-model differential tests (part of --isolation)', 'PASS', ['g|14 rules matched · 0 mismatched · 3 with parts not tested'], { s: 14, date: '2026-11-29' }));
    } });

  add({ s: 8, d: 45, ti: 'The assembly stubs, proved from the binary', b: 'S8.4',
    tech: 'Left: a context switch: a Job\'s registers pack into a box and come back unpacked exactly. Right: halfwords of the linked binary scroll as hex; a periwinkle decoder turns them into Thumb instructions; every path traces to the stub model\'s final state (✓). Then one Evidence Card with its assumption, the stubs command, and a small Ladder where the Lean bracket patches the crack.',
    mo: ['A context switch: a Job\'s registers are saved, another Job runs, the registers come back.', 'The halfwords of the linked binary, decoded by the Lean machine semantics; every path through the stub reaches the stub model\'s state.', 'The card. Assumes: the hand-written Armv7-M semantics is the processor\'s.', 'cargo xtask stubs compares any binary with the proved file. On the Ladder: a patch over the crack.'],
    vo: "The assembly stubs switch from one job to another. A resumed job must get back exactly its registers, its stack pointer and its control state. This is proved in Verus against a model of the stubs, and then, in Lean, from the machine code itself: the halfwords of the linked binary are decoded by a model of the processor's instructions, and every path through each stub is shown to reach the state the model says. No exception can split a stub, and the kernel is never re-entered from a kernel section. What's assumed is that the instruction model is the processor's, which a test checks against two emulators. And any binary can be compared against the proved one.",
    why: 'The one place a proof reaches below the compiler.',
    svg: () => {
      const regs = ['R4–R11', 'S16–S31', 'SP', 'PSP', 'CONTROL'];
      return regs.map((r, i) => pill(40, 64 + i * 30, r, 'pa', { s: 12, h: 24, m: 1, w: 100 })).join('') + arr(146, 136, 196, 136, 'd') +
        box(200, 96, 100, 80, 'ru', { fo: 0.12, l: 'saved', ls: 14 }) + arr(304, 136, 344, 136, 'd') + regs.map((r, i) => pill(348, 64 + i * 30, r, 'pa', { s: 12, h: 24, m: 1, w: 100 })).join('') + check(470, 142, 'g', 22) +
        frag(1, box(520, 56, 440, 170, 'ln', { fo: 0.04 }) + t(536, 80, 'app.elf · stub halfwords', { s: 12, c: 'd' }) + t(536, 104, 'b672  f3ef 8811  e92d 0ff0  ed2d 8a10', { s: 13, m: 1, c: 's' }) +
          arr(740, 112, 740, 132, 'ln') + code(536, 136, ['cpsid i', 'mrs r1, basepri', 'push {r4-r11}', 'vpush {s16-s31}'], 'ln', { s: 12, w: 200 }) + arr(760, 180, 830, 180, 'ln') + t(840, 176, 'every path →\nstub model state', { s: 12, c: 'ln' }) + check(930, 210, 'g', 20)) +
        frag(2, ecard(40, 250, 920, 'A resumed Job gets back R4–R11, S16–S31, its stack pointer, PSP and CONTROL; no configurable-priority exception\nis taken between two instructions of a stub; the Kernel is not re-entered from a Kernel section.', 'VL', { s: 13.5, as: 'the hand-written Armv7-M semantics is the processor\'s (cross-run against two emulators)' }) +
          path('Sched/StubCode.lean · StubRefine.lean · StubPaths.lean · NoReentry.lean', 40, 368)) +
        frag(3, pill(40, 400, 'cargo xtask stubs <binary>', 'l', { s: 13, m: 1 }) + t(40, 450, 'compares any binary\nwith the proved file', { s: 13, c: 'p' }) +
          mini(560, 392, { w: 170, h: 30, crack: 1, br: [[2, 2, 'ln', 'Lean'], [3, 3, 'ln', 'stubs: from the binary']] }));
    } });

  add({ s: 8, d: 20, ti: 'Reset, and checksums', b: 'S8.5',
    tech: 'A short reset timeline: PRIMASK held (copper bar) from the reset\'s first action through the boot checks to start\'s clear; instant 0 only after the checks pass. Then two Evidence Cards.',
    mo: ['From reset to start: interrupts masked the whole way; instant 0 only after a boot that passed.', 'Both CRC-32 functions, the Kernel\'s and the checker\'s, against one Lean definition.'],
    vo: "Two quick ones. From the reset's very first action until the start clears it, interrupts stay masked, and time zero comes only after a boot that passed its checks; the link checker also confirms, in each binary, that the reset handler masks interrupts first. And the kernel's checksum and the config checker's checksum compute the same CRC of the same stated image, both proved against one Lean definition.",
    why: 'Small, complete claims that close the architecture layer.',
    svg: () => {
      const x0 = 80, W = 840;
      return t(x0, 92, 'reset', { s: 13, c: 'd' }) + t(x0 + 240, 92, 'boot checks', { s: 13, c: 'd' }) + t(x0 + 600, 92, 'start', { s: 13, c: 'd' }) + t(x0 + 640, 92, 'instant 0', { s: 13, c: 'a', w: 700 }) +
        line(x0, 130, x0 + W, 130, 'k', { sw: 2 }) + `<rect x="${x0}" y="108" width="620" height="16" rx="4" fill="${P.ru}" fill-opacity=".5"/>` + t(x0 + 10, 121, 'PRIMASK held', { s: 12, c: 'i', w: 700 }) +
        line(x0 + 620, 100, x0 + 620, 140, 'a', { sw: 2 }) +
        ecard(40, 160, 920, 'PRIMASK is held from the reset\'s first action to the start\'s clear; instant 0 comes only after a boot that passed.', 'VLX', { s: 14 }) + path('reset_bracket · the Link_Checker checks Reset masks first in each binary', 40, 240) +
        frag(1, ecard(40, 270, 920, 'The Kernel\'s and the Config_Checker\'s CRC-32 cover a stated image, every field once and in order.', 'VL', { s: 14 }) + path('Tools/CrcSpec.lean · Sched/CrcImage.lean', 40, 350));
    } });

  /* ============ S9 · Messages, protocols and the API ============ */
  add({ s: 9, d: 35, ti: 'Endpoint services', b: 'S9.1',
    tech: 'A Kernel-owned mailbox between part0 (sky) and part1 (sand). An accepted send appends at the back; an accepted receive takes the oldest, whole. A refused send bounces and every channel shows "=". A stop empties the channels and lights the peer\'s PeerChanged flag. Then the card.',
    mo: ['A Kernel-owned mailbox between two Partitions.', 'An accepted send appends at the back.', 'An accepted receive takes the oldest message, whole.', 'A refused send bounces: every channel stays as it was.', 'A stop empties the Partition\'s channels and flags the peer: PeerChanged.', 'The card.'],
    vo: "Partitions talk through kernel-owned mailboxes. An accepted send appends at the back; an accepted receive takes the oldest message, and delivers all of it. A refused send or receive leaves every channel exactly as it was. And if a partition is stopped or restarted, its channels are emptied and its peers are told. All proved in Verus, and again in Lean on the compiled entry cores.",
    why: 'The messaging guarantees.',
    svg: () => box(40, 110, 170, 60, 'pa', { l: 'part0 · control', ls: 14, lm: 1 }) + box(790, 110, 170, 60, 'pc', { l: 'part1 · log', ls: 14, lm: 1 }) +
      mailbox(400, 110, 4, 2, { c: 'pa', lab: ['10', '20'] }) +
      frag(1, arr(212, 140, 396, 140, 'pa') + t(300, 130, 'send 30', { a: 'middle', s: 13, m: 1, c: 'pa' }) + `<rect x="492" y="122" width="34" height="34" rx="4" fill="${P.pa}" fill-opacity=".35" stroke="${P.pa}" stroke-width="1.5"/>` + t(509, 144, '30', { a: 'middle', s: 11, c: 'i', w: 700 })) +
      frag(2, arr(580, 140, 786, 140, 'pc') + t(690, 130, 'recv → 10, whole', { a: 'middle', s: 13, m: 1, c: 'pc' }) + `<rect x="412" y="122" width="34" height="34" rx="4" fill="#111318" stroke="${P.d}" stroke-dasharray="3 3"/>`) +
      frag(3, arr(212, 200, 340, 200, 'r') + `<path d="M346 188 v24" stroke="${P.r}" stroke-width="4"/>` + t(230, 222, 'refused send', { s: 13, c: 'r' }) + t(490, 210, '= every channel as it was', { a: 'middle', s: 14, c: 'g', w: 700 })) +
      frag(4, t(40, 270, 'stop part0:', { s: 14, c: 'ru', w: 700 }) + mailbox(150, 250, 4, 0, { c: 'pa' }) + pill(360, 262, 'PeerChanged', 'pc', { s: 13 }) + t(500, 282, 'the peer is told', { s: 13, c: 'p' })) +
      frag(5, ecard(40, 330, 920, 'An accepted argument names a real Endpoint, role and permitted buffer; send appends; receive takes the oldest, whole;\na refused operation changes no channel; a stop or restart empties the Partition\'s channels and flags the peers.', 'VL', { s: 13.5 }) +
        path('endpoint_send_core · endpoint_recv_core · Sched/Endpoint*.lean (the raw byte copy: Verus only)', 40, 430)) });

  add({ s: 9, d: 30, ti: 'One specification for both sides of a call', b: 'S9.2',
    tech: 'A supervisor call drawn as a bridge: on the left the Partition API builds a request word; on the right the Kernel\'s handler decodes it. A single svc_abi card in the middle, with arrows to both sides. Then the card, with its trusted assumption, and a second small card.',
    mo: ['A supervisor call: the API encodes a request word; the Kernel decodes it.', 'Both sides are proved against one predicate, svc_abi.', 'The cards: the Kernel reads back what the API meant; Shared::lock runs the closure once; a DMA buffer is reachable only when no transfer holds it.'],
    vo: "When an application calls the kernel, the API packs a request word and the kernel unpacks it. Both sides are proved against one shared specification, so the kernel reads back exactly the endpoint, role and channel the API meant, and the API reads the reply exactly as the kernel's codes mean it. The call number is only ever read from an address checked to be in flash. What's trusted is that a supervisor call really is one run of the kernel's handler, and even that is proved in Lean up to the Rust half.",
    why: 'Why the two sides of the API boundary cannot drift apart.',
    svg: () => box(40, 70, 250, 110, 'pa', { fo: 0.06 }) + t(56, 98, 'Partition API · crates/rsk', { s: 14, c: 'pa', w: 700 }) + t(56, 126, 'send(&msg)', { s: 14, m: 1, c: 'p' }) + t(56, 152, '→ request word 0x0001_0203', { s: 13, m: 1, c: 'd' }) +
      box(710, 70, 250, 110, 'ru', { fo: 0.08 }) + t(726, 98, 'Kernel handler', { s: 14, c: 'ru', w: 700 }) + t(726, 126, 'Endpoint 1 · role 2 · ch 3', { s: 13, m: 1, c: 'p' }) +
      `<path d="M292 125 C420 60, 580 60, 708 125" fill="none" stroke="${P.s}" stroke-width="3"/>` + t(500, 70, 'SVC', { a: 'middle', s: 14, c: 's', w: 700 }) +
      frag(1, box(400, 120, 200, 60, 'l', { fo: 0.1, l: 'svc_abi', ls: 18, lm: 1 }) + arr(400, 150, 296, 150, 'l') + arr(600, 150, 706, 150, 'l') + t(500, 205, 'both sides proved against this one predicate', { a: 'middle', s: 14, c: 'l' })) +
      frag(2, ecard(40, 240, 920, 'Each operation issues its service\'s call with a request word from which the Kernel reads back the same Endpoint, role\nand channel; the reply is read as the Kernel\'s codes mean; the call number is read only from an address checked to be in flash.', 'V', { s: 13.5, as: 'a Job\'s supervisor call is one run of the Kernel\'s handler (proved in Lean up to the Rust half)' }) +
        ecard(40, 360, 920, 'Shared::lock runs the closure once between lock and unlock; an EasyDMA buffer\'s bytes are reachable only when no transfer holds it.', 'V', { s: 13.5 }) +
        path('78 verified on rsk · svc_served on the Kernel', 40, 450)) });

  add({ s: 9, d: 25, ti: 'Protocols that cannot deadlock', b: 'S9.3',
    tech: 'Three lifelines (alpha, beta, gamma) with message arrows. Beside them, the checker\'s exploration: a small graph of reachable configurations, every node green, none red. Then the card.',
    mo: ['A three-party Protocol.', 'The Protocol_Checker explores every reachable configuration: none is deadlocked.', 'The card.'],
    vo: "Partitions can follow multiparty protocols: who sends what to whom, in what order. The protocol checker runs on every build. It explores every configuration the protocol can reach and accepts it only if none is deadlocked. The checker is proved in Verus, and again on its compiled code in Lean.",
    why: 'Deadlock freedom for message protocols.',
    svg: () => life(100, 70, 220, 'alpha') + life(230, 70, 220, 'beta') + life(360, 70, 220, 'gamma') + msg(100, 230, 130, 'Req') + msg(230, 360, 170, 'Fwd') + msg(360, 230, 210, 'Ack') + msg(230, 100, 250, 'Rep') +
      frag(1, (() => { const N = [[560, 90], [660, 70], [660, 130], [760, 100], [860, 70], [860, 140], [760, 190], [900, 210]]; const E = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [4, 7]];
        return E.map(([a, b]) => line(N[a][0], N[a][1], N[b][0], N[b][1], 'd', { sw: 1.5 })).join('') + N.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="${P.g}" fill-opacity=".3" stroke="${P.g}" stroke-width="2"/>`).join('') +
          t(730, 260, 'every reachable configuration: none deadlocked', { a: 'middle', s: 14, c: 'g', w: 700 }); })()) +
      frag(2, ecard(40, 320, 920, 'A multiparty Protocol the checker accepts has no reachable deadlocked configuration;\nprojection and the role operations are the specification\'s.', 'XVL', { s: 14 }) + path('rsk-protocol · Proto/*.lean (the lexer: Verus only)', 40, 410)) });

  add({ s: 9, d: 30, ti: 'The type checker as a prover', b: 'S9.4',
    tech: 'Six small fixtures in a 3 × 2 grid, each code line slamming into a red compile error. Then their rule-abiding twins compile ✓. Then the card.',
    mo: ['Six ways to misuse the API, and the compiler\'s answer to each.', 'Their rule-abiding twins compile.', 'The card: API misuse does not compile, checked by a fixture workspace of 21 crates.'],
    vo: "Some guarantees are kept by the type checker. Enter a resource twice: a borrow error. Let a reference escape its critical section, reach an undeclared resource, call an operation the protocol state doesn't allow, use a role value twice, or send a message type with padding: none of these compile. A fixture workspace of twenty-one crates checks that each rule-breaker fails with the named error, and that each rule-abiding twin compiles.",
    why: 'Method L, made concrete.',
    svg: () => {
      const F = [['cx.s.lock(|a| cx.s.lock(|b| …))', 'E0499: borrowed twice'], ['let r = cx.s.lock(|v| v);', 'reference escapes its section'], ['cx.undeclared.lock(…)', 'no field `undeclared`'],
        ['role.recv() // state S0', 'no method `recv` on S0'], ['let a = role; let b = role;', 'use of moved value `role`'], ['#[derive(Plain)] struct P(u8, u32);', 'const assert: padding']];
      return F.map(([c, e], i) => { const x = 40 + (i % 3) * 312, y = 64 + Math.floor(i / 3) * 132;
        return rs(x, y, [c], { s: 11.5, w: 296 }) + t(x + 4, y + 62, 'error: ' + e, { s: 12.5, m: 1, c: 'r', w: 700 }) + frag(1, check(x + 280, y + 100, 'g', 20) + t(x + 4, y + 100, 'rule-abiding twin compiles', { s: 12, c: 'g' })); }).join('') +
        frag(2, ecard(140, 350, 720, 'API misuse does not compile.', 'R', { s: 16 }) + path('xtask/fixtures/api-misuse (21 crates) · xtask/tests/fixtures.rs', 140, 430));
    } });

  /* ============ S10 · From declaration to binary ============ */
  add({ s: 10, d: 30, ti: 'The Generator\'s arithmetic', b: 'S10.1',
    tech: 'A lilac declaration card passes through the Generator; six numeric products spill out as pills. Then the card.',
    mo: ['One declaration in.', 'Numbers out: priority bytes, Ceilings, region sizes, time scaling, the timer-slot plan, lock-stack capacity.', 'The card: all computed as stated, rounded in the safe direction, with no truncation.'],
    vo: "Everything starts from one declaration, which a generator turns into tables. Its arithmetic is proved: priority bytes, ceilings, region sizes, the conversion of times into ticks, rounded in the safe direction, the timer-slot plan, the lock stack's capacity. Three hundred and twenty-seven items in Verus, and again in Lean, with no truncation anywhere.",
    why: 'The first link from declaration to binary.',
    svg: () => rs(40, 80, ['rsk::app! {', '    task control (periodic, period = 10.ms(),', '        deadline = 10.ms(), budget = 750.us(),', '        priority = 7, resources = [state]);', '    …', '}'], { s: 13, bc: 'l' }) +
      arr(420, 150, 470, 150, 'l') + box(474, 118, 140, 64, 'l', { l: 'Generator', ls: 16 }) +
      frag(1, ['priority bytes', 'Ceilings', 'region sizes', 'time scaling', 'timer-slot plan', 'lock-stack capacity'].map((s, i) => arr(616, 150, 680, 72 + i * 32, 'l', { sw: 1.5, h: 6 }) + pill(684, 60 + i * 32, s, 'l', { s: 12.5, h: 24, w: 170 })).join('')) +
      frag(2, ecard(100, 300, 800, 'Priority bytes, Ceilings, region sizes, time scaling (rounded in the safe direction), the timer-slot plan\nand the lock-stack capacity are computed as stated, with no truncation.', 'VL', { s: 14 }) +
        path('rsk-gen · 327 verified · Tools/Gen*.lean', 100, 396)) });

  add({ s: 10, d: 40, ti: 'It refuses what it should, and says what it did', b: 'S10.2',
    tech: 'Three gates in a row: accept, own_accept, plan_check. A good declaration passes all three; a bad one is stopped at own_accept with ✗ "nothing emitted". Then the derives comparison runs on the output. A one-sided small print. The card. A grey "not proved" strip.',
    mo: ['Three gates: the numeric conditions, ownership, the memory plan. Each answers true exactly when its condition holds.', 'A bad declaration is stopped at a gate, and nothing is emitted.', 'Then, on every generation: what was derived is what was declared, field by field. One-sided: that it never refuses a correct derivation is shown by runs.', 'The card; and not proved, said plainly: the parsing, the diagnostics, the emitted text.'],
    vo: "Before anything is generated, the declaration passes three gates. One for the numeric conditions; one for ownership: names, peripherals, interrupt lines, resources, endpoint ranges, a gating order with no cycle; and one for the memory plan: disjoint, aligned regions inside the target's memory. Each gate is a checker proved to answer true exactly when its condition holds, and a declaration that fails one produces nothing. After generation, a proved comparison checks that what was derived is what was declared, field by field. What isn't proved: the parser, the error messages and the emitted text. The config checker reads the result back instead.",
    why: 'Acceptance and derivation, with the unproved parts named.',
    svg: () => {
      const gate = (x, name, what) => `<rect x="${x}" y="80" width="14" height="110" rx="4" fill="${P.l}"/>` + t(x + 7, 214, name, { a: 'middle', s: 14, m: 1, c: 'l', w: 700 }) + t(x + 7, 234, what, { a: 'middle', s: 12, c: 'p' });
      return box(40, 112, 110, 46, 'l', { l: 'declaration', ls: 13 }) + gate(250, 'accept', 'numeric conditions') + gate(480, 'own_accept', 'names · peripherals · lines ·\nResources · gating order · chains') + gate(710, 'plan_check', 'disjoint · aligned · inside\nmemory · nothing below a stack') +
        arr(152, 120, 860, 120, 'g', { sw: 2 }) + t(880, 125, 'emitted', { s: 13, c: 'g', w: 700 }) +
        frag(1, arr(152, 150, 470, 150, 'r', { sw: 2 }) + cross(500, 156, 'r', 26) + t(520, 160, 'nothing emitted', { s: 13, c: 'r', w: 700 })) +
        frag(2, box(40, 290, 600, 56, 'l', { fo: 0.06 }) + t(56, 314, 'derives: what was derived is what was declared, field by field', { s: 13.5, c: 'l', w: 700 }) + t(56, 334, 'one-sided: never refusing a correct derivation is shown by runs', { s: 12, c: 'd' })) +
        frag(3, ecard(40, 370, 600, 'Nothing is emitted for a configuration outside the stated\nconditions; what is derived is what was declared.', 'XVLM', { s: 14 }) +
          box(670, 290, 290, 160, 'd', { fo: 0.04, dash: 1 }) + t(686, 316, 'not proved', { s: 14, c: 'd', w: 700 }) + t(686, 342, 'the parsing\nthe validation pass\'s diagnostics\nthe emitted text\n→ the Config_Checker reads it back', { s: 13, c: 'd' }));
    } });

  add({ s: 10, d: 25, ti: 'The tables, and the image', b: 'S10.3',
    tech: 'Fourteen configuration tiles, each with a periwinkle ✓ for its table accessors in Lean. Then the card.',
    mo: ['Fourteen configurations, each with its generated tables proved in Lean.', 'The card: the accessors return; bindings name real Tasks and lines; the image the checker reads is the image of the CONFIG the Kernel runs.'],
    vo: "The generated tables of all fourteen configurations are proved in Lean: every accessor returns, every dispatch binding names a real task and one of the board's interrupt lines, and the configuration image the checker reads is exactly the image of the configuration the kernel runs from. That last one is proved by evaluation, inside Lean's kernel.",
    why: 'The tables the Kernel runs from are themselves checked.',
    svg: () => ['Coverage', 'Cycles', 'CyclesFpu', 'Isolation', 'Measure', 'Nrf52840', 'Qemu', 'QemuFlood', 'Response', 'Stimulus', 'Stress', 'StressShort', 'Timing', 'TimingShort'].map((n, i) => {
      const x = 40 + (i % 7) * 134, y = 70 + Math.floor(i / 7) * 70;
      return box(x, y, 122, 54, 'l', { fo: 0.06, rx: 6 }) + t(x + 10, y + 24, n, { s: 13, m: 1, c: 'p' }) + check(x + 104, y + 44, 'ln', 16);
    }).join('') + path('Tab/<Configuration>/Proofs.lean · Image.lean', 40, 226) +
      frag(1, ecard(40, 260, 920, 'Each table accessor returns for every argument; a dispatch binding names a Task of the configuration and one of the\nboard\'s lines; the image the Config_Checker reads is the image of the CONFIG the Kernel runs from.', 'LR', { s: 13.5 }) +
        t(40, 360, 'the last by evaluation in Lean\'s kernel; and the generated crate asserts at compile time that the image encodes CONFIG', { s: 13, c: 'd' })) });

  add({ s: 10, d: 40, ti: 'Checkers that read the binary', b: 'S10.4',
    tech: 'An ELF file opens like a drawer; three readers step in, each a column: the ELF reader, the Config_Checker, the Link_Checker (decoder, then stack bounds). Then the card on stack use.',
    mo: ['The ELF reader: every read in bounds; a symbol found has the name asked for.', 'The Config_Checker: the image decoders, the storage placement, the vector table and peripheral windows as the Task Model says.', 'The Link_Checker: its decoder reads each instruction\'s effect on SP exactly as the Lean semantics runs it; when it says yes, no function exceeds its frame and no call chain exceeds its usage.', 'The card.'],
    vo: "Then three checkers read the finished binary. The ELF reader: every read is in bounds, and a symbol it finds has the name you asked for. The config checker: its decoders accept exactly the encoding of what they return, and the storage, the vector table and the peripheral windows are placed as the model says. And the link checker, which bounds stack use. Its decoder reads each instruction's effect on the stack pointer exactly as the Lean machine semantics executes it; when it says yes, no function's frame and no chain of calls can exceed the stack it runs on. An instruction it can't read fails the build.",
    why: 'Method K on the binary, including the stack-use proof.',
    svg: () => {
      const col = (x, title, lines, keys) => box(x, 150, 296, 200, 'l', { fo: 0.05 }) + t(x + 14, 176, title, { s: 15, w: 700, c: 'l' }) + t(x + 14, 202, lines, { s: 12.5, c: 'p', lh: 1.35 }) + badges(x + 14, 318, keys);
      return box(380, 60, 240, 60, 's', { fo: 0.1, l: 'app.elf', ls: 18, lm: 1 }) + arr(440, 122, 190, 146, 'd', { h: 7 }) + arr(500, 122, 500, 146, 'd', { h: 7 }) + arr(560, 122, 810, 146, 'd', { h: 7 }) +
        col(40, 'ELF reader', 'every read of the file in bounds;\na symbol found has the name\nasked for; bytes at an address\nare the file\'s', 'VL') +
        frag(1, col(352, 'Config_Checker', 'decoders return for every input\nand accept exactly the encoding\nof what they return; storage,\nvector table and windows as the\nTask Model says', 'VLM')) +
        frag(2, col(664, 'Link_Checker', 'decoder = the Lean semantics on\nSP and control; when it says yes,\nno frame exceeds its bound and\nno call chain its usage; an\nunreadable instruction fails', 'VL')) +
        frag(3, ecard(150, 380, 700, 'No function\'s frame, and no chain of calls, exceeds the stack it runs on.', 'X', { s: 15 }) +
          path('flow_ok_sound · mrun_within_frame · check_walk_within_usage', 150, 456));
    } });

  add({ s: 10, d: 35, ti: 'On the rig: stack painting, and a checker caught', b: 'S10.5',
    tech: 'A Rig Report: stacks painted, the deepest use seen (amber) against the Link_Checker\'s bound (white line) for two configurations. Then a red card: the nightly campaign that caught the Link_Checker under-counting.',
    mo: ['--stack: stack regions painted with a pattern, the app runs, the regions are read back. Painting gives a lower bound; the checker an upper bound. They must not cross.', 'The nightly campaign: on 2026-11-27 it caught the Link_Checker\'s decoder under-counting a class of stack frames by about 1,700 bytes. Fixed.'],
    vo: "On the rig, every stack is painted with a pattern before the run and read back after. The deepest use seen is a lower bound on the true maximum; the link checker's bound is an upper bound; they must never cross, and they don't. And the checkers are checked too. In November the nightly campaign, verification plus the hour-long runs, caught the link checker's decoder under-counting a class of stack frames by about seventeen hundred bytes. It was fixed. Each campaign so far has failed on something, and led to fixing it.",
    why: 'Shows a measured lower bound against a proved upper bound, and a checker being caught.',
    svg: () => rreport(30, 54, 940, 'cargo xtask hil --stack', 'PASS', [], { h: 250, date: 'stress short 2026-12-04' }) +
      [['measure · Kernel main stack', 2268, 3928, '2,268 of 3,928'], ['stress short · Kernel main stack', 1268, 4576, '1,268 of 4,576'], ['stress short · part1 Partition', 176, 280, '176 of 280']].map(([l, v, b, s], i) =>
        bound(300, 108 + i * 58, 440, v, b, { l, v: s, b: 'bound' })).join('') + t(46, 280, 'deepest use seen ≤ the Link_Checker\'s bound, in every region', { s: 13, c: 'g' }) +
      frag(1, note(30, 330, 940, 130, 'the nightly campaign: the verification job, then the hour-long timing and stress runs\n2026-11-27: caught the Link_Checker\'s decoder under-counting a class of stack frames by about 1,700 bytes,\nand the main-stack bound on four rig builds. Both fixed.\nCampaigns on 2026-11-18, 11-27 and 12-04 each failed on something they then led to fixing.', 'r', { s: 13.5 })) });

  /* ============ S11 · The deadline theorem ============ */
  add({ s: 11, d: 35, ti: 'The Analyzer', b: 'S11.1',
    tech: 'The recurrence as the Analyzer states it, with its terms labelled. Then the iteration: w climbs and stops (a number line with three dots: 3 → 4 → 4), "least fixed point". Then the card and its small print.',
    mo: ['The recurrence: w = base + Σ ⌈(w + J)/T⌉ · C over the more urgent Tasks; base holds C, the blocking B and the overhead O.', 'Iterate from below until it stops: the least fixed point.', 'The card; small print: the JSON readers and the report text are not proved.'],
    vo: "The deadline claim starts with the analyzer. For each task it solves a recurrence: its own work, plus the longest blocking, plus kernel overhead, plus the interference of more urgent tasks, each counted once per release that can land in the window. Iterate from below until the number stops changing: that's the least fixed point, and the response-time bound. Verus and Lean both prove that's what the analyzer computes, that each term is as specified, and that the verdict follows. Its input readers and report text are tested, not proved.",
    why: 'The number the deadline theorem is about.',
    svg: () => box(100, 64, 800, 110, 'a', { fo: 0.05 }) + t(500, 110, 'w  =  base  +  Σ  ⌈(w + Jₖ) / Tₖ⌉ · Cₖ', { a: 'middle', s: 28, m: 1, c: 'a', w: 700 }) +
      t(500, 150, 'base = C + B (blocking) + O (Kernel overhead) · the sum runs over more urgent Tasks', { a: 'middle', s: 14, c: 'p' }) +
      frag(1, line(150, 250, 850, 250, 'k', { sw: 3 }) + [[3, 'w₀ = 3'], [4, 'w₁ = 4'], [4, 'w₂ = 4']].map(([v, l], i) => `<circle cx="${150 + v * 140}" cy="250" r="${10 - i * 2}" fill="${P.a}" opacity="${0.5 + i * 0.25}"/>` +
        t(150 + v * 140, 226 - i * 18, l, { a: 'middle', s: 14, m: 1, c: 'a' })).join('') + t(830, 290, 'least fixed point', { a: 'end', s: 16, c: 'g', w: 700 })) +
      frag(2, ecard(100, 320, 800, 'The response time reported is the least fixed point of the recurrence; the blocking,\noverhead and interference terms are as specified; the verdict follows.', 'VL', { s: 14 }) +
        t(100, 430, 'proved also: which inputs are refused, how names resolve · not proved: the JSON readers, the report text', { s: 13, c: 'd' }) + path('rsk-analyzer: rta.rs · terms.rs · Rta/*.lean', 100, 456)) });

  add({ s: 11, d: 50, ti: 'The deadline theorem, in layers', b: 'S11.2',
    tech: 'The statement large at the top. Four periwinkle slabs below, each sliding in under the last and a little closer to the machine: an abstract run; the Kernel\'s extracted functions; entries; a machine with the interrupt controller\'s pending bits, from reset.',
    mo: ['The statement: a Task the Analyzer reports schedulable with bound R has every Job finished within R.', 'Layer 1: over an abstract run.', 'Layer 2: over the Kernel\'s extracted functions, with the compiled input check\'s answer in place of the input hypotheses.', 'Layer 3: over entries.', 'Layer 4: over a machine with the interrupt controller\'s pending bits, from reset.'],
    vo: "Now the theorem at the top of the pyramid. If the analyzer reports a task schedulable with bound R, every job of that task finishes within R. It's proved in Lean, in layers, each closer to the real machine. First over an abstract run. Then over the kernel's own extracted functions, with the compiled input check's answer standing in for hypotheses about the input. Then over kernel entries. And finally over a machine with the interrupt controller's pending bits, starting from reset.",
    why: 'The top claim, and how it is brought down to the machine.',
    svg: () => box(60, 60, 880, 80, 'g', { fo: 0.06 }) + t(500, 96, 'A Task the Analyzer reports schedulable with bound R', { a: 'middle', s: 20, w: 700 }) + t(500, 124, 'has every Job finished within R.', { a: 'middle', s: 20, w: 700, c: 'g' }) +
      [['over an abstract run', 'Sched/Link.lean'], ['over the Kernel\'s extracted functions', 'property18_kernel_checked'], ['over entries', 'the entry cores\' run'], ['over a machine with the NVIC\'s pending bits, from reset', 'property18_from_reset']].map(([l, f], i) =>
        frag(i + 1, box(80 + i * 30, 170 + i * 74, 840 - i * 60, 60, 'ln', { fo: 0.08 + i * 0.04 }) + t(100 + i * 30, 207 + i * 74, `${i + 1}  ${l}`, { s: 16, c: 'ln', w: 700 }) +
          t(900 - i * 30, 207 + i * 74, f, { a: 'end', s: 12, m: 1, c: 'd' }))).join('') + path('Lean only: a statement about runs', 80, 550) });

  add({ s: 11, d: 45, ti: 'What it supposes', b: 'S11.3',
    tech: 'The theorem card flips: four padlock tags for its hypotheses. Then the finding: the Follows tag cracks; Along replaces it, with two witness chips under it. Last, a slate card "every time bound: nothing proved" with arrows from hypotheses 1–3 to a small bench.',
    mo: ['The hypotheses: arrivals within their jitter; no Job needs more than its Budget; each Kernel section within its measured bound; the run follows the execution.', 'A proof found that Follows, as first stated, holds of no all-sporadic configuration. It was replaced by Along, with two proved witnesses.', 'Every time bound: nothing proved. Hypotheses 1 to 3 come from the rig.'],
    vo: "Flip the theorem over, and here's what it supposes. Each arrival is served within its jitter. No job needs more than its budget. Each kernel section stays within its measured bound. And the model's run follows the machine's execution. That last one has a story. A proof showed that the assumption, as first written, holds for no configuration whose tasks are all sporadic. The theorem was resting on something that could never be true. So it was replaced with one stated for a single execution, and two witnesses of that were proved. And notice: no time bound is proved anywhere. Every one of them is measured on the rig.",
    why: 'The theorem\'s edges, including a proof catching a bad assumption.',
    svg: () => {
      const H = ['each arrival is served within its jitter', 'a Job needs no more than its Budget', 'each Kernel section is within its measured bound', 'the run follows the execution: Follows'];
      return t(40, 70, 'the deadline theorem supposes:', { s: 15, c: 'd' }) + H.map((h, i) => box(40, 84 + i * 46, 470, 38, 'tr', { fo: 0.06 }) + trust(62, 101 + i * 46, { s: 1.1 }) + t(84, 108 + i * 46, `${i + 1}  ${h}`, { s: 14, c: 'i' })).join('') +
        frag(1, `<path d="M300 222 l14 10 l-8 8 l16 10" fill="none" stroke="${P.r}" stroke-width="3"/>` + box(560, 84, 400, 130, 'r', { fo: 0.06 }) +
          t(576, 110, 'a proof found that Follows, as first stated,', { s: 14, c: 'r', w: 700 }) + t(576, 132, 'holds of no all-sporadic configuration', { s: 14, c: 'r', w: 700 }) + path('Sched/FollowsFinding.lean', 576, 156) +
          arr(760, 172, 760, 196, 'ln') + box(560, 222, 400, 78, 'ln', { fo: 0.08 }) + t(576, 248, 'Along: for one execution', { s: 14, c: 'ln', w: 700 }) +
          t(576, 270, 'witnesses: an entry observing the time base;\na Release followed by a dispatch', { s: 12.5, c: 'p', lh: 1.35 })) +
        frag(2, box(40, 320, 920, 110, 's', { fo: 0.05 }) + t(60, 350, 'every time bound: nothing proved', { s: 17, w: 700, c: 's' }) + t(60, 376, 'no static execution-time analysis; all times are measured on the rig', { s: 14, c: 'p' }) +
          [1, 2, 3].map(k => pill(560 + (k - 1) * 120, 356, 'hyp. ' + k + ' ← rig', 'a', { s: 12, h: 26, w: 110 })).join(''));
    } });

  add({ s: 11, d: 30, ti: 'Pause: when a Job needs more than its Budget', b: 'S11.4',
    tech: 'A question card. The ring and the cue. Then the answer: two small cards side by side, "overrun detected → response" and "the theorem stops covering that Job; containment keeps it from spreading".',
    mo: ['The question: the theorem supposes a Job needs no more than its Budget. What happens on the real board when one doesn\'t?', 'Pause: the ring counts down from 4.', 'Answer: the Kernel detects the overrun and applies the Partition\'s response; the theorem no longer covers that Job; containment keeps it from spreading.'],
    vo: "Try this one. The theorem supposes no job needs more than its budget. So what happens on the real board when one does? … The kernel detects the overrun and applies that partition's response, both proved earlier. The theorem stops covering that job. And the containment proofs keep the damage inside its partition. Which is exactly what the next test checks.",
    why: 'Pause-and-try beat linking the theorem\'s hypotheses to the Budget and containment proofs.',
    svg: () => box(120, 80, 760, 160, 'a', { fo: 0.06 }) + t(500, 134, 'The theorem supposes a Job needs no more than its Budget.', { a: 'middle', s: 20, w: 700 }) +
      t(500, 180, 'What happens on the real board when one doesn\'t?', { a: 'middle', s: 20, w: 700, c: 'a' }) + pause(1) +
      frag(2, ecard(120, 280, 370, 'The Kernel detects the overrun and\napplies the Partition\'s response.', 'VL', { s: 14 }) +
        ecard(510, 280, 370, 'The theorem stops covering that Job;\ncontainment keeps it from spreading.', 'VL', { s: 14 })) });

  add({ s: 11, d: 45, ti: 'On the rig: stress', b: 'S11.5',
    tech: 'A Rig Report with two columns (short, hour), both PASS. Lower-criticality rows get a muted red "FAIL by design" stamp; part0\'s rows a green outline. The storm row shows intakes against MIT windows.',
    mo: ['--stress: lower-criticality Tasks overrun on purpose; the stimulus storms pulse faster than its 15 ms MIT. part0 runs on.', 'part0\'s longest responses against their WCRTs; the storm cut to one intake per MIT window; the intake handler, lag and hold within their bounds.', 'The Analyzer\'s verdict on the whole configuration is FAIL, by design: log and sampler are not schedulable. The claim is the protected Partition, with a 15 % margin.'],
    vo: "The stress test makes things go wrong on purpose. Lower-criticality tasks overrun their budgets, and the stimulus storms the sporadic task faster than its minimum inter-arrival time, for three minutes or for an hour. The protected partition doesn't notice. Control ran three hundred and sixty-six thousand jobs, the longest taking under eight-tenths of a millisecond, against an analysed worst case of eight point seven. The storm was cut to at most one intake per window. And the analyzer's verdict on the configuration as a whole is a fail, by design: the unprotected tasks really aren't schedulable. What the run claims is the protected partition.",
    why: 'The strongest end-to-end evidence that containment and the analysis hold together.',
    svg: () => rreport(30, 54, 940, 'cargo xtask hil --stress', null, [], { h: 400, date: '2026-12-04' }) + stamp(640, 66, 'PASS · PASS', 'g', { s: 14 }) +
      tbl(46, 108, [{ w: 400 }, { w: 250, m: 1, s: 12.5 }, { w: 250, m: 1, s: 12.5 }], [
        ['', 'short · 180 s', 'hour · 3,660 s'],
        ['pa|part0.control: Jobs · longest · WCRT', '18,000 · 0.767 · 8.717 ms', '366,000 · 0.767 · 8.717 ms'],
        ['pa|part0.echo', '5,999 · 0.319 · 9.128 ms', '121,999 · 0.375 · 9.128 ms'],
        ['pa|part0.sensor, longest response', '5.930 ms', '5.970 ms'],
        ['storm: intakes vs 15 ms MIT windows', '11,944 of ≤ 12,001', '242,850 of ≤ 244,001'],
        ['intake handler (bound 2,600 cycles)', '≤ 2,296 · 35.9 µs', '≤ 2,296'],
        ['largest release lag (bound 12,500)', '9,492', '10,708'],
        ['hold (bound 11,000)', '7,450 · 116.4 µs', '7,450']], { s: 13.5, rh: 34, f: [0, 1, 1, 1, 1, 1, 1, 1] }) +
      frag(2, `<rect x="40" y="114" width="920" height="102" rx="6" fill="none" stroke="${P.g}" stroke-width="2.5"/>` +
        t(46, 410, 'part1.log, part2.sampler: not schedulable', { s: 14, c: 'r' }) + stamp(470, 404, 'Analyzer: FAIL by design', 'r', { s: 13, r: -3 }) +
        t(620, 410, 'the claim: part0, with a 15 % margin', { s: 14, c: 'g', w: 700 })) });

  add({ s: 11, d: 35, ti: 'On the rig: the numbers the theorem takes', b: 'S11.6',
    tech: 'Left: the measurement configuration\'s report, with an arrow into hypothesis 3\'s padlock. Right: the cycle-attribution test: two Tasks spin the same loop, one preempted. A table of the variants: plain FAIL (open, red dot), FP pass, older pass. Δ_entry as a pill.',
    mo: ['The measurement configuration: every Kernel timing parameter and execution time is measured here, and feeds the theorem\'s hypotheses.', 'Cycle attribution: two Tasks spin the same loop, one preempted. If a Job is charged only its own cycles, their accounts agree.', 'Plain: FAIL, open — a Job\'s account includes Kernel entries that interrupt it without a switch. FP: pass. The difference per entry becomes Δ_entry.'],
    vo: "The numbers the theorem takes come from one configuration built for measuring: forty thousand releases, the largest lag ninety-three microseconds, the hold ninety. One more test checks the budget accounting itself: two tasks spin the same loop, one of them preempted, and their accounts should agree. With floating point, they do. In the plain variant they don't, by twelve percent against a limit of ten: a job's account also includes kernel entries that interrupt it without a switch. That one is open, and a change to the judgement is queued. The difference per entry becomes a parameter of the analysis.",
    why: 'Where the hypotheses\' numbers come from, and an open failure shown as one.',
    svg: () => rreport(30, 54, 440, 'measure configuration', 'PASS', ['Releases ............ 40,495', 'largest lag ......... 5,964 · 93.2 µs', 'hold ................ 5,784 · 90.4 µs', 'pulses answered ..... 9,999 / 9,999', 'median latency ...... 110 µs'], { s: 13, h: 184, date: '2026-12-04' }) +
      arr(64, 248, 64, 298, 'a') + trust(54, 318, { s: 1.2, l: 'hypothesis 3: Kernel sections within their measured bounds', ls: 13 }) +
      frag(1, box(500, 54, 470, 140, 's', { fo: 0.05 }) + t(516, 80, '--cycles: the same spin, twice', { s: 14, w: 700, c: 's' }) +
        box(516, 96, 200, 30, 'pa', { fo: 0.5, rx: 4, l: 'control: not preempted', ls: 12 }) + box(516, 136, 90, 30, 'pc', { fo: 0.5, rx: 4 }) + box(612, 136, 20, 30, 'ru', { fo: 0.6, rx: 2 }) + box(638, 136, 110, 30, 'pc', { fo: 0.5, rx: 4, l: 'log', ls: 12 }) +
        t(764, 116, 'accounts\nshould agree', { s: 13, c: 'p' })) +
      frag(2, tbl(500, 230, [{ w: 170 }, { w: 90 }, { w: 210 }], [['variant', 'verdict', 'difference'], ['plain', 'r|FAIL · open', '12.14 % vs 10 %'], ['floating point', 'g|pass', '10.86 % vs 15 %'], ['older, shorter spin', 'g|pass', '5.30 % vs 10 %']], { s: 13.5, rh: 30 }) +
        `<circle cx="958" cy="256" r="7" fill="${P.r}"/>` + t(500, 362, 'a Job\'s account includes Kernel entries that interrupt it without a switch\n(about 3,500–3,700 cycles each); a change to the judgement is queued', { s: 12.5, c: 'd' }) +
        pill(500, 410, 'Δ_entry: 2,837 cycles plain · 2,965 FP', 'a', { s: 13 })) });
})(typeof window !== 'undefined' ? window : globalThis);
