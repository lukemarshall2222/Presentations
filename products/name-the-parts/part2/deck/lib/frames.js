/* Storyboard data for "Print It, Then Teach It": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beats (OUTLINE.md, Part 2)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   The video stands alone. Every program, compiler message and output on screen was checked with rustc 1.98.1. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, check, cross, ring,
    R_, C_, PA, col, MW } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'From loose numbers to a struct', fam: 'pe' },
    { id: 'S2', name: 'Printing it', fam: 'em' },
    { id: 'S3', name: 'Methods', fam: 'se' },
    { id: 'S4', name: 'Associated functions', fam: 'ac' },
    { id: 'S5', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const RU = '#f0845a'; // Rust
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';

  // Rust, coloured token by token: keywords lilac, types teal, strings and numbers gold, macros rose, comments dim, lifetimes rust
  const RKW = new Set(['fn', 'pub', 'let', 'mut', 'if', 'else', 'return', 'struct', 'enum', 'match', 'impl', 'use', 'mod', 'true', 'false', 'while', 'loop', 'for', 'self']);
  const RTOK = /(\/\/.*$)|('[a-z]\b)|("(?:[^"\\]|\\.)*")|([A-Za-z_]\w*!?)|(\d+\w*)|(\s+)|(.)/g;
  function rl(x, y, src, o = {}) {
    let out = '', m; RTOK.lastIndex = 0; const S = String(src);
    while ((m = RTOK.exec(S)) && m[0] !== '') {
      const [tok, com, lt, str, id, num] = m; let c = null;
      if (com) c = 'd'; else if (lt) c = RU; else if (str || num) c = 'a';
      else if (id) { if (RKW.has(id)) c = 'v'; else if (/!$/.test(id)) c = 'r'; else if (/^([ui](8|16|32|64|128|size)|bool|str|[A-Z]\w*)$/.test(id)) c = 'c'; }
      out += c ? `<tspan fill="${col(c)}">${D.e(tok)}</tspan>` : D.e(tok);
      if (RTOK.lastIndex >= S.length) break;
    }
    return `<text x="${x}" y="${y}" font-size="${o.s || 18}" fill="${col('i')}" class="mono" xml:space="preserve" font-weight="500"${o.op != null ? ` opacity="${o.op}"` : ''}>${out}</text>`;
  }
  const rH = (n, s = 18) => 16 + n * s * 1.45 + 12;
  const rcode = (x, y, w, lines, o = {}) => {
    const s = o.s || 18, lh = s * 1.45;
    return R_(x, y, w, rH(lines.length, s), RU, 0.05, { rx: 10, sw: 1.6 }) + lines.map((l, i) => l == null ? '' : rl(x + 16, y + 16 + i * lh + lh * 0.7, l, { s, op: o.dim && o.dim.includes(i) ? 0.35 : null })).join('');
  };
  const rLine = (px, py, s, k, src, o = {}) => rl(px + 16, py + 16 + k * s * 1.45 + s * 1.45 * 0.7, src, { s, ...o });
  const rY = (py, s, k) => py + 16 + k * s * 1.45 + s * 1.45 / 2;
  const mark = (px, py, s, k, i0, i1, c, top = 16, fo = 0.22) => { const lh = s * 1.45; return R_(px + 16 + i0 * s * MW - 3, py + top + k * lh + 1, (i1 - i0) * s * MW + 6, lh - 2, c, fo, { rx: 4, sw: 1.6 }); };
  const markIn = (px, py, s, k, srcLine, part, c, top = 16) => { const i0 = srcLine.indexOf(part); return mark(px, py, s, k, i0, i0 + [...part].length, c, top); };
  // a terminal: lines in mono; a leading "$ " is dimmed; compiler lines are tinted: error rose, help blue, notes dim
  const tint = l => {
    if (l.startsWith('$ ')) return '{d|$ }' + l.slice(2);
    if (l.includes('}') || l.includes('{')) return l;
    if (/^error/.test(l)) return '{r|' + l + '}';
    if (/^help/.test(l)) return '{b|' + l + '}';
    if (/^\s*(=|-->|note)/.test(l)) return '{d|' + l + '}';
    return l;
  };
  const term = (x, y, w, lines, o = {}) => {
    const s = o.s || 17, lh = s * 1.55, h = o.h || 40 + lines.length * lh;
    return R_(x, y, w, h, 's', 0.04, { rx: 10, sw: 1.6 }) + R_(x, y, w, 26, 's', 0.1, { rx: 10, sw: 0 }) + [0, 1, 2].map(i => C_(x + 16 + i * 14, y + 13, 4.5, 'd', 0.6, { sw: 0 })).join('') +
      t(x + 64, y + 18, o.title || 'terminal', { s: 12, c: 'd', m: 1 }) +
      lines.map((l, i) => t(x + 16, y + 36 + i * lh + s * 0.75, tint(l), { s, m: 1, c: 'i', w: 500 })).join('');
  };
  const tH = (n, s = 17) => 40 + n * s * 1.55;
  // a struct instance as a card: title, then field rows [name, value, colour?]
  const card = (x, y, w, title, rows, o = {}) => {
    const rh = o.rh || 40, s = o.s || 15;
    return R_(x, y, w, 44 + rows.length * rh, o.c || 's', 0.05, { rx: 10, sw: 1.6 }) + t(x + 16, y + 28, title, { s: 16, m: 1, c: o.tc || 'c', w: 700 }) +
      rows.map(([n, v, c], i) => t(x + 16, y + 44 + i * rh + rh * 0.62, n, { s, m: 1, c: 'i', w: 600 }) + (v != null ? t(x + w - 16, y + 44 + i * rh + rh * 0.62, v, { s: s - 1, m: 1, c: c || 'a', a: 'end' }) : '')).join('');
  };
  const cardY = (y, i, rh = 40) => y + 44 + i * rh + rh / 2;

  const AREA_MSG = '        "The area of the rectangle is {} square pixels.",';
  const RECT = ['struct Rectangle {', '    width: u32,', '    height: u32,', '}'];

  /* ============ S0 · Cold open ============ */
  const LOOSE = ['fn main() {', '    let width1 = 30;', '    let height1 = 50;', '', '    println!(', AREA_MSG, '        area(width1, height1)', '    );', '}', '', 'fn area(width: u32, height: u32) -> u32 {', '    width * height', '}'];
  add({ s: 0, ti: 'Two numbers that belong together', b: '0',
    tech: 'Left: a Rust panel, a program with let width1 = 30, let height1 = 50, and fn area(width: u32, height: u32) -> u32. Step 1: below, a terminal: $ cargo run, "The area of the rectangle is 1500 square pixels." Step 2: width1 and height1 lit gold; right, gold text "two numbers that belong together" and dim "and nothing in the code says so".',
    mo: ['A small program.', 'It works.', 'But the pair is only a convention.'],
    vo: "Here's a small program that works out the area of a rectangle, thirty pixels wide and fifty high. {s1} Run it, and it prints fifteen hundred square pixels. Correct. {s2} But look at what it's made of: two separate numbers. They belong together, they describe one rectangle, and nothing in the code says so.",
    why: 'The problem the whole video solves: related data held apart.',
    svg: () => {
      const x = 40, y = 60, s = 14;
      return rcode(x, y, 540, LOOSE, { s }) +
        frag(1, term(40, 400, 540, ['$ cargo run', 'The area of the rectangle is 1500 square pixels.'], { s: 14 })) +
        frag(2, mark(x, y, s, 1, 8, 14, 'a') + mark(x, y, s, 2, 8, 15, 'a') + markIn(x, y, s, 10, LOOSE[10], 'width: u32', 'a') + markIn(x, y, s, 10, LOOSE[10], 'height: u32', 'a') +
          t(620, 170, 'two numbers that belong together', { s: 21, c: 'a', w: 700 }) + t(620, 205, 'and nothing in the code says so', { s: 19, c: 'd' }));
    } });

  add({ s: 0, ti: 'Title: Print It, Then Teach It', b: '0',
    tech: 'Title "Print It, Then Teach It" large; subtitle "Structs in Rust: from two loose numbers to a rectangle with methods". Step 1: four numbered stops joined by arrows: a struct · printing it · methods · associated functions.',
    mo: ['Print It, Then Teach It.', 'Four stops.'],
    vo: "Print It, Then Teach It. {s1} We'll gather the two numbers into a struct, get that struct to print itself, teach it to answer questions with methods, and finish with functions that belong to the type rather than to any one value.",
    why: 'Sets the order of the video.',
    svg: () => {
      const S = [['a struct', 'b'], ['printing it', 'a'], ['methods', 'v'], ['associated functions', 'g']];
      const xs = [160, 387, 613, 840];
      return t(500, 190, 'Print It, Then Teach It', { a: 'middle', s: 54, w: 800 }) + t(500, 236, 'Structs in Rust: from two loose numbers to a rectangle with methods', { a: 'middle', s: 20, c: 'd' }) +
        frag(1, S.map(([l, c], i) => C_(xs[i], 350, 24, c, 0.15) + t(xs[i], 358, String(i + 1), { a: 'middle', s: 20, c, w: 800 }) + t(xs[i], 410, l, { a: 'middle', s: 16, w: 600 }) +
          (i < 3 ? arr(xs[i] + 30, 350, xs[i + 1] - 30, 350, 'd', { sw: 1.6 }) : '')).join(''));
    } });

  /* ============ S1 · From loose numbers to a struct ============ */
  add({ s: 1, ti: 'Loose variables', b: '1',
    tech: 'Large Rust panel: fn area(width: u32, height: u32) -> u32 { width * height }. Step 1: the two parameters lit gold, caption "two parameters, related only by their names". Step 2: two calls below: area(width1, height1) with a dim comment "one rectangle", and area(width1, height2) with "a side from each of two rectangles: still compiles".',
    mo: ['The signature.', 'Two separate parameters.', 'Nothing stops a mix-up.'],
    vo: "Start with the signature. The function is called area, and it takes a width and a height. {s1} Two separate parameters. That they're the two sides of the same rectangle is something you can only guess from their names. {s2} And nothing enforces it. Pass the width of one rectangle and the height of another, and it compiles just the same.",
    why: 'Why loose parameters are fragile.',
    svg: () => {
      const x = 60, y = 100, s = 24, L = ['fn area(width: u32, height: u32) -> u32 {', '    width * height', '}'];
      return hd('Loose variables') + rcode(x, y, 680, L, { s }) +
        frag(1, markIn(x, y, s, 0, L[0], 'width: u32', 'a') + markIn(x, y, s, 0, L[0], 'height: u32', 'a') + t(60, 290, 'two parameters, related only by their names', { s: 20, c: 'a', w: 600 })) +
        frag(2, rl(60, 370, 'area(width1, height1)   // one rectangle', { s: 20 }) + rl(60, 420, 'area(width1, height2)   // a side from each of two: still compiles', { s: 20 }) + cross(900, 413, 'r', 26));
    } });

  const TUP = ['fn main() {', '    let rect1 = (30, 50);', '', '    println!(', AREA_MSG, '        area(rect1)', '    );', '}', '', 'fn area(dimensions: (u32, u32)) -> u32 {', '    dimensions.0 * dimensions.1', '}'];
  add({ s: 1, ti: 'A tuple', b: '1',
    tech: 'Left: a Rust panel, let rect1 = (30, 50); area(rect1); fn area(dimensions: (u32, u32)) -> u32 { dimensions.0 * dimensions.1 }. Step 1: area(rect1) and the parameter lit green, right "one argument now". Step 2: dimensions.0 * dimensions.1 lit gold, right ".0: the width? .1: the height?" Step 3: dim caption "for the area it doesn\'t matter; to draw the rectangle, it would".',
    mo: ['The pair as a tuple.', 'One argument.', 'Which index is which?', 'Where it would matter.'],
    vo: "One fix is a tuple: put both numbers in one value, rect one, thirty and fifty. {s1} Now area takes a single argument, and the two numbers travel together. That's better. {s2} But inside, the parts have lost their names. Dimensions dot zero times dimensions dot one. Which one is the width? You have to remember that the width comes first. {s3} For the area it makes no difference. But if this code drew the rectangle on screen, mixing them up would matter.",
    why: 'Grouped, but the parts are anonymous.',
    svg: () => {
      const x = 40, y = 80, s = 15;
      return hd('A tuple') + rcode(x, y, 560, TUP, { s }) +
        frag(1, markIn(x, y, s, 5, TUP[5], 'area(rect1)', 'g') + markIn(x, y, s, 9, TUP[9], 'dimensions: (u32, u32)', 'g') + t(640, 160, 'one argument now', { s: 20, c: 'g', w: 700 })) +
        frag(2, markIn(x, y, s, 10, TUP[10], 'dimensions.0', 'a') + markIn(x, y, s, 10, TUP[10], 'dimensions.1', 'a') + t(640, 250, '.0 : the width?', { s: 20, c: 'a', w: 600, m: 1 }) + t(640, 285, '.1 : the height?', { s: 20, c: 'a', w: 600, m: 1 })) +
        frag(3, cap(40, 420, "for the area it doesn't matter; to draw the rectangle, it would", { s: 19 }));
    } });

  const STR = ['struct Rectangle {', '    width: u32,', '    height: u32,', '}', '', 'fn main() {', '    let rect1 = Rectangle {', '        width: 30,', '        height: 50,', '    };', '', '    println!(', AREA_MSG, '        area(&rect1)', '    );', '}', '', 'fn area(rectangle: &Rectangle) -> u32 {', '    rectangle.width * rectangle.height', '}'];
  add({ s: 1, ti: 'A struct', b: '1',
    tech: 'Left: a Rust panel (size 13) with struct Rectangle { width: u32, height: u32 }, an instance rect1, area(&rect1), and fn area(rectangle: &Rectangle) -> u32. Step 1: the struct lit teal, right "one name for the whole, one for each side". Step 2: &rect1 and &Rectangle lit blue, right "borrowed: main keeps rect1". Step 3: rectangle.width * rectangle.height lit green, right "the code says what it means"; below, a terminal with the same 1500 output.',
    mo: ['A struct.', 'Its name and fields.', 'Borrowed, not moved.', 'Fields by name; same answer.'],
    vo: "Better still: a struct. Call it Rectangle, with two fields, width and height, both u32. {s1} Now the whole has a name, and so does each side. {s2} The area function takes a reference to a Rectangle, and main passes ampersand rect one. That's a borrow, not a move, so main still owns rect one afterwards and can keep using it. {s3} Inside, the body reads rectangle dot width times rectangle dot height. Reading fields through a borrow doesn't move them. The program prints the same fifteen hundred, and now the code says what it means.",
    why: 'The refactor the rest of the video builds on.',
    svg: () => {
      const x = 30, y = 66, s = 13;
      return rcode(x, y, 490, STR, { s }) + hd('A struct') +
        frag(1, R_(x + 8, y + 14, 200, 4 * s * 1.45 + 6, 'c', 0.08, { rx: 6, sw: 1.4 }) + t(560, 120, 'one name for the whole,', { s: 19, c: 'c', w: 600 }) + t(560, 146, 'one for each side', { s: 19, c: 'c', w: 600 })) +
        frag(2, markIn(x, y, s, 13, STR[13], '&rect1', 'b') + markIn(x, y, s, 17, STR[17], '&Rectangle', 'b') + t(560, 230, 'borrowed: main keeps rect1', { s: 19, c: 'b', w: 600 })) +
        frag(3, markIn(x, y, s, 18, STR[18], 'rectangle.width * rectangle.height', 'g') + t(560, 310, 'the code says what it means', { s: 19, c: 'g', w: 600 }) +
          term(560, 350, 410, ['$ cargo run', 'The area of the rectangle is', '1500 square pixels.'], { s: 14, title: 'output (wrapped)' }));
    } });

  /* ============ S2 · Printing it ============ */
  add({ s: 2, ti: 'Printing with {} fails', b: '2',
    tech: 'Top: a Rust panel, let rect1 = Rectangle { width: 30, height: 50 }; println!("rect1 is {rect1}");. Step 1: a terminal with the real E0277 error: "`Rectangle` doesn\'t implement `std::fmt::Display`", the help pointing at struct Rectangle, and the note suggesting {:?} or {:#?}. Step 2: green caption "Display is for people, and Rust won\'t guess what a rectangle should look like".',
    mo: ['Try to print it.', 'The compiler refuses.', 'Why.'],
    vo: "While debugging, it would help to print a rectangle and see its fields. Try the usual curly brackets in println. {s1} It doesn't compile. Rectangle doesn't implement Display, the trait that the empty curly brackets use. The compiler points at the struct, and its note suggests another format: colon question mark. {s2} Numbers have one obvious way to be shown to a person. A struct doesn't. Commas or not? Curly brackets? All the fields? Rust won't guess, so a struct gets no Display unless you write one.",
    why: 'The first wall, with today\'s compiler text.',
    svg: () => hd('Printing with {} fails') + rcode(40, 72, 920, ['let rect1 = Rectangle { width: 30, height: 50 };', 'println!("rect1 is {rect1}");'], { s: 16 }) +
      frag(1, term(40, 162, 920, ['error[E0277]: `Rectangle` doesn\'t implement `std::fmt::Display`', '  --> src/main.rs:12:24', '   |', '12 |     println!("rect1 is {rect1}");', '   |                        ^^^^^^^ `Rectangle` cannot be formatted with the default formatter', '   |', 'help: the trait `std::fmt::Display` is not implemented for `Rectangle`', '  --> src/main.rs:1:1', '   |', ' 1 | struct Rectangle {', '   | ^^^^^^^^^^^^^^^^', '   = note: in format strings you may be able to use `{:?}` (or {:#?} for pretty-print) instead'], { s: 13, title: 'cargo build' })) +
      frag(2, t(500, 500, "Display is for people, and Rust won't guess what a rectangle should look like", { a: 'middle', s: 19, c: 'g', w: 600 })) });

  add({ s: 2, ti: 'Printing with {:?} fails too', b: '2',
    tech: 'Top: the println changed to "rect1 is {rect1:?}", the :? lit gold. Step 1: a terminal with the real E0277 error: "`Rectangle` doesn\'t implement `Debug`" and the help "consider annotating `Rectangle` with `#[derive(Debug)]`", shown as a one-line diff adding #[derive(Debug)] above struct Rectangle. Step 2: caption "Debug: a format for developers, and you opt in".',
    mo: ['Ask for the Debug format.', 'Still refused, with a fix.', 'Opt in.'],
    vo: "So follow the note. Put colon question mark inside the curly brackets. That asks for the Debug format, meant for developers rather than users. {s1} Still an error, but a different one. Rectangle doesn't implement Debug either. This time the help is a concrete fix: annotate the struct with hash derive Debug, and it shows you exactly where the line goes. {s2} Rust can print debugging information, but a struct has to opt in.",
    why: 'The second wall, and the fix the compiler offers.',
    svg: () => {
      const L = ['let rect1 = Rectangle { width: 30, height: 50 };', 'println!("rect1 is {rect1:?}");'];
      return hd('Printing with {:?} fails too') + rcode(40, 72, 920, L, { s: 16 }) + markIn(40, 72, 16, 1, L[1], ':?', 'a') +
        frag(1, term(40, 162, 920, ['error[E0277]: `Rectangle` doesn\'t implement `Debug`', '  --> src/main.rs:12:24', '   |', '12 |     println!("rect1 is {rect1:?}");', '   |                        ^^^^^^^^^ `Rectangle` cannot be formatted using `{:?}` because', '   |                                  it doesn\'t implement `Debug`', '   |', '   = help: the trait `Debug` is not implemented for `Rectangle`', 'help: consider annotating `Rectangle` with `#[derive(Debug)]`', '   |', ' 1 + #[derive(Debug)]', ' 2 | struct Rectangle {'], { s: 13, title: 'cargo build · long line wrapped' })) +
        frag(2, t(500, 500, 'Debug: a format for developers, and a struct opts in', { a: 'middle', s: 19, c: 'g', w: 600 }));
    } });

  const DER = ['#[derive(Debug)]', 'struct Rectangle {', '    width: u32,', '    height: u32,', '}', '', 'fn main() {', '    let rect1 = Rectangle {', '        width: 30,', '        height: 50,', '    };', '', '    println!("rect1 is {rect1:?}");', '}'];
  add({ s: 2, ti: '#[derive(Debug)]', b: '2',
    tech: 'Left: a Rust panel with #[derive(Debug)] above struct Rectangle and the {rect1:?} println; the derive line lit green. Step 1: right, a terminal: "rect1 is Rectangle { width: 30, height: 50 }". Step 2: the format becomes {rect1:#?} and a second terminal shows the pretty form, one field per line.',
    mo: ['Add the attribute.', 'It prints.', 'Pretty-printed.'],
    vo: "Add that one line, hash derive Debug, above the struct. Deriving means the compiler writes the Debug code for you. {s1} Now it runs, and prints rect one is Rectangle, then each field with its value, inside curly brackets. {s2} For bigger structs there's a roomier version: colon hash question mark. It puts each field on its own line.",
    why: 'Deriving a trait, and the two Debug layouts.',
    svg: () => {
      const x = 40, y = 72, s = 15;
      return hd('#[derive(Debug)]') + rcode(x, y, 420, DER, { s }) + mark(x, y, s, 0, 0, 16, 'g') +
        frag(1, term(490, 72, 480, ['$ cargo run', 'rect1 is Rectangle { width: 30, height: 50 }'], { s: 14, title: 'with {rect1:?}' })) +
        frag(2, term(490, 200, 480, ['$ cargo run', 'rect1 is Rectangle {', '    width: 30,', '    height: 50,', '}'], { s: 14, title: 'with {rect1:#?}' }) + t(490, 400, ':#? : one field per line', { s: 18, c: 'a', w: 600, m: 1 }));
    } });

  const DBG = ['#[derive(Debug)]', 'struct Rectangle {', '    width: u32,', '    height: u32,', '}', '', 'fn main() {', '    let scale = 2;', '    let rect1 = Rectangle {', '        width: dbg!(30 * scale),', '        height: 50,', '    };', '', '    dbg!(&rect1);', '}'];
  add({ s: 2, ti: 'The dbg! macro', b: '2',
    tech: 'Left: a Rust panel (lines 1–15) with let scale = 2; width: dbg!(30 * scale) on line 10 and dbg!(&rect1); on line 14. Step 1: line 10\'s dbg! lit rose; right, a stderr terminal: "[src/main.rs:10:16] 30 * scale = 60". Step 2: line 14 lit rose; the terminal adds "[src/main.rs:14:5] &rect1 = Rectangle {", "width: 60,", "height: 50,", "}". Step 3: three dim notes: prints to stderr · file, line, column, the expression, its value · hands the value back.',
    mo: ['dbg! around an expression.', 'Where, what, and its value.', 'A reference, to keep rect1.', 'What dbg! does.'],
    vo: "Another way to look inside is the D-B-G macro. Wrap it around any expression. {s1} When the program runs, it prints the file, line and column, the expression's source, and its value: thirty times scale equals sixty. Then it hands that value back, so the width still gets sixty. {s2} Here it's given a reference to rect one, because dbg! takes ownership of whatever you pass it, and you want to keep rect one. It prints the whole struct, pretty-printed. {s3} One more detail: dbg! writes to standard error, while println writes to standard output, so its messages stay out of your program's real output.",
    why: 'dbg! as a pass-through probe, with the real positions.',
    svg: () => {
      const x = 30, y = 72, s = 15;
      return hd('The dbg! macro') + rcode(x, y, 400, DBG, { s }) +
        [...Array(15)].map((_, i) => t(x - 8, y + 16 + i * s * 1.45 + s * 1.45 * 0.7, String(i + 1), { s: 11, c: 'd', a: 'end', m: 1 })).join('') +
        frag(1, markIn(x, y, s, 9, DBG[9], 'dbg!(30 * scale)', 'r') + term(460, 72, 510, ['[src/main.rs:10:16] 30 * scale = 60'], { s: 14, title: 'stderr' })) +
        frag(2, markIn(x, y, s, 13, DBG[13], 'dbg!(&rect1)', 'r') + term(460, 150, 510, ['[src/main.rs:14:5] &rect1 = Rectangle {', '    width: 60,', '    height: 50,', '}'], { s: 14, title: 'stderr' })) +
        frag(3, t(460, 340, 'writes to stderr, not stdout', { s: 17, c: 'd' }) + t(460, 372, 'shows file, line, column, the expression, its value', { s: 17, c: 'd' }) + t(460, 404, 'takes ownership, then hands the value back', { s: 17, c: 'd' }));
    } });

  add({ s: 2, ti: 'Pause: dbg! without the &', b: '2',
    tech: 'Gold question card: let rect1 = Rectangle { … }; dbg!(rect1); println!("{}", rect1.width); "Does it compile?" Ring top right. Step 1: a terminal with the real E0382 error trimmed: "borrow of moved value: `rect1`", "value moved here" under dbg!(rect1), "value borrowed here after move" under rect1.width, and the help "consider borrowing instead of transferring ownership" adding & to dbg!(&rect1).',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. Drop the ampersand: D-B-G of rect one, with no reference, and then read rect one dot width. Does it compile? <gap 4> {s1} No. dbg! took ownership of rect one, so it was moved, and reading its width afterwards is a borrow of a moved value. The compiler's help is exactly the fix from before: pass a reference instead.",
    why: 'Checks that dbg! takes ownership.',
    svg: () => hd('Your turn') + pz() + box(60, 90, 820, 170, 'a', { fo: 0.07 }) +
      rl(84, 130, 'let rect1 = Rectangle { width: 30, height: 50 };', { s: 18 }) + rl(84, 162, 'dbg!(rect1);', { s: 18 }) + rl(84, 194, 'println!("{}", rect1.width);', { s: 18 }) + t(84, 238, 'Does it compile?', { s: 22, w: 700 }) +
      frag(1, term(60, 285, 880, ['error[E0382]: borrow of moved value: `rect1`', '15 |     dbg!(rect1);', '   |     ----------- value moved here', '16 |     println!("{}", rect1.width);', '   |                    ^^^^^^^^^^^ value borrowed here after move', 'help: consider borrowing instead of transferring ownership', '15 |     dbg!(&rect1);', '   |          +'], { s: 14, title: 'cargo build · trimmed' }) + cross(910, 315, 'r', 34)) });

  /* ============ S3 · Methods ============ */
  const M1 = ['impl Rectangle {', '    fn area(&self) -> u32 {', '        self.width * self.height', '    }', '}', '', 'fn main() {', '    let rect1 = Rectangle { width: 30, height: 50 };', '    println!(', AREA_MSG, '        rect1.area()', '    );', '}'];
  add({ s: 3, ti: 'A method', b: '3',
    tech: 'Left: a Rust panel with impl Rectangle { fn area(&self) -> u32 { self.width * self.height } } and main calling rect1.area(). Step 1: impl Rectangle lit lilac, right "an impl block: everything in it belongs to Rectangle". Step 2: &self lit lilac, right "first parameter: the instance it\'s called on". Step 3: rect1.area() lit green, right "method syntax: value, dot, method name"; below, output 1500.',
    mo: ['area, moved inside an impl block.', 'impl Rectangle.', 'The self parameter.', 'Calling it.'],
    vo: "The area function only works on rectangles, so make that official: turn it into a method. {s1} Methods live in an impl block, short for implementation. Everything inside impl Rectangle belongs to the Rectangle type. {s2} A method's first parameter is always self, the instance it's called on. Here it's ampersand self, so the method borrows the rectangle. {s3} To call it, write the value, a dot, and the method's name: rect one dot area. Same answer, fifteen hundred.",
    why: 'The first method, piece by piece.',
    svg: () => {
      const x = 30, y = 72, s = 15;
      return hd('A method') + rcode(x, y, 560, M1, { s }) +
        frag(1, markIn(x, y, s, 0, M1[0], 'impl Rectangle', 'v') + t(620, 110, 'an impl block: everything in it', { s: 18, c: 'v', w: 600 }) + t(620, 134, 'belongs to Rectangle', { s: 18, c: 'v', w: 600 })) +
        frag(2, markIn(x, y, s, 1, M1[1], '&self', 'v') + t(620, 200, 'first parameter: the instance', { s: 18, c: 'v', w: 600 }) + t(620, 224, "it's called on", { s: 18, c: 'v', w: 600 })) +
        frag(3, markIn(x, y, s, 10, M1[10], 'rect1.area()', 'g') + t(620, 290, 'method syntax: value . method', { s: 18, c: 'g', w: 600 }) +
          term(620, 330, 350, ['$ cargo run', 'The area of the rectangle is', '1500 square pixels.'], { s: 13, title: 'output (wrapped)' }));
    } });

  add({ s: 3, ti: 'What &self means', b: '3',
    tech: 'Top: "&self" = "self: &Self" in large mono, with "Self: the type the impl block is for, here Rectangle" below. Step 1: three receiver cards: &self (blue, "reads: borrows the instance"), &mut self (gold, "changes: borrows it mutably"), self (rose, "consumes: takes ownership; rare, for turning a value into something else").',
    mo: ['Short for self: &Self.', 'Three receivers.'],
    vo: "Ampersand self is shorthand. In full, it's a parameter named self of type reference to Self, with a capital S. Inside an impl block, capital Self means the type the block is for: here, Rectangle. {s1} There are three common forms. Ampersand self borrows the instance to read it, which is what most methods need. Ampersand mut self borrows it mutably, to change it. And plain self takes ownership. That's rare: it's for methods that turn the value into something else, so the caller can't use the original afterwards.",
    why: 'Names the receiver forms the next pause needs.',
    svg: () => {
      const R = [['&self', 'b', 'reads', 'borrows the instance'], ['&mut self', 'a', 'changes', 'borrows it mutably'], ['self', 'r', 'consumes', 'takes ownership; rare']];
      return hd('What &self means') + rl(140, 140, '&self', { s: 34 }) + t(290, 140, '=', { s: 34, c: 'd', a: 'middle' }) + rl(340, 140, 'self: &Self', { s: 34 }) +
        t(140, 195, 'Self: the type the impl block is for, here Rectangle', { s: 19, c: 'c', w: 600 }) +
        frag(1, R.map(([k, c, v, d], i) => R_(60 + i * 300, 260, 280, 160, c, 0.07, { rx: 10, sw: 1.6 }) + rl(80 + i * 300, 304, k, { s: 24 }) + t(80 + i * 300, 354, v, { s: 22, c, w: 700 }) + t(80 + i * 300, 390, d, { s: 16, c: 'd' })).join(''));
    } });

  const DW = ['impl Rectangle {', '    fn double_width(???) {', '        self.width *= 2;', '    }', '}'];
  add({ s: 3, ti: 'Pause: which receiver?', b: '3',
    tech: 'Gold question card: impl Rectangle { fn double_width(???) { self.width *= 2; } }, "Which receiver goes where the ??? is?" Ring top right. Step 1: &mut self in green replaces the question marks; a small terminal shows the real E0594 with &self: "cannot assign to `self.width`, which is behind a `&` reference" and "`self` is a `&` reference, so it cannot be written to". Step 2: a dim line "and the caller needs let mut rect1, or: cannot borrow `rect1` as mutable".',
    mo: ['The question; the ring counts down.', 'The answer.', 'The caller too.'],
    vo: "Your turn. This method doubles the rectangle's width. Which receiver should replace the question marks: ampersand self, ampersand mut self, or self? <gap 4> {s1} Ampersand mut self. It changes a field, so it needs a mutable borrow. With plain ampersand self the compiler refuses: self is a shared reference, so it can't be written to. Plain self would compile, but it would take the rectangle away from the caller just to change one number. {s2} And the caller's variable has to be mutable too. Call it on a rect one declared without mut, and the compiler says it cannot borrow rect one as mutable.",
    why: 'Checks the receiver forms.',
    svg: () => {
      const x = 84, y = 96, s = 18;
      const Y = i => y + 30 + i * 28;
      return hd('Your turn') + pz() + box(60, 90, 820, 200, 'a', { fo: 0.07 }) + DW.map((l, i) => i === 1 ? '' : rl(x, Y(i), l, { s })).join('') +
        fragOut(1, rl(x, Y(1), DW[1], { s })) + t(84, 272, 'Which receiver goes in place of ???', { s: 21, w: 700 }) +
        frag(1, rl(x, Y(1), '    fn double_width(&mut self) {', { s }) + R_(x + 20 * s * MW - 3, Y(1) - s * 0.95, 9 * s * MW + 6, s * 1.3, 'g', 0.2, { rx: 4, sw: 1.6 }) +
          term(60, 310, 880, ['error[E0594]: cannot assign to `self.width`, which is behind a `&` reference', '  |         ^^^^^^^^^^^^^^^ `self` is a `&` reference, so it cannot be written to'], { s: 14, title: 'with &self · trimmed' })) +
        frag(2, t(60, 450, '{d|and the caller needs }{a|let mut rect1}{d|, or: cannot borrow `rect1` as mutable}', { s: 18, m: 1 }));
    } });

  add({ s: 3, ti: 'Why methods', b: '3',
    tech: 'Left: dim free functions, fn area(rectangle: &Rectangle) and fn can_hold(a: &Rectangle, b: &Rectangle), the repeated &Rectangle lit gold. Step 1: right, impl Rectangle { fn area(&self) …; fn can_hold(&self, other: &Rectangle) … } lit lilac. Step 2: two green notes: "no type to repeat in every signature" and "one place to look for what a Rectangle can do".',
    mo: ['Free functions repeat the type.', 'One impl block.', 'The two gains.'],
    vo: "Why bother with methods, when functions worked? {s1} Partly it's less typing: inside the impl block, self already has a type, so you don't repeat Rectangle in every signature. {s2} But mostly it's organisation. Everything a Rectangle can do sits in one impl block, so someone using the type knows where to look, instead of hunting through the code for functions that happen to take one.",
    why: 'The point of methods, beyond syntax.',
    svg: () => {
      const A = ['fn area(rectangle: &Rectangle) -> u32', 'fn can_hold(a: &Rectangle, b: &Rectangle)', '    -> bool'];
      const B = ['impl Rectangle {', '    fn area(&self) -> u32', '    fn can_hold(&self, other: &Rectangle)', '        -> bool', '}'];
      return hd('Why methods') + rcode(30, 90, 450, A, { s: 15 }) + markIn(30, 90, 15, 0, A[0], '&Rectangle', 'a') + markIn(30, 90, 15, 1, A[1], '&Rectangle', 'a') + markIn(30, 90, 15, 1, A[1], 'b: &Rectangle', 'a') +
        t(30, 225, 'functions, each naming the type again', { s: 16, c: 'd' }) +
        frag(1, rcode(520, 90, 450, B, { s: 15 }) + markIn(520, 90, 15, 0, B[0], 'impl Rectangle', 'v') + t(520, 270, 'one impl block', { s: 16, c: 'v' })) +
        frag(2, t(500, 360, 'no type to repeat in every signature', { a: 'middle', s: 20, c: 'g', w: 600 }) + t(500, 400, 'one place to look for what a Rectangle can do', { a: 'middle', s: 20, c: 'g', w: 600 }));
    } });

  const WF = ['impl Rectangle {', '    fn width(&self) -> bool {', '        self.width > 0', '    }', '}', '', 'fn main() {', '    let rect1 = Rectangle { width: 30, height: 50 };', '    if rect1.width() {', '        println!("The rectangle has a nonzero width; it is {}", rect1.width);', '    }', '}'];
  add({ s: 3, ti: 'A method named like a field', b: '3',
    tech: 'Top: a Rust panel with impl Rectangle { fn width(&self) -> bool { self.width > 0 } } and main using rect1.width() in an if and rect1.width in the println. Step 1: rect1.width() lit lilac, "parentheses: the method"; rect1.width lit teal, "no parentheses: the field"; terminal "The rectangle has a nonzero width; it is 30". Step 2: caption "getters: a method that returns a field, so the field can stay private".',
    mo: ['A method called width.', 'Parentheses decide.', 'Getters.'],
    vo: "A method can even share a name with a field. Here, width is a method that says whether the width is greater than zero. {s1} Rust tells them apart by the parentheses. rect one dot width, with parentheses, calls the method. Without them, it's the field, thirty. {s2} Often a method with a field's name simply returns that field. That's called a getter, and it's useful because a field can be kept private while the method stays public, so other code can read the value but not change it.",
    why: 'Methods and fields share a namespace only in appearance.',
    svg: () => {
      const x = 30, y = 72, s = 14;
      return hd('A method named like a field') + rcode(x, y, 700, WF, { s }) +
        frag(1, markIn(x, y, s, 8, WF[8], 'rect1.width()', 'v') + markIn(x, y, s, 9, WF[9], 'rect1.width', 'c') +
          t(750, 248, 'width(): the method', { s: 17, c: 'v', w: 600, m: 1 }) + t(750, 278, 'width: the field', { s: 17, c: 'c', w: 600, m: 1 }) +
          term(30, 380, 700, ['$ cargo run', 'The rectangle has a nonzero width; it is 30'], { s: 14 })) +
        frag(2, t(500, 520, 'getters: a method that returns a field, so the field itself can stay private', { a: 'middle', s: 18, c: 'g', w: 600 }));
    } });

  add({ s: 3, ti: 'No -> operator', b: '3',
    tech: 'Top: dim, "C and C++": obj.f() on a value, ptr->f() through a pointer. Step 1: Rust: p1.distance(&p2); and (&p1).distance(&p2); with "the same call" between them, the added & lit gold. Step 2: green caption "Rust adds &, &mut or * to match the method\'s receiver".',
    mo: ['Two operators elsewhere.', 'One in Rust.', 'Automatic referencing.'],
    vo: "In C and C plus plus, calling a method needs two different operators: a dot on a value, and an arrow on a pointer, which dereferences it first. {s1} Rust has no arrow. When you write p one dot distance, Rust adds the ampersand for you, so the call means the same as the version with ampersand p one in parentheses. {s2} It's called automatic referencing and dereferencing. Because a method's receiver says whether it reads, changes or takes the value, Rust can add ampersand, ampersand mut, or a dereference, to make the call fit.",
    why: 'Why rect1.area() works on a value even though area wants &self.',
    svg: () => hd('No -> operator') + t(60, 110, 'C and C++', { s: 17, c: 'd', w: 600 }) +
      t(60, 150, 'obj.f()      // on a value', { s: 19, m: 1, c: 'd' }) + t(60, 182, 'ptr->f()     // through a pointer', { s: 19, m: 1, c: 'd' }) +
      frag(1, t(60, 260, 'Rust', { s: 17, c: RU, w: 600 }) + rl(60, 305, 'p1.distance(&p2);', { s: 24 }) + t(340, 305, 'is the same call as', { s: 18, c: 'd' }) + rl(540, 305, '(&p1).distance(&p2);', { s: 24 }) +
        R_(540 + 1 * 24 * MW - 3, 285, 1 * 24 * MW + 6, 28, 'a', 0.22, { rx: 4, sw: 1.6 })) +
      frag(2, box(60, 380, 880, 70, 'g', { fo: 0.08, l: "Rust adds &, &mut or * to match the method's receiver", ls: 20, lc: 'g' })) });

  const CH = ['impl Rectangle {', '    fn can_hold(&self, other: &Rectangle) -> bool {', '        self.width > other.width && self.height > other.height', '    }', '}', '', 'let rect1 = Rectangle { width: 30, height: 50 };', 'let rect2 = Rectangle { width: 10, height: 40 };', 'let rect3 = Rectangle { width: 60, height: 45 };', 'println!("Can rect1 hold rect2? {}", rect1.can_hold(&rect2));', 'println!("Can rect1 hold rect3? {}", rect1.can_hold(&rect3));'];
  add({ s: 3, ti: 'More parameters', b: '3',
    tech: 'Left: a Rust panel with can_hold(&self, other: &Rectangle) -> bool comparing widths and heights with >, and three rectangles. Right: the three drawn to scale from one corner: rect1 30×50 teal, rect2 10×40 gold inside it, rect3 60×45 rose sticking out. Step 1: other: &Rectangle lit blue, "more parameters follow self". Step 2: a terminal: "Can rect1 hold rect2? true", "Can rect1 hold rect3? false".',
    mo: ['can_hold and three rectangles.', 'A second parameter.', 'The answers.'],
    vo: "Methods can take more parameters after self. can hold asks whether another rectangle fits completely inside this one: it must be narrower and shorter. Here are three. Rect two is small; rect three is wider than rect one. {s1} The second parameter is just a normal parameter, other, a reference to a Rectangle. Borrowing it means main keeps rect two and rect three. {s2} Rect one can hold rect two: true. It can't hold rect three: false.",
    why: 'Methods with extra parameters, with real output.',
    svg: () => {
      const x = 30, y = 72, s = 12.5, ox = 730, oy = 90, k = 3;
      return hd('More parameters') + rcode(x, y, 640, CH, { s }) +
        R_(ox, oy, 30 * k, 50 * k, 'c', 0.06, { rx: 2, sw: 2 }) + R_(ox, oy, 10 * k, 40 * k, 'a', 0.12, { rx: 2, sw: 2 }) + R_(ox, oy, 60 * k, 45 * k, 'r', 0.04, { rx: 2, sw: 2, dash: 1 }) +
        t(ox, oy + 180, 'rect1 30 × 50', { s: 14, c: 'c', m: 1 }) + t(ox, oy + 202, 'rect2 10 × 40', { s: 14, c: 'a', m: 1 }) + t(ox, oy + 224, 'rect3 60 × 45', { s: 14, c: 'r', m: 1 }) +
        frag(1, markIn(x, y, s, 1, CH[1], 'other: &Rectangle', 'b') + t(x, 330, 'more parameters follow self', { s: 18, c: 'b', w: 600 })) +
        frag(2, term(30, 360, 640, ['$ cargo run', 'Can rect1 hold rect2? true', 'Can rect1 hold rect3? false'], { s: 15 }) + check(700, 438, 'g', 22) + cross(700, 470, 'r', 22));
    } });

  add({ s: 3, ti: 'Pause: can a rectangle hold itself?', b: '3',
    tech: 'Gold question card: rect1.can_hold(&rect1), "true or false?" Ring top right. Step 1: a terminal: "Can rect1 hold rect1? false"; the > in self.width > other.width lit gold; note ">: strictly bigger · use >= if touching edges should count".',
    mo: ['The question; the ring counts down.', 'The answer, and why.'],
    vo: "One more. Ask rect one whether it can hold itself. True or false? <gap 4> {s1} False. The comparisons are strictly greater than, so a rectangle never holds one of the same size, itself included. Whether that's right depends on what can hold should mean. If touching the edges should count, use greater than or equal instead. The code makes that choice silently, so it's worth making on purpose.",
    why: 'A close reading of the condition.',
    svg: () => {
      const L = ['self.width > other.width && self.height > other.height'];
      return hd('Your turn') + pz() + box(60, 90, 820, 140, 'a', { fo: 0.07 }) + rl(84, 140, 'rect1.can_hold(&rect1)', { s: 24 }) + t(84, 200, 'true or false?', { s: 22, w: 700 }) +
        frag(1, term(60, 255, 600, ['$ cargo run', 'Can rect1 hold rect1? false'], { s: 15 }) + cross(690, 300, 'r', 28) +
          rcode(60, 360, 640, L, { s: 16 }) + mark(60, 360, 16, 0, 11, 12, 'a') + mark(60, 360, 16, 0, 40, 41, 'a') +
          t(60, 455, '{a|>} : strictly bigger · use {a|>=} if touching edges should count', { s: 18, c: 'd' }));
    } });

  /* ============ S4 · Associated functions ============ */
  const SQ = ['impl Rectangle {', '    fn square(size: u32) -> Self {', '        Self {', '            width: size,', '            height: size,', '        }', '    }', '}', '', 'let sq = Rectangle::square(3);', 'println!("{sq:?}");'];
  add({ s: 4, ti: 'Associated functions', b: '4',
    tech: 'Left: a Rust panel with fn square(size: u32) -> Self { Self { width: size, height: size } } and let sq = Rectangle::square(3); the parameter list lit gold, "no self: not a method". Step 1: the two Self lit teal, "Self: Rectangle". Step 2: Rectangle::square(3) lit green; a terminal "Rectangle { width: 3, height: 3 }". Step 3: two dim notes: "String::from is one too" and "new: a common name for these, not a keyword".',
    mo: ['A function with no self.', 'Self, the type.', 'Called on the type.', 'Familiar examples.'],
    vo: "Every function in an impl block is called an associated function, because it's associated with the type. And it doesn't have to take self at all. Without self, it's not a method: there's no instance to work on. {s1} square takes a size, and returns Self, which here means Rectangle, with both sides set to that size. {s2} You call it on the type, with two colons: Rectangle colon colon square of three gives a three by three rectangle. {s3} You've met these already: String colon colon from is one. Functions that build a new value are often called new, but that's only a convention. new isn't a keyword.",
    why: 'Functions on the type, not on a value.',
    svg: () => {
      const x = 30, y = 72, s = 15;
      return hd('Associated functions') + rcode(x, y, 480, SQ, { s }) + markIn(x, y, s, 1, SQ[1], '(size: u32)', 'a') + t(550, 112, 'no self: not a method', { s: 18, c: 'a', w: 600 }) +
        frag(1, markIn(x, y, s, 1, SQ[1], 'Self', 'c') + markIn(x, y, s, 2, SQ[2], 'Self', 'c') + t(550, 160, 'Self: here, Rectangle', { s: 18, c: 'c', w: 600 })) +
        frag(2, markIn(x, y, s, 9, SQ[9], 'Rectangle::square(3)', 'g') + term(550, 200, 420, ['$ cargo run', 'Rectangle { width: 3, height: 3 }'], { s: 14 })) +
        frag(3, rl(550, 340, 'String::from("hello")', { s: 17 }) + t(550, 368, 'an associated function too', { s: 16, c: 'd' }) + t(550, 420, '{v|new}: a common name, not a keyword', { s: 17, c: 'd', m: 1 }));
    } });

  add({ s: 4, ti: ':: versus .', b: '4',
    tech: 'Two columns. Left, gold: Rectangle::square(3): "a type, then ::, then an associated function". Right, lilac: rect1.area(): "a value, then a dot, then a method". Step 1: a dim note below: ":: is also how you reach into a module, as in std::fmt".',
    mo: ['Two ways to call.', 'Where else :: appears.'],
    vo: "So there are two ways to call something in an impl block. A type, two colons, and an associated function: Rectangle colon colon square. Or a value, a dot, and a method: rect one dot area. {s1} The two colons aren't special to impl blocks, either. They're the same path separator that reaches into modules, like standard colon colon f-m-t.",
    why: 'Fixes the call syntax side by side.',
    svg: () => hd(':: versus .') +
      R_(60, 110, 420, 200, 'a', 0.06, { rx: 12, sw: 1.6 }) + rl(90, 180, 'Rectangle::square(3)', { s: 26 }) + t(90, 240, 'a type, then ::', { s: 19, c: 'a', w: 600 }) + t(90, 270, 'then an associated function', { s: 19, c: 'a', w: 600 }) +
      R_(520, 110, 420, 200, 'v', 0.06, { rx: 12, sw: 1.6 }) + rl(550, 180, 'rect1.area()', { s: 26 }) + t(550, 240, 'a value, then a dot', { s: 19, c: 'v', w: 600 }) + t(550, 270, 'then a method', { s: 19, c: 'v', w: 600 }) +
      frag(1, t(500, 390, ':: also reaches into modules, as in std::fmt', { a: 'middle', s: 19, c: 'd', m: 1 })) });

  add({ s: 4, ti: 'Several impl blocks', b: '4',
    tech: 'A Rust panel with two impl Rectangle blocks, one holding area and one holding can_hold, both lit lilac on the impl line. Step 1: green caption "legal, and the same as one block". Step 2: dim caption "no reason to split here; with traits and generics there often is".',
    mo: ['Two impl blocks.', 'Allowed.', 'When it helps.'],
    vo: "One last detail. A type can have more than one impl block. Here area is in one, and can hold is in another. {s1} That's legal, and it means exactly the same as putting both in a single block. {s2} There's no reason to split them here. The pattern earns its keep later, once traits and generic types come into the picture.",
    why: 'Completes the rules for impl blocks.',
    svg: () => {
      const L = ['impl Rectangle {', '    fn area(&self) -> u32 {', '        self.width * self.height', '    }', '}', '', 'impl Rectangle {', '    fn can_hold(&self, other: &Rectangle) -> bool {', '        self.width > other.width && self.height > other.height', '    }', '}'];
      const x = 60, y = 80, s = 15;
      return hd('Several impl blocks') + rcode(x, y, 640, L, { s }) + markIn(x, y, s, 0, L[0], 'impl Rectangle', 'v') + markIn(x, y, s, 6, L[6], 'impl Rectangle', 'v') +
        frag(1, t(60, 440, 'legal, and the same as one block', { s: 20, c: 'g', w: 600 })) +
        frag(2, t(60, 480, 'no reason to split here; with traits and generics there often is', { s: 18, c: 'd' }));
    } });

  /* ============ S5 · Outro ============ */
  const FIN = ['#[derive(Debug)]', 'struct Rectangle {', '    width: u32,', '    height: u32,', '}', '', 'impl Rectangle {', '    fn area(&self) -> u32 {', '        self.width * self.height', '    }', '', '    fn can_hold(&self, other: &Rectangle) -> bool {', '        self.width > other.width && self.height > other.height', '    }', '', '    fn square(size: u32) -> Self {', '        Self { width: size, height: size }', '    }', '}', '', 'fn main() {', '    let rect1 = Rectangle { width: 30, height: 50 };', '    let sq = Rectangle::square(3);', '    println!("{}", rect1.area());', '    println!("{}", rect1.can_hold(&sq));', '    println!("{sq:?}");', '}'];
  add({ s: 5, ti: 'The finished program', b: '5',
    tech: 'Left: the whole program in one panel (size 11): #[derive(Debug)], struct Rectangle, one impl with area, can_hold and square, and a main using all three. Right: labels at the matching heights (derive: printable · impl: what it can do · main: using it). Step 1: a terminal: 1500, true, Rectangle { width: 3, height: 3 }.',
    mo: ['Everything together.', 'It runs.'],
    vo: "Here's where we ended up. One struct that gives the two numbers a name. One derive line, so it can be printed while debugging. One impl block, with two methods and an associated function. And a main that just uses them. {s1} It prints fifteen hundred, true, because the three by three square fits inside, and the square itself, in Debug format.",
    why: 'The whole result in one view.',
    svg: () => {
      const x = 30, y = 30, s = 11.5;
      return rcode(x, y, 520, FIN, { s }) +
        t(600, rY(y, s, 0) + 5, 'printable', { s: 17, c: 'g', w: 600 }) + t(600, rY(y, s, 2.5) + 5, 'data, with names', { s: 17, c: 'c', w: 600 }) +
        t(600, rY(y, s, 12) + 5, 'what it can do', { s: 17, c: 'v', w: 600 }) + t(600, rY(y, s, 23) + 5, 'using it', { s: 17, c: 'a', w: 600 }) +
        frag(1, term(600, 280, 370, ['$ cargo run', '1500', 'true', 'Rectangle { width: 3, height: 3 }'], { s: 14 }));
    } });

  add({ s: 5, ti: 'Recap', b: '5',
    tech: 'A recap list, keyword then mono: struct (Rectangle { width, height }: one value, named parts) · print (#[derive(Debug)], {:?}, {:#?}, dbg!) · methods (impl, &self, &mut self, self; rect1.area()) · associated (no self; Rectangle::square(3)). Step 1: green line "data with names, and the behaviour that goes with it".',
    mo: ['Recap.', 'The takeaway.'],
    vo: "To recap. A struct turns loose values into one value with named parts. To print it while debugging, derive Debug, and use colon question mark, or the D-B-G macro, which hands the value back. Methods go in an impl block and take self: by reference to read, by mutable reference to change, or by value to consume. And functions without self are associated functions, called on the type with two colons. {s1} Data with names, and the behaviour that goes with it, all in one place.",
    why: 'Closes on the four ideas.',
    svg: () => {
      const R = [['struct', 'Rectangle { width, height }', 'b'], ['print', '#[derive(Debug)]  {:?}  {:#?}  dbg!', 'a'], ['methods', 'impl  &self  &mut self  self', 'v'], ['associated', 'Rectangle::square(3)', 'g']];
      return hd('Recap') + R.map(([k, v, c], i) => t(80, 130 + i * 62, k, { s: 22, c, w: 700 }) + rl(260, 130 + i * 62, v, { s: 19 })).join('') +
        frag(1, box(60, 400, 880, 70, 'g', { fo: 0.08, l: 'data with names, and the behaviour that goes with it', ls: 20, lc: 'g' }));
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
