/* Storyboard data for "One Owner at a Time": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md, Part 1)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   The video stands alone: it never mentions a book, chapter, listing or figure. Every code sample was compiled with rustc 1.98.1. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, check, cross, ring, R_, C_, PA, cells, col, MW } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Stack and heap', fam: 'pe' },
    { id: 'S2', name: 'The rules', fam: 'em' },
    { id: 'S3', name: 'The String type', fam: 'se' },
    { id: 'S4', name: 'Move', fam: 'ac' },
    { id: 'S5', name: 'Clone and Copy', fam: 'ge' },
    { id: 'S6', name: 'Functions', fam: 'tr' },
    { id: 'S7', name: 'Outro', fam: 'in' },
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

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Three ways to give memory back', b: '1',
    tech: 'Header "memory: ask for it, use it, give it back". Three columns land one by one: slate "a garbage collector" (↻, "looks for unused memory while the program runs"); gold "by hand" (alloc/free code, then three rose failure lines: forget ⇒ leak, too early ⇒ still in use, twice ⇒ double free); green "rules the compiler checks" (✓, "break a rule ⇒ no build", "nothing extra at run time").',
    mo: ['Every program borrows memory.', 'A collector sweeps it up.', 'Or you free it by hand.', 'Or the compiler checks rules.'],
    vo: "Every program that runs asks for memory, and sooner or later it has to give it back. There are three ways to do that. {s1} Some languages have a garbage collector, which keeps looking, while your program runs, for memory that nothing uses any more. {s2} Others leave it to you. You ask for memory, and you free it yourself. Forget, and you leak. Free it too early, and something is still using it. Free it twice, and that's a bug too. {s3} Rust takes a third way. It follows a small set of rules, the compiler checks them, and if any rule is broken, the program doesn't compile. Nothing extra runs while your program does.",
    why: 'Sets up the problem ownership solves, with no Rust yet.',
    svg: () => t(500, 72, 'memory: ask for it, use it, give it back', { a: 'middle', s: 26, w: 700 }) +
      frag(1, box(40, 120, 290, 360, 's', { fo: 0.06 }) + t(185, 158, 'a garbage collector', { a: 'middle', s: 20, c: 's', w: 700 }) + t(185, 270, '↻', { a: 'middle', s: 90, c: 's' }) +
        t(185, 340, 'looks for unused memory', { a: 'middle', s: 16 }) + t(185, 366, 'while the program runs', { a: 'middle', s: 16 }) + cap(185, 430, 'extra work, all the time', { a: 'middle' })) +
      frag(2, box(355, 120, 290, 360, 'a', { fo: 0.06 }) + t(500, 158, 'by hand', { a: 'middle', s: 20, c: 'a', w: 700 }) +
        t(380, 205, 'p = alloc(64)', { s: 17, m: 1 }) + t(380, 233, '…use p…', { s: 17, m: 1, c: 'd' }) + t(380, 261, 'free(p)', { s: 17, m: 1 }) +
        t(380, 330, 'forget ⇒ leak', { s: 16, c: 'r' }) + t(380, 365, 'too early ⇒ still in use', { s: 16, c: 'r' }) + t(380, 400, 'twice ⇒ double free', { s: 16, c: 'r' }) + cap(500, 450, 'exactly one free, at the right time', { a: 'middle' })) +
      frag(3, box(670, 120, 290, 360, 'g', { fo: 0.06 }) + t(815, 158, 'rules the compiler checks', { a: 'middle', s: 20, c: 'g', w: 700 }) + check(815, 285, 'g', 90) +
        t(815, 340, 'break a rule ⇒ no build', { a: 'middle', s: 16 }) + t(815, 366, 'nothing extra at run time', { a: 'middle', s: 16 }) + cap(815, 430, "Rust's way: ownership", { a: 'middle', c: 'g' })) });

  add({ s: 0, ti: 'Title: One Owner at a Time', b: '2',
    tech: 'Title "One Owner at a Time", subtitle "Rust\'s ownership rules, from the stack and heap up". Step 1: five numbered stops joined by arrows: stack and heap · three rules · move · clone and Copy · functions.',
    mo: ['One Owner at a Time.', 'Five stops.'],
    vo: "This is about ownership: the set of rules Rust uses to manage memory, and the reason it needs no garbage collector. {s1} First, where values live: the stack and the heap. Then the three rules. Then what happens when you assign a value to another variable, which is called a move. Then clone and Copy. And finally, what happens to values that go into and out of functions.",
    why: 'Title and road map.',
    svg: () => t(500, 190, 'One Owner at a Time', { a: 'middle', s: 54, w: 800 }) + t(500, 236, "Rust's ownership rules, from the stack and heap up", { a: 'middle', s: 20, c: 'd' }) +
      frag(1, ['stack and heap', 'three rules', 'move', 'clone and Copy', 'functions'].map((l, i) => {
        const x = 110 + i * 195, c = ['a', 'g', 'v', 'c', 'b'][i];
        return C_(x, 340, 26, c, 0.15, { sw: 2.5 }) + t(x, 349, String(i + 1), { a: 'middle', s: 22, c, w: 800 }) + t(x, 400, l, { a: 'middle', s: 16, w: 600 }) +
          (i < 4 ? arr(x + 32, 340, x + 163, 340, 'd', { sw: 1.8 }) : '');
      }).join('')) });

  /* ============ S1 · Stack and heap ============ */
  add({ s: 1, ti: 'The stack', b: '3',
    tech: 'Left: a stack of gold plates labelled x: i32 = 5, y: i32 = 7, ok: bool = true, with "push ↓" and "pop ↑" arrows at the top; caption "last in, first out". Step 1: top-right card "a size known when compiling": i32 · 4 bytes, bool · 1 byte, (i32, i32) · 8 bytes; and in rose "text someone types? not here". Step 2: bottom-right: two call frames, main: x, y underneath, add_one: n, sum on top; "call ⇒ push", "return ⇒ pop".',
    mo: ['A stack of plates.', 'Fixed sizes only.', 'Calls push, returns pop.'],
    vo: "Your program has two places to keep values while it runs. The first is the stack. Think of a stack of plates: you put new ones on top, and you take them off the top. Last in, first out. Adding is called pushing, and removing is called popping. {s1} Everything on the stack has a fixed size that's known when the program is compiled. Anything whose size isn't known, or might change, has to go somewhere else. {s2} When you call a function, its arguments and its local variables are pushed onto the stack. When it returns, they're popped off again.",
    why: 'The first of two places values live.',
    svg: () => hd('The stack') +
      ['ok: bool = true', 'y: i32 = 7', 'x: i32 = 5'].map((l, i) => box(90, 250 + i * 62, 270, 52, 'a', { fo: 0.12, l, ls: 18, lm: 1 })).join('') +
      line(70, 440, 380, 440, 'a', { sw: 3 }) + arr(170, 160, 170, 238, 'a') + t(180, 195, 'push', { s: 16, c: 'a', w: 700 }) + arr(285, 238, 285, 160, 'd') + t(295, 195, 'pop', { s: 16, c: 'd', w: 700 }) +
      cap(225, 480, 'last in, first out', { a: 'middle', s: 17 }) +
      frag(1, box(480, 90, 480, 180, 'a', { fo: 0.05 }) + t(500, 122, 'every value: a size known when compiling', { s: 18, w: 700 }) +
        t(500, 160, 'i32        4 bytes', { s: 17, m: 1 }) + t(500, 190, 'bool       1 byte', { s: 17, m: 1 }) + t(500, 220, '(i32, i32) 8 bytes', { s: 17, m: 1 }) + t(500, 254, 'text someone types?  not here', { s: 16, c: 'r' })) +
      frag(2, box(560, 380, 280, 50, 'a', { fo: 0.12, l: 'main: x, y', ls: 17, lm: 1 }) + box(560, 322, 280, 50, 'v', { fo: 0.14, l: 'add_one: n, sum', ls: 17, lm: 1 }) +
        line(540, 440, 860, 440, 'a', { sw: 3 }) + t(870, 352, 'call ⇒ push', { s: 15, c: 'v' }) + t(870, 410, 'return ⇒ pop', { s: 15, c: 'd' }) + cap(700, 470, 'arguments and locals live in the frame', { a: 'middle' })) });

  add({ s: 1, ti: 'The heap', b: '4',
    tech: 'Right: a heap grid of 8 × 4 small cells, some already in use (dim fill). Left: a program box asking "5 bytes, please". Step 1: five free cells in a row turn blue; the address 0x6000…10 appears; caption "allocating". Step 2: a gold stack entry "ptr •" on the left, with a blue arrow into the first blue cell; caption "a pointer has a fixed size, so it can live on the stack; to reach the data, follow it". Under all: "like a host finding a table that fits your group".',
    mo: ['Ask for space.', 'Get back a pointer.', 'Keep the pointer on the stack.'],
    vo: "The second place is the heap, and it's less tidy. To put data there, you ask for a certain amount of space. {s1} The memory allocator finds a free spot that's big enough, marks it as in use, and hands you back a pointer: the address of that spot. That's called allocating. It's like arriving at a restaurant: you say how many you are, and the host finds a table that fits. {s2} A pointer always has the same size, so the pointer itself can live on the stack. When you want the data, you follow it.",
    why: 'The second place, and the pointer that links the two.',
    svg: () => {
      const gx = 520, gy = 120, gw = 50, gh = 44, used = new Set([0, 1, 5, 6, 7, 9, 10, 14, 15, 16, 23, 24, 30, 31]);
      const grid = [...Array(32)].map((_, i) => { const x = gx + (i % 8) * gw, y = gy + Math.floor(i / 8) * gh; return R_(x, y, gw - 4, gh - 4, used.has(i) ? 'd' : 'k', used.has(i) ? 0.35 : 0.05, { rx: 4, sw: 1.2 }); }).join('');
      const pick = [17, 18, 19, 20, 21];
      return hd('The heap') + t(gx, gy - 16, 'heap', { s: 15, c: 'b', w: 700 }) + grid +
        box(60, 140, 260, 70, 'i', { fo: 0.05, l: '"5 bytes, please"', ls: 18 }) + cap(500, 500, 'like a host finding a table that fits your group', { a: 'middle', s: 16 }) +
        frag(1, pick.map(i => R_(gx + (i % 8) * gw, gy + Math.floor(i / 8) * gh, gw - 4, gh - 4, 'b', 0.45, { rx: 4, sw: 1.6 })).join('') +
          t(gx + 1 * gw, gy + 4 * gh + 32, 'address 0x6000…10', { s: 16, m: 1, c: 'b' }) + cap(gx, gy + 4 * gh + 60, 'allocating: find room, mark it used, return its address')) +
        frag(2, stk(60, 280, 'p', [['ptr', '•']]) + arr(60 + SW - 24, ptrY(280), gx + 1 * gw - 2, gy + 2 * gh + 20, 'b', { sw: 2.2 }) +
          t(60, 390, 'a pointer has a fixed size,', { s: 16 }) + t(60, 414, 'so it can live on the stack.', { s: 16 }) + t(60, 444, 'to reach the data, follow it', { s: 16, c: 'b' }));
    } });

  add({ s: 1, ti: 'Why the difference matters', b: '5',
    tech: 'Two columns, gold "stack" and blue "heap". Row "storing": stack "push on top: no search"; heap "allocate: search + bookkeeping". Step 1: row "reading": stack "right here"; heap "follow a pointer, maybe far away", caption: a waiter takes every order at one table first. Step 2: green banner "ownership manages heap data: who is using it · no needless copies · freed when done".',
    mo: ['Storing.', 'Reading.', 'What ownership is for.'],
    vo: "The difference matters for speed. Pushing onto the stack is quick, because the spot is always the top. Allocating takes more work: the allocator has to search for space, and keep its books for next time. {s1} Reading is slower on the heap too, because you have to follow a pointer, and processors work best on data that sits close together, the way a waiter takes every order at one table before moving to the next. {s2} Keeping track of which code is using which heap data, not making needless copies of it, and freeing what's no longer needed: those are the problems ownership solves. Its main job is managing the heap.",
    why: 'Why Rust cares where a value lives.',
    svg: () => hd('Why the difference matters') + t(330, 110, 'stack', { a: 'middle', s: 20, c: 'a', w: 700 }) + t(720, 110, 'heap', { a: 'middle', s: 20, c: 'b', w: 700 }) +
      t(60, 170, 'storing', { s: 18, c: 'd', w: 700 }) + box(200, 140, 260, 56, 'a', { fo: 0.08, l: 'push on top: no search', ls: 17 }) + box(560, 140, 330, 56, 'b', { fo: 0.08, l: 'allocate: search + bookkeeping', ls: 17 }) +
      frag(1, t(60, 256, 'reading', { s: 18, c: 'd', w: 700 }) + box(200, 226, 260, 56, 'a', { fo: 0.08, l: 'right here', ls: 17 }) + box(560, 226, 330, 56, 'b', { fo: 0.08, l: 'follow a pointer, maybe far', ls: 17 }) +
        cap(500, 318, 'processors like data close together: one table at a time', { a: 'middle', s: 16 })) +
      frag(2, box(80, 380, 840, 90, 'g', { fo: 0.1 }) + t(500, 418, "ownership's job: managing heap data", { a: 'middle', s: 22, c: 'g', w: 700 }) +
        t(500, 450, 'who is using it  ·  no needless copies  ·  freed when done', { a: 'middle', s: 17 })) });

  /* ============ S2 · The rules ============ */
  add({ s: 2, ti: 'The three rules', b: '6',
    tech: 'Header "The ownership rules". Three cards land one per step, each with a numbered green circle: 1 "Each value has an owner." 2 "There is one owner at a time." 3 "When the owner goes out of scope, the value is dropped."',
    mo: ['The rules.', 'An owner.', 'Only one.', 'Out of scope, dropped.'],
    vo: "Here are the rules. Keep them in mind, because everything else follows from them. {s1} Each value in Rust has an owner: a variable that's responsible for it. {s2} There can only be one owner at a time. {s3} And when the owner goes out of scope, the value is dropped, and anything it holds on the heap is freed.",
    why: 'The three rules everything else follows from.',
    svg: () => hd('The ownership rules') + ['Each value has an owner.', 'There is one owner at a time.', 'When the owner goes out of scope, the value is dropped.'].map((l, i) =>
      frag(i + 1, box(80, 110 + i * 120, 840, 90, 'g', { fo: 0.07 }) + C_(130, 155 + i * 120, 24, 'g', 0.2, { sw: 2.5 }) + t(130, 163 + i * 120, String(i + 1), { a: 'middle', s: 22, c: 'g', w: 800 }) +
        t(180, 163 + i * 120, l, { s: 24, w: 600 }))).join('') });

  add({ s: 2, ti: 'Scope', b: '7',
    tech: 'Rust panel: { / let s = "hello"; / // do stuff with s / }, with comments on the right. Step 1: a green bar beside lines 2–3, "s is valid". Step 2: a rose marker at the closing brace: "scope over: s is gone"; caption "what happens here is what\'s new".',
    mo: ['A scope.', 'Valid from its let.', 'Gone at the brace.'],
    vo: "Rule three talks about scope: the stretch of a program where a name is valid. Take a pair of curly brackets. {s1} The variable s comes into scope at its let, and it's valid from that point on. {s2} At the closing bracket, the scope ends, and s is no longer valid. So far, this is just like most languages. What's new is what Rust does at that closing bracket.",
    why: 'Scope, the trigger for rule three.',
    svg: () => {
      const L = ['{                  // s is not valid here', '    let s = "hello"; // valid from here on', '    // do stuff with s', '}                  // the scope is over'];
      return hd('Scope') + rcode(60, 110, 620, L, { s: 20 }) +
        frag(1, markIn(60, 110, 20, 1, L[1], 'let s = "hello";', 'g') + R_(700, rY(110, 20, 1) - 14, 14, 2 * 29 + 2, 'g', 0.6, { rx: 4, sw: 0 }) + t(730, rY(110, 20, 1) + 22, 's is valid', { s: 20, c: 'g', w: 700 })) +
        frag(2, mark(60, 110, 20, 3, 0, 1, 'r') + t(730, rY(110, 20, 3) + 7, 's is gone', { s: 20, c: 'r', w: 700 }) + cap(60, 360, 'like most languages so far; what Rust does at that brace is the new part', { s: 17 }));
    } });

  /* ============ S3 · String ============ */
  add({ s: 3, ti: 'A string that can grow', b: '8',
    tech: 'Left card "string literal": let s = "hello"; with notes "text baked into the program", "can\'t change", "known when compiling". Step 1: right card "String": let mut s = String::from("hello"); s.push_str(", world!"); println!("{s}"); with notes "text on the heap", "can grow". Step 2: terminal output hello, world!',
    mo: ['A literal is fixed.', 'A String can grow.', 'The output.'],
    vo: "To see ownership at work, we need a value that lives on the heap. A string literal, like hello in quotes, doesn't: its text is written into the program itself, so it's fast, but it can never change, and its contents have to be known when you compile. {s1} For text you only learn while the program runs, like something a user types, Rust has the String type. String from hello makes one. Because its text lives on the heap, it can grow: push str appends more text to it. {s2} Printing it gives hello, world.",
    why: 'A heap value to watch ownership on.',
    svg: () => hd('A string that can grow') + box(40, 90, 330, 300, 'a', { fo: 0.05 }) + t(60, 125, 'string literal', { s: 19, c: 'a', w: 700 }) + rl(60, 175, 'let s = "hello";', { s: 18 }) +
      t(60, 240, 'text baked into the program', { s: 16 }) + t(60, 270, "can't change", { s: 16 }) + t(60, 300, 'known when compiling', { s: 16 }) +
      frag(1, box(400, 90, 560, 300, 'b', { fo: 0.05 }) + t(420, 125, 'String', { s: 19, c: 'b', w: 700 }) +
        rl(420, 175, 'let mut s = String::from("hello");', { s: 18 }) + rl(420, 205, 's.push_str(", world!");', { s: 18 }) + rl(420, 235, 'println!("{s}");', { s: 18 }) +
        t(420, 300, 'text on the heap', { s: 16 }) + t(420, 330, 'can grow while the program runs', { s: 16 })) +
      frag(2, term(400, 410, 560, ['hello, world!'], { title: 'output' })) });

  add({ s: 3, ti: 'Freed at the closing brace', b: '9',
    tech: 'Rust panel: { / let s = String::from("hello"); // memory requested / // do stuff with s / } // s out of scope. Step 1: a gold pill "one allocation, one free". Step 2: the closing brace lit green with "drop(s) runs here"; a blue heap block "hello" fades to dim with "memory returned"; caption "C++ calls this pattern RAII".',
    mo: ['Ask for memory.', 'Give it back exactly once.', 'drop, at the brace.'],
    vo: "A String needs memory from the allocator while the program runs, and that memory has to be given back. Asking is the easy part: String from does it for you. {s1} Giving it back is the hard part. Exactly one free for every allocation: not zero, not two, and not too soon. {s2} Rust's answer is that the memory goes back when the variable that owns it goes out of scope. At the closing bracket, Rust calls a special function named drop, and drop returns the String's memory. If you know C++, it's the pattern called RAII.",
    why: 'Rule three, made concrete.',
    svg: () => {
      const L = ['{', '    let s = String::from("hello"); // memory requested', '    // do stuff with s', '}   // s goes out of scope'];
      return hd('Freed at the closing brace') + rcode(40, 90, 640, L, { s: 18 }) +
        fragOut(2, heap(720, 300, ['h', 'e', 'l', 'l', 'o']) + t(720, 380, 'allocated by String::from', { s: 16, c: 'b' })) +
        frag(1, pill(720, 150, 'one allocation, one free', 'a', { s: 16 })) +
        frag(2, mark(40, 90, 18, 3, 0, 1, 'g') + t(330, rY(90, 18, 3) + 54, 'drop(s) runs here', { s: 20, c: 'g', w: 700 }) + arr(320, rY(90, 18, 3) + 48, 70, rY(90, 18, 3) + 14, 'g', { sw: 2 }) +
          heap(720, 300, ['h', 'e', 'l', 'l', 'o'], { dim: 1 }) + t(720, 380, 'memory returned', { s: 17, c: 'g', w: 600 }) + cap(40, 470, 'C++ calls this pattern RAII', { s: 16 }));
    } });

  add({ s: 3, ti: 'What a String is made of', b: '10',
    tech: 'Gold stack entry s1 with rows ptr •, len 5, capacity 5; caption "24 bytes on a 64-bit machine (measured)". Step 1: the blue heap row h e l l o with indices 0–4 and an arrow from ptr. Step 2: two definition cards: "len: bytes in use now" and "capacity: bytes received from the allocator".',
    mo: ['Three parts on the stack.', 'The bytes on the heap.', 'Length and capacity.'],
    vo: "So what is a String, exactly? It has three parts, and they sit on the stack: a pointer to the text, a length, and a capacity. On a sixty-four bit machine, that's twenty-four bytes. {s1} The pointer leads to the heap, where the bytes themselves live: h, e, l, l, o, at positions zero to four. {s2} The length is how many bytes the text is using right now: five. The capacity is how many bytes the String has received from the allocator: here, also five. They can differ, but for ownership it's the pointer that matters.",
    why: 'The picture every later diagram reuses.',
    svg: () => hd('What a String is made of') + lbl(80, 120, 'stack', 'a') + stk(80, 140, 's1', [['ptr', '•'], ['len', '5'], ['capacity', '5']]) +
      cap(80, 310, '24 bytes on a 64-bit machine') +
      frag(1, lbl(520, 120, 'heap', 'b') + heap(520, 160, ['h', 'e', 'l', 'l', 'o']) + ptr(80, 140, 520, 160)) +
      frag(2, box(80, 370, 400, 90, 'a', { fo: 0.06 }) + t(100, 405, 'len', { s: 18, m: 1, c: 'a', w: 700 }) + t(100, 438, 'bytes the text uses now', { s: 17 }) +
        box(520, 370, 420, 90, 'a', { fo: 0.06 }) + t(540, 405, 'capacity', { s: 18, m: 1, c: 'a', w: 700 }) + t(540, 438, 'bytes received from the allocator', { s: 17 })) });

  /* ============ S4 · Move ============ */
  add({ s: 4, ti: 'Integers are copied', b: '11',
    tech: 'Rust panel: let x = 5; let y = x;. Step 1: two gold stack boxes side by side, x = 5 and y = 5, caption "two values, both on the stack".',
    mo: ['Two lines.', 'Two fives.'],
    vo: "Now, what happens when one variable is assigned to another? With integers, it's what you'd guess. Bind five to x, then copy the value in x into y. {s1} You get two variables, both five, and both on the stack. An integer has a fixed, known size, so copying one is trivial.",
    why: 'The baseline a String will break.',
    svg: () => hd('Integers are copied') + rcode(60, 110, 360, ['let x = 5;', 'let y = x;'], { s: 22 }) +
      frag(1, lbl(520, 110, 'stack', 'a') + box(520, 130, 160, 60, 'a', { fo: 0.12, l: 'x = 5', ls: 22, lm: 1 }) + box(720, 130, 160, 60, 'a', { fo: 0.12, l: 'y = 5', ls: 22, lm: 1 }) +
        cap(520, 230, 'two values, both on the stack', { s: 17 })) });

  const S1Y = 180, S2Y = 360, HX = 560, HY = 300;
  const two = (o = {}) => lbl(60, 160, 'stack', 'a') + lbl(HX, HY - 40, 'heap', 'b') + stk(60, S1Y, 's1', [['ptr', '•'], ['len', '5'], ['capacity', '5']], { dim: o.dim1 }) +
    stk(60, S2Y, 's2', [['ptr', '•'], ['len', '5'], ['capacity', '5']]) + heap(HX, HY, ['h', 'e', 'l', 'l', 'o']) +
    ptr(60, S1Y, HX, HY, { op: o.dim1 ? 0.33 : null }) + ptr(60, S2Y, HX, HY);

  add({ s: 4, ti: 'Assigning a String copies three parts', b: '12',
    tech: 'Rust panel top: let s1 = String::from("hello"); let s2 = s1;. Below: stack entry s1 → heap h e l l o. Step 1: s2 appears under s1 with the same ptr/len/capacity; its arrow goes to the same heap row. Step 2: a dim second heap row "h e l l o" with a rose ✗ and "not this: the bytes are not copied".',
    mo: ['The same, with a String?', 'The three parts are copied.', 'Not the bytes.'],
    vo: "Now the same thing with a String. It looks just the same, so you might expect a copy of the text. {s1} Here's what actually happens. The three parts on the stack, the pointer, the length and the capacity, are copied into s2. {s2} The bytes on the heap are not. Both pointers lead to the same five bytes. Copying the heap data as well would make every assignment slower the longer the text gets.",
    why: 'The shallow copy, before the twist.',
    svg: () => hd('Assigning a String') + rcode(560, 80, 400, ['let s1 = String::from("hello");', 'let s2 = s1;'], { s: 17 }) +
      lbl(60, 160, 'stack', 'a') + lbl(HX, HY - 40, 'heap', 'b') + stk(60, S1Y, 's1', [['ptr', '•'], ['len', '5'], ['capacity', '5']]) + heap(HX, HY, ['h', 'e', 'l', 'l', 'o']) + ptr(60, S1Y, HX, HY) +
      frag(1, stk(60, S2Y, 's2', [['ptr', '•'], ['len', '5'], ['capacity', '5']]) + ptr(60, S2Y, HX, HY)) +
      frag(2, heap(HX, 430, ['h', 'e', 'l', 'l', 'o'], { dim: 1 }) + cross(HX + heapW(5) + 30, 460, 'r', 32) + cap(HX, 500, 'not this: the bytes are not copied', { c: 'r', s: 16 })) });

  add({ s: 4, ti: 'Pause: what goes wrong?', b: '13',
    tech: 'The two-stack, one-heap diagram on the left. Gold question card right: "Both s1 and s2 reach the closing brace. If Rust did nothing special, what goes wrong?" Ring top right. Step 1: two rose "free" arrows from s1 and s2 into the same heap row; answer card "both free the same memory: a double free".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Both s1 and s2 reach the same closing bracket, and when a variable goes out of scope, its String is dropped. If Rust did nothing special here, what would go wrong? <gap 4> {s1} Both would be dropped, and both would free the same memory. That's called a double free. It's one of the classic memory bugs, and it can corrupt memory and open security holes.",
    why: 'Lets the viewer find the double free before being told.',
    svg: () => hd('Your turn') + pz() + two() +
      box(560, 120, 330, 120, 'a', { fo: 0.08 }) + t(580, 155, 'Both reach the closing brace.', { s: 18, w: 600 }) + t(580, 185, 'If Rust did nothing special,', { s: 18 }) + t(580, 215, 'what goes wrong?', { s: 18, c: 'a', w: 700 }) +
      frag(1, t(HX + 20, 400, 'free!', { s: 18, c: 'r', w: 800 }) + t(HX + 120, 400, 'free!', { s: 18, c: 'r', w: 800 }) +
        box(560, 430, 400, 70, 'r', { fo: 0.1 }) + t(580, 462, 'the same memory, freed twice', { s: 18, c: 'r', w: 700 }) + t(580, 488, 'a double free', { s: 16 })) });

  add({ s: 4, ti: 'A move', b: '14',
    tech: 'The two-stack diagram with s1 dimmed and a rose "moved" stamp beside it. Step 1: a green "drop: freed once" note at s2. Step 2: card "copy the parts + forget the old name = a move" and "copies Rust makes by itself are always cheap".',
    mo: ['s1 is no longer valid.', 'Only s2 frees.', 'A move.'],
    vo: "So Rust does do something special. After s2 is set to s1, Rust treats s1 as no longer valid. {s1} When the closing bracket comes, there's only one owner left, s2, so the memory is freed exactly once. {s2} Copying the pointer, the length and the capacity might sound like a shallow copy. But because the first variable is invalidated too, Rust calls it a move: s1 was moved into s2. That also means Rust never makes a deep copy on its own, so any copying it does automatically is cheap.",
    why: 'The central idea of the video.',
    svg: () => hd('A move') + two({ dim1: 1 }) + D.stamp(310, 230, 'moved', 'r', { s: 18 }) +
      frag(1, t(300, S2Y + 80, 'drop: freed once', { s: 18, c: 'g', w: 700 })) +
      frag(2, box(560, 100, 400, 130, 'v', { fo: 0.08 }) + t(580, 135, 'copy the parts', { s: 18 }) + t(580, 163, '+ stop using the old name', { s: 18 }) + t(580, 199, '= a move', { s: 22, c: 'v', w: 800 }) +
        cap(560, 470, 'copies Rust makes by itself are always cheap', { s: 16 })) });

  add({ s: 4, ti: 'Using a moved value', b: '15',
    tech: 'Rust panel: let s1 = …; let s2 = s1; println!("{s1}, world!");. Step 1: terminal with the real rustc 1.98.1 error E0382 "borrow of moved value: `s1`", labels "move occurs because `s1` has type `String`, which does not implement the `Copy` trait", "value moved here", "value borrowed here after move". Step 2: the help lines in green: "consider cloning the value if the performance cost is acceptable" and let s2 = s1.clone();.',
    mo: ['Use s1 after the move.', 'The compiler refuses.', 'And suggests a fix.'],
    vo: "What if you try to use s1 after the move anyway? {s1} The program doesn't compile. Error E0382: borrow of moved value, s1. The compiler points at three places: where s1 was created, as a String, which doesn't implement Copy; where the value was moved; and where you tried to use it afterwards. {s2} Today's compiler also suggests a way out: if you really do want two Strings, clone it, as long as the cost is acceptable. More on clone in a moment.",
    why: 'The real error, read slowly.',
    svg: () => hd('Using a moved value') + rcode(40, 80, 440, ['let s1 = String::from("hello");', 'let s2 = s1;', '', 'println!("{s1}, world!");'], { s: 16 }) +
      frag(1, term(40, 230, 920, [
        "{r|error[E0382]}: borrow of moved value: `s1`",
        "2 |     let s1 = String::from(\"hello\");",
        "  |         {r|-- move occurs because `s1` has type `String`, which does not implement `Copy`}",
        "3 |     let s2 = s1;",
        "  |              {r|-- value moved here}",
        "5 |     println!(\"{s1}, world!\");",
        "  |                {r|^^ value borrowed here after move}"], { s: 14, title: 'cargo build' })) +
      frag(2, t(520, 120, 'help: consider cloning the value', { s: 16, c: 'g', w: 700 }) + t(520, 145, 'if the performance cost is acceptable', { s: 16, c: 'g' }) + rl(520, 180, 'let s2 = s1.clone();', { s: 17 })) });

  add({ s: 4, ti: 'Assigning drops the old value', b: '16',
    tech: 'Rust panel: let mut s = String::from("hello"); s = String::from("ahoy"); println!("{s}, world!");. Right: stack s → blue heap "ahoy"; a dim heap row "hello" with rose "dropped at the assignment". Step 1: a small terminal from a type that prints when dropped: before / drop hello / after. Step 2: output ahoy, world!',
    mo: ['A new value for s.', 'The old one is dropped at once.', 'It prints ahoy.'],
    vo: "The same rules cover giving a variable a brand new value. Here, s owns hello, and then it's given a new String, ahoy. {s1} Nothing refers to hello any more, so Rust drops it right there, at the assignment, and its memory is freed straight away, not at the end of the scope. A quick test with a type that prints when it's dropped confirms the order. {s2} The program prints ahoy, world.",
    why: 'The other moment a value is dropped.',
    svg: () => hd('Assigning drops the old value') + rcode(40, 80, 460, ['let mut s = String::from("hello");', 's = String::from("ahoy");', '', 'println!("{s}, world!");'], { s: 16 }) +
      lbl(540, 100, 'stack', 'a') + stk(540, 120, 's', [['ptr', '•'], ['len', '4'], ['capacity', '4']]) + lbl(790, 120, 'heap', 'b') +
      heap(790, 160, ['a', 'h', 'o', 'y']) + arr(540 + SW - 24, ptrY(120), 788, 180, 'b', { sw: 2.2 }) + fragOut(1, heap(740, 330, ['h', 'e', 'l', 'l', 'o'])) +
      frag(1, heap(740, 330, ['h', 'e', 'l', 'l', 'o'], { dim: 1 }) + t(740, 400, 'dropped at the assignment', { s: 16, c: 'r', w: 700 }) + term(40, 260, 440, ['before reassign', '{r|drop hello}', 'after reassign'], { title: 'a type that prints when dropped', s: 15 })) +
      frag(2, term(40, 430, 440, ['ahoy, world!'], { title: 'output' })) });

  /* ============ S5 · Clone and Copy ============ */
  add({ s: 5, ti: 'clone: a real copy', b: '17',
    tech: 'Rust panel: let s1 = String::from("hello"); let s2 = s1.clone(); println!("s1 = {s1}, s2 = {s2}");. Step 1: diagram: s1 → its own heap "hello", s2 → a second heap "hello", both bright. Step 2: output s1 = hello, s2 = hello and caption "clone: visible, and maybe costly".',
    mo: ['Ask for a deep copy.', 'Two Strings, two blocks.', 'A visible cost.'],
    vo: "If you do want a deep copy, with its own heap bytes, you ask for it with clone. {s1} Now s2 gets a new allocation, holding its own copy of hello, and both variables stay valid. {s2} So this prints s1 equals hello, s2 equals hello. And that's the point of making it a call you can see. When you read clone in code, you know that some work is being done, and that it might be expensive.",
    why: 'The explicit alternative to a move.',
    svg: () => hd('clone: a real copy') + rcode(40, 80, 520, ['let s1 = String::from("hello");', 'let s2 = s1.clone();', '', 'println!("s1 = {s1}, s2 = {s2}");'], { s: 16 }) +
      frag(1, stk(60, 240, 's1', [['ptr', '•'], ['len', '5'], ['capacity', '5']]) + stk(60, 400, 's2', [['ptr', '•'], ['len', '5'], ['capacity', '5']]) +
        heap(HX, 250, ['h', 'e', 'l', 'l', 'o']) + heap(HX, 410, ['h', 'e', 'l', 'l', 'o']) + ptr(60, 240, HX, 250) + ptr(60, 400, HX, 410)) +
      frag(2, term(600, 80, 360, ['s1 = hello, s2 = hello'], { title: 'output', s: 16 }) + cap(600, 190, 'clone: visible, and maybe costly', { s: 16, c: 'a' })) });

  add({ s: 5, ti: 'Copy: values that live on the stack', b: '18',
    tech: 'Rust panel: let x = 5; let y = x; println!("x = {x}, y = {y}"); with output x = 5, y = 5. Step 1: card "Copy: assigning copies, the original stays valid". Step 2: green chips u32 · i64 · bool · f64 · char · (i32, i32); a rose chip (i32, String) "moves".',
    mo: ['Integers are never moved.', 'The Copy trait.', 'Which types are Copy.'],
    vo: "But wait. With integers, setting y to x left x perfectly usable, and there was no clone. Why? {s1} Types like integers have a known size and live entirely on the stack, so a copy is quick, and there's no difference between deep and shallow. Rust marks such types with a special trait called Copy. If a type is Copy, assigning it copies it, and the original stays valid. {s2} The Copy types include all the integer types, like u32; bool; the floating-point types, like f64; char; and tuples, as long as everything inside is Copy. A tuple of two i32s is Copy. A tuple of an i32 and a String is not, so it moves.",
    why: 'Why integers never move.',
    svg: () => hd('Copy') + rcode(40, 80, 440, ['let x = 5;', 'let y = x;', 'println!("x = {x}, y = {y}");'], { s: 17 }) + term(520, 80, 300, ['x = 5, y = 5'], { title: 'output', s: 16 }) +
      frag(1, box(40, 230, 920, 70, 'c', { fo: 0.08 }) + t(60, 262, 'Copy', { s: 20, m: 1, c: 'c', w: 700 }) + t(140, 262, 'assigning makes a copy, and the original stays valid', { s: 18 }) + cap(60, 288, 'only for types stored entirely on the stack')) +
      frag(2, ['u32', 'i64', 'bool', 'f64', 'char', '(i32, i32)'].map((l, i) => pill(40 + i * 140, 340, l, 'g', { s: 17, w: 120 })).join('') +
        pill(40, 400, '(i32, String)', 'r', { s: 17, w: 160 }) + t(220, 421, 'moves: one part is not Copy', { s: 16, c: 'r' })) });

  add({ s: 5, ti: 'Pause: which ones still work?', b: '19',
    tech: 'Gold question card: "let b = a;  then use a. For which type of a does it compile?" Four rows: a: i32 · a: (f64, char) · a: String · a: (i32, String). Ring top right. Step 1: green ✓ on the first two, rose ✗ on the last two, note "one non-Copy part is enough to move".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. After b is set to a, you use a again. For which of these types of a does that still compile? An i32. A tuple of an f64 and a char. A String. Or a tuple of an i32 and a String. <gap 4> {s1} The first two. An i32 is Copy, and so is a tuple whose parts are all Copy. A String moves. And the tuple with a String inside moves too, because one part that isn't Copy is enough. The compiler gives the same error as before: borrow of moved value.",
    why: 'Checks the Copy rule, including the tuple case.',
    svg: () => hd('Your turn') + pz() + box(80, 100, 790, 90, 'a', { fo: 0.07 }) + rl(110, 140, 'let b = a;   // then use a', { s: 22 }) + t(110, 175, 'For which type of a does it still compile?', { s: 19, w: 600 }) +
      ['a: i32', 'a: (f64, char)', 'a: String', 'a: (i32, String)'].map((l, i) => rl(140, 250 + i * 56, l, { s: 22 })).join('') +
      frag(1, check(90, 252, 'g', 30) + check(90, 308, 'g', 30) + cross(90, 364, 'r', 30) + cross(90, 420, 'r', 30) +
        t(520, 250, 'Copy', { s: 18, c: 'g' }) + t(520, 306, 'all parts are Copy', { s: 18, c: 'g' }) + t(520, 362, 'moved', { s: 18, c: 'r' }) + t(520, 418, 'one non-Copy part is enough', { s: 18, c: 'r' })) });

  add({ s: 5, ti: 'Copy and drop do not mix', b: '20',
    tech: 'Rust panel: #[derive(Clone, Copy)] struct Handle(u32); impl Drop for Handle { fn drop(&mut self) {} }. Step 1: terminal with the real error E0184 "the trait `Copy` cannot be implemented for this type; the type has a destructor", "`Copy` not allowed on types with destructors".',
    mo: ['Copy, plus a drop.', 'Refused.'],
    vo: "One more rule about Copy. A type that needs something done when it's dropped, like freeing memory, can't be Copy. Here's a small type that asks for both. {s1} The compiler refuses, with error E0184: the trait Copy cannot be implemented for this type, because the type has a destructor. That makes sense. If copies were made freely, which one would run the clean-up, and how many times?",
    why: 'Copy is only for values with nothing to clean up.',
    svg: () => hd('Copy and drop do not mix') + rcode(40, 90, 520, ['#[derive(Clone, Copy)]', 'struct Handle(u32);', '', 'impl Drop for Handle {', '    fn drop(&mut self) {}', '}'], { s: 18 }) +
      frag(1, term(40, 330, 920, ["{r|error[E0184]}: the trait `Copy` cannot be implemented for this type;", "                the type has a destructor", "2 | struct Handle(u32);", "  |        {r|^^^^^^ `Copy` not allowed on types with destructors}"], { s: 15, title: 'cargo build' })) });

  /* ============ S6 · Functions ============ */
  const FN1 = ['fn main() {', '    let s = String::from("hello");', '    takes_ownership(s);', '    let x = 5;', '    makes_copy(x);', '}', '', 'fn takes_ownership(some_string: String) {', '    println!("{some_string}");', '}', '', 'fn makes_copy(some_integer: i32) {', '    println!("{some_integer}");', '}'];
  add({ s: 6, ti: 'Passing a value moves it', b: '21',
    tech: 'Rust panel with main, takes_ownership and makes_copy (size 15). Step 1: takes_ownership(s) lit lilac; note right "s moves in; no longer valid in main". Step 2: makes_copy(x) lit teal; "x is copied: i32 is Copy". Step 3: the closing brace of takes_ownership lit green, "some_string dropped: memory freed"; main\'s brace dim, "x goes; s was moved, nothing happens".',
    mo: ['Calling with a String.', 'The String moves in.', 'An integer is copied.', 'Where things are dropped.'],
    vo: "Passing a value to a function works just like assigning it: the value either moves or is copied. {s1} Here, s is passed to takes ownership. Its value moves into the parameter, some string, so s is no longer valid in main. Use it after the call, and the program won't compile. {s2} x is passed to makes copy, but an i32 is Copy, so x is copied, and you can keep using it. {s3} Now the drops. some string goes out of scope at the end of takes ownership, so that's where the String's memory is freed. At the end of main, x goes out of scope, and so does s, but s was moved, so nothing happens.",
    why: 'Function calls follow the same rules as assignment.',
    svg: () => {
      const s = 15;
      return hd('Passing a value moves it') + rcode(40, 70, 520, FN1, { s }) +
        frag(1, markL(40, 70, s, 2, FN1[2], 'v') + t(600, rY(70, s, 2) + 5, 's moves in: no longer valid in main', { s: 16, c: 'v', w: 600 })) +
        frag(2, markL(40, 70, s, 4, FN1[4], 'c') + t(600, rY(70, s, 4) + 5, 'x is copied: i32 is Copy', { s: 16, c: 'c', w: 600 })) +
        frag(3, mark(40, 70, s, 9, 0, 1, 'g') + t(600, rY(70, s, 9) + 5, 'some_string dropped: memory freed', { s: 16, c: 'g', w: 600 }) +
          mark(40, 70, s, 5, 0, 1, 'd') + t(600, rY(70, s, 5) + 5, 'x goes; s was moved, nothing happens', { s: 16, c: 'd' }));
    } });

  const FN2 = ['fn main() {', '    let s1 = gives_ownership();', '    let s2 = String::from("hello");', '    let s3 = takes_and_gives_back(s2);', '}', '', 'fn gives_ownership() -> String {', '    let some_string = String::from("yours");', '    some_string', '}', '', 'fn takes_and_gives_back(a_string: String) -> String {', '    a_string', '}'];
  add({ s: 6, ti: 'Returning moves it out', b: '22',
    tech: 'Rust panel with main, gives_ownership and takes_and_gives_back (size 15). Right: a chain of pills, "yours" (some_string) → s1. Step 1: a second chain s2 → a_string → s3. Step 2: end-of-main card: s3 dropped ✓, s1 dropped ✓, s2 moved (dim).',
    mo: ['Returning moves out.', 'In, and back out.', 'At the end of main.'],
    vo: "Returning a value moves it too. gives ownership makes a String, yours, and returns it, so ownership moves out of the function and into s1. {s1} takes and gives back takes s2, which moves in as a string, and then returns it, which moves it out again, into s3. {s2} At the end of main, s3 and s1 are dropped and freed. s2 was moved, so nothing happens to it. The pattern is the same every time: assigning moves a value, and a value with heap data is dropped when its owner leaves scope, unless it was moved somewhere else first.",
    why: 'Ownership travels both ways through a call.',
    svg: () => hd('Returning moves it out') + rcode(40, 70, 560, FN2, { s: 15 }) +
      pill(640, 100, 'some_string', 'v', { s: 15 }) + arr(770, 116, 830, 116, 'v') + pill(840, 100, 's1', 'g', { s: 15, w: 70 }) +
      frag(1, pill(640, 180, 's2', 'a', { s: 15, w: 60 }) + arr(704, 196, 744, 196, 'v') + pill(750, 180, 'a_string', 'v', { s: 15 }) + arr(856, 196, 890, 196, 'v') + pill(895, 180, 's3', 'g', { s: 15, w: 60 })) +
      frag(2, box(640, 270, 320, 160, 'g', { fo: 0.06 }) + t(660, 302, 'end of main', { s: 17, w: 700 }) + t(660, 338, 's3  dropped, freed', { s: 16, m: 1, c: 'g' }) + t(660, 368, 's1  dropped, freed', { s: 16, m: 1, c: 'g' }) + t(660, 398, 's2  moved: nothing', { s: 16, m: 1, c: 'd' })) });

  const FN3 = ['fn main() {', '    let s1 = String::from("hello");', '    let (s2, len) = calculate_length(s1);', '    println!("The length of \'{s2}\' is {len}.");', '}', '', 'fn calculate_length(s: String) -> (String, usize) {', '    let length = s.len();', '    (s, length)', '}'];
  add({ s: 6, ti: 'Handing it back is tedious', b: '23',
    tech: 'Rust panel: main and calculate_length returning (String, usize) (size 16). Step 1: (s2, len), (String, usize) and (s, length) lit rose with the note "returned only to give it back"; green banner "use a value without owning it?".',
    mo: ['Give it back with the answer.', 'Too much ceremony.'],
    vo: "So what if a function only needs to look at a value? Under these rules, it would have to give it back. Here, calculate length takes the String, measures it, and returns a tuple: the String itself, plus its length, so that main can carry on using it. {s1} It works. But it's a lot of ceremony for something you'd do all the time. Rust has a feature for exactly this: letting a function use a value without taking ownership of it. It's called borrowing.",
    why: 'Motivates references.',
    svg: () => {
      const s = 16;
      return hd('Handing it back is tedious') + rcode(40, 80, 720, FN3, { s }) +
        frag(1, markIn(40, 80, s, 2, FN3[2], '(s2, len)', 'r') + markIn(40, 80, s, 6, FN3[6], '(String, usize)', 'r') + markIn(40, 80, s, 8, FN3[8], '(s, length)', 'r') +
          t(780, 300, 'returned only', { s: 17, c: 'r' }) + t(780, 324, 'to give it back', { s: 17, c: 'r' }) +
          box(40, 430, 920, 64, 'g', { fo: 0.1, l: 'use a value without owning it?', ls: 22 }));
    } });

  /* ============ S7 · Outro ============ */
  add({ s: 7, ti: 'One owner', b: '24',
    tech: 'A green card: "one owner · dropped when it goes out of scope · freed once, at a place you can see". Step 1: three chips: move (lilac) "assign or pass: the old name is done", clone (gold) "a real copy, on purpose", Copy (teal) "stack-only values are copied". Step 2: title "One Owner at a Time".',
    mo: ['The rules.', 'Move, clone, Copy.', 'One owner at a time.'],
    vo: "Here's the whole picture. Every value has one owner, and when the owner goes out of scope, the value is dropped and its memory is freed: once, and at a place you can see in the code. {s1} Assigning or passing a value moves it, and the old name can't be used any more. Call clone when you want a real copy. And small values that live on the stack are Copy, so they're simply copied. {s2} One owner at a time. The compiler checks it all, and nothing extra runs while your program does.",
    why: 'The takeaway in one picture.',
    svg: () => box(80, 70, 840, 110, 'g', { fo: 0.08 }) + t(500, 115, 'one owner  ·  dropped when it goes out of scope', { a: 'middle', s: 24, c: 'g', w: 700 }) + t(500, 152, 'freed once, at a place you can see', { a: 'middle', s: 19 }) +
      frag(1, [['move', 'v', 'assign or pass: the old name is done'], ['clone', 'a', 'a real copy, on purpose'], ['Copy', 'c', 'stack-only values are copied']].map(([h, c, l], i) =>
        box(80 + i * 290, 220, 260, 120, c, { fo: 0.08 }) + t(210 + i * 290, 262, h, { a: 'middle', s: 24, m: 1, c, w: 700 }) + t(210 + i * 290, 300, l, { a: 'middle', s: 15 })).join('')) +
      frag(2, t(500, 450, 'One Owner at a Time', { a: 'middle', s: 48, c: 'g', w: 800 })) });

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
