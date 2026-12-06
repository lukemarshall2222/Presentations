/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 5)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from.
   Code on screen was run with Kani 0.68.0 (CBMC 6.11.0); output is real, cut with "…". */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, check, cross, ring, rs, tty, trust, cbmc, contract, col, n1 } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What to carry in', fam: 'pf' },
    { id: 'S2', name: 'Three stand-ins', fam: 'z' },
    { id: 'S3', name: 'Stubs', fam: 'tr' },
    { id: 'S4', name: 'Function contracts', fam: 'sp' },
    { id: 'S5', name: 'Loop invariants', fam: 'a' },
    { id: 'S6', name: 'Quantifiers', fam: 'ex' },
    { id: 'S7', name: 'Putting it together', fam: 'ok' },
    { id: 'S8', name: 'Outro', fam: 'in' },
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
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const ringAt = f => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const BG = '#111318', CARD = '#1b1f27';
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.rx || 0}" fill="${col(c)}" fill-opacity="${fo}"${o.sw ? ` stroke="${col(o.sc || c)}" stroke-width="${o.sw}"` : ''}${o.dash ? ' stroke-dasharray="6 5"' : ''}/>`;
  const path = (d, c, o = {}) => `<path d="${d}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.2}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>`;
  // code-card geometry (rs): centre y and baseline of line i, x of column c
  const LY = (y, i, s = 14) => n1(y + 9 + i * s * 1.5 + s * 0.75);
  const BL = (y, i, s = 14) => n1(y + 9 + s + i * s * 1.5);
  const CX = (x, c, s = 14) => n1(x + 16 + c * s * 0.6);
  const hlb = (x, y, lines, i, c, s = 14) => rs(x, y, lines, { s, only: 'hl', hl: [i], hc: c });
  // a strike-through line across columns c0 … c0+n of line i
  const strike = (x, y, i, c0, n, s = 14, c = 'r') => line(CX(x, c0, s), LY(y, i, s), CX(x, c0 + n, s), LY(y, i, s), c, { sw: 2.5 });
  const ok = (x, y, s = 24) => check(x, y + s * 0.36, 'g', s);
  const no = (x, y, s = 24) => cross(x, y + s * 0.36, 'r', s);
  // a terminal sized to its rows
  const TT = (x, y, w, rows, o = {}) => { const s = o.s || 13; return tty(x, y, w, n1(30 + rows.length * s * 1.45 + 12), rows, { ...o, s }); };
  TT.h = (n, s = 13) => n1(30 + n * s * 1.45 + 12);
  const CUT = [['…', 'd']];
  const CMD = s => [['$ ', 'd'], [s, 'i']];
  const ERR = m => [['error', 'r'], [': ' + m, 'i']];
  const STA = st => [['  - Status: ', 'p'], [st, st === 'SUCCESS' ? 'g' : st === 'FAILURE' ? 'r' : 'a']];
  const DSC = d => `  - Description: "${d}"`;
  const VER = good => [['VERIFICATION:- ', 'p'], [good ? 'SUCCESSFUL' : 'FAILED', good ? 'g' : 'r']];
  const STUB = s => [['  - Stub: ' + s, 'tr']];
  // a terminal row's baseline (for highlight boxes): row i of a TT at y
  const TRY = (y, i, s = 13) => n1(y + 30 + s + i * s * 1.45);
  const rowbox = (x, y, i, w, c = 'tr', s = 13) => rect(x + 8, TRY(y, i, s) - s - 2, w, s * 1.45 + 3, c, 0.16, { rx: 4, sw: 1.5 });
  // an experimental flag with its padlock
  const ztag = (x, y, flag) => box(x, y, ztag.w(flag), 26, 'tr', { fo: 0.12, rx: 13, sw: 1.5 }) + trust(x + 16, y + 11) + t(x + 30, y + 18, flag, { s: 13, m: 1, c: 'tr', w: 600 });
  ztag.w = flag => n1(flag.length * 7.8 + 44);
  // the lilac cloud of possible values
  const cloud = (cx, cy, rx, ry, items = [], o = {}) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${col('sp')}" fill-opacity=".09" stroke="${col('sp')}" stroke-width="1.5" stroke-dasharray="5 5"/>` +
    items.map(([dx, dy, s, c]) => t(cx + dx, cy + dy, s, { s: o.s || 14, m: o.m !== false, c: c || 'sp', a: 'middle' })).join('') +
    (o.l ? t(cx, cy + ry + 20, o.l, { a: 'middle', s: 14, c: 'sp' }) : '');
  // the loop as a track with the invariant's checkpoint flag
  const track = (cx, cy, r, lbl = 'x >= 1') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col('ex')}" stroke-width="3" opacity=".75"/>` +
    arr(cx - r, cy + 8, cx - r, cy - 10, 'ex') + line(cx, cy - r, cx, cy - r - 36, 'sp', { sw: 2.5 }) +
    `<polygon points="${cx},${cy - r - 36} ${cx + 28},${cy - r - 29} ${cx},${cy - r - 22}" fill="${col('sp')}"/>` + t(cx + 34, cy - r - 24, lbl, { s: 14, m: 1, c: 'sp' });
  const num = (x, y, n, c = 'a') => `<circle cx="${x}" cy="${y}" r="11" fill="${col(c)}" fill-opacity=".2" stroke="${col(c)}" stroke-width="1.8"/>` + t(x, y + 5, String(n), { a: 'middle', s: 13, c, w: 800 });
  // a slow clock
  const clock = (x, y, r = 16, c = 'd') => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col(c)}" stroke-width="2"/>` + line(x, y, x, y - r * 0.7, c, { sw: 2 }) + line(x, y, x + r * 0.5, y + r * 0.2, c, { sw: 2 });
  // a colour bar beside a label
  const tag = (x, y, c, s, o = {}) => rect(x, y - 15, 5, 20, c, 0.9, { rx: 2 }) + t(x + 14, y, s, { s: o.s || 15, c: o.c || c, w: o.w || 600 });
  // log-scale timing bar: t seconds (0.05 s … 300 s ↦ 0 … L px)
  const LX = (sec, L) => n1(8 + L * Math.log10(sec / 0.05) / Math.log10(6000));

  /* ---------------- shared code ---------------- */
  const LOOP = ['#[kani::proof]', 'fn simple_loop() {', '    let mut x: u64 = kani::any_where(|i| *i >= 1);', '', '    while x > 1 {', '        x = x - 1;', '    }', '', '    assert!(x == 1);', '}'];
  const LOOPI = ['#[kani::proof]', 'fn simple_loop_with_loop_contracts() {', '    let mut x: u64 = kani::any_where(|i| *i >= 1);', '', '    #[kani::loop_invariant(x >= 1)]', '    while x > 1 {', '        x = x - 1;', '    }', '', '    assert!(x == 1);', '}'];
  const GCD = ['fn gcd(mut max: u8, mut min: u8) -> u8 {', '    if min > max {', '        std::mem::swap(&mut max, &mut min);', '    }', '', '    let rest = max % min;', '    if rest == 0 { min } else { gcd(min, rest) }', '}'];
  const SIMP = ['fn simplify(num: u8, den: u8) -> (u8, u8) {', '    let g = gcd(num, den);', '    (num / g, den / g)', '}'];
  const FIB = [[233, 144], [144, 89], [89, 55], [55, 34], [34, 21], [21, 13], [13, 8], [8, 5], [5, 3], [3, 2], [2, 1]];
  const ORIG = ['#[kani::loop_invariant(x >= 1)]', 'while x > 1 {', '    x = x - 1;', '}'];
  const DS = ['assert!(x >= 1);        // before the first turn', 'x = kani::any();', 'kani::assume(x >= 1);   // any turn at all', 'if x > 1 {', '    x = x - 1;', '    assert!(x >= 1);    // after one turn', '    kani::assume(false);', '}', 'assert!(x == 1);'];

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Eighteen quintillion turns', b: '5.1',
    tech: 'Left: the countdown harness (teal gutter on harness lines, blue on the loop), line 2 lit lilac; under it the lilac cloud "every u64 from 1 up" with an arrow into the card. Step 1: a terminal at right scrolls "Unwinding loop …simple_loop.0 iteration 1 … 2 … 3 … 5427 … 5428"; a clock "90 s, stopped"; a gold progress bar "2⁶⁴ turns" with a sliver filled. Step 2: the terminal and bar fade; a new run with --default-unwind 10: Check 9 simple_loop.unwind.0 FAILURE "unwinding assertion loop 0", 1 of 9 failed (8 undetermined), VERIFICATION:- FAILED; red FAILED stamp; gold caption "cap: 10 turns".',
    mo: ['The countdown loop, for every u64 from 1 up.', 'Unrolling: 5,428 turns after 90 s, out of 2⁶⁴.', 'Capped at 10: the unwinding assertion fails.'],
    vo: "Here's a loop that counts down. x is any u64 from one upward. The loop takes one off until x is one, and afterwards we assert that x is one. {s1} Kani checks loops by unrolling them: one copy of the body for every turn. This x could be eighteen quintillion, so the loop could run eighteen quintillion times. After ninety seconds, Kani has unrolled five thousand turns, and it's nowhere near the end. {s2} Cap the unrolling at ten turns, and Kani answers at once, and honestly: the unwinding assertion fails. Ten turns weren't enough, and Kani won't pretend they were.",
    why: 'Shows the wall that unrolling hits, which every stand-in in the video gets round.',
    svg: () => {
      const run1 = [CMD('kani simple_loop.rs'), ...[1, 2, 3].map(n => `Unwinding loop …simple_loop.0 iteration ${n} …`), CUT,
        'Unwinding loop …simple_loop.0 iteration 5427 …', 'Unwinding loop …simple_loop.0 iteration 5428 …'];
      const run2 = [CMD('kani simple_loop.rs --default-unwind 10'), CUT, 'Check 9: simple_loop.unwind.0', STA('FAILURE'), DSC('unwinding assertion loop 0'), CUT,
        ' ** 1 of 9 failed (8 undetermined)', VER(false)];
      return hd('A loop that counts down') +
        rs(40, 84, LOOP, { s: 15, gut: 'hhh_eee_hh', hl: [2], hc: 'sp', title: 'simple_loop.rs' }) +
        cloud(250, 440, 200, 56, [[-120, -8, '1'], [-60, 18, '2'], [0, -14, '3'], [60, 14, '…'], [125, -6, '7,301'], [-10, 30, 'u64::MAX']]) +
        t(250, 518, 'every u64 from 1 up', { a: 'middle', s: 15, c: 'sp' }) + arr(250, 382, 250, 336, 'sp') +
        frag(1, fragOut(2, TT(560, 120, 400, run1) + clock(580, 326) + t(606, 332, '90 s, stopped', { s: 15, c: 'd' }) +
          rect(560, 360, 400, 18, 'a', 0.12, { rx: 4, sw: 1.5 }) + rect(560, 360, 3, 18, 'a', 0.9) +
          t(560, 402, '5,428 turns done, out of 2⁶⁴ ≈ 18 quintillion', { s: 15, c: 'a' }))) +
        frag(2, TT(560, 120, 400, run2) + stamp(760, 372, 'FAILED', 'r', { s: 24 }) +
          t(560, 438, 'cap: 10 turns. Not enough, and Kani says so.', { s: 16, c: 'a' }));
    } });

  add({ s: 0, ti: 'One line', b: '5.1',
    tech: 'The same loop. Step 1: a new card slides over it with one more line, #[kani::loop_invariant(x >= 1)] lit lilac on the while; a dim caption under the card notes the two #![feature] lines at the top of the file. Step 2: a terminal at right, kani simple_loop.rs -Z loop-contracts with an orange padlocked -Z tag beside it: … 0 of 56 failed, VERIFICATION:- SUCCESSFUL, Verification Time: 0.04…s; a green SUCCESSFUL stamp and the line "every u64 · no unrolling · 0.04 s". Step 3: a dark band with the title card "Stand-Ins", "Model-Checked Rust · video 5 of 5".',
    mo: ['The countdown loop again.', 'One lilac line: a loop invariant.', 'Every u64, no unrolling: successful.', 'Stand-Ins · Model-Checked Rust · video 5 of 5.'],
    vo: "Now add one line, just above the loop: a loop invariant, saying x is at least one. {s1} Turn on loop contracts with a dash Z flag, and run Kani again. {s2} Successful. For every u64, with no unrolling at all, in a few hundredths of a second. {s3} That line is a stand-in: something smaller than the loop, put in its place, and checked on its own. This video is about stand-ins, for functions and for loops, and what each one costs you.",
    why: 'The promise of the video in one before-and-after, then the title.',
    svg: () => {
      const run = [CMD('kani simple_loop.rs -Z loop-contracts'), CUT, ' ** 0 of 56 failed', VER(true), 'Verification Time: 0.04…s'];
      return hd('One line') +
        rs(40, 84, LOOP, { s: 15, gut: 'hhh_eee_hh' }) +
        frag(1, rs(40, 84, LOOPI, { s: 15, gut: 'hhh_ceee_hh', hl: [4], hc: 'sp' }) +
          cap(40, 376, 'the file also starts with two #![feature] lines', { s: 13 }) +
          t(400, 196, '← the invariant', { s: 15, c: 'sp', w: 600 })) +
        frag(2, TT(560, 120, 400, run) + ztag(560, 270, '-Z loop-contracts') + stamp(780, 350, 'SUCCESSFUL', 'g', { s: 24 }) +
          t(560, 420, 'every u64 · no unrolling · 0.04 s', { s: 17, c: 'g', w: 600 })) +
        frag(3, rect(0, 200, 1000, 170, BG, 0.97) + t(500, 290, 'Stand-Ins', { a: 'middle', s: 60, w: 800 }) +
          t(500, 334, 'Model-Checked Rust · video 5 of 5', { a: 'middle', s: 18, c: 'd' }));
    } });

  /* ============ S1 · What to carry in ============ */
  add({ s: 1, ti: 'What to carry in', b: '5.2',
    tech: 'Four tiles, 2 × 2, built in turn, each with its colour. 1 (teal) A harness: a small #[kani::proof] card; "looks like a test, runs for every input at once". 2 (lilac) Every input: kani::any(), kani::any_where(|i| *i >= 1), and a gold kani::assume(…); a small lilac cloud with one red value picked out; "a failing check: one value from the cloud". 3 (gold) Loops are unrolled: six copies of the body in a strip, a gold cut at #[kani::unwind(6)], "could it still go round? the unwinding assertion fails". 4 (orange) Experimental means -Z: four padlocked tags -Z stubbing, -Z function-contracts, -Z loop-contracts, -Z quantifiers; "attribute without its flag ⇒ error"; a grey note on loop invariants.',
    mo: ['Four things to carry in.', 'A harness.', 'Every input.', 'Loops are unrolled.', 'Experimental means -Z.'],
    vo: "First, four things to carry in. {s1} A proof harness looks like a test, but Kani checks it for every input at once. {s2} Those inputs come from kani any, or kani any where, with a condition, and kani assume narrows them further. When a check fails, Kani picks one input out of all of them, and shows it to you. {s3} Loops are unrolled, up to a bound you set with the kani unwind attribute. If the loop could still go round after the last copy, the unwinding assertion fails. Kani never quietly stops early. {s4} And everything in this video is experimental, so each feature needs its own dash Z flag. Use the attribute without its flag, and Kani stops with an error. Loop invariants are the exception: without their flag, they're silently ignored.",
    why: 'The refresher that lets the video stand alone.',
    svg: () => {
      const tile = (x, y, c, title) => box(x, y, 450, 205, c, { fo: 0.05 }) + t(x + 20, y + 32, title, { s: 19, w: 700, c });
      const strip = [0, 1, 2, 3, 4, 5].map(k => box(60 + k * 62, 400, 54, 40, 'ex', { fo: 0.1, rx: 6, sw: 1.5 }) + t(87 + k * 62, 425, 'x-1', { a: 'middle', s: 13, m: 1, c: 'ex' })).join('');
      return hd('What to carry in') +
        frag(1, tile(40, 110, 'pf', 'A harness') + rs(60, 160, ['#[kani::proof]', 'fn check_it() {', '    // …', '}'], { s: 14, gut: 'hhhh' }) +
          t(270, 200, 'looks like a test,', { s: 16 }) + t(270, 224, 'but runs for every', { s: 16 }) + t(270, 248, 'input at once', { s: 16 })) +
        frag(2, tile(510, 110, 'sp', 'Every input') +
          t(530, 172, 'kani::any()', { s: 14, m: 1, c: 'sp' }) + t(530, 198, 'kani::any_where(|i| *i >= 1)', { s: 14, m: 1, c: 'sp' }) +
          t(530, 224, 'kani::assume(…)', { s: 14, m: 1, c: 'a' }) +
          cloud(870, 190, 62, 38, [[-30, -6, '7'], [18, -14, '42'], [-10, 22, '…'], [30, 14, '9']]) + t(870, 262, '0', { a: 'middle', s: 18, m: 1, c: 'r', w: 700 }) +
          `<circle cx="870" cy="256" r="14" fill="none" stroke="${col('r')}" stroke-width="2"/>` + arr(870, 228, 870, 240, 'r', { h: 8 }) +
          cap(530, 290, 'a failing check: one value, picked out and shown', { s: 14 })) +
        frag(3, tile(40, 325, 'a', 'Loops are unrolled') + strip + line(436, 392, 436, 450, 'a', { sw: 3, dash: 1 }) +
          t(446, 412, '✂', { s: 18, c: 'a' }) + t(60, 388, '#[kani::unwind(6)]', { s: 14, m: 1, c: 'a' }) +
          t(60, 470, 'could it still go round? the unwinding', { s: 15 }) + t(60, 492, 'assertion fails: Kani never quietly stops early', { s: 15 })) +
        frag(4, tile(510, 325, 'tr', 'Experimental means -Z') +
          ztag(530, 372, '-Z stubbing') + ztag(700, 372, '-Z function-contracts') + ztag(530, 406, '-Z loop-contracts') + ztag(730, 406, '-Z quantifiers') +
          t(530, 460, 'attribute without its flag ⇒ error', { s: 15 }) +
          cap(530, 488, 'except loop invariants: without the flag they are', { s: 13 }) + cap(530, 506, 'ignored, and the loop is unrolled as usual', { s: 13 }));
    } });

  /* ============ S2 · Three stand-ins ============ */
  add({ s: 2, ti: 'One idea, three stand-ins', b: '5.3',
    tech: 'A three-row table with column heads "the real thing", "the stand-in", "who checks it". Row 1: a blue rand::random() box → an orange mock_random() box with a padlock; "Stub: you vouch for it; Kani doesn’t check it". Row 2: a blue fn gcd(…) { … } box → a small lilac requires / ensures card; teal ✓ "Function contract: checked once, by its own harness; used at every call". Row 3: a blue while x > 1 { … } box → a lilac "one arbitrary turn" box; teal ✓ "Loop invariant: checked by induction; no bound". Step 4: a lilac chip under the table, "quantifiers: forall! and exists!, one line about every element".',
    mo: ['Put something smaller in its place, and check it separately.', 'Stub.', 'Function contract.', 'Loop invariant.', 'Quantifiers: the words for it.'],
    vo: "Here's the whole idea, used three ways: put something smaller in the code's place, and check the replacement separately. {s1} A stub replaces a function with one you wrote. Kani doesn't check the stub. You vouch for it. {s2} A function contract replaces a function with its promise: what it needs, and what it gives back. Kani checks that promise once, in its own harness, then uses it at every call. {s3} A loop invariant replaces a whole loop with one arbitrary turn of it. Kani checks it by induction, so there's no bound at all. {s4} And quantifiers, for all and exists, are the words that let one line say something about every element. Three stand-ins, and the words to describe them.",
    why: 'The map of the video: one idea, three uses.',
    svg: () => {
      const row = (f, y, real, stand, name, c, who) => frag(f, box(40, y, 240, 70, 'ex', { fo: 0.1, l: real, ls: 15, lm: 1, lc: 'ex' }) + arr(290, y + 35, 324, y + 35, 'd') + stand +
        t(570, y + 28, name, { s: 19, w: 700, c }) + who);
      return hd('One idea, three stand-ins') +
        cap(40, 100, 'the real thing', { s: 14 }) + cap(330, 100, 'the stand-in', { s: 14 }) + cap(570, 100, 'who checks it', { s: 14 }) +
        row(1, 114, 'rand::random()', box(330, 122, 200, 54, 'tr', { fo: 0.12, l: 'mock_random()', ls: 15, lm: 1 }) + trust(516, 134), 'Stub', 'tr',
          trust(582, 157) + t(598, 162, 'you vouch for it; Kani doesn’t check it', { s: 15, c: 'p' })) +
        row(2, 214, 'fn gcd(…) { … }', box(330, 214, 200, 70, 'sp', { fo: 0.08 }) + t(344, 242, 'requires …', { s: 14, m: 1, c: 'sp' }) + t(344, 268, 'ensures …', { s: 14, m: 1, c: 'sp' }),
          'Function contract', 'sp', t(582, 264, '✓', { a: 'middle', s: 20, c: 'pf', w: 800 }) + t(598, 262, 'checked once, by its own harness; used at every call', { s: 15, c: 'p' })) +
        row(3, 314, 'while x > 1 { … }', box(330, 322, 200, 54, 'sp', { fo: 0.12, l: 'one arbitrary turn', ls: 15 }), 'Loop invariant', 'sp',
          t(582, 364, '✓', { a: 'middle', s: 20, c: 'pf', w: 800 }) + t(598, 362, 'checked by induction; no bound', { s: 15, c: 'p' })) +
        frag(4, pill(40, 430, 'quantifiers: forall! and exists!, one line about every element', 'sp', { s: 16, h: 40 }) +
          t(40, 510, 'Three stand-ins, and the words to describe them.', { s: 20, w: 700 }));
    } });

  /* ============ S3 · Stubs ============ */
  add({ s: 3, ti: 'Why stub', b: '5.4',
    tech: 'Three panels in a row. 1: a blue function box "fn read_clock()" holding "unsafe { asm!(…) }" and a big grey "?": "Kani can’t model it". 2: a blue function "fn parse(bytes)" with a long tail of grey code bars and a slow clock: "Kani can model it, slowly". 3: a blue function "fn sort(v)" with a green ✓ on it: "checked somewhere else". Step 4: an orange padlocked "stub" box slides over each original; a closing line under all three.',
    mo: ['Three reasons to swap a function out.', 'Kani can’t model it.', 'Kani can model it, slowly.', 'Already checked somewhere else.', 'A stub slides over each: one swap, one harness.'],
    vo: "Why would you swap a function out? There are three reasons. {s1} Kani can't model it at all: inline assembly, say. {s2} Kani can model it, but slowly: deserialization code, say, with a long tail of branches for every format it accepts. {s3} Or it's already been checked somewhere else, and you'd rather not pay for it again. {s4} In each case, you write a simpler function, and tell Kani to use it instead. That's a stub, or a mock: one function swapped for another, for one harness, while Kani checks it.",
    why: 'Motivates stubs before the syntax.',
    svg: () => {
      const P = [40, 357, 674];
      const bars = [0, 1, 2, 3, 4, 5, 6].map(k => rect(P[1] + 40, 200 + k * 12, 60 + ((k * 53) % 130), 5, 'ex', 0.35, { rx: 2 })).join('');
      const over = x => box(x + 14, 190, 262, 80, 'tr', { fo: 1, fill: '#33251d', l: 'stub', ls: 20 }) + trust(x + 254, 208);
      return hd('Why stub') +
        frag(1, box(P[0], 140, 290, 140, 'ex', { fo: 0.08 }) + t(P[0] + 18, 176, 'fn read_clock()', { s: 15, m: 1, c: 'ex' }) +
          t(P[0] + 18, 210, 'unsafe { asm!(…) }', { s: 15, m: 1 }) + t(P[0] + 245, 250, '?', { a: 'middle', s: 40, c: 'd', w: 800 }) +
          t(P[0] + 145, 320, 'Kani can’t model it', { a: 'middle', s: 17, w: 600 }) + cap(P[0] + 145, 344, 'inline assembly', { a: 'middle', s: 14 })) +
        frag(2, box(P[1], 140, 290, 140, 'ex', { fo: 0.08 }) + t(P[1] + 18, 176, 'fn parse(bytes)', { s: 15, m: 1, c: 'ex' }) + bars + clock(P[1] + 250, 240, 18) +
          t(P[1] + 145, 320, 'Kani can model it, slowly', { a: 'middle', s: 17, w: 600 }) + cap(P[1] + 145, 344, 'deserialization', { a: 'middle', s: 14 })) +
        frag(3, box(P[2], 140, 290, 140, 'ex', { fo: 0.08 }) + t(P[2] + 18, 176, 'fn sort(v)', { s: 15, m: 1, c: 'ex' }) + t(P[2] + 18, 210, '// …', { s: 15, m: 1, c: 'd' }) +
          check(P[2] + 240, 258, 'g', 40) + t(P[2] + 145, 320, 'checked somewhere else', { a: 'middle', s: 17, w: 600 }) + cap(P[2] + 145, 344, 'don’t pay for it twice', { a: 'middle', s: 14 })) +
        frag(4, P.map(over).join('') +
          t(500, 430, 'A stub (or mock): one function swapped for another,', { a: 'middle', s: 21, w: 700 }) +
          t(500, 462, 'for one harness, while Kani checks it.', { a: 'middle', s: 21, w: 700, c: 'tr' }));
    } });

  const RANDH = ['#[cfg(kani)]', '#[kani::proof]', '+2#[kani::stub(rand::random, mock_random)]', 'fn encrypt_then_decrypt_is_identity() {', '    let data: u32 = kani::any();', '    let encryption_key: u32 = rand::random();', '    let encrypted_data = data ^ encryption_key;', '    let decrypted_data = encrypted_data ^ encryption_key;', '    assert_eq!(data, decrypted_data);', '}'];
  add({ s: 3, ti: 'Stubbing rand', b: '5.4',
    tech: 'Left: the XOR harness (src/main.rs of a crate on rand 0.8), the rand::random() call lit gold. Step 1: a full-width terminal at the bottom: cargo kani --harness unstubbed (same body, no stub), …, red "error: internal compiler error: Kani unexpectedly panicked …"; caption "Kani can’t get through rand’s code". Step 2: the error fades; the orange-bordered stub card mock_random (with padlock) appears at right and the #[kani::stub(rand::random, mock_random)] line types in on the harness. Step 3: the terminal runs cargo kani -Z stubbing --harness encrypt_then_decrypt_is_identity: Checking harness …, "- Stub: rand :: random -> mock_random" boxed in orange, …, Check 1 … SUCCESS … "assertion failed: data == decrypted_data", …, VERIFICATION:- SUCCESSFUL; green stamp. Step 4: caption at right: a random key can be any u32, and so can kani::any(): a fair swap.',
    mo: ['Encrypt, decrypt, compare: the key from rand::random().', 'No stub: Kani can’t get through rand.', 'A stub, and the attribute that swaps it in.', 'Stub line first, then SUCCESS.', 'A fair swap.'],
    vo: "Here's a harness that encrypts some data by XOR-ing it with a random key, decrypts it the same way, and checks it gets the data back. The key comes from rand's random function. {s1} Run Kani on it, and it doesn't get as far as checking. Kani can't get through rand's code, and the build stops with an internal compiler error. {s2} So stub it. Write mock random, which just returns kani any. Then add the kani stub attribute: in this harness, replace rand's random with mock random. {s3} Run it with dash Z stubbing. Before anything else, Kani tells you which stubs it used. Then one check, and it holds. {s4} Is the swap fair? A random key can be any u32, and so can kani any. So nothing the real function could return has been left out.",
    why: 'The first stub, end to end, on a real crate.',
    svg: () => {
      const run1 = [CMD('cargo kani --harness unstubbed'), CUT, ERR('internal compiler error: Kani unexpectedly panicked …')];
      const run2 = [CMD('cargo kani -Z stubbing --harness encrypt_then_decrypt_is_identity'), 'Checking harness encrypt_then_decrypt_is_identity...', STUB('rand :: random -> mock_random'), CUT,
        'Check 1: encrypt_then_decrypt_is_identity.assertion.1', STA('SUCCESS'), DSC('assertion failed: data == decrypted_data'), CUT, VER(true)];
      return hd('Stubbing rand') +
        rs(30, 84, RANDH, { s: 14, gut: 'hhhhhhhhhh', hl: [5], hc: 'a', title: 'src/main.rs' }) +
        frag(1, fragOut(2, TT(30, 330, 930, run1) + t(30, 470, 'Kani can’t get through rand’s code.', { s: 18, c: 'r', w: 600 }) +
          cap(30, 496, 'harness unstubbed: the same body, with no stub', { s: 14 }))) +
        frag(2, rs(560, 120, ['#[cfg(kani)]', 'fn mock_random<T: kani::Arbitrary>() -> T {', '    kani::any()', '}'], { s: 14, bc: 'tr', title: 'the stub' }) +
          trust(630, 108) + t(400, 135, '← swap', { s: 15, c: 'tr', w: 600 })) +
        frag(3, TT(30, 330, 930, run2) + rowbox(30, 330, 2, 322) + stamp(790, 470, 'SUCCESSFUL', 'g', { s: 22 }) +
          t(372, TRY(330, 2), '← stubs first, before any result', { s: 14, c: 'tr', w: 600 })) +
        frag(4, t(560, 262, 'A random key can be any u32,', { s: 17 }) + t(560, 288, 'and so can kani::any(): a fair swap.', { s: 17, c: 'sp' }));
    } });

  const K42 = ['fn always_42<T: From<u8>>() -> T {', '    T::from(42)', '}', '', '#[kani::proof]', '#[kani::stub(rand::random, always_42)]', 'fn key_is_never_zero() {', '    let encryption_key: u32 = rand::random();', '    assert!(encryption_key != 0);', '}'];
  add({ s: 3, ti: 'Pause: a stub that says 42', b: '5.4',
    tech: 'Left: always_42 (orange-bordered card) and the harness key_is_never_zero with #[kani::stub(rand::random, always_42)]. Right: the question in amber, "A real random u32 can be 0. What does Kani report?". ' + PAUSE + ' Step 2: a terminal at right: cargo kani -Z stubbing --harness key_is_never_zero, "- Stub: rand :: random -> always_42", …, 0 of 1 failed, VERIFICATION:- SUCCESSFUL; green stamp. Step 3: the stamp gets an orange outline and the stub line an orange box; two lines: "Kani checked the harness against the stub, not against rand. The stub said 42, so the key is never 0." Step 4: all that fades; the stub line in the card is rewritten to mock_random; a new terminal: key_is_never_zero_any … Check 1 … FAILURE … "assertion failed: encryption_key != 0", VERIFICATION:- FAILED; a lilac cloud under the card with a red 0 picked out; red FAILED stamp; orange caption "A stub must be able to return anything the real function could."',
    mo: ['A stub that always returns 42. What does Kani report?', 'Pause: 4 s.', 'SUCCESSFUL.', 'Checked against the stub, not rand.', 'Back to mock_random: 0 is found, FAILED.'],
    vo: "Now a second stub. always 42 ignores everything, and returns forty-two, every time. This harness uses it in place of rand's random, and asserts that the key is never zero. A real random u32 can certainly be zero. So what does Kani report? {s1} <gap 4> {s2} Successful. {s3} And that's correct, for what Kani was asked. It checked your harness against the stub, not against rand, and it printed the stub it used, right at the top. The stub said forty-two, so the key is never zero. {s4} Swap mock random back in, and every u32 is possible again. Kani picks out zero, and the assertion fails. So a stub must be able to return anything the real function could. Kani trusts it completely.",
    why: 'Pause beat 1: a stub hides values, and Kani believes it.',
    svg: () => {
      const runA = [CMD('cargo kani -Z stubbing --harness key_is_never_zero'), STUB('rand :: random -> always_42'), CUT, ' ** 0 of 1 failed', VER(true)];
      const runB = [CMD('cargo kani -Z stubbing --harness key_is_never_zero_any'), STUB('rand :: random -> mock_random'), CUT, 'Check 1: key_is_never_zero_any.assertion.1',
        STA('FAILURE'), DSC('assertion failed: encryption_key != 0'), VER(false)];
      const w = rs.size(K42, 15).w;
      return hd('Your turn') + rs(40, 84, K42, { s: 15, gut: '____hhhhhh', title: 'always_42: a stub that ignores everything' }) +
        rect(40, 84, w, 76, 'tr', 0.06, { rx: 10, sw: 1.5 }) +
        fragOut(4, t(720, 150, 'A real random u32 can be 0.', { a: 'middle', s: 21 }) + t(720, 192, 'What does Kani report?', { a: 'middle', s: 27, c: 'a', w: 700 })) +
        ringAt(1) +
        frag(2, fragOut(4, TT(490, 222, 470, runA) + stamp(800, 410, 'SUCCESSFUL', 'g', { s: 22 }))) +
        frag(3, fragOut(4, rowbox(490, 222, 1, 304) + `<rect x="700" y="383" width="200" height="54" rx="8" fill="none" stroke="${col('tr')}" stroke-width="3" transform="rotate(-7 800 410)"/>` +
          t(490, 474, 'Kani checked the harness against the stub, not rand.', { s: 16 }) +
          t(490, 500, 'The stub said 42, so the key is never 0.', { s: 16, c: 'tr' }))) +
        frag(4, rect(52, LY(84, 5, 15) - 12, w - 15, 24, CARD, 1) + t(56, BL(84, 5, 15), '#[kani::stub(rand::random, mock_random)]', { s: 15, m: 1, c: 'tr' }) +
          TT(490, 120, 470, runB) +
          cloud(250, 400, 190, 50, [[-120, 6, '7'], [-60, -16, '1,000'], [40, 18, '42'], [120, -6, '…']]) +
          `<circle cx="250" cy="400" r="17" fill="none" stroke="${col('r')}" stroke-width="2.5"/>` + t(250, 407, '0', { a: 'middle', s: 20, m: 1, c: 'r', w: 800 }) +
          stamp(780, 380, 'FAILED', 'r', { s: 24 }) +
          t(40, 516, 'A stub must be able to return anything the real function could.', { s: 20, c: 'tr', w: 700 }));
    } });

  add({ s: 3, ti: 'Stubs that don’t fit', b: '5.4',
    tech: 'Top: two cards, rand::random’s signature (pub fn random<T>() -> T where Standard: Distribution<T>) and the stub’s (fn mock_random<T: kani::Arbitrary>() -> T). Step 1: a four-row checklist ticks: same number of parameters (0 = 0), same parameter types, same return type (T = T), same number of generic parameters (1 = 1; names may differ); a dim fifth row on trait bounds. Steps 2–4: a terminal fills one real error at a time, each with a dim label at right: failed to resolve `no_such_stub` (stub doesn’t exist); duplicate stub mapping (two stubs, one function); Cannot stub `original` by `wrong` / Expected type `u32` for parameter 1, but found `u64` (wrong type). Closing line under it.',
    mo: ['The original and the stub.', 'Four things must match.', 'A stub that doesn’t exist.', 'Two stubs for one function.', 'A parameter of the wrong type: all compile errors.'],
    vo: "A stub has to fit the function it replaces: {s1} the same number of parameters, the same parameter types, the same return type, and the same number of generic parameters, though their names may differ. Trait bounds may differ too, as long as every call can meet the stub's. mock random needs T to be arbitrary, and u32 is. {s2} Name a stub that doesn't exist, and Kani can't resolve it. {s3} Map one function to two stubs on the same harness, and that's a duplicate. {s4} Take a u64 where the original takes a u32, and Kani tells you exactly which parameter is wrong. These are all compile errors. Kani refuses a stub that doesn't fit, before it checks anything.",
    why: 'Stub compatibility, and the errors you get without it.',
    svg: () => {
      const rows = ['same number of parameters', 'same parameter types', 'same return type', 'same number of generic parameters'];
      const notes = ['0 = 0', '(none)', 'T = T', '1 = 1, names may differ'];
      const errs = [ERR('failed to resolve `no_such_stub`: unable to find `no_such_stub` inside module …'), ERR('duplicate stub mapping: original mapped to one and two'),
        ERR('Cannot stub `original` by `wrong`.'), '        - Expected type `u32` for parameter 1, but found `u64`'];
      const y0 = 378;
      return hd('A stub has to fit') +
        rs(40, 120, ['pub fn random<T>() -> T', '    where Standard: Distribution<T>'], { s: 15, gut: 'ee', title: 'rand::random' }) +
        rs(480, 120, ['fn mock_random<T: kani::Arbitrary>() -> T'], { s: 15, bc: 'tr', title: 'the stub' }) +
        frag(1, rows.map((r, i) => t(60, 232 + i * 26, '✓', { s: 18, c: 'g', w: 800 }) + t(86, 232 + i * 26, r, { s: 16 }) + t(440, 232 + i * 26, notes[i], { s: 15, c: 'd', m: 1 })).join('') +
          cap(86, 340, 'trait bounds may differ, if every call meets the stub’s: u32 is Arbitrary', { s: 14 })) +
        frag(2, TT(40, y0, 920, errs, { f: [0, 3, 4, 4] })) +
        frag(2, t(940, TRY(y0, 0), 'stub doesn’t exist', { a: 'end', s: 13, c: 'd' })) +
        frag(3, t(940, TRY(y0, 1), 'two stubs, one function', { a: 'end', s: 13, c: 'd' })) +
        frag(4, t(940, TRY(y0, 3), 'u64 where u32 is expected', { a: 'end', s: 13, c: 'd' }) +
          t(40, 530, 'Compile errors: Kani refuses a stub that doesn’t fit, before it checks anything.', { s: 18, w: 600 }));
    } });

  add({ s: 3, ti: 'What else can be stubbed', b: '5.4',
    tech: 'Three rows. 1: an extern "C" block declaring my_c_function and #[kani::stub(my_c_function, my_c_function_stub)]; at right "C and system calls" and the printed line "- Stub: my_c_function -> my_c_function_stub". 2: #[kani::stub(<MyType as MyTrait>::method, stub_method)] and stub_method; at right "trait methods, by full path, even behind dyn"; the printed "- Stub: < MyType as MyTrait > :: method -> stub_method" under the card. 3: kani::stub_set!(io_stubs, stub(std::fs::read, mock_read), stub(std::fs::write, mock_write)) and #[kani::use_stub_set(io_stubs)]; at right "a named group of stubs, for many harnesses" and the two printed stub lines. Step 4: a grey line along the bottom.',
    mo: ['More things can be stubbed.', 'extern "C" functions.', 'Trait methods.', 'Stub sets.', 'Functions and methods only.'],
    vo: "A few more things can be stubbed. {s1} Functions with no Rust body at all: an extern C function, like a system call, can be stubbed with a Rust one. {s2} Trait methods, named by their full path: this type, as this trait, then the method. That works even when the call goes through dyn. {s3} And when many harnesses need the same stubs, a stub set gives the group a name, and each harness uses it with one attribute. {s4} Only functions and methods can be stubbed, though, not types or macros. And while you can stub a private method, it's brittle. It breaks when the code changes.",
    why: 'The reach of stubbing, in one frame.',
    svg: () => hd('What else can be stubbed') +
      frag(1, rs(40, 84, ['extern "C" {', '    fn my_c_function(input: u32) -> u32;', '}', '#[kani::stub(my_c_function, my_c_function_stub)]'], { s: 14, gut: 'eeeh' }) +
        tag(560, 120, 'tr', 'C and system calls', { s: 17 }) + t(560, 150, '- Stub: my_c_function -> my_c_function_stub', { s: 13, m: 1, c: 'tr' })) +
      frag(2, rs(40, 206, ['#[kani::stub(<MyType as MyTrait>::method, stub_method)]', 'fn stub_method(_x: &MyType) -> u32 { 42 }'], { s: 14, gut: 'h_' }) +
        t(54, 290, '- Stub: < MyType as MyTrait > :: method -> stub_method', { s: 13, m: 1, c: 'tr' }) +
        tag(600, 230, 'tr', 'trait methods', { s: 17 }) + cap(614, 254, 'by full path, even behind dyn', { s: 15 })) +
      frag(3, rs(40, 318, ['kani::stub_set!(io_stubs,', '    stub(std::fs::read, mock_read),', '    stub(std::fs::write, mock_write),', ');', '#[kani::use_stub_set(io_stubs)]'], { s: 14, gut: 'hhhhh' }) +
        tag(440, 350, 'tr', 'stub sets', { s: 17 }) + cap(454, 374, 'a named group of stubs, for many harnesses', { s: 15 }) +
        t(454, 404, '- Stub: std :: fs :: read -> mock_read', { s: 13, m: 1, c: 'tr' }) + t(454, 424, '- Stub: std :: fs :: write -> mock_write', { s: 13, m: 1, c: 'tr' })) +
      frag(4, t(40, 486, 'Functions and methods only: not types or macros.', { s: 17 }) +
        cap(40, 512, 'Stubbing a private method works, but breaks when the code changes.', { s: 15 })) });

  /* ============ S4 · Function contracts ============ */
  add({ s: 4, ti: 'Every caller pays', b: '5.5',
    tech: 'Left: gcd (blue, Euclid’s algorithm, recursive) and simplify, which divides num and den by their gcd. Step 1: a staircase of calls at right, gcd(233, 144) → gcd(144, 89) → … → gcd(2, 1), eleven steps, with "11 calls deep: the worst case for u8". Step 2: under the cards, "checking simplify for every nonzero num, den", and a first bar: no bound, grey, running off to an arrow, "still unrolling after 2 min". Step 3: a gold bar #[kani::unwind(14)], "≈ 4 s", and an empty dashed third slot "?". Log scale noted.',
    mo: ['gcd, and a caller.', 'Eleven calls deep.', 'No bound: still unrolling after 2 minutes.', 'unwind(14): about 4 s; a third slot, empty.'],
    vo: "gcd finds the greatest common divisor of two bytes, by Euclid's algorithm, calling itself on smaller and smaller pairs. simplify divides a fraction's top and bottom by their gcd. {s1} For bytes, the worst case is two neighbouring Fibonacci numbers: gcd of two thirty-three and a hundred and forty-four goes eleven calls deep. Kani has to unroll every one of them, for every pair. {s2} So check simplify for every nonzero pair, with no bound, and after two minutes, Kani is still unrolling the recursion. {s3} Bound it at fourteen, and it takes about four seconds. And every caller of gcd pays that again, every time.",
    why: 'The cost a contract removes.',
    svg: () => {
      const L = 520;
      const bar = (f, y, lbl, w, c, txt, o = {}) => frag(f, t(40, y, lbl, { s: 14, m: 1, c: o.lc || c }) + (o.dash ? rect(330, y - 14, L, 20, 'd', 0, { rx: 4, sw: 1.5, dash: 1 }) : rect(330, y - 14, w, 20, c, 0.5, { rx: 4 })) +
        (o.arrow ? arr(330 + w, y - 4, 330 + w + 30, y - 4, c) : '') + t(o.tx || 340 + w + (o.arrow ? 40 : 8), y + 1, txt, { s: 14, c: o.tc || c, w: 600 }));
      return hd('Every caller pays') +
        rs(40, 84, GCD, { s: 14, gut: 'eeeeeeee' }) + rs(40, 290, SIMP, { s: 14, gut: 'eeee' }) +
        frag(1, FIB.map(([a, b], k) => t(500 + k * 30, 140 + k * 23, `gcd(${a}, ${b})`, { s: 13, m: 1, c: k ? 'ex' : 'i' }) +
          (k ? line(500 + k * 30 - 14, 128 + k * 23 - 16, 500 + k * 30 - 6, 128 + k * 23 - 6, 'd', { sw: 1.5 }) : '')).join('') +
          t(720, 150, '11 calls deep:', { s: 16, c: 'a', w: 700 }) + t(720, 172, 'the worst case for u8', { s: 15, c: 'a' })) +
        frag(2, cap(40, 420, 'checking simplify for every nonzero num, den', { s: 14 })) +
        bar(2, 456, 'no bound', 300, 'd', 'still unrolling after 2 min', { arrow: 1, tc: 'p' }) +
        bar(3, 492, '#[kani::unwind(14)]', LX(4, L), 'a', '≈ 4 s') +
        bar(3, 528, '?', 0, 'd', '', { dash: 1 }) +
        frag(3, cap(960, 420, 'log scale', { a: 'end', s: 13 }));
    } });

  const GCDC = ['+1#[kani::requires(min != 0 && max != 0)]', '+1#[kani::ensures(|result| *result != 0 && max % *result == 0 && min % *result == 0)]', '+3#[kani::recursion]', ...GCD];
  add({ s: 4, ti: 'The contract', b: '5.5',
    tech: 'Top: gcd’s card. Step 1: #[kani::requires(min != 0 && max != 0)] and #[kani::ensures(|result| *result != 0 && max % *result == 0 && min % *result == 0)] type in above it (lilac gutter). Step 2: the contract card below (blue signature strip; lilac requires row; ensures rows), with "what callers must promise" beside requires and "what gcd promises back" beside ensures. Step 3: #[kani::recursion] types in, with a teal tag "needed because gcd calls itself". Step 4: a gold note at right: inside gcd’s own check, requires narrows the inputs, like assume: max % min never sees 0.',
    mo: ['gcd, with no contract yet.', 'requires and ensures.', 'Read it as a card.', 'recursion: gcd calls itself.', 'Inside gcd’s own check, requires acts like assume.'],
    vo: "A function contract says what gcd guarantees, so its callers don't have to look inside. {s1} It's two attributes. Requires: min and max are both nonzero. Ensures: the result is nonzero, and it divides both inputs. The ensures is a closure. It gets the result, and checks it against the inputs. {s2} Read it as a card. The top half is what callers must promise. The bottom half is what gcd promises back. {s3} One more attribute. gcd calls itself, and a recursive function with a contract needs the kani recursion attribute. {s4} Inside gcd's own check, the requires narrows the inputs, just like assume. Kani never tries a zero, so max mod min can't divide by zero.",
    why: 'Introduces requires, ensures and recursion as a card.',
    svg: () => hd('A contract for gcd') +
      rs(40, 84, GCDC, { s: 14, gut: 'cch' + 'eeeeeeee' }) +
      frag(3, t(232, BL(84, 2), '← needed because gcd calls itself', { s: 14, c: 'pf', w: 600 })) +
      frag(2, contract(40, 350, 'fn gcd(max: u8, min: u8) -> u8', ['min != 0 && max != 0'], ['|result| *result != 0', '    && max % *result == 0', '    && min % *result == 0'], { w: 420, s: 14 }) +
        t(476, 416, '← what callers must promise', { s: 16, c: 'sp', w: 600 }) + t(476, 484, '← what gcd promises back', { s: 16, c: 'sp', w: 600 })) +
      frag(4, box(720, 360, 240, 110, 'a', { fo: 0.1, rx: 6 }) + t(734, 386, 'Inside gcd’s own check,', { s: 15, c: 'a' }) +
        t(734, 408, 'requires narrows the', { s: 15 }) + t(734, 430, 'inputs, like assume:', { s: 15 }) + t(734, 452, 'max % min never sees 0', { s: 14, m: 1, c: 'a' })) });

  const CHK = ['#[kani::proof_for_contract(gcd)]', 'fn check_gcd() {', '    let max: u8 = kani::any();', '    let min: u8 = kani::any();', '    gcd(max, min);', '}'];
  add({ s: 4, ti: 'Checking the contract', b: '5.5',
    tech: 'Left: the #[kani::proof_for_contract(gcd)] harness (teal), and below it gcd’s requires line in a small card. Right: two lilac clouds, max and min, flow through a gold "requires" gate (a 0 stopped at it) into the CBMC box. Step 1: terminal: kani gcd.rs -Z function-contracts, …, 0 of 346 failed (5 unreachable), VERIFICATION:- SUCCESSFUL; green stamp; "≈ 12 s". Step 2: the requires line is struck red ("deleted"); a red 0 passes the gate to "max % min"; terminal: Check 85: gcd::{closure#0}::{closure#1}::{closure#1}.assertion.1 FAILURE "attempt to calculate the remainder with a divisor of zero", VERIFICATION:- FAILED; red stamp. Step 3: the strike goes, the first terminal and green stamp return; a closing line.',
    mo: ['A short harness: the contract does the talking.', 'Every nonzero pair: 0 of 346 failed.', 'Without requires: a divisor of zero.', 'Put it back: green.'],
    vo: "To check the contract, write a harness with the kani proof for contract attribute, naming gcd. The harness is short: two arbitrary bytes, and one call. The contract does the talking. {s1} Kani assumes the requires, so a zero never gets in. It runs the body for every other pair, and checks the ensures on every result. Three hundred and forty-six checks, none failed, in about twelve seconds. {s2} Delete the requires line, and a zero gets through to max mod min. Kani reports a remainder with a divisor of zero. {s3} Put it back, and it's green again. The body has been checked against the card, for every pair, once.",
    why: 'proof_for_contract: the stand-in is itself checked.',
    svg: () => {
      const runA = [CMD('kani gcd.rs -Z function-contracts'), CUT, ' ** 0 of 346 failed (5 unreachable)', VER(true)];
      const runB = [CMD('kani gcd.rs -Z function-contracts'), CUT, 'Check 85: gcd::{closure#0}::{closure#1}::{closure#1}.assertion.1', STA('FAILURE'),
        DSC('attempt to calculate the remainder with a divisor of zero'), CUT, VER(false)];
      const okA = () => TT(40, 330, 920, runA) + stamp(800, 400, 'SUCCESSFUL', 'g', { s: 22 }) + t(560, TRY(330, 2), '≈ 12 s', { s: 15, c: 'd' });
      return hd('Checking the contract') +
        rs(40, 84, CHK, { s: 16, gut: 'hhhhhh' }) +
        rs(40, 272, ['#[kani::requires(min != 0 && max != 0)]'], { s: 14, gut: 'c', title: 'gcd’s requires' }) +
        cloud(470, 150, 48, 30, [[0, 5, 'max']]) + cloud(470, 228, 48, 30, [[0, 5, 'min']]) +
        arr(520, 160, 572, 182, 'sp') + arr(520, 218, 572, 196, 'sp') +
        line(586, 140, 586, 240, 'a', { sw: 4, dash: 1 }) + t(586, 262, 'requires', { a: 'middle', s: 13, c: 'a', m: 1 }) +
        fragOut(2, t(566, 132, '0', { a: 'middle', s: 16, m: 1, c: 'a', w: 700 })) + arr(600, 189, 640, 189, 'd') + cbmc(646, 150, { w: 120, h: 78 }) +
        frag(1, fragOut(2, okA())) +
        frag(2, fragOut(3, strike(40, 272, 0, 0, 39) + t(420, 300, 'deleted', { s: 14, c: 'r', w: 700 }) +
          t(612, 140, '0', { a: 'middle', s: 18, m: 1, c: 'r', w: 800 }) + arr(624, 136, 690, 120, 'r') + t(696, 124, 'max % min', { s: 14, m: 1, c: 'r' }) +
          TT(40, 330, 920, runB) + stamp(800, 420, 'FAILED', 'r', { s: 24 }))) +
        frag(3, okA() + t(40, 500, 'The body is checked against the card, for every pair, once.', { s: 19, w: 600 }));
    } });

  const SIMPH = ['#[kani::proof]', '+1#[kani::stub_verified(gcd)]', 'fn check_simplify() {', '    let num: u8 = kani::any();', '    let den: u8 = kani::any();', '    kani::assume(num != 0 && den != 0);', '    let (n, d) = simplify(num, den);', '    assert!(n != 0 && d != 0);', '}'];
  add({ s: 4, ti: 'The swap: stub_verified', b: '5.5',
    tech: 'Left: the caller’s harness check_simplify (two nonzero bytes, simplify, assert neither result is 0). Right: eleven small blue "gcd" boxes in a row, "every call to gcd, unrolled". Step 1: #[kani::stub_verified(gcd)] types in; two padlocked tags -Z function-contracts and -Z stubbing. Step 2: the row of boxes collapses into gcd’s contract card (lilac); terminal: kani simplify.rs -Z function-contracts -Z stubbing, Checking harness check_simplify..., "- Verified stub: …::gcd" (lilac box), …, 0 of 231 failed (8 unreachable), VERIFICATION:- SUCCESSFUL. Step 3: bottom left, the three timing bars from the cost frame: no bound (still unrolling after 2 min), unwind(14) ≈ 4 s, stub_verified ≈ 0.1 s (teal, filled now); a closing line.',
    mo: ['The caller’s harness: gcd unrolled at every call.', 'stub_verified(gcd), with two flags.', 'gcd replaced by its contract: SUCCESSFUL.', 'About 0.1 s: a promise with a receipt.'],
    vo: "Here's the caller's harness: two nonzero bytes, simplify them, and check that neither result is zero. Every call to gcd in it would be unrolled. {s1} Add the kani stub verified attribute, naming gcd. Run it with two flags: dash Z function-contracts, and dash Z stubbing as well. {s2} Now every call to gcd is replaced by its contract. Kani prints the verified stub at the top, then: successful. {s3} In about a tenth of a second, where unrolling took four, or never finished. A stub you vouch for is a promise. A verified stub is a promise with a receipt: the proof for contract harness, which has to exist for this to work.",
    why: 'stub_verified: the contract stands in at every call.',
    svg: () => {
      const run = [CMD('kani simplify.rs -Z function-contracts -Z stubbing'), 'Checking harness check_simplify...', [['  - Verified stub: …::gcd', 'sp']], CUT, ' ** 0 of 231 failed (8 unreachable)', VER(true)];
      const L = 330;
      const bar = (y, lbl, w, c, txt, o = {}) => t(40, y, lbl, { s: 14, m: 1, c: o.lc || c }) + rect(40, y + 8, w, 16, c, 0.5, { rx: 4 }) +
        (o.arrow ? arr(40 + w, y + 16, 40 + w + 24, y + 16, c) : '') + t(o.arrow ? 40 + w + 30 : 48 + w, y + 21, txt, { s: 14, c: o.tc || c, w: 600 });
      return hd('The swap') +
        rs(40, 84, SIMPH, { s: 15, gut: 'hhhhhhhhh' }) +
        fragOut(2, FIB.map((_, k) => box(470 + k * 42, 200, 36, 30, 'ex', { fo: 0.12, rx: 5, sw: 1.5, l: 'gcd', ls: 12, lm: 1 })).join('') +
          cap(470, 254, 'every call to gcd, unrolled', { s: 14 })) +
        frag(1, ztag(470, 130, '-Z function-contracts') + ztag(470 + ztag.w('-Z function-contracts') + 12, 130, '-Z stubbing')) +
        frag(2, contract(470, 176, 'fn gcd(max: u8, min: u8) -> u8', ['min != 0 && max != 0'], ['|result| …'], { w: 330, s: 14 }) +
          t(812, 260, '← its contract', { s: 14, c: 'sp', w: 600 }) +
          TT(470, 330, 490, run) + rowbox(470, 330, 2, 210, 'sp')) +
        frag(3, bar(330, 'no bound', 230, 'd', '2 min +', { arrow: 1, tc: 'p' }) + bar(380, '#[kani::unwind(14)]', LX(4, L), 'a', '≈ 4 s') +
          bar(430, '#[kani::stub_verified(gcd)]', LX(0.1, L), 'pf', '≈ 0.1 s') +
          t(40, 518, 'A verified stub is a promise with a receipt: the proof_for_contract harness.', { s: 18, w: 600 }));
    } });

  const NOA = ['#[kani::proof]', '#[kani::stub_verified(gcd)]', 'fn check_simplify_no_assume() {', '    let num: u8 = kani::any();', '    let den: u8 = kani::any();', 'd|    kani::assume(num != 0 && den != 0);', '    let (n, d) = simplify(num, den);', '    assert!(n != 0 && d != 0);', '}'];
  add({ s: 4, ti: 'Pause: forget the assume', b: '5.5',
    tech: 'Left: the caller’s harness with the kani::assume line dimmed and struck through in red (the harness check_simplify_no_assume, run without it). Right: the question, "gcd’s contract has been verified. What does Kani report now?". ' + PAUSE + ' Step 2: terminal under the card: kani … -Z function-contracts -Z stubbing, …, Check 13: gcd::{closure#1}.assertion.1, FAILURE, Description "min != 0 && max != 0" (lilac box: the requires text itself), …, VERIFICATION:- FAILED; red stamp. Step 3: gcd’s contract card at right, an amber "must show" pill on its requires row and a green "may assume" pill on its ensures row, "at a call"; two lines: inside gcd’s proof, requires is assumed; at a call, it’s checked.',
    mo: ['The assume is gone. What does Kani report now?', 'Pause: 4 s.', 'FAILED, on gcd’s requires.', 'At a call: requires must be shown, ensures may be assumed.'],
    vo: "Same caller, but this time the harness forgets to rule out zero: the assume line is gone. gcd's contract has been verified. So what does Kani report now? {s1} <gap 4> {s2} Failed. And the failing check's description is the requires itself: min is nonzero, and max is nonzero. {s3} At a call, the contract turns round. The ensures is something the caller may assume. The requires is something the caller must show, and with a zero possible, it can't. Inside gcd's own proof, the requires was assumed. At every call, it's checked. That's the price of the stand-in, and it's what makes it sound.",
    why: 'Pause beat 2: a verified stub moves the requires onto the caller.',
    svg: () => {
      const run = [CMD('kani simplify.rs -Z function-contracts -Z stubbing'), CUT, 'Check 13: gcd::{closure#1}.assertion.1', STA('FAILURE'), DSC('min != 0 && max != 0'), CUT, VER(false)];
      return hd('Your turn') + rs(40, 84, NOA, { s: 15, gut: 'hhhhhhhhh' }) + strike(40, 84, 5, 4, 35, 15) +
        t(710, 150, 'gcd’s contract has been verified.', { a: 'middle', s: 21 }) + t(710, 192, 'What does Kani report now?', { a: 'middle', s: 27, c: 'a', w: 700 }) +
        ringAt(1) +
        frag(2, TT(40, 326, 540, run) + rowbox(40, 326, 4, 316, 'sp') + stamp(740, 268, 'FAILED', 'r', { s: 24 })) +
        frag(3, contract(600, 316, 'gcd(num, den)', ['min != 0 && max != 0'], ['|result| …'], { w: 360, s: 14 }) + t(600, 306, 'at a call', { s: 14, c: 'd' }) +
          pill(842, 360, 'must show', 'a', { s: 13, h: 24 }) + pill(830, 406, 'may assume', 'g', { s: 13, h: 24 }) +
          t(600, 482, 'Inside gcd’s proof, requires is assumed.', { s: 16 }) + t(600, 508, 'At every call, it’s checked.', { s: 16, c: 'a', w: 600 }));
    } });

  add({ s: 4, ti: 'Two kinds of stand-in', b: '5.5',
    tech: 'Two panels side by side. Left, orange: #[kani::stub(f, g)], a large padlock, "unchecked: you vouch for g", tag -Z stubbing. Right, teal: #[kani::stub_verified(f)], a large teal ✓, "checked: f’s contract has its own harness", tags -Z function-contracts and -Z stubbing. Step 3: two grey lines under both: a requires that fails at a call ⇒ a bug in the caller; an ensures that fails in the contract harness ⇒ a bug in the function.',
    mo: ['Two kinds of stand-in for a function.', 'stub: you vouch for it.', 'stub_verified: Kani has checked it.', 'Where a failure points.'],
    vo: "So there are two kinds of stand-in for a function. {s1} The kani stub attribute swaps in a function you wrote. Nothing checks it, so you vouch for it. {s2} The stub verified attribute swaps in a contract that has its own harness. Kani has checked it, once, for every input it allows. {s3} And when something fails, the report tells you where to look. A requires that fails at a call is a bug in the caller. An ensures that fails in the contract harness is a bug in the function.",
    why: 'Stubs and verified stubs side by side.',
    svg: () => hd('Two kinds of stand-in') +
      frag(1, box(40, 110, 440, 250, 'tr', { fo: 0.06 }) + t(60, 160, '#[kani::stub(f, g)]', { s: 18, m: 1, c: 'tr' }) + trust(90, 222, { s: 2.4 }) +
        t(140, 230, 'unchecked:', { s: 19, w: 700, c: 'tr' }) + t(140, 258, 'you vouch for g', { s: 18 }) + ztag(60, 310, '-Z stubbing')) +
      frag(2, box(520, 110, 440, 250, 'pf', { fo: 0.06 }) + t(540, 160, '#[kani::stub_verified(f)]', { s: 18, m: 1, c: 'pf' }) + t(570, 248, '✓', { a: 'middle', s: 46, c: 'pf', w: 800 }) +
        t(620, 230, 'checked:', { s: 19, w: 700, c: 'pf' }) + t(620, 258, 'f’s contract has its own harness', { s: 18 }) +
        ztag(540, 310, '-Z function-contracts') + ztag(540 + ztag.w('-Z function-contracts') + 10, 310, '-Z stubbing')) +
      frag(3, t(40, 420, 'a {sp|requires} that fails at a call ⇒ a bug in the {ex|caller}', { s: 19 }) +
        t(40, 456, 'an {sp|ensures} that fails in the contract harness ⇒ a bug in the {ex|function}', { s: 19 })) });

  /* ============ S5 · Loop invariants ============ */
  const INV = ['+2d|#![feature(stmt_expr_attributes)]', '+2d|#![feature(proc_macro_hygiene)]', '', '#[kani::proof]', 'fn simple_loop_with_loop_contracts() {', '    let mut x: u64 = kani::any_where(|i| *i >= 1);', '', '    #[kani::loop_invariant(x >= 1)]', '    while x > 1 {', '        x = x - 1;', '    }', '', '    assert!(x == 1);', '}'];
  add({ s: 5, ti: 'Putting an invariant on', b: '5.6',
    tech: 'Left: the countdown file with #[kani::loop_invariant(x >= 1)] lit lilac on the while. Step 1: a lilac box at right: "An invariant: a fact that’s true every time the loop is about to go round", and "on while, loop and for · several invariants: all must hold". Step 2: two grey #![feature(…)] lines appear at the top of the file; a note "needed on a single file; without them: error[E0658] attributes on expressions are experimental". Step 3: a command line under the card, kani simple_loop.rs -Z loop-contracts, with its padlocked tag; at right a dim aside: without the flag, no error and no warning; the invariant is ignored and the loop is unrolled without end, with two dim "Unwinding loop … iteration …" rows.',
    mo: ['The invariant goes on the loop.', 'A fact true every time round.', 'Two feature lines, on a single file.', 'The flag; without it, the invariant is ignored.'],
    vo: "Here's the countdown loop again. The kani loop invariant attribute goes directly on the while. Inside it is a condition over the loop's variables: here, x is at least one. {s1} An invariant is a fact that's true every time the loop is about to go round. It works on while loops, on loop, and on for loops. If you give several, they all have to hold. {s2} On a single file, Rust needs two feature lines at the top before it accepts an attribute on a loop. Leave them out, and the compiler stops. {s3} And Kani needs dash Z loop-contracts. Leave that flag out, and there's no error at all. Kani ignores the invariant, and goes back to unrolling, forever.",
    why: 'Syntax and setup for loop invariants, with the silent-flag trap.',
    svg: () => hd('Putting an invariant on') +
      rs(40, 84, INV, { s: 14, gut: '___hhh_ceee_hh', hl: [7], hc: 'sp' }) +
      frag(1, box(530, 120, 430, 118, 'sp', { fo: 0.07 }) + t(550, 154, 'An invariant: a fact that’s true every', { s: 17, w: 600 }) +
        t(550, 178, 'time the loop is about to go round.', { s: 17, w: 600 }) + cap(550, 214, 'on while, loop and for · several: all must hold', { s: 14 })) +
      frag(2, t(530, 278, 'the two grey lines at the top: needed on a single file', { s: 15, c: 'd', w: 600 }) +
        cap(530, 304, 'without them: error[E0658]: attributes on', { s: 13 }) + cap(530, 322, 'expressions are experimental', { s: 13 })) +
      frag(3, TT(40, 420, 460, [CMD('kani simple_loop.rs -Z loop-contracts')]) + ztag(40, 494, '-Z loop-contracts') +
        box(530, 360, 430, 170, 'd', { fo: 0.04, dash: 1 }) + t(550, 390, 'Without -Z loop-contracts:', { s: 16, w: 700, c: 'p' }) +
        t(550, 414, 'no error, no warning. The invariant', { s: 15, c: 'p' }) + t(550, 436, 'is ignored, and the loop is unrolled:', { s: 15, c: 'p' }) +
        t(550, 466, 'Unwinding loop … iteration 1 …', { s: 13, m: 1, c: 'd' }) + t(550, 486, 'Unwinding loop … iteration 2 …', { s: 13, m: 1, c: 'd' }) +
        t(550, 506, '… without end', { s: 13, m: 1, c: 'd' })) });

  add({ s: 5, ti: 'How Kani uses it', b: '5.6',
    tech: 'Top left: the loop with its invariant (small card). Below, the code Kani checks instead, built line by line (a harness that ran: 0 of 10 failed). Right: the loop drawn as a blue circular track with a lilac checkpoint flag "x >= 1" at the top. Step 1: line 1 assert!(x >= 1) // before the first turn; an entry arrow into the track marked ①; label row ① "before the first turn: assert the invariant (base case)". Step 2: x = kani::any(); kani::assume(x >= 1); a lilac cloud "x = ?" on the track with gold "assume(x >= 1)"; label ②. Step 3: the if-block (body once, assert again, assume(false)); a gold arc over the top of the track and a gold barrier "assume(false)"; label ③ "one turn: run the body, assert again (inductive step), then stop".',
    mo: ['The loop becomes code with no loop in it.', 'Before the first turn: base case.', 'Any turn at all: arbitrary x, invariant assumed.', 'One turn, assert again, then stop: inductive step.'],
    vo: "So how does one line stand in for a whole loop? Kani rewrites the loop into code with no loop in it, in three beats. {s1} First, before the first turn, it asserts the invariant. That's the base case. {s2} Then it forgets which turn this is. It gives x an arbitrary value, and assumes only that the invariant holds. We don't know which turn this is. We only know the flag holds. {s3} If the loop would go round, the body runs once, and the invariant is asserted again. That's the inductive step. Then that path stops, with assume false. One turn, from any state where the flag holds, lands back where it holds.",
    why: 'The induction behind loop invariants, drawn.',
    svg: () => {
      const L = DS.slice(0, 8).map((l, i) => (i === 0 ? '+1' : i < 3 ? '+2' : '+3') + l);
      const cx = 730, cy = 290, r = 92;
      return hd('How Kani uses it') +
        rs(40, 84, ORIG, { s: 14, gut: 'ceee' }) + t(360, 140, 'checked as ↓', { s: 15, c: 'd' }) +
        rs(40, 204, L, { s: 15, w: 455, gut: 'hhhheehh' }) +
        track(cx, cy, r) +
        frag(1, arr(604, 396, cx - r * 0.72, cy + r * 0.72, 'pf') + num(592, 404, 1)) +
        frag(2, cloud(cx - r - 52, cy, 44, 28, [[0, 5, 'x = ?']]) + arr(cx - r - 6, cy, cx - r + 2, cy, 'sp', { h: 8 }) + t(cx - r - 52, cy + 48, 'assume(x >= 1)', { a: 'middle', s: 13, m: 1, c: 'a' }) + num(cx - r - 52, cy - 46, 2)) +
        frag(3, path(`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`, 'a', { sw: 4 }) + rect(cx + r - 10, cy - 4, 20, 40, 'a', 0.8, { rx: 3 }) +
          t(cx + r + 16, cy + 22, 'assume(false)', { s: 13, m: 1, c: 'a' }) + num(cx + r + 24, cy - 26, 3)) +
        frag(1, num(500, 444, 1) + t(520, 449, 'before the first turn: assert the invariant (base case)', { s: 15 })) +
        frag(2, num(500, 474, 2) + t(520, 479, 'any turn at all: arbitrary x, assume the invariant', { s: 15 })) +
        frag(3, num(500, 504, 3) + t(520, 509, 'one turn: body, assert again (inductive step), stop', { s: 15 }));
    } });

  add({ s: 5, ti: 'The way out', b: '5.6',
    tech: 'Left: the small loop card and the full rewritten code, now with its last line assert!(x == 1) lit. Right top, a number line 0 … 6: step 1, a gold bar "x <= 1 (the guard failed)" over 0–1 and a gold bar "x >= 1 (the invariant)" from 1 rightwards; a lilac dot at 1, "x = 1". Step 2: ✓ beside assert!(x == 1). Step 3: the real report at right, cut to three checks: Check 10 ….loop_invariant_base.1 SUCCESS, …, Check 14 ….loop_invariant_step.1 SUCCESS, …, Check 17 ….assertion.2 SUCCESS "assertion failed: x == 1", …, VERIFICATION:- SUCCESSFUL. Step 4: a closing line under the code: two small checks, base and step: induction.',
    mo: ['After the loop: what Kani knows.', 'Guard failed and invariant holds: x is 1.', 'The assertion holds.', 'The real report: base, step, assertion.', 'One turn stands in for all: induction.'],
    vo: "And if the loop wouldn't go round, Kani carries on after it, knowing two things. {s1} The guard failed, so x is at most one. The invariant holds, so x is at least one. Together, they squeeze x to exactly one. {s2} So the assertion after the loop holds. {s3} Here's the real report, cut to three checks: the invariant before the loop, the invariant after a step, and the assertion. All three succeed. {s4} Two small checks, base and step, and one turn of the loop stands in for all of them. That's induction.",
    why: 'The exit path, and the real output of the three checks.',
    svg: () => {
      const X = v => 530 + v * 62;
      const run = ['Check 10: ….loop_invariant_base.1', STA('SUCCESS'), CUT, 'Check 14: ….loop_invariant_step.1', STA('SUCCESS'), CUT, 'Check 17: ….assertion.2', STA('SUCCESS'),
        DSC('assertion failed: x == 1'), CUT, VER(true)];
      return hd('The way out') +
        rs(40, 84, ORIG, { s: 14, gut: 'ceee' }) + t(360, 140, 'checked as ↓', { s: 15, c: 'd' }) +
        rs(40, 204, DS, { s: 15, gut: 'hhhheehhh', hl: [8], hc: 'sp' }) +
        frag(1, rect(X(0), 132, X(1) - X(0), 16, 'a', 0.55, { rx: 3 }) + t(X(1) + 12, 146, 'x <= 1  (the guard failed)', { s: 14, c: 'a' }) +
          rect(X(1), 160, X(6) - X(1), 16, 'a', 0.3, { rx: 3 }) + arr(X(6), 168, X(6) + 22, 168, 'a') + t(X(2.4), 174, 'x >= 1  (the invariant)', { s: 14 }) +
          line(X(0), 214, X(6), 214, 'd') + [0, 1, 2, 3, 4, 5, 6].map(v => line(X(v), 208, X(v), 220, 'd') + t(X(v), 238, String(v), { a: 'middle', s: 13, m: 1, c: 'd' })).join('') +
          `<circle cx="${X(1)}" cy="196" r="8" fill="${col('sp')}"/>` + t(X(1) + 16, 201, 'x = 1', { s: 16, m: 1, c: 'sp', w: 700 })) +
        frag(2, ok(462, LY(204, 8, 15))) +
        frag(3, TT(512, 262, 448, run)) +
        frag(4, t(40, 470, 'Two small checks, base and step,', { s: 18, w: 600 }) + t(40, 496, 'and one turn stands in for all: induction.', { s: 18, w: 600, c: 'sp' }));
    } });

  const WEAK = ['#[kani::loop_invariant(true)]', 'while x > 1 {', '    x = x - 1;', '}', 'assert!(x == 1);'];
  const STRONG = ['#[kani::loop_invariant(x > 1)]', 'while x > 1 {', '    x = x - 1;', '}', 'assert!(x == 1);'];
  add({ s: 5, ti: 'Too weak, too strong', b: '5.6',
    tech: 'Two copies of the countdown loop. Left, loop_invariant(true). Step 1: terminal Check 17: weak.assertion.2 FAILURE "assertion failed: x == 1"; beside the card "after the loop: x <= 1, and x = 0 fits" with a red 0; caption "Too weak: true, but it doesn’t say enough". Right, loop_invariant(x > 1). Step 2: terminal Check 6: strong.loop_invariant_step.1 FAILURE "Check invariant after step …"; beside the card "x = 2 → 1" in red; caption "Too strong: the body can’t keep it". Step 3: a three-row symptom table. Step 4: a gold advice chip.',
    mo: ['Two invariants for the same loop.', 'true: the assertion after the loop fails.', 'x > 1: the step check fails.', 'Read the symptom.', 'Start from what you need after the loop.'],
    vo: "Choosing the invariant is the real work, and it goes wrong two ways. {s1} Too weak: an invariant of just true. The base and the step both pass, since true is always true. But after the loop, all Kani knows is that x isn't above one, and zero fits that. The assertion fails. {s2} Too strong: x is greater than one. That holds whenever the loop goes round, but the body can take x from two down to one, where it doesn't. The check after a step fails. {s3} So read the symptom. If the assertion after the loop fails, the invariant is too weak. If the base fails, it's too strong. If the step fails, it could be either. {s4} Start from what you need after the loop, add the bounds on the loop variables, and add how the variables relate.",
    why: 'Diagnosing a wrong invariant from which check fails.',
    svg: () => hd('Too weak, too strong') +
      rs(40, 84, WEAK, { s: 14, gut: 'ceeeh' }) + rs(510, 84, STRONG, { s: 14, gut: 'ceeeh' }) +
      frag(1, TT(40, 222, 440, ['Check 17: weak.assertion.2', STA('FAILURE'), DSC('assertion failed: x == 1')]) +
        t(340, 120, 'after the loop:', { s: 14, c: 'd' }) + t(340, 142, 'x <= 1, and', { s: 14, m: 1 }) + t(340, 166, 'x = 0 fits', { s: 15, m: 1, c: 'r', w: 700 }) +
        t(40, 348, 'Too weak: true, but it doesn’t say enough.', { s: 17, w: 700, c: 'a' })) +
      frag(2, TT(510, 222, 450, ['Check 6: strong.loop_invariant_step.1', STA('FAILURE'), DSC('Check invariant after step …')]) +
        t(820, 120, 'one turn:', { s: 14, c: 'd' }) + t(820, 148, 'x = 2 → 1', { s: 17, m: 1, c: 'r', w: 700 }) +
        t(510, 348, 'Too strong: the body can’t keep it.', { s: 17, w: 700, c: 'a' })) +
      frag(3, line(40, 372, 960, 372, 'k') +
        t(60, 402, 'assertion after the loop fails', { s: 16 }) + t(420, 402, '⇒ too weak', { s: 16, c: 'a', w: 600 }) +
        t(60, 428, 'base fails', { s: 16 }) + t(420, 428, '⇒ too strong', { s: 16, c: 'a', w: 600 }) +
        t(60, 454, 'step fails', { s: 16 }) + t(420, 454, '⇒ too weak or too strong', { s: 16, c: 'a', w: 600 })) +
      frag(4, box(40, 482, 920, 46, 'a', { fo: 0.1, rx: 8 }) + t(500, 511, 'start from what you need after the loop  ·  add the bounds  ·  add how the variables relate', { a: 'middle', s: 16, c: 'a', w: 600 })) });

  const FORGOT = ['#[kani::proof]', 'fn forgot_the_decrement() {', '    let mut x: u64 = kani::any_where(|i| *i >= 1);', '    #[kani::loop_invariant(x >= 1)]', '    while x > 1 {', '        x = x; // forgot: x = x - 1;', '    }', '    assert!(x == 1);', '}'];
  add({ s: 5, ti: 'Pause: the loop that never ends', b: '5.6',
    tech: 'Left: the countdown with x = x; in place of the decrement (comment "forgot: x = x - 1"), invariant x >= 1. Right: the question, "For any x > 1, this loop never ends. What does Kani report?". ' + PAUSE + ' Step 2: terminal under the card: kani forgot.rs -Z loop-contracts, …, Check 16: forgot_the_decrement.assertion.1 SUCCESS "assertion failed: x == 1", …, 0 of 55 failed, VERIFICATION:- SUCCESSFUL; green stamp at right. Step 3: three ✓ rows at right (base holds; x = x keeps x >= 1, it keeps everything; the way out still gives x = 1), then "If the loop ends, x is 1. Nobody asked whether it ends." and an amber "invariants give partial correctness".',
    mo: ['The decrement is gone. What does Kani report?', 'Pause: 4 s.', 'SUCCESSFUL, assertion included.', 'Every check is right: partial correctness.'],
    vo: "Now break the loop. The decrement is gone: x equals x. For any x above one, this loop never ends. The invariant is still x at least one. What does Kani report? {s1} <gap 4> {s2} Successful. And the assertion after the loop, x equals one, is reported as a success too. {s3} Every check is right. The base holds. One turn keeps x at least one: it keeps everything. And the way out still squeezes x to one. What they prove is: if the loop ends, x is one. They never asked whether it ends. That's called partial correctness.",
    why: 'Pause beat 3: an invariant hides a loop that never ends.',
    svg: () => {
      const run = [CMD('kani forgot.rs -Z loop-contracts'), CUT, 'Check 16: forgot_the_decrement.assertion.1', STA('SUCCESS'), DSC('assertion failed: x == 1'), CUT, ' ** 0 of 55 failed', VER(true)];
      return hd('Your turn') + rs(40, 84, FORGOT, { s: 15, gut: 'hhhceeehh', hl: [5], hc: 'r' }) +
        t(760, 150, 'For any x > 1, this loop never ends.', { a: 'middle', s: 19 }) + t(760, 192, 'What does Kani report?', { a: 'middle', s: 27, c: 'a', w: 700 }) +
        ringAt(1) +
        frag(2, TT(40, 326, 520, run) + stamp(780, 262, 'SUCCESSFUL', 'g', { s: 22 })) +
        frag(3, [['base: x >= 1 before the first turn'], ['step: x = x keeps x >= 1'], ['way out: x <= 1 and x >= 1, so x = 1']].map(([s], i) =>
          t(590, 344 + i * 28, '✓', { s: 18, c: 'g', w: 800 }) + t(614, 344 + i * 28, s, { s: 15 })).join('') +
          t(590, 448, 'If the loop ends, x is 1.', { s: 17, w: 700 }) + t(590, 472, 'Nobody asked whether it ends.', { s: 17, w: 700 }) +
          t(590, 508, 'invariants give partial correctness', { s: 17, c: 'a', w: 700 }));
    } });

  const BOUNDED = ['#[kani::proof]', '#[kani::unwind(6)]', 'fn forgot_the_decrement_bounded() {', '    let mut x: u64 = kani::any_where(|i| *i >= 1 && *i <= 5);', '    while x > 1 {', '        x = x; // forgot: x = x - 1;', '    }', '    assert!(x == 1);', '}'];
  add({ s: 5, ti: 'Does it end?', b: '5.6',
    tech: 'Left: the same broken loop under plain unrolling, x in 1…5, #[kani::unwind(6)] lit gold, no invariant. Step 1: terminal under it: kani forgot_bounded.rs, …, Check 14: forgot_the_decrement_bounded.unwind.0 FAILURE "unwinding assertion loop 0", …, VERIFICATION:- FAILED; red stamp at right and "Unrolling notices a loop that doesn’t stop. An invariant doesn’t look." Step 2: at right, the invariant loop with #[kani::loop_decreases(x)] added (lilac); under it "a value that must go down every turn, and is bounded below"; an orange padlocked box "not reliable in Kani 0.68: on this loop it reported success".',
    mo: ['The same loop, unrolled, x in 1…5.', 'unwinding assertion fails: the loop doesn’t stop.', 'loop_decreases: not reliable in Kani 0.68.'],
    vo: "So how do you check that a loop ends? Unrolling notices. Give x a small range, one to five, and bound the loop at six turns. {s1} Kani reports that the unwinding assertion fails: after six turns, the loop could still go round. Unrolling notices a loop that doesn't stop. An invariant doesn't look. {s2} Kani does have an attribute meant for this: loop decreases, naming a value that must go down every turn, and is bounded below. But in this version it isn't dependable yet. On this very loop, it reported success. So for now, check that loops end with a small bounded harness, like this one.",
    why: 'Termination: what catches it today, and the attribute that should.',
    svg: () => {
      const run = [CMD('kani forgot_bounded.rs'), CUT, 'Check 14: forgot_the_decrement_bounded.unwind.0', STA('FAILURE'), DSC('unwinding assertion loop 0'), CUT, VER(false)];
      return hd('Does it end?') + rs(40, 84, BOUNDED, { s: 14, gut: 'hhhheeehh', hl: [1], hc: 'a' }) +
        frag(1, TT(40, 306, 560, run) + stamp(780, 150, 'FAILED', 'r', { s: 24 }) +
          t(640, 214, 'Unrolling notices a loop', { s: 17, w: 600 }) + t(640, 238, 'that doesn’t stop.', { s: 17, w: 600 }) +
          t(640, 270, 'An invariant doesn’t look.', { s: 17, w: 600, c: 'a' })) +
        frag(2, rs(630, 300, ['#[kani::loop_invariant(x >= 1)]', '#[kani::loop_decreases(x)]', 'while x > 1 {', '    x = x;', '}'], { s: 14, gut: 'cceee', hl: [1], hc: 'sp' }) +
          t(630, 446, 'a value that must go down every turn,', { s: 14, c: 'sp' }) + t(630, 464, 'and is bounded below', { s: 14, c: 'sp' }) +
          box(610, 478, 300, 56, 'tr', { fo: 0.12, rx: 8 }) + trust(630, 500) + t(648, 500, 'not reliable in Kani 0.68:', { s: 15, c: 'tr', w: 700 }) +
          t(630, 524, 'on this loop it reported success', { s: 15, c: 'tr' }));
    } });

  const OLDPREV = ['let mut i = 100;', '#[kani::loop_invariant((i >= 2) && (i <= 100)', '    && (i % 2 == 0)', '    && (on_entry(i) == 100)', '    && (prev(i) == i + 2))]', 'while i > 2 {', '    if i == 1 {', '        break;', '    }', '    i = i - 2;', '}', 'assert!(i == 2);'];
  add({ s: 5, ti: 'Other turns', b: '5.6',
    tech: 'Left: a loop stepping i down by 2 from 100, its invariant split over four lines including on_entry(i) == 100 and prev(i) == i + 2 (the run: 0 of 157 failed (4 unreachable), SUCCESSFUL, in a small terminal under it). Right: three lilac chips built in turn. 1: on_entry(i), "the value before the loop", on_entry(i) == 100 (line lit). 2: prev(i), "the value one turn ago", prev(i) == i + 2 (line lit), "and the loop must run at least once". 3: kani::index, "which turn of a for loop this is", sum <= (kani::index as u32 * 20). A grey line along the bottom: while, loop and most for loops; not while let.',
    mo: ['Talking about other turns.', 'on_entry: the value before the loop.', 'prev: the value one turn ago.', 'kani::index: which turn this is.'],
    vo: "Sometimes an invariant needs to talk about other turns of the loop. {s1} on entry of i is i's value just before the loop started: here, a hundred. {s2} prev of i is its value one turn ago. This loop steps down by two, so prev of i is i plus two. Using prev means the loop must run at least once, and Kani checks that too. {s3} And in a for loop, kani index says which turn this is. All three are checked here. They work on while, on loop, and on most for loops. One kind isn't supported: while let.",
    why: 'The vocabulary for invariants that relate turns.',
    svg: () => {
      const chip = (f, y, name, what, ex) => frag(f, box(490, y, 470, 100, 'sp', { fo: 0.07 }) + t(510, y + 32, name, { s: 18, m: 1, c: 'sp', w: 700 }) +
        t(510, y + 58, what, { s: 15 }) + t(510, y + 84, ex, { s: 14, m: 1, c: 'p' }));
      return hd('Talking about other turns') +
        rs(40, 84, OLDPREV, { s: 14, gut: 'eccccceeeeeh' }) +
        TT(40, 370, 418, [' ** 0 of 157 failed (4 unreachable)', VER(true)]) +
        frag(1, hlb(40, 84, OLDPREV, 3, 'sp')) + frag(2, hlb(40, 84, OLDPREV, 4, 'sp')) +
        chip(1, 120, 'on_entry(i)', 'the value before the loop', 'on_entry(i) == 100') +
        chip(2, 232, 'prev(i)', 'the value one turn ago; the loop must run once', 'prev(i) == i + 2') +
        chip(3, 344, 'kani::index', 'which turn of a for loop this is', 'sum <= (kani::index as u32 * 20)') +
        frag(3, cap(40, 520, 'Loop contracts work on while, loop and most for loops; not on while let.', { s: 15 }));
    } });

  const MOD = ['let mut i = 0;', 'let mut a: [u8; 20] = kani::any();', '#[kani::loop_invariant(i <= 20)]', '+1#[kani::loop_modifies(&i, &a)]', 'while i < 20 {', '    a[i] = 1;', '    i = i + 1;', '}'];
  const HAS = ['#[kani::requires(i>=2)]', '#[kani::ensures(|ret| *ret == 2)]', 'pub fn has_loop(mut i: u16) -> u16 {', '    #[kani::loop_invariant(i>=2)]', '    while i > 2 {', '        i = i - 1', '    }', '    i', '}', '#[kani::proof_for_contract(has_loop)]', 'fn contract_proof() {', '    let i: u16 = kani::any();', '    let j = has_loop(i);', '}'];
  add({ s: 5, ti: 'What the loop may touch', b: '5.6',
    tech: 'Left: a loop writing a[i] = 1 for i up to 20, with its invariant. Step 1: #[kani::loop_modifies(&i, &a)] types in (lit lilac); under the card a memory strip: the cell i and twenty cells a[0..19] light lilac, a run of other cells stays dark; "in the arbitrary turn, only these can have changed" and "usually inferred; this says it explicitly". Step 2: right, has_loop with a requires / ensures pair and a loop invariant inside, plus its proof_for_contract harness. Step 3: a terminal under it, kani has_loop.rs -Z loop-contracts -Z function-contracts (wrapped), 0 of 137 failed (1 unreachable), VERIFICATION:- SUCCESSFUL; a closing line at left: stand-ins compose.',
    mo: ['A loop that writes to an array.', 'loop_modifies: what the loop may change.', 'A loop inside a function with a contract.', 'Both flags: verified. Stand-ins compose.'],
    vo: "Two more pieces. {s1} In that arbitrary turn, Kani has to know what the loop might have changed. Usually it works this out itself. The kani loop modifies attribute says it explicitly: only i, and the array a. Everything else is kept as it was. {s2} And loops can sit inside functions with contracts. has loop requires i to be at least two, ensures it returns two, and its loop carries an invariant. {s3} Its proof for contract harness runs with both flags, loop contracts and function contracts, and it verifies. The loop's invariant proves the function's contract. Stand-ins compose.",
    why: 'loop_modifies, and invariants inside contracts.',
    svg: () => {
      const cells = [...Array(20)].map((_, k) => rect(84 + k * 15, 300, 12, 30, 'sp', 0.55, { rx: 2 })).join('');
      const dark = [...Array(6)].map((_, k) => rect(396 + k * 12, 300, 9, 30, 'k', 0.9, { rx: 2 })).join('');
      return hd('What the loop may touch') +
        rs(40, 84, MOD, { s: 14, gut: 'hhcceeee' }) +
        frag(1, hlb(40, 84, MOD, 3, 'sp') + rect(40, 300, 30, 30, 'sp', 0.55, { rx: 3 }) + t(55, 320, 'i', { a: 'middle', s: 14, m: 1, w: 700 }) + cells + dark +
          t(84, 348, 'a[0] … a[19]', { s: 13, m: 1, c: 'sp' }) + t(396, 348, 'the rest', { s: 13, c: 'd' }) +
          t(40, 382, 'In the arbitrary turn, only these can have changed.', { s: 15 }) + cap(40, 404, 'usually inferred; this says it explicitly', { s: 14 })) +
        frag(2, rs(500, 120, HAS, { s: 14, gut: 'ccece' + 'eeeehhhhh', title: 'a loop inside a contract' })) +
        frag(3, TT(490, 440, 470, [CMD('kani has_loop.rs -Z loop-contracts \\'), '    -Z function-contracts', [[' ** 0 of 137 failed (1 unreachable)  ', 'p'], ['SUCCESSFUL', 'g']]]) +
          t(40, 470, 'The loop’s invariant proves', { s: 19, w: 700 }) + t(40, 498, 'the function’s contract.', { s: 19, w: 700 }) + t(40, 530, 'Stand-ins compose.', { s: 19, w: 700, c: 'sp' }));
    } });

  /* ============ S6 · Quantifiers ============ */
  const FA = ['#[kani::proof]', 'fn test_forall() {', '    let v : [u8;10] = [10; 10];', '    assert!(kani::forall!(|i in (0,10)| v[i] == 10) );', '}'];
  add({ s: 6, ti: 'forall!', b: '5.7',
    tech: 'Top: test_forall (teal), with the padlocked tag -Z quantifiers at right. Middle: ten slots v[0] … v[9], each 10. Step 1: a lilac i-sweep arrow under the slots "i in (0, 10)"; a green ✓ over every slot; terminal kani forall.rs -Z quantifiers, …, 0 of 9 failed, VERIFICATION:- SUCCESSFUL. Step 2: the code becomes test_forall_fails with let mut v and v[7] = 11 (same line); slot 7 turns red "11" with ✗, the ticks after it fade; terminal: Check 2: test_forall_fails.assertion.2 FAILURE "assertion failed: kani::forall!(|i in (0,10)| v[i] == 10)", …, VERIFICATION:- FAILED. Step 3: at right, the syntax: |i in (0, 10)|, i is a usize, (start, end): end not included.',
    mo: ['forall!: one line about every element.', 'Every slot: SUCCESSFUL.', 'One slot changed: FAILED.', 'i is a usize; end not included.'],
    vo: "Quantifiers let one line say something about every element. kani forall takes a variable, a range, and a condition. {s1} Here, i runs over zero to ten, and the condition is that v of i equals ten. Kani checks it for every i in the range, and it holds. {s2} Change one element, v of seven, to eleven, and the same assertion fails. {s3} The variable is always a usize, and the range runs from start to end, with the end left out: zero to ten covers all ten slots. Quantifiers need their own flag: dash Z quantifiers.",
    why: 'forall! as a sweep over the array.',
    svg: () => {
      const SX = k => 100 + k * 80;
      const w = rs.size(FA, 15).w;
      const runA = [CMD('kani forall.rs -Z quantifiers'), CUT, ' ** 0 of 9 failed', VER(true)];
      const runB = ['Check 2: test_forall_fails.assertion.2', STA('FAILURE'), DSC('assertion failed: kani::forall!(|i in (0,10)| v[i] == 10)'), CUT, VER(false)];
      return hd('forall!: every element') +
        rs(40, 84, FA, { s: 15, gut: 'hhhhh' }) + ztag(620, 130, '-Z quantifiers') +
        [...Array(10)].map((_, k) => box(SX(k), 240, 64, 48, 'ex', { fo: 0.1, rx: 6, sw: 1.5, l: '10', ls: 18, lm: 1, lc: 'i' }) +
          t(SX(k) + 32, 306, `v[${k}]`, { a: 'middle', s: 13, m: 1, c: 'd' })).join('') +
        frag(1, arr(SX(0), 322, SX(9) + 64, 322, 'sp') + t(SX(0), 342, 'i in (0, 10)', { s: 14, m: 1, c: 'sp' }) +
          [...Array(7)].map((_, k) => check(SX(k) + 32, 228, 'g', 20)).join('') + fragOut(2, [7, 8, 9].map(k => check(SX(k) + 32, 228, 'g', 20)).join('')) +
          fragOut(2, TT(40, 372, 440, runA))) +
        frag(2, rect(52, LY(84, 1, 15) - 12, w - 15, 24 + 22.5, CARD, 1) + t(56, BL(84, 1, 15), 'fn test_forall_fails() {', { s: 15, m: 1 }) +
          t(56, BL(84, 2, 15), '    let mut v : [u8;10] = [10; 10]; v[7] = 11;', { s: 15, m: 1 }) +
          box(SX(7), 240, 64, 48, 'r', { fo: 0.3, rx: 6, sw: 2, l: '11', ls: 18, lm: 1, lc: 'r' }) + cross(SX(7) + 32, 228, 'r', 22) +
          TT(40, 372, 640, runB)) +
        frag(3, t(710, 400, '|i in (0, 10)|', { s: 18, m: 1, c: 'sp' }) + t(710, 432, 'i is a usize', { s: 15 }) +
          t(710, 458, '(start, end): end not included', { s: 15 }) + cap(710, 484, '(0, 10) covers all ten slots', { s: 14 }));
    } });

  const EX = ['#[kani::proof]', 'fn test_exists() {', '    let v : [u8;5] = [1, 2, 3, 4, 5];', '    assert!(kani::exists!(|i in (0,v.len())| v[i] == 3));', '}'];
  add({ s: 6, ti: 'exists!', b: '5.7',
    tech: 'Top: test_exists (teal). Middle: five slots [1, 2, 3, 4, 5]. Step 1: a lilac i hops along in arcs from slot 0 to slot 2, "one witness is enough". Step 2: slot 2 (the 3) turns green ✓; terminal kani exists.rs -Z quantifiers, …, 0 of 9 failed, VERIFICATION:- SUCCESSFUL; a dim note: v.len() is fixed at 5, so the range is constant. Step 3: at right, side by side: forall! "for every i …" and exists! "for some i …".',
    mo: ['exists!: its partner.', 'Looking for one witness.', 'v[2] is 3: SUCCESSFUL.', 'For every i; for some i.'],
    vo: "Its partner is kani exists. {s1} Here, the condition is that v of i equals three, over the whole array. Kani doesn't need every slot to match, only one: a witness. {s2} Slot two holds a three, so it succeeds. The range ends at v's length, and that's fine: the length is fixed at five. {s3} So forall asks every slot. exists needs one witness. For every i, and for some i.",
    why: 'exists! as a search for a witness.',
    svg: () => {
      const SX = k => 210 + k * 120, Y = 272;
      return hd('exists!: some element') +
        rs(40, 84, EX, { s: 15, gut: 'hhhhh' }) +
        [1, 2, 3, 4, 5].map((v, k) => box(SX(k), Y, 90, 56, 'ex', { fo: 0.1, rx: 6, sw: 1.5, l: String(v), ls: 20, lm: 1, lc: 'i' }) +
          t(SX(k) + 45, Y + 74, `v[${k}]`, { a: 'middle', s: 13, m: 1, c: 'd' })).join('') +
        frag(1, path(`M ${SX(0) + 45} ${Y - 6} Q ${SX(0) + 105} ${Y - 46} ${SX(1) + 45} ${Y - 6}`, 'sp', { sw: 2.5 }) + path(`M ${SX(1) + 45} ${Y - 6} Q ${SX(1) + 105} ${Y - 46} ${SX(2) + 45} ${Y - 6}`, 'sp', { sw: 2.5 }) +
          t(SX(0) + 30, Y - 14, 'i', { a: 'middle', s: 16, m: 1, c: 'sp', w: 700 }) + t(SX(3), Y - 22, 'one witness is enough', { s: 15, c: 'sp' })) +
        frag(2, box(SX(2), Y, 90, 56, 'g', { fo: 0.25, rx: 6, sw: 2.5, l: '3', ls: 20, lm: 1, lc: 'g' }) +
          TT(40, 376, 420, [CMD('kani exists.rs -Z quantifiers'), CUT, ' ** 0 of 9 failed', VER(true)]) +
          cap(40, 522, 'v.len() is fixed at 5, so the range is constant', { s: 14 })) +
        frag(3, box(500, 386, 220, 100, 'sp', { fo: 0.07 }) + t(520, 420, 'forall!', { s: 18, m: 1, c: 'sp', w: 700 }) + t(520, 452, 'for every i …', { s: 17 }) +
          box(740, 386, 220, 100, 'sp', { fo: 0.07 }) + t(760, 420, 'exists!', { s: 18, m: 1, c: 'sp', w: 700 }) + t(760, 452, 'for some i …', { s: 17 }));
    } });

  const SORT = ['#[kani::proof]', 'fn sorted_pairs() {', '    let a: [u8; 8] = kani::any();', '    kani::assume(kani::forall!(|i in (0, 7)| a[i] <= a[i + 1]));', '    assert!(a[0] <= a[7]);', '}'];
  add({ s: 6, ti: 'Describing inputs', b: '5.7',
    tech: 'Top: sorted_pairs (teal). Step 1: a lilac cloud of 8-byte arrays, sorted and not, under the card (line 2 lit lilac). Step 2: the assume line lights gold; a gold gate right of the cloud; unsorted arrays stop at it (dimmed, red ✗), the sorted ones pass to the right. Step 3: ✓ on the assert; terminal at right: … 0 of 23 failed, VERIFICATION:- SUCCESSFUL; a closing line.',
    mo: ['Quantifiers in kani::assume.', 'Every array of eight bytes.', 'Only sorted arrays get through.', 'First ≤ last: SUCCESSFUL.'],
    vo: "Quantifiers also work inside kani assume, and that's where they shine: describing inputs. {s1} a is any array of eight bytes: every one of them, sorted or not. {s2} The assume says: for every i from zero to seven, a of i is at most a of i plus one. Only the sorted arrays get through. {s3} So the first is at most the last, and Kani agrees. One line says sorted, for every array Kani considers.",
    why: 'A quantifier as a description of the input cloud.',
    svg: () => hd('Describing inputs') +
      rs(40, 84, SORT, { s: 15, gut: 'hhhhhh' }) +
      frag(1, hlb(40, 84, SORT, 2, 'sp', 15) + cloud(230, 360, 200, 80, [[0, -42, '[3, 9, 1, 0, 7, 7, 2, 5]'], [0, -14, '[0, 0, 4, 9, 9, 12, 80, 255]'], [0, 14, '[200, 1, 1, 1, 1, 1, 1, 0]'], [0, 42, '[5, 5, 5, 5, 5, 5, 5, 5]']], { s: 13 }) +
        t(230, 462, 'every [u8; 8]', { a: 'middle', s: 14, m: 1, c: 'sp' })) +
      frag(2, hlb(40, 84, SORT, 3, 'a', 15) + line(456, 276, 456, 444, 'a', { sw: 4, dash: 1 }) + t(456, 466, 'sorted?', { a: 'middle', s: 14, c: 'a' }) +
        cross(444, 324, 'r', 18) + cross(444, 380, 'r', 18) +
        arr(436, 346, 490, 346, 'sp') + arr(436, 402, 490, 402, 'sp') +
        t(500, 351, '[0, 0, 4, 9, 9, 12, 80, 255]', { s: 13, m: 1, c: 'sp' }) + t(500, 407, '[5, 5, 5, 5, 5, 5, 5, 5]', { s: 13, m: 1, c: 'sp' })) +
      frag(3, check(620, BL(84, 4, 15) + 2, 'g', 22) + TT(740, 330, 220, [CUT, ' ** 0 of 23 failed', VER(true)]) +
        t(40, 516, 'One line says sorted, for every array Kani considers.', { s: 19, w: 600 })) });

  const SYM = ['#[kani::proof]', 'fn symbolic_bound() {', '    let v: [u8; 10] = [10; 10];', '    let n: usize = kani::any_where(|n| *n <= 10);', '    assert!(kani::forall!(|i in (0, n)| v[i] == 10));', '}'];
  add({ s: 6, ti: 'Bounds must be fixed', b: '5.7',
    tech: 'Top left: symbolic_bound, where the range’s end n is itself kani::any_where(|n| *n <= 10) (n lit lilac). Top right: the CBMC box with a smaller SAT box inside. Step 1: a red ✗ over the SAT box, "constant bounds only". Step 2: terminal across the frame: kani symbolic.rs -Z quantifiers, …, Check 1: symbolic_bound.assertion.1 FAILURE, …, red "error: the solver backend does not support quantifiers with non-constant bounds …", "Use an SMT solver backend that supports quantifiers, e.g. `#[kani::solver(z3)]`.", VERIFICATION:- FAILED; red stamp. Step 3: closing line, and a grey caption naming the SMT route.',
    mo: ['The range’s end is itself any value.', 'The default SAT solver needs constant bounds.', 'FAILED, with the reason and the fix.', 'With a fixed range, the default solver is fine.'],
    vo: "One limit: the range has to be fixed. Here, the end of the range, n, is itself any value up to ten. {s1} Kani's default solver is a SAT solver, and it can't encode a quantifier whose bounds aren't constants. {s2} So Kani doesn't let it pass silently. The check fails, and Kani says why: the solver backend doesn't support non-constant bounds. It also tells you which kind of solver can: an SMT solver, such as z3, chosen with the kani solver attribute. {s3} With a fixed range, the default solver is fine.",
    why: 'The one hard limit on quantifiers, and how Kani reports it.',
    svg: () => {
      const run = [CMD('kani symbolic.rs -Z quantifiers'), CUT, 'Check 1: symbolic_bound.assertion.1', STA('FAILURE'), CUT,
        ERR('the solver backend does not support quantifiers with non-constant bounds …'), 'Use an SMT solver backend that supports quantifiers, e.g. `#[kani::solver(z3)]`.', VER(false)];
      return hd('Bounds must be fixed') +
        rs(40, 84, SYM, { s: 15, gut: 'hhhhhh', hl: [3], hc: 'sp' }) +
        box(660, 120, 220, 120, 's', { fo: 0.16, rx: 12, sw: 2.5 }) + t(770, 150, 'CBMC', { a: 'middle', s: 20, c: 's', w: 800 }) + cbmc(700, 166, { l: 'SAT', w: 90, h: 56, ls: 18 }) +
        frag(1, t(838, 212, '✗', { a: 'middle', s: 40, c: 'r', w: 800 }) + t(660, 262, 'constant bounds only', { s: 15, c: 'r', w: 600 })) +
        frag(2, TT(40, 282, 920, run) + stamp(830, 430, 'FAILED', 'r', { s: 22 })) +
        frag(3, t(40, 520, 'With a fixed range, the default solver is fine.', { s: 19, w: 600 }) +
          cap(560, 520, 'SMT route: #[kani::solver(z3)]', { s: 14 }));
    } });

  /* ============ S7 · Putting it together ============ */
  const SUM = ['#[kani::proof]', 'fn forloop() {', '    let mut sum: u32 = 0;', '+1    let a: [u8; 1000] = kani::any();', '+2    kani::assume(kani::forall!(|i in (0,1000)| a[i] <= 20));',
    '+3    #[kani::loop_invariant(sum <= (kani::index as u32 * 20) )]', '+3    for x in a.iter() {', '+3        sum = sum + *x as u32;', '+3    }', '+4    assert!(sum <= 20000);', '}'];
  add({ s: 7, ti: 'Three colours, one harness', b: '5.8',
    tech: 'Left: the forloop harness built line by line (feature lines hidden), each line tagged at right with its colour bar. Step 1: let a: [u8; 1000] = kani::any(); lilac tag "every array of 1,000 bytes". Step 2: the assume with forall!; gold tag "every element at most 20". Step 3: the loop with #[kani::loop_invariant(sum <= (kani::index as u32 * 20) )] over a.iter(); lilac tag "after k turns, sum ≤ 20·k". Step 4: assert!(sum <= 20000); teal tag "the property". Step 5: terminal kani forloop.rs -Z loop-contracts -Z quantifiers, …, 0 of 233 failed (3 unreachable), VERIFICATION:- SUCCESSFUL; green stamp, "≈ 1 s for 1,000 elements"; closing line.',
    mo: ['A sum with no bound in sight.', 'Any array of 1,000 bytes.', 'Every element at most 20.', 'The loop and its invariant.', 'The property.', 'One run: about a second.'],
    vo: "Now all of it together: a harness that sums an array, with no bound in sight. {s1} a is any array of a thousand bytes. {s2} One assume, with a forall: every element is at most twenty. {s3} A for loop adds them up, and its invariant uses kani index: after k turns, the sum is at most twenty times k. {s4} After the loop, the sum is at most twenty thousand. {s5} Run it with loop contracts and quantifiers. Successful, in about a second. No unrolling: the invariant covers every turn, and the quantifier describes all thousand inputs in one line.",
    why: 'All three ideas in one harness.',
    svg: () => {
      const y = 84;
      return hd('Three colours, one harness') + rs(40, y, SUM, { s: 14, gut: 'hhhhacccchh' }) +
        frag(1, tag(612, LY(y, 3) + 6, 'sp', 'every array of 1,000 bytes')) +
        frag(2, tag(612, LY(y, 4) + 6, 'a', 'every element at most 20')) +
        frag(3, tag(612, LY(y, 5) + 6, 'sp', 'after k turns, sum ≤ 20·k')) +
        frag(4, tag(612, LY(y, 9) + 6, 'pf', 'the property')) +
        frag(5, TT(40, 352, 560, [CMD('kani forloop.rs -Z loop-contracts -Z quantifiers'), CUT, ' ** 0 of 233 failed (3 unreachable)', VER(true)]) +
          stamp(790, 400, 'SUCCESSFUL', 'g', { s: 22 }) + t(790, 456, '≈ 1 s for 1,000 elements', { a: 'middle', s: 16, c: 'g', w: 600 }) +
          t(40, 516, 'No unrolling: one turn for the loop, one line for a thousand inputs.', { s: 19, w: 600 }));
    } });

  add({ s: 7, ti: 'The size dial', b: '5.8',
    tech: 'A table: array length 10, 1,000, 100,000 down the left; two columns of log-scale bars, "unrolled" (gold) and "with the invariant" (lilac). Step 1: 10: ≈ 0.2 s / ≈ 0.1 s. Step 2: 1,000: ≈ 4.5 min / ≈ 1 s. Step 3: 100,000: "not tried" (dashed) / ≈ 2 min. Step 4: closing line: the array is still all there; what the stand-in removes is the thousand copies of the loop; grey caption on a.iter() vs looping by value.',
    mo: ['Turn the array length up.', '10 elements: both instant.', '1,000: minutes against a second.', '100,000: only the invariant.', 'The data stays; the copies of the loop go.'],
    vo: "How much does that buy? Turn the array length up. {s1} At ten elements, both ways are instant. Unrolled, about a fifth of a second. With the invariant, about a tenth. {s2} At a thousand, unrolling takes about four and a half minutes. The invariant takes about a second. {s3} At a hundred thousand, the invariant takes about two minutes. Unrolling wasn't even tried. {s4} The invariant's cost still grows with the array, because the whole array is still there in the question. What the stand-in removes is the thousand copies of the loop. One caveat: this loop walks the array with iter. Looping over the array by value, the step check failed at a hundred elements in this version.",
    why: 'What the stand-in buys, and what it does not.',
    svg: () => {
      const L = 260, U = 250, I = 640;
      const row = (f, y, n, u, i) => frag(f, t(200, y + 6, n, { a: 'end', s: 24, m: 1, w: 700 }) +
        (u ? rect(U, y - 10, LX(u[0], L), 22, 'a', 0.5, { rx: 4 }) + t(U + LX(u[0], L) + 10, y + 6, u[1], { s: 16, c: 'a', w: 600 })
          : rect(U, y - 10, L, 22, 'd', 0, { rx: 4, sw: 1.5, dash: 1 }) + t(U + 12, y + 6, 'not tried', { s: 15, c: 'd' })) +
        rect(I, y - 10, LX(i[0], L), 22, 'sp', 0.5, { rx: 4 }) + t(I + LX(i[0], L) + 10, y + 6, i[1], { s: 16, c: 'sp', w: 600 }));
      return hd('The size dial') +
        t(200, 130, 'array length', { a: 'end', s: 15, c: 'd' }) + t(U, 130, 'unrolled', { s: 17, c: 'a', w: 700 }) + t(I, 130, 'with the invariant', { s: 17, c: 'sp', w: 700 }) +
        cap(960, 154, 'log scale', { a: 'end', s: 13 }) + line(40, 146, 960, 146, 'k') +
        row(1, 196, '10', [0.2, '≈ 0.2 s'], [0.1, '≈ 0.1 s']) +
        row(2, 266, '1,000', [271, '≈ 4.5 min'], [0.95, '≈ 1 s']) +
        row(3, 336, '100,000', null, [118, '≈ 2 min']) +
        frag(4, t(40, 420, 'The array is still all there in the question.', { s: 20, w: 600 }) +
          t(40, 450, 'What the stand-in removes is the thousand copies of the loop.', { s: 20, w: 600, c: 'sp' }) +
          cap(40, 500, 'The loop walks a.iter() here. Over the array by value, the step check failed', { s: 14 }) +
          cap(40, 520, 'at 100 elements in this version.', { s: 14 }));
    } });

  /* ============ S8 · Outro ============ */
  add({ s: 8, ti: 'Recap', b: '5.9',
    tech: 'Four recap rows build, each with its colour chip, a bold title and a line: Stubs (orange, padlock), Function contracts (lilac with a teal tick), Loop invariants (lilac flag), Quantifiers (lilac). Step 5: a dark band with the closing line and "Model-Checked Rust · video 5 of 5".',
    mo: ['Three stand-ins, and the words for them.', 'Stubs.', 'Function contracts.', 'Loop invariants.', 'Quantifiers.', 'Model-Checked Rust · video 5 of 5.'],
    vo: "So, to recap. {s1} Stubs replace a function for one harness. Kani checks your code against the stub, so the stub must allow everything the real function could do. {s2} Function contracts: requires and ensures, checked once by a proof for contract harness, then used at every call by stub verified. At a call, the requires must be shown. {s3} Loop invariants: the base case, plus one arbitrary turn, replaces every turn. That proves that if the loop ends, the result holds, so check that it ends separately. {s4} And quantifiers, forall and exists, over a fixed range, say one thing about every element. {s5} Write a harness, let every input be possible, and when the code is too big to unroll, put something smaller in its place, and make Kani check that too.",
    why: 'The video in four lines, and the series’ one-line answer.',
    svg: () => {
      const R = (f, y, c, title, body, icon = '') => frag(f, rect(40, y - 22, 10, 50, c, 0.9, { rx: 2 }) + icon + t(66, y - 2, title, { s: 20, w: 700 }) + t(66, y + 22, body, { s: 16, c: 'p' }));
      return hd('Stand-Ins') +
        R(1, 112, 'tr', 'Stubs', 'replace a function for one harness; the stub must allow all the real one could do', trust(210, 104)) +
        R(2, 192, 'sp', 'Function contracts', 'requires and ensures: checked once by proof_for_contract, used at every call by stub_verified', t(276, 112 + 80 - 2, '✓', { s: 20, c: 'pf', w: 800 })) +
        R(3, 272, 'sp', 'Loop invariants', 'base case + one arbitrary turn: if the loop ends, the result holds; check it ends separately') +
        R(4, 352, 'sp', 'Quantifiers', 'forall! and exists!, over a fixed usize range: one line about every element') +
        frag(5, rect(0, 420, 1000, 142.5, BG, 0.97) + t(500, 462, 'Write a harness, let every input be possible, and when the code is too big to unroll,', { a: 'middle', s: 19, w: 700 }) +
          t(500, 490, 'put something smaller in its place, and make Kani check that too.', { a: 'middle', s: 19, w: 700 }) +
          t(500, 530, 'Model-Checked Rust · video 5 of 5', { a: 'middle', s: 15, c: 'd' }));
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
