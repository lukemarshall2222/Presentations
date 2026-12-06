/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 1)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, check, cross, ring, rs, tty, panel, trust, chip, z3, verdict, mode, contract, code, note, col, n1, hl } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What Verus is', fam: 'z' },
    { id: 'S2', name: 'Contracts', fam: 'sp' },
    { id: 'S3', name: 'assert, assume, compile', fam: 'tr' },
    { id: 'S4', name: 'Spec arithmetic', fam: 'ex' },
    { id: 'S5', name: 'Three modes', fam: 'pf' },
    { id: 'S6', name: 'What ghost code can do', fam: 'a' },
    { id: 'S7', name: 'Triangle numbers', fam: 'ok' },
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
  const hd = (s, sub) => t(40, 50, s, { s: 24, w: 800 }) + (sub ? t(40 + s.length * 13.2 + 18, 50, sub, { s: 16, c: 'd' }) : '');
  const ringAt = f => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const BG = '#111318', CARD = '#1b1f27';
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.rx || 0}" fill="${col(c)}" fill-opacity="${fo}"${o.sw ? ` stroke="${col(o.sc || c)}" stroke-width="${o.sw}"` : ''}${o.dash ? ' stroke-dasharray="6 5"' : ''}/>`;
  const path = (d, c, o = {}) => `<path d="${d}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.2}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>`;
  // code-card geometry (rs): centre y and baseline of line i, x of column c
  const LY = (y, i, s = 14) => n1(y + 9 + i * s * 1.5 + s * 0.75);
  const BL = (y, i, s = 14) => n1(y + 9 + s + i * s * 1.5);
  const CX = (x, c, s = 14) => n1(x + 16 + c * s * 0.6);
  // a highlight bar behind line i of a code card
  const hlb = (x, y, lines, i, c, s = 14) => rs(x, y, lines, { s, only: 'hl', hl: [i], hc: c });
  // a coloured underline under columns c0 … c0+n of line i
  const ul = (x, y, i, c0, n, s = 14, c = 'r') => line(CX(x, c0, s), BL(y, i, s) + 4, CX(x, c0 + n, s), BL(y, i, s) + 4, c, { sw: 2.5 });
  // hide lines i0..i1 of a card (ghost erasure); keepGut leaves the mode bar visible
  const cover = (x, y, i0, i1, w, s = 14, keepGut) => rect(x + (keepGut ? 12 : 3), y + 9 + i0 * s * 1.5 - 1, w - (keepGut ? 15 : 6), (i1 - i0 + 1) * s * 1.5 + 1, CARD, 1);
  // rewrite line i of a card in place
  const reline = (x, y, i, w, txt, s = 14) => cover(x, y, i, i, w, s, true) +
    `<text x="${n1(x + 16)}" y="${BL(y, i, s)}" font-size="${s}" class="mono" xml:space="preserve" fill="${col('i')}">${hl(txt)}</text>`;
  // verdict marks beside a code line (y is the line's centre)
  const ok = (x, y, s = 24) => check(x, y + s * 0.36, 'g', s);
  const no = (x, y, s = 24) => cross(x, y + s * 0.36, 'r', s);
  // a terminal sized to its rows
  const TT = (x, y, w, rows, o = {}) => { const s = o.s || 13; return tty(x, y, w, n1(30 + rows.length * s * 1.45 + 12), rows, { ...o, s }); };
  const E = (m, k = 'error') => [[k, k === 'error' ? 'r' : 'd'], [': ' + m, k === 'error' ? 'i' : 'd']];
  const RES = (v, n) => [['verification results:: ', 'p'], [`${v} verified, ${n} errors`, n ? 'r' : 'g']];
  const DIM = s => [[s, 'd']];
  const CARET = (pad, marks, tail = '') => [[pad, 'p'], [marks + tail, 'r']];
  // i8 number line, used in the octuple frames
  const nlBar = (X, v0, v1, y, c, lo = 250, hi = 985) => {
    const a = Math.max(lo, X(v0)), b = Math.min(hi, X(v1));
    const over = X(v0) < lo || X(v1) > hi;
    return rect(a, y - 7, b - a, 14, c, 0.55, { rx: 3 }) + (over ? cap(b + 2 > 960 ? b - 30 : b + 6, y - 10, '…', { c: 'r', s: 16 }) : '');
  };
  const card = (x, y, lines, s) => rs.size(lines, s);

  /* ---------------- shared code ---------------- */
  const OCT0 = ['fn octuple(x1: i8) -> i8 {', '    let x2 = x1 + x1;', '    let x4 = x2 + x2;', '    x4 + x4', '}'];
  const BODY = ['{', '    let x2 = x1 + x1;', '    let x4 = x2 + x2;', '    x4 + x4', '}'];
  const OCT07 = ['fn octuple(x1: i8) -> i8', '    requires', '        -16 <= x1,', '        x1 < 16,', ...BODY];
  const OCT08 = ['fn octuple(x1: i8) -> (x8: i8)', '    requires', '        -16 <= x1 < 16,', '    ensures', '        x8 == 8 * x1,', ...BODY];
  const PRINT = ['#[verifier::external_body]', 'fn print_two_digit_number(i: i8)', '    requires', '        -99 <= i < 100,', '{', '    println!("The answer is {}", i);', '}'];
  const MAINP = ['fn main() {', '    let n = octuple(10);', '    assert(n == 80);', '    print_two_digit_number(n);', '}'];
  const LEMMA = ['pub proof fn lemma_min(x: int, y: int)', '    ensures', '        min(x, y) <= x,', '        min(x, y) <= y,', '        min(x, y) == x || min(x, y) == y,', '{', '}'];
  const TRI = ['spec fn triangle(n: nat) -> nat', '    decreases n,', '{', '    if n == 0 { 0 }', '    else { n + triangle((n - 1) as nat) }', '}'];
  const MONO = ['proof fn triangle_is_monotonic(i: nat, j: nat)', '    ensures', '        i <= j ==> triangle(i) <= triangle(j),', '    decreases j,', '{', '    if j == 0 {', '    } else {', '        triangle_is_monotonic(i, (j - 1) as nat);', '    }', '}'];
  const LOOP = ['fn loop_triangle(n: u32) -> (sum: u32)', '    requires triangle(n as nat) <= u32::MAX,', '    ensures sum == triangle(n as nat),', '{', '    let mut sum: u32 = 0;', '    let mut idx: u32 = 0;', '    while idx < n', '        invariant', '            idx <= n,', '            sum == triangle(idx as nat),', '            triangle(n as nat) <= u32::MAX,', '        decreases n - idx,', '    {', '        idx = idx + 1;', '        assert(sum + idx <= u32::MAX) by {', '            triangle_is_monotonic(idx as nat, n as nat);', '        }', '        sum = sum + idx;', '    }', '    sum', '}'];
  const LOOP_G = 'esseeeepppppeeppp' + 'eeee';
  const TRI_G = 'ssssss', MONO_G = 'pppppppppp';

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'It passes its test', b: '1.1',
    tech: 'Plain, uncoloured editor cards: octuple (src/lib.rs) on the left, a #[test] asserting octuple(10) == 80 on the right. Step 1: a terminal "test eight_times_ten ... ok" and a big green tick. Step 2: println!("{}", octuple(20)) with two output panels: release build "-96", debug build "panicked … attempt to add with overflow", and a dim "8 × 20 = 160, but an i8 stops at 127". Step 3: an amber line across the bottom.',
    mo: ['A small function and its test.', 'The test passes.', 'octuple(20): -96, or a panic.', 'A bug the test never tried.'],
    vo: "Here's a small Rust function. octuple takes an i8 and multiplies it by eight, by doubling three times. {s1} Here's a test: octuple of ten should be eighty. It passes. {s2} Now call it with twenty. Eight times twenty is a hundred and sixty, but an i8 stops at a hundred and twenty-seven. A release build wraps round to minus ninety-six; a debug build panics. {s3} So this function passes its test, and it has a bug the test never tried.",
    why: 'A familiar failure: tested code that is still wrong.',
    svg: () => hd('A function and its test') +
      code(40, 96, OCT0, 'p', { s: 18, title: 'src/lib.rs' }) +
      code(420, 96, ['#[test]', 'fn eight_times_ten() {', '    assert_eq!(octuple(10), 80);', '}'], 'p', { s: 16, title: 'tests' }) +
      frag(1, TT(420, 226, 360, ['$ cargo test', [['test eight_times_ten ... ', 'p'], ['ok', 'g']]], { s: 15, title: 'terminal' }) + check(830, 282, 'g', 40)) +
      frag(2, code(40, 340, ['println!("{}", octuple(20));'], 'p', { s: 18 }) + arr(384, 362, 432, 362, 'd') +
        TT(440, 326, 190, [[['-96', 'r']]], { s: 18, title: 'release build' }) +
        TT(650, 326, 310, ['panicked at …', [['attempt to add with overflow', 'r']]], { s: 14, title: 'debug build' }) +
        cap(40, 420, '8 × 20 = 160, but an i8 stops at 127')) +
      frag(3, t(500, 494, 'It passes its test. It also has a bug the test never tried.', { a: 'middle', s: 23, w: 700, c: 'a' })) });

  const OCTV = ['fn octuple(x1: i8) -> i8', '+2    requires -16 <= x1 < 16,', '{', '    let x2 = x1 + x1;', '    let x4 = x2 + x2;', '    x4 + x4', '}'];
  add({ s: 0, ti: 'Checked for every input', b: '1.1',
    tech: 'The same code, now coloured with exec mode bars, inside a dashed teal frame labelled "verus! { … }". Step 1: an arrow into the Z3 box; a red underline and ✗ under each of x1 + x1, x2 + x2, x4 + x4; terminal with the first overflow error, "… twice more", "1 verified, 1 errors". Step 2: the requires line types in (lilac bar); ✗s become ✓s; terminal "2 verified, 0 errors"; green VERIFIED stamp. Step 3: two i8 number lines (-128 … 127): x1 with -16 … 15 lit blue, 8 × x1 with -128 … 120 lit green, joined by dashed fan lines. Step 4: dark band with the title card.',
    mo: ['The same code, inside verus!', 'Three possible overflows, found without running.', 'One requires line: verified.', 'Every allowed input lands inside the i8 range.', 'Three Kinds of Code · Verified Rust · video 1 of 9.'],
    vo: "Now put the same code inside a verus block, and ask Verus to check it. {s1} Without running anything, and without being shown the bad input, it flags all three additions: each one might overflow. {s2} Add one line, a requires clause saying x1 is at least minus sixteen and less than sixteen, and Verus accepts the function. {s3} That isn't thirty-two inputs tested one by one. It's a proof that every allowed input lands inside the i8 range after multiplying by eight. {s4} This video is about how that works, and about the three kinds of code that make it work.",
    why: 'Shows what a verifier adds over a test, and names the video.',
    svg: () => {
      const X = v => 120 + (v + 128) * 3.06;
      const P = [[3, 13], [4, 13], [5, 4]];
      return hd('Checked for every input') +
        t(40, 74, 'verus! {  …  }', { s: 15, m: 1, c: 'pf' }) + box(40, 82, 334, 216, 'pf', { fo: 0.03, dash: 1, sw: 1.5 }) +
        rs(56, 98, OCTV, { s: 16, gut: 'esseeee' }) +
        frag(1, arr(382, 186, 416, 186, 'd') + z3(420, 150, { w: 110, h: 72 }) +
          fragOut(2, P.map(([i, c]) => ul(56, 98, i, c, 7, 16) + no(322, LY(98, i, 16))).join('') +
            TT(548, 112, 412, ['$ verus octuple.rs', E('possible arithmetic underflow/overflow'), '  |     let x2 = x1 + x1;', CARET('  |              ', '^^^^^^^'), DIM('… twice more: x2 + x2, x4 + x4'), RES(1, 1)]))) +
        frag(2, P.map(([i]) => ok(322, LY(98, i, 16))).join('') + TT(548, 112, 412, ['$ verus octuple.rs', RES(2, 0)]) + stamp(754, 240, 'VERIFIED', 'g', { s: 24 })) +
        frag(3, t(40, 356, 'x1', { s: 16, m: 1 }) + line(X(-128), 350, X(127), 350, 'd') + rect(X(-16), 343, X(15) - X(-16), 14, 'ex', 0.6, { rx: 3 }) +
          [[-128, -128], [-16, -16], [15, 15], [127, 127]].map(([v]) => cap(X(v), 378, String(v), { a: 'middle', s: 13 })).join('') +
          t(40, 456, '8 × x1', { s: 16, m: 1 }) + line(X(-128), 450, X(127), 450, 'd') + rect(X(-128), 443, X(120) - X(-128), 14, 'g', 0.55, { rx: 3 }) +
          [-128, 120].map(v => cap(X(v), 478, String(v), { a: 'middle', s: 13 })).join('') +
          line(X(-16), 358, X(-128), 442, 'd', { dash: 1, sw: 1.5 }) + line(X(15), 358, X(120), 442, 'd', { dash: 1, sw: 1.5 }) +
          t(500, 520, '32 allowed inputs: all proved at once, not tried one by one', { a: 'middle', s: 18, c: 'p' })) +
        frag(4, rect(0, 196, 1000, 160, BG, 0.96) + t(500, 282, 'Three Kinds of Code', { a: 'middle', s: 58, w: 800 }) +
          t(500, 324, 'Verified Rust · video 1 of 9', { a: 'middle', s: 18, c: 'd' }));
    } });

  /* ============ S1 · What Verus is ============ */
  add({ s: 1, ti: 'The pipeline', b: '1.2',
    tech: 'The series pipeline, drawn left to right on one row: a blue Rust file card "octuple.rs / code + specification" → a teal Verus box. Step 1: → a stack of three amber question cards, the top one reading "is there any input that breaks this?". Step 2: → the slate Z3 machine with the caption "SMT solver: decides whether a logical formula can be made true". Step 3: → two verdict lines, ✓ unsat "verified", ✗ sat "error". Step 4: a slate band "static: nothing is added to the running program". Step 5: a line on help for harder facts and a grey scope note.',
    mo: ['Rust code and its specification, into Verus.', 'Verus turns them into questions.', 'The questions go to Z3.', 'No breaking input: verified.', 'Static: nothing added at run time.', 'Simple facts alone; harder ones need help.'],
    vo: "So what is Verus? It checks Rust code against a specification: a precise statement of what the code must do. {s1} It turns your code and its specification into questions, all of one shape: is there any input that breaks this? {s2} The questions go to Z3, an SMT solver: a program that decides whether a logical formula can be made true. {s3} If no breaking input exists, the code is verified. If one does, you get an error. {s4} All of this happens before the program runs. Nothing is added to the running program. {s5} Z3 proves simple facts on its own; harder ones need your help, and most of this video is about that help. Verus covers much of Rust, not all of it, and it trusts the solver and the compiler.",
    why: 'The one picture of how checking works, reused for the rest of the series.',
    svg: () => hd('What Verus does') +
      box(40, 160, 140, 84, 'ex', { fo: 0.08 }) + t(110, 196, 'octuple.rs', { a: 'middle', s: 15, m: 1 }) + t(110, 222, 'code + specification', { a: 'middle', s: 13, c: 'd' }) +
      arr(186, 202, 220, 202, 'd') + box(226, 160, 120, 84, 'pf', { l: 'Verus', ls: 22, fo: 0.1 }) +
      frag(1, arr(352, 202, 390, 202, 'd') + [0, 1, 2].map(k => box(396 + k * 8, 150 + k * 8, 190, 76, 'a', { fo: 0.08, sw: 1.5 })).join('') +
        t(507, 200, 'is there any input', { a: 'middle', s: 15 }) + t(507, 220, 'that breaks this?', { a: 'middle', s: 15 })) +
      frag(2, arr(608, 202, 642, 202, 'd') + z3(648, 162, { w: 120, h: 80 }) + t(708, 270, 'SMT solver: decides whether a', { a: 'middle', s: 14, c: 'd' }) +
        t(708, 289, 'logical formula can be made true', { a: 'middle', s: 14, c: 'd' })) +
      frag(3, arr(774, 202, 808, 202, 'd') + verdict(826, 186, 'unsat', { l: 'verified' }) + verdict(826, 228, 'sat', { l: 'error' }) +
        cap(812, 254, 'no such input / one exists', { s: 13 })) +
      frag(4, box(40, 330, 920, 64, 's', { fo: 0.05 }) + t(60, 370, 'Static: checked before the program runs.', { s: 20, w: 700 }) +
        t(470, 370, 'Nothing is added to the running program.', { s: 18, c: 'p' })) +
      frag(5, t(40, 446, 'Z3 proves simple facts about numbers and logic on its own. Harder ones need your help.', { s: 18 }) +
        cap(40, 488, 'Verus covers a large part of Rust, not all of it. It trusts the solver and the compiler.', { s: 15 })) });

  const MIN = ['use vstd::prelude::*;', 'verus! {', 'spec fn min(x: int, y: int) -> int {', '    if x <= y { x } else { y }', '}', 'fn main() {', '    assert(min(10, 20) == 10);', '    assert(min(-10, -20) == -20);', '    assert(forall|i: int, j: int| min(i, j) <= i && min(i, j) <= j);', '    assert(forall|i: int, j: int| min(i, j) == i || min(i, j) == j);', '    assert(forall|i: int, j: int| min(i, j) == min(j, i));', '}', '} // verus!'];
  add({ s: 1, ti: 'One file, one language', b: '1.2',
    tech: 'A whole Verus file (getting_started.rs, 13 lines, 14 px) with mode bars: lilac spec fn min, blue fn main, teal asserts. Step 1: a dashed teal outline round the verus! block; dim notes beside lines 1–2 ("vstd: Verus’s library", "verus! { … }: checked; outside: ignored"). Step 2: three mode tags beside the code (spec / exec / proof) with one-line jobs. Step 3: a terminal "$ verus getting_started.rs" / "1 verified, 0 errors" and a green stamp. Step 4: the three forall lines glow amber; a caption on forall.',
    mo: ['A whole Verus file: ordinary Rust.', 'vstd, and the verus! macro.', 'Three kinds of line.', 'Verified.', 'forall: every pair of integers.'],
    vo: "Here's a whole Verus file, and it's ordinary Rust. {s1} It imports Verus's library, vstd, and wraps the code in a verus macro. Everything inside is checked; anything outside is ignored. {s2} Inside are three kinds of line. A spec function, min, defines the smaller of two integers. main is ordinary code. And the asserts are claims to prove. There's no separate language: it's all Rust syntax, checked by Rust's type checker. {s3} Run verus on the file: one function verified, no errors. {s4} The last three asserts use forall: for every pair of integers, not just the ones written down. Each has been proved for all of them.",
    why: 'The first real run, and a preview of the three colours.',
    svg: () => {
      const y = 84, gut = '  sssepppppe ';
      return hd('One file, one language') + rs(40, y, MIN, { s: 14, gut, title: 'getting_started.rs' }) +
        frag(1, rect(46, y + 9 + 21 - 2, 608, 12 * 21 + 3, 'pf', 0.04, { rx: 6, sw: 1.5, dash: 1 }) +
          cap(680, LY(y, 0) + 5, 'vstd: Verus’s library') + cap(680, LY(y, 1) + 5, 'verus! { … }: checked') + cap(680, LY(y, 12) + 5, 'outside it: ignored')) +
        frag(2, mode(680, LY(y, 3) - 12, 'spec') + t(744, LY(y, 3) + 5, 'a definition', { s: 15 }) +
          mode(680, LY(y, 5) - 12, 'exec') + t(744, LY(y, 5) + 5, 'ordinary code', { s: 15 }) +
          mode(680, LY(y, 8) - 12, 'proof') + t(752, LY(y, 8) + 5, 'claims to prove', { s: 15 }) +
          cap(680, LY(y, 10) + 24, 'Rust syntax, Rust’s type checker', { s: 14 })) +
        frag(3, TT(40, 396, 620, ['$ verus getting_started.rs', RES(1, 0)], { s: 14 }) + stamp(800, 438, 'VERIFIED', 'g', { s: 24 })) +
        frag(4, [8, 9, 10].map(i => hlb(40, y, MIN, i, 'a')).join('') +
          t(40, 516, '{a|forall}: for every pair of integers, not just the ones written down', { s: 18 }));
    } });

  const MAIN6 = ['fn main() {', '    assert(min(10, 20) == 10);', '    assert(min(-10, -20) == -20);', '    assert(forall|i: int, j: int| min(i, j) <= i && min(i, j) <= j);', '    assert(forall|i: int, j: int| min(i, j) == i || min(i, j) == j);', '    assert(forall|i: int, j: int| min(i, j) == min(j, i));', '+1    assert(forall|i: int, j: int| min(i, j) == min(i, i));', '}'];
  add({ s: 1, ti: 'A false claim, then compile', b: '1.2',
    tech: 'main from the same file (min is above it, off screen). Step 1: a sixth assert types in, glowing amber: min(i, j) == min(i, i). Step 2: ✗ beside it; terminal with "error: assertion failed", the line, carets under the whole forall, "0 verified, 1 errors". Step 3: an amber note: i = 2, j = 1 gives 1 on the left and 2 on the right; Verus doesn’t print it. Step 4: error and note fade; the sixth line is gone; all assert lines fade (erased), leaving fn main() { }; terminal "--compile", "1 verified, 0 errors", the binary prints nothing; caption "asserts are erased". Step 5: a slate strip: VS Code with verus-analyzer · a browser playground.',
    mo: ['Add a sixth assert.', 'It’s false.', 'Assertion failed, for some input.', 'Which input? You work it out.', 'Compile: the asserts are erased.', 'Editors and a playground.'],
    vo: "Add a sixth assert: min of i and j equals min of i and i. {s1} That one's false. {s2} Verus says assertion failed, under the whole claim. {s3} Try i equals two and j equals one: the left side is one, the right side is two. Verus doesn't print that counterexample. It tells you the claim fails for some input, and you work out why. {s4} Take the line back out, and add dash dash compile. Verus verifies the file, then builds a program that does nothing: asserts are erased before compiling. They were never meant to run. {s5} You can also run Verus in VS Code, with verus-analyzer, or in a browser playground.",
    why: 'What failure looks like, and the first glimpse of erasure.',
    svg: () => {
      const y = 80, w = rs.size(MAIN6, 14).w;
      return hd('A false claim') + rs(40, y, MAIN6, { s: 14, gut: 'eppppppe' }) +
        frag(1, hlb(40, y, MAIN6, 6, 'a')) +
        frag(2, fragOut(4, no(682, LY(y, 6)) + TT(40, 284, 660, [E('assertion failed'), '   |     assert(forall|i: int, j: int| min(i, j) == min(i, i));', CARET('   |            ', '^'.repeat(45), ' assertion failed'), RES(0, 1)]))) +
        frag(3, fragOut(4, note(712, 284, 248, 150, 'try i = 2, j = 1:\nmin(2, 1) is 1\nmin(2, 2) is 2\nVerus doesn’t print this:\nit says the claim fails\nfor some input.', 'a', { s: 14 }))) +
        frag(4, cover(40, y, 1, 6, w, 14) + TT(40, 284, 660, ['$ verus getting_started.rs --compile', RES(1, 0), '$ ./getting_started', DIM('(prints nothing)')]) +
          t(712, 314, 'The asserts are erased.', { s: 18, w: 700, c: 'pf' }) + t(712, 340, 'They were never meant', { s: 16 }) + t(712, 362, 'to run.', { s: 16 })) +
        frag(5, box(40, 456, 920, 54, 's', { fo: 0.05 }) + t(60, 489, 'In an editor: VS Code with verus-analyzer   ·   nothing to install: a browser playground', { s: 16 }));
    } });

  /* ============ S2 · Contracts ============ */
  const OCT64 = ['fn octuple(x1: i8) -> i8', '    requires', '        -64 <= x1,', '        x1 < 64,', ...BODY];
  add({ s: 2, ti: 'Tightening the range', b: '1.3',
    tech: 'octuple with a requires of -64 <= x1, x1 < 64 (lilac bars). Below, four rows of i8 number lines (-128 … 127, dashed limits): x1, x2 = x1 + x1, x4 = x2 + x2, x4 + x4. Step 1: ✓ ✗ ✗ beside the three additions; rows show x1 ±64 (blue), x2 inside (green), x4 and the result running off the line (red, "…"); terminal with the overflow at x2 + x2, "… and again under x4 + x4", "1 verified, 1 errors". Step 2: the bounds are rewritten to -16 / 16 (amber flash); all ✓; rows ±16, ±32, ±64, -128 … 120 all green; terminal "2 verified, 0 errors". Step 3: caption box on what a precondition means.',
    mo: ['A loose bound: ±64.', 'The first doubling fits; the next two don’t.', 'Tighten to ±16: every step fits.', 'The caller promises; the body may assume.'],
    vo: "Back to octuple. A requires clause limits which arguments are allowed. Try a loose bound first: minus sixty-four up to sixty-four. {s1} Now the first doubling is safe, but the second and third might still overflow. Each doubling doubles the range, and the second one runs off the end of the i8 line. {s2} Tighten the bound to sixteen, and every step fits: the last one ends between minus a hundred and twenty-eight and a hundred and twenty. {s3} A precondition is a promise the caller makes. Inside the function, Verus may assume it.",
    why: 'requires as a range, seen shrinking until everything fits.',
    svg: () => {
      const y = 80, s = 15, w = rs.size(OCT64, s).w, X = v => 330 + (v + 128) * 2.4;
      const rows = (r, f) => r.map(([a, b, c], k) => nlBar(X, a, b, 344 + k * 44, c)).join('');
      const add3 = [5, 6, 7];
      return hd('A promise from the caller') + rs(40, y, OCT64, { s, gut: 'essseeeee' }) +
        ['x1', 'x2 = x1 + x1', 'x4 = x2 + x2', 'x4 + x4'].map((l, k) => t(40, 349 + k * 44, l, { s: 15, m: 1 }) + line(X(-128), 344 + k * 44, X(127), 344 + k * 44, 'k', { sw: 1.5 })).join('') +
        line(X(-128), 326, X(-128), 488, 'd', { dash: 1, sw: 1.2 }) + line(X(127), 326, X(127), 488, 'd', { dash: 1, sw: 1.2 }) +
        [-128, 0, 127].map(v => cap(X(v), 510, String(v), { a: 'middle', s: 13 })).join('') +
        frag(1, fragOut(2, [ok, no, no].map((m, k) => m(312, LY(y, add3[k], s))).join('') +
          rows([[-64, 63, 'ex'], [-128, 126, 'g'], [-256, 252, 'r'], [-512, 504, 'r']]) +
          TT(340, 80, 520, [E('possible arithmetic underflow/overflow'), '  |     let x4 = x2 + x2;', CARET('  |              ', '^^^^^^^'), DIM('… and again under x4 + x4'), RES(1, 1)]))) +
        frag(2, hlb(40, y, OCT64, 2, 'a', s) + hlb(40, y, OCT64, 3, 'a', s) + reline(40, y, 2, w, '        -16 <= x1,', s) + reline(40, y, 3, w, '        x1 < 16,', s) +
          add3.map(i => ok(312, LY(y, i, s))).join('') + rows([[-16, 15, 'ex'], [-32, 30, 'g'], [-64, 60, 'g'], [-128, 120, 'g']]) +
          TT(340, 80, 520, ['$ verus octuple.rs', RES(2, 0)])) +
        frag(3, box(340, 214, 620, 82, 'sp', { fo: 0.06 }) + t(360, 248, 'A precondition is a promise the caller makes.', { s: 19, w: 700 }) +
          t(360, 278, 'Inside the function, Verus may assume it.', { s: 18, c: 'pf' }));
    } });

  add({ s: 2, ti: 'Calls are checked', b: '1.3',
    tech: 'Left: octuple as a contract card (blue signature strip, lilac requires rows -16 <= x1, / x1 < 16,) sitting on top of its body card. Right: main calling octuple(20). Step 1: an amber arrow from the 20 to the card’s x1 < 16 row, ✗ on that row; terminal "precondition not satisfied" with the failed clause marked and the call underlined, "1 verified, 1 errors". Step 2: the call is rewritten to octuple(10), green arrow, ✓, terminal "2 verified, 0 errors". Step 3: a slate box on chained comparison.',
    mo: ['octuple’s contract, on top of its body.', 'octuple(20): precondition not satisfied.', 'octuple(10): verified.', 'Chained comparisons.'],
    vo: "Think of the requires clauses as a label on top of the function: its contract. {s1} Now main calls octuple with twenty. Verus checks the argument against every requires clause, and twenty is not less than sixteen. It reports precondition not satisfied, and points at both the clause that failed and the call. {s2} Call it with ten instead, and both functions verify. {s3} One small convenience: comparisons can be chained. Minus sixteen, less or equal x1, less than sixteen, means both comparisons at once, joined by and.",
    why: 'Preconditions are checked at every call site.',
    svg: () => {
      const M = ['fn main() {', '    let n = octuple(20);', '}'], mw = rs.size(M, 16).w;
      return hd('Calls are checked') +
        contract(40, 90, 'fn octuple(x1: i8) -> i8', ['-16 <= x1,', 'x1 < 16,'], [], { w: 360, s: 16 }) +
        rs(40, 222, BODY, { s: 15, w: 360, gut: 'eeeee' }) + rs(520, 90, M, { s: 16, gut: 'eee' }) +
        frag(1, fragOut(2, arr(516, LY(90, 1, 16), 406, 186, 'a') + t(420, 228, '20 < 16 ?', { s: 15, c: 'a', w: 700, m: 1 }) + no(340, 188) +
          TT(430, 260, 530, [E('precondition not satisfied'), ' 6 |         x1 < 16,', [['   |         ', 'p'], ['------- failed precondition', 'r']], '...', '13 |     let n = octuple(20);', CARET('   |             ', '^^^^^^^^^^^'), RES(1, 1)]))) +
        frag(2, reline(520, 90, 1, mw, '    let n = octuple(10);', 16) + arr(516, LY(90, 1, 16), 406, 186, 'g') + t(420, 228, '10 < 16 ✓', { s: 15, c: 'g', w: 700, m: 1 }) + ok(340, 188) +
          TT(430, 260, 530, ['$ verus octuple.rs', RES(2, 0)])) +
        frag(3, box(40, 430, 920, 84, 's', { fo: 0.05 }) + t(60, 464, '-16 <= x1 < 16', { s: 18, m: 1, c: 'sp' }) + t(240, 464, 'means', { s: 17, c: 'd' }) +
          t(310, 464, '-16 <= x1 && x1 < 16', { s: 18, m: 1, c: 'sp' }) + cap(60, 494, 'one clause or two: the same promise'));
    } });

  const MAIN07 = ['fn main() {', '    let n = octuple(10);', '    assert(n == 80);', '}'];
  add({ s: 2, ti: 'Pause: does the assert hold?', b: '1.3',
    tech: 'Left: octuple with requires only (no ensures), and main: let n = octuple(10); assert(n == 80);. Right: the question in amber. ' + PAUSE + ' Step 2: ✗ beside the assert; terminal "assertion failed" under n == 80, "1 verified, 1 errors"; a dim line "even though octuple(10) returns 80 when it runs".',
    mo: ['octuple(10) really is 80. Does Verus accept the assert?', 'Pause: 4 s.', 'No: assertion failed.'],
    vo: "Here's octuple with its requires, and a main that calls it with ten and then asserts that the result is eighty. Octuple of ten really is eighty. So, does Verus accept the assert? {s1} <gap 4> {s2} No. Assertion failed, right under n equals eighty. The code is right, and the claim is true, but Verus can't prove it.",
    why: 'Pause beat 1: predict the verdict on a call without a postcondition.',
    svg: () => {
      const L = [...OCT07, ...MAIN07], y = 84;
      return hd('Your turn') + rs(40, y, L, { s: 15, gut: 'essseeeeeeepe', title: 'no ensures yet' }) +
        t(640, 150, 'octuple(10) really is 80.', { a: 'middle', s: 22 }) + t(640, 190, 'Does Verus accept the assert?', { a: 'middle', s: 26, c: 'a', w: 700 }) +
        ringAt(1) +
        frag(2, no(306, LY(y, 11, 15)) + TT(340, 250, 620, [E('assertion failed'), '14 |     assert(n == 80);', CARET('   |            ', '^^^^^^^', ' assertion failed'), RES(1, 1)]) +
          cap(340, 400, 'even though octuple(10) returns 80 when it runs', { s: 16 }));
    } });

  add({ s: 2, ti: 'Callers see the contract', b: '1.3',
    tech: 'Left: octuple’s contract card (requires only) above its body card. Right: main with the failed assert (✗). Step 1: the body card frosts over, "body: not visible to callers"; an amber arrow from main to the card, "main sees only the contract". Step 2: the card is replaced by one with the named return value (x8: i8) (amber tag "named return value") and an ensures row x8 == 8 * x1. Step 3: ✓ on the assert; terminal "2 verified, 0 errors"; a closing line.',
    mo: ['Why it failed.', 'Callers see only the contract.', 'Add a postcondition.', 'Now the assert verifies.'],
    vo: "Here's why. When Verus checks main, it doesn't look inside octuple at all. {s1} The body is hidden. All main can see is the contract, and this contract only talks about the argument. It promises nothing about what comes back. {s2} So add a postcondition. Give the return value a name, x8, and add an ensures clause: x8 equals eight times x1. {s3} Now the promise is public, and main's assert verifies. Callers never see a function's body. They see its contract.",
    why: 'The contract is the whole interface: the key idea of modular verification.',
    svg: () => hd('Callers see the contract') +
      fragOut(2, contract(40, 90, 'fn octuple(x1: i8) -> i8', ['-16 <= x1 < 16,'], [], { w: 400, s: 15 })) +
      rs(40, 252, BODY, { s: 15, w: 400, gut: 'eeeee' }) + rs(560, 90, MAIN07, { s: 16, gut: 'eepe' }) + fragOut(3, no(850, LY(90, 2, 16))) +
      frag(1, rect(40, 252, 400, 130.5, '#2a2f3a', 1, { rx: 10 }) + t(240, 323, 'body: not visible to callers', { a: 'middle', s: 17, c: 'd' }) +
        arr(556, 140, 446, 140, 'a') + t(560, 236, 'main sees only the contract', { s: 17, c: 'a', w: 700 })) +
      frag(2, rect(40, 90, 400, 145, BG, 1) + contract(40, 90, 'fn octuple(x1: i8) -> (x8: i8)', ['-16 <= x1 < 16,'], ['x8 == 8 * x1,'], { w: 400, s: 15 }) +
        t(297, 80, 'named return value', { a: 'middle', s: 13, c: 'a', w: 700 }) + rect(258, 93, 78, 22, 'a', 0.12, { rx: 4, sw: 1.5 })) +
      frag(3, ok(850, LY(90, 2, 16)) + TT(560, 262, 400, ['$ verus octuple.rs', RES(2, 0)]) +
        t(500, 440, 'Callers never see a function’s body. They see its contract.', { a: 'middle', s: 22, w: 700 })) });

  add({ s: 2, ti: 'Modular verification', b: '1.3',
    tech: 'Three boxes in a row: blue fn main, the lilac contract card (requires -16 <= x1 < 16 above a divider, ensures x8 == 8 * x1 below), blue fn octuple. Step 1: arrows between main and the card: amber "must show" into requires, green "may assume" out of ensures; "checking main". Step 2: the same on octuple’s side, reversed: requires "may assume", ensures "must show"; "checking octuple". Step 3: a bold line and a dim line on what this buys and costs. Step 4: a teal box defining specifications and ghost code.',
    mo: ['Two functions, one contract between them.', 'Checking main.', 'Checking octuple.', 'Many small questions; contracts are the work.', 'Specifications are ghost code.'],
    vo: "This is modular verification. {s1} When Verus checks main, the requires is something main must show at the call, and the ensures is something it may assume afterwards. {s2} When it checks octuple, it's the other way round: the requires is assumed, and the ensures must be shown from the body. {s3} So each function is checked once, on its own, against contracts only. A big program becomes many small questions. The cost is writing the contracts, and that's where the real effort goes. {s4} Requires, ensures and asserts are specifications. They're ghost code: in the source for the checker, and not in the compiled program.",
    why: 'Why contracts make verification scale, and the first definition of ghost code.',
    svg: () => hd('Modular verification') +
      box(40, 150, 210, 180, 'ex', { fo: 0.08 }) + t(145, 246, 'fn main', { a: 'middle', s: 19, m: 1 }) +
      box(750, 150, 210, 180, 'ex', { fo: 0.08 }) + t(855, 246, 'fn octuple', { a: 'middle', s: 19, m: 1 }) +
      box(380, 150, 240, 180, 'sp', { fo: 0.06 }) + line(380, 240, 620, 240, 'sp', { sw: 1.5 }) +
      t(396, 176, 'requires', { s: 14, m: 1, c: 'pf', w: 700 }) + t(500, 214, '-16 <= x1 < 16', { a: 'middle', s: 16, m: 1, c: 'sp' }) +
      t(396, 266, 'ensures', { s: 14, m: 1, c: 'pf', w: 700 }) + t(500, 304, 'x8 == 8 * x1', { a: 'middle', s: 16, m: 1, c: 'sp' }) +
      frag(1, arr(254, 200, 376, 200, 'a') + t(315, 190, 'must show', { a: 'middle', s: 14, c: 'a', w: 700 }) +
        arr(376, 290, 254, 290, 'g') + t(315, 280, 'may assume', { a: 'middle', s: 14, c: 'g', w: 700 }) + t(145, 356, 'checking main', { a: 'middle', s: 16, w: 700 })) +
      frag(2, arr(746, 200, 624, 200, 'g') + t(685, 190, 'may assume', { a: 'middle', s: 14, c: 'g', w: 700 }) +
        arr(624, 290, 746, 290, 'a') + t(685, 280, 'must show', { a: 'middle', s: 14, c: 'a', w: 700 }) + t(855, 356, 'checking octuple', { a: 'middle', s: 16, w: 700 })) +
      frag(3, t(500, 404, 'Each function is checked once, against contracts only.', { a: 'middle', s: 21, w: 700 }) +
        t(500, 432, 'a big program becomes many small questions   ·   the cost: contracts are where the work goes', { a: 'middle', s: 15, c: 'd' })) +
      frag(4, box(40, 458, 920, 78, 'pf', { fo: 0.06 }) + t(60, 490, 'Specifications: requires, ensures, assert, loop invariants.', { s: 18, w: 700 }) +
        t(60, 518, 'They are ghost code: in the source for the checker, not in the compiled program.', { s: 16, c: 'pf' })) });

  /* ============ S3 · assert, assume, compile ============ */
  add({ s: 3, ti: 'assert and assert!', b: '1.4',
    tech: 'Two panels. Step 1, left (teal): "assert( … )", a small Z3 box, the card let x: u8 = 1; assert(x == 1);, "checked before running, for every input · then erased". Step 2, right (blue): "assert!( … )", a stopwatch, the card with assert!(x == 1), "checked while running, for this one value · compiled into the program". Step 3: a closing line across the bottom.',
    mo: ['Two asserts that look alike.', 'assert: a question for the solver.', 'assert!: a check at run time.', 'A proof obligation, or a test that runs every time.'],
    vo: "Two things look alike here. {s1} Inside a verus block, assert, with no exclamation mark, is a request to the solver: prove that this is true at this point, for every possible run, before the program ever starts. Once it's proved, it's erased. {s2} Rust's assert macro, with the exclamation mark, is a different thing. It's compiled into the program, and it checks the one value that's there when that line runs. {s3} Both are allowed, side by side in the same function. One is a proof obligation; the other is a test that runs every time.",
    why: 'Separates static assertions from run-time checks before assume arrives.',
    svg: () => {
      const watch = (x, y) => `<circle cx="${x}" cy="${y}" r="26" fill="none" stroke="${col('ex')}" stroke-width="3"/>` + rect(x - 6, y - 38, 12, 8, 'ex', 0.8, { rx: 2 }) + line(x, y, x + 12, y - 12, 'ex', { sw: 3 }) + `<circle cx="${x}" cy="${y}" r="3" fill="${col('ex')}"/>`;
      return hd('assert and assert!') +
        frag(1, g(box(40, 84, 440, 304, 'pf', { fo: 0.05 }) + t(64, 126, 'assert( … )', { s: 24, m: 1, c: 'pf', w: 700 }) + z3(344, 100, { w: 110, h: 60, ls: 22 }) +
          rs(64, 186, ['let x: u8 = 1;', 'assert(x == 1);'], { s: 17, gut: 'ep' }) +
          t(64, 310, 'checked before running,', { s: 19 }) + t(64, 336, 'for every input', { s: 19, c: 'pf', w: 700 }) + cap(64, 364, 'then erased from the program'), { y: 28 })) +
        frag(2, g(box(520, 84, 440, 304, 'ex', { fo: 0.05 }) + t(544, 126, 'assert!( … )', { s: 24, m: 1, c: 'ex', w: 700 }) + watch(880, 146) +
          rs(544, 186, ['let x: u8 = 1;', 'assert!(x == 1);'], { s: 17, gut: 'ee' }) +
          t(544, 310, 'checked while running,', { s: 19 }) + t(544, 336, 'for this one value', { s: 19, c: 'ex', w: 700 }) + cap(544, 364, 'compiled into the program'), { y: 28 })) +
        frag(3, t(500, 466, 'A proof obligation, or a test that runs every time.', { a: 'middle', s: 22, w: 700 }) +
          cap(500, 496, 'both can sit in the same function', { a: 'middle' }));
    } });

  add({ s: 3, ti: 'assume: the evil twin', b: '1.4',
    tech: 'Card: fn main() { assume(false); assert(2 + 2 == 5); // succeeds } with the assume line orange and a padlock. Step 1: terminal "1 verified, 0 errors" and a green VERIFIED stamp. Step 2: an orange frame and padlock round the stamp; "assume is not checked" and a dim "without the assume: assertion failed". Step 3: a brick wall (a proof under construction) with two orange "assume" bricks; text on using assume while building. Step 4: those bricks turn teal "assert"; "A finished proof has no assume."',
    mo: ['assert’s evil twin: assume.', 'assume(false); then 2 + 2 == 5 verifies.', 'assume is not checked.', 'Scaffolding while you build.', 'A finished proof has no assume.'],
    vo: "assert has an evil twin: assume. {s1} Assume false, then assert that two plus two is five. Verus says: verified. {s2} assume isn't checked. It tells the solver to take something on faith, and from a false assumption, anything follows. An assert can never make a proof unsound; an assume easily can. {s3} So why have it? While you build a proof, a temporary assume asks: if I had this fact, would the rest go through? {s4} Then you replace each one with something proved. A finished proof has no assumes, and Verus can be set to reject leftovers.",
    why: 'assume is the one tool that can make a proof lie; it is scaffolding, not structure.',
    svg: () => {
      const L = ['fn main() {', 'tr|    assume(false);', '    assert(2 + 2 == 5); // succeeds', '}'];
      const bw = 76, bh = 36, B = (r, c, cl, lab, fo = 0.14) => { const x = 40 + c * bw + (r % 2 ? bw / 2 : 0), y = 340 + r * (bh + 6); return (fo >= 0.3 ? rect(x, y, bw - 6, bh, BG, 1, { rx: 4 }) : '') + box(x, y, bw - 6, bh, cl, { fo, rx: 4, sw: 1.5 }) + (lab ? t(x + (bw - 6) / 2, y + 23, lab, { a: 'middle', s: 13, m: 1, c: cl, w: 700 }) : ''); };
      const SPEC = [[1, 2], [2, 4]];
      let wall = '';
      for (let r = 0; r < 4; r++) for (let c = 0; c < (r % 2 ? 6 : 7); c++) if (!SPEC.some(([a, b]) => a === r && b === c)) wall += B(r, c, 'd', '', 0.1);
      return hd('assume') + rs(40, 84, L, { s: 16, gut: 'eppe' }) + trust(CX(40, 18, 16) + 14, LY(84, 1, 16)) +
        frag(1, TT(440, 84, 400, ['$ verus assume.rs', RES(1, 0)]) + stamp(640, 214, 'VERIFIED', 'g', { s: 24 })) +
        frag(2, rect(552, 180, 176, 68, 'tr', 0, { rx: 8, sw: 3 }) + trust(748, 214, { s: 1.5 }) +
          t(440, 282, 'assume is not checked.', { s: 20, c: 'tr', w: 700 }) + cap(440, 306, 'without the assume: assertion failed, as it should')) +
        frag(3, wall + SPEC.map(([r, c]) => B(r, c, 'tr', 'assume', 0.2)).join('') +
          t(600, 366, 'While you build a proof:', { s: 18, w: 700 }) + t(600, 392, 'assume a fact, and see whether', { s: 16 }) + t(600, 414, 'the rest goes through.', { s: 16 })) +
        frag(4, SPEC.map(([r, c]) => B(r, c, 'pf', 'assert', 0.3)).join('') +
          t(600, 464, 'A finished proof has no assume.', { s: 20, c: 'pf', w: 700 }) + cap(600, 490, 'Verus can be set to reject leftovers'));
    } });

  add({ s: 3, ti: 'Where trust begins', b: '1.4',
    tech: 'Left: print_two_digit_number with #[verifier::external_body] and requires -99 <= i < 100. Right: main calling octuple(10), assert(n == 80), print_two_digit_number(n). Step 1: the body lines tint orange; a padlock "external_body: Verus trusts the contract and skips the body". Step 2: a green arrow from the call to the requires row, ✓, "n == 80 is inside -99 … 99, because octuple’s ensures says so". Step 3: two zones below, teal "checked by Verus" (octuple, main, print’s contract) and orange "taken on trust" (print’s body, any assume), with a dashed boundary.',
    mo: ['Some code does what Verus can’t reason about.', 'external_body: trust the contract, skip the body.', 'Calls are still checked against the contract.', 'A line between checked and trusted.'],
    vo: "Real programs also do things Verus can't reason about, like printing. For that there's verifier external body. {s1} It tells Verus to trust the contract and skip the body. The body is your responsibility. {s2} The contract is still enforced: at the call, Verus checks n is between minus ninety-nine and ninety-nine, which octuple's ensures guarantees. {s3} That draws a line through the program: code Verus has checked on one side, and code it takes on trust on the other, external bodies and assumes. Keep that second side small.",
    why: 'The boundary between verified and trusted code, drawn once.',
    svg: () => {
      const s = 15;
      return hd('Where trust begins') + rs(40, 84, PRINT, { s, gut: ' esseee' }) + rs(560, 84, MAINP, { s, gut: 'eepee' }) +
        frag(1, [4, 5, 6].map(i => hlb(40, 84, PRINT, i, 'tr', s)).join('') + trust(52, 286, { l: 'external_body: Verus trusts the contract and skips the body', ls: 15 })) +
        frag(2, arr(556, LY(84, 3, s), 400, LY(84, 3, s), 'g') + ok(878, LY(84, 3, s)) +
          t(560, 240, 'n == 80 is inside -99 … 99,', { s: 15, m: 1 }) + cap(560, 262, 'because octuple’s ensures says so')) +
        frag(3, box(40, 318, 560, 140, 'pf', { fo: 0.04 }) + t(60, 350, 'checked by Verus', { s: 18, c: 'pf', w: 700 }) +
          mode(60, 372, 'exec', { l: 'octuple' }) + mode(170, 372, 'exec', { l: 'main' }) + mode(260, 372, 'spec', { l: 'print_two_digit_number’s contract' }) +
          cap(60, 440, 'every call, every requires, every ensures') +
          line(620, 318, 620, 458, 'tr', { dash: 1, sw: 2 }) +
          box(640, 318, 320, 140, 'tr', { fo: 0.06 }) + trust(664, 344) + t(682, 350, 'taken on trust', { s: 18, c: 'tr', w: 700 }) +
          mode(660, 372, 'tr', { l: 'print’s body' }) + mode(790, 372, 'tr', { l: 'assume(…)' }) + cap(660, 440, 'keep this side small'));
    } });

  add({ s: 3, ti: 'Compile, and the ghosts vanish', b: '1.4',
    tech: 'The whole program in two cards with mode bars: left print_two_digit_number + main, right octuple with requires/ensures. Step 1: terminal "$ verus octuple.rs --compile", "2 verified, 0 errors". Step 2: every requires/ensures/assert line fades out (covered), leaving the blue lines. Step 3: the terminal adds "$ ./octuple" and green "The answer is 80"; two closing lines.',
    mo: ['The whole program.', 'Verify and compile.', 'Ghost code is erased.', 'The binary runs: The answer is 80.'],
    vo: "Now compile the whole thing. {s1} Add dash dash compile, and Verus checks everything first: two functions verified, no errors. print two digit number isn't counted, because its body was never checked. {s2} Then it builds the program, and every piece of ghost code is erased. The requires and ensures clauses, the assert: none of it reaches the compiler. {s3} Run the binary, and it prints: the answer is eighty. Everything lilac and teal was there for the checker. What's left, in blue, is the Rust you'd have written anyway, with no run-time cost for the proof.",
    why: 'Ghost erasure, shown on a complete program.',
    svg: () => {
      const L = [...PRINT, '', ...MAINP], lw = rs.size(L, 14).w, rw = rs.size(OCT08, 14).w;
      return hd('Compile, and the ghosts vanish') + rs(40, 76, L, { s: 14, gut: ' esseee eepee' }) + rs(400, 76, OCT08, { s: 14, gut: 'essssseeee' }) +
        frag(1, TT(400, 322, 560, ['$ verus octuple.rs --compile', RES(2, 0), '+3', '+3'].map(r => r === '+3' ? '' : r), { s: 14 })) +
        frag(2, cover(40, 76, 2, 3, lw) + cover(40, 76, 10, 10, lw) + cover(400, 76, 1, 4, rw)) +
        frag(3, `<text x="414" y="${n1(322 + 30 + 14 + 2 * 20.3)}" font-size="14" class="mono" fill="${col('p')}">$ ./octuple</text>` +
          `<text x="414" y="${n1(322 + 30 + 14 + 3 * 20.3)}" font-size="14" class="mono" fill="${col('g')}">The answer is 80</text>` +
          t(500, 492, 'Everything lilac and teal was for the checker.', { a: 'middle', s: 19, w: 700 }) +
          t(500, 520, 'The binary is the Rust you would have written anyway.', { a: 'middle', s: 17, c: 'ex' }));
    } });

  /* ============ S4 · Spec arithmetic ============ */
  add({ s: 4, ti: 'Integers without limits', b: '1.5',
    tech: 'A long horizontal line running off both edges (arrows), labelled int, 0 marked. Step 1: a lilac bar from 0 to the right edge, nat. Step 2: short Rust segments under it (sketch scale): i8 -128 … 127, u8 0 … 255, u64 0 … 2^64 - 1; caption "a u8 is an int between 0 and 255". Step 3: card fn test_u8 with assert(0 <= u < 256) and ✓; a dim line on int vs nat in specs. Step 4: blue card let i = u as int; ✗ and the ghost-only error.',
    mo: ['int: every integer, no limits.', 'nat: zero and up.', 'Rust’s types are segments on the line.', 'So a u8 is below 256, for free.', 'int can’t be compiled.'],
    vo: "Verus adds two integer types that Rust doesn't have. int is every integer, with no limit at all. {s1} nat is the integers from zero up. {s2} Rust's own types are short segments on that line. To Verus, a u8 is just an integer between zero and two fifty-five. {s3} So asserting that a u8 is below two fifty-six verifies with no help. In specs, int is the usual choice; nat is handy when zero is a useful bound, like a length. {s4} But an infinite integer doesn't fit in a register. Make an int in ordinary code, and Verus stops you: int and nat are for ghost code only.",
    why: 'The integer line: the picture behind every arithmetic rule that follows.',
    svg: () => {
      const Y = 140, X = v => 500 + v * 0.3;
      return hd('Integers without limits') +
        arr(500, Y, 980, Y, 'sp', { sw: 3 }) + arr(500, Y, 20, Y, 'sp', { sw: 3 }) + line(500, Y - 8, 500, Y + 8, 'sp', { sw: 2 }) + cap(500, Y + 26, '0', { a: 'middle', s: 14 }) +
        t(40, Y - 16, 'int', { s: 20, m: 1, c: 'sp', w: 700 }) + cap(90, Y - 16, 'every integer, no limit') +
        frag(1, rect(500, Y - 26, 470, 8, 'sp', 0.6, { rx: 3 }) + t(720, Y - 34, 'nat: 0 and up', { s: 15, m: 1, c: 'sp' })) +
        frag(2, [['i8', -128, 127, '-128 … 127', 196], ['u8', 0, 255, '0 … 255', 222], ['u64', 0, 1100, '0 … 2^64 - 1', 248]].map(([n, a, b, l, y]) =>
          t(X(-128) - 12, y + 5, n, { s: 15, m: 1, a: 'end', c: 'ex' }) + rect(X(a), y - 7, X(b) - X(a), 14, 'ex', 0.6, { rx: 3 }) + cap(X(b) + 10, y + 5, l, { s: 14 })).join('') +
          t(500, 290, 'To Verus, a u8 is an int that happens to be between 0 and 255.', { a: 'middle', s: 17 })) +
        frag(3, rs(40, 316, ['fn test_u8(u: u8) {', '    assert(0 <= u < 256);', '}'], { s: 16, gut: 'epe' }) + ok(312, LY(316, 1, 16)) +
          cap(40, 424, 'in specs: int by default · nat when 0 is a useful bound, like a length', { s: 14 })) +
        frag(4, rs(500, 316, ['fn main() {', '    let u: u8 = 5;', '    let i = u as int;', '}'], { s: 16, gut: 'eeee' }) + no(760, LY(316, 2, 16)) +
          TT(40, 440, 920, [E("The Verus types 'nat' and 'int' can only be used in ghost code …"), '  |     let i = u as int;', CARET('  |             ', '^^^^^^^^')]));
    } });

  add({ s: 4, ti: 'Two kinds of +', b: '1.5',
    tech: 'Split screen. Step 1, left (blue): test_sum with let sum1: u8 = x + y; a u8 segment 0 … 255 with arrows 200 then +100 overshooting into red "300?"; ✗ and the overflow error. Step 2, right (teal): test_sum2 with assert({ let sum2: int = x + y; 0 <= sum2 < 511 }); an int line where 200 + 100 lands at 300, green; ✓. Step 3: caption across the bottom.',
    mo: ['The same x + y, in two places.', 'In exec code: a u8 that may overflow.', 'In ghost code: an int that can’t.', 'In specs, arithmetic is mathematics.'],
    vo: "That split shows up in arithmetic too. {s1} In ordinary code, x plus y has type u8, and two u8s can add up to more than two fifty-five. Verus has to prove the sum fits, and here it can't: possible overflow. {s2} In ghost code, the same plus never overflows and never wraps. The u8s are widened, and the sum is an int, which has no upper end. {s3} In specifications, arithmetic is just mathematics. That's why octuple's ensures, x8 equals eight times x1, can't overflow.",
    why: 'Exec arithmetic is bounded; ghost arithmetic is not.',
    svg: () => {
      const U = v => 70 + v * 1.5;
      return hd('Two kinds of +') +
        frag(1, g(box(40, 80, 440, 384, 'ex', { fo: 0.04 }) + t(56, 110, 'exec: a u8 sum', { s: 18, c: 'ex', w: 700 }) +
          rs(56, 124, ['fn test_sum(x: u8, y: u8) {', '    let sum1: u8 = x + y;', '}'], { s: 15, gut: 'eee' }) + no(350, LY(124, 1, 15)) +
          line(U(0), 262, U(255), 262, 'ex', { sw: 6 }) + cap(U(0), 286, '0', { a: 'middle', s: 13 }) + cap(U(255), 286, '255', { a: 'middle', s: 13 }) +
          arr(U(0), 244, U(200), 244, 'ex') + arr(U(200), 244, U(255), 244, 'ex') + arr(U(255), 244, 465, 244, 'r', { dash: 1 }) + t(420, 232, '300?', { s: 14, c: 'r', w: 700, m: 1 }) +
          TT(56, 310, 408, [E('possible arithmetic underflow/overflow'), '  |     let sum1: u8 = x + y;', CARET('  |                    ', '^^^^^'), RES(1, 1)]), { y: 32 })) +
        frag(2, g(box(520, 80, 440, 384, 'pf', { fo: 0.04 }) + t(536, 110, 'ghost: an int sum', { s: 18, c: 'pf', w: 700 }) +
          rs(536, 124, ['fn test_sum2(x: u8, y: u8) {', '    assert({', '        let sum2: int = x + y;', '        0 <= sum2 < 511', '    });', '}'], { s: 15, gut: 'eppppe' }) + ok(860, LY(124, 3, 15)) +
          arr(740, 330, 950, 330, 'sp', { sw: 3 }) + arr(740, 330, 530, 330, 'sp', { sw: 3 }) + cap(560, 354, '0', { a: 'middle', s: 13 }) +
          arr(560, 312, 740, 312, 'pf') + arr(740, 312, 830, 312, 'pf') + `<circle cx="830" cy="330" r="6" fill="${col('g')}"/>` + t(830, 358, '300', { a: 'middle', s: 14, c: 'g', m: 1, w: 700 }) +
          t(536, 400, 'u8 + u8 is an int here:', { s: 16 }) + t(536, 424, 'nothing to overflow', { s: 16, c: 'g', w: 700 }), { y: 32 })) +
        frag(3, t(500, 540, 'In specs, arithmetic is mathematics.', { a: 'middle', s: 24, w: 700 })) +
        '';
    } });

  add({ s: 4, ti: 'Pause: a requires about overflow', b: '1.5',
    tech: 'Left: test_sum3 with requires x + y < 256 and let sum1: u8 = x + y; (18 px). Right: the question in amber. ' + PAUSE + ' Step 2: ✓ and a green VERIFIED stamp. Step 3: the requires line glows lilac with a ": int" tag on its +; the body’s + gets ": u8"; a closing line.',
    mo: ['The x + y in requires adds two u8s too. Does this verify?', 'Pause: 4 s.', 'Yes.', 'The contract’s x + y is an int.'],
    vo: "Your turn. Here the requires clause says x plus y is less than two fifty-six, and the body computes x plus y as a u8. But the x plus y in the requires adds two u8s as well. Does this function verify? {s1} <gap 4> {s2} It does. {s3} The x plus y in the requires is ghost code, so it's an int, and it can't overflow. That lets it say exactly when the real, u8 x plus y would. Being able to state that cleanly is what makes overflow easy to rule out.",
    why: 'Pause beat 2: predict whether a spec about overflow can itself overflow.',
    svg: () => {
      const L = ['fn test_sum3(x: u8, y: u8)', '    requires', '        x + y < 256,', '{', '    let sum1: u8 = x + y;', '}'], s = 18;
      return hd('Your turn') + rs(40, 110, L, { s, gut: 'esseee' }) +
        t(680, 150, 'The x + y in requires', { a: 'middle', s: 22 }) + t(680, 180, 'adds two u8s too.', { a: 'middle', s: 22 }) +
        t(680, 224, 'Does this verify?', { a: 'middle', s: 28, c: 'a', w: 700 }) +
        ringAt(1) +
        frag(2, stamp(680, 300, 'VERIFIED', 'g', { s: 24 })) +
        frag(3, hlb(40, 110, L, 2, 'sp', s) + pill(372, LY(110, 2, s) - 14, 'x + y : int', 'sp', { m: 1, s: 15, h: 28 }) +
          pill(372, LY(110, 4, s) - 14, 'x + y : u8', 'ex', { m: 1, s: 15, h: 28 }) +
          t(500, 420, 'The contract’s x + y is an int, so it can say exactly', { a: 'middle', s: 20 }) +
          t(500, 448, 'when the real x + y would overflow.', { a: 'middle', s: 20 }));
    } });

  add({ s: 4, ti: 'Casts and division', b: '1.5',
    tech: 'Top: test_coerce_fail (v: u16 = 257; u = v as u8; assert(u == v)). Step 1: a u8 segment 0 … 255 with 257 off its end and a die at an arbitrary point, "some u8"; terminal with the grey recommendation note, then "assertion failed". Step 2: divide_by_zero card: assert(x / 0 == x / 0) ✓ "ghost: x / 0 is some integer", let y = x / 0 ✗ "exec: possible division by zero". Step 3: a slate strip comparing ghost and Rust division of -7 by 2. Quick frame.',
    mo: ['Two quick corners.', 'A cast that doesn’t fit: some value.', 'Dividing by zero.', 'Ghost division rounds differently.'],
    vo: "Two quick corners. {s1} A cast that doesn't fit gives some value of the target type, and Verus won't say which. Two fifty-seven as a u8 could be anything, so asserting it's still two fifty-seven fails, with a note that the value may be out of range. {s2} Dividing by zero is an error in ordinary code. In ghost code the result is just some integer nobody can name. {s3} And ghost division rounds differently: minus seven over two is minus four, remainder one, never negative. In Rust it's minus three, remainder minus one.",
    why: 'Edge cases of ghost arithmetic, kept short.',
    svg: () => {
      const die = (x, y) => rect(x - 12, y - 12, 24, 24, 'a', 0.15, { rx: 5, sw: 2 }) + [[-5, -5], [5, 5], [0, 0], [5, -5], [-5, 5]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="2" fill="${col('a')}"/>`).join('');
      return hd('Casts and division') +
        rs(40, 76, ['fn test_coerce_fail() {', '    let v: u16 = 257;', '    let u: u8 = v as u8;', '    assert(u == v);', '}'], { s: 15, gut: 'eeepe' }) +
        frag(1, line(340, 104, 640, 104, 'ex', { sw: 6 }) + cap(340, 126, '0', { a: 'middle', s: 13 }) + cap(640, 126, '255', { a: 'middle', s: 13 }) +
          t(680, 109, '257', { s: 14, m: 1, c: 'd' }) + die(470, 86) + cap(500, 82, 'some u8', { s: 13, c: 'a' }) + no(308, LY(76, 3, 15)) +
          TT(330, 140, 630, [E('recommendation not met: value may be out of range …', 'note'), E('assertion failed'), '  |     assert(u == v);', CARET('  |            ', '^^^^^^', ' assertion failed')])) +
        frag(2, rs(40, 282, ['fn divide_by_zero() {', '    let x: u8 = 1;', '    assert(x / 0 == x / 0);', '    let y = x / 0;', '}'], { s: 15, gut: 'eepee' }) +
          ok(334, LY(282, 2, 15)) + t(356, LY(282, 2, 15) + 5, 'ghost: x / 0 is some integer', { s: 16, c: 'g' }) + pill(590, LY(282, 2, 15) - 13, '?', 'a', { s: 15, h: 26, w: 30 }) +
          no(334, LY(282, 3, 15)) + t(356, LY(282, 3, 15) + 5, 'exec: possible division by zero', { s: 16, c: 'r' })) +
        frag(3, box(40, 432, 920, 92, 's', { fo: 0.05 }) +
          t(60, 466, 'ghost', { s: 16, w: 700, c: 'pf' }) + t(170, 466, '(-7int) / 2 == -4    (-7int) % 2 == 1', { s: 16, m: 1 }) +
          t(60, 502, 'Rust i32', { s: 16, w: 700, c: 'ex' }) + t(170, 502, '-7 / 2 == -3         -7 % 2 == -1', { s: 16, m: 1 }) +
          cap(620, 466, 'remainder never negative') + cap(620, 502, 'rounds toward zero'));
    } });

  add({ s: 4, ti: 'Spec operators', b: '1.5',
    tech: 'Three cards. Step 1, chained: 0 <= i <= j < len, "means", its three && parts. Step 2, implies: a ==> b, "if a, then b", a four-row truth table with the one false row red, "same as !a || b", "<==>: both ways". Step 3, &&&: the bulleted list and the parenthesised meaning. Step 4: a matches line from an option_min ensures, with its plain reading.',
    mo: ['Operators for readable specs.', 'Chained comparisons.', 'Implication.', '&&&: a bulleted and.', 'matches: a pattern test.'],
    vo: "Specifications get long, so Verus adds a few operators to keep them readable. {s1} Comparisons chain: zero, less or equal i, less or equal j, less than len, means all three, joined by and. {s2} a implies b, written with a long double arrow, means: if a, then b. It's false only when a is true and b is false. There's a two-way version too. {s3} Triple-and writes a conjunction as a bulleted list, each bullet in its own brackets. {s4} And for enums, matches tests a pattern: if x is Some, then r is Some too, and no bigger.",
    why: 'The handful of operators every later spec uses.',
    svg: () => {
      const C = (i, f, title, body) => frag(f, box(40 + i * 315, 112, 290, 312, 's', { fo: 0.04 }) + t(60 + i * 315, 142, title, { s: 18, w: 700 }) + body(60 + i * 315));
      const m = (x, y, s, c = 'i', sz = 16) => t(x, y, s, { s: sz, m: 1, c });
      return hd('Operators for specs') +
        C(0, 1, 'chained', x => m(x, 188, '0 <= i <= j < len', 'sp', 17) + cap(x, 224, 'means') + m(x, 260, '0 <= i') + m(x, 286, '&& i <= j') + m(x, 312, '&& j < len')) +
        C(1, 2, 'implies', x => m(x, 186, 'a ==> b', 'sp', 22) + t(x, 214, 'if a, then b', { s: 16 }) +
          m(x, 250, 'a  b   a ==> b', 'd', 14) + [['T  T   T', 'i'], ['T  F   F', 'r'], ['F  T   T', 'i'], ['F  F   T', 'i']].map(([r, c], k) => m(x, 272 + k * 22, r, c, 14)).join('') +
          cap(x, 380, 'same as !a || b') + cap(x, 404, '<==> : both ways')) +
        C(2, 3, 'a bulleted and', x => m(x, 182, '&&& a ==> b', 'sp', 15) + m(x, 206, '&&& c', 'sp', 15) + m(x, 230, '&&& d <==> e && f', 'sp', 15) +
          cap(x, 266, 'means') + m(x, 298, '(a ==> b)', 'i', 15) + m(x, 322, '&& c', 'i', 15) + m(x, 346, '&& (d <==> (e && f))', 'i', 15)) +
        frag(4, t(40, 460, 'matches', { s: 17, m: 1, c: 'pf', w: 700 }) + cap(130, 460, 'tests a pattern, here in a function’s ensures') +
          rs(40, 474, ['x matches Some(x) ==> r matches Some(r) && r <= x,'], { s: 15, gut: 's' }) + cap(540, 500, 'if x is Some, so is r, and r is no bigger', { s: 15 }));
    } });

  add({ s: 4, ti: 'Two kinds of ==', b: '1.5',
    tech: 'Step 1, left (blue): generic equal2<A: Eq> with x == y and y == x (comments: x.eq(y)), assert(eq1 ==> eq2) ✗; a box "x.eq(y)" with a "?" inside, "a user’s eq could do anything"; the assertion-failed terminal. Step 2, right (lilac): equal3 on u8 inside an assert block ✓, a big lilac "=", "the same value: reflexive, symmetric, transitive". Step 3: a lilac box listing how ghost == compares.',
    mo: ['Two kinds of ==.', 'In exec code, == calls eq.', 'In ghost code, == is equality.', 'What ghost == compares.'],
    vo: "Last, equality. {s1} In ordinary code, x equals equals y calls the eq method of PartialEq. For a type parameter, eq is whatever someone wrote: it could have side effects, or not even be symmetric. So Verus can't conclude y equals x from x equals y, and the assert fails. {s2} In ghost code, equals equals is mathematical equality, always: same value, symmetric, transitive. {s3} Integers compare by value, structs and enums field by field, and references and boxes by what they point to.",
    why: 'Exec == is a method call; ghost == is mathematics.',
    svg: () => hd('Two kinds of ==') +
      frag(1, t(40, 96, 'in exec code: a method call', { s: 17, c: 'ex', w: 700 }) +
        rs(40, 108, ['fn equal2<A: Eq>(x: A, y: A) {', '    let eq1 = x == y; // x.eq(y)', '    let eq2 = y == x; // y.eq(x)', '    assert(eq1 ==> eq2);', '}'], { s: 15, gut: 'eeepe' }) + no(372, LY(108, 3, 15)) +
        box(56, 256, 140, 72, 'ex', { fo: 0.08 }) + t(126, 284, 'x.eq(y)', { a: 'middle', s: 15, m: 1 }) + t(126, 316, '?', { a: 'middle', s: 24, c: 'a', w: 800 }) +
        t(214, 286, 'a user’s eq could do anything:', { s: 15 }) + cap(214, 308, 'side effects, not even symmetric') +
        TT(40, 346, 440, [E('assertion failed'), '  |     assert(eq1 ==> eq2);', CARET('  |            ', '^^^^^^^^^^^', ' assertion failed')])) +
      frag(2, t(520, 96, 'in ghost code: mathematical equality', { s: 17, c: 'sp', w: 700 }) +
        rs(520, 108, ['fn equal3(x: u8, y: u8) {', '    assert({', '        let eq1 = x == y;', '        let eq2 = y == x;', '        eq1 ==> eq2', '    });', '}'], { s: 15, gut: 'epppppe' }) + ok(800, LY(108, 4, 15)) +
        t(890, 230, '=', { a: 'middle', s: 72, c: 'sp', w: 800 }) + t(520, 316, 'the same value: reflexive, symmetric, transitive', { s: 16 })) +
      frag(3, box(520, 340, 440, 108, 'sp', { fo: 0.05 }) + t(540, 370, 'integers, booleans: by value', { s: 15 }) +
        t(540, 396, 'structs, enums: field by field', { s: 15 }) + t(540, 422, '&, Box, Rc, Arc: by the value they point to', { s: 15 })) });

  /* ============ S5 · Three modes ============ */
  const MODES = ['spec fn f1(x: int) -> int { x / 2 }', 'proof fn f2(x: int) -> int { x / 2 }', 'exec fn f3(x: u64) -> u64 { x / 2 }', 'fn f4(x: u64) -> u64 { x / 2 } // exec function'];
  add({ s: 5, ti: 'Three modes', b: '1.6',
    tech: 'A small tree. Top: a slate "code" box. Step 1: it splits into teal "ghost" (checked, then erased) and blue "exec" (compiled and run). Step 2: ghost splits into lilac "spec" and teal "proof"; the three jobs under the leaves: says what’s true · shows why · does the work. Step 3: four one-line functions f1–f4 with mode bars and mode tags. Step 4: "← the default" beside the plain fn.',
    mo: ['Three kinds of code: modes.', 'Ghost and exec.', 'spec and proof.', 'Every function has a mode.', 'exec is the default.'],
    vo: "Everything so far comes down to three kinds of code. Verus calls them modes. {s1} First, split code in two. Exec code is ordinary Rust, compiled and run. Ghost code is checked, then erased. {s2} Ghost code comes in two kinds. Spec code says what's true. Proof code shows why it's true. And exec code does the work. {s3} Every function has a mode, written in front of fn: spec fn, proof fn, exec fn. {s4} Exec is the default, so a plain fn is exec, and that's how you'll usually see it.",
    why: 'Names the three modes and their jobs: the title of the video.',
    svg: () => {
      const y = 396, s = 16;
      return hd('Three modes') + box(420, 76, 160, 46, 's', { l: 'code', ls: 19, fo: 0.1 }) +
        frag(1, line(470, 122, 300, 168, 'd') + line(530, 122, 730, 268, 'd') +
          box(210, 168, 180, 46, 'pf', { l: 'ghost', ls: 19, fo: 0.1 }) + cap(404, 197, 'checked, then erased') +
          box(640, 268, 180, 46, 'ex', { l: 'exec', ls: 19, fo: 0.1 }) + cap(730, 362, 'compiled and run', { a: 'middle', s: 14 })) +
        frag(2, line(270, 214, 170, 268, 'd') + line(330, 214, 390, 268, 'd') +
          box(80, 268, 180, 46, 'sp', { l: 'spec', ls: 19, fo: 0.1 }) + box(300, 268, 180, 46, 'pf', { l: 'proof', ls: 19, fo: 0.1 }) +
          t(170, 342, 'says what’s true', { a: 'middle', s: 18, w: 700, c: 'sp' }) + t(390, 342, 'shows why', { a: 'middle', s: 18, w: 700, c: 'pf' }) +
          t(730, 342, 'does the work', { a: 'middle', s: 18, w: 700, c: 'ex' })) +
        frag(3, rs(40, y, MODES, { s, gut: 'spee' }) + ['spec', 'proof', 'exec', 'exec'].map((k, i) => mode(544, LY(y, i, s) - 12, k)).join('')) +
        frag(4, t(614, LY(y, 3, s) + 5, '← the default: plain fn is exec', { s: 16, c: 'ex', w: 700 }));
    } });

  add({ s: 5, ti: 'Who can call whom', b: '1.6',
    tech: 'A staircase of three mode boxes: blue exec (top left), teal proof (middle), lilac spec (bottom right). Step 1: down arrows exec → proof (note "only inside proof { … }"), proof → spec, and exec → spec round the left. Step 2: a small loop arrow on each box (calls across). Step 3: three red rows at right, each an upward call and Verus’s real error. Step 4: the rule in one line.',
    mo: ['A staircase: exec, proof, spec.', 'Calls go down…', '…or across.', 'Calls up are rejected.', 'Ghost code never calls running code.'],
    vo: "Modes decide who can call whom. Picture a staircase: exec at the top, proof in the middle, spec at the bottom. {s1} Calls can go down: exec can use proof and spec, and proof can use spec. One catch: exec calls a proof function only from inside a block of proof code. {s2} Calls can also go across, to the same mode. {s3} Calls that go up are rejected before any proving starts, with an error that names the mode. {s4} So code can call its own mode, or anything more ghostly. Ghost code never calls into the code that runs.",
    why: 'The call rule, as one picture.',
    svg: () => {
      const loopA = (x, y, c) => path(`M ${x} ${y - 12} C ${x + 34} ${y - 30}, ${x + 34} ${y + 30}, ${x + 4} ${y + 12}`, c, { sw: 2 }) + arr(x + 14, y + 16, x + 3, y + 12, c, { h: 9 });
      const er = (y, what, msg) => t(560, y, what, { s: 14, c: 'r', w: 700 }) + t(560, y + 22, msg, { s: 13, m: 1, c: 'p' });
      return hd('Who can call whom') +
        box(40, 110, 200, 56, 'ex', { l: 'exec', ls: 20, lm: 1, fo: 0.12 }) + box(220, 230, 200, 56, 'pf', { l: 'proof', ls: 20, lm: 1, fo: 0.12 }) +
        box(400, 350, 200, 56, 'sp', { l: 'spec', ls: 20, lm: 1, fo: 0.12 }) +
        frag(1, line(150, 166, 150, 258, 'd') + arr(150, 258, 218, 258, 'd') + cap(162, 196, 'only inside', { s: 13 }) + cap(162, 212, 'proof { … }', { s: 13, m: 1 }) +
          line(320, 286, 320, 378, 'd') + arr(320, 378, 398, 378, 'd') +
          line(70, 166, 70, 396, 'd') + arr(70, 396, 398, 396, 'd')) +
        frag(2, loopA(242, 138, 'ex') + loopA(422, 258, 'pf') + loopA(602, 378, 'sp')) +
        frag(3, er(124, 'exec → proof, outside a proof block', 'cannot call function `…lemma_small` with mode proof') +
          er(194, 'spec → proof', 'cannot call function `…p` with mode proof') +
          er(264, 'proof → exec', 'cannot call function `…e` with mode exec')) +
        frag(4, t(500, 470, 'Code can call its own mode, or anything more ghostly.', { a: 'middle', s: 22, w: 700 }) +
          t(500, 500, 'Ghost code never calls into the code that runs.', { a: 'middle', s: 18, c: 'pf' }));
    } });

  add({ s: 5, ti: 'Who sees a spec body', b: '1.6',
    tech: 'Two module boxes. m1 (lilac): pub open spec fn min with its body, and a fn test asserting min(10, 20) == 10. m2 (slate): use crate::m1::*; test asserts min(10, 20) == min(10, 20) and min(10, 20) == 10. Step 1: the body line glows lilac; ✓ on m1’s test. Step 2: a gold dashed arrow from m2’s assert into min’s body; ✓ ✓. Step 3: the signature is rewritten pub closed; the arrow is replaced by a frosted barrier between the modules; ✓ stays on the self-equality, ✗ on == 10. Step 4: open/closed definitions and the error for a pub spec fn with neither.',
    mo: ['A spec function is a definition.', 'Same module: the body is visible.', 'pub open: other modules see it too.', 'pub closed: only the name.', 'Every pub spec fn says which.'],
    vo: "A spec function is a definition, so the solver can see inside it. {s1} In the same module, min of ten and twenty is ten just verifies: Verus unfolds the body. Compare octuple, where only the contract counts. {s2} Across modules, you choose. Mark it pub open, and other modules see the body too. {s3} Mark it pub closed, and they see only the name. m2 can still prove that min of ten and twenty equals itself, but not that it's ten. {s4} Open makes an abbreviation; closed makes an abstraction. Every public spec function must say which.",
    why: 'Spec bodies are visible, and open/closed controls how far.',
    svg: () => {
      const MN = ['pub open spec fn min(x: int, y: int) -> int {', '    if x <= y { x } else { y }', '}'];
      const M2 = ['use crate::m1::*;', 'fn test() {', '    assert(min(10, 20) == min(10, 20));', '    assert(min(10, 20) == 10);', '}'];
      return hd('Who sees a spec body') +
        box(40, 112, 450, 236, 'sp', { fo: 0.03, sw: 1.5 }) + t(56, 136, 'mod m1', { s: 15, m: 1, c: 'd' }) +
        rs(56, 148, MN, { s: 14, gut: 'sss', w: 420 }) + rs(56, 250, ['fn test() {', '    assert(min(10, 20) == 10);', '}'], { s: 14, gut: 'epe' }) +
        box(510, 112, 450, 236, 's', { fo: 0.03, sw: 1.5 }) + t(526, 136, 'mod m2', { s: 15, m: 1, c: 'd' }) +
        rs(526, 148, M2, { s: 14, gut: ' eppe' }) +
        frag(1, hlb(56, 148, MN, 1, 'sp') + ok(362, LY(250, 1))) +
        frag(2, fragOut(3, arr(CX(526, 4), LY(148, 3) + 6, 400, LY(148, 1) + 6, 'a', { dash: 1 }) + ok(918, LY(148, 3))) + ok(918, LY(148, 2))) +
        frag(3, reline(56, 148, 0, 420, 'pub closed spec fn min(x: int, y: int) -> int {') + rect(491, 120, 18, 220, '#c9ced6', 0.35, { rx: 4 }) +
          t(500, 368, 'frosted: m2 sees only the name', { a: 'middle', s: 14, c: 'd' }) + no(918, LY(148, 3))) +
        frag(4, t(40, 404, '{sp|open}: an abbreviation. Other modules may unfold the body.', { s: 17 }) +
          t(40, 430, '{sp|closed}: an abstraction. Other modules see only the name.', { s: 17 }) +
          TT(40, 444, 920, [E('non-private spec function must be marked open or closed …'), '  |     pub spec fn min(x: int, y: int) -> int {', CARET('  |         ', '^^^^')]));
    } });

  const CM3 = ['fn compute_min3(x: u64, y: u64, z: u64) -> (m: u64)', '    ensures', '        m == min3(x as int, y as int, z as int),', '{', '    let mut m = x;', '    if y < m {', '        m = y;', '    }', '    if z < m {', '        m = z;', '    }', '    m', '}'];
  add({ s: 5, ti: 'Spec as meaning, exec as method', b: '1.6',
    tech: 'Top: lilac spec fn min3 (one line of body), "what the answer is". Step 1: compute_min3 below with mutation and u64s, "how to get it". Step 2: its ensures lines glow amber; an amber arrow up to min3; "the contract: they agree". Step 3: a caller test at bottom right: let m = compute_min3(10, 20, 30); assert(m == 10); ✓.',
    mo: ['min3: what the answer is.', 'compute_min3: how to get it.', 'The ensures joins them.', 'A caller can use it.'],
    vo: "Spec functions earn their keep inside contracts. min3 is pure mathematics: the smallest of three integers, built from min. {s1} compute_min3 is ordinary Rust, with a mutable variable, two ifs, and u64s that compile. {s2} The ensures clause joins them: the value returned equals min3 of the three arguments, viewed as ints. The spec says what the answer is. The code says how to get it. The contract says they agree. {s3} And a caller can use that: after compute_min3 of ten, twenty and thirty, Verus can prove the result is ten, without ever looking at the loop-free body.",
    why: 'The basic pattern: a spec function as the meaning of an exec function.',
    svg: () => hd('Spec as meaning, exec as method') +
      rs(40, 76, ['spec fn min3(x: int, y: int, z: int) -> int {', '    min(x, min(y, z))', '}'], { s: 15, gut: 'sss' }) +
      t(510, 116, 'what the answer is', { s: 19, c: 'sp', w: 700 }) + cap(510, 140, 'pure mathematics, on ints') +
      frag(1, rs(40, 190, CM3, { s: 14, gut: 'esseeeeeeeeee' }) + t(540, 330, 'how to get it', { s: 19, c: 'ex', w: 700 }) + cap(540, 354, 'mutation, and u64s that compile')) +
      frag(2, hlb(40, 190, CM3, 1, 'a') + hlb(40, 190, CM3, 2, 'a') + path(`M 512 ${LY(190, 2)} L 524 ${LY(190, 2)} L 524 168`, 'a', { sw: 2.5 }) + arr(524, 172, 524, 166, 'a') +
        t(540, 240, 'the contract: they agree', { s: 19, c: 'a', w: 700 })) +
      frag(3, rs(560, 400, ['fn test() {', '    let m = compute_min3(10, 20, 30);', '    assert(m == 10);', '}'], { s: 14, gut: 'eepe' }) + ok(926, LY(400, 2))) });

  add({ s: 5, ti: 'Lemmas', b: '1.6',
    tech: 'Left: teal lemma_min (pub proof fn, three ensures, empty body), titled mod m1. Right: m2’s proof fn test (min is closed there): lemma_min(10, 20); [slot]; assert(min(10, 20) == 10); assert(min(100, 200) == 100);. Step 1: ✓ "inside m1: proved from min’s body; the body needs no lines". Step 2: three lilac fact pills for 10 and 20 drop onto a "known facts" shelf; ✓ on the first assert, ✗ on the second. Step 3: lemma_min(100, 200); types into the slot, three more pills drop; ✗ becomes ✓. Step 4: a closing line.',
    mo: ['A lemma: a proof fn with an ensures.', 'Inside m1, the solver proves it.', 'In m2, a call drops facts.', 'Call it again for 100 and 200.', 'A lemma is a function whose result is a fact.'],
    vo: "Proof functions prove facts about specs. Here's a lemma about min: an ensures clause, and an empty body. {s1} Inside m1, where min's body is visible, the solver proves those facts with no help. {s2} In m2, min is closed, but m2 can call the lemma. Calling it with ten and twenty puts three facts about those numbers on the table: enough to prove min of ten and twenty is ten. The same claim for a hundred and two hundred still fails. {s3} Call the lemma again with those numbers, and it goes through too. {s4} A lemma is a function whose result is a fact. It's ghost code: checked once, never compiled.",
    why: 'Proof functions as reusable facts.',
    svg: () => {
      const T = ['proof fn test() {', '    lemma_min(10, 20);', '+3    lemma_min(100, 200);', '    assert(min(10, 20) == 10);', '    assert(min(100, 200) == 100);', '}'];
      const facts = (a, b) => [`min(${a}, ${b}) <= ${a}`, `min(${a}, ${b}) <= ${b}`, `min(${a}, ${b}) == ${a} || min(${a}, ${b}) == ${b}`];
      const row = (y, L) => { let x = 40; return L.map(l => { const s = pill(x, y, l, 'sp', { m: 1, s: 13, h: 28 }); x += pill.width(l, 13, 1) + 12; return s; }).join(''); };
      return hd('Lemmas') + rs(40, 96, LEMMA, { s: 14, gut: 'psssspp', title: 'mod m1' }) + rs(480, 96, T, { s: 14, gut: 'pppppp', title: 'mod m2 · min is closed here' }) +
        frag(1, ok(54, 286, 22) + t(74, 290, 'inside m1: proved from min’s body; the empty body needs no lines', { s: 15 })) +
        frag(2, t(40, 336, 'known facts', { s: 15, c: 'a', w: 700 }) + line(40, 432, 960, 432, 'd', { sw: 2 }) + row(350, facts(10, 20)) +
          ok(812, LY(96, 3)) + fragOut(3, no(812, LY(96, 4)))) +
        frag(3, row(390, facts(100, 200)) + ok(812, LY(96, 4))) +
        frag(4, t(500, 480, 'A lemma is a function whose result is a fact.', { a: 'middle', s: 22, w: 700 }) +
          cap(500, 508, 'ghost code: checked once, never compiled', { a: 'middle' }));
    } });

  const PB = ['fn test() {', '    proof {', '        lemma_min(10, 20);', '        lemma_min(100, 200);', '    }', '    assert(min(10, 20) == 10);', '    assert(min(100, 200) == 100);', '}'];
  add({ s: 5, ti: 'Proof blocks', b: '1.6',
    tech: 'An exec fn test (in m2) with a teal proof { … } band across it holding the two lemma calls. Step 1: two fact pills land on a shelf at right ("facts about min(10, 20)", "facts about min(100, 200)") with "they stay after the block ends". Step 2: ✓ ✓ on the two asserts below the band; a dim line "int and nat locals allowed; the whole block is erased". Step 3: a red insert: fn test calling lemma_small(a) outside a proof block, ✗, and the error "cannot call function `…lemma_small` with mode proof".',
    mo: ['Proof code inside exec code.', 'The lemma calls drop their facts.', 'The facts outlive the block.', 'Outside a proof block: rejected.'],
    vo: "Exec code can use proofs too, inside a proof block. {s1} Here's an ordinary function with a proof block in it. The block calls the lemma twice, and the facts it produces stay known after the block ends. {s2} So both asserts below it verify. A proof block can also hold int and nat variables, and like all ghost code, the whole block is erased when you compile. {s3} Call a proof function from exec code outside such a block, though, and Verus rejects it: cannot call a function with mode proof. Running code reaches ghost code only by stepping into a proof block first.",
    why: 'How exec code calls lemmas.',
    svg: () => {
      const s = 16, y = 92;
      return hd('Proof blocks') + rect(44, y + 9 + s * 1.5 - 1, 345, 4 * s * 1.5, 'pf', 0.12, { rx: 4 }) + rs(40, y, PB, { s, gut: 'eppppppe', title: 'mod m2' }) +
        t(410, LY(y, 1, s) + 5, 'proof block', { s: 15, c: 'pf', w: 700 }) +
        frag(1, arr(392, LY(y, 2, s), 520, 150, 'pf', { dash: 1 }) + pill(530, 134, 'facts about min(10, 20)', 'sp', { m: 1, s: 13, h: 30 }) +
          pill(530, 174, 'facts about min(100, 200)', 'sp', { m: 1, s: 13, h: 30 }) + line(530, 214, 900, 214, 'd') + cap(530, 236, 'they stay after the block ends')) +
        frag(2, ok(410, LY(y, 5, s)) + ok(410, LY(y, 6, s)) + cap(530, 266, 'int and nat locals allowed;') + cap(530, 286, 'the whole block is erased')) +
        frag(3, t(40, 344, 'lemma_small is a proof fn:', { s: 14, c: 'd' }) + rs(40, 352, ['fn test() {', '    let a: u8 = 5;', '    lemma_small(a);', '}'], { s: 15, gut: 'eeee' }) +
          no(254, LY(352, 2, 15)) +
          TT(290, 352, 670, [E('cannot call function `…lemma_small` with mode proof'), '  |     lemma_small(a);', CARET('  |     ', '^^^^^^^^^^^^^^')]) +
          t(290, 488, 'Running code reaches ghost code only through a proof block.', { s: 17, w: 700 }));
    } });

  const WB = ['fn with_by() {', '    assert(min(10, 20) == 10) by {', '        lemma_min(10, 20);', '        lemma_min(100, 200);', '    }', '    assert(min(10, 20) == 10);', '    assert(min(100, 200) == 100);', '}'];
  add({ s: 5, ti: 'Pause: what escapes assert … by', b: '1.6',
    tech: 'An exec fn in m2 (min closed): assert(min(10, 20) == 10) by { lemma_min(10, 20); lemma_min(100, 200); } then two asserts with blank dashed verdict boxes. Right: the question in amber. ' + PAUSE + ' Step 2: the question fades; the by block is outlined as a sealed teal box; a teal path carries only "min(10, 20) == 10" out to the first assert: ✓; ✗ on the second; terminal "assertion failed" under min(100, 200) == 100. Step 3: two closing lines.',
    mo: ['Which of the last two asserts verify?', 'Pause: 4 s.', 'The first verifies; the second fails.', 'Only the asserted claim leaves the box.'],
    vo: "One more variation: assert, then by, then a block. The block is used only to prove that one assertion. Here it calls the lemma for ten and twenty, and for a hundred and two hundred. Then come two more asserts. Which of them verify? {s1} <gap 4> {s2} The first one does. The second one fails. {s3} The by block is sealed. Whatever its lemma calls taught the solver stays inside, and only the claim you asserted comes out. That keeps helper facts local, so they don't clutter everything after.",
    why: 'Pause beat 3: predict what an assert-by block lets out.',
    svg: () => {
      const s = 17, y = 96, bx = (i) => box(426, LY(y, i, s) - 14, 28, 28, 'd', { fo: 0, dash: 1, rx: 6, sw: 1.5 });
      return hd('Your turn') + rs(40, y, WB, { s, gut: 'eppppppe', title: 'mod m2 · min is closed here' }) + bx(5) + bx(6) +
        fragOut(2, t(720, 170, 'Which of the last two', { a: 'middle', s: 26, c: 'a', w: 700 }) + t(720, 204, 'asserts verify?', { a: 'middle', s: 26, c: 'a', w: 700 }) +
          cap(720, 240, 'lemma_min as before', { a: 'middle' })) +
        ringAt(1) +
        frag(2, rect(46, y + 9 + s * 1.5 - 3, 362, 4 * s * 1.5 + 4, 'pf', 0.06, { rx: 6, sw: 2.5 }) +
          path(`M 408 ${LY(y, 1, s)} L 480 ${LY(y, 1, s)} L 480 ${LY(y, 5, s)}`, 'pf', { sw: 2.5 }) + arr(480, LY(y, 5, s), 460, LY(y, 5, s), 'pf') +
          t(496, LY(y, 3, s) + 5, 'only min(10, 20) == 10 leaves', { s: 16, c: 'pf', w: 700 }) +
          ok(440, LY(y, 5, s)) + no(440, LY(y, 6, s)) +
          TT(40, 342, 620, [E('assertion failed'), '  |         assert(min(100, 200) == 100);', CARET('  |                ', '^'.repeat(20), ' assertion failed')])) +
        frag(3, t(500, 486, 'assert … by keeps the helpers local.', { a: 'middle', s: 22, w: 700 }) +
          t(500, 516, 'Only the thing you asserted leaves the box.', { a: 'middle', s: 18, c: 'pf' }));
    } });

  /* ============ S6 · What ghost code can do ============ */
  add({ s: 6, ti: 'Same answer twice? and recommends', b: '1.7',
    tech: 'Top: mod m1 card with closed spec fn s and proof fn p (both i + 1); m2 card with s1, s2 = s(10), assert(s1 == s2); p1, p2 = p(10), assert(p1 == p2). Step 1: two lilac "11" chips joined by a green "="; ✓. Step 2: two teal sealed envelopes with a red "= ?"; ✗; caption on what a proof function’s result is. Step 3: bottom: spec fn f with recommends i > 0 (dashed lilac underline) and proof fn test2 asserting f(0) <= f(1); "a precondition that isn’t enforced". Step 4: ✗ and a terminal: grey note "recommendation not met" pointing at i > 0, then "assertion failed"; "a hint, printed only when something already failed".',
    mo: ['Spec vs proof: the same answer twice?', 'Spec: always the same value.', 'Proof: judged only by its contract.', 'recommends: an unenforced precondition.', 'Shown as a note when something fails.'],
    vo: "Spec and proof functions differ in other ways. {s1} A spec function is a mathematical function: s of ten is the same number every time, so two calls are equal. {s2} A proof function is judged only by its contract. Its result is just some value that meets its ensures, and here there's none, so two calls to p of ten might differ. {s3} Spec functions can't have requires, but they can have recommends: a precondition that isn't enforced. Calling f of zero isn't an error on its own. {s4} But when something else fails, Verus adds a note saying which recommendation wasn't met. It's a hint, not a rule.",
    why: 'Determinism and recommends, the two differences that matter early.',
    svg: () => {
      const env = (x, y) => rect(x, y, 46, 30, 'pf', 0.15, { rx: 3, sw: 2 }) + path(`M ${x} ${y} L ${x + 23} ${y + 16} L ${x + 46} ${y}`, 'pf', { sw: 2 });
      const T = ['let s1 = s(10);', 'let s2 = s(10);', 'assert(s1 == s2);', 'let p1 = p(10);', 'let p2 = p(10);', 'assert(p1 == p2);'];
      const F2 = ['spec fn f(i: nat) -> nat', '    recommends', '        i > 0,', '{', '    (i - 1) as nat', '}'];
      return hd('Same answer twice?') +
        rs(40, 96, ['pub closed spec fn s(i: int) -> int { i + 1 }', 'pub proof fn p(i: int) -> int { i + 1 }'], { s: 14, gut: 'sp', title: 'mod m1' }) +
        rs(480, 96, T, { s: 14, gut: 'pppppp', title: 'mod m2, in a proof fn' }) +
        frag(1, ok(676, LY(96, 2)) + pill(710, LY(96, 1) - 14, '11', 'sp', { m: 1, s: 15, h: 28 }) + t(772, LY(96, 1) + 6, '=', { s: 22, c: 'g', w: 800 }) + pill(798, LY(96, 1) - 14, '11', 'sp', { m: 1, s: 15, h: 28 })) +
        frag(2, no(676, LY(96, 5)) + env(710, LY(96, 4) - 15) + t(768, LY(96, 4) + 7, '= ?', { s: 20, c: 'r', w: 800 }) + env(812, LY(96, 4) - 15) +
          t(40, 196, 'a proof function’s result: just some value', { s: 15 }) + cap(40, 218, 'that meets its ensures (here there is none)')) +
        frag(3, line(40, 262, 960, 262, 'k', { sw: 1.5 }) + rs(40, 282, F2, { s: 14, gut: 'ssssss' }) + line(CX(40, 8), BL(282, 2) + 5, CX(40, 14), BL(282, 2) + 5, 'sp', { dash: 1, sw: 2 }) +
          rs(40, 440, ['proof fn test2() {', '    assert(f(0) <= f(1));', '}'], { s: 14, gut: 'ppp' }) +
          t(320, 306, 'recommends: a precondition that isn’t enforced', { s: 17, w: 700 })) +
        frag(4, no(296, LY(440, 1)) + cap(320, 332, 'a hint, printed only when something already failed') +
          TT(320, 350, 640, [E('recommendation not met', 'note'), ' 5 |         i > 0,', [['   |         ', 'p'], ['----- recommendation not met', 'd']], E('assertion failed'), '11 |     assert(f(0) <= f(1));', CARET('   |            ', '^^^^^^^^^^^^', ' assertion failed')]));
    } });

  add({ s: 6, ti: 'What ghost code can do', b: '1.7',
    tech: 'Column heads: a teal ghost (outline figure) "ghost code" and a blue CPU chip "exec code". Steps 1–3 add rows, each ✓ under ghost and ✗ under exec: use int and nat; talk about x / 0 (some integer); copy any value, even without Copy / make a value of any type, even with private fields; step 3 also brings the code: struct S with a private field, uninterp spec fn make_S, spec fn duplicate_S. Step 4: a red wall between the columns; fn test(s: S) calling duplicate_S(s) and the real error "cannot call function `…duplicate_S` with mode spec"; closing line.',
    mo: ['Ghost code talks about values; exec code manipulates them.', 'int and nat.', 'x / 0.', 'Copy anything; make anything.', 'Nothing crosses back.'],
    vo: "Ghost code talks about values; exec code manipulates them. So ghost code can do things running code can't. {s1} It can use int and nat. {s2} It can talk about x divided by zero: that's just some integer. {s3} It can copy a value of any type, even one that isn't Copy, or conjure up a struct whose fields are private. Here, duplicate S returns two copies of an S. {s4} But what happens in ghost code stays there. Call duplicate S from an exec function, and Verus refuses: cannot call a function with mode spec. Ghost code can talk about anything, but it never hands anything to the code that runs.",
    why: 'Why ghost code is powerful, and why that is safe.',
    svg: () => {
      const gx = 640, ex = 800;
      const ghost = (x, y) => path(`M ${x - 20} ${y + 24} L ${x - 20} ${y - 4} A 20 20 0 0 1 ${x + 20} ${y - 4} L ${x + 20} ${y + 24} L ${x + 13} ${y + 17} L ${x + 7} ${y + 24} L ${x} ${y + 17} L ${x - 7} ${y + 24} L ${x - 13} ${y + 17} Z`, 'pf', { sw: 2.5, fill: 'pf', fo: 0.12 }) +
        `<circle cx="${x - 7}" cy="${y - 2}" r="3" fill="${col('pf')}"/><circle cx="${x + 7}" cy="${y - 2}" r="3" fill="${col('pf')}"/>`;
      const cpu = (x, y) => rect(x - 20, y - 20, 40, 40, 'ex', 0.15, { rx: 4, sw: 2.5 }) + rect(x - 9, y - 9, 18, 18, 'ex', 0.5, { rx: 2 }) +
        [-12, 0, 12].map(d => line(x + d, y - 27, x + d, y - 21, 'ex', { sw: 2 }) + line(x + d, y + 21, x + d, y + 27, 'ex', { sw: 2 }) + line(x - 27, y + d, x - 21, y + d, 'ex', { sw: 2 }) + line(x + 21, y + d, x + 27, y + d, 'ex', { sw: 2 })).join('');
      const R = (y, txt) => t(40, y, txt, { s: 17 }) + ok(gx, y - 6) + no(ex, y - 6);
      return hd('What ghost code can do') + ghost(gx, 118) + cpu(ex, 120) +
        t(gx, 166, 'ghost code', { a: 'middle', s: 15, c: 'pf', w: 700 }) + t(ex, 166, 'exec code', { a: 'middle', s: 15, c: 'ex', w: 700 }) +
        frag(1, R(206, 'use int and nat: integers with no limit')) +
        frag(2, R(248, 'talk about x / 0: just some integer')) +
        frag(3, R(290, 'copy any value, even one that isn’t Copy') + R(328, 'make a value of any type, even with private fields') +
          rs(40, 352, ['pub struct S { private_field: u8 }', 'uninterp spec fn make_S() -> S;', 'spec fn duplicate_S(s: S) -> (S, S) { (s, s) }'], { s: 14, gut: ' ss' })) +
        frag(4, rect(714, 184, 12, 160, 'r', 0.5, { rx: 3 }) +
          rs(40, 452, ['fn test(s: S) {', '    let pair = duplicate_S(s);', '}'], { s: 14, gut: 'eee' }) + no(346, LY(452, 1)) +
          TT(480, 372, 480, [E('cannot call function `…duplicate_S` with mode spec'), '  |         let pair = duplicate_S(s);', CARET('  |                    ', '^^^^^^^^^^^^^^')]) +
          t(480, 506, 'Ghost code can talk about anything.', { s: 17, w: 700 }) + t(480, 530, 'It never hands anything to the code that runs.', { s: 16, c: 'pf' }));
    } });

  const ADD1 = ['const ONE: u8 = 1;', '', 'fn add_one(x: u8) -> (ret: u8)', '    requires', '        x < 0xff,', '    ensures', '        ret == x + ONE,', '{', '    x + ONE', '}'];
  add({ s: 6, ti: 'Constants have modes', b: '1.7',
    tech: 'Step 1: lilac card spec const SPEC_ONE: int = 1; with the error "cannot read const with mode spec" when exec code reads it. Step 2: exec const C: u64 ensures C == 7 { 7 } (blue with lilac ensures lines), "a run-time constant with a fact attached". Step 3: const ONE: u8 = 1 with a split lilac/blue mode bar, used in add_one’s ensures (lilac underline, "← spec") and body (blue underline, "← exec"); "must obey both: a type that compiles, no exec calls". Step 4: the closing line, and the error for a const that calls a const fn.',
    mo: ['Constants have modes too.', 'spec const: ghost only.', 'exec const: a value with a fact.', 'No mode: both at once.', 'A const is a function with no arguments.'],
    vo: "Constants have modes too. A const is really a function with no arguments. {s1} A spec const is ghost only, so exec code can't even read it. {s2} An exec const is an ordinary run-time constant, and it can carry an ensures clause, so its value becomes a fact the solver knows. {s3} A const with no mode is both at once. The constant ONE can appear in add one's ensures, as spec, and in its body, as exec. That means it has to obey both sets of rules: a type that compiles, and no calls to exec functions in its definition. {s4} A const is a function with no arguments, and like every other function, it has a mode.",
    why: 'Modes reach constants too; one quick frame.',
    svg: () => {
      const s = 15, y3 = 96;
      return hd('Constants have modes') +
        frag(1, rs(40, 96, ['spec const SPEC_ONE: int = 1;'], { s, gut: 's', title: 'ghost only' }) +
          TT(40, 146, 340, [E('cannot read const with mode spec')])) +
        frag(2, rs(40, 250, ['exec const C: u64', '    ensures', '        C == 7,', '{', '    7', '}'], { s, gut: 'esseee', title: 'a run-time constant with a fact attached' })) +
        frag(3, rs(420, y3, ADD1, { s, gut: '  esssseee', title: 'no mode: spec and exec at once' }) +
          rect(425, y3 + 9, 4, s * 0.75, 'sp', 1) + rect(425, y3 + 9 + s * 0.75, 4, s * 0.75, 'ex', 1) +
          ul(420, y3, 6, 19, 3, s, 'sp') + ul(420, y3, 8, 8, 3, s, 'ex') +
          t(744, LY(y3, 6, s) + 5, '← spec', { s: 15, c: 'sp', w: 700 }) + t(744, LY(y3, 8, s) + 5, '← exec', { s: 15, c: 'ex', w: 700 }) +
          t(744, 140, 'must obey both:', { s: 15, w: 700 }) + cap(744, 162, 'a type that compiles,', { s: 14 }) + cap(744, 182, 'no calls to exec functions', { s: 14 })) +
        frag(4, t(500, 470, 'A const is a function with no arguments, and it has a mode too.', { a: 'middle', s: 21, w: 700 }) +
          cap(500, 500, 'const C: u64 = foo();   ⇒   cannot call function `…foo` with mode exec', { a: 'middle', s: 14, m: 1 }));
    } });

  /* ============ S7 · Triangle numbers ============ */
  const triCards = (o = {}) => rs(40, 72, LOOP, { s: 14, gut: LOOP_G, title: 'exec · computes it with a loop' }) +
    (o.noRight ? '' : rs(560, 112, TRI, { s: 14, gut: TRI_G, title: 'spec · what a triangle number is' }) +
      rs(560, 296, MONO, { s: 14, gut: MONO_G, title: 'proof · a bigger n never gives a smaller answer' }));
  add({ s: 7, ti: 'Three colours, one program', b: '1.8',
    tech: 'No header. Left: blue loop_triangle (21 lines, 14 px) with its requires, ensures, invariant, decreases and an assert … by calling the lemma. Right: lilac spec fn triangle (recursive, decreases n) above teal proof fn triangle_is_monotonic (recursive call on j - 1). Step 1: dot triangles (1, 3, 6, 10) inside the spec card. Step 2: the assert … by lines vanish; sum + idx underlined red with "error: possible arithmetic underflow/overflow". Step 3: they return; a gold path from the lemma call to the lemma’s ensures; ✓ on sum = sum + idx. Step 4: caption under the lemma: "a recursive call on j - 1 = the induction hypothesis".',
    mo: ['Three functions, three modes.', 'triangle(n): 1, 3, 6, 10…', 'Without the lemma: overflow.', 'With it: every partial sum fits.', 'Induction, written as recursion.'],
    vo: "Here's everything in one program. {s1} The spec function says what a triangle number is: n plus the one before it, so one, three, six, ten. The proof function says a bigger n never gives a smaller answer. And the exec function computes it with a loop. {s2} Take out the assert by, and Verus complains: sum plus idx might overflow a u32. {s3} Put it back. The requires says the final total fits, and the lemma says every partial sum is no bigger, so every step fits. {s4} The lemma proves itself by calling itself on j minus one. That recursive call is the induction hypothesis; the solver does the rest.",
    why: 'All three modes working together on one small, real example.',
    svg: () => {
      const dots = (cx, n) => { let s = ''; for (let r = 0; r < n; r++) for (let c = 0; c <= r; c++) s += `<circle cx="${n1(cx + (c - r / 2) * 9)}" cy="${n1(148 + r * 9)}" r="3" fill="${col('sp')}"/>`; return s; };
      const lw = rs.size(LOOP, 14).w;
      return triCards() +
        frag(1, dots(800, 1) + dots(830, 2) + dots(866, 3) + dots(910, 4) + [[800, 1], [830, 3], [866, 6], [910, 10]].map(([x, v]) => cap(x, 196, String(v), { a: 'middle', s: 13, c: 'sp' })).join('')) +
        frag(2, fragOut(3, cover(40, 72, 14, 16, lw) + t(64, LY(72, 15) + 5, 'error: possible arithmetic underflow/overflow', { s: 14, m: 1, c: 'r' }) +
          ul(40, 72, 17, 14, 9, 14, 'r') + no(300, LY(72, 17)))) +
        frag(3, path(`M ${CX(40, 56)} ${LY(72, 15)} C 556 ${LY(72, 15)}, 540 ${LY(296, 2)}, 566 ${LY(296, 2)}`, 'a', { sw: 2.5 }) + hlb(560, 296, MONO, 2, 'a') + ok(300, LY(72, 17))) +
        frag(4, t(560, 540, 'a recursive call on j - 1 = the induction hypothesis', { s: 14, c: 'pf', w: 700 }));
    } });

  add({ s: 7, ti: 'What ships', b: '1.8',
    tech: 'The same three cards. Step 1: a terminal over the right column: "$ verus triangle.rs --compile", "5 verified, 0 errors". Step 2: the spec and proof cards fade out entirely; in loop_triangle the requires, ensures, invariant, decreases and assert … by lines fade, leaving a short blue loop. Step 3: two closing lines at right.',
    mo: ['Verify and compile.', '5 verified.', 'Ghost code erased: a plain loop remains.', 'This is what ships.'],
    vo: "Now compile it. {s1} Verus checks all of it first: five verified, no errors. {s2} Then the ghost code goes. The spec function and the proof function disappear entirely. In the loop, the requires, the ensures, the invariants, the decreases and the assert by all fade away. What's left is a ten-line Rust loop. {s3} This is what ships. Everything else was the argument for why it's right.",
    why: 'The erasure finale on the full example.',
    svg: () => {
      const lw = rs.size(LOOP, 14).w;
      return triCards() +
        frag(1, rect(552, 90, 448, 172, BG, 1) + TT(560, 112, 400, ['$ verus triangle.rs --compile', RES(5, 0)], { s: 14 })) +
        frag(2, rect(552, 90, 448, 473, BG, 1) + TT(560, 112, 400, ['$ verus triangle.rs --compile', RES(5, 0)], { s: 14 }) + cover(40, 72, 1, 2, lw) + cover(40, 72, 7, 11, lw) + cover(40, 72, 14, 16, lw)) +
        frag(3, t(580, 300, 'This is what ships.', { s: 26, w: 800, c: 'ex' }) + t(580, 336, 'Everything else was the argument', { s: 18 }) + t(580, 360, 'for why it’s right.', { s: 18 }));
    } });

  /* ============ S8 · Outro ============ */
  add({ s: 8, ti: 'Recap', b: '1.9',
    tech: 'Right: the triangle program as a faint three-colour silhouette (lilac, teal and blue bars). Left: four recap rows build, each with a colour chip, a bold title and a line: Contracts (lilac), The solver checks every input (slate), Spec arithmetic is mathematics (lilac), Three modes (lilac/teal/blue chip). Step 5: a teal box with the induction tease. Step 6: a dark end band with the one-line answer and "Verified Rust · video 1 of 9".',
    mo: ['Three kinds of code.', 'Contracts.', 'The solver checks every input.', 'Spec arithmetic is mathematics.', 'Three modes.', 'Induction is recursion.', 'Verified Rust · video 1 of 9.'],
    vo: "So, three kinds of code. {s1} Contracts: requires is what callers promise, ensures is what the function promises, and callers see only the contract. {s2} The solver checks every input: verified means no input breaks it. {s3} Spec arithmetic is mathematics: int and nat never overflow, so you can say exactly when real arithmetic won't. {s4} And three modes: spec says what's true, proof shows why, exec does the work. Ghost code is checked, then erased. {s5} One more thing: a proof by induction in Verus is a recursive function that calls itself on a smaller input. {s6} Say what the code must do, show why it does it, and let the solver check it for every input.",
    why: 'The video in four lines, and a true tease.',

    svg: () => {
      const sil = [['sp', 6], ['pf', 10], ['ex', 21]];
      let yy = 124, S = '';
      sil.forEach(([c, n]) => { for (let i = 0; i < n; i++) { S += rect(700, yy, 60 + ((i * 37) % 160), 6, c, 0.22, { rx: 3 }); yy += 9; } yy += 10; });
      const R = (f, y, c, title, body) => frag(f, (Array.isArray(c) ? c.map((k, j) => rect(40, y - 22 + j * 16, 10, 16, k, 0.9)).join('') : rect(40, y - 22, 10, 48, c, 0.9, { rx: 2 })) +
        t(66, y - 2, title, { s: 20, w: 700 }) + t(66, y + 22, body, { s: 16, c: 'p' }));
      return hd('Three kinds of code') + g(S, { op: 0.9 }) +
        R(1, 108, 'sp', 'Contracts', 'requires: what callers promise · ensures: what the function promises') +
        R(2, 176, 's', 'The solver checks every input', 'verified means no input breaks it') +
        R(3, 244, 'sp', 'Spec arithmetic is mathematics', 'int and nat never overflow, so you can say when real arithmetic won’t') +
        R(4, 312, ['sp', 'pf', 'ex'], 'Three modes', 'spec says what’s true · proof shows why · exec does the work') +
        frag(5, box(40, 366, 620, 76, 'pf', { fo: 0.07 }) + t(60, 398, 'A proof by induction in Verus is a recursive function', { s: 18 }) +
          t(60, 424, 'that calls itself on a smaller input.', { s: 18, c: 'pf' })) +
        frag(6, rect(0, 462, 1000, 100.5, BG, 0.97) + t(500, 500, 'Say what the code must do, show why it does it, and let the solver check it.', { a: 'middle', s: 20, w: 700 }) +
          t(500, 532, 'Verified Rust · video 1 of 9', { a: 'middle', s: 15, c: 'd' }));
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
