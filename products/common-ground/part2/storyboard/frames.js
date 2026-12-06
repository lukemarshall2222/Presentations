/* Storyboard data for "The Last Line Returns": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md, Part 2 §§ 1–23)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   Every program and compiler message on screen was compiled and run with rustc 1.98.1 (edition 2024). */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, check, cross, ring, R_, C_, PA, cells, col, MW } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Functions and expressions', fam: 'pe' },
    { id: 'S2', name: 'if', fam: 'em' },
    { id: 'S3', name: 'Loops', fam: 'se' },
    { id: 'S4', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const RU = '#f0845a'; // Rust
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';

  // Rust, coloured token by token: keywords lilac, types teal, numbers and strings gold, comments dim, macros rose, loop labels rust
  const RKW = new Set(['fn', 'pub', 'let', 'mut', 'const', 'if', 'else', 'return', 'struct', 'enum', 'match', 'impl', 'use', 'mod', 'true', 'false', 'while', 'loop', 'for', 'in', 'break', 'continue', 'as']);
  const RTOK = /(\/\/.*$)|('(?:[^'\\]|\\.)')|('[a-z_]\w*)|(b?"(?:[^"\\]|\\.)*")|([A-Za-z_]\w*!?)|(\d[\w.]*)|(\s+)|(.)/gu;
  function rl(x, y, src, o = {}) {
    let out = '', m; RTOK.lastIndex = 0; const S = String(src);
    while ((m = RTOK.exec(S)) && m[0] !== '') {
      const [tok, com, chr, lab, str, id, num] = m; let c = null;
      if (com) c = 'd'; else if (lab) c = RU; else if (chr || str || num) c = 'a';
      else if (id) { if (RKW.has(id)) c = 'v'; else if (/!$/.test(id)) c = 'r'; else if (/^([ui](8|16|32|64|128|size)|f32|f64|bool|char|str|[A-Z][a-z]\w*)$/.test(id)) c = 'c'; }
      out += c ? `<tspan fill="${col(c)}">${D.e(tok)}</tspan>` : D.e(tok);
      if (RTOK.lastIndex >= S.length) break;
    }
    return `<text x="${x}" y="${y}" font-size="${o.s || 18}" fill="${col('i')}" class="mono" xml:space="preserve" font-weight="500"${o.op != null ? ` opacity="${o.op}"` : ''}>${out}</text>`;
  }
  const rH = (n, s = 18) => 16 + n * s * 1.45 + 12;
  const rcode = (x, y, w, lines, o = {}) => {
    const s = o.s || 18, lh = s * 1.45;
    return R_(x, y, w, rH(lines.length, s), RU, 0.05, { rx: 10, sw: 1.6 }) + lines.map((l, i) => rl(x + 16, y + 16 + i * lh + lh * 0.7, l, { s, op: o.dim && o.dim.includes(i) ? 0.35 : null })).join('');
  };
  const mark = (px, py, s, k, i0, i1, c, fo = 0.22) => { const lh = s * 1.45; return R_(px + 16 + i0 * s * MW - 3, py + 16 + k * lh + 1, (i1 - i0) * s * MW + 6, lh - 2, c, fo, { rx: 4, sw: 1.6 }); };
  const markIn = (px, py, s, k, srcLine, part, c) => { const i0 = srcLine.indexOf(part); return mark(px, py, s, k, i0, i0 + [...part].length, c); };
  // a terminal: a leading "$ " is dimmed; compiler output is coloured by line: error rose, warning gold, help green, notes and arrows dim, carets rose
  const tline = l => {
    if (l.startsWith('$ ')) return '{d|$ }' + l.slice(2);
    if (/^error/.test(l)) return '{r|' + l + '}';
    if (/^(help|warning)/.test(l)) return '{' + (l[0] === 'h' ? 'g' : 'a') + '|' + l + '}';
    if (/^\s*(-->|=|\|\s*$)/.test(l)) return '{d|' + l + '}';
    const m = /^(\s*\d*\s*\|)(.*)$/.exec(l);
    if (m) { const body = m[2]; return '{d|' + m[1] + '}' + (/^[\s^\-+|]*[\^\-+][\s^\-+|]*/.test(body) && /[\^\-+]{1,}/.test(body) && !/[a-z]\(/.test(body) ? body.replace(/^([\s^\-+|]*)(.*)$/, (q, a, b) => '{r|' + a + '}' + b) : body); }
    if (/panicked|overflow|out of bounds/.test(l)) return '{r|' + l + '}';
    return l;
  };
  const term = (x, y, w, lines, o = {}) => {
    const s = o.s || 15, lh = s * 1.5, h = o.h || 40 + lines.length * lh;
    return R_(x, y, w, h, 's', 0.04, { rx: 10, sw: 1.6 }) + R_(x, y, w, 26, 's', 0.1, { rx: 10, sw: 0 }) + [0, 1, 2].map(i => C_(x + 16 + i * 14, y + 13, 4.5, 'd', 0.6, { sw: 0 })).join('') +
      t(x + 64, y + 18, o.title || 'terminal', { s: 12, c: 'd', m: 1 }) +
      lines.map((l, i) => t(x + 16, y + 36 + i * lh + s * 0.75, o.raw ? l : tline(l), { s, m: 1, c: 'i', w: 500 })).join('');
  };
  const tH = (n, s = 15) => 40 + n * s * 1.5;

  /* ============ S0 · Cold open ============ */
  const PO = ['fn main() {', '    let x = plus_one(5);', '', '    println!("The value of x is: {x}");', '}', '', 'fn plus_one(x: i32) -> i32 {', '    x + 1;', '}'];
  const PO_ERR = ['$ cargo run', 'error[E0308]: mismatched types', ' --> src/main.rs:7:24', '7 | fn plus_one(x: i32) -> i32 {', '  |    --------            ^^^ expected `i32`, found `()`', '  |    |', '  |    implicitly returns `()` as its body has no', '  |    tail or `return` expression', '8 |     x + 1;', '  |          - help: remove this semicolon'];
  add({ s: 0, ti: 'One semicolon', b: '1',
    tech: 'Left: a nine-line program; plus_one(x: i32) -> i32 with body "x + 1;", the semicolon lit rose. Step 1: right, a terminal with the real E0308 (rustc 1.98.1): expected `i32`, found `()`, "implicitly returns `()` as its body has no tail or `return` expression", "help: remove this semicolon to return this value" (shortened to fit). Step 2: a gold card under the code: "why would one semicolon matter?"',
    mo: ['A function that adds one.', 'It does not compile.', 'The question.'],
    vo: "Here's a function that adds one to a number. It takes an i32, promises to give back an i32, and its body is x plus one, followed by a semicolon. {s1} It doesn't compile. Mismatched types: the function should give back an i32, and instead it gives back a pair of empty parentheses. And the help line says: remove this semicolon. {s2} One semicolon is the whole difference. By the end, you'll know exactly why, and the reason says a lot about how Rust is built.",
    why: 'Opens on a puzzle the whole video answers.',
    svg: () => rcode(30, 80, 420, PO, { s: 15 }) + mark(30, 80, 15, 7, 9, 10, 'r') +
      frag(1, term(470, 80, 500, PO_ERR, { s: 12 })) +
      frag(2, box(30, 322, 420, 64, 'a', { fo: 0.08, l: 'why would one semicolon matter?', ls: 19 })) });

  add({ s: 0, ti: 'Title: The Last Line Returns', b: '2',
    tech: 'Title "The Last Line Returns", subtitle "Functions, expressions and control flow in Rust". Step 1: four stops joined by arrows: 1 functions (fn · parameters) · 2 expressions (blocks · return values) · 3 if (conditions · values) · 4 loops (loop · while · for).',
    mo: ['The Last Line Returns.', 'Four stops.'],
    vo: "The Last Line Returns: functions, expressions and control flow in Rust. {s1} Four stops. Functions and their parameters. Then the idea that ties everything together: statements and expressions, and how a function gives back a value. Then if, which turns out to be an expression too. And last, Rust's three kinds of loop.",
    why: 'Sets out the route.',
    svg: () => t(500, 170, 'The Last Line Returns', { a: 'middle', s: 54, w: 800 }) + t(500, 215, 'Functions, expressions and control flow in Rust', { a: 'middle', s: 20, c: 'd' }) +
      frag(1, [['functions', 'fn · parameters', 'b'], ['expressions', 'blocks · returns', 'v'], ['if', 'conditions · values', 'a'], ['loops', 'loop · while · for', 'g']].map(([l, s2, c], i) => {
        const x = 170 + i * 220;
        return C_(x, 320, 26, c, 0.15, { sw: 2.5 }) + t(x, 329, String(i + 1), { a: 'middle', s: 24, c, w: 800 }) + t(x, 380, l, { a: 'middle', s: 22, w: 700 }) + t(x, 408, s2, { a: 'middle', s: 15, c: 'd', m: 1 }) +
          (i < 3 ? arr(x + 34, 320, x + 186, 320, 's') : '');
      }).join('')) });

  /* ============ S1 · Functions and expressions ============ */
  const FN = ['fn main() {', '    println!("Hello, world!");', '', '    another_function();', '}', '', 'fn another_function() {', '    println!("Another function.");', '}'];
  add({ s: 1, ti: 'Functions', b: '3',
    tech: 'Left: main calls another_function, which is defined below it. Step 1: right, a note "snake_case: lower case, words joined by underscores", the name lit. Step 2: a gold arrow from the call (line 4) down to the definition (line 7); caption "defined after main, and still found". Step 3: terminal: Hello, world! / Another function.',
    mo: ['A function.', 'Snake case.', 'Order does not matter.', 'Run it.'],
    vo: "A function starts with fn, then a name, parentheses, and a body in curly brackets. main is the one every program starts from. {s1} Rust names functions and variables in snake case: all lower case, with underscores between words. {s2} Here main calls another function, which is only defined further down. That's fine. Rust doesn't care about order in the file, only that the function is defined somewhere the caller can see. {s3} Run it, and it prints hello, world, then another function.",
    why: 'Function syntax and the fact that order does not matter.',
    svg: () => hd('Functions') + rcode(30, 80, 460, FN, { s: 16 }) +
      frag(1, markIn(30, 80, 16, 6, FN[6], 'another_function', 'v') + box(540, 80, 420, 70, 'v', { fo: 0.08 }) + t(560, 110, 'snake_case', { s: 18, c: 'v', w: 700, m: 1 }) + t(560, 136, 'lower case, words joined by underscores', { s: 15, c: 'd' })) +
      frag(2, markIn(30, 80, 16, 3, FN[3], 'another_function()', 'a') + PA('M 300 178 C 350 178, 350 247, 300 247', 'a', { sw: 2 }) + arr(312, 247, 300, 247, 'a') + cap(30, 350, 'another_function is defined after main, and main can still call it')) +
      frag(3, term(540, 180, 420, ['$ cargo run', 'Hello, world!', 'Another function.'])) });

  const PM = ['fn main() {', "    print_labeled_measurement(5, 'h');", '}', '', 'fn print_labeled_measurement(value: i32, unit_label: char) {', '    println!("The measurement is: {value}{unit_label}");', '}'];
  add({ s: 1, ti: 'Parameters', b: '4',
    tech: 'Top: main calls print_labeled_measurement(5, \'h\'); the definition takes value: i32 and unit_label: char. Step 1: the two parameter types lit teal; a card: "every parameter\'s type is written out" / "in return, types elsewhere can mostly be inferred". Step 2: the arguments 5 and \'h\' lit gold; a line: parameters are the names in the definition, arguments the values in the call. Step 3: terminal: The measurement is: 5h.',
    mo: ['Parameters.', 'Their types are required.', 'Parameters and arguments.', 'Run it.'],
    vo: "Functions can take parameters: names in the signature, each with a type. {s1} The type isn't optional. You must write it for every parameter. That's a deliberate trade. With the types fixed at a function's edges, the compiler almost never needs annotations anywhere else, and its error messages can point at exactly what went wrong. {s2} Strictly, the parameters are the names in the definition, value and unit label, and the arguments are the actual values in a call, five and the letter h. People use the two words loosely, and that's fine. {s3} It prints: the measurement is five h.",
    why: 'Parameter syntax and why types are required there.',
    svg: () => hd('Parameters') + rcode(30, 80, 600, PM, { s: 15 }) +
      frag(1, markIn(30, 80, 15, 4, PM[4], 'value: i32', 'c') + markIn(30, 80, 15, 4, PM[4], 'unit_label: char', 'c') +
        box(30, 290, 600, 80, 'c', { fo: 0.06 }) + t(50, 322, 'every parameter’s type is written out', { s: 18, c: 'c', w: 700 }) + t(50, 352, 'in return, types elsewhere can mostly be inferred', { s: 15, c: 'd' })) +
      frag(2, markIn(30, 80, 15, 1, PM[1], '5', 'a') + markIn(30, 80, 15, 1, PM[1], "'h'", 'a') +
        t(30, 410, '{c|parameters}: the names in the definition', { s: 17 }) + t(30, 440, '{a|arguments}: the values in a call', { s: 17 })) +
      frag(3, term(660, 80, 310, ['$ cargo run', 'The measurement is: 5h'], { s: 14 })) });

  add({ s: 1, ti: 'Statements and expressions', b: '5',
    tech: 'Left card (blue) "statement: performs an action, no value": let y = 6; and fn main() { … }. Step 1: right card (green) "expression: evaluates to a value": 6 · 5 + 6 · plus_one(5) · { let x = 3; x + 1 }. Step 2: let y = 6; large, the whole line framed blue, the 6 framed green: "a statement, with an expression inside it".',
    mo: ['Statements.', 'Expressions.', 'One inside the other.'],
    vo: "Now the idea behind that semicolon. Rust code is made of statements and expressions. A statement performs an action and gives back no value. Writing let y equals six is a statement, and so is a whole function definition. {s1} An expression evaluates to a value. Six is an expression. So is five plus six, calling a function, calling a macro, and even a block in curly brackets. {s2} They nest: the six in let y equals six is an expression, sitting inside a statement. And most of Rust is expressions.",
    why: 'The distinction the rest of the video rests on.',
    svg: () => hd('Statements and expressions') +
      box(40, 90, 440, 260, 'b', { fo: 0.06 }) + t(60, 125, 'statement', { s: 22, c: 'b', w: 800 }) + t(60, 152, 'performs an action; gives no value', { s: 15, c: 'd' }) +
      rl(60, 205, 'let y = 6;', { s: 18 }) + rl(60, 245, 'fn main() { … }', { s: 18 }) +
      frag(1, box(520, 90, 440, 260, 'g', { fo: 0.06 }) + t(540, 125, 'expression', { s: 22, c: 'g', w: 800 }) + t(540, 152, 'evaluates to a value', { s: 15, c: 'd' }) +
        ['6', '5 + 6', 'plus_one(5)', '{ let x = 3; x + 1 }'].map((l, i) => rl(540, 200 + i * 38, l, { s: 18 })).join('')) +
      frag(2, rl(40, 432, 'let y = 6;', { s: 28 }) + R_(32, 400, 186, 46, 'b', 0.06, { rx: 6, sw: 1.8 }) + R_(170, 405, 26, 36, 'g', 0.2, { rx: 4, sw: 1.8 }) +
        t(250, 430, 'a statement, with an expression inside it', { s: 18 })) });

  add({ s: 1, ti: 'let has no value', b: '6',
    tech: 'Top: let x = (let y = 6); Step 1: terminal with the real error: "error: expected expression, found `let` statement", --> src/main.rs:2:14, carets under the inner let, "= note: only supported directly in conditions of `if` and `while` expressions". Step 2: two cards: C, Ruby (dim): x = y = 6 sets both, an assignment gives back its value · Rust (blue): let is a statement, nothing to bind.',
    mo: ['Bind a let?', 'The compiler refuses.', 'Unlike C or Ruby.'],
    vo: "So a let statement has no value, and you can't use it as one. Try to bind x to the result of let y equals six. {s1} The compiler says it expected an expression, and found a let statement. The note mentions the one place a let can appear inside an expression, the condition of an if or a while, which is a different feature. {s2} This is where Rust differs from languages like C or Ruby. There, an assignment gives back the value it assigned, so x equals y equals six sets both. In Rust, a let has nothing to give back.",
    why: 'A concrete consequence of let being a statement.',
    svg: () => hd('let has no value') + rl(40, 110, 'let x = (let y = 6);', { s: 22 }) +
      frag(1, term(40, 140, 920, ['error: expected expression, found `let` statement', ' --> src/main.rs:2:14', '2 |     let x = (let y = 6);', '  |              ^^^', '  = note: only supported directly in conditions of `if` and `while` expressions'], { s: 15 })) +
      frag(2, box(40, 330, 440, 130, 'd', { fo: 0.05 }) + t(60, 362, 'C, Ruby', { s: 18, c: 'd', w: 700 }) + t(60, 400, 'x = y = 6', { s: 20, m: 1 }) + t(60, 436, 'an assignment gives back its value', { s: 15, c: 'd' }) +
        box(520, 330, 440, 130, 'b', { fo: 0.06 }) + t(540, 362, 'Rust', { s: 18, c: 'b', w: 700 }) + rl(540, 400, 'let y = 6;', { s: 20 }) + t(540, 436, 'a statement: there is nothing to bind', { s: 15, c: 'd' })) });

  const BL = ['let y = {', '    let x = 3;', '    x + 1', '};', '', 'println!("The value of y is: {y}");'];
  add({ s: 1, ti: 'Blocks are expressions', b: '7',
    tech: 'Left: let y = { let x = 3; x + 1 }; and println. Step 1: x + 1 lit green; an arrow to a card "no semicolon: the block\'s value". Step 2: terminal: The value of y is: 4. Caption: a block evaluates to its last expression.',
    mo: ['A block on the right of a let.', 'Its last line has no semicolon.', 'y is 4.'],
    vo: "A block in curly brackets is an expression too. Here a block makes an x of three, then ends with x plus one. {s1} Notice that last line has no semicolon. It's an expression, and the whole block takes its value. {s2} So y is four. Put a semicolon after an expression, and it becomes a statement, with no value to give.",
    why: 'Blocks evaluate to their last expression.',
    svg: () => hd('Blocks are expressions') + rcode(40, 90, 440, BL, { s: 18 }) +
      frag(1, mark(40, 90, 18, 2, 4, 9, 'g') + arr(170, 171, 510, 171, 'g') + box(520, 146, 440, 50, 'g', { fo: 0.08, l: 'no semicolon: the block’s value', ls: 17 })) +
      frag(2, term(520, 230, 440, ['$ cargo run', 'The value of y is: 4']) + cap(40, 330, 'a block { … } is an expression: it evaluates to its last expression')) });

  add({ s: 1, ti: 'Pause: one more semicolon', b: '8',
    tech: 'Gold question card: the same block with x + 1; then println!("{y}"). "What is y? Does the print still work?" Ring top right. Step 1: green answer: y is (), the unit value; rose: the real E0277 "`()` doesn\'t implement `std::fmt::Display`".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. The same block, but now x plus one ends with a semicolon. What is y, and does the print still work? <gap 4> {s1} y is the unit value, the empty parentheses: the block's last line is now a statement, so the block has nothing to give. And the print doesn't compile. The unit value can't be printed with plain curly brackets, because it doesn't implement Display.",
    why: 'Checks the semicolon rule on a block.',
    svg: () => hd('Your turn') + pz() + box(80, 90, 840, 210, 'a', { fo: 0.06 }) +
      rcode(110, 110, 360, ['let y = {', '    let x = 3;', '    x + 1;', '};', 'println!("{y}");'], { s: 18 }) + t(520, 180, 'What is y?', { s: 24, w: 700 }) + t(520, 216, 'Does the print still work?', { s: 24, w: 700 }) +
      frag(1, box(80, 320, 840, 160, 'g', { fo: 0.08 }) + rl(110, 370, '()', { s: 34 }) + t(170, 366, 'y is the unit value: the block ends in a statement', { s: 19, w: 600 }) +
        t(110, 418, "error[E0277]: `()` doesn't implement `std::fmt::Display`", { s: 16, m: 1, c: 'r' }) + cap(110, 452, 'checked: the print line does not compile')) });

  const FV = ['fn five() -> i32 {', '    5', '}', '', 'fn main() {', '    let x = five();', '', '    println!("The value of x is: {x}");', '}'];
  add({ s: 1, ti: 'Return values', b: '9',
    tech: 'Left: fn five() -> i32 { 5 } and main printing five(). Step 1: "-> i32" lit teal; card "after the arrow: the return type". Step 2: the 5 lit green; card "the last expression: the return value". Step 3: terminal "The value of x is: 5" and a lilac card "return value; leaves the function early".',
    mo: ['A function that returns.', 'The return type.', 'The return value.', 'Run it; return.'],
    vo: "Functions can give back values. {s1} The type of the value goes after an arrow: five returns an i32. {s2} And its body is just the number five, with no semicolon. That's a complete function. The value of the last expression in the body is the return value. {s3} So x is five. You can also leave a function early, with the return keyword and a value, but most functions simply end with the expression they give back.",
    why: 'Return types and implicit returns.',
    svg: () => hd('Return values') + rcode(30, 80, 480, FV, { s: 16 }) +
      frag(1, markIn(30, 80, 16, 0, FV[0], '-> i32', 'c') + box(540, 80, 420, 56, 'c', { fo: 0.08, l: 'after the arrow: the return type', ls: 16 })) +
      frag(2, mark(30, 80, 16, 1, 4, 5, 'g') + box(540, 150, 420, 56, 'g', { fo: 0.08, l: 'the last expression: the return value', ls: 16 })) +
      frag(3, term(540, 225, 420, ['$ cargo run', 'The value of x is: 5']) + box(540, 330, 420, 56, 'v', { fo: 0.08 }) + rl(560, 364, 'return value;', { s: 16 }) + t(700, 364, 'leaves early', { s: 15, c: 'd' })) });

  add({ s: 1, ti: 'The semicolon, explained', b: '10',
    tech: 'Left (rose ✗): plus_one with "x + 1;", the semicolon lit; lines: "x + 1; is a statement: the body\'s value is ()", "the signature promised an i32". Step 1: right (green ✓): the same function without the semicolon, x + 1 lit green; "x + 1 is the last expression: its value is returned"; terminal: The value of x is: 6.',
    mo: ['With the semicolon.', 'Without it.'],
    vo: "Now back to the start. The body of plus one was x plus one, with a semicolon. The semicolon turns that expression into a statement, and a statement has no value. So the body has no final expression, and its value is the unit value, the empty parentheses. But the signature promised an i32: mismatched types. {s1} Take the semicolon away, and x plus one is the last expression. Its value is returned, and the program prints six. The last line returns.",
    why: 'Resolves the cold open.',
    svg: () => hd('The semicolon, explained') +
      rcode(30, 90, 440, ['fn plus_one(x: i32) -> i32 {', '    x + 1;', '}'], { s: 18 }) + mark(30, 90, 18, 1, 9, 10, 'r') + cross(440, 240, 'r', 34) +
      t(30, 250, '{r|x + 1;} is a statement:', { s: 17 }) + t(30, 278, 'the body’s value is {r|()}', { s: 17 }) + t(30, 314, 'the signature promised an {c|i32}', { s: 17 }) +
      frag(1, rcode(520, 90, 440, ['fn plus_one(x: i32) -> i32 {', '    x + 1', '}'], { s: 18 }) + mark(520, 90, 18, 1, 4, 9, 'g') + check(930, 240, 'g', 34) +
        t(520, 250, '{g|x + 1} is the last expression:', { s: 17 }) + t(520, 278, 'its value is returned', { s: 17 }) +
        term(520, 320, 440, ['$ cargo run', 'The value of x is: 6'])) });

  add({ s: 1, ti: 'Comments', b: '11',
    tech: 'Four short code cards, top to bottom: "// hello, world"; Step 1: a three-line comment, each line starting with //; Step 2: let lucky_number = 7; // I\'m feeling lucky today, labelled "beside the code"; Step 3: the comment on its own line above the code, labelled "above it: more common". Caption: doc comments, with ///, also exist.',
    mo: ['Two slashes.', 'Several lines.', 'Beside the code.', 'Above it.'],
    vo: "A quick word on comments. Two slashes start a comment, which runs to the end of the line, and the compiler ignores it. {s1} For a comment over several lines, each line needs its own two slashes. {s2} A comment can sit at the end of a line of code. {s3} But more often you'll see it on its own line, just above the code it's about. Rust has one more kind, doc comments, written with three slashes, for describing code to the people who will use it.",
    why: 'Comment syntax, kept brief.',
    svg: () => hd('Comments') + rcode(40, 80, 560, ['// hello, world'], { s: 18 }) + cap(630, 112, 'the compiler ignores the rest of the line') +
      frag(1, rcode(40, 150, 560, ['// So we’re doing something complicated here,', '// long enough to need several lines,', '// and each line starts with its own //.'], { s: 18 })) +
      frag(2, rcode(40, 280, 560, ['let lucky_number = 7; // I’m feeling lucky today'], { s: 18 }) + cap(630, 312, 'beside the code')) +
      frag(3, rcode(40, 350, 560, ['// I’m feeling lucky today', 'let lucky_number = 7;'], { s: 18 }) + t(630, 392, 'above it: more common', { s: 16, c: 'g', w: 700 }) +
        cap(40, 490, 'doc comments, written with ///, describe code for the people who use it')) });

  /* ============ S2 · if ============ */
  const IF = ['fn main() {', '    let number = 3;', '', '    if number < 5 {', '        println!("condition was true");', '    } else {', '        println!("condition was false");', '    }', '}'];
  add({ s: 2, ti: 'if', b: '12',
    tech: 'Left: if number < 5 { … } else { … } with number = 3. Step 1: the condition lit blue; terminal: condition was true. Step 2: with number = 7: condition was false. Step 3: the real E0308 for "if number {": expected `bool`, found integer. Step 4: green card: if number != 0 {, "say what you mean".',
    mo: ['if and else.', 'number is 3.', 'number is 7.', 'The condition must be a bool.', 'Say what you mean.'],
    vo: "Now control flow. An if expression checks a condition. If it's true, one block runs, and if it isn't, the else block runs. {s1} number is three, three is less than five, so: condition was true. {s2} Change number to seven, and it prints condition was false. {s3} The condition must be a bool. Write if number, and Rust won't guess what you meant: mismatched types, expected bool, found integer. Unlike some languages, it won't treat a number as true or false. {s4} If you mean not zero, write that: number not equal to zero.",
    why: 'if, else, and conditions that must be bool.',
    svg: () => hd('if') + rcode(30, 80, 460, IF, { s: 15 }) +
      frag(1, markIn(30, 80, 15, 3, IF[3], 'number < 5', 'b') + term(520, 80, 440, ['$ cargo run', 'condition was true'])) +
      frag(2, cap(520, 196, 'with let number = 7;') + term(520, 206, 440, ['$ cargo run', 'condition was false'])) +
      frag(3, term(30, 330, 600, ['error[E0308]: mismatched types', ' --> src/main.rs:4:8', '4 |     if number {', '  |        ^^^^^^ expected `bool`, found integer'], { s: 14 })) +
      frag(4, box(650, 330, 320, 124, 'g', { fo: 0.08 }) + rl(670, 380, 'if number != 0 {', { s: 18 }) + t(670, 420, 'say what you mean', { s: 15, c: 'd' }) + check(930, 424, 'g', 28)) });

  const EI = ['let number = 6;', '', 'if number % 4 == 0 {', '    println!("number is divisible by 4");', '} else if number % 3 == 0 {', '    println!("number is divisible by 3");', '} else if number % 2 == 0 {', '    println!("number is divisible by 2");', '} else {', '    println!("number is not divisible by 4, 3, or 2");', '}'];
  add({ s: 2, ti: 'else if', b: '13',
    tech: 'Left: the else-if chain with number = 6. Step 1: first condition lit rose, "6 % 4 is 2: false". Step 2: second lit green, "6 % 3 is 0: true, this arm runs"; terminal: number is divisible by 3. Step 3: third lit dim, "never checked, though 6 % 2 is 0". Step 4: lilac band: many arms? match reads better.',
    mo: ['A chain of conditions.', 'The first is false.', 'The second is true.', 'The rest are skipped.', 'For many arms: match.'],
    vo: "To check several conditions, chain them with else if. number is six. {s1} Six divided by four leaves two, so the first condition is false. {s2} Six divided by three leaves nothing, so this arm runs: number is divisible by three. {s3} And then Rust stops. Six is also divisible by two, but that arm is never checked. Only the first true condition runs. {s4} A long chain of else ifs gets hard to read. For that, Rust has a more powerful way to branch, called match.",
    why: 'else if, and first-match-wins.',
    svg: () => { const y = k => 80 + 16 + k * 20.3 + 15;
      return hd('else if') + rcode(30, 80, 490, EI, { s: 14 }) +
        frag(1, markIn(30, 80, 14, 2, EI[2], 'number % 4 == 0', 'r') + t(545, y(2), '6 % 4 is 2: false', { s: 16, c: 'r', m: 1 })) +
        frag(2, markIn(30, 80, 14, 4, EI[4], 'number % 3 == 0', 'g') + t(545, y(4), '6 % 3 is 0: this arm runs', { s: 16, c: 'g', m: 1 }) + term(545, 250, 420, ['$ cargo run', 'number is divisible by 3'])) +
        frag(3, markIn(30, 80, 14, 6, EI[6], 'number % 2 == 0', 's') + t(545, y(6), 'never checked', { s: 16, c: 'd', m: 1 })) +
        frag(4, box(30, 370, 940, 64, 'v', { fo: 0.06, l: 'many arms? Rust’s match expression reads better', ls: 17 })); } });

  const IL = ['let condition = true;', 'let number = if condition { 5 } else { 6 };', '', 'println!("The value of number is: {number}");'];
  add({ s: 2, ti: 'if in a let', b: '14',
    tech: 'Top: let number = if condition { 5 } else { 6 }; with both arm blocks lit gold. Step 1: terminal: The value of number is: 5. Step 2: the else arm changed to "six"; the real E0308 "`if` and `else` have incompatible types", expected integer, found `&str`, "expected because of this" under the 5. Caption: one variable, one type.',
    mo: ['if gives a value.', 'number is 5.', 'Both arms need one type.'],
    vo: "Because if is an expression, it can sit on the right of a let. Here number gets five if the condition is true, and six if not. Each arm is a block, the blocks evaluate to their last expressions, and the whole if takes the value of the arm that ran. {s1} It prints five. {s2} But both arms must have the same type. Make the else arm the string six, and the compiler objects: if and else have incompatible types. A variable has one type, fixed when compiling, and the compiler can't know in advance which arm will run.",
    why: 'if as an expression, and why its arms must agree.',
    svg: () => hd('if in a let') + rcode(30, 80, 560, IL, { s: 16 }) + markIn(30, 80, 16, 1, IL[1], '{ 5 }', 'a') + markIn(30, 80, 16, 1, IL[1], '{ 6 }', 'a') +
      frag(1, term(620, 80, 340, ['$ cargo run', 'The value of number is: 5'], { s: 14 })) +
      frag(2, rcode(30, 230, 560, ['let number = if condition { 5 } else { "six" };'], { s: 16 }) +
        term(30, 300, 940, ['error[E0308]: `if` and `else` have incompatible types', ' --> src/main.rs:4:44', '4 |     let number = if condition { 5 } else { "six" };', '  |                                 -          ^^^^^ expected integer, found `&str`', '  |                                 |', '  |                                 expected because of this'], { s: 14 }) +
        cap(30, 500, 'one variable, one type: both arms must agree')) });

  add({ s: 2, ti: 'Pause: a missing else', b: '15',
    tech: 'Gold question card: let x = 5; let n = if x > 0 { 1 } else if x < 0 { -1 }; "Does this compile?" Ring top right. Step 1: answer card: "No." and the real E0317 "`if` may be missing an `else` clause"; an if without else evaluates to (); add else { 0 } and it compiles.',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. n is one if x is positive, and minus one if it's negative. Does this compile? <gap 4> {s1} No. The compiler says if may be missing an else clause. When x is zero, neither arm runs, and an if with no else evaluates to the unit value. n can't be an integer some of the time and the unit value the rest. Add an else with a zero, and it compiles.",
    why: 'Checks that if-as-a-value needs every case covered.',
    svg: () => hd('Your turn') + pz() + box(80, 90, 840, 210, 'a', { fo: 0.06 }) +
      rcode(110, 110, 520, ['let x = 5;', 'let n = if x > 0 { 1 } else if x < 0 { -1 };'], { s: 18 }) + t(110, 256, 'Does this compile?', { s: 24, w: 700 }) +
      frag(1, box(80, 320, 840, 170, 'g', { fo: 0.08 }) + t(110, 364, 'No.', { s: 28, c: 'r', w: 800 }) + t(170, 362, 'an if without else evaluates to (): what would n be when x is 0?', { s: 18 }) +
        t(110, 404, "error[E0317]: `if` may be missing an `else` clause", { s: 16, m: 1, c: 'r' }) +
        rl(110, 448, '… else { 0 };', { s: 17 }) + cap(270, 448, 'add an else, and it compiles')) });

  /* ============ S3 · Loops ============ */
  add({ s: 3, ti: 'loop', b: '16',
    tech: 'Left: fn main() { loop { println!("again!"); } }. Step 1: terminal: again! four times, then ^Cagain!; caption "Ctrl-C interrupts the program". Step 2: two cards: break; "stop the loop" · continue; "skip to the next pass".',
    mo: ['loop runs forever.', 'Until you interrupt it.', 'break and continue.'],
    vo: "Rust has three kinds of loop. The first is plain loop, which runs its body over and over, forever, until you tell it to stop. {s1} Run this and it prints again, and again, and again, until you press control C, which interrupts the program. {s2} Inside a loop, the keyword break stops the loop, and continue skips the rest of this pass and goes back to the top for the next one.",
    why: 'loop, break and continue.',
    svg: () => hd('loop') + rcode(30, 90, 420, ['fn main() {', '    loop {', '        println!("again!");', '    }', '}'], { s: 18 }) +
      frag(1, term(500, 90, 460, ['$ cargo run', 'again!', 'again!', 'again!', 'again!', '^Cagain!']) + cap(500, 290, 'Ctrl-C interrupts the program')) +
      frag(2, box(30, 340, 440, 110, 'a', { fo: 0.06 }) + rl(50, 385, 'break;', { s: 22 }) + t(50, 422, 'stop the loop', { s: 16, c: 'd' }) +
        box(520, 340, 440, 110, 'c', { fo: 0.06 }) + rl(540, 385, 'continue;', { s: 22 }) + t(540, 422, 'skip to the next pass', { s: 16, c: 'd' })) });

  const LV = ['fn main() {', '    let mut counter = 0;', '', '    let result = loop {', '        counter += 1;', '', '        if counter == 10 {', '            break counter * 2;', '        }', '    };', '', '    println!("The result is {result}");', '}'];
  add({ s: 3, ti: 'A value out of a loop', b: '17',
    tech: 'Left: let result = loop { counter += 1; if counter == 10 { break counter * 2; } }; Step 1: "break counter * 2" lit green, "let result = loop" lit blue; card "break with a value: the loop\'s value". Step 2: terminal: The result is 20. Step 3: lilac band: break leaves the loop; return leaves the whole function.',
    mo: ['A loop on the right of a let.', 'break with a value.', 'The result.', 'break and return.'],
    vo: "A loop can also hand back a value. Say you retry something until it succeeds, and you want the result. Here the counter goes up by one each pass, until it reaches ten. {s1} Then break comes with a value: counter times two. That becomes the value of the whole loop expression, and it's bound to result. {s2} The result is twenty. {s3} break leaves only the loop it's in. To leave the whole function, from inside any loop, use return.",
    why: 'loop as an expression.',
    svg: () => hd('A value out of a loop') + rcode(30, 80, 440, LV, { s: 14 }) +
      frag(1, markIn(30, 80, 14, 7, LV[7], 'break counter * 2', 'g') + markIn(30, 80, 14, 3, LV[3], 'let result = loop', 'b') + box(520, 220, 440, 56, 'g', { fo: 0.08, l: 'break with a value: the loop’s value', ls: 16 })) +
      frag(2, term(520, 295, 440, ['$ cargo run', 'The result is 20'])) +
      frag(3, box(30, 400, 940, 64, 'v', { fo: 0.06, l: 'break leaves the loop; return leaves the whole function', ls: 17 })) });

  const LL = ['let mut count = 0;', "'counting_up: loop {", '    println!("count = {count}");', '    let mut remaining = 10;', '', '    loop {', '        println!("remaining = {remaining}");', '        if remaining == 9 {', '            break;', '        }', '        if count == 2 {', "            break 'counting_up;", '        }', '        remaining -= 1;', '    }', '', '    count += 1;', '}', 'println!("End count = {count}");'];
  const LOUT = ['count = 0', 'remaining = 10', 'remaining = 9', 'count = 1', 'remaining = 10', 'remaining = 9', 'count = 2', 'remaining = 10', 'End count = 2'];
  add({ s: 3, ti: 'Loop labels', b: '18',
    tech: 'Left: the labelled-loop program (19 lines). Middle: a terminal filled in two stages. Step 1: the label \'counting_up lit rust; note "a label: one quote and a name". Step 2: plain break lit gold; note "leaves the inner loop only"; terminal lines count = 0 … remaining = 9 (twice). Step 3: break \'counting_up lit rose; note "leaves both loops"; terminal count = 2, remaining = 10, End count = 2 (real run).',
    mo: ['Loops inside loops.', 'A label.', 'Plain break: the inner loop.', 'Labelled break: both.'],
    vo: "With loops inside loops, break and continue apply to the innermost one. To aim at an outer loop, give it a label. {s1} A label is a single quote and a name, here counting up. The outer loop counts up, and the inner loop counts remaining down from ten. {s2} When remaining hits nine, the plain break leaves only the inner loop, and the outer loop goes round again: count one, remaining ten, nine. {s3} But once count reaches two, break counting up leaves both loops at once, and the program prints end count equals two.",
    why: 'Loop labels, traced against the real output.',
    svg: () => { const s = 13, lh = s * 1.5, X = 420, Y = 70, ln = i => t(X + 16, Y + 36 + (i + 1) * lh + s * 0.75, LOUT[i], { s, m: 1, c: 'i', w: 500 });
      return hd('Loop labels') + rcode(30, 70, 375, LL, { s: 13 }) + term(X, Y, 260, ['$ cargo run'], { s, h: 40 + 10 * lh }) +
        frag(1, markIn(30, 70, 13, 1, LL[1], "'counting_up", RU) + t(705, 110, 'a label:', { s: 15 }) + t(705, 132, 'one quote and a name', { s: 15, c: 'd' })) +
        frag(2, markIn(30, 70, 13, 8, LL[8], 'break;', 'a') + [0, 1, 2, 3, 4, 5].map(ln).join('') + t(705, 220, '{a|break} leaves', { s: 15 }) + t(705, 242, 'the inner loop only', { s: 15, c: 'd' })) +
        frag(3, markIn(30, 70, 13, 11, LL[11], "break 'counting_up;", 'r') + [6, 7, 8].map(ln).join('') + t(705, 330, "{r|break 'counting_up}", { s: 15, m: 1 }) + t(705, 352, 'leaves both loops', { s: 15, c: 'd' })); } });

  const WH = ['fn main() {', '    let mut number = 3;', '', '    while number != 0 {', '        println!("{number}!");', '', '        number -= 1;', '    }', '', '    println!("LIFTOFF!!!");', '}'];
  add({ s: 3, ti: 'while', b: '19',
    tech: 'Left: a countdown with while number != 0, the condition lit blue. Step 1: terminal: 3! 2! 1! LIFTOFF!!! Step 2: card "while condition { … }": loop, if, else and break, in one keyword.',
    mo: ['A countdown.', 'Run it.', 'Why a keyword of its own.'],
    vo: "Often a loop should run while some condition holds. You could build that from loop, if, else and break, but it's common enough to have its own keyword: while. While the number isn't zero, print it, and count down. {s1} Three, two, one, liftoff. {s2} When the condition turns false, the loop ends. It saves all the nesting you'd need to write the same thing with loop and break.",
    why: 'while as a conditional loop.',
    svg: () => hd('while') + rcode(30, 90, 460, WH, { s: 16 }) + markIn(30, 90, 16, 3, WH[3], 'while number != 0', 'b') +
      frag(1, term(520, 90, 440, ['$ cargo run', '3!', '2!', '1!', 'LIFTOFF!!!'])) +
      frag(2, box(520, 270, 440, 103, 'b', { fo: 0.06 }) + rl(540, 308, 'while condition { … }', { s: 18 }) + t(540, 345, 'loop, if, else and break, in one keyword', { s: 15, c: 'd' })) });

  const WA = ['let a = [10, 20, 30, 40, 50];', 'let mut index = 0;', '', 'while index < 5 {', '    println!("the value is: {}", a[index]);', '    index += 1;', '}'];
  const FA = ['let a = [10, 20, 30, 40, 50];', '', 'for element in a {', '    println!("the value is: {element}");', '}'];
  add({ s: 3, ti: 'while over an array, then for', b: '20',
    tech: 'Left: while index < 5 over a five-element array. Step 1: the 5 lit rose and a[index] gold; notes: prints 10 … 50; fragile: shrink the array, keep the 5, and it panics; each a[index] is checked against the length. Step 2: right: for element in a; green notes: one pass per element; no index to get wrong; change the array and the loop still fits. Band: to go through a collection, use for.',
    mo: ['An index and a while.', 'It works, but it is fragile.', 'for.'],
    vo: "You can walk through an array with while and an index. Start at zero, and keep going while the index is less than five. {s1} It works: ten, twenty, thirty, forty, fifty. But it's fragile. Shrink the array and forget to change the five, and the program panics. And every a index is checked against the length while the program runs. {s2} A for loop is the better tool. For each element in a: one pass per element, no index to get wrong, and no way to run past the end. Change the array, and the loop still fits.",
    why: 'Why for is the usual way through a collection.',
    svg: () => hd('while over an array, then for') + rcode(30, 80, 450, WA, { s: 14 }) +
      frag(1, markIn(30, 80, 14, 3, WA[3], '5', 'r') + markIn(30, 80, 14, 4, WA[4], 'a[index]', 'a') +
        t(30, 290, 'prints 10, 20, 30, 40, 50', { s: 15 }) + t(30, 320, '{r|fragile}: shrink the array, keep the 5, and it panics', { s: 15 }) + t(30, 350, 'each {a|a[index]} is checked against the length', { s: 15 })) +
      frag(2, rcode(520, 80, 450, FA, { s: 14 }) + check(945, 260, 'g', 30) + t(520, 250, 'one pass per element', { s: 15, c: 'g' }) + t(520, 280, 'no index to get wrong; it can’t run past the end', { s: 15 }) + t(520, 310, 'change the array, and the loop still fits', { s: 15 }) +
        box(30, 400, 940, 64, 'g', { fo: 0.08, l: 'to go through a collection: for', ls: 18 })) });

  const RG = ['fn main() {', '    for number in (1..4).rev() {', '        println!("{number}!");', '    }', '    println!("LIFTOFF!!!");', '}'];
  add({ s: 3, ti: 'Ranges', b: '21',
    tech: 'Left: for number in (1..4).rev(). Step 1: 1..4 lit gold; right, cells 1 2 3 and a dashed 4: "1..4 stops before 4". Step 2: .rev() lit green; cells 3 2 1; terminal (left, below the code): 3! 2! 1! LIFTOFF!!! Step 3: band: most counted loops in Rust are for loops over a range.',
    mo: ['for over a range.', 'The range.', 'Reversed.', 'The usual choice.'],
    vo: "for also works with ranges, when a loop should run a set number of times. {s1} One dot dot four is a range from one up to, but not including, four: one, two, three. {s2} rev reverses it. So this counts three, two, one, liftoff, with no counter to manage. {s3} That's why most Rust programmers reach for a for loop, even where a while would work.",
    why: 'Ranges and rev.',
    svg: () => hd('Ranges') + rcode(30, 80, 480, RG, { s: 17 }) +
      frag(1, markIn(30, 80, 17, 1, RG[1], '1..4', 'a') + cells(560, 90, [1, 2, 3], { c: 'c', w: 56, h: 48, s: 20 }) + R_(740, 90, 56, 48, 'd', 0, { rx: 6, sw: 1.4, dash: 1 }) + t(768, 121, '4', { a: 'middle', s: 20, c: 'd', m: 1 }) +
        cap(560, 166, '1..4: from 1 up to, not including, 4')) +
      frag(2, markIn(30, 80, 17, 1, RG[1], '.rev()', 'g') + cells(560, 200, [3, 2, 1], { c: 'g', w: 56, h: 48, s: 20 }) + cap(560, 276, '.rev(): the same range, backwards') +
        term(30, 290, 480, ['$ cargo run', '3!', '2!', '1!', 'LIFTOFF!!!'], { s: 14 })) +
      frag(3, box(30, 455, 940, 60, 'g', { fo: 0.08, l: 'most counted loops in Rust are for loops over a range', ls: 17 })) });

  add({ s: 3, ti: 'Pause: count down', b: '22',
    tech: 'Gold question card: for n in (2..5).rev() { print!("{n} ") } "What does it print?" Ring top right. Step 1: green answer: 4 3 2; "2..5 is 2, 3, 4: it stops before 5; rev runs it backwards"; checked by running it.',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Last one. For n in two dot dot five, reversed, print n and a space. What does it print? <gap 4> {s1} Four, three, two. The range stops before five, so it's two, three, four, and rev runs it backwards.",
    why: 'Checks the exclusive end and rev.',
    svg: () => hd('Your turn') + pz() + box(100, 110, 800, 140, 'a', { fo: 0.07 }) + rl(140, 170, 'for n in (2..5).rev() { print!("{n} ") }', { s: 24 }) + t(140, 222, 'What does it print?', { s: 24, w: 700 }) +
      frag(1, box(100, 290, 800, 170, 'g', { fo: 0.08 }) + t(140, 350, '4 3 2', { s: 36, c: 'g', w: 700, m: 1 }) +
        t(140, 400, '2..5 is 2, 3, 4: it stops before 5', { s: 17, m: 1, c: 'd' }) + t(140, 430, 'rev() runs it backwards · checked by running it', { s: 17, m: 1, c: 'd' })) });

  /* ============ S4 · Outro ============ */
  add({ s: 4, ti: 'The last line returns', b: '23',
    tech: 'Three columns: functions (types at the edges; the last expression returns; a semicolon: no value) · if (the condition: a bool; an expression: a value; arms share one type) · loops (loop: until break; while: a condition; for: each element, a range). Step 1: gold card "try it": Fahrenheit ↔ Celsius · the nth Fibonacci number · a song with a repeating verse. Step 2: title "The Last Line Returns".',
    mo: ['Three stops.', 'Things to try.', 'The Last Line Returns.'],
    vo: "So, a recap. Functions write their types at the edges, for parameters and the return value, and give back the value of their last expression. A semicolon turns an expression into a statement, with no value. if is an expression too: its condition is a bool, and its arms share one type. And there are three loops: loop until you break, while a condition holds, and for, over each element or a range. {s1} Some things to try with what you know now. Convert temperatures between Fahrenheit and Celsius. Compute the nth Fibonacci number. Or print the words of a song with a repeating verse, using a loop. {s2} The Last Line Returns.",
    why: 'Recap and practice ideas.',
    svg: () => [['functions', ['types at the edges', 'the last expression returns', 'a semicolon: no value'], 'b'], ['if', ['the condition: a bool', 'an expression: a value', 'arms share one type'], 'a'], ['loops', ['loop: until break', 'while: a condition', 'for: each element, a range'], 'g']].map(([h, ls, c], i) =>
      box(40 + i * 315, 50, 290, 230, c, { fo: 0.06 }) + t(60 + i * 315, 90, h, { s: 22, c, w: 800 }) + ls.map((l, j) => t(60 + i * 315, 135 + j * 36, l, { s: 17 })).join('')).join('') +
      frag(1, box(40, 310, 920, 100, 'a', { fo: 0.08 }) + t(60, 345, 'try it', { s: 18, c: 'a', w: 800 }) + t(60, 384, 'Fahrenheit ↔ Celsius  ·  the nth Fibonacci number  ·  a song with a repeating verse', { s: 17 })) +
      frag(2, t(500, 480, 'The Last Line Returns', { a: 'middle', s: 44, c: 'g', w: 800 })) });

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
