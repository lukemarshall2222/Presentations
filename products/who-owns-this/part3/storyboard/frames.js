/* Storyboard data for "A Window, Not a Copy": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md, Part 3)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   The video stands alone: it never mentions a book, chapter, listing or figure. Every code sample was compiled with rustc 1.98.1. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, check, cross, ring, R_, C_, PA, cells, col, MW } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'An index', fam: 'pe' },
    { id: 'S2', name: 'String slices', fam: 'em' },
    { id: 'S3', name: 'Caught', fam: 'ac' },
    { id: 'S4', name: 'Slices everywhere', fam: 'ge' },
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

  const HW = [...'hello world'].map(ch => ch === ' ' ? '␣' : ch);
  const cellX = (hx, i) => hx + i * (CW + CG);
  const brace = (hx, i0, i1, y, c, l) => PA(`M${cellX(hx, i0) + 2} ${y} L${cellX(hx, i0) + 2} ${y + 12} L${cellX(hx, i1) - CG - 2} ${y + 12} L${cellX(hx, i1) - CG - 2} ${y}`, c, { sw: 2.5 }) +
    (l ? t((cellX(hx, i0) + cellX(hx, i1) - CG) / 2, y + 38, l, { a: 'middle', s: 17, c, w: 700, m: 1 }) : '');

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'The first word', b: '1',
    tech: 'Header "a small task". Card: "write a function that takes a string of words separated by spaces and returns the first word". Step 1: two examples as byte rows: "hello world" → bracket under "hello"; "goodbye" (no space) → bracket under the whole word. Step 2: rose question "but what should it return?"',
    mo: ['A small task.', 'Two examples.', 'Return what?'],
    vo: "Here's a small programming problem. Write a function that takes a string of words separated by spaces, and returns the first word it finds. {s1} Given hello world, it should give back hello. And if there's no space at all, the whole string is one word, so it should give back the whole thing. {s2} The function only needs to look at the string, so it can borrow it rather than own it. But what should it return? That turns out to be the interesting part.",
    why: 'A concrete problem that slices will solve.',
    svg: () => t(40, 50, 'a small task', { s: 24, w: 800 }) + box(60, 90, 880, 80, 'i', { fo: 0.04 }) +
      t(80, 124, 'take a string of words separated by spaces,', { s: 21, w: 600 }) + t(80, 154, 'and return the first word', { s: 21, w: 600 }) +
      frag(1, heap(160, 250, HW) + brace(160, 0, 5, 298, 'v', '"hello"') + t(60, 278, 'in:', { s: 17, c: 'd' }) +
        heap(160, 400, [...'goodbye']) + brace(160, 0, 7, 448, 'v', '"goodbye": no space, all of it') + t(60, 428, 'in:', { s: 17, c: 'd' })) +
      frag(2, t(700, 300, 'but what', { s: 26, c: 'r', w: 800 }) + t(700, 336, 'should it return?', { s: 26, c: 'r', w: 800 })) });

  add({ s: 0, ti: 'Title: A Window, Not a Copy', b: '2',
    tech: 'Title "A Window, Not a Copy", subtitle "slices: references to part of a value". Step 1: five numbered stops: an index · it goes stale · slices · caught · &str everywhere.',
    mo: ['A Window, Not a Copy.', 'Five stops.'],
    vo: "The answer is a slice: a reference to part of a value. {s1} First, we'll try returning a number, the position where the word ends, and see how that goes wrong. Then string slices, and how they fix it, so that a bug that used to show up at run time becomes a compile error. And finally, why slices turn up all over Rust: in string literals, in function parameters, and in arrays.",
    why: 'Title and road map.',
    svg: () => t(500, 190, 'A Window, Not a Copy', { a: 'middle', s: 54, w: 800 }) + t(500, 236, 'slices: references to part of a value', { a: 'middle', s: 20, c: 'd' }) +
      frag(1, ['an index', 'it goes stale', 'slices', 'caught', '&str everywhere'].map((l, i) => {
        const x = 110 + i * 195, c = ['a', 'r', 'v', 'g', 'c'][i];
        return C_(x, 340, 26, c, 0.15, { sw: 2.5 }) + t(x, 349, String(i + 1), { a: 'middle', s: 22, c, w: 800 }) + t(x, 400, l, { a: 'middle', s: 16, w: 600 }) +
          (i < 4 ? arr(x + 32, 340, x + 163, 340, 'd', { sw: 1.8 }) : '');
      }).join('')) });

  /* ============ S1 · An index ============ */
  const FW = ['fn first_word(s: &String) -> usize {', '    let bytes = s.as_bytes();', '', '    for (i, &item) in bytes.iter().enumerate() {', "        if item == b' ' {", '            return i;', '        }', '    }', '', '    s.len()', '}'];
  add({ s: 1, ti: 'First try: return an index', b: '3',
    tech: 'Rust panel (size 16): first_word(s: &String) -> usize. Notes right, one per step: 1 as_bytes lit: "the String as an array of bytes"; 2 iter().enumerate() lit: "each byte, with its index: (i, &item)"; 3 b\' \' lit: "the byte for a space" and return i; 4 s.len() lit: "no space: the whole length".',
    mo: ['Return a position.', 'Look at the bytes.', 'Each with its index.', 'Stop at a space.', 'Or the whole length.'],
    vo: "Without slices, the natural thing to return is a number: the index where the first word ends, at the space. {s1} To look at the string byte by byte, as bytes turns it into an array of bytes. {s2} Then iter goes through them, and enumerate pairs each one with its index, as a tuple: i is the index, and item is a reference to the byte, which the ampersand in the pattern unpacks. {s3} If the byte is a space, written b followed by a space in single quotes, we return its index. {s4} If we never find one, the whole string is the word, so we return its length.",
    why: 'The index-returning version, read slowly.',
    svg: () => {
      const s = 16, y0 = 70;
      return hd('First try: return an index') + rcode(40, y0, 560, FW, { s }) + markIn(40, y0, s, 0, FW[0], 'usize', 'a') +
        frag(1, markIn(40, y0, s, 1, FW[1], 's.as_bytes()', 'b') + t(640, rY(y0, s, 1) + 6, 'the String as bytes', { s: 17, c: 'b', w: 700 })) +
        frag(2, markIn(40, y0, s, 3, FW[3], 'bytes.iter().enumerate()', 'v') + markIn(40, y0, s, 3, FW[3], '(i, &item)', 'v') + t(640, rY(y0, s, 3) + 6, 'each byte, with its index', { s: 17, c: 'v', w: 700 })) +
        frag(3, markIn(40, y0, s, 4, FW[4], "b' '", 'a') + markIn(40, y0, s, 5, FW[5], 'return i;', 'a') + t(640, rY(y0, s, 4) + 6, 'a space: return where it is', { s: 17, c: 'a', w: 700 })) +
        frag(4, markIn(40, y0, s, 9, FW[9], 's.len()', 'g') + t(640, rY(y0, s, 9) + 6, 'no space: the whole length', { s: 17, c: 'g', w: 700 }));
    } });

  add({ s: 1, ti: 'Walking the bytes', b: '4',
    tech: 'The bytes of "hello world" with indices 0–10. Step 1: a gold cursor "i" steps across h e l l o (each cell ticked green: "not a space"). Step 2: it stops at index 5, the space, ringed gold; result card "first_word returns 5".',
    mo: ['Eleven bytes.', 'Not a space, not a space…', 'Index 5.'],
    vo: "Let's run it on hello world. That's eleven bytes, at positions zero to ten. {s1} The loop starts at zero: h, not a space. e, not a space. And so on, through the l's and the o. {s2} At position five, it finds the space, and returns five. So first word of hello world is five: the word is the bytes before position five. That's correct. The trouble is what happens next.",
    why: 'The index, made concrete.',
    svg: () => {
      const hx = 160, hy = 200;
      return hd('Walking the bytes') + heap(hx, hy, HW) +
        frag(1, [0, 1, 2, 3, 4].map(i => check(cellX(hx, i) + CW / 2, hy + 80, 'g', 24)).join('') + t(hx, hy + 120, 'not a space', { s: 16, c: 'g' }) + arr(cellX(hx, 4) + CW / 2, hy - 60, cellX(hx, 4) + CW / 2, hy - 24, 'a', { sw: 2 })) +
        frag(2, R_(cellX(hx, 5) - 3, hy - 3, CW + 6, 46, 'a', 0.25, { rx: 8, sw: 2.5 }) + arr(cellX(hx, 5) + CW / 2, hy - 60, cellX(hx, 5) + CW / 2, hy - 24, 'a', { sw: 2.5 }) +
          t(cellX(hx, 5) + CW / 2, hy - 70, 'i = 5', { a: 'middle', s: 18, c: 'a', w: 700, m: 1 }) +
          box(260, 400, 480, 70, 'a', { fo: 0.08 }) + rl(290, 444, 'first_word(&s)  ⇒  5', { s: 22 }));
    } });

  const ST = ['fn main() {', '    let mut s = String::from("hello world");', '', '    let word = first_word(&s); // word is 5', '', '    s.clear(); // s is now ""', '', '    // word is still 5, but it means nothing now', '}'];
  add({ s: 1, ti: 'The index goes stale', b: '5',
    tech: 'Rust panel: word = first_word(&s); s.clear(); comment "word is still 5, but it means nothing now". Right: before, the "hello world" bytes with 5 marked; step 1: after clear, an empty dashed box "s: empty", and a gold "word = 5" pill with a rose "?" — "compiles without a word of complaint". Step 2: a second card: fn second_word(s: &String) -> (usize, usize) "two loose numbers to keep in sync".',
    mo: ['Five, saved.', 'The String is emptied.', 'Worse with two.'],
    vo: "Here, main saves the result, five, in word. {s1} Then it calls clear, which empties the String. word still holds five, but five no longer means anything: there's no word there any more. And this program compiles without a single complaint, because word is just a number, with no connection to s. Keeping them in sync is up to you. {s2} And it gets worse. A function for the second word would need to return two numbers, a start and an end, both of which can go stale in the same way.",
    why: 'The bug slices exist to prevent.',
    svg: () => {
      const s = 16, y0 = 70, hx = 640;
      return hd('The index goes stale') + rcode(40, y0, 560, ST, { s }) + markIn(40, y0, s, 3, ST[3], 'word', 'a') +
        fragOut(1, heap(hx, 110, [...'hello'].concat(['␣', 'w']), { c: 'b' }) + t(hx, 190, '… and 4 more', { s: 14, c: 'd' })) +
        frag(1, markIn(40, y0, s, 5, ST[5], 's.clear();', 'r') + box(hx, 110, 300, 40, 'b', { fo: 0.02, dash: 1, l: 's: empty', ls: 16, lc: 'd' }) +
          pill(hx, 220, 'word = 5', 'a', { s: 18, w: 140 }) + t(hx + 160, 245, '?', { s: 30, c: 'r', w: 800 }) + t(hx, 300, 'compiles without complaint', { s: 18, c: 'r', w: 700 })) +
        frag(2, rcode(40, 360, 600, ['fn second_word(s: &String) -> (usize, usize) {'], { s: 16 }) + t(40, 440, 'two loose numbers to keep in sync with s', { s: 18, c: 'r' }));
    } });

  add({ s: 1, ti: 'Pause: what happens?', b: '6',
    tech: 'Card: word = 5, s = "" (empty). Question: "What does &s[0..word] do?" Ring top right. Step 1: the answer: "it compiles, then panics when run" and a terminal with the real panic: "end byte index 5 is out of bounds for string of length 0".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. Suppose that, after the String has been emptied, you use word to take the first five bytes of s, using the slice syntax we're about to meet. word is five, and s is empty. What happens? <gap 4> {s1} It compiles, because nothing ties word to s. But when it runs, the program panics: end byte index five is out of bounds for a string of length zero. At least it stops, rather than reading garbage. But the bug is only found when that line actually runs, maybe in front of a user.",
    why: 'Shows the stale index failing late.',
    svg: () => hd('Your turn') + pz() + box(60, 100, 820, 110, 'a', { fo: 0.07 }) + rl(90, 145, 'word == 5      s == ""', { s: 21 }) + t(90, 186, 'What does &s[0..word] do?', { s: 21, w: 700, c: 'a' }) +
      frag(1, t(60, 270, 'it compiles, then panics when it runs', { s: 22, c: 'r', w: 700 }) +
        term(60, 300, 880, ["thread 'main' panicked at src/main.rs:14:15:", '{r|end byte index 5 is out of bounds for string of length 0}'], { s: 16, title: 'cargo run' }) +
        t(60, 460, 'found only when that line runs', { s: 18, c: 'd' })) });

  /* ============ S2 · String slices ============ */
  add({ s: 2, ti: 'String slices', b: '7',
    tech: 'Rust panel: let s = String::from("hello world"); let hello = &s[0..5]; let world = &s[6..11];. Diagram: stack s (ptr, len 11, capacity 11) → heap "hello world"; step 1: stack hello (ptr, len 5) → index 0, bracket "0..5"; step 2: stack world (ptr, len 5) → index 6, bracket "6..11"; note "start included, end not: len = end − start".',
    mo: ['A String.', 'A slice of it.', 'Another slice.'],
    vo: "A string slice is a reference to part of a String. Here's s, holding hello world. {s1} Ampersand s, with zero dot dot five in square brackets, is a slice of the bytes from zero up to five. The start is included, and the end isn't. So hello is a pointer to byte zero, and a length of five. {s2} And world is the slice from six to eleven: a pointer to byte six, and again a length of five. No text is copied. A slice is a window onto the String's own bytes.",
    why: 'The core idea, drawn.',
    svg: () => {
      const hx = 400, hy = 140;
      return hd('String slices') + rcode(40, 440, 460, ['let s = String::from("hello world");', 'let hello = &s[0..5];', 'let world = &s[6..11];'], { s: 16 }) +
        lbl(40, 86, 'stack', 'a') + stk(40, 100, 's', [['ptr', '•'], ['len', '11'], ['capacity', '11']]) + lbl(hx, hy - 34, 'heap', 'b') + heap(hx, hy, HW) + ptr(40, 100, hx, hy) +
        frag(1, stk(40, 260, 'hello', [['ptr', '•'], ['len', '5']], { c: 'v' }) + arr(40 + SW - 24, ptrY(260), cellX(hx, 0) + CW / 2, hy + 44, 'v', { sw: 2.2 }) + brace(hx, 0, 5, hy + 52, 'v', '0..5')) +
        frag(2, stk(270, 290, 'world', [['ptr', '•'], ['len', '5']], { c: 'v' }) + arr(270 + SW - 24, ptrY(290), cellX(hx, 6) + CW / 2, hy + 44, 'v', { sw: 2.2 }) + brace(hx, 6, 11, hy + 52, 'v', '6..11') +
          t(560, 470, 'start included, end not', { s: 18, w: 700 }) + t(560, 498, 'len = end − start', { s: 18, m: 1, c: 'd' }));
    } });

  add({ s: 2, ti: 'Range shorthand', b: '8',
    tech: 'Three rows, each "long form  ==  short form" in Rust: &s[0..2] == &s[..2] · &s[3..len] == &s[3..] · &s[0..len] == &s[..]; each lands with a bracket on the "hello world" bytes above.',
    mo: ['The bytes.', 'From the start.', 'To the end.', 'All of it.'],
    vo: "The range syntax has some shorthand. {s1} If the slice starts at zero, you can leave the zero out: dot dot two means the same as zero dot dot two. {s2} If it runs to the end of the String, you can leave out the end: three dot dot means from three to the length. {s3} And leave out both, and you get a slice of the whole String.",
    why: 'Reading the common forms.',
    svg: () => {
      const hx = 260, hy = 100;
      const row = (y, a, b) => rl(140, y, a, { s: 22 }) + t(480, y, '=', { s: 22, c: 'd', a: 'middle' }) + rl(540, y, b, { s: 22 });
      return hd('Range shorthand') + heap(hx, hy, HW) +
        frag(1, brace(hx, 0, 2, hy + 48, 'v') + row(260, '&s[0..2]', '&s[..2]')) +
        frag(2, brace(hx, 3, 11, hy + 48, 'c') + row(340, '&s[3..len]', '&s[3..]')) +
        frag(3, row(420, '&s[0..len]', '&s[..]') + t(140, 470, 'with let len = s.len();', { s: 16, c: 'd' }));
    } });

  add({ s: 2, ti: 'Slices cut at characters', b: '9',
    tech: 'The String "héllo" as bytes: h | é (2 bytes, cells 1–2 joined by a bracket) | l l o; indices 0–5. Step 1: a rose cut line between bytes 1 and 2; terminal with the real panic "end byte index 2 is not a char boundary; it is inside \'é\' (bytes 1..3 of string)". Step 2: note "slice boundaries must fall between characters; the examples here stay in plain ASCII".',
    mo: ['Bytes, not letters.', 'A cut inside a character.', 'Cut between characters.'],
    vo: "One caution. Slice ranges count bytes, not letters, and Rust strings hold UTF-8 text, where some characters take more than one byte. Take hello, spelled with an accent on the e. That accented e takes two bytes, at positions one and two. {s1} Try to slice from zero to two, and the cut falls inside the accented e. The program panics: end byte index two is not a char boundary. {s2} A slice has to start and end between characters. To keep things simple, the examples here stick to plain ASCII text, where every character is one byte.",
    why: 'Slices are byte ranges, with a safety check.',
    svg: () => {
      const hx = 300, hy = 130;
      return hd('Slices cut at characters') + heap(hx, hy, ['h', 'é', '', 'l', 'l', 'o']) + PA(`M${cellX(hx, 1) + 2} ${hy + 52} L${cellX(hx, 1) + 2} ${hy + 64} L${cellX(hx, 3) - CG - 2} ${hy + 64} L${cellX(hx, 3) - CG - 2} ${hy + 52}`, 'a', { sw: 2.5 }) +
        t((cellX(hx, 1) + cellX(hx, 3)) / 2, hy + 90, 'é: two bytes', { a: 'middle', s: 16, c: 'a', w: 700 }) +
        frag(1, line(cellX(hx, 2) - CG / 2, hy - 30, cellX(hx, 2) - CG / 2, hy + 70, 'r', { sw: 3, dash: 1 }) + rl(hx + 320, hy + 28, '&s[0..2]', { s: 20 }) +
          term(60, 270, 880, ["thread 'main' panicked at src/main.rs:3:15:", "{r|end byte index 2 is not a char boundary; it is inside 'é' (bytes 1..3 of string)}"], { s: 15, title: 'cargo run' })) +
        frag(2, t(60, 430, 'cut between characters, never inside one', { s: 20, w: 700 }) + t(60, 462, 'the examples here use plain ASCII: one byte per character', { s: 17, c: 'd' }));
    } });

  /* ============ S3 · Caught ============ */
  const FS = ['fn first_word(s: &String) -> &str {', '    let bytes = s.as_bytes();', '', '    for (i, &item) in bytes.iter().enumerate() {', "        if item == b' ' {", '            return &s[0..i];', '        }', '    }', '', '    &s[..]', '}'];
  add({ s: 3, ti: 'first_word returns a slice', b: '10',
    tech: 'Rust panel: first_word(s: &String) -> &str, with return &s[0..i] and &s[..]. Step 1: -> &str lit lilac, note "the type of a string slice"; step 2: the two return lines lit green, note "the word itself, tied to s". Right: the hello world bytes with a lilac bracket over 0..5.',
    mo: ['Return a slice.', 'The type: &str.', 'Tied to the String.'],
    vo: "Now let's rewrite first word to return a slice. {s1} The type of a string slice is written ampersand str. {s2} The loop is the same, but when it finds the space, it returns a slice from the start up to that index, and if there's no space, a slice of the whole thing. What comes back is the word itself: a pointer into s and a length. Because it's a reference to s, the compiler knows it depends on s. A second word function would work the same way.",
    why: 'The slice-returning version.',
    svg: () => {
      const s = 16, y0 = 70, hx = 660;
      return hd('first_word returns a slice') + rcode(40, y0, 560, FS, { s }) +
        frag(1, markIn(40, y0, s, 0, FS[0], '&str', 'v') + t(640, rY(y0, s, 0) + 6, '&str: a string slice', { s: 18, c: 'v', w: 700, m: 0 })) +
        frag(2, markIn(40, y0, s, 5, FS[5], '&s[0..i]', 'g') + markIn(40, y0, s, 9, FS[9], '&s[..]', 'g') +
          heap(hx - 20, 260, [...'hello'].concat(['␣', 'w'])) + brace(hx - 20, 0, 5, 308, 'v', '"hello"') + t(640, 400, 'the word itself,', { s: 18, w: 700 }) + t(640, 428, 'and it borrows from s', { s: 18, c: 'v', w: 700 }));
    } });

  const CA = ['fn main() {', '    let mut s = String::from("hello world");', '', '    let word = first_word(&s);', '', '    s.clear(); // error!', '', '    println!("the first word is: {word}");', '}'];
  add({ s: 3, ti: 'The stale bug, caught', b: '11',
    tech: 'Rust panel: word = first_word(&s); s.clear(); println! word. Step 1: terminal with the real error E0502: "immutable borrow occurs here" at &s, "mutable borrow occurs here" at s.clear(), "immutable borrow later used here" at {word}. Step 2: note "clear needs &mut s; word is still reading s".',
    mo: ['The same bug.', 'Refused.', 'Why.'],
    vo: "Now try the same bug again: take the first word, clear the String, then print the word. {s1} This time it doesn't compile. Error E0502: cannot borrow s as mutable because it is also borrowed as immutable. {s2} It's the borrowing rule from before. word is a reference into s, and it's used in the print at the end. clear has to change the String, so it needs a mutable reference, and you can't have one while an immutable one is still in use. The bug that used to show up at run time, or not at all, is now caught before the program can even run.",
    why: 'The payoff: the borrow checker sees the slice.',
    svg: () => {
      const s = 15, y0 = 70;
      return hd('The stale bug, caught') + rcode(40, y0, 560, CA, { s }) + markIn(40, y0, s, 5, CA[5], 's.clear();', 'r') +
        frag(1, term(40, 308, 920, [
          "{r|error[E0502]}: cannot borrow `s` as mutable because it is also borrowed as immutable",
          "16 |     let word = first_word(&s);",
          "   |                           {r|-- immutable borrow occurs here}",
          "18 |     s.clear(); // error!",
          "   |     {r|^^^^^^^^^ mutable borrow occurs here}",
          "20 |     println!(\"the first word is: {word}\");",
          "   |                                   {r|---- immutable borrow later used here}"], { s: 14, title: 'cargo build' })) +
        frag(2, t(640, 110, 'clear needs &mut s', { s: 18, c: 'r', w: 700 }) + t(640, 140, 'but word still reads s', { s: 18, c: 'v', w: 700 }) + t(640, 190, 'caught before it runs', { s: 20, c: 'g', w: 700 }));
    } });

  const CB = ['let mut s = String::from("hello world");', '', 'let word = first_word(&s);', 'println!("the first word is: {word}");', 's.clear();'];
  add({ s: 3, ti: 'Pause: swap two lines', b: '12',
    tech: 'Rust panel: the same program with the println! moved above s.clear(). Question: "Does it compile now?" Ring top right. Step 1: green ✓ "yes": word\'s span bar ends at the println, before clear; output "the first word is: hello".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. Same program, but the print now comes before the call to clear. Does it compile? <gap 4> {s1} Yes. word is last used in the print, so its borrow ends there, before clear needs its mutable reference. The two borrows don't overlap. It prints: the first word is hello. And then the String is emptied, with no slice left pointing into it.",
    why: 'Checks the last-use rule with a slice.',
    svg: () => {
      const s = 18, y0 = 90;
      return hd('Your turn') + pz() + rcode(40, y0, 560, CB, { s }) + box(620, 230, 300, 76, 'a', { fo: 0.08, l: 'Does it compile now?', ls: 21 }) +
        frag(1, R_(615, rY(y0, s, 2) - 10, 12, rY(y0, s, 3) - rY(y0, s, 2) + 20, 'v', 0.6, { rx: 4, sw: 0 }) + t(640, rY(y0, s, 2) + 20, "word's borrow ends here", { s: 17, c: 'v', w: 700 }) +
          check(80, 400, 'g', 44) + t(120, 400, 'yes: no overlap', { s: 22, c: 'g', w: 700 }) + term(60, 430, 560, ['the first word is: hello'], { title: 'output' }));
    } });

  /* ============ S4 · &str everywhere ============ */
  add({ s: 4, ti: 'String literals are slices', b: '13',
    tech: 'Rust: let s = "Hello, world!"; with the type annotation &str lit lilac. Diagram: stack s (ptr, len 13) → a slate block "inside the program file: Hello, world!" labelled "read-only". Step 1: note "a slice of text stored in the program: that\'s why literals can\'t change".',
    mo: ['A literal.', 'A slice into the program.'],
    vo: "Remember string literals, the text written in quotes, that's stored inside the program itself? Now we can say exactly what they are. The type of s here is ampersand str. {s1} A literal is a slice: a pointer to that text, wherever it sits in the program, and a length. And because ampersand str is an immutable reference, that's why string literals can never be changed.",
    why: 'Connects literals to slices.',
    svg: () => hd('String literals are slices') + rl(60, 130, 'let s: &str = "Hello, world!";', { s: 26 }) +
      lbl(60, 216, 'stack', 'a') + stk(60, 230, 's', [['ptr', '•'], ['len', '13']], { c: 'v' }) +
      box(420, 230, 520, 110, 's', { fo: 0.08 }) + t(440, 262, 'inside the program itself (read-only)', { s: 15, c: 'd' }) + cells(440, 280, [...'Hello, world!'].map(ch => ch === ' ' ? '␣' : ch), { w: 34, h: 40, gap: 3, c: 's', s: 17 }) +
      arr(60 + SW - 24, ptrY(230), 438, 298, 'v', { sw: 2.2 }) +
      frag(1, box(60, 400, 880, 80, 'v', { fo: 0.08 }) + t(80, 434, 'a literal is a &str: a slice of text stored in the program', { s: 19, w: 600 }) + t(80, 464, "an immutable reference, so it can't be changed", { s: 17, c: 'd' })) });

  const PS = ['fn first_word(s: &str) -> &str { … }', '', 'let my_string = String::from("hello world");', 'first_word(&my_string[0..6]);  // a slice of a String', 'first_word(&my_string[..]);    // all of it', 'first_word(&my_string);        // a &String works too', '', 'let my_string_literal = "hello world";', 'first_word(&my_string_literal[0..6]);', 'first_word(my_string_literal); // already a &str'];
  add({ s: 4, ti: 'Take &str, accept more', b: '14',
    tech: 'Rust panel: fn first_word(s: &str) -> &str, then calls with a slice of a String, a whole-String slice, &my_string, a slice of a literal, and the literal itself. Step 1: the signature\'s &str lit lilac; step 2: the String calls lit green; step 3: the literal calls lit green; output: [hello] five times.',
    mo: ['One function, many callers.', 'A better signature.', 'Strings work.', 'Literals work.'],
    vo: "One more improvement. If first word takes ampersand str instead of ampersand String, it can be used on both kinds of text. {s1} The body doesn't change at all. {s2} You can pass a slice of a String, part or all of it. And you can even pass a plain reference to a String, because Rust converts it to a slice for you, a feature called deref coercion. {s3} You can pass slices of literals too, and since a literal already is a string slice, you can pass the literal itself. All of these return hello.",
    why: 'Idiomatic parameters: prefer &str.',
    svg: () => {
      const s = 15, y0 = 70;
      return hd('Take &str, accept more') + rcode(40, y0, 640, PS, { s }) +
        frag(1, markIn(40, y0, s, 0, PS[0], 's: &str', 'v') + t(720, rY(y0, s, 0) + 6, 'a slice parameter', { s: 17, c: 'v', w: 700 })) +
        frag(2, [3, 4, 5].map(k => check(710, rY(y0, s, k) + 8, 'g', 20)).join('') + t(740, rY(y0, s, 5) + 6, 'deref coercion', { s: 15, c: 'd' })) +
        frag(3, [8, 9].map(k => check(710, rY(y0, s, k) + 8, 'g', 20)).join('') +
          term(40, 400, 640, ['[hello] [hello] [hello] [hello] [hello]'], { title: 'output (each result, printed)', s: 15 }));
    } });

  add({ s: 4, ti: 'Other slices', b: '15',
    tech: 'Rust: let a = [1, 2, 3, 4, 5]; let slice = &a[1..3]; assert_eq!(slice, &[2, 3]);. Diagram: an array of five gold cells with indices; a lilac stack entry slice (ptr, len 2) pointing at index 1, bracket 1..3. Step 1: type note "&[i32]". Step 2: card "every slice: a pointer and a length · &str and &[i32] are both 16 bytes".',
    mo: ['An array slice.', 'Its type.', 'The same shape.'],
    vo: "Slices aren't only for strings. Here's an array of five numbers, and a slice of it from one up to three. {s1} Its type is ampersand, then i32 in square brackets: a slice of i32s. And it holds two and three, as the assert confirms. {s2} It works the same way as a string slice: a pointer to the first element, and a length. On a sixty-four bit machine, both kinds of slice take sixteen bytes. You'll see slices of all sorts of collections.",
    why: 'Slices in general.',
    svg: () => {
      const ax = 420, ay = 150;
      return hd('Other slices') + rcode(40, 360, 520, ['let a = [1, 2, 3, 4, 5];', 'let slice = &a[1..3];', 'assert_eq!(slice, &[2, 3]);'], { s: 17 }) +
        lbl(ax, ay - 34, 'a: [i32; 5]', 'a') + heap(ax, ay, ['1', '2', '3', '4', '5'], { c: 'a' }) +
        stk(60, 140, 'slice', [['ptr', '•'], ['len', '2']], { c: 'v' }) + arr(60 + SW - 24, ptrY(140), cellX(ax, 1) + CW / 2, ay + 44, 'v', { sw: 2.2 }) + brace(ax, 1, 3, ay + 52, 'v', '1..3') +
        frag(1, rl(620, 300, 'slice: &[i32]', { s: 22 })) +
        frag(2, box(600, 360, 360, 110, 'v', { fo: 0.08 }) + t(620, 395, 'every slice:', { s: 18, w: 700 }) + t(620, 425, 'a pointer and a length', { s: 18 }) + t(620, 455, '&str, &[i32]: 16 bytes', { s: 16, m: 1, c: 'd' }));
    } });

  /* ============ S5 · Outro ============ */
  add({ s: 5, ti: 'Safe, and checked early', b: '16',
    tech: 'Three cards: ownership (green) "one owner; dropped at the end of its scope" · borrowing (lilac) "many readers or one writer; always valid" · slices (blue) "a view into part of a value". Step 1: banner "memory safety, checked when compiling: no collector, no hand-written frees". Step 2: title "A Window, Not a Copy".',
    mo: ['Three ideas.', 'Checked when compiling.', 'A Window, Not a Copy.'],
    vo: "Ownership, borrowing and slices work together. Every value has one owner, and is cleaned up when the owner goes. References let you use a value without owning it, under rules that rule out data races and dangling pointers. And slices let you refer to part of a value, safely tied to it. {s1} All of it is checked when the program is compiled. No garbage collector, and no hand-written frees. {s2} A window, not a copy.",
    why: 'The whole picture.',
    svg: () => [['ownership', 'g', 'one owner;', 'dropped when it goes'], ['borrowing', 'v', 'many readers or one writer;', 'always valid'], ['slices', 'b', 'a view into part', 'of a value']].map(([h, c, a, b], i) =>
      box(60 + i * 300, 80, 280, 150, c, { fo: 0.08 }) + t(200 + i * 300, 125, h, { a: 'middle', s: 24, c, w: 800 }) + t(200 + i * 300, 170, a, { a: 'middle', s: 16 }) + t(200 + i * 300, 196, b, { a: 'middle', s: 16 })).join('') +
      frag(1, box(60, 270, 880, 80, 'g', { fo: 0.1 }) + t(500, 305, 'memory safety, checked when compiling', { a: 'middle', s: 22, c: 'g', w: 700 }) + t(500, 333, 'no collector, no hand-written frees', { a: 'middle', s: 17 })) +
      frag(2, t(500, 450, 'A Window, Not a Copy', { a: 'middle', s: 48, c: 'g', w: 800 })) });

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
