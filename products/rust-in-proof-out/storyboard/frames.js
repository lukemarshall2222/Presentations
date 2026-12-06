/* Storyboard data for "Rust In, Proof Out": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration) · b: outline beat ids (OUTLINE.md §§ 1–9)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text, and stands alone. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, check, cross, ring, doc, person, gear,
    R_, C_, PA, lc, codeL, info, editor, col, MW } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What Aeneas does', fam: 'pe' },
    { id: 'S2', name: 'What you need', fam: 'se' },
    { id: 'S3', name: 'Step 1: Rust to LLBC', fam: 'ac' },
    { id: 'S4', name: 'Step 2: LLBC to Lean', fam: 'em' },
    { id: 'S5', name: 'Step 3: a Lean project', fam: 'ge' },
    { id: 'S6', name: 'Step 4: the first spec', fam: 'tr' },
    { id: 'S7', name: 'Steps 5 and 6: prove, then build', fam: 'er' },
    { id: 'S8', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const RU = '#f0845a'; // Rust
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';

  // Rust, coloured token by token (keywords lilac, integer types teal, numbers gold, comments dim)
  const RKW = new Set(['fn', 'pub', 'let', 'mut', 'if', 'else', 'return', 'struct', 'impl', 'use', 'mod']);
  const RTOK = /(\/\/.*$)|("(?:[^"\\]|\\.)*")|([A-Za-z_]\w*)|(\d+)|(\s+)|(.)/g;
  function rl(x, y, src, o = {}) {
    let out = '', m; RTOK.lastIndex = 0; const S = String(src);
    while ((m = RTOK.exec(S)) && m[0] !== '') {
      const [tok, com, str, id, num] = m; let c = null;
      if (com) c = 'd'; else if (str || num) c = 'a';
      else if (id) { if (RKW.has(id)) c = 'v'; else if (/^([ui](8|16|32|64|128|size)|[A-Z]\w*)$/.test(id)) c = 'c'; }
      out += c ? `<tspan fill="${col(c)}">${D.e(tok)}</tspan>` : D.e(tok);
      if (RTOK.lastIndex >= S.length) break;
    }
    return `<text x="${x}" y="${y}" font-size="${o.s || 18}" fill="${col('i')}" class="mono" xml:space="preserve" font-weight="500">${out}</text>`;
  }
  const rcode = (x, y, w, lines, o = {}) => {
    const s = o.s || 18, lh = s * 1.45, top = 16, h = top + lines.length * lh + 12;
    return R_(x, y, w, h, RU, 0.05, { rx: 10, sw: 1.6 }) + lines.map((l, i) => rl(x + 16, y + top + i * lh + lh * 0.7, l, { s })).join('');
  };
  const edH = (n, s = 18) => 40 + codeL.h(n, { s }) + 12;
  const edL = (x, y, w, lines, o = {}) => editor(x, y, w, edH(lines.length, o.s || 18), o.name || 'Basic.lean') + codeL(x + 12, y + 40, w - 24, lines, { s: o.s || 18, hi: o.hi, hc: o.hc });
  const edR = (x, y, w, lines, o = {}) => editor(x, y, w, edH(lines.length, o.s || 18), o.name || 'src/lib.rs') + rcode(x + 12, y + 40, w - 24, lines, { s: o.s || 18 });
  // a highlight over characters [i0, i1) of line k in a code panel drawn at (px, py) with size s (codeL / rcode geometry)
  const mark = (px, py, s, k, i0, i1, c, fo = 0.22) => { const lh = s * 1.45; return R_(px + 16 + i0 * s * MW - 3, py + 16 + k * lh + 1, (i1 - i0) * s * MW + 6, lh - 2, c, fo, { rx: 4, sw: 1.6 }); };
  const markIn = (px, py, s, k, srcLine, part, c, fo) => { const i0 = srcLine.indexOf(part); return mark(px, py, s, k, i0, i0 + [...part].length, c, fo); };
  // a terminal: lines in mono, inline {c|…} colour markup allowed
  const termH = (n, s = 18) => 44 + n * s * 1.7;
  const term = (x, y, w, lines, o = {}) => {
    const s = o.s || 18, lh = s * 1.7;
    return R_(x, y, w, termH(lines.length, s), 'k', 1, { rx: 10, sw: 1.6, fill: '#0e1014' }) + R_(x, y, w, 28, 's', 0.1, { rx: 10, sw: 0 }) +
      t(x + 14, y + 19, o.name || 'terminal', { s: 12, c: 'd', m: 1 }) +
      lines.map((l, i) => t(x + 16, y + 52 + i * lh, l, { s, m: 1 })).join('');
  };
  // where character i of terminal line k starts
  const tx = (x, s, i) => x + 16 + i * s * MW;
  const ty = (y, s, k) => y + 52 + k * s * 1.7;
  const tmark = (x, y, s, k, plain, part, c) => { const i = plain.indexOf(part); return R_(tx(x, s, i) - 3, ty(y, s, k) - s * 0.95, [...part].length * s * MW + 6, s * 1.35, c, 0.22, { rx: 4, sw: 1.6 }); };
  const brk = (x1, x2, y, c, label, ly = 24) => PA(`M${x1} ${y - 8} V${y} H${x2} V${y - 8}`, c, { sw: 2 }) + t((x1 + x2) / 2, y + ly, label, { a: 'middle', s: 15, c, w: 600 });
  const badge = (x, y, n, c) => C_(x, y, 12, c, 0.9, { sw: 0 }) + t(x, y + 5, String(n), { a: 'middle', s: 14, c: '#111318', w: 800 });
  const file = (x, y, w, name, c, o = {}) => doc(x, y, w, o.h || 70, null, o.sub || o.blank ? [] : null, { c, fo: o.fo }) + t(x + 14, y + 30, name, { s: o.s || 15, m: 1, c, w: 600 }) + (o.sub ? t(x + 14, y + 52, o.sub, { s: 13, c: 'd' }) : '');
  const dfile = (x, y, w, name, o = {}) => R_(x, y, w, o.h || 70, 'd', 0.04, { rx: 6, dash: 1 }) + t(x + 14, y + 30, name, { s: o.s || 15, m: 1, c: 'd', w: 600 }) + (o.sub ? t(x + 14, y + 52, o.sub, { s: 13, c: 'd' }) : '');
  const tool = (x, y, w, h, l, o = {}) => box(x, y, w, h, 'p', { l, ls: o.ls || 20, fo: 0.08, lw: 700 });
  const station = (cx, cy, n, c, l1, l2) => C_(cx, cy, 30, c, 0.18, { sw: 2.5 }) + t(cx, cy + 9, String(n), { a: 'middle', s: 26, c, w: 800 }) +
    t(cx, cy + 62, l1, { a: 'middle', s: 16, w: 700 }) + t(cx, cy + 84, l2, { a: 'middle', s: 13, c: 'd', m: 1 });
  const STA = [['v', 'Rust → LLBC', 'charon'], ['b', 'LLBC → Lean', 'aeneas'], ['p', 'a Lean project', 'lakefile'], ['c', 'a spec', '@[step]'], ['g', 'a proof', 'step'], ['g', 'a full build', 'lake build']];
  const SX = i => 105 + i * 158;

  const ADD_RS = ['pub fn add_overflow(a: u32, b: u32) -> u32 {', '    a + b', '}'];
  const ADD_LN = ['def add_overflow (a : U32) (b : U32) : Result U32 :=', '  a + b'];
  const SPEC = ['@[step]', 'theorem add_overflow_spec (a b : U32) (h : a.val + b.val ≤ U32.max) :', '  add_overflow a b ⦃ c => c.val = a.val + b.val ⦄ := by'];

  /* ============ S0 · Cold open ============ */
  add({ s: 0, d: 37, ti: 'A promise about a Rust function', b: '1',
    tech: 'An editor (src/lib.rs) with add_overflow, three lines of Rust. Step 1: below it, a paper card with the promise in words. Step 2: on the right, a square standing for every pair (a, b), with a handful of blue dots: what tests try. Step 3: the square fills green, with a ✓: a proof covers all of it.',
    mo: ['A Rust function: add two u32s.', 'The promise: if the sum fits, it returns the sum and never panics.', 'Tests try a few of the 18 quintillion input pairs.', 'A proof covers every one.'],
    vo: "Here's a tiny Rust function. It adds two unsigned thirty-two-bit numbers. {s1} And here's a promise about it: if the sum fits in a u32, it returns the sum, and it never panics. {s2} Tests can check that promise on a handful of inputs. But there are more than eighteen quintillion pairs of inputs, and the tests only ever see a few. {s3} A proof covers every one of them. This video shows how to get one, for real Rust code, with a tool called Aeneas: from your crate, to a first checked proof.",
    why: 'Starts from the thing the viewer already has, a Rust function, and the thing they want, a guarantee for every input.',
    svg: () => {
      const dots = [[712, 210], [760, 300], [840, 180], [905, 260], [790, 380], [690, 330], [870, 410]];
      return edR(40, 90, 580, ADD_RS, { s: 19 }) +
        frag(1, box(40, 290, 580, 96, 'p', { fo: 0.06 }) + t(60, 320, 'the promise', { s: 13, c: 'd', w: 700 }) +
          t(60, 350, 'If a + b fits in a u32, it returns a + b,', { s: 20, w: 600 }) + t(60, 376, 'and it never panics.', { s: 20, w: 600 })) +
        frag(2, R_(660, 150, 290, 290, 's', 0.04, { rx: 6, sw: 1.6 }) + t(805, 138, 'every pair (a, b)', { a: 'middle', s: 15, c: 'd', w: 600 }) +
          dots.map(([x, y]) => C_(x, y, 7, 'b', 0.9, { sw: 0 })).join('') + t(805, 470, 'tests: a few points out of 2⁶⁴', { a: 'middle', s: 15, c: 'b', w: 600 })) +
        frag(3, R_(660, 150, 290, 290, 'g', 0.22, { rx: 6, sw: 2.5 }) + check(805, 318, 'g', 64) + t(805, 500, 'a proof: every point', { a: 'middle', s: 17, c: 'g', w: 700 }));
    } });

  add({ s: 0, d: 29, ti: 'Title and road map', b: '1',
    tech: 'Title "Rust In, Proof Out" large, with a dim subtitle. Six numbered stations along a line, joined by arrows. Step 1: stations 1–2 (Rust → LLBC with charon, LLBC → Lean with aeneas). Step 2: station 3 (a Lean project). Step 3: stations 4–6 (a spec, a proof, a full build).',
    mo: ['Rust In, Proof Out.', 'Translate: Charon, then Aeneas.', 'Wrap the code in a Lean project.', 'Spec, proof, build.'],
    vo: "Rust In, Proof Out. Getting there takes six steps. {s1} First, a tool called Charon turns your Rust crate into an intermediate form, and Aeneas turns that into Lean code. {s2} Then you wrap that code in a Lean project. {s3} And then you state what a function does, you prove it, and you build the whole thing to confirm it. But before the steps, a minute on what Aeneas actually does.",
    why: 'Gives the viewer the whole route up front, so each step has a place to land.',
    svg: () => {
      const st = i => station(SX(i), 300, i + 1, ...STA[i]) + (i ? arr(SX(i - 1) + 36, 300, SX(i) - 36, 300, 'd', { sw: 2 }) : '');
      return t(500, 130, 'Rust In, Proof Out', { a: 'middle', s: 56, w: 800 }) +
        t(500, 172, 'from a Rust crate to a first checked proof, with Aeneas', { a: 'middle', s: 19, c: 'd' }) +
        frag(1, st(0) + st(1)) + frag(2, st(2)) + frag(3, st(3) + st(4) + st(5));
    } });

  /* ============ S1 · What Aeneas does ============ */
  add({ s: 1, d: 33, ti: 'A pipeline', b: '2',
    tech: 'A conveyor left to right. Opening: a Rust file (lib.rs, rust orange). Step 1: arrow into a paper "Charon" box ("a Rust compiler plugin"), out to a lilac .llbc file ("Low-Level Borrow Calculus"). Step 2: arrow into "Aeneas", out to a blue .lean file ("pure functional code"), with a dim note "also F*, Coq, HOL4; Lean is the most mature". Step 3: a person and a green "proof" box at the end ("you: the spec and the proof").',
    mo: ['Rust goes in.', 'Charon writes LLBC.', 'Aeneas writes pure Lean code.', 'You write the spec and the proof.'],
    vo: "Aeneas is a pipeline. Your Rust code goes in at one end. {s1} Charon, a plugin for the Rust compiler, reads your crate and writes it out as LLBC, short for Low-Level Borrow Calculus: your program, with every borrow made explicit. {s2} Then Aeneas reads the LLBC and writes pure functional code. It can target several proof assistants, but Lean is the most mature. {s3} And you stand at the end, writing down what each function should do, and proving that it does.",
    why: 'Names the two tools and the file between them, which every later command refers to.',
    svg: () => {
      const y = 200;
      return file(30, y, 120, 'lib.rs', RU, { h: 120 }) + cap(30, y + 150, 'your crate') +
        frag(1, arr(156, y + 60, 194, y + 60, 'd') + tool(198, y + 15, 140, 90, 'Charon') + cap(268, y + 132, 'a Rust compiler plugin', { a: 'middle', s: 13 }) +
          arr(344, y + 60, 380, y + 60, 'd') + file(384, y, 120, '.llbc', 'v', { h: 120 }) + t(444, y + 150, 'Low-Level', { a: 'middle', s: 13, c: 'v' }) + t(444, y + 168, 'Borrow Calculus', { a: 'middle', s: 13, c: 'v' })) +
        frag(2, arr(510, y + 60, 546, y + 60, 'd') + tool(550, y + 15, 140, 90, 'Aeneas') + arr(696, y + 60, 732, y + 60, 'd') +
          file(736, y, 120, '.lean', 'b', { h: 120 }) + cap(796, y + 150, 'pure functional code', { a: 'middle', s: 13 }) +
          cap(40, 520, 'Aeneas can also write F*, Coq and HOL4; its Lean output is the most mature.')) +
        frag(3, arr(862, y + 60, 892, y + 60, 'd') + box(896, y + 25, 84, 70, 'g', { l: 'proof', ls: 17 }) + person(938, y - 40, { c: 'g', k: 0.9 }) +
          t(938, y + 130, 'you: the spec', { a: 'middle', s: 13, c: 'g', w: 600 }) + t(938, y + 148, 'and the proof', { a: 'middle', s: 13, c: 'g', w: 600 }));
    } });

  add({ s: 1, d: 39, ti: 'References become values', b: '2',
    tech: 'Left: Rust incr(x: &mut u32) { *x += 1; }. Step 1: an arrow to the right, the Lean def incr (x : U32) : Result U32 := x + 1#u32. Step 2: &mut u32 lit rust-orange and (x : U32) lit teal, joined by an arc labelled "the value goes in"; Result U32 lit gold, "the new value comes out". Step 3: a green banner: one writer at a time, so no heap and no pointers.',
    mo: ['Rust: add one through a mutable reference.', 'Lean: a plain value in, a value out.', 'The reference is gone; the change comes back as the result.', 'Only one place can change x at a time, so the proof sees only values.'],
    vo: "Why can Rust be turned into pure code at all? Take a function that adds one through a mutable reference. {s1} In Lean, it becomes a function that takes x as a plain value, and gives back the new value. {s2} The reference is gone. What came in by reference goes in as a value, and the change comes back out as the result. {s3} This works because Rust's borrow checker lets only one place change x at a time. So there's no heap to model, and no pointers to reason about. The proof only ever sees values.",
    why: 'The one idea that makes Aeneas possible, shown on the smallest example.',
    svg: () => {
      const RS = ['fn incr(x: &mut u32) {', '    *x += 1;', '}'], LN = ['def incr (x : U32) : Result U32 :=', '  x + 1#u32'];
      return t(40, 70, 'Rust', { s: 15, c: RU, w: 700 }) + rcode(40, 84, 400, RS, { s: 19 }) +
        frag(1, arr(452, 130, 500, 130, 'd') + t(510, 70, 'Lean, from Aeneas', { s: 15, c: 'b', w: 700 }) + codeL(510, 84, 450, LN, { s: 19 })) +
        frag(2, markIn(40, 84, 19, 0, RS[0], '&mut u32', RU) + markIn(510, 84, 19, 0, LN[0], '(x : U32)', 'c') + markIn(510, 84, 19, 0, LN[0], 'Result U32', 'a') +
          PA('M190 175 Q300 250 600 175', 'c', { sw: 2 }) + t(395, 258, 'the value goes in', { a: 'middle', s: 16, c: 'c', w: 600 }) +
          t(890, 210, 'the new value', { a: 'middle', s: 16, c: 'a', w: 600 }) + t(890, 230, 'comes out', { a: 'middle', s: 16, c: 'a', w: 600 })) +
        frag(3, box(40, 330, 920, 120, 'g', { fo: 0.07 }) + t(64, 368, 'Rust lets only one place change x at a time.', { s: 21, w: 700 }) +
          t(64, 400, 'So x can be treated as a plain value: no heap to model, no pointers to reason about.', { s: 18 }) +
          t(64, 428, 'The proof only ever sees values.', { s: 18, c: 'g', w: 600 }));
    } });

  add({ s: 1, d: 39, ti: 'Result: ok or fail', b: '2',
    tech: 'Heading. A blue function box "a + b" with inputs a and b. Step 1: two exits: up to a gold pill "ok v" ("it worked, with value v"), down to a rose pill "fail" ("panic, overflow, out of bounds, divide by zero"). Step 2: a number line for U32 from 0 to U32.max = 4,294,967,295 (teal), with ".val: the number inside"; past the end, a rose dashed stretch "overflow ⇒ fail".',
    mo: ['Rust can go wrong at run time.', 'Every function returns a Result: ok v or fail.', 'U32 holds 0 … 4,294,967,295; going past the end fails.'],
    vo: "There's one more thing the translation has to capture: Rust programs can go wrong at run time. {s1} So every translated function returns a Result. Ok v means it worked, with the value v. Fail means something went wrong: a panic, an overflow, an index out of bounds, a division by zero. {s2} Integers are checked too. A u32 becomes a U32, which holds a number from zero up to U32.max, a little over four billion. Dot val gives you the plain number inside. And an addition that would go past the maximum doesn't wrap around. It fails.",
    why: 'The Result type and checked integers are all the viewer needs to read the spec later.',
    svg: () => hd('Anything that can go wrong becomes fail') +
      t(60, 196, 'a', { s: 20, m: 1, c: 'a' }) + t(60, 236, 'b', { s: 20, m: 1, c: 'a' }) + arr(80, 190, 150, 205, 'd', { sw: 2 }) + arr(80, 230, 150, 215, 'd', { sw: 2 }) +
      box(154, 170, 200, 80, 'b', { l: 'a + b', ls: 24, lm: 1 }) +
      frag(1, arr(358, 190, 450, 130, 'a') + pill(456, 112, 'ok v', 'a', { s: 18, w: 90 }) + t(560, 134, 'it worked, with the value v', { s: 17 }) +
        arr(358, 230, 450, 290, 'r') + pill(456, 274, 'fail', 'r', { s: 18, w: 90 }) + t(560, 296, 'panic · overflow · out of bounds · divide by zero', { s: 17 })) +
      frag(2, line(80, 430, 760, 430, 'c', { sw: 4 }) + line(80, 418, 80, 442, 'c', { sw: 3 }) + line(760, 418, 760, 442, 'c', { sw: 3 }) +
        t(80, 468, '0', { a: 'middle', s: 17, m: 1, c: 'c' }) + t(760, 468, 'U32.max = 4,294,967,295', { a: 'middle', s: 17, m: 1, c: 'c' }) +
        t(420, 410, 'a U32 · .val is the number inside', { a: 'middle', s: 16, c: 'c', w: 600 }) +
        line(770, 430, 940, 430, 'r', { sw: 4, dash: 1 }) + t(855, 410, 'overflow ⇒ fail', { a: 'middle', s: 16, c: 'r', w: 700 })) });

  add({ s: 1, d: 25, ti: 'Pause: four billion plus half a billion', b: '2.pause',
    tech: 'Pause beat. The question in large Lean: add_overflow 4000000000 500000000, then "= ?". The countdown ring top right. Step 1 (after the gap): a rose "fail" tile, and the reason in mono: 4,500,000,000 > 4,294,967,295 = U32.max.',
    mo: ['What does add_overflow 4000000000 500000000 give? (pause)', 'fail: 4,500,000,000 is over U32.max.'],
    vo: "So here's one to try. What does add_overflow give for four billion, and five hundred million? <gap 4> {s1} It fails. The true sum is four and a half billion, and that's more than U32.max, which is about four point three billion. So the addition fails, and the whole function fails with it.",
    why: PAUSE + ' The question checks that the viewer has the fail exit in mind before the spec arrives.',
    svg: () => pz() + hd('Your turn') +
      lc(80, 220, 'add_overflow 4000000000 500000000', { s: 34 }) + t(80, 290, '= ?', { s: 34, m: 1, c: 'd', w: 700 }) +
      frag(1, box(80, 330, 150, 70, 'r', { l: 'fail', ls: 30, lm: 1, fo: 0.18 }) +
        t(260, 360, '4,500,000,000  >  4,294,967,295 = U32.max', { s: 21, m: 1, c: 'i' }) +
        t(260, 390, 'the sum does not fit, so the addition fails', { s: 17, c: 'd' })) });

  /* ============ S2 · What you need ============ */
  add({ s: 2, d: 24, ti: 'Four tools', b: '3',
    tech: 'Heading. Steps 1–4: four cards in a row. Lean 4 (blue, "pinned to the version Aeneas uses"); Charon (paper, "reads Rust, writes LLBC"); Aeneas (paper, "reads LLBC, writes Lean"); lean-lsp-mcp (dashed grey, "live proof feedback for AI agents · people: the Lean editor plugin").',
    mo: ['You need four tools.', 'Lean, at the version Aeneas uses.', 'Charon.', 'Aeneas.', 'lean-lsp-mcp, for AI agents.'],
    vo: "To follow along, you need four tools. {s1} Lean, at exactly the version that Aeneas is built against. {s2} Charon, which reads Rust. {s3} Aeneas itself, which writes Lean. {s4} And, if an AI agent is doing the proof work, an MCP server called lean-lsp-mcp. It gives the agent the same live feedback that a person gets from the Lean editor plugin.",
    why: 'Sets expectations: three tools are required, the fourth is for agents.',
    svg: () => hd('What you need') +
      [['Lean 4', 'b', ['pinned to the', 'version Aeneas uses']], ['Charon', 'p', ['reads Rust,', 'writes LLBC']], ['Aeneas', 'p', ['reads LLBC,', 'writes Lean']], ['lean-lsp-mcp', 'd', ['live proof feedback', 'for AI agents']]].map(([n, c, gl], i) =>
        frag(i + 1, box(40 + i * 236, 140, 214, 220, c, { fo: 0.07, dash: c === 'd' }) + t(147 + i * 236, 210, n, { a: 'middle', s: n.length > 8 ? 22 : 28, c: c === 'p' ? 'i' : c, w: 800, m: c === 'd' }) +
          t(147 + i * 236, 280, gl[0], { a: 'middle', s: 16 }) + t(147 + i * 236, 302, gl[1], { a: 'middle', s: 16 }) +
          (c === 'd' ? t(147 + i * 236, 400, 'people get this from', { a: 'middle', s: 14, c: 'd' }) + t(147 + i * 236, 420, 'the Lean editor plugin', { a: 'middle', s: 14, c: 'd' }) : ''))).join('') });

  /* ============ S3 · Step 1 ============ */
  const CH = '~/my_crate $ charon cargo --preset=aeneas --dest-file=my_crate.llbc';
  add({ s: 3, d: 26, ti: 'Step 1: charon cargo', b: '4',
    tech: 'A terminal across the top with the Charon command, prompt in the crate root; dim note "in the crate root, next to Cargo.toml". Steps 1–3: brackets under the command with labels: charon cargo (blue, "build the crate through Charon"), --preset=aeneas (lilac, "the settings Aeneas expects"), --dest-file=… (lilac, "where to write"). Step 4: a lilac my_crate.llbc file drops out below: "your whole crate, as data".',
    mo: ['Run Charon in the crate root.', 'charon cargo: build through Charon.', '--preset=aeneas: the settings Aeneas expects.', '--dest-file: where to write.', 'Out comes my_crate.llbc.'],
    vo: "Step one: Rust to LLBC. Go to the root of your crate, where Cargo.toml lives, and run Charon. {s1} Charon cargo builds your crate the usual way, with Charon riding along inside the compiler. {s2} The aeneas preset picks the settings that Aeneas expects. {s3} And dest-file says where to write the result. {s4} Out comes one file, my_crate.llbc: your whole crate, as data, ready for Aeneas.",
    why: 'The first command, with each part explained once.',
    svg: () => {
      const x = 40, y = 104, s = 19, i = p => CH.indexOf(p), L = p => [...p].length;
      const b = (p, c, l, ly) => brk(tx(x, s, i(p)), tx(x, s, i(p) + L(p)), ty(y, s, 0) + 16, c, l, ly);
      return hd('Step 1 · Rust to LLBC') + term(x, y, 920, ['{d|~/my_crate $} {b|charon} cargo --preset=aeneas --dest-file=my_crate.llbc'], { s }) +
        cap(x, 88, 'in the crate root, next to Cargo.toml') +
        frag(1, b('charon cargo', 'b', 'build the crate through Charon', 52)) +
        frag(2, b('--preset=aeneas', 'v', 'the settings Aeneas expects', 82)) +
        frag(3, b('--dest-file=my_crate.llbc', 'v', 'where to write', 52)) +
        frag(4, arr(500, 280, 500, 330, 'v') + file(400, 340, 200, 'my_crate.llbc', 'v', { h: 110, s: 16 }) + t(620, 390, 'your whole crate, as data', { s: 18, c: 'v', w: 600 }) + t(620, 416, 'ready for Aeneas', { s: 16, c: 'd' }));
    } });

  add({ s: 3, d: 25, ti: 'Three Charon flags', b: '4',
    tech: 'Heading. Steps 1–3: three rows, each a lilac flag in mono and a tiny picture. --exclude=<path>: an item dropped off the belt, crossed out (example core::fmt::Debug::fmt). --opaque=<path>: a sealed box, name and type visible, body hidden. --translate-all-methods: every trait method comes along.',
    mo: ['Three flags come up often.', '--exclude: leave an item out.', '--opaque: keep the name and type, not the body.', '--translate-all-methods: every trait method.'],
    vo: "Three Charon flags come up often. {s1} Exclude leaves an item out entirely: debug formatting, for example, which a proof never needs. {s2} Opaque keeps an item's name and type, but not its body. Callers can still use it, and you describe what it does yourself. {s3} And translate-all-methods brings along every method of every trait implementation, so none is left out.",
    why: 'The flags a first real crate is most likely to need.',
    svg: () => hd('Three flags you will meet') +
      frag(1, t(40, 150, '--exclude=<path>', { s: 22, m: 1, c: 'v', w: 600 }) + t(40, 180, 'leave the item out entirely, e.g. core::fmt::Debug::fmt', { s: 16, c: 'd' }) +
        R_(780, 118, 120, 50, 'v', 0.1, { rx: 6, op: 0.45 }) + t(840, 150, 'fmt', { a: 'middle', s: 18, m: 1, c: 'v', op: 0.5 }) + cross(840, 158, 'r', 54)) +
      frag(2, t(40, 270, '--opaque=<path>', { s: 22, m: 1, c: 'v', w: 600 }) + t(40, 300, 'keep its name and type, not its body: you describe what it does', { s: 16, c: 'd' }) +
        R_(740, 236, 200, 60, 'v', 0.25, { rx: 6, sw: 2.5 }) + t(752, 262, 'name : type', { s: 15, m: 1, c: 'i' }) + R_(752, 270, 176, 18, 'd', 0.5, { rx: 3, sw: 0 }) + t(840, 284, 'body hidden', { a: 'middle', s: 11, c: '#111318', w: 700 })) +
      frag(3, t(40, 390, '--translate-all-methods', { s: 22, m: 1, c: 'v', w: 600 }) + t(40, 420, 'bring every method of every trait implementation along', { s: 16, c: 'd' }) +
        [0, 1, 2, 3].map(k => R_(720 + k * 58, 362, 48, 40, 'v', 0.18, { rx: 5 })).join('') + t(840, 428, 'all of them', { a: 'middle', s: 14, c: 'v', w: 600 })) });

  /* ============ S4 · Step 2 ============ */
  const AE = ['$ aeneas -backend lean my_crate.llbc \\', '    -dest proofs -subdir /MyCrate/Code \\', '    -split-files -namespace MyCrate'];
  add({ s: 4, d: 25, ti: 'Step 2: aeneas', b: '5',
    tech: 'A terminal with the aeneas command on three lines. Steps 1–4: each flag lights in the terminal and a row appears below it explaining it: -backend lean (blue, "write Lean"); -dest proofs -subdir /MyCrate/Code (paper, "into proofs/MyCrate/Code/"); -split-files (blue, "types, functions and templates in separate files"); -namespace MyCrate (teal, "every name starts MyCrate.").',
    mo: ['One aeneas command.', '-backend lean: write Lean.', '-dest, -subdir: where.', '-split-files: separate files.', '-namespace: a prefix for every name.'],
    vo: "Step two: LLBC to Lean. One aeneas command does it. {s1} Backend lean says which language to write. {s2} Dest and subdir say where: here, proofs, slash MyCrate, slash Code. {s3} Split-files puts the types, the functions, and the templates in separate files, instead of one big file. {s4} And namespace puts every name under MyCrate, so none of them clash with yours.",
    why: 'The second command, flag by flag. -split-files is described as the code defines it.',
    svg: () => {
      const x = 40, y = 90, s = 18;
      const tm = (k, p, c) => tmark(x, y, s, k, AE[k], p, c);
      const row = (k, flag, c, mean) => t(60, 300 + k * 56, flag, { s: 18, m: 1, c, w: 600 }) + t(480, 300 + k * 56, mean, { s: 18 });
      return hd('Step 2 · LLBC to Lean') +
        term(x, y, 920, ['{d|$} {b|aeneas} -backend lean my_crate.llbc \\', '    -dest proofs -subdir /MyCrate/Code \\', '    -split-files -namespace MyCrate'], { s }) +
        frag(1, tm(0, '-backend lean', 'b') + row(0, '-backend lean', 'b', 'write Lean')) +
        frag(2, tm(1, '-dest proofs -subdir /MyCrate/Code', 'p') + row(1, '-dest  -subdir', 'p', 'into proofs/MyCrate/Code/')) +
        frag(3, tm(2, '-split-files', 'b') + row(2, '-split-files', 'b', 'types, functions, templates: separate files')) +
        frag(4, tm(2, '-namespace MyCrate', 'c') + row(3, '-namespace MyCrate', 'c', 'every name starts MyCrate.'));
    } });

  add({ s: 4, d: 31, ti: 'What lands in Code/', b: '5',
    tech: 'A folder label proofs/MyCrate/Code/ on the left. Step 1: Types.lean (teal, "Rust structs and enums as Lean types") and Funs.lean (blue, "Rust functions, each returning Result"). Step 2: two dashed grey template files, TypesExternal_Template.lean and FunsExternal_Template.lean ("stubs for what Aeneas couldn\'t translate"), with a green tag "yours to finish". Step 3: a dim line: "Without -split-files: one file."',
    mo: ['The output folder.', 'Types.lean and Funs.lean.', 'Two templates of stubs, yours to finish.', 'Without -split-files, one file.'],
    vo: "Here's what lands in that folder. {s1} Types dot lean holds your Rust structs and enums, as Lean types. Funs dot lean holds your functions, each one returning a Result. {s2} And two template files hold stubs: one for each type or function that Aeneas couldn't translate, like a call into C, or the insides of the standard library. Those are yours to finish. {s3} Without split-files, all of this would come out as a single file.",
    why: 'Shows what each generated file is for before the project is built around them.',
    svg: () => hd('What Aeneas writes') + PA('M60 140 H120 L132 152 H230 V200 H60 Z', 'b', { fill: 'b', fo: 0.1 }) + t(70, 182, 'Code/', { s: 18, m: 1, c: 'b', w: 700 }) + cap(60, 226, 'proofs/MyCrate/Code/', { m: 1, s: 13 }) +
      frag(1, PA('M235 170 C300 170 300 130 350 130', 'd', { sw: 2 }) + PA('M235 170 C300 170 300 230 350 230', 'd', { sw: 2 }) +
        file(355, 95, 300, 'Types.lean', 'c', { sub: 'Rust structs and enums, as Lean types' }) + file(355, 195, 300, 'Funs.lean', 'b', { sub: 'Rust functions, each returning Result' })) +
      frag(2, PA('M235 170 C300 170 300 330 350 330', 'd', { sw: 2, dash: 1 }) + PA('M235 170 C300 170 300 430 350 430', 'd', { sw: 2, dash: 1 }) +
        dfile(355, 295, 380, 'TypesExternal_Template.lean', { sub: 'stubs: types Aeneas could not translate' }) + dfile(355, 395, 380, 'FunsExternal_Template.lean', { sub: 'stubs: FFI calls, standard-library internals' }) +
        pill(760, 362, 'yours to finish', 'g', { s: 15 })) +
      frag(3, cap(60, 520, 'Without -split-files, all of this comes out as a single file.', { s: 16 })) });

  add({ s: 4, d: 21, ti: 'The function, translated', b: '5',
    tech: 'Rust add_overflow on top (rust-orange panel). Step 1: the Lean translation under it (blue/grey panel), joined by a dim arrow. Step 2: u32 and U32 lit teal in both. Step 3: -> u32 lit rust and Result U32 lit gold, with the caption "this addition might fail".',
    mo: ['The Rust function.', 'Its Lean translation.', 'u32 becomes U32.', 'The return type is now Result U32: it might fail.'],
    vo: "And here's the function from the start, translated. {s1} The Rust on top, the Lean underneath. Same name, same arguments. {s2} Each u32 becomes a U32. {s3} But the return type has changed: it's now Result U32. The Lean version says out loud what the Rust left unsaid: this addition might fail.",
    why: 'The concrete link between the Rust the viewer wrote and the Lean they will prove things about.',
    svg: () => {
      const s = 19;
      return t(40, 76, 'Rust', { s: 15, c: RU, w: 700 }) + rcode(40, 88, 920, ADD_RS, { s }) +
        frag(1, arr(300, 200, 300, 250, 'd') + t(40, 262, 'Lean, from Aeneas', { s: 15, c: 'b', w: 700 }) + codeL(40, 274, 920, ADD_LN, { s })) +
        frag(2, markIn(40, 88, s, 0, ADD_RS[0], 'a: u32', 'c') + markIn(40, 88, s, 0, ADD_RS[0], 'b: u32', 'c') +
          markIn(40, 274, s, 0, ADD_LN[0], '(a : U32)', 'c') + markIn(40, 274, s, 0, ADD_LN[0], '(b : U32)', 'c')) +
        frag(3, markIn(40, 88, s, 0, ADD_RS[0], '-> u32', RU) + markIn(40, 274, s, 0, ADD_LN[0], 'Result U32', 'a') +
          t(40, 440, 'Result U32: this addition might fail.', { s: 22, c: 'a', w: 700 }));
    } });

  /* ============ S5 · Step 3 ============ */
  add({ s: 5, d: 27, ti: 'Step 3: the project folder', b: '6',
    tech: 'A folder tree, mono, built row by row. Opening: proofs/ and MyCrate/. Step 1: lakefile.lean, lean-toolchain, MyCrate.lean (grey, with notes "how to build", "which Lean", "imports everything"). Step 2: Code/ (blue, "generated by Aeneas"). Step 3: Spec/ and Properties/ (green, "your specifications", "your proofs").',
    mo: ['A Lean project in proofs/.', 'Three files at the top.', 'Code/: generated.', 'Spec/ and Properties/: yours.'],
    vo: "Step three: a Lean project around the code. It lives in the proofs folder. {s1} At the top: a lakefile, which says how to build; a lean-toolchain file, which says which Lean to use; and MyCrate dot lean, which imports everything. {s2} Inside MyCrate, the Code folder holds what Aeneas generated. {s3} And two folders hold your own work: Spec, for plain specifications, and Properties, for your proofs.",
    why: 'The layout tells the viewer what is generated and what is theirs.',
    svg: () => {
      const row = (k, pre, name, c, note) => t(80, 120 + k * 46, `{d|${pre}}${name}`, { s: 20, m: 1, c, w: 600 }) + (note ? t(520, 120 + k * 46, note, { s: 17, c: c === 'i' ? 'd' : c }) : '');
      return hd('Step 3 · a Lean project') + row(0, '', 'proofs/', 'i') +
        frag(1, row(1, '├── ', 'lakefile.lean', 'p', 'how to build') + row(2, '├── ', 'lean-toolchain', 'p', 'which Lean') + row(3, '├── ', 'MyCrate.lean', 'p', 'imports everything')) +
        row(4, '└── ', 'MyCrate/', 'i') +
        frag(2, row(5, '    ├── ', 'Code/', 'b', 'generated by Aeneas')) +
        frag(3, row(6, '    ├── ', 'Spec/', 'g', 'your plain specifications') + row(7, '    └── ', 'Properties/', 'g', 'your proofs'));
    } });

  add({ s: 5, d: 27, ti: 'Toolchain and lakefile', b: '6',
    tech: 'Left: Aeneas\'s backends/lean/lean-toolchain (dim) copied by an arrow ("cp") to proofs/lean-toolchain: one line, leanprover/lean4:v4.36.0, captioned "same Lean as the Aeneas library". Step 2: right, the lakefile.lean panel (six lines) with the require aeneas line lit. Step 3: under it, "brings in U32, Result, and the tactics".',
    mo: ['Two files need care.', 'lean-toolchain: copied from Aeneas.', 'lakefile.lean: require aeneas.', 'That line brings in U32, Result and the tactics.'],
    vo: "Two of those files need care. {s1} The lean-toolchain file is copied straight from Aeneas. Lean libraries are compiled for one exact Lean version, so your project has to use the same one as the Aeneas library. {s2} And the lakefile requires Aeneas, from its folder on your disk. {s3} That one line brings in everything the generated code needs: U32, Result, and the tactics you'll prove with.",
    why: 'The two configuration lines that most often go wrong, with the reason for each.',
    svg: () => {
      const LK = ['import Lake', 'open Lake DSL', 'require aeneas from "/path/to/aeneas/backends/lean"', 'package «my-crate» {}', '@[default_target]', 'lean_lib «MyCrate»'];
      return hd('Two files that need care') +
        frag(1, t(40, 120, 'aeneas/backends/lean/lean-toolchain', { s: 14, m: 1, c: 'd' }) + arr(140, 132, 140, 182, 'd') + t(152, 164, 'cp', { s: 15, m: 1, c: 'd', w: 700 }) +
          codeL(40, 190, 380, ['leanprover/lean4:v4.36.0'], { s: 17, title: 'proofs/lean-toolchain' }) +
          t(40, 290, 'same Lean as the Aeneas library', { s: 17, c: 'b', w: 600 }) + cap(40, 314, '(whatever version Aeneas\'s own file names)', { s: 14 })) +
        frag(2, codeL(450, 100, 510, LK, { s: 15, title: 'proofs/lakefile.lean', hi: 2, hc: 'g' })) +
        frag(3, t(450, 360, 'require aeneas: its Lean library', { s: 18, c: 'g', w: 700 }) + t(450, 388, 'U32, Result, the spec notation, the tactics', { s: 17 }));
    } });

  add({ s: 5, d: 23, ti: 'Templates: copy, then fill in', b: '6',
    tech: 'Left: a dashed grey FunsExternal_Template.lean. Step 1: a "cp" arrow to a green FunsExternal.lean beside it (same for Types, as a dim second row). Step 2: an Aeneas box above re-runs: a rose "rewritten" stamp lands on the template, a green ✓ "left alone" on the copy. Step 3: inside the copy, stub lines become filled models: "a model of each thing Aeneas couldn\'t translate".',
    mo: ['The templates.', 'Copy each to the name without _Template.', 'Aeneas rewrites templates on every run; never your copies.', 'Fill in the stubs: a model of each missing piece.'],
    vo: "Now the templates. {s1} Copy each one to the same name, without underscore Template. {s2} Here's why. Every time you run Aeneas again, it writes the template files from scratch. But it never touches your copies. {s3} So in your copies, you fill in the stubs: a model of each thing Aeneas couldn't translate, saying what it does.",
    why: 'Gives the reason for the copy step, which the bare instruction leaves out.',
    svg: () => hd('The templates') +
      dfile(40, 220, 360, 'FunsExternal_Template.lean', { h: 150 }) + [0, 1, 2].map(k => t(56, 290 + k * 24, '-- stub', { s: 15, m: 1, c: 'd' })).join('') +
      cap(40, 400, 'TypesExternal_Template.lean: the same', { m: 1, s: 13 }) +
      frag(1, arr(406, 295, 520, 295, 'g') + t(463, 284, 'cp', { a: 'middle', s: 16, m: 1, c: 'g', w: 700 }) +
        file(526, 220, 360, 'FunsExternal.lean', 'g', { h: 150, blank: 1 }) + fragOut(3, [0, 1, 2].map(k => t(542, 290 + k * 24, '-- stub', { s: 15, m: 1, c: 'd' })).join(''))) +
      frag(2, tool(130, 80, 160, 60, 'Aeneas', { ls: 18 }) + t(300, 116, 'run again', { s: 14, c: 'd' }) + arr(210, 144, 210, 214, 'd') +
        D.stamp(220, 350, 'rewritten', 'r', { s: 18 }) + check(846, 252, 'g', 34) + t(846, 206, 'left alone', { a: 'middle', s: 15, c: 'g', w: 700 })) +
      frag(3, t(548, 292, 'def ffi_call … :=', { s: 15, m: 1, c: 'i' }) + t(548, 316, '  -- your model of it', { s: 15, m: 1, c: 'g' }) +
        t(526, 410, 'a model of each thing Aeneas', { s: 17, c: 'g', w: 600 }) + t(526, 432, 'could not translate', { s: 17, c: 'g', w: 600 })) });

  add({ s: 5, d: 23, ti: 'Build once, before proving', b: '8',
    tech: 'A terminal: cd proofs && lake build. Step 1: a green ✓ and "the generated code compiles against Aeneas". Step 2: a row of small dependency boxes turning green: "dependencies compiled: the editor answers fast from here on". A dim note: "build now, and once more at the end".',
    mo: ['Build once before you prove anything.', 'The generated code compiles.', 'Dependencies are ready: the editor answers fast.'],
    vo: "Before you prove anything, build once. {s1} In the proofs folder, run lake build. If it succeeds, the generated code compiles against Aeneas, and your setup is right. {s2} And every dependency is now compiled, so the editor can answer quickly from here on. The long build happens once, now, and not in the middle of a proof.",
    why: 'Moves the first build to where it helps: it checks the setup and warms the editor.',
    svg: () => hd('Build once, before proving') + term(40, 110, 920, ['{d|$} cd proofs && {b|lake build}'], { s: 22 }) +
      frag(1, check(80, 268, 'g', 40) + t(116, 266, 'the generated code compiles against Aeneas', { s: 22, w: 600 })) +
      frag(2, ['Aeneas', 'Mathlib', 'Types.lean', 'Funs.lean'].map((l, k) => box(80 + k * 180, 320, 160, 54, 'g', { l, ls: 16, fo: 0.14 })).join('') +
        t(80, 420, 'dependencies compiled: the editor answers fast from here on', { s: 18, c: 'g', w: 600 }) +
        cap(80, 470, 'build now, and once more at the end')) });

  /* ============ S6 · Step 4 ============ */
  const HDR = ['import Aeneas', 'import MyCrate.Code.Funs', '', 'open MyCrate'];
  add({ s: 6, d: 29, ti: 'Step 4: the proof file', b: '7',
    tech: 'An editor, Properties/Basic.lean, with four lines. Steps 1–3: each line lights with a note to its right: import Aeneas ("its definitions and tactics"), import MyCrate.Code.Funs ("your translated code"), open MyCrate ("write add_overflow, not MyCrate.add_overflow"). Step 4: a dim card below: "#setup_aeneas_simps: in older examples; deprecated, still works, warns. Leave it out."',
    mo: ['The proof file under Properties/.', 'import Aeneas.', 'import your translated code.', 'open MyCrate.', 'An older line you may see: deprecated.'],
    vo: "Step four: the first spec. It goes in a file under Properties. {s1} Import Aeneas brings in its definitions and tactics. {s2} Import MyCrate dot Code dot Funs brings in your translated code. {s3} And open MyCrate lets you write add_overflow, instead of MyCrate dot add_overflow. {s4} Older examples also have a line here: hash setup aeneas simps. It's deprecated now. It still works, but it prints a warning, so leave it out.",
    why: 'The three lines every proof file starts with; the deprecated line is named once so the viewer recognises it.',
    svg: () => {
      const x = 40, y = 90, s = 20, px = x + 12, py = y + 40;
      const note = (k, txt, c) => mark(px, py, s, k, 0, HDR[k].length, c) + t(520, py + 16 + k * s * 1.45 + s * 1.45 * 0.7, txt, { s: 17, c, w: 600 });
      return hd('Step 4 · the first spec') + edL(x, y, 920, HDR, { s, name: 'proofs/MyCrate/Properties/Basic.lean' }) +
        frag(1, note(0, 'its definitions and tactics', 'b')) + frag(2, note(1, 'your translated code', 'b')) + frag(3, note(3, 'write add_overflow, not MyCrate.add_overflow', 'c')) +
        frag(4, box(40, 380, 920, 96, 'd', { fo: 0.05, dash: 1 }) + t(60, 414, '#setup_aeneas_simps', { s: 19, m: 1, c: 'd', w: 600 }) +
          t(60, 446, 'in older examples · deprecated: it still works, but warns · leave it out', { s: 17, c: 'd' }));
    } });

  add({ s: 6, d: 26, ti: 'The spec, part by part', b: '7',
    tech: 'The spec in a code panel (three lines). Steps 1–4: a part lights and a numbered note appears below: 1 add_overflow_spec (blue) "the name of the fact"; 2 (a b : U32) (teal) "for any two U32 values a and b"; 3 (h : a.val + b.val ≤ U32.max) (gold) "if the sum fits"; 4 the ⦃ ⦄ claim (green) "add_overflow a b succeeds, and its result c has c.val = a.val + b.val".',
    mo: ['The spec reads like a sentence.', 'Its name.', 'For any two U32 values a and b…', '…if the sum fits…', '…then add_overflow a b succeeds with c, and c.val = a.val + b.val.'],
    vo: "Here is the spec itself. It reads left to right, like a sentence. {s1} The theorem's name: add_overflow_spec. {s2} For any two U32 values, a and b... {s3} if a dot val plus b dot val is at most U32.max, in other words, if the sum fits... {s4} then add_overflow of a and b succeeds, with a result c, and c's value is a plus b.",
    why: 'The heart of the video: the viewer can read the theorem as plain English.',
    svg: () => {
      const x = 40, y = 90, s = 17;
      const P = [[1, 'add_overflow_spec', 'b', 'the name of the fact'], [1, '(a b : U32)', 'c', 'for any two U32 values a and b'],
        [1, '(h : a.val + b.val ≤ U32.max)', 'a', 'if the sum fits  (h is the name of this assumption)'], [2, 'add_overflow a b ⦃ c => c.val = a.val + b.val ⦄', 'g', 'add_overflow a b succeeds, and its result c has c.val = a.val + b.val']];
      return hd('The spec') + codeL(x, y, 920, SPEC, { s }) +
        P.map(([k, part, c, note], n) => {
          const i0 = SPEC[k].indexOf(part);
          return frag(n + 1, mark(x, y, s, k, i0, i0 + [...part].length, c) +
            badge(56, 268 + n * 56, n + 1, c) + t(80, 274 + n * 56, note, { s: 19, c: n === 3 ? 'g' : 'i', w: 600 }));
        }).join('');
    } });

  add({ s: 6, d: 33, ti: 'Reading the brackets, and the bound', b: '7',
    tech: 'Left: f ⦃ x => P x ⦄ large in mono, with its reading below: "f succeeds with some value x, and P x holds". A rose aside: "if f fails, the claim is false". Step 2: a number line of the sum a.val + b.val against U32.max; the endpoint U32.max is a filled green dot labelled "fits"; ≤ (green) covers it, < (grey, dashed) stops one short: "≤ is exactly \'fits\'; < leaves out that one case".',
    mo: ['The brackets.', 'f ⦃ x => P x ⦄: f succeeds with x, and P x holds.', '≤ is exactly "the sum fits".'],
    vo: "That last part uses special brackets. {s1} f, then brackets around x arrow P of x, means: f succeeds, with some value x, and P holds of x. So the claim also says that the function doesn't fail. {s2} And notice the bound is at most, not less than. A sum of exactly U32.max still fits, so at most is exactly the right condition. A theorem with less than would still be true, but weaker: it would say nothing about that one case.",
    why: 'Explains the notation once, and why the hypothesis uses ≤.',
    svg: () => hd('Reading the brackets') + lc(60, 160, 'f ⦃ x => P x ⦄', { s: 40 }) +
      frag(1, t(60, 220, 'f succeeds, with some value x, and P x holds', { s: 22, c: 'g', w: 700 }) + t(60, 252, 'so the claim also says: f does not fail', { s: 18, c: 'd' })) +
      frag(2, line(80, 400, 660, 400, 'p', { sw: 3 }) + t(80, 430, '0', { a: 'middle', s: 16, m: 1, c: 'd' }) +
        C_(560, 400, 9, 'g', 1, { sw: 0 }) + t(560, 436, 'U32.max', { a: 'middle', s: 16, m: 1, c: 'g' }) + t(560, 372, 'fits', { a: 'middle', s: 15, c: 'g', w: 700 }) +
        t(80, 372, 'a.val + b.val', { s: 17, m: 1, c: 'a' }) +
        line(80, 470, 560, 470, 'g', { sw: 5 }) + t(580, 476, '≤ U32.max : exactly "it fits"', { s: 17, m: 1, c: 'g', w: 600 }) +
        line(80, 500, 540, 500, 'd', { sw: 4, dash: 1 }) + t(580, 506, '< U32.max : leaves one case out', { s: 17, m: 1, c: 'd' })) });

  add({ s: 6, d: 31, ti: 'Pause: could you drop h?', b: '7.pause',
    tech: 'Pause beat. The spec with the hypothesis h struck through in rose, and the question "Could you drop h?". The ring top right. Step 1 (after the gap): a = b = U32.max in mono; the sum 8,589,934,590 does not fit; a rose "fail" tile; "no result c: the claim is false, so it can\'t be proved".',
    mo: ['Could you drop h and still prove it? (pause)', 'No: a = b = U32.max fails, so there is no c.'],
    vo: "Here's a question. Could you drop the hypothesis h, and prove that add_overflow always succeeds? <gap 4> {s1} No. Take a and b both equal to U32.max. Their sum doesn't fit, so the addition fails, and there's no result c at all. The claim is false for those inputs, and false things can't be proved. The hypothesis isn't decoration. It's exactly the condition under which the function works.",
    why: PAUSE + ' The answer shows why a precondition belongs in a spec.',
    svg: () => {
      const L = 'theorem add_overflow_spec (a b : U32) (h : a.val + b.val ≤ U32.max) :', s = 17, i0 = L.indexOf('(h :'), i1 = L.indexOf(') :') + 1;
      return pz() + hd('Could you drop h?') + codeL(40, 126, 920, [L, '  add_overflow a b ⦃ c => c.val = a.val + b.val ⦄'], { s }) +
        line(40 + 16 + i0 * s * MW, 126 + 16 + 0.7 * s * 1.45 - 6, 40 + 16 + i1 * s * MW, 126 + 16 + 0.7 * s * 1.45 - 6, 'r', { sw: 3 }) +
        frag(1, t(60, 260, 'a = b = U32.max', { s: 22, m: 1, c: 'a', w: 600 }) + t(60, 296, 'a.val + b.val = 8,589,934,590  > U32.max', { s: 19, m: 1 }) +
          box(60, 324, 130, 60, 'r', { l: 'fail', ls: 26, lm: 1, fo: 0.18 }) + t(214, 352, 'no result c: the claim is false for these inputs,', { s: 18 }) +
          t(214, 378, 'so it cannot be proved', { s: 18 }) +
          t(60, 450, 'h is exactly the condition under which the function works.', { s: 19, c: 'g', w: 700 }));
    } });

  add({ s: 6, d: 23, ti: 'The proof: unfold, step', b: '7',
    tech: 'The whole theorem in an editor, with the two proof lines unfold add_overflow and step. Below, a teal "goal" panel. Opening: ⊢ add_overflow a b ⦃ … ⦄. Step 1: unfold lights; the goal becomes ⊢ (a + b) ⦃ c => c.val = a.val + b.val ⦄. Step 2: step lights; the goal panel turns green: "No goals", with a note "step used the built-in spec for U32 addition, and h for the overflow check".',
    mo: ['Two lines of proof.', 'unfold: the goal is about a + b.', 'step: the addition spec and h close it. No goals.'],
    vo: "Now the proof. Two lines. {s1} Unfold add_overflow replaces the name with its body, so the goal is about a plus b directly. {s2} Then step. It looks up the spec that Aeneas already has for adding two U32 values, checks the overflow condition using h, and the goal is closed. No goals left: the theorem is proved.",
    why: 'The proof is short; the frame shows what each line does to the goal.',
    svg: () => {
      const L = [...SPEC, '  unfold add_overflow', '  step'], s = 16, x = 40, y = 70, px = x + 12, py = y + 40;
      const goal = (lines, c, title) => R_(40, 330, 920, 120, c, 0.07, { rx: 10, sw: 1.8 }) + t(54, 354, title || 'goal', { s: 13, c, w: 700 }) +
        lines.map((l, i) => lc(60, 394 + i * 30, l, { s: 20 })).join('');
      return edL(x, y, 920, L, { s, name: 'proofs/MyCrate/Properties/Basic.lean' }) +
        fragOut(1, goal(['⊢ add_overflow a b ⦃ c => c.val = a.val + b.val ⦄'], 'c')) +
        frag(1, mark(px, py, s, 3, 2, 21, 'b')) + frag(1, fragOut(2, goal(['⊢ (a + b) ⦃ c => c.val = a.val + b.val ⦄'], 'c'))) +
        frag(2, mark(px, py, s, 4, 2, 6, 'g') + R_(40, 330, 920, 120, 'g', 0.1, { rx: 10, sw: 2.2 }) + t(54, 354, 'goal', { s: 13, c: 'g', w: 700 }) +
          t(60, 398, 'No goals', { s: 26, c: 'g', w: 800 }) + check(220, 398, 'g', 30) +
          t(60, 432, 'step used the built-in spec for U32 addition, and h for the overflow check', { s: 16, c: 'd' }));
    } });

  add({ s: 6, d: 26, ti: '@[step]: specs that compose', b: '7',
    tech: 'Left: a card "@[step] add_overflow_spec". Step 1: it slides into a drawer labelled "step looks here", among other specs (U32 +, Vec index, …). Step 2: right, an example caller (add3) whose line let s ← add_overflow a b lights; an arrow from the drawer to it: "step uses add_overflow_spec here". Step 3: a three-level stack, small functions at the bottom, callers above, "prove the small ones once".',
    mo: ['The @[step] attribute.', 'It files the spec where step looks.', 'Callers use it without unfolding add_overflow.', 'Proofs build from the bottom up.'],
    vo: "One more thing about that first line: the step attribute. {s1} It files the theorem away, in a list that the step tactic searches. {s2} So when another function calls add_overflow, step finds this spec, and the caller's proof uses it, without looking inside add_overflow again. {s3} Proofs build up from the bottom: prove the small functions once, and every caller gets them for free.",
    why: 'Explains why the spec is registered, and how one proof helps the next.',
    svg: () => {
      const CL = ['def add3 (a b c : U32) : Result U32 := do', '  let s ← add_overflow a b', '  add_overflow s c'];
      return hd('@[step]: specs that compose') + box(40, 110, 260, 54, 'g', { l: '@[step] add_overflow_spec', ls: 15, lm: 1 }) +
        frag(1, R_(40, 210, 260, 200, 'p', 0.05, { rx: 8 }) + t(56, 236, 'step looks here', { s: 14, c: 'd', w: 700 }) +
          box(56, 250, 228, 36, 'p', { l: 'U32 addition', ls: 14, lm: 1, fo: 0.08 }) + box(56, 294, 228, 36, 'p', { l: 'Vec indexing', ls: 14, lm: 1, fo: 0.08 }) +
          box(56, 338, 228, 40, 'g', { l: 'add_overflow_spec', ls: 15, lm: 1 }) + arr(170, 168, 170, 206, 'g')) +
        frag(2, t(340, 120, 'a caller (example)', { s: 14, c: 'd', w: 700 }) + codeL(340, 132, 620, CL, { s: 17 }) + mark(340, 132, 17, 1, 2, 26, 'g') +
          PA('M290 358 C470 358 560 330 560 276', 'g', { sw: 2 }) + arr(560, 280, 560, 240, 'g', { sw: 2 }) + t(580, 290, 'step uses add_overflow_spec here', { s: 16, c: 'g', w: 600 })) +
        frag(3, box(380, 420, 520, 34, 'g', { l: 'your crate\'s API', ls: 14, fo: 0.1 }) + box(420, 460, 440, 30, 'g', { l: 'callers', ls: 13, fo: 0.14 }) +
          box(460, 496, 360, 28, 'g', { l: 'small functions: proved once', ls: 13, fo: 0.2 }));
    } });

  /* ============ S7 · Steps 5 and 6 ============ */
  add({ s: 7, d: 35, ti: 'Step 5: prove with fast feedback', b: '8',
    tech: 'Two panels. Step 1: left "you": an editor and an infoview with a loop arrow, "edit · see the goal · edit, in under a second". Step 2: right "an AI agent": lean-lsp-mcp with three tool pills lean_goal, lean_diagnostic_messages, lean_multi_attempt. Step 3: across the bottom, a rose-outlined note: "not a full build after every change: minutes, and no goal shown".',
    mo: ['Step 5: proving should be quick.', 'In the editor: goal and errors as you type.', 'An agent: the same loop through lean-lsp-mcp.', 'Not a full build after every change.'],
    vo: "Step five is the proving itself, and it should be quick. {s1} In the editor, Lean shows you the current goal and any errors as you type, in well under a second. Change a line, look, change it again. {s2} An AI agent gets the same loop through lean-lsp-mcp. lean_goal shows the goal, lean_diagnostic_messages shows the errors, and lean_multi_attempt tries several tactics at once. {s3} What you shouldn't do is run a full build after every change. That can take minutes, and it doesn't show you the goal.",
    why: 'Sets the working rhythm. Names only lean-lsp-mcp tools that exist.',
    svg: () => hd('Step 5 · prove, with fast feedback') +
      frag(1, box(40, 100, 440, 300, 'b', { fo: 0.04 }) + t(60, 130, 'you, in the editor', { s: 16, c: 'b', w: 700 }) + person(110, 210, { c: 'b' }) +
        editor(170, 150, 290, 110, 'Basic.lean') + info(170, 270, 290, ['⊢ …'], { s: 16 }) +
        PA('M110 270 C110 340 160 360 165 330', 'b', { sw: 2 }) + t(60, 380, 'edit · see the goal · edit, in under a second', { s: 15, c: 'b', w: 600 })) +
      frag(2, box(520, 100, 440, 300, 'v', { fo: 0.04 }) + t(540, 130, 'an AI agent, through lean-lsp-mcp', { s: 16, c: 'v', w: 700 }) +
        pill(540, 160, 'lean_goal', 'v', { s: 16 }) + t(700, 182, 'the goal', { s: 15 }) +
        pill(540, 220, 'lean_diagnostic_messages', 'v', { s: 16 }) + t(820, 242, 'errors', { s: 15 }) +
        pill(540, 280, 'lean_multi_attempt', 'v', { s: 16 }) + t(760, 302, 'several tactics', { s: 15 }) +
        cap(540, 370, 'pip install lean-lsp-mcp', { m: 1, s: 14 })) +
      frag(3, box(40, 430, 920, 70, 'r', { fo: 0.05 }) + t(60, 472, 'Not: lake build after every change. Minutes per try, and no goal shown.', { s: 18, w: 600 })) });

  add({ s: 7, d: 28, ti: 'Done means zero and zero', b: '8',
    tech: 'Two big counters side by side: "errors 0" and "sorry 0", both green (step 1), with "sorry = a proof not written yet". Step 2: a dashed template stub with a sorry inside, linked to the counter: "a stub you rely on counts too". Step 3: a terminal at the bottom: cd proofs && lake build, with a green ✓: "Step 6: one last build of everything".',
    mo: ['When is a proof done?', 'Zero errors, zero sorry.', 'Including anything you rely on, like an unfilled stub.', 'Step 6: one last lake build.'],
    vo: "So when is a proof done? {s1} When there are zero errors, and zero sorry. Sorry is Lean's placeholder for a proof you haven't written yet. {s2} And that counts everything your proof relies on. A template stub you never filled in is a hole too, even if your own file is clean. {s3} Step six: one last lake build of the whole project, to confirm that it all fits together.",
    why: 'A precise finish line, including the hole the templates can leave.',
    svg: () => hd('Done means zero and zero') +
      frag(1, box(80, 100, 360, 150, 'g', { fo: 0.1 }) + t(260, 160, 'errors', { a: 'middle', s: 22, c: 'g', w: 700 }) + t(260, 224, '0', { a: 'middle', s: 56, m: 1, c: 'g', w: 800 }) +
        box(560, 100, 360, 150, 'g', { fo: 0.1 }) + t(740, 160, 'sorry', { a: 'middle', s: 22, m: 1, c: 'g', w: 700 }) + t(740, 224, '0', { a: 'middle', s: 56, m: 1, c: 'g', w: 800 }) +
        cap(560, 276, 'sorry: Lean\'s placeholder for a proof not written yet', { s: 14 })) +
      frag(2, dfile(560, 300, 360, 'FunsExternal.lean', { h: 80, sub: 'an unfilled stub: still a hole' }) + PA('M905 296 V256', 'r', { sw: 2, dash: 1 })) +
      frag(3, term(80, 400, 460, ['{d|$} cd proofs && {b|lake build}'], { s: 18 }) + check(570, 458, 'g', 34) + t(600, 456, 'Step 6: one last build of everything', { s: 18, c: 'g', w: 700 })) });

  add({ s: 7, d: 24, ti: 'The checklist', b: '8',
    tech: 'Eight lines in a column, each with an empty box. Steps 1–4: ticks land two at a time (green ✓): .llbc written; Types and Funs written; templates copied and filled; toolchain matches; lakefile requires aeneas; lake build succeeds; first @[step] theorem checks; (agents) lean-lsp-mcp can open and query files.',
    mo: ['The whole route as a checklist.', 'Charon and Aeneas ran.', 'Templates and toolchain.', 'Lakefile and build.', 'First theorem; agent tools.'],
    vo: "Here's the whole route, as a checklist. {s1} Charon writes the LLBC file without errors, and Aeneas writes Types and Funs. {s2} The templates are copied and filled in, and the toolchain matches Aeneas. {s3} The lakefile requires Aeneas, and lake build succeeds. {s4} The first step theorem checks. And, for an agent, the lean-lsp-mcp tools can open and query your files.",
    why: 'A list the viewer can work through on their own crate.',
    svg: () => {
      const L = ['charon writes my_crate.llbc, no errors', 'aeneas writes Types.lean and Funs.lean', 'the _Template files are copied and filled in', 'lean-toolchain matches Aeneas',
        'lakefile.lean has require aeneas', 'lake build succeeds', 'the first @[step] theorem checks', 'agents: lean-lsp-mcp can open and query files'];
      const row = k => R_(80, 106 + k * 52, 28, 28, 'd', 0.05, { rx: 5 }) + t(130, 128 + k * 52, L[k], { s: 19, c: k === 7 ? 'd' : 'i' });
      const tk = k => check(94, 130 + k * 52, 'g', 26);
      return hd('The checklist') + L.map((_, k) => row(k)).join('') + [0, 1, 2, 3].map(j => frag(j + 1, tk(2 * j) + tk(2 * j + 1))).join('');
    } });

  /* ============ S8 · Outro ============ */
  add({ s: 8, d: 30, ti: 'Rust in, proof out', b: '9',
    tech: 'The six stations again, each with its command or file under it. Step 1: a green card: "a checked fact about the real Rust function, for every input · a spec the next proof can reuse". Step 2: "Rust In, Proof Out" large, green.',
    mo: ['The route, once more.', 'What you get.', 'Rust in, proof out.'],
    vo: "So that's the route. Charon turns Rust into LLBC. Aeneas turns LLBC into Lean. A Lean project, pinned to the same Lean, holds it. You state what a function does, and step proves it, until there are no errors and no sorry. {s1} And what you get is a checked fact about the real Rust function, for every input there is, and a spec the next proof up can reuse. {s2} Rust in, proof out.",
    why: 'Closes on the route and the payoff.',
    svg: () => STA.map((_, i) => station(SX(i), 130, i + 1, ...STA[i]) + (i ? arr(SX(i - 1) + 36, 130, SX(i) - 36, 130, 'd', { sw: 2 }) : '')).join('') +
      frag(1, box(140, 280, 720, 96, 'g', { fo: 0.08 }) + t(500, 318, 'a checked fact about the real Rust function, for every input', { a: 'middle', s: 19, w: 600 }) +
        t(500, 350, 'and a spec the next proof up can reuse', { a: 'middle', s: 18, c: 'g' })) +
      frag(2, t(500, 470, 'Rust In, Proof Out', { a: 'middle', s: 50, c: 'g', w: 800 })) });

  // numbering and timing
  let start = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = start; start += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: start };
})(typeof window !== 'undefined' ? window : globalThis);
