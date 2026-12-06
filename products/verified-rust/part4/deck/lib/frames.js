/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 4)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   Every code card is cut from a file that was run through Verus 0.2026.12.05.6b7d896 (check/part4/ and check/part4/sb/).
   On screen and in the VO, the video never mentions the documents it is drawn from. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, check, cross, ring, rs, tty, panel, trust, z3, verdict, mode, contract, col, n1, hl, e } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What to carry in', fam: 'in' },
    { id: 'S2', name: 'Why a true fact fails', fam: 'er' },
    { id: 'S3', name: 'Asking questions', fam: 'tr' },
    { id: 'S4', name: 'Equal elements', fam: 'sp' },
    { id: 'S5', name: 'Loop invariants', fam: 'pf' },
    { id: 'S6', name: 'Overflow', fam: 'ex' },
    { id: 'S7', name: 'Nonlinear arithmetic', fam: 'z' },
    { id: 'S8', name: 'Bit vectors', fam: 'z' },
    { id: 'S9', name: 'Computation', fam: 'z' },
    { id: 'S10', name: 'When it is slow', fam: 'a' },
    { id: 'S11', name: 'Showing less', fam: 'ok' },
    { id: 'S12', name: 'Using an LLM', fam: 'tr' },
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
  const BG = '#111318', CB = '#1b1f27';
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const hd = (s, sub) => t(40, 50, s, { s: 24, w: 800 }) + (sub ? t(40 + s.length * 13.2 + 18, 50, sub, { s: 16, c: 'd' }) : '');
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const pause = (f, cue, cx = 500, cy = 470, o = {}) => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }) + t(cx, cy, cue, { a: 'middle', s: o.s || 22, c: 'a', w: 700 }));
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.rx || 0}" fill="${col(c)}" fill-opacity="${fo}"${o.sw ? ` stroke="${col(o.sc || c)}" stroke-width="${o.sw}"` : ''}${o.dash ? ' stroke-dasharray="5 5"' : ''}/>`;
  const path = (d, c, o = {}) => `<path d="${d}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.2}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>`;
  const ell = (cx, cy, rx, ry, c, fo = 0.12, o = {}) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${col(c)}" fill-opacity="${fo}" stroke="${col(c)}" stroke-width="${o.sw || 2}"${o.dash ? ' stroke-dasharray="6 5"' : ''}/>`;
  // geometry of a code card drawn by rs(x, y, …, { s })
  const LY = (y, i, s = 14) => n1(y + 9 + i * s * 1.5 + s * 0.75);   // centre of line i
  const BL = (y, i, s = 14) => n1(y + 9 + s + i * s * 1.5);          // baseline of line i
  const CX = (x, c, s = 14) => n1(x + 16 + c * s * 0.6);             // x of column c
  const hlb = (x, y, lines, i, c, s = 14) => rs(x, y, lines, { s, only: 'hl', hl: [i], hc: c });
  // replace line i of a code card at step f: cover the old text and write the new one ('tr|…' colours it whole)
  const swap = (f, x, y, w, i, str, s = 14) => {
    const m = /^([a-z]{1,2})\|/.exec(str), txt = m ? str.slice(m[0].length) : str;
    return frag(f, rect(x + 11, y + 9 + i * s * 1.5 - 1, w - 16, s * 1.5, CB, 1) +
      `<text x="${n1(x + 16)}" y="${BL(y, i, s)}" font-size="${s}" class="mono" xml:space="preserve" fill="${col(m ? m[1] : 'i')}">${m ? e(txt) : hl(txt)}</text>`);
  };
  // a verdict mark with a short label; mono label when o.m
  const mk = (x, y, ok, label = '', o = {}) => t(x, y + 6, ok === 'a' ? '?' : ok ? '✓' : '✗', { a: 'middle', s: o.ks || 20, c: ok === 'a' ? 'a' : ok ? 'g' : 'r', w: 800 }) +
    (label ? t(x + 16, y + 5, label, { s: o.s || 14, c: o.c || (ok === 'a' ? 'a' : ok ? 'g' : 'r'), w: 600, m: o.m }) : '');
  // the same, at step f, painted over whatever mark was there (bg: what to paint with)
  const mkOver = (f, x, y, ok, label, w = 260, o = {}) => frag(f, rect(x - 14, y - 14, w, 28, o.bg || BG, 1) + mk(x, y, ok, label, o));
  // a row of bit cells: str of '0'/'1', cell width cw; o.hi: indices drawn gold; o.dim: indices drawn faint
  const bits = (x, y, str, cw = 22, o = {}) => [...str].map((b, i) => {
    const hi = o.hi && o.hi.includes(i), dm = o.dim && o.dim.includes(i);
    return rect(x + i * cw, y, cw - 2, o.h || 26, hi ? 'a' : b === '1' ? 'ex' : 's', hi ? 0.35 : b === '1' ? 0.3 : 0.08, { rx: 3 }) +
      (cw >= 12 ? t(x + i * cw + (cw - 2) / 2, y + (o.h || 26) / 2 + 5, b, { a: 'middle', s: 13, m: 1, c: dm ? 'd' : 'i', op: dm ? 0.5 : 1 }) : '');
  }).join('');
  // a zipper: a zig-zag line between two points along x
  const zip = (x1, x2, y, c = 'g', n = 14) => path(`M${x1} ${y}` + Array.from({ length: n }, (_, i) => ` L${n1(x1 + (i + 0.5) * (x2 - x1) / n)} ${y + (i % 2 ? 6 : -6)}`).join('') + ` L${x2} ${y}`, c, { sw: 2 });
  // the map of the video: seven causes, on a strip along the bottom; lit tiles glow gold (lit at step n with steps)
  const MAP = [['W', 'wrong claim'], ['Q', 'quantifiers'], ['H', 'hidden bodies'], ['I', 'induction'], ['E', 'collections'], ['A', 'arithmetic'], ['S', 'too slow']];
  const mapStrip = (lit = '', steps = {}) => MAP.map(([k, l], i) => {
    const x = 40 + i * 132;
    const tile = on => box(x, 534, 128, 22, on ? 'a' : 'k', { fo: on ? 0.2 : 0.04, rx: 6, sw: 1.5 }) + t(x + 64, 550, l, { a: 'middle', s: 13, c: on ? 'i' : 'd', w: on ? 700 : 500 });
    return tile(lit.includes(k)) + (steps[k] ? frag(steps[k], tile(true)) : '');
  }).join('');
  // a small calculator
  const calc = (x, y) => rect(x, y, 34, 44, 's', 0.15, { rx: 5, sw: 2 }) + rect(x + 5, y + 5, 24, 10, 'g', 0.4, { rx: 2 }) +
    [0, 1, 2].map(r => [0, 1, 2].map(c => rect(x + 5 + c * 9, y + 19 + r * 8, 6, 5, 's', 0.6, { rx: 1 })).join('')).join('');

  /* ---------------- shared code ---------------- */
  const POW = ['spec fn pow(base: nat, exp: nat) -> nat', '    decreases exp,', '{', '    if exp == 0 { 1 } else { base * pow(base, (exp - 1) as nat) }', '}'];
  const LLI_SIG = ['pub proof fn lemma_len_intersect<A>(s1: Set<A>, s2: Set<A>)', '    ensures', '        s1.intersect(s2).len() <= s1.len(),', '    decreases s1.len(),', '{'];

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Three true facts', b: '4.1',
    tech: 'Three rows, each a small teal proof fn holding one assert (fact1 distributivity, fact2 a & b == b & a, fact3 pow(2, 8) == 256); the spec fn pow card below. Step 1: beside each, the by-hand reason: x(y + z) = xy + xz "school algebra", a AND b = b AND a "a four-row truth table", 2⁸ = 256 "eight 2s multiplied". Step 2: the Z3 box beside pow, the real results line, and a red ✗ "assertion failed" on every row.',
    mo: ['Three small facts.', 'Each one checkable on paper.', 'Verus rejects all three.'],
    vo: "Here are three facts. {s1} The first is school algebra: multiply out the brackets. The second says a bitwise and gives the same answer either way round: a four-row truth table settles it. The third says two to the eighth is two hundred and fifty-six. All true, and easy to check on paper. {s2} Hand them to Verus, and it rejects all three.",
    why: 'The problem the whole video answers: true facts that the solver will not accept.',
    svg: () => {
      const rows = [
        [['proof fn fact1(x: int, y: int, z: int) {', '    assert(x * (y + z) == x * y + x * z);', '}'], 'x(y + z) = xy + xz', 'school algebra'],
        [['proof fn fact2(a: u32, b: u32) {', '    assert(a & b == b & a);', '}'], 'a AND b = b AND a', 'a four-row truth table'],
        [['proof fn fact3() {', '    assert(pow(2, 8) == 256);', '}'], '2⁸ = 256', 'eight 2s multiplied']];
      return hd('Three true facts') + rows.map(([c, f, why], i) => {
        const y = 72 + i * 100;
        return rs(40, y, c, { s: 15, gut: 'ppp', w: 401 }) +
          frag(1, t(470, y + 40, f, { s: 21, it: 1, w: 600 }) + cap(470, y + 66, why, { s: 14 })) +
          frag(2, mk(752, y + 44, false, 'assertion failed', { m: 1, s: 14 }));
      }).join('') +
        rs(40, 385, POW, { s: 14, gut: 'sssss' }) +
        frag(2, z3(700, 396, { w: 110, h: 70 }) + t(826, 437, 'Verus + Z3', { s: 15, c: 's', w: 700 }) + t(40, 538, 'verification results:: 2 verified, 3 errors', { s: 14, m: 1, c: 'r' }));
    } });

  add({ s: 0, ti: 'Each has its own tool', b: '4.1',
    tech: 'The three asserts in one teal function (three_true_facts), each with a red ✗. Steps 1–3: each line grows its suffix, by (nonlinear_arith), by (bit_vector), by (compute), and its ✗ turns into a green ✓. Step 3 also prints the real results line. Step 4: three boxes, the plan: find the gap · hand over what is missing · when the solver is slow. Step 5: a dark band with the title "True but Unproved" and "Verified Rust · video 4 of 9".',
    mo: ['The same three facts, each still red.', 'by (nonlinear_arith): green.', 'by (bit_vector): green.', 'by (compute): green, all three.', 'The plan of the video.', 'Title: True but Unproved.'],
    vo: "Now add one small thing to each. {s1} The first gets by nonlinear arith. Green. {s2} The second, by bit vector. Green. {s3} The third, by compute. Green. Each fact was missing something different. {s4} So this video is about what to do when a true fact won't go through: find out what the solver is missing, hand it over, and deal with a solver that's just slow. {s5} True, but unproved.",
    why: 'Shows that each failure has a specific fix, and states the plan.',
    svg: () => {
      const X = 40, Y = 76, W = 662;
      const L = ['proof fn three_true_facts(x: int, y: int, z: int, a: u32, b: u32) {', '    assert(x * (y + z) == x * y + x * z);', '    assert(a & b == b & a);', '    assert(pow(2, 8) == 256);', '}'];
      const fix = ['    assert(x * (y + z) == x * y + x * z) by (nonlinear_arith);', '    assert(a & b == b & a) by (bit_vector);', '    assert(pow(2, 8) == 256) by (compute);'];
      const plan = [['1', 'find the gap', 'ask the solver questions'], ['2', 'hand it over', 'a specialist for each gap'], ['3', 'when it’s slow', 'measure, then show it less']];
      return hd('Each has its own tool') + rs(X, Y, L, { s: 15, gut: 'ppppp', w: W }) +
        [1, 2, 3].map(i => mk(726, LY(Y, i, 15), false) + swap(i, X, Y, W, i, fix[i - 1], 15) + mkOver(i, 726, LY(Y, i, 15), true, '', 30)).join('') +
        frag(3, t(40, 236, 'verification results:: 5 verified, 0 errors', { s: 14, m: 1, c: 'g' })) +
        frag(4, plan.map(([n, a, b], i) => box(40 + i * 312, 262, 296, 104, 'pf', { fo: 0.06 }) + t(62 + i * 312, 300, n, { s: 26, w: 800, c: 'pf' }) +
          t(92 + i * 312, 298, a, { s: 20, w: 700 }) + cap(92 + i * 312, 328, b, { s: 14 })).join('')) +
        frag(5, rect(0, 392, 1000, 150, BG, 0.95) + line(0, 392, 1000, 392, 'k') + t(500, 462, 'True but Unproved', { a: 'middle', s: 50, w: 800 }) +
          t(500, 504, 'Verified Rust · video 4 of 9', { a: 'middle', s: 17, c: 'd' }));
    } });

  /* ============ S1 · What to carry in ============ */
  add({ s: 1, ti: 'What to carry in', b: '4.2',
    tech: 'Four tiles in a 2 × 2 grid, built in turn. 1 Contracts: the contract card of lemma_fib_is_monotonic (requires i <= j, ensures fib(i) <= fib(j)) with "what callers must promise" / "what the function promises". 2 assert asks, assume tells: teal assert(P) with a small Z3 "prove this here"; orange assume(P) with a padlock "take this on trust". 3 Loops and recursion: a circular track with a checkpoint flag (the invariant) and pow(2, 8) ⇒ 2 * pow(2, 7), "one level, then stops". 4 Spec arithmetic is mathematics: int/nat never overflow; u64 in exec code must be proved to fit.',
    mo: ['What the rest relies on.', 'Contracts and lemmas.', 'assert asks; assume tells.', 'Invariants; recursion unfolds one level.', 'Spec arithmetic never overflows; exec must be proved.'],
    vo: "Here's what the rest relies on. {s1} A contract: requires, what callers must promise; ensures, what the function promises. Callers see the contract, never the body. A lemma is a proof function whose ensures is a fact you can call up. {s2} An assert asks the solver to prove something. An assume tells it to take something on trust. A finished proof has none. {s3} A loop needs an invariant: true on entry, after every lap, and at the exit. And by default a recursive definition is unfolded one level: pow of two and eight becomes two times pow of two and seven, and stops. {s4} Spec arithmetic on int and nat never overflows. A u64 in running code must be proved to fit.",
    why: 'A one-frame refresher so the video stands alone.',
    svg: () => {
      const T = (i, f, title, c, inner) => {
        const x = i % 2 ? 510 : 40, y = i < 2 ? 76 : 302;
        return frag(f, box(x, y, 450, 214, c, { fo: 0.04 }) + t(x + 18, y + 30, title, { s: 18, w: 800, c }) + inner(x, y));
      };
      return hd('What to carry in') +
        T(0, 1, 'Contracts', 'sp', (x, y) => contract(x + 18, y + 44, 'proof fn lemma_fib_is_monotonic(i: nat, j: nat)', ['i <= j'], ['fib(i) <= fib(j)'], { s: 14, w: 414 }) +
          cap(x + 190, y + 116, 'what callers must promise', { s: 13 }) + cap(x + 190, y + 162, 'what the function promises', { s: 13 }) +
          t(x + 18, y + 202, 'A caller sees the card, never the body.', { s: 14 })) +
        T(1, 2, 'assert asks, assume tells', 'pf', (x, y) =>
          t(x + 18, y + 78, 'assert(P);', { s: 17, m: 1, c: 'pf' }) + z3(x + 160, y + 52, { w: 64, h: 40, ls: 17 }) + t(x + 240, y + 78, 'prove this here', { s: 15 }) +
          t(x + 18, y + 138, 'assume(P);', { s: 17, m: 1, c: 'tr' }) + trust(x + 192, y + 132, { s: 1.4 }) + t(x + 240, y + 138, 'take this on trust', { s: 15, c: 'tr' }) +
          t(x + 18, y + 194, 'A finished proof has no assume.', { s: 15, w: 700 })) +
        T(2, 3, 'Loops and recursion', 'pf', (x, y) =>
          `<circle cx="${x + 70}" cy="${y + 98}" r="38" fill="none" stroke="${col('ex')}" stroke-width="3" stroke-dasharray="7 5"/>` +
          line(x + 70, y + 60, x + 70, y + 40, 'pf', { sw: 2.5 }) + path(`M${x + 70} ${y + 40} L${x + 88} ${y + 46} L${x + 70} ${y + 52}`, 'pf', { fill: 'pf', fo: 0.8, sw: 1.5 }) +
          t(x + 130, y + 76, 'invariant: true on entry,', { s: 15 }) + t(x + 130, y + 96, 'after every lap, and at the exit', { s: 15 }) +
          t(x + 18, y + 170, 'pow(2, 8)  ⇒  2 * pow(2, 7)', { s: 16, m: 1, c: 'sp' }) + cap(x + 18, y + 198, 'decreases; by default, unfolded one level, then it stops', { s: 13 })) +
        T(3, 4, 'Spec arithmetic is mathematics', 'sp', (x, y) =>
          mode(x + 18, y + 54, 'spec') + t(x + 100, y + 72, 'int, nat: no limits, never overflow', { s: 15 }) +
          mode(x + 18, y + 104, 'exec') + t(x + 100, y + 122, 'u64: every + and * must be proved to fit', { s: 15 }) +
          line(x + 30, y + 160, x + 340, y + 160, 'r', { dash: 1 }) + t(x + 350, y + 165, 'u64::MAX', { s: 13, m: 1, c: 'r' }) +
          rect(x + 30, y + 168, 300, 14, 'ex', 0.35, { rx: 3 }) + rect(x + 30, y + 188, 340, 14, 'ex', 0.12, { rx: 3, sw: 1, dash: 1 }));
    } });

  /* ============ S2 · Why a true fact fails ============ */
  add({ s: 2, ti: 'First suspect: the statement', b: '4.3',
    tech: 'A teal lemma: Fibonacci strictly increasing (requires i < j, ensures fib(i) < fib(j)), the ensures line marked. Step 1: terminal, the real "postcondition not satisfied" cut to its key lines. Step 2: the strip 0, 1, 1, 2, 3, 5, 8, 13 with fib(1) and fib(2) circled red: the claim is false. Step 3: all of that fades; the in_order example (a spec fn of two &&& parts) and a terminal with the real --expand-errors output: 0 <= x ✔, x <= 5 ✘.',
    mo: ['A lemma: Fibonacci strictly increases.', 'Postcondition not satisfied.', 'fib(1) == fib(2): the claim is false.', '--expand-errors shows which part failed.'],
    vo: "When a proof fails, the first suspect is the claim. {s1} This lemma says Fibonacci numbers strictly increase. Verus says the postcondition isn't satisfied. {s2} Check the claim: the first two Fibonacci numbers after zero are both one. Strictly increasing is false, and Verus is right. {s3} When a claim has parts, run Verus with expand errors. This assert calls in order, two comparisons joined together, and the expanded error checks each one: zero at most x, yes; x at most five, no.",
    why: 'Rules out the commonest cause first, and shows the flag that narrows an error down.',
    svg: () => {
      const LEM = ['proof fn lemma_fib_is_monotonic(i: nat, j: nat)', '    requires', '        i < j,', '    ensures', '        fib(i) < fib(j),', '    decreases j - i,', '{', '    if j < 2 {', '    } else if i == j {', '    } else if i == j - 1 {', '    } else {', '        lemma_fib_is_monotonic(i, (j - 1) as nat);', '    }', '}'];
      const fibs = [0, 1, 1, 2, 3, 5, 8, 13];
      const IO = ['spec fn in_order(a: int, b: int, c: int) -> bool {', '    &&& a <= b', '    &&& b <= c', '}', '', 'proof fn test(x: int)', '    requires 0 <= x <= 10,', '{', '    assert(in_order(0, x, 5));', '}'];
      return hd('First suspect: the statement') +
        fragOut(3, rs(40, 76, LEM, { s: 14, gut: 'pssssspppppppp', hl: [4], hc: 'r' }) +
          frag(1, tty(520, 76, 440, 140, ['error: postcondition not satisfied', '    fib(i) < fib(j),', [['    ^^^^^^^^^^^^^^^ failed this postcondition', 'r']], '…', [['verification results:: 2 verified, 1 errors', 'r']]], { s: 13 })) +
          frag(2, fibs.map((v, i) => box(530 + i * 52, 262, 46, 40, 'sp', { fo: 0.1, l: String(v), lm: 1, ls: 17, lc: 'i' }) + t(553 + i * 52, 322, 'fib(' + i + ')', { a: 'middle', s: 12, c: 'd', m: 1 })).join('') +
            ell(605, 282, 56, 30, 'r', 0.06, { sw: 2.5 }) + t(530, 366, 'fib(1) == fib(2)', { s: 18, m: 1, c: 'r', w: 700 }) +
            t(530, 396, '“strictly increasing” is false.', { s: 17 }) + t(530, 424, 'Verus is right.', { s: 17, c: 'g', w: 700 }))) +
        frag(3, rs(40, 80, IO, { s: 14, gut: 'ssss pppp' }) +
          tty(530, 76, 430, 262, ['$ verus --expand-errors test.rs', [['error: assertion failed', 'r']], '    assert(in_order(0, x, 5));', '           ^^^^^^^^^^^^^^^^^', 'note: diagnostics via expansion', '    &&& b <= c', '        ^^^^^^', 'in_order(0, x, 5)', [['|   0 <= x ', 'p'], ['✔', 'g']], [['|   x <= 5 ', 'p'], ['✘', 'r']], '+---'], { s: 13 }) +
          t(40, 400, 'A claim with parts?', { s: 20, w: 700 }) + t(40, 430, '--expand-errors tells you which part failed.', { s: 18, c: 'pf', w: 600 }));
    } });

  add({ s: 2, ti: 'The map of this video', b: '4.3',
    tech: 'The Z3 box in the centre, "a true fact fails" above it. Seven tiles appear around it, each with a small icon: wrong statement (struck-out claim), quantifiers (gold ∀ stamp), hidden definitions (frosted glass), induction (dominoes), equal collections (a zipper), arithmetic the default mode leaves out (x * y, &, pow), too slow (amber ? and a gauge). Step 6: caption "No solver can decide every formula. Z3 is good, not complete." The seven tiles return as a strip along the bottom of later frames, the current cause lit.',
    mo: ['When a true fact fails…', 'the statement may be wrong;', 'quantifiers; hidden definitions;', 'induction; equal collections;', 'arithmetic the default mode leaves out;', 'or it is simply too slow.', 'Z3 is good, not complete.'],
    vo: "When a fact won't go through, there's a short list of usual causes. {s1} The statement might be wrong. {s2} A quantifier is only used when its trigger matches. A definition may be hidden from the solver. {s3} Loops and recursive proofs need an induction the solver won't invent. Collections built two ways aren't known to be equal until you ask. {s4} Some arithmetic is left out on purpose. {s5} And some proofs simply run out of budget. {s6} No solver can decide every formula; Z3 is good, not complete. But usually it's just missing one fact you can hand it.",
    why: 'The map of causes that organises the rest of the video.',
    svg: () => {
      const TL = (x, y, f, title, sub, icon) => frag(f, box(x, y, 256, 66, 'k', { fo: 0.05, rx: 10 }) + icon(x + 34, y + 33) + t(x + 68, y + 29, title, { s: 16, w: 700 }) + cap(x + 68, y + 50, sub, { s: 13 }));
      const icons = {
        W: (x, y) => t(x, y + 6, 'a<b', { a: 'middle', s: 15, m: 1 }) + line(x - 18, y + 2, x + 18, y - 2, 'r', { sw: 2.5 }),
        Q: (x, y) => `<circle cx="${x}" cy="${y}" r="17" fill="${col('a')}" fill-opacity=".2" stroke="${col('a')}" stroke-width="2"/>` + t(x, y + 7, '∀', { a: 'middle', s: 20, c: 'a', w: 800 }),
        H: (x, y) => t(x, y + 5, 'f(x)', { a: 'middle', s: 13, m: 1, c: 'sp' }) + rect(x - 20, y - 16, 40, 32, 'p', 0.35, { rx: 4, sw: 1.5, dash: 1 }),
        I: (x, y) => [0, 1, 2].map(i => `<rect x="${x - 20 + i * 13}" y="${y - 14}" width="8" height="26" rx="2" fill="${col('pf')}" fill-opacity=".5" transform="rotate(${i * 18} ${x - 16 + i * 13} ${y + 12})"/>`).join(''),
        E: (x, y) => zip(x - 20, x + 20, y, 'sp', 8),
        A: (x, y) => t(x, y + 5, 'x*y', { a: 'middle', s: 14, m: 1, c: 'a', w: 700 }),
        S: (x, y) => path(`M${x - 16} ${y + 8} A16 16 0 0 1 ${x + 16} ${y + 8}`, 's', { sw: 2.5 }) + line(x, y + 8, x + 10, y - 4, 'a', { sw: 2.5 }),
      };
      return hd('The map of this video') +
        z3(440, 238, { w: 120, h: 80 }) + t(500, 222, 'a true fact fails', { a: 'middle', s: 16, c: 'a', w: 700 }) +
        TL(40, 88, 1, 'wrong statement', 'check the claim first', icons.W) +
        TL(40, 196, 2, 'quantifiers', 'used only through triggers', icons.Q) +
        TL(40, 304, 2, 'hidden definitions', 'opaque or closed bodies', icons.H) +
        TL(704, 88, 3, 'induction', 'loops and recursive proofs', icons.I) +
        TL(704, 196, 3, 'equal collections', 'built two ways, never compared', icons.E) +
        TL(704, 304, 4, 'arithmetic left out', 'x * y,  &,  pow(2, 8)', icons.A) +
        TL(372, 372, 5, 'too slow', 'the budget runs out', icons.S) +
        [[296, 121, 440, 258], [296, 229, 440, 270], [296, 337, 440, 300], [704, 121, 560, 258], [704, 229, 560, 270], [704, 337, 560, 300]].map(([a, b, c2, d2], i) =>
          frag([1, 2, 2, 3, 3, 4][i], line(a, b, c2, d2, 'k', { sw: 1.5 }))).join('') + frag(5, line(500, 318, 500, 372, 'k', { sw: 1.5 })) +
        frag(6, t(500, 482, 'No solver can decide every formula. Z3 is good, not complete.', { a: 'middle', s: 20, w: 700 }) +
          t(500, 512, 'Most of the time it’s missing one fact you can hand it.', { a: 'middle', s: 16, c: 'pf' }));
    } });

  /* ============ S3 · Asking questions with assert and assume ============ */
  add({ s: 3, ti: 'A true lemma, rejected', b: '4.4',
    tech: 'Right: two set clouds s1 (lilac) and s2 (blue), overlap shaded gold, "the overlap can’t be bigger than s1". Left: the teal lemma_len_intersect, ensures marked. Step 1: the induction as a chain of shrinking sets {a, b, c} → {b, c} → {c} → { }, "remove a = s1.choose(), recurse". Step 2: full-width terminal: the real "postcondition not satisfied", caret under the ensures.',
    mo: ['The overlap can’t be bigger than s1.', 'Induction: remove one element, recurse.', 'Postcondition not satisfied.'],
    vo: "Here's a fact about sets. The overlap of s1 and s2, their intersection, can't have more elements than s1. {s1} The proof is an induction on the size of s1: if s1 is empty, there's nothing to do; otherwise choose an element a, remove it, and call the lemma on the smaller set. {s2} True, and Verus says no: postcondition not satisfied. So what's it missing? Find out the way you'd debug anything: ask questions.",
    why: 'Sets up the worked session: a true lemma with a hidden gap.',
    svg: () => {
      const L = [...LLI_SIG, '    if s1.is_empty() {', '    } else {', '        let a = s1.choose();', '        lemma_len_intersect(s1.remove(a), s2);', '    }', '}'];
      const chain = ['{a, b, c}', '{b, c}', '{c}', '{ }'];
      let cx = 600;
      return hd('A true lemma, rejected') + rs(40, 76, L, { s: 14, gut: 'psssppppppp', hl: [2], hc: 'sp' }) +
        ell(700, 168, 92, 66, 'sp', 0.1) + ell(830, 168, 92, 66, 'ex', 0.1) +
        `<path d="M765 121 A92 66 0 0 1 765 215 A92 66 0 0 1 765 121 Z" fill="${col('a')}" fill-opacity=".35"/>` +
        t(650, 172, 's1', { s: 20, m: 1, c: 'sp', w: 700 }) + t(860, 172, 's2', { s: 20, m: 1, c: 'ex', w: 700 }) +
        t(765, 262, 's1.intersect(s2)', { a: 'middle', s: 14, m: 1, c: 'a' }) + cap(765, 284, 'the overlap can’t be bigger than s1', { a: 'middle', s: 14 }) +
        frag(1, chain.map((c, i) => { const w = pill.width(c, 13, 1); const s = pill(cx, 312, c, 'sp', { m: 1, s: 13 }) + (i < 3 ? arr(cx + w + 4, 327, cx + w + 26, 327, 'd', { h: 8 }) : ''); cx += w + 30; return s; }).join('') +
          cap(600, 368, 'remove a = s1.choose(), then recurse', { s: 14 })) +
        frag(2, tty(40, 398, 920, 120, [[['error: postcondition not satisfied', 'r']], '        s1.intersect(s2).len() <= s1.len(),', [['        ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ failed this postcondition', 'r']], [['verification results:: 1 verified, 1 errors', 'r']]], { s: 14 })) +
        mapStrip('E');
    } });

  add({ s: 3, ti: 'Is that the only problem?', b: '4.4',
    tech: 'The lemma with an orange assume of the postcondition typed in at the end. Step 1: green "2 verified, 0 errors", "assume asks: what if?". Step 2: the card changes: the assume moves into both branches, still green. Step 3: the empty branch’s copy turns into a teal assert: red "assertion failed" beside it. Bottom: "assume = a question to the solver, not an answer."',
    mo: ['assume the postcondition at the end.', 'Green: that is the only gap.', 'Copy it into each branch: green.', 'Turn one into an assert: the empty branch fails.'],
    vo: "First question: is the postcondition the only problem? Assume it, at the very end. {s1} Now it verifies. assume asks: if this one fact held, would everything else go through? Yes. So that's the only gap. {s2} Copy the assume into each branch. Still green. {s3} Turn one copy into an assert, so it must be proved. The empty branch fails: that's where to dig. An assume is a question, not an answer you leave in the code.",
    why: 'assume as a question: it locates the gap without proving anything.',
    svg: () => {
      const W = 528;
      const A = [...LLI_SIG, '    if s1.is_empty() {', '    } else {', '        let a = s1.choose();', '        lemma_len_intersect(s1.remove(a), s2);', '    }', 'tr|    assume(s1.intersect(s2).len() <= s1.len());', '}'];
      const B = [...LLI_SIG, '    if s1.is_empty() {', 'tr|        assume(s1.intersect(s2).len() <= s1.len());', '    } else {', '        let a = s1.choose();', '        lemma_len_intersect(s1.remove(a), s2);', 'tr|        assume(s1.intersect(s2).len() <= s1.len());', '    }', '}'];
      return hd('Is that the only problem?') +
        fragOut(2, rs(40, 76, A, { s: 14, w: W, gut: 'psssppppppp' })) +
        frag(2, rs(40, 76, B, { s: 14, w: W, gut: 'psssppppppppp' })) +
        swap(3, 40, 76, W, 6, '        assert(s1.intersect(s2).len() <= s1.len());') +
        frag(1, mk(604, 100, true, '2 verified, 0 errors', { m: 1, s: 14 }) + t(590, 140, 'assume asks: what if?', { s: 18, w: 700, c: 'tr' }) +
          cap(590, 164, 'if this held, would the rest go through?', { s: 14 })) +
        frag(2, mk(604, 210, true, 'one in each branch: still green', { s: 14 })) +
        frag(3, mk(604, 250, false, 'the empty branch fails:', { s: 14 }) + t(590, 276, 'error: assertion failed', { s: 14, m: 1, c: 'r' }) + arr(586, LY(76, 6), 520, LY(76, 6), 'r', { h: 9 }) +
          box(40, 400, 920, 60, 'tr', { fo: 0.08 }) + t(500, 437, 'assume = a question to the solver, not an answer.', { a: 'middle', s: 20, w: 700, c: 'tr' })) +
        mapStrip('E');
    } });

  add({ s: 3, ti: 'Walking the assume upward', b: '4.4',
    tech: 'The empty branch as a card, the goal at the bottom marked red. Step 1: assert(s1.len() == 0) ✓ "known". Step 2: an orange assume(… .len() == 0) above the goal; goal ✓. Step 3: it becomes an assert, and a new orange rung appears above it: assume(s1.intersect(s2) == Set::<A>::empty()); green. Step 4: the top rung becomes assert(… =~= Set::<A>::empty()); a zipper runs between the empty s1 and the overlap; caption on =~=.',
    mo: ['The goal, in the empty branch.', 'Known: s1.len() == 0.', 'assume the overlap’s length is 0: the goal follows.', 'assume the overlap is empty: green.', 'Prove it with =~=: element by element.'],
    vo: "Walk the assume up the empty branch. The goal is at the bottom. {s1} What's known? The length of s1 is zero: yes. {s2} The goal would follow if the overlap's length were zero too. Assume that: the goal goes through. {s3} Make it an assert and ask again: what would make it true? The overlap being empty. Assume that: green. Each step trades the goal for something simpler that implies it. {s4} Now the gap is plain, and tilde-equals proves it, by comparing the two sets element by element. The solver won't compare differently built collections unless you ask.",
    why: 'The method: replace the goal by something simpler that would imply it, until the gap is obvious.',
    svg: () => {
      const X = 40, Y = 84, W = 520, S = 15;
      const L = ['if s1.is_empty() {', '+1    assert(s1.len() == 0);', '', '', '    assert(s1.intersect(s2).len() <= s1.len());', '} else { … }'];
      const M = 590;
      return hd('Walking the assume upward', 'the empty branch') + rs(X, Y, L, { s: S, w: W, gut: 'pppppp', hl: [4], hc: 'a' }) +
        t(M, LY(Y, 4, S) + 5, '← the goal', { s: 15, c: 'r', w: 700 }) +
        frag(1, mk(M + 10, LY(Y, 1, S), true, 'known', { s: 15 })) +
        frag(2, `<text x="${X + 16}" y="${BL(Y, 3, S)}" font-size="${S}" class="mono" xml:space="preserve" fill="${col('tr')}">    assume(s1.intersect(s2).len() == 0);</text>` +
          rect(M - 4, LY(Y, 4, S) - 14, 200, 28, BG, 1) + mk(M + 10, LY(Y, 4, S), true, 'the goal follows', { s: 15 })) +
        swap(3, X, Y, W, 3, '    assert(s1.intersect(s2).len() == 0);', S) +
        frag(3, `<text x="${X + 16}" y="${BL(Y, 2, S)}" font-size="${S}" class="mono" xml:space="preserve" fill="${col('tr')}">    assume(s1.intersect(s2) == Set::&lt;A&gt;::empty());</text>` +
          mk(M + 10, LY(Y, 3, S), true, 'follows from the rung above', { s: 15 })) +
        swap(4, X, Y, W, 2, '    assert(s1.intersect(s2) =~= Set::<A>::empty());', S) +
        frag(4, mk(M + 10, LY(Y, 2, S), true, 'proved: 2 verified, 0 errors', { s: 15 }) +
          ell(180, 330, 70, 44, 'sp', 0.05, { dash: 1 }) + t(180, 336, 's1 = { }', { a: 'middle', s: 15, m: 1, c: 'sp' }) +
          ell(420, 330, 70, 44, 'a', 0.1, { dash: 1 }) + t(420, 336, 'overlap', { a: 'middle', s: 15, c: 'a' }) + zip(254, 346, 330, 'g', 10) +
          t(600, 320, 'nothing in s1, so nothing', { s: 16 }) + t(600, 344, 'in the overlap', { s: 16 }) +
          box(40, 410, 920, 76, 'sp', { fo: 0.07 }) + t(60, 442, '=~=  compares two collections element by element.', { s: 18, w: 700, c: 'sp' }) +
          t(60, 470, 'The solver won’t compare two differently built collections unless you ask.', { s: 16 })) +
        mapStrip('E');
    } });

  add({ s: 3, ti: 'What I know, what I want', b: '4.4',
    tech: 'The other branch. Two mono lines aligned with gaps: what the recursive call gives (we know) over the goal (we want). Step 1: assert(s1.remove(a).len() == s1.len() - 1) ✓, "the right-hand sides match". Step 2: the two real asserts from the session, differing only in the order of remove and intersect: one ✓, one ✗ assertion failed. Step 3: two paths from s1 to the same set: remove a then ∩ s2, and ∩ s2 then remove a; "same set, built two ways".',
    mo: ['We know vs we want, lined up.', 'The sizes on the right: s1.len() - 1.', 'Same expression, two orders: one green, one red.', 'Same set, built two ways.'],
    vo: "The other branch. Write what the recursive call gives right above what you want, lined up. We know the overlap of s1 without a is no bigger than s1 without a. We want the same for s1 itself. {s1} The right-hand sides are easy: removing a takes one away. {s2} What's left is the overlap. Intersect, then remove a: the solver can bound that. Remove a, then intersect: it can't. {s3} Same set, built in two orders. The solver knows one size, not that the two are equal.",
    why: 'Lining up "know" and "want" exposes the second gap: two orders, one set.',
    svg: () => {
      const KW = ['s1.remove(a).intersect(s2).len() <= s1.remove(a).len()   // we know this', 's1          .intersect(s2).len() <= s1          .len()   // we want this'];
      const T2 = ['assert(s1.intersect(s2).len() <= s1.intersect(s2).remove(a).len() + 1);', 'assert(s1.intersect(s2).len() <= s1.remove(a).intersect(s2).len() + 1);'];
      const nd = (x, y, s, c = 'sp') => pill(x, y, s, c, { m: 1, s: 13 });
      return hd('What I know, what I want', 'the other branch') + rs(40, 76, KW, { s: 15, w: 760 }) +
        frag(1, rs(40, 160, ['assert(s1.remove(a).len() == s1.len() - 1);'], { s: 14 }) + mk(478, LY(160, 0), true, 'the right-hand sides match', { s: 14 })) +
        frag(2, rs(40, 218, T2, { s: 14 }) + mk(718, LY(218, 0), true) + mk(718, LY(218, 1), false, 'assertion failed', { m: 1, s: 13 }) +
          cap(40, 296, 'intersect, then remove a: known · remove a, then intersect: not known', { s: 14 })) +
        frag(3, nd(40, 384, 's1') + arr(84, 392, 190, 344, 'd') + arr(84, 408, 190, 452, 'd') +
          nd(196, 328, 's1.remove(a)') + t(120, 352, 'remove a', { s: 13, c: 'd', a: 'end' }) +
          nd(196, 440, 's1.intersect(s2)') + t(120, 450, '∩ s2', { s: 13, c: 'd', a: 'end' }) +
          arr(330, 343, 520, 380, 'd') + t(420, 344, '∩ s2', { s: 13, c: 'd' }) + arr(352, 455, 520, 410, 'd') + t(430, 452, 'remove a', { s: 13, c: 'd' }) +
          ell(600, 396, 72, 40, 'a', 0.15) + t(600, 401, 'one set', { a: 'middle', s: 15, c: 'a', w: 700 }) +
          t(700, 386, 'Same set, built two ways.', { s: 17, w: 700 }) + t(700, 412, 'The solver knows one size,', { s: 15, c: 'd' }) + t(700, 432, 'not that the two are equal.', { s: 15, c: 'd' })) +
        mapStrip('E');
    } });

  add({ s: 3, ti: 'Finished, then cleaned', b: '4.4',
    tech: 'The other branch with all its scaffolding asserts. Step 1: the =~= line goes in (gold highlight): green "2 verified, 0 errors". Step 2: a grey strip: a finished proof has no assume; verus --no-cheating rejects any that are left (its real message). Step 3: all of that fades; the cleaned-up lemma: two assert … by blocks, each with a comment. Notes beside it.',
    mo: ['The scaffolding, one fact short.', 'Add the =~= line: green.', 'No assume left: --no-cheating checks that.', 'Clean up: two assert-by blocks.'],
    vo: "That's the missing fact. {s1} Put the tilde-equals line in, and the whole lemma verifies, with every assume gone. {s2} A finished proof has no assume, and Verus with no-cheating rejects any that remain. {s3} Then clean up. Keep enough asserts to explain the proof, wrap each helper fact in an assert-by block, say why in a comment, and delete the rest. It still verifies.",
    why: 'Closes the session: the gap filled, the assumes gone, the proof made readable.',
    svg: () => {
      const SC = ['} else {', '    let a = s1.choose();', '    lemma_len_intersect(s1.remove(a), s2);', '    assert(s1.remove(a).intersect(s2).len() + 1 <= s1.len());', '    assert(s1.intersect(s2).len() <= s1.intersect(s2).remove(a).len() + 1);', '+1    assert(s1.intersect(s2).remove(a) =~= s1.remove(a).intersect(s2));', '    assert(s1.intersect(s2).len() <= s1.remove(a).intersect(s2).len() + 1);', '    assert(s1.intersect(s2).len() <= s1.len());', '}'];
      const CL = [...LLI_SIG, '    if s1.is_empty() {', '        // s1 is empty, so the overlap is s1 itself', '        assert(s1.intersect(s2).len() == 0) by {', '            assert(s1.intersect(s2) =~= s1);', '        }', '    } else {', '        let a = s1.choose();', '        lemma_len_intersect(s1.remove(a), s2);', '        // remove-then-intersect is intersect-then-remove', '        assert(s1.intersect(s2).remove(a).len() <= s1.remove(a).len()) by {', '            assert(s1.intersect(s2).remove(a) =~= s1.remove(a).intersect(s2));', '        }', '    }', '}'];
      return hd('Finished, then cleaned') +
        fragOut(3, rs(40, 76, SC, { s: 14, gut: 'ppppppppp' }) + frag(1, hlb(40, 76, SC, 5, 'a') + mk(64, 300, true, 'verification results:: 2 verified, 0 errors', { m: 1, s: 14 })) +
          frag(2, box(40, 336, 920, 132, 's', { fo: 0.06 }) + t(60, 368, 'A finished proof has no assume.', { s: 19, w: 700 }) +
            tty(60, 384, 620, 74, ['$ verus --no-cheating lemma.rs', [['error: `assume`/`admit` not allowed with `--no-cheating`', 'r']]], { s: 13 }) +
            cap(700, 414, 'rejects any assume', { s: 15 }) + cap(700, 436, 'that is left behind', { s: 15 }))) +
        frag(3, rs(40, 72, CL, { s: 14, gut: 'psssppppppppppppppp', hl: [7, 8, 9, 14, 15, 16], hc: 'pf' }) +
          t(760, 120, 'Keep enough to', { s: 17, w: 700 }) + t(760, 144, 'explain the proof.', { s: 17, w: 700 }) +
          cap(760, 186, 'two assert … by blocks', { s: 14 }) + cap(760, 208, 'a comment says why', { s: 14 }) + cap(760, 230, 'the rest deleted', { s: 14 }) +
          mk(772, 280, true, '2 verified', { s: 14 }) + t(788, 302, '0 errors', { s: 14, c: 'g', w: 600 })) +
        mapStrip('E');
    } });

  /* ============ S4 · Equal elements, equal values ============ */
  add({ s: 4, ti: 'Equal elements, equal values', b: '4.5',
    tech: 'A struct Foo with a Seq field and a Set field; f1 built in one go, f2 with push and insert; drawn right as two boxes with a row and a cloud each. Step 1: assert(f1 == f2) ✗. Step 2: =~= on each field (zippers), then == ✓. Step 3: #[verifier::ext_equal] on the struct; one assert(f1 =~= f2) ✓. Step 4: a sequence of sets: =~= ✗ (outer level only), =~~= ✓ (all the way down). Step 5: caption: inside assert, ensures and invariant, == on collections already means =~=.',
    mo: ['Two Foos, same contents, built two ways.', 'assert(f1 == f2): fails.', 'Zip each field, then ==: green.', '#[verifier::ext_equal]: one =~= for all fields.', 'Nested: =~= stops at the top; =~~= goes down.', '== on collections already means =~= in specs.'],
    vo: "Your own types work the same way. This struct holds a sequence and a set; f1 and f2 have the same contents, built differently. {s1} Assert they're equal: it fails. {s2} Compare each field with tilde-equals, and then plain equality goes through. {s3} Or mark the struct ext equal, and one tilde-equals covers every field. {s4} Tilde-equals looks only one level down. For a sequence of sets, use the deep version, tilde-tilde-equals. {s5} And inside assert, ensures and invariant, double-equals on collections already means tilde-equals.",
    why: 'Extensional equality for user types and nested collections.',
    svg: () => {
      const FOO = ['struct Foo { a: Seq<int>, b: Set<int> }', 'let f1 = Foo { a: seq![1, 2, 3], b: set!{4, 5, 6} };', 'let f2 = Foo { a: seq![1, 2].push(3), b: set!{5, 6}.insert(4) };', 'assert(f1 == f2);'];
      const fbox = (x, nm, sq, st) => box(x, 76, 150, 110, 'sp', { fo: 0.05 }) + t(x + 10, 96, nm, { s: 15, m: 1, w: 700 }) +
        sq.map((v, i) => box(x + 12 + i * 32, 106, 28, 26, 'sp', { fo: 0.12, rx: 4, l: String(v), lm: 1, ls: 13, lc: 'i' })).join('') +
        ell(x + 75, 162, 52, 17, 'ex', 0.1) + t(x + 75, 167, st, { a: 'middle', s: 13, m: 1 });
      return hd('Equal elements, equal values') + rs(40, 76, FOO, { s: 14, gut: 'eppp' }) +
        fbox(630, 'f1', [1, 2, 3], '{4, 5, 6}') + fbox(810, 'f2', [1, 2, 3], '{5, 6, 4}') +
        frag(1, mk(212, LY(76, 3), false, 'assertion failed', { m: 1, s: 13 })) +
        frag(2, rs(40, 206, ['assert(f1.a =~= f2.a);', 'assert(f1.b =~= f2.b);', 'assert(f1 == f2);'], { s: 14 }) + mk(278, LY(206, 2), true) +
          zip(780, 810, 119, 'g', 5) + zip(780, 810, 162, 'g', 5) + cap(795, 206, 'zipped field by field', { a: 'middle', s: 13, c: 'g' })) +
        frag(3, rs(330, 206, ['#[verifier::ext_equal]', 'struct Foo { a: Seq<int>, b: Set<int> }', 'assert(f1 =~= f2);'], { s: 14 }) + mk(712, LY(206, 2), true, 'every field at once', { s: 14 })) +
        frag(4, rs(40, 316, ['let s2 = s1.update(0, s1[0].insert(1));', 'let s3 = s1.update(0, s1[0].insert(2).insert(3));', 'assert(s2 =~= s3);', 'assert(s2 =~~= s3);'], { s: 14 }) +
          mk(230, LY(316, 2), false, 'outer level only', { s: 14 }) + mk(240, LY(316, 3), true, 'all the way down', { s: 14 }) +
          t(560, 344, 's1: Seq<Set<int>>', { s: 14, m: 1, c: 'sp' }) + box(560, 356, 160, 50, 'sp', { fo: 0.05, rx: 6 }) + ell(640, 381, 60, 16, 'ex', 0.1) + t(640, 386, '{1, 2, 3}', { a: 'middle', s: 13, m: 1 }) +
          cap(740, 378, 'a set inside', { s: 14 }) + cap(740, 398, 'each element', { s: 14 })) +
        frag(5, box(40, 444, 920, 52, 'sp', { fo: 0.07 }) + t(500, 476, 'Inside assert, ensures and invariant, == on collections already means =~=.', { a: 'middle', s: 17, w: 600 })) +
        mapStrip('E');
    } });

  /* ============ S5 · Devising loop invariants ============ */
  const FIB = ['spec fn fib(n: nat) -> nat', '    decreases n,', '{', '    if n == 0 { 0 } else if n == 1 { 1 }', '    else { fib((n - 2) as nat) + fib((n - 1) as nat) }', '}'];
  const FIBS = [0, 1, 1, 2, 3, 5, 8, 13];
  const strip = (x, y, f = 0, o = {}) => FIBS.map((v, i) => box(x + i * 52, y, 46, 38, 'sp', { fo: 0.1, l: String(v), lm: 1, ls: 16, lc: 'i' }) +
    (o.lab !== false ? t(x + 23 + i * 52, y + 56, 'fib(' + i + ')', { a: 'middle', s: 12, c: 'd', m: 1 }) : '')).join('') + t(x + 8 * 52 + 4, y + 25, '…', { s: 18, c: 'd' });

  add({ s: 5, ti: 'A loop with no invariant', b: '4.6',
    tech: 'Right: the lilac spec fn fib and the strip 0, 1, 1, 2, 3, 5, 8, 13 …. Step 1: left, the blue fib_impl (requires fib(n) <= u64::MAX, ensures result == fib(n); a while loop with prev, cur, decreases n - i); two cursors prev and cur over the strip. Step 2: the ensures line and cur + prev marked red; terminal with the two real errors. Step 3: caption: after the loop, Verus knows only that the condition is false.',
    mo: ['fib, as a spec.', 'fib_impl: a loop with prev and cur.', 'Two errors: postcondition, overflow.', 'No invariant: the loop is a black box.'],
    vo: "Now a loop. Here's Fibonacci as a spec: zero, one, then each number is the sum of the two before. {s1} And a Rust loop that computes it, with prev and cur walking along. Its contract: if fib of n fits in a u64, return it. {s2} Two errors: the postcondition, and cur plus prev might overflow. {s3} With no invariant, a loop is a black box. Afterwards, Verus knows only that the condition is false.",
    why: 'The recurring Fibonacci example, and the two errors that drive the next frames.',
    svg: () => {
      const IMPL = ['fn fib_impl(n: u64) -> (result: u64)', '    requires fib(n as nat) <= u64::MAX,', '    ensures result == fib(n as nat),', '{', '    if n == 0 { return 0; }', '    let mut prev: u64 = 0;', '    let mut cur: u64 = 1;', '    let mut i: u64 = 1;', '    while i < n', '        decreases n - i,', '    {', '        i = i + 1;', '        let new_cur = cur + prev;', '        prev = cur;', '        cur = new_cur;', '    }', '    cur', '}'];
      return hd('A loop with no invariant') + rs(440, 76, FIB, { s: 14, gut: 'ssssss' }) + strip(450, 246) +
        frag(1, rs(40, 76, IMPL, { s: 14, gut: 'esseeeeeesseeeeeee' }) +
          t(580, 236, 'prev', { a: 'middle', s: 13, m: 1, c: 'ex' }) + arr(580, 240, 580, 250, 'ex', { h: 7 }) +
          t(632, 236, 'cur', { a: 'middle', s: 13, m: 1, c: 'ex' }) + arr(632, 240, 632, 250, 'ex', { h: 7 })) +
        frag(2, hlb(40, 76, IMPL, 2, 'r') + hlb(40, 76, IMPL, 12, 'r') +
          tty(440, 330, 520, 134, [[['error: postcondition not satisfied', 'r']], [['error: possible arithmetic underflow/overflow', 'r']], '        let new_cur = cur + prev;', '                      ^^^^^^^^^^', [['verification results:: 2 verified, 2 errors', 'r']]], { s: 13 })) +
        frag(3, t(440, 494, 'No invariant: after the loop, Verus knows only that i < n is false.', { s: 16, w: 600 })) +
        mapStrip('I');
    } });

  add({ s: 5, ti: 'One fact at a time', b: '4.6',
    tech: 'The loop, its invariant built row by row (rows appear out of order, in the order they were added). Right, a board of three checks: the postcondition, cur == fib(i) surviving a lap, cur + prev fitting. Step 1: cur == fib(i as nat): all three ✗; note "knows i >= n, not i == n". Step 2: 0 < i <= n: postcondition ✓. Step 3: fib(n as nat) <= u64::MAX and prev == fib((i - 1) as nat): the invariant ✓; only the overflow left. Step 4: bars of fib growing under a dashed ceiling u64::MAX: fib(n) just under it, fib(i) far left with a "?".',
    mo: ['The loop, no invariant yet.', 'cur == fib(i): still red.', '0 < i <= n: the postcondition holds.', 'prev and the repeated requires: only the overflow left.', 'fib(n) fits; nothing says fib(i) does.'],
    vo: "So add to the invariant one fact at a time. {s1} cur equals fib of i: still red. At the exit Verus knows i is at least n, not equal to n, and it can't keep the invariant over a lap without knowing prev. {s2} Add: i is above zero and at most n. The postcondition holds. {s3} Add prev equals fib of i minus one, and repeat that fib of n fits: a loop doesn't see the function's requires. Now only the overflow is left. {s4} And it's a real gap. We know the last number fits under the ceiling. Nothing says the ones before it do. That's a fact about fib, not about the loop.",
    why: 'Building an invariant incrementally, and finding the fact that no invariant can supply.',
    svg: () => {
      const X = 40, Y = 80, S = 15;
      const L = ['while i < n', '+1    invariant', '+2        0 < i <= n,', '+3        fib(n as nat) <= u64::MAX,', '+1        cur == fib(i as nat),', '+3        prev == fib((i - 1) as nat),', '    decreases n - i,', '{', '    i = i + 1;', '    let new_cur = cur + prev;', '    prev = cur;', '    cur = new_cur;', '}'];
      const R = ['result == fib(n)', 'cur == fib(i), after a lap', 'cur + prev fits a u64'];
      const by = i => 116 + i * 40, MX = 474;
      const bars = [2, 3, 5, 8, 13, 21, 34, 55, 89, 144].map((v, i) => rect(480 + i * 46, 470 - v * 1.25, 34, v * 1.25, i === 9 ? 'a' : i === 3 ? 'ex' : 'sp', i === 9 || i === 3 ? 0.55 : 0.2, { rx: 3 })).join('');
      return hd('One fact at a time') + rs(X, Y, L, { s: S, gut: 'esssssseeeeee' }) +
        t(MX, 94, 'what Verus can show', { s: 14, c: 'd' }) +
        R.map((r, i) => t(MX + 30, by(i) + 5, r, { s: 15, m: 1 })).join('') +
        frag(1, R.map((r, i) => mk(MX + 8, by(i), false)).join('') + fragOut(2, cap(MX + 30, 236, 'at the exit: knows i >= n, not i == n', { s: 14 }))) +
        mkOver(2, MX + 8, by(0), true, '', 24) + mkOver(3, MX + 8, by(1), true, '', 24) +
        frag(3, t(MX + 30, 236, 'loops don’t see the function’s requires:', { s: 14, c: 'd' }) + t(MX + 30, 256, 'repeat fib(n) <= u64::MAX', { s: 14, c: 'd', m: 1 })) +
        frag(4, bars + line(476, 290, 950, 290, 'r', { dash: 1 }) + t(950, 284, 'u64::MAX', { s: 13, m: 1, c: 'r', a: 'end' }) +
          t(886, 312, 'fib(n)', { a: 'end', s: 13, m: 1, c: 'a' }) + t(635, 430, 'fib(i)', { a: 'middle', s: 13, m: 1, c: 'ex' }) + t(635, 410, '?', { a: 'middle', s: 22, c: 'a', w: 800 }) +
          t(40, 412, 'We know the last one fits.', { s: 17, w: 700 }) + t(40, 438, 'Nothing says the ones before it do.', { s: 17 }) +
          t(40, 470, 'A fact about fib, not about the loop.', { s: 17, c: 'pf', w: 700 })) +
        mapStrip('I');
    } });

  add({ s: 5, ti: 'Your turn: an empty lemma', b: '4.6',
    tech: 'Left: the teal lemma_fib_is_monotonic (requires i <= j, ensures fib(i) <= fib(j)) with an empty body { }. Right: the loop of fib_impl with the proof block calling the lemma, glowing gold. Step 1: pause ring and the question "The lemma has no proof yet. Run Verus: which function turns red?". Step 2: the lemma card turns red, terminal with the real "postcondition not satisfied … 4 verified, 1 errors"; fib_impl ✓; green line on stating lemmas first. ' + PAUSE,
    mo: ['State the lemma; call it in the loop.', 'Which function turns red?', 'Only the lemma. fib_impl verifies.'],
    vo: "So state the fact as a lemma: if i is at most j, fib of i is at most fib of j. Give it an empty body, and call it in the loop, for i and n. {s1} The lemma has no proof. Run Verus: which function turns red? <gap 4> {s2} Only the lemma. The loop function is green, because callers see only the contract. So you can state the lemma you wish you had, check it's enough, and prove it afterwards.",
    why: 'Pause beat 1: a lemma’s callers depend only on its contract.',
    svg: () => {
      const LEM = ['proof fn lemma_fib_is_monotonic(i: nat, j: nat)', '    requires', '        i <= j,', '    ensures', '        fib(i) <= fib(j),', '{', '}'];
      const LOOP = ['while i < n', '    invariant … ,', '    decreases n - i,', '{', '    i = i + 1;', '    proof {', '        lemma_fib_is_monotonic(i as nat, n as nat);', '    }', '    let new_cur = cur + prev;', '    prev = cur;', '    cur = new_cur;', '}'];
      return hd('Your turn: an empty lemma') +
        rs(40, 84, LEM, { s: 14, gut: 'psssspp', title: 'the lemma, body empty' }) +
        rs(490, 84, LOOP, { s: 14, gut: 'esseepppeeee', hl: [5, 6, 7], hc: 'a', title: 'inside fib_impl' }) +
        pause(1, 'The lemma has no proof yet. Run Verus: which function turns red?', 500, 420, { s: 20 }) +
        frag(2, rect(40, 84, 427, 165, 'r', 0, { rx: 10, sw: 3 }) +
          tty(40, 262, 427, 116, [[['error: postcondition not satisfied', 'r']], '        fib(i) <= fib(j),', [['        ^^^^^^^^^^^^^^^^ failed this postcondition', 'r']], [['verification results:: 4 verified, 1 errors', 'r']]], { s: 13 }) +
          mk(510, 372, true, 'fib_impl verifies', { s: 16 }) +
          t(500, 466, 'Callers see only the contract: state the lemma you wish you had,', { a: 'middle', s: 17, c: 'g' }) +
          t(500, 492, 'check that it’s enough, and prove it afterwards.', { a: 'middle', s: 17, c: 'g' })) +
        mapStrip('I');
    } });

  add({ s: 5, ti: 'Proving the lemma', b: '4.6',
    tech: 'The lemma with a case skeleton: j < 2, i == j, i == j - 1, else, the last holding an orange assume(false). Right: four case boxes. Step 1: ✓ in three boxes, the fourth orange "assume(false)"; green "5 verified, 0 errors"; "three of four cases need nothing". Step 2: assume(false) becomes lemma_fib_is_monotonic(i, (j - 1) as nat); decreases j - i appears; a thread from fib(j) back to fib(j - 1), "fib(j) = fib(j - 2) + fib(j - 1) ≥ fib(j - 1)". Step 3: the whole program: "5 verified, 0 errors".',
    mo: ['A skeleton of cases, one placeholder.', 'Three cases need nothing.', 'Recurse on j - 1, with decreases.', 'The whole program verifies.'],
    vo: "Now prove it. Split into cases, and put assume false in the one that looks hard. {s1} Verus accepts it, and that tells us the other three cases need nothing. {s2} Replace the placeholder with a recursive call for j minus one, and add decreases so the recursion ends. Each Fibonacci number is the one before plus something non-negative. {s3} Green, and with it the whole program: no overflow, and the right answer.",
    why: 'assume(false) as a placeholder that locates the hard case.',
    svg: () => {
      const X = 40, Y = 76, W = 452;
      const L = ['proof fn lemma_fib_is_monotonic(i: nat, j: nat)', '    requires', '        i <= j,', '    ensures', '        fib(i) <= fib(j),', '+2    decreases j - i,', '{', '    if j < 2 {', '    } else if i == j {', '    } else if i == j - 1 {', '    } else {', 'tr|        assume(false);', '    }', '}'];
      const C = ['j < 2', 'i == j', 'i == j - 1', 'else'];
      const cb = i => [530 + (i % 2) * 220, 80 + Math.floor(i / 2) * 76];
      return hd('Proving the lemma') + rs(X, Y, L, { s: 14, w: W, gut: 'pssssspppppppp' }) +
        swap(2, X, Y, W, 11, '        lemma_fib_is_monotonic(i, (j - 1) as nat);') +
        C.map((c, i) => { const [x, y] = cb(i); return box(x, y, 206, 60, i === 3 ? 'tr' : 'pf', { fo: 0.06 }) + t(x + 14, y + 26, c, { s: 15, m: 1, w: 700 }); }).join('') +
        frag(1, [0, 1, 2].map(i => { const [x, y] = cb(i); return mk(x + 186, y + 22, true); }).join('') + t(764, 204, 'assume(false)', { s: 13, m: 1, c: 'tr' }) + trust(930, 200) +
          mk(544, 254, true, '5 verified, 0 errors', { m: 1, s: 14 }) + t(530, 284, 'Three of four cases need nothing.', { s: 16, w: 700 })) +
        frag(2, rect(756, 188, 196, 24, BG, 1) + t(764, 204, 'recurse on j - 1', { s: 14, c: 'pf' }) + mk(936, 178, true) +
          [0, 1, 2, 3].map(i => box(530 + i * 100, 316, 86, 36, i === 3 ? 'a' : i === 2 ? 'pf' : 'sp', { fo: 0.1, l: ['fib(i)', '…', 'fib(j-1)', 'fib(j)'][i], lm: 1, ls: 13, lc: 'i' })).join('') +
          path('M873 312 C860 290 830 290 818 312', 'pf', { sw: 2 }) + arr(824, 300, 818, 312, 'pf', { h: 7 }) +
          t(530, 384, 'fib(j) = fib(j - 2) + fib(j - 1)  ≥  fib(j - 1)', { s: 15, m: 1 })) +
        frag(3, box(530, 410, 430, 52, 'g', { fo: 0.08 }) + mk(552, 436, true, 'whole program: 5 verified, 0 errors', { s: 15 })) +
        mapStrip('I');
    } });

  add({ s: 5, ti: 'Two errors, one cause?', b: '4.6',
    tech: 'Top left: an account-balance chart: deposits up, withdrawals down, a running line that must stay above zero. Top right: the question, built per step. Below: the loop of non_negative (a running sum s: i128; three invariants). Step 1: red ✗ at return false (postcondition, at this exit) and at the s == sum(…) invariant. Step 2: an orange assume(s == sum(operations@.take((i + 1) as int))) after the addition: both marks turn green. Step 3: it becomes the =~= assert: a prefix one longer, minus its last element, is the old prefix; "4 verified, 0 errors".',
    mo: ['non_negative: the running balance never below zero.', 'Two errors left.', 'Assume the second one’s fact: both vanish.', 'One cause: an equality of sequences.'],
    vo: "The same tool answers another question. This function returns true when a running balance never goes below zero. {s1} The loop has three invariants, and two errors remain: one at return false, one at the invariant about s. Two problems, or one? {s2} Assume the fact the second is about: after the addition, s is the sum of the first i plus one. Both errors vanish. One problem. {s3} And it's about sequences: a prefix one longer, minus its last element, is the old prefix. Say that with tilde-equals, and it verifies.",
    why: 'The same assume test, asking a different question: are these two errors the same error?',
    svg: () => {
      const X = 40, Y = 186, W = 770;
      const L = ['let mut s = 0i128;', 'for i in 0usize..operations.len()', '    invariant', '        i64::MIN <= s <= i64::MAX * i,', '        s == sum(operations@.take(i as int)),', '        forall|j: int| 0 <= j <= i ==> sum(#[trigger] operations@.take(j)) >= 0,', '{', '    s = s + operations[i] as i128;', '', '    if s < 0 {', '        return false;', '    }', '}', 'true'];
      const ops = [5, -3, 4, -5, 2, -2, 6];
      let run = 0;
      const pts = ops.map((v, i) => { run += v; return [70 + i * 52 + 17, 140 - run * 7]; });
      return hd('Two errors, one cause?') +
        line(56, 140, 440, 140, 'd', { sw: 1.5 }) + t(446, 144, '0', { s: 13, c: 'd' }) +
        ops.map((v, i) => rect(70 + i * 52, v > 0 ? 140 - v * 7 : 140, 34, Math.abs(v) * 7, v > 0 ? 'g' : 'r', 0.35, { rx: 3 })).join('') +
        path('M56 140 ' + pts.map(p => `L${p[0]} ${p[1]}`).join(' '), 'a', { sw: 2.5 }) +
        t(500, 92, 'non_negative(operations): true exactly when', { s: 15, m: 0 }) + t(500, 114, 'the running balance never goes below zero', { s: 15 }) +
        rs(X, Y, L, { s: 14, w: W, gut: 'eesssseeeeeeee' }) +
        frag(1, mk(254, LY(Y, 10), false, 'postcondition not satisfied (at this exit)', { s: 13 }) + mk(450, LY(Y, 4), false, 'invariant not satisfied …', { s: 13 }) +
          t(500, 150, 'Two errors. Two problems, or one?', { s: 16, w: 700, c: 'r' })) +
        frag(2, `<text x="${X + 16}" y="${BL(Y, 8)}" font-size="14" class="mono" xml:space="preserve" fill="${col('tr')}">    assume(s == sum(operations@.take((i + 1) as int)));</text>` +
          mkOver(2, 254, LY(Y, 10), true, 'gone', 330, { bg: CB, s: 13 }) + mkOver(2, 450, LY(Y, 4), true, 'gone', 330, { bg: CB, s: 13 }) +
          rect(498, 134, 460, 24, BG, 1) + t(500, 150, 'Assume one: both vanish. One cause.', { s: 16, w: 700, c: 'g' })) +
        swap(3, X, Y, W, 8, '    assert(operations@.take(i as int) =~= operations@.take((i + 1) as int).drop_last());') +
        frag(3, mk(838, 300, true, '4 verified,', { s: 14 }) + t(854, 322, '0 errors', { s: 14, c: 'g', w: 600 }) +
          cap(826, 360, 'prefix one longer,', { s: 13 }) + cap(826, 378, 'minus its last', { s: 13 }) + cap(826, 396, 'element, is the', { s: 13 }) + cap(826, 414, 'old prefix', { s: 13 })) +
        mapStrip('IE');
    } });

  /* ============ S6 · Proving absence of overflow ============ */
  add({ s: 6, ti: 'Three ways out of overflow', b: '4.7',
    tech: 'Top left: add_plain, x + y with no help: ✗ possible arithmetic underflow/overflow. Step 1: top right, add_bounded with requires x < 1000000, y < 1000000: ✓. Step 2: bottom left, add_checked returning Option<u64> via x.checked_add(y), its ensures a match: Some(z) => z == x + y, None => x + y > u64::MAX: ✓, "None exactly when the true sum doesn’t fit". Step 3: green banner.',
    mo: ['x + y with no help: may overflow.', 'Bound the inputs.', 'Check at run time, and say so in the contract.', 'Prove it can’t, or check and say so.'],
    vo: "Verus checks every piece of arithmetic in running code, so overflow is always something to prove. This plain addition fails: x plus y might not fit. {s1} One way out: bound the inputs. Under a million each, the sum fits. {s2} Another: check at run time. checked add returns an Option, and the contract says None means exactly that the true sum is too big. {s3} Prove it can't overflow, or check and say so in the contract.",
    why: 'Overflow as a proof obligation, and the two standard ways to discharge it.',
    svg: () => {
      const A = ['fn add_plain(x: u64, y: u64) -> (r: u64)', '    ensures r == x + y,', '{', '    x + y', '}'];
      const B = ['fn add_bounded(x: u64, y: u64) -> (r: u64)', '    requires x < 1000000, y < 1000000,', '    ensures r == x + y,', '{', '    x + y', '}'];
      const C = ['fn add_checked(x: u64, y: u64) -> (r: Option<u64>)', '    ensures', '        match r {', '            Some(z) => z == x + y,', '            None => x + y > u64::MAX,', '        },', '{', '    x.checked_add(y)', '}'];
      return hd('Three ways out of overflow') +
        rs(40, 76, A, { s: 14, gut: 'esee e', hl: [3], hc: 'r' }) + mk(56, 222, false, 'possible arithmetic underflow/overflow', { m: 1, s: 13 }) +
        frag(1, rs(470, 76, B, { s: 14, gut: 'esseee' }) + mk(874, 118, true, 'bound') + t(890, 146, 'the inputs', { s: 14, c: 'g', w: 600 })) +
        frag(2, rs(40, 262, C, { s: 14, gut: 'esssssee e' }) + mk(530, 300, true) + t(546, 305, 'check at run time', { s: 17, w: 700, c: 'ex' }) +
          t(546, 340, 'None exactly when', { s: 15 }) + t(546, 362, 'x + y > u64::MAX', { s: 15, m: 1 }) + cap(546, 390, 'the true sum, in spec arithmetic', { s: 14 })) +
        frag(3, box(40, 486, 920, 40, 'g', { fo: 0.08 }) + t(500, 512, 'Either prove it can’t overflow, or check while running and say so in the contract.', { a: 'middle', s: 16, w: 600 }));
    } });

  add({ s: 6, ti: 'CheckedU64', b: '4.7',
    tech: 'The Fibonacci loop rewritten with CheckedU64 (vstd::arithmetic::overflow): prev and cur are CheckedU64; add_checked; invariants on cur@ and prev@. Right: what changed: u64 → CheckedU64; cur + prev → add_checked; the proof block with the lemma struck out; a ghost tag cur@ = fib(i), "the true value, as ghost state". Step 1: ✓ "6 verified, 0 errors". Step 2: all fades; fib_checked_no_precondition: no requires, result Option<u64>, ensures match (Some(x) => x == fib(n), None => fib(n) > u64::MAX). Step 3: terminal, compiled and run: fib(93) = Some(12200160415121876738), fib(94) = None; caption "costs an Option per number".',
    mo: ['The same loop with CheckedU64.', 'No lemma needed: green.', 'Drop the requires: return an Option.', 'fib(93) fits; fib(94) doesn’t.'],
    vo: "For a chain of operations, vstd has checked integers. Here's the Fibonacci loop with checked u64s. Each keeps going after an overflow, and carries its true value as ghost state, cur-at. {s1} The invariants talk about that value, and the monotonic lemma isn't needed. Green. {s2} Drop the requires too, and return an Option: None exactly when fib of n doesn't fit. {s3} Compile and run: fib of ninety-three fits; ninety-four doesn't. No precondition, no lemma, for the price of an Option.",
    why: 'Checked integers move the overflow question into a ghost value, so no lemma is needed.',
    svg: () => {
      const L = ['let mut prev: CheckedU64 = CheckedU64::new(0);', 'let mut cur: CheckedU64 = CheckedU64::new(1);', 'let mut i: u64 = 1;', 'while i < n', '    invariant', '        0 < i <= n,', '        fib(n as nat) <= u64::MAX,', '        cur@ == fib(i as nat),', '        prev@ == fib((i - 1) as nat),', '    decreases n - i,', '{', '    i = i + 1;', '    let new_cur = cur.add_checked(&prev);', '    prev = cur;', '    cur = new_cur;', '}'];
      const NP = ['fn fib_checked_no_precondition(n: u64) -> (result: Option<u64>)', '    ensures', '        match result {', '            Some(x) => x == fib(n as nat),', '            None => fib(n as nat) > u64::MAX,', '        },'];
      return hd('CheckedU64', 'vstd::arithmetic::overflow') +
        fragOut(2, rs(40, 76, L, { s: 14, gut: 'eeeessssseeeeeee', hl: [7, 8], hc: 'pf', title: 'fib_checked' }) +
          t(520, 100, 'what changed', { s: 14, c: 'd' }) +
          t(520, 130, 'u64  →  CheckedU64', { s: 15, m: 1 }) + t(520, 160, 'cur + prev  →  cur.add_checked(&prev)', { s: 14, m: 1 }) +
          t(520, 196, 'proof { lemma_fib_is_monotonic(…); }', { s: 14, m: 1, c: 'd' }) + line(516, 191, 830, 191, 'r', { sw: 2 }) + t(840, 196, 'not needed', { s: 14, c: 'r' }) +
          box(520, 230, 110, 46, 'ex', { fo: 0.1, l: 'cur', lm: 1, ls: 16 }) + line(630, 253, 664, 253, 'pf', { sw: 2, dash: 1 }) +
          box(664, 234, 200, 38, 'pf', { fo: 0.12, rx: 19, l: 'cur@ == fib(i)', lm: 1, ls: 14 }) + cap(520, 300, 'the true value, kept as ghost state', { s: 14 }) +
          cap(520, 320, 'even after an overflow', { s: 14 }) +
          frag(1, mk(534, 370, true, 'verification results:: 6 verified, 0 errors', { m: 1, s: 13 }))) +
        frag(2, rs(40, 80, NP, { s: 14, gut: 'essss s' }) + t(640, 260, 'no requires', { s: 16, w: 700, c: 'ex' }) +
          t(640, 284, 'requires fib(n as nat) <= u64::MAX', { s: 13, m: 1, c: 'd' }) + line(636, 280, 912, 280, 'r', { sw: 2 })) +
        frag(3, tty(40, 252, 560, 98, ['$ verus fib.rs --compile && ./fib', [['fib(93) = Some(12200160415121876738)', 'g']], [['fib(94) = None', 'a']]], { s: 14 }) +
          t(40, 400, 'No precondition, no lemma: the type keeps the true value', { s: 17 }) + t(40, 426, 'and tells you at the end whether it fit.', { s: 17 }) +
          cap(40, 462, 'the cost: an Option per number', { s: 15 }));
    } });

  /* ============ S7 · Nonlinear arithmetic ============ */
  add({ s: 7, ti: 'Linear, and not', b: '4.8',
    tech: 'A sorting box "default mode" with two bins: linear (4 * x + 3 * y - z <= 20, 2 * pow(2, 8), x + y < 256: Z3 is superb) and nonlinear (x * y, x / y, x * (y + z): switched off). Step 1: four asserts from four small proof fns: associativity, distributivity and the bound ✗. Step 2: commutativity ✓ "this one it does know". Step 3: the fix: lemma_mul_is_distributive_add(x, a, b); above the distributivity assert: ✓.',
    mo: ['Linear: superb. Nonlinear: switched off.', 'Associativity, distributivity, a bound: red.', 'x * y == y * x: it knows that one.', 'Call a vstd lemma: green.'],
    vo: "Arithmetic first. Z3 is excellent at linear arithmetic: adding, comparing, multiplying by constants. Multiplying two variables is nonlinear, and Verus switches that off by default, because it's slow and unpredictable. {s1} So associativity fails, distributivity fails, and a simple product bound fails. {s2} One surprise: x times y equals y times x does go through. {s3} The first fix: vstd has proved lemmas about multiplication. Call the one you need, and the assert is green.",
    why: 'Why multiplication of variables fails by default, and the library fix.',
    svg: () => {
      const A = ['assert(x * y == y * x);', 'assert(x * (y * z) == (x * y) * z);', 'assert(x * (a + b) == x * a + x * b);', 'assert(0 <= x <= y && 0 <= z <= w ==> x * z <= y * w);'];
      return hd('Linear, and not') +
        box(420, 84, 160, 60, 's', { fo: 0.14, l: 'default mode', ls: 16, lc: 's' }) + arr(420, 130, 380, 160, 's') + arr(580, 130, 620, 160, 's') +
        box(40, 150, 340, 104, 'g', { fo: 0.05 }) + t(56, 174, 'linear: Z3 is superb', { s: 15, w: 700, c: 'g' }) +
        t(56, 202, '4 * x + 3 * y - z <= 20', { s: 15, m: 1 }) + t(56, 226, '2 * pow(2, 8)    x + y < 256', { s: 15, m: 1 }) +
        box(620, 150, 340, 104, 'r', { fo: 0.05 }) + t(636, 174, 'nonlinear: switched off', { s: 15, w: 700, c: 'r' }) +
        t(636, 202, 'x * y      x / y', { s: 15, m: 1 }) + t(636, 226, 'x * (y + z)', { s: 15, m: 1 }) +
        frag(1, rs(40, 280, A, { s: 14, title: 'four proof fns, one assert each' }) + [1, 2, 3].map(i => mk(546, LY(280, i), false)).join('') + cap(566, LY(280, 2) + 5, 'assertion failed, three times', { s: 14, c: 'r' })) +
        frag(2, mk(546, LY(280, 0), true, 'this one it does know', { s: 14 })) +
        frag(3, rs(40, 408, ['lemma_mul_is_distributive_add(x, a, b);', 'assert(x * (a + b) == x * a + x * b);'], { s: 14, title: 'use vstd::arithmetic::mul::*;', tc: 'pf', hl: [0], hc: 'pf' }) + mk(400, LY(408, 1), true) +
          t(440, 440, 'vstd has a shelf of proved facts', { s: 16 }) + t(440, 464, 'about multiplication. Call the one you need.', { s: 16 })) +
        mapStrip('A');
    } });

  add({ s: 7, ti: 'The specialist, and its rule', b: '4.8',
    tech: 'Left: bound_check (requires x <= 8, y <= 8) with a plain assert(x * y <= 100): ✗. Step 1: the card becomes the real version: assert(x * y <= 100) by (nonlinear_arith) requires x <= 10, y <= 10; then assert(x * y <= 1000). Right: the main proof as a room with the normal Z3; a dashed side room with a second machine "nonlinear". Step 2: an arrow from the main Z3 through the door: "x <= 8 gives x <= 10". Step 3: the nonlinear machine proves x * y <= 100 from those alone. Step 4: the fact comes out through a slot onto a shelf; assert(x * y <= 1000) ✓; caption.',
    mo: ['A plain nonlinear assert: red.', 'by (nonlinear_arith), with its own requires.', 'The normal solver checks the room’s requires.', 'The specialist proves the product bound.', 'The fact comes out; the next assert is green.'],
    vo: "The second fix is a specialist. With x and y at most eight, the plain product bound fails. {s1} Add by nonlinear arith, with its own requires. Picture a side room with its own solver, where nonlinear reasoning is on. {s2} The normal solver checks the room's requires: x at most eight gives x at most ten. {s3} Inside, the specialist proves the product is at most a hundred, from those alone. {s4} The fact comes back out, and the next assert goes through. The specialist sees only what you carry in.",
    why: 'The shared rule of every specialist mode: it sees only its own requires.',
    svg: () => {
      const P = ['proof fn bound_check(x: u32, y: u32)', '    requires', '        x <= 8,', '        y <= 8,', '{', '    assert(x * y <= 100);', '}'];
      const N = ['proof fn bound_check(x: u32, y: u32)', '    requires', '        x <= 8,', '        y <= 8,', '{', '    assert(x * y <= 100) by (nonlinear_arith)', '        requires', '            x <= 10,', '            y <= 10;', '    assert(x * y <= 1000);', '}'];
      return hd('The specialist, and its rule') +
        fragOut(1, rs(40, 76, P, { s: 14, gut: 'psssppp' }) + mk(270, LY(76, 5), false, 'assertion failed', { m: 1, s: 13 })) +
        frag(1, rs(40, 76, N, { s: 14, gut: 'pssspppppp p', hl: [5, 6, 7, 8], hc: 'a' }) +
          box(470, 76, 490, 330, 's', { fo: 0.03, rx: 12 }) + t(486, 100, 'the main proof', { s: 14, c: 'd' }) + z3(490, 118, { w: 110, h: 64 }) +
          box(700, 130, 240, 170, 'a', { fo: 0.05, dash: 1 }) + t(716, 154, 'side room', { s: 14, c: 'a', w: 700 }) + z3(760, 170, { w: 130, h: 52, l: 'nonlinear', ls: 17 }) +
          rect(694, 186, 12, 40, BG, 1)) +
        frag(2, arr(600, 150, 694, 206, 'pf') + t(486, 210, 'x <= 8 gives x <= 10', { s: 14, m: 1, c: 'pf' }) + t(486, 230, 'y <= 8 gives y <= 10', { s: 14, m: 1, c: 'pf' })) +
        frag(3, t(716, 252, 'x <= 10, y <= 10', { s: 14, m: 1 }) + t(716, 278, '⇒ x * y <= 100', { s: 14, m: 1, c: 'a', w: 700 })) +
        frag(4, arr(820, 300, 820, 346, 'a') + rect(490, 352, 450, 34, 'a', 0.12, { rx: 6 }) + t(506, 375, 'shelf:  x * y <= 100', { s: 15, m: 1 }) +
          mk(300, LY(76, 9), true) + t(470, 440, 'assert(x * y <= 1000)  ✓', { s: 15, m: 1, c: 'g' }) +
          t(40, 486, 'The specialist sees only what you carry in through its requires.', { s: 19, w: 700, c: 'a' })) +
        mapStrip('A');
    } });

  add({ s: 7, ti: 'Your turn: no requires on the room', b: '4.8',
    tech: 'bound_check again, function requires x <= 8, y <= 8, but the nonlinear assert has no requires of its own. Step 1: pause ring; "The function requires x <= 8 and y <= 8. Does the first assert verify?". Step 2: ✗ beside the assert; the terminal with the real "assertion failed" under x * y <= 100; right, the side room drawn empty: only "x: u32, y: u32" inside, the function’s requires outside its door. ' + PAUSE,
    mo: ['The same function, no requires on the assert.', 'Does the first assert verify?', 'No: the room is empty.'],
    vo: "Now try one. Same function, same requires, but the nonlinear assert has none of its own. {s1} Does the first assert verify? <gap 4> {s2} No. The function's requires stayed outside the door. All the room knows is that x and y are u32s, and two u32s can multiply to far more than a hundred. Nothing comes in that you don't bring.",
    why: 'Pause beat 2: a specialist does not see the function’s requires.',
    svg: () => {
      const L = ['proof fn bound_check(x: u32, y: u32)', '    requires', '        x <= 8,', '        y <= 8,', '{', '    assert(x * y <= 100) by (nonlinear_arith);', '    assert(x * y <= 1000);', '}'];
      return hd('Your turn: no requires on the room') + rs(40, 80, L, { s: 14, gut: 'pssspppp', hl: [5], hc: 'a' }) +
        pause(1, 'The function requires x <= 8 and y <= 8. Does the first assert verify?', 500, 320, { s: 20 }) +
        frag(2, mk(484, LY(80, 5), false) +
          box(540, 84, 340, 170, 'a', { fo: 0.04, dash: 1 }) + t(556, 108, 'side room', { s: 14, c: 'a', w: 700 }) + t(600, 160, 'x: u32,  y: u32', { s: 16, m: 1 }) + cap(600, 186, '… and nothing else', { s: 15 }) +
          rect(534, 200, 12, 40, BG, 1) + t(540, 278, 'x <= 8, y <= 8: left outside', { s: 14, m: 1, c: 'd' }) +
          tty(40, 356, 560, 116, [[['error: assertion failed', 'r']], '    assert(x * y <= 100) by (nonlinear_arith);', [['           ^^^^^^^^^^^^ assertion failed', 'r']], [['verification results:: 2 verified, 1 errors', 'r']]], { s: 13 }) +
          t(630, 400, 'Two u32s can multiply', { s: 17 }) + t(630, 424, 'to far more than 100.', { s: 17 }) + t(630, 460, 'Nothing comes in that', { s: 17, c: 'a', w: 700 }) + t(630, 484, 'you don’t bring.', { s: 17, c: 'a', w: 700 })) +
        mapStrip('A');
    } });

  add({ s: 7, ti: 'A lemma in nonlinear mode', b: '4.8',
    tech: 'bound_check2: a proof fn with by (nonlinear_arith) in its signature, requires x <= 8, y <= 8, ensures x * y <= 64, empty body: ✓ "body proved by the specialist". Step 1: caller (requires a < 5, b < 5) calls it and asserts a * b <= 64: ✓. Step 2: caller_bad (requires a < 50) calls bound_check2(a, a): ✗, terminal with the real "precondition not satisfied … x <= 8 failed precondition". Step 3: a caption box for integer_ring (no code).',
    mo: ['A whole lemma in nonlinear mode.', 'Callers use the normal solver: green.', 'a < 50 doesn’t meet x <= 8.', 'integer_ring: equalities over int.'],
    vo: "You can hand a whole lemma to the specialist: put by nonlinear arith in the signature. This body is empty; the specialist does all the work. {s1} Callers stay with the normal solver, and just show the requires: a and b under five is fine. {s2} a under fifty isn't: precondition not satisfied. {s3} One more mode, integer ring, decides equalities over int, including divisibility, with a separate algebra tool. No less-than, no division, and it needs an extra install.",
    why: 'The specialist on a whole lemma; its callers stay in the normal solver.',
    svg: () => {
      const L = ['proof fn bound_check2(x: u32, y: u32) by (nonlinear_arith)', '    requires', '        x <= 8,', '        y <= 8,', '    ensures', '        x * y <= 64', '{ }', '', '+1proof fn caller(a: u32, b: u32)', '+1    requires a < 5, b < 5,', '+1{', '+1    bound_check2(a, b);', '+1    assert(a * b <= 64);', '+1}', '', '+2proof fn caller_bad(a: u32, b: u32)', '+2    requires a < 50,', '+2{', '+2    bound_check2(a, a);', '+2}'];
      return hd('A lemma in nonlinear mode') + rs(40, 76, L, { s: 14, gut: 'pssssss psppppp pspp', hl: [0], hc: 'a' }) +
        mk(604, LY(76, 3), true, 'body proved by the specialist', { s: 14 }) +
        frag(1, mk(604, LY(76, 11), true, 'caller: requires met, bound for free', { s: 14 })) +
        frag(2, mk(604, LY(76, 15), false, 'caller_bad', { s: 14, m: 1 }) +
          tty(590, 388, 370, 132, [[['error: precondition not satisfied', 'r']], '        x <= 8,', [['        ------ failed precondition', 'r']], '    bound_check2(a, a);', [['    ^^^^^^^^^^^^^^^^^^', 'r']]], { s: 13 })) +
        frag(3, box(590, 178, 370, 120, 's', { fo: 0.06 }) + t(606, 202, 'integer_ring', { s: 16, m: 1, w: 700, c: 'pf' }) +
          t(606, 226, 'equalities over int, including', { s: 14 }) + t(606, 246, '“divisible by m”, decided by a', { s: 14 }) +
          t(606, 266, 'separate algebra tool', { s: 14 }) + cap(606, 288, 'no <, no division · extra install', { s: 13 })) +
        mapStrip('A');
    } });

  /* ============ S8 · Bit vectors ============ */
  add({ s: 8, ti: 'Numbers as rows of bits', b: '4.9',
    tech: 'b as a row of 32 bit cells; 7 as a mask (last three cells); b & 7 lines up with b % 8, the remainder. Code: assert(b & 7 == b % 8). Step 1: ✗ in the default mode; the Z3 box beside it: "& is just a name". Step 2: the line by (bit_vector) appears: ✓, the Z3 box relabelled bit-vector and the last three cells lit gold. Step 3: test_fails (function requires x == y; the bit_vector assert alone): ✗ with the real message "`bit_vector` assertion not satisfied". Step 4: test_success, the requires carried in on the assert: ✓. Caption: the specialist sees only what you hand it.',
    mo: ['b & 7 is b % 8, bit for bit.', 'Default mode: & is just a name.', 'by (bit_vector): every number is 32 switches.', 'The function’s requires stays outside.', 'Carry it in on the assert: green.'],
    vo: "Bitwise operations are the second gap. Here's b as thirty-two bits. b and seven keeps the last three; b mod eight is the remainder: the same three bits. {s1} The default solver says no. To it, the ampersand is just a name. {s2} Add by bit vector, and every number becomes thirty-two switches the solver checks directly. Green. {s3} Same rule as before: this function requires x equals y, and the bit-vector assert never sees it. {s4} Carry it in on the assert's own requires, and it goes through.",
    why: 'Bit-vector mode, and the specialist rule a second time.',
    svg: () => {
      const B = '00000000000000000000000010110101', M = '00000000000000000000000000000111', R = '00000000000000000000000000000101';
      const last3 = [29, 30, 31];
      const TF = ['fn test_fails(x: u32, y: u32)', '    requires', '        x == y,', '{', '    assert(x & 3 == y & 3) by (bit_vector);', '}'];
      const TS = ['fn test_success(x: u32, y: u32)', '    requires', '        x == y,', '{', '    assert(x & 3 == y & 3) by (bit_vector)', '        requires', '            x == y,', '    ;', '}'];
      return hd('Numbers as rows of bits') +
        t(86, 98, 'b', { s: 15, m: 1, a: 'end' }) + bits(96, 80, B, 20) + t(86, 130, '7', { s: 15, m: 1, a: 'end' }) + bits(96, 112, M, 20, { dim: [...Array(29).keys()] }) +
        t(86, 162, 'b & 7', { s: 13, m: 1, a: 'end', c: 'a' }) + bits(96, 144, R, 20, { dim: [...Array(29).keys()] }) +
        t(752, 164, '= b % 8', { s: 16, m: 1, c: 'a', w: 700 }) + cap(752, 186, 'the remainder: 5', { s: 14 }) +
        frag(2, last3.map(i => rect(96 + i * 20 - 2, 76, 22, 98, 'a', 0.14, { rx: 4, sw: 2, sc: 'a' })).join('')) +
        rs(40, 206, ['assert(b & 7 == b % 8);', '+2assert(b & 7 == b % 8) by (bit_vector);'], { s: 14 }) +
        frag(1, mk(420, LY(206, 0), false) + z3(560, 206, { w: 130, h: 56, ls: 22 }) + t(704, 240, '& is just a name', { s: 15, c: 'd' })) +
        frag(2, mk(420, LY(206, 1), true) + rect(562, 208, 126, 52, CB, 1) + z3(560, 206, { w: 130, h: 56, l: 'bit-vector', ls: 17 }) +
          rect(700, 222, 220, 26, BG, 1) + t(704, 240, '32 switches each', { s: 15, c: 'a' })) +
        frag(3, rs(40, 300, TF, { s: 14, gut: 'esseee' }) + t(40, 470, '✗ `bit_vector` assertion not satisfied', { s: 14, m: 1, c: 'r' })) +
        frag(4, rs(480, 300, TS, { s: 14, gut: 'esseeeeee', hl: [5, 6], hc: 'a' }) + mk(886, LY(300, 4), true) +
          t(40, 506, 'The specialist sees only what you hand it.', { s: 17, w: 700, c: 'a' })) +
        mapStrip('A');
    } });

  add({ s: 8, ti: 'What bit-vector mode is for', b: '4.9',
    tech: 'Three green lines, each with a small picture: truncation, a as u32 == a & 0xffff_ffff (a 64-cell row with its high half cut); an overflow test on u8, (a & b) == 0 ==> (a | b) == (a + b) && (a + b) < 256, "no shared bits, no carries"; a spec fn get_bit and assert(get_bit(128u32, 7)), "inlined". Step 4: 1u32 << y == 1u64 << y, red in both modes; a 32-cell and a 64-cell row, a 1 at position 40 present only in the 64. Step 5: captions on width and usize.',
    mo: ['What bit-vector mode is good for:', 'truncation;', 'overflow tests;', 'your own spec functions, inlined.', 'Shifting left depends on the width.', 'usize: checked at 32 and 64 bits.'],
    vo: "What's bit-vector mode good for? {s1} Truncation: a u64 cast to a u32 keeps the low thirty-two bits. {s2} Overflow tests: if a and b share no bits, a or b equals a plus b, with no carries. {s3} Your own spec functions, which are inlined. {s4} And this one fails in both modes: one shifted left by y, as a u32 and as a u64. Shift far enough, and the one falls off the shorter row. It's simply false: shifting left depends on the width. {s5} A usize is checked at both widths, unless you fix the platform.",
    why: 'The range of bit-vector mode, and a false fact that looks true.',
    svg: () => {
      const r64 = '0'.repeat(64);
      return hd('What bit-vector mode is for') +
        frag(1, rs(40, 76, ['assert(a as u32 == a & 0xffff_ffff) by (bit_vector);'], { s: 14 }) + mk(530, LY(76, 0), true) +
          [...r64].map((_, i) => rect(570 + i * 6, 84, 5, 22, i < 32 ? 's' : 'ex', i < 32 ? 0.08 : 0.45, { rx: 1 })).join('') +
          line(762, 78, 762, 112, 'r', { sw: 2, dash: 1 }) + cap(570, 126, 'high 32 cut', { s: 13 }) + cap(770, 126, 'low 32 kept', { s: 13 })) +
        frag(2, rs(40, 146, ['assert((a & b) == 0 ==> (a | b) == (a + b) && (a + b) < 256) by (bit_vector);'], { s: 14 }) + mk(736, LY(146, 0), true) +
          t(756, LY(146, 0) + 5, 'no shared bits,', { s: 14 }) + t(756, LY(146, 0) + 25, 'no carries', { s: 14 })) +
        frag(3, rs(40, 214, ['spec fn get_bit(val: u32, index: u32) -> bool {', '    0x1u32 & (val >> index) == 1', '}', 'assert(get_bit(128u32, 7)) by (bit_vector);'], { s: 14, gut: 'sssp' }) + mk(494, LY(214, 3), true) +
          t(520, 250, 'your own spec functions', { s: 15 }) + t(520, 272, 'are inlined: the solver sees', { s: 15 }) + t(520, 294, 'the shift and the mask', { s: 15 })) +
        frag(4, rs(40, 336, ['assert(1u32 << y == 1u64 << y);', 'assert(1u32 << y == 1u64 << y) by (bit_vector);'], { s: 14 }) +
          mk(484, LY(336, 0), false, 'default', { s: 13 }) + mk(484, LY(336, 1), false, 'bit-vector', { s: 13 }) +
          t(604, 352, 'u64', { s: 13, m: 1, a: 'end', c: 'd' }) + [...r64].map((_, i) => rect(612 + i * 5.3, 340, 4.3, 18, i === 23 ? 'a' : 'ex', i === 23 ? 0.9 : 0.15, { rx: 1 })).join('') +
          t(604, 382, 'u32', { s: 13, m: 1, a: 'end', c: 'd' }) + [...Array(32)].map((_, i) => rect(612 + (32 + i) * 5.3, 370, 4.3, 18, 'ex', 0.15, { rx: 1 })).join('') +
          t(734, 412, '1 << 40: only in the u64', { a: 'middle', s: 14, c: 'a' }) +
          t(40, 444, 'Not a solver weakness: it’s false. Shifting left depends on the width;', { s: 16, w: 600 }) +
          t(40, 468, '&, |, ^ and >> don’t.', { s: 16, w: 600, m: 0 })) +
        frag(5, cap(40, 506, 'usize is checked at both 32 and 64 bits, unless you fix the platform.', { s: 15 })) +
        mapStrip('A');
    } });

  /* ============ S9 · Proof by computation ============ */
  add({ s: 9, ti: 'Compute, don’t search', b: '4.10',
    tech: 'The lilac spec fn pow. Step 1: left, assert(pow(2, 8) == 256) in the default mode: pow(2, 8) ⇒ 2 * pow(2, 7) ⇒ a grey "?" box: ✗. Step 2: right, the same with by (compute): a calculator beside the Z3 box runs the definition eight levels down and back up to 256: true ✓. Step 3: a slate panel "what Z3 receives": assert(true); assume(pow(2, 8) == 256);.',
    mo: ['pow, recursive.', 'Default: one unfolding, then a "?".', 'by (compute): Verus runs the definition.', 'Z3 gets the finished fact.'],
    vo: "The third gap is computation. pow is recursive, and by default it's unfolded one level. {s1} So the solver sees two times pow of two and seven, and stops. Red. {s2} Add by compute, and Verus runs its own interpreter: eight levels down, back up to two hundred and fifty-six, and the comparison is true. {s3} The solver then gets assert true, plus the original fact as an assumption that later steps can use.",
    why: 'Proof by computation, and what it leaves behind for the solver.',
    svg: () => hd('Compute, don’t search') + rs(40, 76, POW, { s: 14, gut: 'sssss' }) +
      frag(1, rs(40, 236, ['assert(pow(2, 8) == 256);'], { s: 14 }) + mk(298, LY(236, 0), false) +
        t(40, 322, 'pow(2, 8)', { s: 16, m: 1 }) + t(140, 322, '⇒', { s: 16, m: 1, c: 'd' }) + t(166, 322, '2 * pow(2, 7)', { s: 16, m: 1 }) +
        t(306, 322, '⇒', { s: 16, m: 1, c: 'd' }) + box(334, 300, 40, 30, 's', { fo: 0.15, l: '?', ls: 18, lc: 's' }) +
        cap(40, 356, 'one level, then it stops', { s: 14 })) +
      frag(2, rs(510, 236, ['assert(pow(2, 8) == 256) by (compute);'], { s: 14 }) + mk(880, LY(236, 0), true) +
        calc(510, 296) + t(560, 312, '2·2·2·2·2·2·2·2·1', { s: 15, m: 1 }) + t(560, 336, '= 256   ⇒   true', { s: 15, m: 1, c: 'g', w: 700 }) +
        cap(510, 368, 'Verus’s own interpreter runs the definition', { s: 14 })) +
      frag(3, panel(40, 398, 470, ['assert(true);', 'assume(pow(2, 8) == 256);'], { title: 'what Z3 receives', s: 15, c: 's' }) +
        t(540, 436, 'Verus computes the answer itself,', { s: 17 }) + t(540, 462, 'then hands the solver the finished fact.', { s: 17, c: 'pf', w: 600 })) +
      mapStrip('A') });

  add({ s: 9, ti: 'Your turn: after a computation', b: '4.10',
    tech: 'concrete_pow: assert(pow(2, 8) == 256) by (compute); then assert(pow(2, 9) == 512); with no by. Step 1: pause ring; "The second assert has no by. Does it verify?". Step 2: ✓; one unfolding pow(2, 9) ⇒ 2 * pow(2, 8) ⇒ 2 * 256 ⇒ 512, the 256 drawn from the first line (gold arrow). Step 3: the first line struck out: the second ✗ "assertion failed". ' + PAUSE,
    mo: ['One computed fact, one plain assert.', 'Does the second assert verify?', 'Yes: one unfolding uses the computed fact.', 'Without the first line: red.'],
    vo: "Your turn. The first assert is proved by computation; the second has no by. {s1} Does the second verify? <gap 4> {s2} Yes. One ordinary unfolding gives two times pow of two and eight, and the first line fills that in: five hundred and twelve. {s3} Delete the first line, and the second fails. The computed fact stays on the shelf.",
    why: 'Pause beat 3: a computed fact is assumed afterwards and feeds ordinary reasoning.',
    svg: () => {
      const L = ['proof fn concrete_pow() {', '    assert(pow(2, 8) == 256) by (compute);', '    assert(pow(2, 9) == 512);', '}'];
      return hd('Your turn: after a computation') + rs(40, 90, L, { s: 16, gut: 'pppp' }) +
        pause(1, 'The second assert has no by. Does it verify?', 500, 300) +
        frag(2, mk(480, LY(90, 1, 16), true, 'by computation', { s: 14 }) + mk(480, LY(90, 2, 16), true, 'one unfolding', { s: 14 }) +
          t(40, 372, 'pow(2, 9)  ⇒  2 * pow(2, 8)  ⇒  2 * 256  ⇒  512', { s: 18, m: 1 }) +
          path('M640 150 C980 160 960 350 420 352', 'a', { sw: 2, dash: 1 }) + arr(432, 351, 418, 352, 'a', { h: 8 }) + t(700, 186, 'from line 1', { s: 14, c: 'a' })) +
        frag(3, line(56, LY(90, 1, 16), 450, LY(90, 1, 16), 'r', { sw: 3 }) + rect(466, LY(90, 2, 16) - 14, 200, 28, BG, 1) +
          mk(480, LY(90, 2, 16), false, 'assertion failed', { s: 14, m: 1 }) +
          t(40, 440, 'The computed fact stays on the shelf;', { s: 18, w: 700 }) + t(40, 468, 'one ordinary unfolding is enough to use it.', { s: 18, c: 'pf' })) +
        mapStrip('A');
    } });

  add({ s: 9, ti: 'Its limits, and memoize', b: '4.10',
    tech: 'Left column. Step 1: by (compute_only), "no Z3 at all: reduces to true, or fails". Step 2: let x = 2; outside the assert: ✗ with the real "`assert_by_compute` exceeded maximum recursion depth". Step 3: the let moved inside the asserted block: ✓. Right column. Step 4: the naive fib: fib(30) by compute_only: ✗ "`assert_by_compute` timed out"; a call tree doubling at each level. Step 5: #[verifier::memoize] on fib: the tree becomes a chain; full width, assert(fib(93) == 12200160415121876738) by (compute_only) ✓, "the number the checked program printed". Step 6: caption: a whole range at once with all_spec.',
    mo: ['Two limits.', 'compute_only: no solver at all.', 'Context outside: the interpreter spins.', 'Put it inside the expression.', 'Naive fib(30): timed out.', 'memoize: fib(93) at once.', 'A whole range: all_spec.'],
    vo: "Two limits. {s1} By compute only skips the solver entirely: the interpreter must reach true, or it fails. {s2} And the interpreter sees only the expression. Set x just before, and to the interpreter x is unknown: it unfolds forever. {s3} Move the let inside, and it computes. {s4} The naive Fibonacci is another limit: fib of thirty builds a call tree that doubles every level, and times out. {s5} Add the memoize attribute, and each value is computed once. Fib of ninety-three is instant: the same number the checked program printed. {s6} It can even check a whole range, with all spec.",
    why: 'What computation can’t see, and how to make it fast.',
    svg: () => {
      const tree = [1, 2, 4, 8].map((n, l) => [...Array(n)].map((_, i) => {
        const x = 520 + (i + 0.5) * (420 / n), y = 172 + l * 26;
        return `<circle cx="${n1(x)}" cy="${y}" r="5" fill="${col('sp')}" fill-opacity=".6"/>` + (l < 3 ? line(x, y + 4, x - 420 / n / 4, y + 22, 'sp', { sw: 1.2, op: 0.6 }) + line(x, y + 4, x + 420 / n / 4, y + 22, 'sp', { sw: 1.2, op: 0.6 }) : '');
      }).join('')).join('');
      return hd('Its limits, and memoize') +
        frag(1, rs(40, 76, ['assert(pow(2, 8) == 256) by (compute_only);'], { s: 14 }) + cap(40, 140, 'no Z3 at all: reduces to true, or fails', { s: 14 })) +
        frag(2, rs(40, 160, ['let x = 2;', 'assert(pow(2, x) == 4) by (compute_only);'], { s: 14 }) +
          t(40, 244, '✗ `assert_by_compute` exceeded', { s: 13, m: 1, c: 'r' }) + t(56, 262, 'maximum recursion depth', { s: 13, m: 1, c: 'r' })) +
        frag(3, rs(40, 278, ['assert({', '    let x = 2;', '    pow(2, x) == 4', '}) by (compute_only);'], { s: 14 }) + mk(250, LY(278, 3), true, 'the let inside', { s: 14 })) +
        frag(4, rs(510, 76, ['assert(fib(30) == 832040) by (compute_only);'], { s: 14 }) + t(510, 140, '✗ `assert_by_compute` timed out', { s: 13, m: 1, c: 'r' }) +
          tree + cap(510, 278, 'naive fib: the calls double at every level', { s: 14 })) +
        frag(5, rs(510, 296, ['#[verifier::memoize]', 'spec fn fib(n: nat) -> nat'], { s: 14 }) +
          [...Array(7)].map((_, i) => `<circle cx="${790 + i * 22}" cy="320" r="5" fill="${col('g')}" fill-opacity=".7"/>` + (i < 6 ? line(795 + i * 22, 320, 807 + i * 22, 320, 'g', { sw: 1.5 }) : '')).join('') +
          cap(790, 346, 'each value once: a chain', { s: 13 }) +
          rs(40, 400, ['assert(fib(93) == 12200160415121876738) by (compute_only);'], { s: 14 }) + mk(578, LY(400, 0), true, 'well under a second', { s: 14 }) +
          cap(578, 450, 'the same number the checked program printed', { s: 14 })) +
        frag(6, t(40, 500, 'A whole range at once:  (25..100int).all_spec(…)  by (compute_only)', { s: 15, c: 'd', m: 0 })) +
        mapStrip('A');
    } });

  /* ============ S10 · When the solver is slow ============ */
  add({ s: 10, ti: 'Measure it', b: '4.11',
    tech: 'Left: the Z3 box with a gauge "rlimit". Step 1: right, terminal: verus --time on the Fibonacci program, cut to the total, verification and smt-run lines (49887 rlimit), labelled "one run". Step 2: a proof with a matching-loop trigger (sorted sequence, s[2] <= s[1500]): amber "? resource limit (rlimit) exceeded". Step 3: #[verifier::rlimit(100)] appears on top, the gauge needle swings up, and the answer becomes red ✗ "assertion failed". Step 4: caption.',
    mo: ['A budget, counted in solver work.', '--time: where the time went.', 'A proof that blows its budget.', 'More budget: now a plain failure.', 'Find the circle; fix it while it’s small.'],
    vo: "When a proof is slow, measure first. Each query has a budget, the r-limit, counted in solver work, not seconds, so results don't depend on the machine. {s1} Dash dash time shows where the time went and how much budget was used. {s2} This proof blows its budget: a trigger that keeps matching its own output. {s3} Raise the limit, and it just fails differently: assertion failed. More budget helps a big proof, not one going in circles. {s4} So find the circle, while it's still one problem.",
    why: 'The budget, the timing report, and why raising the limit is not the fix for a loop.',
    svg: () => {
      const L = ['+3#[verifier::rlimit(100)]', 'proof fn sorted_far(s: Seq<int>)', '    requires', '        2000 <= s.len(),', '        forall|i: int| 0 <= i < s.len() - 1 ==> #[trigger] s[i] <= s[i + 1],', '{', '    assert(s[2] <= s[1500]);', '}'];
      const gx = 300, gy = 188;
      return hd('Measure it') + z3(40, 100, { w: 130, h: 90 }) +
        path(`M${gx - 70} ${gy} A70 70 0 0 1 ${gx + 70} ${gy}`, 's', { sw: 6 }) + path(`M${gx + 40} ${gy - 57} A70 70 0 0 1 ${gx + 70} ${gy}`, 'r', { sw: 6 }) +
        fragOut(3, line(gx, gy, gx - 30, gy - 58, 'a', { sw: 3 })) + frag(3, line(gx, gy, gx + 44, gy - 48, 'a', { sw: 3 })) +
        `<circle cx="${gx}" cy="${gy}" r="5" fill="${col('a')}"/>` + t(gx, gy + 24, 'rlimit: a budget in solver steps', { a: 'middle', s: 14, c: 'd' }) +
        frag(1, tty(420, 76, 540, 150, ['$ verus --time fib.rs', [['verification results:: 5 verified, 0 errors', 'g']], 'total-time:             309 ms', '    verification-time:         212 ms', '…', 'total smt-run:                  5 ms,    49887 rlimit (1 threads)'], { s: 13 }) +
          cap(420, 244, 'one run; times vary, the rlimit count doesn’t depend on the machine', { s: 13 })) +
        frag(2, rs(40, 262, L, { s: 14, gut: ' psssppp', hl: [4], hc: 'a' }) +
          t(40, 462, '? function body check: resource limit (rlimit) exceeded', { s: 13, m: 1, c: 'a' })) +
        frag(3, rect(36, 448, 520, 22, BG, 1) + t(40, 462, '✗ with #[verifier::rlimit(100)]:  assertion failed', { s: 13, m: 1, c: 'r' }) +
          t(740, 330, 'More budget helps', { s: 16 }) + t(740, 352, 'a proof that’s big.', { s: 16 }) + t(740, 386, 'Not one going', { s: 16, c: 'a', w: 700 }) + t(740, 408, 'in circles.', { s: 16, c: 'a', w: 700 })) +
        frag(4, t(40, 506, 'Find the circle. Fix slow proofs while they’re one problem, not several.', { s: 17, w: 700 })) +
        mapStrip('QS');
    } });

  add({ s: 10, ti: 'Find the circle: the profiler', b: '4.11',
    tech: 'trigger_forever2: three quantifiers in its requires, triggers marked gold, numbered 1–3. Step 1: terminal: verus --profile --rlimit 1, the real "Observed 44,193 total instantiations of user-level quantifiers" and the top-three lines (cut). Step 2: bar chart: quantifier 3 tall and bright (22,096, cost 635,796). Step 3: quantifier 2 equally tall but pale (22,096, cost 102,907): "innocent bystander"; quantifier 1 a sliver (1, cost 3); a chain f(x, y) → f(x + 1, 2 * y) → …. Step 4: caption.',
    mo: ['Three quantifiers, one feeding itself.', '--profile: count the instantiations.', 'Quantifier 3: the most, and the costliest.', 'Quantifier 2: dragged along.', 'All bars short? Not quantifiers.'],
    vo: "To find the circle, use the profiler. These three quantifiers have gold triggers. The third one's body makes new f terms that match its own trigger. {s1} Run with dash dash profile and a small r-limit: forty-four thousand instantiations in all. {s2} The third: twenty-two thousand, at the highest cost, because its instances cause more. {s3} The second fired as often but cheaply: an innocent bystander, matching every new f term. The first fired once. Look at the tallest, costliest bar. {s4} If all bars are short, quantifiers aren't the problem.",
    why: 'The profiler turns “slow” into a ranked list of quantifiers.',
    svg: () => {
      const L = ['proof fn trigger_forever2()', '    requires', '        forall|x: nat| g(x),', '        forall|x: nat, y: nat| h(x, y) == f(x, y),', '        forall|x: nat, y: nat| f(x + 1, 2 * y) && f(2 * x, y + x) || f(y, x) ==> #[trigger] f(x, y),', '    ensures', '        forall|x: nat, y: nat| x > 2318 && y < 100 ==> h(x, y),', '{', '    assert(g(4));', '}'];
      const Y = 72, ul = (i, c0, n) => rect(CX(40, c0), BL(Y, i) + 3, n * 8.4, 3, 'a', 0.9);
      const bar = (x, h, c, fo, top, cost, lab) => rect(x, 470 - h, 70, h, c, fo, { rx: 4 }) + t(x + 35, 462 - h, top, { a: 'middle', s: 13, w: 700 }) +
        t(x + 35, 444 - h, cost, { a: 'middle', s: 13, c: 'd' }) + t(x + 35, 490, lab, { a: 'middle', s: 13, c: 'd' });
      return hd('Find the circle: the profiler') + rs(40, Y, L, { s: 14, gut: 'pssssssppp' }) +
        ul(2, 23, 4) + ul(3, 31, 7) + ul(3, 42, 7) + ul(4, 93, 7) +
        [2, 3, 4].map((i, k) => t(30, BL(Y, i), String(k + 1), { s: 13, c: 'a', w: 800, a: 'end' })).join('') +
        frag(1, tty(40, 300, 580, 136, ['$ verus --profile --rlimit 1 forever.rs', 'note: Observed 44,193 total instantiations of user-level quantifiers', '(Instantiated 22,096 times - 49% of the total, cost 635796) top 1 …', '(Instantiated 22,096 times - 49% of the total, cost 102907) top 2 …', '(Instantiated 1 times - 0% of the total, cost 3) top 3 …'], { s: 13 })) +
        frag(2, bar(860, 118, 'a', 0.75, '22,096', 'cost 635,796', 'quantifier 3')) +
        frag(3, bar(760, 118, 'a', 0.22, '22,096', 'cost 102,907', 'quantifier 2') + bar(660, 3, 'a', 0.6, '1', 'cost 3', 'quantifier 1') +
          t(790, 518, 'an innocent bystander', { a: 'middle', s: 13, c: 'a' }) +
          t(40, 468, 'f(x, y)  →  f(x + 1, 2 * y)  →  f(x + 2, 4 * y)  →  …', { s: 14, m: 1, c: 'a' })) +
        frag(4, t(40, 506, 'All bars short? Then quantifiers aren’t the problem.', { s: 16, w: 700 })) +
        mapStrip('QS');
    } });

  /* ============ S11 · Showing the solver less ============ */
  add({ s: 11, ti: 'Hide a definition', b: '4.12',
    tech: 'Left: #[verifier::opaque] spec fn min, its body behind frosted glass; test() and test_by() below. Step 1: min(10, 20) == min(10, 20) ✓ "no body needed"; min(10, 20) == 10 ✗. Step 2: reveal(min); a window wiped in the glass; min(10, 20) <= 10 ✓. Step 3: in test_by, the reveal inside an assert … by block: ✓ inside; afterwards min(100, 200) == 100 ✗ "the reveal stayed in the block". Step 4: right, a box: closed = hidden from other modules (abstraction); opaque = hidden from the solver until revealed (performance).',
    mo: ['An opaque spec function.', 'Without its body: only trivial facts.', 'reveal(min): visible from here on.', 'Revealed inside a by block only.', 'closed vs opaque.'],
    vo: "Sometimes the fix is to show the solver less. An opaque spec function hides its body: the solver knows min exists, not what it does. {s1} min equals itself: fine. min of ten and twenty is ten: fails. {s2} Reveal min, and from there on the body is visible. {s3} Reveal it inside an assert-by block, and it's visible only there. A big definition left open gets unfolded everywhere it's mentioned. {s4} Closed hides a body from other modules, for abstraction; opaque hides it from the solver, for performance.",
    why: 'Opaque definitions: control what the solver unfolds.',
    svg: () => {
      const L = ['#[verifier::opaque]', 'spec fn min(x: int, y: int) -> int {', '    if x <= y { x } else { y }', '}', '', 'fn test() {', '    assert(min(10, 20) == min(10, 20));', '    assert(min(10, 20) == 10);', '    reveal(min);', '    assert(min(10, 20) <= 10);', '}', '', 'proof fn test_by() {', '    assert(min(10, 20) == 10) by {', '        reveal(min);', '    }', '    assert(min(100, 200) == 100);', '}'];
      const Y = 76, M = 486;
      return hd('Hide a definition') + rs(40, Y, L, { s: 14, gut: 'ssss eeeeee pppppp' }) +
        rect(52, Y + 9 + 2 * 21 - 1, 280, 21, 'p', 0.32, { rx: 4, sw: 1.5, dash: 1 }) + t(342, BL(Y, 2), 'hidden', { s: 13, c: 'd' }) +
        frag(1, mk(M, LY(Y, 6), true, 'same expression: no body needed', { s: 14 }) + mk(M, LY(Y, 7), false, 'assertion failed', { s: 14, m: 1 })) +
        frag(2, mk(M, LY(Y, 9), true, 'revealed from here on', { s: 14 }) + rect(48, Y + 9 + 2 * 21 - 3, 340, 25, CB, 1) + `<text x="56" y="${BL(Y, 2)}" font-size="14" class="mono" xml:space="preserve" fill="${col('i')}">${hl('    if x <= y { x } else { y }')}</text>` + t(342, BL(Y, 2), 'revealed', { s: 13, c: 'g' })) +
        frag(3, mk(M, LY(Y, 13), true, 'revealed inside the block', { s: 14 }) + mk(M, LY(Y, 16), false, 'assertion failed: hidden again', { s: 14 })) +
        frag(4, box(560, 76, 400, 128, 's', { fo: 0.06 }) + t(578, 104, 'closed', { s: 16, m: 1, w: 700, c: 'sp' }) + t(650, 104, 'hidden from other modules', { s: 15 }) + cap(650, 124, 'for abstraction', { s: 14 }) +
          t(578, 160, 'opaque', { s: 16, m: 1, w: 700, c: 'sp' }) + t(650, 160, 'hidden from the solver', { s: 15 }) + cap(650, 180, 'until revealed · for performance', { s: 14 })) +
        mapStrip('HS');
    } });

  add({ s: 11, ti: 'Keep helper facts local', b: '4.12',
    tech: 'A schematic (not real code, labelled so): lemma_A(); assert(F) by { lemma_B(); } assert(G);. Right: two rooms: in F’s room, A and a heavy gold crate B (a ∀); in G’s room, A only. Step 1: the formula (A && B ==> F) && (A ==> G), B gold. Step 2: a note: a separate lemma would need a signature, the right requires and the right parameters; assert … by needs none of that. Step 3: the real example: the cleaned-up set lemma’s by block, highlighted.',
    mo: ['B is used only inside the block.', 'B proves F, then leaves.', 'No signature, no parameters.', 'The cleaned-up lemma does exactly this.'],
    vo: "Assert-by also keeps helper facts local. Lemma A holds for the whole function; lemma B only inside the block. {s1} B helps prove F, then it's dropped, and G is proved with A alone. So an expensive B, say a busy forall, doesn't weigh on everything after it. {s2} A separate lemma would need a signature, requires and parameters; assert-by sees the whole context. {s3} The cleaned-up set lemma does exactly this: each helper equality proves one step, then it's gone.",
    why: 'assert … by as a way to keep expensive facts out of the rest of a proof.',
    svg: () => {
      const crate = (x, y) => rect(x, y, 52, 40, 'a', 0.3, { rx: 4, sw: 2 }) + t(x + 26, y + 27, '∀ B', { a: 'middle', s: 15, c: 'a', w: 800 });
      return hd('Keep helper facts local') +
        panel(40, 80, 400, ['lemma_A();', 'assert(F) by { lemma_B(); }', 'assert(G);'], { title: 'schematic', s: 16, c: 's' }) +
        box(500, 80, 220, 128, 'pf', { fo: 0.04 }) + t(514, 102, 'proving F', { s: 14, c: 'd' }) + pill(514, 140, 'A', 'pf', { m: 1 }) + crate(574, 136) + t(660, 166, 'F', { s: 20, m: 1, w: 800 }) +
        box(740, 80, 220, 128, 'pf', { fo: 0.04 }) + t(754, 102, 'proving G', { s: 14, c: 'd' }) + pill(754, 140, 'A', 'pf', { m: 1 }) + t(900, 166, 'G', { s: 20, m: 1, w: 800 }) +
        frag(1, t(500, 252, '(A && {a|B} ==> F) && (A ==> G)', { a: 'middle', s: 22, m: 1, w: 700 }) + cap(500, 280, 'B proves one thing, then leaves', { a: 'middle', s: 15 })) +
        frag(2, box(40, 304, 920, 64, 's', { fo: 0.05 }) + t(58, 330, 'A separate lemma needs a signature, the right requires and the right parameters.', { s: 15 }) +
          t(58, 354, 'assert … by needs none of that: it sees the whole context.', { s: 15, c: 'pf', w: 600 })) +
        frag(3, rs(40, 388, ['let a = s1.choose();', 'lemma_len_intersect(s1.remove(a), s2);', 'assert(s1.intersect(s2).remove(a).len() <= s1.remove(a).len()) by {', '    assert(s1.intersect(s2).remove(a) =~= s1.remove(a).intersect(s2));', '}'], { s: 14, gut: 'ppppp', hl: [2, 3, 4], hc: 'a', title: 'the cleaned-up set lemma, other branch' }) +
          t(690, 450, 'the helper equality', { s: 15 }) + t(690, 472, 'lives only in its block', { s: 15 })) +
        mapStrip('S');
    } });

  add({ s: 11, ti: 'A chain of steps: calc!', b: '4.12',
    tech: 'Left: bound (0 <= x, y <= 10 ensures x * y <= 100) proved with calc! (<=): x * y; { lemma_mul_inequality(x, 10, y); } 10 * y; {} 100;, the use vstd::calc; line shown. Right: stepping stones x * y → 10 * y → 100, the lemma in the first step’s pocket. Step 1: one long arrow under them, "only this comes out: x * y <= 100". Step 2: the lemma call removed: a red bracket over the whole calc! block, "assertion failed (the whole block is marked)". Step 3: calc2: (==) and (<) steps inside a (<=) chain ✓. Step 4: one step becomes (>): the real "error: inconsistent relation `>` with `<=`".',
    mo: ['calc!: each step written once, proved on its own.', 'Only the conclusion comes out.', 'A step without its proof: the whole block red.', 'Mixed relations, consistent: green.', 'An inconsistent one: an error.'],
    vo: "For a chain of steps, there's calc, imported from vstd. This proves x times y is at most a hundred, through ten times y. Each step has its own proof: the first calls a multiplication lemma. {s1} Only the conclusion, first to last, comes out. {s2} Take the lemma out, and it fails, but the error marks the whole block, so check each step yourself. {s3} Steps can mix relations, like equals and less-than, if they're consistent with the chain. {s4} Greater-than isn't: inconsistent relation.",
    why: 'calc! for readable chains whose intermediate facts stay local.',
    svg: () => {
      const X = 40, Y = 76, W = 452;
      const L = ['use vstd::calc;', 'use vstd::arithmetic::mul::*;', '', 'proof fn bound(x: int, y: int)', '    requires', '        0 <= x <= 10,', '        0 <= y <= 10,', '    ensures', '        x * y <= 100,', '{', '    calc! {', '        (<=)', '        x * y; { lemma_mul_inequality(x, 10, y); }', '        10 * y; {}', '        100;', '    }', '}'];
      const C2 = ['calc! {', '    (<=)', '    x; (==) {}', '    5 - 3; (<) {}', '    5int; {}', '    y;', '}'];
      const st = (x, s) => ell(x, 120, 56, 22, 'pf', 0.1) + t(x, 125, s, { a: 'middle', s: 14, m: 1 });
      return hd('A chain of steps: calc!') + rs(X, Y, L, { s: 14, w: W, gut: '   pssssspppppppp', hl: [0], hc: 'pf' }) +
        st(590, 'x * y') + st(750, '10 * y') + st(900, '100') + arr(646, 120, 692, 120, 'd') + t(669, 108, '<=', { a: 'middle', s: 13, m: 1, c: 'd' }) +
        arr(806, 120, 842, 120, 'd') + t(824, 108, '<=', { a: 'middle', s: 13, m: 1, c: 'd' }) +
        pill(612, 150, 'lemma', 'pf', { s: 12, h: 22 }) + line(669, 124, 650, 150, 'pf', { sw: 1.5 }) +
        frag(1, path('M590 176 C640 210 860 210 900 146', 'g', { sw: 2.5 }) + arr(892, 158, 900, 146, 'g', { h: 9 }) + t(745, 228, 'only this comes out:  x * y <= 100', { a: 'middle', s: 14, c: 'g' })) +
        swap(2, X, Y, W, 12, '        x * y; {}') +
        frag(2, path(`M${X + W + 8} ${Y + 9 + 10 * 21} h10 v${6 * 21} h-10`, 'r', { sw: 2.5 }) + t(X, 474, '✗ assertion failed: the whole calc! block is marked', { s: 14, m: 0, c: 'r', w: 600 })) +
        frag(3, rs(560, 256, C2, { s: 14, w: 200, gut: 'ppppppp' }) + mk(780, 290, true, 'mixed, consistent', { s: 14 }) + cap(780, 312, '==, < inside a <= chain', { s: 13 })) +
        swap(4, 560, 256, 200, 3, '    5 - 3; (>) {}') + swap(4, 560, 256, 200, 4, '    1int; {}') +
        frag(4, rect(766, 278, 196, 44, BG, 1) + t(560, 442, 'error: inconsistent relation `>` with `<=`', { s: 14, m: 1, c: 'r' })) +
        mapStrip('S');
    } });

  add({ s: 11, ti: 'A fresh solver, smaller pieces', b: '4.12',
    tech: 'Left: a module drawn as one Z3 box with ten function chips queued, one slow. Step 1: #[verifier::spinoff_prover] lifts the slow one into a second Z3 box beside it. Step 2: a timeline labelled "example": 1.9 s shrinks to about 1 s. Right, step 3: a long proof as a stack P1–P4; a bracket lifts P2–P3 into a lemma box with a requires card (what it needs) and an ensures card (what it gives), drawn smaller once on its own. Step 4: a strip: lemma_fib_is_monotonic is such a piece; "ten small proofs are easier than one big one".',
    mo: ['One solver per module, by default.', 'spinoff_prover: a fresh solver.', 'Steadier, and in parallel.', 'Lift a piece into a lemma.', 'The monotonic lemma is such a piece.'],
    vo: "Two more ways to show the solver less. By default a module's functions share one solver, and each sees facts from the whole module. That can make a proof flaky. {s1} Mark a function spinoff prover, and it gets a fresh solver. {s2} It's steadier, and runs in parallel: in one example, about two seconds became about one. {s3} And split big proofs: solver time grows faster than proof size. Lift a piece into a lemma whose requires say what it needs and whose ensures say what it gives. {s4} The monotonic lemma in the Fibonacci loop is exactly such a piece.",
    why: 'Isolation, in two forms: a fresh solver, and smaller lemmas.',
    svg: () => {
      const chips = [...Array(10)].map((_, i) => { const x = 60 + (i % 5) * 76, y = 186 + Math.floor(i / 5) * 40, slow = i === 7; return (slow ? fragOut(1, box(x, y, 64, 28, 'a', { fo: 0.2, rx: 6, l: 'slow', ls: 13 })) : box(x, y, 64, 28, 'ex', { fo: 0.1, rx: 6, l: 'fn', ls: 13, lm: 1 })); }).join('');
      return hd('A fresh solver, smaller pieces') +
        box(40, 76, 420, 200, 's', { fo: 0.03 }) + t(56, 98, 'one module', { s: 14, c: 'd' }) + z3(56, 108, { w: 110, h: 64 }) + t(180, 146, 'one solver for all', { s: 14, c: 'd' }) + chips +
        frag(1, z3(340, 290, { w: 120, h: 64 }) + box(352, 368, 96, 28, 'a', { fo: 0.2, rx: 6, l: 'slow', ls: 13 }) + arr(400, 252, 400, 288, 'a') +
          t(40, 318, '#[verifier::spinoff_prover]', { s: 14, m: 1, c: 'pf' }) + cap(40, 340, 'a fresh solver: sees only what it uses', { s: 14 })) +
        frag(2, t(40, 420, 'example', { s: 13, c: 'd' }) + rect(110, 406, 300, 18, 's', 0.3, { rx: 3 }) + t(418, 420, '1.9 s', { s: 13, m: 1 }) +
          rect(110, 432, 160, 18, 'g', 0.5, { rx: 3 }) + t(278, 446, '≈ 1 s', { s: 13, m: 1, c: 'g' }) + cap(110, 472, 'steadier, and in parallel', { s: 14 })) +
        frag(3, ['P1', 'P2', 'P3', 'P4'].map((p, i) => box(520, 80 + i * 58, 150, 50, i === 1 || i === 2 ? 'a' : 'pf', { fo: 0.08, l: p, lm: 1, ls: 16 })).join('') +
          path('M680 140 h10 v104 h-10', 'a', { sw: 2.5 }) + arr(694, 192, 740, 192, 'a') +
          box(748, 100, 212, 184, 'pf', { fo: 0.05 }) + t(762, 124, 'lemma', { s: 15, m: 1, c: 'pf', w: 700 }) +
          box(762, 136, 184, 50, 'sp', { fo: 0.08 }) + t(774, 158, 'requires', { s: 13, m: 1, c: 'pf' }) + cap(774, 176, 'what it needs', { s: 13 }) +
          box(762, 196, 184, 50, 'sp', { fo: 0.08 }) + t(774, 218, 'ensures', { s: 13, m: 1, c: 'pf' }) + cap(774, 236, 'what it gives', { s: 13 }) +
          cap(762, 270, 'often smaller on its own', { s: 13 }) + cap(520, 330, 'solver time grows faster than proof size', { s: 14 })) +
        frag(4, box(500, 380, 460, 104, 'pf', { fo: 0.06 }) + t(516, 408, 'lemma_fib_is_monotonic', { s: 15, m: 1, c: 'pf', w: 700 }) +
          t(516, 432, 'requires i <= j · ensures fib(i) <= fib(j)', { s: 14, m: 1 }) + t(516, 466, 'Ten small proofs beat one big one.', { s: 16, w: 700 })) +
        mapStrip('S');
    } });

  /* ============ S12 · Using an LLM ============ */
  add({ s: 12, ti: 'With a language model', b: '4.13',
    tech: 'Left: a loop of three arrows around a code file, edit → run Verus → read the errors, a robot icon and a person icon beside it. Step 1: four setup chips: a coding agent · the vstd source · a Verus binary to run · a cheat check. Step 2: right, orange pills: assume, admit, external_body, axioms, edited specs or code. Step 3: terminal: verus --no-cheating, the real "`assume`/`admit` not allowed with `--no-cheating`", caret under assume; note "edited specs: check the diff yourself". Step 4: myseq_lemma with an empty body ✓: "expect longer proofs than needed". Step 5: last line.',
    mo: ['Edit, run, read the errors, edit.', 'What it needs: what you need.', 'It will sometimes cheat.', '--no-cheating refuses the shortcuts.', 'Expect longer proofs than needed.', 'You decide what to prove.'],
    vo: "These habits are what a language model needs too: edit, run Verus, read the errors, repeat. {s1} Give it a coding agent, the vstd source so it finds real lemmas, and a Verus binary it can run. {s2} It will sometimes cheat: an assume, an admit, an external body, an axiom, or a changed spec. {s3} With no-cheating, Verus refuses the shortcuts; changed specs, you check yourself. {s4} Expect longer proofs than needed: this lemma verifies with an empty body. {s5} You decide what to prove; it helps with how.",
    why: 'The same tools and discipline, applied to working with an LLM.',
    svg: () => {
      const cx = 230, cy = 170, r = 78;
      const robot = (x, y) => rect(x - 16, y - 14, 32, 26, 's', 0.2, { rx: 5, sw: 2 }) + `<circle cx="${x - 7}" cy="${y - 2}" r="3" fill="${col('s')}"/><circle cx="${x + 7}" cy="${y - 2}" r="3" fill="${col('s')}"/>` + line(x, y - 14, x, y - 22, 's', { sw: 2 });
      const person = (x, y) => `<circle cx="${x}" cy="${y - 10}" r="8" fill="none" stroke="${col('i')}" stroke-width="2"/>` + path(`M${x - 14} ${y + 16} Q${x} ${y - 4} ${x + 14} ${y + 16}`, 'i', { sw: 2 });
      const CH = ['a coding agent', 'the vstd source', 'a Verus binary to run', 'a cheat check'];
      const CHEAT = ['assume', 'admit', 'external_body', 'axioms', 'edited specs or code'];
      let px = 520, py = 112;
      return hd('With a language model') +
        path(`M${cx + 8} ${cy - r} A${r} ${r} 0 0 1 ${cx + r * 0.8} ${cy + r * 0.55}`, 'pf', { sw: 2.5 }) + path(`M${cx + r * 0.62} ${cy + r * 0.74} A${r} ${r} 0 0 1 ${cx - r * 0.62} ${cy + r * 0.74}`, 'pf', { sw: 2.5 }) +
        path(`M${cx - r * 0.8} ${cy + r * 0.55} A${r} ${r} 0 0 1 ${cx - 8} ${cy - r}`, 'pf', { sw: 2.5 }) +
        rect(cx - 20, cy - 26, 40, 50, 'ex', 0.12, { rx: 4, sw: 2 }) + [0, 1, 2].map(i => line(cx - 12, cy - 14 + i * 12, cx + 12, cy - 14 + i * 12, 'ex', { sw: 2 })).join('') +
        pill(cx - 25, cy - r - 30, 'edit', 'pf', { s: 13, h: 26 }) + pill(cx + r + 2, cy + 30, 'run Verus', 'pf', { s: 13, h: 26 }) + pill(cx - r - 138, cy + 30, 'read the errors', 'pf', { s: 13, h: 26 }) +
        robot(60, 96) + person(400, 100) +
        frag(1, CH.map((c, i) => pill(40 + (i % 2) * 220, 286 + Math.floor(i / 2) * 38, c, 'pf', { s: 14, h: 30, fo: 0.1 })).join('')) +
        frag(2, t(520, 96, 'it will sometimes cheat:', { s: 15, c: 'tr', w: 700 }) + CHEAT.map(c => { const w = pill.width(c, 13, 1); if (px + w > 960) { px = 520; py += 36; } const s = pill(px, py, c, 'tr', { m: 1, s: 13, h: 28 }); px += w + 8; return s; }).join('')) +
        frag(3, tty(508, 196, 452, 112, ['$ verus --no-cheating lemma.rs', [['error: `assume`/`admit` not allowed with `--no-cheating`', 'r']], '    assume(x * x >= 0);', [['    ^^^^^^', 'r']]], { s: 13 }) +
          cap(520, 330, 'edited specifications: check the diff yourself', { s: 14 })) +
        frag(4, rs(40, 376, ['pub proof fn myseq_lemma<A>()', '    ensures', '        forall|s: Seq<A>, v: A, x: A|', '            !s.contains(x) && v != x ==> !s.push(v).contains(x),', '{', '}'], { s: 14, gut: 'pssspp' }) +
          mk(632, 392, true, 'an empty body verifies', { s: 14 }) + cap(632, 418, 'expect longer proofs than needed', { s: 14 })) +
        frag(5, t(632, 470, 'You decide what to prove;', { s: 18, w: 700 }) + t(632, 496, 'it helps with how.', { s: 18, w: 700, c: 'pf' }));
    } });

  /* ============ S13 · Outro ============ */
  add({ s: 13, ti: 'When a true fact won’t go through', b: '4.14',
    tech: 'Three question cards built in turn over the map strip, each lighting its tiles: 1 "A proof fails and it shouldn’t" (check the statement; --expand-errors; assert to ask, assume to test; quantifiers → triggers; x * y → nonlinear_arith or a vstd lemma; bits → bit_vector; equal collections → =~=; recursion → fuel or by (compute)). 2 "rlimit exceeded" (profile the quantifiers; break it into pieces; raise the rlimit only for a big proof). 3 "Flaky" (#[verifier::spinoff_prover]; smaller pieces). Step 4: a gold strip: a specialist mode sees only what you hand it. Step 5: a dark band: the tease line and "Verified Rust · video 4 of 9".',
    mo: ['When a true fact won’t go through:', 'It fails and shouldn’t.', 'rlimit exceeded.', 'Flaky.', 'One rule for the specialists.', 'Everyday Rust has contracts too.'],
    vo: "So, when a true fact won't go through: {s1} Check the statement, and read every note. Ask with assert; test with assume. Quantifiers need triggers; multiplication, nonlinear arith or a lemma; bits, bit vector; collections, tilde-equals; recursion, more unfolding or compute. {s2} If the r-limit runs out, profile, and split the proof. Raise the limit only for a proof that's really big. {s3} If it's flaky, give it its own solver and smaller pieces. {s4} And every specialist sees only what you hand it. {s5} Mutable references, traits, closures and strings: everyday Rust has contracts too, and the same tools prove them.",
    why: 'The checklist, and a true tease.',
    svg: () => {
      const C = (i, f, title, c, items) => frag(f, box(40 + i * 313, 76, 294, 360, c, { fo: 0.05 }) + t(56 + i * 313, 106, title, { s: 17, w: 800, c }) +
        items.map((s, j) => t(56 + i * 313, 138 + j * 30, s, { s: 14 })).join(''));
      return hd('When a true fact won’t go through') +
        C(0, 1, 'Fails, and shouldn’t', 'r', ['check the statement first', 'read every note: --expand-errors', 'assert to ask, assume to test', 'quantifiers → triggers', 'x * y → nonlinear_arith, or vstd', 'bits, truncation → bit_vector', 'equal collections → =~=', 'recursion → more fuel, or compute']) +
        C(1, 2, '“rlimit exceeded”', 'a', ['profile the quantifiers', 'break the proof into pieces', 'raise the rlimit only for a', 'proof that’s really just big']) +
        C(2, 3, 'Flaky', 's', ['breaks when something', 'unrelated changes:', '#[verifier::spinoff_prover]', 'smaller pieces']) +
        frag(4, box(40, 452, 920, 50, 'a', { fo: 0.1 }) + t(500, 484, 'A specialist mode sees only what you hand it.', { a: 'middle', s: 20, w: 700, c: 'a' })) +
        mapStrip('', { W: 1, Q: 1, H: 1, I: 1, E: 1, A: 1, S: 2 }) +
        frag(5, rect(0, 190, 1000, 190, BG, 0.95) + line(0, 190, 1000, 190, 'k') + line(0, 380, 1000, 380, 'k') +
          t(500, 250, 'Mutable references, traits, closures and strings:', { a: 'middle', s: 22, w: 600 }) +
          t(500, 284, 'everyday Rust has contracts too, and the same tools prove them.', { a: 'middle', s: 22, w: 600, c: 'pf' }) +
          t(500, 340, 'True but Unproved  ·  Verified Rust · video 4 of 9', { a: 'middle', s: 17, c: 'd' }));
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
