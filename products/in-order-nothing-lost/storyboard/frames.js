/* Storyboard data for "In Order, Nothing Lost": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md §§ 1–7)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   The video stands alone: it never mentions a guide, documentation or section names. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, check, cross, ring, doc, person,
    R_, C_, PA, lc, codeL, cells, col, MW } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Gnome sort', fam: 'pe' },
    { id: 'S2', name: 'The promise', fam: 'se' },
    { id: 'S3', name: 'The loop invariant', fam: 'ac' },
    { id: 'S4', name: 'Any ordered type', fam: 'ge' },
    { id: 'S5', name: 'What the tick means', fam: 'tr' },
    { id: 'S6', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const RU = '#f0845a'; // Rust
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';

  // Rust + Pearlite, coloured token by token: keywords lilac, types teal, numbers gold, comments dim;
  // contracts: requires gold, ensures green, invariant blue, result and the final-value ^ lilac, @ and snapshot! teal
  const RKW = new Set(['fn', 'pub', 'let', 'mut', 'if', 'else', 'return', 'struct', 'enum', 'match', 'impl', 'use', 'mod', 'true', 'false', 'while', 'loop', 'for', 'forall', 'where']);
  const CK = { requires: 'a', ensures: 'g', result: 'v', invariant: 'b', 'snapshot!': 'c', variant: 'l', check: 'l', terminates: 'l' };
  const RTOK = /(\/\/.*$)|('[a-zα-ω]\b)|("(?:[^"\\]|\\.)*")|([A-Za-z_]\w*!?)|(\d+\w*)|(\s+)|(.)/g;
  function rl(x, y, src, o = {}) {
    let out = '', m; RTOK.lastIndex = 0; const S = String(src);
    while ((m = RTOK.exec(S)) && m[0] !== '') {
      const [tok, com, lt, str, id, num] = m; let c = null;
      if (com) c = 'd'; else if (lt) c = RU; else if (str || num) c = 'a'; else if (tok === '@') c = 'c'; else if (tok === '^') c = 'v';
      else if (id) { if (CK[id]) c = CK[id]; else if (RKW.has(id)) c = 'v'; else if (/!$/.test(id)) c = 'r'; else if (/^([ui](8|16|32|64|128|size)|bool|Int|Self|[A-Z]\w*)$/.test(id)) c = 'c'; }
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
  const markLine = (px, py, s, k, srcLine, c) => { const i0 = srcLine.search(/\S/); return mark(px, py, s, k, i0, srcLine.length, c); };
  // a terminal: lines in mono; a leading "$ " is dimmed; t()'s {c|…} colour markup works inside lines
  const term = (x, y, w, lines, o = {}) => {
    const s = o.s || 17, lh = s * 1.55, h = o.h || 40 + lines.length * lh;
    return R_(x, y, w, h, 's', 0.04, { rx: 10, sw: 1.6 }) + R_(x, y, w, 26, 's', 0.1, { rx: 10, sw: 0 }) + [0, 1, 2].map(i => C_(x + 16 + i * 14, y + 13, 4.5, 'd', 0.6, { sw: 0 })).join('') +
      t(x + 64, y + 18, o.title || 'terminal', { s: 12, c: 'd', m: 1 }) +
      lines.map((l, i) => t(x + 16, y + 36 + i * lh + s * 0.75, l.startsWith('$ ') ? '{d|$ }' + l.slice(2) : l, { s, m: 1, c: 'i', w: 500 })).join('');
  };
  // a slice as a row of cells; n: gold border on that index; band: green band under the first k cells
  const CW = 48, CG = 6;
  const slice = (x, y, vals, o = {}) => {
    const hi = {}; if (o.n != null) hi[o.n] = 'a'; Object.assign(hi, o.hi || {});
    return (o.band ? R_(x - 6, y - 6, o.band * (CW + CG) - CG + 12, CW + 12, 'g', 0.12, { rx: 8, sw: 1.6 }) : '') +
      cells(x, y, vals, { w: CW, h: CW, gap: CG, hi, c: o.c || 's', tc: o.tc, s: o.s || 20 }) +
      (o.ghost != null ? box(x + o.ghost * (CW + CG), y, CW, CW, 'a', { fo: 0, dash: 1, rx: 6, sw: 1.6 }) : '');
  };
  const cx = (x, i) => x + i * (CW + CG) + CW / 2;
  const sW = n => n * (CW + CG) - CG;

  const CODE_U = ['pub fn gnome_sort(v: &mut [usize]) {', '    let mut n = 0;', '    while n < v.len() {', '        if n == 0 || v[n - 1] <= v[n] {', '            n += 1;', '        } else {', '            v.swap(n - 1, n);', '            n -= 1;', '        }', '    }', '}'];
  const ENS1 = ['#[ensures(forall<i, j> 0 <= i && i < j && j < v@.len()', '              ==> (^v)@[i] <= (^v)@[j])]'];
  const ENS2 = '#[ensures((^v)@.permutation_of(v@))]';
  const INV1 = ['    #[invariant(forall<i, j> 0 <= i && i < j && j < n@', '                ==> v@[i] <= v@[j])]'];
  const INV2 = '    #[invariant(v@.permutation_of((**old_v)@))]';
  const FULL = [...ENS1, ENS2, 'pub fn gnome_sort(v: &mut [usize]) {', '    let old_v = snapshot! { v };', '    let mut n = 0;', ...INV1, INV2, ...CODE_U.slice(2)];

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Two ways to sort', b: '1',
    tech: 'Row 1: cells [3, 1, 2] → a box "a sort" → cells [1, 2, 3], green ✓. Step 1: row 2: the same input → "another sort" → [0, 0, 0], with a gold "in order!". Step 2: beside each output, two tags: row 1 "in order ✓ · nothing lost ✓", row 2 "in order ✓ · nothing lost ✗"; caption "a sort makes two promises".',
    mo: ['A sort that works.', 'A sort that cheats.', 'Two promises.'],
    vo: "Here's a sort. Three, one, two goes in, and one, two, three comes out. Clearly right. {s1} Here's another. Three, one, two goes in, and zero, zero, zero comes out. That's in order too. Every element is at most the next one. But it's obviously wrong: it threw the input away. {s2} So a correct sort makes two promises, not one. The output is in order, and nothing was lost or made up along the way. To prove a sort correct, you have to write down both.",
    why: 'The two halves of a sort\'s specification, motivated by a sort that satisfies only one.',
    svg: () => {
      const row = (y, lab, out, c) => slice(60, y, [3, 1, 2]) + arr(232, y + 24, 292, y + 24, 'd', { sw: 2 }) + box(300, y + 2, 170, 44, c, { fo: 0.08, l: lab, ls: 17 }) + arr(478, y + 24, 538, y + 24, 'd', { sw: 2 }) + slice(546, y, out, { c });
      const tags = (y, ok2) => t(780, y + 18, 'in order', { s: 16, w: 600 }) + check(925, y + 20, 'g', 20) + t(780, y + 44, 'nothing lost', { s: 16, w: 600 }) + (ok2 ? check(925, y + 46, 'g', 20) : cross(925, y + 46, 'r', 20));
      return hd('Two ways to sort') + row(130, 'a sort', [1, 2, 3], 'g') + check(726, 165, 'g', 28) +
        frag(1, row(280, 'another sort', [0, 0, 0], 'r') + t(546, 360, 'in order!', { s: 16, c: 'a', w: 700 })) +
        frag(2, R_(764, 120, 190, 80, 's', 0.06, { rx: 8, sw: 0 }) + tags(128, true) + R_(764, 270, 190, 80, 's', 0.06, { rx: 8, sw: 0 }) + tags(278, false) +
          box(200, 440, 600, 56, 'g', { fo: 0.08, l: 'a sort makes two promises', ls: 20 }));
    } });

  add({ s: 0, ti: 'Title: In Order, Nothing Lost', b: '1',
    tech: 'Title "In Order, Nothing Lost" large; subtitle "Proving a sort with Creusot". Step 1: four numbered stops joined by arrows: 1 the algorithm · 2 the promise · 3 the loop · 4 any ordered type.',
    mo: ['In Order, Nothing Lost.', 'Four stops.'],
    vo: "In this video we'll prove a sorting function correct, with Creusot, a verifier for Rust. {s1} First the algorithm, a tiny one. Then the promise, written as a contract. Then the loop, which needs some help before the proof goes through. And last, how to make it sort any ordered type, not just numbers.",
    why: 'A road map with four stops.',
    svg: () => {
      const stops = [['the algorithm', 'b'], ['the promise', 'g'], ['the loop', 'a'], ['any ordered type', 'v']];
      return t(500, 160, 'In Order, Nothing Lost', { a: 'middle', s: 60, w: 800 }) + t(500, 206, 'Proving a sort with Creusot', { a: 'middle', s: 22, c: 'd' }) +
        frag(1, stops.map(([s, c], i) => C_(155 + i * 230, 320, 26, c, 0.18, { sw: 2.2 }) + t(155 + i * 230, 329, String(i + 1), { a: 'middle', s: 22, c, w: 800 }) +
          t(155 + i * 230, 384, s, { a: 'middle', s: 18, w: 600 }) + (i ? arr(155 + (i - 1) * 230 + 32, 320, 155 + i * 230 - 32, 320, 'd', { sw: 2 }) : '')).join(''));
    } });

  /* ============ S1 · Gnome sort ============ */
  add({ s: 1, ti: 'Gnome sort', b: '2',
    tech: 'Left: the code of gnome_sort on &mut [usize] (11 lines, size 17). Step 1: the if line and n += 1 lit blue; label right "in order: step forward". Step 2: the else branch (swap, n -= 1) lit gold; label "out of order: swap, step back". Dim caption "one loop, one index".',
    mo: ['The code.', 'Step forward.', 'Or swap and step back.'],
    vo: "The algorithm is gnome sort. Picture a garden gnome walking along a row of flower pots, with an index, n, for where it stands. It's one while loop over a mutable slice of u-sizes. {s1} If the gnome is at the start, or the pot behind it is no bigger than the one in front, everything so far is in order, and it steps forward. {s2} Otherwise the two are out of order. It swaps them, and steps back, to check the swapped pot against the one before it.",
    why: 'The program to be verified, small enough to keep on screen.',
    svg: () => {
      const x = 40, y = 80, s = 17;
      return hd('Gnome sort') + rcode(x, y, 520, CODE_U, { s }) + cap(40, 412, 'one loop, one index') +
        frag(1, markLine(x, y, s, 3, CODE_U[3], 'b') + markLine(x, y, s, 4, CODE_U[4], 'b') + t(600, rY(y, s, 3) + 6, 'in order: step forward', { s: 19, c: 'b', w: 700 })) +
        frag(2, markLine(x, y, s, 6, CODE_U[6], 'a') + markLine(x, y, s, 7, CODE_U[7], 'a') + t(600, rY(y, s, 6) + 6, 'out of order:', { s: 19, c: 'a', w: 700 }) + t(600, rY(y, s, 6) + 32, 'swap, step back', { s: 19, c: 'a', w: 700 }));
    } });

  add({ s: 1, ti: 'A run on 3, 1, 2', b: '2',
    tech: 'Eight snapshots of the slice in two columns, each a row of three cells with the cell at n framed gold (n = 3: a dashed gold ghost cell past the end), and a note right of it. Opening: row 1 "n = 0: step forward". Step 1: rows 2–4. Step 2: rows 5–7. Step 3: row 8 "n = 3: off the end, stop" and a green "sorted".',
    mo: ['Start at n = 0.', 'The first swap.', 'The second swap.', 'Off the end.'],
    vo: "Let's run it on three, one, two. At the start, n is zero, so it steps forward. {s1} Now it compares three with one. They're out of order, so it swaps them and steps back to zero. From there it steps forward again, and this time one and three are in order, so it moves on. {s2} Three and two are out of order: swap, step back. One and two are fine, step forward. Two and three are fine, step forward. {s3} Now n equals the length. The loop condition fails, the loop ends, and the slice is sorted.",
    why: 'The behaviour the invariant will have to describe: n goes up and down, and everything before it stays in order.',
    svg: () => {
      const R = [[[3, 1, 2], 0, 'n = 0: step forward'], [[3, 1, 2], 1, '3 > 1: swap, step back'], [[1, 3, 2], 0, 'n = 0: step forward'], [[1, 3, 2], 1, '1 ≤ 3: step forward'],
        [[1, 3, 2], 2, '3 > 2: swap, step back'], [[1, 2, 3], 1, '1 ≤ 2: step forward'], [[1, 2, 3], 2, '2 ≤ 3: step forward'], [[1, 2, 3], 3, 'n = 3: off the end, stop']];
      const row = (k) => { const [v, n, note] = R[k], x = k < 4 ? 50 : 520, y = 90 + (k % 4) * 104;
        return slice(x, y, v, n < 3 ? { n } : { ghost: 3 }) + t(x + 230, y + 30, note, { s: 16, w: 600, c: /swap/.test(note) ? 'a' : /stop/.test(note) ? 'g' : 'i' }); };
      return hd('A run on 3, 1, 2') + row(0) + frag(1, row(1) + row(2) + row(3)) + frag(2, row(4) + row(5) + row(6)) + frag(3, row(7) + t(780, 520, 'sorted', { a: 'middle', s: 22, c: 'g', w: 800 }));
    } });

  /* ============ S2 · The promise ============ */
  add({ s: 2, ti: 'Contracts in one breath', b: '3',
    tech: 'Three rows, each a coloured keyword pill and a one-line gloss: requires (gold) "what every caller must promise"; ensures (green) "what the function promises back"; @ (teal) "v@: the slice as a mathematical sequence; v@[i] is element i". Steps add rows 2 and 3. Above: the signature pub fn gnome_sort(v: &mut [usize]).',
    mo: ['requires.', 'ensures.', 'The view, @.'],
    vo: "First, the language of contracts, in one breath each. In Creusot, a contract is a set of attributes above the function. Requires is a precondition: what every caller must promise. Gnome sort doesn't need one: any slice will do. {s1} Ensures is a postcondition: what the function promises back. That's where both of our promises go. {s2} And the at sign is the view. It turns a Rust value into a mathematical one. For a slice, v at is the sequence of its elements, with no machine limits, and v at, index i, is element i.",
    why: 'Just enough contract vocabulary for a viewer who has not seen Creusot before.',
    svg: () => {
      const rows = [['requires', 'a', 'what every caller must promise', 'not needed here: any slice will do'], ['ensures', 'g', 'what the function promises back', 'both promises go here'], ['@', 'c', 'v@: the slice as a mathematical sequence', 'v@[i]: element i']];
      const r = (k) => { const [kw, c, g1, g2] = rows[k], y = 170 + k * 110;
        return box(60, y, 150, 50, c, { fo: 0.12, l: kw, ls: 22, lm: 1 }) + t(240, y + 22, g1, { s: 20, w: 600 }) + t(240, y + 46, g2, { s: 16, c: 'd' }); };
      return hd('Contracts in one breath') + rl(60, 120, 'pub fn gnome_sort(v: &mut [usize])', { s: 20 }) + r(0) + frag(1, r(1)) + frag(2, r(2));
    } });

  add({ s: 2, ti: 'Going in, coming out', b: '3',
    tech: 'Centre: the parameter v: &mut [usize] as a box. Step 1: left, v@ (teal) over cells [3, 1, 2], label "the slice going in". Step 2: right, ^v (lilac) over cells [1, 2, 3], label "the slice coming out: its final value"; dim note "a mutable borrow carries its current value and its final one".',
    mo: ['A mutable borrow.', 'What goes in.', 'What comes out.'],
    vo: "Gnome sort doesn't return anything. It changes the slice it borrows. So the promise is about two versions of that slice. {s1} In a contract, v at means the slice as it is when the function is called. Here, three, one, two. {s2} And hat v, written with a caret, means its final value: the slice as the caller gets it back, when the borrow ends. Creusot models every mutable borrow this way, as a current value plus a final one. Both of our promises are about hat v.",
    why: 'The ^ operator, without which a postcondition about a &mut parameter cannot be written.',
    svg: () => hd('Going in, coming out') + box(340, 110, 320, 56, RU, { fo: 0.06 }) + rl(372, 146, 'v: &mut [usize]', { s: 22 }) +
      frag(1, arr(420, 172, 250, 250, 'c', { sw: 2.2 }) + rl(90, 250, 'v@', { s: 30 }) + slice(80, 280, [3, 1, 2], { c: 'c' }) + t(80, 370, 'the slice going in', { s: 18, c: 'c', w: 700 })) +
      frag(2, arr(580, 172, 750, 250, 'v', { sw: 2.2 }) + rl(760, 250, '(^v)@', { s: 30 }) + slice(760, 280, [1, 2, 3], { c: 'v' }) + t(760, 370, 'the slice coming out', { s: 18, c: 'v', w: 700 }) + t(760, 394, 'its final value', { s: 16, c: 'd' }) +
        t(500, 480, 'a mutable borrow carries its current value and its final one', { a: 'middle', s: 17, c: 'd' })) });

  add({ s: 2, ti: 'In order', b: '3',
    tech: 'The first ensures in a Rust panel (2 lines, size 19). Step 1: "for any two positions i before j, inside the slice" under the forall part, gold mark on forall … v@.len(). Step 2: green mark on (^v)@[i] <= (^v)@[j], gloss "the element at i is at most the element at j"; below, cells [1, 2, 3] with an arc from position i to j and "≤".',
    mo: ['The first promise.', 'For any two positions.', 'In order.'],
    vo: "Here's the first promise. {s1} Read it left to right. For all i and j, where i is at least zero, i comes before j, and j is inside the slice. The double arrow means implies. {s2} Then the element of the final slice at position i is at most the element at position j. Any two positions you pick, the earlier element is no bigger. That's exactly what in order means.",
    why: 'Sortedness as a formula, read aloud as a sentence.',
    svg: () => {
      const x = 40, y = 90, s = 19;
      return hd('In order') + rcode(x, y, 920, ENS1, { s }) +
        frag(1, markIn(x, y, s, 0, ENS1[0], 'forall<i, j> 0 <= i && i < j && j < v@.len()', 'a') + t(60, 230, 'for any two positions i before j, inside the slice', { s: 20, c: 'a', w: 700 })) +
        frag(2, markIn(x, y, s, 1, ENS1[1], '(^v)@[i] <= (^v)@[j]', 'g') + t(60, 270, '⇒ the element at i is at most the element at j', { s: 20, c: 'g', w: 700 }) +
          slice(380, 360, [1, 2, 3], { c: 'v' }) + PA(`M${cx(380, 0)} 354 Q ${cx(380, 1)} 310 ${cx(380, 2)} 354`, 'g', { sw: 2.2 }) + t(cx(380, 1), 318, '≤', { a: 'middle', s: 20, c: 'g', w: 800 }) +
          t(cx(380, 0), 436, 'i', { a: 'middle', s: 18, m: 1, c: 'a' }) + t(cx(380, 2), 436, 'j', { a: 'middle', s: 18, m: 1, c: 'a' }));
    } });

  add({ s: 2, ti: 'Pause: is in order enough?', b: '3',
    tech: 'Gold question card: "Is this promise enough on its own? What wrong function would pass it?" with the first ensures beneath, small. Ring top right. Step 1: answer card: cells [0, 0, 0] with a green ✓ "in order" and a rose ✗ "but wrong"; note "write zeros everywhere, or copy the first element everywhere".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "A quick question. Is that promise enough on its own? Can you think of a wrong function that keeps it? <gap 4> {s1} Easily. A function that writes zero into every position leaves the slice in order. So does one that copies the first element everywhere. Neither one sorts anything. The first promise says nothing about which elements are there.",
    why: 'Motivates the second postcondition: in order alone admits functions that discard the input.',
    svg: () => hd('Your turn') + pz() + box(100, 100, 800, 150, 'a', { fo: 0.07 }) + t(130, 140, 'Is "in order" enough on its own?', { s: 24, w: 700 }) + t(130, 176, 'What wrong function would keep this promise?', { s: 20, c: 'd' }) +
      rl(130, 222, '#[ensures(forall<i, j> … ==> (^v)@[i] <= (^v)@[j])]', { s: 16 }) +
      frag(1, box(100, 290, 800, 190, 'g', { fo: 0.08 }) + slice(130, 320, [0, 0, 0], { c: 'r' }) + t(320, 340, 'in order', { s: 20, w: 700 }) + check(440, 342, 'g', 24) + t(480, 340, 'but wrong', { s: 20, c: 'r', w: 700 }) + cross(600, 342, 'r', 24) +
        t(130, 420, 'write zeros everywhere, or copy the first element everywhere:', { s: 18, c: 'g', w: 600 }) + t(130, 450, 'the promise says nothing about which elements are there', { s: 18, c: 'g', w: 600 })) });

  add({ s: 2, ti: 'Nothing lost', b: '3',
    tech: 'The second ensures, (^v)@.permutation_of(v@), in a Rust panel (size 22). Step 1: two "count" tables: going in {3: 1, 1: 1, 2: 1} and coming out {1: 1, 2: 1, 3: 1}, joined by a green "=" ; caption "same length, same count of every value". Step 2: the [0, 0, 0] output\'s table {0: 3} with a rose ≠.',
    mo: ['The second promise.', 'Same counts.', 'The cheat fails it.'],
    vo: "So here's the second promise: the final slice is a permutation of the original one. {s1} Permutation of has a precise meaning. Two sequences are permutations of each other when they have the same length and every value appears the same number of times in both. Three, one, two and one, two, three: one of each. {s2} The cheating sort fails it. Zero appears three times in its output, and not at all in the input. With both promises written, the contract is complete.",
    why: 'The permutation postcondition, by its definition in creusot-std: equal length and equal element counts.',
    svg: () => {
      const tab = (x, y, rows, c, lab) => t(x, y - 12, lab, { s: 15, c: 'd', w: 600 }) + rows.map(([v, k], i) => box(x, y + i * 40, 150, 34, c, { fo: 0.07, rx: 6, sw: 1.4 }) + t(x + 20, y + i * 40 + 23, `${v}`, { s: 18, m: 1, w: 700 }) + t(x + 130, y + i * 40 + 23, `× ${k}`, { a: 'end', s: 17, m: 1, c: 'd' })).join('');
      return hd('Nothing lost') + rcode(40, 80, 600, [ENS2], { s: 22 }) +
        frag(1, tab(60, 210, [[1, 1], [2, 1], [3, 1]], 'c', 'going in: 3, 1, 2') + t(260, 280, '=', { a: 'middle', s: 34, c: 'g', w: 800 }) + tab(300, 210, [[1, 1], [2, 1], [3, 1]], 'v', 'coming out: 1, 2, 3') +
          t(60, 370, 'same length, same count of every value', { s: 18, c: 'g', w: 700 })) +
        frag(2, t(560, 280, '≠', { a: 'middle', s: 34, c: 'r', w: 800 }) + tab(600, 210, [[0, 3]], 'r', 'the cheat: 0, 0, 0') + t(600, 300, 'zero appears three times', { s: 16, c: 'r' }) +
          box(60, 420, 880, 60, 'g', { fo: 0.08, l: 'in order  +  nothing lost  =  sorted', ls: 21 }));
    } });

  add({ s: 2, ti: 'Compiles, but no proof yet', b: '3',
    tech: 'Top: terminal $ cargo creusot --only=coma with a green "compiled" line. Step 1: second terminal $ cargo creusot ending with a rose ✗ "postconditions not proved" (sketch). Step 2: a loop icon with a question mark over the slice: "after the loop, v could be anything, as far as the provers know".',
    mo: ['It compiles.', 'It doesn\'t prove.', 'Why.'],
    vo: "With the contract written, the project compiles: dash dash only equals coma checks the contract without trying to prove it. {s1} But a full cargo creusot run fails. The postconditions aren't proved. {s2} The reason is the loop. The provers don't simulate a loop pass by pass. As far as they're concerned, a loop could do anything to the slice it changes, unless you tell them what stays true. That's the job of a loop invariant.",
    why: 'Why the loop needs an invariant: provers reason about a loop only through what is stated about it.',
    svg: () => hd('Compiles, but no proof yet') + term(40, 80, 520, ['$ cargo creusot --only=coma', '{g|✓ compiled}']) +
      frag(1, term(40, 210, 520, ['$ cargo creusot', '{r|✗ postconditions not proved}'], { title: 'terminal · sketch' })) +
      frag(2, PA('M760 230 a 70 70 0 1 1 -1 0', 'b', { sw: 3, dash: 1 }) + t(760, 312, '?', { a: 'middle', s: 60, c: 'b', w: 800 }) + slice(684, 380, ['?', '?', '?'], { c: 's' }) +
        t(500, 490, 'after the loop, v could be anything, as far as the provers know', { a: 'middle', s: 19, c: 'b', w: 700 })) });

  /* ============ S3 · The loop invariant ============ */
  add({ s: 3, ti: 'What an invariant is', b: '4',
    tech: 'A loop diagram: "before the loop" box → a circular arrow labelled "one pass of the body" → "after the loop" box. Step 1: on the entry arrow, blue "invariant holds on entry". Step 2: on the circle, "each pass keeps it". Step 3: on the exit box, "invariant + n < v.len() is false".',
    mo: ['A loop.', 'True on entry.', 'Kept by each pass.', 'Yours after the loop.'],
    vo: "An invariant is a statement about the loop's variables that's true every time the loop is about to test its condition. Creusot checks two things. {s1} First, that it holds when the loop is entered. {s2} Second, that one pass of the body, starting from any state where the invariant holds and the condition is true, ends in a state where it holds again. {s3} In return, after the loop, you get to assume the invariant, plus the fact that the condition is now false. That's all the provers know about the loop, so the invariant has to say enough.",
    why: 'The three obligations of an invariant, in the order the provers use them.',
    svg: () => hd('What an invariant is') + box(60, 220, 200, 70, 's', { fo: 0.06, l: 'before the loop', ls: 18 }) + PA('M500 170 a 90 90 0 1 1 -1 0', 'b', { sw: 3 }) + t(500, 270, 'one pass', { a: 'middle', s: 18, w: 600 }) + t(500, 294, 'of the body', { a: 'middle', s: 18, w: 600 }) +
      box(740, 220, 200, 70, 's', { fo: 0.06, l: 'after the loop', ls: 18 }) + arr(262, 255, 404, 255, 'd', { sw: 2 }) + arr(596, 255, 738, 255, 'd', { sw: 2 }) +
      frag(1, t(333, 200, 'holds on entry', { a: 'middle', s: 17, c: 'b', w: 700 })) +
      frag(2, t(500, 400, 'each pass keeps it', { a: 'middle', s: 19, c: 'b', w: 700 }) + t(500, 426, 'invariant + condition true  ⇒  invariant again', { a: 'middle', s: 16, c: 'd' })) +
      frag(3, t(840, 330, 'you may assume:', { a: 'middle', s: 16, c: 'd' }) + t(840, 356, 'the invariant', { a: 'middle', s: 18, c: 'b', w: 700 }) + t(840, 382, '+ condition false', { a: 'middle', s: 18, c: 'b', w: 700 })) });

  add({ s: 3, ti: 'In order, so far', b: '4',
    tech: 'The first invariant in a Rust panel (2 lines, size 18): forall<i, j> 0 <= i && i < j && j < n@ ==> v@[i] <= v@[j]. Step 1: gold mark on n@, gloss "only the first n elements". Step 2: cells [1, 3, 2] with n = 2, a green band under the first two cells labelled "sorted so far"; the third cell dim "not yet looked at".',
    mo: ['The first clause.', 'Only up to n.', 'The sorted prefix.'],
    vo: "The invariant has two clauses, and each mirrors one of the promises. The first is in order, but only so far. {s1} It's the same formula as before, about the current slice, v at, with one change: j stops at n, not at the end. So it says the first n elements are in order. {s2} That's exactly what the gnome keeps true. Everything behind it is sorted, and everything from n onwards hasn't been sorted yet.",
    why: 'The sortedness clause of the invariant: the sorted prefix.',
    svg: () => {
      const x = 40, y = 90, s = 18, L = INV1.map(l => l.slice(4));
      return hd('In order, so far') + rcode(x, y, 920, L, { s }) +
        frag(1, markIn(x, y, s, 0, L[0], 'n@', 'a') + t(60, 220, 'only the first n elements', { s: 20, c: 'a', w: 700 })) +
        frag(2, slice(380, 300, [1, 3, 2], { band: 2, n: 2 }) + t(cx(380, 0) + 27, 390, 'sorted so far', { a: 'middle', s: 17, c: 'g', w: 700 }) + t(cx(380, 2), 280, 'n', { a: 'middle', s: 18, m: 1, c: 'a', w: 700 }) +
          t(cx(380, 2) + 40, 330, 'not yet looked at', { s: 16, c: 'd' }));
    } });

  add({ s: 3, ti: 'A snapshot of the input', b: '4',
    tech: 'Code line: let old_v = snapshot! { v }; (size 22). Step 1: a frame (camera bracket) around cells [3, 1, 2] labelled old_v, with the note "logic only: at run time it\'s nothing". Step 2: (**old_v)@ broken down: * for the snapshot, * for the &mut, @ for the sequence; dim note "old_v@ works too".',
    mo: ['Take a snapshot.', 'Logic only.', 'Reading it back.'],
    vo: "The second clause says nothing was lost so far. But lost compared to what? Inside the loop, v has already changed. We need a name for the slice as it was before the loop. So before the loop, take a snapshot. {s1} A snapshot is purely logical. It can be read in contracts and invariants, but not by the program. At run time it's nothing at all: it takes no space and does no work. {s2} Here old v is a snapshot of a mutable borrow. Star old v opens the snapshot, a second star follows the borrow, and the at sign gives the sequence. The shorter old v at is accepted too.",
    why: 'Snapshots: how a specification refers to an earlier value.',
    svg: () => {
      const L = 'let old_v = snapshot! { v };';
      return hd('A snapshot of the input') + rcode(40, 80, 560, [L], { s: 22 }) +
        frag(1, R_(70, 200, 200, 110, 'c', 0.05, { rx: 6, sw: 2, dash: 1 }) + slice(90, 230, [3, 1, 2], { c: 'c' }) + t(80, 192, 'old_v', { s: 18, m: 1, c: 'c', w: 700 }) +
          t(320, 240, 'logic only:', { s: 19, c: 'c', w: 700 }) + t(320, 268, 'contracts can read it, the program can\'t', { s: 17 }) + t(320, 296, 'at run time it\'s nothing', { s: 17, c: 'd' })) +
        frag(2, rl(80, 400, '(**old_v)@', { s: 30 }) + t(110, 440, '↑', { a: 'middle', s: 18, c: 'd' }) + t(128, 440, '↑', { a: 'middle', s: 18, c: 'd' }) +
          t(380, 380, '*  open the snapshot', { s: 17, m: 1 }) + t(380, 408, '*  follow the &mut', { s: 17, m: 1 }) + t(380, 436, '@  the sequence', { s: 17, m: 1, c: 'c' }) + t(380, 480, 'old_v@ is accepted too', { s: 16, c: 'd' }));
    } });

  add({ s: 3, ti: 'Nothing lost, so far', b: '4',
    tech: 'The second invariant, v@.permutation_of((**old_v)@) (size 20). Step 1: a card with the spec of slice::swap: requires i@ < self@.len(), j@ < self@.len(); ensures (^self)@.exchange(self@, i@, j@); gloss "the same sequence, with two elements exchanged". Step 2: a chain of cell rows old → after swap → after swap, joined by "permutation" arrows, caption "an exchange is a permutation; permutations chain".',
    mo: ['The second clause.', 'What swap promises.', 'Why the clause survives.'],
    vo: "Now the second clause reads naturally: the current slice is a permutation of the old one. {s1} Why does it stay true? The only line that changes the slice is the swap, and Creusot's standard library gives swap a contract: both indices must be in bounds, and the final slice is the old one with those two elements exchanged. {s2} Creusot's library also proves that any exchange is a permutation, and permutations chain. So after any number of swaps, the slice is still a permutation of the input.",
    why: 'The permutation clause, and the library facts that make it provable without extra work.',
    svg: () => hd('Nothing lost, so far') + rcode(40, 80, 620, [INV2.trim()], { s: 20 }) +
      frag(1, box(40, 170, 600, 130, 'b', { fo: 0.05 }) + rl(60, 200, 'fn swap(&mut self, i: usize, j: usize)', { s: 16 }) + rl(60, 228, '#[requires(i@ < self@.len() && j@ < self@.len())]', { s: 15 }) +
        rl(60, 254, '#[ensures((^self)@.exchange(self@, i@, j@))]', { s: 15 }) + t(60, 286, 'the same sequence, with two elements exchanged', { s: 16, c: 'b', w: 600 })) +
      frag(2, slice(60, 350, [3, 1, 2], { c: 'c' }) + arr(232, 374, 310, 374, 'g', { sw: 2.2 }) + slice(320, 350, [1, 3, 2]) + arr(492, 374, 570, 374, 'g', { sw: 2.2 }) + slice(580, 350, [1, 2, 3]) +
        t(271, 340, 'swap', { a: 'middle', s: 14, c: 'g' }) + t(531, 340, 'swap', { a: 'middle', s: 14, c: 'g' }) +
        t(60, 450, 'an exchange is a permutation, and permutations chain', { s: 18, c: 'g', w: 700 })) });

  add({ s: 3, ti: 'The annotated loop', b: '4',
    tech: 'The whole annotated function in a Rust panel (17 lines, size 14): two ensures, the snapshot line, two #[invariant] lines above the while. Step 1: the forward branch lit blue; note right: "v[n-1] ≤ v[n] joins the sorted prefix (transitivity)". Step 2: the n == 0 || part lit gold; note "checked first: v[n - 1] and n -= 1 never go below zero".',
    mo: ['Everything together.', 'The forward step.', 'The bounds.'],
    vo: "Here's everything together: two promises above the function, a snapshot, and the two invariant clauses written just above the while. {s1} When the gnome steps forward, the prefix grows by one. The prefix was in order, and the new pot is at least the one before it, so the longer prefix is in order too. That last step uses transitivity, which the provers know about numbers. {s2} The proof also covers the bounds. Every index must be in range and n must never go below zero. That works because n equals zero is tested first: when it's true, the right side isn't evaluated, so n minus one is only computed when n is positive.",
    why: 'The full annotated function, and the two facts behind the forward step and the bounds goals.',
    svg: () => {
      const x = 40, y = 66, s = 14;
      return hd('The annotated loop') + rcode(x, y, 560, FULL, { s }) +
        frag(1, markLine(x, y, s, 10, FULL[10], 'b') + markLine(x, y, s, 11, FULL[11], 'b') + t(630, 250, 'v[n-1] ≤ v[n] joins', { s: 18, c: 'b', w: 700 }) + t(630, 276, 'the sorted prefix', { s: 18, c: 'b', w: 700 }) + t(630, 302, '(transitivity)', { s: 16, c: 'd' })) +
        frag(2, markIn(x, y, s, 10, FULL[10], 'n == 0 ||', 'a') + t(630, 380, 'checked first:', { s: 18, c: 'a', w: 700 }) + t(630, 406, 'v[n - 1] and n -= 1', { s: 17, m: 1 }) + t(630, 432, 'never go below zero', { s: 18, c: 'a', w: 700 }));
    } });

  add({ s: 3, ti: 'Pause: why does a step back keep the prefix sorted?', b: '4',
    tech: 'Gold question card: "After a swap and n -= 1, why are the first n elements still in order?" Below: cells [1, 4, 6, 5, 2] with n = 3 (prefix of 3 under a green band); an arrow to the swapped state [1, 4, 5, 6, 2] with n = 2. Ring top right. Step 1: answer: the band over the first two cells, untouched, "the swap only touched positions n-1 and n; the new prefix stops before them".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. After a swap, n goes down by one. Why are the first n elements still in order? <gap 4> {s1} Because the swap didn't touch them. It only exchanged the elements at n minus one and n. After the step back, the prefix stops just before those two, so it's exactly the part that was already sorted, unchanged.",
    why: 'The backward step\'s half of the preservation argument.',
    svg: () => hd('Your turn') + pz() + box(60, 90, 820, 70, 'a', { fo: 0.07 }) + t(90, 133, 'After a swap and n -= 1, why are the first n still in order?', { s: 21, w: 700 }) +
      slice(80, 230, [1, 4, 6, 5, 2], { band: 3, n: 3 }) + t(cx(80, 3), 214, 'n', { a: 'middle', s: 17, m: 1, c: 'a', w: 700 }) +
      arr(370, 254, 450, 254, 'd', { sw: 2.2 }) + t(410, 240, 'swap, n -= 1', { a: 'middle', s: 13, c: 'd' }) +
      slice(470, 230, [1, 4, 5, 6, 2], { n: 2, hi: { 3: 'a' } }) + t(cx(470, 2), 214, 'n', { a: 'middle', s: 17, m: 1, c: 'a', w: 700 }) +
      frag(1, R_(464, 224, sW(2) + 12, CW + 12, 'g', 0.12, { rx: 8, sw: 1.6 }) + box(60, 340, 820, 130, 'g', { fo: 0.08 }) + t(90, 380, 'The swap only touched positions n-1 and n.', { s: 20, w: 700 }) +
        t(90, 412, 'The new prefix stops just before them: unchanged, and already sorted.', { s: 18, c: 'g', w: 600 })) });

  add({ s: 3, ti: 'After the loop', b: '4',
    tech: 'Two columns. Left: "invariant" (blue): sorted up to n; permutation of old v. Middle: "+ condition false": n ≥ v.len(). Step 1: ⇒ right column (green): sorted everywhere; permutation of the input = the two ensures. Step 2: terminal $ cargo creusot with green "✓ all goals proved" (sketch).',
    mo: ['What we know after the loop.', 'The two promises.', 'Proved.'],
    vo: "After the loop, the provers know the invariant, and that the condition is false, so n is at least the length. {s1} Sorted up to n, with n at least the length, means the whole slice is sorted. And a permutation of the input is the second promise word for word. Those are the two postconditions. {s2} Run cargo creusot again, and every goal is proved: the two promises, the invariant on entry and on each pass, every index, and every subtraction.",
    why: 'How invariant plus exit condition yields the postconditions.',
    svg: () => hd('After the loop') + box(40, 100, 300, 120, 'b', { fo: 0.06 }) + t(60, 132, 'invariant', { s: 16, c: 'b', w: 700 }) + t(60, 164, 'sorted up to n', { s: 18 }) + t(60, 194, 'permutation of old v', { s: 18 }) +
      t(370, 166, '+', { a: 'middle', s: 30, c: 'd' }) + box(400, 100, 220, 120, 'a', { fo: 0.06 }) + t(420, 132, 'condition false', { s: 16, c: 'a', w: 700 }) + t(420, 172, 'n ≥ v.len()', { s: 19, m: 1 }) +
      frag(1, t(650, 168, '⇒', { a: 'middle', s: 30, c: 'g' })) + frag(1, box(680, 100, 280, 120, 'g', { fo: 0.08 }) + t(700, 132, 'the two promises', { s: 16, c: 'g', w: 700 }) + t(700, 164, 'sorted everywhere', { s: 18 }) + t(700, 194, 'nothing lost', { s: 18 })) +
      frag(2, term(40, 280, 600, ['$ cargo creusot', '{g|✓ all goals proved}'], { title: 'terminal · sketch' }) + t(680, 330, 'promises, invariant,', { s: 17, c: 'd' }) + t(680, 356, 'every index, every subtraction', { s: 17, c: 'd' })) });

  /* ============ S4 · Any ordered type ============ */
  add({ s: 4, ti: 'Any ordered type', b: '5',
    tech: 'The generic signature in a Rust panel (size 20): pub fn gnome_sort<T>(v: &mut [T]) / where / T: Ord + DeepModel, / T::DeepModelTy: OrdLogic,. Step 1: mark on Ord, note "Rust\'s ordering: what the code runs". Step 2: marks on DeepModel and OrdLogic, note "Creusot\'s: what the contracts mean by ≤".',
    mo: ['The generic version.', 'Rust\'s ordering.', 'Creusot\'s ordering.'],
    vo: "So far it only sorts u-sizes. Let's make it sort any type that can be compared. {s1} In Rust, totally ordered types implement Ord. That's what makes the comparison in the code work. {s2} Creusot asks for two more things. The type must have a deep model, and that model's type must implement Ord Logic. Ord is about what the program runs. Ord Logic is about what less-or-equal means inside a contract.",
    why: 'The generic signature, before explaining why it has two kinds of ordering.',
    svg: () => {
      const L = ['pub fn gnome_sort<T>(v: &mut [T])', 'where', '    T: Ord + DeepModel,', '    T::DeepModelTy: OrdLogic,', '{ … }'], x = 40, y = 90, s = 21;
      return hd('Any ordered type') + rcode(x, y, 560, L, { s }) +
        frag(1, markIn(x, y, s, 2, L[2], 'Ord', RU) + t(640, rY(y, s, 2) - 10, 'Rust\'s ordering:', { s: 19, c: RU, w: 700 }) + t(640, rY(y, s, 2) + 16, 'what the code runs', { s: 17 })) +
        frag(2, markIn(x, y, s, 2, L[2], 'DeepModel', 'c') + markIn(x, y, s, 3, L[3], 'OrdLogic', 'c') + t(640, rY(y, s, 3) + 40, 'Creusot\'s ordering:', { s: 19, c: 'c', w: 700 }) + t(640, rY(y, s, 3) + 66, 'what a contract means by ≤', { s: 17 }));
    } });

  add({ s: 4, ti: 'Two kinds of less-or-equal', b: '5',
    tech: 'Left card (rust): "a <= b in the code" — "calls an Ord impl: any code someone wrote". Right card (teal): "≤ in a contract" — "OrdLogic: a true total order, with laws: transitive, total, …". Step 1: a bridge arrow between them labelled with the library spec: result == (a.deep_model() <= b.deep_model()). Step 2: footnote "for integers, the deep model is the number itself".',
    mo: ['Two less-or-equals.', 'The bridge.', 'For integers.'],
    vo: "Why two? Because there are really two less-or-equals. In the code, a less-or-equal b calls the type's Ord implementation, which is ordinary code someone wrote. In a contract, less-or-equal has to be a genuine mathematical order, with laws the provers can use, like transitivity, which the forward step needed. That's Ord Logic. {s1} The deep model connects the two. It maps each value to a logical model, and Creusot's standard library specifies the comparison in code: its answer is the comparison of the two deep models. {s2} For integers, the deep model is just the number, which is why the u-size version never mentioned it.",
    why: 'The bridge between program comparison and logical comparison, as specified in creusot-std.',
    svg: () => hd('Two kinds of less-or-equal') + box(40, 100, 420, 150, RU, { fo: 0.06 }) + rl(60, 140, 'a <= b', { s: 24 }) + t(170, 140, 'in the code', { s: 17, c: 'd' }) + t(60, 184, 'calls an Ord impl:', { s: 18, w: 600 }) + t(60, 212, 'ordinary code someone wrote', { s: 17, c: 'd' }) +
      box(540, 100, 420, 150, 'c', { fo: 0.06 }) + t(560, 140, '≤ in a contract', { s: 20, c: 'c', w: 700 }) + t(560, 184, 'Ord Logic: a true total order', { s: 18, w: 600 }) + t(560, 212, 'with laws: transitive, total, …', { s: 17, c: 'd' }) +
      frag(1, arr(250, 260, 250, 330, 'd', { sw: 2 }) + arr(750, 330, 750, 260, 'd', { sw: 2 }) + box(40, 330, 920, 90, 'g', { fo: 0.07 }) + t(60, 360, 'the library\'s contract for a <= b in code:', { s: 16, c: 'd' }) +
        rl(60, 398, '#[ensures(result == (a.deep_model() <= b.deep_model()))]', { s: 19 })) +
      frag(2, t(500, 470, 'for integers, the deep model is the number itself', { a: 'middle', s: 19, c: 'a', w: 700 })) });

  add({ s: 4, ti: 'The contract, generalized', b: '5',
    tech: 'The generic ensures and first invariant, each comparison now on deep models: (^v)@[i].deep_model() <= (^v)@[j].deep_model() and v@[i].deep_model() <= v@[j].deep_model() (size 15). Step 1: an alternative line: (^v).deep_model() is the sequence of the elements\' deep models, as in sorted((^v).deep_model()). Step 2: footnote: #[derive(DeepModel)] with #[DeepModelTy(derive(OrdLogic, PartialOrdLogic))] for your own types.',
    mo: ['Compare deep models.', 'Or the whole slice\'s model.', 'For your own types.'],
    vo: "In the contract and the invariant, the comparisons change to match. Instead of comparing two elements, compare their deep models. Nothing else changes, and the proof goes through as before. {s1} You can also take the deep model of the whole slice, which is the sequence of its elements' models, and state sortedness about that in one go. {s2} And for your own structs, Creusot can derive a deep model, and derive Ord Logic for it, so your types can be sorted and proved too.",
    why: 'What changes in the specification for the generic version, and how to get the traits for a user type.',
    svg: () => {
      const L = ['#[ensures(forall<i, j> 0 <= i && i < j && j < v@.len()', '    ==> (^v)@[i].deep_model() <= (^v)@[j].deep_model())]', '#[ensures((^v)@.permutation_of(v@))]', '…', '#[invariant(forall<i, j> 0 <= i && i < j && j < n@', '    ==> v@[i].deep_model() <= v@[j].deep_model())]'], x = 40, y = 70, s = 16;
      return hd('The contract, generalized') + rcode(x, y, 920, L, { s }) + [1, 5].map(k => { const i0 = L[k].indexOf('.deep_model()'), i1 = L[k].lastIndexOf('.deep_model()'); return mark(x, y, s, k, i0, i0 + 13, 'c') + mark(x, y, s, k, i1, i1 + 13, 'c'); }).join('') +
        frag(1, t(60, 300, 'or, about the whole slice at once:', { s: 16, c: 'd' }) + rl(60, 332, '(^v).deep_model()', { s: 19 }) + t(300, 332, 'the sequence of its elements\' models', { s: 17 })) +
        frag(2, box(40, 380, 920, 110, 's', { fo: 0.04 }) + t(60, 408, 'your own types:', { s: 16, c: 'd' }) + rl(60, 440, '#[derive(DeepModel)]', { s: 17 }) + rl(60, 470, '#[DeepModelTy(derive(OrdLogic, PartialOrdLogic))]', { s: 17 }));
    } });

  /* ============ S5 · What the tick means ============ */
  add({ s: 5, ti: 'If it returns', b: '6',
    tech: 'A green card: "If gnome_sort returns, the slice is in order and nothing was lost." Step 1: a gold note under it: "It doesn\'t say that it returns." Step 2: a card with #[check(terminates)] and #[variant(…)] on the loop: "a quantity that strictly decreases on every pass".',
    mo: ['What was proved.', 'What wasn\'t.', 'Asking for termination.'],
    vo: "So what exactly did the tick prove? That if gnome sort returns, the slice is in order and nothing was lost. {s1} Notice the if. By default, Creusot proves this kind of conditional promise, called partial correctness. It doesn't promise that the function returns at all. A loop that ran forever would satisfy the contract. {s2} You can ask for more. Add check terminates to the function, and Creusot also has to prove termination. For a loop, that means a variant: a quantity that strictly decreases on every pass, and can't decrease forever.",
    why: 'Partial versus total correctness: what a default Creusot proof does not cover.',
    svg: () => hd('If it returns') + box(60, 100, 880, 90, 'g', { fo: 0.08 }) + t(90, 140, 'If gnome_sort returns, the slice is in order', { s: 22, w: 700 }) + t(90, 172, 'and nothing was lost.', { s: 22, w: 700 }) +
      frag(1, t(90, 236, 'It doesn\'t say that it returns.', { s: 20, c: 'a', w: 700 }) + t(90, 264, 'partial correctness: the default', { s: 16, c: 'd' })) +
      frag(2, rcode(60, 300, 560, ['#[check(terminates)]', 'pub fn gnome_sort(v: &mut [usize]) {', '    …', '    #[variant(…)]', '    while n < v.len() { … }'], { s: 16 }) +
        t(660, 380, 'a variant: a quantity that', { s: 17, c: 'l', w: 700 }) + t(660, 404, 'strictly decreases every pass', { s: 17, c: 'l', w: 700 })) });

  add({ s: 5, ti: 'Pause: why not n?', b: '6',
    tech: 'Gold question card: "Why can\'t n, or v.len() - n, be the variant?" Ring top right. Below, the trace of n from the run on 3, 1, 2 as a small line chart: 0, 1, 0, 1, 2, 1, 2, 3. Step 1: the answer: up-arrows and down-arrows on the chart, "n goes up on a step and down on a swap; len - n does the opposite"; dim "a working variant is a nice challenge".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "One last question. Why can't n be the variant? Or the length minus n? <gap 4> {s1} Because neither one moves in one direction. N goes up when the gnome steps forward and down when it swaps, and the length minus n does the opposite. A variant has to shrink on every single pass. Finding one that does is a nice challenge, and it's where termination proofs get interesting.",
    why: 'Shows why termination is not free for this loop.',
    svg: () => {
      const ns = [0, 1, 0, 1, 2, 1, 2, 3], X = i => 160 + i * 90, Y = n => 440 - n * 50;
      return hd('Your turn') + pz() + box(60, 90, 820, 70, 'a', { fo: 0.07 }) + t(90, 133, 'Why can\'t n, or v.len() - n, be the variant?', { s: 22, w: 700 }) +
        t(100, 230, 'n', { s: 18, m: 1, c: 'a', w: 700 }) + line(140, 440, 820, 440, 'k') + PA('M' + ns.map((n, i) => `${X(i)} ${Y(n)}`).join(' L '), 'a', { sw: 2.5 }) +
        ns.map((n, i) => C_(X(i), Y(n), 5, 'a', 1, { sw: 0 }) + t(X(i), 466, String(n), { a: 'middle', s: 14, m: 1, c: 'd' })).join('') +
        frag(1, ns.slice(1).map((n, i) => t((X(i) + X(i + 1)) / 2, Math.min(Y(n), Y(ns[i])) - 12, n > ns[i] ? '↑' : '↓', { a: 'middle', s: 18, c: n > ns[i] ? 'g' : 'r', w: 800 })).join('') +
          t(500, 510, 'n goes up on a step and down on a swap; len - n does the opposite', { a: 'middle', s: 17, c: 'i', w: 600 }) + t(500, 536, 'a working variant is a nice challenge', { a: 'middle', s: 15, c: 'd' }));
    } });

  /* ============ S6 · Outro ============ */
  add({ s: 6, ti: 'Three ingredients', b: '7',
    tech: 'Three numbered cards appear one by one: 1 "a two-part contract" — (^v) in order, permutation_of (green); 2 "an invariant that mirrors it" — sorted prefix, permutation of a snapshot (blue); 3 "a logical order" — DeepModel + OrdLogic (teal).',
    mo: ['Three ingredients.', 'A two-part contract.', 'A mirroring invariant.', 'A logical order.'],
    vo: "Let's recap. To prove a sort, you need three ingredients. {s1} A two-part contract about the final value: in order, and a permutation of the input. {s2} A loop invariant that mirrors it, so far: a sorted prefix, and a permutation of a snapshot taken before the loop. {s3} And to sort any type, a logical order: a deep model whose type implements Ord Logic, linked to the comparison your code actually runs.",
    why: 'The takeaways in the order they were built.',
    svg: () => {
      const C = [['a two-part contract', 'g', '(^v) in order  +  permutation_of(v@)'], ['an invariant that mirrors it', 'b', 'sorted prefix  +  permutation of a snapshot'], ['a logical order', 'c', 'DeepModel  +  OrdLogic']];
      return hd('Three ingredients') + C.map(([h, c, b], i) => frag(i + 1, box(80, 100 + i * 130, 840, 100, c, { fo: 0.08 }) + C_(130, 150 + i * 130, 24, c, 0.2, { sw: 2 }) + t(130, 158 + i * 130, String(i + 1), { a: 'middle', s: 22, c, w: 800 }) +
        t(180, 140 + i * 130, h, { s: 22, w: 700 }) + t(180, 174 + i * 130, b, { s: 17, m: 1, c }))).join('');
    } });

  add({ s: 6, ti: 'In order, nothing lost', b: '7',
    tech: 'The full annotated usize function, small (size 12), left, with a big green ✓ beside it. Step 1: "for every slice: if it returns, in order and nothing lost" in green. Step 2: title card "In Order, Nothing Lost".',
    mo: ['A green tick.', 'What it means.', 'In order, nothing lost.'],
    vo: "Eleven lines of Rust, a handful of lines of specification, and a proof that holds for every slice you could ever pass in, not just the ones you'd think to test. {s1} If it returns, the slice is sorted, and every element that went in came back out. {s2} In order, and nothing lost.",
    why: 'Closes on the guarantee, in one sentence.',
    svg: () => rcode(40, 40, 470, FULL, { s: 12 }) + check(720, 200, 'g', 110) +
      frag(1, t(740, 290, 'for every slice: if it returns,', { a: 'middle', s: 20, c: 'g', w: 700 }) + t(740, 318, 'in order and nothing lost', { a: 'middle', s: 20, c: 'g', w: 700 })) +
      frag(2, t(740, 420, 'In Order,', { a: 'middle', s: 44, c: 'g', w: 800 }) + t(740, 470, 'Nothing Lost', { a: 'middle', s: 44, c: 'g', w: 800 })) });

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
