/* Storyboard data for "Forward and Back": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md §§ 1–11)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   The video explains one paper (Ho & Protzenko, ICFP 2022) and may name it; it never mentions documentation or section numbers. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, check, cross, ring, doc, person,
    R_, C_, PA, lc, codeL, editor, cons, col, MW } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'The idea, on the smallest example', fam: 'pe' },
    { id: 'S2', name: 'Returning a borrow: forward and back', fam: 'em' },
    { id: 'S3', name: 'Recursion and data structures', fam: 'se' },
    { id: 'S4', name: 'A semantics with no memory', fam: 'ac' },
    { id: 'S5', name: 'The rules are a borrow checker', fam: 'ge' },
    { id: 'S6', name: 'Calls without looking inside', fam: 'tr' },
    { id: 'S7', name: 'From bags to code', fam: 'er' },
    { id: 'S8', name: 'Building it, and since then', fam: 'pe' },
    { id: 'S9', name: 'What it bought them', fam: 'se' },
    { id: 'S10', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const RU = '#f0845a'; // Rust
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';

  // Rust, coloured token by token (keywords lilac, types teal, numbers gold, comments dim, lifetimes rust)
  const RKW = new Set(['fn', 'pub', 'let', 'mut', 'if', 'else', 'return', 'struct', 'enum', 'match', 'impl', 'use', 'mod', 'true', 'false']);
  const RTOK = /(\/\/.*$)|('[a-zα-ω]\b)|("(?:[^"\\]|\\.)*")|([A-Za-z_]\w*)|(\d+\w*)|(\s+)|(.)/g;
  function rl(x, y, src, o = {}) {
    let out = '', m; RTOK.lastIndex = 0; const S = String(src);
    while ((m = RTOK.exec(S)) && m[0] !== '') {
      const [tok, com, lt, str, id, num] = m; let c = null;
      if (com) c = 'd'; else if (lt) c = RU; else if (str || num) c = 'a';
      else if (id) { if (RKW.has(id)) c = 'v'; else if (/^(Cons|Nil|Some|None)$/.test(id)) c = 'v'; else if (/^([ui](8|16|32|64|128|size)|bool|[A-Z]\w*)$/.test(id)) c = 'c'; }
      out += c ? `<tspan fill="${col(c)}">${D.e(tok)}</tspan>` : D.e(tok);
      if (RTOK.lastIndex >= S.length) break;
    }
    return `<text x="${x}" y="${y}" font-size="${o.s || 18}" fill="${col('i')}" class="mono" xml:space="preserve" font-weight="500"${o.op != null ? ` opacity="${o.op}"` : ''}>${out}</text>`;
  }
  const rH = (n, s = 18) => 16 + n * s * 1.45 + 12;
  const rcode = (x, y, w, lines, o = {}) => {
    const s = o.s || 18, lh = s * 1.45;
    return R_(x, y, w, rH(lines.length, s), RU, 0.05, { rx: 10, sw: 1.6 }) + lines.map((l, i) => rl(x + 16, y + 16 + i * lh + lh * 0.7, l, { s, op: o.dim && o.dim.includes(i) ? 0.4 : null })).join('');
  };
  // F*: the paper's own output language, shown in a slate panel with a title
  const fst = (x, y, w, lines, o = {}) => codeL(x, y, w, lines, { s: o.s || 16, title: o.title || 'Aeneas output · F*, as in 2022', hi: o.hi, hc: o.hc });
  const fH = (n, s = 16) => codeL.h(n, { s, title: 1 });
  // a highlight over characters [i0, i1) of line k in a code panel (codeL with title: top 36; rcode: top 16)
  const mark = (px, py, s, k, i0, i1, c, top = 16, fo = 0.22) => { const lh = s * 1.45; return R_(px + 16 + i0 * s * MW - 3, py + top + k * lh + 1, (i1 - i0) * s * MW + 6, lh - 2, c, fo, { rx: 4, sw: 1.6 }); };
  const markIn = (px, py, s, k, srcLine, part, c, top = 16) => { const i0 = srcLine.indexOf(part); return mark(px, py, s, k, i0, i0 + [...part].length, c, top); };
  const lineY = (py, s, k, top = 16) => py + top + k * s * 1.45 + s * 1.45 / 2;

  // the environment board: a variable name and a value cell; values use t()'s {c|…} colour markup
  const vname = (x, y, n) => t(x + 62, y + 29, n, { a: 'end', s: 19, m: 1, c: 'i', w: 600 });
  const vcell = (x, y, w = 260, c = 's') => R_(x + 74, y, w, 44, c, 0.06, { rx: 8, sw: 1.6 });
  const vval = (x, y, v, o = {}) => t(x + 90, y + 29, v, { s: o.s || 19, c: o.c || 'i', w: 600, it: o.it });
  const vrow = (x, y, n, v, o = {}) => vname(x, y, n) + vcell(x, y, o.w, o.cc) + (v != null ? vval(x, y, v, o) : '');
  // a value that changes at step k: the old one fades out, the new one fades in
  const swap = (k, x, y, a, b, o = {}) => fragOut(k, vval(x, y, a, o)) + frag(k, vval(x, y, b, o.o2 || {}));
  // a region abstraction: a slate bag with a tab label and contents lines
  const bag = (x, y, w, h, label, lines = [], o = {}) => PA(`M${x + 16} ${y} H${x + w - 16} Q${x + w} ${y} ${x + w} ${y + 16} V${y + h - 22} Q${x + w} ${y + h} ${x + w - 22} ${y + h} H${x + 22} Q${x} ${y + h} ${x} ${y + h - 22} V${y + 16} Q${x} ${y} ${x + 16} ${y}`, o.c || 'a', { sw: 2.5, fill: o.c || 'a', fo: 0.07, dash: o.dash }) +
    R_(x + 18, y - 15, label.length * 9.5 + 22, 28, o.c || 'a', 0.25, { rx: 8, sw: 1.8 }) + t(x + 29, y + 5, label, { s: 16, c: 'i', w: 700 }) +
    lines.map((l, i) => t(x + 20, y + 44 + i * 30, l, { s: o.s || 17, w: 600 })).join('');
  const SG = '{d|σ}';

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Rust, 2006', b: '1',
    tech: 'Left: a lift door with a rose "ERR" floor display, and a staircase of 21 dim steps beside it, "21 flights". Step 1: two cards on the right: "systems: references, pointers, memory you manage" (blue) and "safe: the compiler rules out use-after-free" (green ✓), under "Rust, 2006". Step 2: a split banner at the bottom: "memory-safe ✓" (green) | "correct? ?" (grey).',
    mo: ['A lift that keeps crashing, and 21 flights of stairs.', 'Rust: systems programming, made safe.', 'Safe is not the same as correct.'],
    vo: "In two thousand and six, the software in Graydon Hoare's lift crashed once too often. After walking up twenty-one flights of stairs, he started designing a new language. {s1} That language became Rust, and it had two goals. It would be a systems language, with references, pointers, and memory you manage yourself. And it would be safe: the compiler would rule out errors like use after free. {s2} Rust delivers on that. But for a lot of software, memory safety isn't enough. A program can be perfectly safe, and still compute the wrong answer. To know that it's right, you need a proof.",
    why: 'A human start, then the gap the whole video is about: safe is not correct.',
    svg: () => {
      let st = '';
      for (let i = 0; i < 21; i++) st += line(250 + i * 11, 420 - i * 13, 261 + i * 11, 420 - i * 13, 'd', { sw: 2 }) + line(261 + i * 11, 420 - i * 13, 261 + i * 11, 407 - i * 13, 'd', { sw: 2 });
      return R_(60, 140, 150, 280, 's', 0.06, { rx: 4 }) + line(135, 140, 135, 420, 's', { sw: 2 }) + R_(85, 96, 100, 34, 'r', 0.15, { rx: 4 }) + t(135, 120, 'ERR', { a: 'middle', s: 20, m: 1, c: 'r', w: 700 }) +
        cap(60, 450, 'the lift, again') + st + t(380, 130, '21 flights', { s: 17, c: 'd', w: 600 }) +
        frag(1, t(560, 110, 'Rust, 2006', { s: 26, w: 800 }) +
          box(560, 140, 400, 90, 'b', { fo: 0.07 }) + t(580, 176, 'systems', { s: 19, c: 'b', w: 700 }) + t(580, 206, 'references, pointers, memory you manage', { s: 16 }) +
          box(560, 250, 400, 90, 'g', { fo: 0.07 }) + t(580, 286, 'safe', { s: 19, c: 'g', w: 700 }) + t(580, 316, 'the compiler rules out use-after-free', { s: 16 }) + check(930, 290, 'g', 30)) +
        frag(2, box(60, 480, 430, 56, 'g', { fo: 0.08, l: 'memory-safe  ✓', ls: 21 }) + box(510, 480, 450, 56, 'd', { fo: 0.05, l: 'correct, for every input?', ls: 21, lc: 'p' }));
    } });

  add({ s: 0, ti: 'Most of the proof is about memory', b: '1',
    tech: 'Left: a grey C panel, void incr(int *x) { *x = *x + 1; }. Step 1: a stack of obligation cards beside it: three grey memory facts (x is a valid pointer · x overlaps nothing else · nothing else in memory changed) and one gold (the addition doesn\'t overflow). Step 2: a Rust panel below, fn incr(x: &mut i32); the three grey cards strike through, "the borrow checker already guarantees these". Step 3: a lilac note at the bottom: "but a borrow\'s end sends knowledge backwards: prophecy variables, after-clauses".',
    mo: ['Add one through a pointer.', 'A C verifier first proves memory facts.', 'In Rust, the borrow checker already guarantees them.', 'Rust\'s own difficulty: the end of a borrow.'],
    vo: "Here's the trouble with proving things about low-level code. Take a function that adds one through a pointer. {s1} A verification tool for C has to establish a pile of facts before it reaches the interesting one: the pointer is valid, it doesn't overlap anything else, and nothing else in memory changed. Only then: the addition doesn't overflow. Most of the proof is about memory. {s2} In Rust, the borrow checker has already ruled those problems out, because a mutable reference is unique. {s3} But Rust brings a difficulty of its own. When a borrow ends, whatever was written through it has to flow back to the owner. Other tools handle that with special devices, like prophecy variables. A 2022 paper by Son Ho and Jonathan Protzenko takes a different route.",
    why: 'Names the cost Aeneas removes, and the one difficulty it still has to solve.',
    svg: () => {
      const ob = [['x is a valid pointer', 'd'], ['x overlaps nothing else', 'd'], ['nothing else in memory changed', 'd'], ['the addition does not overflow', 'a']];
      return hd('Most of the proof is about memory') + t(40, 96, 'C', { s: 15, c: 'd', w: 700 }) +
        codeL(40, 108, 420, ['void incr(int *x) {', '  *x = *x + 1;', '}'], { s: 18, c: 'd' }) +
        frag(1, ob.map(([s, c], i) => box(520, 96 + i * 58, 440, 46, c, { fo: c === 'a' ? 0.14 : 0.05, l: s, ls: 17, lc: c === 'a' ? 'a' : 'p' })).join('') + cap(520, 344, 'what a C verifier must prove')) +
        frag(2, t(40, 278, 'Rust', { s: 15, c: RU, w: 700 }) + rcode(40, 290, 420, ['fn incr(x: &mut i32) {', '    *x = *x + 1;', '}'], { s: 18 }) +
          [0, 1, 2].map(i => line(530, 119 + i * 58, 950, 119 + i * 58, 'g', { sw: 3 })).join('') + t(520, 376, 'the borrow checker already guarantees these', { s: 17, c: 'g', w: 600 })) +
        frag(3, box(40, 444, 920, 84, 'v', { fo: 0.07 }) + t(62, 478, 'Rust\'s own difficulty: when a borrow ends, what was written through it must flow back.', { s: 18, w: 600 }) +
          t(62, 508, 'Other tools use prophecy variables or after-clauses. Aeneas takes a different route.', { s: 16, c: 'd' }));
    } });

  add({ s: 0, ti: 'Title: Forward and Back', b: '1',
    tech: 'Title "Forward and Back" large; subtitle "Aeneas: Rust verification by functional translation"; a dim line "Son Ho (Inria) · Jonathan Protzenko (Microsoft Research) · ICFP 2022". Step 1: a green thesis band: "safe Rust is a pure program in disguise". Step 2: four numbered stops: the idea, by example → a semantics with no memory → calls as bags of borrows → what it bought them.',
    mo: ['Forward and Back.', 'The claim: safe Rust is a pure program in disguise.', 'The road: examples, the semantics, calls, results.'],
    vo: "The tool is called Aeneas, and the paper's central claim is easy to say. {s1} In safe Rust, references don't change what a program means. They make it faster, and they control how memory is laid out, but a program that uses them is really a pure function in disguise. Aeneas translates it into that pure function, and you prove things about that, with no memory model at all. {s2} We'll see the idea on three small examples first. Then the semantics that makes it precise, where memory has no addresses. Then how function calls become bags of borrows. And finally, what it bought the authors on a real data structure.",
    why: 'The thesis in one line, and a road map with four stops.',
    svg: () => {
      const stops = ['the idea, by example', 'a semantics with no memory', 'calls as bags of borrows', 'what it bought them'];
      return t(500, 120, 'Forward and Back', { a: 'middle', s: 58, w: 800 }) +
        t(500, 162, 'Aeneas: Rust verification by functional translation', { a: 'middle', s: 21, c: 'd' }) +
        t(500, 192, 'Son Ho (Inria) · Jonathan Protzenko (Microsoft Research) · ICFP 2022', { a: 'middle', s: 15, c: 'd' }) +
        frag(1, box(150, 226, 700, 64, 'g', { fo: 0.08, l: 'safe Rust is a pure program in disguise', ls: 24 })) +
        frag(2, stops.map((s, i) => C_(155 + i * 230, 380, 24, 'b', 0.18, { sw: 2.2 }) + t(155 + i * 230, 388, String(i + 1), { a: 'middle', s: 21, c: 'b', w: 800 }) +
          t(155 + i * 230, 436, s, { a: 'middle', s: 16, w: 600 }) + (i ? arr(155 + (i - 1) * 230 + 30, 380, 155 + i * 230 - 30, 380, 'd', { sw: 2 }) : '')).join(''));
    } });

  /* ============ S1 · The idea ============ */
  const INC = ['fn ref_incr(x: &mut i32) {', '    *x = *x + 1;', '}', '', 'fn test_incr() {', '    let mut y = 0i32;', '    ref_incr(&mut y);', '    assert!(y == 1);', '}'];
  const INCF = ['let ref_incr_fwd (x : i32) : result i32 =', '  i32_add x 1'];
  add({ s: 1, ti: 'References become values', b: '2',
    tech: 'Left: Rust panel with ref_incr and test_incr (9 lines). Step 1: right, an F* panel "Aeneas output · F*, as in 2022" with ref_incr_fwd (x : i32) : result i32 = i32_add x 1 (the paper\'s match, cut down). Step 2: &mut i32 lit rust, (x : i32) lit teal, a curved arrow between them: "the reference becomes the value". Step 3: i32_add with two exits: Return (gold) and Fail (rose, "overflow").',
    mo: ['A mutable reference, and a test.', 'Aeneas: a function of a plain value.', 'The reference is gone.', 'The addition is checked: Return or Fail.'],
    vo: "Here's the smallest example. ref_incr takes a mutable reference to an i32, and adds one to what it points to. test_incr makes a variable y, lends it to ref_incr, and asserts that y is now one. {s1} Aeneas turns ref_incr into a function that takes x as a plain value, and returns x plus one. {s2} The mutable reference is gone. Nobody else can see x while ref_incr has it, so tracking the value is enough. {s3} One thing does remain: the addition is checked. If it overflows, the result is Fail, just as Rust would panic. That's a second property you might want to prove.",
    why: 'The core idea on five lines of Rust: what was passed by reference is passed by value.',
    svg: () => {
      const fx = 470, fy = 96, s = 17;
      return t(40, 84, 'Rust', { s: 15, c: RU, w: 700 }) + rcode(40, 96, 400, INC, { s: 17 }) +
        frag(1, fst(fx, fy, 490, INCF, { s })) +
        frag(2, markIn(40, 96, 17, 0, INC[0], '&mut i32', RU) + markIn(fx, fy, s, 0, INCF[0], '(x : i32)', 'c', 36) +
          PA(`M300 ${lineY(96, 17, 0) - 14} Q420 30 ${fx + 16 + 26 * s * MW} ${fy + 36}`, 'c', { sw: 2 }) + t(fx, 236, 'the reference becomes the value', { s: 17, c: 'c', w: 600 })) +
        frag(3, box(fx + 90, 280, 160, 64, 'b', { l: 'i32_add x 1', ls: 18, lm: 1 }) +
          arr(fx + 254, 300, fx + 320, 280, 'a') + pill(fx + 324, 262, 'Return x′', 'a', { s: 16, w: 130 }) +
          arr(fx + 254, 326, fx + 320, 350, 'r') + pill(fx + 324, 338, 'Fail', 'r', { s: 16, w: 130 }) + t(fx + 390, 398, 'overflow', { a: 'middle', s: 15, c: 'r' }) +
          t(fx, 450, 'a second property to prove: no overflow', { s: 17, c: 'd' }));
    } });

  const INCT = ['let test_incr : result unit =', '  y <-- ref_incr_fwd 0;', '  if not (y = 1) then Fail else Return ()', '', 'let _ = assert (test_incr = Return ())'];
  add({ s: 1, ti: 'The test, translated, and run', b: '2',
    tech: 'An F* panel (title "F*, as in 2022, with <-- for bind") with test_incr: y <-- ref_incr_fwd 0; if not (y = 1) then Fail else Return (). Under it, a little picture: a gold 0 flows into a blue ref_incr_fwd box, and y flows out. Step 1: dim caption "the borrow, and its end, leave no trace". Step 2: the last line, assert (test_incr = Return ()), with a green ✓ and "checked by evaluating it: an executable translation, not a logical encoding".',
    mo: ['The call: 0 in, the new y out.', 'The borrow leaves no trace.', 'The test is checked by running it.'],
    vo: "And here's the test. The call becomes an ordinary function call: zero goes in, and the result comes back out as the new y. {s1} The borrow, and its end, leave no trace at all. The reference really was an implementation detail. {s2} And because the output is a real program, you can run it. The F-star prover checks this test just by evaluating it, with no solver involved. Aeneas produces an executable translation, not a logical encoding.",
    why: 'Shows the caller\'s side, and that the output is a program you can execute.',
    svg: () => hd('The caller, translated') +
      fst(40, 84, 620, INCT.slice(0, 3), { s: 18, title: 'F*, as in 2022, with <-- for bind' }) +
      t(760, 150, '0', { a: 'middle', s: 30, m: 1, c: 'a', w: 700 }) + arr(760, 162, 760, 200, 'a') + box(690, 204, 140, 54, 'b', { l: 'ref_incr_fwd', ls: 15, lm: 1 }) + arr(760, 262, 760, 300, 'a') + t(760, 330, 'y', { a: 'middle', s: 30, m: 1, c: 'a', w: 700 }) +
      frag(1, t(40, 270, 'the borrow, and its end, leave no trace', { s: 19, c: 'd', w: 600 })) +
      frag(2, codeL(40, 330, 620, [INCT[4]], { s: 18 }) + check(700, 372, 'g', 36) +
        box(40, 420, 920, 80, 'g', { fo: 0.07 }) + t(62, 454, 'checked by evaluating it, with no solver', { s: 19, w: 700 }) + t(62, 482, 'an executable translation, not a logical encoding', { s: 17, c: 'g' })) });

  /* ============ S2 · Forward and back ============ */
  const CH = ["fn choose<'a, T>(b: bool, x: &'a mut T, y: &'a mut T) -> &'a mut T {", '    if b { return x; } else { return y; }', '}', 'fn test_choose() {', '    let mut x = 0i32; let mut y = 0i32;', '    let z = choose(true, &mut x, &mut y);', '    *z = *z + 1;', '    assert!(*z == 1);', '    assert!(x == 1); assert!(y == 0);', '}'];
  add({ s: 2, ti: 'A function that returns a borrow', b: '3',
    tech: 'Rust panel (10 lines, size 16) with choose and test_choose; the \'a lifetimes in rust orange. Step 1: right column, a grey naive translation "if b then x else y" and a rose question "after *z = *z + 1, what are x and y?". Step 2: a teal type card: (bool, &\'a mut T, &\'a mut T) -> &\'a mut T, "all the caller sees".',
    mo: ['choose returns one of two borrows.', 'The obvious translation loses x and y.', 'The caller only sees the type.'],
    vo: "Things get interesting when a function returns a borrow. choose takes a flag and two mutable references, and returns one of them. Both references, and the result, live in the same region, tick a. The test lends x and y to choose, gets z back, and adds one through z. Then it checks that x is one, and y is still zero. {s1} The obvious translation is just: if b then x else y. But that loses something. After the update through z, what are x and y now? The pure version has no way to say. {s2} And remember, the translation goes one function at a time. At the call site, all the caller knows about choose is its type.",
    why: 'Sets up the problem that backward functions solve.',
    svg: () => rcode(40, 70, 640, CH, { s: 15 }) +
      frag(1, codeL(700, 70, 260, ['if b then x', 'else y'], { s: 18, c: 'd' }) + cap(700, 172, 'the obvious translation') +
        box(700, 190, 260, 110, 'r', { fo: 0.07 }) + t(716, 222, 'after *z = *z + 1,', { s: 16, m: 1, c: 'i' }) + t(716, 252, 'what are x and y?', { s: 19, c: 'r', w: 700 }) + t(716, 280, 'the pure version can\'t say', { s: 14, c: 'd' })) +
      frag(2, box(40, 420, 920, 96, 'c', { fo: 0.06 }) + t(62, 452, 'all the caller sees', { s: 14, c: 'c', w: 700 }) +
        rl(62, 490, "choose : (bool, &'a mut T, &'a mut T) -> &'a mut T", { s: 20 })) });

  add({ s: 2, ti: 'Two moments: forward and back', b: '3',
    tech: 'A horizontal timeline with two marks: "call choose" (blue) and "region \'a ends" (lilac). Opening: x and y as gold boxes at the left. Step 1: forward arrow (blue) above the timeline from the call: x, y go into a rust \'a bubble, z comes out. Step 2: between the marks, "*z = *z + 1", x and y greyed and locked. Step 3: backward arrow (lilac) below from the end mark: z goes back in, x and y come out (gold, "possibly changed"). Step 4: a band: "both moments compute something: a forward function and a backward function".',
    mo: ['A timeline: the call, and the end of \'a.', 'Ownership goes in at the call.', 'z is used; x and y are locked away.', 'At the end of \'a, z goes back and x, y come back.', 'So: a forward function and a backward function.'],
    vo: "So Aeneas looks at what the type says. {s1} When choose is called, ownership of x and y moves into region tick a, and z comes out. That's the forward direction. {s2} For a while, the caller uses z, and x and y are locked away. {s3} Then region tick a ends. z goes back, and x and y return to their owner, possibly changed. That's the backward direction. {s4} Both of these moments compute something. So Aeneas makes each one a function: a forward function for the call, and a backward function for the end of the region.",
    why: 'The paper\'s central picture: a call flows forward, the end of a region flows backward.',
    svg: () => {
      const y0 = 280;
      return hd('Two moments') + line(60, y0, 940, y0, 'd', { sw: 2 }) +
        line(300, y0 - 14, 300, y0 + 14, 'b', { sw: 4 }) + t(300, y0 + 38, 'call choose', { a: 'middle', s: 16, c: 'b', w: 700 }) +
        line(700, y0 - 14, 700, y0 + 14, 'v', { sw: 4 }) + t(760, y0 - 22, "region 'a ends", { a: 'middle', s: 16, c: 'v', w: 700 }) +
        box(70, 120, 70, 44, 'a', { l: 'x', ls: 20, lm: 1 }) + box(150, 120, 70, 44, 'a', { l: 'y', ls: 20, lm: 1 }) +
        frag(1, PA('M190 168 Q260 240 300 240', 'b', { sw: 3 }) + C_(380, 170, 44, RU, 0.12, { sw: 2.2 }) + t(380, 177, "'a", { a: 'middle', s: 20, m: 1, c: RU, w: 700 }) +
          arr(300, 240, 340, 200, 'b') + arr(424, 170, 480, 170, 'b') + box(484, 148, 64, 44, 'a', { l: 'z', ls: 20, lm: 1 }) + t(380, 110, 'forward', { a: 'middle', s: 20, c: 'b', w: 800 })) +
        frag(2, t(500, 236, '*z = *z + 1', { a: 'middle', s: 17, m: 1, c: 'i' }) + R_(64, 114, 162, 56, 'd', 0.35, { rx: 8, sw: 0 }) + t(145, 196, 'locked away', { a: 'middle', s: 14, c: 'd' })) +
        frag(3, PA('M700 320 Q700 380 640 400', 'v', { sw: 3 }) + box(560, 380, 64, 44, 'a', { l: 'z', ls: 20, lm: 1 }) + arr(556, 402, 470, 402, 'v') +
          C_(430, 402, 38, RU, 0.12, { sw: 2.2 }) + t(430, 409, "'a", { a: 'middle', s: 20, m: 1, c: RU, w: 700 }) + arr(392, 402, 300, 402, 'v') +
          box(160, 380, 64, 44, 'a', { l: 'x′', ls: 20, lm: 1 }) + box(232, 380, 64, 44, 'a', { l: 'y′', ls: 20, lm: 1 }) + t(430, 466, 'backward', { a: 'middle', s: 20, c: 'v', w: 800 }) +
          t(228, 446, 'possibly changed', { a: 'middle', s: 14, c: 'a' })) +
        frag(4, box(560, 476, 400, 60, 'g', { fo: 0.08 }) + t(580, 502, 'both moments compute something:', { s: 15, c: 'g', w: 700 }) + t(580, 524, 'a forward and a backward function', { s: 15, w: 600 }));
    } });

  const CF = ['let choose_fwd (t : Type) (b : bool) (x : t) (y : t) : result t =', '  if b then Return x else Return y', '', 'let choose_back (t : Type) (b : bool) (x : t) (y : t) (ret : t) : result (t & t) =', '  if b then Return (ret, y) else Return (x, ret)'];
  const CT = ['let test_choose_fwd : result unit =', '  i <-- choose_fwd i32 true 0 0;', '  z <-- i32_add i 1;', '  massert (z = 1);', '  (x0, y0) <-- choose_back i32 true 0 0 z;', '  massert (x0 = 1);', '  massert (y0 = 0);', '  Return ()'];
  add({ s: 2, ti: 'choose_fwd and choose_back', b: '3',
    tech: 'Top: F* panel (size 14) with choose_fwd and choose_back. Opening: choose_fwd lit blue. Step 1: choose_back lit lilac; a note "reverse the assignments: ret flows to x, or to y". Step 2: below, the translated test (size 14, 8 lines); the choose_back line lit lilac with an arrow from the right: "region \'a ends here: x and y come back as x0, y0".',
    mo: ['choose_fwd: the obvious part.', 'choose_back: ret goes back where it came from.', 'In the test: choose_back exactly where \'a ends.'],
    vo: "Here they are. choose forward is the obvious part: if b, return x, else return y. {s1} choose back takes the same arguments, plus ret, the final value of the borrowed result. If b was true, ret goes back to x, and y comes back unchanged. Otherwise it's the other way round. To write it, you just reverse the direction of the assignments. {s2} In the translated test, the call becomes choose forward, and the update is a checked addition. Then, exactly where region tick a ends, comes a call to choose back, which hands back the new x and y. And now the asserts can be checked.",
    why: 'The two generated functions, and where the caller uses each.',
    svg: () => {
      const s = 14, y1 = 64, y2 = 250;
      return codeL(40, y1, 920, CF, { s, title: 'Aeneas output · F*, as in 2022', hi: [0, 1], hc: 'b' }) +
        frag(1, R_(46, y1 + 36 + 3 * s * 1.45 - 2, 908, 2 * s * 1.45, 'v', 0.16, { rx: 4, sw: 1.2 }) + t(960, y1 + 36 + 5 * s * 1.45 + 26, 'reverse the assignments: ret flows back to x, or to y', { a: 'end', s: 15, c: 'v', w: 600 })) +
        frag(2, codeL(40, y2, 560, CT, { s, title: 'the test, translated', hi: 4, hc: 'v' }) +
          arr(760, y2 + 36 + 4.5 * s * 1.45, 610, y2 + 36 + 4.5 * s * 1.45, 'v') + t(770, y2 + 36 + 4.5 * s * 1.45 - 6, "region 'a ends here:", { s: 16, c: 'v', w: 700 }) +
          t(770, y2 + 36 + 4.5 * s * 1.45 + 18, 'x and y come back', { s: 16 }) + t(770, y2 + 36 + 4.5 * s * 1.45 + 40, 'as x0 and y0', { s: 16 }));
    } });

  add({ s: 2, ti: 'Pause: choose_back true 0 0 1', b: '3.pause',
    tech: 'Pause beat. The question in large mono: choose_back i32 true 0 0 1, then "= ?". The countdown ring top right. A dim reminder of the definition line: if b then Return (ret, y) else Return (x, ret). Step 1 (after the gap): a gold tile Return (1, 0), with "b = true: ret goes back to x; y keeps 0" and a green ✓ "the Rust asserts: x == 1, y == 0".',
    mo: ['What does choose_back true 0 0 1 give? (pause)', 'Return (1, 0): exactly the Rust asserts.'],
    vo: "Try this one. What does choose back give, with b true, x and y both zero, and ret equal to one? <gap 4> {s1} It returns one and zero. b is true, so ret goes back to x, and y keeps its zero. That's exactly what the Rust test asserts: x is one, and y is zero.",
    why: PAUSE + ' The question checks that the viewer can run a backward function by hand.',
    svg: () => pz() + hd('Your turn') +
      lc(80, 200, 'choose_back i32 true 0 0 1', { s: 34 }) + t(80, 260, '= ?', { s: 34, m: 1, c: 'd', w: 700 }) +
      codeL(80, 300, 640, ['if b then Return (ret, y) else Return (x, ret)'], { s: 18, c: 'd' }) +
      frag(1, box(80, 390, 240, 70, 'a', { l: 'Return (1, 0)', ls: 26, lm: 1, fo: 0.16 }) +
        t(350, 418, 'b = true: ret goes back to x; y keeps 0', { s: 19 }) + check(360, 458, 'g', 26) + t(382, 456, 'the Rust asserts: x == 1, y == 0', { s: 17, c: 'g', w: 600 })) });

  add({ s: 2, ti: 'A lens, with more than one target', b: '3',
    tech: 'Two slots x and y side by side (gold). A blue magnifier hovers over x: "get = forward". Step 1: a lilac pen writes back into x: "put = backward"; a dashed second pen over y: "or into y: a borrow may point into several places". Step 2: a band: "each backward function follows from the signature: one function at a time, no inlining, no whole-program analysis".',
    mo: ['Forward is a get.', 'Backward is a put, into one of several places.', 'Modular: from the signature, one function at a time.'],
    vo: "If you've met lenses, this will feel familiar. The forward function is a get: it focuses on one part of the data. {s1} The backward function is a put: it writes a new value back. The twist is that a Rust borrow can point into one of several places, so the put may have to update several inputs. {s2} And the shape of each backward function follows from the function's signature. So the translation is modular: there's no inlining, and no analysis of the whole program.",
    why: 'Connects the idea to a known pattern, and states why it scales: modularity.',
    svg: () => hd('A lens, with more than one target') +
      box(240, 170, 140, 90, 'a', { l: 'x', ls: 30, lm: 1 }) + box(620, 170, 140, 90, 'a', { l: 'y', ls: 30, lm: 1 }) +
      C_(310, 130, 34, 'b', 0.1, { sw: 3 }) + line(334, 154, 360, 180, 'b', { sw: 5 }) + t(310, 92, 'get = forward', { a: 'middle', s: 19, c: 'b', w: 700 }) +
      frag(1, arr(310, 340, 310, 268, 'v', { sw: 3 }) + t(310, 368, 'put = backward', { a: 'middle', s: 19, c: 'v', w: 700 }) +
        arr(690, 340, 690, 268, 'v', { sw: 3, dash: 1 }) + t(690, 368, 'or into y', { a: 'middle', s: 17, c: 'v' }) +
        t(500, 404, 'a borrow may point into several places', { a: 'middle', s: 16, c: 'd' })) +
      frag(2, box(60, 440, 880, 80, 'g', { fo: 0.07 }) + t(82, 474, 'each backward function follows from the signature', { s: 19, w: 700 }) +
        t(82, 502, 'one function at a time: no inlining, no whole-program analysis', { s: 16, c: 'g' })) });

  /* ============ S3 · Recursion ============ */
  const LN = ['enum List<T> { Cons(T, Box<List<T>>), Nil }', '', "fn list_nth_mut<'a, T>(l: &'a mut List<T>, i: u32) -> &'a mut T {", '    match l {', '        Nil => { panic!() }', '        Cons(x, tl) => { if i == 0 { x } else { list_nth_mut(tl, i - 1) } }', '    }', '}'];
  add({ s: 3, ti: 'A list, and a borrow into it', b: '4',
    tech: 'Rust panel across the top (8 lines, size 15): List with Cons(T, Box<List<T>>), and list_nth_mut. Below: a cons chain 1 → 2 → 3 → nil. Step 1: "list_nth_mut(&mut l, 2)" in mono; cell 3 lit rust, with a reference x hanging from it. Step 2: x: 3 → 4 (*x = *x + 1), then "assert!(sum(&l) == 7)" with a gold 7; a dim note "Box<T>: a uniquely owned heap pointer; it disappears too".',
    mo: ['A list, and a function that borrows element i.', 'Borrow element 2.', 'Add one; the list sums to 7.'],
    vo: "Now recursion and data structures. Here's a linked list, where each Cons cell holds a value and a box pointing to the rest. list_nth_mut walks down the list and returns a mutable reference to the element at index i, or panics if the list is too short. {s1} The test builds the list one, two, three, takes a reference to element two, the third one, and adds one through it. {s2} Then it checks that the list now sums to seven. Box, by the way, is a uniquely owned pointer to the heap. In the translation, it disappears just like the references do.",
    why: 'A recursive function that returns a borrow deep inside a data structure.',
    svg: () => {
      const cy = 350, cw = 92, gap = 34, cx3 = 120 + 2 * (cw + gap);
      return rcode(40, 56, 920, LN, { s: 15 }) +
        cons(120, cy, [1, 2, 3]) + t(120, cy - 20, 'l', { s: 20, m: 1, w: 700 }) +
        frag(1, t(560, cy - 20, 'list_nth_mut(&mut l, 2)', { s: 18, m: 1, c: 'b' }) + R_(cx3 - 4, cy - 4, cw + 8, 52, RU, 0.12, { rx: 9, sw: 2.5 }) +
          arr(cx3 + 30, cy + 110, cx3 + 30, cy + 52, RU) + t(cx3 + 30, cy + 134, 'x', { a: 'middle', s: 22, m: 1, c: RU, w: 700 })) +
        frag(2, t(cx3 + 120, cy + 110, '*x = *x + 1', { s: 17, m: 1 }) + t(cx3 + 120, cy + 140, 'assert!(sum(&l) == 7)', { s: 17, m: 1, c: 'g' }) +
          t(560, 524, 'Box<T>: a uniquely owned heap pointer. It disappears too.', { s: 15, c: 'd' }));
    } });

  const LB = ['let rec list_nth_mut_back (t : Type) (l : list_t t) (i : u32) (ret : t) : result (list_t t) =', '  match l with', '  | ListNil -> Fail', '  | ListCons x tl ->', '    match i with', '    | 0 -> Return (ListCons ret tl)', '    | _ -> i0 <-- u32_sub i 1;', '           l0 <-- list_nth_mut_back t tl i0 ret;', '           Return (ListCons x l0)'];
  add({ s: 3, ti: 'list_nth_mut_back rebuilds the list', b: '4',
    tech: 'F* panel (size 14, 9 lines) with list_nth_mut_back. Step 1: line 6 (| 0 -> Return (ListCons ret tl)) lit gold. Step 2: lines 7–9 lit lilac; beside them, three stacked levels i = 2, 1, 0, each putting its own cell back: "1 ·", "2 ·", "ret ·". Step 3: a lens strip at the bottom: list_nth_mut_fwd (get, blue) → + 1 → list_nth_mut_back (put, lilac).',
    mo: ['The backward function follows the same path.', 'At index 0: put ret in place.', 'Otherwise: recurse, then put this cell back.', 'The caller: get, add one, put back.'],
    vo: "Here's the backward function Aeneas generates. It follows the same path through the list as the forward one. {s1} When the index reaches zero, it puts ret in place of the old element, and keeps the tail. {s2} Otherwise it calls itself on the tail, with the index minus one, and then puts its own cell back on the front. So every level of the recursion rebuilds its own Cons cell on the way out. {s3} The caller uses the pair like a lens: get the element with the forward function, add one, and put it back with the backward function.",
    why: 'Shows that backward functions recurse, and rebuild data on the way out.',
    svg: () => {
      const s = 14, y = 56, lh = s * 1.45, ly = k => y + 36 + k * lh;
      const lev = (k, n, v, c) => box(700, 330 + k * 46, 60, 36, 'd', { l: `i = ${n}`, ls: 14, lm: 1, fo: 0.05 }) + box(770, 330 + k * 46, 120, 36, c, { l: v, ls: 16, lm: 1, fo: 0.12 });
      return codeL(40, y, 920, LB, { s, title: 'Aeneas output · F*, as in 2022' }) +
        frag(1, R_(46, ly(5) - 2, 908, lh, 'a', 0.16, { rx: 4, sw: 1.2 })) +
        frag(2, R_(46, ly(6) - 2, 908, 3 * lh, 'v', 0.14, { rx: 4, sw: 1.2 }) + t(700, 318, 'each level puts its own cell back', { s: 14, c: 'v', w: 600 }) +
          lev(0, 2, 'Cons 1 ·', 'v') + lev(1, 1, 'Cons 2 ·', 'v') + lev(2, 0, 'Cons ret ·', 'a')) +
        frag(3, box(40, 330, 190, 54, 'b', { l: 'list_nth_mut_fwd', ls: 14, lm: 1 }) + t(135, 404, 'get', { a: 'middle', s: 16, c: 'b', w: 700 }) +
          arr(234, 357, 300, 357, 'd') + box(304, 337, 70, 40, 'a', { l: '+ 1', ls: 17, lm: 1 }) + arr(378, 357, 444, 357, 'd') +
          box(448, 330, 200, 54, 'v', { l: 'list_nth_mut_back', ls: 14, lm: 1 }) + t(548, 404, 'put', { a: 'middle', s: 16, c: 'v', w: 700 }));
    } });

  add({ s: 3, ti: 'Pause: list_nth_mut_back [1; 2; 3] 2 4', b: '4.pause',
    tech: 'Pause beat. The question in large mono: list_nth_mut_back [1; 2; 3] 2 4, then "= ?". The countdown ring. Step 1 (after the gap): the answer [1; 2; 4] as a cons chain with the 4 gold; under it "1 + 2 + 4 = 7" with a green ✓ "the Rust test\'s assert".',
    mo: ['What does list_nth_mut_back [1; 2; 3] 2 4 give? (pause)', '[1; 2; 4], which sums to 7.'],
    vo: "Your turn. Take the list one, two, three. What does list-nth-mut-back give for index two, with ret equal to four? <gap 4> {s1} One, two, four. The first two levels keep their cells, one and two, and the last level puts four in place of three. And one plus two plus four is seven: the assert in the Rust test.",
    why: PAUSE + ' The question checks the recursive rebuild.',
    svg: () => pz() + hd('Your turn') +
      lc(80, 200, 'list_nth_mut_back [1; 2; 3] 2 4', { s: 32 }) + t(80, 260, '= ?', { s: 34, m: 1, c: 'd', w: 700 }) +
      frag(1, cons(80, 310, [1, 2, 4]) + R_(80 + 2 * 126 - 4, 306, 100, 52, 'a', 0.16, { rx: 9, sw: 2.5 }) +
        t(80, 430, '1 + 2 + 4 = 7', { s: 26, m: 1, w: 700 }) + check(330, 432, 'g', 30) + t(356, 428, 'the Rust test\'s assert', { s: 18, c: 'g', w: 600 })) });

  /* ============ S4 · No memory ============ */
  add({ s: 4, ti: 'LLBC: a small language close to MIR', b: '5',
    tech: 'Heading. Three Rust → LLBC rows: let y = x.0; → y := copy x.0 · let px = &mut x; → px := &mut x · let w = v; → w := move v (move/copy/&mut lilac). Step 1: a place (*px).f in large mono, bracketed: "base variable px" and "path: deref, then field f". Step 2: two chips: "structured if and match, like Rust" and "explicit moves and copies, like MIR". Step 3: a green band: "no addresses: an environment maps each variable to a value".',
    mo: ['Every use of a variable is explicit.', 'Places: a variable plus a path.', 'Structured control flow.', 'No addresses at all.'],
    vo: "To make this precise, the paper defines a small language, the Low-Level Borrow Calculus, or LLBC. It's close to MIR, the internal form the Rust compiler uses after desugaring. Every use of a variable is explicit: a move, a copy, or a borrow. {s1} And everything you read or write is a place: a base variable, plus a path of fields and dereferences. {s2} Unlike MIR, though, it keeps structured control flow, if and match, so the translation can follow the shape of the source. {s3} Then comes the key choice. The semantics has no memory addresses at all. An environment maps each variable to a value, and that's it.",
    why: 'The input language, and the one design choice everything rests on.',
    svg: () => {
      const rows = [['let y = x.0;', 'y := copy x.0'], ['let px = &mut x;', 'px := &mut x'], ['let w = v;', 'w := move v']];
      return hd('LLBC: the Low-Level Borrow Calculus') + t(60, 92, 'Rust', { s: 14, c: RU, w: 700 }) + t(420, 92, 'LLBC', { s: 14, c: 'v', w: 700 }) +
        rows.map(([a, b], i) => rl(60, 128 + i * 40, a, { s: 19 }) + arr(320, 122 + i * 40, 400, 122 + i * 40, 'd', { sw: 2 }) +
          t(420, 128 + i * 40, b.replace(/(copy|move|&mut)/, '{v|$1}'), { s: 19, m: 1 })).join('') +
        frag(1, t(60, 290, '(*px).f', { s: 34, m: 1, w: 700 }) + PA('M101 304 V314 H142 V304', 'b', { sw: 2 }) + t(101, 338, 'base variable', { s: 14, c: 'b', w: 600 }) +
          t(250, 280, 'a place: base variable px,', { s: 17, c: 'd' }) + t(250, 302, 'path: deref, then field f', { s: 17, c: 'd' })) +
        frag(2, pill(600, 250, 'structured if and match, like Rust', 'c', { s: 15, w: 340 }) + pill(600, 296, 'explicit moves and copies, like MIR', 'v', { s: 15, w: 340 })) +
        frag(3, box(60, 400, 880, 100, 'g', { fo: 0.07 }) + t(82, 440, 'No addresses, no pointer arithmetic.', { s: 22, w: 700 }) +
          t(82, 474, 'An environment maps each variable to a value.', { s: 18, c: 'g' }));
    } });

  const MB = ['let mut x = 0;', 'let mut px = &mut x;', 'let ppx = &mut px;'];
  add({ s: 4, ti: 'A mutable borrow takes the value with it', b: '5',
    tech: 'Left: three Rust lines; the current one lit. Right: the environment board (rows x, px, ppx). Opening: x ↦ 0. Step 1: line 2 lit; in x, the 0 fades and a lilac "loan ℓ" appears; px appears holding "borrow ℓ  0" (borrow blue, 0 gold). Step 2: line 3 lit; px\'s content becomes "loan ℓ′"; ppx holds "borrow ℓ′ (borrow ℓ 0)". Step 3: a band: "the value sits with whoever owns it now" and a dim line "(Stacked Borrows keeps it in x; here it moves)".',
    mo: ['x ↦ 0.', 'px borrows x: the 0 moves into px.', 'ppx borrows px: it moves again.', 'The value sits with its current owner.'],
    vo: "Here's how a mutable borrow looks. After let x equal zero, x maps to zero. {s1} Now px borrows x mutably. The zero moves into px, wrapped in a borrow with a fresh name, loan L. And x is left holding just a marker: loaned out, under L. {s2} Borrow px in turn, and the zero moves again. ppx now holds a borrow of a borrow of zero, and px is loaned out too. {s3} So the value always sits with whoever currently owns it, and you can read it right there, without chasing pointers. That's what makes the translation simple.",
    why: 'The semantics\' unusual move: the value travels with the mutable borrow.',
    svg: () => {
      const bx = 420, Y = [110, 180, 250];
      return hd('A mutable borrow takes the value with it') + rcode(40, 90, 330, MB, { s: 18 }) +
        vrow(bx, Y[0], 'x', null, { w: 400 }) + fragOut(1, vval(bx, Y[0], '{a|0}')) +
        frag(1, vval(bx, Y[0], '{v|loan ℓ}') + vrow(bx, Y[1], 'px', null, { w: 400 }) + fragOut(2, vval(bx, Y[1], '{b|borrow ℓ}  {a|0}')) + frag(2, vval(bx, Y[1], '{v|loan ℓ′}'))) +
        frag(2, vrow(bx, Y[2], 'ppx', '{b|borrow ℓ′} ( {b|borrow ℓ}  {a|0} )', { w: 400 })) +
        frag(3, box(40, 360, 920, 110, 'g', { fo: 0.07 }) + t(62, 400, 'The value sits with whoever owns it now.', { s: 22, w: 700 }) +
          t(62, 432, 'Read it right there: no pointers to chase.', { s: 18, c: 'g' }) + t(62, 458, '(Stacked Borrows, a memory model for Rust, keeps it in x; here it moves.)', { s: 14, c: 'd' }));
    } });

  const SB2 = ['let x = (0, 1);', 'let px1 = &x;', 'let px2 = &x;'];
  add({ s: 4, ti: 'Shared borrows leave the value in place', b: '5',
    tech: 'Left: three Rust lines. Right: board rows x, px1, px2. Opening: x ↦ (0, 1). Step 1: x becomes "loans ℓ · (0, 1)"; px1 ↦ "shared ℓ", with a dashed arrow back to x. Step 2: x becomes "loans ℓ, ℓ′ · (0, 1)"; px2 ↦ "shared ℓ′", dashed arrow: "to read, look up who holds ℓ′". Step 3: a small tree diagram and "no cycles: the ownership graph is a tree"; dim: "unsafe could make cycles: out of scope (RustBelt is the complement)".',
    mo: ['x ↦ (0, 1).', 'px1: a shared borrow; the value stays.', 'px2: another loan in the set.', 'Always a tree, so no unsafe.'],
    vo: "Shared borrows work the other way round. Many of them can exist at once, and they only allow reading. So here, the value stays with x. {s1} px1 holds a shared borrow, L, and x records that L is one of its loans. {s2} A second shared borrow adds L-prime to the set. To read through px2, you look up who holds that loan, and read the value there. {s3} Because Rust allows no cycles, this ownership graph is always a tree. That's also why Aeneas leaves unsafe code out: unrestricted aliasing could make cycles, and this representation can't express them. For unsafe code, tools like RustBelt are the complement.",
    why: 'Completes the value vocabulary, and explains the scope: safe Rust only.',
    svg: () => {
      const bx = 420, Y = [96, 166, 236];
      return hd('Shared borrows leave the value in place') + rcode(40, 90, 330, SB2, { s: 18 }) +
        vrow(bx, Y[0], 'x', null, { w: 400 }) + fragOut(1, vval(bx, Y[0], '{a|(0, 1)}')) +
        frag(1, fragOut(2, vval(bx, Y[0], '{v|loans ℓ} · {a|(0, 1)}')) + vrow(bx, Y[1], 'px1', '{b|shared ℓ}', { w: 220 }) +
          PA(`M${bx + 300} ${Y[1] + 22} Q${bx + 380} ${Y[1] - 10} ${bx + 330} ${Y[0] + 44}`, 'b', { sw: 2, dash: 1 })) +
        frag(2, vval(bx, Y[0], '{v|loans ℓ, ℓ′} · {a|(0, 1)}') + vrow(bx, Y[2], 'px2', '{b|shared ℓ′}', { w: 220 }) +
          PA(`M${bx + 300} ${Y[2] + 22} Q${bx + 440} ${Y[2] - 40} ${bx + 400} ${Y[0] + 44}`, 'b', { sw: 2, dash: 1 }) + t(bx + 300, Y[2] + 76, 'to read: look up who holds ℓ′', { s: 15, c: 'b' })) +
        frag(3, C_(100, 380, 12, 'g', 0.3) + [[60, 440], [140, 440], [110, 500], [170, 500]].map(([x, y], i) => line(i < 2 ? 100 : 140, i < 2 ? 392 : 452, x, y - 12, 'g', { sw: 2 }) + C_(x, y, 12, 'g', 0.3)).join('') +
          t(220, 420, 'No cycles: the ownership graph is always a tree.', { s: 20, w: 700 }) +
          t(220, 452, 'unsafe code could build cycles, so it is out of scope.', { s: 16, c: 'd' }) + t(220, 478, 'RustBelt, which proves unsafe code, is the complement.', { s: 16, c: 'd' }));
    } });

  /* ============ S5 · Borrow checker ============ */
  add({ s: 5, ti: 'What the rules forbid', b: '6',
    tech: 'Board: x ↦ loan ℓ, px ↦ borrow ℓ 0 (top left). Steps 1–3: three rows, each a mono statement with a rose ✗ and a reason: &mut x ("x is already loaned"), move x ("can\'t move a loaned value"), x = 5 ("can\'t overwrite a value that is loaned out"). Step 4: a green band: "each rule only looks at the values: no lifetimes in sight".',
    mo: ['x is loaned to px.', 'No second &mut x.', 'No moving x.', 'No overwriting x.', 'The rules look at values, not lifetimes.'],
    vo: "The rules of the semantics say what you may do with these values, and together they act as a borrow checker. Say x is loaned out to px. {s1} You can't borrow x mutably again: it's already loaned. {s2} You can't move x away while the loan is outstanding. {s3} And you can't overwrite x, because a value that's loaned out can't be replaced. {s4} Each rule just looks at the values in the environment. There are no lifetimes in sight.",
    why: 'The semantics doubles as a borrow checker, defined on values.',
    svg: () => {
      const R = [['&mut x', 'x is already loaned'], ['move x', 'you can\'t move a value that is loaned'], ['x = 5', 'you can\'t overwrite a value that is loaned out']];
      return hd('What the rules forbid') + vrow(40, 80, 'x', '{v|loan ℓ}', { w: 200 }) + vrow(330, 80, 'px', '{b|borrow ℓ}  {a|0}', { w: 240 }) +
        R.map(([a, b], i) => frag(i + 1, R_(40, 160 + i * 74, 920, 60, 'r', 0.05, { rx: 8, sw: 1.4 }) + cross(80, 202 + i * 74, 'r', 30) + t(120, 200 + i * 74, a, { s: 22, m: 1, w: 700 }) + t(320, 199 + i * 74, b, { s: 19 }))).join('') +
        frag(4, box(40, 400, 920, 80, 'g', { fo: 0.07 }) + t(62, 434, 'Each rule only looks at the values in the environment.', { s: 20, w: 700 }) + t(62, 462, 'no lifetimes in sight', { s: 17, c: 'g' }));
    } });

  const EL = ['let mut x = 0;', 'let px = &mut x;', '*px = *px + 0;', 'assert!(x == 0);'];
  add({ s: 5, ti: 'Ending a borrow, lazily', b: '6',
    tech: 'Left: four Rust lines, the assert lit. Right: board x ↦ loan ℓ, px ↦ borrow ℓ 0. Step 1: a rose ring on x: "assert wants x, but x is loaned". Step 2: reorganise: the 0 fades out of px and into x; px ↦ ⊥ (grey, "unusable"); caption "end a borrow only when someone needs the value back". Step 3: two dim notes: "reassigning a reference keeps the old borrow as a ghost value" · "two-phase borrows: reserved borrows, which become mutable once the others have ended".',
    mo: ['Borrows end only when needed.', 'The assert needs x.', 'Reorganise: the 0 goes home; px is ⊥.', 'Ghost values; reserved borrows.'],
    vo: "And how does a borrow end? Not at a fixed point in the code. The semantics ends a borrow lazily, only when someone needs the value back. {s1} Here, the assert wants to read x, but x is loaned out. {s2} So the environment is reorganised: the zero goes back into x, and px becomes unusable, marked with a bottom symbol. {s3} Two more details make real Rust fit. When you overwrite a reference, the old borrow is kept as a ghost value, so no ownership information is lost. And the compiler's two-phase borrows become reserved borrows, which turn into ordinary mutable borrows once the other borrows have ended.",
    why: 'Shows the reorganisation step, which later becomes the backward call.',
    svg: () => {
      const bx = 420;
      return hd('Ending a borrow, lazily') + rcode(40, 90, 330, EL, { s: 18 }) + R_(44, 90 + 16 + 3 * 26.1 - 1, 322, 26, 'a', 0.14, { rx: 4, sw: 1.2 }) +
        vrow(bx, 100, 'x', null, { w: 300 }) + fragOut(2, vval(bx, 100, '{v|loan ℓ}')) + frag(2, vval(bx, 100, '{a|0}')) +
        vrow(bx, 170, 'px', null, { w: 300 }) + fragOut(2, vval(bx, 170, '{b|borrow ℓ}  {a|0}')) + frag(2, vval(bx, 170, '{d|⊥   unusable}')) +
        frag(1, fragOut(2, C_(bx + 110, 122, 40, 'r', 0, { sw: 2.5 }) + t(bx + 170, 128, 'assert wants x, but x is loaned', { s: 16, c: 'r', w: 600 }))) +
        frag(2, arr(bx + 230, 186, bx + 140, 140, 'a', { sw: 2.5 }) + t(40, 300, 'End a borrow only when someone needs the value back.', { s: 20, c: 'g', w: 700 })) +
        frag(3, box(40, 350, 920, 140, 'd', { fo: 0.04 }) + t(62, 388, 'ghost values', { s: 17, c: 'p', w: 700 }) + t(220, 388, 'reassigning a reference keeps the old borrow, out of reach,', { s: 16 }) +
          t(220, 412, 'so no ownership information is lost', { s: 16 }) +
          t(62, 456, 'reserved borrows', { s: 17, c: 'p', w: 700 }) + t(220, 456, 'the compiler\'s two-phase borrows: they become mutable', { s: 16 }) + t(220, 480, 'once the other borrows have ended', { s: 16 }));
    } });

  /* ============ S6 · Calls without looking inside ============ */
  add({ s: 6, ti: 'Unknown values, refined by match', b: '7',
    tech: 'Heading. Left: fn f(mut o: Option<i32>) and match o { None => … Some(..) => … }. Right: board o ↦ σ : Option i32 (σ grey italic). Step 1: the board splits into two: "None branch: o ↦ None" and "Some branch: o ↦ Some σ′". Step 2: a band: "refining the unknown keeps borrows exact: inside Some, nobody can switch o to None while the inside is borrowed".',
    mo: ['Parameters are unknown: symbolic values.', 'A match refines them, branch by branch.', 'Refinement keeps borrows of the inside sound.'],
    vo: "Now, function calls. The translation works one function at a time, so inside a function, the parameters are unknown. They become symbolic values, written sigma: we know their type, but not their value. {s1} A match refines them. In the None branch, sigma is None. In the Some branch, sigma becomes Some of a fresh unknown, sigma-prime. {s2} That refinement matters for soundness. Once you're in the Some branch and you borrow the inside, nobody can switch the outside to None while that borrow lives.",
    why: 'Introduces symbolic values, needed for the caller\'s side of a call.',
    svg: () => hd('Unknown values, refined by match') +
      rcode(40, 90, 400, ['fn f(mut o: Option<i32>) {', '    match o {', '        None => { … }', '        Some(v) => { … }', '    }', '}'], { s: 18 }) +
      vrow(480, 100, 'o', `${SG}{d| : Option i32}`, { w: 300, it: 1 }) +
      frag(1, arr(560, 154, 520, 210, 'v') + arr(720, 154, 760, 210, 'v') +
        box(470, 214, 210, 70, 'v', { fo: 0.06 }) + t(486, 238, 'None branch', { s: 13, c: 'v', w: 700 }) + t(486, 268, 'o ↦ None', { s: 19, w: 600 }) +
        box(700, 214, 260, 70, 'v', { fo: 0.06 }) + t(716, 238, 'Some branch', { s: 13, c: 'v', w: 700 }) + t(716, 268, 'o ↦ Some σ′', { s: 19, w: 600 })) +
      frag(2, box(40, 380, 920, 110, 'g', { fo: 0.07 }) + t(62, 418, 'Refining the unknown keeps borrows exact.', { s: 21, w: 700 }) +
        t(62, 450, 'Inside Some, while v is borrowed, nobody can switch o to None.', { s: 17, c: 'g' })) });

  const CC = ['let px = &mut x; let py = &mut y;', 'let pz = choose(true, move px, move py);', '*pz = *pz + 1;', 'assert!(x == 1);'];
  add({ s: 6, ti: 'A call is a bag of borrows', b: '7',
    tech: 'Left: four Rust lines (the caller of choose). Right: board x ↦ loan ℓx, y ↦ loan ℓy. Step 1: a gold bag "A(ρ)" appears holding "borrow ℓx 0", "borrow ℓy 0", "loan ℓr"; pz ↦ "borrow ℓr σ" with a dashed tie to the loan in the bag; caption "a region abstraction: what the call consumed, and what it produced". Step 2: pz\'s σ becomes σ′ ("*pz = *pz + 1: the bag doesn\'t care").',
    mo: ['x and y are lent out.', 'The call: the borrows go into a bag; pz borrows from it.', 'Writing through pz changes σ to σ′.'],
    vo: "At a call, the caller can't look inside choose. It only has the type, which says: two borrows go in, one comes out, all in one region, rho. So Aeneas makes a region abstraction: a bag. {s1} The bag takes ownership of the two borrows, of x and of y. And pz gets a borrow of a fresh unknown, sigma, which the bag has loaned out. A bag holds what the call consumed, and what it produced. {s2} Adding one through pz just turns sigma into sigma-prime. The bag doesn't care.",
    why: 'The paper\'s key abstraction, built on the example the viewer already knows.',
    svg: () => {
      const bx = 470;
      return hd('A call is a bag of borrows') + rcode(40, 90, 410, CC, { s: 16 }) +
        vrow(bx, 90, 'x', '{v|loan ℓx}', { w: 170 }) + vrow(bx + 240, 90, 'y', '{v|loan ℓy}', { w: 170 }) +
        frag(1, bag(bx + 60, 180, 300, 140, 'A(ρ)', ['{b|borrow ℓx} {a|0}', '{b|borrow ℓy} {a|0}', '{v|loan ℓr}']) +
          vrow(bx - 20, 360, 'pz', null, { w: 220 }) + fragOut(2, vval(bx - 20, 360, `{b|borrow ℓr} ${SG}`)) + frag(2, vval(bx - 20, 360, '{b|borrow ℓr} {d|σ′}')) +
          PA(`M${bx + 240} 382 Q${bx + 330} 382 ${bx + 160} 290`, 'v', { sw: 2, dash: 1 }) +
          t(40, 470, 'a region abstraction: what the call consumed (borrows), and what it produced (loans)', { s: 17, c: 'a', w: 600 })) +
        frag(2, t(bx + 290, 388, '*pz = *pz + 1', { s: 15, m: 1 }) + t(bx + 290, 410, 'the bag doesn\'t care', { s: 14, c: 'd' }));
    } });

  add({ s: 6, ti: 'Opening the bag', b: '7',
    tech: 'Same board, continued: x ↦ loan ℓx, y ↦ loan ℓy, bag A(ρ) with borrow ℓx 0, borrow ℓy 0, loan ℓr; pz ↦ borrow ℓr σ′. Step 1: pz becomes ⊥; in the bag, "loan ℓr" becomes "σ′". Step 2: the bag fades (dashed); two ghost rows appear: "borrow ℓx σx", "borrow ℓy σy" (σs grey) with "fresh: we don\'t know which one changed". Step 3: ℓx ends: x ↦ σx. Step 4: a band: "σx is what the backward function computes: opening a bag = calling choose_back".',
    mo: ['The assert needs x.', 'pz is given back: σ′ returns to the bag.', 'The bag opens: fresh σx, σy.', 'ℓx ends: x ↦ σx.', 'Opening a bag is calling the backward function.'],
    vo: "Now the assert needs x. First, pz is given up: its value, sigma-prime, goes back into the bag. {s1} With nothing left on loan, the bag itself can end. It hands back the borrows of x and y, but with fresh unknowns, sigma-x and sigma-y. From the outside, we can't tell which one choose changed, so both might have. {s2} Then the borrow of x ends, and x holds sigma-x. {s3} And what is sigma-x? Exactly what the backward function computes. {s4} That's the whole connection: opening a bag in the semantics is a call to a backward function in the code.",
    why: 'The heart of modularity: the bag returns fresh values, and the backward function says what they are.',
    svg: () => {
      const bx = 470;
      return hd('Opening the bag') + vrow(40, 90, 'x', null, { w: 220 }) + fragOut(3, vval(40, 90, '{v|loan ℓx}')) + frag(3, vval(40, 90, '{d|σx}')) +
        vrow(40, 150, 'y', '{v|loan ℓy}', { w: 220 }) +
        vrow(40, 210, 'pz', null, { w: 220 }) + fragOut(1, vval(40, 210, '{b|borrow ℓr} {d|σ′}')) + frag(1, vval(40, 210, '{d|⊥}')) +
        fragOut(2, bag(bx, 100, 300, 140, 'A(ρ)', ['{b|borrow ℓx} {a|0}', '{b|borrow ℓy} {a|0}']) + fragOut(1, t(bx + 20, 204, '{v|loan ℓr}', { s: 17, w: 600 })) + frag(1, t(bx + 20, 204, '{d|σ′}', { s: 17, w: 600 }))) +
        frag(2, bag(bx, 100, 300, 140, 'A(ρ)', [], { dash: 1, c: 'd' }) + t(bx + 150, 180, 'ended', { a: 'middle', s: 18, c: 'd' }) +
          fragOut(3, vrow(bx - 20, 270, 'x′', '{b|borrow ℓx} {d|σx}', { w: 220 })) + vrow(bx - 20, 330, 'y′', '{b|borrow ℓy} {d|σy}', { w: 220 }) +
          t(bx + 300, 300, 'fresh values:', { s: 16, c: 'd', w: 700 }) + t(bx + 300, 324, 'we can\'t tell which', { s: 15, c: 'd' }) + t(bx + 300, 346, 'one choose changed', { s: 15, c: 'd' })) +
        frag(3, arr(bx + 60, 292, 300, 112, 'a', { sw: 2 })) +
        frag(4, box(40, 420, 920, 96, 'v', { fo: 0.08 }) + t(62, 456, 'σx is what the backward function computes.', { s: 21, w: 700 }) +
          t(62, 490, 'opening a bag in the semantics = calling choose_back in the code', { s: 18, c: 'v' }));
    } });

  add({ s: 6, ti: 'One bag per region', b: '7',
    tech: 'Top: rl swap : ((&\'α mut u32, &\'β mut u32)) -> (&\'β mut u32, &\'α mut u32). Two bags A(α) and A(β), each holding only its half: A(α): borrow ℓx 0 · its loan of the second result; A(β): borrow ℓy 0 · its loan of the first. Step 1: a card "a magic wand: the call gives you a result and a wand; give the result back, get back what you lent". Step 2: a dim strip "in 2022: no loops (recursion fine) · no borrows nested in signatures · no borrows inside type definitions".',
    mo: ['Several regions: one bag each.', 'A bag is a magic wand.', 'The 2022 limits of the symbolic semantics.'],
    vo: "When a function's type has several regions, there's one bag per region. swap takes a pair of borrows, in regions alpha and beta, and returns them the other way round. Aeneas splits the argument and the result by region, so each bag holds only its own part. {s1} If you know separation logic, a bag is a magic wand: the call gives you a result plus a wand, and giving the result back gets you back what you lent. {s2} In 2022, this symbolic semantics had limits: no loops, though recursion was fine; no borrows nested inside function signatures; and no borrows stored inside type definitions.",
    why: 'Generalises the bag, names the separation-logic analogy, and states the limits honestly.',
    svg: () => hd('One bag per region') +
      rl(40, 104, "swap : ((&'α mut u32, &'β mut u32)) -> (&'β mut u32, &'α mut u32)", { s: 19 }) +
      bag(60, 150, 400, 110, 'A(α)', ['{b|borrow ℓx} {a|0}', '{v|loan} of the second result']) +
      bag(540, 150, 400, 110, 'A(β)', ['{b|borrow ℓy} {a|0}', '{v|loan} of the first result']) +
      frag(1, box(60, 300, 880, 80, 'a', { fo: 0.07 }) + t(82, 334, 'a magic wand', { s: 19, c: 'a', w: 700 }) +
        t(82, 362, 'the call gives you a result and a wand: give the result back, get back what you lent', { s: 16 })) +
      frag(2, box(60, 410, 880, 100, 'd', { fo: 0.04, dash: 1 }) + t(82, 444, 'in 2022, the symbolic semantics had limits', { s: 16, c: 'p', w: 700 }) +
        t(82, 476, 'no loops (recursion was fine)  ·  no borrows nested in signatures  ·  no borrows inside types', { s: 16, c: 'd' })) });

  /* ============ S7 · From bags to code ============ */
  add({ s: 7, ti: 'Writing code while walking forward', b: '8',
    tech: 'Two tracks. Top track (slate): events along a line: "call: a bag appears" (step 1), "z ← i + 1" (step 2), "end: the bag opens" (step 3). Bottom track: an F* panel whose lines appear in step: i <-- choose_fwd i32 true 0 0; (blue, step 1) · z <-- i32_add i 1; (step 2) · (x0, y0) <-- choose_back i32 true 0 0 z; (lilac, step 3). Dotted links from each event to its line. Caption: "bags are opened lazily: only when something needs their values".',
    mo: ['One pass, writing code as it goes.', 'A call: a bag, and a forward call.', 'Plain operations stay plain, but checked.', 'A bag opens: a backward call.'],
    vo: "Now the translation itself. Aeneas walks through the function once, running the symbolic semantics, and writing code as it goes. {s1} A call creates a bag, and writes a call to the forward function, binding its result. {s2} Plain operations, like the addition, become checked operations. {s3} And whenever a bag is opened, it writes a call to the backward function, passing the original arguments, and the values being given back. Bags are opened lazily, only when something needs the values they hold.",
    why: 'Puts the two halves together: the semantics drives the code generator.',
    svg: () => {
      const ev = [[200, 'call: a bag appears', 'a'], [500, 'z := i + 1', 'i'], [800, 'end: the bag opens', 'v']];
      const L = ['i <-- choose_fwd i32 true 0 0;', 'z <-- i32_add i 1;', '(x0, y0) <-- choose_back i32 true 0 0 z;'];
      return hd('Writing code while walking forward') + t(40, 98, 'the symbolic semantics', { s: 14, c: 'd', w: 700 }) + line(60, 160, 940, 160, 's', { sw: 2 }) +
        t(960, 296, 'the code it writes', { a: 'end', s: 14, c: 'd', w: 700 }) + R_(40, 306, 920, 150, 's', 0.06, { rx: 10, sw: 1.6 }) +
        ev.map(([x, l, c], i) => frag(i + 1, C_(x, 160, 10, c === 'i' ? 's' : c, 0.6) + t(x, 136, l, { a: 'middle', s: 17, c: c === 'i' ? 'i' : c, w: 700 }) +
          PA(`M${x} 172 L${x} 210 L${120 + i * 40} 300`, 'd', { sw: 1.5, dash: 1 }) +
          lc(60, 346 + i * 40, L[i], { s: 19 }))).join('') +
        cap(40, 500, 'bags are opened lazily: only when something needs the values they hold', { s: 16 });
    } });

  add({ s: 7, ti: 'Types, matches, and the callee\'s side', b: '8',
    tech: 'Top left: a small table: &mut T → T · &T → T · Box<T> → T (Rust rust-orange, result teal). Step 1: right: "match on a known constructor ⇒ no match in the code · on an unknown ⇒ a real match, fresh names as pattern variables". Step 2: a callee strip: choose\'s body run with ret coming in; the true branch: ret lands where x\'s borrow was, y unchanged ⇒ "Return (ret, y)" (lilac). Step 3: a dim strip "in 2022: code after an if or match was copied into each branch".',
    mo: ['Borrows and boxes vanish from types.', 'Known constructors: no match; unknown: a real one.', 'Backward functions: run the body with ret coming back.', 'A 2022 limitation: branches weren\'t merged.'],
    vo: "The types barely change. A mutable borrow of T becomes T. A shared borrow of T becomes T. And a box of T becomes T. {s1} A match on a value whose constructor is already known produces no match at all. On an unknown, it produces a real match, with the fresh names as pattern variables. {s2} And the backward functions? Aeneas makes them the same way, by running each function's own body, with ret coming back in from the caller's side. For choose, ret lands where x's borrow was, y comes back unchanged, and the bag closes holding ret and y. {s3} One limitation in 2022: the code after an if or a match was copied into each branch. The authors call merging the branches back together a well-understood problem, to be solved later.",
    why: 'The remaining translation rules, kept to pictures, and the honest 2022 caveat.',
    svg: () => {
      const T = [['&mut T', 'T'], ['&T', 'T'], ['Box<T>', 'T']];
      return hd('Types, matches, and the callee\'s side') + T.map(([a, b], i) => rl(60, 112 + i * 42, a, { s: 21 }) + arr(200, 105 + i * 42, 260, 105 + i * 42, 'd', { sw: 2 }) + t(280, 112 + i * 42, b, { s: 21, m: 1, c: 'c', w: 700 })).join('') +
        frag(1, box(420, 80, 540, 120, 'v', { fo: 0.05 }) + t(440, 112, 'match on a known constructor', { s: 16, w: 700 }) + t(700, 112, '⇒ no match at all', { s: 16, c: 'v' }) +
          t(440, 146, 'match on an unknown', { s: 16, w: 700 }) + t(700, 146, '⇒ a real match,', { s: 16, c: 'v' }) + t(700, 170, 'fresh names as patterns', { s: 16, c: 'v' })) +
        frag(2, box(40, 236, 920, 130, 'v', { fo: 0.06 }) + t(62, 266, 'the callee\'s side: run choose\'s body, with ret coming back in', { s: 17, c: 'v', w: 700 }) +
          rl(62, 304, 'if b { return x; }', { s: 19 }) + arr(300, 298, 360, 298, 'd') + t(380, 304, 'ret lands where x\'s borrow was; y unchanged', { s: 17 }) +
          t(62, 344, '⇒', { s: 19, c: 'd', w: 700 }) + lc(92, 344, 'Return (ret, y)', { s: 19 })) +
        frag(3, box(40, 400, 920, 90, 'd', { fo: 0.04, dash: 1 }) + t(62, 434, 'in 2022: the code after an if or a match was copied into each branch', { s: 17, c: 'p', w: 600 }) +
          t(62, 464, 'merging branches back together was left for later', { s: 16, c: 'd' }));
    } });

  /* ============ S8 · Building it ============ */
  add({ s: 8, ti: 'Charon and Aeneas', b: '9',
    tech: 'A pipeline: lib.rs (rust) → Charon (paper box; "a Rust compiler plugin · 9.5k lines of Rust") → .llbc file (lilac) → Aeneas (paper box; "OCaml · 13.5k lines"). Step 1: Aeneas splits into two lanes: concrete ("runs a closed program to its value") and symbolic ("writes the translation, and checks borrows on the way"). Step 2: a green strip: "trusted, not proven: but after every rule it checks invariants (well-typed, borrows consistent, …)".',
    mo: ['Charon: MIR to LLBC.', 'Aeneas: one interpreter, two modes.', 'Trusted, but checked after every rule.'],
    vo: "The implementation has two parts. Charon is a plugin for the Rust compiler. It turns the compiler's MIR into LLBC, sorting the definitions and grouping mutually recursive ones, and writes the result to a file. It's meant to be reused by other tools too. {s1} Aeneas, written in OCaml, reads that file. It has one interpreter, with two modes. The concrete mode runs a closed program to its value. The symbolic mode produces the translation, and along the way, it acts as a borrow checker of its own. {s2} The tool is trusted, not proven correct. But after every single rule, it checks a long list of invariants: the environment is well typed, the borrows are consistent, and so on.",
    why: 'Grounds the theory in the two real tools, and how much to trust them.',
    svg: () => {
      const y = 110, fl = (x, n, c) => doc(x, y, 110, 100, null, null, { c }) + t(x + 14, y + 40, n, { s: 16, m: 1, c, w: 700 });
      return hd('Charon and Aeneas') + fl(40, 'lib.rs', RU) + arr(156, y + 50, 194, y + 50, 'd') +
        box(198, y + 5, 180, 90, 'p', { fo: 0.08, l: 'Charon', ls: 22, lw: 700 }) + t(288, y + 124, 'a Rust compiler plugin', { a: 'middle', s: 14, c: 'd' }) + t(288, y + 144, '9.5k lines of Rust', { a: 'middle', s: 14, c: 'd' }) +
        arr(382, y + 50, 420, y + 50, 'd') + fl(424, '.llbc', 'v') + arr(540, y + 50, 578, y + 50, 'd') +
        box(582, y + 5, 180, 90, 'p', { fo: 0.08, l: 'Aeneas', ls: 22, lw: 700 }) + t(672, y + 124, 'OCaml · 13.5k lines', { a: 'middle', s: 14, c: 'd' }) +
        frag(1, arr(766, y + 30, 820, y - 10, 'a') + box(824, y - 40, 150, 60, 'a', { fo: 0.08, l: 'concrete', ls: 17 }) + t(899, y + 38, 'runs a program', { a: 'middle', s: 13, c: 'a' }) +
          arr(766, y + 70, 820, y + 110, 'b') + box(824, y + 90, 150, 60, 'b', { fo: 0.08, l: 'symbolic', ls: 17 }) + t(899, y + 168, 'writes the translation,', { a: 'middle', s: 13, c: 'b' }) + t(899, y + 186, 'checks borrows too', { a: 'middle', s: 13, c: 'b' })) +
        frag(2, box(40, 360, 920, 110, 'g', { fo: 0.07 }) + t(62, 398, 'Trusted, not proven correct.', { s: 21, w: 700 }) +
          t(62, 430, 'But after every rule it checks invariants: well-typed environment, consistent borrows, …', { s: 17, c: 'g' }));
    } });

  add({ s: 8, ti: 'No annotations in the Rust', b: '9',
    tech: 'Heading "No annotations in the Rust code". Steps 1–3: three cards: Termination (a decreases clause pointing at a lemma "you prove in your own file"); Opaque modules ("functions become declarations; you write lemmas about them; external dependencies too"); I/O ("a monad that combines the outside world with failure").',
    mo: ['Nothing to add to the Rust.', 'Termination: a lemma in your own file.', 'Opaque modules and dependencies: declared, with your lemmas.', 'I/O: a world-and-error monad.'],
    vo: "Aeneas asks for no annotations in the Rust code. Instead, three mechanisms connect the generated code to your own proofs. {s1} For recursive functions, the output refers to a termination lemma, which you prove in a separate file that you maintain. {s2} Modules can be marked opaque. Their functions are then only declared, and you write lemmas about how they behave. External dependencies are handled the same way. {s3} And for input and output, the generated code can run in a monad that combines the outside world with failure.",
    why: 'How the generated code meets the user\'s own proofs, without touching the source.',
    svg: () => hd('No annotations in the Rust code') +
      [['termination', 'b', ['recursive functions refer', 'to a termination lemma,', 'proved in your own file']], ['opaque modules', 'v', ['functions are only declared;', 'you state lemmas about them;', 'external dependencies too']], ['input and output', 'a', ['a monad that combines', 'the outside world', 'with failure']]].map(([n, c, ls], i) =>
        frag(i + 1, box(40 + i * 310, 120, 290, 240, c, { fo: 0.07 }) + t(62 + i * 310, 160, n, { s: 21, c, w: 800 }) + ls.map((l, k) => t(62 + i * 310, 210 + k * 30, l, { s: 17 })).join(''))).join('') +
      cap(40, 420, 'Aeneas generates the code; your lemmas live beside it.', { s: 17 }) });

  add({ s: 8, ti: 'Since then', b: '9',
    tech: 'A two-column card: "2022" (dim) | "today" (green). Rows land one per step: backend F* | Lean, the most mature; loops: none | each loop becomes an auxiliary _loop function; traits: none | Lean type classes; _fwd + _back | one function returning the value and a backward closure: Result (T × (T → …)).',
    mo: ['Aeneas, 2022 and today.', 'Lean is the main backend.', 'Loops.', 'Traits.', 'One function with a backward closure.'],
    vo: "That's Aeneas as it was in 2022. Several of those limits have since been lifted. {s1} The main backend today is Lean, not F-star. {s2} Loops are supported: each one becomes an auxiliary loop function. {s3} Traits are supported too, and become type classes. {s4} And the forward and backward functions now come out as one function, which returns the value together with a backward closure. It's still the same lens: a get, and a set.",
    why: 'Keeps the video honest about what has changed since the paper.',
    svg: () => {
      const R = [['backend: F*', 'Lean, the most mature backend'], ['loops: not yet', 'each loop becomes a _loop function'], ['traits: not yet', 'Lean type classes'], ['_fwd and _back', 'one function: a value and a backward closure']];
      return hd('Since then') + t(60, 104, '2022', { s: 18, c: 'd', w: 800 }) + t(380, 104, 'today', { s: 18, c: 'g', w: 800 }) + line(40, 118, 960, 118, 'k', { sw: 1.5 }) +
        R.map(([a, b], i) => frag(i + 1, t(60, 162 + i * 70, a, { s: 19, c: 'd' }) + arr(300, 156 + i * 70, 360, 156 + i * 70, 'd', { sw: 2 }) + t(380, 162 + i * 70, b, { s: 19, w: 600 }))).join('') +
        frag(4, lc(380, 196 + 3 * 70, 'Result (T × (T → …))', { s: 19 }) + t(660, 196 + 3 * 70, 'still a lens: get and set', { s: 16, c: 'g' }));
    } });

  /* ============ S9 · Results ============ */
  add({ s: 9, ti: 'A verified hash table', b: '10',
    tech: 'Left: a hash table: a column of 5 slots, each with a short chain of cells (keys gold). "201 lines of Rust · resizing · insert, get, get_mut, remove". Right, steps 1–3: the insert lemma in plain clauses: (1, rose) "fails only if the key is new and the table already holds usize_max entries"; (2) "otherwise: the invariant holds · key ↦ value · other keys unchanged"; (3) "size + 1 exactly when the key was new".',
    mo: ['A resizing hash table, proved to behave like a map.', 'When insert may fail.', 'What insert guarantees.', 'How the size changes.'],
    vo: "Now the payoff. The main case study is a hash table: resizing, with insert, get, get-mut and remove, where each bucket is a linked list. It's two hundred and one lines of Rust, and they proved that it behaves like a map. {s1} Here's what the insert lemma says. Insert fails only if the key is new, and the table already holds the maximum number of entries. {s2} Otherwise, the invariant still holds, the key maps to the value, and every other key is unchanged. {s3} And the size goes up by one, exactly when the key was new. Most of the work was about resizing and overflow, not memory.",
    why: 'A real data structure, and a precise statement of what was proved.',
    svg: () => {
      const ch = [2, 0, 3, 1, 2];
      let ht = '';
      ch.forEach((n, i) => { const y = 110 + i * 64; ht += R_(60, y, 50, 46, 's', 0.08, { rx: 5 }); for (let k = 0; k < n; k++) ht += arr(k ? 178 + (k - 1) * 70 : 110, y + 23, 130 + k * 70, y + 23, 'd', { sw: 1.8, h: 8 }) + box(130 + k * 70, y + 6, 48, 34, 'a', { fo: 0.12, l: 'k', ls: 14, lm: 1, rx: 6 }); });
      return hd('A verified hash table') + ht + cap(60, 450, '201 lines of Rust · resizing', { s: 16 }) + cap(60, 474, 'insert, get, get_mut, remove', { s: 16, m: 1 }) +
        frag(1, box(400, 96, 560, 96, 'r', { fo: 0.06 }) + t(420, 126, 'insert fails only if', { s: 15, c: 'r', w: 700 }) + t(420, 154, 'the key is new, and the table already holds', { s: 17 }) + t(420, 178, 'usize_max entries', { s: 17, m: 1 })) +
        frag(2, box(400, 212, 560, 120, 'g', { fo: 0.06 }) + t(420, 242, 'otherwise', { s: 15, c: 'g', w: 700 }) + t(420, 270, 'the invariant still holds', { s: 17 }) + t(420, 296, 'key ↦ value', { s: 17 }) + t(420, 322, 'every other key unchanged', { s: 17 })) +
        frag(3, box(400, 352, 560, 64, 'a', { fo: 0.07 }) + t(420, 390, 'size + 1, exactly when the key was new', { s: 18, w: 600 }));
    } });

  add({ s: 9, ti: 'Four person-days', b: '10',
    tech: 'Horizontal bars, in days (a week = 5, several weeks drawn as about 15 with a fading end): Aeneas, resizing Rust table: 4 (green) · VST, C, a non-resizing table: ≈ 3 (grey, "students") · CFML, OCaml: ≈ 5 (grey) · Low*, association list: several weeks (grey, fading). Steps 1–3 add the grey bars. Note: "estimates from other experts, not a controlled study".',
    mo: ['Four person-days.', 'VST: about three days, without resizing.', 'CFML: about a week, in OCaml.', 'Low*: several weeks.'],
    vo: "The proofs took four person-days. To the authors' knowledge, it was the first verified hash table in Rust, so there's no direct comparison. Instead, they asked other experts. {s1} Students can verify a hash table in V-S-T, for C, in about three days, but that table doesn't resize. {s2} One verified with C-F-M-L took about a week, and that code was in OCaml, a higher-level language. {s3} And a map built on an association list, in Low-star, took several weeks. These are estimates, not a controlled study. But the gap is large.",
    why: 'The productivity claim, with its caveats on screen.',
    svg: () => {
      const u = 40, x0 = 340, B = [['Aeneas · Rust, resizing', 4, 'g', '4 days'], ['VST · C, no resizing', 3, 'd', '≈ 3 days (students)'], ['CFML · OCaml', 5, 'd', '≈ a week'], ['Low* · association list', 15, 'd', 'several weeks']];
      const bar = ([n, v, c, l], i) => t(x0 - 16, 140 + i * 80, n, { a: 'end', s: 17, w: 600, c: c === 'g' ? 'g' : 'i' }) +
        (i === 3 ? R_(x0, 116 + i * 80, 12 * u, 38, 'd', 0.25, { rx: 5, sw: 0 }) + [0, 1, 2].map(k => R_(x0 + 12 * u + 8 + k * 24, 116 + i * 80, 16, 38, 'd', 0.2 - k * 0.06, { rx: 4, sw: 0 })).join('')
          : R_(x0, 116 + i * 80, v * u, 38, c, c === 'g' ? 0.55 : 0.25, { rx: 5, sw: 0 })) + t(i === 3 ? x0 + 12 * u - 10 : x0 + v * u + 12, 141 + i * 80, l, { s: 16, c: i === 3 ? 'i' : 'd', a: i === 3 ? 'end' : 'start', w: 600 });
      return hd('Four person-days') + B.map((b, i) => i ? frag(i, bar(b, i)) : bar(b, i)).join('') +
        cap(40, 470, 'the first verified hash table in Rust, to the authors\' knowledge', { s: 16 }) + cap(40, 496, 'the others are estimates from other experts, not a controlled study', { s: 16 });
    } });

  const GS = ["fn get_suffix_at_x<'a>(ls: &'a mut List<u32>, x: u32) -> &'a mut List<u32> {", '    match ls {', '        Nil => { ls }', '        Cons(hd, tl) => {', '            if *hd == x { ls } else { get_suffix_at_x(tl, x) } } } }'];
  add({ s: 9, ti: 'Proofs from the outside; a borrow checker ahead of its time', b: '10',
    tech: 'Top: two small cards: "extrinsic: lemmas about existing functions; the code stays as it is" (green ✓) vs "intrinsic: assertions and ghost code threaded through the program" (grey). Step 1: below, the get_suffix_at_x Rust panel (size 14), with "ls" in the then-branch lit rust; two verdict pills: "today\'s borrow checker ✗" (rose) and "Polonius ✓ · Aeneas ✓" (green).',
    mo: ['Proofs from the outside.', 'A function only Polonius, and Aeneas, accept.'],
    vo: "Part of the gain is the style of proof. Because the output is a pure program, you prove lemmas about existing functions, from the outside. You don't thread assertions and ghost code through the program. The proof can even split cases the code doesn't, like whether a key was already present. {s1} And the semantics turned out more general than the compiler. This function returns the whole list in one branch, after borrowing into it. The borrow checker rejects it. Polonius, a rewrite of the borrow checker that was in progress, accepts it. And so does Aeneas, with no special effort.",
    why: 'Two qualitative results: extrinsic proof style, and a semantics more permissive than rustc.',
    svg: () => hd('Proofs from the outside') +
      box(40, 80, 450, 110, 'g', { fo: 0.07 }) + t(62, 114, 'extrinsic', { s: 19, c: 'g', w: 800 }) + t(62, 144, 'lemmas about existing functions;', { s: 16 }) + t(62, 168, 'the code stays as it is', { s: 16 }) +
      box(510, 80, 450, 110, 'd', { fo: 0.04 }) + t(532, 114, 'intrinsic', { s: 19, c: 'd', w: 800 }) + t(532, 144, 'assertions and ghost code', { s: 16, c: 'd' }) + t(532, 168, 'threaded through the program', { s: 16, c: 'd' }) +
      frag(1, rcode(40, 230, 920, GS, { s: 14 }) + markIn(40, 230, 14, 2, GS[2], 'ls', RU) + markIn(40, 230, 14, 4, GS[4], 'ls', RU) +
        pill(40, 400, 'the borrow checker (2022)  ✗', 'r', { s: 17, w: 330 }) + pill(400, 400, 'Polonius  ✓', 'g', { s: 17, w: 180 }) + pill(600, 400, 'Aeneas  ✓', 'g', { s: 17, w: 160 }) +
        cap(40, 470, 'returns the whole list in one branch, after borrowing into it', { s: 16 })) });

  add({ s: 9, ti: 'Where Aeneas sat', b: '10',
    tech: 'A compact table: rows Aeneas (highlighted), Electrolysis, Creusot, Prusti; columns: returns borrows · loops · traits · proofs from outside · executable. Aeneas: ✓ – – ✓ ✓ (the two dashes tagged "2022"); Electrolysis: limited ✓ ✓ ✓ ✓; Creusot: ✓ ✓ ✓ – –; Prusti: ✓ ✓ ✓ – –. Step 1: Aeneas\'s stance card: "safe Rust · proofs from the outside · an executable translation". Step 2: "unsafe Rust: RustBelt, a complement".',
    mo: ['Four tools for safe Rust, in 2022.', 'Aeneas\'s stance.', 'For unsafe code: RustBelt.'],
    vo: "Here's where Aeneas sat among the other tools for safe Rust. Electrolysis, its closest relative, also translated Rust into pure code for Lean, but it could return borrows only in very restricted cases. Creusot and Prusti handled loops and traits, but worked with annotations inside the code, and produced no executable program. {s1} Aeneas's stance: safe Rust only, proofs from the outside, and an executable translation. Its two gaps in 2022, loops and traits, were engineering, and they've since been filled. {s2} For unsafe code, it points to RustBelt, as a complement rather than a rival.",
    why: 'Places the work among its neighbours, using the paper\'s own comparison.',
    svg: () => {
      const C = ['returns borrows', 'loops', 'traits', 'from outside', 'executable'];
      const Rw = [['Aeneas', ['✓', '–', '–', '✓', '✓']], ['Electrolysis', ['limited', '✓', '✓', '✓', '✓']], ['Creusot', ['✓', '✓', '✓', '–', '–']], ['Prusti', ['✓', '✓', '✓', '–', '–']]];
      const cx = i => 330 + i * 130;
      return hd('Where Aeneas sat, in 2022') + C.map((c, i) => t(cx(i), 100, c, { a: 'middle', s: 14, c: 'd', w: 700 })).join('') +
        R_(40, 114, 920, 46, 'g', 0.08, { rx: 6, sw: 1.2 }) +
        Rw.map(([n, v], r) => t(60, 145 + r * 50, n, { s: 18, w: 700, c: r ? 'i' : 'g' }) + v.map((x, i) => t(cx(i), 145 + r * 50, x, { a: 'middle', s: x === 'limited' ? 15 : 20, c: x === '✓' ? 'g' : (x === '–' ? 'd' : 'a'), w: 700 })).join('')).join('') +
        t(cx(1) + 14, 142, '2022', { s: 11, c: 'd' }) + t(cx(2) + 14, 142, '2022', { s: 11, c: 'd' }) +
        frag(1, box(40, 350, 600, 90, 'g', { fo: 0.07 }) + t(62, 384, 'safe Rust · proofs from the outside', { s: 19, w: 700 }) + t(62, 414, 'an executable translation', { s: 19, w: 700, c: 'g' })) +
        frag(2, box(660, 350, 300, 90, 'd', { fo: 0.04 }) + t(680, 384, 'unsafe Rust: RustBelt', { s: 17, w: 700 }) + t(680, 412, 'a complement, not a rival', { s: 15, c: 'd' }));
    } });

  /* ============ S10 · Outro ============ */
  add({ s: 10, ti: 'Forward when you borrow, back when you\'re done', b: '11',
    tech: 'Four numbered cards land one by one: 1 "references in safe Rust don\'t change the meaning" · 2 "track ownership with loans, not addresses" · 3 "a call is a bag of borrows, one per region" · 4 "call = forward function; opening the bag = backward function". Step 4 also: a green line "a pure program you can run, and prove things about". Closing title "Forward and Back".',
    mo: ['References don\'t change the meaning.', 'Track loans, not addresses.', 'A call is a bag of borrows.', 'Forward, then back.', 'A pure program you can prove things about.'],
    vo: "So here's the idea in four steps. In safe Rust, references don't change what a program means. {s1} So track ownership with values and loans, not addresses. {s2} At a call, put what the callee borrowed into a bag, one per region. {s3} And translate: the call is a forward function, and opening the bag, when the borrow ends, is a backward function. {s4} What's left is a pure program that you can run, and prove things about, with no memory in sight. Forward when you borrow. Back when you're done.",
    why: 'Closes on the four ideas and the payoff.',
    svg: () => {
      const Cs = [['references in safe Rust', 'don\'t change the meaning', 'p'], ['track ownership with', 'loans, not addresses', 'v'], ['a call is a bag of', 'borrows, one per region', 'a'], ['call = forward function', 'open the bag = backward', 'b']];
      const card = ([a, b, c], i) => box(40 + i * 232, 90, 212, 150, c, { fo: 0.07 }) + t(62 + i * 232, 126, String(i + 1), { s: 22, c, w: 800 }) +
        t(56 + i * 232, 172, a, { s: 15, w: 600 }) + t(56 + i * 232, 196, b, { s: 15, w: 600 });
      return card(Cs[0], 0) + Cs.slice(1).map((c, i) => frag(i + 1, card(c, i + 1))).join('') +
        frag(4, box(140, 290, 720, 80, 'g', { fo: 0.08 }) + t(500, 340, 'a pure program you can run, and prove things about', { a: 'middle', s: 21, w: 700 }) +
          t(500, 460, 'Forward and Back', { a: 'middle', s: 50, c: 'g', w: 800 }));
    } });

  // numbering and timing: d defaults to an estimate from the narration (2.55 words a second, plus gaps, plus 2 s)
  let start = 0;
  F.forEach((f, i) => {
    f.no = i + 1;
    if (f.d == null) {
      const words = f.vo.replace(/\{s\d+\}|<gap [\d.]+>/g, ' ').split(/\s+/).filter(Boolean).length;
      const gaps = [...f.vo.matchAll(/<gap ([\d.]+)>/g)].reduce((a, m) => a + +m[1], 0);
      f.d = Math.round(words / 2.55 + gaps + 2);
    }
    f.start = start; start += f.d;
  });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: start };
})(typeof window !== 'undefined' ? window : globalThis);
