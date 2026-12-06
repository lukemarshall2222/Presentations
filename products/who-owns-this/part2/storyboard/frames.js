/* Storyboard data for "Borrow, Don't Take": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md, Part 2)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   The video stands alone: it never mentions a book, chapter, listing or figure. Every code sample was compiled with rustc 1.98.1. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, check, cross, ring, R_, C_, PA, cells, col, MW } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'References', fam: 'pe' },
    { id: 'S2', name: 'Mutable references', fam: 'em' },
    { id: 'S3', name: 'Readers and writers', fam: 'ac' },
    { id: 'S4', name: 'Dangling references', fam: 'ge' },
    { id: 'S5', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const RU = '#f0845a'; // Rust orange: code panels, lifetimes
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';

  // Rust, coloured token by token: keywords and & lilac, types teal, literals gold, macros blue, comments dim, lifetimes orange
  const RKW = new Set(['fn', 'pub', 'let', 'mut', 'if', 'else', 'return', 'struct', 'enum', 'match', 'impl', 'use', 'mod', 'true', 'false', 'while', 'loop', 'for', 'in', 'self', 'Self', 'as', 'const', 'static', 'move', 'ref', 'dyn', 'where', 'type', 'crate']);
  const RTOK = /(\/\/.*$)|('(?:[^'\\]|\\.)')|('[a-z_]\w*)|("(?:[^"\\]|\\.)*")|(#\[[^\]]*\])|([A-Za-z_]\w*!?)|(\d+\w*)|(&)|(\s+)|(.)/g;
  function rl(x, y, src, o = {}) {
    let out = '', m; RTOK.lastIndex = 0; const S = String(src);
    while ((m = RTOK.exec(S)) && m[0] !== '') {
      const [tok, com, chr, lt, str, attr, id, num, amp] = m; let c = null;
      if (com) c = 'd'; else if (chr || str || num) c = 'a'; else if (lt) c = RU; else if (attr) c = 'd'; else if (amp) c = 'v';
      else if (id) { if (RKW.has(id)) c = 'v'; else if (/!$/.test(id)) c = 'b'; else if (/^([ui](8|16|32|64|128|size)|f32|f64|bool|char|str|[A-Z]\w*)$/.test(id)) c = 'c'; }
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
  const rY = (py, s, k) => py + 16 + k * s * 1.45 + s * 1.45 / 2;
  const mark = (px, py, s, k, i0, i1, c, fo = 0.22) => { const lh = s * 1.45; return R_(px + 16 + i0 * s * MW - 3, py + 16 + k * lh + 1, (i1 - i0) * s * MW + 6, lh - 2, c, fo, { rx: 4, sw: 1.6 }); };
  const markIn = (px, py, s, k, srcLine, part, c) => { const i0 = srcLine.indexOf(part); return mark(px, py, s, k, i0, i0 + [...part].length, c); };
  const markL = (px, py, s, k, srcLine, c) => mark(px, py, s, k, srcLine.length - srcLine.trimStart().length, srcLine.length, c);
  // a terminal: lines in mono; a leading "$ " is dimmed; t()'s {c|…} colour markup works inside lines
  const term = (x, y, w, lines, o = {}) => {
    const s = o.s || 17, lh = s * 1.55, h = o.h || 40 + lines.length * lh;
    return R_(x, y, w, h, 's', 0.04, { rx: 10, sw: 1.6 }) + R_(x, y, w, 26, 's', 0.1, { rx: 10, sw: 0 }) + [0, 1, 2].map(i => C_(x + 16 + i * 14, y + 13, 4.5, 'd', 0.6, { sw: 0 })).join('') +
      t(x + 64, y + 18, o.title || 'terminal', { s: 12, c: 'd', m: 1 }) +
      lines.map((l, i) => t(x + 16, y + 36 + i * lh + s * 0.75, l.startsWith('$ ') ? '{d|$ }' + l.slice(2) : l, { s, m: 1, c: 'i', w: 500 })).join('');
  };
  const termH = (n, s = 17) => 40 + n * s * 1.55;

  // memory diagrams. A stack entry: a name, then [label, value] rows. The heap: a row of byte cells with their indices.
  const SW = 200, RH = 34;
  const stk = (x, y, name, rows, o = {}) => {
    const c = o.c || 'a', h = 34 + rows.length * RH;
    let s = R_(x, y, SW, h, c, 0.06, { rx: 8, sw: 1.8 }) + t(x + 12, y + 23, name, { s: 18, m: 1, c, w: 700 }) + line(x, y + 34, x + SW, y + 34, c, { sw: 1.2 });
    rows.forEach(([k, v], i) => { const yy = y + 34 + i * RH; s += (i ? line(x + 8, yy, x + SW - 8, yy, 'k', { sw: 1 }) : '') + t(x + 14, yy + 23, k, { s: 16, m: 1, c: 'd' }) + (v === '•' ? C_(x + SW - 24, yy + 17, 5, 'b', 1, { sw: 0 }) : t(x + SW - 16, yy + 23, v, { s: 17, m: 1, a: 'end', w: 600 })); });
    return o.dim ? `<g opacity="0.33">${s}</g>` : s;
  };
  const stkH = n => 34 + n * RH;
  const ptrY = (y, k = 0) => y + 34 + k * RH + 17; // centre of row k (the ptr row is 0)
  const CW = 40, CG = 4;
  const heap = (x, y, chars, o = {}) => {
    const s = chars.map((ch, i) => t(x + i * (CW + CG) + CW / 2, y - 8, String(i), { a: 'middle', s: 12, c: 'd', m: 1 })).join('') +
      cells(x, y, chars, { w: CW, h: 40, gap: CG, c: o.c || 'b', s: 19 });
    return o.dim ? `<g opacity="0.33">${s}</g>` : s;
  };
  const heapW = n => n * (CW + CG) - CG;
  const ptr = (x, y, hx, hy, o = {}) => arr(x + SW - 24, ptrY(y), hx - 2, hy + 20, o.c || 'b', { sw: 2.2, op: o.op });
  const lbl = (x, y, s, c = 'd') => t(x, y, s, { s: 14, c, w: 700 });

  // a reference on the stack (one ptr row) pointing at a String's three parts, which point at the heap
  const refPic = (x, y, o = {}) => {
    const rx = x, sx = x + 270, hx = x + 560, sy = y - 10;
    return lbl(rx, y - 14, 'stack', 'a') + stk(rx, y, o.r || 's', [['ptr', '•']], { c: 'v' }) + stk(sx, sy, o.s || 's1', [['ptr', '•'], ['len', '5'], ['capacity', '5']]) +
      arr(rx + SW - 24, ptrY(y), sx - 2, ptrY(y), 'v', { sw: 2.2 }) + lbl(hx, sy - 14, 'heap', 'b') + heap(hx, sy + 30, ['h', 'e', 'l', 'l', 'o']) + ptr(sx, sy, hx, sy + 30);
  };

  /* ============ S0 · Cold open ============ */
  const TUP = ['fn calculate_length(s: String) -> (String, usize) {', '    let length = s.len();', '    (s, length)', '}'];
  add({ s: 0, ti: 'Must you hand it back?', b: '1',
    tech: 'Header "must you hand it back every time?". Top: the tuple version of calculate_length, with (String, usize) and (s, length) lit rose. Step 1: below, the borrowed version: fn calculate_length(s: &String) -> usize { s.len() }, the & lit lilac; call calculate_length(&s1); green note "main keeps its String". Step 2: the tuple panel dims.',
    mo: ['The tuple version.', 'The borrowed version.', 'One answer, nothing handed back.'],
    vo: "Here's a function that only wants to know how long a String is. Under Rust's ownership rules, passing the String in moves it, so the function has to hand it back along with its answer, in a tuple. Every function that looks at a value would need the same ceremony. {s1} There's a better way. Put an ampersand in front of the type, and in front of the argument when you call it, and the function can look at the String without taking it. {s2} main keeps its String, and the function returns just the length.",
    why: 'Starts from the problem the last idea left open.',
    svg: () => {
      const B = ['fn calculate_length(s: &String) -> usize {', '    s.len()', '}'];
      return t(40, 50, 'must you hand it back every time?', { s: 24, w: 800 }) +
        fragOut(2, rcode(40, 80, 640, TUP, { s: 17 }) + markIn(40, 80, 17, 0, TUP[0], '(String, usize)', 'r') + markIn(40, 80, 17, 2, TUP[2], '(s, length)', 'r')) +
        frag(2, `<g opacity="0.3">${rcode(40, 80, 640, TUP, { s: 17 })}</g>`) +
        frag(1, rcode(40, 270, 640, B, { s: 17 }) + markIn(40, 270, 17, 0, B[0], '&', 'v') +
          rl(60, 420, 'let len = calculate_length(&s1);', { s: 19 }) + t(720, 330, 'borrowed:', { s: 18, c: 'v', w: 700 }) + t(720, 358, 'no tuple, no hand-back', { s: 17 })) +
        frag(2, t(720, 426, 'main keeps its String', { s: 20, c: 'g', w: 700 }));
    } });

  add({ s: 0, ti: "Title: Borrow, Don't Take", b: '2',
    tech: 'Title "Borrow, Don\'t Take", subtitle "references in Rust, and the rules that keep them safe". Step 1: five numbered stops: references · read-only by default · &mut · readers or a writer · dangling.',
    mo: ["Borrow, Don't Take.", 'Five stops.'],
    vo: "That ampersand makes a reference, and this is all about references. {s1} First, what a reference is, and why using one is called borrowing. Then the fact that references are read-only by default. Then mutable references, which can change what they point to. Then the rule that limits them: many readers, or one writer. And last, why a reference in Rust can never point at memory that's already gone.",
    why: 'Title and road map.',
    svg: () => t(500, 190, "Borrow, Don't Take", { a: 'middle', s: 54, w: 800 }) + t(500, 236, 'references in Rust, and the rules that keep them safe', { a: 'middle', s: 20, c: 'd' }) +
      frag(1, ['references', 'read-only by default', '&mut', 'readers or a writer', 'dangling'].map((l, i) => {
        const x = 110 + i * 195, c = ['v', 'g', 'a', 'c', 'r'][i];
        return C_(x, 340, 26, c, 0.15, { sw: 2.5 }) + t(x, 349, String(i + 1), { a: 'middle', s: 22, c, w: 800 }) + t(x, 400, l, { a: 'middle', s: 16, w: 600, m: l === '&mut' ? 1 : 0 }) +
          (i < 4 ? arr(x + 32, 340, x + 163, 340, 'd', { sw: 1.8 }) : '');
      }).join('')) });

  /* ============ S1 · References ============ */
  const CL = ['fn main() {', '    let s1 = String::from("hello");', '    let len = calculate_length(&s1);', '    println!("The length of \'{s1}\' is {len}.");', '}', '', 'fn calculate_length(s: &String) -> usize {', '    s.len()', '}'];
  add({ s: 1, ti: 'A reference', b: '3',
    tech: 'Rust panel (size 15) with main and calculate_length(s: &String) -> usize; &s1 and &String lit lilac. Step 1: diagram below: lilac stack entry s with one ptr row → gold s1 (ptr, len 5, capacity 5) → blue heap h e l l o. Step 2: note "a reference: one address, 8 bytes" and output "The length of \'hello\' is 5."',
    mo: ['An ampersand.', 'A pointer to s1.', 'One address.'],
    vo: "Here's the full version. main makes s1, and passes ampersand s1 to calculate length, whose parameter has the type ampersand String: a reference to a String. {s1} A reference is like a pointer: an address you can follow to reach data that some other variable owns. Here, s points at s1, and s1 points at the heap. {s2} On a sixty-four bit machine, a reference to a String is just eight bytes, a single address. Unlike a raw pointer, though, a reference is guaranteed to point at a valid value for as long as it lives. The program prints: the length of hello is five.",
    why: 'What a reference is, drawn.',
    svg: () => hd('A reference') + rcode(40, 70, 620, CL, { s: 15 }) + markIn(40, 70, 15, 2, CL[2], '&s1', 'v') + markIn(40, 70, 15, 6, CL[6], '&String', 'v') +
      frag(1, refPic(60, 370)) +
      frag(2, t(700, 110, 'a reference:', { s: 18, c: 'v', w: 700 }) + t(700, 138, 'one address, 8 bytes', { s: 17 }) + t(700, 166, 'always points at a valid value', { s: 17 }) +
        term(700, 200, 270, ["The length of 'hello'", 'is 5.'], { title: 'output', s: 15 })) });

  add({ s: 1, ti: 'Borrowing', b: '4',
    tech: 'calculate_length alone, with comments: "s is a reference to a String" and, at the closing brace, "s goes out of scope, but it does not own what it refers to, so nothing is dropped". Step 1: green brace mark; dim heap block stays bright, label "still s1\'s". Step 2: a card "creating a reference = borrowing: use it, then give it back; you never owned it".',
    mo: ['A reference leaves scope.', 'Nothing is dropped.', 'Borrowing.'],
    vo: "What happens when s goes out of scope at the end of calculate length? {s1} Nothing. s doesn't own the String, so there's nothing to drop. The String still belongs to s1, and main can keep using it. And because the function never took ownership, it doesn't have to give anything back. {s2} Creating a reference is called borrowing. It's like borrowing something from a person: you can use it, and when you're done, you give it back. You never owned it.",
    why: 'Names the idea, and why no drop happens.',
    svg: () => {
      const L = ['fn calculate_length(s: &String) -> usize { // s: a reference to a String', '    s.len()', '} // s goes out of scope, but owns nothing: nothing is dropped'];
      return hd('Borrowing') + rcode(40, 80, 920, L, { s: 16 }) +
        frag(1, mark(40, 80, 16, 2, 0, 1, 'g') + refPic(60, 280) + t(620, 440, "still s1's: not freed", { s: 17, c: 'g', w: 700 })) +
        frag(2, box(60, 470, 880, 62, 'v', { fo: 0.08 }) + t(80, 508, 'creating a reference = {v|borrowing}: use it, give it back, never own it', { s: 20, w: 600 }));
    } });

  /* ============ S2 · Mutable references ============ */
  const CH = ['fn main() {', '    let s = String::from("hello");', '    change(&s);', '}', '', 'fn change(some_string: &String) {', '    some_string.push_str(", world");', '}'];
  add({ s: 2, ti: 'Try to change a borrowed value', b: '5',
    tech: 'Rust panel: main calls change(&s); change(some_string: &String) calls push_str. Step 1: terminal with the real rustc 1.98.1 error E0596 "cannot borrow `*some_string` as mutable, as it is behind a `&` reference", label "`some_string` is a `&` reference, so it cannot be borrowed as mutable". Step 2: the help line: fn change(some_string: &mut String) {, with "+++" under mut.',
    mo: ['Change through a reference?', 'Refused.', 'The hint.'],
    vo: "So what if a function tries to change something it borrowed? Here, change takes a reference to a String, and tries to push more text onto it. {s1} It doesn't compile. Error E0596: cannot borrow some string as mutable, because it's behind an ampersand reference. Just as variables are immutable by default, so are references. You can't change something you've only borrowed to look at. {s2} The compiler also says how to fix it: make it a mutable reference.",
    why: 'References are read-only by default.',
    svg: () => hd('Try to change a borrowed value') + rcode(40, 70, 520, CH, { s: 15 }) + markIn(40, 70, 15, 6, CH[6], 'push_str', 'r') +
      frag(1, term(40, 300, 920, [
        "{r|error[E0596]}: cannot borrow `*some_string` as mutable, as it is behind a `&` reference",
        "7 |     some_string.push_str(\", world\");",
        "  |     {r|^^^^^^^^^^^ `some_string` is a `&` reference, so it cannot be borrowed as mutable}"], { s: 14, title: 'cargo build' })) +
      frag(2, t(600, 110, 'help: consider changing this', { s: 16, c: 'g', w: 700 }) + t(600, 134, 'to be a mutable reference', { s: 16, c: 'g', w: 700 }) +
        rl(600, 172, 'fn change(some_string: &mut String)', { s: 14 }) + t(600 + 24 * 14 * MW, 194, '+++', { s: 14, m: 1, c: 'g' })) });

  const MU = ['fn main() {', '    let mut s = String::from("hello");', '    change(&mut s);', '    println!("{s}");', '}', '', 'fn change(some_string: &mut String) {', '    some_string.push_str(", world");', '}'];
  add({ s: 2, ti: 'A mutable reference', b: '6',
    tech: 'Rust panel with the fixed program: let mut s, change(&mut s), some_string: &mut String; the three muts lit gold, one per step. Step 2: output "hello, world". Diagram right: lilac some_string → s with a gold pen icon "may change it".',
    mo: ['Three changes.', 'mut on the variable.', 'mut on the reference.', 'It works.'],
    vo: "To allow it, three things change. {s1} s itself has to be mutable, so it's declared with let mut. {s2} The call passes ampersand mut s, a mutable reference, and the parameter's type is ampersand mut String. That makes it clear, at the call and in the signature, that this function will change the value it borrows. {s3} Now it compiles, and printing s afterwards gives hello, world.",
    why: 'The fix, with every mut visible.',
    svg: () => hd('A mutable reference') + rcode(40, 70, 560, MU, { s: 16 }) +
      frag(1, markIn(40, 70, 16, 1, MU[1], 'mut', 'a')) +
      frag(2, markIn(40, 70, 16, 2, MU[2], '&mut s', 'a') + markIn(40, 70, 16, 6, MU[6], '&mut String', 'a') +
        stk(660, 110, 'some_string', [['ptr', '•']], { c: 'v' }) + stk(660, 250, 's', [['ptr', '•'], ['len', '5'], ['capacity', '5']]) +
        arr(660 + SW - 24, ptrY(110), 760, 248, 'v', { sw: 2.2 }) + t(870, 200, 'may change it', { s: 16, c: 'a', w: 700 })) +
      frag(3, term(40, 400, 560, ['hello, world'], { title: 'output' }) + check(940, 440, 'g', 40)) });

  /* ============ S3 · Readers and writers ============ */
  const TM = ['let mut s = String::from("hello");', '', 'let r1 = &mut s;', 'let r2 = &mut s;', '', 'println!("{r1}, {r2}");'];
  add({ s: 3, ti: 'One writer at a time', b: '7',
    tech: 'Rust panel: two &mut s borrows, r1 and r2, both printed. Step 1: terminal with the real error E0499 "cannot borrow `s` as mutable more than once at a time": "first mutable borrow occurs here", "second mutable borrow occurs here", "first borrow later used here".',
    mo: ['Two mutable references.', 'Refused.'],
    vo: "Mutable references come with one big restriction. If you have a mutable reference to a value, you can't have any other reference to it at the same time. Here, r1 and r2 are both mutable references to s, and both are used. {s1} Error E0499: cannot borrow s as mutable more than once at a time. The compiler shows where the first mutable borrow happens, where the second one happens, and where the first is used afterwards, which is what makes the two overlap.",
    why: 'The first borrowing rule, as the compiler states it.',
    svg: () => hd('One writer at a time') + rcode(40, 80, 480, TM, { s: 17 }) + markIn(40, 80, 17, 2, TM[2], '&mut s', 'v') + markIn(40, 80, 17, 3, TM[3], '&mut s', 'v') +
      frag(1, term(40, 290, 920, [
        "{r|error[E0499]}: cannot borrow `s` as mutable more than once at a time",
        "4 |     let r1 = &mut s;",
        "  |              {r|------ first mutable borrow occurs here}",
        "5 |     let r2 = &mut s;",
        "  |              {r|^^^^^^ second mutable borrow occurs here}",
        "7 |     println!(\"{r1}, {r2}\");",
        "  |                {r|-- first borrow later used here}"], { s: 14, title: 'cargo build' })) });

  add({ s: 3, ti: 'Why: data races', b: '8',
    tech: 'Header "a data race needs all three". Three cards appear one by one: "two or more pointers reach the same data at the same time" · "at least one of them writes" · "nothing keeps the accesses in order". Step 4: a rose banner "hard to find, hard to reproduce" and a green one "Rust refuses to compile one".',
    mo: ['A data race.', 'Two pointers.', 'One writes.', 'No order.', 'Refused at compile time.'],
    vo: "Why so strict? Because it rules out a whole class of bugs called data races. A data race happens when three things are true at once. {s1} Two or more pointers reach the same data at the same time. {s2} At least one of them is writing to it. {s3} And nothing keeps those accesses in order. {s4} The result is undefined behaviour, and races are notoriously hard to track down, because they depend on timing and often vanish when you look for them. Rust won't compile code that could have one.",
    why: 'The reason behind the rule.',
    svg: () => t(40, 50, 'a data race needs all three', { s: 24, w: 800 }) +
      [['two or more pointers', 'reach the same data at once', 'v'], ['at least one', 'of them writes', 'a'], ['nothing keeps', 'the accesses in order', 'r']].map(([a, b, c], i) =>
        frag(i + 1, box(40 + i * 315, 110, 290, 150, c, { fo: 0.08 }) + C_(80 + i * 315, 150, 20, c, 0.2, { sw: 2 }) + t(80 + i * 315, 157, String(i + 1), { a: 'middle', s: 18, c, w: 800 }) +
          t(185 + i * 315, 205, a, { a: 'middle', s: 19, w: 700 }) + t(185 + i * 315, 235, b, { a: 'middle', s: 17 }))).join('') +
      frag(4, box(40, 310, 920, 70, 'r', { fo: 0.08, l: 'unpredictable results: they depend on timing, hard to reproduce', ls: 19 }) +
        box(40, 400, 920, 70, 'g', { fo: 0.1, l: 'Rust refuses to compile code that could race', ls: 22 })) });

  const SC = ['let mut s = String::from("hello");', '', '{', '    let r1 = &mut s;', '}', '', 'let r2 = &mut s;'];
  add({ s: 3, ti: 'Pause: does this compile?', b: '9',
    tech: 'Question card "Does this compile?" beside a Rust panel: let mut s…; { let r1 = &mut s; } let r2 = &mut s;. Ring top right. Step 1: green ✓ "yes"; r1\'s span bar ends at its closing brace, then r2\'s begins; "never at the same time".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. Here, r1 is a mutable reference to s, made inside its own pair of curly brackets. After them, r2 is another mutable reference to s. Does this compile? <gap 4> {s1} Yes, it does. r1 goes out of scope at its closing bracket, so by the time r2 is made, there's only ever one mutable reference at a time. Curly brackets are one way to make a new scope, and so to allow several mutable references, just not simultaneous ones.",
    why: 'Checks that the rule is about overlap, not count.',
    svg: () => hd('Your turn') + pz() + rcode(40, 90, 500, SC, { s: 19 }) +
      box(590, 96, 280, 76, 'a', { fo: 0.08, l: 'Does this compile?', ls: 22 }) +
      frag(1, R_(560, rY(90, 19, 3) - 12, 12, rY(90, 19, 4) - rY(90, 19, 3) + 10, 'v', 0.6, { rx: 4, sw: 0 }) + t(590, rY(90, 19, 3) + 14, 'r1: here only', { s: 17, c: 'v', w: 700 }) +
        R_(560, rY(90, 19, 6) - 12, 12, 24, 'g', 0.6, { rx: 4, sw: 0 }) + t(590, rY(90, 19, 6) + 7, 'r2: after r1 is gone', { s: 17, c: 'g', w: 700 }) +
        check(640, 470, 'g', 44) + t(680, 470, 'yes: never two at once', { s: 22, c: 'g', w: 700 })) });

  const MX = ['let mut s = String::from("hello");', '', 'let r1 = &s; // no problem', 'let r2 = &s; // no problem', 'let r3 = &mut s; // BIG PROBLEM', '', 'println!("{r1}, {r2}, and {r3}");'];
  add({ s: 3, ti: 'Readers and a writer', b: '10',
    tech: 'Rust panel: r1 = &s, r2 = &s, r3 = &mut s, all printed. Step 1: terminal with the real error E0502 "cannot borrow `s` as mutable because it is also borrowed as immutable": "immutable borrow occurs here", "mutable borrow occurs here", "immutable borrow later used here".',
    mo: ['Two readers, one writer.', 'Refused.'],
    vo: "A similar rule covers mixing the two kinds. Here, r1 and r2 are ordinary references, and that's fine: any number of them can exist at once. But r3 is a mutable reference, made while the other two are still in use. {s1} Error E0502: cannot borrow s as mutable, because it is also borrowed as immutable. And again the compiler points at the later use of r1 that makes the borrows overlap.",
    why: 'The second half of the rule, as an error.',
    svg: () => hd('Readers and a writer') + rcode(40, 80, 520, MX, { s: 17 }) + markIn(40, 80, 17, 2, MX[2], '&s', 'g') + markIn(40, 80, 17, 3, MX[3], '&s', 'g') + markIn(40, 80, 17, 4, MX[4], '&mut s', 'r') +
      frag(1, term(40, 290, 920, [
        "{r|error[E0502]}: cannot borrow `s` as mutable because it is also borrowed as immutable",
        "4 |     let r1 = &s; // no problem",
        "  |              {r|-- immutable borrow occurs here}",
        "5 |     let r2 = &s; // no problem",
        "6 |     let r3 = &mut s; // BIG PROBLEM",
        "  |              {r|^^^^^^ mutable borrow occurs here}",
        "8 |     println!(\"{r1}, {r2}, and {r3}\");",
        "  |                {r|-- immutable borrow later used here}"], { s: 14, title: 'cargo build' })) });

  add({ s: 3, ti: 'Many readers, or one writer', b: '11',
    tech: 'Three panels. Left (green ✓): three lilac "&" arrows into one gold value box "hello", caption "many readers". Middle (green ✓): one gold "&mut" arrow, caption "one writer". Step 1: right (rose ✗): two "&" arrows and one "&mut" arrow into the same value; caption "a reader and a writer: the value could change under the reader".',
    mo: ['Readers, or a writer.', 'Never both.'],
    vo: "So the rule is: many readers, or one writer. Any number of ordinary references is fine, because nobody who is only reading can affect anyone else's reading. One mutable reference on its own is fine too. {s1} What isn't allowed is both at once. The people reading don't expect the value to change under them, and a writer could change it, or even make it move to a new place on the heap, as a growing String sometimes does.",
    why: 'The rule as one picture.',
    svg: () => {
      const val = (cx, c) => box(cx - 70, 300, 140, 60, c, { fo: 0.12, l: '"hello"', ls: 20, lm: 1 });
      const ref = (x, y, cx, l, c) => pill(x - 32, y - 16, l, c, { s: 15, w: 64 }) + arr(x, y + 18, cx, 296, c, { sw: 2 });
      return hd('Many readers, or one writer') +
        val(180, 'a') + ref(100, 170, 160, '&', 'v') + ref(180, 150, 180, '&', 'v') + ref(260, 170, 200, '&', 'v') + check(180, 420, 'g', 40) + t(180, 460, 'many readers', { a: 'middle', s: 19, w: 700 }) +
        val(500, 'a') + ref(500, 150, 500, '&mut', 'a') + check(500, 420, 'g', 40) + t(500, 460, 'one writer', { a: 'middle', s: 19, w: 700 }) +
        frag(1, val(820, 'r') + ref(740, 170, 800, '&', 'v') + ref(820, 150, 820, '&', 'v') + ref(900, 170, 840, '&mut', 'a') + cross(820, 420, 'r', 40) +
          t(820, 460, 'both: refused', { a: 'middle', s: 19, w: 700, c: 'r' }) + t(820, 490, 'the value could change under a reader', { a: 'middle', s: 15, c: 'd' }));
    } });

  const NL = ['let mut s = String::from("hello");', '', 'let r1 = &s;', 'let r2 = &s;', 'println!("{r1} and {r2}");', '// r1 and r2 are not used after this', '', 'let r3 = &mut s;', 'println!("{r3}");'];
  add({ s: 3, ti: 'A reference lasts until its last use', b: '12',
    tech: 'Rust panel: r1, r2 made and printed; comment "not used after this"; then r3 = &mut s and print. Step 1: lilac span bars beside r1/r2 lines, from creation to the println. Step 2: a gold bar for r3 starting after; green "no overlap: compiles"; output "hello and hello / hello".',
    mo: ['Readers, then a writer.', 'Where r1 and r2 end.', 'No overlap.'],
    vo: "Now here's code that does compile, even though it has both kinds of reference. r1 and r2 are made and printed, and then r3, a mutable reference, is made and printed. {s1} The key is that a reference's scope doesn't run to the closing bracket. It starts where the reference is made and lasts until the last time it's used. r1 and r2 are last used in the first print. {s2} So by the time r3 is made, they're finished, and the borrows never overlap. The compiler can see this, even before the end of the scope.",
    why: 'Borrows end at last use, not at the brace.',
    svg: () => {
      const s = 18, y0 = 80;
      return hd('A reference lasts until its last use') + rcode(40, y0, 560, NL, { s }) +
        frag(1, R_(620, rY(y0, s, 2) - 10, 12, rY(y0, s, 4) - rY(y0, s, 2) + 20, 'v', 0.6, { rx: 4, sw: 0 }) + t(645, rY(y0, s, 3) + 6, 'r1, r2: until their last use', { s: 17, c: 'v', w: 700 })) +
        frag(2, R_(620, rY(y0, s, 7) - 10, 12, rY(y0, s, 8) - rY(y0, s, 7) + 20, 'a', 0.6, { rx: 4, sw: 0 }) + t(645, rY(y0, s, 7) + 18, 'r3: starts after', { s: 17, c: 'a', w: 700 }) +
          term(40, 390, 560, ['hello and hello', 'hello'], { title: 'output' }) + t(645, 440, 'no overlap: compiles', { s: 20, c: 'g', w: 700 }));
    } });

  const PZ = ['let mut s = String::from("hello");', '', 'let r1 = &s;', 'let r3 = &mut s;', "r3.push('!');", 'println!("{r1}");'];
  add({ s: 3, ti: 'Pause: one line moved', b: '13',
    tech: 'Rust panel: r1 = &s, r3 = &mut s, r3.push(\'!\'), then println!("{r1}"). Question card: "Does this compile?" Ring top right. Step 1: rose ✗ "no": r1\'s span bar runs past r3\'s creation to the last line; terminal: E0502, "immutable borrow later used here" at println.',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. r1 reads s. Then r3, a mutable reference, pushes an exclamation mark onto it. Then r1 is printed. Does this compile? <gap 4> {s1} No. r1 is used in the last line, so its borrow lasts until then, and that overlaps r3. Error E0502 again: cannot borrow s as mutable because it is also borrowed as immutable. If it were allowed, r1 would be reading a String that changed under it.",
    why: 'Checks the last-use rule in the other direction.',
    svg: () => {
      const s = 19, y0 = 90;
      return hd('Your turn') + pz() + rcode(40, y0, 500, PZ, { s }) + box(590, 96, 280, 76, 'a', { fo: 0.08, l: 'Does this compile?', ls: 22 }) +
        frag(1, R_(560, rY(y0, s, 2) - 10, 12, rY(y0, s, 5) - rY(y0, s, 2) + 20, 'r', 0.6, { rx: 4, sw: 0 }) + t(585, rY(y0, s, 3) + 8, "r1's borrow overlaps r3", { s: 17, c: 'r', w: 700 }) +
          cross(615, 290, 'r', 40) + t(650, 290, 'no', { s: 24, c: 'r', w: 800 }) +
          term(40, 380, 920, ["{r|error[E0502]}: cannot borrow `s` as mutable because it is also borrowed as immutable", "6 |     println!(\"{r1}\");", "  |                {r|-- immutable borrow later used here}"], { s: 14, title: 'cargo build' }));
    } });

  /* ============ S4 · Dangling references ============ */
  const DG = ['fn main() {', '    let reference_to_nothing = dangle();', '}', '', 'fn dangle() -> &String {', '    let s = String::from("hello");', '    &s', '}'];
  add({ s: 4, ti: 'A dangling reference', b: '14',
    tech: 'Rust panel: dangle() -> &String makes a local String s and returns &s. Step 1: the closing brace of dangle lit rose: "s dropped: its memory freed". Diagram right: a lilac reference whose arrow ends at a dim, crossed-out String and heap block. Step 2: "a dangling reference: points at freed memory" with a rose ✗ and "Rust: never".',
    mo: ['Return a reference to a local.', 'The local is dropped.', 'A dangling reference.'],
    vo: "In languages with pointers, it's easy to make a dangling pointer: one that points at memory that has already been freed, or handed to someone else. Here's an attempt in Rust. dangle makes a String, s, and returns a reference to it. {s1} But s is created inside dangle, so at dangle's closing bracket, s goes out of scope and is dropped, and its memory is freed. {s2} The reference we return would point at nothing valid. In Rust, that never gets past the compiler.",
    why: 'Why a reference cannot outlive its value.',
    svg: () => hd('A dangling reference') + rcode(40, 80, 560, DG, { s: 17 }) + markIn(40, 80, 17, 6, DG[6], '&s', 'v') +
      stk(660, 110, 'returned &', [['ptr', '•']], { c: 'v' }) + arr(660 + SW - 24, ptrY(110), 700, 248, 'v', { sw: 2.2 }) +
      fragOut(1, stk(660, 250, 's', [['ptr', '•'], ['len', '5'], ['capacity', '5']]) + heap(660, 440, ['h', 'e', 'l', 'l', 'o'])) +
      frag(1, stk(660, 250, 's', [['ptr', '•'], ['len', '5'], ['capacity', '5']], { dim: 1 }) + heap(660, 440, ['h', 'e', 'l', 'l', 'o'], { dim: 1 }) +
        mark(40, 80, 17, 7, 0, 1, 'r') + t(70, rY(80, 17, 7) + 6, 's dropped here: memory freed', { s: 16, c: 'r', w: 700 })) +
      frag(2, cross(910, 320, 'r', 60) + box(40, 360, 560, 80, 'r', { fo: 0.08 }) + t(60, 394, 'a dangling reference:', { s: 19, c: 'r', w: 700 }) + t(60, 424, 'points at memory that is gone', { s: 18 })) });

  add({ s: 4, ti: 'The compiler catches it', b: '15',
    tech: 'Terminal with the real error E0106 "missing lifetime specifier" at the & in "-> &String", "expected named lifetime parameter", and the help "this function\'s return type contains a borrowed value, but there is no value for it to be borrowed from" lit gold. Step 1: the second help line: "instead, you are more likely to want to return an owned value", and the fixed function: fn no_dangle() -> String { let s = String::from("hello"); s }, with "ownership moves out; nothing is freed" in green.',
    mo: ['The error.', 'Return the String itself.'],
    vo: "Here's what the compiler says. Error E0106: missing lifetime specifier. Lifetimes are a topic of their own, but the key line is the help underneath: this function's return type contains a borrowed value, but there is no value for it to be borrowed from. {s1} The compiler also suggests the fix: return an owned value instead. Return the String itself, and ownership moves out to the caller, so nothing is freed, and nothing dangles.",
    why: 'The error and the fix.',
    svg: () => hd('The compiler catches it') + term(40, 80, 920, [
      "{r|error[E0106]}: missing lifetime specifier",
      "5 | fn dangle() -> &String {",
      "  |                {r|^ expected named lifetime parameter}",
      "  = help: {a|this function's return type contains a borrowed value,}",
      "          {a|but there is no value for it to be borrowed from}"], { s: 16 }) +
      frag(1, t(40, 290, 'help: instead, you are more likely to want to return an owned value', { s: 17, c: 'g', w: 700, m: 1 }) +
        rcode(40, 315, 520, ['fn no_dangle() -> String {', '    let s = String::from("hello");', '    s', '}'], { s: 18 }) +
        t(600, 380, 'ownership moves out:', { s: 19, c: 'g', w: 700 }) + t(600, 410, 'nothing freed, nothing dangles', { s: 18 })) });

  /* ============ S5 · Outro ============ */
  add({ s: 5, ti: 'The rules of references', b: '16',
    tech: 'Header "the rules of references". Two green cards, one per step: 1 "At any time: one mutable reference, or any number of immutable ones." 2 "A reference must always be valid."',
    mo: ['Two rules.', 'Readers or a writer.', 'Always valid.'],
    vo: "So here are the rules of references. {s1} At any given time, you can have either one mutable reference to a value, or any number of immutable ones, but not both. {s2} And references must always be valid: a reference can never outlive the value it points to.",
    why: 'The takeaway, stated once.',
    svg: () => t(40, 50, 'the rules of references', { s: 24, w: 800 }) +
      frag(1, box(80, 120, 840, 120, 'g', { fo: 0.07 }) + C_(135, 180, 26, 'g', 0.2, { sw: 2.5 }) + t(135, 188, '1', { a: 'middle', s: 24, c: 'g', w: 800 }) +
        t(190, 172, 'At any time: one mutable reference,', { s: 25, w: 600 }) + t(190, 208, 'or any number of immutable ones.', { s: 25, w: 600 })) +
      frag(2, box(80, 280, 840, 100, 'g', { fo: 0.07 }) + C_(135, 330, 26, 'g', 0.2, { sw: 2.5 }) + t(135, 338, '2', { a: 'middle', s: 24, c: 'g', w: 800 }) +
        t(190, 339, 'A reference must always be valid.', { s: 25, w: 600 })) });

  add({ s: 5, ti: 'Checked before it runs', b: '17',
    tech: 'Card: "all checked when compiling: E0499 · E0502 · E0106 · E0596". Step 1: the bytes of "hello world" (indices 0–10) with a lilac bracket under "hello" and a question "a reference to just part of a value?". Step 2: title "Borrow, Don\'t Take".',
    mo: ['Checked by the compiler.', 'Part of a value?', "Borrow, Don't Take."],
    vo: "Every one of these mistakes is found when the program is compiled, not when it's running in front of a user. The part of the compiler that does it is called the borrow checker. {s1} So far, every reference has pointed at a whole value. But what if you only want part of one, like the first word of a sentence? That's a different kind of reference, with a story of its own. {s2} Borrow, don't take.",
    why: 'Wrap-up and a pointer onward.',
    svg: () => box(80, 70, 840, 110, 'g', { fo: 0.08 }) + t(500, 115, 'checked when compiling, by the borrow checker', { a: 'middle', s: 24, c: 'g', w: 700 }) +
      t(500, 152, 'E0596  ·  E0499  ·  E0502  ·  E0106', { a: 'middle', s: 18, m: 1, c: 'r' }) +
      frag(1, heap(260, 250, [...'hello world'].map(ch => ch === ' ' ? '␣' : ch)) + PA(`M262 300 L262 312 L478 312 L478 300`, 'v', { sw: 2.5 }) +
        t(370, 340, 'just this part?', { a: 'middle', s: 18, c: 'v', w: 700 })) +
      frag(2, t(500, 450, "Borrow, Don't Take", { a: 'middle', s: 48, c: 'g', w: 800 })) });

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
