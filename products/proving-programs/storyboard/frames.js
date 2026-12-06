/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   svg: () => sketch in a 1000 x 562.5 viewBox */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, code, arr, line, frag, fragOut, mach, you, kern, trap, stamp, door, card, rail, idcard, nl, check, dice, strike, mp1, mp2, mp3, g } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'The shared skeleton', fam: 'in' },
    { id: 'S2', name: 'Running example and the trap', fam: 'in' },
    { id: 'S3', name: 'CBMC', fam: 'mc' },
    { id: 'S4', name: 'Kani', fam: 'mc' },
    { id: 'S5', name: 'Verus', fam: 'dv' },
    { id: 'S6', name: 'Creusot', fam: 'dv' },
    { id: 'S7', name: 'Lean', fam: 'pa' },
    { id: 'S8', name: 'Synthesis', fam: 'in' },
    { id: 'S9', name: 'Outro', fam: 'in' },
  ];

  const RAIL = {
    3: ['C source', 'goto-cc', 'GOTO program', 'unwind', 'SSA', 'bit-blast', 'SAT', 'trace'],
    4: ['Rust', 'rustc', 'MIR', 'kani-compiler', 'GOTO', 'CBMC', 'trace / test'],
    5: ['Rust + verus!{}', 'rustc HIR', 'VIR', 'modes / erasure', 'AIR', 'SMT-LIB', 'Z3'],
    6: ['Rust + attrs', 'rustc', 'MIR', 'Creusot', 'Coma', 'Why3 VCs', 'split', 'Alt-Ergo · Z3 · CVC5'],
    7: ['Lean source', 'elaborator', 'Expr', 'tactics → proof term', 'kernel'],
  };

  const SUM_TO = ['fn sum_to(n: u32) -> u32 {', '    let mut s = 0;', '    let mut i = 0;', '    while i < n { i += 1; s += i; }', '    s', '}'];

  const ID = {
    cbmc: { name: 'CBMC', fam: 'Model checker', fc: 'mc', rows: [
      ['Checks', 'C and C++ programs'],
      ['Origin', 'Academic research, early 2000s\n(Kroening & Clarke) · CProver toolset'],
      ['Does', 'Explores every path up to a loop bound;\nreports violations with a full trace'],
      ['Famous for', 'Industrial proofs of low-level C,\nsuch as AWS C libraries']] },
    kani: { name: 'Kani', fam: 'Model checker', fc: 'mc', rows: [
      ['Checks', 'Rust, including unsafe code'],
      ['Origin', 'Open source, started at AWS (early 2020s)\nBuilt on top of CBMC'],
      ['Does', 'Proof harnesses that look like tests,\nwith “any value” inputs'],
      ['Famous for', 'Rust std-library verification effort;\nFirecracker']] },
    verus: { name: 'Verus', fam: 'Deductive verifier', fc: 'dv', rows: [
      ['Checks', 'Rust with specs inside verus!{ }'],
      ['Origin', 'CMU, Microsoft Research and others, ~2022\nDafny lineage'],
      ['Does', 'Proves contracts for all inputs via Z3;\nfeedback in seconds'],
      ['Famous for', 'Verified systems code: OS components,\nstorage, distributed protocols']] },
    creusot: { name: 'Creusot', fam: 'Deductive verifier', fc: 'dv', rows: [
      ['Checks', 'Ordinary Rust + #[requires] / #[ensures]'],
      ['Origin', 'Inria / Université Paris-Saclay, ~2020\nBuilt on the Why3 platform'],
      ['Does', 'Proves contracts for all inputs;\nprophecies for &mut; many solvers'],
      ['Famous for', 'CreuSAT, a SAT solver written in Rust\nand verified with Creusot']] },
    lean: { name: 'Lean', fam: 'Proof assistant', fc: 'pa', rows: [
      ['Checks', 'Anything you can state, Lean programs too'],
      ['Origin', 'Leonardo de Moura, Microsoft Research, 2013\nNow developed by the Lean FRO'],
      ['Does', 'You build proofs with tactics;\na small kernel checks every step'],
      ['Famous for', 'Mathlib; AWS Cedar; large\nmathematics formalisations']] },
  };

  const F = [];
  const add = f => F.push(f);

  /* ============ S0 · Cold open ============ */
  add({ s: 0, d: 30, ti: 'Is this correct?', b: 'S0.1a–c',
    tech: 'Typewriter reveal for the code (CSS steps on clip-path). The number-line pull-back is one GSAP scale tween on the whole group, with the test dots shrinking to 2 px.',
    mo: ['The function types itself onto the screen.', 'Six test cases tick green, one by one.', 'Camera pulls back to all 2³² inputs; the six tests shrink to specks at the far left.'],
    vo: 'Here\'s a tiny function. It adds up the numbers from one to n. Is it correct? We could test it: six tests, six passes. But there are about four billion possible inputs, and we checked six.',
    why: 'Opens on the gap every verifier exists to close: tests sample, they don\'t cover. The number line is the stage that returns in CBMC (searchlight), Verus (one symbol for all n) and the trap scoreboard, so it must read cleanly here.',
    svg: () => t(60, 64, 'Is this correct?', { s: 34, w: 800 }) + code(60, 92, SUM_TO, { s: 17 }) +
      frag(1, [0, 1, 3, 6, 10, 15].map((v, i) => t(600, 122 + i * 30, `sum_to(${i}) = ${v}`, { m: 1, s: 16 }) + t(820, 122 + i * 30, '✓', { s: 18, c: 'g', w: 800 })).join('')) +
      frag(2, nl(60, 410, 880, { ticks: 24, m: [[0.001, '', 'g', 3], [0.003, '', 'g', 3], [0.005, '', 'g', 3], [0.007, '', 'g', 3], [0.009, '', 'g', 3], [0.011, '', 'g', 3]] }) +
        t(60, 448, '0', { s: 14, c: 'd' }) + t(940, 448, '4,294,967,295', { a: 'end', s: 14, c: 'd' }) +
        t(500, 500, '6 tested · 4,294,967,296 possible inputs', { a: 'middle', s: 22, w: 700 })) });

  add({ s: 0, d: 15, ti: 'Three doors', b: 'S0.1d',
    tech: 'Three fragments, doors sliding up 40 px with a slight overshoot (GSAP back.out). Keep the door SVG as a symbol; S9 reuses it open.',
    mo: ['Title only.', 'Door 1: search every case.', 'Door 2: turn it into math.', 'Door 3: write the proof yourself.'],
    vo: 'Computer scientists have built three very different machines for closing that gap. Let\'s open each door and look at the gears.',
    why: 'Names the three families before any tool, in plain verbs. The family colours (coral, cyan, pink) are introduced here and from now on mark every tool badge and timeline segment.',
    svg: () => t(500, 62, 'Three ways to close the gap', { a: 'middle', s: 28, w: 800 }) +
      frag(1, door(135, 110, 'Search every case\nmodel checkers', 'mc')) +
      frag(2, door(435, 110, 'Turn it into math\ndeductive verifiers', 'dv')) +
      frag(3, door(735, 110, 'Write the proof yourself\nproof assistants', 'pa')) });

  /* ============ S1 · Skeleton ============ */
  add({ s: 1, d: 40, ti: 'Five stages every tool shares', b: 'S1.1',
    tech: 'Build the rail as one SVG; each stage is a fragment. This exact rail shrinks into the per-tool Pipeline Rail at the top of S3–S7 (auto-animate on data-id="rail").',
    mo: ['Program box appears.', 'Property box appears.', 'Both feed a Question.', 'The Question goes to an Engine.', 'A Verdict comes out.'],
    vo: 'Every tool does the same five things. Represent the program. Represent the property. Combine them into a question. Hand the question to an engine. Report what it says. What differs, and what this whole video is about, is what goes inside each box.',
    why: 'Gives viewers the comparison grid before the comparison. Every tool section later lights up the same stages, so this is the frame the audience will map everything back onto.',
    svg: () => box(60, 150, 180, 70, 'b', { l: 'Program' }) +
      frag(1, box(60, 300, 180, 70, 'a', { l: 'Property' })) +
      frag(2, arr(240, 185, 326, 232) + arr(240, 335, 326, 272) + box(330, 212, 180, 80, 'k', { l: 'Question' })) +
      frag(3, arr(512, 252, 600, 252) + mach(665, 252, { c: 'd', l: 'Engine' })) +
      frag(4, arr(722, 252, 790, 252) + stamp(875, 252, 'VERDICT', 'i', { s: 18 })) +
      t(500, 470, 'represent  →  represent  →  combine  →  engine  →  report', { a: 'middle', s: 18, c: 'd' }) +
      t(500, 510, 'What differs is what goes inside each box.', { a: 'middle', s: 22, w: 700 }) });

  add({ s: 1, d: 45, ti: 'A tiny vocabulary', b: 'S1.2',
    tech: 'Hoare triple assembles letter by letter. Tags are HTML-free SVG pills with arrows drawn via stroke-dashoffset. Terminology note is spoken over the SAT/SMT machines.',
    mo: ['Hoare triple {P} C {Q} assembles.', 'Four amber tags fly onto the code.', 'Two grey machines: SAT and SMT.'],
    vo: 'If P holds before C runs, then Q holds after. That\'s the whole idea. Properties come in a few shapes: preconditions, postconditions, assertions, and loop invariants. And two engines will keep showing up: SAT solvers, for true-or-false puzzles, and SMT solvers, which add integers, arrays and functions. One naming note: tools like Verus and Creusot are usually called deductive verifiers. They\'re built on automated theorem provers.',
    why: 'Front-loads the only five terms the rest of the video needs, so tool sections never stop to define words. The terminology note keeps experts on side without derailing beginners.',
    svg: () => box(300, 64, 100, 62, 'a', { l: '{P}', ls: 26 }) + box(420, 64, 160, 62, 'b', { l: 'C', ls: 26 }) + box(600, 64, 100, 62, 'a', { l: '{Q}', ls: 26 }) +
      t(500, 156, 'If P holds before C runs, Q holds after.', { a: 'middle', s: 17, c: 'd' }) +
      code(60, 190, ['fn sum_to(n: u32) -> u32 {', '    let mut s = 0; let mut i = 0;', '    while i < n {', '        i += 1; s += i;', '        assert!(s >= i);', '    }', '    s', '}'], { s: 15 }) +
      frag(1, pill(450, 196, 'precondition: true on entry', 'a', { s: 14, w: 250 }) + arr(446, 212, 352, 212, 'a', { sw: 2 }) +
        pill(450, 252, 'loop invariant: true each pass', 'a', { s: 14, w: 250 }) + arr(446, 268, 225, 260, 'a', { sw: 2 }) +
        pill(450, 308, 'assertion: true at this line', 'a', { s: 14, w: 250 }) + arr(446, 324, 285, 305, 'a', { sw: 2 }) +
        pill(450, 380, 'postcondition: true on return', 'a', { s: 14, w: 250 }) + arr(446, 396, 132, 368, 'a', { sw: 2 })) +
      frag(2, mach(850, 240, { c: 'd', k: 0.8 }) + t(850, 304, 'SAT', { a: 'middle', s: 18, w: 800, c: 'i' }) + t(850, 324, 'true / false puzzles', { a: 'middle', s: 13, c: 'd' }) +
        mach(850, 410, { c: 'd', k: 0.8 }) + t(850, 474, 'SMT', { a: 'middle', s: 18, w: 800, c: 'i' }) + t(850, 494, 'SAT + integers, arrays, functions', { a: 'middle', s: 13, c: 'd' })) });

  add({ s: 1, d: 35, ti: 'Where does the property live?', b: 'S1.3',
    tech: 'Blurred placeholders use an SVG feGaussianBlur (static, never animated). Each answer is a fragment that cross-fades over its blur.',
    mo: ['Grid of three blurred cells under the family headers.', 'Model checkers: inside the code.', 'Deductive verifiers: at the function\'s edges.', 'Proof assistants: as a type.'],
    vo: 'Here\'s the question to hold on to. Where does the property live? For model checkers, inside the code. For deductive verifiers, at the function\'s edges. For proof assistants, the property is a type. Each tool will answer it differently, and each answer changes everything downstream.',
    why: 'States the thesis as a question with three teased answers. The same three answers return as captions on the Meeting Point freeze-frames, which closes the loop for viewers.',
    svg: () => {
      const cols = [[200, 'mc', 'Model checkers', 'inside the code', 'assertions are statements'], [500, 'dv', 'Deductive verifiers', 'at the function’s edges', 'contracts and invariants'], [800, 'pa', 'Proof assistants', 'as a type', 'theorems are types']];
      return t(500, 66, 'Where does the property live?', { a: 'middle', s: 30, w: 800 }) +
        cols.map(([x, c, h, a, sub], i) => box(x - 135, 100, 270, 48, c, { l: h, ls: 17, fo: 0.2 }) +
          `<g filter="url(#sbBlur)"><rect x="${x - 120}" y="185" width="240" height="40" rx="8" fill="#3a404c"/><rect x="${x - 90}" y="245" width="180" height="22" rx="8" fill="#2c313b"/><rect x="${x - 100}" y="290" width="200" height="60" rx="8" fill="#2c313b"/></g>` +
          frag(i + 1, box(x - 135, 165, 270, 210, c, { fo: 1, fill: '#1b1f27' }) + box(x - 135, 165, 270, 210, c, { fo: 0.12 }) +
            t(x, 262, a, { a: 'middle', s: 23, w: 800, c }) + t(x, 296, sub, { a: 'middle', s: 15, c: 'd' }))).join('') +
        t(500, 470, 'Hold on to this question.', { a: 'middle', s: 20, c: 'd' });
    } });

  /* ============ S2 · Running example ============ */
  add({ s: 2, d: 30, ti: 'Gauss pairs the numbers', b: 'S2.1',
    tech: 'Arcs draw on with stroke-dashoffset, outer pair first. The "11" labels pop in as each arc lands. Classic visual proof; keep it under 15 s of motion.',
    mo: ['Numbers 1 to 10 in a row.', 'Arcs pair them end to end: each pair sums to 11.', 'Formula lands: n(n+1)/2.'],
    vo: 'A classic trick. Pair the first number with the last, the second with the second-to-last. Every pair adds to eleven, and there are five pairs: fifty-five. In general, n times n plus one, over two.',
    why: 'A quick, satisfying visual proof that makes the property feel obvious before any tool tries to prove it. It also plants the closed form that Lean and Creusot will use directly.',
    svg: () => {
      let s = t(500, 58, 'Pairing the numbers', { a: 'middle', s: 26, w: 800 });
      for (let i = 0; i < 10; i++) s += `<circle cx="${140 + i * 80}" cy="320" r="25" fill="#6aa9ff" fill-opacity=".18" stroke="#6aa9ff" stroke-width="2.5"/>` + t(140 + i * 80, 327, String(i + 1), { a: 'middle', s: 20, w: 700, c: 'b' });
      let arcs = '';
      for (let i = 0; i < 5; i++) {
        const xa = 140 + 80 * i, xb = 140 + 80 * (9 - i), top = 292 - (5 - i) * 38, apex = 292 + 0.75 * (top - 292);
        arcs += `<path d="M${xa} 292 C${xa} ${top} ${xb} ${top} ${xb} 292" fill="none" stroke="#ffbf5e" stroke-width="2.5"/>` +
          `<text x="500" y="${apex + 5}" font-size="14" fill="#ffbf5e" text-anchor="middle" font-weight="800" paint-order="stroke" stroke="#111318" stroke-width="5">11</text>`;
      }
      return s + frag(1, arcs) + frag(2, t(500, 412, '5 pairs × 11 = 55', { a: 'middle', s: 24, w: 700 }) + t(500, 462, '1 + 2 + … + n  =  n(n+1) / 2', { a: 'middle', s: 30, w: 800, c: 'a' }));
    } });

  add({ s: 2, d: 30, ti: 'The spec, and a trap', b: 'S2.2–S2.3',
    tech: 'Spec card docks with a small bounce (data-id="spec" so it can auto-animate into each tool\'s syntax later). The trap is a tiny SVG symbol reused in every section.',
    mo: ['sum_to on screen.', 'Amber spec docks under the function: 2·s == n·(n+1).', 'A small red trap appears beside s += i, unexplained.'],
    vo: 'Here\'s the claim every tool will try to establish: two times s equals n times n plus one. And there\'s a trap hiding in this code. Let\'s see which tools spring it.',
    why: 'Fixes one example for the whole video so the comparison is apples to apples. The trap (u32 overflow from n = 92,682) is deliberately not explained: it becomes the running scoreboard.',
    svg: () => code(60, 90, SUM_TO, { s: 17 }) +
      frag(1, box(60, 282, 410, 58, 'a', { l: '2·s == n·(n+1)', ls: 24, lm: 1 }) + t(490, 318, 'every tool will try to prove this', { s: 17, c: 'a' })) +
      frag(2, trap(520, 196, { k: 0.7 }) + t(565, 203, 'a trap is hiding in s += i', { s: 17, c: 'r', w: 600 })) +
      t(500, 460, 'Let’s see which tools spring it.', { a: 'middle', s: 22, c: 'd' }) });

  /* ============ S3 · CBMC ============ */
  add({ s: 3, d: 25, ti: 'Meet CBMC', b: 'S3.0',
    tech: 'ID card flips in (rotateY 90° → 0 on the card group; CSS 3D is fine on one element). Rail appears greyed; it lights up stage by stage over the next frames.',
    mo: ['Pipeline Rail fades in, all stages grey.', 'ID card flips in.'],
    vo: 'CBMC, the C Bounded Model Checker, is the veteran. You hand it C code and a bound, and it tries every path within that bound.',
    why: 'Establishes the ID-card pattern on the first tool. Origin and use cases help viewers place the tool before its internals; the dates here still need fact-checking (Appendix A).',
    svg: () => rail(RAIL[3]) + frag(1, idcard(270, 70, 1, ID.cbmc)) + t(500, 508, 'The veteran: hand it C code and a bound.', { a: 'middle', s: 20, c: 'd' }) });

  add({ s: 3, d: 40, ti: 'The harness: every input at once', b: 'S3.1',
    tech: 'Highlight plugin style line stepping (data-line-numbers="4|5|7") on a real <pre> in the final deck. The dot fan is 60 dots; the assume fragment dims the ones beyond 100.',
    mo: ['Harness code on screen; rail lights "C source".', 'nondet_uint() glows: a fan of dots, one per possible input.', 'assume glows amber: most dots dim.', 'assert glows amber: "just another statement".'],
    vo: 'A model checker needs a harness. This isn\'t one input: nondet stands for every input. Assumptions prune that space; here, n is at most a hundred. And this is the claim. Notice it\'s just another statement in the program.',
    why: 'First half of the thesis for model checkers: the property lives inside the code. Showing nondet as a fan of dots makes "symbolic input" concrete before any formula appears.',
    svg: () => {
      let dots = '';
      for (let i = 0; i < 60; i++) dots += `<circle cx="${480 + (i % 20) * 24}" cy="${200 + Math.floor(i / 20) * 18}" r="4.5" fill="#6aa9ff" opacity=".85"/>`;
      let dim = '';
      for (let i = 0; i < 60; i++) if (i % 20 > 1) dim += `<circle cx="${480 + (i % 20) * 24}" cy="${200 + Math.floor(i / 20) * 18}" r="5.5" fill="#111318" opacity=".8"/>`;
      return rail(RAIL[3], 0) +
        code(60, 78, ['unsigned sum_to(unsigned n);', '', 'void harness(void) {', '  unsigned n = nondet_uint();', 'a|  __CPROVER_assume(n <= 100);', '  unsigned s = sum_to(n);', 'a|  assert(2*s == n*(n+1));', '}'], { s: 16 }) +
        frag(1, arr(395, 162, 465, 185, 'b') + t(480, 175, 'nondet_uint(): stands for every input', { s: 17, c: 'b', w: 600 }) + dots) +
        frag(2, dim + t(480, 280, 'assume: prunes the space to n ≤ 100', { s: 17, c: 'a', w: 600 })) +
        frag(3, arr(395, 246, 465, 345, 'a') + t(480, 352, 'assert: the claim is just another statement', { s: 17, c: 'a', w: 600 })) +
        t(60, 470, 'The property lives inside the program.', { s: 22, w: 700 });
    } });

  add({ s: 3, d: 45, ti: 'C becomes a GOTO program', b: 'S3.2',
    tech: 'Auto-animate: each C line has a data-id matching its GOTO instruction so lines slide and re-letter in place. The overflow ASSERT is a separate fragment that slots in, pushing lines down.',
    mo: ['C loop on the left; rail lights goto-cc → GOTO program.', 'Lines morph into numbered GOTO instructions.', 'An extra ASSERT !overflow slots in on its own.', 'Caption: one graph holds code and properties.'],
    vo: 'CBMC first compiles C into a GOTO program: a flat list of instructions with guarded jumps. Loops become jumps. Assumptions become ASSUME. Assertions become ASSERT, in the same list. Turn on overflow checking, and new assertions appear that we never wrote: just more instructions.',
    why: 'Shows the first concrete representation: program = control-flow graph; annotations = instructions inside it. The auto-inserted overflow check foreshadows Kani\'s "free properties" and the trap.',
    svg: () => rail(RAIL[3], [1, 2]) +
      code(40, 100, ['while (i < n) {', '  i = i + 1;', '  s = s + i;', '}', 'a|assert(2*s == n*(n+1));'], { s: 15, title: 'C' }) +
      arr(305, 160, 400, 160) + t(352, 148, 'goto-cc', { a: 'middle', s: 13, c: 'd' }) +
      frag(1, code(420, 100, ['1: IF !(i < n) GOTO 2', '   ASSIGN i := i + 1', 'a|+2   ASSERT !overflow(+, s, i)', '   ASSIGN s := s + i', '   GOTO 1', 'a|2: ASSERT 2*s == n*(n+1)'], { s: 15, title: 'GOTO program' })) +
      frag(2, t(740, 176, 'added by\n--unsigned-overflow-check', { s: 13, c: 'a' })) +
      frag(3, t(40, 420, 'Program: a control-flow graph of instructions.', { s: 19, c: 'b', w: 600 }) + t(40, 452, 'Properties: ASSERT / ASSUME instructions in the same graph.', { s: 19, c: 'a', w: 600 })) });

  add({ s: 3, d: 35, ti: 'Unwinding the loop', b: 'S3.3',
    tech: 'Back-edge path gets a red snip, then the body card duplicates via GSAP stagger (translateY + 4° tilt, then settle). Unwinding assertion draws with a dashed stroke.',
    mo: ['Loop CFG with its back-edge.', 'The back-edge is cut.', 'The body copies k times, stacked like cards.', 'A dashed amber unwinding assertion closes the stack.'],
    vo: 'Loops are a problem for a formula, so CBMC removes them. It cuts the back-edge and copies the body, k times. At the bottom it adds one more check, the unwinding assertion: did we unroll far enough? If not, CBMC tells you.',
    why: 'The model-checker answer to loops: copy, don\'t reason. Sets up the direct contrast with Verus cutting the loop open with an invariant (F23) and Lean using induction (F38).',
    svg: () => rail(RAIL[3], 3) +
      box(80, 140, 170, 60, 'b', { l: 'i < n ?', lm: 1 }) + box(80, 260, 170, 60, 'b', { l: 'body', lm: 1 }) + arr(165, 200, 165, 258, 'b') +
      `<path d="M80 290 C 22 290, 22 170, 74 170" fill="none" stroke="#6aa9ff" stroke-width="2.5"/>` + arr(64, 170, 80, 170, 'b') +
      frag(1, t(36, 240, '✂', { a: 'middle', s: 30, c: 'r' })) +
      frag(2, [0, 1, 2].map(k => box(360, 82 + k * 66, 330, 52, 'b', { l: `if (i < n) { body }   // copy ${k + 1}`, ls: 15, lm: 1 })).join('') +
        t(525, 300, '⋮', { a: 'middle', s: 26, c: 'b' }) + box(360, 316, 330, 52, 'b', { l: 'if (i < n) { body }   // copy k', ls: 15, lm: 1 })) +
      frag(3, box(360, 392, 330, 52, 'a', { dash: 1, fo: 0.08, l: 'assert(!(i < n))', ls: 16, lm: 1 }) + t(712, 416, 'unwinding assertion:', { s: 15, c: 'a', w: 700 }) + t(712, 438, 'did we unroll far enough?', { s: 15, c: 'a' })) +
      t(40, 512, 'Loops become straight-line code by copying. No invariant needed.', { s: 19, w: 600 }) });

  add({ s: 3, d: 35, ti: 'Symbolic execution: time becomes names', b: 'S3.3b',
    tech: 'Each SSA line types in as the matching code line flashes. Subscripts animate in as a small drop. Guard lines are fragments.',
    mo: ['Same variable at different moments (left).', 'Each assignment gets a fresh name: s₀, s₁, s₂ …', 'Branches become guards; merges become g ? a : b.'],
    vo: 'Now CBMC executes the unrolled program symbolically. Every assignment gets a fresh name: s zero, s one, s two. Branches become guards, and where paths meet, a choice: if g, this value, else that one. Time has been turned into names, and the program is now a list of equations.',
    why: 'Static single assignment is the bridge from "program that runs" to "formula that is true or false". Seeing time become subscripts is the moment the program stops being a program.',
    svg: () => rail(RAIL[3], 4) +
      code(40, 110, ['s = s + i;', 's = s + i;', 's = s + i;'], { s: 16, title: 'same name, different moments' }) +
      arr(240, 158, 320, 158) + t(280, 145, 'fresh names', { a: 'middle', s: 13, c: 'd' }) +
      code(340, 90, ['n₀ = nondet()', 'a|n₀ ≤ 100', 's₀ = 0            i₀ = 0', 'g₁ = (i₀ < n₀)', 'i₁ = i₀ + 1       s₁ = s₀ + i₁', '+2i₂ = g₁ ? i₁ : i₀', '+2s₂ = g₁ ? s₁ : s₀', '…'], { s: 16, title: 'SSA equations' }) +
      frag(1, t(800, 236, '← one name per write', { s: 14, c: 'd' })) +
      frag(2, t(800, 294, '← paths merge with guards', { s: 14, c: 'd' })) +
      t(40, 480, 'Time has turned into names: the program is now a list of equations.', { s: 20, w: 700 }) });

  add({ s: 3, d: 30, ti: 'The question: C ∧ ¬P', b: 'S3.4',
    tech: 'The P card does a real 3D flip (rotateY 180°) to reveal ¬P on its back in red. The final formula assembles from the two cards moving into one line (auto-animate data-id="C", "P").',
    mo: ['Equations gather into a blue block C; amber P beside it.', 'P flips over: ¬P, now red.', 'The formula assembles: C ∧ ¬P.', 'Caption: find me a way to make it false.'],
    vo: 'All the equations gather into one block, C. The assertion, P, sits beside it. And then the key move: CBMC flips the property over. It never asks "is this always true?" It asks the solver: find me a way to make it false.',
    why: 'The single most important idea in model checking, and it returns in Verus (F24) and Lean\'s bv_decide (F37). The flip must be slow and unmistakable.',
    svg: () => rail(RAIL[3], 4) +
      box(80, 110, 300, 200, 'b', { fo: 0.12 }) + t(100, 152, 'C', { s: 34, w: 800, c: 'b' }) +
      ['s₀ = 0', 'i₁ = i₀ + 1', 's₁ = s₀ + i₁', 'i₂ = g₁ ? i₁ : i₀', '…'].map((l, i) => t(160, 150 + i * 30, l, { s: 15, m: 1, c: 'b' })).join('') +
      box(480, 160, 320, 100, 'a', { l: 'P:  2·s = n·(n+1)', ls: 20, lm: 1 }) +
      frag(1, box(480, 160, 320, 100, 'r', { fill: '#2b1a1f', fo: 1, l: '¬P:  2·s ≠ n·(n+1)', ls: 20, lm: 1 })) +
      frag(2, `<text x="500" y="410" font-size="52" font-weight="800" text-anchor="middle"><tspan fill="#6aa9ff">C</tspan><tspan fill="#ebe7e0"> ∧ </tspan><tspan fill="#ff6b6b">¬P</tspan></text>`) +
      frag(3, t(500, 480, 'Not “is it always true?” but “find a way to make it false.”', { a: 'middle', s: 20, c: 'd' })) });

  add({ s: 3, d: 45, ti: 'Bit-blasting and the SAT solver', b: 'S3.5–S3.6',
    tech: 'Wire fan-out: 32 SVG lines with GSAP stagger from the s₁ box. Clause rain is ~30 text nodes falling with random delays (transform only, no filters). The verdict is a split-screen fragment.',
    mo: ['s₁ sits alone (rail: bit-blast).', '32 wires fan out of it: one per bit.', 'Adders become gates; gates dissolve into a rain of CNF clauses.', 'The SAT machine eats the clauses.', 'Two outcomes: SAT gives a counterexample trace; UNSAT gives verified (within the bound).'],
    vo: 'Zoom in on one variable. A 32-bit number is just 32 wires. Addition becomes a circuit of gates, and the gates become clauses: tens of thousands of little or-statements. A SAT solver eats them. If it finds an assignment, the bits reassemble into numbers, and you get a step-by-step trace to the bug. If it can\'t, you get a proof that no bug exists within the bound.',
    why: 'Shows the second representation change: integers vanish into Boolean logic, so program and property are now one indistinguishable formula. Both outcomes are shown because the trace is the model checker\'s signature output.',
    svg: () => {
      let wires = '';
      for (let j = 0; j < 32; j++) wires += line(140, 268, 262, 112 + j * 10, 'b', { sw: 1.2, op: 0.7 });
      let gates = '';
      [[290, 150], [290, 230], [290, 310], [350, 190], [350, 270], [350, 350]].forEach(([x, y]) => { gates += `<path d="M${x} ${y - 16} h14 a16 16 0 0 1 0 32 h-14 z" fill="#6aa9ff" fill-opacity=".15" stroke="#6aa9ff" stroke-width="2"/>`; });
      const cls = ['(x₁ ∨ ¬x₂ ∨ x₉)', '(¬x₃ ∨ x₄)', '(x₂ ∨ ¬x₇)', '(¬x₁ ∨ x₈)', '(x₅ ∨ x₆ ∨ ¬x₉)', '(¬x₄ ∨ x₂)', '(x₇ ∨ ¬x₅)', '(¬x₆ ∨ x₃)', '(x₉ ∨ ¬x₈)', '(¬x₂ ∨ x₁)'];
      let rain = '';
      cls.forEach((c, i) => { rain += t(420 + (i % 2) * 105, 130 + i * 28, c, { s: 13, m: 1, c: '#c9ced6', op: 0.55 + (i % 3) * 0.15 }); });
      return rail(RAIL[3], [5, 6]) + box(40, 240, 100, 56, 'b', { l: 's₁', ls: 22 }) +
        frag(1, wires + t(200, 100, '32 bits', { a: 'middle', s: 14, c: 'b' })) +
        frag(2, gates + rain + t(515, 440, 'tens of thousands of clauses', { a: 'middle', s: 14, c: 'd' })) +
        frag(3, arr(636, 268, 690, 268) + mach(745, 268, { l: 'SAT solver' })) +
        frag(4, arr(800, 240, 836, 170, 'r') + box(838, 110, 150, 96, 'r', { fo: 0.14 }) + t(913, 142, 'SAT', { a: 'middle', s: 18, w: 800, c: 'r' }) + t(913, 166, 'counterexample', { a: 'middle', s: 14, c: 'r' }) + t(913, 186, 'trace', { a: 'middle', s: 14, c: 'r' }) +
          arr(800, 300, 840, 372, 'g') + stamp(913, 400, 'UNSAT', 'g', { s: 20 }) + t(913, 446, 'verified, n ≤ 100', { a: 'middle', s: 14, c: 'g' }));
    } });

  add({ s: 3, d: 35, ti: 'Beyond the horizon · Meeting Point #1', b: 'S3.7–S3.8',
    tech: 'Broken axis: two number-line segments with a // gap. Lit region pulses once. Removing the assume spins a counter (GSAP onUpdate) until the machine "overheats" (red tint), then cut to the freeze-frame.',
    mo: ['Number line: 0…100 lit and checked; the trap sits in the dark at 92,682.', 'Remove the assume: the unwinding counter spins toward 4 billion.', 'Freeze-frame: code and ¬P melt into one formula.'],
    vo: 'Every input up to a hundred was checked: not sampled, exhaustively. But the bug lives out past the horizon, at ninety-two thousand six hundred and eighty-two. Drop the bound and the loop needs four billion copies. A bounded proof is exhaustive within its bound, and the bound is a choice. So here\'s where CBMC lands: code becomes constraints, and the solver hunts for a bug.',
    why: 'Delivers the honest limit of bounded checking using the trap, then lands the first Meeting Point. This freeze-frame is reused verbatim in S8 and S9, so draw it as a reusable symbol.',
    svg: () => rail(RAIL[3]) +
      `<rect x="60" y="108" width="240" height="44" rx="4" fill="#ffbf5e" opacity=".2"/>` + line(60, 130, 300, 130, 'd') + line(360, 130, 940, 130, 'd') +
      t(330, 138, '//', { a: 'middle', s: 22, c: 'd' }) + t(60, 172, '0', { s: 14, c: 'd' }) + t(300, 172, '100', { a: 'middle', s: 14, c: 'a' }) +
      t(180, 96, 'checked exhaustively', { a: 'middle', s: 15, c: 'a', w: 700 }) +
      trap(600, 126, { k: 0.6 }) + t(600, 172, '92,682', { a: 'middle', s: 14, c: 'r', w: 700 }) + t(600, 96, 'the bug, beyond the horizon', { a: 'middle', s: 15, c: 'r' }) +
      t(940, 172, '4,294,967,295', { a: 'end', s: 14, c: 'd' }) +
      frag(1, t(940, 218, 'no assume → unwind ≈ 4,294,967,296 ✗', { a: 'end', s: 15, c: 'r', m: 1 })) +
      frag(2, mp1(500, 350, 1.15) + t(500, 512, 'Code becomes constraints. The solver hunts for a bug.', { a: 'middle', s: 21, w: 700 })) });

  /* ============ S4 · Kani ============ */
  add({ s: 4, d: 40, ti: 'Meet Kani: a familiar harness', b: 'S4.0–S4.1',
    tech: 'ID card flips in on the left; the harness types in on the right. The CBMC equivalents are ghost text that slides out from behind kani::any() and kani::assume.',
    mo: ['ID card and Kani harness.', 'CBMC\'s nondet and assume slide out from behind their Kani twins.'],
    vo: 'Kani is CBMC\'s younger sibling, for Rust. A Kani harness looks like a unit test, except that kani::any() means any value at all. If this looks familiar, it should: it\'s the same idea as CBMC\'s nondet and assume.',
    why: 'Keeps the Kani section short by leaning on everything CBMC already taught. The overlay makes the "same engine" point visually before it\'s stated.',
    svg: () => rail(RAIL[4]) + idcard(30, 66, 0.85, ID.kani) +
      code(450, 78, ['#[kani::proof]', '#[kani::unwind(101)]', 'fn check_sum_to() {', '    let n: u32 = kani::any();', 'a|    kani::assume(n <= 100);', '    let s = sum_to(n);', 'a|    assert!(2 * s as u64 == n as u64 * (n as u64 + 1));', '}'], { s: 14.5, title: 'Kani harness' }) +
      frag(1, t(450, 314, 'kani::any()      ≈  nondet_uint()', { m: 1, s: 15, c: 'd' }) + t(450, 340, 'kani::assume(…)  ≈  __CPROVER_assume(…)', { m: 1, s: 15, c: 'd' }) +
        t(450, 384, 'If this looks familiar, it should.', { s: 19, w: 700 })) });

  add({ s: 4, d: 45, ti: 'A new front door, and free properties', b: 'S4.2–S4.3',
    tech: 'Rust card travels the rail; rustc gate stamps "types ✓ borrows ✓". MIR basic blocks assemble. The CBMC corner window replays F09–F15 at 4× (a muted <video> or the real slides scaled 0.2).',
    mo: ['Rust → rustc → MIR basic blocks.', 'kani-compiler → GOTO; CBMC replays at 4× in a corner window.', 'Amber properties sprout on their own.', 'Caption: a panic is a property violation.'],
    vo: 'Rust code goes through the normal compiler first, so types and borrows are already checked. Kani takes Rust\'s mid-level IR, MIR, translates it into a GOTO program, and from there it\'s CBMC all the way down. And Rust brings properties for free: overflow, out-of-bounds indexing, unwrapping None, undefined behaviour in unsafe code. In Rust, a panic is a property violation.',
    why: 'Shows exactly where Kani differs from CBMC (the source semantics going in) and where it doesn\'t (everything after GOTO). The free properties are Rust\'s real contribution.',
    svg: () => {
      const props = ['arithmetic overflow', 'index out of bounds', 'unwrap() on None', 'UB in unsafe', 'explicit panic!'];
      let x = 40, pills = '';
      props.forEach(p => { pills += pill(x, 318, p, 'a', { s: 14 }); x += pill.width(p, 14) + 12; });
      return rail(RAIL[4], [1, 2]) +
        box(40, 122, 120, 56, 'b', { l: 'Rust' }) + arr(160, 150, 205, 150) +
        box(210, 110, 160, 80, 'k', { l: 'rustc' }) + t(290, 178, 'types ✓ borrows ✓', { a: 'middle', s: 12, c: 'g' }) + arr(370, 150, 418, 150) +
        box(425, 92, 66, 30, 'b', { l: 'bb0', ls: 13, lm: 1 }) + box(505, 136, 66, 30, 'b', { l: 'bb1', ls: 13, lm: 1 }) + box(425, 180, 66, 30, 'b', { l: 'bb2', ls: 13, lm: 1 }) +
        arr(491, 112, 505, 140, 'b', { sw: 1.8, h: 8 }) + arr(505, 160, 491, 184, 'b', { sw: 1.8, h: 8 }) + arr(458, 122, 458, 178, 'b', { sw: 1.8, h: 8 }) +
        t(498, 236, 'MIR', { a: 'middle', s: 15, c: 'd', w: 700 }) +
        frag(1, arr(580, 150, 640, 150) + t(612, 176, 'kani-compiler', { a: 'middle', s: 12, c: 'd' }) +
          box(645, 122, 100, 56, 'b', { l: 'GOTO' }) + arr(745, 150, 790, 150) +
          box(795, 92, 185, 116, 'k', { fo: 0.06 }) + t(887, 124, 'CBMC', { a: 'middle', s: 17, w: 700 }) + t(887, 150, '▶▶  replaying S3 at 4×', { a: 'middle', s: 13, c: 'd' }) +
          [0, 1, 2, 3, 4, 5].map(i => `<circle cx="${827 + i * 24}" cy="180" r="5" fill="${i < 4 ? '#ffbf5e' : '#343a46'}"/>`).join('')) +
        frag(2, t(40, 300, 'Free properties: Rust says these must never happen', { s: 18, c: 'a', w: 700 }) + pills) +
        frag(3, t(40, 430, 'A panic is a property violation.', { s: 24, w: 800 }));
    } });

  add({ s: 4, d: 40, ti: 'Springing the trap in a smaller world', b: 'S4.4',
    tech: 'u32 → u8 is a text morph with a red strike. The counterexample stamp slams in (scale 1.4 → 1). Trap snaps shut (swap open/closed symbol). Playback test slides in from the right, generated line by line.',
    mo: ['u32 struck out, replaced by u8; bounds become n ≤ 255, unwind 256.', 'Kani answers: COUNTEREXAMPLE, n = 23. The trap snaps shut.', 'The trace folds itself into a generated #[test].'],
    vo: 'Now shrink the world. Make it eight bits instead of thirty-two. Kani answers in a blink: counterexample, n equals twenty-three, attempt to add with overflow. Twenty-two fits; twenty-three doesn\'t. Model checkers are brilliant at finding bugs in small worlds. And with concrete playback, the counterexample becomes a unit test you can run.',
    why: 'The trap\'s first real catch, and the strongest pitch for model checking: fast, concrete, actionable bugs. The playback test makes the counterexample tangible for working engineers.',
    svg: () => rail(RAIL[4], 6) +
      box(40, 92, 120, 54, 'd', { l: 'u32', ls: 22, lm: 1 }) + strike(52, 119, 148) + arr(100, 150, 100, 186, 'b') +
      box(40, 190, 120, 54, 'b', { l: 'u8', ls: 22, lm: 1 }) + t(40, 278, 'n ≤ 255', { m: 1, s: 15 }) + t(40, 300, 'unwind 256', { m: 1, s: 15 }) +
      arr(170, 217, 236, 217) + mach(290, 217, { l: 'Kani → CBMC' }) +
      frag(1, arr(345, 217, 395, 217, 'r') + stamp(500, 196, 'COUNTEREXAMPLE', 'r', { s: 17, r: -5 }) +
        t(500, 248, 'n = 23 · attempt to add with overflow', { a: 'middle', s: 14, c: 'r' }) + trap(500, 300, { closed: 1, k: 0.9 }) +
        t(410, 360, '22·23/2 = 253   fits in u8', { m: 1, s: 14, c: 'g' }) + t(410, 384, '23·24/2 = 276   > 255', { m: 1, s: 14, c: 'r' })) +
      frag(2, arr(615, 196, 650, 150, 'r', { sw: 2 }) +
        code(655, 92, ['#[test]', 'fn kani_concrete_playback_check() {', '    let concrete_vals: Vec<Vec<u8>> =', '        vec![vec![23]];', '    kani::concrete_playback_run(', '        concrete_vals, check_sum_to);', '}'], { s: 12, title: 'generated test (illustrative)' })) +
      t(40, 480, 'Shrink the world, and the bug comes into view.', { s: 22, w: 700 }) });

  add({ s: 4, d: 25, ti: 'A bridge · Meeting Point #1 + Rust', b: 'S4.5–S4.6',
    tech: 'Contract badges drop in with "experimental" tags. A dashed arrow points off-frame right toward the next family (cyan). Freeze-frame reuses the S3 symbol plus a Rust badge.',
    mo: ['Contract and loop-contract badges.', 'Freeze-frame #1 returns with a Rust badge.'],
    vo: 'Kani is starting to borrow an idea from the next family: function contracts and loop contracts, still experimental. Describe what code does, instead of exploring everything it might do. For now, Kani lands where CBMC did, with Rust\'s semantics supplying properties for free.',
    why: 'Turns the section boundary into a narrative bridge rather than a hard cut, and shows the families are not sealed boxes (paid off again in F42).',
    svg: () => rail(RAIL[4]) +
      box(50, 100, 360, 44, 'a', { l: '#[kani::requires] · #[kani::ensures]', ls: 15, lm: 1 }) + t(50, 166, 'function contracts · experimental', { s: 13, c: 'd' }) +
      box(50, 190, 360, 44, 'a', { l: '#[kani::loop_invariant]', ls: 15, lm: 1 }) + t(50, 256, 'loop contracts · experimental', { s: 13, c: 'd' }) +
      t(50, 314, 'Describe what code does,\ninstead of exploring everything it might do.', { s: 17 }) +
      frag(1, mp1(735, 250, 1.05, { rust: 1 }) + t(735, 400, 'Rust’s semantics supply properties for free.', { a: 'middle', s: 16, w: 600 })) +
      t(500, 500, 'Next: deductive verifiers →', { a: 'middle', s: 20, c: 'dv', w: 700 }) });

  /* ============ S5 · Verus ============ */
  add({ s: 5, d: 45, ti: 'Meet Verus: describe, don\'t explore', b: 'S5.0–S5.1',
    tech: 'The S3 searchlight number line returns, then the lit region fades and a single italic n floats over the whole line with an amber brace. Brace draws on with stroke-dashoffset.',
    mo: ['ID card on the left; the familiar number line on the right.', 'One symbol n floats over the whole line: for every n at once.'],
    vo: 'Verus belongs to a different family. You state what each function requires and guarantees, and Verus proves it, for every input, with no bounds. The shift is this: instead of exploring executions, we describe them, for every n at once.',
    why: 'The pivot frame between families. Reusing the number line makes the change of strategy visible: from a searchlight over a region to one symbol covering everything.',
    svg: () => rail(RAIL[5]) + idcard(30, 66, 0.85, ID.verus) +
      nl(470, 330, 480, { ticks: 16 }) + t(470, 362, '0', { s: 13, c: 'd' }) + t(950, 362, '2³² − 1', { a: 'end', s: 13, c: 'd' }) +
      frag(1, t(710, 200, 'n', { a: 'middle', s: 72, c: 'a', it: 1, w: 700 }) +
        `<path d="M470 300 Q470 280 490 280 L690 280 Q710 280 710 262 Q710 280 730 280 L930 280 Q950 280 950 300" fill="none" stroke="#ffbf5e" stroke-width="3"/>` +
        t(710, 404, 'for every n at once', { a: 'middle', s: 18, c: 'a', w: 600 })) +
      t(710, 470, 'Instead of exploring executions, describe them.', { a: 'middle', s: 18, w: 700 }) });

  add({ s: 5, d: 45, ti: 'Three modes, and erasure', b: 'S5.2–S5.3',
    tech: 'Lines tint by mode in sequence (exec, then spec, then proof). The fork: the compile path copies only blue lines (ghost lines fade to 0 as they travel); the verify path keeps all three colours.',
    mo: ['Verus code, tinted by mode: exec blue, spec amber, proof violet.', 'Compile path: ghost code fades away; plain Rust goes to rustc.', 'Verify path: everything stays, headed for the solver.'],
    vo: 'Verus code lives in three worlds: code that runs, math that describes it, and proof that connects the two. When you compile, the spec and proof code is erased, and plain Rust goes to the normal compiler. When you verify, everything stays. Ghost code costs nothing at runtime.',
    why: 'Modes are Verus\'s defining representation choice: the annotations are real code, in the same file and language, just in a different mode. Erasure answers the obvious "does this slow my program down?" question.',
    svg: () => rail(RAIL[5], 3) +
      code(30, 62, ['a|spec fn tri(n: nat) -> nat decreases n {', 'a|    if n == 0 { 0 } else { n + tri((n - 1) as nat) } }', '', 'fn sum_to(n: u32) -> (s: u32)', 'a|    requires n <= 92681', 'a|    ensures s == tri(n as nat)', '{', '    let mut s: u32 = 0; let mut i: u32 = 0;', '    while i < n', 'a|        invariant i <= n, n <= 92681, s == tri(i as nat)', 'a|        decreases n - i', '    {', '        i += 1;', 'v|        proof { lemma_tri_le(i as nat); }', '        s += i;', '    }', '    s', '}'], { s: 12.5 }) +
      ['b:exec: runs', 'a:spec: describes', 'v:proof: connects'].map((s, i) => { const [c, l] = s.split(':'); return `<rect x="${30 + i * 150}" y="518" width="14" height="14" rx="3" fill="${D.P[c]}"/>` + t(52 + i * 150, 530, l + ':' + s.split(':')[2], { s: 14, c }); }).join('') +
      frag(1, arr(510, 250, 600, 160) + box(605, 80, 375, 140, 'b', { fo: 0.08 }) + t(620, 106, 'Compile path', { s: 15, w: 700, c: 'b' }) +
        ['fn sum_to(n: u32) -> u32 {', '    let mut s = 0; let mut i = 0;', '    while i < n { i += 1; s += i; }', '    s }'].map((l, i) => t(620, 134 + i * 20, l, { s: 12, m: 1, c: 'b' })).join('') +
        t(792, 240, 'ghost code erased → plain rustc', { a: 'middle', s: 13, c: 'd' })) +
      frag(2, arr(510, 280, 600, 360) + box(605, 290, 375, 130, 'k', { fo: 0.06 }) + t(620, 316, 'Verify path', { s: 15, w: 700 }) +
        t(620, 344, 'everything stays: exec + spec + proof', { s: 14 }) +
        ['b', 'a', 'v'].map((c, i) => `<rect x="${620 + i * 34}" y="362" width="26" height="26" rx="6" fill="${D.P[c]}" fill-opacity=".8"/>`).join('') + t(732, 381, '→ Z3', { s: 15, c: 'g', w: 700 }) +
        t(792, 446, 'zero runtime cost for ghost code', { a: 'middle', s: 13, c: 'd' })) });

  add({ s: 5, d: 35, ti: 'Lowering: one logical language', b: 'S5.4',
    tech: 'Code collapses into a VIR tree (nodes pop), the tree flattens into AIR lines (havoc / assume / assert), which print as SMT-LIB s-expressions. Each hop is a fragment; rail stages light in step.',
    mo: ['Loop code → VIR tree.', 'VIR flattens into AIR: havoc, assume, assert.', 'AIR prints as SMT-LIB.', 'Caption: program and specs now share one language.'],
    vo: 'After rustc checks types and borrows, Verus lowers the code into its own IR, VIR, then into AIR, a small language of havoc, assume and assert, and finally into SMT-LIB for the solver. By the end, program and specs are written in one logical language, over mathematical integers.',
    why: 'Shows the deductive representation chain explicitly, so it can be compared line for line with CBMC\'s GOTO → SSA → bits. Key contrast: integers stay integers.',
    svg: () => rail(RAIL[5], [2, 4, 5]) +
      code(30, 90, ['while i < n', 'a|  invariant …', '{ i += 1; s += i; }'], { s: 13 }) + arr(228, 130, 262, 130) +
      line(340, 108, 300, 166, 'b') + line(340, 108, 382, 166, 'b') + line(382, 166, 344, 224, 'b') + line(382, 166, 420, 224, 'b') +
      [[340, 100, 'while'], [300, 166, 'inv'], [382, 166, 'body'], [344, 228, '+='], [420, 228, '+=']].map(([x, y, l]) => box(x - 30, y - 14, 60, 28, 'b', { fo: 0.3, fill: '#1b1f27', l, ls: 12, lm: 1, rx: 14 })).join('') +
      t(356, 276, 'VIR', { a: 'middle', s: 15, w: 700, c: 'd' }) +
      frag(1, arr(442, 160, 470, 160) + code(478, 80, ['v|havoc i, s', 'a|assume inv(i, s)', 'assume i < n', 'i′ = i + 1', 's′ = s + i′', 'a|assert inv(i′, s′)'], { s: 13, title: 'AIR' })) +
      frag(2, arr(670, 160, 700, 160) + code(706, 80, ['(declare-const n Int)', '(declare-const i Int)', 'a|(assert (<= 0 n 92681))', '(assert (not (=> … …)))', '(check-sat)'], { s: 12, title: 'SMT-LIB' })) +
      frag(3, t(30, 410, 'Program and specs now share one logical language.', { s: 22, w: 700 }) +
        t(30, 442, 'Integers are mathematical (int, nat); u32 arithmetic carries explicit range facts.', { s: 16, c: 'd' })) });

  add({ s: 5, d: 55, ti: 'Cutting the loop open', b: 'S5.5',
    tech: 'The key animation. The invariant ring around the loop splits into three cards (GSAP: ring scales out, then three cards emerge along arrows). Dice roll once on the Preservation card to show "havoc". Small cards follow.',
    mo: ['The loop, wrapped in its amber invariant ring.', 'It splits into three obligations: entry, preservation (havoc: dice), exit.', 'Smaller cards: overflow check at s += i, termination via decreases.', 'Caption: one arbitrary iteration stands in for all.'],
    vo: 'Here\'s the trick. The loop is never unrolled. Instead it\'s cut into three obligations. One: the invariant holds on entry. Two: take any state at all, assume the invariant and the loop condition, run the body once, and check the invariant again. Three: when the loop exits, the invariant gives you the postcondition. Add an overflow check for s plus i, and a termination check. One arbitrary iteration stands in for all four billion.',
    why: 'The heart of deductive verification and the direct counterpart of F11 (unwinding). The dice make "havoc" (forget everything except the invariant) intuitive.',
    svg: () => rail(RAIL[5], 4) +
      box(318, 62, 364, 86, 'a', { fo: 0, dash: 1 }) + box(330, 72, 340, 66, 'b', { l: 'while i < n { i += 1; s += i; }', ls: 15, lm: 1 }) +
      t(500, 172, 'invariant  i ≤ n ∧ s = tri(i)', { a: 'middle', s: 15, c: 'a', m: 1 }) +
      frag(1, arr(400, 182, 170, 218, 'a') + arr(500, 184, 500, 218, 'a') + arr(600, 182, 830, 218, 'a') +
        card(25, 222, 290, 150, '1 · Entry', ['s = 0, i = 0', '⟹ invariant']) +
        card(355, 222, 290, 150, '2 · Preservation', ['havoc i, s (any state)', 'assume inv ∧ i < n', 'run the body once', 'assert inv']) + dice(612, 248) +
        card(685, 222, 290, 150, '3 · Exit', ['inv ∧ ¬(i < n)', '⟹ postcondition'])) +
      frag(2, card(25, 394, 465, 72, 'Overflow check', ['s + i ≤ 4,294,967,295 at s += i']) + card(510, 394, 465, 72, 'Termination', ['n − i decreases each pass'])) +
      frag(3, t(500, 512, 'One arbitrary iteration stands in for all of them.', { a: 'middle', s: 22, w: 700 })) });

  add({ s: 5, d: 35, ti: 'Modularity, and Z3', b: 'S5.5b–S5.6',
    tech: 'Callee body card shrinks into its contract badge (auto-animate on data-id="callee"). The red ¬ flip from F13 replays at small scale on the obligation card as a visual callback.',
    mo: ['A caller, and the full body of sum_to.', 'The body collapses into its contract badge: assert requires, assume ensures.', 'An obligation goes to Z3 as assumptions ∧ ¬goal.', 'unsat: proven.'],
    vo: 'Function calls get the same treatment. A caller never looks inside sum_to; it only sees the contract. Check the requires, assume the ensures. Each function is checked alone, trusting only its neighbours\' promises. Then every obligation goes to Z3 with the same negation trick as CBMC. If Z3 says unsat, there\'s no counterexample, and the obligation is proven. But now it\'s integers and functions, not bits, so there\'s no bound.',
    why: 'Modularity is why deductive verifiers scale to big codebases. The callback to F13\'s negation shows a shared idea underneath different representations.',
    svg: () => rail(RAIL[5], 6) +
      code(30, 90, ['fn caller(k: u32) {', 'a|    // needs k <= 92681', '    let t = sum_to(k);', '    …', '}'], { s: 14 }) +
      box(300, 80, 220, 150, 'd', { fo: 0.06 }) + t(410, 106, 'sum_to: full body', { a: 'middle', s: 14, c: 'd' }) +
      [0, 1, 2, 3, 4].map(i => `<rect x="320" y="${122 + i * 20}" width="${[150, 120, 170, 100, 130][i]}" height="8" rx="4" fill="#8b919c" opacity=".35"/>`).join('') +
      frag(1, arr(410, 232, 410, 254, 'a') + box(300, 256, 220, 70, 'a', {}) + t(410, 284, 'requires n ≤ 92681', { a: 'middle', s: 13, m: 1, c: 'a' }) + t(410, 308, 'ensures s = tri(n)', { a: 'middle', s: 13, m: 1, c: 'a' }) +
        arr(258, 160, 296, 284, 'a', { dash: 1, sw: 2 }) + t(30, 282, 'At the call: assert requires,', { s: 14, c: 'a' }) + t(30, 302, 'then assume ensures.', { s: 14, c: 'a' })) +
      frag(2, card(560, 100, 210, 96, 'Obligation', ['assumptions', '∧ ¬goal'], 'a', { bc: 'i' }) +
        arr(772, 148, 818, 148) + mach(878, 148, { l: 'Z3' })) +
      frag(3, t(878, 262, 'unsat', { a: 'middle', s: 24, w: 800, c: 'g' }) + t(878, 290, '⇒ proven ✓', { a: 'middle', s: 16, c: 'g' })) +
      t(30, 430, 'Each function is checked alone, trusting only its neighbours’ promises.', { s: 20, w: 700 }) +
      t(30, 462, 'Same ¬ trick as CBMC, but over integers and functions: no bound.', { s: 16, c: 'd' }) });

  add({ s: 5, d: 50, ti: 'When it fails: you join the loop · the trap', b: 'S5.7–S5.8',
    tech: 'The feedback loop is a dashed circle with three stations; a dot orbits it (one CSS offset-path animation, off under reduced motion). The lemma card slides in violet. The precondition gets a red strike, and the overflow card turns red.',
    mo: ['A red error card; the edit → verify → error loop, with you in the middle.', 'You add a violet lemma: induction as a recursive ghost function.', 'Delete the precondition: the overflow card turns red for every n.'],
    vo: 'Sometimes a card stays red. Nonlinear arithmetic, say, or a fact that needs induction. That\'s when you step in: add a hint, or a lemma written as a recursive proof function. Edit, verify in seconds, read the error, edit again. The solver does the bookkeeping; you supply the insight. And the trap? Delete the precondition, and Verus flags the overflow at s plus i for every n, no bound needed. It doesn\'t find the bug at 92,682. It refuses to believe your code is safe until you say why.',
    why: 'Shows the human\'s role in the middle family precisely: not writing proofs from scratch, but supplying insight when automation stalls. The trap outcome is categorically different from CBMC\'s.',
    svg: () => {
      const cx = 180, cy = 285, R = 108;
      const tan = th => { const r = th * Math.PI / 180, px = cx + R * Math.cos(r), py = cy + R * Math.sin(r), dx = -Math.sin(r), dy = Math.cos(r); return arr(px - 8 * dx, py - 8 * dy, px + 8 * dx, py + 8 * dy, 'd', { sw: 2, h: 9 }); };
      return rail(RAIL[5]) +
        `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#8b919c" stroke-width="2" stroke-dasharray="5 7"/>` + tan(-30) + tan(90) + tan(210) +
        pill(cx - 38, cy - R - 16, 'edit', 'v', { s: 14, w: 76 }) + pill(cx + 30, cy + 58, 'verify · seconds', 'g', { s: 13 }) + pill(cx - 170, cy + 58, 'error at a line', 'r', { s: 13 }) +
        you(cx, cy, { k: 0.9 }) +
        box(370, 80, 300, 72, 'r', { fill: '#2b1a1f', fo: 1 }) + t(386, 110, 'error: invariant not satisfied', { s: 14, m: 1, c: 'r' }) + t(386, 135, 'at the end of the loop body', { s: 13, c: 'd' }) +
        frag(1, code(370, 180, ['v|proof fn lemma_tri(n: nat)', 'v|    ensures 2 * tri(n) == n * (n + 1)', 'v|    decreases n', 'v|{ if n > 0 { lemma_tri((n - 1) as nat); }', 'v|  /* + nonlinear_arith hint */ }'], { s: 13 }) +
          t(370, 330, 'Induction = a recursive ghost function.', { s: 14, c: 'v', w: 600 })) +
        frag(2, t(760, 96, 'Delete the precondition:', { s: 14, c: 'd' }) + code(760, 106, ['a|requires n <= 92681'], { s: 13 }) + strike(770, 129, 958) +
          card(760, 176, 220, 92, 'possible overflow', ['s += i', 'for every n'], 'r', { fill: '#2b1a1f', fo: 1 }) +
          trap(870, 318, { closed: 1, k: 0.8, c: 'a' }) + t(870, 378, 'Refuses until you say\nwhy it’s safe.', { a: 'middle', s: 14 })) +
        t(30, 498, 'The solver does the bookkeeping. You supply the insight.', { s: 20, w: 700 });
    } });

  add({ s: 5, d: 30, ti: 'Ownership helps · Meeting Point #2', b: 'S5.9–S5.10',
    tech: 'A violet permission token hops between two function boxes (one GSAP motionPath tween). Then cut to the freeze-frame: the code block\'s edges light amber, and three obligation cards fan out.',
    mo: ['Two functions hand a violet permission token between them.', 'Freeze-frame #2: code dissolves into obligation cards; specs sit at the edges.'],
    vo: 'Rust helps here too. Safe Rust forbids aliased mutation, so Verus doesn\'t need a model of the heap. For low-level code, it uses ghost permissions passed around like tokens. So here\'s where Verus lands: code becomes obligations, specs sit at the edges, and each function is checked alone.',
    why: 'A brief nod to why Rust is such a good fit for deductive verification, then the second Meeting Point, built to sit beside #1 in S8.',
    svg: () => rail(RAIL[5]) +
      box(40, 120, 130, 60, 'b', { l: 'fn a', lm: 1 }) + box(270, 120, 130, 60, 'b', { l: 'fn b', lm: 1 }) + arr(172, 150, 266, 150, 'v') +
      `<circle cx="220" cy="122" r="17" fill="#b39dff" fill-opacity=".3" stroke="#b39dff" stroke-width="2.5"/>` + t(220, 127, 'perm', { a: 'middle', s: 11, c: 'v', w: 700 }) +
      t(40, 232, 'Safe Rust: no aliased mutation,\nso no heap-aliasing model needed.', { s: 15 }) +
      t(40, 300, 'Low-level code: tracked ghost\npermissions, passed like tokens.', { s: 15, c: 'v' }) +
      frag(1, mp2(720, 250, 1.15) + t(720, 420, 'Code becomes obligations.\nEach function is checked alone.', { a: 'middle', s: 19, w: 700 })) });

  /* ============ S6 · Creusot ============ */
  add({ s: 6, d: 45, ti: 'Meet Creusot: specs as attributes', b: 'S6.0–S6.1',
    tech: 'ID card flips in. The code card uses real highlighting in the final deck. The u32 box morphs into an Int box: the 2³² ceiling line slides off the top.',
    mo: ['ID card and the Creusot version of sum_to.', 'The @ view: a u32 box morphs into an unbounded Int.'],
    vo: 'Creusot is in the same family as Verus, but it takes a different road. Specs are ordinary Rust attributes, written in a logic language called Pearlite. The at-sign is the view operator: it lifts a u32 into an unbounded mathematical integer, so specs can talk about real numbers rather than machine words.',
    why: 'Introduces Creusot by contrast. The @ morph shows the same "machine int vs. math int" idea Verus had, in Creusot\'s own syntax.',
    svg: () => rail(RAIL[6]) + idcard(30, 66, 0.85, ID.creusot) +
      code(450, 70, ['a|#[requires(n@ <= 92681)]', 'a|#[ensures(2 * result@ == n@ * (n@ + 1))]', 'pub fn sum_to(n: u32) -> u32 {', '    let mut s = 0u32; let mut i = 0u32;', 'a|    #[invariant(i@ <= n@)]', 'a|    #[invariant(2 * s@ == i@ * (i@ + 1))]', '    while i < n { i += 1; s += i; }', '    s', '}'], { s: 13 }) +
      frag(1, box(450, 310, 180, 60, 'b', { l: 'u32  [0, 2³²)', ls: 17, lm: 1 }) + arr(636, 340, 694, 340, 'a') + t(665, 328, '@', { a: 'middle', s: 22, w: 800, c: 'a' }) +
        box(700, 310, 200, 60, 'a', { l: 'Int  (−∞, ∞)', ls: 17, lm: 1 })) +
      t(450, 420, 'Specs are ordinary Rust attributes, written in Pearlite.', { s: 16 }) });

  add({ s: 6, d: 30, ti: 'A different road to the solver', b: 'S6.2',
    tech: 'Two lanes drawn as thick rounded paths; small car or token dots travel each (offset-path). The bottom lane widens into the Why3 "highway" band, which forks to three machines.',
    mo: ['Verus\'s road: Rust → HIR → VIR → AIR → Z3.', 'Creusot\'s road leaves Rust later, at MIR, and becomes Coma.', 'It merges onto the Why3 highway, which fans out to several solvers.'],
    vo: 'Verus built its own road to the solver. Creusot leaves Rust later, at MIR, after the borrow checker, translates the program into Coma, a language of the Why3 platform, and drives onto an existing highway that leads to many solvers.',
    why: 'Makes the architectural difference spatial and memorable: own toolchain vs. an established verification platform. Sets up the solver portfolio in F30.',
    svg: () => {
      const lane = (y, stops, c) => line(60, y, 860, y, c, { sw: 10, op: 0.25 }) + stops.map(([x, l]) => pill(x - pill.width(l, 13) / 2, y - 16, l, c, { s: 13 })).join('');
      return rail(RAIL[6], [2, 4]) +
        t(60, 100, 'Verus: its own road', { s: 17, c: 'dv', w: 700 }) + lane(150, [[100, 'Rust'], [260, 'HIR'], [420, 'VIR'], [580, 'AIR']], 'd') + mach(900, 150, { k: 0.7, l: 'Z3', c: 'g' }) +
        t(260, 194, 'leaves Rust at HIR', { a: 'middle', s: 13, c: 'd' }) +
        frag(1, t(60, 286, 'Creusot: drives onto the Why3 highway', { s: 17, c: 'dv', w: 700 }) + line(60, 360, 600, 360, 'dv', { sw: 10, op: 0.3 }) +
          [[100, 'Rust'], [250, 'MIR'], [420, 'Coma']].map(([x, l]) => pill(x - pill.width(l, 13) / 2, 344, l, 'dv', { s: 13 })).join('') +
          t(250, 404, 'leaves Rust at MIR', { a: 'middle', s: 13, c: 'd' })) +
        frag(2, `<rect x="560" y="318" width="250" height="84" rx="18" fill="#8b919c" fill-opacity=".18" stroke="#8b919c" stroke-width="2"/>` + t(685, 368, 'Why3', { a: 'middle', s: 24, w: 800 }) +
          arr(812, 345, 872, 300, 'd', { sw: 2 }) + arr(812, 360, 872, 360, 'd', { sw: 2 }) + arr(812, 375, 872, 420, 'd', { sw: 2 }) +
          [[300, 'Alt-Ergo'], [360, 'Z3'], [420, 'CVC5']].map(([y, l]) => `<circle cx="892" cy="${y}" r="15" fill="#5fd99a" fill-opacity=".25" stroke="#5fd99a" stroke-width="2"/>` + t(916, y + 5, l, { s: 14, c: 'g', w: 600 })).join(''));
    } });

  add({ s: 6, d: 55, ti: 'Prophecies: predicting the future', b: 'S6.3',
    tech: 'The signature animation. The open box (*s) updates 10 → 13 in place; the sealed envelope (^s) travels the timeline and opens at "borrow ends". Envelope flap is a path morph (GSAP MorphSVG or two paths cross-faded).',
    mo: ['A &mut borrow becomes a pair: *s now (open box), ^s final (sealed envelope).', 'The borrow ends; the envelope opens: ^s = 13, prophecy resolved.', 'Caption: mutation becomes a pure functional program.'],
    vo: 'Here\'s Creusot\'s signature idea. How do you reason about a mutable borrow in pure logic? Creusot predicts the future. A borrow carries two values: what s is now, and what s will be when the borrow is given back, the prophecy, sealed until then. When the borrow ends, the envelope opens, and the prophecy is resolved. That turns mutating Rust code into a pure functional program, with no model of the heap at all.',
    why: 'The one idea unique to Creusot, and the clearest demonstration that a Rust verifier\'s representation of memory can be radically different from CBMC\'s bytes. Worth the long beat.',
    svg: () => rail(RAIL[6], 3) +
      code(40, 66, ['a|#[ensures(^s == *s + i)]', 'fn add(s: &mut u32, i: u32) { *s += i; }'], { s: 15 }) +
      arr(60, 340, 945, 340, 'd') + [[120, 'borrow starts'], [480, '*s += i'], [840, 'borrow ends']].map(([x, l]) => line(x, 330, x, 350, 'd', { sw: 2.5 }) + t(x, 376, l, { a: 'middle', s: 14, c: 'd', m: l[0] === '*' })).join('') +
      box(140, 186, 150, 92, 'b', {}) + t(215, 222, '*s', { a: 'middle', s: 24, w: 800, c: 'b', m: 1 }) + t(215, 254, 'now = 10', { a: 'middle', s: 14 }) +
      `<rect x="330" y="186" width="160" height="92" rx="8" fill="#ffbf5e" fill-opacity=".14" stroke="#ffbf5e" stroke-width="2"/><path d="M330 188 L410 238 L490 188" fill="none" stroke="#ffbf5e" stroke-width="2"/>` +
      t(410, 266, '^s  final = ?', { a: 'middle', s: 14, c: 'a', m: 1 }) + t(410, 176, 'prophecy (sealed)', { a: 'middle', s: 13, c: 'a' }) +
      frag(1, arr(495, 232, 752, 232, 'a', { dash: 1, sw: 2 }) +
        `<rect x="760" y="186" width="160" height="92" rx="8" fill="#ffbf5e" fill-opacity=".14" stroke="#ffbf5e" stroke-width="2"/><path d="M760 188 L840 146 L920 188" fill="none" stroke="#ffbf5e" stroke-width="2"/>` +
        t(840, 238, '^s = 13', { a: 'middle', s: 22, w: 800, c: 'a', m: 1 }) + t(840, 264, 'prophecy resolved', { a: 'middle', s: 13, c: 'd' })) +
      frag(2, t(40, 438, '&mut becomes a pair (now, final): mutating Rust becomes a pure functional program.', { s: 18, w: 700 }) +
        t(40, 468, 'No heap model needed. Theory: RustHorn / RustHornBelt.', { s: 15, c: 'd' })) });

  add({ s: 6, d: 45, ti: 'A solver portfolio, and the stuck goal', b: 'S6.4–S6.5',
    tech: 'VC card splits into 8 goal chips (stagger). Dashed lines to three machines. Chips flip green one by one; one stays red. You appear with three option pills. A ledger icon ticks to show saved proofs.',
    mo: ['One VC splits into many small goals.', 'Three solvers pick up goals.', 'Seven turn green; one stays stuck. Proofs are saved and replayed.', 'You choose: add a lemma, open Why3 IDE, or fall back to Coq / Rocq.'],
    vo: 'Why3 generates the verification conditions, then splits them into many small goals, and hands them to several solvers: Alt-Ergo, Z3, CVC5. Any one succeeding is enough, and the results are saved so they can be replayed. Sometimes a second opinion is all you need. When every solver says "unknown", you can add a lemma, open the goal in Why3\'s IDE, or fall back to an interactive prover.',
    why: 'Shows the portfolio approach that distinguishes Creusot\'s back end, and the escape hatches when automation runs out, which foreshadow the Lean section.',
    svg: () => {
      const chips = [];
      for (let i = 0; i < 8; i++) chips.push([262 + (i % 2) * 92, 86 + Math.floor(i / 2) * 50]);
      return rail(RAIL[6], [5, 6, 7]) +
        box(40, 120, 160, 110, 'a', { l: 'VC', ls: 28 }) + arr(204, 175, 252, 175) + t(228, 160, 'split', { a: 'middle', s: 12, c: 'd' }) +
        chips.map(([x, y], i) => box(x, y, 80, 36, 'a', { l: `goal ${i + 1}`, ls: 13, rx: 8 })).join('') +
        frag(1, [[110, 'Alt-Ergo'], [215, 'Z3'], [320, 'CVC5']].map(([y, l]) => mach(560, y, { k: 0.62, l, ls: 13 })).join('') +
          line(440, 140, 520, 110, 'd', { dash: 1 }) + line(440, 190, 520, 215, 'd', { dash: 1 }) + line(440, 240, 520, 320, 'd', { dash: 1 })) +
        frag(2, chips.map(([x, y], i) => i === 5 ? box(x, y, 80, 36, 'r', { fill: '#2b1a1f', fo: 1, l: 'stuck', ls: 13, rx: 8 }) : box(x, y, 80, 36, 'g', { fill: '#16261e', fo: 1, l: '✓', ls: 16, rx: 8 })).join('') +
          `<rect x="40" y="300" width="44" height="54" rx="5" fill="none" stroke="#8b919c" stroke-width="2"/>` + [0, 1, 2].map(i => line(50, 316 + i * 12, 74, 316 + i * 12, 'd', { sw: 2 })).join('') +
          t(98, 333, 'proofs saved and replayed', { s: 14, c: 'd' })) +
        frag(3, you(735, 330, { k: 0.95 }) +
          [['#[logic] lemma (ensures + variant)', 'v'], ['open the goal in the Why3 IDE', 'd'], ['fall back to Coq / Rocq', 'pa']].map(([l, c], i) => pill(680, 90 + i * 50, l, c, { s: 13, w: 290 })).join('')) +
        t(40, 498, 'Sometimes a second opinion is all you need.', { s: 20, w: 700 });
    } });

  add({ s: 6, d: 35, ti: 'Verus vs. Creusot · Meeting Point #2b', b: 'S6.6–S6.7',
    tech: 'Table rows slide in left to right as two columns (Verus, Creusot). The shared row spans both and lights up last. Freeze-frame #2 variant with the fan to several solvers.',
    mo: ['Contrast table, row by row.', 'Shared row: modular, unbounded, contracts + invariants, human insight.', 'Freeze-frame #2b.'],
    vo: 'Side by side: Verus leaves Rust at HIR, Creusot at MIR. Verus has its own IR and Z3; Creusot goes through Why3 to a portfolio of solvers. Verus handles mutation with ownership and ghost permissions; Creusot with prophecies. But underneath, they share everything that matters: modular, unbounded, contracts and invariants, and a human supplying insight. Code becomes a functional program, and the program becomes obligations.',
    why: 'Consolidates the middle family before the jump to Lean, so viewers keep the family resemblance and not just the differences.',
    svg: () => {
      const rows = [['Leaves Rust at', 'HIR', 'MIR'], ['Intermediate repr.', 'VIR → AIR', 'Coma (Why3)'], ['Solvers', 'Z3', 'Alt-Ergo, Z3, CVC5…'], ['Handling &mut', 'ownership + tracked perms', 'prophecies (^x)'], ['Ghost code', 'modes: spec / proof / exec', 'Pearlite, #[logic] fns']];
      let s = rail(RAIL[6]) + t(210, 90, 'Verus', { s: 17, c: 'dv', w: 800 }) + t(420, 90, 'Creusot', { s: 17, c: 'dv', w: 800 });
      rows.forEach((r, i) => {
        const y = 128 + i * 44;
        s += line(30, y - 28, 620, y - 28, 'k', { sw: 1 }) + t(30, y, r[0], { s: 14, c: 'd', w: 700 }) + t(210, y, r[1], { s: 14 }) + t(420, y, r[2], { s: 14 });
      });
      s += frag(1, box(30, 352, 590, 56, 'dv', { fo: 0.12 }) + t(46, 386, 'Both: modular · unbounded · contracts + invariants · human insight', { s: 15, c: 'dv', w: 700 }));
      s += frag(2, mp2(790, 230, 0.9, { portfolio: 1 }) + t(800, 360, 'Code → functional program\n→ obligations', { a: 'middle', s: 16, w: 700 }));
      return s;
    } });

  /* ============ S7 · Lean ============ */
  add({ s: 7, d: 40, ti: 'Meet Lean: the roles flip', b: 'S7.0–S7.1',
    tech: 'The green machine powers down (eye closes: the pupil circle scales to 0) and slides aside. You step forward, and the kernel character pops up with its magnifying glass.',
    mo: ['ID card; the solver machine powers down.', 'You step forward; the kernel appears with its magnifying glass.'],
    vo: 'Lean is a programming language and a theorem prover in one. And here the roles flip. There\'s no solver searching on your behalf. You write the proof, and Lean only checks it. But it checks every single step.',
    why: 'The third pivot, made physical: the engine that did the work in the first two families is switched off, and the human and the checker take its place.',
    svg: () => rail(RAIL[7]) + idcard(30, 66, 0.85, ID.lean) +
      mach(560, 210, { c: 'd', op: 0.35, look: 0 }) + t(560, 150, 'z  z  z', { a: 'middle', s: 16, c: 'd' }) + t(560, 286, 'solver off', { a: 'middle', s: 14, c: 'd' }) +
      frag(1, you(730, 220, { k: 1.25, l: 'you write the proof' }) + kern(870, 220, { k: 1.15 }) + t(890, 300, 'the kernel checks it', { a: 'middle', s: 14, c: 'd' })) +
      t(720, 410, 'You write the proof.\nLean checks every step.', { a: 'middle', s: 22, w: 700 }) });

  add({ s: 7, d: 40, ti: 'Curry–Howard in forty seconds', b: 'S7.2',
    tech: 'A → B morphs into A ⟹ B (the arrow glyph cross-fades). The three rows build one at a time, each value sliding into place beside its type with the colon dropping in last.',
    mo: ['A function type morphs into an implication.', 'A program has a type.', 'A statement is a type.', 'A proof is a value of that type.'],
    vo: 'In Lean, a function from A to B and a proof that A implies B are the same kind of thing. sumTo is a program, and its type is Nat to Nat. Our claim is a statement, and a statement is also a type. And a proof of the claim is a value of that type. There\'s no wall between code and claims.',
    why: 'The conceptual key to the whole section: without Curry–Howard, "proving is type-checking" sounds like a slogan. Three aligned rows make it a pattern viewers can read.',
    svg: () => t(320, 112, 'A → B', { a: 'middle', s: 42, w: 800, c: 'b', m: 1 }) + arr(430, 98, 560, 98) + t(680, 112, 'A ⟹ B', { a: 'middle', s: 42, w: 800, c: 'a', m: 1 }) +
      t(320, 146, 'function type', { a: 'middle', s: 14, c: 'd' }) + t(680, 146, 'implication', { a: 'middle', s: 14, c: 'd' }) +
      [[1, 220, 'sumTo', 'b', 'Nat → Nat', 'b', 'a program has a type'], [2, 300, '∀ n, 2 * sumTo n = n * (n+1)', 'a', 'Prop', 'a', 'a statement is a type'], [3, 380, 'sumTo_eq', 'v', '∀ n, 2 * sumTo n = n * (n+1)', 'a', 'a proof is a value of that type']]
        .map(([i, y, v, vc, ty, tc, note]) => frag(i, t(470, y, v, { a: 'end', s: 19, m: 1, c: vc, w: 700 }) + t(500, y, ':', { a: 'middle', s: 22, w: 800 }) + t(530, y, ty, { s: 19, m: 1, c: tc, w: 700 }) + t(500, y + 26, note, { a: 'middle', s: 14, c: 'd' }))).join('') +
      t(500, 480, 'No wall between code and claims.', { a: 'middle', s: 22, w: 700 }) });

  add({ s: 7, d: 45, ti: 'The code, and the trap goes quiet', b: 'S7.3',
    tech: 'The trap fades out with a soft "pop" while a caption explains why. The Aeneas pipeline slides in as a row of pills beneath, and the trap reappears faintly beside the Result type.',
    mo: ['Lean definition and theorem; the trap sits nearby.', 'The trap vanishes: Nat has no ceiling.', 'Bridge: Rust → Charon → Aeneas → Lean brings overflow back as an obligation.'],
    vo: 'Here\'s our function in Lean, and the theorem about it. Notice the trap is gone. Lean\'s natural numbers have no ceiling, so overflow simply doesn\'t exist in this model. In Lean, you prove things about the model you wrote. To verify real Rust, tools like Aeneas translate it into Lean functions, where u32 addition can fail, and overflow comes back as something to prove.',
    why: 'An honest point about proof assistants: the guarantee is about your model. Aeneas shows how practitioners close that gap, and keeps the trap story consistent.',
    svg: () => rail(RAIL[7], 0) +
      code(40, 70, ['def sumTo : Nat → Nat', '  | 0     => 0', '  | n + 1 => sumTo n + (n + 1)', '', 'a|theorem sumTo_eq (n : Nat) :', 'a|    2 * sumTo n = n * (n + 1) := by', 'v|  induction n with', 'v|  | zero => rfl', 'v|  | succ k ih => simp only [sumTo, Nat.mul_add, ih]; ring'], { s: 14 }) +
      fragOut(1, trap(760, 150, { k: 0.9 }) + t(760, 206, 'the trap?', { a: 'middle', s: 14, c: 'r' })) +
      frag(1, t(760, 150, 'Nat has no ceiling:', { a: 'middle', s: 17, c: 'pa', w: 700 }) + t(760, 176, 'the trap vanishes', { a: 'middle', s: 17, c: 'pa', w: 700 })) +
      frag(2, [['Rust', 'b'], ['Charon', 'd'], ['Aeneas', 'd'], ['Lean', 'pa']].map(([l, c], i) => pill(40 + i * 150, 356, l, c, { s: 14, w: 120 }) + (i < 3 ? arr(162 + i * 150, 372, 188 + i * 150, 372, 'd', { sw: 2 }) : '')).join('') +
        t(40, 430, 'u32 + returns a Result: overflow comes back as a proof obligation.', { s: 16, c: 'a' }) + trap(700, 372, { k: 0.55, op: 0.6 })) +
      t(40, 496, 'You prove things about the model you wrote.', { s: 20, w: 700 }) });

  add({ s: 7, d: 35, ti: 'Elaboration: everything is an Expr', b: 'S7.4',
    tech: 'Surface syntax compresses and the Expr tree grows downward from the root (stagger by depth). Then a second, amber tree grows for the theorem statement, with "type: Prop" under it.',
    mo: ['Surface syntax → Expr tree (λ, recursor, application).', 'The theorem statement is also an Expr, whose type is Prop.'],
    vo: 'Lean\'s elaborator turns surface syntax into core terms, called Expr: lambdas, applications, constants, and for our recursion, the recursor for natural numbers. The theorem statement is an Expr too; its type is Prop. Program, property and proof: all the same kind of object.',
    why: 'Shows the single representation that replaces the IR chains of the other tools. The amber tree beside the blue one makes "same kind of object" literal.',
    svg: () => {
      const nodes = [[690, 92, 'λ n'], [690, 158, 'Nat.rec'], [540, 230, 'motive'], [660, 230, '0'], [810, 230, 'λ k ih'], [810, 298, 'HAdd.hAdd'], [730, 366, 'ih'], [890, 366, 'k + 1']];
      const edges = [[0, 1], [1, 2], [1, 3], [1, 4], [4, 5], [5, 6], [5, 7]];
      const tree = (ns, es, c) => es.map(([a, b]) => line(ns[a][0], ns[a][1], ns[b][0], ns[b][1], c, { sw: 2 })).join('') +
        ns.map(([x, y, l]) => { const w = l.length * 8 + 26; return box(x - w / 2, y - 15, w, 30, c, { fill: '#1b1f27', fo: 1, rx: 15 }) + box(x - w / 2, y - 15, w, 30, c, { fo: 0.25, rx: 15, l, ls: 13, lm: 1 }); }).join('');
      const th = [[190, 300, '∀ n : Nat'], [190, 362, 'Eq'], [110, 424, '2 * sumTo n'], [280, 424, 'n * (n+1)']];
      return rail(RAIL[7], [1, 2]) +
        code(40, 86, ['def sumTo : Nat → Nat', '  | 0     => 0', '  | n + 1 => sumTo n + (n + 1)'], { s: 14, title: 'surface syntax' }) +
        arr(345, 130, 420, 130) + t(382, 116, 'elaborate', { a: 'middle', s: 12, c: 'd' }) +
        tree(nodes, edges, 'b') + t(690, 418, 'Expr (via the recursor Nat.rec)', { a: 'middle', s: 13, c: 'd' }) +
        frag(1, tree(th, [[0, 1], [1, 2], [1, 3]], 'a') + t(190, 466, 'type: Prop', { a: 'middle', s: 14, c: 'a', w: 700 })) +
        t(500, 520, 'Program, property and proof: all the same kind of object.', { a: 'middle', s: 19, w: 700 });
    } });

  add({ s: 7, d: 60, ti: 'Proving interactively: the goal panel', b: 'S7.5',
    tech: 'The key Lean animation. Tactic lines are fragments synced to goal-state changes on the right (same fragment index). The goal card physically splits in two on induction. Goal text here is illustrative: capture real infoview states for the final deck.',
    mo: ['Theorem statement; one goal in the infoview.', 'induction: the goal splits into zero and succ, with ih.', 'rfl closes the zero case.', 'simp rewrites the succ goal using ih.', 'ring closes it: no goals.'],
    vo: 'Now we prove it. Lean shows the goal: what\'s left to prove. Say "induction n", and the goal splits in two: the zero case, and the successor case, which comes with a hypothesis, ih. The zero case is true by computation: rfl. For the other, unfold sumTo and rewrite with ih, and what\'s left is pure algebra. ring finishes it. No goals. Each tactic is a move; Lean shows you the board, and you choose the move.',
    why: 'The defining interaction of a proof assistant, shown at the granularity people actually experience it. The split-card motion mirrors F23\'s obligation cards, inviting comparison.',
    svg: () => rail(RAIL[7], 3) +
      code(40, 80, ['a|theorem sumTo_eq (n : Nat) :', 'a|    2 * sumTo n = n * (n + 1) := by', 'v|+1  induction n with', 'v|+2  | zero => rfl', 'v|+3  | succ k ih =>', 'v|+3    simp only [sumTo, Nat.mul_add, ih]', 'v|+4    ring'], { s: 14.5 }) +
      t(40, 330, 'Each tactic is a move.\nLean shows the board;\nyou choose the move.', { s: 18 }) +
      box(440, 66, 540, 432, 'k', { fo: 0.05 }) + t(456, 90, 'Lean infoview · goals', { s: 13, c: 'd' }) +
      fragOut(1, card(460, 106, 500, 62, 'goal', ['⊢ 2 * sumTo n = n * (n + 1)'], 'a', { bs: 14 })) +
      frag(1, card(460, 106, 500, 62, 'case zero', ['⊢ 2 * sumTo 0 = 0 * (0 + 1)'], 'a', { bs: 14 }) +
        card(460, 182, 500, 88, 'case succ', ['ih : 2 * sumTo k = k * (k + 1)', '⊢ 2 * sumTo (k + 1) = (k + 1) * (k + 1 + 1)'], 'a', { bs: 13.5, lh: 22 })) +
      frag(2, `<rect x="461" y="107" width="498" height="60" rx="10" fill="#111318" fill-opacity=".72"/>` + t(940, 145, '✓ rfl', { a: 'end', s: 18, c: 'g', w: 800 })) +
      frag(3, arr(710, 274, 710, 296, 'a', { sw: 2 }) + card(460, 300, 500, 70, 'after simp only […, ih]', ['⊢ k * (k + 1) + 2 * (k + 1) = (k + 1) * (k + 1 + 1)'], 'a', { bs: 13 })) +
      frag(4, `<rect x="461" y="183" width="498" height="186" rx="10" fill="#111318" fill-opacity=".72"/>` + t(710, 440, '✓ ring · no goals', { a: 'middle', s: 24, c: 'g', w: 800 })) +
      t(40, 520, 'goal states shown are illustrative: capture real ones from the infoview', { s: 12, c: 'd' }) });

  add({ s: 7, d: 45, ti: 'Tactics build a term; the kernel checks it', b: 'S7.6–S7.7',
    tech: 'Behind the goal panel, the proof term grows node by node in violet. Automation tools are pills that slot into the tree. The CBMC bit-blast mini-replay plays inside the bv_decide pill. The kernel walks the tree (node highlight stagger) and stamps Q.E.D.',
    mo: ['The proof term the tactics built, as a violet tree.', 'Automation: simp, omega, grind, bv_decide; each must produce a checkable term or certificate.', 'The kernel walks the term and stamps Q.E.D.', 'Trust tower: just the kernel and your model.'],
    vo: 'Behind the scenes, every tactic was building a proof term. Lean has powerful automation, too: simp, omega, grind, bv_decide, which bit-blasts to a SAT solver just like CBMC, but its answer comes with a certificate that Lean re-checks. Whatever the tools do, the result is a term, and a small kernel checks it, node by node. You don\'t have to trust the tactics, the automation, or the solver. Only the kernel.',
    why: 'Answers "so what does Lean actually trust?" and connects back to SAT from S3: the same engine appears inside Lean, but demoted from judge to witness.',
    svg: () => {
      const ns = [[170, 96, 'Nat.rec'], [70, 166, 'motive'], [170, 166, 'rfl'], [280, 166, 'λ k ih'], [280, 236, 'Eq.trans'], [210, 306, '…simp…'], [350, 306, '…ring…']];
      const es = [[0, 1], [0, 2], [0, 3], [3, 4], [4, 5], [4, 6]];
      return rail(RAIL[7], [3, 4]) +
        es.map(([a, b]) => line(ns[a][0], ns[a][1], ns[b][0], ns[b][1], 'v', { sw: 2 })).join('') +
        ns.map(([x, y, l]) => { const w = l.length * 8 + 24; return box(x - w / 2, y - 15, w, 30, 'v', { fill: '#1b1f27', fo: 1, rx: 15 }) + box(x - w / 2, y - 15, w, 30, 'v', { fo: 0.25, rx: 15, l, ls: 13, lm: 1 }); }).join('') +
        t(210, 360, 'the proof term the tactics built', { a: 'middle', s: 14, c: 'v' }) +
        frag(1, [['simp', 'rewriting'], ['omega', 'linear arithmetic'], ['grind', 'congruence + algebra'], ['bv_decide', 'SAT + checked certificate']].map(([l, n], i) => pill(440, 84 + i * 56, l, 'd', { s: 14, w: 110 }) + t(560, 105 + i * 56, n, { s: 13, c: 'd' })).join('') +
          t(440, 332, 'bit-blasts to SAT, like CBMC;\nLean re-checks the certificate', { s: 13, c: 'g' })) +
        frag(2, kern(820, 170, { k: 1.25 }) + stamp(850, 300, 'Q.E.D.', 'g', { s: 26 })) +
        frag(3, t(700, 404, 'Trust tower: the shortest of the four', { s: 13, c: 'd' }) + box(700, 418, 130, 36, 'd', { l: 'kernel', ls: 14 }) + box(840, 418, 140, 36, 'd', { l: 'your model', ls: 14 })) +
        t(40, 500, 'Trust only the small checker, not the tactics, the automation or a solver.', { s: 18, w: 700 });
    } });

  add({ s: 7, d: 40, ti: 'The invariant became a lemma · Meeting Point #3', b: 'S7.8–S7.9',
    tech: 'The Verus invariant card from F23 slides in from the left; the Lean lemma slides in beside it; an "=" pops between them. Then the nested freeze-frame assembles from the inside out: program, then theorem, then proof.',
    mo: ['Verus loop invariant beside Lean\'s tail recursion + lemma.', 'Freeze-frame #3: program inside theorem inside proof term.'],
    vo: 'So where did the loop invariant go? Write the loop as a tail-recursive function, and the invariant becomes a lemma: go of k and s equals s plus sumTo k. The invariant became a lemma, and the induction became a recursion. And that\'s where Lean lands. Code is already math, and proving is type-checking.',
    why: 'Ties the three families together at the level of loops, the hardest part of every example. The nested freeze-frame completes the set for S8.',
    svg: () => rail(RAIL[7]) +
      code(30, 84, ['a|while i < n', 'a|    invariant s == tri(i)', '    { i += 1; s += i; }'], { s: 13, title: 'Verus: loop invariant' }) +
      t(292, 136, '=', { a: 'middle', s: 36, w: 800, c: 'd' }) +
      code(318, 84, ['def go : Nat → Nat → Nat', '  | 0,     s => s', '  | k + 1, s => go k (s + (k + 1))', '', 'a|theorem go_spec (k s : Nat) :', 'a|    go k s = s + sumTo k'], { s: 13, title: 'Lean: tail recursion + lemma' }) +
      t(30, 286, 'The invariant became a lemma;\nthe induction became a recursion.', { s: 17, w: 600 }) +
      t(30, 364, 'Aside: Std.Do / mvcgen brings Hoare-style VC\ngeneration to Lean do-programs.', { s: 13, c: 'd' }) +
      frag(1, mp3(815, 250, 0.95) + t(815, 420, 'Code is already math.\nProving is type-checking.', { a: 'middle', s: 18, w: 700 })) });

  /* ============ S8 · Synthesis ============ */
  add({ s: 8, d: 35, ti: 'Four freeze-frames, side by side', b: 'S8.1',
    tech: 'One continuous camera pan (GSAP x tween on a wide group) across the four freeze-frames, then a pull-back to show all four at once. Each is the exact symbol used at the end of its section.',
    mo: ['CBMC / Kani: code → constraints.', 'Verus: code → obligations.', 'Creusot: code → functional program → obligations.', 'Lean: code is already math.'],
    vo: 'Let\'s line up where each tool landed. Model checkers: code becomes constraints, and a solver hunts for a bug. Verus: code becomes obligations, checked one function at a time. Creusot: code becomes a functional program, then obligations. And Lean: code is already math, and a proof is a term you can type-check.',
    why: 'The payoff of the Meeting Point motif: four pictures the audience has already seen, now readable as one spectrum without any new information.',
    svg: () => {
      const cols = [[125, 'CBMC · Kani', 'mc', 'code → constraints', mp1(140, 250, 0.68)], [375, 'Verus', 'dv', 'code → obligations', mp2(385, 250, 0.78)], [625, 'Creusot', 'dv', 'code → functional program\n→ obligations', mp2(615, 250, 0.64, { portfolio: 1 })], [875, 'Lean', 'pa', 'code is already math', mp3(875, 250, 0.72)]];
      return t(500, 60, 'Where the program and its properties meet', { a: 'middle', s: 26, w: 800 }) +
        cols.map(([x, h, c, cap, pic], i) => {
          const inner = box(x - 118, 96, 236, 300, c, { fo: 0.06 }) + t(x, 128, h, { a: 'middle', s: 18, w: 800, c }) + pic + t(x, 360, cap, { a: 'middle', s: 14, w: 600 });
          return i ? frag(i, inner) : inner;
        }).join('');
    } });

  add({ s: 8, d: 50, ti: 'The representation table', b: 'S8.2',
    tech: 'Build row by row (one fragment per row), each row\'s cells sliding in from their freeze-frame\'s column. In the final deck, consider an HTML table with auto-animate instead of SVG for crisper text.',
    mo: ['Column headers.', 'Program becomes…', 'Annotations become…', 'They meet as…', 'Loops', 'Engine', 'Human\'s job', '"Yes" means / "No" gives you'],
    vo: 'Here\'s the whole comparison in one table. What the program becomes. What the annotations become. How they meet. How loops are handled. What the engine is. What you have to do. And what a yes, or a no, actually tells you.',
    why: 'The reference slide people will pause on or screenshot. Building it row by row keeps it digestible in a video, where a static dense table would be skimmed.',
    svg: () => {
      const C = [30, 200, 470, 740];
      const head = [['', 'i'], ['CBMC · Kani', 'mc'], ['Verus · Creusot', 'dv'], ['Lean', 'pa']];
      const rows = [
        ['Program becomes', 'GOTO CFG → SSA → bits', 'VIR/AIR or Coma → formulas', 'Expr: a term in type theory'],
        ['Annotations become', 'ASSERT / ASSUME instructions', 'contracts, invariants → VCs', 'types (Props)'],
        ['They meet as', 'one formula: C ∧ ¬P', 'per-function obligations', 'term : type'],
        ['Loops', 'unrolled k times', 'cut open with invariants', 'recursion + induction'],
        ['Engine', 'SAT solver', 'SMT solver(s)', 'you + tactics; kernel checks'],
        ['Human’s job', 'harness + bounds', 'specs, invariants, hints', 'the proof'],
        ['“Yes” / “No”', 'no bug ≤ bound / a trace', 'all inputs* / failed goal', 'kernel-checked / open goal'],
      ];
      let s = head.map(([h, c], i) => t(C[i], 64, h, { s: 16, w: 800, c })).join('') + line(30, 78, 980, 78, 'd', { sw: 1.5 });
      rows.forEach((r, i) => {
        const y = 116 + i * 54;
        s += frag(i + 1, r.map((cell, j) => t(C[j], y, cell, { s: j ? 14.5 : 14, c: j ? 'i' : 'd', w: j ? 500 : 700 })).join('') + line(30, y + 22, 980, y + 22, 'k', { sw: 1 }));
      });
      return s + t(470, 520, '* modulo trusting the solver and the encoding', { s: 12, c: 'd' });
    } });

  add({ s: 8, d: 35, ti: 'The trap scoreboard', b: 'S8.3',
    tech: 'Each row\'s trap icon animates into its final state (open & distant / snapped shut / chained in amber / faded). Rows appear one per fragment.',
    mo: ['CBMC: verified up to 100; the trap sat beyond the horizon.', 'Kani: found it at n = 23 in u8.', 'Verus / Creusot: won\'t verify until you state n ≤ 92,681.', 'Lean: not in the Nat model; it returns via Aeneas.'],
    vo: 'Same bug, four different stories. CBMC verified everything up to a hundred, and the trap sat beyond the horizon. Kani, in a smaller world, found it instantly. Verus and Creusot refused to verify until we stated the limit. And in Lean\'s Nat model, the trap doesn\'t exist at all, unless we translate the real Rust. Each story is a fact about what that tool represents.',
    why: 'Pays off the running gag with a genuinely useful lesson: a verification result is only as meaningful as the representation behind it.',
    svg: () => {
      const rows = [
        ['CBMC', 'mc', trap(300, 0, { k: 0.6, op: 0.6 }), 'n ≤ 100 verified · the trap sat beyond the horizon', 'd'],
        ['Kani (u8)', 'mc', trap(300, 0, { k: 0.6, closed: 1 }), 'found it: n = 23, attempt to add with overflow', 'r'],
        ['Verus · Creusot', 'dv', trap(300, 0, { k: 0.6, closed: 1, c: 'a' }), 'won’t verify until you state n ≤ 92,681', 'a'],
        ['Lean (Nat)', 'pa', trap(300, 0, { k: 0.6, op: 0.18 }), 'not in the model · returns as an obligation via Aeneas', 'pa'],
      ];
      return t(500, 60, 'The trap scoreboard', { a: 'middle', s: 26, w: 800 }) +
        rows.map(([n, c, icon, txt, tc], i) => {
          const y = 120 + i * 88;
          const inner = box(40, y - 34, 920, 70, c, { fo: 0.06 }) + t(64, y + 7, n, { s: 19, w: 800, c }) + g(icon, { y }) + t(360, y + 7, txt, { s: 17, c: tc, w: 600 });
          return i ? frag(i, inner) : inner;
        }).join('') +
        t(500, 506, 'Same bug, four stories: each is a fact about what the tool represents.', { a: 'middle', s: 19, w: 700 });
    } });

  add({ s: 8, d: 55, ti: 'The dial, the blur, and when to reach for which', b: 'S8.4–S8.6',
    tech: 'The dial needle sweeps from left to right, pausing on each family icon. Crossing arrows draw between them. Heuristic cards rise from the bottom. This frame could split into two if the narration runs long.',
    mo: ['The dial: automation ↔ expressiveness and guarantee strength.', 'The lines are blurring: four crossings.', 'When to reach for which: three heuristic cards.'],
    vo: 'Put them on a dial. On one end, automation: push a button, get an answer. On the other, expressiveness and the strength of the guarantee, paid for with your effort. But the lines are blurring. Kani is gaining contracts. Verus and Creusot lemmas look more and more like Lean proofs. Lean is gaining serious automation. And Aeneas carries Rust into Lean. So: to find bugs fast in tricky, bounded code, reach for a model checker. To prove a Rust library correct for all inputs, a deductive verifier. For deep mathematical properties, a proof assistant.',
    why: 'Turns the comparison into a decision aid, and avoids a false "pick a winner" ending by showing the families converging.',
    svg: () => {
      const cx = 250, cy = 270, R = 170, pt = th => [cx + R * Math.cos(th * Math.PI / 180), cy - R * Math.sin(th * Math.PI / 180)];
      const arc = (a0, a1, c) => { const [x0, y0] = pt(a0), [x1, y1] = pt(a1); return `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${D.P[c]}" stroke-width="10" stroke-linecap="round"/>`; };
      const dot = (th, c) => { const [x, y] = pt(th); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" fill="#111318" stroke="${D.P[c]}" stroke-width="4"/>`; };
      return arc(180, 122, 'mc') + arc(118, 62, 'dv') + arc(58, 0, 'pa') + dot(160, 'mc') + dot(90, 'dv') + dot(20, 'pa') +
        t(128, 222, 'CBMC · Kani', { s: 14, c: 'mc', w: 700 }) + t(250, 140, 'Verus · Creusot', { a: 'middle', s: 14, c: 'dv', w: 700 }) + t(372, 222, 'Lean', { a: 'end', s: 14, c: 'pa', w: 700 }) +
        t(80, 300, 'Automation', { a: 'middle', s: 15, w: 700 }) + t(420, 300, 'Expressiveness\n+ guarantee', { a: 'middle', s: 15, w: 700 }) +
        t(250, 352, 'up-front effort grows left to right', { a: 'middle', s: 13, c: 'd' }) +
        frag(1, t(520, 86, 'The lines are blurring', { s: 19, w: 800 }) +
          [['Kani gains contracts', 'mc'], ['Verus / Creusot lemmas look like Lean proofs', 'dv'], ['Lean gains grind, bv_decide, mvcgen', 'pa'], ['Aeneas carries Rust into Lean', 'pa']].map(([l, c], i) => `<circle cx="528" cy="${120 + i * 36}" r="5" fill="${D.P[c]}"/>` + t(544, 125 + i * 36, l, { s: 15 })).join('')) +
        frag(2, [['Model checker', 'mc', ['Find bugs fast in tricky,', 'bounded code: parsers,', 'unsafe, bit tricks.']], ['Deductive verifier', 'dv', ['Prove a Rust library', 'correct for all inputs,', 'and keep it executable.']], ['Proof assistant', 'pa', ['Deep mathematical', 'properties, or reasoning', 'about semantics itself.']]]
          .map(([h, c, body], i) => card(25 + i * 325, 392, 300, 120, h, body, c, { sans: 1, bs: 14, lh: 20, bc: 'i' })).join(''));
    } });

  /* ============ S9 · Outro ============ */
  add({ s: 9, d: 30, ti: 'Three doors, open', b: 'S9',
    tech: 'Reuse the S0 door symbols; each opens (panel skews in) to reveal its Meeting Point mini inside. Final line fades up and holds for 3 s of silence before the end card.',
    mo: ['The three doors return, closed.', 'They swing open: each holds its Meeting Point.', 'Closing line.'],
    vo: 'Search for a counterexample. Discharge obligations. Construct a proof. Three ways to trust code, and now you know what\'s behind each door.',
    why: 'Bookends the cold open with the same image, now filled in. The three verbs are the shortest possible summary of the thesis.',
    svg: () => {
      const d = [[135, 'search for a\ncounterexample', 'mc', mp1(212, 208, 0.36)], [435, 'discharge\nobligations', 'dv', mp2(512, 208, 0.4)], [735, 'construct\na proof', 'pa', mp3(808, 208, 0.38)]];
      return fragOut(1, d.map(([x, l, c]) => door(x, 90, l, c)).join('')) +
        frag(1, d.map(([x, l, c, mini]) => door(x, 90, l, c, { open: 1, inner: mini })).join('')) +
        frag(2, t(500, 470, 'Three ways to trust code.', { a: 'middle', s: 30, w: 800 }));
    } });

  // timecodes
  let acc = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = acc; acc += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: acc };
})(typeof window !== 'undefined' ? window : globalThis);
