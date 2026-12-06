/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 2)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, check, cross, ring, rs, tty, z3, mode, contract, col, n1, hl } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Four things to carry in', fam: 'in' },
    { id: 'S2', name: 'Recursive definitions must end', fam: 'sp' },
    { id: 'S3', name: 'Fuel', fam: 'z' },
    { id: 'S4', name: 'Recursive exec functions', fam: 'ex' },
    { id: 'S5', name: 'Proof by induction', fam: 'pf' },
    { id: 'S6', name: 'While loops and invariants', fam: 'ok' },
    { id: 'S7', name: 'Early exits, for loops, iterators', fam: 'ex' },
    { id: 'S8', name: 'When one number isn’t enough', fam: 'sp' },
    { id: 'S9', name: 'Structs and enums', fam: 'ex' },
    { id: 'S10', name: 'Seq, Set, Map', fam: 'sp' },
    { id: 'S11', name: 'Vec and its view', fam: 'ex' },
    { id: 'S12', name: 'Summing a Vec', fam: 'ok' },
    { id: 'S13', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  // d defaults to an estimate from the narration: ~14.5 spoken characters a second, plus lead-in and pauses
  const add = f => {
    if (!f.d) {
      const words = f.vo.replace(/\{s\d+\}\s*/g, '').replace(/<gap [\d.]+>\s*/g, '');
      f.d = Math.round(words.length / 14.5 + 2.5 + 4 * (f.vo.match(/<gap /g) || []).length);
    }
    F.push(f);
  };

  /* ---------------- local helpers ---------------- */
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const hd = (s, o = {}) => t(o.x || 40, 50, s, { s: 24, w: 800 });
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  // the ring in its own step group (so the question beside it stays when the ring fades)
  const pause = (f, q) => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' })) + frag(f, q);
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.rx || 0}" fill="${col(c)}" fill-opacity="${fo}"${o.sw ? ` stroke="${col(o.sc || c)}" stroke-width="${o.sw}"` : ''}${o.dash ? ' stroke-dasharray="5 5"' : ''}/>`;
  const path = (d, c, o = {}) => `<path d="${d}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.2}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>`;
  const circ = (x, y, r, c, o = {}) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${o.fill ? col(o.fill) : col(c)}" fill-opacity="${o.fo != null ? o.fo : 1}"${o.sw ? ` stroke="${col(c)}" stroke-width="${o.sw}"` : ''}${o.dash ? ' stroke-dasharray="4 4"' : ''}/>`;
  const ell = (x, y, rx, ry, c, o = {}) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${col(c)}" fill-opacity="${o.fo != null ? o.fo : 0.08}" stroke="${col(c)}" stroke-width="${o.sw || 2}"${o.dash ? ' stroke-dasharray="6 6"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const CARD = '#1b1f27';
  const BG = '#16181d';
  // centre y of line i of a code card drawn by rs(x, y, …, { s })
  const LY = (y, i, s = 14) => n1(y + 9 + i * s * 1.5 + s * 0.75);
  // a highlight bar behind line i of a code card (drawn over it, translucent)
  const hlb = (x, y, lines, i, c, s = 14) => rs(x, y, lines, { s, only: 'hl', hl: [i], hc: c });
  const bare = l => l.replace(/^\+\d+/, '').replace(/^[a-z]{1,2}\|/, '');
  // strike out line i of a code card: dim it and draw a red line through its text
  const strike = (x, y, lines, i, s = 14, c = 'r') => {
    const L = bare(lines[i]), lead = L.length - L.trimStart().length, cw = s * 0.6, w = rs.size(lines, s).w, lh = s * 1.5;
    return rect(x + 6, y + 9 + i * lh - 1, w - 12, lh, CARD, 0.55) +
      line(x + 16 + lead * cw - 2, LY(y, i, s), x + 16 + L.length * cw + 2, LY(y, i, s), c, { sw: 2.5 });
  };
  // replace the text of line i of a code card (covers the old line, writes the new one, tinted)
  const swapLine = (x, y, lines, i, txt, s = 14, c = 'r') => {
    const w = rs.size(lines, s).w, lh = s * 1.5;
    return rect(x + 6, y + 9 + i * lh - 1, w - 12, lh, CARD, 1) + rect(x + 6, y + 9 + i * lh - 1, w - 12, lh, c, 0.16, { rx: 4 }) +
      `<text x="${n1(x + 16)}" y="${n1(y + 9 + s + i * lh)}" font-size="${s}" class="mono" xml:space="preserve" fill="${col('i')}">${hl(txt)}</text>`;
  };
  // a fuel gauge: an upper half dial from 0 to max, needle at v
  const gauge = (cx, cy, r, v, max, o = {}) => {
    const a = Math.PI - (v / max) * Math.PI, c = o.c || 's';
    let s = path(`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`, 's', { sw: 6 });
    for (let k = 0; k <= max; k++) { const b = Math.PI - (k / max) * Math.PI; s += line(cx + Math.cos(b) * (r - 10), cy - Math.sin(b) * (r - 10), cx + Math.cos(b) * (r - 3), cy - Math.sin(b) * (r - 3), 's', { sw: 1.5 }); }
    s += line(cx, cy, cx + Math.cos(a) * (r - 8), cy - Math.sin(a) * (r - 8), c, { sw: 3.5 }) + circ(cx, cy, 5, c);
    s += t(cx - r, cy + 18, '0', { s: 13, c: 'd', a: 'middle' }) + t(cx + r, cy + 18, String(max), { s: 13, c: 'd', a: 'middle' });
    return s + (o.l ? t(cx, cy + 22, o.l, { s: o.ls || 15, a: 'middle', c, w: 700 }) : '');
  };
  // a triangle of dots, k rows, bottom row on yb, centred on cx
  const dotTri = (cx, yb, k, sp, c = 'sp', r = 3) => {
    let s = '';
    for (let i = 0; i < k; i++) for (let j = 0; j <= i; j++) s += circ(cx - i * sp / 2 + j * sp, yb - (k - 1 - i) * sp * 0.87, r, c);
    return s;
  };
  // a row of value cells
  const cells = (x, y, vals, o = {}) => {
    const w = o.w || 50, h = o.h || 36, c = o.c || 'ex', gap = o.gap || 0;
    return vals.map((v, i) => box(x + i * (w + gap), y, w, h, c, { fo: o.fo != null ? o.fo : 0.1, rx: 4, dash: o.dash, sw: 1.5, l: String(v), ls: o.s || 15, lm: 1, lc: 'i' }) +
      (o.idx ? t(x + i * (w + gap) + w / 2, y + h + 16, String(i), { s: 13, c: 'd', a: 'middle', m: 1 }) : '')).join('');
  };
  // a small cup
  const cup = (cx, y, c) => path(`M ${cx - 26} ${y} L ${cx + 26} ${y} L ${cx + 20} ${y + 46} L ${cx - 20} ${y + 46} Z`, c, { fill: c, fo: 0.18 }) +
    path(`M ${cx + 24} ${y + 10} C ${cx + 42} ${y + 10} ${cx + 42} ${y + 32} ${cx + 22} ${y + 32}`, c);
  // a terminal, sized to its rows
  // coloured rows are written [text, colour]; tty wants a list of segments, so wrap them
  const segs = rows => rows.map(r => Array.isArray(r) && typeof r[0] === 'string' ? [r] : r);
  const term = (x, y, w, rows, o = {}) => tty(x, y, w, n1(30 + (o.s || 13) + (rows.length - 1) * (o.s || 13) * 1.45 + 14), segs(rows), { s: 13, ...o });
  const termH = (n, s = 13) => n1(30 + s + (n - 1) * s * 1.45 + 14);

  /* ---------------- shared code ---------------- */
  const TRI = ['spec fn triangle(n: nat) -> nat', '    decreases n,', '{', '    if n == 0 { 0 } else { n + triangle((n - 1) as nat) }', '}'];
  const REC07 = ['fn rec_triangle(n: u32) -> (sum: u32)', '    ensures', '        sum == triangle(n as nat),', '    decreases n,', '{', '    if n == 0 {', '        0', '    } else {', '        n + rec_triangle(n - 1)', '    }', '}'];
  const REC = ['fn rec_triangle(n: u32) -> (sum: u32)', '    requires', '        triangle(n as nat) <= u32::MAX,', '    ensures', '        sum == triangle(n as nat),', '    decreases n,', '{', '    if n == 0 {', '        0', '    } else {', '        n + rec_triangle(n - 1)', '    }', '}'];
  const TAIL = ['fn tail_triangle(n: u32, idx: u32, sum: &mut u32)', '    requires', '        idx <= n,', '        *old(sum) == triangle(idx as nat),', '        triangle(n as nat) <= u32::MAX,', '    ensures', '        *final(sum) == triangle(n as nat),', '    decreases n - idx,', '{', '    if idx < n {', '        let idx = idx + 1;', '        *sum = *sum + idx;', '        tail_triangle(n, idx, sum);', '    }', '}'];
  const MONO = ['proof fn triangle_is_monotonic(i: nat, j: nat)', '    ensures', '        i <= j ==> triangle(i) <= triangle(j),', '    decreases j,', '{', '    if j == 0 {', '    } else {', '        triangle_is_monotonic(i, (j - 1) as nat);', '    }', '}'];
  const LOOP = ['fn loop_triangle(n: u32) -> (sum: u32)', '    requires', '        triangle(n as nat) <= u32::MAX,', '    ensures', '        sum == triangle(n as nat),', '{', '    let mut sum: u32 = 0;', '    let mut idx: u32 = 0;', '    while idx < n', '        invariant', '            idx <= n,', '            sum == triangle(idx as nat),', '            triangle(n as nat) <= u32::MAX,', '        decreases n - idx,', '    {', '        idx = idx + 1;', '        assert(sum + idx <= u32::MAX) by {', '            triangle_is_monotonic(idx as nat, n as nat);', '        }', '        sum = sum + idx;', '    }', '    sum', '}'];
  const LOOP_G = 'essss' + 'eeee' + 'sssss' + 'ee' + 'ppp' + 'eeee';
  const LX = 30, LYY = 22; // where the loop_triangle card sits

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Verus says no', b: '2.1',
    tech: 'Top left: the lilac triangle card (spec fn, decreases n). Step 1: dot triangles for n = 1, 2, 3, 4 and 10 on the right, labelled 1, 3, 6, 10 … 55. Step 2: blue test card below with two teal asserts; a green ✓ beside triangle(0) == 0. Step 3: red ✗ beside triangle(10) == 55 and the terminal with the real error. Step 4: a pocket calculator showing 55 and the caption line.',
    mo: ['A recursive spec function: triangle(n).', 'Triangle numbers as dots: 1, 3, 6, 10 … 55.', 'triangle(0) == 0: verified.', 'triangle(10) == 55: assertion failed.', 'The definition is right, the number is right. Verus says no.'],
    vo: "Here's a function that adds up the numbers from zero to n. It's a spec function, a piece of mathematics, and it calls itself. {s1} These are the triangle numbers: one, three, six, ten, and triangle of ten is fifty-five. {s2} Now a test. Assert that triangle of zero is zero. Verus agrees. {s3} Assert that triangle of ten is fifty-five. Assertion failed. {s4} The definition is right. The number is right. Verus says no.",
    why: 'A true fact Verus refuses: the puzzle the first half of the video solves.',
    svg: () => {
      const T = ['fn test_triangle_fail() {', '    assert(triangle(0) == 0);', '    assert(triangle(10) == 55);', '}'];
      const minis = [[1, 612], [2, 646], [3, 690], [4, 744]];
      return hd('Verus says no') + rs(40, 80, TRI, { s: 15, gut: 'sssss' }) +
        frag(1, minis.map(([k, x]) => dotTri(x, 262, k, 12)).join('') + t(790, 258, '…', { s: 22, c: 'd', a: 'middle' }) + dotTri(880, 262, 10, 11) +
          [[612, '1'], [646, '3'], [690, '6'], [744, '10'], [880, '55']].map(([x, v]) => t(x, 292, v, { s: 16, a: 'middle', w: 700 })).join('') +
          cap(600, 320, 'triangle(n) for n = 1, 2, 3, 4 … 10', { s: 14, m: 1 })) +
        frag(2, rs(40, 235, T, { s: 15, gut: 'eppe' }) + check(372, LY(235, 1, 15) + 8) + t(392, LY(235, 1, 15) + 6, 'verified', { s: 15, c: 'g', w: 700 })) +
        frag(3, cross(372, LY(235, 2, 15) + 8) + t(392, LY(235, 2, 15) + 6, 'assertion failed', { s: 15, c: 'r', w: 700 }) +
          term(40, 362, 560, [['error: assertion failed', 'r'], '   |     assert(triangle(10) == 55);', ['   |            ^^^^^^^^^^^^^^^^^^ assertion failed', 'r'], 'verification results:: 2 verified, 1 errors'])) +
        frag(4, box(690, 345, 150, 160, 's', { fo: 0.08, rx: 12 }) + rect(705, 358, 120, 42, '#0d0f13', 1, { rx: 5 }) + t(814, 389, '55', { s: 28, m: 1, a: 'end', c: 'g', w: 700 }) +
          [0, 1, 2].map(r => [0, 1, 2].map(c => rect(708 + c * 40, 412 + r * 30, 32, 22, 's', 0.25, { rx: 4 })).join('')).join('') +
          t(500, 540, 'The definition is right. The number is right. Verus says no.', { a: 'middle', s: 20, w: 700 }));
    } });

  add({ s: 0, ti: 'Title: Down to Zero', b: '2.1',
    tech: 'A faint staircase of calls counting 10 down to 0 across the frame; a dark band with the title "Down to Zero" and "Verified Rust · video 2 of 9". Steps 1–3: three lines below the band, each with a coloured dot: slate (fuel), teal (induction), blue (loops).',
    mo: ['Down to Zero.', 'Why the solver stops unfolding.', 'How to prove it for every n.', 'How a loop carries its proof down to zero.'],
    vo: "This video is about recursion and loops. {s1} Why the solver can't unfold a recursive definition as far as it likes. {s2} How you prove a fact for every n anyway. {s3} And how a loop carries its proof with it, every time round, all the way down to zero.",
    why: 'Title card and the three questions the video answers.',
    svg: () => {
      let st = '';
      for (let k = 10; k >= 0; k--) {
        const i = 10 - k, x = 60 + i * 80, y = 120 + i * 20;
        st += line(x, y, x + 80, y, 'sp', { sw: 3 }) + (k ? line(x + 80, y, x + 80, y + 20, 'sp', { sw: 3 }) : '') + t(x + 40, y - 8, String(k), { s: 15, m: 1, a: 'middle', c: 'sp' });
      }
      const L = (f, y, c, s) => frag(f, circ(232, y - 6, 7, c) + t(250, y, s, { s: 21, w: 600 }));
      return g(st, { op: 0.35 }) + rect(0, 178, 1000, 124, BG, 0.92) +
        t(500, 252, 'Down to Zero', { a: 'middle', s: 58, w: 800 }) + t(500, 286, 'Verified Rust · video 2 of 9', { a: 'middle', s: 17, c: 'd' }) +
        L(1, 392, 's', 'why the solver stops unfolding a recursive definition') +
        L(2, 434, 'pf', 'how to prove a fact for every n anyway') +
        L(3, 476, 'ex', 'how a loop carries its proof all the way down to zero');
    } });

  /* ============ S1 · Four things to carry in ============ */
  add({ s: 1, ti: 'Four things to carry in', b: '2.2',
    tech: 'Four tiles built in turn. 1 (top left): a contract card for rec_triangle, "a caller sees the card, never the body". 2 (top right): three mode tags spec / proof / exec with what each does; "spec and proof are ghost: checked, then erased". 3 (bottom left): the integer line: int both ways (lilac), nat from 0, a short blue u32 bar 0 … u32::MAX. 4 (bottom right): an assert … by block calling the monotonic lemma; its fact drops onto a "known facts" shelf.',
    mo: ['What this video leans on.', 'Contracts.', 'Three modes.', 'Spec arithmetic is mathematics.', 'Lemmas give facts.'],
    vo: "Four things this video leans on. {s1} Contracts. requires is what callers must promise, and ensures is what the function promises back. A caller sees the card, never the body. {s2} Three modes. Spec code says what's true, proof code says why, and exec code does the work. Spec and proof are ghost: checked, then erased. {s3} Spec arithmetic is mathematics. int and nat are unbounded, so in a contract, x plus y never overflows. {s4} And lemmas. A proof function's ensures is a fact. Call it inside an assert by, and the solver can use that fact.",
    why: 'A one-frame refresher so the video stands alone.',
    svg: () => {
      const tile = (f, x, y, w, h, c, title, inner) => frag(f, box(x, y, w, h, c, { fo: 0.04 }) + rect(x + 16, y + 17, 12, 12, c, 0.9, { rx: 3 }) + t(x + 38, y + 29, title, { s: 18, w: 700 }) + inner);
      return hd('Four things to carry in') + cap(40, 84, 'what the rest of this video leans on') +
        tile(1, 40, 115, 420, 200, 'sp', 'Contracts',
          contract(56, 150, 'fn rec_triangle(n: u32) -> (sum: u32)', ['triangle(n as nat) <= u32::MAX'], ['sum == triangle(n as nat)'], { s: 13, w: 388 }) +
          cap(56, 300, 'a caller sees the card, never the body', { s: 14 })) +
        tile(2, 480, 115, 480, 200, 'pf', 'Three modes',
          mode(500, 152, 'spec', { w: 78 }) + t(596, 170, 'what is true', { s: 16 }) +
          mode(500, 190, 'proof', { w: 78 }) + t(596, 208, 'why it is true', { s: 16 }) +
          mode(500, 228, 'exec', { w: 78 }) + t(596, 246, 'does the work', { s: 16 }) +
          cap(500, 296, 'spec and proof are ghost: checked, then erased', { s: 14 })) +
        tile(3, 40, 330, 420, 205, 'sp', 'Spec arithmetic is mathematics',
          arr(250, 432, 60, 432, 'sp') + arr(250, 432, 440, 432, 'sp') + t(64, 420, 'int', { s: 15, m: 1, c: 'sp' }) +
          line(180, 424, 180, 440, 'i', { sw: 2 }) + t(180, 400, '0', { s: 13, a: 'middle', m: 1 }) +
          arr(180, 384, 440, 384, 'sp', { sw: 2 }) + t(380, 376, 'nat', { s: 15, m: 1, c: 'sp' }) +
          rect(180, 452, 120, 10, 'ex', 0.85, { rx: 3 }) + t(186, 482, 'u32: 0 … u32::MAX', { s: 13, m: 1, c: 'ex' }) +
          cap(56, 518, 'in a spec, x + y never overflows', { s: 14 })) +
        tile(4, 480, 330, 480, 205, 'pf', 'Lemmas give facts',
          rs(496, 366, ['assert(*sum + idx <= u32::MAX) by {', '    triangle_is_monotonic(idx as nat, n as nat);', '}'], { s: 14, gut: 'ppp' }) +
          arr(713, 452, 713, 476, 'pf') + t(510, 500, 'idx <= n ==> triangle(idx) <= triangle(n)', { s: 14, m: 1, c: 'pf' }) +
          line(496, 510, 944, 510, 'pf', { sw: 3 }) + cap(496, 528, 'known facts', { s: 13 }));
    } });

  /* ============ S2 · Recursive definitions must end ============ */
  add({ s: 2, ti: 'A definition that never ends', b: '2.3',
    tech: 'Lilac bogus card. Step 1: terminal with the real error (missing decreases clause), "the solver is never asked". Step 2: dashed "if Verus had accepted it" panel: bogus(3) == bogus(3) + 1, subtract, 0 == 1. Step 3: red FALSE stamp. Step 4: lilac banner "Every recursive spec function must end."',
    mo: ['bogus(i) = bogus(i) + 1.', 'Rejected: must have a decreases clause.', 'If accepted: 0 == 1.', 'False, and from false, anything.', 'Every recursive spec function must end.'],
    vo: "Why must a recursive definition end? Here's one that doesn't: bogus of i is bogus of i, plus one. {s1} Verus rejects it at once: a recursive function must have a decreases clause. {s2} Suppose it were accepted. Then bogus of three equals bogus of three plus one. Take bogus of three from both sides, and zero equals one. {s3} That's false, and from false you can prove anything. {s4} So every recursive spec function must end, and you say why.",
    why: 'Termination is a soundness question, not a nicety.',
    svg: () => hd('A definition that never ends') + rs(40, 90, ['spec fn bogus(i: int) -> int {', '    bogus(i) + 1', '}'], { s: 16, gut: 'sss' }) +
      frag(1, term(40, 205, 540, [['error: recursive function must have a `decreases` clause', 'r'], '  | spec fn bogus(i: int) -> int {', ['  |      ^^^^^^^^^^^^^^^^^^^^^^^', 'r']], { s: 14 }) +
        cap(40, 330, 'it stops here: the solver is never asked')) +
      frag(2, box(620, 120, 340, 260, 'd', { dash: 1, fo: 0.03 }) + t(640, 150, 'if Verus had accepted it …', { s: 15, c: 'd', it: 1 }) +
        t(640, 200, 'bogus(3) == bogus(3) + 1', { s: 17, m: 1 }) + cap(640, 236, 'take bogus(3) from both sides', { s: 14 }) +
        t(640, 286, '0 == 1', { s: 24, m: 1, w: 700 })) +
      frag(3, stamp(840, 280, 'FALSE', 'r', { s: 22 }) + t(640, 350, 'and from false, anything follows', { s: 15, c: 'r' })) +
      frag(4, box(40, 420, 920, 80, 'sp', { fo: 0.08 }) + t(500, 469, 'Every recursive spec function must end.', { a: 'middle', s: 24, w: 700 })) });

  add({ s: 2, ti: 'decreases: a countdown', b: '2.3',
    tech: 'triangle card, decreases n highlighted teal. Step 1: a staircase of calls triangle(4) … triangle(0), each with a teal counter 4, 3, 2, 1, 0. Step 2: a green floor at 0 and two captions. Step 3: the changed card (call triangle(n)), a red flat loop that stays at 4, and the real "could not prove termination" error.',
    mo: ['decreases n: the measure.', 'A staircase counting 4, 3, 2, 1, 0.', 'Down by at least 1, never below 0: the calls stop.', 'triangle(n): the measure stays put; could not prove termination.'],
    vo: "The fix is a decreases clause: here, decreases n. {s1} Picture the calls as a staircase. Triangle of four calls three, then two, one, zero. Beside each call is the measure, the expression after decreases. {s2} Each call must lower it by at least one, and it can't go below zero. There's a floor, so the calls must stop. {s3} Now break it: call triangle of n instead. The measure stays at four, the staircase becomes a loop, and Verus says: could not prove termination.",
    why: 'decreases as a countdown with a floor.',
    svg: () => {
      let st = '';
      for (let k = 4; k >= 0; k--) {
        const i = 4 - k, x = 562 + i * 62, y = 128 + i * 44;
        st += box(x, y, 114, 32, 'sp', { fo: 0.1, l: `triangle(${k})`, ls: 14, lm: 1, lc: 'i' }) + circ(x + 132, y + 16, 13, 'pf', { fo: 0.2, sw: 2 }) + t(x + 132, y + 21, String(k), { s: 15, a: 'middle', c: 'pf', w: 700 }) +
          (k ? arr(x + 40, y + 34, x + 74, y + 44, 'd', { sw: 2, h: 8 }) : '');
      }
      const BAD = ['spec fn triangle(n: nat) -> nat', '    decreases n,', '{', '    if n == 0 { 0 } else { n + triangle(n) }', '}'];
      return hd('decreases: a countdown') + rs(40, 80, TRI, { s: 14, gut: 'sssss', hl: [1], hc: 'pf' }) +
        frag(1, st + t(708, 150, '← the measure', { s: 13, c: 'pf' })) +
        frag(2, line(545, 350, 960, 350, 'g', { sw: 3 }) + t(552, 372, 'the floor: 0', { s: 14, c: 'g' }) +
          t(40, 240, 'each call lowers the measure by at least 1,', { s: 16 }) + t(40, 266, 'and it never goes below 0: so the calls stop', { s: 16 })) +
        frag(3, cap(40, 388, 'change one call:', { s: 14 }) + rs(40, 397, BAD, { s: 14, gut: 'sssss', hl: [3], hc: 'r' }) +
          box(562, 395, 114, 32, 'r', { fo: 0.1, l: 'triangle(4)', ls: 14, lm: 1, lc: 'i' }) + path('M 676 403 C 730 380 730 446 680 424', 'r') + arr(700, 432, 681, 424, 'r', { h: 8 }) +
          circ(770, 411, 13, 'r', { fo: 0.2, sw: 2 }) + t(770, 416, '4', { s: 15, a: 'middle', c: 'r', w: 700 }) + t(792, 416, 'stays at 4', { s: 14, c: 'r' }) +
          term(562, 446, 398, [['error: could not prove termination', 'r'], '  | … else { n + triangle(n) }', ['  |              ^^^^^^^^^^^', 'r']]));
    } });

  /* ============ S3 · Fuel ============ */
  add({ s: 3, ti: 'Unfolding', b: '2.4',
    tech: 'Row 1: min(a + 1, 5); step 1 unfolds it once into its if, green "no calls left". Row 2: triangle(x); step 2 unfolds it three times, each version longer, the inner triangle call gold, the last line fading at the edge. Step 3: the Z3 box with a fuel gauge, needle at 1. Step 4: with fuel 1, triangle(10) ⇒ 10 + a grey closed box triangle(9) "?", red "not enough for 55".',
    mo: ['How the solver uses a definition.', 'Not recursive: inline it, done.', 'Recursive: every unfolding makes another call.', 'A budget per call: fuel, default 1.', 'Fuel 1: triangle(10) = 10 + something.'],
    vo: "So why did fifty-five fail? Look at how the solver uses a definition. {s1} A function that isn't recursive is simply inlined: min becomes an if, and the call is gone. {s2} Inline triangle, though, and you get another call to triangle. Inline that, and there's another. It never finishes by itself. {s3} So each call gets a budget, called fuel. Each nested unfolding costs one unit, and the default is one. {s4} With one unit, triangle of ten becomes ten plus triangle of nine, and triangle of nine stays a closed box. Ten plus something isn't enough for fifty-five.",
    why: 'Fuel explains the cold open’s failure.',
    svg: () => hd('Unfolding') +
      cap(40, 98, 'not recursive:', { s: 14 }) + t(40, 130, 'min(a + 1, 5)', { s: 16, m: 1 }) +
      frag(1, arr(184, 125, 226, 125, 'd') + t(236, 130, 'if a + 1 <= 5 { a + 1 } else { 5 }', { s: 16, m: 1 }) + check(590, 132) + t(608, 130, 'no calls left', { s: 15, c: 'g' })) +
      cap(40, 178, 'recursive:', { s: 14 }) + t(40, 210, 'triangle(x)', { s: 16, m: 1 }) +
      frag(2, t(40, 246, '⇒ if x == 0 { 0 } else { x + {a|triangle(x - 1)} }', { s: 15, m: 1 }) +
        t(40, 276, '⇒ if x == 0 { 0 } else { x + (if x - 1 == 0 { 0 } else { x - 1 + {a|triangle(x - 2)} }) }', { s: 15, m: 1 }) +
        t(40, 306, '⇒ if x == 0 { 0 } else { x + (if x - 1 == 0 { 0 } else { x - 1 + (if x - 2 == 0 …', { s: 15, m: 1, op: 0.5 }) +
        cap(40, 336, 'never finishes by itself', { s: 14, c: 'a' })) +
      frag(3, z3(40, 380, { w: 120, h: 80 }) + gauge(250, 450, 48, 1, 11, { c: 'a' }) + t(318, 420, 'fuel', { s: 18, w: 700 }) +
        t(318, 444, 'each nested unfolding costs 1', { s: 14, c: 'd' }) + t(318, 466, 'default: 1', { s: 14, c: 'a' })) +
      frag(4, cap(640, 392, 'with fuel 1:', { s: 14 }) + t(640, 424, 'triangle(10)', { s: 16, m: 1 }) +
        t(640, 466, '⇒ 10 +', { s: 16, m: 1 }) + box(714, 444, 128, 32, 'd', { fo: 0.15, l: 'triangle(9)', ls: 14, lm: 1, lc: 'd' }) + t(858, 468, '?', { s: 24, c: 'a', w: 800 }) +
        cross(650, 512) + t(668, 512, 'not enough for 55', { s: 15, c: 'r' }) + cap(640, 538, '10 plus something', { s: 14 })) });

  add({ s: 3, ti: 'More fuel', b: '2.4',
    tech: 'Code: assert(triangle(10) == 55) by { reveal_with_fuel(triangle, 11); }. Step 1: gauge at 11; a chain of eleven boxes k = 10 … 0 opening down, values 55 … 0 flowing back up (green arrow), ✓ verified. Step 2: the same with fuel 10: the last box red "?", "assertion failed", caption. Step 3: a ladder of asserts triangle(0) … triangle(10) climbing up-right, each ✓, caption. Step 4: triangle(1) == 1 alone ✗; note "prefer the by block".',
    mo: ['Raise the budget where it is needed.', 'Fuel 11: down to triangle(0), sums back up to 55.', 'Fuel 10: the bottom box stays shut.', 'Or a ladder: one unfolding per rung.', 'A rung alone fails; prefer the by block.'],
    vo: "You can raise the budget, right where it's needed: reveal with fuel, triangle, eleven, inside an assert by. {s1} Now the solver unfolds all the way down to triangle of zero, and the sums come back up to fifty-five. Verified. {s2} Why eleven? With ten, the bottom box stays closed, and the assertion fails. Ten calls down, plus the bottom one. {s3} You can also climb a ladder: assert triangle of zero, then one, then two, up to ten. Each rung needs one unfolding, standing on the rung below. {s4} Remove the rung below, and triangle of one fails on its own. The by block is better: it says exactly what was missing.",
    why: 'Fuel is a budget you can raise, locally.',
    svg: () => {
      const FUEL = ['fn test_triangle_assert_by() {', '    assert(triangle(10) == 55) by {', '        reveal_with_fuel(triangle, 11);', '    }', '}'];
      const vals = [55, 45, 36, 28, 21, 15, 10, 6, 3, 1, 0];
      const bx = i => 130 + i * 72;
      const rung = ['assert(triangle(0) == 0);', 'assert(triangle(1) == 1);', 'assert(triangle(2) == 3);', '⋮', 'assert(triangle(10) == 55);'];
      return hd('More fuel') + rs(40, 80, FUEL, { s: 15, gut: 'epppe', hl: [2], hc: 'a' }) +
        frag(1, gauge(578, 172, 44, 11, 11, { c: 'a' }) + t(578, 200, 'fuel 11', { s: 15, a: 'middle', c: 'a', w: 700 }) +
          cap(40, 256, 'k:', { s: 14 }) + cap(40, 308, 'value:', { s: 14 }) +
          vals.map((v, i) => box(bx(i), 236, 60, 30, 'sp', { fo: 0.1, l: String(10 - i), ls: 14, lm: 1, lc: 'i' }) + t(bx(i) + 30, 308, String(v), { s: 15, m: 1, a: 'middle', c: i ? 'i' : 'g', w: 700 }) +
            (i < 10 ? arr(bx(i) + 60, 251, bx(i) + 72, 251, 'd', { sw: 1.5, h: 6 }) : '')).join('') +
          arr(bx(10) + 30, 326, bx(0) + 30, 326, 'g', { sw: 2 }) + check(440, LY(80, 1, 15) + 8) + t(458, LY(80, 1, 15) + 6, 'verified', { s: 15, c: 'g', w: 700 })) +
        frag(2, t(40, 372, 'reveal_with_fuel(triangle, 10)', { s: 14, m: 1 }) +
          vals.map((v, i) => box(330 + i * 34, 352, 28, 28, i === 10 ? 'r' : 'sp', { fo: 0.1, rx: 4, sw: 1.5, l: i === 10 ? '?' : String(10 - i), ls: 13, lm: 1, lc: i === 10 ? 'r' : 'i' })).join('') +
          cross(718, 373) + t(736, 372, 'assertion failed', { s: 15, c: 'r' }) + cap(330, 402, 'ten calls down, plus the bottom one: eleven', { s: 14 })) +
        frag(3, rung.map((s, i) => t(40 + i * 30, 532 - i * 24, s, { s: 14, m: 1, c: s === '⋮' ? 'd' : 'i' }) + (s === '⋮' ? '' : check(40 + i * 30 + s.length * 8.4 + 14, 533 - i * 24, 'g', 18))).join('') +
          t(470, 452, 'one unfolding per rung,', { s: 16 }) + t(470, 476, 'standing on the rung below', { s: 16 })) +
        frag(4, t(470, 520, 'assert(triangle(1) == 1);', { s: 14, m: 1 }) + cross(694, 521, 'r', 18) + t(708, 520, 'fails on its own', { s: 14, c: 'r' }) +
          box(650, 140, 310, 62, 'g', { fo: 0.07 }) + t(666, 166, 'prefer the by block:', { s: 15, w: 700, c: 'g' }) + t(666, 190, 'it says exactly what was missing', { s: 14 }));
    } });

  /* ============ S4 · Recursive exec functions ============ */
  add({ s: 4, ti: 'First try: rec_triangle', b: '2.5',
    tech: 'Blue rec_triangle card (ensures, decreases n). Step 1: red bar under n + rec_triangle(n - 1) and the real overflow error, "the answer may not fit in 32 bits". Step 2: the card is replaced by the version with requires triangle(n as nat) <= u32::MAX (rows highlighted teal), green results line, "Only promise an answer when it fits." Step 3: a caller card that uses it: fuel for triangle(10), then t == 55, ✓.',
    mo: ['An exec function that matches the spec.', 'Overflow: the answer may not fit.', 'requires: only when the answer fits. Verified.', 'A caller gets 55.'],
    vo: "Now compute it in real code. rec_triangle is an exec function on u32, and it ensures the result equals the spec triangle of n. {s1} Verus objects to the addition: possible arithmetic overflow. Of course: for large n, the answer doesn't fit in thirty-two bits. {s2} So it promises less. It requires that triangle of n fits in a u32. Only promise an answer when it fits. Now it verifies. {s3} And a caller can use it: rec_triangle of ten returns fifty-five.",
    why: 'Spec arithmetic lets the contract state exactly when the exec arithmetic is safe.',
    svg: () => {
      const CALL = ['fn caller() {', '    assert(triangle(10) == 55) by { reveal_with_fuel(triangle, 11); }', '    let t = rec_triangle(10);', '    assert(t == 55);', '}'];
      return hd('First try: rec_triangle') +
        fragOut(2, rs(40, 80, REC07, { s: 15, gut: 'essseeeeeee' }) + frag(1, hlb(40, 80, REC07, 8, 'r', 15))) +
        frag(1, cap(470, 112, 'before', { s: 13 }) + term(470, 120, 430, [['error: possible arithmetic underflow/overflow', 'r'], '   |         n + rec_triangle(n - 1)', ['   |         ^^^^^^^^^^^^^^^^^^^^^^^', 'r'], 'verification results:: 2 verified, 1 errors']) +
          cap(470, 262, 'the answer may not fit in 32 bits', { s: 16 })) +
        frag(2, rs(40, 80, REC, { s: 15, gut: 'esssss' + 'eeeeeee', hl: [1, 2], hc: 'pf' }) + cap(470, 302, 'after', { s: 13 }) +
          term(470, 310, 430, [['verification results:: 3 verified, 0 errors', 'g']]) + t(470, 392, 'Only promise an answer when it fits.', { s: 19, w: 700, c: 'g' })) +
        frag(3, rs(40, 414, CALL, { s: 14, gut: 'epeee' }) + check(684, 476) + t(702, 474, 'a caller gets 55', { s: 15, c: 'g', w: 700 }));
    } });

  add({ s: 4, ti: 'Facts passed down the stack', b: '2.5',
    tech: 'The call stack drawn vertically: rec_triangle(10), (9), (8), ⋮, (1), (0). Step 1: a teal token "triangle(10) <= u32::MAX" on the top frame. Step 2: a note "unfold once: triangle(10) == 10 + triangle(9)" and the token for 9 drops to the next frame. Step 3: tokens down to 0. Step 4: the additions on the way back up, each with a green ✓, a green up arrow, and the banner "Ten additions, one precondition."',
    mo: ['Why one precondition covers ten additions.', 'The top call knows triangle(10) fits.', 'Unfold once: so triangle(9) fits.', 'Facts pass down the stack, to 0.', 'Sums on the way up, each under its fact.'],
    vo: "Why does one precondition cover every addition? {s1} The top call, rec_triangle of ten, knows that triangle of ten fits. {s2} To make its recursive call, it must prove that triangle of nine fits. One unfolding gives triangle of ten equals ten plus triangle of nine, so nine fits too. {s3} The same step repeats at every level, so the facts pass down the stack. {s4} Then the additions happen on the way back up, each under the fact that says it fits. Ten additions, one precondition.",
    why: 'The mechanism the tail-recursive version will lack.',
    svg: () => {
      const ks = [10, 9, 8, null, 1, 0], Y = i => 112 + i * 56;
      const fr = (i, k) => k == null ? t(155, Y(i) + 26, '⋮', { s: 22, a: 'middle', c: 'd' }) : box(60, Y(i), 190, 38, 'ex', { fo: 0.1, l: `rec_triangle(${k})`, ls: 14, lm: 1, lc: 'i' });
      const tok = (i, k) => k == null ? t(376, Y(i) + 26, '⋮', { s: 22, a: 'middle', c: 'pf' }) : pill(270, Y(i) + 4, `triangle(${k}) <= u32::MAX`, 'pf', { m: 1, s: 13, h: 30 });
      const sums = ['10 + 45', '9 + 36', '8 + 28', null, '1 + 0', '0'];
      return hd('Facts passed down the stack') + ks.map((k, i) => fr(i, k)).join('') +
        frag(1, tok(0, 10)) +
        frag(2, box(506, 158, 276, 56, 'pf', { fo: 0.05, rx: 8 }) + t(518, 180, 'unfold once:', { s: 13, c: 'd' }) + t(518, 202, 'triangle(10) == 10 + triangle(9)', { s: 13, m: 1 }) +
          arr(376, 150, 376, 166, 'pf', { sw: 2, h: 7 }) + tok(1, 9)) +
        frag(3, [2, 3, 4, 5].map(i => tok(i, ks[i]) + (ks[i] != null && ks[i - 1] != null ? arr(376, Y(i) - 18, 376, Y(i) + 2, 'pf', { sw: 2, h: 7 }) : '')).join('')) +
        frag(4, sums.map((s, i) => s == null ? t(840, Y(i) + 26, '⋮', { s: 22, a: 'middle', c: 'g' }) : t(808, Y(i) + 25, s, { s: 15, m: 1 }) + (i < 5 ? check(900, Y(i) + 26, 'g', 18) : '')).join('') +
          arr(940, 420, 940, 120, 'g', { sw: 2.5 }) + t(808, 444, 'sums on the way up', { s: 13, c: 'g' }) +
          box(40, 462, 920, 72, 'pf', { fo: 0.07 }) + t(500, 492, 'Ten additions, one precondition.', { a: 'middle', s: 20, w: 700 }) +
          t(500, 518, 'each call proves the next call’s precondition, and that is what each addition needs', { a: 'middle', s: 15, c: 'd' }));
    } });

  add({ s: 4, ti: 'A lint, and &mut', b: '2.5',
    tech: 'Left: rec_triangle. Step 1: decreases n struck out; terminal with the real error and its help line (grey). Step 2: caption "for exec code it is a lint". Step 3 (right): mut_triangle, which writes through sum: &mut u32, ensures *final(sum) == …. Step 4: a *sum box with two snapshots, old(sum) on entry and final(sum) on exit; ✓ verifies.',
    mo: ['rec_triangle again.', 'No decreases: an error, with a help line.', 'For exec code, termination is a lint.', 'mut_triangle writes through &mut.', 'old(sum) in, final(sum) out.'],
    vo: "Two smaller points. {s1} Take decreases out, and Verus complains, but its help line says how to switch the check off. {s2} Real programs may loop forever on purpose, so for exec code, termination is a lint. For spec and proof functions it's never optional. {s3} Second, mutable references. mut_triangle writes its answer through one. {s4} Its contract can name the value going in, old of sum, and the value coming out, final of sum. Verus treats the final value like a return value, and this verifies too.",
    why: 'Two details of exec recursion that the tail-recursive version uses.',
    svg: () => {
      const MUT = ['fn mut_triangle(n: u32, sum: &mut u32)', '    requires', '        triangle(n as nat) <= u32::MAX,', '    ensures', '        *final(sum) == triangle(n as nat),', '    decreases n,', '{', '    if n == 0 {', '        *sum = 0;', '    } else {', '        mut_triangle(n - 1, sum);', '        *sum = *sum + n;', '    }', '}'];
      return hd('A lint, and &mut') + rs(40, 80, REC, { s: 14, gut: 'esssss' + 'eeeeeee' }) +
        frag(1, strike(40, 80, REC, 5) + term(40, 386, 470, [['error: recursive function must have a `decreases` clause', 'r'], '  | fn rec_triangle(n: u32) -> (sum: u32)', ['  = help: to disable this check, use', 'd'], ['    `#[verifier::exec_allows_no_decreases_clause]`', 'd'], ['    on the function', 'd']])) +
        frag(2, t(40, 540, 'for exec code it’s a lint you may switch off', { s: 15, c: 'a' })) +
        frag(3, rs(560, 115, MUT, { s: 14, gut: 'esssss' + 'eeeeeeee' })) +
        frag(4, box(560, 450, 150, 46, 'pf', { fo: 0.1, l: 'old(sum)', ls: 15, lm: 1, lc: 'i' }) + arr(716, 473, 800, 473, 'd') + t(758, 462, 'runs', { s: 13, c: 'd', a: 'middle' }) +
          box(806, 450, 150, 46, 'pf', { fo: 0.1, l: 'final(sum)', ls: 15, lm: 1, lc: 'i' }) +
          cap(635, 518, 'value going in', { s: 14, a: 'middle' }) + cap(881, 518, 'value coming out', { s: 14, a: 'middle' }) +
          check(880, 541) + t(898, 540, 'verifies', { s: 15, c: 'g', w: 700 }));
    } });

  add({ s: 4, ti: 'Your turn: add first', b: '2.5',
    tech: 'Left: rec_triangle as a contract card, and its body below. Right: tail_triangle in full (sum carried in &mut, idx counting up). Step 1: the shared row triangle(n as nat) <= u32::MAX highlighted gold on both. Step 2: body order: left "recurse first, then add", right lines *sum = *sum + idx and the call highlighted, "add first, then recurse". Step 3: pause ring and the question. Step 4: red bar under *sum + idx and the real overflow error. ' + PAUSE,
    mo: ['A tail-recursive version.', 'The same precondition.', 'Recurse-then-add versus add-then-recurse.', 'Same precondition. Does it verify?', 'No: possible overflow at *sum + idx.'],
    vo: "Here's a version that works on the way down. tail_triangle carries the running sum in a mutable reference, and idx counts up to n. {s1} Its precondition has the very same line: triangle of n fits in a u32. {s2} The difference is the order. rec_triangle recurses first, then adds. tail_triangle adds first, then recurses. {s3} Same precondition as the version that verified. Does this one verify? <gap 4> {s4} No. Possible arithmetic overflow, at sum plus idx.",
    why: 'Pause beat 1: the viewer predicts that a familiar precondition is no longer enough.',
    svg: () => {
      const BODY = ['if n == 0 {', '    0', '} else {', '    n + rec_triangle(n - 1)', '}'];
      return hd('Your turn: add first') +
        contract(40, 90, 'fn rec_triangle(n: u32) -> (sum: u32)', ['triangle(n as nat) <= u32::MAX'], ['sum == triangle(n as nat)'], { s: 14, w: 400 }) +
        rs(40, 245, BODY, { s: 14, gut: 'eeeee' }) + rs(490, 120, TAIL, { s: 14, gut: 'essssssseeeeeee' }) +
        frag(1, rect(46, 148, 388, 21, 'a', 0.18, { rx: 4 }) + hlb(490, 120, TAIL, 4, 'a')) +
        frag(2, hlb(40, 245, BODY, 3, 'ex') + t(40, 392, 'recurse first, then add', { s: 15, c: 'ex', w: 700 }) +
          hlb(490, 120, TAIL, 11, 'ex') + hlb(490, 120, TAIL, 12, 'ex') + t(490, 474, 'add first, then recurse', { s: 15, c: 'ex', w: 700 })) +
        pause(3, t(500, 530, 'Same precondition as the version that verified. Does this one verify?', { a: 'middle', s: 19, c: 'a', w: 700 })) +
        frag(4, hlb(490, 120, TAIL, 11, 'r') + cross(964, LY(120, 11) + 7) +
          term(40, 406, 430, [['error: possible arithmetic underflow/overflow', 'r'], '   |         *sum = *sum + idx;', ['   |                ^^^^^^^^^^', 'r']]));
    } });

  add({ s: 4, ti: 'Sums before facts', b: '2.5',
    tech: 'Two panels of call stacks. Left (blue): rec_triangle, a teal fact token per frame going down (triangle(10) fits, triangle(9) fits, …), sums with green ✓ going up. Right (blue): tail_triangle, every call holding the same single token "triangle(n) fits", trying *sum + idx on the way down, each with an amber "?". Step 3: gold banner: we need every partial sum no bigger than the total.',
    mo: ['Why the difference?', 'Recursive: facts down, sums up.', 'Tail: sums on the way down, one fact.', 'Needed: every partial sum ≤ the total.'],
    vo: "Why? {s1} The recursive version proved its facts on the way down and did its sums on the way up, each under a fact that covered it. {s2} The tail-recursive version adds on the way down, before it has those facts. Every call holds only one: the whole of triangle of n fits. Nothing says the partial sum fits. {s3} What's missing is one fact: every partial sum is no bigger than the total.",
    why: 'Names the missing fact precisely.',
    svg: () => {
      const L = [['rec_triangle(10)', 'triangle(10) fits', '10 + 45'], ['rec_triangle(9)', 'triangle(9) fits', '9 + 36'], null, ['rec_triangle(0)', 'triangle(0) fits', '0']];
      const R = [['idx 1', '*sum + 1'], ['idx 2', '*sum + 2'], null, ['idx 10', '*sum + 10']];
      const row = (y, a, b, c, k) => t(56, y, a, { s: 13, m: 1 }) + pill(196, y - 19, b, 'pf', { m: 1, s: 12, h: 26 }) + t(372, y, c, { s: 13, m: 1 }) + (k ? check(438, y + 1, 'g', 16) : '');
      return hd('Sums before facts') +
        frag(1, box(40, 90, 430, 345, 'ex', { fo: 0.04 }) + t(56, 120, 'rec_triangle: facts down, sums up', { s: 16, w: 700 }) +
          L.map((r, i) => r ? row(170 + i * 62, r[0], r[1], r[2], i < 3) : t(260, 170 + i * 62, '⋮', { s: 22, a: 'middle', c: 'd' })).join('') +
          arr(188, 146, 188, 372, 'pf', { sw: 2 }) + t(186, 400, 'facts ↓', { s: 13, c: 'pf', a: 'end' }) +
          arr(454, 372, 454, 146, 'g', { sw: 2 }) + t(456, 400, 'sums ↑', { s: 13, c: 'g', a: 'end' })) +
        frag(2, box(500, 115, 460, 320, 'ex', { fo: 0.04 }) + t(516, 145, 'tail_triangle: sums on the way down', { s: 16, w: 700 }) +
          R.map((r, i) => r ? t(516, 190 + i * 62, r[0], { s: 13, m: 1 }) + pill(580, 171 + i * 62, 'triangle(n) fits', 'pf', { m: 1, s: 12, h: 26 }) + t(760, 190 + i * 62, r[1], { s: 13, m: 1 }) + t(870, 192 + i * 62, '?', { s: 22, c: 'a', w: 800 }) : t(660, 190 + i * 62, '⋮', { s: 22, a: 'middle', c: 'd' })).join('') +
          arr(940, 172, 940, 396, 'a', { sw: 2 }) + t(930, 420, 'adds ↓', { s: 13, c: 'a', a: 'end' })) +
        frag(3, box(40, 455, 920, 80, 'a', { fo: 0.08 }) + t(500, 488, 'We need: every partial sum is no bigger than the total.', { a: 'middle', s: 20, w: 700 }) +
          t(500, 516, 'idx <= n ==> triangle(idx) <= triangle(n)', { a: 'middle', s: 15, m: 1, c: 'a' }));
    } });

  /* ============ S5 · Proof by induction ============ */
  add({ s: 5, ti: 'Only ever growing', b: '2.6',
    tech: 'Dot triangles for n = 0 … 10 in a row, each bigger than the last, values below. Step 1: a gold dashed ceiling u32::MAX just above the last. Step 2: caption. Step 3: lilac box "monotonic: i <= j ==> triangle(i) <= triangle(j)". Step 4: the consequence for idx, and the problem: infinitely many i and j.',
    mo: ['Triangle numbers grow.', 'A ceiling: u32::MAX.', 'The last fits, they only grow: all fit.', 'Monotonic.', 'True for every i and j: how to prove it?'],
    vo: "Here are the triangle numbers from zero to ten. {s1} Draw a ceiling at u32 max. The precondition says the last one fits under it. {s2} If they only ever grow, every one of them fits. {s3} That property is called monotonic: if i is at most j, triangle of i is at most triangle of j. {s4} But that's a claim about every i and j. There are infinitely many, so no amount of fuel will do.",
    why: 'The lemma’s statement, as a picture first.',
    svg: () => {
      let x = 50, s = '';
      const vals = [0, 1, 3, 6, 10, 15, 21, 28, 36, 45, 55];
      for (let k = 0; k <= 10; k++) {
        const w = Math.max(0, k - 1) * 13, cx = x + w / 2;
        s += k ? dotTri(cx, 330, k, 13, 'sp', 3.4) : circ(cx, 330, 4, 'sp', { fill: 'p', fo: 0, sw: 1.5 });
        s += t(cx, 360, String(vals[k]), { s: 15, m: 1, a: 'middle', w: 700 });
        x += w + 18;
      }
      return hd('Only ever growing') + s + cap(50, 388, 'triangle(n), n = 0 … 10', { s: 14, m: 1 }) +
        frag(1, line(40, 205, 930, 205, 'a', { sw: 2.5, dash: 1 }) + t(40, 196, 'u32::MAX', { s: 14, m: 1, c: 'a' })) +
        frag(2, t(500, 430, 'If the last one fits and they only ever grow, every one fits.', { a: 'middle', s: 20, w: 700 })) +
        frag(3, box(200, 452, 600, 44, 'sp', { fo: 0.08 }) + t(216, 480, 'monotonic:', { s: 16, w: 700, c: 'sp' }) + t(330, 480, 'i <= j ==> triangle(i) <= triangle(j)', { s: 16, m: 1 })) +
        frag(4, t(500, 530, 'for every i and j: infinitely many, so no amount of fuel will do', { a: 'middle', s: 15, c: 'a' }));
    } });

  add({ s: 5, ti: 'Induction is recursion', b: '2.6',
    tech: 'Teal lemma card triangle_is_monotonic (ensures the monotonic property, decreases j). Right: a row of dominoes j = 0 … 5, …. Step 1: the if j == 0 {} branch highlighted green, domino 0 lit, "base case". Step 2: the recursive call highlighted teal, threads from each domino j back to j − 1, "induction step". Step 3: the body struck out, red terminal "postcondition not satisfied". Step 4: put back, green results line.',
    mo: ['A lemma that calls itself.', 'Base case: j == 0, nothing to write.', 'Step: call yourself on j - 1.', 'Without the call: postcondition not satisfied.', 'With it: verified.'],
    vo: "You prove it by induction, and in Verus, induction is recursion. Here's the lemma: a proof function with decreases j. {s1} Think of a row of dominoes, one for each j. The base case is j equals zero. Then i is zero too, so there's nothing to write. {s2} For bigger j, the lemma calls itself on j minus one. That call's ensures is the induction hypothesis, and one unfolding of triangle closes the gap. {s3} Remove the recursive call, and the postcondition fails. The call does the work. {s4} Put it back, and it verifies.",
    why: 'Induction as a recursive proof function.',
    svg: () => {
      const dx = j => 530 + j * 66;
      return hd('Induction is recursion') + rs(40, 80, MONO, { s: 14, gut: 'pssspppppp' }) +
        [0, 1, 2, 3, 4, 5].map(j => rect(dx(j), 150, 30, 80, 'pf', 0.1, { rx: 4, sw: 2 }) + t(dx(j) + 15, 254, `j = ${j}`, { s: 13, m: 1, a: 'middle', c: 'd' })).join('') +
        t(dx(6) + 6, 200, '…', { s: 22, c: 'd' }) +
        frag(1, hlb(40, 80, MONO, 5, 'g') + rect(dx(0), 150, 30, 80, 'g', 0.45, { rx: 4, sw: 2 }) + t(530, 292, 'base case: j == 0, so i == 0 too', { s: 14, c: 'g' })) +
        frag(2, hlb(40, 80, MONO, 7, 'pf') + [1, 2, 3, 4, 5].map(j => path(`M ${dx(j) + 15} 146 C ${dx(j) + 8} 122 ${dx(j - 1) + 22} 122 ${dx(j - 1) + 15} 146`, 'pf', { sw: 2 })).join('') +
          t(530, 316, 'step: the call on j - 1 is the induction hypothesis', { s: 14, c: 'pf' })) +
        frag(3, fragOut(4, [5, 6, 7, 8].map(i => strike(40, 80, MONO, i)).join('') +
          term(40, 340, 620, [['error: postcondition not satisfied', 'r'], '   |         i <= j ==> triangle(i) <= triangle(j),', ['   |         ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ failed this postcondition', 'r'], 'verification results:: 2 verified, 1 errors']))) +
        frag(4, term(40, 340, 620, [['verification results:: 3 verified, 0 errors', 'g']]) + check(690, 372) + t(710, 372, 'the call does the work', { s: 16, c: 'g', w: 700 }));
    } });

  add({ s: 5, ti: 'No circular proofs; tail_triangle fixed', b: '2.6',
    tech: 'Top: circular_reasoning (ensures false, calls itself). Step 1: the real missing-decreases error and "decreases makes the row of dominoes finite". Step 2: tail_triangle’s body is replaced by the version with assert(*sum + idx <= u32::MAX) by { triangle_is_monotonic(idx as nat, n as nat); } (teal); a teal fact card drops: triangle(idx) <= triangle(n). Step 3: it stacks on the requires card triangle(n) <= u32::MAX, giving *sum + idx == triangle(idx) <= u32::MAX; green results. Step 4: caption.',
    mo: ['A proof that calls itself forever?', 'Rejected: decreases keeps the dominoes finite.', 'Back to tail_triangle: assert … by the lemma.', 'Two facts stack: the addition fits. Verified.', 'The recursion moved into a lemma.'],
    vo: "Recursive proofs need decreases too. {s1} This proof calls itself and claims false. Verus rejects it for lack of a decreases clause. The measure is what makes the row of dominoes finite. {s2} Now back to tail_triangle. Before the addition, assert that it fits, by calling the lemma on idx and n. {s3} The lemma's fact stacks on the precondition, and the addition fits. Verified. {s4} The recursion moved out of the running code and into a lemma, where it costs nothing at run time.",
    why: 'Closes the tail-recursion story with the lemma.',
    svg: () => {
      const CIRC = ['proof fn circular_reasoning()', '    ensures', '        false,', '{', '    circular_reasoning();', '}'];
      const OLD = ['if idx < n {', '    let idx = idx + 1;', '    *sum = *sum + idx;', '    tail_triangle(n, idx, sum);', '}'];
      const NEW = ['if idx < n {', '    let idx = idx + 1;', '    assert(*sum + idx <= u32::MAX) by {', '        triangle_is_monotonic(idx as nat, n as nat);', '    }', '    *sum = *sum + idx;', '    tail_triangle(n, idx, sum);', '}'];
      return hd('No circular proofs') + rs(40, 80, CIRC, { s: 14, gut: 'pssppp' }) +
        frag(1, term(340, 115, 520, [['error: recursive function must have a `decreases` clause', 'r'], '  | proof fn circular_reasoning()', ['  |       ^^^^^^^^^^^^^^^^^^^^^^^', 'r']]) +
          cap(340, 222, 'a decreases measure makes the row of dominoes finite')) +
        line(40, 246, 960, 246, 'k') + t(40, 276, 'Back to tail_triangle', { s: 18, w: 700 }) +
        fragOut(2, rs(40, 290, OLD, { s: 14, gut: 'eeeee' })) +
        frag(2, rs(40, 290, NEW, { s: 14, gut: 'eepppeee', hl: [2, 3, 4], hc: 'pf' }) +
          box(540, 296, 420, 36, 'pf', { fo: 0.12, rx: 8 }) + t(556, 320, 'lemma:   triangle(idx) <= triangle(n)', { s: 14, m: 1 })) +
        frag(3, box(540, 342, 420, 36, 'sp', { fo: 0.12, rx: 8 }) + t(556, 366, 'requires: triangle(n) <= u32::MAX', { s: 14, m: 1 }) +
          box(540, 388, 420, 36, 'g', { fo: 0.12, rx: 8 }) + t(556, 412, '*sum + idx <= u32::MAX', { s: 14, m: 1 }) + check(930, 413) +
          term(540, 432, 420, [['verification results:: 4 verified, 0 errors', 'g']])) +
        frag(4, box(40, 496, 920, 50, 'pf', { fo: 0.07 }) + t(500, 528, 'The recursion moved out of the running code and into a lemma: no run-time cost.', { a: 'middle', s: 17, w: 700 }));
    } });

  /* ============ S6 · While loops and invariants ============ */
  add({ s: 6, ti: 'From recursion to loop', b: '2.7',
    tech: 'Left: loop_triangle in full (tall card, gutters). Right: tail_triangle in pieces, each joined by a teal dashed thread to its loop counterpart: 1 the requires rows ⇒ the invariant rows; 2 decreases n - idx ⇒ decreases n - idx; 3 the assert … by ⇒ the same assert … by; 4 the recursive call ⇒ back to the top of the loop (a curved thread to while idx < n). Step 5: banner "A loop is a tail-recursive function in disguise."',
    mo: ['loop_triangle.', 'requires ⇒ invariant.', 'decreases ⇒ decreases.', 'assert … by ⇒ the same.', 'The recursive call ⇒ the next lap.', 'A tail-recursive function in disguise.'],
    vo: "From here, it's a short step to a loop: the same computation as a while loop. {s1} Line it up against tail_triangle. Its requires clauses become the loop invariant. {s2} Its decreases becomes the loop's decreases. {s3} The assert by stays as it is. {s4} And the recursive call becomes the jump back to the top of the loop. {s5} A loop is a tail-recursive function in disguise. Its invariant plays the part of the precondition, and Verus checks the loop on its own. This one verifies.",
    why: 'Loops inherit everything learned about tail recursion.',
    svg: () => {
      const end = i => LX + rs.size(LOOP, 14).w + 4;
      const th = (x1, y1, i) => line(x1, y1, end(i), LY(LYY, i), 'pf', { sw: 1.8, dash: 1 }) + circ(end(i), LY(LYY, i), 4, 'pf');
      return rs(LX, LYY, LOOP, { s: 14, gut: LOOP_G }) + t(570, 50, 'From recursion to loop', { s: 24, w: 800 }) + cap(570, 82, 'tail_triangle, in pieces:', { s: 14 }) +
        frag(1, rs(580, 112, ['requires', '    idx <= n,', '    *old(sum) == triangle(idx as nat),', '    triangle(n as nat) <= u32::MAX,'], { s: 14, gut: 'ssss' }) + th(580, 163, 11) + hlb(LX, LYY, LOOP, 10, 'pf') + hlb(LX, LYY, LOOP, 11, 'pf') + hlb(LX, LYY, LOOP, 12, 'pf')) +
        frag(2, rs(580, 236, ['decreases n - idx,'], { s: 14, gut: 's' }) + th(580, 255, 13) + hlb(LX, LYY, LOOP, 13, 'pf')) +
        frag(3, rs(580, 300, ['assert(*sum + idx <= u32::MAX) by {'], { s: 14, gut: 'p' }) + th(580, 319, 16) + hlb(LX, LYY, LOOP, 16, 'pf')) +
        frag(4, rs(580, 364, ['tail_triangle(n, idx, sum);'], { s: 14, gut: 'e' }) + path(`M 580 383 C 552 383 560 ${LY(LYY, 8)} ${end(8)} ${LY(LYY, 8)}`, 'pf', { sw: 1.8, dash: 1 }) + circ(end(8), LY(LYY, 8), 4, 'pf') +
          hlb(LX, LYY, LOOP, 8, 'pf') + cap(580, 424, 'the call ⇒ back to the top of the loop', { s: 13 })) +
        frag(5, box(570, 450, 390, 74, 'g', { fo: 0.07 }) + t(586, 478, 'A loop is a tail-recursive function', { s: 16, w: 700 }) + t(586, 502, 'in disguise. Its invariant is its precondition.', { s: 14 }) + check(938, 478));
    } });

  add({ s: 6, ti: 'Every time round', b: '2.7',
    tech: 'A circular track (slate) with a teal checkpoint flag at the top. Step 1: the flag’s card: the three invariants. Step 2: a blue car on the track, "n = 10, idx: 0, 1, 2 … 10" in the middle, eleven green ✓ below for idx 0 … 10, "eleven checks for ten laps". Step 3: idx <= n struck, idx < n in red; red box "invariant not satisfied at end of loop body", "the last lap ends with idx == n". Step 4: second red box "invariant not satisfied before loop", "n = 0: the car never starts".',
    mo: ['A loop as a track.', 'The flag carries the invariants.', 'Checked before the first lap and after every lap: 11 times.', 'idx < n: fails at the end of the last lap.', 'And before the loop, when n = 0.'],
    vo: "What does an invariant promise? Picture the loop as a track with a checkpoint flag. {s1} The flag carries the three invariants. {s2} With n equal to ten, idx goes from zero to ten. The invariants must hold before the first lap and after every lap: eleven checks for ten laps. {s3} That's why the first says idx is at most n. Make it less than, and Verus finds two problems. The last lap ends with idx equal to n. {s4} And if n is zero, it fails before the loop even starts.",
    why: 'What “invariant” means, in time.',
    svg: () => {
      const INV = ['idx <= n,', 'sum == triangle(idx as nat),', 'triangle(n as nat) <= u32::MAX,'];
      return hd('Every time round') + ell(270, 320, 200, 130, 's', { fo: 0.03, sw: 16, op: 0.35 }) + ell(270, 320, 200, 130, 'd', { fo: 0, sw: 1.5, dash: 1 }) +
        frag(1, line(270, 190, 270, 140, 'pf', { sw: 3 }) + path('M 270 140 L 304 150 L 270 160 Z', 'pf', { fill: 'pf', fo: 0.8 }) +
          box(520, 118, 420, 112, 'pf', { fo: 0.06 }) + t(536, 142, 'checked at the flag', { s: 13, c: 'pf' }) +
          INV.map((s, i) => t(536, 170 + i * 24, s, { s: 15, m: 1 })).join('') + line(306, 152, 520, 170, 'pf', { sw: 1.5, dash: 1 })) +
        frag(2, rect(58, 300, 22, 36, 'ex', 0.85, { rx: 5 }) + t(270, 312, 'n = 10', { s: 18, a: 'middle', w: 700 }) + t(270, 340, 'idx: 0, 1, 2 … 10', { s: 15, a: 'middle', m: 1 }) +
          Array.from({ length: 11 }, (_, i) => check(80 + i * 38, 494, 'g', 20) + t(80 + i * 38, 516, String(i), { s: 13, m: 1, a: 'middle', c: 'd' })).join('') +
          t(520, 492, 'eleven checks for ten laps:', { s: 15 }) + cap(520, 514, 'before the first, and after each one', { s: 14 })) +
        frag(3, line(534, 165, 612, 165, 'r', { sw: 2.5 }) + t(630, 170, '→  idx < n,', { s: 15, m: 1, c: 'r' }) +
          box(520, 262, 420, 72, 'r', { fo: 0.07 }) + t(536, 288, 'invariant not satisfied at end of loop body', { s: 13, m: 1, c: 'r' }) + t(536, 316, 'the last lap ends with idx == n', { s: 15 })) +
        frag(4, box(520, 346, 420, 72, 'r', { fo: 0.07 }) + t(536, 372, 'invariant not satisfied before loop', { s: 13, m: 1, c: 'r' }) + t(536, 400, 'n = 0: the car never starts, and 0 < 0 is false', { s: 15 }));
    } });

  add({ s: 6, ti: 'Three duties', b: '2.7',
    tech: 'Three green-titled boxes. 1 "holds on entry": idx == 0, sum == 0 == triangle(0), triangle(n) fits from the requires. 2 "survives a lap": sum + idx == triangle(idx - 1) + idx == triangle(idx), one unfolding. 3 "enough at the exit": idx <= n and !(idx < n) ⇒ idx == n; sum == triangle(idx) ⇒ sum == triangle(n), the ensures ✓. Step 4: two red side panels: invariant true (too weak: postcondition not satisfied) and invariant false (too strong: invariant not satisfied before loop).',
    mo: ['Three duties of an invariant.', 'Holds on entry.', 'Survives a lap.', 'Enough at the exit.', 'Too weak, too strong.'],
    vo: "So an invariant has three duties. {s1} It must hold on entry: idx and sum start at zero, and triangle of zero is zero. {s2} It must survive a lap: add one to idx and idx to sum, and sum is still triangle of idx. {s3} And it must be enough at the exit. The loop condition is now false, so idx equals n, and sum equals triangle of n: the postcondition. {s4} So it can fail two ways. Too weak, like true, and the postcondition fails. Too strong, like false, and it can't even hold on entry.",
    why: 'Entry, maintenance, exit: the checklist for every invariant.',
    svg: () => {
      const B = (f, x, title, rows, extra = '') => frag(f, box(x, 115, 290, 220, 'g', { fo: 0.05 }) + t(x + 16, 145, title, { s: 18, w: 700, c: 'g' }) +
        rows.map(([s, m, c], i) => t(x + 16, 180 + i * 25, s, { s: m ? 14 : 14, m, c: c || 'i' })).join('') + extra);
      const side = (x, title, c1, err, why) => box(x, 355, 440, 180, 'r', { fo: 0.05 }) + t(x + 16, 383, title, { s: 18, w: 700, c: 'r' }) +
        rs(x + 16, 398, ['while idx < n', '    invariant', '        ' + c1 + ','], { s: 14 }) + t(x + 200, 424, err[0], { s: 13, m: 1, c: 'r' }) + t(x + 200, 444, err[1], { s: 13, m: 1, c: 'r' }) + cap(x + 16, 514, why, { s: 14 });
      return hd('Three duties') +
        B(1, 40, 'holds on entry', [['idx == 0, so idx <= n', 1], ['sum == 0 == triangle(0)', 1], ['triangle(n) fits:', 0, 'd'], ['  from the requires', 0, 'd']], check(306, 146)) +
        B(2, 355, 'survives a lap', [['after idx = idx + 1:', 0, 'd'], ['sum + idx', 1], ['== triangle(idx - 1) + idx', 1], ['== triangle(idx)', 1], ['one unfolding of triangle', 0, 'd']], check(621, 146)) +
        B(3, 670, 'enough at the exit', [['idx <= n', 1], ['!(idx < n)', 1], ['⇒ idx == n', 1, 'a'], ['sum == triangle(idx)', 1], ['⇒ sum == triangle(n)', 1, 'g']], check(936, 146) + t(686, 322, 'that is the ensures', { s: 14, c: 'g' })) +
        frag(4, side(40, 'too weak', 'true', ['postcondition', 'not satisfied'], 'nothing is left at the exit') +
          side(520, 'too strong', 'false', ['invariant not satisfied', 'before loop'], 'it can’t even hold on entry'));
    } });

  add({ s: 6, ti: 'Your turn: say it again?', b: '2.7',
    tech: 'loop_triangle in full on the left. Step 1: the third invariant triangle(n as nat) <= u32::MAX struck out; the same line in the requires highlighted gold; right: "removed from the invariant … still in the requires". Step 2: pause ring and the question. Step 3: red bar on the assert line and the real "assertion failed" error; "the lemma is still called, but nothing says triangle(n) fits". ' + PAUSE,
    mo: ['The working loop.', 'Drop the third invariant; the requires still says it.', 'Does the loop still verify?', 'No: assertion failed.'],
    vo: "Here's one to try. {s1} Take out the third invariant: triangle of n fits. The function's requires says exactly the same thing, and the loop never changes n. {s2} The function already requires this. Does the loop still verify? <gap 4> {s3} No. Assertion failed, inside the loop. The lemma is still called, but inside the loop, nothing says triangle of n fits.",
    why: 'Pause beat 2: the viewer meets loop isolation as a surprise.',
    svg: () => rs(LX, LYY, LOOP, { s: 14, gut: LOOP_G }) + t(570, 50, 'Your turn', { s: 24, w: 800 }) +
      frag(1, strike(LX, LYY, LOOP, 12) + hlb(LX, LYY, LOOP, 2, 'a') +
        cap(570, 140, 'removed from the invariant:', { s: 14 }) + t(570, 164, 'triangle(n as nat) <= u32::MAX', { s: 14, m: 1, c: 'r' }) + t(570, 190, 'still in the function’s requires', { s: 15, c: 'a' })) +
      pause(2, t(570, 246, 'The function already requires this.', { s: 19 }) + t(570, 274, 'Does the loop still verify?', { s: 19, c: 'a', w: 700 })) +
      frag(3, hlb(LX, LYY, LOOP, 16, 'r') + term(565, 312, 395, [['error: assertion failed', 'r'], ' | assert(sum + idx <= u32::MAX) by {', [' |        ^^^^^^^^^^^^^^^^^^^^^ assertion failed', 'r'], 'verification results:: 4 verified, 1 errors']) +
        t(570, 452, 'the lemma is still called,', { s: 15 }) + t(570, 476, 'but inside the loop nothing says', { s: 15, c: 'd' }) + t(570, 500, 'triangle(n) fits', { s: 15, c: 'd' })) });

  add({ s: 6, ti: 'Loop isolation', b: '2.7',
    tech: 'A dashed blue function outline "loop_triangle"; inside, a lilac requires card at the top and a thick-walled slate box "the loop, checked on its own". Step 1: three teal arrows bring the invariants through the wall. Step 2: a lilac arrow from the requires card stops at the wall: red ✗ "stays outside". Step 3 (right): the invariant block with the line back, ✓ verifies. Step 4: the opt-out attribute #[verifier::loop_isolation(false)].',
    mo: ['The loop is checked on its own.', 'Only the invariants pass the wall.', 'The requires stays outside.', 'So say it again: verified.', 'Or opt out.'],
    vo: "This is loop isolation. {s1} Verus checks a loop as if it were a separate function, sealed in a box. The only facts that pass through the wall are the invariants. {s2} The function's requires stays outside. {s3} That keeps each question to the solver small, but anything the loop needs, you say again. Put the line back, and it verifies. {s4} Or opt out, for a function or a single loop, with loop isolation false.",
    why: 'The rule behind pause beat 2.',
    svg: () => hd('Loop isolation') +
      box(40, 90, 560, 440, 'ex', { fo: 0.02, dash: 1 }) + t(56, 116, 'fn loop_triangle', { s: 15, m: 1, c: 'ex' }) +
      box(70, 135, 380, 62, 'sp', { fo: 0.1 }) + t(86, 160, 'requires', { s: 13, m: 1, c: 'pf', w: 700 }) + t(86, 184, 'triangle(n as nat) <= u32::MAX', { s: 14, m: 1, c: 'sp' }) +
      box(130, 290, 420, 220, 's', { fo: 0.07, sw: 6 }) + t(150, 346, 'the loop, checked on its own', { s: 16, w: 700, c: 's' }) +
      frag(1, pill(150, 222, 'invariant', 'pf', { m: 1, s: 14 }) + [190, 280, 370].map(x => arr(x, 256, x, 310, 'pf', { sw: 2.5 })).join('') +
        ['idx <= n,', 'sum == triangle(idx as nat),', 'triangle(n as nat) <= u32::MAX,'].map((s, i) => t(150, 392 + i * 28, s, { s: 14, m: 1, c: 'pf' })).join('')) +
      frag(2, path('M 450 172 C 520 190 530 240 520 284', 'sp', { sw: 2 }) + cross(520, 300, 'r', 26) + t(470, 270, 'stays outside', { s: 14, c: 'r', a: 'end' })) +
      frag(3, t(630, 150, 'say it again:', { s: 17, w: 700 }) +
        rs(630, 164, ['invariant', '    idx <= n,', '    sum == triangle(idx as nat),', '    triangle(n as nat) <= u32::MAX,'], { s: 14, gut: 'ssss', hl: [3], hc: 'g' }) +
        check(648, 302) + t(668, 302, 'verifies', { s: 15, c: 'g', w: 700 })) +
      frag(4, t(630, 380, 'or opt out, per function or loop:', { s: 15 }) + t(630, 408, '#[verifier::loop_isolation(false)]', { s: 14, m: 1, c: 'pf' }) +
        cap(630, 436, 'then the loop sees what the function knows', { s: 14 })) });

  /* ============ S7 · Early exits, for loops, iterators ============ */
  const BRK = ['while idx < n', '    invariant_except_break', '        idx <= n,', '        sum == triangle(idx as nat),', '    ensures', '        sum == triangle(n as nat)', '            || (sum == 0xffff_ffff', '            && triangle(n as nat) > u32::MAX),', '    decreases n - idx,', '{', '    idx = idx + 1;', '    if sum as u64 + idx as u64 > u32::MAX as u64 {', '        proof {', '            triangle_is_monotonic(idx as nat, n as nat);', '        }', '        sum = 0xffff_ffff;', '        break;', '    }', '    sum = sum + idx;', '}'];
  add({ s: 7, ti: 'Leaving early', b: '2.8',
    tech: 'Left: the loop of loop_triangle_break (no requires; a run-time u64 overflow test; on overflow, the lemma, sum = 0xffff_ffff, break). Right: a small track with a side gate labelled break. Step 2: the flag splits: invariant_except_break (every lap, not at break) and the loop’s ensures (either exit). Step 3: invariant_except_break swapped back to invariant (red tint); terminal: loop invariant not satisfied, failed this invariant, at this loop exit (break). Step 4: Verus’s own hint lines in grey. Step 5: caption about return.',
    mo: ['A loop that may stop early.', 'break: a side gate off the track.', 'invariant_except_break, and a loop ensures.', 'Plain invariant: fails at the break.', 'Verus prints the fix.', 'return needs nothing extra.'],
    vo: "Loops don't always run to the end. This one checks for overflow at run time, and if the sum won't fit, it breaks out with the largest u32. {s1} A break leaves the track through a side gate, so after the loop, the condition might not be false. {s2} So the checkpoint splits. Invariants that don't hold at the break are written invariant except break. And the loop gets its own ensures: what's true at either exit. {s3} Write plain invariant instead, and Verus points at the break: loop invariant not satisfied. {s4} Then it prints the fix, in a hint. {s5} A return needs none of this: the function's ensures already covers it.",
    why: 'Early exits change what is known after the loop.',
    svg: () => hd('Leaving early') + rs(30, 70, BRK, { s: 14, gut: 'e' + 's'.repeat(8) + 'eeepppeeeee' }) +
      frag(1, ell(680, 172, 90, 42, 's', { fo: 0.03, sw: 10, op: 0.4 }) + line(680, 130, 680, 104, 'pf', { sw: 2.5 }) + path('M 680 104 L 702 111 L 680 118 Z', 'pf', { fill: 'pf', fo: 0.8 }) +
        arr(770, 172, 862, 172, 'a', { sw: 2.5 }) + t(816, 162, 'break', { s: 14, m: 1, c: 'a', a: 'middle' }) + rect(663, 160, 14, 24, 'ex', 0.85, { rx: 4 }) + t(560, 236, 'side gate', { s: 13, c: 'a' })) +
      frag(2, t(560, 258, '{pf|invariant_except_break}: every lap, not at the break', { s: 14 }) + t(560, 280, '{pf|ensures}: what is true at either exit', { s: 14 })) +
      frag(3, swapLine(30, 70, BRK, 1, '    invariant') +
        tty(560, 294, 400, termH(10), segs([['error: loop invariant not satisfied', 'r'], '  | sum == triangle(idx as nat),', ['  | failed this invariant', 'r'],
          ['  | (hint: if this is not supposed to be', 'd'], ['  |  true at the break, use', 'd'], ['  |  `invariant_except_break` for it', 'd'], ['  |  instead of `invariant`, and use', 'd'], ['  |  `ensures` for what is true at the break)', 'd'],
          '  | break;', ['  | ^^^^^ at this loop exit', 'r']]), { s: 13, f: { 3: 4, 4: 4, 5: 4, 6: 4, 7: 4 } })) +
      frag(5, t(30, 538, '{pf|return} from inside a loop needs nothing extra: the function’s ensures already covers it', { s: 14 })) });

  const FOR = ['fn for_loop_triangle(n: u32) -> (sum: u32)', '    requires', '        triangle(n as nat) <= u32::MAX,', '    ensures', '        sum == triangle(n as nat),', '{', '    let mut sum: u32 = 0;', '    for idx in 0..n', '        invariant', '            sum == triangle(idx as nat),', '            triangle(n as nat) <= u32::MAX,', '    {', '        assert(sum + idx + 1 <= u32::MAX) by {', '            triangle_is_monotonic((idx + 1) as nat, n as nat);', '        }', '        sum = sum + idx + 1;', '    }', '    sum', '}'];
  add({ s: 7, ti: 'for loops', b: '2.8',
    tech: 'Left: for_loop_triangle in full. Right, step 1: four struck-out lines that the while version needed (let mut idx, idx <= n, decreases n - idx, idx = idx + 1); "it counts for you". Step 2: the idx + 1 lines highlighted gold; "in the body idx runs 0 … n − 1, so it adds idx + 1". Step 3: the triangle(n) invariant struck; red box "drop it: assertion failed · loop isolation applies here too".',
    mo: ['The same loop over a range.', 'Four lines gone: it counts for you.', 'In the body, idx is 0 … n - 1.', 'Loop isolation still applies.'],
    vo: "For loops work too. Here's the same sum over the range zero to n. {s1} Four lines are gone: the counter, its increment, its bound, and decreases. A for loop counts for you, and Verus knows it ends. {s2} In the body, idx runs from zero to n minus one, so the body adds idx plus one. {s3} Loop isolation still applies. Drop the invariant that triangle of n fits, and the assertion fails.",
    why: 'The everyday loop shape, with less to write.',
    svg: () => hd('for loops') + rs(40, 70, FOR, { s: 14, gut: 'esssseeesssepppeeee' }) +
      frag(1, cap(625, 140, 'gone, compared with the while loop:', { s: 14 }) +
        ['let mut idx: u32 = 0;', 'idx <= n,', 'decreases n - idx,', 'idx = idx + 1;'].map((s, i) => t(625, 172 + i * 28, s, { s: 14, m: 1, c: 'd' }) + line(622, 167 + i * 28, 628 + s.length * 8.4, 167 + i * 28, 'r', { sw: 2 })).join('') +
        t(625, 300, 'it counts for you, keeps the counter', { s: 15 }) + t(625, 322, 'in range, and always ends', { s: 15 })) +
      frag(2, hlb(40, 70, FOR, 12, 'a') + hlb(40, 70, FOR, 13, 'a') + hlb(40, 70, FOR, 15, 'a') +
        t(625, 366, 'in the body, idx runs 0 … n - 1,', { s: 15 }) + t(625, 388, 'so it adds idx + 1', { s: 15, c: 'a' }) + cap(625, 410, 'in the invariant, idx = laps done', { s: 14 })) +
      frag(3, strike(40, 70, FOR, 10) + box(625, 436, 335, 76, 'r', { fo: 0.06 }) + t(641, 464, 'drop it: assertion failed', { s: 15, c: 'r', w: 700 }) + t(641, 490, 'loop isolation applies here too', { s: 14 })) });

  const ALLPOS = ['fn all_positive(v: &Vec<u8>) -> (b: bool)', '    ensures', '        b <==> (forall|i: int| 0 <= i < v.len() ==> v[i] > 0),', '{', '    let mut b: bool = true;', '    for x in iter: v.iter()', '        invariant', '            b <==> (forall|i: int| 0 <= i < iter.index() ==> v[i] > 0),', '    {', '        b = b && *x > 0;', '    }', '    b', '}'];
  add({ s: 7, ti: 'Naming the iterator', b: '2.8',
    tech: 'all_positive over v.iter(), with the iterator named iter (line highlighted gold). Right: the vector as a row of blue cells 3, 1, 4, 1, 5; above it a lilac dashed ghost ribbon iter.seq() with the same values. Step 2: a teal cursor iter.index() = 3; cells 0–2 shaded green; the invariant’s range highlighted. Step 3: shading covers the whole row; ✓. Step 4: strip: for x in 0..10 with invariant n == x * 3: the counter is enough.',
    mo: ['A for loop over an iterator, named.', 'iter.seq(): what it will yield, known up front.', 'iter.index(): how far it has got.', 'At the end, everything is covered: verified.', 'No name needed when the counter is enough.'],
    vo: "A for loop can also run over an iterator, like this one over a vector. all_positive checks that every byte is above zero, and it names its iterator: iter. {s1} The name gives the proof ghost state. iter dot seq is everything the loop will see, known up front: a prophetic value. {s2} iter dot index is how far it has got. The invariant covers every element before the index. {s3} At the end, the index has reached the end, so the whole vector is covered. Verified. {s4} If the counter is all you need, skip the name.",
    why: 'Ghost state for iterator loops.',
    svg: () => {
      const V = [3, 1, 4, 1, 5], cx = 700, cw = 50;
      return hd('Naming the iterator') + rs(40, 70, ALLPOS, { s: 14, gut: 'esseeesseeeee', hl: [5], hc: 'a' }) +
        frag(1, t(cx, 140, 'iter.seq()', { s: 14, m: 1, c: 'sp' }) + cells(cx, 150, V, { w: cw, h: 34, c: 'sp', dash: 1, fo: 0.05 }) +
          t(cx, 216, 'v', { s: 14, m: 1, c: 'ex' }) + cells(cx, 224, V, { w: cw, h: 36, c: 'ex', idx: 1 }) +
          t(40, 404, '{sp|iter.seq()}: everything the loop will see, known up front (a prophetic value)', { s: 15 })) +
        frag(2, fragOut(3, rect(cx, 224, cw * 3, 36, 'g', 0.25)) + arr(cx + cw * 3, 312, cx + cw * 3, 280, 'pf', { sw: 2.5 }) + t(cx + cw * 3, 330, 'iter.index() = 3', { s: 14, m: 1, c: 'pf', a: 'middle' }) +
          hlb(40, 70, ALLPOS, 7, 'pf') + t(40, 432, '{pf|iter.index()}: how far it has got; the invariant covers 0 <= i < iter.index()', { s: 15 })) +
        frag(3, rect(cx, 224, cw * 5, 36, 'g', 0.25) + check(cx + cw * 5 + 4, 248, 'g', 22) +
          t(40, 460, 'at the end, the index has reached the end: the whole vector is covered', { s: 15, c: 'g' })) +
        frag(4, box(40, 480, 920, 58, 'd', { fo: 0.05 }) + t(56, 506, 'No ghost state needed? Skip the name:', { s: 15 }) +
          t(340, 506, 'for x in 0..10  invariant n == x * 3,', { s: 14, m: 1 }) + cap(56, 528, 'the counter x is all the invariant needs', { s: 14 }));
    } });

  /* ============ S8 · When one number isn't enough ============ */
  const ACK = ['spec fn ackermann(m: nat, n: nat) -> nat', '    decreases m, n,', '{', '    if m == 0 {', '        n + 1', '    } else if n == 0 {', '        ackermann((m - 1) as nat, 1)', '    } else {', '        ackermann((m - 1) as nat, ackermann(m, (n - 1) as nat))', '    }', '}'];
  add({ s: 8, ti: 'Two numbers: Ackermann', b: '2.9',
    tech: 'Lilac ackermann card, decreases m, n highlighted teal. Right: an odometer with two wheels m and n. Step 1: the inner call ackermann(m, n − 1) highlighted; only the n wheel turns down: (2, 3) → (2, 2). Step 2: the outer calls highlighted; the m wheel turns down and n spins to anything: (2, 3) → (1, 9). Step 3: the fuel test card ✓ and the "dictionary order" banner. Step 4: decreases m only (line swapped, red) and the real "could not prove termination" under the inner call.',
    mo: ['Neither m nor n always goes down.', 'Inner call: n down, m kept.', 'Outer calls: m down, n anything.', 'decreases m, n: dictionary order. Verified.', 'decreases m alone: could not prove termination.'],
    vo: "Sometimes no single number goes down. Ackermann's function is the classic case. {s1} The inner call lowers n but keeps m. {s2} The outer calls lower m, but pass any n at all, even a bigger one. {s3} So the decreases clause has two numbers, m then n, read like an odometer: either the first goes down, or it stays and the second goes down. Every call does one or the other, and with fuel, the solver even checks a value. {s4} Say just decreases m, and the inner call can't be shown to end.",
    why: 'Lexicographic measures.',
    svg: () => {
      const wheel = (x, l, v, c = 's') => t(x + 40, 132, l, { s: 15, m: 1, a: 'middle', c: 'd' }) + box(x, 140, 80, 64, c, { fo: 0.12, l: v, ls: 32, lm: 1, lc: 'i' });
      return hd('When one number isn’t enough') + rs(40, 75, ACK, { s: 14, gut: 'sssssssssss', hl: [1], hc: 'pf' }) +
        wheel(700, 'm', '2') + wheel(800, 'n', '3') +
        frag(1, hlb(40, 75, ACK, 8, 'a') + t(650, 246, 'ackermann(m, n - 1):', { s: 14, m: 1 }) + t(650, 270, '(2, 3) → (2, 2)   n down', { s: 14, m: 1, c: 'a' })) +
        frag(2, hlb(40, 75, ACK, 6, 'sp') + t(650, 304, 'ackermann(m - 1, …):', { s: 14, m: 1 }) + t(650, 328, '(2, 3) → (1, 9)   m down', { s: 14, m: 1, c: 'sp' })) +
        frag(3, rs(40, 344, ['proof fn test_ackermann() {', '    reveal_with_fuel(ackermann, 9);', '    assert(ackermann(2, 3) == 9);', '}'], { s: 14, gut: 'pppp' }) + check(384, 396) + t(402, 396, 'verified', { s: 15, c: 'g', w: 700 }) +
          box(40, 478, 920, 60, 'sp', { fo: 0.07 }) + t(56, 503, 'decreases m, n:', { s: 16, m: 1, c: 'pf' }) + t(220, 503, 'either m goes down (n may do anything), or m stays and n goes down', { s: 15 }) +
          cap(220, 526, 'like an odometer, or dictionary order', { s: 14 })) +
        frag(4, swapLine(40, 75, ACK, 1, '    decreases m,') +
          term(470, 344, 490, [['error: could not prove termination', 'r'], '  | …, ackermann(m, (n - 1) as nat))', ['  |    ^^^^^^^^^^^^^^^^^^^^^^^^^^^^', 'r']]) + cap(470, 460, 'the inner call keeps m the same', { s: 14, c: 'r' }));
    } });

  const MUTREC = ['spec fn abs(i: int) -> int {', '    if i < 0 { -i } else { i }', '}', 'spec fn is_even(i: int) -> bool', '    decreases abs(i),', '{', '    if i == 0 { true } else if i > 0 { is_odd(i - 1) } else { is_odd(i + 1) }', '}', 'spec fn is_odd(i: int) -> bool', '    decreases abs(i),', '{', '    if i == 0 { false } else if i > 0 { is_even(i - 1) } else { is_even(i + 1) }', '}'];
  add({ s: 8, ti: 'Functions that call each other', b: '2.9',
    tech: 'Lilac is_even / is_odd (and abs) card. Step 1: both decreases abs(i) lines highlighted teal; right "shared measure: abs(i)". Step 2: a number line −3 … 3; a gold ball hops from is_even(3) → is_odd(2) → is_even(1) → is_odd(0), and from is_even(−3) up to is_odd(0); "comes to rest at 0". Step 3: caption: a second number breaks a tie: is_even decreases abs(i), 0int; is_odd decreases abs(i), 1int when is_odd is !is_even(i).',
    mo: ['Mutual recursion.', 'One shared measure: abs(i).', 'Each call steps toward 0.', 'A second number can break a tie.'],
    vo: "Functions can also call each other. is_even calls is_odd, which calls is_even, stepping toward zero from either side. {s1} Functions that call each other share one measure: here, the absolute value of i. {s2} From three or from minus three, each call moves one step closer to zero, and the measure falls until it reaches zero. {s3} And if one call doesn't lower the measure, a second number can break the tie: zero for is_even, one for is_odd.",
    why: 'Mutual recursion shares one measure.',
    svg: () => {
      const X = k => 500 + k * 110;
      const lab = [[3, 'is_even(3)'], [2, 'is_odd(2)'], [1, 'is_even(1)'], [0, 'is_odd(0)'], [-1, 'is_even(-1)'], [-2, 'is_odd(-2)'], [-3, 'is_even(-3)']];
      return hd('Functions that call each other') + rs(40, 70, MUTREC, { s: 14, gut: 'sssssssssssss' }) +
        frag(1, hlb(40, 70, MUTREC, 4, 'pf') + hlb(40, 70, MUTREC, 9, 'pf') + cap(770, 150, 'shared measure:', { s: 14 }) + t(770, 180, 'abs(i)', { s: 20, m: 1, c: 'pf', w: 700 })) +
        frag(2, line(150, 452, 850, 452, 'd', { sw: 2 }) + [-3, -2, -1, 0, 1, 2, 3].map(k => line(X(k), 446, X(k), 458, 'd') + t(X(k), 478, String(k), { s: 14, m: 1, a: 'middle', c: k ? 'd' : 'g' })).join('') +
          lab.map(([k, s], i) => t(X(k), 418 - (i % 2) * 22, s, { s: 13, m: 1, a: 'middle', c: k ? 'sp' : 'g' })).join('') +
          [3, 2, 1].map(k => path(`M ${X(k) - 8} 440 C ${X(k) - 30} 426 ${X(k - 1) + 30} 426 ${X(k - 1) + 8} 440`, 'a', { sw: 2 })).join('') +
          [-3, -2, -1].map(k => path(`M ${X(k) + 8} 440 C ${X(k) + 30} 426 ${X(k + 1) - 30} 426 ${X(k + 1) - 8} 440`, 'a', { sw: 2 })).join('') +
          circ(X(0), 452, 8, 'a') + t(X(0), 500, 'comes to rest at 0', { s: 13, a: 'middle', c: 'g' })) +
        frag(3, t(40, 520, 'A second number breaks a tie:', { s: 15, w: 700 }) + t(290, 520, 'is_even  decreases abs(i), 0int', { s: 14, m: 1 }) +
          t(290, 542, 'is_odd   decreases abs(i), 1int   { !is_even(i) }', { s: 14, m: 1 }));
    } });

  /* ============ S9 · Structs and enums ============ */
  const PT = ['struct Point { x: i64, y: i64 }', 'impl Point {', '    spec fn len2(&self) -> int {', '        self.x * self.x + self.y * self.y', '    }', '}', 'fn rotate_90(p: Point) -> (o: Point)', '    requires p.y > i64::MIN,', '    ensures o.len2() == p.len2(),', '{', '    let o = Point { x: -p.y, y: p.x };', '    assert((-p.y) * (-p.y) == p.y * p.y) by(nonlinear_arith);', '    o', '}'];
  add({ s: 9, ti: 'Structs', b: '2.10',
    tech: 'Code: Point with i64 fields, spec fn len2, exec rotate_90 with requires p.y > i64::MIN and the by(nonlinear_arith) assert. Right: a grid; p = (3, 1) as an arrow with its lilac square (len2 = 10). Step 1: the arrow turns a quarter: o = (−1, 3), its square the same size. Step 2: requires struck; terminal: possible arithmetic underflow/overflow under -p.y; "the most negative i64 has no positive twin". Step 3: the nonlinear_arith line struck; postcondition not satisfied; caption. Step 4: all three lines in: green results.',
    mo: ['A struct, a spec method, an exec function.', 'Rotate a quarter turn: same squared length.', 'Without requires: -p.y may overflow.', 'Without the nudge: postcondition not satisfied.', 'All in: verified.'],
    vo: "Your own datatypes work in specs too. A Point has two i64 fields, and len2, a spec method, is its squared length, in unbounded integers. {s1} rotate_90 turns it a quarter turn and promises the squared length stays the same. {s2} Drop the requires, and minus p dot y can overflow: the most negative i64 has no positive twin. {s3} Drop the nonlinear arith line, and the postcondition fails. Products of variables need that nudge. {s4} With all three lines, it verifies.",
    why: 'Structs in contracts, and two everyday failure modes.',
    svg: () => {
      const O = [800, 262], u = 22, P = (a, b) => [O[0] + a * u, O[1] - b * u];
      const sq = (pts, c) => path('M ' + pts.map(([a, b]) => P(a, b).join(' ')).join(' L ') + ' Z', c, { fill: c, fo: 0.15, sw: 1.5 });
      let grid = '';
      for (let i = -5; i <= 4; i++) grid += line(O[0] + i * u, 150, O[0] + i * u, 340, 'k', { sw: 1 });
      for (let j = -3; j <= 5; j++) grid += line(680, O[1] - j * u, 900, O[1] - j * u, 'k', { sw: 1 });
      const ERR = (rows, a, b) => term(40, 408, 600, rows, { s: 13 }) + t(660, 436, a, { s: 15 }) + t(660, 460, b, { s: 15, c: 'd' });
      return hd('Structs') + rs(40, 70, PT, { s: 14, gut: 'eessseesseepee' }) + grid +
        sq([[0, 0], [3, 1], [2, 4], [-1, 3]], 'sp') + arr(O[0], O[1], ...P(3, 1), 'ex', { sw: 3 }) + t(P(3, 1)[0] + 6, P(3, 1)[1] + 16, 'p', { s: 15, m: 1, c: 'ex' }) +
        t(690, 372, 'len2 = 3·3 + 1·1 = 10', { s: 14, m: 1, c: 'sp' }) +
        frag(1, sq([[0, 0], [-1, 3], [-4, 2], [-3, -1]], 'pf') + arr(O[0], O[1], ...P(-1, 3), 'ex', { sw: 3 }) + t(P(-1, 3)[0] - 14, P(-1, 3)[1] - 6, 'o', { s: 15, m: 1, c: 'ex' }) +
          t(690, 394, 'same square, turned: 10', { s: 14, c: 'pf' })) +
        frag(2, fragOut(3, strike(40, 70, PT, 7) + ERR([['error: possible arithmetic underflow/overflow', 'r'], '   |     let o = Point { x: -p.y, y: p.x };', ['   |                        ^^^^', 'r']], 'the most negative i64', 'has no positive twin'))) +
        frag(3, fragOut(4, strike(40, 70, PT, 11) + ERR([['error: postcondition not satisfied', 'r'], '   |     ensures o.len2() == p.len2(),', ['   |             ^^^^^^^^^^^^^^^^^^^^ failed this postcondition', 'r']], 'products of variables need a nudge:', 'by(nonlinear_arith)'))) +
        frag(4, term(40, 408, 600, [['verification results:: 3 verified, 0 errors', 'g']]) + check(664, 438) + t(684, 438, 'all three lines in', { s: 16, c: 'g', w: 700 }));
    } });

  add({ s: 9, ti: 'Enums', b: '2.10',
    tech: 'Code: enum Beverage { Coffee { creamers: u8, sugar: bool }, Soda { flavor: u8 }, Water { ice: bool } }. Right: three cups with field tags. Step 1: bev is Coffee (✓ on the coffee cup); also !is. Step 2: bev->creamers, an arrow into the coffee tag, "no match needed". Step 3: l matches Life::Mammal { legs, .. } && legs == 4 over a kangaroo card Mammal { legs: 2, has_pocket: true }: legs lifted out, 2 == 4 fails, not cuddly. Step 4: add_cream’s exec contract using is and ->, ✓ verifies.',
    mo: ['An enum with three variants.', 'is: which variant?', '->: a field, no match.', 'matches: a pattern that binds.', 'They work in exec contracts too.'],
    vo: "Enums work too. A Beverage is coffee, soda or water, each with its own fields. {s1} Specs get three shorthands. bev is Coffee asks which variant it is. {s2} bev arrow creamers reads a field of that variant, with no match. {s3} And matches tests a pattern and binds its fields for the rest of the expression. A kangaroo has two legs, so it isn't cuddly. {s4} They work in exec contracts too. add_cream promises coffee with exactly one more creamer, and it verifies.",
    why: 'Variant tests and field access in specs.',
    svg: () => {
      const ENUM = ['enum Beverage {', '    Coffee { creamers: u8, sugar: bool },', '    Soda { flavor: u8 },', '    Water { ice: bool },', '}'];
      const ADD = ['fn add_cream(bev: Beverage) -> (out: Beverage)', '    requires bev is Coffee, bev->creamers < 255,', '    ensures out is Coffee, out->creamers == bev->creamers + 1,'];
      const C = [[540, 'Coffee', 'st', 'creamers · sugar'], [700, 'Soda', 'ex', 'flavor'], [860, 'Water', 'pf', 'ice']];
      return hd('Enums') + rs(40, 70, ENUM, { s: 14, gut: 'eeeee' }) +
        C.map(([x, n, c, f]) => t(x, 128, n, { s: 15, a: 'middle', w: 700 }) + cup(x, 140, c) + pill(x - pill.width(f, 13) / 2, 194, f, c, { s: 13, h: 24 })).join('') +
        frag(1, t(40, 262, 'bev is Coffee', { s: 18, m: 1, c: 'pf' }) + t(300, 262, 'which variant?   also: !is', { s: 15 }) + check(578, 152, 'g', 26)) +
        frag(2, t(40, 316, 'bev->creamers', { s: 18, m: 1, c: 'pf' }) + t(300, 316, 'a field of that variant, no match needed', { s: 15 }) + arr(548, 298, 540, 222, 'st', { sw: 2 })) +
        frag(3, t(40, 372, 'l matches Life::Mammal { legs, .. } && legs == 4', { s: 16, m: 1, c: 'pf' }) + cap(40, 396, 'binds legs for the rest of the expression', { s: 14 }) +
          box(580, 350, 380, 34, 'sp', { fo: 0.08, l: 'Mammal { legs: 2, has_pocket: true }', ls: 13, lm: 1, lc: 'i' }) + t(580, 404, 'a kangaroo: legs is 2, 2 == 4 fails, not cuddly', { s: 14, c: 'd' })) +
        frag(4, rs(40, 430, ADD, { s: 14, gut: 'ess' }) + check(624, 472) + t(644, 472, 'verifies', { s: 15, c: 'g', w: 700 }));
    } });

  /* ============ S10 · Seq, Set, Map ============ */
  add({ s: 10, ti: 'Three shapes of data', b: '2.11',
    tech: 'Three bands. 1 Seq: seq![0, 10, 20, 30, 40] as five numbered cells; s[2] lights cell 2 gold; s[2..4] brackets cells 2 and 3. 2 Set: set![…] as a loose cloud, contains(20) ✓. 3 Map: map![0 => 0, …] as keys over values; dom() circles the keys; m[20] == 200. Step 4: banner: len() is a nat; no capacity, no allocation, no overflow; specs and proofs only.',
    mo: ['Mathematical collections.', 'Seq: numbered cells.', 'Set: a cloud, no order, no repeats.', 'Map: keys to values.', 'len() is a nat. Specs only.'],
    vo: "Now from numbers to data. Specs get mathematical collections. {s1} A Seq is a row of numbered cells: index it, or slice it. {s2} A Set is a cloud of values: no order, no repeats. You ask what it contains. {s3} A Map pairs keys with values. Its domain is the set of keys. {s4} Their lengths are nats, not usizes. No capacity, no allocation, no overflow: they exist only in specs and proofs.",
    why: 'The vocabulary for specs about data.',
    svg: () => {
      const cx = 580, cw = 56;
      return hd('Three shapes of data') +
        frag(1, t(40, 108, 'Seq', { s: 20, w: 800, c: 'sp' }) + t(40, 140, 'let s: Seq<int> = seq![0, 10, 20, 30, 40];', { s: 14, m: 1 }) +
          t(40, 166, 's[2] == 20', { s: 14, m: 1 }) + t(40, 190, 's[2..4] == seq![20, 30]', { s: 14, m: 1 }) +
          cells(cx, 128, [0, 10, 20, 30, 40], { w: cw, h: 36, c: 'sp', idx: 1 }) + rect(cx + 2 * cw, 128, cw, 36, 'a', 0.3) +
          path(`M ${cx + 2 * cw + 3} 122 L ${cx + 2 * cw + 3} 116 L ${cx + 4 * cw - 3} 116 L ${cx + 4 * cw - 3} 122`, 'a', { sw: 2 })) +
        frag(2, t(40, 236, 'Set', { s: 20, w: 800, c: 'sp' }) + t(40, 268, 'let s: Set<int> = set![0, 10, 20, 30, 40];', { s: 14, m: 1 }) + t(40, 294, 's.contains(20)', { s: 14, m: 1 }) +
          ell(720, 268, 150, 42, 'sp') + [[630, 262, 30], [680, 290, 0], [730, 256, 40], [790, 290, 10], [830, 262, 20]].map(([x, y, v]) => t(x, y, String(v), { s: 16, m: 1, a: 'middle' })).join('') + check(856, 262, 'g', 20)) +
        frag(3, t(40, 352, 'Map', { s: 20, w: 800, c: 'sp' }) + t(40, 384, 'map![0 => 0, 10 => 100, 20 => 200, 30 => 300, 40 => 400]', { s: 14, m: 1 }) +
          t(40, 410, 'm.dom().contains(20)   m[20] == 200', { s: 14, m: 1 }) +
          cells(cx, 340, [0, 10, 20, 30, 40], { w: cw, h: 30, c: 'sp' }) + cells(cx, 398, [0, 100, 200, 300, 400], { w: cw, h: 30, c: 'sp', s: 14 }) +
          [0, 1, 2, 3, 4].map(i => arr(cx + i * cw + cw / 2, 372, cx + i * cw + cw / 2, 396, 'd', { sw: 1.5, h: 7 })).join('') +
          rect(cx - 6, 334, 5 * cw + 12, 42, 'a', 0, { rx: 10, sw: 2, dash: 1 }) + t(cx + 5 * cw + 14, 361, 'dom()', { s: 14, m: 1, c: 'a' })) +
        frag(4, box(40, 452, 920, 80, 'sp', { fo: 0.06 }) + t(56, 482, 'len() returns a {sp|nat}: no capacity, no allocation, no overflow', { s: 18 }) +
          cap(56, 512, 'mathematical objects: they exist only in specs and proofs', { s: 15 }));
    } });

  add({ s: 10, ti: 'Finite, infinite, and closures', b: '2.11',
    tech: 'Left, step 1: Set::range(0, 41).filter(…) makes a small solid cloud {0, 10, 20, 30, 40}; ISet::new(|i: int| i % 10 == 0) a dotted band running off both ends, "every multiple of 10". Step 2: aside: insert a new x: Set len + 1 ✓, ISet ✗ assertion failed. Right, step 3: the closure |i: int| 10 * i, type spec_fn(int) -> int, mode spec; Seq::new(5, …) fills cells 0 … 40. Step 4: adder returns a closure; test: f(20) == 30 ✓.',
    mo: ['Finite and possibly infinite.', 'Set: finite. ISet: may be infinite.', 'Finiteness facts only for the finite kinds.', 'A spec closure is a value.', 'A function can return one.'],
    vo: "Seq, Set and Map are always finite. {s1} Set range, filtered to multiples of ten, is a small finite set. ISet new, with the same test, is every multiple of ten, forever. An ISet may be infinite. {s2} The price: insert a new element into a Set, and its length goes up by one. For an ISet, the solver can't say. {s3} Those constructors take closures. In specs, a closure is just a value, of type spec fn. Seq new feeds this one zero to four and fills five cells. {s4} And a spec function can return one: adder of ten adds ten, so applied to twenty, it gives thirty.",
    why: 'ISet/IMap and spec closures, one beat each.',
    svg: () => hd('Finite, infinite, and closures') +
      frag(1, t(40, 100, 'Set::range(0, 41).filter(|i: int| i % 10 == 0)', { s: 14, m: 1 }) + ell(200, 140, 150, 26, 'sp') + t(200, 146, '0  10  20  30  40', { s: 15, m: 1, a: 'middle' }) +
        t(372, 146, 'finite', { s: 14, c: 'sp' }) +
        t(40, 208, 'ISet::new(|i: int| i % 10 == 0)', { s: 14, m: 1 }) + line(40, 222, 480, 222, 'sp', { dash: 1 }) + line(40, 270, 480, 270, 'sp', { dash: 1 }) +
        t(260, 252, '…  -20  -10  0  10  20  30  …', { s: 15, m: 1, a: 'middle' }) + cap(40, 294, 'every multiple of 10: may be infinite', { s: 14 })) +
      frag(2, box(40, 318, 440, 118, 'd', { fo: 0.04 }) + cap(56, 342, 'insert a new x:', { s: 14 }) +
        t(56, 372, 'Set:  s.insert(x).len() == s.len() + 1', { s: 13, m: 1 }) + check(456, 373, 'g', 18) +
        t(56, 400, 'ISet: t.insert(x).len() == t.len() + 1', { s: 13, m: 1 }) + cross(456, 401, 'r', 18) + t(56, 426, 'ISet: assertion failed', { s: 13, c: 'r' })) +
      frag(3, t(520, 150, '|i: int| 10 * i', { s: 22, m: 1, c: 'sp', w: 700 }) + t(520, 180, 'type {sp|spec_fn(int) -> int} · mode spec', { s: 14 }) +
        t(520, 222, 'Seq::new(5, |i: int| 10 * i)', { s: 14, m: 1 }) + cells(520, 236, [0, 10, 20, 30, 40], { w: 52, h: 34, c: 'sp', idx: 1 })) +
      frag(4, rs(520, 312, ['spec fn adder(x: int) -> spec_fn(int) -> int {', '    |y: int| x + y', '}'], { s: 14, gut: 'sss' }) +
        rs(520, 408, ['proof fn test_adder() {', '    let f = adder(10);', '    assert(f(20) == 30);', '}'], { s: 14, gut: 'pppp' }) + check(784, 462) + t(802, 462, 'verifies', { s: 15, c: 'g', w: 700 })) });

  add({ s: 10, ti: 'Your turn: two equal sequences', b: '2.11',
    tech: 'Code: proof fn check_eq requires x == y; test_eq_fail builds s1 = seq![0, 10, 20, 30, 40] and s2 = seq![0, 10] + seq![20] + seq![30, 40] and calls check_eq(s1, s2). Step 1 (right): s1 as one row of five cells; s2 as the same cells in three glued pieces. Step 2: pause ring and the question. Step 3: red ✗ on the call; the real "precondition not satisfied … failed precondition" error. ' + PAUSE,
    mo: ['check_eq requires x == y.', 'Same five elements, one built in pieces.', 'Does the call verify?', 'No: precondition not satisfied.'],
    vo: "Here's one to try. A proof function, check_eq, requires two sequences to be equal. {s1} The test builds the same sequence twice: s1 in one piece, s2 glued together from three pieces. Same five elements, in the same order. {s2} Does the call verify? <gap 4> {s3} No. Precondition not satisfied: x equals y failed.",
    why: 'Pause beat 3: equality of collections is not automatic.',
    svg: () => {
      const EQ = ['proof fn check_eq(x: Seq<int>, y: Seq<int>)', '    requires x == y,', '{ }', 'proof fn test_eq_fail() {', '    let s1: Seq<int> = seq![0, 10, 20, 30, 40];', '    let s2: Seq<int> = seq![0, 10] + seq![20] + seq![30, 40];', '    check_eq(s1, s2);', '}'];
      return hd('Your turn: two equal sequences') + rs(40, 80, EQ, { s: 14, gut: 'pspppppp' }) +
        frag(1, t(612, 158, 's1', { s: 15, m: 1 }) + cells(644, 136, [0, 10, 20, 30, 40], { w: 50, h: 34, c: 'sp' }) +
          t(612, 228, 's2', { s: 15, m: 1 }) + cells(644, 206, [0, 10], { w: 50, h: 34, c: 'sp' }) + t(750, 229, '+', { s: 16, c: 'd', a: 'middle' }) +
          cells(760, 206, [20], { w: 50, h: 34, c: 'sp' }) + t(816, 229, '+', { s: 16, c: 'd', a: 'middle' }) + cells(826, 206, [30, 40], { w: 50, h: 34, c: 'sp' }) +
          cap(612, 270, 'one piece, and three glued together', { s: 14 })) +
        pause(2, t(500, 336, 'Same five elements, same order. Does the call verify?', { a: 'middle', s: 21, c: 'a', w: 700 })) +
        frag(3, hlb(40, 80, EQ, 6, 'r') + cross(300, LY(80, 6) + 7) +
          term(40, 370, 560, [['error: precondition not satisfied', 'r'], '   |     requires x == y,', ['   |              ------ failed precondition', 'r'], '   |     check_eq(s1, s2);', ['   |     ^^^^^^^^^^^^^^^^', 'r'], 'verification results:: 2 verified, 1 errors']));
    } });

  add({ s: 10, ti: 'Equal, element by element', b: '2.11',
    tech: 'The two rows s1 and s2 again (s2 in pieces). Step 1: s1 =~= s2 in large teal mono, "extensional equality". Step 2: a zipper of teal lines joins each cell pair, "length 5 == 5, then each pair"; the test card with assert(s1 =~= s2); before the call; ✓ verifies. Step 3: banner: inside assert, ensures and invariant, == on collections already means =~=; assert(s1 == s2); ✓; a call’s requires is not promoted.',
    mo: ['Built differently: the solver doesn’t look inside.', '=~=: extensional equality.', 'Zip along the rows; the call verifies.', 'In assert, ensures, invariant: == already means =~=.'],
    vo: "Why not? The solver sees two objects built differently, and it doesn't look inside to compare them. {s1} Comparing element by element is extensional equality, written with tildes around an equals sign. {s2} Assert it before the call. The solver zips along the rows: same length, then each pair. Now they're equal, and the call verifies. {s3} Inside assert, ensures and invariant, plain double equals on collections already means this. A call's requires doesn't, so there you say it yourself.",
    why: 'The fix, and when it happens for you.',
    svg: () => {
      const T = ['proof fn test_eq() {', '    let s1: Seq<int> = seq![0, 10, 20, 30, 40];', '    let s2: Seq<int> = seq![0, 10] + seq![20] + seq![30, 40];', '    assert(s1 =~= s2);', '    check_eq(s1, s2);', '}'];
      const X2 = [80, 130, 196, 262, 312];
      return hd('Equal, element by element') +
        t(40, 122, 's1', { s: 15, m: 1 }) + cells(80, 100, [0, 10, 20, 30, 40], { w: 50, h: 34, c: 'sp' }) +
        t(40, 196, 's2', { s: 15, m: 1 }) + cells(80, 174, [0, 10], { w: 50, h: 34, c: 'sp' }) + cells(196, 174, [20], { w: 50, h: 34, c: 'sp' }) + cells(262, 174, [30, 40], { w: 50, h: 34, c: 'sp' }) +
        t(186, 197, '+', { s: 15, c: 'd', a: 'middle' }) + t(254, 197, '+', { s: 15, c: 'd', a: 'middle' }) +
        frag(1, t(450, 140, 's1 =~= s2', { s: 30, m: 1, c: 'pf', w: 700 }) + t(450, 172, 'extensional equality: same length,', { s: 15 }) + t(450, 194, 'then equal element by element', { s: 15 })) +
        frag(2, [0, 1, 2, 3, 4].map(i => line(80 + i * 50 + 25, 136, X2[i] + 25, 172, 'pf', { sw: 2 })).join('') + t(380, 158, 'length 5 == 5', { s: 13, c: 'pf' }) +
          rs(40, 232, T, { s: 14, gut: 'pppppp', hl: [3], hc: 'pf' }) + check(560, LY(232, 4) + 7) + t(580, LY(232, 4) + 6, 'verifies', { s: 15, c: 'g', w: 700 })) +
        frag(3, box(40, 400, 920, 132, 'pf', { fo: 0.05 }) + t(56, 430, 'Inside {pf|assert}, {pf|ensures} and {pf|invariant}, == on collections already means =~=', { s: 17 }) +
          rs(56, 446, ['assert(s1 == s2);'], { s: 14, gut: 'p' }) + check(250, 472) + t(268, 471, 'verifies on its own', { s: 15, c: 'g' }) +
          cap(56, 516, 'a call’s requires is not promoted: there, you say =~= yourself', { s: 15 }));
    } });

  const LI = ['pub proof fn lemma_len_intersect<A>(s1: Set<A>, s2: Set<A>)', '    ensures', '        s1.intersect(s2).len() <= s1.len(),', '    decreases s1.len(),', '{', '    if s1.is_empty() {', '        assert(s1.intersect(s2).len() == 0) by {', '            assert(s1.intersect(s2) =~= s1);', '        }', '    } else {', '        let a = s1.choose();', '        lemma_len_intersect(s1.remove(a), s2);', '        assert(s1.intersect(s2).remove(a).len() <= s1.remove(a).len()) by {', '            assert(s1.intersect(s2).remove(a) =~= s1.remove(a).intersect(s2));', '        }', '    }', '}'];
  add({ s: 10, ti: 'Induction over a set', b: '2.11',
    tech: 'Teal lemma_len_intersect card. Step 1: decreases s1.len(), choose and the recursive call on s1.remove(a) highlighted teal; right: a cloud s1 losing one element per step down to empty. Step 2: the two inner =~= asserts glow gold. Step 3: banner: without them, postcondition not satisfied; assert … by says what each is for.',
    mo: ['A lemma about the size of a set.', 'Same shape: call yourself on something smaller.', 'The solver needs two =~= facts.', 'Without them: postcondition not satisfied.'],
    vo: "Proofs about the size of a set often need induction too. This lemma says an intersection is no bigger than s1. {s1} Same shape as before: remove one element and call the lemma on the smaller set, until it's empty. {s2} The solver does most of it alone. It needs these two lines, where two sets are equal for a reason it won't check by itself. {s3} Without them, the postcondition fails.",
    why: 'Induction carries over to collections, with =~= as the extra nudge.',
    svg: () => {
      const cl = (y, rx, n) => ell(860, y, rx, 30, 'sp') + Array.from({ length: n }, (_, i) => circ(860 - (n - 1) * 14 + i * 28, y, 6, 'sp')).join('');
      return hd('Induction over a set') + rs(30, 70, LI, { s: 14, gut: 'psss' + 'p'.repeat(13) }) +
        frag(1, [3, 10, 11].map(i => hlb(30, 70, LI, i, 'pf')).join('') +
          cl(150, 92, 4) + arr(860, 184, 860, 212, 'd', { sw: 2 }) + cl(244, 76, 3) + arr(860, 278, 860, 306, 'd', { sw: 2 }) + cl(338, 60, 2) + arr(860, 372, 860, 400, 'd', { sw: 2 }) +
          ell(860, 430, 40, 24, 'sp', { dash: 1 }) + t(860, 436, 'empty', { s: 13, c: 'd', a: 'middle' }) + t(860, 120 - 8, 's1', { s: 14, m: 1, a: 'middle', c: 'sp' }) +
          cap(868, 203, 'remove(choose())', { s: 13 })) +
        frag(2, hlb(30, 70, LI, 7, 'a') + hlb(30, 70, LI, 13, 'a')) +
        frag(3, box(30, 466, 930, 70, 'a', { fo: 0.07 }) + t(46, 494, 'Without the two =~= lines: postcondition not satisfied.', { s: 17, w: 700 }) +
          cap(46, 520, 'wrapped in assert … by, each says what it is for', { s: 15 }));
    } });

  /* ============ S11 · Vec and its view ============ */
  add({ s: 11, ti: 'Vec and its view', b: '2.12',
    tech: 'Code: test_vec2 (pushes, set(2, 21), two asserts on v@). Right, step 1: a blue Vec<u32> row in memory (pointer, five cells, spare capacity) and a lilac shadow row v@ : Seq<u32> with the same values, no capacity. Step 2: cell 2 becomes 21 in both rows (gold). Step 3: a bracket over shadow cells 2–3, v@[2..4] =~= seq![21, 30] ✓. Step 4: test_vec3 reads v[2] of a two-element vector: real "precondition not satisfied … failed precondition"; caption.',
    mo: ['Vec, with specs on its methods.', 'Code sees the Vec; specs see its view v@.', 'set(2, 21) updates both.', 'Assert about the view: verified.', 'Out of bounds: a failed proof, not a panic.'],
    vo: "In exec code, the everyday collection is Vec, and its standard methods have specs. {s1} Code works on the Vec: boxes in memory, with spare capacity. Specs talk about its view, v at: a plain Seq of the same values. Every push updates both. {s2} Set cell two to twenty-one, and the view changes too. {s3} So you can assert things about the view. Verified. {s4} Indexing has a contract too. Read element two of a two-element vector: precondition not satisfied. An out-of-bounds index isn't a panic at run time. It's a proof that fails before anything runs.",
    why: 'The view: how specs talk about exec data.',
    svg: () => {
      const VEC = ['fn test_vec2() {', '    let mut v: Vec<u32> = Vec::new();', '    v.push(0);', '    v.push(10);', '    v.push(20);', '    v.push(30);', '    v.push(40);', '    v.set(2, 21);', '    assert(v@ =~= seq![0, 10, 21, 30, 40]);', '    assert(v@[2..4] =~= seq![21, 30]);', '}'];
      const OOB = ['fn test_vec3() {', '    let mut v: Vec<u32> = Vec::new();', '    v.push(0);', '    v.push(10);', '    let x = v[2];', '}'];
      const cx = 590, cw = 56;
      return hd('Vec and its view') + rs(40, 70, VEC, { s: 14, gut: 'eeeeeeeeppe' }) +
        frag(1, t(470, 140, 'v: Vec<u32>', { s: 14, m: 1, c: 'ex' }) + box(470, 152, 70, 40, 'ex', { fo: 0.06, l: 'ptr', ls: 13, lm: 1, lc: 'd' }) + arr(540, 172, cx - 2, 172, 'ex', { sw: 2 }) +
          cells(cx, 152, [0, 10, 20, 30, 40], { w: cw, h: 40, c: 'ex' }) + rect(cx + 5 * cw, 152, 76, 40, 'ex', 0.03, { dash: 1, sw: 1.5 }) + t(cx + 5 * cw + 38, 210, 'capacity', { s: 13, c: 'd', a: 'middle' }) +
          t(470, 252, 'v@ : Seq<u32>', { s: 14, m: 1, c: 'sp' }) + cells(cx, 262, [0, 10, 20, 30, 40], { w: cw, h: 36, c: 'sp', dash: 1, fo: 0.05, idx: 1 })) +
        frag(2, rect(cx + 2 * cw, 152, cw, 40, BG, 1) + rect(cx + 2 * cw, 262, cw, 36, BG, 1) + box(cx + 2 * cw, 152, cw, 40, 'a', { fo: 0.35, rx: 4, sw: 2, l: '21', ls: 15, lm: 1, lc: 'i' }) + box(cx + 2 * cw, 262, cw, 36, 'a', { fo: 0.35, rx: 4, sw: 2, l: '21', ls: 15, lm: 1, lc: 'i' }) +
          t(cx + 5 * cw + 10, 236, 'set(2, 21)', { s: 13, m: 1, c: 'a' })) +
        frag(3, path(`M ${cx + 2 * cw + 3} 322 L ${cx + 2 * cw + 3} 330 L ${cx + 4 * cw - 3} 330 L ${cx + 4 * cw - 3} 322`, 'g', { sw: 2 }) +
          t(cx + 3 * cw, 350, 'v@[2..4] =~= seq![21, 30]', { s: 13, m: 1, a: 'middle' }) + check(cx + 3 * cw + 124, 351, 'g', 18)) +
        frag(4, rs(40, 368, OOB, { s: 14, gut: 'eeeeee', hl: [4], hc: 'r' }) +
          term(470, 376, 490, [['error: precondition not satisfied', 'r'], '  |     let x = v[2];', ['  |             ^^^^', 'r'], ['  = note: failed precondition', 'd']]) +
          t(470, 516, 'an out-of-bounds index is a failed proof,', { s: 15 }) + t(470, 538, 'not a panic at run time', { s: 15, c: 'd' }));
    } });

  /* ============ S12 · Summing a Vec ============ */
  const SUM = ['spec fn sum(s: Seq<u32>) -> int', '    decreases s.len(),', '{', '    if s.len() == 0 { 0 } else { sum(s.drop_last()) + s.last() }', '}'];
  const BOUND = ['proof fn sum_bound(s: Seq<u32>)', '    ensures', '        0 <= sum(s) <= s.len() * u32::MAX,', '    decreases s.len(),', '{', '    if s.len() > 0 {', '        sum_bound(s.drop_last());', '    }', '}'];
  add({ s: 12, ti: 'Same journey, new data', b: '2.13',
    tech: 'Left: lilac sum over Seq<u32> (recursive, decreases s.len()) and teal sum_bound (lemma by induction). Right: vec_sum’s contract card (requires v.len() <= 1_000_000, ensures total == sum(v@)) and a small map pairing triangle ↔ sum, triangle_is_monotonic ↔ sum_bound, loop_triangle ↔ vec_sum, built one row per step. Step 4: a Vec row with its shadow v@, the prefix v@.take(i) shaded green with the running total on it; the invariant total == sum(v@.take(i as int)).',
    mo: ['Summing a Vec<u32>.', 'A recursive spec function: sum.', 'A lemma by induction: sum_bound.', 'The exec function: vec_sum.', 'The invariant: the sum of a prefix.'],
    vo: "Now all of it together, on a vector of u32. It's the triangle journey again, in miniature. {s1} A recursive spec function: the sum of a sequence is the sum of all but the last element, plus the last. {s2} A lemma by induction: the sum is at most the length times u32 max. {s3} And the exec function, vec_sum, for up to a million elements, returning a u64. {s4} Its loop invariant says how much is done: total is the sum of the first i elements of the view. The only new thing is that the data is a sequence.",
    why: 'The spine, replayed on a sequence.',
    svg: () => {
      const MAP = [['triangle', 'sum'], ['triangle_is_monotonic', 'sum_bound'], ['loop_triangle', 'vec_sum']];
      const mrow = (i, f) => frag(f, t(630, 300 + i * 24, MAP[i][0], { s: 13, m: 1, c: 'd' }) + t(810, 300 + i * 24, '→  ' + MAP[i][1], { s: 13, m: 1 }));
      const V = [7, 2, 9, 4, 1, 3], cx = 650, cw = 46;
      return hd('Same journey, new data') + cap(630, 276, 'the same journey:', { s: 13 }) +
        frag(1, rs(40, 70, SUM, { s: 14, gut: 'sssss' })) + mrow(0, 1) +
        frag(2, rs(40, 210, BOUND, { s: 14, gut: 'psssppppp' })) + mrow(1, 2) +
        frag(3, contract(625, 118, 'fn vec_sum(v: &Vec<u32>) -> (total: u64)', ['v.len() <= 1_000_000'], ['total == sum(v@)'], { s: 13, w: 335 })) + mrow(2, 3) +
        frag(4, t(cx - 20, 404, 'v', { s: 13, m: 1, c: 'ex' }) + cells(cx, 382, V, { w: cw, h: 32, c: 'ex' }) + t(cx - 22, 452, 'v@', { s: 13, m: 1, c: 'sp' }) + cells(cx, 430, V, { w: cw, h: 32, c: 'sp', dash: 1, fo: 0.05 }) +
          rect(cx, 430, cw * 3, 32, 'g', 0.25) + path(`M ${cx + 3} 468 L ${cx + 3} 476 L ${cx + cw * 3 - 3} 476 L ${cx + cw * 3 - 3} 468`, 'g', { sw: 2 }) +
          t(cx + cw * 1.5, 496, 'v@.take(i): total = 18', { s: 13, m: 1, a: 'middle', c: 'g' }) +
          t(40, 450, 'invariant  total == sum(v@.take(i as int))', { s: 14, m: 1 }) + cap(40, 476, 'total so far is the sum of the first i elements', { s: 14 }) +
          t(40, 524, 'The only new thing: the data is a sequence.', { s: 17, w: 700 }));
    } });

  const VS = ['let mut total: u64 = 0;', 'let mut i: usize = 0;', 'while i < v.len()', '    invariant', '        i <= v.len() <= 1_000_000,', '        total == sum(v@.take(i as int)),', '    decreases v.len() - i,', '{', '    proof {', '        sum_bound(v@.take(i as int));', '        assert(v@.take(i + 1).drop_last() =~= v@.take(i as int));', '    }', '    total = total + v[i] as u64;', '    i = i + 1;', '}', 'assert(v@.take(i as int) =~= v@);', 'total'];
  add({ s: 12, ti: 'Every ghost line has a job', b: '2.13',
    tech: 'vec_sum’s body with its three ghost lines highlighted teal (the sum_bound call, the =~= inside the loop, the final =~=). Each step strikes one line (the strike lasts one step), with a red bar on the line that now fails and a red box on the right: 1 possible arithmetic underflow/overflow ("nothing proves the total fits"); 2 invariant not satisfied at end of loop body ("take(i + 1).drop_last() is take(i)?"); 3 postcondition not satisfied, at total ("take(v.len()) is all of v@?"). Step 4: all back: green "5 verified, 0 errors" and caption.',
    mo: ['Three ghost lines.', 'No sum_bound: overflow.', 'No =~= in the loop: invariant not maintained.', 'No final =~=: postcondition not satisfied.', 'All three back: verified.'],
    vo: "Here's the loop, with three ghost lines in teal. Take each one out to see its job. {s1} Without sum_bound, the addition might overflow: nothing proves the total fits. {s2} Without the equality inside the loop, the invariant isn't maintained: the solver can't see that a prefix one longer, minus its last element, is the old prefix. {s3} Without the last one, the postcondition fails: the solver doesn't see that the full prefix is the whole vector. {s4} All three in, and it verifies.",
    why: 'Every ghost line is load-bearing, and its error says which.',
    svg: () => {
      const E = (f, y, h, what, err, why, bad) => frag(f, fragOut(f + 1, strike(30, 70, VS, what) + hlb(30, 70, VS, bad, 'r')) +
        box(630, y, 330, h, 'r', { fo: 0.06 }) + t(646, y + 24, ['without sum_bound(…)', 'without the =~= in the loop', 'without the final =~='][f - 1], { s: 14, w: 700 }) +
        err.map((s, i) => t(646, y + 46 + i * 18, s, { s: 13, m: 1, c: 'r' })).join('') + cap(646, y + h - 12, why, { s: 13 }));
      return t(630, 50, 'Every ghost line has a job', { s: 24, w: 800 }) + rs(30, 70, VS, { s: 14, gut: 'eeesssseppppeeepe', hl: [9, 10, 15], hc: 'pf' }) +
        E(1, 112, 92, 9, ['possible arithmetic', 'underflow/overflow'], 'nothing proves the total fits', 12) +
        E(2, 214, 92, 10, ['invariant not satisfied', 'at end of loop body'], 'take(i + 1).drop_last() is take(i)?', 5) +
        E(3, 316, 74, 15, ['postcondition not satisfied'], 'take(v.len()) is all of v@?', 16) +
        frag(4, term(630, 404, 330, [['verification results::', 'g'], ['  5 verified, 0 errors', 'g']]) + t(30, 492, 'Each ghost line has a job: take one out, and its own error appears.', { s: 17, w: 700 }));
    } });

  const VSF = ['fn vec_sum(v: &Vec<u32>) -> (total: u64)', '    requires', '        v.len() <= 1_000_000,', '    ensures', '        total == sum(v@),', '{', '    let mut total: u64 = 0;', '    let mut i: usize = 0;', '    while i < v.len()', '        invariant', '            i <= v.len() <= 1_000_000,', '            total == sum(v@.take(i as int)),', '        decreases v.len() - i,', '    {', '        proof {', '            sum_bound(v@.take(i as int));', '            assert(v@.take(i + 1).drop_last() =~= v@.take(i as int));', '        }', '        total = total + v[i] as u64;', '        i = i + 1;', '    }', '    assert(v@.take(i as int) =~= v@);', '    total', '}'];
  add({ s: 12, ti: 'What ships', b: '2.13',
    tech: 'vec_sum in full (tall card). Right: chips spec fn sum and proof fn sum_bound. Step 1: compiling: the chips fade, and every ghost line in vec_sum (requires, ensures, invariant, decreases, the proof block, the final assert) dims away. Step 2: "what remains: a plain Rust while loop". Step 3: a terminal: verus --compile, 5 verified, run on 4000000000, 4000000000, 7, prints 8000000007. Step 4: closing caption.',
    mo: ['The whole verified function.', 'Compile: the ghost code is erased.', 'What remains is a plain loop.', 'It runs: 8000000007.', 'What ships is the loop you’d have written anyway.'],
    vo: "Finally, compile it. {s1} The spec function and the lemma vanish, and in vec_sum, every contract, invariant and proof line fades away. {s2} What's left is a plain Rust while loop. {s3} Run it on four billion, four billion and seven: it prints eight billion and seven, which is why the total is a u64. {s4} What ships is the loop you'd have written anyway. What doesn't ship is the reason it's right.",
    why: 'Ghost erasure: the proof costs nothing at run time.',
    svg: () => {
      const GH = [1, 2, 3, 4, 9, 10, 11, 12, 14, 15, 16, 17, 21];
      const w = rs.size(VSF, 14).w;
      return rs(20, 20, VSF, { s: 14, gut: 'esssseeeesssseppppeeepee' }) + t(660, 50, 'What ships', { s: 24, w: 800 }) +
        fragOut(1, pill(660, 118, 'spec fn sum', 'sp', { m: 1, s: 14 }) + pill(660, 158, 'proof fn sum_bound', 'pf', { m: 1, s: 14 })) +
        frag(1, GH.map(i => rect(26, 20 + 9 + i * 21 - 1, w - 12, 21, CARD, 0.82)).join('') + t(660, 226, 'compiled: ghost code erased', { s: 15, c: 'd' })) +
        frag(2, t(660, 266, 'what remains: a plain', { s: 17 }) + t(660, 290, 'Rust while loop', { s: 17, c: 'ex', w: 700 })) +
        frag(3, term(660, 322, 300, ['$ verus vec_sum.rs --compile', ['… 5 verified, 0 errors', 'g'], '$ ./vec_sum', ['# 4000000000, 4000000000, 7', 'd'], ['8000000007', 'g']])) +
        frag(4, t(660, 480, 'What ships is the loop', { s: 18, w: 700 }) + t(660, 506, 'you’d have written anyway.', { s: 18, w: 700 }));
    } });

  /* ============ S13 · Outro ============ */
  add({ s: 13, ti: 'Down to zero', b: '2.14',
    tech: 'Four recap rows, each with a colour chip: lilac "Recursion must end", slate "Fuel", teal "Induction is recursion", blue "Invariants"; a faint row of dominoes and a Vec with its shadow on the right. Step 5: a gold box with all_positive’s forall line and the tease. Step 6: the end card line "Down to Zero · Verified Rust · video 2 of 9".',
    mo: ['Four things to take away.', 'Recursion must end.', 'Fuel.', 'Induction is recursion.', 'Invariants.', 'A forall covers infinitely many values …', 'Verified Rust · video 2 of 9.'],
    vo: "Four things to take away. {s1} Recursion must end: recursive spec and proof functions need a decreases measure. In exec code, it's a lint. {s2} Fuel: the solver unfolds a definition only so far, and reveal with fuel raises the budget. {s3} Induction is recursion: a lemma that calls itself on something smaller proves a fact for every n. {s4} And invariants: a loop is checked on its own, so its invariant must hold on entry, survive every lap, and be enough at the exit. {s5} One more thing to notice: a for all covers infinitely many values, and the solver only uses it where something in the proof points. {s6} Down to zero.",
    why: 'Recap, and a true tease.',
    svg: () => {
      const R = (f, i, c, a, b) => frag(f, rect(40, 104 + i * 70, 12, 44, c, 0.9, { rx: 3 }) + t(68, 122 + i * 70, a, { s: 20, w: 700 }) + t(68, 146 + i * 70, b, { s: 15, c: 'd' }));
      return hd('Down to zero') +
        g([0, 1, 2, 3, 4].map(j => rect(770 + j * 36, 140, 20, 56, 'pf', 0.15, { rx: 3, sw: 1.5 })).join('') +
          cells(770, 250, [7, 2, 9, 4], { w: 40, h: 28, c: 'ex', s: 13 }) + cells(770, 286, [7, 2, 9, 4], { w: 40, h: 28, c: 'sp', dash: 1, fo: 0.04, s: 13 }), { op: 0.6 }) +
        R(1, 0, 'sp', 'Recursion must end', 'every recursive spec and proof function needs a decreases measure; in exec code, a lint') +
        R(2, 1, 's', 'Fuel', 'the solver unfolds a definition only so far; reveal_with_fuel raises the budget') +
        R(3, 2, 'pf', 'Induction is recursion', 'a lemma that calls itself on something smaller proves a fact for every n') +
        R(4, 3, 'ex', 'Invariants', 'a loop is checked on its own: hold on entry, survive every lap, enough at the exit') +
        frag(5, box(40, 396, 920, 84, 'a', { fo: 0.07 }) + t(56, 426, 'forall|i: int| 0 <= i < iter.index() ==> v[i] > 0', { s: 16, m: 1, c: 'a' }) +
          t(56, 458, 'A forall covers infinitely many values; the solver uses it only where the proof points.', { s: 16 })) +
        frag(6, t(500, 528, 'Down to Zero  ·  Verified Rust · video 2 of 9', { a: 'middle', s: 18, c: 'd', w: 600 }));
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
