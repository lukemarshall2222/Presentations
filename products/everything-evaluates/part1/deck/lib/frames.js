/* Storyboard data for "Everything Evaluates" (Programming in Lean, video 1 of 4): one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration) · b: outline beat ids (OUTLINE.md §§ 1–5)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text, and stands alone. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, check, cross, strike, ring, banner, cells, gear, doc,
    R_, C_, PA, lc, codeL, info, nope, ladder, ttag, fmach, editor, col, n1 } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What Lean is, and how you talk to it', fam: 'pe' },
    { id: 'S2', name: 'Evaluation: programs are expressions', fam: 'se' },
    { id: 'S3', name: 'Types', fam: 'ge' },
    { id: 'S4', name: 'Definitions and functions', fam: 'em' },
    { id: 'S5', name: 'Types are values too', fam: 'ac' },
    { id: 'S6', name: 'Outro', fam: 'tr' },
  ];

  const F = [];
  const add = f => F.push(f);
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  // an editor window holding a code panel
  const edH = (n, s = 18) => 40 + codeL.h(n, { s }) + 12;
  const ed = (x, y, w, lines, o = {}) => editor(x, y, w, edH(lines.length, o.s), o.name || 'Main.lean') + codeL(x + 12, y + 40, w - 24, lines, { s: o.s || 18, hi: o.hi });
  // a gold value tile
  const val = (x, y, v, o = {}) => box(x, y, o.w || 60, o.h || 46, 'a', { l: String(v), ls: o.s || 22, lm: 1, fo: 0.16, rx: 8 });
  const ell = (cx, cy, rx, ry, c, fo = 0.15) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${col(c)}" fill-opacity="${fo}" stroke="${col(c)}" stroke-width="2.2"/>`;
  const shield = (x, y, c = 'c') => PA(`M${x} ${y - 30} L${x + 26} ${y - 20} V${y + 2} Q${x + 24} ${y + 24} ${x} ${y + 34} Q${x - 24} ${y + 24} ${x - 26} ${y + 2} V${y - 20} Z`, c, { fill: c, fo: 0.15 }) + check(x, y + 10, c, 24);
  const rot = (inner, a, x, y) => `<g transform="rotate(${a} ${x} ${y})">${inner}</g>`;

  /* ============ S0 · Cold open ============ */
  add({ s: 0, d: 25, ti: 'One line, one value', b: '1.hook',
    tech: 'An editor window (Main.lean) with one line, "#eval 1 + 2", large. Step 1: the infoview panel to its right answers 3 (gold), joined by a dim arrow. Step 2: a two-line caption under both: "Write an expression. Lean tells you its value." and, dim, "no statements · no changing variables · just values".',
    mo: ['#eval 1 + 2, in an editor.', 'Lean answers: 3.', 'Write an expression; Lean tells you its value.'],
    vo: "Here's a single line of Lean. Hash-eval, one plus two. {s1} And right beside it, Lean answers: three. {s2} That's the whole idea of Lean as a programming language. You write an expression, and Lean tells you its value. No list of instructions to run in order, and no variables changing behind your back. Just expressions, and their values. Everything evaluates.",
    why: 'Opens on the smallest complete Lean interaction, which is also the thesis of the video.',
    svg: () => ed(60, 150, 500, ['#eval 1 + 2'], { s: 26 }) +
      frag(1, arr(568, 212, 612, 212, 'd', { sw: 2.5 }) + info(620, 166, 300, ['3'], { s: 34 })) +
      frag(2, t(500, 390, 'Write an expression. Lean tells you its value.', { a: 'middle', s: 26, w: 700 }) +
        t(500, 428, 'no statements · no changing variables · just values', { a: 'middle', s: 17, c: 'd' })) });

  add({ s: 0, d: 27, ti: 'Title and road map', b: '1.hook',
    tech: 'Title "Everything Evaluates" large, centred, with a dim subtitle. Steps 1–4: four numbered road-map rows build under it: 1 evaluation (gold), 2 types (teal), 3 definitions and functions (blue), 4 types are values too (lilac).',
    mo: ['Everything Evaluates.', 'Evaluation, step by step.', 'Types.', 'Definitions and functions.', 'Types are values too.'],
    vo: "This video builds up from that one line. {s1} First, evaluation: how Lean finds the value of an expression, step by step, the way you'd work out arithmetic. {s2} Then types, which every expression has before it can be evaluated. {s3} Then definitions and functions, including the surprising fact that every Lean function takes exactly one argument. {s4} And finally, a twist: in Lean, types are values too.",
    why: 'Sets out the four-part shape of the video so the viewer knows where it is heading.',
    svg: () => t(500, 140, 'Everything Evaluates', { a: 'middle', s: 58, w: 800 }) + t(500, 180, 'programming in Lean, from the ground up', { a: 'middle', s: 20, c: 'd' }) +
      [['Evaluation: programs are expressions', 'a'], ['Types: what every expression has', 'c'], ['Definitions and functions', 'b'], ['Types are values too', 'v']].map(([l, c], i) =>
        frag(i + 1, box(230, 222 + i * 70, 540, 54, c, { fo: 0.08 }) + t(265, 257 + i * 70, String(i + 1), { s: 24, c, w: 800 }) + t(305, 257 + i * 70, l, { s: 22, w: 600 }))).join('') });

  /* ============ S1 · What Lean is ============ */
  add({ s: 1, d: 36, ti: 'Two doors into one language', b: '1',
    tech: 'A paper-grey "Lean" box at the top, captioned "an interactive theorem prover". Step 1: two doors below, joined to it: "programs" (blue) and "proofs" (green), with a teal caption "one logic: dependent type theory" and a dim note "Lean is largely written in Lean". Step 2: the programs door brightens; a blue pill "this video" above it.',
    mo: ['Lean: an interactive theorem prover.', 'One logic: programs and proofs are the same stuff.', 'This video takes the programs door.'],
    vo: "Lean began life as a theorem prover: a tool for writing mathematical proofs, and having a computer check every step. It was first developed at Microsoft Research, and is now developed at the Lean FRO. {s1} It's built on a logic called dependent type theory, and in that logic, programs and proofs are made of the same stuff. So Lean is also a programming language, and a serious one: Lean is largely written in Lean itself. {s2} There are two doors into Lean, then. This video goes through the programs door.",
    why: 'Places the programming side of Lean against the proving side the viewer may have heard of.',
    svg: () => {
      const door = (x, c, l, lit) => R_(x, 250, 130, 180, c, lit ? 0.3 : 0.1, { rx: 8, sw: lit ? 4 : 2.5 }) + C_(x + 106, 345, 6, c, 0.9, { sw: 0 }) + t(x + 65, 460, l, { a: 'middle', s: 22, c, w: 700 });
      return box(410, 90, 180, 70, 'p', { l: 'Lean', ls: 34, fo: 0.08 }) + cap(610, 132, 'an interactive theorem prover', { s: 17 }) +
        frag(1, PA('M470 160 V220 H315 V246', 'd', { sw: 2 }) + PA('M530 160 V220 H685 V246', 'd', { sw: 2 }) + door(250, 'b', 'programs') + door(620, 'g', 'proofs') +
          t(500, 330, 'one logic:', { a: 'middle', s: 17, c: 'c' }) + t(500, 356, 'dependent type theory', { a: 'middle', s: 19, c: 'c', w: 700 }) +
          cap(40, 520, 'Lean is largely written in Lean')) +
        frag(2, door(250, 'b', 'programs', 1) + pill(255, 478, 'this video', 'b', { s: 16, w: 120 }));
    } });

  add({ s: 1, d: 33, ti: 'Four words for Lean', b: '1',
    tech: 'Heading. Steps 1–4: four cards fill a row, each a word and a two-line gloss: strict (paper), pure (green), functional (blue), dependent types (teal).',
    mo: ['As a programming language, Lean is…', 'Strict: arguments first.', 'Pure: no hidden side effects.', 'Functional: functions are values.', 'Dependent types: types can contain programs.'],
    vo: "As a programming language, Lean is described with four words. {s1} Strict: when you call a function, its arguments are worked out first, before the body runs, just as in most languages. {s2} Pure: a program can't quietly change memory, or send an email, or delete a file. {s3} Functional: functions are values like any other, and running a program works like evaluating a mathematical expression. {s4} And dependent types, the most unusual of the four: types can contain programs, and programs can compute types.",
    why: 'The four properties are the frame every later section hangs from.',
    svg: () => hd('As a programming language, Lean is…') +
      [['strict', 'p', 'arguments are worked\nout before the body runs'], ['pure', 'g', 'no hidden effects on\nmemory, email or files'], ['functional', 'b', 'functions are values;\nrunning is evaluating'], ['dependent types', 'c', 'types can contain\nprograms']].map(([w, c, gl], i) =>
        frag(i + 1, box(40 + i * 236, 130, 214, 250, c, { fo: 0.07 }) + t(147 + i * 236, 200, w, { a: 'middle', s: w.length > 10 ? 22 : 28, c, w: 800 }) +
          t(147 + i * 236, 280, gl, { a: 'middle', s: 16, c: 'i' }))).join('') });

  add({ s: 1, d: 35, ti: 'Pure: unless the type says so', b: '1',
    tech: 'Heading "Side effects". Three paper-grey icons in a row: a file, an envelope, a database. Step 1: a rose ✗ lands on each. Step 2: a green stamp under them: "unless its type says so".',
    mo: ['Side effects: files, messages, databases.', 'In Lean, evaluation does none of it quietly.', 'Unless its type says so.'],
    vo: "Pure deserves a closer look, because it shapes everything else. In most languages, any function call might write to a file, send a message over the network, or update a database. Those are called side effects. {s1} In Lean, evaluating an expression can't do any of that on the quiet. {s2} A Lean program can still do those things, but only when its type says so. A function whose type says nothing about effects just computes a value, and you can trust it to do only that.",
    why: 'Purity is what makes the "programs are expressions" model honest; it gets one frame of its own.',
    svg: () => hd('Side effects') +
      doc(150, 160, 120, 150, 'file', null, { c: 'p' }) + cap(210, 345, 'write a file', { a: 'middle' }) +
      R_(430, 190, 150, 100, 'p', 0.08, { rx: 6 }) + PA('M430 190 L505 248 L580 190', 'p', { sw: 2.2 }) + cap(505, 345, 'send a message', { a: 'middle' }) +
      ell(800, 180, 60, 16, 'p', 0.12) + PA('M740 180 V290 Q800 314 860 290 V180', 'p', { fill: 'p', fo: 0.08, sw: 2.2 }) + PA('M740 225 Q800 249 860 225', 'p', { sw: 1.6 }) + cap(800, 345, 'update a database', { a: 'middle' }) +
      frag(1, cross(210, 260, 'r', 70) + cross(505, 260, 'r', 70) + cross(800, 260, 'r', 70)) +
      frag(2, stamp(500, 440, 'unless its type says so', 'g', { s: 26, r: -4 })) });

  add({ s: 1, d: 27, ti: 'Four tools', b: '1',
    tech: 'Heading. Step 1: two blue chips, "elan" (installs and switches Lean versions · like rustup or ghcup) and "lake" (builds packages and their dependencies · like cargo, make or Gradle). Step 2: "lean" (checks and compiles files · usually run for you) and "editor" (shows Lean’s feedback as you type · VS Code, Emacs). Analogues in dim grey.',
    mo: ['The tools you will meet.', 'elan and lake.', 'lean and the editor.'],
    vo: "To work in Lean, you'll meet four tools. {s1} elan installs Lean and switches between its versions, the way rustup does for Rust. And lake builds projects and fetches their dependencies, like cargo or make. {s2} lean itself checks and compiles files, though you'll rarely run it by hand. And an editor plugin, for VS Code or Emacs, shows you what Lean has to say as you type.",
    why: 'Names the tools once, so they are familiar, without turning into an install guide.',
    svg: () => hd('The tools') +
      [['elan', 'installs and switches\nLean versions', 'like rustup or ghcup'], ['lake', 'builds packages and\ntheir dependencies', 'like cargo, make, Gradle'], ['lean', 'checks and compiles\nfiles', 'usually run for you'], ['editor', 'shows Lean’s feedback\nas you type', 'VS Code, Emacs']].map(([n, d, a], i) =>
        frag(i < 2 ? 1 : 2, box(40 + i * 236, 150, 214, 230, 'b', { fo: 0.07 }) + t(147 + i * 236, 215, n, { a: 'middle', s: 32, c: 'b', w: 700, m: 1 }) +
          t(147 + i * 236, 275, d, { a: 'middle', s: 16 }) + t(147 + i * 236, 350, a, { a: 'middle', s: 14, c: 'd' }))).join('') });

  add({ s: 1, d: 36, ti: 'The editor is the REPL', b: '1',
    tech: 'Opening: a grey terminal panel "a REPL" with "> 1 + 2", "3", "> _". Step 1: the terminal fades out; an editor window slides in with "#eval 1 + 2" and "#eval String.append "Hello, " "Lean!"", and the infoview to its right answering 3 and "Hello, Lean!", captioned "infoview". Step 2: a tip strip at the bottom: "\\alpha" in mono, an arrow, a large α: "type a backslash and a name".',
    mo: ['A REPL: type, and the answer prints underneath.', 'Lean: the answers appear beside your code, in the infoview.', 'Unicode: backslash and a name.'],
    vo: "Many languages give you a REPL: a prompt where you type an expression, and the answer prints underneath. {s1} Lean puts that loop inside your editor instead. You write hash-eval in front of any expression in your file, and the answer appears beside your code, in a panel called the infoview. Change the code, and the answer updates as you type. {s2} One practical tip. Lean code uses symbols like the Greek letter alpha, and arrows. To type one, write a backslash followed by its name: backslash alpha becomes alpha.",
    why: 'Establishes the editor-and-infoview pair that frames every #eval in the series, and the one input trick the code needs.',
    svg: () => fragOut(1, R_(60, 110, 380, 190, 'd', 0.06, { rx: 10 }) + t(78, 136, 'a REPL', { s: 13, c: 'd', w: 700 }) +
        t(80, 180, '> 1 + 2\n3\n> _', { s: 22, m: 1, c: 'p' })) +
      frag(1, ed(40, 100, 560, ['#eval 1 + 2', '#eval String.append "Hello, " "Lean!"'], { s: 18 }) +
        info(630, 112, 330, ['3', '"Hello, Lean!"'], { s: 20 }) + cap(795, 225, 'the infoview', { a: 'middle' })) +
      frag(2, box(40, 360, 600, 110, 'v', { fo: 0.06 }) + t(60, 388, 'typing symbols', { s: 14, c: 'v', w: 700 }) +
        t(80, 438, '\\alpha', { s: 30, m: 1, c: 'i' }) + arr(220, 428, 300, 428, 'd', { sw: 2.5 }) + t(330, 444, 'α', { s: 44, c: 'c', w: 700 }) +
        t(400, 436, 'a backslash and a name', { s: 17, c: 'd' })) });

  /* ============ S2 · Evaluation ============ */
  add({ s: 2, d: 33, ti: 'Evaluation is arithmetic', b: '2',
    tech: 'Heading. A rewrite ladder in large mono: "2 × (3 + 1)" with "(3 + 1)" glowing gold. Step 1: "⇒ 2 × 4", the whole row glowing. Step 2: "⇒ 8", a value. Step 3: right side: "x + 1" with a grey "x = ?" chip: "can’t finish until x has a value"; a banner: running a program means evaluating it.',
    mo: ['2 × (3 + 1): the brackets go first.', '⇒ 2 × 4.', '⇒ 8: a value.', 'x + 1 waits for x. A program is an expression.'],
    vo: "So what does evaluating mean? It's what you already do with arithmetic. Take two times, three plus one. {s1} First, three plus one is replaced by its value, four. {s2} Then two times four becomes eight. Eight can't be simplified any further. It's a value, and you're done. {s3} If an expression contains a variable, like x plus one, you can't finish until you know what x is. In Lean, programs are expressions, and running a program means evaluating it, exactly like this.",
    why: 'Introduces the rewrite ladder, the picture that carries every evaluation in the series.',
    svg: () => hd('Evaluating, step by step') +
      ladder(150, 170, ['2 × ⟦(3 + 1)⟧', '⟦2 × 4⟧', '8'], { s: 32, steps: [null, 1, 2] }) +
      frag(3, lc(640, 180, 'x + 1', { s: 32 }) + pill(640, 220, 'x = ?', 'd', { s: 16, w: 80 }) + cap(640, 290, 'can’t finish until x has a value') +
        banner('a program is an expression, and running it means evaluating it', { y: 470 })) });

  add({ s: 2, d: 40, ti: 'Names are labels, not boxes', b: '2',
    tech: 'Two panels. Left, grey, "most languages": "x = 1", "x = 2", "save(x)" in mono; a box labelled x whose 1 is struck and replaced by 2; an arrow from it to a file icon, "side effect" in rose. Right, gold, "Lean": "def x : Nat := 1"; a gold value tile 1 with a paper label tag "x" tied to it; "never reassigned · no side effects" in green. Step 3: banner "names are labels, not boxes".',
    mo: ['Two ways to think about a variable.', 'Most languages: a box you overwrite, plus side effects.', 'Lean: a name is given a value once.', 'Names are labels, not boxes.'],
    vo: "In most languages, a program is a list of instructions carried out in order, and a variable is a box in memory. {s1} You put one in the box, then later overwrite it with two, and along the way the program might save a file or send a request. Those extra actions are the side effects. {s2} Lean works the way mathematics does. Once a name has a value, it's never reassigned, and evaluating an expression has no side effects at all. {s3} So a Lean name isn't a box you can refill. It's a label stuck on a value.",
    why: 'The mental model that makes substitution safe; contrasted with the model the viewer already has.',
    svg: () => box(40, 80, 440, 350, 'd', { fo: 0.04 }) + t(60, 108, 'most languages', { s: 15, c: 'd', w: 700 }) +
      box(520, 80, 440, 350, 'a', { fo: 0.04 }) + t(540, 108, 'Lean', { s: 15, c: 'a', w: 700 }) +
      frag(1, t(70, 160, 'x = 1\nx = 2\nsave(x)', { s: 22, m: 1, c: 'p' }) + t(345, 152, 'x', { a: 'middle', s: 16, c: 'p', m: 1 }) +
        R_(290, 160, 110, 64, 'p', 0.08, { rx: 6 }) + t(318, 202, '1', { a: 'middle', s: 28, m: 1, c: 'd' }) + line(306, 192, 330, 192, 'r', { sw: 3 }) + t(372, 202, '2', { a: 'middle', s: 28, m: 1, c: 'p' }) +
        arr(345, 228, 345, 270, 'r', { sw: 2.2 }) + doc(305, 276, 80, 100, '', null, { c: 'p' }) + t(345, 405, 'side effect', { a: 'middle', s: 15, c: 'r', w: 700 })) +
      frag(2, lc(550, 160, 'def x : Nat := 1', { s: 22 }) + val(690, 240, 1, { w: 90, h: 70, s: 34 }) +
        line(735, 240, 805, 205, 'p', { sw: 1.8 }) + pill(800, 190, 'x', 'p', { s: 18, w: 46 }) +
        t(740, 370, 'never reassigned · no side effects', { a: 'middle', s: 16, c: 'g', w: 600 })) +
      frag(3, banner('a Lean name is a label stuck on a value, not a box you refill', { y: 470 })) });

  add({ s: 2, d: 36, ti: 'Swap equals for equals', b: '2',
    tech: 'Row 1: "10 - (2 + 2) ⇒ 6", with "(2 + 2)" glowing. Step 1: a column on the right: "(2 + 2)", "(3 + 1)", "4", each arrowing into one gold value tile 4. Step 2: rows "10 - (3 + 1) ⇒ 6" and "10 - 4 ⇒ 6" appear under row 1, each ⇒ 6 in green. Step 3: banner.',
    mo: ['10 - (2 + 2) ⇒ 6.', 'Three expressions, one value: 4.', 'Swap any of them in: still 6.', 'Same value in, same result out.'],
    vo: "This gives you a powerful guarantee. Look at ten minus, two plus two. It's six. {s1} Two plus two, three plus one, and plain four all have the same value. {s2} So you can swap any one of them in for another, and the whole expression still comes out as six. {s3} In Lean that's always true, however big the program. Replacing an expression with another one of the same value never changes the result, because nothing else is going on behind the scenes. You can understand each piece on its own.",
    why: 'Substitution of equals is the payoff of purity, and the reason ladders are trustworthy.',
    svg: () => hd('Swap equals for equals') +
      D.rung(120, 170, '10 - ⟦(2 + 2)⟧', { s: 30, arrow: false }) + t(370, 170, '⇒ 6', { s: 30, m: 1, c: 'a', w: 600 }) +
      frag(1, ['(2 + 2)', '(3 + 1)', '4'].map((s, i) => lc(620, 150 + i * 60, s, { s: 26 }) + arr(760, 142 + i * 60, 835, 200, 'd', { sw: 2 })).join('') + val(845, 178, 4, { s: 26 })) +
      frag(2, lc(120, 240, '10 - (3 + 1)', { s: 30 }) + t(370, 240, '⇒ 6', { s: 30, m: 1, c: 'g', w: 600 }) +
        lc(120, 310, '10 - 4', { s: 30 }) + t(370, 310, '⇒ 6', { s: 30, m: 1, c: 'g', w: 600 })) +
      frag(3, banner('replacing a piece with an equal piece never changes the result', { y: 470 })) });

  add({ s: 2, d: 25, ti: '#eval, and the order of operations', b: '2',
    tech: 'An editor line "#eval 1 + 2 * 5". Step 1: the infoview answers 11. Step 2: a small ladder under it: "1 + (2 * 5)" glow ⇒ "1 + 10" ⇒ "11". Step 3: to the right, a dim "15" struck in rose next to the answer, and "(1 + 2) * 5 ⇒ 15" with the caption "brackets first, on purpose".',
    mo: ['#eval 1 + 2 * 5.', 'Lean: 11.', 'Multiplication first.', 'Not 15, unless you add brackets.'],
    vo: "To ask Lean for a value, write hash-eval in front of an expression. Hash-eval, one plus two times five. {s1} Lean replies: eleven. {s2} The usual order of operations applies. Multiplication comes first, so two times five is ten, and one plus ten is eleven. {s3} Not fifteen. If you want the addition first, you add parentheses, just as you would on paper.",
    why: 'The first real #eval: the familiar arithmetic rules carry over unchanged.',
    svg: () => ed(60, 100, 520, ['#eval 1 + 2 * 5'], { s: 24 }) +
      frag(1, info(620, 116, 200, ['11'], { s: 30 })) +
      frag(2, ladder(120, 320, ['1 + ⟦2 * 5⟧', '⟦1 + 10⟧', '11'], { s: 26 })) +
      frag(3, t(860, 182, '15', { s: 30, m: 1, c: 'd' }) + line(852, 172, 898, 172, 'r', { sw: 3 }) +
        lc(560, 340, '(1 + 2) * 5', { s: 24 }) + t(730, 340, '⇒ 15', { s: 24, m: 1, c: 'a' }) + cap(560, 376, 'brackets first, on purpose')) });

  add({ s: 2, d: 31, ti: 'A space means "apply"', b: '2',
    tech: 'Opening: "f(x)" in large grey mono, "most languages". Step 1: "f x" in large mono at right, "Lean: a space means apply". Step 2: "String.append("Hello, ", "Lean!")" in grey, struck; under it the Lean line "#eval String.append "Hello, " "Lean!"". Step 3: the infoview answers "Hello, Lean!".',
    mo: ['Most languages: f(x).', 'Lean: f x.', 'String.append with its arguments after it, separated by spaces.', 'Lean: "Hello, Lean!".'],
    vo: "Calling a function is the most common thing a program does, so Lean keeps it short. Most languages write the function, then its arguments in brackets, separated by commas. {s1} Lean just writes the function, then a space, then the argument. {s2} So to join two strings, you don't write String-dot-append, open bracket, the two strings, close bracket. You write String-dot-append, then the first string, then the second, separated by spaces. {s3} And Lean answers: Hello, Lean!",
    why: 'Juxtaposition is the syntax most likely to trip a newcomer, so it gets its own frame.',
    svg: () => t(250, 160, 'f(x)', { a: 'middle', s: 54, m: 1, c: 'p' }) + cap(250, 205, 'most languages', { a: 'middle' }) +
      frag(1, t(700, 160, 'f x', { a: 'middle', s: 54, m: 1, c: 'b', w: 600 }) + cap(700, 205, 'Lean: a space means apply', { a: 'middle', c: 'b' })) +
      frag(2, t(120, 290, 'String.append("Hello, ", "Lean!")', { s: 20, m: 1, c: 'd' }) + line(115, 283, 535, 283, 'r', { sw: 2.5 }) +
        lc(120, 340, '#eval String.append "Hello, " "Lean!"', { s: 20 })) +
      frag(3, info(120, 370, 300, ['"Hello, Lean!"'], { s: 22 })) });

  add({ s: 2, d: 32, ti: 'Calls inside calls', b: '2',
    tech: 'Step 1: in rose, the line without brackets, "String.append "great " String.append "oak " "tree"", its four would-be arguments underlined and numbered 1–4: "four arguments? it takes two". Step 2: the bracketed version with a green ✓, the inner call glowing, then "⇒ String.append "great " "oak tree"". Step 3: "⇒ "great oak tree"". A dim caption: like (1 + 2) * 5, brackets go first.',
    mo: ['An argument that is itself a call.', 'Without brackets: four arguments for a two-argument function.', 'With brackets: the inner call goes first.', '"great oak tree".'],
    vo: "Brackets come back when an argument is itself a function call. {s1} Leave them out, and Lean reads the second String-dot-append as just another argument to the first one: four arguments, where it expects two. {s2} With brackets, the inner call is a single argument. Lean finds its value first, oak tree, {s3} and then appends that to great, giving great oak tree. It's the same rule as in arithmetic, where the brackets in one plus two, times five, go first.",
    why: 'Shows why the brackets are needed, by drawing what Lean would read without them.',
    svg: () => {
      const X = 60, W = 18 * 0.6, U = (a, b, k) => line(X + a * W, 152, X + b * W, 152, 'r', { sw: 2.5 }) + t(X + (a + b) / 2 * W, 172, String(k), { a: 'middle', s: 14, c: 'r', w: 800 });
      return hd('Calls inside calls') +
        frag(1, lc(X, 140, 'String.append "great " String.append "oak " "tree"', { s: 18 }) + U(14, 22, 1) + U(23, 36, 2) + U(37, 43, 3) + U(44, 50, 4) +
          cross(640, 140, 'r', 26) + t(670, 140, 'four arguments? it takes two', { s: 16, c: 'r', w: 600 })) +
        frag(2, ladder(X, 260, ['String.append "great " ⟦(String.append "oak " "tree")⟧', 'String.append "great " "oak tree"'], { s: 18, gap: 40 }) + check(690, 258, 'g', 26)) +
        frag(3, D.rung(X, 340, '"great oak tree"', { s: 18 }) + cap(40, 470, 'the same rule as (1 + 2) * 5: brackets go first'));
    } });

  add({ s: 2, d: 32, ti: '"if" is an expression', b: '2',
    tech: 'Opening, in grey mono: "C:  c ? a : b" and "Python:  a if c else b", captioned "a statement and an expression". Step 1: "if c then a else b" in Lean colours, "only the expression"; the first ladder row "String.append "it is " (if 1 > 2 then "yes" else "no")" with "1 > 2" glowing. Steps 2–4: "⇒ … (if false then …)", "⇒ String.append "it is " "no"", "⇒ "it is no"".',
    mo: ['Elsewhere: an if statement and a conditional expression.', 'Lean: only if–then–else, an expression.', '1 > 2 is false.', 'The else branch: "no".', '"it is no".'],
    vo: "Many languages have two kinds of conditional. An if statement, which decides which instructions to run, and a conditional expression, like the question-mark-colon operator in C. {s1} Lean has only the expression: if, then, else. Its whole job is to produce a value. Here's one, inside a string append. {s2} First the condition: one is greater than two, which is false. {s3} With a false condition, the whole if becomes its else branch: the string no. {s4} And appending gives: it is no.",
    why: 'Removes the statement/expression split early; the ladder shows the branch being chosen.',
    svg: () => t(60, 110, 'C:       c ? a : b\nPython:  a if c else b', { s: 18, m: 1, c: 'p' }) + cap(60, 175, 'a statement, and an expression') +
      frag(1, lc(560, 120, 'if c then a else b', { s: 24 }) + cap(560, 155, 'Lean: only the expression', { c: 'v' })) +
      ladder(90, 250, ['String.append "it is " (if ⟦1 > 2⟧ then "yes" else "no")', 'String.append "it is " ⟦(if false then "yes" else "no")⟧', '⟦String.append "it is " "no"⟧', '"it is no"'], { s: 18, gap: 46, steps: [1, 2, 3, 4] }) });

  add({ s: 2, d: 30, ti: 'Lean says no: a missing argument', b: '2',
    tech: 'An editor line "#eval String.append "it is "". Step 1: the rose "Lean says no" card: "Could not synthesize a `ToExpr`, `Repr`, or `ToString` instance for type String → String", read as "Lean can’t print a function". Step 2: at right, a blue machine "String.append" with "it is" fed in and its second slot empty, marked "?": "a new function, waiting for one more string".',
    mo: ['#eval with the last argument missing.', 'Lean says no.', 'A function, still waiting: Lean can’t print it.'],
    vo: "Now leave out the last argument. Hash-eval, String-dot-append, it is. {s1} Lean says no, with a long message about not being able to display a value of type String arrow String. {s2} Here's what it means. A function given only some of its arguments doesn't fail. It becomes a new function, still waiting for the rest. And a function isn't something Lean can print. You'll meet these half-fed functions again in a few minutes.",
    why: 'The first "Lean says no" card, and a seed for currying.',
    svg: () => ed(40, 90, 560, ['#eval String.append "it is "'], { s: 20 }) +
      frag(1, nope(40, 232, 560, ['Could not synthesize a `ToExpr`, `Repr`,', 'or `ToString` instance for type', '  String → String'], 'Lean can’t print a function', { s: 16 })) +
      frag(2, fmach(690, 250, { l: 'String.append', ls: 17, w: 220, h: 96, sub: 'given "it is "' }) + t(660, 304, '?', { a: 'middle', s: 30, c: 'd', w: 800 }) +
        t(800, 395, 'a new function, waiting', { a: 'middle', s: 16, c: 'b', w: 600 }) + t(800, 418, 'for one more string', { a: 'middle', s: 16, c: 'b', w: 600 })) });

  add({ s: 2, d: 30, ti: 'Your turn: two ways to nest', b: '2.pause',
    tech: 'Two Lean lines: "String.append "A" (String.append "B" "C")" and "String.append (String.append "A" "B") "C"". Step 1: the question in gold, "What does each one evaluate to?", and the ring. Step 2: "⇒ "ABC"" beside each line with a ✓, and "the grouping changed; the value didn’t" in green. Step 3: a third line, "if 3 == 4 then "equal" else "not equal"" ⇒ ""not equal"". ' + PAUSE,
    mo: ['Two ways to nest String.append.', 'What does each one give? Your turn.', 'Both: "ABC".', 'if 3 == 4 … ⇒ "not equal".'],
    vo: "Time to try one yourself. Here are two expressions that nest String-dot-append in different ways. {s1} What does each one evaluate to? <gap 4> {s2} Both give the same value: the string A B C. The grouping changed, but the value didn't. {s3} And one more, quickly. If three equals four, then equal, else not equal. Three isn't four, so the answer is the else branch: not equal.",
    why: 'Pause beat 1: the viewer runs two ladders in their head.',
    svg: () => hd('Your turn') +
      lc(70, 150, 'String.append "A" (String.append "B" "C")', { s: 22 }) + lc(70, 210, 'String.append (String.append "A" "B") "C"', { s: 22 }) +
      frag(1, pz() + t(70, 280, 'What does each one evaluate to?', { s: 24, c: 'a', w: 700 })) +
      frag(2, t(640, 150, '⇒ "ABC"', { s: 22, m: 1, c: 'g', w: 600 }) + check(780, 150, 'g', 24) + t(640, 210, '⇒ "ABC"', { s: 22, m: 1, c: 'g', w: 600 }) + check(780, 210, 'g', 24) +
        t(70, 325, 'the grouping changed; the value didn’t', { s: 17, c: 'g' })) +
      frag(3, lc(70, 420, 'if 3 == 4 then "equal" else "not equal"', { s: 22 }) + t(640, 420, '⇒ "not equal"', { s: 22, m: 1, c: 'g', w: 600 })) });

  /* ============ S3 · Types ============ */
  add({ s: 3, d: 39, ti: 'Four jobs of a type', b: '3',
    tech: 'A large teal type tag ": Nat" in the centre. Steps 1–4: an icon joins it in each corner, with a thin line: memory cells (how it is stored), a spec sheet (what you meant), a shield with ✓ (mistakes ruled out), a gear (code written for you). Step 4 also adds a dim note bottom-left: types can say "this sort returns a reordering of its input".',
    mo: ['Every expression has a type.', 'How the value is stored.', 'What you meant: a checked specification.', 'Mistakes ruled out before running.', 'Routine code written for you.'],
    vo: "Every Lean expression has a type, and types do four jobs. {s1} They tell the compiler how to store a value in memory. {s2} They tell other programmers what you meant. A type is a small specification, and the compiler makes sure the code meets it. {s3} They rule out whole classes of mistakes, like adding a number to a string, so you need fewer tests. {s4} And they let Lean write some routine code for you. Lean's types can say far more than most: even, this sort returns a reordering of its input. But the simple types come first.",
    why: 'Motivates types before the mechanics, with the type tag as the central motif.',
    svg: () => hd('What a type does') + ttag(440, 290, ': Nat', { s: 30 }) +
      frag(1, line(440, 270, 300, 200, 'k', { sw: 1.5 }) + cells(110, 150, ['0', '1', '1', '0', '1'], { w: 34, h: 34, c: 'c', s: 16 }) + cap(190, 220, 'how it’s stored', { a: 'middle' })) +
      frag(2, line(560, 270, 700, 200, 'k', { sw: 1.5 }) + doc(720, 100, 110, 110, 'spec', null, { c: 'c' }) + cap(775, 235, 'what you meant', { a: 'middle' })) +
      frag(3, line(440, 300, 300, 370, 'k', { sw: 1.5 }) + shield(220, 380) + cap(220, 450, 'mistakes ruled out', { a: 'middle' })) +
      frag(4, line(560, 300, 700, 370, 'k', { sw: 1.5 }) + gear(775, 385, 40, 'c') + cap(775, 450, 'code written for you', { a: 'middle' }) +
        cap(40, 520, 'and far more: “this sort returns a reordering of its input”')) });

  add({ s: 3, d: 32, ti: 'Every value wears a type tag', b: '3',
    tech: 'An editor line "#eval (1 + 2 : Nat)". Step 1: the infoview answers 3. Step 2: a gold tile 3 with a teal tag ": Nat" hanging from it; beside it "Nat: 0, 1, 2, 3, … with no largest" and, dim, "the default type for a literal like 3".',
    mo: ['State a type with a colon, in brackets.', 'Still 3.', 'The tag: Nat, the natural numbers.'],
    vo: "Every expression needs a type before Lean will evaluate it. Usually Lean works the type out on its own, but you can always state it, with a colon inside brackets. One plus two, colon, Nat. {s1} The answer is still three. {s2} Picture every value wearing a small tag that says its type. Nat is the natural numbers: zero, one, two, and upward, with no largest one. It's the type Lean picks by default for a number like three.",
    why: 'Introduces annotations and the type-tag motif together.',
    svg: () => ed(60, 100, 520, ['#eval (1 + 2 : Nat)'], { s: 24 }) +
      frag(1, info(620, 116, 200, ['3'], { s: 30 })) +
      frag(2, val(140, 300, 3, { w: 90, h: 70, s: 34 }) + line(230, 335, 250, 335, 'c', { sw: 2 }) + ttag(252, 345, ': Nat', { s: 22 }) +
        t(450, 325, 'Nat: 0, 1, 2, 3, … with no largest', { s: 22, w: 600 }) + t(450, 360, 'the default type for a literal like 3', { s: 17, c: 'd' })) });

  add({ s: 3, d: 31, ti: 'Subtraction that stops at zero', b: '3',
    tech: 'Top: "(1 - 2 : Nat)" over a teal Nat number line 0–5 with a wall at 0. Step 1: a gold dot slides from 1 to the wall; "⇒ 0". Step 2: "(1 - 2 : Int)" over an Int line −3…3; the dot goes from 1 to −1; "⇒ -1". Step 3: grey, bottom-left: "C, unsigned: 1 - 2 ⇒ 4294967295 (32-bit)", "wraps round to the largest value".',
    mo: ['Nat has no negatives.', '1 - 2 as a Nat: 0.', 'As an Int: -1.', 'C wraps round; Nat has nowhere to wrap.'],
    vo: "Because Nat has no negative numbers, subtraction stops at zero. One minus two, as a Nat, {s1} is zero, not minus one. {s2} If you want negative numbers, ask for Int, the integers. One minus two, as an Int, is minus one. {s3} Compare C, where unsigned numbers wrap around: one minus two lands on the largest number the type can hold. Nat has no largest number to wrap round to, so it stops at zero instead.",
    why: 'The first place a Lean answer surprises; the number line makes the rule visible.',
    svg: () => {
      const nl = (y, a, b, x0, u, c) => line(x0, y, x0 + (b - a) * u, y, c, { sw: 2 }) +
        Array.from({ length: b - a + 1 }, (_, i) => line(x0 + i * u, y - 7, x0 + i * u, y + 7, c, { sw: 2 }) + t(x0 + i * u, y + 28, String(a + i), { a: 'middle', s: 16, m: 1, c: 'd' })).join('');
      return lc(40, 125, '#eval (1 - 2 : Nat)', { s: 22 }) + nl(190, 0, 5, 300, 100, 'c') + R_(280, 160, 8, 60, 'c', 0.8, { rx: 2 }) + C_(400, 190, 9, 'a', 0.9, { sw: 0 }) +
        frag(1, PA('M400 175 Q350 135 302 172', 'a', { sw: 2.5 }) + arr(310, 165, 302, 174, 'a', { sw: 0.1, h: 11 }) + C_(300, 190, 9, 'a', 0.9, { sw: 0 }) + t(880, 198, '⇒ 0', { a: 'middle', s: 28, m: 1, c: 'a', w: 600 })) +
        frag(2, lc(40, 290, '#eval (1 - 2 : Int)', { s: 22 }) + nl(355, -3, 3, 300, 90, 'c') + C_(660, 355, 9, 'a', 0.9, { sw: 0 }) +
          PA('M660 340 Q570 290 480 338', 'a', { sw: 2.5 }) + arr(490, 330, 480, 340, 'a', { sw: 0.1, h: 11 }) + C_(480, 355, 9, 'a', 0.9, { sw: 0 }) + t(880, 363, '⇒ -1', { a: 'middle', s: 28, m: 1, c: 'a', w: 600 })) +
        frag(3, t(40, 470, 'C, unsigned:  1 - 2  ⇒  4294967295', { s: 19, m: 1, c: 'p' }) + cap(40, 500, 'wraps round to the largest value (32-bit)'));
    } });

  add({ s: 3, d: 22, ti: '#check reads the tag', b: '3',
    tech: 'An editor line "#check (1 - 2 : Int)". Step 1: the infoview answers "1 - 2 : Int" (in teal: a type, not a value). Step 2: two boxes. Left: a closed gold box with its tag ": Int", "#check reads the tag" (blue). Right: the same box opened, -1 inside, "#eval opens the box".',
    mo: ['#check: the type, without the value.', 'Lean: 1 - 2 : Int, no subtraction done.', '#check reads the tag; #eval opens the box.'],
    vo: "Sometimes you want the type without the value. For that there's hash-check. Hash-check, one minus two, as an Int. {s1} Lean replies with the expression and its type: one minus two, colon, Int. It never does the subtraction. {s2} Think of it this way. Hash-check reads the tag, and hash-eval opens the box.",
    why: 'Separates "what type" from "what value"; the box-and-tag picture makes the two commands memorable.',
    svg: () => ed(60, 100, 540, ['#check (1 - 2 : Int)'], { s: 24 }) +
      frag(1, info(640, 116, 300, ['1 - 2 : Int'], { s: 24, lc: 'c' })) +
      frag(2, R_(150, 320, 110, 80, 'a', 0.16, { rx: 6 }) + line(150, 338, 260, 338, 'a', { sw: 2 }) + line(260, 360, 280, 360, 'c', { sw: 2 }) + ttag(282, 370, ': Int', { s: 18 }) +
        t(230, 450, '#check reads the tag', { a: 'middle', s: 18, c: 'b', w: 700, m: 1 }) +
        R_(600, 320, 110, 80, 'a', 0.16, { rx: 6 }) + PA('M600 320 L585 280 H695 L710 320', 'a', { sw: 2 }) + t(655, 372, '-1', { a: 'middle', s: 28, m: 1, c: 'a', w: 700 }) +
        line(710, 360, 730, 360, 'c', { sw: 2 }) + ttag(732, 370, ': Int', { s: 18 }) + t(680, 450, '#eval opens the box', { a: 'middle', s: 18, c: 'b', w: 700, m: 1 })) });

  add({ s: 3, d: 25, ti: 'Lean says no: a type mismatch', b: '3',
    tech: 'An editor line "#check String.append ["hello", " "] "world"". Step 1: the rose card: "Application type mismatch: The argument ["hello", " "] has type List String but is expected to have type String", read as "a list of strings is not a string". Step 2: at right, a teal slot shaped "String" and a peg in square brackets that won’t go in, with a rose ✗; green "caught before it runs".',
    mo: ['A list of strings where one string goes.', 'Lean says no: type mismatch.', 'It doesn’t fit, and you find out before running.'],
    vo: "When an expression can't be given a type, both commands refuse. Here, String-dot-append is handed a list of two strings, where it expects a single string. {s1} Lean says: application type mismatch. The argument has type List String, but is expected to have type String. {s2} The argument simply doesn't fit the slot. And you find out before the program ever runs.",
    why: 'The second "Lean says no" card: a type error caught statically.',
    svg: () => ed(40, 80, 620, ['#check String.append ["hello", " "] "world"'], { s: 20 }) +
      frag(1, nope(40, 216, 560, ['Application type mismatch: The argument', '  ["hello", " "]', 'has type', '  List String', 'but is expected to have type', '  String'], 'a list of strings is not a string', { s: 15 })) +
      frag(2, R_(720, 270, 200, 64, 'c', 0.12, { rx: 8, sw: 2.5 }) + t(820, 309, 'String', { a: 'middle', s: 20, c: 'c', m: 1, w: 700 }) + t(820, 255, 'the slot', { a: 'middle', s: 14, c: 'd' }) +
        rot(box(700, 360, 220, 50, 'r', { l: '["hello", " "]', ls: 17, lm: 1, fo: 0.1 }), -8, 810, 385) + cross(950, 380, 'r', 30) +
        t(820, 470, 'caught before it runs', { a: 'middle', s: 17, c: 'g', w: 700 })) });

  /* ============ S4 · Definitions and functions ============ */
  add({ s: 4, d: 29, ti: 'def, and colon-equals', b: '4',
    tech: 'An editor (left) with "def hello := "Hello"". Step 1: second line "def lean : String := "Lean""; at right two small cards: ":= make this name mean this" (lilac) and "= these two are equal" (grey). Step 2: third line "#eval String.append hello (String.append " " lean)"; the infoview (right) answers "Hello Lean"; a dim note bottom-left: names can be used after their definitions.',
    mo: ['def gives a name.', ':= defines; = states equality. Most definitions give a type.', 'Use the names: "Hello Lean".'],
    vo: "To give something a name, use def. Def hello, colon-equals, the string Hello. {s1} Notice the colon-equals. Lean uses it for defining, and saves the plain equals sign for saying that two things are equal. Most definitions also state their type: def lean, colon String, colon-equals Lean. {s2} Now both names can be used, in any expression that comes after their definitions. String-dot-append, hello, then a space and lean, gives Hello Lean.",
    why: 'Definitions, with the := / = distinction that trips up newcomers.',
    svg: () => editor(30, 80, 640, 190) + lc(50, 145, 'def hello := "Hello"', { s: 18 }) +
      frag(1, lc(50, 185, 'def lean : String := "Lean"', { s: 18 }) +
        box(700, 90, 260, 70, 'v', { fo: 0.08 }) + t(720, 135, ':=', { s: 28, m: 1, c: 'v', w: 700 }) + t(775, 118, 'make this name', { s: 15 }) + t(775, 140, 'mean this', { s: 15 }) +
        box(700, 175, 260, 70, 'd', { fo: 0.05 }) + t(726, 220, '=', { s: 28, m: 1, c: 'p', w: 700 }) + t(775, 203, 'these two', { s: 15, c: 'p' }) + t(775, 225, 'are equal', { s: 15, c: 'p' })) +
      frag(2, lc(50, 235, '#eval String.append hello (String.append " " lean)', { s: 18 }) + info(700, 300, 260, ['"Hello Lean"'], { s: 22 }) +
        cap(40, 520, 'a name can be used anywhere after its definition')) });

  add({ s: 4, d: 34, ti: 'Functions use def too', b: '4',
    tech: 'An editor with "def add1 (n : Nat) : Nat := n + 1" and "#eval add1 7". Step 1: the infoview answers 8. Step 2: "def maximum (n : Nat) (k : Nat) : Nat :=" / "  if n < k then k else n". Step 3: "def spaceBetween (before : String) (after : String) : String :=" / "  String.append before (String.append " " after)".',
    mo: ['add1: arguments after the name, result type after them.', 'add1 7 ⇒ 8.', 'Two arguments: maximum.', 'spaceBetween: two strings, joined by a space.'],
    vo: "Functions use the same def. The arguments go after the name, each with its type, and the result type comes after them. Add one takes a Nat called n, and returns n plus one. {s1} Hash-eval, add one, seven, gives eight. {s2} More arguments just means more brackets, separated by spaces. Maximum takes two Nats, n and k, and returns k if n is less than k, and otherwise n. {s3} And space-between takes two strings, and joins them with a space in the middle.",
    why: 'Three small functions, used for the rest of the video.',
    svg: () => editor(30, 80, 660, 280) + lc(50, 140, 'def add1 (n : Nat) : Nat := n + 1', { s: 16 }) + lc(50, 168, '#eval add1 7', { s: 16 }) +
      frag(1, info(720, 120, 220, ['8'], { s: 30 })) +
      frag(2, lc(50, 220, 'def maximum (n : Nat) (k : Nat) : Nat :=', { s: 16 }) + lc(50, 246, '  if n < k then k else n', { s: 16 })) +
      frag(3, lc(50, 298, 'def spaceBetween (before : String) (after : String) : String :=', { s: 16 }) + lc(50, 324, '  String.append before (String.append " " after)', { s: 16 })) });

  add({ s: 4, d: 31, ti: 'A call is substitution', b: '4',
    tech: 'Top, small: the definition of maximum on one line. Ladder: "maximum (5 + 8) (2 * 7)" with the arguments glowing. Step 1: "⇒ maximum 13 14". Step 2: two gold chips "n ↦ 13", "k ↦ 14" by the definition; "⇒ if 13 < 14 then 14 else 13". Step 3: "⇒ 14", and a green banner "substitute, then evaluate".',
    mo: ['maximum (5 + 8) (2 * 7).', 'Arguments first: 13 and 14.', 'Substitute: n ↦ 13, k ↦ 14.', '14. Substitute, then evaluate.'],
    vo: "Calling a function is evaluation too. Take maximum, of five plus eight, and two times seven. {s1} First the arguments are evaluated, because Lean is strict: thirteen and fourteen. {s2} Then the argument names in the body are replaced by those values. n becomes thirteen, and k becomes fourteen, giving: if thirteen is less than fourteen, then fourteen, else thirteen. {s3} The condition is true, so the answer is fourteen. Substitute, then evaluate. That's all a function call is.",
    why: 'Function application as the same rewriting the viewer already knows.',
    svg: () => lc(40, 90, 'def maximum (n : Nat) (k : Nat) : Nat := if n < k then k else n', { s: 16 }) +
      ladder(130, 190, ['maximum ⟦(5 + 8) (2 * 7)⟧', '⟦maximum 13 14⟧', 'if ⟦13 < 14⟧ then 14 else 13', '14'], { s: 26, gap: 52, steps: [null, 1, 2, 3] }) +
      frag(2, pill(700, 120, 'n ↦ 13', 'a', { s: 17, w: 100 }) + pill(820, 120, 'k ↦ 14', 'a', { s: 17, w: 100 })) +
      frag(3, banner('substitute, then evaluate: that’s all a function call is', { y: 470 })) });

  add({ s: 4, d: 38, ti: 'Function types', b: '4',
    tech: 'Heading; three example types in mono. Step 1: left, a blue machine "add1" labelled "Nat → Nat", a gold 7 going in and 8 coming out. Step 2: right column: "#check add1" and its answer "add1 (n : Nat) : Nat", "the signature". Step 3: "#check (add1)" ⇒ "add1 : Nat → Nat", "#check (maximum)" ⇒ "maximum : Nat → Nat → Nat", "in brackets: the type itself". Step 4: bottom-left: "Nat -> Nat" is the ASCII spelling of "Nat → Nat".',
    mo: ['Functions have types.', 'add1: a machine from Nat to Nat.', '#check add1: the signature.', '#check (add1): the type.', '-> is the ASCII arrow.'],
    vo: "Functions have types too. A function that takes a Nat and returns a Nat has type Nat arrow Nat. {s1} Picture add one as a machine: a Nat goes in, and a Nat comes out. {s2} If you hash-check add one by name, Lean shows its signature, including the argument's name. {s3} Put the name in brackets, and Lean shows the type itself: Nat arrow Nat. And maximum, with two arguments, has type Nat arrow Nat arrow Nat. {s4} If the arrow is awkward to type, a hyphen followed by a greater-than sign means the same thing.",
    why: 'Introduces the arrow type and the machine picture that currying will reuse.',
    svg: () => hd('Functions have types') + lc(40, 96, 'Nat → Bool     Nat → Nat     Nat → Nat → Nat', { s: 18 }) +
      frag(1, val(40, 196, 7) + arr(104, 219, 130, 219, 'a', { sw: 2 }) + fmach(150, 175, { l: 'add1', w: 170, sub: 'Nat → Nat' }) + arr(340, 219, 372, 219, 'a', { sw: 2 }) + val(376, 196, 8)) +
      frag(2, lc(480, 170, '#check add1', { s: 18 }) + lc(500, 200, 'add1 (n : Nat) : Nat', { s: 18 }) + cap(500, 225, 'the signature, with the argument’s name')) +
      frag(3, lc(480, 285, '#check (add1)', { s: 18 }) + lc(500, 315, 'add1 : Nat → Nat', { s: 18 }) +
        lc(480, 360, '#check (maximum)', { s: 18 }) + lc(500, 390, 'maximum : Nat → Nat → Nat', { s: 18 }) + cap(500, 415, 'in brackets: the type itself')) +
      frag(4, box(40, 440, 380, 54, 'd', { fo: 0.05 }) + lc(60, 474, 'Nat -> Nat  =  Nat → Nat', { s: 20 }) + cap(40, 520, 'the ASCII spelling of the arrow')) });

  add({ s: 4, d: 42, ti: 'One argument at a time', b: '4',
    tech: 'A blue machine "maximum", "Nat → Nat → Nat", a gold 3 going in. Step 1: out of its spout comes a second machine, "maximum 3", "Nat → Nat". Step 2: a gold 10 goes into it; 10 comes out. Step 3: a row of checks: "#check maximum 3" / "maximum 3 : Nat → Nat"; "#check spaceBetween "Hello "" / "spaceBetween "Hello " : String → String". Step 4: "Nat → Nat → Nat  =  Nat → (Nat → Nat)", with "currying, after the logician Haskell Curry".',
    mo: ['Every function takes one argument.', 'maximum 3: another function.', 'Give it 10: out comes 10.', 'Lean agrees: maximum 3 : Nat → Nat.', 'The arrows group to the right: currying.'],
    vo: "Here's the surprise. Behind the scenes, every Lean function takes exactly one argument. Maximum looks as if it takes two. But give it just one, three, {s1} and what comes out is another function: maximum three, which is waiting for the second number. {s2} Give that one ten, and out comes ten. {s3} Lean agrees. Hash-check maximum three says its type is Nat arrow Nat. And space-between, given hello, is a function from String to String. {s4} So Nat arrow Nat arrow Nat really means Nat arrow, in brackets, Nat arrow Nat: the arrows group to the right. This trick is called currying, after the logician Haskell Curry.",
    why: 'The key image of the video: a machine whose output is a machine.',
    svg: () => val(40, 135, 3) + arr(104, 158, 124, 158, 'a', { sw: 2 }) + fmach(140, 110, { l: 'maximum', w: 200, h: 96, sub: 'Nat → Nat → Nat' }) +
      frag(1, arr(360, 158, 480, 158, 'b', { sw: 2.5 }) + cap(420, 140, 'out comes', { a: 'middle' }) + fmach(500, 110, { l: 'maximum 3', ls: 19, w: 200, h: 96, sub: 'Nat → Nat' })) +
      frag(2, val(400, 228, 10) + PA('M462 250 Q478 240 482 170', 'a', { sw: 2 }) + arr(480, 182, 483, 166, 'a', { sw: 0.1, h: 10 }) + arr(720, 158, 790, 158, 'a', { sw: 2 }) + val(796, 135, 10)) +
      frag(3, lc(40, 320, '#check maximum 3', { s: 17 }) + lc(60, 348, 'maximum 3 : Nat → Nat', { s: 17 }) +
        lc(500, 320, '#check spaceBetween "Hello "', { s: 17 }) + lc(520, 348, 'spaceBetween "Hello " : String → String', { s: 17 })) +
      frag(4, lc(170, 440, 'Nat → Nat → Nat  =  Nat → (Nat → Nat)', { s: 24 }) + t(500, 485, 'currying, after the logician Haskell Curry', { a: 'middle', s: 17, c: 'd' })) });

  add({ s: 4, d: 33, ti: 'Your turn: one argument in', b: '4.pause',
    tech: 'Top: "joinStringsWith : String → String → String → String", and "joinStringsWith ", " "one" "and another"" ⇒ ""one, and another"". Step 1: the ring; in gold, "What is the type of" over "joinStringsWith ": "" in large mono. Step 2: the first "String →" in the top line is struck; answer "joinStringsWith ": " : String → String → String" with a ✓; "one argument used up, two to go". ' + PAUSE,
    mo: ['joinStringsWith puts its first string between the other two.', 'What is the type of joinStringsWith ": "? Your turn.', 'String → String → String: one used, two to go.'],
    vo: "Your turn. Suppose join-strings-with puts its first string between the other two. So join-strings-with, a comma, one, and another, gives: one, comma, and another. Its type is String arrow String arrow String arrow String. {s1} What's the type of join-strings-with, given just a colon and a space? <gap 4> {s2} String arrow String arrow String. One argument has been used up, so the result is a function still waiting for two more strings.",
    why: 'Pause beat 2: currying applied by the viewer.',
    svg: () => hd('Your turn') + lc(40, 110, 'joinStringsWith : String → String → String → String', { s: 19 }) +
      lc(40, 160, 'joinStringsWith ", " "one" "and another"', { s: 19 }) + t(520, 160, '⇒ "one, and another"', { s: 19, m: 1, c: 'a' }) +
      frag(1, pz() + t(40, 250, 'What is the type of', { s: 24, c: 'a', w: 700 }) + lc(40, 300, 'joinStringsWith ": "', { s: 28 })) +
      frag(2, line(40 + 18 * 11.4, 104, 40 + 26 * 11.4, 104, 'r', { sw: 3 }) +
        lc(40, 390, 'joinStringsWith ": " : String → String → String', { s: 22 }) + check(700, 390, 'g', 28) +
        t(40, 430, 'one argument used up, two to go', { s: 17, c: 'g' })) });

  /* ============ S5 · Types are values too ============ */
  add({ s: 5, d: 29, ti: 'Defining a type', b: '5',
    tech: 'Lean lines: "def Str : Type := String"; dim "types are expressions too". Step 1: "def aStr : Str := "This is a string."" with a ✓. Step 2: a picture: a teal box "String" with a paper label "Str" stuck over it, one corner peeled back; caption "a defined name can be replaced by its definition".',
    mo: ['def Str : Type := String.', 'Str works as a type.', 'Peel back the label: String underneath.'],
    vo: "In Lean, types aren't a separate language bolted on. They're expressions like any other, so you can define them with def. Def Str, colon Type, colon-equals String. {s1} Now Str can be used as a type. Def a-Str, colon Str: this is a string. {s2} It works because of the same rule as everything else: a defined name can be replaced by its definition. Peel back the Str label, and String is underneath.",
    why: 'Types as first-class expressions, shown with the simplest possible case.',
    svg: () => lc(60, 120, 'def Str : Type := String', { s: 24 }) + cap(60, 152, 'types are expressions too') +
      frag(1, lc(60, 210, 'def aStr : Str := "This is a string."', { s: 24 }) + check(640, 210, 'g', 28)) +
      frag(2, R_(330, 300, 320, 80, 'c', 0.12, { rx: 10, sw: 2 }) + t(570, 349, 'String', { a: 'middle', s: 28, m: 1, c: 'c', w: 600 }) +
        rot(box(350, 290, 130, 60, 'p', { l: 'Str', ls: 26, lm: 1, fo: 0.4 }), -18, 415, 320) +
        t(500, 440, 'a defined name can be replaced by its definition', { a: 'middle', s: 18, c: 'd' })) });

  add({ s: 5, d: 37, ti: 'Lean says no: a numeral with nowhere to go', b: '5',
    tech: 'Lean lines: "def NaturalNumber : Type := Nat", "def thirtyEight : NaturalNumber := 38". Step 1: the rose card, cut: "failed to synthesize instance of type class / OfNat NaturalNumber 38 / numerals are polymorphic in Lean, but the / numeral `38` cannot be used …", read as "no way to read 38 as a NaturalNumber". Step 2: right, a table "how to read a numeral": Nat ✓, Int ✓, Float ✓, NaturalNumber ✗; a gold 38 arrowing into it; dim "the table is checked by name: Lean doesn’t look under the label".',
    mo: ['The same trick, with Nat.', 'Lean says no.', 'Numerals are looked up by type, and the label hides Nat.'],
    vo: "So try the same with numbers. Def NaturalNumber, colon Type, colon-equals Nat. Then def thirty-eight, colon NaturalNumber, colon-equals thirty-eight. {s1} Lean says no. It failed to find a way to read the numeral thirty-eight as a NaturalNumber. {s2} Here's why. In Lean, a number literal can stand for a value of many types, so that new types can use numerals too. To read one, Lean looks up the expected type in a table. It finds entries for Nat, Int and Float. But it doesn't look underneath the NaturalNumber label, so it finds nothing.",
    why: 'The surprise that shows definitions are not always unfolded.',
    svg: () => lc(40, 100, 'def NaturalNumber : Type := Nat', { s: 20 }) + lc(40, 135, 'def thirtyEight : NaturalNumber := 38', { s: 20 }) +
      frag(1, nope(40, 170, 530, ['failed to synthesize instance of type class', '  OfNat NaturalNumber 38', 'numerals are polymorphic in Lean, but the', 'numeral `38` cannot be used …'], 'no way to read 38 as a NaturalNumber', { s: 15 })) +
      frag(2, box(640, 150, 300, 250, 'c', { fo: 0.05 }) + t(660, 178, 'how to read a numeral', { s: 14, c: 'c', w: 700 }) +
        [['Nat', 1], ['Int', 1], ['Float', 1], ['NaturalNumber', 0]].map(([n, ok], i) => t(670, 222 + i * 44, n, { s: 19, m: 1, c: ok ? 'c' : 'd' }) + (ok ? check(905, 222 + i * 44, 'g', 22) : cross(905, 222 + i * 44, 'r', 22))).join('') +
        val(640, 440, 38) + arr(705, 450, 720, 410, 'a', { sw: 2 }) +
        cap(40, 420, 'the lookup goes by name: Lean doesn’t look under the label')) });

  add({ s: 5, d: 36, ti: 'Two fixes, and glass labels', b: '5',
    tech: 'Step 1: "def thirtyEight : NaturalNumber := (38 : Nat)" ✓, "the numeral is read as a Nat". Step 2: "abbrev N : Type := Nat" and "def thirtyNine : N := 39" ✓; right: a teal "Nat" box with a dashed, see-through label "N" over it, "abbrev: a label made of glass". Step 3: bottom: "reducible: always unfolded" in teal; three boxes of growing width (a type unfolding into ever bigger expressions), "unfold everything, and types balloon".',
    mo: ['Two fixes.', 'Fix 1: say the numeral is a Nat.', 'Fix 2: abbrev, a label Lean sees through.', 'Reducible definitions; why Lean doesn’t unfold everything.'],
    vo: "There are two easy fixes. {s1} You can tell Lean the numeral is a Nat: thirty-eight, colon Nat. That type-checks, because NaturalNumber is Nat, by definition. {s2} Or define the name with abbrev, instead of def. Abbrev N, colon Type, colon-equals Nat. Now thirty-nine works as an N. An abbrev is like a label made of glass: Lean always sees straight through it. {s3} Definitions that Lean unfolds like this are called reducible. Lean doesn't unfold everything, because types would balloon into huge expressions, slow to check and hard to read.",
    why: 'Resolves the surprise and names the idea (reducibility) behind it.',
    svg: () => hd('Two fixes') +
      frag(1, lc(40, 110, 'def thirtyEight : NaturalNumber := (38 : Nat)', { s: 20 }) + check(600, 110, 'g', 26) + cap(40, 138, 'the numeral is read as a Nat')) +
      frag(2, lc(40, 200, 'abbrev N : Type := Nat', { s: 20 }) + lc(40, 235, 'def thirtyNine : N := 39', { s: 20 }) + check(360, 235, 'g', 26) +
        box(680, 190, 200, 76, 'c', { l: 'Nat', ls: 28, lm: 1, fo: 0.14 }) + R_(650, 150, 70, 52, 'p', 0.05, { rx: 8, dash: 1 }) + t(685, 185, 'N', { a: 'middle', s: 24, m: 1, c: 'p', op: 0.8 }) +
        t(760, 290, 'abbrev: a label made of glass', { a: 'middle', s: 16, c: 'c', w: 600 })) +
      frag(3, t(40, 360, 'reducible: always unfolded', { s: 20, c: 'c', w: 700 }) +
        box(40, 390, 120, 40, 'c', { l: 'N', ls: 18, lm: 1, fo: 0.1 }) + arr(168, 410, 192, 410, 'd', { sw: 2 }) + box(200, 390, 220, 40, 'c', { fo: 0.1 }) + arr(428, 410, 452, 410, 'd', { sw: 2 }) +
        box(460, 390, 420, 40, 'c', { fo: 0.1 }) + t(670, 416, '… … … … …', { a: 'middle', s: 16, c: 'd' }) +
        cap(40, 470, 'unfold everything, and types balloon: slow to check, hard to read')) });

  /* ============ S6 · Outro ============ */
  add({ s: 6, d: 30, ti: 'In short', b: '1–5',
    tech: 'Four cards build left to right, each a picture from the video and one line: a mini ladder "2 × 4 ⇒ 8" (gold, evaluate); a value with a ": Nat" tag (teal, every expression has a type); a machine feeding a machine (blue, one argument at a time); a glass label over "Nat" (lilac, types are values).',
    mo: ['In short.', 'A program is an expression; running it is evaluating.', 'Every expression has a type.', 'Functions take one argument at a time.', 'Types are values too.'],
    vo: "So, in short. {s1} A Lean program is an expression, and running it means evaluating it: replacing pieces by their values until only a value is left. {s2} Every expression has a type, a tag that hash-check can read, checked before anything runs. {s3} Functions are values too, and each one takes a single argument at a time. {s4} And types are values as well. You can name them, and Lean can see through the names.",
    why: 'Four takeaways, each a picture the viewer has already seen.',
    svg: () => t(60, 65, 'In short', { s: 24, w: 800 }) +
      frag(1, box(40, 100, 215, 320, 'a', { fo: 0.05 }) + lc(70, 200, '2 × 4', { s: 26 }) + t(100, 250, '⇒ 8', { s: 26, m: 1, c: 'a', w: 600 }) +
        t(147, 345, 'running is', { a: 'middle', s: 18, w: 700 }) + t(147, 370, 'evaluating', { a: 'middle', s: 18, w: 700 })) +
      frag(2, box(275, 100, 215, 320, 'c', { fo: 0.05 }) + val(310, 190, 3, { w: 64, h: 54, s: 26 }) + ttag(384, 225, ': Nat', { s: 18 }) +
        t(382, 345, 'every expression', { a: 'middle', s: 18, w: 700 }) + t(382, 370, 'has a type', { a: 'middle', s: 18, w: 700 })) +
      frag(3, box(510, 100, 215, 320, 'b', { fo: 0.05 }) + fmach(540, 160, { w: 70, h: 50 }) + arr(628, 185, 646, 185, 'b', { sw: 2 }) + fmach(650, 160, { w: 50, h: 50 }) +
        t(617, 345, 'one argument', { a: 'middle', s: 18, w: 700 }) + t(617, 370, 'at a time', { a: 'middle', s: 18, w: 700 })) +
      frag(4, box(745, 100, 215, 320, 'v', { fo: 0.05 }) + box(800, 200, 130, 60, 'c', { l: 'Nat', ls: 22, lm: 1, fo: 0.14 }) + R_(770, 160, 56, 44, 'p', 0.05, { rx: 6, dash: 1 }) + t(798, 190, 'N', { a: 'middle', s: 20, m: 1, c: 'p', op: 0.8 }) +
        t(852, 345, 'types are', { a: 'middle', s: 18, w: 700 }) + t(852, 370, 'values too', { a: 'middle', s: 18, w: 700 })) });

  add({ s: 6, d: 5, ti: 'Title card', b: 'end',
    tech: 'The opening editor line "#eval 1 + 2" and its answer 3, faint. Step 1: the title in large type over it.',
    mo: ['#eval 1 + 2 ⇒ 3, faint.', 'Everything Evaluates.'],
    vo: "Write an expression. {s1} Lean tells you its value.",
    why: 'Closes on the opening line, now understood.',
    svg: () => g(lc(500 - 11 * 0.6 * 30 / 2, 220, '#eval 1 + 2', { s: 30 }) + t(500, 280, '3', { a: 'middle', s: 40, m: 1, c: 'a', w: 700 }), { op: 0.3 }) +
      frag(1, t(500, 420, 'Everything Evaluates', { a: 'middle', s: 58, w: 800 })) });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
