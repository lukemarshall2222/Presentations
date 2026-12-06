/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from, their sections or rows.
   Split over frames.js (S0–S3), frames2.js (S4–S7), frames3.js (S8–S11), frames4.js (S12–S15, totals). */
(function (G) {
  const D = G.SB_DRAW;
  const { P, t, box, pill, arr, line, frag, fragOut, stamp, check, cross, rs, tty, chip, devboard, panel,
    badge, badges, trust, mutant, ladder5, bracket, ecard, rreport, ribbon, analyzer, code } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'The proof setup', fam: 'pr' },
    { id: 'S2', name: 'The rig setup', fam: 'rg' },
    { id: 'S3', name: 'The map', fam: 'in' },
    { id: 'S4', name: "The Kernel's logic", fam: 'ke' },
    { id: 'S5', name: 'Time', fam: 'tm' },
    { id: 'S6', name: 'Faults and the safe state', fam: 'ke' },
    { id: 'S7', name: 'Walls in memory', fam: 'sp' },
    { id: 'S8', name: 'Down to the metal', fam: 'rg' },
    { id: 'S9', name: 'Messages, protocols and the API', fam: 'sp' },
    { id: 'S10', name: 'From declaration to binary', fam: 'de' },
    { id: 'S11', name: 'The deadline theorem', fam: 'tm' },
    { id: 'S12', name: 'Proofs about applications', fam: 'ap' },
    { id: 'S13', name: 'Keeping the proofs honest', fam: 'pr' },
    { id: 'S14', name: 'What no proof covers', fam: 'in' },
    { id: 'S15', name: 'The guarantees', fam: 'ok' },
  ];

  /* ---------- shared frame helpers ---------- */
  const hd = (s, sub) => t(28, 40, s, { s: 22, w: 800 }) + (sub ? t(28, 62, sub, { s: 14, c: 'd' }) : '');
  const cap = (s, c = 'd', y = 540) => t(500, y, s, { a: 'middle', s: 15, c, w: 600 });
  const path = (s, x = 28, y = 548) => t(x, y, s, { s: 11, c: 'd', m: 1 });
  function tbl(x, y, cols, rows, o = {}) {
    const fs = o.s || 14, rh = o.rh || fs * 1.9;
    let s = '';
    rows.forEach((r, i) => {
      let cx = x;
      const ry = y + i * rh;
      if (i === 0 && o.head !== false) s += line(x, ry + rh * 0.35, x + cols.reduce((a, c) => a + c.w, 0), ry + rh * 0.35, 'k', { sw: 1.5 });
      let row = `<g class="trow" data-i="${i}">`;
      r.forEach((cell, j) => {
        let c = i === 0 && o.head !== false ? 'd' : (o.c || 'i'), txt = String(cell);
        const m = /^([a-z]{1,2})\|/.exec(txt); if (m && D.P[m[1]]) { c = m[1]; txt = txt.slice(m[0].length); }
        const ax = cols[j].a === 'middle' ? cx + cols[j].w / 2 : cols[j].a === 'end' ? cx + cols[j].w - 8 : cx;
        row += t(ax, ry, txt, { s: cols[j].s || fs, c, a: cols[j].a, m: cols[j].m, w: i === 0 && o.head !== false ? 700 : (cols[j].b ? 700 : 500) });
        cx += cols[j].w;
      });
      row += '</g>';
      s += o.f && o.f[i] ? frag(o.f[i], row) : row;
    });
    return s;
  }
  // the pause-and-try corner: ring + cue
  const pause = (f, cue = 'pause the video and think it through') => frag(f, D.ring(940, 58, 4, { l: 'pause · 4 s' }) + t(500, 522, cue, { a: 'middle', s: 18, c: 'a', w: 700 }));
  // a small Ladder of Levels with brackets: br = [[a, b, colour, label, dash]]
  function mini(x, y, o = {}) {
    const w = o.w || 170, h = o.h || 28;
    let s = ladder5(x, y, { w, h, ls: 11, crack: o.crack });
    (o.br || []).forEach(([a, b, c, l, dash], i) => { s += bracket(x + w + 10 + (o.col ? o.col[i] || 0 : 0), y, a, b, c, l, { h, ls: 11, dash, bw: 9 }); });
    return s;
  }
  // a dark title overlay
  const titleCard = (f, sub = 'What IronOxide proves, what it tests on real boards, and how') => frag(f,
    `<rect x="0" y="0" width="1000" height="562.5" fill="#111318" opacity=".92"/>` + t(500, 270, 'Checked Twice', { a: 'middle', s: 56, w: 800 }) + t(500, 310, sub, { a: 'middle', s: 17, c: 'd' }));

  const F = [];
  const add = f => F.push(f);

  /* ============ S0 · Cold open ============ */
  add({ s: 0, d: 45, ti: 'How do you know?', b: 'S0',
    tech: 'One sentence types in over a one-lane amber Timeline where three Jobs finish before their ▼. Zoom out: the sentence sits on a pyramid of 12 smaller claim cards, each with a coloured left stripe in its tool\'s hue. Then a badge row (Verus, Lean, Creusot, Kani, checker, rig) and the question in amber. The title card fades over everything.',
    mo: ['"Every Job finishes within its bound." Three Jobs finish before their deadlines.', 'Zoom out: the claim stands on a pyramid of smaller claims.', 'Each claim takes a tool\'s colour; the question: how do you know?', 'Title card: Checked Twice.'],
    vo: "IronOxide is a small Rust kernel for a Cortex-M4 microcontroller, and it exists to make one claim: every job finishes within its bound. That claim stands on hundreds of smaller ones. That the right task runs. That a lock is always released. That this register means what the code thinks it means. No single tool can check them all. Some are checked by provers on the source, some on the compiled code, some by programs that read the finished binary, and some can only be measured on real boards. This video is about which is which, how each check works, and what is still assumed. In short: how do you know?",
    why: 'States the question the whole video answers, and shows that the big claim is many small ones.',
    svg: () => {
      const T = D.TL({ x: 230, y: 92, w: 540, t0: 0, t1: 30, lanes: [['Jobs', 'pa']], lh: 46, tick: 10, lw: 60 });
      const rows = [
        [['the right Task runs', 'ln'], ['locks never deadlock', 've'], ['the clock does not drift', 've']],
        [['Budgets are enforced', 've'], ['faults stay contained', 'ln'], ['memory is walled', 'ka'], ['stubs restore registers', 'ln']],
        [['no overflow', 've'], ['this register means that', 'tr'], ['the binary is the config', 'l'], ['the chip takes this exception', 's'], ['this time was measured', 's']],
      ];
      const pyr = rows.map((r, k) => {
        const w = [220, 200, 178][k], gap = 10, x0 = 500 - (r.length * w + (r.length - 1) * gap) / 2, y = 250 + k * 62;
        return r.map(([s, c], i) => box(x0 + i * (w + gap), y, w, 48, 'k', { fo: 0.5, rx: 6 }) +
          `<rect x="${x0 + i * (w + gap)}" y="${y}" width="6" height="48" rx="3" fill="${P[c]}"/>` + t(x0 + i * (w + gap) + w / 2 + 3, y + 29, s, { a: 'middle', s: 12.5, c: 'p' })).join('');
      }).join('');
      return t(500, 62, 'Every Job finishes within its bound.', { a: 'middle', s: 28, w: 800 }) +
        T.axis() + [0, 10, 20].map(v => T.rel(0, v)).join('') + T.job(0, 0.5, 4) + T.job(0, 10.5, 14) + T.job(0, 20.5, 25) + [8, 18, 28].map(v => T.dl(0, v)).join('') +
        frag(1, line(500, 196, 500, 246, 'd', { dash: 1 }) + pyr) +
        frag(2, badges(500 - D.badges.w('VLCKXH', 13) / 2, 450, 'VLCKXH', { s: 13, h: 24 }) + t(500, 512, 'How do you know?', { a: 'middle', s: 24, c: 'a', w: 800 })) +
        titleCard(3);
    } });

  /* ============ S1 · The proof setup ============ */
  add({ s: 1, d: 25, ti: 'The Ladder of Levels', b: 'S1.1',
    tech: 'Five shelves build bottom up: Chip (filled slate), Binary, Compiled code (periwinkle), Source (teal), Specification (white). An example on each, to the right. Then a jagged red crack between Compiled code and Binary, labelled with the compiler and linker. No tool brackets yet: each lands when its tool is introduced.',
    mo: ['Chip and Binary: what runs.', 'Compiled code and Source: what the programmer and the compiler see.', 'Specification on top: what was meant.', 'A crack between Compiled code and Binary: the compiler, assembler and linker.'],
    vo: "A proof is always a proof about some text. Picture five levels. At the bottom, the chip itself, and the binary it runs. Above them, the compiled code, and the Rust source you wrote. And on top, the specification: what you meant. Between the compiled code and the binary sit the compiler's back end, the assembler and the linker. Different tools read different levels, so each catches what the others can't see.",
    why: 'Introduces the spine of the video: every tool is later placed on this ladder.',
    svg: () => {
      const x = 300, y = 80, w = 320, h = 66, ex = [
        ['what was meant', 'i'], ['plan_frame.rs, with its ghost code', 've'], ['MIR: the crate after the compiler\'s front end', 'ln'], ['the linked ELF: machine code', 's'], ['nRF52840 silicon', 's']];
      const shelf = i => {
        const [name, c] = [['Specification', 'i'], ['Source', 've'], ['Compiled code', 'ln'], ['Binary', 's'], ['Chip', 's']][i];
        return box(x, y + i * h + 4, w, h - 8, c, { fo: i === 4 ? 0.22 : 0.07, rx: 6, sw: 1.5 }) + t(x + 16, y + i * h + h / 2 + 6, name, { s: 17, c, w: 700 }) +
          t(x + w + 24, y + i * h + h / 2 + 5, ex[i][0], { s: 13, c: ex[i][1] === 'i' ? 'd' : ex[i][1] });
      };
      return shelf(4) + shelf(3) + frag(1, shelf(2) + shelf(1)) + frag(2, shelf(0)) +
        frag(3, ladder5.crack(x, y, w, h) + t(x - 18, y + 3 * h + 5, 'compiler · assembler · linker', { a: 'end', s: 13, c: 'r', w: 700 }));
    } });

  add({ s: 1, d: 30, ti: 'Verus: a contract on the source', b: 'S1.2',
    tech: 'The real signature of plan_frame, then its four ensures clauses in teal. To the right: card → SMT problems → Z3 → ✓. Below: three sliders (floor, bottom, top) sweep while one green ✓ stays lit. Last, three pills for what Verus checks without being asked.',
    mo: ['The function that places a new Job\'s stack frame.', 'Its ensures clauses, in teal: what every result satisfies.', 'Verus turns the claim into SMT problems for Z3. The sliders sweep; the ✓ never goes out: every input, not samples.', 'Checked without being asked: no overflow, no index out of range, no panic.'],
    vo: "Verus is a verifier for Rust. Next to a function you write what it guarantees. Here, the function that places a new job's stack frame. If it returns a frame, the frame is eight-byte aligned, at or above the stack's bottom, and fits below the floor. If it returns nothing, one of three stated reasons holds. Verus turns that into logic problems for an SMT solver, Z3, and proves it for every possible input. And without being asked, it also proves no arithmetic overflows, no index goes out of range, and nothing panics.",
    why: 'Method A: the most common kind of proof in the project, shown on real code.',
    svg: () => rs(40, 78, [
      'pub fn plan_frame(floor: u32, bottom: u32, top: u32) -> (frame: Option<u32>)',
      '+1ve|    ensures',
      '+1ve|        frame.is_some() ==> frame.unwrap() % 8 == 0,',
      '+1ve|        frame.is_some() ==> bottom <= frame.unwrap(),',
      '+1ve|        frame.is_some() ==> frame.unwrap() + FRAME_BYTES <= floor,',
      '+1ve|        frame.is_none() ==> floor > top || floor < FRAME_BYTES || …,',
      '{ … }'], { s: 13 }) +
      frag(2, box(730, 90, 110, 44, 've', { l: 'SMT problems', ls: 13 }) + arr(785, 136, 785, 170, 've') + box(745, 172, 80, 44, 've', { l: 'Z3', ls: 16 }) + check(870, 202, 'g', 30) +
        ['floor', 'bottom', 'top'].map((n, i) => line(160, 330 + i * 44, 620, 330 + i * 44, 'k', { sw: 4 }) + t(60, 335 + i * 44, n, { s: 14, m: 1, c: 'p' }) +
          `<circle cx="${[250, 470, 560][i]}" cy="${330 + i * 44}" r="9" fill="${P.ve}"/>` + t(640, 335 + i * 44, ['any u32', 'any u32', 'any u32'][i], { s: 12, c: 'd' })).join('') +
        check(760, 382, 'g', 44) + t(800, 378, 'for every input,\nnot for samples', { s: 14, c: 'g', w: 700 })) +
      frag(3, ['no overflow', 'no index out of range', 'no panic'].map((s, i) => pill(160 + i * 230, 480, s, 've', { s: 14, w: 210 })).join('') + t(500, 535, 'checked without being asked', { a: 'middle', s: 13, c: 'd' })) });

  add({ s: 1, d: 25, ti: 'Ghost code, and one invariant for the whole Kernel', b: 'S1.2',
    tech: 'Left card: what Verus reads, with the ghost contract in teal. Right card: what runs, the same text with the teal erased (the teal lines fade out in the deck). Below: Kernel::inv as a band; six Kernel functions above it, each with an arrow in (requires) and out (ensures). Last, the new clause slots into the band.',
    mo: ['What Verus reads: the function with its ghost contract.', 'What runs: the same text, ghost parts erased.', 'One invariant, Kernel::inv: every Kernel function requires it and ensures it.', 'Add a clause, and every function must prove it: in the safe state, no Release.'],
    vo: "The contract is ghost code: it exists for the proof and is erased from the program that runs. What runs is the same text, minus the ghost parts. The kernel also carries one big invariant, a statement every kernel function needs on entry and must restore on exit. So adding a line to it proves that line of every state between calls. Like this one: in the safe state, nothing is released.",
    why: 'Method B and ghost erasure: why a source proof is about the code that actually runs.',
    svg: () => rs(40, 80, ['pub fn plan_frame(floor: u32, …) -> (frame: Option<u32>)', 've|    ensures frame.is_some() ==> frame.unwrap() % 8 == 0,', 've|            …', '{ … }'], { s: 12, title: 'what Verus reads', tc: 've' }) +
      frag(1, arr(500, 128, 545, 128, 'd') + rs(555, 80, ['pub fn plan_frame(floor: u32, …) -> Option<u32>', '{ … }'], { s: 12, title: 'what runs: ghost parts erased' })) +
      frag(2, ['select', 'dispatch', 'lock', 'unlock', 'timer_event', 'fault'].map((f, i) => {
        const x = 80 + i * 145;
        return pill(x, 250, f, 'ru', { s: 13, m: 1, w: 120 }) + arr(x + 30, 352, x + 30, 284, 've', { sw: 2, h: 8 }) + arr(x + 90, 284, x + 90, 352, 've', { sw: 2, h: 8 });
      }).join('') + t(110, 312, 'requires', { s: 11, c: 've', a: 'end' }) + t(905, 312, 'ensures', { s: 11, c: 've' }) +
        box(60, 356, 880, 56, 've', { fo: 0.12 }) + t(500, 391, 'Kernel::inv', { a: 'middle', s: 20, m: 1, c: 've', w: 700 })) +
      frag(3, rs(220, 440, ['// in Kernel::inv_unrecorded', 've|&&& (self.safe_state ==> self.no_release())'], { s: 14 }) + t(780, 486, 'proved of every\nKernel state between calls', { s: 13, c: 'g' })) });

  add({ s: 1, d: 30, ti: 'Models, and what is trusted', b: 'S1.2',
    tech: 'Three grey blueprint cards for the Verus models. The trusted cell_with_own card with #[verifier::external_body], and a padlock clipping onto it. A ledger card: every trusted item is listed; cargo xtask check fails on one that is not. Last, a small Ladder with the teal Verus bracket landing on Source, and the counter.',
    mo: ['Models: specification-only stand-ins for the hardware, the assembly stubs and a run.', 'A trusted specification: Verus does not read the body; the contract is assumed (padlock).', 'Every trusted item is in a register; cargo xtask check fails on any that is not.', 'The Verus bracket lands on Source: 1,247 items verified across four crates.'],
    vo: "Verus can only read Rust. So whatever isn't Rust gets a model: the interrupt controller and the memory protection unit, the assembly stubs, the history of a run. The code is proved against the model. At the very bottom, a few functions are a single register access or a single instruction, and no Rust proof can see inside them. Their contracts are trusted: stated and assumed. Each one is listed in a register, and the build's check fails on any that isn't. In all, Verus verifies twelve hundred and forty-seven items across four crates.",
    why: 'Methods C and D: what a Verus proof stands on.',
    svg: () => [['hw_model.rs', 'the NVIC · BASEPRI ·\nthe MPU\'s decision ·\nthe exception frame'], ['stub_model.rs', 'the assembly stubs'], ['history.rs', 'the ghost history\nof a run']].map(([n, d], i) =>
      box(40 + i * 310, 64, 290, 104, 's', { fo: 0.06, dash: 1, rx: 8 }) + t(56 + i * 310, 92, n, { s: 15, m: 1, c: 's', w: 700 }) + t(56 + i * 310, 118, d, { s: 13, c: 'p' })).join('') +
      frag(1, rs(40, 196, ['#[verifier::external_body]', 'fn cell_with_own<T, R, F: FnOnce(&mut T) -> R>(cell: &ResourceCell<T>, f: F) -> (r: R)',
        've|    requires forall|v: &mut T| #[trigger] f.requires((v,)),', 've|    ensures exists|v: &mut T| #[trigger] f.ensures((v,), r),'], { s: 12 }) +
        trust(712, 222, { s: 1.4, l: 'trusted: body not read', ls: 13 })) +
      frag(2, box(700, 250, 260, 74, 'tr', { fo: 0.06 }) + t(714, 274, 'docs/proof_assumptions.toml', { s: 12, m: 1, c: 'tr' }) + t(714, 296, 'cargo xtask check fails on\nany trusted item not listed', { s: 12, c: 'p' })) +
      frag(3, mini(60, 360, { w: 190, h: 30, br: [[1, 1, 've', 'Verus']] }) + t(400, 400, '1,247 verified', { s: 34, w: 800, c: 've' }) +
        t(400, 432, 'rsk-logic 353 · rsk-kernel 489 · rsk 78 · rsk-gen 327', { s: 14, c: 'p' }) + path('Verus 0.2026.10.04 · Z3 4.16.0', 400, 462)) });

  add({ s: 1, d: 25, ti: 'Aeneas: from the compiled crate to Lean', b: 'S1.3',
    tech: 'A pipeline of seven boxes left to right, each with its role under it. Below, a stack of tactic lines each ticking ✓, and the line "checked by Lean\'s kernel".',
    mo: ['The crate, compiled: ghost code is already gone in the MIR.', 'Charon extracts the MIR; Aeneas turns it into pure Lean definitions.', 'Lean checks hand-written theorems about those definitions.', 'A proof assistant: a person writes the steps; a small kernel checks every one.'],
    vo: "The second route starts from what the compiler made. The crate is compiled, ghost code erased, to the compiler's mid-level form. A tool called Charon extracts it, and Aeneas translates it into pure definitions in Lean. Lean is a proof assistant: a person writes the proof step by step, and Lean's small kernel checks every step. So these theorems are about the code as compiled, not about the text Verus read.",
    why: 'Method E: the second, independent route to the same functions.',
    svg: () => {
      const B = [['crate.rs', 've', 'source + ghost'], ['rustc', 's', 'compiler'], ['MIR', 'ln', 'ghost erased'], ['Charon', 'ln', 'extracts'], ['Aeneas', 'ln', 'translates'], ['Kernel.lean', 'ln', 'pure definitions'], ['Lean', 'ln', 'checks theorems']];
      const bx = i => 30 + i * 138;
      const one = i => box(bx(i), 110, 116, 50, B[i][1], { l: B[i][0], ls: 14, lm: i === 0 || i === 5 }) + t(bx(i) + 58, 182, B[i][2], { a: 'middle', s: 12, c: 'd' }) + (i ? arr(bx(i) - 20, 135, bx(i) - 2, 135, 'd', { h: 8 }) : '');
      return one(0) + one(1) + one(2) + frag(1, one(3) + one(4) + one(5)) + frag(2, one(6) + check(bx(6) + 58, 232, 'g', 32)) +
        frag(3, code(250, 270, ['theorem …', '  intro h', '  simp [Kernel.periodic_release] at h', '  cases …', '  …'], 'ln', { s: 14, w: 330 }) +
          [0, 1, 2, 3].map(i => check(600, 316 + i * 21, 'g', 16)).join('') + t(640, 330, 'every step checked\nby Lean\'s small kernel', { s: 15, c: 'g', w: 700 }) +
          path('Charon 40ca4ab6c · Aeneas 472b3d5 · Lean v4.35.0', 250, 430));
    } });

  add({ s: 1, d: 25, ti: 'A theorem about the compiled code', b: 'S1.3',
    tech: 'The real Lean theorem in periwinkle, with plain-words glosses fading in under each hypothesis. Then a totality tile: "returns for every input" is itself a theorem.',
    mo: ['periodic_release_made, as written.', 'In plain words: if the compiled release succeeds for a periodic Task with nothing pending, outside the safe state…', '…then the only change is that the Task is now pending.', 'Totality: "this function returns for every input" is a theorem too, on the compiled code.'],
    vo: "Here's one, proved on the day these figures were taken. Read it in plain words: if the compiled release function succeeds, for a periodic task with nothing pending, outside the safe state, then the only change it makes is that the task is now pending. Even 'this function returns for every input' is a theorem here, which means no overflow, no bad index and no panic, now on the compiled code.",
    why: 'Shows what a theorem on extracted code looks like, and that totality is proved twice.',
    svg: () => code(30, 70, ['theorem periodic_release_made',
      '    (h : logic.kernel.Kernel.periodic_release k cfg t i = ok k\')',
      '    (hkind : ∀ tc, cfg.tasks.index_usize (UScalar.cast .Usize t) = ok tc → tc.kind = logic.KIND_PERIODIC)',
      '    … (hrel : rel k.sched t.val = 0) (hsafe : k.safe_state = false) :',
      '    logic.sched.Sched.make_pending k.sched cfg t = ok k\'.sched'], 'ln', { s: 11.5 }) +
      frag(1, [['if the compiled release\nsucceeds…', 60], ['…for a periodic\nTask…', 300], ['…with nothing pending,\noutside the safe state…', 540]].map(([s, x]) => t(x, 220, s, { s: 14, c: 'p' })).join('')) +
      frag(2, arr(500, 262, 500, 292, 'ln') + box(250, 296, 500, 48, 'ln', { l: '…the only change: the Task is now pending', ls: 15 })) +
      frag(3, box(150, 384, 700, 96, 'ln', { fo: 0.05 }) + t(172, 414, 'returns for every input', { s: 17, w: 700, c: 'ln' }) +
        t(172, 440, '= no overflow, no bad index, no panic — on the compiled code', { s: 14, c: 'p' }) + path('Sched/CoreTotal.lean · Sched/TotalTime.lean', 172, 466)) });

  add({ s: 1, d: 30, ti: 'What Lean adds', b: 'S1.3',
    tech: 'Four tiles in a 2 × 2 grid, each with a small icon: a chain of states (runs), a class with a parameter (assumption classes), hex halfwords decoding into instructions (machine semantics), two brackets over one function (two provers). Right: a small Ladder; the periwinkle bracket lands on Compiled code, a thin one reaching Binary for the stubs.',
    mo: ['Runs: a transition system whose steps are the Kernel\'s functions; theorems by induction over every run.', 'Assumption classes: the hardware\'s contract is a parameter; where it can be built from proven parts, it is.', 'A machine semantics: halfwords from a linked binary decode and run to the stub model\'s state.', 'Two provers, one function: a slip would have to happen twice.', 'The Lean bracket lands on Compiled code, and reaches Binary for the stubs.'],
    vo: "Lean also does things that are awkward in Verus. It proves things about whole runs, by induction: the deadline theorem lives here. It takes the hardware's contract as a parameter, and builds it from proven parts where it can. It has a model of the processor's instructions, so the assembly stubs are proved from the bytes in the linked binary. And because Verus and Lean both prove the kernel's functions, from different text, a slip would have to happen twice.",
    why: 'Methods F, G and H, and why two provers on the same function matter.',
    svg: () => {
      const tile = (i, title, ico) => { const x = 40 + (i % 2) * 320, y = 64 + Math.floor(i / 2) * 170; return box(x, y, 300, 150, 'ln', { fo: 0.05 }) + t(x + 16, y + 28, title, { s: 15, w: 700, c: 'ln' }) + ico(x, y); };
      const runs = (x, y) => [0, 1, 2, 3, 4].map(k => `<circle cx="${x + 40 + k * 55}" cy="${y + 80}" r="12" fill="none" stroke="${P.ln}" stroke-width="2"/>` + (k < 4 ? arr(x + 53 + k * 55, y + 80, x + 82 + k * 55, y + 80, 'ln', { sw: 1.5, h: 6 }) : '')).join('') +
        t(x + 16, y + 126, 'steps = the Kernel\'s functions', { s: 12, c: 'p' });
      const cls = (x, y) => rs(x + 16, y + 46, ['class HSpec (hw) where', '  apply_ok : …'], { s: 12, bc: 'ln' }) + t(x + 16, y + 132, 'theorems hold for any instance', { s: 12, c: 'p' });
      const sem = (x, y) => t(x + 16, y + 70, 'f3ef 8811', { s: 15, m: 1, c: 's' }) + arr(x + 110, y + 65, x + 150, y + 65, 'ln') + t(x + 160, y + 70, 'mrs r1, basepri', { s: 13, m: 1, c: 'ln' }) +
        t(x + 16, y + 106, 'read as halfwords from\nthe linked binary', { s: 12, c: 'p' });
      const two = (x, y) => box(x + 90, y + 52, 120, 40, 'ru', { l: 'unlock', ls: 14, lm: 1 }) + `<rect x="${x + 60}" y="${y + 46}" width="9" height="52" rx="4" fill="${P.ve}"/><rect x="${x + 230}" y="${y + 46}" width="9" height="52" rx="4" fill="${P.ln}"/>` +
        t(x + 40, y + 120, 'Verus: source', { s: 12, c: 've' }) + t(x + 186, y + 120, 'Lean: compiled', { s: 12, c: 'ln' });
      return tile(0, 'Runs', runs) + frag(1, tile(1, 'Assumption classes', cls)) + frag(2, tile(2, 'A machine semantics', sem)) + frag(3, tile(3, 'Two provers, one function', two)) +
        frag(4, mini(700, 70, { w: 160, h: 36, br: [[2, 2, 'ln', 'Lean'], [3, 3, 'ln', 'stubs']] }) + t(700, 290, '3,779 build jobs, no error', { s: 14, c: 'ln', w: 700 }) +
          t(700, 318, 'Aeneas was first tried on one\npure control law; it now carries\nthe Kernel, the drivers, the\ntables and the tools.', { s: 12.5, c: 'd' }));
    } });

  add({ s: 1, d: 30, ti: 'Creusot: proofs about application code', b: 'S1.4',
    tech: 'The real account function with its contract as a #[cfg_attr(creusot, …)] attribute (orchid). A plain gloss. Then Creusot → Why3 → a goal splitting into two lanes (Alt-Ergo or Z3; CVC5 or CVC4), both ✓ → "proved". A padlock on the rsk API calls. A small Ladder with the orchid bracket on Source, labelled "apps".',
    mo: ['A contract on the pacemaker\'s pacing step, written as an attribute on the real function.', 'Creusot translates the code to Why3, which splits it into goals for SMT solvers.', 'Each goal proved twice, by disjoint solvers: Alt-Ergo or Z3, then CVC5 or CVC4.', 'The rsk API calls are trusted here (padlock); the Creusot bracket lands on Source, for applications.'],
    vo: "Application code is proved with Creusot. Here's a contract on a pacemaker's pacing step: if the chamber's report is still unconfirmed, the step leaves the state unchanged. Creusot translates the code to Why3, which splits it into goals for SMT solvers. Every goal is proved twice: once using only Alt-Ergo or Z3, and once using only CVC5 or CVC4. A bug in one solver can't pass a goal on its own. The kernel calls an application makes are trusted contracts on this side; the kernel's side of them is proved with Verus.",
    why: 'Method I, and the two-solver-pair rule.',
    svg: () => rs(30, 70, [
      'cr|#[cfg_attr(creusot, creusot_std::macros::ensures((match c {',
      'cr|    Chamber::A => (*st).chamber@[0].unconfirmed || (*st).chamber@[1].unconfirmed,',
      'cr|    Chamber::V => (*st).chamber@[1].unconfirmed }) ==> ^st == *st))]',
      'fn account(p: &Params, st: &mut State, c: Chamber, instant: Micros)'], { s: 11.5 }) +
      t(30, 190, 'if the Chamber\'s report is still unconfirmed, the state is unchanged', { s: 14, c: 'p', it: 1 }) +
      frag(1, box(30, 226, 120, 44, 'cr', { l: 'Creusot', ls: 15 }) + arr(152, 248, 182, 248, 'd') + box(184, 226, 100, 44, 'cr', { l: 'Why3', ls: 15 }) + arr(286, 248, 316, 248, 'd') +
        `<circle cx="340" cy="248" r="20" fill="${P.cr}" fill-opacity=".25" stroke="${P.cr}" stroke-width="2"/>` + t(340, 253, 'goal', { a: 'middle', s: 12, c: 'cr', w: 700 })) +
      frag(2, arr(362, 240, 420, 214, 'cr') + arr(362, 256, 420, 284, 'cr') + pill(424, 198, 'Alt-Ergo or Z3', 'cr', { s: 13 }) + pill(424, 270, 'CVC5 or CVC4', 'cr', { s: 13 }) +
        check(580, 220, 'g', 22) + check(580, 292, 'g', 22) + arr(600, 250, 640, 250, 'g') + t(650, 256, 'proved only when both pass', { s: 14, c: 'g', w: 700 })) +
      frag(3, trust(48, 352, { s: 1.3, l: 'rsk API calls: trusted contracts here; the Kernel side is proved with Verus', ls: 14 }) +
        mini(60, 400, { w: 160, h: 26, br: [[1, 1, 'cr', 'Creusot · apps']] }) + path('Creusot 0.15.0-dev · Why3 1.8.2 · Alt-Ergo · Z3 · CVC4 · CVC5', 420, 470)) });

  add({ s: 1, d: 25, ti: 'Kani: every input, bit for bit, at one size', b: 'S1.5',
    tech: 'The real harness header (tangerine accents). Each kani::any() fans out into a cloud of hex values. Then: compiled function → one formula → CBMC → "no counterexample" ✓. Last, the dashed tangerine bracket on Compiled code: dashes mean bounded.',
    mo: ['A Kani harness: kani::any() stands for every value at once.', 'The compiled function becomes one formula; CBMC searches it for a counterexample, and finds none.', 'Bit-precise, on the compiled code, at one configuration\'s sizes: a second check of Verus, the first check of bit encodings. The dashed bracket lands.'],
    vo: "Kani is a bounded model checker. In a harness, 'kani any' stands for every possible value at once. The compiled function becomes one large formula, and a solver called CBMC searches it for a counterexample. It's bit-precise and it checks the compiled code, but only at the sizes of one configuration. So here it's a second check of what Verus proves for every size, and the first check of bit encodings, like the words that program the memory protection unit.",
    why: 'Method J, and why a bounded check is still worth having.',
    svg: () => rs(40, 74, ['#[kani::proof]', 'fn uj_007_frame_layout() {', '    let entry: u32 = kani::any();', '    let tramp: u32 = kani::any();', '    …', '}'], { s: 14, bc: 'ka' }) +
      ['0x00000000', '0xFFFFFFFF', '0x2000_0F18', '0x0000_4C01', '0x8000_0000', '0x1FFF_FFF8', '…every u32'].map((v, i) =>
        t(420 + (i % 2) * 150, 96 + Math.floor(i / 2) * 28, v, { s: 13, m: 1, c: 'ka', op: i === 6 ? 1 : 0.8 })).join('') + arr(330, 140, 400, 130, 'ka', { dash: 1 }) +
      frag(1, box(40, 290, 170, 50, 'ln', { l: 'compiled function', ls: 14 }) + arr(212, 315, 250, 315, 'd') + box(252, 290, 140, 50, 'ka', { l: 'one formula', ls: 14 }) + arr(394, 315, 432, 315, 'd') +
        box(434, 290, 100, 50, 'ka', { l: 'CBMC', ls: 16 }) + arr(536, 315, 574, 315, 'd') + t(584, 320, 'no counterexample', { s: 16, c: 'g', w: 700 }) + check(760, 324, 'g', 26)) +
      frag(2, ['bit-precise', 'the compiled code', 'one configuration\'s sizes'].map((s, i) => pill(40 + i * 200, 390, s, 'ka', { s: 13, w: 186, dash: i === 2 })).join('') +
        mini(700, 380, { w: 150, h: 26, br: [[2, 2, 'ka', 'Kani', 1]] }) + t(40, 470, 'a second check of what Verus proves for every size;\nthe first check of bit encodings (MPU region words)', { s: 14, c: 'p' })) });

  add({ s: 1, d: 25, ti: 'Three more ways a claim is held', b: 'S1.6',
    tech: 'Three columns. Lilac: an ELF file → a proved checker → "build fails on no". White outline: a nested lock → error[E0499]. Red: a mutant bug crawls into plan_frame\'s ensures; the Verus badge turns red; ✗ "killed"; counter 915.',
    mo: ['Verified checkers on every build: a proved function reads the binary, and the build fails on "no".', 'Compile-time rules: the type checker refuses the program.', 'Mutants: a planted bug the named proof must reject. Killed. 915 of them.'],
    vo: "Three more ways a claim is held. Some claims are about one binary, not every input: this image is the configuration, no stack overflows. For those, a checker that is itself proved correct reads the binary at build time, and the build fails on 'no'. Some claims are kept by the compiler: lock the same resource twice and the program doesn't compile. And to show a proof says something at all, the project plants bugs, nine hundred and fifteen of them, that a named proof must catch.",
    why: 'Methods K, L and M in one beat.',
    svg: () => {
      const col = (x, c, title) => box(x, 64, 296, 420, c, { fo: 0.04 }) + t(x + 16, 92, title, { s: 16, w: 700, c: c === 'k' ? 'i' : c });
      return col(30, 'l', 'checker on every build') + box(60, 120, 110, 70, 's', { l: 'app.elf', ls: 14, lm: 1, fo: 0.1 }) + arr(172, 155, 206, 155, 'l') + box(208, 120, 100, 70, 'l', { l: 'checker', ls: 14 }) +
        badge(214, 200, 'V') + badge(266, 200, 'L') + t(178, 262, 'this image is the configuration\nno stack overflows its bound', { a: 'middle', s: 13, c: 'p' }) +
        stamp(178, 350, 'NO → build fails', 'r', { s: 15 }) +
        frag(1, col(352, 'k', 'compile-time rule') + rs(368, 120, ['cx.state.lock(|s|', '  cx.state.lock(|t| …))'], { s: 13, w: 264 }) + t(368, 222, 'error[E0499]: cannot borrow', { s: 13, m: 1, c: 'r', w: 700 }) +
          t(368, 242, '`cx.state` as mutable more than once', { s: 12, m: 1, c: 'r' }) + t(500, 300, 'the type checker\nrefuses the program', { a: 'middle', s: 14, c: 'p' })) +
        frag(2, col(674, 'r', 'mutants') + rs(690, 120, ['ve|frame.unwrap() % 8 == 0', 've|frame.unwrap() % 4 == 0'], { s: 13, w: 264, dim: [0] }) + mutant(930, 160, { s: 1.1 }) +
          badge(700, 210, 'V') + cross(780, 226, 'r', 24) + t(800, 226, 'killed', { s: 15, c: 'r', w: 700 }) + t(822, 330, '915', { a: 'middle', s: 54, w: 800, c: 'r' }) + t(822, 362, 'in the mutation register', { a: 'middle', s: 13, c: 'd' }));
    } });

  add({ s: 1, d: 15, ti: 'The Ladder, so far', b: 'S1.6',
    tech: 'The full Ladder with every bracket, in two columns so labels never collide: Verus and Creusot on Source; Lean and Kani (dashed) on Compiled code; checkers and Lean (stubs) on Binary. The Chip shelf has an empty dashed bracket with a "?" that blinks.',
    mo: ['Every bracket in place.', 'The Chip shelf stays empty: none of this reaches the silicon.'],
    vo: "That's the proof side. Verus and Creusot on the source, Lean and Kani on the compiled code, checkers and the stub proofs on the binary. And nothing on the chip. None of this reaches the silicon. For that, there's a bench.",
    why: 'Collects S1 into one picture and sets up S2.',
    svg: () => {
      const x = 180, y = 66, w = 340, h = 70;
      return ladder5(x, y, { w, h, ls: 17, crack: 1 }) +
        bracket(540, y, 1, 1, 've', 'Verus', { h }) + bracket(700, y, 1, 1, 'cr', 'Creusot · apps', { h }) +
        bracket(540, y, 2, 2, 'ln', 'Lean', { h }) + bracket(700, y, 2, 2, 'ka', 'Kani · bounded', { h, dash: 1 }) +
        bracket(540, y, 3, 3, 'l', 'checkers', { h }) + bracket(700, y, 3, 3, 'ln', 'Lean · stubs', { h, bw: 6 }) +
        frag(1, bracket(540, y, 4, 4, 'd', '?', { h, dash: 1, ls: 20 }) + t(500, 470, 'None of this reaches the silicon.', { a: 'middle', s: 22, w: 700 }));
    } });

  /* ============ S2 · The rig setup ============ */
  add({ s: 2, d: 40, ti: 'The bench', b: 'S2.1',
    tech: 'Slate bench: Target and Stimulus nRF52840-DK boards, a spare (dimmed, not wired), a J-Link probe on each with a cable to the host. The logic analyzer (8 channels, D0 and D6 live). Wires animate as named: P1.01 → the Target\'s GPIOTE input; P1.10 → D0; a mirror of the stimulus → D6. Two traces scroll on the right: D6 pulses, D0 answers a little later.',
    mo: ['Three nRF52840-DK boards, each on a J-Link probe to the host.', 'A logic analyzer: eight channels.', 'The stimulus line: P1.01 into the Target\'s GPIOTE input, which releases the sporadic Task pulse.', 'The Target toggles P1.10 in every pulse Job (D0); a mirror of the stimulus goes to D6. Two traces.', 'Units from here on: 64 MHz, so 64 cycles are one microsecond.'],
    vo: "The rig is three nRF52840 development boards, each on a J-Link debug probe, and a logic analyzer. The target board runs the application under test. The stimulus board drives pulses into the target: its pin one-oh-one is wired to an input that releases the sporadic task, pulse. Every pulse job toggles a response pin, which the analyzer records, along with a mirror of the stimulus. One number for later: the chip runs at sixty-four megahertz, so sixty-four cycles are one microsecond.",
    why: 'The hardware setup the outline opens with, wired the way the records describe it.',
    svg: () => devboard(90, 80, 'Target · runs the Application', { w: 170, h: 90 }) + devboard(90, 330, 'Stimulus · hil-stimulus', { w: 170, h: 90 }) +
      `<g opacity=".4">${devboard(330, 452, 'spare · not wired', { w: 130, h: 54 })}</g>` +
      box(790, 70, 170, 80, 's', { fo: 0.1, l: 'host', ls: 15 }) + t(875, 136, 'probe-rs', { a: 'middle', s: 12, c: 'd', m: 1 }) +
      pill(290, 96, 'J-Link', 's', { s: 12, h: 24 }) + pill(290, 346, 'J-Link', 's', { s: 12, h: 24 }) + pill(480, 466, 'J-Link', 's', { s: 12, h: 24, op: 0.4 }) +
      line(262, 108, 290, 108, 's') + line(262, 358, 290, 358, 's') + line(358, 108, 790, 108, 's', { dash: 1 }) + line(358, 358, 760, 358, 's', { dash: 1 }) + line(760, 358, 790, 140, 's', { dash: 1 }) +
      frag(1, analyzer(520, 200, { w: 150, h: 70, live: [0, 6] })) +
      frag(2, `<line x1="175" y1="330" x2="175" y2="172" stroke="${P.a}" stroke-width="3"/>` + t(186, 240, 'P1.01 → GPIOTE', { s: 13, c: 'a', w: 700, m: 1 }) + t(186, 258, 'releases pulse', { s: 12, c: 'd' })) +
      frag(3, `<path d="M262 150 L520 240" fill="none" stroke="${P.pa}" stroke-width="2.5"/>` + t(386, 168, 'P1.10 → D0', { s: 13, c: 'pa', w: 700, m: 1 }) +
        `<path d="M240 330 L240 300 L520 262" fill="none" stroke="${P.a}" stroke-width="2" stroke-dasharray="5 4"/>` + t(330, 300, 'mirror → D6', { s: 13, c: 'a', m: 1 }) +
        t(710, 222, 'D6', { s: 12, c: 'a', m: 1 }) + t(710, 262, 'D0', { s: 12, c: 'pa', m: 1 }) +
        `<path d="M740 228 h20 v-14 h6 v14 h50 v-14 h6 v14 h50 v-14 h6 v14 h30" fill="none" stroke="${P.a}" stroke-width="2"/>` +
        `<path d="M740 268 h40 v-14 h40 v14 h16 v-14 h40 v14 h20 v-14 h12" fill="none" stroke="${P.pa}" stroke-width="2"/>`) +
      frag(4, box(580, 430, 380, 56, 'a', { fo: 0.06 }) + t(770, 464, '64 MHz: 64 cycles = 1 µs', { a: 'middle', s: 18, c: 'a', w: 700 }) + path('probe-rs 0.32.0 · sigrok-cli 0.7.2', 580, 510)) });

  add({ s: 2, d: 40, ti: 'One run, one command', b: 'S2.2',
    tech: 'A terminal types the command. Six stage boxes light left to right, each with its detail under it; the Check stage is lilac (the verified checkers from S1); the read-back stage gets a hash ✓. A sample Rig Report assembles below with its steps and verdict.',
    mo: ['One command.', 'Build the variant; check the binary with the Config_Checker and the Link_Checker.', 'Flash it, read the flash back and compare its hash with the manifest; run it.', 'Read the Kernel\'s records out of RAM over the probe; the judge in rsk-hil turns records and capture into steps.', 'A report: each step judged by code, not by someone reading a trace.'],
    vo: "A run is one command. It builds the application for a named variant of the declaration, and checks the binary with the same verified checkers. It flashes it, reads the flash back and compares the hash with the build manifest, so the board runs exactly what was built. It runs, and then reads the kernel's own records out of RAM over the probe: an event log, a ring of the last five hundred and twelve kernel entries, the release timing, the budget accounts. A judge, written in code, turns those and the analyzer's capture into a report. One rig job runs at a time.",
    why: 'How every rig result in the video was produced.',
    svg: () => {
      const S = [['Build', 's', 'a named declaration\nvariant'], ['Check', 'l', 'Config_Checker\nLink_Checker'], ['Flash · read back', 's', 'hash = the\nBuild_Manifest\'s ✓'], ['Run', 's', 'on the Target,\nstimulus pulsing'], ['Read records', 'ru', 'event mirror · last 512\nentries · release timing\n· Budget accounts'], ['Judge', 'g', 'rsk-hil: records +\ncapture → steps']];
      const st = i => box(40 + i * 156, 140, 140, 48, S[i][1], { l: S[i][0], ls: 14 }) + t(46 + i * 156, 212, S[i][2], { s: 12, c: 'p' }) + (i ? arr(40 + i * 156 - 15, 164, 40 + i * 156 - 2, 164, 'd', { h: 7 }) : '');
      return tty(40, 60, 920, 54, [[['$ ', 'g'], ['cargo xtask hil --release-timing --short', 'p']]], { s: 15 }) +
        frag(1, st(0) + st(1)) + frag(2, st(2) + st(3)) + frag(3, st(4) + st(5)) +
        frag(4, rreport(200, 300, 600, 'hil · release-timing · short', 'PASS', ['periodic Releases at O + kT ......... pass', 'release lag within J_rel ............ pass', 'compares written near the counter ... pass', 'every stimulus pulse answered ....... pass'], { s: 13 }) +
          t(500, 538, 'one rig job at a time', { a: 'middle', s: 13, c: 'd' }));
    } });

  add({ s: 2, d: 25, ti: 'What the rig is for, and the caveat', b: 'S2.3',
    tech: 'A small Ladder: a slate bracket lands on Chip. Two arrows to two cards: "the hardware model is the chip → tested rule by rule" and "every time figure → measured". Then the red "run on an earlier binary" ribbon slaps onto a report, with the four Kernel changes listed beside it.',
    mo: ['The rig bracket lands on the Chip shelf.', 'Its two jobs: test the rules of the hardware model the proofs assume; measure every time the deadline theorem takes as given.', 'The caveat: the Kernel changed after the last records. Every rig panel carries this ribbon.'],
    vo: "So the rig covers the bottom shelf. It has two jobs: test, rule by rule, that the chip behaves like the hardware model the proofs assume, and measure every time the deadline theorem takes as given. One caveat, said once and kept on screen: the kernel's code changed after the last of these runs. A refused receive, the safe state, the EasyDMA write service, deadline and budget events in the safe state. Every result you'll see is from the binary before those changes.",
    why: 'Places the rig on the Ladder, and sets the honesty rule for every result that follows.',
    svg: () => mini(40, 70, { w: 190, h: 40, br: [[4, 4, 's', 'rig']] }) +
      frag(1, arr(320, 250, 400, 120, 's') + arr(320, 250, 400, 220, 'a') + box(410, 84, 540, 64, 's', { fo: 0.06 }) + t(428, 112, 'the hardware model is the chip', { s: 16, w: 700 }) + t(428, 134, '→ tested rule by rule, on the silicon', { s: 13, c: 'p' }) +
        box(410, 186, 540, 64, 'a', { fo: 0.06 }) + t(428, 214, 'every time figure', { s: 16, w: 700, c: 'a' }) + t(428, 236, '→ measured; the deadline theorem takes them as given', { s: 13, c: 'p' })) +
      frag(2, rreport(40, 320, 400, 'hil · any run', 'PASS', ['…', '…'], { s: 13 }) +
        t(480, 328, 'the Kernel changed after the last records:', { s: 14, c: 'r', w: 700 }) +
        ['a refused receive', 'the safe state', 'the EasyDMA write service', 'deadline and Budget events in the safe state'].map((s, i) => t(496, 356 + i * 24, '· ' + s, { s: 14, c: 'p' })).join('') +
        t(480, 470, 'none of these runs has been repeated on the present binary', { s: 13, c: 'd' })) });

  /* ============ S3 · The map ============ */
  add({ s: 3, d: 60, ti: 'The map', b: 'S3',
    tech: 'The Component Map draws in, box by box, in the order the video visits it. Each box carries a tiny badge row for the methods used there. Last, one example Evidence Card files into a tray at the bottom right.',
    mo: ['The Kernel\'s logic: scheduler, time base, intake, Budgets, Health Monitor; memory and the MPU.', 'Kernel_Arch: entry cores, drivers, the assembly stubs, over a hardware model.', 'Endpoints, protocols and the Partition API.', 'The Generator, the generated tables, and the checkers that read a binary.', 'The Analyzer and the deadline theorem.', 'Applications: the demo, and PACEMAKER.', 'The unit of the video: an Evidence Card — claim, how, assumes.'],
    vo: "Here's the system, as a map. The kernel's logic: the scheduler, the time base, the intake of sporadic events, budgets and the health monitor. Memory and its protection. Under them, the architecture layer: entry code, drivers and assembly stubs, sitting on a model of the hardware. Message channels and protocols, and the API applications call. The generator that turns one declaration into tables, and the checkers that re-read the binary. The analyzer that bounds response times. And two applications: a demo, and an experimental pacemaker. For each part we'll see what is proved, by what, and what the rig adds, as cards like this one.",
    why: 'Orientation: every later section lifts one box out of this map.',
    svg: () => {
      const bx = (x, y, w, c, title, pills, keys) => { const h = 40 + Math.ceil(pills.length / 2) * 32 + 30; return box(x, y, w, h, c, { fo: 0.06 }) + t(x + 14, y + 26, title, { s: 15, w: 700, c }) +
        pills.map((p, i) => pill(x + 14 + (i % 2) * ((w - 34) / 2 + 6), y + 40 + Math.floor(i / 2) * 32, p, c, { s: 12, h: 26, w: (w - 34) / 2 })).join('') + badges(x + 14, y + h - 26, keys, { s: 10, h: 18 }); };
      return bx(30, 54, 310, 'ru', 'Kernel logic', ['scheduler', 'time base', 'intake', 'Budgets', 'Health Monitor', 'boot validation'], 'VLK') +
        bx(30, 228, 310, 'ru', 'Memory and MPU', ['views', 'buffer checks'], 'VKX') +
        frag(1, bx(30, 338, 310, 'ru', 'Kernel_Arch', ['entry cores', 'drivers', 'assembly stubs', 'checksums'], 'VLK') + box(30, 480, 310, 44, 's', { fo: 0.06, dash: 1 }) + t(46, 508, 'hardware model', { s: 14, c: 's', w: 700 }) + badges(240, 493, 'VH', { s: 10, h: 18 })) +
        frag(2, bx(360, 54, 300, 'pa', 'Messages and the API', ['Endpoints', 'protocols', 'Partition API', 'API rules'], 'VLXR')) +
        frag(3, bx(360, 198, 300, 'l', 'Declaration to binary', ['Generator', 'tables', 'Config_Checker', 'Link_Checker', 'ELF reader'], 'VLXM')) +
        frag(4, bx(680, 54, 290, 'a', 'Timing', ['Analyzer', 'deadline theorem'], 'VLH')) +
        frag(5, bx(680, 166, 290, 'cr', 'Applications', ['the demo', 'PACEMAKER'], 'CH')) +
        frag(6, t(680, 300, 'an Evidence Card', { s: 13, c: 'd' }) + ecard(680, 312, 290, 'A Job\'s frame is 8-aligned\nand inside its stack.', 'V', { s: 14 }));
    } });

  G.SB_F = F;
  G.SB_H = { SECTIONS, hd, cap, path, tbl, pause, mini, titleCard };
})(typeof window !== 'undefined' ? window : globalThis);
