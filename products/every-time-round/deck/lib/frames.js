/* Storyboard data for "Every Time Round": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md §§ 1–9)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   The video stands alone: it never mentions a guide, documentation, a tutorial or section names. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, check, cross, ring, doc, person,
    R_, C_, PA, lc, codeL, cells, col, MW } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Contracts, in one frame', fam: 'pe' },
    { id: 'S2', name: 'The contract', fam: 'em' },
    { id: 'S3', name: 'Four ways out', fam: 'se' },
    { id: 'S4', name: 'Loop invariants', fam: 'ac' },
    { id: 'S5', name: 'Reading the goals', fam: 'ge' },
    { id: 'S6', name: 'Completing the invariant', fam: 'tr' },
    { id: 'S7', name: 'A for loop', fam: 'er' },
    { id: 'S8', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const RU = '#f0845a'; // Rust
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';

  // Rust, coloured token by token: keywords lilac, types teal, numbers gold, comments dim, lifetimes rust;
  // Creusot: requires gold, ensures green, result lilac, the view operator @ teal
  const RKW = new Set(['fn', 'pub', 'let', 'mut', 'if', 'else', 'return', 'struct', 'enum', 'match', 'impl', 'use', 'mod', 'true', 'false', 'while', 'loop', 'for']);
  const CK = { requires: 'a', ensures: 'g', result: 'v', invariant: 'a' };
  const RTOK = /(\/\/.*$)|('[a-zα-ω]\b)|("(?:[^"\\]|\\.)*")|([A-Za-z_]\w*!?)|(\d+\w*)|(\s+)|(.)/g;
  function rl(x, y, src, o = {}) {
    let out = '', m; RTOK.lastIndex = 0; const S = String(src);
    while ((m = RTOK.exec(S)) && m[0] !== '') {
      const [tok, com, lt, str, id, num] = m; let c = null;
      if (com) c = 'd'; else if (lt) c = RU; else if (str || num) c = 'a'; else if (tok === '@') c = 'c';
      else if (id) { if (CK[id]) c = CK[id]; else if (RKW.has(id)) c = 'v'; else if (/!$/.test(id)) c = 'r'; else if (/^([ui](8|16|32|64|128|size)|bool|Int|[A-Z]\w*)$/.test(id)) c = 'c'; }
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
  const mark = (px, py, s, k, i0, i1, c, top = 16, fo = 0.22) => { const lh = s * 1.45; return R_(px + 16 + i0 * s * MW - 3, py + top + k * lh + 1, (i1 - i0) * s * MW + 6, lh - 2, c, fo, { rx: 4, sw: 1.6 }); };
  const markIn = (px, py, s, k, srcLine, part, c, top = 16) => { const i0 = srcLine.indexOf(part); return mark(px, py, s, k, i0, i0 + [...part].length, c, top); };
  // a terminal: lines in mono; a leading "$ " is dimmed; t()'s {c|…} colour markup works inside lines
  const term = (x, y, w, lines, o = {}) => {
    const s = o.s || 17, lh = s * 1.55, h = o.h || 40 + lines.length * lh;
    return R_(x, y, w, h, 's', 0.04, { rx: 10, sw: 1.6 }) + R_(x, y, w, 26, 's', 0.1, { rx: 10, sw: 0 }) + [0, 1, 2].map(i => C_(x + 16 + i * 14, y + 13, 4.5, 'd', 0.6, { sw: 0 })).join('') +
      t(x + 64, y + 18, o.title || 'terminal', { s: 12, c: 'd', m: 1 }) +
      lines.map((l, i) => t(x + 16, y + 36 + i * lh + s * 0.75, l.startsWith('$ ') ? '{d|$ }' + l.slice(2) : l, { s, m: 1, c: 'i', w: 500 })).join('');
  };
  const tY = (y, s, k) => y + 36 + k * s * 1.55 + s * 0.75;
  // a file tree: [name, depth, tag?, colour?]
  const tree = (x, y, rows, o = {}) => rows.map(([n, dep, tag, c], i) => t(x + dep * 22, y + i * (o.lh || 34), n, { s: o.s || 18, m: 1, c: c || (n.endsWith('/') ? 'b' : 'i'), w: 600 }) +
    (tag ? t(x + (o.tx || 260), y + i * (o.lh || 34), tag, { s: 15, c: 'd' }) : '')).join('');
  // a goal ticket: a label like [integer overflow] and what it checks
  const ticket = (x, y, lab, sub, c = 'a', o = {}) => box(x, y, o.w || 300, 64, c, { fo: 0.08, rx: 6, dash: o.dash }) + t(x + 14, y + 27, lab, { s: 16, m: 1, c, w: 700 }) + t(x + 14, y + 51, sub, { s: 14, m: 1, c: 'i' });


  // the loop, as first written
  const W = ['pub fn sum_up_to(n: u64) -> u64 {', '    let mut sum = 0;', '    let mut i = 0;', '    while i < n {', '        i += 1;', '        sum += i;', '    }', '    sum', '}'];
  const TPL = ['use creusot_std::prelude::*;', '', '#[requires(a@ < i64::MAX@)]', '#[ensures(result@ == a@ + 1)]', 'pub fn add_one(a: i64) -> i64 {', '    a + 1', '}'];
  const REQ = '#[requires(n@ * (n@ + 1) / 2 <= u64::MAX@)]', ENS = '#[ensures(result@ == n@ * (n@ + 1) / 2)]';
  // a line of n dots per row: the triangle 1 + 2 + … + n
  const tri = (x0, y0, n, sp, r, c, o = {}) => { let s = ''; for (let k = 1; k <= n; k++) for (let j = 0; j < k; j++) s += C_(x0 + j * sp, y0 + (k - 1) * sp, r, c, 0.85, { sw: 0 }); return s; };
  // a number line, not to scale: 0 · 1,000 · 6,074,000,999 · u64::MAX
  const NX = [[60, '0'], [160, '1,000'], [700, '6,074,000,999'], [940, 'u64::MAX']];
  const nline = y => line(60, y, 940, y, 'd', { sw: 2 }) + NX.map(([x, l]) => line(x, y - 8, x, y + 8, 'd', { sw: 2 }) + t(x, y + 32, l, { a: 'middle', s: 14, m: 1, c: 'd' })).join('') + cap(940, y + 58, 'not to scale', { a: 'end', s: 13 });
  const seg = (x1, x2, y, c, o = {}) => line(x1, y, x2, y, c, { sw: 7, ...o });

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'A loop, and a test', b: '1',
    tech: 'Left: sum_up_to(n: u64) -> u64 with a while loop (Rust panel). Right: a test card, #[test] assert_eq!(sum_up_to(4), 10) with a green ✓ and "1 + 2 + 3 + 4 = 10". Step 1: a gold card "for every n: result = 1 + 2 + … + n", and a dim row of other inputs: 0 · 7 · 1,000 · six billion · ?. Step 2: a blue band: "a loop: the prover needs to know what it keeps true, each time round".',
    mo: ['A loop, and one test.', 'A contract covers every n.', 'A loop needs one more thing.'],
    vo: "Here's a function that adds up the whole numbers from one to n, with a loop. And here's a test: sum up to four should be ten, because one plus two plus three plus four is ten. It passes. {s1} But a test checks one input. A contract can say what the answer is for every n at once, and Creusot can prove it. {s2} This time, though, the function has a loop. Before a prover can check a loop, it needs one more ingredient, and that ingredient is what this video is about.",
    why: 'The function the whole video proves, and the new problem: a loop.',
    svg: () => rcode(40, 70, 470, W, { s: 17 }) +
      box(560, 70, 400, 130, 'g', { fo: 0.06 }) + rl(580, 112, '#[test]', { s: 16 }) + rl(580, 144, 'assert_eq!(sum_up_to(4), 10);', { s: 16 }) + check(930, 185, 'g', 28) + cap(580, 180, '1 + 2 + 3 + 4 = 10') +
      frag(1, box(560, 230, 400, 64, 'a', { fo: 0.12 }) + t(580, 270, 'for every n:  result = 1 + 2 + … + n', { s: 18, w: 700 }) + cap(560, 330, '0  ·  7  ·  1,000  ·  six billion  ·  ?', { s: 16 })) +
      frag(2, box(40, 400, 920, 100, 'b', { fo: 0.07 }) + t(500, 442, 'a loop: the prover needs to know what it keeps true', { a: 'middle', s: 22, w: 700 }) + t(500, 476, 'each time round', { a: 'middle', s: 18, c: 'b' })) });

  add({ s: 0, ti: 'Title: Every Time Round', b: '1',
    tech: 'Title "Every Time Round" large; subtitle "Proving a loop with Creusot". Step 1: five numbered stops joined by arrows: 1 the contract · 2 overflow · 3 the invariant · 4 reading the goals · 5 a for loop.',
    mo: ['Every Time Round.', 'Five stops.'],
    vo: "In this video we'll prove that loop. {s1} We'll write its contract, decide what to do about overflow, find the invariant the loop needs, read the goals the prover gets stuck on, and finally switch to a for loop.",
    why: 'A road map with five stops.',
    svg: () => {
      const stops = [['the contract', 'g'], ['overflow', 'r'], ['the invariant', 'a'], ['reading the goals', 'b'], ['a for loop', 'v']];
      return t(500, 160, 'Every Time Round', { a: 'middle', s: 62, w: 800 }) + t(500, 206, 'Proving a loop with Creusot', { a: 'middle', s: 22, c: 'd' }) +
        frag(1, stops.map(([s, c], i) => C_(100 + i * 200, 320, 26, c, 0.18, { sw: 2.2 }) + t(100 + i * 200, 329, String(i + 1), { a: 'middle', s: 22, c, w: 800 }) +
          t(100 + i * 200, 384, s, { a: 'middle', s: 17, w: 600 }) + (i ? arr(100 + (i - 1) * 200 + 32, 320, 100 + i * 200 - 32, 320, 'd', { sw: 2 }) : '')).join(''));
    } });

  /* ============ S1 · Contracts, in one frame ============ */
  add({ s: 1, ti: 'Contracts, in one frame', b: '2',
    tech: 'The add_one example (Rust panel): requires line lit gold, ensures line lit green, labels right: "requires: what the caller promises" (gold), "ensures: what the function promises back" (green), "result: the value returned" (lilac, small). Step 1: teal band "a@ — a viewed as an Int: no ceiling, no overflow". Step 2: green band "proved = holds for every input the precondition allows".',
    mo: ['Requires and ensures.', 'The view.', 'What proved means.'],
    vo: "First, a quick recap of contracts. A contract sits above a function as attributes. Requires is the precondition: what every caller must promise. Ensures is the postcondition: what the function promises back, where result stands for the value returned. {s1} The at sign is the view operator. It turns a machine integer into a mathematical integer, an Int, which has no ceiling and never overflows, so a contract's arithmetic is exact. {s2} And when cargo creusot succeeds, the postcondition holds for every input the precondition allows.",
    why: 'Just enough of the contract language to read the rest of the video.',
    svg: () => hd('Contracts, in one frame') + rcode(40, 80, 470, TPL, { s: 17 }) + markIn(40, 80, 17, 2, TPL[2], TPL[2], 'a') + markIn(40, 80, 17, 3, TPL[3], TPL[3], 'g') +
      t(540, 163, 'requires: what the caller promises', { s: 17, c: 'a', w: 700 }) + t(540, 188, 'ensures: what the function promises back', { s: 17, c: 'g', w: 700 }) + t(540, 212, 'result: the value returned', { s: 15, c: 'v' }) +
      frag(1, box(40, 310, 920, 76, 'c', { fo: 0.06 }) + t(64, 357, 'a@', { s: 28, m: 1, c: 'c', w: 700 }) + t(130, 343, 'a viewed as an Int', { s: 19, w: 700 }) + t(130, 371, 'no ceiling, no overflow: the arithmetic is exact', { s: 16, c: 'd' })) +
      frag(2, box(40, 410, 920, 70, 'g', { fo: 0.08 }) + t(500, 453, 'proved = holds for every input the precondition allows', { a: 'middle', s: 20, w: 700 })) });

  /* ============ S2 · The contract ============ */
  add({ s: 2, ti: 'Triangular numbers', b: '3',
    tech: 'Left: green dots in a staircase, rows of 1, 2, 3, 4 (a triangle of 10). Right: "1 + 2 + 3 + 4 = 10". Step 1: a second, teal triangle fills the rest of a 4 × 5 rectangle (dashed outline); "two triangles: 4 × 5 = 20", "one triangle: 20 / 2 = 10". Step 2: gold card "1 + 2 + … + n = n (n + 1) / 2", caption "always whole: n or n + 1 is even".',
    mo: ['A triangle of ten.', 'Two triangles make a rectangle.', 'The formula.'],
    vo: "So what should the contract say? Adding up one to n gives the triangular numbers. Stack one dot, then two, then three, then four, and you get a triangle of ten dots. {s1} Put a second copy next to it, upside down, and the two together make a rectangle, four by five: twenty dots. So the triangle is half of that. {s2} In general, the sum is n times n plus one, over two. And since either n or n plus one is even, that's always a whole number.",
    why: 'Where the formula in the postcondition comes from.',
    svg: () => {
      let fill = ''; for (let k = 1; k <= 4; k++) for (let j = k; j <= 4; j++) fill += C_(120 + j * 50, 140 + (k - 1) * 50, 15, 'c', 0.6, { sw: 0 });
      return hd('Triangular numbers') + tri(120, 140, 4, 50, 15, 'g') + t(520, 170, '1 + 2 + 3 + 4 = 10', { s: 26, m: 1 }) +
        frag(1, fill + R_(92, 112, 256, 206, 'd', 0, { rx: 10, sw: 1.4, dash: 1 }) + t(520, 230, 'two triangles:  4 × 5 = 20', { s: 22 }) + t(520, 268, 'one triangle:  20 / 2 = 10', { s: 22 })) +
        frag(2, box(470, 330, 490, 120, 'a', { fo: 0.1 }) + t(715, 380, '1 + 2 + … + n  =  n (n + 1) / 2', { a: 'middle', s: 23, m: 1, w: 700 }) + t(715, 425, 'always whole: n or n + 1 is even', { a: 'middle', s: 17, c: 'd' }));
    } });

  add({ s: 2, ti: 'The postcondition', b: '3',
    tech: 'Left: the loop with an ensures line above it (green highlight): #[ensures(result@ == n@ * (n@ + 1) / 2)]. Step 1: terminal (sketch) $ cargo creusot --only=coma → green "✓ compiles", caption "the contract is well-formed". Step 2: terminal (sketch) $ cargo creusot → rose "✗ goals unproved", caption "too naive, so far".',
    mo: ['The postcondition.', 'It compiles.', 'It does not prove.'],
    vo: "So the postcondition says: the result, viewed as an Int, equals n times n plus one, over two, all in exact arithmetic. {s1} Running cargo creusot with only equals coma just compiles. That's a quick way to check the contract is well-formed: it typechecks, and it refers to things that exist. {s2} But the full run fails. As it stands, the contract is too naive.",
    why: 'The first contract, and the first failure.',
    svg: () => { const L = [ENS, ...W]; return hd('The postcondition') + rcode(40, 80, 470, L, { s: 16 }) + markIn(40, 80, 16, 0, L[0], L[0], 'g') +
      frag(1, term(540, 90, 420, ['$ cargo creusot --only=coma', '{g|✓ compiles}'], { title: 'terminal · sketch' }) + cap(540, 210, 'the contract is well-formed: it typechecks')) +
      frag(2, term(540, 260, 420, ['$ cargo creusot', '{r|✗ goals unproved}'], { title: 'terminal · sketch' }) + cap(540, 380, 'too naive, so far')); } });

  add({ s: 2, ti: 'Pause: why can’t it be proved?', b: '3',
    tech: 'Gold question card: the ensures line, and "Why can’t this be proved yet?". Hint box: "sum += i;" and "hint: sum is a u64". Ring top right. Step 1: answer card (green): "a big n: the true sum is bigger than u64::MAX", "so sum += i overflows", "largest n whose sum fits: 6,074,000,999". ' + PAUSE,
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Before fixing it, a question. Why can't this contract be proved as it stands? <gap 4> {s1} Because of overflow. sum is a u64, and for a big enough n, the true sum is larger than the biggest u64. Then sum plus equals i overflows, and the function never returns that answer. The cutoff is just over six billion: n can be at most 6,074,000,999 before the sum stops fitting.",
    why: 'Makes the viewer find the overflow before the four fixes.',
    svg: () => hd('Your turn') + pz() + box(100, 100, 800, 110, 'a', { fo: 0.07 }) + rl(130, 146, ENS, { s: 22 }) + t(130, 190, 'Why can’t this be proved yet?', { s: 24, w: 700 }) +
      box(100, 235, 280, 54, RU, { fo: 0.06 }) + rl(124, 270, 'sum += i;', { s: 20 }) + cap(400, 268, 'hint: sum is a u64') +
      frag(1, box(100, 320, 800, 160, 'g', { fo: 0.08 }) + t(130, 362, 'a big n: the true sum is bigger than u64::MAX', { s: 22, w: 700 }) + t(130, 400, 'so sum += i overflows', { s: 19, c: 'g' }) +
        t(130, 444, 'largest n whose sum fits: 6,074,000,999', { s: 18, m: 1 })) });

  /* ============ S3 · Four ways out ============ */
  add({ s: 3, ti: 'A simple bound', b: '4',
    tech: 'Top: Rust panel with #[requires(n@ < 1000)] (gold highlight), the ensures line and the signature. Middle: a number line, not to scale: 0 · 1,000 · 6,074,000,999 · u64::MAX. Step 1: green segment 0–1,000 "allowed"; a dashed grey stretch 1,000–6,074,000,999 "turned away, but would work"; rose segment after it "overflows".',
    mo: ['Keep n small.', 'What it lets in.'],
    vo: "There are several ways out. The simplest is a precondition that keeps n small: say, n below a thousand. {s1} That rules out overflow with lots of room to spare. But it also turns away nearly every input that would have worked fine: everything from a thousand up to six billion.",
    why: 'The easy fix, and its cost.',
    svg: () => { const L = ['#[requires(n@ < 1000)]', ENS, 'pub fn sum_up_to(n: u64) -> u64 { … }']; return hd('A simple bound') + rcode(40, 80, 560, L, { s: 18 }) + markIn(40, 80, 18, 0, L[0], 'n@ < 1000', 'a') + nline(300) +
      frag(1, seg(60, 160, 300, 'g') + t(110, 270, 'allowed', { a: 'middle', s: 16, c: 'g', w: 700 }) + seg(160, 700, 300, 'd', { sw: 3, dash: 1 }) + t(430, 270, 'turned away, but would work', { a: 'middle', s: 16, c: 'd' }) +
        seg(700, 940, 300, 'r') + t(820, 270, 'overflows', { a: 'middle', s: 16, c: 'r', w: 700 }) + cap(60, 440, 'easy to prove  ·  rules out almost every input that works', { s: 17 })); } });

  add({ s: 3, ti: 'The exact bound', b: '4',
    tech: 'Rust panel with #[requires(n@ * (n@ + 1) / 2 <= u64::MAX@)] (gold), the ensures line and the signature. The number line again. Step 1: green from 0 to 6,074,000,999 "allowed: exactly the n whose answer fits"; rose after. Step 2: teal band "written with @: the multiplication is on Int, so this check can’t overflow" and green "the version we keep".',
    mo: ['Require that the answer fits.', 'Exactly the right inputs.', 'Why the views matter.'],
    vo: "The second way is exact: require that the answer itself fits. n times n plus one, over two, must be at most the largest u64. {s1} Now every n whose answer fits is allowed, and only those. {s2} Notice the precondition is written with views. The multiplication happens on mathematical integers, so the check itself can't overflow. This is the version we'll keep.",
    why: 'The precise precondition, used for the rest of the video.',
    svg: () => { const L = [REQ, ENS, 'pub fn sum_up_to(n: u64) -> u64 { … }']; return hd('The exact bound') + rcode(40, 80, 620, L, { s: 18 }) + markIn(40, 80, 18, 0, L[0], 'n@ * (n@ + 1) / 2 <= u64::MAX@', 'a') + nline(300) +
      frag(1, seg(60, 700, 300, 'g') + t(380, 270, 'allowed: exactly the n whose answer fits', { a: 'middle', s: 16, c: 'g', w: 700 }) + seg(700, 940, 300, 'r') + t(820, 270, 'overflows', { a: 'middle', s: 16, c: 'r', w: 700 })) +
      frag(2, box(40, 410, 920, 84, 'c', { fo: 0.06 }) + t(60, 444, 'written with @: the multiplication is on Int, so this check can’t overflow', { s: 18 }) + t(60, 476, 'the version we keep', { s: 16, c: 'g', w: 700 })); } });

  add({ s: 3, ti: 'Or change the promise', b: '4',
    tech: 'Card 1 (lilac): "allow overflow, and say so": #[ensures(result@ == (n@ * (n@ + 1) / 2) % (u64::MAX@ + 1))], caption "the true sum, modulo 2^64". Step 1: card 2 (blue): "a result type big enough": the ensures line and pub fn sum_up_to(n: u64) -> u128 { … }. Step 2: teal note: u64::MAX@ + 1 "computed as an Int" vs u64::MAX + 1 "on a u64: wraps to 0" (rose).',
    mo: ['Wrap, and say so.', 'Or widen the result.', 'One detail in the modulus.'],
    vo: "The other two ways change what the function promises. One allows overflow, and says so: the result is the true sum, modulo two to the sixty-four. {s1} The other gives the result a type big enough for any answer: a u128. {s2} One detail in that modulus. It's u64 max, viewed, plus one, so the addition happens on Ints. Without the view it would be u64 arithmetic, where max plus one wraps around to zero.",
    why: 'The two remaining options, with the modulus written so it typechecks.',
    svg: () => hd('Or change the promise') +
      box(40, 80, 920, 120, 'v', { fo: 0.06 }) + t(60, 112, 'allow overflow, and say so', { s: 18, c: 'v', w: 700 }) + rl(60, 152, '#[ensures(result@ == (n@ * (n@ + 1) / 2) % (u64::MAX@ + 1))]', { s: 16 }) + cap(60, 184, 'the true sum, modulo 2^64') +
      frag(1, box(40, 220, 920, 140, 'b', { fo: 0.06 }) + t(60, 252, 'a result type big enough', { s: 18, c: 'b', w: 700 }) + rl(60, 292, ENS, { s: 16 }) + rl(60, 324, 'pub fn sum_up_to(n: u64) -> u128 { … }', { s: 16 }) + markIn(44, 292, 16, 0, 'pub fn sum_up_to(n: u64) -> u128 { … }', 'u128', 'b')) +
      frag(2, box(40, 390, 920, 100, 'c', { fo: 0.06 }) + rl(60, 428, 'u64::MAX@ + 1', { s: 18 }) + t(250, 428, 'computed as an Int', { s: 18 }) + rl(60, 466, 'u64::MAX + 1', { s: 18 }) + t(250, 466, 'on a u64: wraps to 0', { s: 18, c: 'r' })) });

  add({ s: 3, ti: 'Pause: which ones can be proved?', b: '4',
    tech: 'Question: "With the loop exactly as written, which can be proved?" Four tickets (2 × 2): requires(n@ < 1000) "a simple bound" · requires(… <= u64::MAX@) "the exact bound" · ensures(… % (u64::MAX@ + 1)) "wrap" · -> u128 "widen". Ring top right. Step 1: ✓ on the two preconditions, ✗ on the other two; green answer card: "wrap: sum += i is checked for overflow, so the body needs wrapping_add" · "widen: Rust has no u128 += u64, so sum must be a u128 and each i converted". ' + PAUSE,
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "So, with the loop exactly as it is, which of these four can actually be proved? <gap 4> {s1} Only the two preconditions. For the wrapping contract, the body still uses a plain plus equals, and Creusot checks every plain addition for overflow, so the body has to use wrapping add instead. And the u128 version doesn't even compile: sum becomes a u128, and Rust won't add a u64 to it. sum has to be declared as a u128, and each i converted as it's added. A contract describes the code. It doesn't change it.",
    why: 'Shows that the last two options need the code to change too.',
    svg: () => hd('Your turn') + pz() + t(100, 120, 'With the loop exactly as written, which can be proved?', { s: 24, w: 700 }) +
      ticket(100, 150, 'requires(n@ < 1000)', 'a simple bound', 'a', { w: 380 }) + ticket(520, 150, 'requires(… <= u64::MAX@)', 'the exact bound', 'a', { w: 380 }) +
      ticket(100, 236, 'ensures(… % (u64::MAX@ + 1))', 'wrap', 'v', { w: 380 }) + ticket(520, 236, '-> u128', 'widen', 'b', { w: 380 }) +
      frag(1, check(455, 196, 'g', 28) + check(875, 196, 'g', 28) + cross(455, 282, 'r', 28) + cross(875, 282, 'r', 28) +
        box(100, 330, 800, 150, 'g', { fo: 0.08 }) + t(130, 366, 'only the two preconditions', { s: 21, w: 700 }) +
        t(130, 404, 'wrap: sum += i is checked for overflow, so the body needs wrapping_add', { s: 16 }) +
        t(130, 436, 'widen: Rust has no u128 += u64, so sum must be a u128, each i converted', { s: 16 }) + t(130, 466, 'a contract describes the code; it doesn’t change it', { s: 16, c: 'g' })) });

  /* ============ S4 · Loop invariants ============ */
  add({ s: 4, ti: 'What a loop needs', b: '5',
    tech: 'Dim line: "the contract is true now, but cargo creusot still can’t prove it". A flow: "on entry" (slate) → "loop body" (lilac, with a curved arrow looping over it) → "on exit" (slate). Step 1: a gold bar under the whole flow labelled "the invariant", with "holds" / "kept by every pass" / "still holds" under each part. Step 2: gold band "holds on entry + kept by each pass ⇒ holds on exit, after any number of passes", dim "that’s all the prover knows about the loop".',
    mo: ['The prover can’t run the loop.', 'An invariant.', 'Why it works.'],
    vo: "Say we keep the exact bound. The contract is now true, but cargo creusot still can't prove it. The problem is the loop. A prover can't run the loop for every possible n; it needs a summary of what the loop keeps true. {s1} That summary is called a loop invariant: a fact that holds when the loop starts, and still holds after every pass through the body. {s2} If it holds on entry, and each pass preserves it, then it holds on exit too, however many passes there were. And that is all the prover gets to know about the loop.",
    why: 'The idea of an invariant, before any syntax.',
    svg: () => hd('What a loop needs') + t(60, 110, 'the contract is true now, but cargo creusot still can’t prove it', { s: 18, c: 'd' }) +
      box(60, 200, 180, 70, 's', { fo: 0.08, l: 'on entry', ls: 18 }) + arr(246, 235, 324, 235, 'd', { sw: 2.4 }) + box(330, 180, 300, 110, 'v', { fo: 0.1, l: 'loop body', ls: 20 }) +
      PA('M420 180 C 420 120, 540 120, 540 176', 'v', { sw: 2.4 }) + arr(540, 168, 540, 178, 'v', { sw: 2.4 }) + arr(636, 235, 714, 235, 'd', { sw: 2.4 }) + box(720, 200, 200, 70, 's', { fo: 0.08, l: 'on exit', ls: 18 }) +
      frag(1, line(60, 320, 920, 320, 'a', { sw: 5 }) + t(490, 312, 'the invariant', { a: 'middle', s: 15, c: 'a', w: 700 }) +
        t(150, 350, 'holds', { a: 'middle', s: 16, c: 'a' }) + t(480, 350, 'kept by every pass', { a: 'middle', s: 16, c: 'a' }) + t(820, 350, 'still holds', { a: 'middle', s: 16, c: 'a' })) +
      frag(2, box(60, 390, 880, 100, 'a', { fo: 0.08 }) + t(500, 430, 'holds on entry  +  kept by each pass  ⇒  holds on exit, after any number of passes', { a: 'middle', s: 18, w: 700 }) +
        t(500, 466, 'that’s all the prover knows about the loop', { a: 'middle', s: 16, c: 'd' })) });

  add({ s: 4, ti: 'A first invariant', b: '5',
    tech: 'Left: Rust panel, the loop with #[invariant(i@ <= n@)] above the while (gold). Right, three checks appearing one by one with ✓: "on entry": i = 0 ⇒ 0 <= n · "after a pass": i < n ⇒ i + 1 <= n · "on exit": !(i < n) && i <= n ⇒ i == n. Step 4: teal band "#[invariant(i <= n)] works too: comparing needs no view; arithmetic is where @ matters".',
    mo: ['The invariant.', 'On entry.', 'After a pass.', 'On exit.', 'Without the views.'],
    vo: "Here's a first invariant, written as an attribute just above the while: i is at most n. {s1} On entry, i is zero, so that's true. {s2} In the body, the loop condition says i is below n, so after i goes up by one, i is still at most n. {s3} And at the exit, the loop condition is false, so i is not below n. Together with the invariant, that means i equals n. {s4} You could also write this one without the views. Comparing two machine integers is fine as it is; it's arithmetic where the view matters.",
    why: 'Checks an invariant by hand at its three points.',
    svg: () => { const L = ['let mut sum = 0;', 'let mut i = 0;', '#[invariant(i@ <= n@)]', 'while i < n {', '    i += 1;', '    sum += i;', '}']; return hd('A first invariant') + rcode(40, 80, 420, L, { s: 18 }) + markIn(40, 80, 18, 2, L[2], L[2], 'a') +
      frag(1, t(500, 112, 'on entry', { s: 16, c: 'd', w: 700 }) + rl(500, 142, 'i = 0  ⇒  0 <= n', { s: 18 }) + check(940, 140, 'g', 24)) +
      frag(2, t(500, 192, 'after a pass', { s: 16, c: 'd', w: 700 }) + rl(500, 222, 'i < n  ⇒  i + 1 <= n', { s: 18 }) + check(940, 220, 'g', 24)) +
      frag(3, t(500, 272, 'on exit', { s: 16, c: 'd', w: 700 }) + rl(500, 302, '!(i < n) && i <= n  ⇒  i == n', { s: 18 }) + check(940, 300, 'g', 24)) +
      frag(4, box(40, 380, 920, 90, 'c', { fo: 0.06 }) + rl(60, 420, '#[invariant(i <= n)]', { s: 18 }) + t(310, 418, 'works too: comparing needs no view', { s: 18 }) + t(310, 450, 'arithmetic is where @ matters', { s: 16, c: 'd' })); } });

  /* ============ S5 · Reading the goals ============ */
  add({ s: 5, ti: 'Open the IDE', b: '6',
    tech: 'Terminal: $ cargo creusot -i verif/my_sums_rlib/my_sums/sum_up_to.coma. Step 1: the path, large, split into four coloured pieces with labels under each: verif/ "Coma files" · my_sums_rlib/ "crate + _rlib" · my_sums/ "module path" · sum_up_to.coma "the function". Step 2: slate note "crate my-sums → my_sums_rlib: the dash becomes an underscore".',
    mo: ['Ask for the IDE, on one function.', 'Reading the path.', 'Dashes become underscores.'],
    vo: "That invariant is a start, but cargo creusot still fails, so let's look at what the prover is stuck on. Dash i opens the Why3 IDE, and to focus on one function, you give it that function's Coma file. {s1} Coma files live under verif. Next comes a folder named after the crate, with underscore r-lib on the end, then the module path, and last the function's name, dot coma. {s2} The crate here is called my dash sums. In the folder names, the dash becomes an underscore, just as it does when you name the crate in Rust code.",
    why: 'How to point the IDE at one function.',
    svg: () => {
      const P = [['verif/', 'd', 'Coma files'], ['my_sums_rlib/', 'b', 'crate + _rlib'], ['my_sums/', 'c', 'module path'], ['sum_up_to.coma', 'a', 'the function']];
      let x = 80, out = '';
      for (const [s, c, l] of P) { const w = s.length * 22 * MW; out += t(x, 250, s, { s: 22, m: 1, c, w: 700 }) + line(x, 262, x + w, 262, c, { sw: 2 }) + t(x + w / 2, 292, l, { a: 'middle', s: 15, c: 'd' }); x += w + 22; }
      return hd('Open the IDE') + term(40, 80, 920, ['$ cargo creusot -i verif/my_sums_rlib/my_sums/sum_up_to.coma']) + frag(1, out) +
        frag(2, box(40, 360, 920, 80, 's', { fo: 0.06 }) + t(60, 408, 'crate my-sums  →  my_sums_rlib:  the dash becomes an underscore', { s: 19 }));
    } });

  add({ s: 5, ti: 'Five goals', b: '6',
    tech: 'Left: the IDE goal tree under sum_up_to, five rows with blue "?": [loop invariant], [sum_up_to ensures], [integer overflow], [integer overflow], [loop invariant]. Right: the loop (Rust panel). Steps 1–5: one row at a time lights up with its number, the matching code is marked, and a numbered caption appears under the code: 1 "invariant holds on entry" (let mut i = 0) · 2 "i += 1 doesn’t overflow" · 3 "sum += i doesn’t overflow" · 4 "invariant holds after a pass" (closing brace) · 5 "ensures holds at the exit" (sum). Dim note bottom: "tree order is arbitrary".',
    mo: ['Five goals.', 'Entry.', 'i += 1.', 'sum += i.', 'After a pass.', 'At the exit.'],
    vo: "The tree on the left lists five goals. Each is a verification condition: a fact that must hold at one point in the program. {s1} The first loop invariant goal says the invariant holds when the loop starts. {s2} Inside the body, starting from any i and sum where the invariant and the loop condition hold, i plus equals one must not overflow. {s3} Nor may sum plus equals i. {s4} Then the invariant has to hold again at the end of the body. {s5} And at the exit, the postcondition must hold. It's listed second in the tree, which is just the order the goals happen to be generated in.",
    why: 'Maps each goal to the program point it checks.',
    svg: () => {
      const G = ['[loop invariant]', '[sum_up_to ensures]', '[integer overflow]', '[integer overflow]', '[loop invariant]'];
      const L = ['let mut i = 0;', '#[invariant(i@ <= n@)]', 'while i < n {', '    i += 1;', '    sum += i;', '}', 'sum'];
      const S = [[0, 0, '0', 'invariant holds on entry'], [2, 3, 'i += 1', 'i += 1 doesn’t overflow'], [3, 4, 'sum += i', 'sum += i doesn’t overflow'], [4, 5, '}', 'invariant holds after a pass'], [1, 6, 'sum', 'ensures holds at the exit']];
      const rowY = i => 156 + i * 44;
      return hd('Five goals') + R_(40, 80, 380, 330, 's', 0.04, { rx: 10, sw: 1.6 }) + t(56, 112, 'sum_up_to', { s: 16, m: 1, w: 700 }) +
        G.map((g, i) => t(70, rowY(i), '?', { a: 'middle', s: 18, c: 'b', w: 800 }) + t(90, rowY(i), g, { s: 15, m: 1 })).join('') +
        rcode(460, 80, 500, L, { s: 17 }) + cap(40, 440, 'tree order is arbitrary: the ensures goal is listed second', { s: 15 }) +
        S.map(([r, k, part, cp], j) => frag(j + 1, R_(50, rowY(r) - 22, 360, 32, 'a', 0.12, { rx: 4, sw: 1.2 }) + t(400, rowY(r), String(j + 1), { a: 'end', s: 15, c: 'a', w: 800 }) +
          markIn(460, 80, 17, k, L[k], part, 'a') + t(460, 316 + j * 26, `${j + 1} · ${cp}`, { s: 15, c: 'a' }))).join('');
    } });

  add({ s: 5, ti: 'Yellow and green', b: '6',
    tech: 'Left: an IDE source tab "lib.rs" showing the whole annotated function; with [sum_up_to ensures] selected, the ensures line is lit yellow (gold) and the requires line and the invariant green. Right: legend "[sum_up_to ensures]", gold swatch "what it must prove", green swatch "what it may assume". Step 1: two small panels: the invariant (gold) with the 0 of let mut i = 0 marked green, caption "entry check"; the invariant with the 1 of i += 1 marked green, caption "after a pass".',
    mo: ['What a goal proves and assumes.', 'Telling the two invariant goals apart.'],
    vo: "To see where a goal comes from, click it, and open the lib dot rs tab. The code appears with highlights. Yellow is what the goal is trying to prove: here, the ensures clause. Green marks what it gets to assume: the requires clause, and the invariant. {s1} The two loop invariant goals both highlight the invariant in yellow. But one also highlights the zero that i starts at, so that's the entry check. The other highlights the one in i plus equals one, so that's the check after a pass.",
    why: 'How to read a goal in the IDE without reading its logic.',
    svg: () => {
      const L = [REQ, ENS, 'pub fn sum_up_to(n: u64) -> u64 {', '    let mut sum = 0;', '    let mut i = 0;', '    #[invariant(i@ <= n@)]', '    while i < n {', '        i += 1;', '        sum += i;', '    }', '    sum', '}'];
      const I = '#[invariant(i@ <= n@)]';
      return hd('Yellow and green') + t(40, 74, 'lib.rs', { s: 13, c: 'd', m: 1 }) + rcode(40, 84, 560, L, { s: 15 }) + markIn(40, 84, 15, 1, L[1], ENS, 'a') + markIn(40, 84, 15, 0, L[0], REQ, 'g') + markIn(40, 84, 15, 5, L[5], I, 'g') +
        t(640, 110, '[sum_up_to ensures]', { s: 16, m: 1, w: 700 }) + R_(640, 128, 22, 16, 'a', 0.4, { rx: 3, sw: 1.2 }) + t(672, 142, 'what it must prove', { s: 15 }) + R_(810, 128, 22, 16, 'g', 0.4, { rx: 3, sw: 1.2 }) + t(842, 142, 'may assume', { s: 15 }) +
        frag(1, rcode(640, 180, 320, ['let mut i = 0;', I], { s: 16 }) + markIn(640, 180, 16, 0, 'let mut i = 0;', '0', 'g') + markIn(640, 180, 16, 1, I, I, 'a') + cap(640, 276, '[loop invariant]: entry check') +
          rcode(640, 310, 320, [I, 'i += 1;'], { s: 16 }) + markIn(640, 310, 16, 0, I, I, 'a') + markIn(640, 310, 16, 1, 'i += 1;', '1', 'g') + cap(640, 406, '[loop invariant]: after a pass'));
    } });

  add({ s: 5, ti: 'What’s stuck', b: '6',
    tech: 'Five goal rows with status and reason: [loop invariant] ✓ "on entry: i = 0" · [sum_up_to ensures] ? "nothing known about sum" · [integer overflow] ✓ "i += 1: i < n, so it fits" · [integer overflow] ? "sum += i: nothing known about sum" · [loop invariant] ✓ "after a pass". Step 1: gold band "the invariant says nothing about sum", dim "as far as the prover knows, after a few passes sum could be anything".',
    mo: ['Three prove, two don’t.', 'Why.'],
    vo: "Some of these already prove. Both invariant goals are fine, and so is i plus equals one: the loop condition says i is below n, so adding one can't overflow. {s1} But sum plus equals i can't be checked, and neither can the postcondition, for the same reason. The invariant says nothing at all about sum. As far as the prover knows, after a few passes sum could be anything.",
    why: 'Turns the IDE reading into the diagnosis: the invariant is too weak.',
    svg: () => {
      const R = [['[loop invariant]', 'on entry: i = 0', 1], ['[sum_up_to ensures]', 'nothing known about sum', 0], ['[integer overflow]', 'i += 1: i < n, so it fits', 1], ['[integer overflow]', 'sum += i: nothing known about sum', 0], ['[loop invariant]', 'after a pass', 1]];
      return hd('What’s stuck') + R.map(([g, why, ok], i) => (ok ? check(70, 124 + i * 54, 'g', 22) : t(70, 124 + i * 54, '?', { a: 'middle', s: 22, c: 'b', w: 800 })) +
        t(100, 122 + i * 54, g, { s: 17, m: 1, c: ok ? 'i' : 'b', w: 700 }) + t(420, 122 + i * 54, why, { s: 16, c: ok ? 'd' : 'b' })).join('') +
        frag(1, box(60, 400, 880, 90, 'a', { fo: 0.08 }) + t(80, 436, 'the invariant says nothing about sum', { s: 22, w: 700 }) + t(80, 470, 'as far as the prover knows, after a few passes sum could be anything', { s: 16, c: 'd' }));
    } });

  /* ============ S6 · Completing the invariant ============ */
  add({ s: 6, ti: 'Pause: what about sum?', b: '7',
    tech: 'Rust panel: #[invariant(i@ <= n@)], #[invariant(true /* ? */)] (the placeholder gold), the while loop. Question "What should the invariant say about sum?". Ring top right. Step 1: green answer card: #[invariant(sum@ == i@ * (i@ + 1) / 2)], "sum is the triangle of size i". ' + PAUSE,
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "So what's missing? What should the invariant say about sum, each time round? <gap 4> {s1} That sum is the sum of the numbers up to i: the same triangle formula, with i in place of n. sum equals i times i plus one, over two.",
    why: 'The viewer writes the key invariant.',
    svg: () => { const L = ['#[invariant(i@ <= n@)]', '#[invariant(true /* ? */)]', 'while i < n {', '    i += 1;', '    sum += i;', '}']; return hd('Your turn') + pz() + rcode(100, 80, 560, L, { s: 20 }) + markIn(100, 80, 20, 1, L[1], 'true /* ? */', 'a') +
      t(100, 326, 'What should the invariant say about sum?', { s: 24, w: 700 }) +
      frag(1, box(100, 360, 800, 110, 'g', { fo: 0.08 }) + rl(130, 405, '#[invariant(sum@ == i@ * (i@ + 1) / 2)]', { s: 22 }) + t(130, 447, 'sum is the triangle of size i', { s: 18, c: 'g' })); } });

  add({ s: 6, ti: 'Why it’s enough', b: '7',
    tech: 'Top: the new invariant line. Four cards (2 × 2), one per step, each with a ✓: "on entry": 0 == 0 * 1 / 2, "i = 0, sum = 0" · "after a pass": sum + (i + 1) == (i + 1)(i + 2) / 2, "adds the next row" · "at the exit": i == n ⇒ sum == n (n + 1) / 2, "the postcondition" · "sum += i fits": new sum <= n (n + 1) / 2 <= u64::MAX, "by the precondition".',
    mo: ['The new invariant.', 'On entry.', 'After a pass.', 'At the exit.', 'No overflow.'],
    vo: "Check it the same way. {s1} On entry, i and sum are both zero, and zero is the triangle of size zero. {s2} In the body, adding the new i to a triangle of size i gives the triangle of size i plus one: one more row. {s3} At the exit, i equals n, so sum is exactly what the postcondition promises. {s4} And the overflow goal now has what it needs. The new sum is a triangle of size at most n, and the precondition says that fits in a u64.",
    why: 'Each stuck goal, now provable, in plain arithmetic.',
    svg: () => {
      const C = [[40, 140, 'on entry', '0 == 0 * 1 / 2', 'i = 0, sum = 0', 'a'], [520, 140, 'after a pass', 'sum + (i + 1) == (i + 1)(i + 2) / 2', 'adds the next row', 'v'], [40, 300, 'at the exit', 'i == n  ⇒  sum == n (n + 1) / 2', 'the postcondition', 'g'], [520, 300, 'sum += i fits', 'new sum <= n (n + 1) / 2 <= u64::MAX', 'by the precondition', 'b']];
      return hd('Why it’s enough') + rl(40, 106, '#[invariant(sum@ == i@ * (i@ + 1) / 2)]', { s: 20 }) +
        C.map(([x, y, a, f, n, c], i) => frag(i + 1, box(x, y, 440, 130, c, { fo: 0.07 }) + t(x + 20, y + 32, a, { s: 17, c, w: 700 }) + t(x + 20, y + 74, f, { s: 16, m: 1 }) + t(x + 20, y + 110, n, { s: 15, c: 'd' }) + check(x + 410, y + 34, 'g', 24))).join('');
    } });

  add({ s: 6, ti: 'Proved', b: '7',
    tech: 'Left: the whole while-loop version (Rust panel): requires, ensures, both invariants (gold). Step 1: terminal (sketch) $ cargo creusot → green "✓ all goals proved", and the five goal labels each with a green ✓.',
    mo: ['The whole function.', 'Every goal proves.'],
    vo: "Here's the whole function: the exact precondition, the postcondition, and two invariants. {s1} Run cargo creusot again, and every goal proves. The loop computes the triangle formula, for every n whose answer fits.",
    why: 'The finished while-loop proof in one view.',
    svg: () => {
      const L = [REQ, ENS, 'pub fn sum_up_to(n: u64) -> u64 {', '    let mut sum = 0;', '    let mut i = 0;', '    #[invariant(i@ <= n@)]', '    #[invariant(sum@ == i@ * (i@ + 1) / 2)]', '    while i < n {', '        i += 1;', '        sum += i;', '    }', '    sum', '}'];
      const G = ['[loop invariant]', '[sum_up_to ensures]', '[integer overflow]', '[integer overflow]', '[loop invariant]'];
      return hd('Proved') + rcode(40, 75, 580, L, { s: 15 }) + markIn(40, 75, 15, 5, L[5], '#[invariant(i@ <= n@)]', 'a') + markIn(40, 75, 15, 6, L[6], '#[invariant(sum@ == i@ * (i@ + 1) / 2)]', 'a') +
        frag(1, term(650, 80, 310, ['$ cargo creusot', '{g|✓ all goals proved}'], { title: 'terminal · sketch' }) + G.map((g, i) => check(664, 232 + i * 32, 'g', 20) + t(684, 232 + i * 32, g, { s: 14, m: 1 })).join(''));
    } });

  /* ============ S7 · A for loop ============ */
  add({ s: 7, ti: 'A for loop', b: '8',
    tech: 'Left: Rust panel: let mut sum = 0; for i in 1..=n { sum += i; } sum. Step 1: blue card "an iterator underneath": (1..=n).next(), "called until it returns None". Step 2: gold card "the invariant can’t name i": "before the first pass: no i yet", "after the last pass: no i any more".',
    mo: ['The idiomatic version.', 'An iterator underneath.', 'No i to talk about.'],
    vo: "A Rust programmer would write this with a for loop: for i in one to n inclusive, add i to sum. {s1} That's harder to verify. A for loop is really an iterator underneath, and the proof has to reason about it. {s2} And the invariant can't talk about i, because it has to hold before the first pass and after the last one, when there's no current value of i at all.",
    why: 'Why the for loop needs a different invariant.',
    svg: () => hd('A for loop') + rcode(40, 80, 460, ['let mut sum = 0;', 'for i in 1..=n {', '    sum += i;', '}', 'sum'], { s: 20 }) +
      frag(1, box(540, 80, 420, 120, 'b', { fo: 0.07 }) + t(560, 115, 'an iterator underneath', { s: 19, c: 'b', w: 700 }) + rl(560, 152, '(1..=n).next()', { s: 17 }) + cap(560, 184, 'called until it returns None')) +
      frag(2, box(540, 230, 420, 140, 'a', { fo: 0.07 }) + t(560, 265, 'the invariant can’t name i', { s: 19, c: 'a', w: 700 }) + t(560, 302, 'before the first pass: no i yet', { s: 16 }) + t(560, 334, 'after the last pass: no i any more', { s: 16 })) });

  add({ s: 7, ti: 'produced', b: '8',
    tech: 'Top: the range as teal chips 1 2 3 4 … n, "the range 1..=n". Rows growing: before: produced = [] · after 1 pass: [1] · after 2: [1, 2] · after 3: [1, 2, 3]; right: "produced.len() = passes so far = the last i". Step 1: gold band with #[invariant(sum@ == produced.len() * (produced.len() + 1) / 2)]. Step 2: teal band "no i <= n needed: i isn’t in scope, and the range’s own spec bounds what it produces".',
    mo: ['What produced holds.', 'The invariant, restated.', 'The bound comes for free.'],
    vo: "Instead, Creusot gives every for loop a special variable called produced: the sequence of values the iterator has handed out so far. It starts empty, and each pass adds one element. So its length is the number of passes so far, which is also the last value of i. {s1} The invariant becomes: sum is the triangle whose size is the length of produced. {s2} The other invariant, i at most n, isn't needed any more. i isn't even in scope there, and every for loop also gets an invariant of its own, from the range's specification, which already says what values it can hand out.",
    why: 'The one new idea for for loops.',
    svg: () => {
      const V = ['1', '2', '3', '4', '…', 'n'];
      const P = [['before', 'produced = []'], ['after 1 pass', 'produced = [1]'], ['after 2', 'produced = [1, 2]'], ['after 3', 'produced = [1, 2, 3]']];
      return hd('produced') + V.map((v, i) => box(60 + i * 58, 80, 46, 40, 'c', { fo: 0.12, l: v, ls: 17, lm: 1 })).join('') + cap(420, 106, 'the range 1..=n') +
        P.map(([a, b], i) => t(60, 172 + i * 36, a, { s: 16, c: 'd' }) + rl(200, 172 + i * 36, b, { s: 17 })).join('') +
        t(600, 220, 'produced.len()', { s: 18, m: 1, c: 'c' }) + t(600, 252, '= passes so far = the last i', { s: 17 }) +
        frag(1, box(40, 320, 920, 70, 'a', { fo: 0.08 }) + rl(60, 362, '#[invariant(sum@ == produced.len() * (produced.len() + 1) / 2)]', { s: 16 })) +
        frag(2, box(40, 410, 920, 84, 'c', { fo: 0.06 }) + t(60, 442, 'no i <= n needed', { s: 18, w: 700 }) + t(60, 474, 'i isn’t in scope, and the range’s own spec already bounds what it produces', { s: 16, c: 'd' }));
    } });

  add({ s: 7, ti: 'One more wrinkle', b: '8',
    tech: 'Rose card: the produced invariant with the division, ✗, "true, but the provers don’t manage it (division, probably)". Step 1: green card: #[invariant(sum@ * 2 == produced.len() * (produced.len() + 1))], ✓, "the same fact, multiplied out: no division". Step 2: slate band "when a true fact won’t prove, try saying it another way", dim "a normal part of working with automatic provers".',
    mo: ['Stuck on division.', 'Multiply it out.', 'A general lesson.'],
    vo: "In principle that's enough. In practice, the provers don't manage it, probably because of the division. {s1} So multiply both sides by two: twice sum equals the length times the length plus one. It's the same fact, with no division in it, and now the proof goes through. {s2} Small rewrites like this are a normal part of working with automatic provers. When a fact is true but won't prove, try saying it another way.",
    why: 'A realistic hiccup, and how to get past it.',
    svg: () => hd('One more wrinkle') +
      box(40, 90, 920, 100, 'r', { fo: 0.05 }) + rl(60, 135, '#[invariant(sum@ == produced.len() * (produced.len() + 1) / 2)]', { s: 16 }) + t(60, 172, 'true, but the provers don’t manage it (division, probably)', { s: 16, c: 'r' }) + cross(930, 140, 'r', 28) +
      frag(1, box(40, 220, 920, 100, 'g', { fo: 0.07 }) + rl(60, 265, '#[invariant(sum@ * 2 == produced.len() * (produced.len() + 1))]', { s: 16 }) + t(60, 302, 'the same fact, multiplied out: no division', { s: 16, c: 'g' }) + check(930, 270, 'g', 28)) +
      frag(2, box(40, 360, 920, 96, 's', { fo: 0.06 }) + t(500, 400, 'when a true fact won’t prove, try saying it another way', { a: 'middle', s: 21, w: 700 }) + t(500, 434, 'a normal part of working with automatic provers', { a: 'middle', s: 16, c: 'd' })) });

  add({ s: 7, ti: 'The for loop, proved', b: '8',
    tech: 'Rust panel: the whole for-loop version: requires, ensures, let mut sum = 0, #[invariant(sum@ * 2 == produced.len() * (produced.len() + 1))] (gold), for i in 1..=n { sum += i; }, sum. Step 1: terminal (sketch) $ cargo creusot → green "✓ all goals proved"; right "same contract · one invariant · no counter".',
    mo: ['The for version.', 'Proved.'],
    vo: "Here's the for loop version in full: the same contract, one invariant about produced, and no counter to manage. {s1} And cargo creusot proves it.",
    why: 'The finished for-loop proof.',
    svg: () => { const L = [REQ, ENS, 'pub fn sum_up_to(n: u64) -> u64 {', '    let mut sum = 0;', '    #[invariant(sum@ * 2 == produced.len() * (produced.len() + 1))]', '    for i in 1..=n {', '        sum += i;', '    }', '    sum', '}'];
      return hd('The for loop, proved') + rcode(40, 80, 640, L, { s: 15 }) + markIn(40, 80, 15, 4, L[4], L[4].trim(), 'a') +
        frag(1, term(40, 360, 460, ['$ cargo creusot', '{g|✓ all goals proved}'], { title: 'terminal · sketch' }) + t(540, 412, 'same contract  ·  one invariant  ·  no counter', { s: 18, c: 'd' })); } });

  /* ============ S8 · Outro ============ */
  add({ s: 8, ti: 'Proving a loop', b: '9',
    tech: 'Four numbered cards, one per step: 1 "Write the contract": what the function does, for every input (green) · 2 "Decide about the edges": overflow: a precondition, wrapping, or a wider type (rose) · 3 "Give the loop an invariant": true on entry · kept by each pass · strong enough at the exit (gold) · 4 "Stuck? Open it with -i": yellow: what to prove · green: what you may assume (blue).',
    mo: ['The contract.', 'The edges.', 'The invariant.', 'Reading what’s stuck.'],
    vo: "So here's the pattern for proving a loop. Write the contract: what the function does, for every input. {s1} Decide what happens at the edges, like overflow, and say it in the contract, or change the code to match. {s2} Give the loop an invariant: something true on entry, kept by every pass, and strong enough at the exit to give you the postcondition. {s3} And when a goal won't prove, open it, and read what it has to show and what it gets to assume.",
    why: 'The method in four steps.',
    svg: () => {
      const C = [['Write the contract', 'what the function does, for every input', 'g'], ['Decide about the edges', 'overflow: a precondition, wrapping, or a wider type', 'r'], ['Give the loop an invariant', 'true on entry  ·  kept by each pass  ·  strong enough at the exit', 'a'], ['Stuck? Open it with -i', 'yellow: what to prove  ·  green: what you may assume', 'b']];
      return hd('Proving a loop') + C.map(([a, b, c], i) => { const y = 80 + i * 108, body = box(40, y, 920, 90, c, { fo: 0.07 }) + C_(90, y + 45, 24, c, 0.18, { sw: 2 }) + t(90, y + 53, String(i + 1), { a: 'middle', s: 22, c, w: 800 }) + t(140, y + 38, a, { s: 21, w: 700 }) + t(140, y + 70, b, { s: 17, c: 'd' }); return i ? frag(i, body) : body; }).join('');
    } });

  add({ s: 8, ti: 'Every time round', b: '9',
    tech: 'Left: a green triangle of dots, rows 1–5. Right: dim "a test checks the inputs you try", green "an invariant holds every time round". Step 1: title card "Every Time Round" in green.',
    mo: ['Test versus invariant.', 'Every Time Round.'],
    vo: "A test checks the inputs you thought to try. An invariant is a promise about every pass of the loop, for every n the contract allows. {s1} It holds every time round.",
    why: 'Closes on the idea in the title.',
    svg: () => tri(120, 120, 5, 42, 13, 'g') + t(440, 190, 'a test checks the inputs you try', { s: 24, c: 'd' }) + t(440, 240, 'an invariant holds every time round', { s: 24, c: 'g', w: 700 }) +
      frag(1, t(500, 450, 'Every Time Round', { a: 'middle', s: 54, c: 'g', w: 800 })) });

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
