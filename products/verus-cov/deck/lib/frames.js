/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, check, cross, ring, rs, tty, panel, trust, sw, chip, z3, verdict, goal, col, n1 } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Verus and its solver', fam: 've' },
    { id: 'S2', name: 'Switches in the question', fam: 'sw' },
    { id: 'S3', name: 'Checking one goal', fam: 'ck' },
    { id: 'S4', name: 'From checks to statuses', fam: 'st' },
    { id: 'S5', name: 'Under the hood', fam: 'z' },
    { id: 'S6', name: 'More than coverage', fam: 'tr' },
    { id: 'S7', name: 'Using it', fam: 'us' },
    { id: 'S8', name: 'Where it stops', fam: 'lim' },
    { id: 'S9', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  // d defaults to an estimate from the narration: ~14.5 spoken characters a second, plus lead-in and pauses
  const add = f => {
    if (!f.d) {
      const words = f.vo.replace(/\{s\d+\}\s*/g, '').replace(/<gap [\d.]+>\s*/g, '');
      f.d = Math.round(words.length / 14.5 + 2.5 + 4 * (f.vo.match(/<gap /g) || []).length);
    }
    F.push(f);
  };
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const hd = (s, sub) => t(40, 50, s, { s: 24, w: 800 }) + (sub ? t(40 + s.length * 13.2 + 18, 50, sub, { s: 16, c: 'd' }) : '');
  const pause = (f, cue, cx = 500, cy = 470) => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }) + t(cx, cy, cue, { a: 'middle', s: 22, c: 'a', w: 700 }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx || 0}" fill="${col(c)}" fill-opacity="${fo}"${o.sw ? ` stroke="${col(o.sc || c)}" stroke-width="${o.sw}"` : ''}${o.dash ? ' stroke-dasharray="5 5"' : ''}/>`;
  const path = (d, c, o = {}) => `<path d="${d}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.2}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>`;
  const BG = '#111318';
  // centre y of line i of a code card drawn by rs(x, y, …, { s })
  const LY = (y, i, s = 14) => n1(y + 9 + i * s * 1.5 + s * 0.75);
  // a highlight bar behind line i of a code card (drawn over it, translucent)
  const hlb = (x, y, lines, i, c, s = 14) => rs(x, y, lines, { s, only: 'hl', hl: [i], hc: c });
  // a small status chip centred on line i of a code card
  const lchip = (x, y, i, k, o = {}) => chip(x, LY(y, i, o.cs || 14) - (o.h || 22) / 2, k, { h: o.h || 22, s: o.s || 12, l: o.l });

  /* ---------------- shared code and data ---------------- */
  const SQ = ['pub fn square(v: u32) -> (r: u32)', '    requires v < 10,', '    ensures r < 100,', '{', '    proof { lemma_square_bound(v); }', '    assert(v < 20);', '    v * v', '}'];
  const CU = ['pub fn count_up(n: u32) -> (r: u32)', '    ensures r == n,', '{', '    let mut i: u32 = 0;', '    while i < n', '        invariant i <= n, i >= 0,', '        decreases n - i,', '    {', '        i = i + 1;', '    }', '    i', '}'];
  // the seven switches in the query of square's postcondition, by source line (from the example run)
  const ELS = [['13', 'lemma ensures  v * v < 100'], ['19', 'requires  v < 10'], ['21', 'ensures  r < 100'], ['24', 'lemma_square_bound(v)'], ['26', 'assert(v < 20)'], ['27', 'v * v'], ['88', 'read_sensor ensures  r < 1000']];
  const CORE = [0, 3, 5];
  const RY = i => 132 + i * 44;
  const elRow = (i, on) => t(60, RY(i) + 5, 'L' + ELS[i][0], { s: 13, c: 'd', m: 1 }) + sw(122, RY(i), on) + t(156, RY(i) + 5, ELS[i][1], { s: 15, m: 1, c: on ? 'i' : 'd' });
  const coreBox = i => box(48, RY(i) - 18, 430, 36, 'sw', { fo: 0.08, rx: 8, sw: 1.5 });
  const sqGoal = () => goal(60, 92, 'l', { l: 'goal: square’s postcondition, r < 100', lc: 'i', ls: 16 });

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Green, but why?', b: '§1',
    tech: 'A Rust/Verus code card: square, with requires, ensures, a lemma call, an assert and v * v. Step 1: a terminal "verified, 0 errors" and a green stamp. Step 2: amber "?" beside the requires, the lemma call, the assert and v * v, "needed?". Step 3: two lines of caption.',
    mo: ['A small function, checked by Verus.', 'Verified.', 'Which lines did the proof need?', 'Green says it went through, not what it stood on.'],
    vo: "Here's a small Rust function, checked by Verus. It promises that if v is under ten, the result is under a hundred. {s1} Verus says it's verified. Green. {s2} But which of these lines did the proof actually need? The requires? The lemma call? The assert? {s3} A green check says the proof went through. It doesn't say what the proof leaned on, or whether some of these lines are doing nothing at all.",
    why: 'The question the whole video answers, on a function small enough to read at a glance.',
    svg: () => hd('Green, but why?') + rs(60, 90, SQ, { s: 16 }) +
      frag(1, tty(520, 90, 420, 84, ['$ verus src/lib.rs --crate-type=lib', [['verified, 0 errors', 'g']]], { title: 'terminal' }) + stamp(740, 250, 'VERIFIED', 'g', { s: 26 })) +
      frag(2, [1, 4, 5, 6].map(i => t(458, LY(90, i, 16) + 9, '?', { s: 26, c: 'a', w: 800 })).join('') + t(486, LY(90, 5, 16) + 6, 'needed?', { s: 16, c: 'a', w: 700 })) +
      frag(3, t(500, 400, 'A green check says the proof went through.', { a: 'middle', s: 24, w: 700 }) + t(500, 438, 'It doesn’t say what the proof stood on.', { a: 'middle', s: 21, c: 'a', w: 600 })) });

  add({ s: 0, ti: 'Proof coverage', b: '§1',
    tech: 'Left panel "Test coverage": six code bars, some lit green (ran), some grey. Step 1: right panel "Proof coverage": bars lit green (needed) and red (unused). Step 2: a terminal line "$ verus-cov src/lib.rs --crate-type=lib", "in place of verus, same arguments". Step 3: two status chips. Step 4: the extras line.',
    mo: ['Test coverage: which code did the tests run?', 'Proof coverage: which code did the proofs use?', 'Run verus-cov in place of verus.', 'Every element: needed by some proof, or not.', 'Plus vacuous proofs, the trusted base, totals.'],
    vo: "Test coverage asks which code your tests ran. {s1} This video is about a tool that asks the matching question for proofs: which code did the proofs use? It's called verus-cov, for Verus coverage. {s2} You run it in place of verus, with the same arguments. {s3} For every statement, and every requires, ensures, invariant and decreases clause, it reports whether some proof needed it, or whether every proof went through without it. {s4} Along the way it flags proofs that are vacuous, lists everything taken on trust, and adds it all up per function, module and crate. Let's see what it does, how it does it, and where it stops.",
    why: 'Names the idea by analogy with something every programmer knows, and names the tool.',
    svg: () => {
      const bars = (x, cs) => cs.map((c, i) => rect(x + 20 + (i % 2) * 24, 136 + i * 24, [300, 240, 330, 200, 280, 180][i], 12, c, c === 'd' ? 0.25 : 0.55, { rx: 4 })).join('');
      return hd('Proof coverage') +
        box(40, 80, 440, 230, 's', { fo: 0.04 }) + t(60, 114, 'Test coverage', { s: 20, w: 800 }) + bars(40, ['g', 'g', 'd', 'g', 'd', 'g']) + t(60, 292, 'which code did the tests {g|run}?', { s: 17 }) +
        frag(1, box(520, 80, 440, 230, 've', { fo: 0.05 }) + t(540, 114, 'Proof coverage', { s: 20, w: 800, c: 've' }) + bars(520, ['g', 'r', 'g', 'g', 'r', 'g']) + t(540, 292, 'which code did the proofs {g|use}?', { s: 17 })) +
        frag(2, tty(40, 335, 600, 58, ['$ verus-cov src/lib.rs --crate-type=lib']) + t(660, 371, 'in place of verus, same arguments', { s: 16, c: 'd' })) +
        frag(3, chip(40, 418, 'necessary', { l: 'needed by some proof', s: 14, h: 30 }) + chip(300, 418, 'unused', { l: 'every proof went through without it', s: 14, h: 30 })) +
        frag(4, t(40, 500, '+  vacuous proofs  ·  the trusted base  ·  totals per function, module and crate', { s: 17 }));
    } });

  /* ============ S1 · Verus and its solver ============ */
  add({ s: 1, ti: 'Verus asks Z3', b: '§2.1',
    tech: 'Code card (square, compressed) and a lilac goal marker "r < 100". Step 1: arrow to a teal panel "the question (SMT)": facts v < 10, v * v < 100 (the lemma), r == v * v; then "can the goal be false?" not (r < 100) in red. Step 2: arrow to the slate Z3 box. Step 3: two answer cards: green unsat "proved", red sat "the proof fails".',
    mo: ['One goal: r < 100.', 'Verus writes a question.', 'It asks the solver, Z3.', 'unsat: proved. sat: a counterexample.'],
    vo: "First, how Verus checks a proof. {s1} For each thing it has to prove, which we'll call a goal, it writes a question in the SMT language. Here are the facts you may assume: from the requires clauses, the code, and any lemmas called. Now, can the goal be false? {s2} It sends that question to an SMT solver, Z3. {s3} If Z3 answers unsat, there's no way for the goal to be false, and the goal is proved. If it answers sat, there's a counterexample, and the proof fails.",
    why: 'Just enough Verus and SMT to follow the rest: goals, facts, and the meaning of unsat.',
    svg: () => hd('Verus asks Z3') +
      rs(40, 100, ['fn square(v: u32) -> (r: u32)', '    requires v < 10,', '    ensures r < 100,', '{ … v * v }'], { s: 15 }) + goal(56, 244, 'l', { l: 'one goal: r < 100', lc: 'i', m: 1 }) +
      frag(1, arr(342, 160, 392, 160, 'd') + panel(400, 90, 330, ['facts you may assume:', '  v < 10', '  v * v < 100     (the lemma)', '  r == v * v', 'can the goal be false?', 'r|  not (r < 100)'], { title: 'the question (SMT)', s: 14, c: 've' })) +
      frag(2, arr(740, 172, 800, 172, 'd') + z3(810, 132)) +
      frag(3, box(120, 320, 360, 110, 'g', { fo: 0.07 }) + verdict(150, 362, 'unsat') + t(150, 398, 'no way for the goal to be false:', { s: 15 }) + t(150, 420, 'proved', { s: 16, c: 'g', w: 700 }) +
        box(520, 320, 360, 110, 'r', { fo: 0.06 }) + verdict(550, 362, 'sat') + t(550, 398, 'a counterexample exists:', { s: 15 }) + t(550, 420, 'the proof fails', { s: 16, c: 'r', w: 700 })) });

  add({ s: 1, ti: 'Goals, everywhere', b: '§2.1',
    tech: 'Three columns build: Spec (lilac goal markers: postcondition, assertion, loop invariant, callee precondition), Safety (amber: arithmetic overflow, division by zero, index bounds, termination), Unclassified (grey: anything else). Step 4: the square card with four goal markers beside its lines.',
    mo: ['One function, many goals.', 'Spec goals.', 'Safety goals.', 'Unclassified: anything else.', 'Square has four goals.'],
    vo: "One function can have many goals. {s1} Some are about the specification: postconditions, assertions, loop invariants, and the precondition of every function you call. {s2} Others are about safety: no arithmetic overflow, no division by zero, no index out of bounds, and every loop terminates. {s3} Anything that fits neither list is unclassified. {s4} Even this little function has four goals: its postcondition, the assert, the lemma's precondition, and the multiplication, which mustn't overflow. Spec and safety are counted separately, as we'll see.",
    why: 'Goals come in categories, and the tool keeps the categories apart.',
    svg: () => {
      const colm = (x, title, c, items, f) => frag(f, box(x, 80, 295, 190, c, { fo: 0.06 }) + t(x + 20, 110, title, { s: 20, w: 800, c }) +
        items.map((n, i) => goal(x + 30, 142 + i * 32, c, { l: n, lc: 'i', ls: 15 })).join(''));
      return hd('Goals, everywhere') +
        colm(40, 'Spec', 'l', ['postcondition', 'assertion', 'loop invariant', 'callee precondition'], 1) +
        colm(353, 'Safety', 'a', ['arithmetic overflow', 'division by zero', 'index bounds', 'termination'], 2) +
        frag(3, box(666, 80, 295, 190, 'd', { fo: 0.06 }) + t(686, 110, 'Unclassified', { s: 20, w: 800, c: 'd' }) + goal(696, 142, 'd', { l: 'anything else', lc: 'i', ls: 15 }) + t(686, 190, 'type invariants, atomic', { s: 14, c: 'd' }) + t(686, 210, 'updates, …', { s: 14, c: 'd' })) +
        frag(4, rs(40, 300, SQ, { s: 14 }) +
          goal(400, LY(300, 2), 'l', { l: 'postcondition   r < 100', lc: 'i', m: 1, r: 8 }) + goal(400, LY(300, 4), 'l', { l: 'callee precondition   v < 10', lc: 'i', m: 1, r: 8 }) +
          goal(400, LY(300, 5), 'l', { l: 'assertion   v < 20', lc: 'i', m: 1, r: 8 }) + goal(400, LY(300, 6), 'a', { l: 'overflow   v * v fits in a u32', lc: 'i', m: 1, r: 8 }));
    } });

  add({ s: 1, ti: 'Elements', b: '§2.1',
    tech: 'The count_up card. Step 1: exec statements highlighted steel blue (let, i = i + 1, i), "exec statements". Step 2: "proof statements" with a mini card assert / lemma call. Step 3: clauses highlighted gold (ensures, invariant, decreases), four pills requires · ensures · invariant · decreases. Step 4: a green question bar.',
    mo: ['The other side: elements.', 'Exec statements.', 'Proof statements.', 'Clauses: requires, ensures, invariant, decreases.', 'Did the proof of any goal need it?'],
    vo: "On the other side are the things that might or might not be used. The tool calls them elements, and there are six kinds. {s1} Ordinary statements: the exec code. {s2} Proof statements, like asserts and lemma calls. {s3} And clauses: requires, ensures, loop invariants and decreases. {s4} For each element, the question is simple to state: did the proof of any goal need it?",
    why: 'Defines the unit the tool reports on.',
    svg: () => hd('Elements', 'six kinds') + rs(40, 85, CU) +
      frag(1, [3, 8, 10].map(i => hlb(40, 85, CU, i, 'kw')).join('') + t(420, 112, 'exec statements', { s: 19, w: 700, c: 'kw' }) + cap(420, 136, 'the ordinary code')) +
      frag(2, t(420, 186, 'proof statements', { s: 19, w: 700, c: 've' }) + rs(420, 200, ['assert(v < 20);', 'lemma_square_bound(v);'], { s: 13 })) +
      frag(3, [1, 5, 6].map(i => hlb(40, 85, CU, i, 'sw')).join('') + t(420, 300, 'clauses', { s: 19, w: 700, c: 'sw' }) +
        pill(420, 316, 'requires', 'sw', { m: 1 }) + pill(520, 316, 'ensures', 'sw', { m: 1 }) + pill(612, 316, 'invariant', 'sw', { m: 1 }) + pill(724, 316, 'decreases', 'sw', { m: 1 })) +
      frag(4, box(40, 395, 920, 90, 'g', { fo: 0.07 }) + t(500, 436, 'For each element: did the proof of any goal need it?', { a: 'middle', s: 22, w: 700 }) + t(500, 465, 'six kinds of element · every goal asked', { a: 'middle', s: 15, c: 'd' })) });

  /* ============ S2 · Switches in the question ============ */
  add({ s: 2, ti: 'A switch on every element', b: '§3.2',
    tech: 'The square card; the assert struck in red, note "Delete a line, rerun Verus, repeat?" "slow · and the code may stop compiling" (fades at step 1). Step 1: a gold switch beside four lines. Step 2: "h ⟶ (=> L h)" large, L in gold. Step 3: switch on, "(=> true h) is just h". Step 4: switch off, "(=> false h) says nothing"; a gold line along the bottom.',
    mo: ['Delete each line and rerun? Slow.', 'Instead: a switch on every element.', 'Each fact h becomes (=> L h).', 'On: the same question as before.', 'Off: as if the line were deleted.'],
    vo: "The obvious way to find out is to delete each line, one at a time, and run Verus again. That's slow, and deleting code can stop it compiling. {s1} So instead, the tool puts a switch on every element, inside the question sent to Z3. {s2} Each element gets a true-or-false label, L. Every fact h that the element contributes becomes: if L, then h. {s3} With the switch on, the fact holds, and the question is the same as before. {s4} Switch it off, and the fact is gone, just as if you'd deleted that line. And flipping a switch costs almost nothing: no recompiling, no new Verus run.",
    why: 'The central trick, in one picture: a guarded fact is a deletable fact.',
    svg: () => hd('A switch on every element') + rs(40, 90, SQ, { s: 15 }) +
      fragOut(1, line(60, LY(90, 5, 15), 222, LY(90, 5, 15), 'r', { sw: 3 }) + t(40, 330, 'Delete a line, rerun Verus, repeat?', { s: 18, w: 700 }) + t(40, 356, 'slow · and the code may stop compiling', { s: 15, c: 'r' })) +
      frag(1, [1, 4, 5, 6].map(i => sw(422, LY(90, i, 15), true)).join('')) +
      frag(2, t(520, 120, 'every fact h from an element becomes', { s: 16, c: 'd' }) + t(520, 172, 'h', { s: 30, m: 1, w: 700 }) + arr(552, 162, 612, 162, 'd') +
        t(628, 172, '(=> L h)', { s: 30, m: 1, w: 700, c: 'sw' }) + cap(520, 208, 'L: the element’s switch, a true-or-false label')) +
      frag(3, sw(540, 268, true, { k: 1.3 }) + t(580, 275, '(=> true h)   is just  h', { s: 19, m: 1 }) + cap(580, 300, 'switch on: the same question as before')) +
      frag(4, sw(540, 348, false, { k: 1.3 }) + t(580, 355, '(=> false h)  says nothing', { s: 19, m: 1 }) + cap(580, 380, 'switch off: as if the line were deleted') +
        box(40, 430, 920, 56, 'sw', { fo: 0.07 }) + t(500, 465, 'No recompiling. No new Verus run. Just a different question.', { a: 'middle', s: 20, c: 'sw', w: 700 })) });

  add({ s: 2, ti: 'Patching Verus', b: '§3.2',
    tech: 'Left: a teal Verus box "+ patch · ~1,670 lines", "off unless VERUS_COV_DIR is set". Step 1: three rows sorting the query\'s facts: Prelude (grey, "always on, no switch"), Control flow (slate), Hypothesis (gold, a switch and (=> L h)). Step 2: a dashed red row Uncertain, "unattributed ?". Step 3: a shared fact (=> (and L1 L2) h) with one switch on, one off; assume(false) becomes (not L). Step 4: arrow down to a file card: elements.json, queries-1.json, queries-2.json …',
    mo: ['A patch to Verus, off by default.', 'Every fact sorted: prelude, control flow, hypothesis.', 'Uncertain: belongs to no element.', 'Shared facts: either switch removes them.', 'Written out beside the run.'],
    vo: "Getting those switches in takes a patch to Verus itself, about 1,670 added lines. It does nothing unless an environment variable is set. {s1} When it's on, every fact in the query gets sorted. Prelude: Verus's own background, like library axioms. That's always on, with no switch. Control flow. And hypotheses: the facts that come from your elements. Those get switches. {s2} Then there's uncertain: facts the patch can't pin to any element. Remember that one; it matters later. {s3} A fact that two elements both contribute is guarded by both switches, so turning off either one removes it. {s4} The patched Verus writes all of this out beside its normal run: the elements, and every query with its goals.",
    why: 'Shows where the switches come from, and plants the "unattributed" idea used later.',
    svg: () => {
      const row = (y, name, c, desc, extra, o = {}) => box(300, y, 660, 46, c, { fo: 0.07, dash: o.dash }) + t(318, y + 29, name, { s: 17, w: 700, c }) + t(468, y + 29, desc, { s: 15 }) + extra;
      return hd('Patching Verus') +
        box(40, 90, 220, 90, 've', { fo: 0.12 }) + t(150, 128, 'Verus', { a: 'middle', s: 24, w: 800, c: 've' }) + t(150, 158, '+ patch · ~1,670 lines', { a: 'middle', s: 14 }) +
        cap(150, 208, 'off unless', { a: 'middle' }) + t(150, 229, 'VERUS_COV_DIR', { a: 'middle', s: 13, m: 1, c: 'sw' }) + cap(150, 249, 'is set', { a: 'middle' }) +
        frag(1, row(90, 'Prelude', 'd', 'Verus’s background facts', t(760, 119, 'always on, no switch', { s: 14, c: 'd' })) +
          row(146, 'Control flow', 's', 'the shape of the code', '') +
          row(202, 'Hypothesis', 'sw', 'facts from your elements', sw(780, 225, true) + t(808, 231, '(=> L h)', { s: 15, m: 1, c: 'sw' }))) +
        frag(2, row(258, 'Uncertain', 'r', 'can’t be pinned to an element', t(780, 287, 'unattributed ?', { s: 15, c: 'r', w: 700 }), { dash: 1 })) +
        frag(3, box(300, 330, 660, 112, 'sw', { fo: 0.05 }) + t(318, 356, 'one fact, two owners:', { s: 15, c: 'd' }) + t(318, 388, '(=> (and L1 L2) h)', { s: 18, m: 1, c: 'sw' }) +
          sw(580, 382, true) + sw(626, 382, false) + t(660, 388, 'either off removes it', { s: 15 }) + t(318, 426, 'assume(false)  becomes  (not L)', { s: 15, m: 1, c: 'd' })) +
        frag(4, arr(150, 262, 150, 300, 'd') + box(40, 305, 220, 150, 's', { fo: 0.06 }) + t(56, 330, 'written beside the run', { s: 13, c: 'd' }) +
          t(56, 360, 'elements.json', { m: 1, s: 14 }) + t(56, 385, 'queries-1.json', { m: 1, s: 14 }) + t(56, 410, 'queries-2.json …', { m: 1, s: 14 }) + t(56, 440, 'elements, queries, goals', { s: 12, c: 'd' }));
    } });

  add({ s: 2, ti: 'Back to the source', b: '§3.3',
    tech: 'Left: a teal "inside Verus" box with four element dots a–d. Right: the square card. Step 1: arrows from a, b, c to the requires, the lemma call and v * v, those lines lit gold; captions "same parser as Verus", "innermost piece of source that contains it", "from a macro: the outermost call". Step 2: d\'s arrow ends at a red "?"; a red-edged card: a switch locked on, "switch replaced by true", "its facts stay, but belong to no one: unattributed".',
    mo: ['Elements live inside Verus.', 'Each matched to the innermost source that contains it.', 'No match: the switch is welded on.'],
    vo: "Those elements come from inside Verus, so the tool has to find each one in your source. {s1} It parses the crate itself, with the same parser Verus uses, and matches each element to the innermost piece of source that contains it. For code from a macro, it uses the outermost macro call. {s2} If an element can't be matched, its switch is welded on: replaced by true. Its facts stay in the query, but they belong to no one. They're unattributed.",
    why: 'Mapping is where attribution can fail; that failure feeds the safety rule later.',
    svg: () => {
      const ny = i => 170 + i * 55;
      return hd('Back to the source') + box(40, 100, 260, 270, 've', { fo: 0.06 }) + t(60, 128, 'inside Verus', { s: 16, w: 700, c: 've' }) +
        [0, 1, 2, 3].map(i => `<circle cx="90" cy="${ny(i)}" r="8" fill="${col('ve')}"/>` + t(108, ny(i) + 5, 'element ' + 'abcd'[i], { s: 14, m: 1 })).join('') +
        rs(470, 100, SQ, { s: 15 }) +
        frag(1, [[0, 1], [1, 4], [2, 6]].map(([i, l]) => arr(232, ny(i), 462, LY(100, l, 15), 'sw', { sw: 2 }) + hlb(470, 100, SQ, l, 'sw', 15)).join('') +
          t(470, 334, 'same parser as Verus', { s: 15 }) + t(470, 358, 'the innermost piece of source that contains it', { s: 15 }) + t(470, 382, 'from a macro: the outermost call', { s: 15, c: 'd' })) +
        frag(2, arr(232, ny(3), 400, ny(3), 'r', { sw: 2, dash: 1 }) + t(414, ny(3) + 9, '?', { s: 26, c: 'r', w: 800 }) +
          box(40, 410, 560, 96, 'r', { fo: 0.06 }) + sw(80, 444, true) + trust(112, 444, { c: 'sw' }) + t(130, 450, 'switch replaced by  true', { s: 17, m: 1 }) +
          t(60, 486, 'its facts stay, but belong to no one: unattributed', { s: 15, c: 'r' }));
    } });

  add({ s: 2, ti: 'The run, end to end', b: '§3.1',
    tech: 'Seven numbered stage boxes in a serpentine: 1 Split options, 2 Preflight (pinned Verus · Z3 4.16.0), 3 Run Verus (once, switches in), 4 Read and map; then right-to-left 5 Trust, 6 Check each goal (gold, in Z3, in parallel), 7 Finish (vacuity · totals · report). Step 2 adds a red note under 3: "a goal fails? rerun Verus without switches; that run decides".',
    mo: ['One run, seven stages.', 'Split the options; check the setup.', 'Run Verus once, with switches.', 'Read the queries, map to source, find what’s trusted.', 'Re-check every goal in Z3; then vacuity, totals, report.'],
    vo: "Here's the whole run. {s1} It separates its own options, which all start with verus-cov, from the ones meant for Verus. Then it checks the setup: Verus must be one of two pinned, patched versions, and Z3 must be version four point sixteen. {s2} It runs Verus once, with the switches in. If any goal fails, it runs Verus again without them, and that clean run decides whether the crate verifies. {s3} Then it reads the queries, maps elements to source, and works out what's trusted. {s4} Then the real work: each goal is re-checked in Z3, many in parallel. Finally the vacuity checks, the totals, and the report.",
    why: 'The map of the run, so each later frame has a place to sit.',
    svg: () => {
      const B = (x, y, n, title, sub, c = 's') => box(x, y, 200, 78, c, { fo: 0.1 }) + t(x + 14, y + 30, `${n}  ${title}`, { s: 17, w: 700, c: c === 's' ? 'i' : c }) + t(x + 14, y + 56, sub, { s: 13, c: 'd' });
      return hd('The run, end to end') +
        frag(1, B(40, 90, 1, 'Split options', 'its own vs Verus’s') + arr(242, 129, 278, 129) + B(280, 90, 2, 'Preflight', 'pinned Verus · Z3 4.16.0')) +
        frag(2, arr(482, 129, 518, 129) + B(520, 90, 3, 'Run Verus', 'once, switches in', 've') +
          t(520, 196, 'a goal fails?', { s: 13, c: 'r', w: 700 }) + t(520, 215, 'rerun without switches;', { s: 13, c: 'd' }) + t(520, 233, 'that clean run decides', { s: 13, c: 'd' })) +
        frag(3, arr(722, 129, 758, 129) + B(760, 90, 4, 'Read and map', 'queries → source') + arr(860, 170, 860, 298) + B(760, 300, 5, 'Trust', 'what’s taken on faith')) +
        frag(4, arr(758, 339, 722, 339) + B(520, 300, 6, 'Check each goal', 'in Z3, in parallel', 'sw') + arr(518, 339, 482, 339) + B(280, 300, 7, 'Finish', 'vacuity · totals · report') +
          t(500, 450, 'the real work is stage 6: every goal, checked again', { a: 'middle', s: 17, c: 'sw', w: 600 }));
    } });

  /* ============ S3 · Checking one goal ============ */
  add({ s: 3, ti: 'Check 1: everything on', b: '§3.5',
    tech: 'Lilac goal marker "square’s postcondition, r < 100". Seven rows, each a source line number, a lit switch and the element (lemma ensures, requires, ensures, lemma call, assert, v * v, read_sensor ensures). Step 1: arrow "all on" to Z3; green ✓ unsat; gold boxes round rows L13, L24, L27, "core: 3 of 7". Step 2: limit card "twice what Verus allows" max(2L, L + 100,000). Step 3: blue bar: not unsat → every element assumed necessary (instrumentation divergence).',
    mo: ['One goal; seven switches in its query.', 'All on, and give me the core: unsat, core of 3.', 'Limit: twice what Verus allows.', 'Not unsat? Everything assumed necessary.'],
    vo: "Let's follow one goal: square's postcondition, r under a hundred. Seven switches show up in its query. {s1} The first check turns every switch on, and also asks Z3 for an unsat core: the set of switches its proof actually leaned on. Here it says unsat, proved, with a core of three: the lemma's promise, the lemma call, and the multiplication. {s2} This check gets a resource limit of twice what Verus itself allows. {s3} If even this check doesn't come back unsat, something differs from the real run, and every element in the goal is marked assumed necessary. The tool never guesses in the direction of unused.",
    why: 'The first of three checks, on real data from a real run.',
    svg: () => hd('Check 1: everything on') + sqGoal() + ELS.map((_, i) => elRow(i, true)).join('') +
      frag(1, arr(496, 262, 590, 262, 'sw') + t(504, 250, 'all on', { s: 14, c: 'sw' }) + z3(600, 222) + t(660, 324, 'and give me the core', { a: 'middle', s: 14, c: 'd' }) +
        verdict(745, 268, 'unsat') + CORE.map(coreBox).join('') + t(745, 304, 'core: 3 of 7', { s: 16, c: 'sw', w: 700 })) +
      frag(2, box(580, 356, 380, 72, 's', { fo: 0.06 }) + t(596, 384, 'limit: twice what Verus allows', { s: 15 }) + t(596, 410, 'max(2L, L + 100,000)', { s: 15, m: 1, c: 'd' })) +
      frag(3, box(40, 450, 920, 60, 'pa', { fo: 0.07 }) + t(60, 486, 'not unsat?', { s: 16, w: 700, c: 'pa' }) + t(168, 486, 'every element in the goal:', { s: 16 }) +
        chip(380, 467, 'assumed') + t(552, 486, 'instrumentation divergence', { s: 15, c: 'd', m: 1 })) });

  add({ s: 3, ti: 'Check 2: only the core', b: '§3.5',
    tech: 'The seven rows, core boxed. Step 1: the four non-core switches flip off (rows dim); arrow "only the core" to Z3. Step 2: green ✓ unsat; red "unused" chips beside L19, L21, L26, L88; "evidence: this check" in green. Step 3: limit card "3 × the first check’s cost".',
    mo: ['Z3’s core is only a hint.', 'Only the core switches on.', 'Still unsat: the other four are unused.', 'From here on, a tighter limit.'],
    vo: "Z3's core is only a hint, so the second check confirms it. {s1} Only the three core switches stay on. Everything else is off. {s2} Still unsat. So the other four elements weren't needed for this goal. They're marked unused, and the report points at this very check as the evidence. {s3} This check, and all the later ones, get a tighter limit: three times what the first check actually cost.",
    why: 'Where every “unused” comes from: a confirming unsat check.',
    svg: () => {
      const off = [1, 2, 4, 6];
      return hd('Check 2: only the core') + sqGoal() + ELS.map((_, i) => elRow(i, true)).join('') + CORE.map(coreBox).join('') +
        frag(1, off.map(i => rect(50, RY(i) - 18, 426, 36, BG, 1) + elRow(i, false)).join('') + arr(496, 262, 590, 262, 'sw') + t(500, 250, 'only the core', { s: 14, c: 'sw' }) + z3(600, 222)) +
        frag(2, verdict(745, 268, 'unsat') + off.map(i => chip(484, RY(i) - 12, 'unused', { h: 24, s: 12 })).join('') + t(600, 340, 'evidence: this check', { s: 16, c: 'g', w: 700 })) +
        frag(3, box(580, 396, 380, 72, 's', { fo: 0.06 }) + t(596, 424, 'from here on, a tighter limit:', { s: 15 }) + t(596, 450, '3 × the first check’s cost', { s: 15, m: 1, c: 'd' }));
    } });

  add({ s: 3, ti: 'Check 3: one at a time', b: '§3.5',
    tech: 'A trial table: columns L13 lemma ensures, L24 lemma call, L27 v * v, Z3, status. Steps 1–3: one row each, one switch off, red ✗ incomplete, a green "necessary" chip for that line. Step 4: slate rule card: still proves (unsat) → stays off → redundant; fails (sat, incomplete) → back on → necessary; can’t tell (limit, unknown, error) → back on → assumed necessary; side note "a switch left off stays off for every later check".',
    mo: ['Shrinking: each core switch in turn, in source order.', 'L13 off: fails. Necessary.', 'L24 off: fails. Necessary.', 'L27 off: fails. Necessary.', 'The rule: redundant, necessary, or assumed.'],
    vo: "Now the core itself. The third pass, shrinking, tries each core switch in turn, in source order. {s1} The lemma's promise off: Z3 can't finish the proof. So it goes back on, and it's necessary. {s2} The lemma call off: same. Necessary. {s3} The multiplication off: same again. All three are necessary for this goal. {s4} In general: if the goal still proves with a switch off, it stays off, and the element is redundant. It was in the core, but it wasn't needed. If the proof fails, the switch goes back on: necessary. And if Z3 runs out of resources or can't decide, the element is assumed necessary.",
    why: 'The pass that separates necessary from redundant.',
    svg: () => {
      const cx = [200, 340, 480], ry = k => 160 + k * 52;
      const head = ['L13 lemma ensures', 'L24 lemma call', 'L27 v * v'].map((h, j) => t(cx[j], 112, h, { a: 'middle', s: 13, m: 1, c: 'd' })).join('') +
        t(600, 112, 'Z3', { a: 'middle', s: 13, c: 'd' }) + t(770, 112, 'status', { a: 'middle', s: 13, c: 'd' }) + line(40, 124, 960, 124, 'k', { sw: 1.5 });
      const trial = k => t(50, ry(k) + 5, `try ${k + 1}`, { s: 14, c: 'd' }) + cx.map((x, j) => sw(x, ry(k), j !== k)).join('') +
        verdict(578, ry(k) + 7, 'incomplete', { ls: 13 }) + chip(716, ry(k) - 13, 'necessary') + t(818, ry(k) + 5, 'for ' + ['L13', 'L24', 'L27'][k], { s: 13, c: 'd', m: 1 });
      return hd('Check 3: one at a time', 'shrinking') + head + cap(40, 88, 'core: L13, L24, L27, in source order') +
        frag(1, trial(0)) + frag(2, trial(1)) + frag(3, trial(2)) +
        frag(4, box(40, 318, 920, 196, 's', { fo: 0.05 }) + t(60, 348, 'For each core switch in turn:', { s: 16, w: 700 }) +
          t(60, 388, 'still proves (unsat)', { s: 15 }) + t(350, 388, '→ stays off', { s: 15, c: 'd' }) + chip(470, 370, 'redundant') +
          t(60, 432, 'fails (sat, incomplete)', { s: 15 }) + t(350, 432, '→ back on', { s: 15, c: 'd' }) + chip(470, 414, 'necessary') +
          t(60, 476, 'can’t tell (limit, unknown, error)', { s: 15 }) + t(350, 476, '→ back on', { s: 15, c: 'd' }) + chip(470, 458, 'assumed') +
          t(680, 388, 'a switch left off', { s: 14, c: 'd' }) + t(680, 408, 'stays off for every', { s: 14, c: 'd' }) + t(680, 428, 'later check', { s: 14, c: 'd' }));
    } });

  add({ s: 3, ti: 'Your turn: order matters', b: '§3.5, §4.1',
    tech: 'Top: a code card lemma_a(x); lemma_b(x); "core: A, B", "either one alone proves the goal". Step 1: left table "order: A, then B": A off · B on ✓ unsat → A redundant; A off · B off ✗ → B necessary. Step 2: pause ring and cue "What if B came first?". Step 3: right table "order: B, then A": B redundant, A necessary; a green box: one pass, fixed order; “necessary” means needed given what was already removed. ' + PAUSE,
    mo: ['Two lemmas; either one is enough.', 'A first: A redundant, B necessary.', 'What if B came first?', 'Flipped: B redundant, A necessary.'],
    vo: "Here's one to try. A goal's core holds two lemma calls, A and B, and either one alone is enough. {s1} Shrinking tries A first. With A off, B still carries the proof, so A stays off: redundant. Then B off, with A already gone: the proof fails, so B is necessary. {s2} Now suppose B came first in the source. What would the two statuses be? <gap 4> {s3} Flipped. B is redundant, and A is necessary. Each removal is kept for the checks after it, so necessary means needed given what was already taken away, not irreplaceable. It's one pass in a fixed order, at most one check per core switch, not a search for the smallest set.",
    why: 'Pause beat: the viewer discovers that “necessary” depends on order.',
    svg: () => {
      const tab = (x, title, c, rows) => t(x, 190, title, { s: 16, w: 700, c }) + rows.map(([st, res, k, l], i) => {
        const y = 232 + i * 50;
        return t(x, y + 5, st, { m: 1, s: 15 }) + verdict(x + 170, y + 6, res, { l: res === 'unsat' ? 'unsat' : 'fails' }) + chip(x + 260, y - 13, k, { l });
      }).join('');
      return hd('Your turn: order matters') +
        rs(40, 76, ['lemma_a(x);   // enough on its own', 'lemma_b(x);   // so is this'], { s: 15 }) +
        t(420, 102, 'core: A, B', { s: 17, c: 'sw', w: 700 }) + t(420, 128, 'either one alone proves the goal', { s: 15, c: 'd' }) +
        frag(1, tab(40, 'order: A, then B', 'i', [['A off · B on', 'unsat', 'redundant', 'A redundant'], ['A off · B off', 'sat', 'necessary', 'B necessary']])) +
        pause(2, 'What if B came first?', 500, 370) +
        frag(3, tab(520, 'order: B, then A', 'g', [['B off · A on', 'unsat', 'redundant', 'B redundant'], ['B off · A off', 'sat', 'necessary', 'A necessary']]) +
          box(40, 410, 920, 92, 'g', { fo: 0.06 }) + t(60, 444, 'One pass, in a fixed order: each removal is kept for the checks after it.', { s: 16 }) +
          t(60, 476, '“Necessary” means needed given what was already removed, not irreplaceable.', { s: 16, c: 'g', w: 600 }));
    } });

  add({ s: 3, ti: 'When the core won’t confirm', b: '§3.5',
    tech: 'Top: red ✗ "core only: not proved". Step 1: sixteen lit switches in a row, two boxed gold "core" (unconfirmed). Step 2: brackets under the row, groups of 1 ✓, 2 ✓, 4 ✓, then 7 ✗ "halve"; the first seven non-core switches turn off; captions on doubling/halving and about log₂ n checks. Step 3: a two-segment timeline, green "round 1: confirmed goals", gold "round 2: fallback goals".',
    mo: ['Check 2 failed: Z3’s core was wrong.', 'Start again from every switch on.', 'Outside the core first, in doubling groups.', 'These goals wait for round 2.'],
    vo: "Sometimes the second check fails: Z3's core was wrong, and the goal doesn't prove on the core alone. {s1} Then a fallback pass starts again from every switch on. {s2} It tries the switches outside Z3's core first, in groups: one, then two, then four, doubling after each success and halving after a failure. When most of them really are unneeded, that clears n switches in about log n checks. {s3} These goals wait for a second round, so they can't eat the time that the confirmed goals need.",
    why: 'The recovery path, and why it is scheduled last.',
    svg: () => {
      const X = i => 80 + i * 54, coreI = [5, 12], offI = [0, 1, 2, 3, 4, 6, 7];
      const brk = (a, b, lbl, c) => path(`M${X(a) - 20} 246 V254 H${X(b) + 20} V246`, c, { sw: 2 }) + t((X(a) + X(b)) / 2, 278, lbl, { a: 'middle', s: 15, c, w: 700 });
      return hd('When the core won’t confirm', 'the fallback pass') +
        verdict(56, 100, 'sat', { l: 'core only: not proved' }) +
        frag(1, cap(40, 168, 'start: every switch on', { c: 'i' }) + Array.from({ length: 16 }, (_, i) => sw(X(i), 220, true)).join('') +
          coreI.map(i => box(X(i) - 24, 204, 48, 32, 'sw', { fo: 0.1, rx: 8, sw: 1.5 }) + t(X(i), 196, 'core', { a: 'middle', s: 12, c: 'sw' })).join('')) +
        frag(2, offI.map(i => rect(X(i) - 20, 208, 40, 24, BG, 1) + sw(X(i), 220, false)).join('') +
          brk(0, 0, '1 ✓', 'g') + brk(1, 2, '2 ✓', 'g') + brk(3, 7, '4 ✓', 'g') + brk(8, 15, '7 ✗ → halve', 'r') +
          t(40, 330, 'outside the core first, in groups: double after a success, halve after a failure', { s: 16 }) +
          t(40, 356, 'about log₂ n checks to clear n unneeded switches', { s: 15, c: 'd' })) +
        frag(3, rect(40, 410, 560, 36, 'g', 0.2, { rx: 6 }) + t(56, 434, 'round 1: confirmed goals', { s: 15, w: 600 }) +
          rect(608, 410, 352, 36, 'sw', 0.2, { rx: 6 }) + t(624, 434, 'round 2: fallback goals', { s: 15, w: 600 }) +
          cap(40, 482, 'so they can’t eat the time the confirmed goals need', { c: 'i' }));
    } });

  add({ s: 3, ti: 'Limits, budgets, the same answer twice', b: '§3.7, §2.6',
    tech: 'Three columns. Left: "Resource units, not seconds": a counter rlimit-count, "deterministic", "so no solver timeouts, no solver threads". Step 1: middle "The time budget": "10 × the Verus run · max 30 min", a gold bar filling, "busy time of shrinking checks". Step 2: the bar\'s end turns red, "out of time: running checks stopped", untried switches → blue chip, budget exhausted. Step 3: right, green "Same answer twice": same inputs + same seed → same statuses, however many jobs; amber "unless the budget runs out".',
    mo: ['Limits in resource units: deterministic.', 'A time budget for the run.', 'Out of time: assumed necessary.', 'Same inputs, same seed, same statuses.'],
    vo: "Every limit is counted in Z3's own resource units, not seconds. That count is deterministic, so the tool never uses Z3's timeouts or threads, which would make it wobble. {s1} On top of that there's a time budget for the whole run: by default ten times as long as Verus took, capped at thirty minutes. {s2} When it runs out, checks still running are stopped, and any switch not yet tried is assumed necessary, with the reason budget exhausted. {s3} So with the same inputs and the same seed, you get the same statuses, however many jobs run in parallel. Unless the budget runs out.",
    why: 'Why the results are reproducible, and the one way they are not.',
    svg: () => hd('Limits, budgets, the same answer twice') +
      box(40, 85, 285, 350, 's', { fo: 0.05 }) + t(58, 116, 'Resource units, not seconds', { s: 16, w: 700 }) + box(70, 140, 225, 60, 's', { fo: 0.14 }) +
      t(182, 178, 'rlimit-count', { a: 'middle', m: 1, s: 18 }) + t(58, 240, 'deterministic', { s: 17, c: 'g', w: 700 }) +
      t(58, 276, 'so no solver timeouts,', { s: 14, c: 'd' }) + t(58, 296, 'no solver threads', { s: 14, c: 'd' }) + t(58, 340, 'every limit is counted in it', { s: 14, c: 'd' }) +
      frag(1, box(357, 85, 285, 350, 's', { fo: 0.05 }) + t(375, 116, 'The time budget', { s: 16, w: 700 }) + t(375, 142, '10 × the Verus run · max 30 min', { s: 14, c: 'd' }) +
        rect(375, 165, 250, 24, '#262b34', 1, { rx: 4 }) + rect(375, 165, 175, 24, 'sw', 0.5, { rx: 4 }) + cap(375, 212, 'busy time of shrinking checks', { s: 13 })) +
      frag(2, rect(550, 165, 75, 24, 'r', 0.5, { rx: 4 }) + t(375, 262, 'out of time:', { s: 15, c: 'r', w: 700 }) + t(375, 286, 'running checks stopped', { s: 14 }) +
        t(375, 312, 'untried switches:', { s: 14 }) + chip(375, 326, 'assumed') + t(375, 376, 'budget exhausted', { s: 13, m: 1, c: 'd' })) +
      frag(3, box(674, 85, 285, 350, 'g', { fo: 0.05 }) + t(692, 116, 'Same answer twice', { s: 16, w: 700, c: 'g' }) + t(692, 158, 'same inputs + same seed', { s: 15 }) +
        arr(800, 172, 800, 204, 'd') + t(692, 232, 'same statuses,', { s: 15, c: 'g' }) + t(692, 254, 'however many jobs', { s: 15, c: 'g' }) +
        t(692, 310, 'unless the budget', { s: 15, c: 'a' }) + t(692, 332, 'runs out', { s: 15, c: 'a' })) });

  /* ============ S4 · From checks to statuses ============ */
  add({ s: 4, ti: 'The statuses', b: '§2.1',
    tech: 'Seven rows, a status chip and its meaning: necessary; redundant; unused; unused · no occurrence; assumed necessary (one of ten recorded reasons); trusted (padlock); not verified. Steps group them: 1 necessary, 2 the three non-use rows, 3 assumed, 4 trusted and not verified, plus a green bar "Every redundant and unused points at the unsat check that backs it."',
    mo: ['The statuses.', 'Necessary.', 'Redundant, unused, no occurrence.', 'Assumed necessary: it played safe.', 'Trusted, not verified; and the evidence rule.'],
    vo: "So here's the full set of statuses. {s1} Necessary: some goal's proof failed with it switched off. {s2} Redundant: it was in Z3's first proof, but the goal still proved without it. Unused: not even in the core, confirmed by a check. And unused with no occurrence: it doesn't appear in any query at all. {s3} Assumed necessary: the tool couldn't tell, so it played safe. There are ten possible reasons, and each is recorded. {s4} And trusted, or not verified: code that's taken on faith, or that Verus never checks. Every redundant and every unused points at the unsat check that proves the claim.",
    why: 'The vocabulary of every report, with its colours fixed.',
    svg: () => {
      const R = [['necessary', null, 'some goal’s proof failed with it switched off', 1], ['redundant', null, 'in Z3’s first proof, but the goal proved without it', 2],
        ['unused', null, 'not in the core; a check proved the goal without it', 2], ['unused', 'unused · no occurrence', 'appears in no query of this category at all', 2],
        ['assumed', null, 'couldn’t tell, so it plays safe · one of ten recorded reasons', 3], ['trusted', null, 'taken on faith: assume, external_body specs', 4], ['notver', null, 'code Verus never checks', 4]];
      const grp = f => R.map((r, i) => r[3] === f ? chip(60, 88 + i * 52, r[0], { l: r[1], s: 14, h: 30 }) + t(320, 109 + i * 52, r[2], { s: 16 }) : '').join('');
      return hd('The statuses') + frag(1, grp(1)) + frag(2, grp(2)) + frag(3, grp(3)) +
        frag(4, grp(4) + box(40, 462, 920, 50, 'g', { fo: 0.07 }) + check(70, 494) + t(95, 494, 'Every redundant and unused points at the unsat check that backs it.', { s: 17, w: 600 }));
    } });

  add({ s: 4, ti: 'One unknown spoils the claim', b: '§3.6',
    tech: 'Left: "first match wins", seven rule rows, condition → chip: unsupported or unlabelable → assumed; first check not unsat → assumed · divergence; core not confirmed, no fallback → assumed · core not confirmed; outside a confirmed core → unused; shrinking switched off → assumed; shrink check done → its result; otherwise → assumed · budget exhausted. Step 2: right, a query card with three switched facts and one red "?" fact with no switch, "uncertain: unattributed". Step 3: unused and redundant chips struck, arrow to "assumed · unattributed hypothesis"; "claims of non-use only when every assumption could be switched off".',
    mo: ['From check results to a status: a fixed list.', 'First match wins.', 'One override: an unattributed fact in the query.', 'Then no redundant or unused in that goal.'],
    vo: "Turning check results into a status for each goal follows a fixed list, where the first rule that matches wins. {s1} Problems come first: if the first check or the confirmation failed, the element is assumed necessary, with that reason. Outside a confirmed core means unused. Then the shrinking result, if there is one. Otherwise, budget exhausted. {s2} Then one more rule overrides the rest. Remember the uncertain facts, with no switch? If a goal's query has even one, the tool can't be sure that switching everything else off really removed every assumption. {s3} So every redundant and unused in that goal becomes assumed necessary. A claim of non-use is only made when every assumption could be switched off.",
    why: 'The safety rule that keeps “unused” honest.',
    svg: () => {
      const R = [['unsupported or unlabelable', 'assumed', 'assumed · unsupported'], ['first check not unsat', 'assumed', 'assumed · divergence'], ['core not confirmed, no fallback', 'assumed', 'assumed · core not confirmed'],
        ['outside a confirmed core', 'unused'], ['shrinking switched off', 'assumed', 'assumed · shrinking off'], ['shrink check done', null], ['otherwise', 'assumed', 'assumed · budget exhausted']];
      return hd('One unknown spoils the claim') +
        frag(1, cap(40, 88, 'per goal and element: first match wins', { s: 14 }) + R.map(([c, k, l], i) => {
          const y = 104 + i * 46;
          return t(40, y + 18, c, { s: 15 }) + t(296, y + 18, '→', { s: 15, c: 'd' }) + (k ? chip(320, y, k, { l, s: 12, h: 26 }) : t(320, y + 18, 'its result', { s: 15, w: 600 }));
        }).join('')) +
        frag(2, box(600, 96, 360, 214, 's', { fo: 0.05 }) + t(616, 122, 'one goal’s query', { s: 14, c: 'd' }) +
          [152, 186, 220].map(y => sw(636, y, true) + t(662, y + 5, '(=> L h)', { m: 1, s: 15 })).join('') +
          t(628, 262, '?', { s: 22, c: 'r', w: 800 }) + t(662, 260, 'h        no switch', { m: 1, s: 15, c: 'r' }) + t(616, 294, 'uncertain: unattributed', { s: 13, c: 'r' })) +
        frag(3, chip(600, 330, 'unused') + chip(684, 330, 'redundant') + line(594, 343, 790, 343, 'r', { sw: 3 }) + arr(690, 366, 690, 396, 'd') +
          chip(600, 402, 'assumed', { l: 'assumed · unattributed hypothesis' }) + t(600, 462, 'claims of non-use only when every', { s: 15 }) + t(600, 484, 'assumption could be switched off', { s: 15 }));
    } });

  add({ s: 4, ti: 'Per element, per category', b: '§3.6, §2.1',
    tech: 'Top: a code chip decreases n - i. Step 1: two lanes. Lilac "spec goals": loop invariant × 4, postcondition: none needed it → red "spec: unused". Amber "safety goals": termination needed it → green "safety: necessary". Step 2: a rule card (combining, per category: 1 trusted or not verified wins; 2 else necessary if any goal needed it; 3 else assumed if any goal couldn’t tell; 4 else redundant or unused, if no goal had an unattributed fact). Step 3: a green coverage fraction (necessary + assumed) / (necessary + assumed + redundant + unused), "per function, module and crate".',
    mo: ['One element, many goals.', 'Spec: unused. Safety: necessary.', 'How goals combine.', 'Coverage, per category.'],
    vo: "An element can appear in many goals, so the per-goal answers get combined, separately for spec goals and safety goals. {s1} Take the decreases clause from that counting loop. No spec goal needs it. But the termination goal, a safety goal, does. So it's unused for the spec, and necessary for safety. {s2} The rules: trusted or not verified wins outright. Otherwise, necessary if any goal needed it. Otherwise assumed necessary, if any goal couldn't tell. And only then redundant or unused, and only if no goal in that category had an unattributed fact. {s3} Coverage is then the share of elements that were needed or assumed needed, per category, for every function, module and crate.",
    why: 'Aggregation, and why spec and safety are kept apart.',
    svg: () => hd('Per element, per category') + t(40, 98, 'one element:', { s: 15, c: 'd' }) + rs(150, 72, ['decreases n - i,'], { s: 15 }) +
      frag(1, box(40, 132, 920, 80, 'l', { fo: 0.05 }) + t(58, 158, 'spec goals', { s: 14, c: 'l', w: 700 }) + goal(80, 188, 'l', { l: 'loop invariant × 4', lc: 'i' }) +
        goal(300, 188, 'l', { l: 'postcondition', lc: 'i' }) + t(470, 193, 'none needed it', { s: 15, c: 'd' }) + arr(640, 188, 730, 188, 'd') + chip(745, 175, 'unused', { l: 'spec: unused' }) +
        box(40, 228, 920, 80, 'a', { fo: 0.05 }) + t(58, 254, 'safety goals', { s: 14, c: 'a', w: 700 }) + goal(80, 284, 'a', { l: 'termination', lc: 'i' }) +
        t(470, 289, 'needed it', { s: 15, c: 'd' }) + arr(640, 284, 730, 284, 'd') + chip(745, 271, 'necessary', { l: 'safety: necessary' })) +
      frag(2, box(40, 330, 520, 182, 's', { fo: 0.05 }) + t(56, 356, 'combining, per category:', { s: 15, w: 700 }) +
        [['1', 'trusted or not verified wins'], ['2', 'else necessary, if any goal needed it'], ['3', 'else assumed, if any goal couldn’t tell'], ['4', 'else redundant or unused, if no goal'], ['', 'had an unattributed fact']].map(([n, s], i) => t(56, 386 + i * 24, n, { s: 15, c: 'd', w: 700 }) + t(78, 386 + i * 24, s, { s: 15 })).join('')) +
      frag(3, box(580, 330, 380, 182, 'g', { fo: 0.06 }) + t(596, 356, 'coverage, per category', { s: 15, w: 700, c: 'g' }) +
        t(770, 398, 'necessary + assumed', { a: 'middle', m: 1, s: 14 }) + line(610, 410, 930, 410, 'i', { sw: 1.5 }) +
        t(770, 432, 'necessary + assumed', { a: 'middle', m: 1, s: 14 }) + t(770, 452, '+ redundant + unused', { a: 'middle', m: 1, s: 14 }) + cap(596, 492, 'per function, module and crate', { s: 14 })) });

  add({ s: 4, ti: 'Your turn: combine', b: '§3.6',
    tech: 'An assert card "in three spec goals"; three lilac goal markers with chips: unused, redundant, assumed · budget exhausted; an arrow to a large amber "?". Step 1: pause ring and cue "Its spec status?". Step 2: the answer chip assumed necessary · budget exhausted, and a green line "A maybe beats a no: unused only when every goal agrees." ' + PAUSE,
    mo: ['An assert in three spec goals.', 'Its spec status?', 'Assumed necessary: a maybe beats a no.'],
    vo: "Try this one. An assert shows up in three spec goals. In the first it's unused. In the second, redundant. In the third, the budget ran out before its switch was tried. {s1} What's its spec status? <gap 4> {s2} Assumed necessary, budget exhausted. Nothing needed it outright, but one goal couldn't rule it out, and a maybe beats a no. The tool only says unused when every goal agrees.",
    why: 'Pause beat: applies the combining rule.',
    svg: () => hd('Your turn: combine') + rs(40, 76, ['assert(x < y);'], { s: 15 }) + t(220, 102, 'in three spec goals', { s: 16, c: 'd' }) +
      [['unused'], ['redundant'], ['assumed', 'assumed · budget exhausted']].map(([k, l], i) => goal(70, 160 + i * 52, 'l', { l: `goal ${i + 1}`, lc: 'i' }) + chip(180, 147 + i * 52, k, { l })).join('') +
      arr(470, 212, 540, 212, 'd') + fragOut(2, t(570, 228, '?', { s: 44, c: 'a', w: 800 })) +
      pause(1, 'Its spec status?', 500, 360) +
      frag(2, chip(556, 196, 'assumed', { l: 'assumed necessary · budget exhausted', s: 15, h: 34 }) +
        t(500, 440, 'A maybe beats a no: “unused” only when every goal agrees.', { a: 'middle', s: 20, c: 'g', w: 700 })) });

  /* ============ S5 · Under the hood ============ */
  add({ s: 5, ti: 'Fresh every time', b: '§3.7',
    tech: 'Left: three workers, each with its own small Z3 box. Step 1: a slate panel "every check, from scratch": (reset), …the whole query, sent again…, (check-sat-assuming (L13 L24 L27)); "the answer depends only on the query, the switches, the limit and the seed". Step 2: a gold "next goal" counter feeding the workers; "merged in a fixed order: any number of workers, same answer". Step 3: the fork helper: "parse once" → three forked Z3 copies, one per check; "same verdicts; counts differ by up to ~300 units"; "1.5–2× faster on quick crates · no gain on slow ones".',
    mo: ['One Z3 process per worker.', 'Every check starts from scratch.', 'Workers pull goals; results merged in order.', 'An optional fork helper.'],
    vo: "Under the hood, each worker thread drives its own Z3 process. {s1} Every check starts from scratch: reset, send the whole query again, then ask with the chosen switches on. There's no incremental solving, so an answer depends only on the query, the switches, the limit and the seed. {s2} Workers pull goals off a shared counter, and the results are merged in a fixed order, so the number of workers doesn't change the answer. {s3} Re-sending the query every time is wasteful, so there's an optional helper, written in C, that parses the query once and forks a copy of Z3 for each check. That's about one and a half to two times faster on crates that solve quickly, and no help on slow ones.",
    why: 'How determinism is engineered, and the one speed-up.',
    svg: () => hd('Fresh every time') +
      [0, 1, 2].map(k => t(40, 140 + k * 86, `worker ${k + 1}`, { s: 15, w: 700 }) + arr(124, 135 + k * 86, 160, 135 + k * 86, 'd') + z3(166, 110 + k * 86, { w: 92, h: 50, ls: 20 })).join('') +
      frag(1, panel(330, 92, 630, ['(reset)', '…the whole query, sent again…', '(check-sat-assuming (L13 L24 L27))'], { title: 'every check, from scratch', s: 15, c: 's' }) +
        t(330, 234, 'no incremental solving: the answer depends only on', { s: 15 }) + t(330, 258, 'the query, the switches, the limit and the seed', { s: 15, c: 'sw' })) +
      frag(2, box(40, 384, 220, 64, 'sw', { fo: 0.08 }) + t(56, 408, 'shared counter', { s: 13, c: 'd' }) + t(56, 434, 'next goal: 7', { s: 16, m: 1, c: 'sw' }) +
        arr(150, 382, 210, 340, 'sw', { dash: 1 }) + t(40, 480, 'merged in a fixed order:', { s: 14, c: 'd' }) + t(40, 500, 'any number of workers, same answer', { s: 14, c: 'd' })) +
      frag(3, box(310, 300, 650, 214, 's', { fo: 0.04 }) + t(326, 326, 'optional fork helper (C)', { s: 15, w: 700 }) +
        box(330, 360, 150, 50, 's', { l: 'parse once', ls: 15 }) + [0, 1, 2].map(k => arr(482, 385, 548, 356 + k * 46, 'd', { sw: 2 }) + box(552, 340 + k * 46, 180, 34, 's', { l: `fork · check ${k + 1}`, ls: 13, fo: 0.1 })).join('') +
        t(756, 368, 'same verdicts;', { s: 14 }) + t(756, 390, 'counts differ by', { s: 14, c: 'd' }) + t(756, 410, 'up to ~300 units', { s: 14, c: 'd' }) +
        t(326, 496, '1.5–2× faster on quick crates · no gain on slow ones', { s: 14, c: 'd' })) });

  add({ s: 5, ti: 'How it was built', b: '§3.8, §5',
    tech: 'Four cards 2 × 2. Spec first: three doc tiles requirements · design · tasks, "≈ 2,700 lines", "seven measurement spikes · a dated decision log". Step 1: a pure core with three plugs SolverSession, VerusDriver, Clock, and "mock solver · simulated clock in tests". Step 2: "46 properties" prop_01 … prop_46 and three example lines. Step 3: "880 passed · 0 failed" in green; amber note that the tests against the real patched Verus run only with VERUS_COV_INTEGRATION=1 and are not in that count.',
    mo: ['Written spec first.', 'A pure core, behind small interfaces.', '46 numbered properties.', '880 tests pass; the real-Verus ones need a flag.'],
    vo: "The project was written spec first: requirements, a design and a task list, about 2,700 lines, plus seven measurement experiments and a dated log of decisions. {s1} The analysis core talks to Z3, to Verus and to the clock only through small interfaces, so tests can swap in a mock solver and a simulated clock. {s2} On top of that, 46 numbered properties are checked against generated inputs: the shrinking rules, the status precedence, that unused is never claimed without a check behind it, and determinism. {s3} The whole workspace passes 880 tests. One caveat: the tests that drive the real, patched Verus only run when a flag is set, so that count leaves them out.",
    why: 'How much to trust the tool itself.',
    svg: () => hd('How it was built') +
      box(40, 80, 450, 200, 'l', { fo: 0.04 }) + t(58, 110, 'Spec first', { s: 18, w: 700 }) +
      ['requirements', 'design', 'tasks'].map((n, i) => box(58 + i * 140, 128, 128, 56, 'l', { fo: 0.1, l: n, ls: 15, rx: 6 })).join('') +
      t(58, 216, '≈ 2,700 lines', { s: 16, c: 'l', w: 700 }) + t(58, 250, 'seven measurement spikes · a dated decision log', { s: 14, c: 'd' }) +
      frag(1, box(510, 80, 450, 200, 's', { fo: 0.04 }) + t(528, 110, 'A pure core', { s: 18, w: 700 }) + box(540, 140, 120, 90, 'sw', { fo: 0.1, l: 'core', ls: 18 }) +
        ['SolverSession', 'VerusDriver', 'Clock'].map((n, i) => arr(662, 185, 716, 146 + i * 38, 'd', { sw: 2 }) + t(724, 151 + i * 38, n, { s: 14, m: 1 })).join('') +
        t(528, 262, 'mock solver · simulated clock in tests', { s: 14, c: 'd' })) +
      frag(2, box(40, 300, 450, 210, 'g', { fo: 0.04 }) + t(58, 330, '46 properties', { s: 18, w: 700 }) + t(58, 362, 'prop_01 … prop_46', { s: 15, m: 1, c: 'g' }) +
        t(58, 400, 'shrinking rules · status precedence', { s: 14 }) + t(58, 424, 'unused never claimed without a check', { s: 14 }) + t(58, 448, 'schema round-trips · determinism', { s: 14 }) +
        cap(58, 486, 'checked against generated inputs', { s: 13 })) +
      frag(3, box(510, 300, 450, 210, 'g', { fo: 0.04 }) + t(528, 330, 'Tests', { s: 18, w: 700 }) + t(528, 372, '880 passed · 0 failed', { s: 22, c: 'g', w: 800 }) +
        t(528, 418, 'tests against the real patched Verus', { s: 14, c: 'a' }) + t(528, 440, 'run only with', { s: 14, c: 'a' }) + t(622, 440, 'VERUS_COV_INTEGRATION=1', { s: 13, m: 1, c: 'a' }) +
        t(528, 462, 'so they’re not in that count', { s: 14, c: 'a' })) });

  /* ============ S6 · More than coverage ============ */
  add({ s: 6, ti: 'Proofs that prove nothing', b: '§2.2',
    tech: 'Left: impossible (requires x > 5, x < 3, ensures false) with a green "verifies ✓". Step 1: "can all its requires hold at once?" → Z3 → "no"; amber warning card "⚠ unsatisfiable preconditions", "every proof inside holds vacuously". Step 2: right: next (requires x < 5, ensures x < 10, body x + 1); red "unused" chip on x + 1; "x < 5 ⇒ x < 10" in amber; warning "⚠ body-independent postcondition", "it follows from the requires alone; says nothing about r". Step 3: "Warnings only: neither changes any status."',
    mo: ['A function that promises false, and verifies.', 'Its requires can’t all hold: a warning.', 'An ensures that ignores the body: a warning.', 'Warnings only.'],
    vo: "Coverage isn't the only thing this can find. {s1} Here's a function that promises false, and Verus verifies it. How? Its requires clauses contradict each other: x over five, and under three. Every proof inside it holds vacuously. So the tool runs one extra check per function: can all its requires hold at once? Here they can't, and you get a warning. {s2} And here's one whose ensures says x is under ten. That follows from the requires alone. The body is never looked at, and indeed x plus one shows as unused. This postcondition says nothing about the result. {s3} Both of these are warnings. Neither changes any status.",
    why: 'Two ways a green proof can be empty, both caught.',
    svg: () => {
      const IMP = ['pub fn impossible(x: u32)', '    requires x > 5, x < 3,', '    ensures false,', '{ }'];
      const NX = ['pub fn next(x: u32) -> (r: u32)', '    requires x < 5,', '    ensures x < 10,', '{', '    x + 1', '}'];
      return hd('Proofs that prove nothing') + rs(40, 85, IMP, { s: 15 }) + check(56, 228, 'g') + t(72, 228, 'verifies', { s: 16, c: 'g', w: 700 }) +
        frag(1, t(40, 268, 'can all its requires hold at once?', { s: 15 }) + z3(40, 284, { w: 90, h: 50, ls: 20 }) + verdict(150, 316, 'unsat', { l: 'no' }) +
          box(40, 356, 420, 46, 'a', { fo: 0.1 }) + t(56, 385, '⚠  unsatisfiable preconditions', { s: 16, c: 'a', w: 700 }) + cap(40, 430, 'every proof inside holds vacuously', { c: 'i' })) +
        frag(2, rs(520, 85, NX, { s: 15 }) + hlb(520, 85, NX, 4, 'r', 15) + chip(846, LY(85, 4, 15) - 12, 'unused', { h: 24, s: 12 }) +
          t(520, 284, 'x < 5   ⇒   x < 10', { s: 21, c: 'a', w: 700 }) + box(520, 356, 440, 46, 'a', { fo: 0.1 }) + t(536, 385, '⚠  body-independent postcondition', { s: 16, c: 'a', w: 700 }) +
          cap(520, 430, 'it follows from the requires alone;', { c: 'i' }) + cap(520, 452, 'it says nothing about r', { c: 'i' })) +
        frag(3, t(500, 500, 'Warnings only: neither changes any status.', { a: 'middle', s: 19, w: 700 }));
    } });

  add({ s: 6, ti: 'What’s taken on trust', b: '§2.3',
    tech: 'Left top: increment_unchecked with assume(x < 100); step 1: an orange "trusted" chip with padlock on the assume, "1 goal relies on it: the overflow check of x + 1". Left bottom: read_sensor with #[verifier::external_body]; step 2: "trusted" on its ensures, grey "not verified" on its body. Step 3: right, four class pills verified (green), external_body, external, contains_assume (orange). Step 4: an orange card: #[an_unknown_attribute] / a macro it can’t expand → padlock "into the trusted base, with a note"; "known list: 117 attributes, per Verus version".',
    mo: ['Every proof rests on something unproved.', 'An assume: trusted, with the goals that rely on it.', 'external_body: spec trusted, body not verified.', 'Every function gets a class.', 'Can’t inspect it? Trusted base, with a note.'],
    vo: "Every proof rests on something unproved, and the tool lists all of it. {s1} An assume is trusted, and the report names the goals that rely on it. Here there's one: the overflow check on x plus one. {s2} A function marked external body has its ensures taken on trust, and its body is never verified. {s3} Each function gets a class: verified, external body, external, or contains assume. {s4} And when the tool meets an attribute it doesn't know, or a macro it can't look inside, it plays safe again. That function goes into the trusted base, with a note saying why.",
    why: 'The trusted base, made visible.',
    svg: () => {
      const IU = ['pub fn increment_unchecked(x: u32) -> (r: u32)', '    ensures r > x,', '{', '    assume(x < 100);', '    x + 1', '}'];
      const RS = ['#[verifier::external_body]', 'pub fn read_sensor() -> (r: u32)', '    ensures r < 1000,', '{ 42 }'];
      return hd('What’s taken on trust') + rs(40, 82, IU) + rs(40, 296, RS) +
        frag(1, hlb(40, 82, IU, 3, 'tr') + lchip(470, 82, 3, 'trusted') + t(40, 256, '1 goal relies on it: the overflow check of x + 1', { s: 15, c: 'tr' })) +
        frag(2, lchip(352, 296, 2, 'trusted', { h: 20, s: 11 }) + lchip(352, 296, 3, 'notver', { h: 20, s: 11 })) +
        frag(3, t(610, 100, 'every function gets a class', { s: 15, c: 'd' }) +
          [['verified', 'g'], ['external_body', 'tr'], ['external', 'tr'], ['contains_assume', 'tr']].map(([n, c], i) => pill(610, 116 + i * 38, n, c, { m: 1, s: 14 })).join('')) +
        frag(4, box(610, 290, 350, 168, 'tr', { fo: 0.06 }) + t(626, 318, 'something it can’t inspect:', { s: 15, w: 700 }) +
          t(626, 346, '#[an_unknown_attribute]', { m: 1, s: 14 }) + t(626, 370, 'a macro it can’t expand', { s: 14 }) +
          trust(636, 398) + t(652, 404, 'into the trusted base, with a note', { s: 14, c: 'tr' }) + cap(626, 438, 'known list: 117 attributes, per Verus version', { s: 13 }));
    } });

  /* ============ S7 · Using it ============ */
  add({ s: 7, ti: 'The report', b: '§2.4–2.6',
    tech: 'A terminal across the top with the example crate’s real summary (verified; Spec coverage 58.62%; Safety coverage 20.69%; trusted base functions; Vacuity warnings: 4; Diagnostics: 0; Time budget exhausted: no; Report path). Step 1: a slate JSON card verus-cov-report.json with its top-level keys, "written atomically · never over a source file". Step 2: a card: pub fn log_value(x: u32) { … } with an amber pill "missing ensures". Step 3: a small terminal: verification_failed, Failed obligations: 1, lib.rs:21:9-21:15, "exit code 1".',
    mo: ['A short summary in the terminal.', 'The full JSON report.', 'Exec functions with no ensures: flagged.', 'Doesn’t verify? No checks; exit 1.'],
    vo: "At the end you get a short summary in the terminal. This one is from a small example crate: spec coverage about 59 percent, safety about 21, four vacuity warnings, and the budget not exhausted. {s1} The full story is a JSON report: every element, every goal, every check with its switches, result, limit and cost, every status, the totals and the warnings. It's written atomically, and it won't overwrite a source file. {s2} It also flags exec functions that have no ensures at all. {s3} And if the crate doesn't verify, no checks run. The report lists the failed goals, and the tool exits with code one.",
    why: 'What the user actually gets back.',
    svg: () => hd('The report') +
      tty(40, 70, 920, 202, ['$ verus-cov src/lib.rs --crate-type=lib', [['verus-cov: ', 'p'], ['verified', 'g']],
        'Spec coverage: 58.62% (necessary 17, redundant 0, assumed_necessary 0, unused 12, trusted 2, not_verified 1)',
        'Safety coverage: 20.69% (necessary 6, redundant 0, assumed_necessary 0, unused 23, trusted 2, not_verified 1)',
        'Trusted base functions: external_body 1, external 0, contains_assume 1', 'Vacuity warnings: 4', 'Diagnostics: 0', 'Time budget exhausted: no', 'Report: verus-cov-report.json'], { s: 12.5, title: 'terminal' }) +
      frag(1, panel(40, 296, 440, ['"source_elements": [ … ]', '"obligations": [ … ]', '"check_records": [ … ]', '"element_statuses": [ … ]', '"rollups": { … }', '"vacuity_warnings": [ … ]'], { title: 'verus-cov-report.json', s: 13, c: 's' }) +
        cap(40, 486, 'written atomically · never over a source file', { s: 14 })) +
      frag(2, box(520, 296, 440, 74, 's', { fo: 0.05 }) + t(536, 324, 'pub fn log_value(x: u32) { … }', { m: 1, s: 14 }) +
        pill(536, 336, 'missing ensures', 'a', { s: 12, h: 24 }) + t(676, 353, 'an exec fn with no ensures', { s: 13, c: 'd' })) +
      frag(3, tty(520, 390, 440, 116, [[['verus-cov: ', 'p'], ['verification_failed', 'r']], 'Failed obligations: 1', '  lib.rs:21:9-21:15', [['exit code 1', 'r']]], { s: 13 })) });

  add({ s: 7, ti: 'Reading the example', b: '§2.9',
    tech: 'Four small code cards with status chips, one per step. square: lemma call necessary, assert unused, "dead proof text: delete it". clamp: requires hi > 0 unused, "correct for hi == 0 too". count_up: invariant i <= n necessary, i >= 0 unused, decreases "spec: unused" and "safety: necessary", "a u32 is never negative". log_value: let _y = x "unused · no occurrence", "in no proof at all".',
    mo: ['What the example crate shows.', 'square: an assert nothing needs.', 'clamp: a requires nothing needs.', 'count_up: an empty invariant; decreases for safety.', 'log_value: in no proof at all.'],
    vo: "Here's what that example crate shows. {s1} In square, the assert is unused: dead proof text you could delete. The lemma call is necessary. {s2} In clamp, requires hi greater than zero is unused. The code is correct for zero too, so either drop it, or keep it as a deliberate restriction on callers. {s3} In count_up, the invariant i at least zero adds nothing: an unsigned number is never negative, and Z3 knows it. The decreases clause is unused for the spec, but necessary for safety. {s4} And in log_value, the statement appears in no proof at all.",
    why: 'The statuses on real code, with what to do about each.',
    svg: () => {
      const q = (x, y, title, L, chips, note, ny) => rs(x, y, L, { s: 15, title }) + chips.map(([i, k, l, dx]) => lchip(x + rs.size(L, 15).w + 10 + (dx || 0), y, i, k, { cs: 15, l, h: 20, s: 11 })).join('') + cap(x, ny, note, { s: 15, c: 'i' });
      return hd('Reading the example') +
        frag(1, q(40, 100, 'square', ['proof { lemma_square_bound(v); }', 'assert(v < 20);'], [[0, 'necessary'], [1, 'unused']], 'dead proof text: delete it', 200)) +
        frag(2, q(520, 100, 'clamp', ['fn clamp(x: u32, hi: u32) -> (r: u32)', '    requires hi > 0,', '    ensures r <= hi,'], [[1, 'unused']], 'correct for hi == 0 too: drop it, or keep it on purpose', 222)) +
        frag(3, q(40, 300, 'count_up', ['invariant i <= n,', '          i >= 0,', 'decreases n - i,'], [[0, 'necessary'], [1, 'unused'], [2, 'unused', 'spec: unused'], [2, 'necessary', 'safety: necessary', 106]], 'a u32 is never negative; Z3 knows it', 412)) +
        frag(4, q(520, 300, 'log_value', ['pub fn log_value(x: u32) {', '    let _y = x;', '}'], [[1, 'unused', 'unused · no occurrence']], 'in no proof at all', 412));
    } });

  add({ s: 7, ti: 'Why every ensures is unused', b: '§2.9, §4.1',
    tech: 'Left: the example’s seven ensures clauses as mono rows with chips: six red "unused" (square, clamp, count_up, next, impossible, increment_unchecked). Step 1: right: a teal "fn f · ensures P" box and a "caller" box with a gold arrow "relies on P"; "an ensures is the goal of its own function; used only when another proof relies on it". Step 2: the lemma_square_bound row appears with a green "necessary" and "square calls it". Step 3: a bottom bar: "In a library, public ensures are often unused. Not a defect: don’t aim for 100%."',
    mo: ['Every function’s ensures: unused.', 'An ensures is used only when another proof relies on it.', 'The lemma’s: necessary. Square calls it.', 'Don’t aim for 100%.'],
    vo: "One finding looks alarming: every function's ensures clause is unused. {s1} But an ensures is the goal of its own function. It only counts as used when another proof relies on it, and that normally means a caller. {s2} Nothing in this crate calls these functions. The lemma's ensures is the exception: square calls it, so it's necessary. {s3} In a library, the public functions' ensures are often unused for exactly this reason. That isn't a defect. Don't aim for a hundred percent.",
    why: 'Heads off the most common misreading of the numbers.',
    svg: () => {
      const R = [['square', 'r < 100'], ['clamp', 'r <= hi'], ['count_up', 'r == n'], ['next', 'x < 10'], ['impossible', 'false'], ['increment_unchecked', 'r > x']];
      const row = (i, fn, e, k) => t(40, 104 + i * 40, fn, { m: 1, s: 14, c: 'd' }) + t(230, 104 + i * 40, 'ensures ' + e, { m: 1, s: 14 }) + chip(420, 87 + i * 40, k, { h: 24, s: 12 });
      return hd('Why every ensures is unused') + R.map(([fn, e], i) => row(i, fn, e, 'unused')).join('') +
        frag(1, box(600, 86, 150, 70, 've', { fo: 0.1 }) + t(616, 114, 'fn f', { m: 1, s: 15, c: 've' }) + t(616, 140, 'ensures P', { m: 1, s: 14 }) +
          box(800, 196, 150, 56, 's', { fo: 0.1, l: 'a caller', ls: 15 }) + arr(860, 194, 752, 134, 'sw') + t(866, 160, 'relies on P', { s: 13, c: 'sw' }) +
          t(600, 300, 'an ensures is the goal of its own function;', { s: 15 }) + t(600, 324, 'it’s used only when another proof relies on it', { s: 15 })) +
        frag(2, rect(32, 330, 520, 32, 'g', 0.08, { rx: 6 }) + row(6, 'lemma_square_bound', 'v * v < 100', 'necessary') + t(600, 352, 'square calls it', { s: 15, c: 'g', w: 700 })) +
        frag(3, box(40, 420, 920, 70, 'pa', { fo: 0.07 }) + t(60, 450, 'In a library, public ensures are often unused.', { s: 18, w: 700 }) +
          t(60, 476, 'Not a defect: don’t aim for 100%.', { s: 16, c: 'pa' }));
    } });

  add({ s: 7, ti: 'In the editor, and in Cargo', b: '§2.7–2.8',
    tech: 'An editor mock (tab lib.rs) with square, next and increment_unchecked: the assert line grey, x + 1 red, the assume orange, with gutter dots; a status bar "verus-cov · spec | safety". Step 1: a hover over x + 1 "unused · spec — every spec goal proved without it", and a colour legend at right. Step 2: "edited since the run? that file is dimmed". Step 3: a terminal $ cargo verus-cov / $ cargo verus-cov --workspace → verus-cov-workspace.json; "members one after another; strongest status per element".',
    mo: ['An editor extension paints the report on your code.', 'Colours, hovers, a spec / safety switch.', 'Edited since the run? Dimmed.', 'cargo verus-cov: a package, or a workspace.'],
    vo: "There are two other ways in. {s1} An editor extension paints the report onto your code: red for unused or redundant code and for unverified code, orange for trusted code, and, if you like, grey for unneeded proof text. Hovers explain each status, and a status bar switches between spec and safety. {s2} It also dims files you've edited since the run, since their colours may be out of date. {s3} And a Cargo wrapper runs the tool on a package, or on every member of a workspace, one after another, merging their reports and keeping the strongest status per element.",
    why: 'Where people will actually see the results.',
    svg: () => {
      const EL = ['pub fn square(v: u32) -> (r: u32)', '    requires v < 10,', '    ensures r < 100,', '{', '    proof { lemma_square_bound(v); }', '    assert(v < 20);', '    v * v', '}',
        'pub fn next(x: u32) -> (r: u32)', '    requires x < 5,', '    ensures x < 10,', '{', '    x + 1', '}', 'pub fn increment_unchecked(x: u32) -> (r: u32)', '    assume(x < 100);'];
      const y0 = 110, mark = (i, c) => hlb(48, y0, EL, i, c, 13) + `<circle cx="44" cy="${LY(y0, i, 13)}" r="3.5" fill="${col(c)}"/>`;
      return hd('In the editor, and in Cargo') +
        box(30, 72, 590, 432, 's', { fo: 0.03, rx: 8 }) + rect(30, 72, 590, 28, 's', 0.14, { rx: 8 }) + t(48, 91, 'lib.rs', { s: 13, m: 1 }) +
        rs(48, y0, EL, { s: 13, w: 560 }) + mark(5, 'd') + mark(12, 'r') + mark(15, 'tr') +
        rect(30, 474, 590, 30, 'sw', 0.12) + t(48, 494, 'verus-cov  ·  spec | safety', { s: 13, m: 1, c: 'sw' }) +
        frag(1, box(330, 286, 280, 62, 'k', { fill: '#1d2129', fo: 1, rx: 6 }) + t(344, 310, 'unused · spec', { s: 14, c: 'r', w: 700, m: 1 }) + t(344, 334, 'every spec goal proved without it', { s: 13 }) +
          [['r', 'unused or redundant code; unverified'], ['tr', 'trusted code'], ['d', 'unneeded proof text (optional)']].map(([c, l], i) => rect(650, 92 + i * 30, 16, 16, c, 0.6, { rx: 3 }) + t(676, 105 + i * 30, l, { s: 13 })).join('')) +
        frag(2, t(650, 216, 'edited since the run?', { s: 14, w: 700 }) + t(650, 238, 'that file is dimmed', { s: 14, c: 'd' })) +
        frag(3, tty(650, 272, 310, 128, ['$ cargo verus-cov', '$ cargo verus-cov --workspace', [['→ verus-cov-workspace.json', 'g']]], { s: 12.5 }) +
          t(650, 428, 'members one after another;', { s: 13, c: 'd' }) + t(650, 448, 'strongest status per element', { s: 13, c: 'd' }));
    } });

  /* ============ S8 · Where it stops ============ */
  add({ s: 8, ti: 'What “necessary” doesn’t mean', b: '§4.1',
    tech: 'Step 1: a green-edged card "“Necessary” over-approximates": one pass in a fixed order, not a search for the smallest set; may be replaceable (lemma A or lemma B); “incomplete” counts as necessary. Step 2: a red-edged card "Switched off is not deleted": forall k. f(k) > 0; assert(f(3) == f(3)); switched off: f(3) is still in the query → shows unused; deleted: no f(3), the fact never fires → the proof fails; "measured: 1 in 144 deletions on a 15,000-line crate".',
    mo: ['Where it stops: what the answers mean.', '“Necessary” over-approximates.', 'Switched off is not deleted.'],
    vo: "Now, where it stops. First, what the answers mean. {s1} Necessary over-approximates. It's one pass in a fixed order, so a necessary element might be replaceable by another. And a check that merely couldn't finish counts as necessary too. {s2} Second, switching off isn't quite deleting. The fact goes, but the element's terms stay in the query. Z3 only applies a forall fact to terms it has seen, so an assert whose only job is to mention a term can show as unused, and still break the proof when you actually delete it. In one measurement on a fifteen-thousand-line crate, that happened once in 144 deletions.",
    why: 'The two ways a status can mislead.',
    svg: () => hd('What “necessary” doesn’t mean') +
      frag(1, box(40, 85, 440, 390, 'g', { fo: 0.04 }) + t(60, 116, '“Necessary” over-approximates', { s: 17, w: 700, c: 'g' }) +
        t(60, 160, 'one pass, in a fixed order', { s: 16 }) + t(60, 182, 'not a search for the smallest set', { s: 14, c: 'd' }) +
        t(60, 236, 'may be replaceable by another', { s: 16 }) + t(60, 258, 'lemma A or lemma B: either would do', { s: 14, c: 'd', m: 1 }) +
        t(60, 312, '“incomplete” counts as necessary', { s: 16 }) + t(60, 334, 'a check that couldn’t finish', { s: 14, c: 'd' })) +
      frag(2, box(520, 85, 440, 390, 'r', { fo: 0.04 }) + t(540, 116, 'Switched off is not deleted', { s: 17, w: 700, c: 'r' }) +
        t(540, 150, 'a fact Z3 applies only to terms it has seen:', { s: 14, c: 'd' }) + t(540, 176, 'forall k. f(k) > 0', { m: 1, s: 15 }) +
        t(540, 212, 'an assert that just mentions the term:', { s: 14, c: 'd' }) + t(540, 238, 'assert(f(3) == f(3));', { m: 1, s: 15 }) +
        t(540, 276, 'switched off: f(3) is still in the query', { s: 14 }) + t(540, 298, '→ the fact still applies: shows unused', { s: 14, c: 'r' }) +
        t(540, 334, 'deleted: no f(3), the fact never applies', { s: 14 }) + t(540, 356, '→ the proof fails', { s: 14, c: 'r' }) +
        t(540, 410, 'measured: 1 in 144 deletions', { s: 16, w: 700 }) + t(540, 434, 'on a 15,000-line crate', { s: 14, c: 'd' })) });

  add({ s: 8, ti: 'One crate at a time', b: '§4.1, §4.3',
    tech: 'Two teal crate boxes: crate A (fn f, ensures P, chip "ensures P: unused"), crate B (f(x); assert(Q); // uses P), a gold arrow "relies on P", "each crate is analyzed alone". Step 1: a slate card "tracking across crates": ✓ command line, ✓ report, ✓ Cargo wrapper, ✗ the Verus patch; "fresh build: no data". Step 2: "Safety coverage runs low by design" with an amber bar 29–51% "of elements in no safety query". Step 3: "Unattributed facts: on real crates, many results become" → blue chip assumed.',
    mo: ['Results are per crate.', 'Cross-crate tracking: not in the patch yet.', 'Safety coverage runs low by design.', 'Unattributed facts: many results assumed.'],
    vo: "Second, results are per crate. An ensures that only callers in other crates rely on shows up as unused. {s1} There's an option meant to track exactly that across crates. The command line, the report and the Cargo wrapper all support it, but the change to Verus that records the data isn't in either committed patch yet. So a fresh build produces no tracking data. {s2} Safety coverage runs low by design: overflow and bounds goals need few facts, and on real crates 29 to 51 percent of elements appear in no safety query at all. {s3} And on real crates, unattributed facts can turn many results into assumed necessary.",
    why: 'Limits of scope, and one unfinished feature.',
    svg: () => hd('One crate at a time') +
      box(40, 86, 290, 160, 've', { fo: 0.05 }) + t(56, 112, 'crate A', { s: 15, w: 700 }) + rs(56, 124, ['fn f(x: u32)', '    ensures P,'], { s: 13 }) + chip(56, 206, 'unused', { l: 'ensures P: unused', h: 24, s: 12 }) +
      box(410, 86, 290, 160, 've', { fo: 0.05 }) + t(426, 112, 'crate B', { s: 15, w: 700 }) + rs(426, 124, ['f(x);', 'assert(Q);  // uses P'], { s: 13 }) +
      arr(408, 168, 334, 168, 'sw') + t(371, 158, 'relies', { a: 'middle', s: 12, c: 'sw' }) + cap(40, 276, 'each crate is analyzed alone', { c: 'i' }) +
      frag(1, box(730, 86, 230, 200, 's', { fo: 0.05 }) + t(746, 112, 'tracking across crates', { s: 14, w: 700 }) +
        [['command line', 1], ['report', 1], ['Cargo wrapper', 1], ['the Verus patch', 0]].map(([n, ok], i) => (ok ? check(756, 148 + i * 28, 'g', 18) : cross(756, 148 + i * 28, 'r', 18)) + t(774, 148 + i * 28, n, { s: 14 })).join('') +
        t(746, 270, 'fresh build: no data', { s: 13, c: 'r', w: 700 })) +
      frag(2, t(40, 336, 'Safety coverage runs low by design', { s: 16, w: 700 }) + rect(40, 352, 600, 26, '#262b34', 1, { rx: 4 }) +
        rect(40, 352, 174, 26, 'a', 0.45, { rx: 4 }) + rect(214, 352, 132, 26, 'a', 0.2, { dash: 1 }) + t(660, 371, '29–51% of elements in no safety query', { s: 14 })) +
      frag(3, t(40, 436, 'Unattributed facts', { s: 16, w: 700 }) + t(40, 464, 'on real crates, they can turn many results into', { s: 15 }) + chip(400, 446, 'assumed')) });

  add({ s: 8, ti: 'What it doesn’t look at', b: '§4.2, §4.3',
    tech: 'Three columns build. Grey "Not analyzed": by (compute), by (integer_ring) (proved without Z3); #[derive] code (goals dropped); unknown goal kinds (become unclassified); #[cfg] beyond not/all/any (counts as false). Orange "Sent to the trusted base": most macros (only simple macro_rules expand), unknown attributes (not on the known list), padlock. Red "Built, not wired up": unsupported constructs (list always empty), unlabelable elements (list always empty), fallback driver (reads the SMT log; never selected), crate-root rule (a placeholder).',
    mo: ['What it doesn’t analyze.', 'Not analyzed.', 'Sent to the trusted base.', 'Built, but not wired up.'],
    vo: "Some things it doesn't analyze at all. {s1} Goals Verus proves without Z3, like by compute and by integer ring. Goals from derived code, which are dropped. And goal kinds it doesn't recognize, which become unclassified. {s2} Macros are expanded only in the simplest cases. Other macros, and attributes it doesn't know, send the function to the trusted base. {s3} And some paths exist in the code but aren't wired up yet. The lists of unsupported constructs and unlabelable elements are always empty, so those two reasons can't currently arise that way. And a fallback driver, which reads Verus's SMT log instead of using the patch, is built but never selected.",
    why: 'The edges of the analysis, including the unfinished parts.',
    svg: () => {
      const colm = (x, title, c, items, f, extra = '') => frag(f, box(x, 85, 295, 410, c, { fo: 0.05 }) + t(x + 16, 116, title, { s: 17, w: 700, c }) +
        items.map(([m, s], i) => t(x + 16, 160 + i * 62, m, { s: 14, m: 1 }) + t(x + 16, 182 + i * 62, s, { s: 13, c: 'd' })).join('') + extra);
      return hd('What it doesn’t look at') +
        colm(40, 'Not analyzed', 'd', [['by (compute)', 'proved without Z3'], ['by (integer_ring)', 'proved without Z3'], ['#[derive] code', 'its goals are dropped'], ['unknown goal kinds', 'become unclassified'], ['#[cfg(…)]', 'only not, all, any, name = "value"']], 1) +
        colm(352, 'Sent to the trusted base', 'tr', [['most macros', 'only simple macro_rules expand'], ['unknown attributes', 'not on the known list']], 2, trust(376, 306, { s: 1.6 }) + t(398, 316, 'the function joins the trusted base,', { s: 13, c: 'tr' }) + t(398, 336, 'with a note saying why', { s: 13, c: 'tr' })) +
        colm(664, 'Built, not wired up', 'r', [['unsupported constructs', 'list always empty'], ['unlabelable elements', 'list always empty'], ['fallback driver', 'reads the SMT log; never selected'], ['crate-root rule', 'a placeholder']], 3);
    } });

  add({ s: 8, ti: 'Pinned and patched', b: '§4.4, §4.5',
    tech: 'Two cards: teal "Verus: exactly two versions" 0.2026.10.04.426d8b0 and 0.2026.12.05.6b7d896, "no override"; slate "Z3: 4.16.0 only", "version checked, binary hashed". Step 1: "each built from source with the patch: ~5 min, ~1.1 GB; hash checked"; amber "the newer port: not yet run on a large crate". Step 2: "every new Verus release: a new port; last time, 16 pieces merged by hand". Step 3: red "refused (exit 4):" and mono pills --log-dir, --profile, -V cvc5, -V debug, --no-lifetime, random_seed. Step 4: the two platform lines.',
    mo: ['Exactly two Verus versions; one Z3.', 'Built from source; the newer one less tested.', 'Every release needs a new port.', 'Flags it refuses.', 'Platforms.'],
    vo: "Third, it's tied to exact versions. {s1} It works with exactly two Verus versions, each built from source with the patch applied: about five minutes and a gigabyte. And only Z3 version four point sixteen. There's no override. The newer of the two Verus ports hasn't yet been run on a large crate. {s2} Every new Verus release needs a new port. The last one left sixteen pieces to merge by hand. {s3} It refuses Verus flags that would change the queries or the solver, like switching to another solver, or setting a random seed. {s4} And the fast fork helper needs Unix, and its build is set up only for Apple-silicon Macs.",
    why: 'What it takes to run it at all.',
    svg: () => {
      const FL = ['--log-dir', '--profile', '-V cvc5', '-V debug', '--no-lifetime', 'random_seed'];
      let fx = 196;
      return hd('Pinned and patched') +
        box(40, 82, 440, 150, 've', { fo: 0.06 }) + t(56, 110, 'Verus: exactly two versions', { s: 16, w: 700, c: 've' }) +
        t(56, 142, '0.2026.10.04.426d8b0', { m: 1, s: 15 }) + t(56, 167, '0.2026.12.05.6b7d896', { m: 1, s: 15 }) + t(56, 208, 'no override', { s: 14, c: 'r' }) +
        box(520, 82, 440, 150, 's', { fo: 0.06 }) + t(536, 110, 'Z3: 4.16.0 only', { s: 16, w: 700 }) + t(536, 142, 'version checked, binary hashed', { s: 14, c: 'd' }) + t(536, 208, 'no override', { s: 14, c: 'r' }) +
        frag(1, t(40, 268, 'each built from source with the patch: ~5 min, ~1.1 GB; its hash checked', { s: 15 }) + t(40, 292, 'the newer port: not yet run on a large crate', { s: 15, c: 'a' })) +
        frag(2, t(40, 334, 'every new Verus release: a new port. Last time, 16 pieces merged by hand.', { s: 15 })) +
        frag(3, t(40, 392, 'refused (exit 4):', { s: 15, c: 'r', w: 700 }) + FL.map(f => { const s = pill(fx, 374, f, 'r', { m: 1, s: 12, h: 26 }); fx += pill.width(f, 12, 1) + 8; return s; }).join('')) +
        frag(4, t(40, 452, 'fork helper: Unix only; its build is set up for Apple-silicon Macs', { s: 15 }) + t(40, 478, 'budget stop: an interrupt on Unix; a hard kill elsewhere', { s: 15, c: 'd' }));
    } });

  add({ s: 8, ti: 'The cost', b: '§4.6',
    tech: 'A mono formula: checks per goal = 2 + one per element in its core. Step 1: range bars against a 0–25× scale: Verus alone 1×; verus-cov 4–25× (gold); with the fork helper 3–11×; "eight real crates, run time relative to Verus alone". Step 2: "a 20,000-line kernel crate": budget 15 min (gold), the run 19 min (slate), every check 31 min (red), "mostly one goal with 146 elements". Step 3: blue bar: not checked in time → assumed · budget exhausted, "safe, but less informative".',
    mo: ['Two checks per goal, plus one per core element.', '4–25× Verus alone; 3–11× with the fork helper.', 'A kernel crate: 19 min, 31 to finish.', 'Not checked in time: assumed necessary.'],
    vo: "And fourth, cost. Each goal takes two checks, plus one for every element in its core. {s1} On eight real crates, a run took four to twenty-five times as long as Verus alone. Three to eleven times with the fork helper. {s2} Crates that are slow to solve gain nothing from it. A twenty-thousand-line kernel crate took nineteen minutes with a fifteen-minute budget. Finishing every check would take thirty-one, mostly for one goal with 146 elements. {s3} So budgets do run out on real crates, and whatever wasn't checked comes back assumed necessary. Safe, but less informative.",
    why: 'What a run costs, and what running out costs.',
    svg: () => {
      const X = v => 260 + v * 26, M = m => 260 + m * 20;
      const rb = (y, label, a, b, c) => t(40, y + 17, label, { s: 15 }) + rect(260, y, X(b) - 260, 24, c, 0.1, { rx: 4 }) + rect(X(a), y, X(b) - X(a), 24, c, 0.45, { rx: 4 }) +
        t(X(a) + 6, y + 17, `${a}×`, { s: 13, w: 700 }) + t(X(b) + 6, y + 17, `${b}×`, { s: 13, w: 700 });
      const tb = (y, label, m, c) => t(40, y + 16, label, { s: 14, c: 'd' }) + rect(260, y, M(m) - 260, 22, c, 0.4, { rx: 4 }) + t(M(m) + 8, y + 16, `${m} min`, { s: 13, w: 700 });
      return hd('The cost') + t(40, 100, 'checks per goal  =  2  +  one per element in its core', { s: 18, m: 1, c: 'sw' }) +
        frag(1, t(40, 159, 'Verus alone', { s: 15 }) + rect(260, 142, 26, 24, 's', 0.5, { rx: 4 }) + t(294, 159, '1×', { s: 13, w: 700 }) +
          rb(184, 'verus-cov', 4, 25, 'sw') + rb(226, 'with the fork helper', 3, 11, 'g') + cap(260, 282, 'eight real crates, run time relative to Verus alone', { s: 14 })) +
        frag(2, t(40, 326, 'a 20,000-line kernel crate', { s: 16, w: 700 }) + tb(340, 'budget', 15, 'sw') + tb(372, 'the run', 19, 's') + tb(404, 'every check', 31, 'r') +
          cap(260, 450, 'mostly one goal with 146 elements', { s: 14 })) +
        frag(3, box(40, 470, 920, 50, 'pa', { fo: 0.07 }) + t(56, 501, 'not checked in time:', { s: 15 }) + chip(214, 482, 'assumed', { l: 'assumed · budget exhausted' }) +
          t(470, 501, 'safe, but less informative', { s: 15, c: 'd' }));
    } });

  /* ============ S9 · Outro ============ */
  add({ s: 9, ti: 'Recap', b: '§1',
    tech: 'Four cards build left to right: a switch pair "a switch on every element, inside the question"; three ✓ "all on · only the core · one at a time"; chips unused / assumed "unused only with an unsat check behind it; in doubt, assumed necessary"; "one crate · one pass · two pinned Verus versions". Step 4 also brings a green banner.',
    mo: ['To find what a proof used:', 'A switch on every element.', 'Three checks per goal.', 'Unused only with proof; in doubt, assume.', 'Read the answers for what they are.'],
    vo: "So, to find what a proof used: {s1} put a switch on every element, inside the solver's question. {s2} For each goal, check with everything on, then only the core, then each core switch in turn. {s3} Call something unused only with an unsat check to back it, and when in doubt, assume it's necessary. {s4} And read the answers for what they are: one crate, one pass, one pinned Verus. A green check tells you the proof went through. This tells you what it stood on.",
    why: 'The method in four lines, and its honest scope.',
    svg: () => {
      const C = (i, f, art, text) => frag(f, box(40 + i * 235, 90, 215, 290, 'sw', { fo: 0.04 }) + art + text.map((s, j) => t(147 + i * 235, 300 + j * 22, s, { a: 'middle', s: 15, w: 600 })).join(''));
      return hd('In short') +
        C(0, 1, sw(110, 190, true, { k: 1.8 }) + sw(185, 190, false, { k: 1.8 }), ['a switch on', 'every element,', 'inside the question']) +
        C(1, 2, check(330, 200, 'g', 34) + check(382, 200, 'g', 34) + check(434, 200, 'g', 34), ['all on · only the core', '· one at a time']) +
        C(2, 3, chip(530, 160, 'unused', { s: 14, h: 30 }) + chip(530, 205, 'assumed', { s: 14, h: 30 }), ['unused only with', 'an unsat check;', 'in doubt, assumed']) +
        C(3, 4, t(852, 205, '1', { a: 'middle', s: 64, w: 800, c: 'sw' }), ['one crate · one pass', '· two pinned', 'Verus versions']) +
        frag(4, box(40, 410, 920, 70, 'g', { fo: 0.1 }) + t(500, 453, 'Green says the proof went through. This says what it stood on.', { a: 'middle', s: 21, c: 'g', w: 700 }));
    } });

  add({ s: 9, ti: 'Title card', b: '—',
    tech: 'A faint field of switches, some on, some off. Step 1: a dark band and the title.',
    mo: ['Which lines did the proof need?', 'What the Proof Used.'],
    vo: "Which lines did the proof need? {s1} Now you can ask.",
    why: 'Closes on the title.',
    d: 8,
    svg: () => g(Array.from({ length: 60 }, (_, i) => sw(70 + (i % 12) * 78, 70 + Math.floor(i / 12) * 100, (i * 7) % 5 > 1, { k: 1.4 })).join(''), { op: 0.35 }) +
      frag(1, rect(0, 225, 1000, 120, BG, 0.92) + t(500, 296, 'What the Proof Used', { a: 'middle', s: 58, w: 800 }) + t(500, 330, 'proof coverage for Verus', { a: 'middle', s: 17, c: 'd' })) });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
