/* Storyboard data for "Bound to a Name": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md, Part 1 §§ 1–21)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   Every program and compiler message on screen was compiled and run with rustc 1.98.1 (edition 2024). */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, check, cross, ring, R_, C_, PA, cells, col, MW } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Names', fam: 'pe' },
    { id: 'S2', name: 'Numbers', fam: 'em' },
    { id: 'S3', name: 'Groups', fam: 'se' },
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
  const P1 = ['fn main() {', '    let x = 5;', '    println!("The value of x is: {x}");', '    x = 6;', '    println!("The value of x is: {x}");', '}'];
  add({ s: 0, ti: 'A mistake that never runs', b: '1',
    tech: 'Left: a six-line program; line 4, x = 6, lit rose. Step 1: right, a terminal running cargo run prints the real E0384 error (rustc 1.98.1), carets under x = 6. Step 2: a green caption "stopped before the program exists".',
    mo: ['A program that changes x.', 'The compiler refuses.', 'No program to run.'],
    vo: "Here's a tiny program. It sets x to five, prints it, then sets x to six and prints it again. In most languages that's fine. {s1} In Rust, it doesn't build. The compiler says you can't assign twice to an immutable variable. {s2} So this mistake never runs. There's no program yet, and no bug to chase later. That's the habit to get used to: a lot of what goes wrong in other languages is caught here, before anything runs.",
    why: 'Opens on the idea that carries the whole video: the compiler stops mistakes early.',
    svg: () => rcode(30, 80, 420, P1, { s: 15 }) + mark(30, 80, 15, 3, 4, 10, 'r') +
      frag(1, term(470, 80, 500, ['$ cargo run', 'error[E0384]: cannot assign twice to', '              immutable variable `x`', ' --> src/main.rs:4:5', '2 |     let x = 5;', '  |         - first assignment to `x`', '4 |     x = 6;', '  |     ^^^^^ cannot assign twice', 'help: consider making this binding mutable', '2 |     let mut x = 5;'], { s: 14 })) +
      frag(2, box(30, 300, 420, 70, 'g', { fo: 0.08 }) + t(240, 344, 'stopped before the program exists', { a: 'middle', s: 19, c: 'g', w: 700 })) });

  add({ s: 0, ti: 'Title: Bound to a Name', b: '2',
    tech: 'Title "Bound to a Name", subtitle "Variables, types and the values they hold, in Rust". Step 1: three stops joined by arrows: 1 names (let, mut, const) · 2 numbers (types, overflow) · 3 groups (tuples, arrays).',
    mo: ['Bound to a Name.', 'Three stops.'],
    vo: "Bound to a Name: how Rust handles variables, and the types of the values they hold. {s1} Three stops. First, names: let, mut, constants and shadowing. Then numbers: the integer and floating-point types, and what happens when a number gets too big. And last, groups of values: tuples and arrays.",
    why: 'Sets out the route.',
    svg: () => t(500, 170, 'Bound to a Name', { a: 'middle', s: 54, w: 800 }) + t(500, 215, 'Variables, types and the values they hold, in Rust', { a: 'middle', s: 20, c: 'd' }) +
      frag(1, [['names', 'let · mut · const', 'b'], ['numbers', 'types · overflow', 'a'], ['groups', 'tuples · arrays', 'g']].map(([l, s2, c], i) => {
        const x = 200 + i * 300;
        return C_(x, 320, 26, c, 0.15, { sw: 2.5 }) + t(x, 329, String(i + 1), { a: 'middle', s: 24, c, w: 800 }) + t(x, 380, l, { a: 'middle', s: 22, w: 700 }) + t(x, 408, s2, { a: 'middle', s: 16, c: 'd', m: 1 }) +
          (i < 2 ? arr(x + 34, 320, x + 266, 320, 's') : '');
      }).join('')) });

  /* ============ S1 · Names ============ */
  add({ s: 1, ti: 'Immutable by default', b: '3',
    tech: 'The error, large, read line by line. Step 1: line "2 | let x = 5;" lit blue with label "first assignment". Step 2: "4 | x = 6;" lit rose with "second". Step 3: the help line lit green: "let mut x = 5;" with the +++ under mut. Step 4: below, a two-box sketch: "this part assumes x stays 5" and "that part sometimes changes x": a dashed rose arrow between, "hard to find later".',
    mo: ['The error.', 'The first assignment.', 'The second.', 'The fix it suggests.', 'The bug it prevents.'],
    vo: "Let's read that error properly, because Rust errors are worth reading. {s1} It points at the first assignment, let x equals five. {s2} Then at the line that tries to change it. A variable made with plain let is immutable: once a value is bound to the name, it stays. {s3} And it suggests the fix: add mut. {s4} Why make immutable the default? Picture one piece of code that assumes a value never changes, and another that changes it, but only sometimes. That bug is miserable to track down. When Rust says a value won't change, it really won't, so you don't have to keep track of it yourself.",
    why: 'The reason behind the default, and how to read a compiler error.',
    svg: () => {
      const L = ['error[E0384]: cannot assign twice to immutable variable `x`', ' --> src/main.rs:4:5', '2 |     let x = 5;', '  |         - first assignment to `x`', '4 |     x = 6;', '  |     ^^^^^ cannot assign twice to immutable variable', 'help: consider making this binding mutable', '2 |     let mut x = 5;', '  |         +++'];
      const s = 15, lh = s * 1.5, y0 = 70, row = (k, n, ch, c) => R_(40, y0 + 36 + k * lh - 3, Math.max(...L.slice(k, k + n).map(l => l.length)) * s * MW + 14, n * lh + 2, c, 0.12, { rx: 4, sw: 1.4 });
      return hd('Immutable by default') + term(30, y0, 940, L, { s }) +
        frag(1, row(2, 2, 36, 'b')) +
        frag(2, row(4, 2, 49, 'r')) +
        frag(3, row(6, 3, 42, 'g')) +
        frag(4, box(60, 400, 340, 70, 'b', { fo: 0.08, l: 'this code assumes x stays 5', ls: 16 }) + box(600, 400, 340, 70, 'a', { fo: 0.08, l: 'that code sometimes changes x', ls: 16 }) +
          arr(600, 435, 410, 435, 'r', { dash: 1 }) + t(500, 500, 'a bug that is hard to find later', { a: 'middle', s: 16, c: 'r' }));
    } });

  add({ s: 1, ti: 'mut', b: '4',
    tech: 'Left: the program with let mut x = 5 (mut lit green). Right: terminal $ cargo run → "The value of x is: 5", "The value of x is: 6". Step 1: a tag on mut: "a promise to the reader: this will change".',
    mo: ['Add mut.', 'It also tells the reader.'],
    vo: "Add mut, and the program builds. It prints five, then six. Mutability is still useful, and sometimes it's the clearest way to write something. {s1} And mut is more than permission. Anyone reading the code sees it on the declaration and knows to expect this value to change further down.",
    why: 'Mutability is opt-in, and visible.',
    svg: () => { const L = P1.slice(); L[1] = '    let mut x = 5;'; return hd('mut') + rcode(30, 80, 440, L, { s: 15 }) + markIn(30, 80, 15, 1, L[1], 'mut', 'g') +
      term(500, 80, 470, ['$ cargo run', 'The value of x is: 5', 'The value of x is: 6']) +
      frag(1, box(30, 262, 440, 60, 'g', { fo: 0.08, l: 'mut on the declaration: a promise to the reader that x changes', ls: 15 })); } });

  add({ s: 1, ti: 'Constants', b: '5',
    tech: 'Top: const THREE_HOURS_IN_SECONDS: u32 = 60 * 60 * 3; (big). Step 1: four cards: "never mut", "type written out", "any scope, even outside functions", "a constant expression". Step 2: below, a short program with let f = 3; const BAD: i32 = f; and the real E0435 "attempt to use a non-constant value in a constant". Step 3: a dim note: "upper case, underscores · one place to change it".',
    mo: ['A constant.', 'How it differs from let.', 'Only values known while compiling.', 'Naming.'],
    vo: "Constants are values that can never change, and they're declared with const instead of let. Here's one: three hours in seconds, a u32, sixty times sixty times three. {s1} Four differences from an immutable variable. You can never add mut to a constant. You must write its type. It can live in any scope, including outside every function, so the whole program can see it. And its value must be a constant expression, something the compiler can work out itself. {s2} Try to set one from an ordinary variable, and you get attempt to use a non-constant value in a constant. {s3} By convention constants are written in upper case, with underscores between words. Writing sixty times sixty times three, instead of ten thousand eight hundred, keeps the meaning on the page, and gives you one place to change it.",
    why: 'Constants versus immutable variables.',
    svg: () => hd('Constants') + rl(40, 110, 'const THREE_HOURS_IN_SECONDS: u32 = 60 * 60 * 3;', { s: 22 }) +
      frag(1, [['never mut', 'r'], ['type written out', 'c'], ['any scope, even global', 'b'], ['a constant expression', 'a']].map(([l, c], i) => box(40 + i * 235, 140, 220, 56, c, { fo: 0.08, l, ls: 15 })).join('')) +
      frag(2, rcode(40, 220, 380, ['let f = 3;', 'const BAD: i32 = f;'], { s: 16 }) + term(440, 220, 520, ['error[E0435]: attempt to use a non-constant', '              value in a constant', ' --> src/main.rs:6:22', '6 |     const BAD: i32 = f;', '  |                      ^ non-constant value'], { s: 14 })) +
      frag(3, cap(40, 470, 'convention: UPPER_CASE with underscores  ·  60 * 60 * 3 says what 10,800 means', { s: 16 })) });

  const SH = ['fn main() {', '    let x = 5;', '    let x = x + 1;', '    {', '        let x = x * 2;', '        println!("inner scope: {x}");', '    }', '    println!("x is: {x}");', '}'];
  add({ s: 1, ti: 'Shadowing', b: '6',
    tech: 'Left: the shadowing program (strings shortened from the source; the real run prints "The value of x in the inner scope is: 12" and "The value of x is: 6"). Right: a stack of name tags, one per let: x = 5, then x = 6 covering it, then inside a dashed box (the braces) x = 12. Step 1..3 build the tags; step 4: the inner box fades, x = 6 is uppermost again; the terminal shows 12 then 6.',
    mo: ['Three lets, one name.', 'x is 5.', 'A new x: 6.', 'Inside the braces: 12.', 'The braces end; x is 6 again.'],
    vo: "You can also declare a new variable with the same name as an old one. Rust programmers say the first is shadowed by the second. {s1} Here x starts as five. {s2} Then let x equals x plus one makes a new x, six, which covers the old one. {s3} Inside the curly brackets, another let makes another x: six times two, twelve. {s4} But that x belongs to the inner block. When the block ends, it's gone, and x is six again. So the program prints twelve, then six.",
    why: 'Shadowing as new variables, with a scope picture.',
    svg: () => { const tag = (x, y, v, c, o = {}) => box(x, y, 200, 48, c, { fo: 0.12, l: 'x = ' + v, ls: 20, lm: 1, ...o });
      return hd('Shadowing') + rcode(30, 80, 430, SH, { s: 15 }) +
        frag(1, tag(560, 330, 5, 's') + mark(30, 80, 15, 1, 4, 14, 's')) +
        frag(2, tag(580, 270, 6, 'b') + mark(30, 80, 15, 2, 4, 18, 'b')) +
        frag(3, fragOut(4, R_(540, 110, 300, 140, 'a', 0.03, { dash: 1, rx: 10, sw: 1.6 }) + t(552, 132, 'inner block', { s: 13, c: 'a' }) + tag(600, 170, 12, 'a')) + mark(30, 80, 15, 4, 8, 22, 'a')) +
        frag(4, R_(575, 265, 210, 58, 'g', 0, { rx: 10, sw: 3 }) + term(30, 380, 430, ['$ cargo run', 'inner scope: 12', 'x is: 6'], { s: 15 })); } });

  add({ s: 1, ti: 'Pause: what does it print?', b: '7',
    tech: 'Gold question card with the program let x = 2; let x = x * 3; { let x = x + 1; } println!("{x}"); and "What does the last line print?". Ring top right. Step 1: answer 6 in green; note "the 7 lived only inside the braces" (run: inner 7, then 6).',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. x is two, then a new x is x times three, then inside some braces, x plus one. What does the last line print? <gap 4> {s1} Six. Two times three is six. The seven exists only inside the braces, and it's gone by the time we print.",
    why: 'Checks that shadowing ends with its block.',
    svg: () => hd('Your turn') + pz() + box(80, 90, 840, 270, 'a', { fo: 0.06 }) +
      rcode(110, 110, 420, ['let x = 2;', 'let x = x * 3;', '{', '    let x = x + 1;', '}', 'println!("{x}");'], { s: 18 }) + t(570, 200, 'What does the', { s: 24, w: 700 }) + t(570, 234, 'last line print?', { s: 24, w: 700 }) +
      frag(1, box(80, 390, 840, 90, 'g', { fo: 0.08 }) + t(120, 440, '6', { s: 40, c: 'g', w: 800, m: 1 }) + t(180, 434, '2 × 3 = 6; the 7 lived only inside the braces', { s: 19, w: 600 }) + cap(180, 462, 'checked: the program prints 6')) });

  add({ s: 1, ti: 'Shadowing is not mut', b: '8',
    tech: 'Two columns. Left (green ✓): let spaces = "   "; let spaces = spaces.len(); with type tags &str then usize. Right (rose ✗): let mut spaces = "   "; spaces = spaces.len(); and the real E0308 "expected `&str`, found `usize`". Step 1 reveals the right column.',
    mo: ['Shadowing can change the type.', 'mut cannot.'],
    vo: "Shadowing isn't the same as mut, in two ways. Each let makes a new variable that's still immutable afterwards. And because it's a new variable, it can have a new type. Say you read some spaces from the user, then want to store how many there were. The first spaces is a string, the second is a number, and you don't need two names. {s1} Try that with mut, and you're changing one variable's value, so the type can't change. The compiler says mismatched types: it expected a string slice, and found a usize.",
    why: 'The difference between shadowing and mutation.',
    svg: () => hd('Shadowing is not mut') +
      rcode(30, 90, 450, ['let spaces = "   ";', 'let spaces = spaces.len();'], { s: 17 }) + pill(330, 104, '&str', 'c', { s: 13 }) + pill(330, 133, 'usize', 'c', { s: 13 }) + check(450, 200, 'g', 34) + cap(30, 210, 'two variables, two types') +
      frag(1, rcode(520, 90, 450, ['let mut spaces = "   ";', 'spaces = spaces.len();'], { s: 17 }) + cross(940, 200, 'r', 34) +
        term(520, 230, 450, ['error[E0308]: mismatched types', ' --> src/main.rs:3:14', '2 |     let mut spaces = "   ";', '  |                      ----- expected due to', '  |                            this value', '3 |     spaces = spaces.len();', '  |              ^^^^^^^^^^^^ expected `&str`,', '  |                           found `usize`'], { s: 13 })) });

  /* ============ S2 · Numbers ============ */
  add({ s: 2, ti: 'Every value has one type', b: '9',
    tech: 'Top: let guess = "42".parse().expect("Not a number!"); and a fan of possible types (i32? u32? f64? …) in dim. Step 1: the real E0284 "type annotations needed" with the help line. Step 2: the fix, let guess: u32 = …, with : u32 lit teal; the fan collapses to u32.',
    mo: ['Many types could fit.', 'The compiler asks.', 'Say which one.'],
    vo: "Rust is statically typed: the compiler must know the type of every variable before the program runs. Usually it works the type out for you. But sometimes many types are possible. Turning the text forty two into a number could give an i32, a u32, a float, and more. {s1} So here the compiler stops and asks: type annotations needed. {s2} Add colon u32 after the name, and now it knows which type to produce.",
    why: 'Inference, and when an annotation is needed.',
    svg: () => hd('Every value has one type') + rl(40, 110, 'let guess = "42".parse().expect("Not a number!");', { s: 19 }) +
      fragOut(2, ['i32?', 'u32?', 'f64?', 'u8?', 'i64?'].map((s, i) => t(150 + i * 70, 150, s, { s: 15, c: 'd', m: 1 })).join('')) +
      frag(1, term(40, 175, 920, ['error[E0284]: type annotations needed', ' --> src/main.rs:2:9', '2 |     let guess = "42".parse().expect("Not a number!");', '  |         ^^^^^        ----- type must be known at this point', 'help: consider giving `guess` an explicit type'], { s: 14 })) +
      frag(2, rl(40, 440, 'let guess: u32 = "42".parse().expect("Not a number!");', { s: 19 }) + R_(146, 420, 64, 28, 'c', 0.18, { rx: 4, sw: 1.6 }) + check(940, 446, 'g', 30)) });

  add({ s: 2, ti: 'Integer types', b: '10',
    tech: 'A table: rows 8, 16, 32, 64, 128-bit and "machine word"; columns signed (i8 … i128, isize) and unsigned (u8 … u128, usize). Step 1: two number lines: i8 from −128 to 127 (−2^7 … 2^7 − 1) and u8 from 0 to 255 (0 … 2^8 − 1). Step 2: a note "isize, usize: 64 bits on a 64-bit machine".',
    mo: ['Twelve integer types.', 'What 8 bits can hold.', 'isize and usize.'],
    vo: "Integers come in twelve types. The letter says signed or unsigned: i for integers that can be negative, u for ones that can't. The number says how many bits. {s1} With n bits, a signed type holds from minus two to the n minus one, up to two to the n minus one, minus one. So an i8 runs from minus a hundred and twenty eight to a hundred and twenty seven. An unsigned type holds zero up to two to the n, minus one: a u8 is zero to two fifty five. {s2} isize and usize are the size of the machine's word: sixty four bits on a sixty-four-bit computer.",
    why: 'The integer types and their ranges.',
    svg: () => { const rows = [['8-bit', 'i8', 'u8'], ['16-bit', 'i16', 'u16'], ['32-bit', 'i32', 'u32'], ['64-bit', 'i64', 'u64'], ['128-bit', 'i128', 'u128'], ['word', 'isize', 'usize']];
      return hd('Integer types') + t(150, 98, 'length', { s: 14, c: 'd', a: 'middle' }) + t(270, 98, 'signed', { s: 14, c: 'd', a: 'middle' }) + t(380, 98, 'unsigned', { s: 14, c: 'd', a: 'middle' }) +
        rows.map((r, i) => t(150, 132 + i * 36, r[0], { a: 'middle', s: 16 }) + t(270, 132 + i * 36, r[1], { a: 'middle', s: 18, m: 1, c: 'c' }) + t(380, 132 + i * 36, r[2], { a: 'middle', s: 18, m: 1, c: 'c' })).join('') +
        frag(1, line(500, 170, 940, 170, 's', { sw: 3 }) + [[500, '−128'], [720, '0'], [940, '127']].map(([x, l]) => line(x, 162, x, 178, 's') + t(x, 198, l, { a: 'middle', s: 15, m: 1, c: 'a' })).join('') + t(500, 145, 'i8   −2⁷ … 2⁷ − 1', { s: 16, m: 1, c: 'c' }) +
          line(500, 290, 940, 290, 's', { sw: 3 }) + [[500, '0'], [940, '255']].map(([x, l]) => line(x, 282, x, 298, 's') + t(x, 318, l, { a: 'middle', s: 15, m: 1, c: 'a' })).join('') + t(500, 265, 'u8   0 … 2⁸ − 1', { s: 16, m: 1, c: 'c' })) +
        frag(2, box(500, 360, 440, 60, 'b', { fo: 0.08, l: 'isize, usize: 64 bits on a 64-bit machine', ls: 16 }) + cap(500, 450, 'signed values are stored in two’s complement')); } });

  add({ s: 2, ti: 'Writing numbers', b: '11',
    tech: 'Left: a table of literals and the value each prints (from a real run): 98_222 → 98222 · 0xff → 255 · 0o77 → 63 · 0b1111_0000 → 240 · b\'A\' → 65 · 57u8 → 57 (a u8). Step 1: two defaults as pills: "integers: i32", "indexes: usize".',
    mo: ['Six ways to write an integer.', 'The defaults.'],
    vo: "You can write integers several ways. Underscores are just for reading: ninety eight underscore two two two is ninety eight thousand two hundred and twenty two. Zero x f f is hexadecimal, two fifty five. Zero o seven seven is octal, sixty three. Zero b is binary. And b, quote, A, is the byte value of the letter A, sixty five, which is always a u8. You can also add a type to the end, like fifty seven u8. {s1} If you're not sure which type to use, the default for integers is i32, and for indexing into a collection you'll use usize.",
    why: 'Literal forms and default types.',
    svg: () => { const R = [['98_222', '98222', 'decimal'], ['0xff', '255', 'hex'], ['0o77', '63', 'octal'], ['0b1111_0000', '240', 'binary'], ["b'A'", '65', 'byte, u8 only'], ['57u8', '57', 'with a type suffix']];
      return hd('Writing numbers') + R.map(([a, b, c2], i) => rl(60, 120 + i * 50, a, { s: 22 }) + arr(260, 112 + i * 50, 320, 112 + i * 50, 's', { sw: 2 }) + t(340, 120 + i * 50, b, { s: 22, m: 1, w: 600 }) + t(460, 120 + i * 50, c2, { s: 15, c: 'd' })).join('') + cap(60, 430, 'values printed by a real run') +
        frag(1, pill(680, 170, 'integers default to i32', 'c', { s: 16 }) + pill(680, 230, 'indexes are usize', 'c', { s: 16 })); } });

  const OV = ['let x: u8 = read_number(); // 255', 'let y = x + 1;'];
  add({ s: 2, ti: 'When a number is too big', b: '12',
    tech: 'Top: a u8 dial 0 … 255 with the needle at 255. Code: let y = x + 1; where x is 255 read at run time. Step 1: left, "debug build": real panic "thread \'main\' (…) panicked … attempt to add with overflow". Step 2: right, "release build": the dial wraps, y = 0 (real run). Step 3: bottom, a dim card: if x is a constant 255, the build fails: "this arithmetic operation will overflow" (arithmetic_overflow lint).',
    mo: ['255 plus 1 in a u8.', 'Debug: a panic.', 'Release: it wraps to 0.', 'Known early: a compile error.'],
    vo: "A u8 holds zero to two fifty five. So what happens when x is two fifty five, and you add one? {s1} In a debug build, which is what cargo run gives you, Rust checks. The program panics, which means it stops with an error: attempt to add with overflow. {s2} In a release build, built with the release flag, there's no check. The number wraps around, the way an odometer does, and two fifty six becomes zero. No crash, but almost certainly a wrong answer. Relying on that wrapping is considered a bug. {s3} And if the compiler can already see the overflow, say x is a constant, it won't build the program at all.",
    why: 'Overflow behaviour in debug and release, plus the compile-time case.',
    svg: () => hd('When a number is too big') + rcode(40, 75, 520, OV, { s: 17 }) + cap(40, 170, 'x is read while the program runs') +
      frag(1, t(40, 215, 'debug build', { s: 17, c: 'r', w: 700 }) + term(40, 228, 450, ["thread 'main' (…) panicked at src/main.rs:20:13:", 'attempt to add with overflow'], { s: 13 })) +
      frag(2, t(520, 215, 'release build', { s: 17, c: 'a', w: 700 }) + term(520, 228, 450, ['$ cargo run --release', 'y = 0'], { s: 13 }) +
        PA('M760 140 A 70 70 0 1 1 900 140', 's', { sw: 3 }) + t(830, 100, '255 → 0', { a: 'middle', s: 18, m: 1, c: 'a', w: 700 })) +
      frag(3, box(40, 360, 930, 120, 'd', { fo: 0.05 }) + rl(60, 395, 'let x: u8 = 255;  let y = x + 1;', { s: 17 }) +
        t(60, 430, 'error: this arithmetic operation will overflow', { s: 15, m: 1, c: 'r' }) + t(60, 458, '  attempt to compute `u8::MAX + 1_u8`, which would overflow', { s: 14, m: 1, c: 'd' })) });

  add({ s: 2, ti: 'Say what you mean', b: '13',
    tech: 'Header: 250u8 + 10. Four rows, each a method and its real result: wrapping_add → 4 · checked_add → None · overflowing_add → (4, true) · saturating_add → 255. Each row appears in turn; a gauge sketch beside saturating pins at 255.',
    mo: ['250 + 10 in a u8.', 'wrapping', 'checked', 'overflowing', 'saturating'],
    vo: "If overflow is possible, say what you want instead. The standard library gives every integer type four families of methods. Take two fifty u8 plus ten. {s1} wrapping add wraps around on purpose, in every build: four. {s2} checked add gives back None when the result doesn't fit, so you have to handle that case. {s3} overflowing add gives you the wrapped value and a flag: four, and true for it overflowed. {s4} And saturating add stops at the limit: two fifty five.",
    why: 'The explicit overflow methods.',
    svg: () => hd('Say what you mean') + rl(40, 110, 'let a: u8 = 250;   // then a + 10, four ways', { s: 20 }) +
      [['a.wrapping_add(10)', '4', 'wraps on purpose', 'b'], ['a.checked_add(10)', 'None', 'did it fit? no', 'g'], ['a.overflowing_add(10)', '(4, true)', 'value and a flag', 'v'], ['a.saturating_add(10)', '255', 'stops at the limit', 'a']].map(([c1, v, n, c], i) =>
        frag(i + 1, R_(40, 140 + i * 78, 920, 64, c, 0.06, { rx: 8, sw: 1.6 }) + rl(60, 180 + i * 78, c1, { s: 20 }) + t(560, 181 + i * 78, v, { s: 22, m: 1, c, w: 700 }) + t(730, 180 + i * 78, n, { s: 16, c: 'd' }))).join('') +
      cap(40, 480, 'results from a real run') });

  add({ s: 2, ti: 'Pause: wrap it', b: '14',
    tech: 'Gold question card: "200u8.wrapping_add(100) = ?" Ring top right. Step 1: answer 44 with the working 300 − 256 = 44; a small line: checked_add → None, saturating_add → 255 (all from a real run).',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Try one. Two hundred u8, wrapping add a hundred. What do you get? <gap 4> {s1} Forty four. Two hundred plus a hundred is three hundred, and wrapping takes away two fifty six. Checked add would have given None, and saturating add, two fifty five.",
    why: 'Practises wrapping arithmetic.',
    svg: () => hd('Your turn') + pz() + box(100, 120, 800, 140, 'a', { fo: 0.07 }) + rl(140, 185, '200u8.wrapping_add(100)', { s: 30 }) + t(140, 235, '= ?', { s: 28, w: 700 }) +
      frag(1, box(100, 300, 800, 140, 'g', { fo: 0.08 }) + t(140, 362, '44', { s: 44, m: 1, c: 'g', w: 800 }) + t(240, 356, '300 − 256 = 44', { s: 22, m: 1 }) + t(140, 412, 'checked_add(100) → None   ·   saturating_add(100) → 255', { s: 17, m: 1, c: 'd' })) });

  add({ s: 2, ti: 'Floats and arithmetic', b: '15',
    tech: 'Left: let x = 2.0; // f64 and let y: f32 = 3.0; // f32, with "IEEE-754". Right: a column of operations and their real results: 5 + 10 → 15 · 95.5 − 4.3 → 91.2 · 4 * 30 → 120 · 56.7 / 32.2 → 1.7608695652173911 · −5 / 3 → −1 · 43 % 5 → 3. Step 1: −5 / 3 lit: "integer division truncates toward zero". Step 2: added −43 % 5 → −3: "the remainder takes the sign of the left side".',
    mo: ['Two float types.', 'Integer division.', 'Remainders keep the sign.'],
    vo: "For numbers with a decimal point there are two types, f32 and f64. The default is f64: on modern hardware it's about as fast, and more precise. All the usual arithmetic works on every number type. Five plus ten, fifteen. Fifty six point seven divided by thirty two point two, about one point seven six. {s1} But integer division throws away the fraction, rounding toward zero. So minus five divided by three is minus one, not minus two. {s2} The remainder, written with percent, keeps the sign of the number on the left: forty three remainder five is three, and minus forty three remainder five is minus three.",
    why: 'Float types and arithmetic results, including the sign rules.',
    svg: () => { const R = [['5 + 10', '15'], ['95.5 - 4.3', '91.2'], ['4 * 30', '120'], ['56.7 / 32.2', '1.7608695652173911'], ['-5 / 3', '-1'], ['43 % 5', '3']];
      return hd('Floats and arithmetic') + rcode(40, 80, 380, ['let x = 2.0;      // f64', 'let y: f32 = 3.0; // f32'], { s: 16 }) + cap(40, 175, 'f64 by default · IEEE-754') +
        R.map(([a, b], i) => rl(470, 110 + i * 46, a, { s: 19 }) + t(640, 110 + i * 46, '→ ' + b, { s: 19, m: 1, c: 'a' })).join('') +
        frag(1, R_(460, 110 + 4 * 46 - 26, 500, 38, 'b', 0.12, { rx: 6, sw: 1.6 }) + t(40, 260, 'integer division', { s: 18, c: 'b', w: 700 }) + t(40, 286, 'truncates toward zero', { s: 16 })) +
        frag(2, rl(470, 110 + 6 * 46, '-43 % 5', { s: 19 }) + t(640, 110 + 6 * 46, '→ -3', { s: 19, m: 1, c: 'a' }) + R_(460, 110 + 6 * 46 - 26, 500, 38, 'v', 0.12, { rx: 6, sw: 1.6 }) +
          t(40, 360, 'a remainder takes the sign', { s: 18, c: 'v', w: 700 }) + t(40, 386, 'of the left side', { s: 16 }) + cap(470, 470, 'results from a real run')); } });

  add({ s: 2, ti: 'bool and char', b: '16',
    tech: 'Left card: bool: let t = true; let f: bool = false; "1 byte". Right card: char: \'z\', \'ℤ\', and an emoji badge (a drawn cat face, not a glyph); "4 bytes · one Unicode scalar value"; a strip of the valid ranges U+0000–U+D7FF and U+E000–U+10FFFF with the gap between them dimmed. Step 1: a note: "single quotes for char, double quotes for strings". Step 2: a caution: "what a person calls one character can be several chars".',
    mo: ['Booleans.', 'Characters.', 'Quotes.', 'Not quite "a letter".'],
    vo: "Two more simple types. A bool is true or false, and takes one byte. You'll mostly meet it in conditions. {s1} A char is a single Unicode value, and takes four bytes, so it can hold far more than plain English letters: a z, a mathematical double-struck Z, an emoji. {s2} Write chars in single quotes; double quotes are for strings. {s3} One caution: a char is one Unicode scalar value, and what a person thinks of as one character isn't always one of those. Text handling comes with its own surprises, for another time.",
    why: 'bool and char, with the Unicode caveat.',
    svg: () => hd('bool and char') + box(40, 80, 400, 200, 'b', { fo: 0.06 }) + t(60, 112, 'bool', { s: 22, m: 1, c: 'c', w: 700 }) + rl(60, 160, 'let t = true;', { s: 18 }) + rl(60, 195, 'let f: bool = false;', { s: 18 }) + t(60, 250, '1 byte', { s: 16, c: 'd' }) +
      frag(1, box(470, 80, 490, 200, 'v', { fo: 0.06 }) + t(490, 112, 'char', { s: 22, m: 1, c: 'c', w: 700 }) + rl(490, 160, "let c = 'z';", { s: 18 }) + rl(490, 195, "let z: char = 'ℤ';", { s: 18 }) +
        C_(880, 175, 30, 'a', 0.25, { sw: 2 }) + C_(869, 168, 3.5, 'i', 1, { sw: 0 }) + C_(891, 168, 3.5, 'i', 1, { sw: 0 }) + PA('M866 184 Q880 196 894 184', 'i', { sw: 2.5 }) + PA('M855 152 L860 135 L870 147', 'a', { sw: 2.5 }) + PA('M905 152 L900 135 L890 147', 'a', { sw: 2.5 }) +
        t(490, 250, '4 bytes · one Unicode scalar value', { s: 16, c: 'd' }) +
        R_(470, 300, 300, 24, 'v', 0.25, { rx: 4, sw: 1 }) + R_(770, 300, 40, 24, 'd', 0.08, { rx: 4, sw: 1, dash: 1 }) + R_(810, 300, 150, 24, 'v', 0.25, { rx: 4, sw: 1 }) +
        t(470, 345, 'U+0000 … U+D7FF', { s: 13, m: 1, c: 'd' }) + t(960, 345, 'U+E000 … U+10FFFF', { s: 13, m: 1, c: 'd', a: 'end' })) +
      frag(2, t(40, 330, "'z' is a char", { s: 18, m: 1, c: 'a' }) + t(40, 360, '"z" is a string', { s: 18, m: 1, c: 'a' })) +
      frag(3, box(40, 410, 920, 60, 'a', { fo: 0.07, l: 'what a person sees as one character can take several chars', ls: 17 })) });

  /* ============ S3 · Groups ============ */
  add({ s: 3, ti: 'Tuples', b: '17',
    tech: 'Top: let tup: (i32, f64, u8) = (500, 6.4, 1); with three coloured slots 500 | 6.4 | 1 labelled .0 .1 .2 and their types. Step 1: destructuring let (x, y, z) = tup; arrows from slots to x, y, z; println shows "The value of y is: 6.4". Step 2: direct access tup.0, tup.1, tup.2. Step 3: () as an empty box, "unit: the empty tuple".',
    mo: ['A tuple.', 'Take it apart.', 'Or index it.', 'The empty tuple.'],
    vo: "Now groups of values. A tuple bundles a fixed number of values, and they can have different types: here an i32, an f64 and a u8. {s1} To get the parts out, you can destructure it with a pattern: let x, y, z equals tup. Now y is six point four. {s2} Or reach in with a dot and a position, counting from zero: tup dot zero is five hundred. {s3} And the tuple with nothing in it has a name of its own, unit, written as empty parentheses. It's the value of an expression that has no other value, which will matter soon.",
    why: 'Tuples, destructuring, indexing, and unit.',
    svg: () => hd('Tuples') + rl(40, 105, 'let tup: (i32, f64, u8) = (500, 6.4, 1);', { s: 21 }) +
      [['500', 'i32', 'b'], ['6.4', 'f64', 'a'], ['1', 'u8', 'g']].map(([v, ty, c], i) => box(280 + i * 150, 140, 130, 60, c, { fo: 0.12, l: v, ls: 22, lm: 1 }) + t(345 + i * 150, 222, '.' + i + '  ' + ty, { a: 'middle', s: 15, m: 1, c: 'd' })).join('') +
      frag(1, rl(40, 290, 'let (x, y, z) = tup;', { s: 20 }) + t(40, 325, 'The value of y is: 6.4', { s: 16, m: 1, c: 'd' }) + arr(495, 232, 400, 278, 'a', { sw: 2 })) +
      frag(2, rl(540, 290, 'tup.0  // 500', { s: 20 }) + rl(540, 325, 'tup.1  // 6.4', { s: 20 })) +
      frag(3, box(40, 380, 120, 70, 's', { fo: 0.05, l: '()', ls: 26, lm: 1 }) + t(190, 410, 'unit: the empty tuple', { s: 19, w: 700 }) + t(190, 440, 'the value of an expression with no other value', { s: 16, c: 'd' })) });

  add({ s: 3, ti: 'Arrays', b: '18',
    tech: 'Top: let a = [1, 2, 3, 4, 5]; as five cells with indexes 0–4. Step 1: the type written out: let a: [i32; 5] — "element type ; length". Step 2: let a = [3; 5]; → five cells of 3. Step 3: a comparison: array (fixed length, on the stack) vs vector (can grow, on the heap): "unsure? use a vector"; and the months of the year as an example of a fixed 12.',
    mo: ['An array.', 'Its type.', 'Repeat a value.', 'Array or vector?'],
    vo: "An array also holds several values, but every one has the same type, and the length is fixed. {s1} Its type is written with the element type, a semicolon, and the length: an array of five i32s. {s2} The same notation builds an array of repeats: three, semicolon, five, is five threes. {s3} Arrays live on the stack, and suit data whose size never changes, like the twelve months of the year. If you need something that can grow, that's a vector, which lives on the heap. And if you're unsure which to use, it's probably a vector.",
    why: 'Arrays: type notation, repeat syntax, and when to prefer a vector.',
    svg: () => hd('Arrays') + rl(40, 105, 'let a = [1, 2, 3, 4, 5];', { s: 21 }) + cells(470, 80, [1, 2, 3, 4, 5], { c: 'b', w: 60, h: 46 }) + [0, 1, 2, 3, 4].map(i => t(500 + i * 64, 148, String(i), { a: 'middle', s: 13, c: 'd', m: 1 })).join('') +
      frag(1, rl(40, 200, 'let a: [i32; 5] = [1, 2, 3, 4, 5];', { s: 21 }) + t(130, 232, 'element type ; length', { s: 14, c: 'c' })) +
      frag(2, rl(40, 290, 'let a = [3; 5];', { s: 21 }) + cells(470, 265, [3, 3, 3, 3, 3], { c: 'a', w: 60, h: 46 })) +
      frag(3, box(40, 350, 440, 120, 'b', { fo: 0.06 }) + t(60, 382, 'array', { s: 19, w: 700, c: 'b' }) + t(60, 412, 'fixed length · on the stack', { s: 16 }) + t(60, 440, 'e.g. the 12 months', { s: 15, c: 'd' }) +
        box(520, 350, 440, 120, 'g', { fo: 0.06 }) + t(540, 382, 'vector', { s: 19, w: 700, c: 'g' }) + t(540, 412, 'can grow · on the heap', { s: 16 }) + t(540, 440, 'unsure? use a vector', { s: 15, c: 'd' })) });

  add({ s: 3, ti: 'Past the end', b: '19',
    tech: 'Left: the program that reads an index from the user and prints a[index] (shortened: read_line, trim, parse to usize). Step 1: terminal: input 3 → "The value of the element at index 3 is: 4". Step 2: input 10 → the real panic: thread \'main\' (…) panicked at src/main.rs:13:19: index out of bounds: the len is 5 but the index is 10; the last println never runs. Step 3: a card: "checked: stop, don\'t read memory you don\'t own". Step 4: dim card: a[10] written directly fails to compile ("this operation will panic at runtime").',
    mo: ['An index from the user.', 'A good index.', 'A bad one: a panic.', 'Why stop?', 'A known bad index.'],
    vo: "What if you index past the end? This program asks the user for an index, then prints that element. {s1} Type three, and it prints four. {s2} Type ten, and the program panics: index out of bounds, the length is five but the index is ten. The last line never runs. {s3} Rust checks every index like this against the length while the program runs, because it can't know what a user will type. In many low-level languages there's no check, and you'd quietly read memory that isn't yours. Rust stops instead. {s4} And if the bad index is right there in the code, like a ten written directly, the compiler rejects it before the program even runs.",
    why: 'Runtime bounds checks, the memory-safety point, and the compile-time case.',
    svg: () => hd('Past the end') + rcode(30, 75, 470, ['let a = [1, 2, 3, 4, 5];', '// read a line from the user,', '// trim it, parse it as a usize', 'let index: usize = /* … */;', 'let element = a[index];', 'println!("… {index} is: {element}");'], { s: 14, dim: [1, 2] }) +
      frag(1, term(520, 75, 450, ['$ cargo run', 'Please enter an array index.', '3', 'The value of the element at index 3 is: 4'], { s: 12 })) +
      frag(2, term(520, 210, 450, ['$ cargo run', 'Please enter an array index.', '10', "thread 'main' (…) panicked at src/main.rs:13:19:", 'index out of bounds: the len is 5 but the index is 10'], { s: 12 })) +
      frag(3, box(30, 330, 470, 70, 'g', { fo: 0.08, l: 'checked: stop, rather than read memory it doesn’t own', ls: 15 })) +
      frag(4, box(30, 420, 940, 70, 'd', { fo: 0.05 }) + rl(50, 450, 'let element = a[10];', { s: 16 }) + t(330, 450, 'error: this operation will panic at runtime', { s: 15, m: 1, c: 'r' }) + t(50, 478, 'a bad index the compiler can see is rejected before anything runs', { s: 14, c: 'd' })) });

  add({ s: 3, ti: 'Pause: name the type', b: '20',
    tech: 'Gold question card: let t = ([1, 2], \'x\', true); "What is the type of t?" Ring top right. Step 1: answer ([i32; 2], char, bool) in green with arrows from each part: [1, 2] → [i32; 2] (i32 by default), \'x\' → char, true → bool. Caption: checked by compiling let _: ([i32; 2], char, bool) = t;',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Last one. A tuple holding an array of one and two, the letter x in single quotes, and true. What's its type? <gap 4> {s1} A tuple of: an array of two i32s, since integers default to i32; a char, because of the single quotes; and a bool.",
    why: 'Combines defaults, char, arrays and tuples.',
    svg: () => hd('Your turn') + pz() + box(100, 110, 800, 140, 'a', { fo: 0.07 }) + rl(140, 170, "let t = ([1, 2], 'x', true);", { s: 28 }) + t(140, 222, 'What is the type of t?', { s: 24, w: 700 }) +
      frag(1, box(100, 290, 800, 170, 'g', { fo: 0.08 }) + rl(140, 345, '([i32; 2], char, bool)', { s: 32 }) +
        t(140, 395, '[1, 2] → [i32; 2]   (integers default to i32)', { s: 17, m: 1, c: 'd' }) + t(140, 425, "'x' → char   ·   true → bool", { s: 17, m: 1, c: 'd' })) });

  /* ============ S4 · Outro ============ */
  add({ s: 4, ti: 'What the compiler knows', b: '21',
    tech: 'Three columns, one per stop: names (let, mut, const, shadowing) · numbers (one type each; overflow panics, wraps, or is chosen) · groups (tuples, arrays: fixed). Step 1: a band across the bottom: "most mistakes stop at the compiler; the rest stop the program". Step 2: title "Bound to a Name".',
    mo: ['Three stops.', 'The theme.', 'Bound to a Name.'],
    vo: "So, a quick recap. Names are bound with let, and stay put unless you write mut; constants never change; and shadowing makes a new variable under an old name. Every number has one type, and when it overflows you either get a panic, a wrap, or the behaviour you chose. Tuples and arrays group values, with fixed sizes. {s1} And the thread through all of it: most mistakes stop at the compiler, and the rest stop the program, before they can do quiet damage. {s2} Bound to a Name.",
    why: 'Recap and the theme in one sentence.',
    svg: () => [['names', ['let: bound once', 'mut: may change', 'const: never', 'shadowing: a new x'], 'b'], ['numbers', ['one type each', 'overflow: panic,', 'wrap, or your choice'], 'a'], ['groups', ['tuples: mixed types', 'arrays: one type', 'both fixed length'], 'g']].map(([h, ls, c], i) =>
      box(40 + i * 315, 60, 290, 250, c, { fo: 0.06 }) + t(60 + i * 315, 100, h, { s: 22, c, w: 800 }) + ls.map((l, j) => t(60 + i * 315, 145 + j * 36, l, { s: 17 })).join('')).join('') +
      frag(1, box(40, 340, 920, 70, 'g', { fo: 0.1, l: 'most mistakes stop at the compiler; the rest stop the program', ls: 19 })) +
      frag(2, t(500, 480, 'Bound to a Name', { a: 'middle', s: 44, c: 'g', w: 800 })) });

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
