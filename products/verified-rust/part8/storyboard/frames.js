/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 8)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from.
   Code on screen is from the checked files (vg/check/part8); reformatted snippets were re-run (vg/sb/part8/check). */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, fragOut, stamp, check, cross, ring, rs, tty, trust, verdict, mode, contract, col, n1 } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What to carry in', fam: 'in' },
    { id: 'S2', name: 'Where Verus looks', fam: 'tr' },
    { id: 'S3', name: 'assume_specification', fam: 'tr' },
    { id: 'S4', name: 'Outside types and traits', fam: 'sp' },
    { id: 'S5', name: 'Unverified callers', fam: 'er' },
    { id: 'S6', name: 'Defensive APIs and Drop', fam: 'ok' },
    { id: 'S7', name: 'No-cheating mode', fam: 'a' },
    { id: 'S8', name: 'What verified promises', fam: 'z' },
    { id: 'S9', name: 'cargo verus', fam: 'ex' },
    { id: 'S10', name: 'The verus_only switch', fam: 'pf' },
    { id: 'S11', name: 'Tools', fam: 'z' },
    { id: 'S12', name: 'Outro', fam: 'in' },
  ];

  /* ---------------- local helpers ---------------- */
  // frag(i, inner, 'next'): appears at step i, fades out at step i + 1
  const frag = (i, inner, cls) => cls === 'next' ? D.frag(i, D.fragOut(i + 1, inner)) : D.frag(i, inner, cls);
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.rx || 0}" fill="${col(c)}" fill-opacity="${fo}"${o.sw ? ` stroke="${col(o.sc || c)}" stroke-width="${o.sw}"` : ''}${o.dash ? ' stroke-dasharray="6 5"' : ''}/>`;
  const path = (d, c, o = {}) => `<path d="${d}" fill="none" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>`;
  const BG = '#111318', LAND = '#3a3f4a';
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const hd = (s, sub) => t(40, 50, s, { s: 24, w: 800 }) + (sub ? t(40 + s.length * 13 + 18, 50, sub, { s: 16, c: 'd' }) : '');
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const pause = (f, cue, cx = 500, cy = 470, s = 22) => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }) + t(cx, cy, cue, { a: 'middle', s, c: 'a', w: 700, lh: 1.35 }));
  // centre y of line i of a code card drawn by rs(x, y, …, { s })
  const LY = (y, i, s = 14) => n1(y + 9 + i * s * 1.5 + s * 0.75);
  const hlb = (x, y, lines, i, c, s = 14) => rs(x, y, lines, { s, only: 'hl', hl: [i], hc: c });
  // terminal height for n rows
  const TH = (n, s = 14) => Math.round(30 + n * s * 1.45 + 10);
  const RES = (v, e) => `verification results:: ${v} verified, ${e} errors`;
  const ok = (v, e = 0) => [[RES(v, e), 'g']];
  const bad = (v, e) => [[RES(v, e), 'r']];
  const er = s => [[s, 'r']];
  const dm = s => [[s, 'd']];
  // a numbered marker (pause beat 2)
  const marker = (n, x, y, c = 'a') => `<circle cx="${x}" cy="${y}" r="11" fill="${col(c)}" fill-opacity=".18" stroke="${col(c)}" stroke-width="2"/>` + t(x, y + 5, String(n), { a: 'middle', s: 13, c, w: 800 });
  // a padlock at the right end of line i of a code card
  const lockAt = (x, y, lines, i, s = 14) => rect(x + rs.size(lines, s).w - 30, y - 9, 24, 18, '#1b1f27', 1, { rx: 4 }) + trust(x + rs.size(lines, s).w - 18, y - 2);
  // a band of grey land, the green wall and the garden behind two code columns
  const land = (x, y, w, h, l) => rect(x, y, w, h, LAND, 0.45, { rx: 12 }) + (l ? t(x + 12, y + h - 12, l, { s: 13, c: 'd' }) : '');
  const wall = (x, y1, y2) => line(x, y1, x, y2, 'g', { sw: 6 });

  /* ---------------- the trust map ----------------
     drawn in a local 400 x 260 box: grey land, the green-walled verus! garden with code in its mode colours,
     orange padlocked tiles along the inside of the wall, a strip of bedrock underneath.
     o: tiles (count), red (tiles flash red), badge, gate, yard, crate2, crack, bed (strata lit), only: 'tiles' */
  function tmap(o = {}) {
    const n = o.tiles != null ? o.tiles : 2;
    const TP = o.yard ? [[108, 130], [138, 130], [168, 130], [108, 156]] : [[102, 34], [274, 34], [102, 152], [274, 152]];
    const tiles = TP.slice(0, n).map(([x, y]) => rect(x, y, 24, 24, o.red ? 'r' : 'tr', 0.9, { rx: 5 }) + trust(x + 12, y + 11, { c: '#16181d', s: 0.95 })).join('');
    if (o.only === 'tiles') return tiles;
    let s = rect(0, 0, 400, 214, LAND, 0.55, { rx: 16, sw: 3, sc: 'd' });
    const blocks = [[16, 34], [16, 160], [330, 34]].concat(o.crate2 ? [] : [[330, 150]]);
    s += blocks.map(([x, y]) => rect(x, y, 56, 22, 'd', 0.35, { rx: 4 })).join('');
    if (o.badge) s += rect(320, 26, 20, 14, 'tr', 0.95, { rx: 3 });
    s += rect(92, 22, 216, 170, 'g', 0.07, { rx: 18, sw: 8 });
    [[140, 44, 108, 'ex'], [140, 64, 80, 'sp'], [140, 84, 118, 'pf'], [140, 104, 92, 'ex'], [140, 124, 70, 'sp'], [140, 144, 104, 'ex'], [140, 164, 60, 'pf']]
      .forEach(([x, y, w, c]) => { if (o.yard && y >= 124) { x = 214; w = Math.min(w, 46); } s += rect(x, y, w, 10, c, 0.75, { rx: 4 }); });
    if (o.yard) s += rect(100, 124, 104, 60, 'tr', 0.08, { rx: 6, sw: 3, dash: 1 });
    s += tiles;
    if (o.gate) s += rect(84, 92, 16, 34, LAND, 1) + arr(26, 109, 128, 109, 'tr', { sw: 4, h: 14 });
    if (o.crate2) s += rect(318, 120, 72, 72, 'g', 0.07, { rx: 10, sw: 5 }) + rect(332, 140, 40, 9, 'ex', 0.75, { rx: 4 }) + rect(332, 158, 28, 9, 'sp', 0.75, { rx: 4 });
    if (o.crack) s += path('M200 4 L212 16 L194 28 L210 40 L198 54', 'a', { sw: 5 });
    s += rect(0, 224, 400, 36, 's', o.bed ? 0.45 : 0.25, { rx: 8, sw: o.bed ? 3 : 0, sc: o.bed ? 'a' : 's' });
    if (o.bed) s += line(10, 236, 390, 236, 's', { sw: 2 }) + line(10, 248, 390, 248, 's', { sw: 2 });
    return s;
  }
  const stage = s => ({ tiles: s >= 4 ? 4 : s >= 3 ? 3 : 2, badge: s >= 4, gate: s >= 5, yard: s >= 7, bed: s === 8, crate2: s >= 9, crack: s >= 10 });
  // the small map in the top bar (x 772–868, y 16–78), left of the ring's corner
  const mini = s => g(tmap(stage(s)), { x: 772, y: 16, k: 0.24 });

  const F = [];
  // d defaults to an estimate from the narration: ~14.5 spoken characters a second, plus lead-in and pauses
  const add = f => {
    if (!f.d) {
      const words = f.vo.replace(/\{s\d+\}\s*/g, '').replace(/<gap [\d.]+>\s*/g, '');
      f.d = Math.round(words.length / 14.5 + 2.5 + 4 * (f.vo.match(/<gap /g) || []).length);
    }
    if (f.s >= 1 && f.mm !== false) { const sv = f.svg; f.svg = () => sv() + mini(f.s); }
    F.push(f);
  };

  /* ---------------- shared code ---------------- */
  // fib_impl, reformatted (re-run: sb_fib_bug.rs / sb_fib_ok.rs, 2 verified, 0 errors)
  const FIBB = ['#[verifier::external_body]', 'fn fib_impl(n: u64) -> (result: u64)', '    requires fib(n as nat) <= u64::MAX,', '    ensures result == fib(n as nat),', '{', '    if n == 0 { return 0; }', '    let mut prev: u64 = 0;', '    let mut cur: u64 = 1;', '    let mut i: u64 = 1;', '    while i <= n {', '        i = i + 1;', '        let new_cur = cur + prev;', '        prev = cur;', '        cur = new_cur;', '    }', '    cur', '}'];
  const FIBOK = FIBB.map(l => l.replace('i <= n', 'i < n'));
  // the attribute off, decreases added (sb_fib_nobody.rs: 2 verified, 2 errors)
  const FIBNB = FIBOK.slice(0, 9).concat(['    while i < n', '        decreases n - i,', '    {'], FIBOK.slice(10));
  const FIBGUT = ' ess';
  const ABW = ['pub assume_specification[ u64::abs_diff ](a: u64, b: u64) -> (r: u64)', '    ensures', '        r == a - b;', '', 'fn main() {', '    let d = 3u64.abs_diff(5);', '    assert(false);', '}'];
  const DIGIT = ['pub trait Digit {', '    fn digit(&self) -> (d: u64)', '        ensures d < 10;', '}', '', 'pub fn spread<T: Digit>(t: &T) -> u64 {', '    let d = t.digit();', '    100 / (10 - d)', '}'];
  const F40 = ['fn f() -> (u: u32)', '    ensures u != 0,', '{', '    #[cfg(verus_only)]', '    { return 42; }', '    #[cfg(not(verus_only))]', '    { return 0; }', '}'];

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Verified. And wrong.', b: '8.1',
    tech: 'Left: the fib_impl code card (external_body, orange border, padlock; gutter bars only on the signature and contract, none on the unread body). Right: main card (lilac spec fib one-liner, main asserting r == 55) and an empty terminal. Step 1: "$ verus fib.rs" and the green results line. Step 2: "--compile && ./fib" prints fib(10) = 89 in red; "Verified. And wrong." Step 3: gold highlight on while i <= n, caption under the card.',
    mo: ['A verified file: a spec, a trusted fib_impl, a main.', 'Verus: 2 verified, 0 errors.', 'Compiled and run: fib(10) = 89.', 'The bug: while i <= n, in a body Verus never read.'],
    vo: "Here's a small Verus file. fib impl computes Fibonacci numbers with a loop, and its contract says the result equals the spec function fib of n. main asserts that fib impl of ten is fifty-five. {s1} Verus checks it: two verified, zero errors. {s2} Now compile it and run it. It prints eighty-nine. Verified. And wrong. {s3} The bug: less than or equal, so the loop runs one step too far. Verus never read this loop: fib impl is external body, so its contract was taken on trust. The contract was right. The body isn't.",
    why: 'A verified program printing a wrong answer, with the bug in trusted code: the question the video answers.',
    svg: () => {
      const M = ['spec fn fib(n: nat) -> nat { … }', '', 'fn main() {', '    assert(fib(10) == 55) by (compute_only);', '    let r = fib_impl(10);', '    assert(r == 55);', '    print_u64(r);', '}'];
      return hd('Verified. And wrong.') +
        rs(40, 100, FIBB, { gut: FIBGUT, bc: 'tr' }) + lockAt(40, 100, FIBB, 0) +
        rs(440, 100, M, { gut: 's epepee' }) +
        tty(440, 300, 520, TH(4), ['$ verus fib.rs', ok(2), '$ verus fib.rs --compile && ./fib', er('fib(10) = 89')], { f: [1, 1, 2, 2] }) +
        frag(2, t(440, 462, 'Verified. And wrong.', { s: 28, w: 800, c: 'r' }) + t(440, 490, 'fib(10) is 55', { s: 16, c: 'd' })) +
        frag(3, hlb(40, 100, FIBB, 9, 'a') + t(40, 512, 'Verus never read this loop: its body is trusted.', { s: 16, c: 'a', w: 700 }) +
          t(40, 538, 'The contract was right. The body isn’t.', { s: 15, c: 'd' }));
    } });

  add({ s: 0, ti: 'Where it took your word', b: '8.1',
    tech: 'Top: a terminal, "$ verus fib.rs --no-cheating". Step 1: two red errors, one under fib_impl, one under print_u64, a red cross beside each; no results line. Step 2: the trust map draws itself (bottom left): grey land, green-walled garden with code bars in mode colours, two orange padlocked tiles; legend on the right. Step 3: title card: Where the Proof Stops · Verified Rust · video 8 of 9.',
    mo: ['Ask Verus where it took your word.', '--no-cheating: two errors, one per trusted function.', 'The trust map: garden, grey land, orange tiles.', 'Title: Where the Proof Stops.'],
    vo: "Verus will tell you exactly where it took your word. You only have to ask. {s1} Run the same file with no-cheating, and it refuses two functions, fib impl and the printer, both marked external body. {s2} Picture the crate as a map. Inside the green wall is the verus macro: what Verus checks. Outside is ordinary Rust it never reads. Along the wall sit orange tiles, where Verus takes your word. {s3} This video is about that wall: what crosses it, what Verus takes on trust, and how a real project keeps the trusted part small enough to check by hand.",
    why: 'Names trusted code and no-cheating, and draws the map the whole video builds on.',
    svg: () => hd('Where it took your word') +
      tty(40, 112, 920, TH(6), ['$ verus fib.rs --no-cheating', er('error: `external_body`/`assume_specification` not allowed with `--no-cheating`'), '12 | fn fib_impl(n: u64) -> (result: u64)',
        er('error: `external_body`/`assume_specification` not allowed with `--no-cheating`'), '34 | fn print_u64(x: u64) {', dm('error: aborting due to 2 previous errors')], { f: [0, 1, 1, 1, 1, 1] }) +
      frag(1, cross(930, 184) + cross(930, 225)) +
      frag(2, g(tmap({ tiles: 2 }), { x: 40, y: 298, k: 0.92 }) +
        rect(460, 304, 18, 18, 'g', 0.3, { rx: 4, sw: 2 }) + t(490, 319, 'verus!: what Verus checks', { s: 16 }) +
        rect(460, 336, 18, 18, LAND, 0.9, { rx: 4, sw: 2, sc: 'd' }) + t(490, 351, 'ordinary Rust: never read', { s: 16 }) +
        trust(469, 378) + t(490, 383, 'fib_impl, print_u64: taken on your word', { s: 16, c: 'tr' })) +
      frag(3, t(460, 462, 'Where the Proof Stops', { s: 40, w: 800 }) + t(462, 498, 'Verified Rust · video 8 of 9', { s: 18, c: 'd' })) });

  /* ============ S1 · What to carry in ============ */
  add({ s: 1, ti: 'What to carry in', b: '8.2',
    tech: 'Four tiles build in turn, each with a colour chip. 1: contract card on double (requires x < 1000, ensures r == 2 * x) with "caller: must show / body: may assume" and "body: must show / caller: gets". 2: three mode pills, spec / proof / exec, with what each does; "spec + proof are ghost". 3: assume(false) in orange with a padlock, then assert(2 + 2 == 5) and a green check. 4: an int number line; the u64 segment from 0 in blue; a - b with a = 3, b = 5 lands at -2, off the segment.',
    mo: ['Four things to carry in.', 'Contracts are checked at both ends.', 'Three modes; ghost code is erased.', 'assume is not checked.', 'Spec arithmetic is mathematics.'],
    vo: "Four things to carry in. {s1} First, a contract. requires is what a caller must show, and the body may assume. ensures is what the body must show, and the caller gets. {s2} Second, three modes. Spec says what's true, proof says why, and exec does the work. Spec and proof are ghost code: checked, then erased. {s3} Third, assume isn't checked. Assume false, and even two plus two equals five goes through. {s4} Fourth, arithmetic in a spec is mathematics. If a is three and b is five, a minus b is minus two, even when both are u64 values.",
    why: 'Restates contract, mode, assume and int arithmetic, so the video stands alone.',
    svg: () => {
      const T = (x, y, c, title, f, inner) => frag(f, box(x, y, 450, 200, c, { fo: 0.04 }) + rect(x + 16, y + 16, 14, 14, c, 0.8, { rx: 3 }) + t(x + 40, y + 29, title, { s: 17, w: 700 }) + inner);
      const X = v => 552 + (v + 4) * 38;
      return hd('What to carry in') +
        T(40, 112, 'sp', 'Contracts are checked at both ends', 1,
          contract(56, 152, 'fn double(x: u64) -> (r: u64)', ['x < 1000'], ['r == 2 * x'], { s: 14, w: 262 }) +
          t(334, 219, 'caller: must show', { s: 14 }) + t(334, 239, 'body: may assume', { s: 14, c: 'd' }) +
          t(334, 265, 'body: must show', { s: 14 }) + t(334, 285, 'caller: gets', { s: 14, c: 'd' })) +
        T(510, 112, 'pf', 'Three modes', 2,
          mode(526, 152, 'spec') + t(612, 169, 'what’s true', { s: 15 }) + mode(526, 188, 'proof') + t(612, 205, 'why it’s true', { s: 15 }) +
          mode(526, 224, 'exec') + t(612, 241, 'does the work: the only code compiled', { s: 15 }) + t(526, 292, 'spec + proof are ghost: checked, then erased', { s: 14, c: 'd' })) +
        T(40, 326, 'tr', 'assume is not checked', 3,
          rs(56, 366, ['tr|assume(false);', 'assert(2 + 2 == 5);'], { s: 15, w: 240 }) + trust(282, 391) + check(330, 432) + t(350, 432, 'verifies', { s: 15, c: 'g', w: 700 }) +
          t(56, 506, 'an assumption is a promise to the solver', { s: 14, c: 'd' })) +
        T(510, 326, 'ex', 'Spec arithmetic is mathematics', 4,
          line(X(-4) - 14, 436, X(6) + 10, 436, 'sp', { sw: 2 }) + t(X(-4) - 14, 418, 'int', { s: 14, c: 'sp', m: 1 }) +
          line(X(0), 436, X(6) + 10, 436, 'ex', { sw: 7 }) + t(X(3) + 4, 418, 'u64', { s: 14, c: 'ex', m: 1 }) +
          [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map(v => line(X(v), 430, X(v), 442, 'd', { sw: 1.5 })).join('') +
          [-2, 0, 3, 5].map(v => t(X(v), 462, String(v), { a: 'middle', s: 13, c: 'd', m: 1 })).join('') +
          `<circle cx="${X(-2)}" cy="436" r="7" fill="${col('sp')}"/>` + t(X(-2), 398, 'a - b = -2', { a: 'middle', s: 14, c: 'sp', m: 1 }) +
          t(526, 506, 'a: u64 = 3, b: u64 = 5, and in a spec a - b == -2', { s: 14, c: 'd' }));
    } });

  /* ============ S2 · Where Verus looks, and external_body ============ */
  add({ s: 2, ti: 'The trust map', b: '8.3',
    tech: 'The trust map drawn large (left, 1.2×): grey land, the green-walled verus! garden with code bars in mode colours, four orange padlocked tiles along the inside of the wall, the bedrock strip. Labels build on the right with leader lines: 1 the garden; 2 the grey land; 3 the orange tiles. Step 4: caption band "Verus checks only code that opts in."',
    mo: ['The map, large.', 'The garden: code inside verus!, checked.', 'The grey land: never read, nothing promised.', 'Orange tiles: what Verus is told to assume.', 'Verus checks only code that opts in.'],
    vo: "Here's that map, larger. {s1} The garden is code inside the verus macro. Verus checks this, and only this. {s2} The grey land is everything else. Verus never reads it, and promises nothing about it. {s3} The orange tiles along the wall are where verified code meets code Verus can't see. Verus has to be told that code exists, and what to assume about it, without proof. {s4} Verus checks only code that opts in.",
    why: 'The spine of the video, labelled once.',
    mm: false,
    svg: () => hd('The trust map') + g(tmap({ tiles: 4 }), { x: 40, y: 100, k: 1.2 }) +
      frag(1, line(412, 170, 552, 140, 'g', { sw: 1.5 }) + t(560, 136, 'the garden: code inside verus!', { s: 18, w: 700, c: 'g' }) + cap(560, 160, 'Verus checks this, and only this')) +
      frag(2, line(498, 232, 552, 232, 'd', { sw: 1.5 }) + t(560, 228, 'the grey land: everything else', { s: 18, w: 700, c: 'p' }) + cap(560, 252, 'never read; nothing promised about it')) +
      frag(3, line(398, 296, 552, 316, 'tr', { sw: 1.5 }) + t(560, 312, 'orange tiles, along the wall', { s: 18, w: 700, c: 'tr' }) + cap(560, 336, 'where Verus is told what to assume, without proof')) +
      frag(4, box(40, 450, 920, 64, 'g', { fo: 0.08 }) + t(500, 490, 'Verus checks only code that opts in.', { a: 'middle', s: 22, w: 700 })) });

  add({ s: 2, ti: 'A contract with no proof behind it', b: '8.3',
    tech: 'Left: the correct fib_impl (while i < n) under external_body: orange border, padlock, no gutter on the body. Step 1: crossfade to the card without the attribute (struck, dimmed) and with decreases n - i added; the body gets blue gutter bars. Step 2: terminal with the two real errors (postcondition not satisfied; possible arithmetic underflow/overflow), 2 verified, 2 errors. Step 3: crossfade back to the padlocked card; a second terminal: 2 verified, 0 errors, and ./fib prints fib(10) = 55. Caption under.',
    mo: ['The correct loop, still external_body.', 'Attribute off: Verus reads the body.', 'Two errors: it needs loop invariants.', 'Padlock back: green, and it prints 55.'],
    vo: "Here's fib impl again, with the bug fixed. This loop is correct, but it still carries external body. {s1} Take that attribute off, and Verus reads the body. Loops need a decreases clause, so add one. {s2} Now two errors: Verus can't prove the postcondition, and it can't rule out overflow. Proving this loop needs loop invariants. {s3} External body says: not today, take the contract on trust. Put it back, and it's green, and the program prints fifty-five. Every call is checked against the contract; the body is never read.",
    why: 'external_body as a contract with no proof behind it.',
    svg: () => hd('A contract with no proof behind it') +
      fragOut(1, rs(40, 100, FIBOK, { gut: FIBGUT, bc: 'tr' }) + lockAt(40, 100, FIBOK, 0)) +
      frag(1, fragOut(3, rs(40, 100, FIBNB, { gut: FIBGUT + 'e'.repeat(15), dim: [0] }) + line(54, LY(100, 0), 290, LY(100, 0), 'r', { sw: 2.5 }) +
        hlb(40, 100, FIBNB, 10, 'pf') + t(440, 372, 'attribute off: Verus reads the body', { s: 16 }) + t(440, 396, 'loops need decreases: added', { s: 14, c: 'd' }))) +
      frag(2, tty(440, 100, 520, TH(9, 13), [er('error: postcondition not satisfied'), '13 |     ensures result == fib(n as nat),', '   |             ^^^^^^ failed this postcondition', '…',
        '27 |     cur', '   |     --- at the end of the function body', er('error: possible arithmetic underflow/overflow'), '23 |         let new_cur = cur + prev;', bad(2, 2)], { s: 13 })) +
      frag(3, rs(40, 100, FIBOK, { gut: FIBGUT, bc: 'tr' }) + lockAt(40, 100, FIBOK, 0) +
        tty(440, 420, 520, TH(4, 13), ['$ verus fib.rs', ok(2), '$ verus fib.rs --compile && ./fib', [['fib(10) = 55', 'g']]], { s: 13 }) +
        t(40, 548, 'Every call is checked against the contract; the body is never read.', { s: 15, c: 'd' })) });

  add({ s: 2, ti: 'external, and a door in the wall', b: '8.3',
    tech: 'Grey land (left) holds log_line, marked #[verifier::external]; green wall at x 322; main in the garden calls it. Step 1: red dashed arrow, a cross at the wall, terminal with the real "cannot use function … ignored" error and its help: line in grey. Step 2: crossfade: log_hello (external_body, orange border, padlock) straddles the wall; main calls log_hello, which calls log_line; terminal 1 verified, 0 errors. Step 3: an orange strip along the bottom names the family: assume · external_body · assume_specification · axioms.',
    mo: ['external: Verus ignores the item.', 'main calls it: error, with a help line.', 'A door: an external_body wrapper. Green.', 'The orange family.'],
    vo: "A second attribute, external, is different. It hides a function from Verus completely, and on its own it adds no assumption. {s1} So when main calls log line directly, Verus refuses: it can't use an ignored function. The help line suggests a contract you could vouch for. {s2} The usual pattern is a door in the wall. log hello is external body, with a contract you vouch for, and inside, it calls log line. Now main verifies. {s3} That's the orange family: assume, external body, assume specification, and axioms.",
    why: 'external versus external_body, and the family of assumptions.',
    svg: () => {
      const LL = ['#[verifier::external]', 'fn log_line(s: &str) {', '    println!("{}", s);', '}'];
      const LH = ['#[verifier::external_body]', 'fn log_hello() {', '    log_line("hello");', '}'];
      const fam = ['assume', 'external_body', 'assume_specification'];
      let fx = 238;
      return hd('external, and a door in the wall') +
        land(40, 112, 278, 190, 'grey land: Verus never reads it') + wall(322, 108, 306) + rect(325, 112, 635, 190, 'g', 0.05, { rx: 12 }) + t(900, 290, 'verus!', { s: 14, c: 'g', m: 1 }) +
        rs(52, 128, LL, { s: 14 }) +
        fragOut(2, rs(700, 128, ['fn main() {', '    log_line("hello");', '}'], { gut: 'eee' })) +
        frag(1, arr(700, LY(128, 1), 276, LY(128, 1), 'r', { dash: 1 }) + cross(322, LY(128, 1) + 8, 'r', 26), 'next') +
        frag(1, tty(40, 318, 920, TH(5), [er('error: cannot use function `…log_line` which is ignored because it is either declared outside'), er('       the verus! macro or it is marked as `external`'),
          '   |     log_line("hello");', dm('   = help: the following declaration may resolve this error:'), dm('           assume_specification [crate::log_line] (_0: &str);')]), 'next') +
        frag(2, rs(296, 128, LH, { bc: 'tr' }) + lockAt(296, 128, LH, 0) + rs(700, 128, ['fn main() {', '    log_hello();', '}'], { gut: 'eee' }) +
          arr(700, LY(128, 1), 558, LY(128, 1), 'g') + arr(296, LY(128, 2), 276, LY(128, 2), 'tr') +
          tty(40, 318, 600, TH(2), ['$ verus log.rs', ok(1)]) + t(660, 350, 'main alone is counted:', { s: 14, c: 'd' }) + t(660, 372, 'external_body functions never are', { s: 14, c: 'd' })) +
        frag(3, box(40, 474, 920, 58, 'tr', { fo: 0.08 }) + t(60, 510, 'the orange family:', { s: 16, c: 'tr', w: 700 }) +
          fam.map(f => { const s = pill(fx, 488, f, 'tr', { m: 1, s: 14 }); fx += pill.width(f, 14, 1) + 10; return s; }).join('') +
          pill(fx, 488, 'axioms', 'tr', { s: 14 }));
    } });

  /* ============ S3 · assume_specification ============ */
  add({ s: 3, ti: 'A label on someone else’s function', b: '8.4',
    tech: 'Top left: wrapper_swap (external_body, orange, padlock) with the final/old ensures, its call arrow to std::mem::swap in the grey land (right). Step 1: the assume_specification card (orange, padlock) below; an orange tag sticks onto std::mem::swap. Step 2: terminal with the real duplicate-specification error, pointing at vstd/std_specs/core.rs:177. Step 3: a row of orange tags in the grey land, Vec::push · Vec::len · u64::checked_add · …, "vstd ships hundreds of these".',
    mo: ['A wrapper: a door with a new name.', 'assume_specification: a label on the function itself.', 'With vstd loaded: duplicate specification.', 'vstd ships hundreds of these labels.'],
    vo: "Now the inward direction: verified code calling code you didn't write. One way is a wrapper. wrapper swap is external body, calls std mem swap, and promises the swap. The catch: every caller has to use the wrapper's name. {s1} assume specification attaches the same contract to std mem swap itself. No body, just the contract. Now the name everyone already uses just works. {s2} Type this in, though, and Verus says: duplicate specification. vstd already has this one. {s3} vstd ships hundreds of these labels for the standard library, and every one is orange.",
    why: 'assume_specification as a contract stuck onto existing code.',
    svg: () => {
      const WR = ['#[verifier::external_body]', 'fn wrapper_swap<T>(a: &mut T, b: &mut T)', '    ensures', '        *final(a) == *old(b),', '        *final(b) == *old(a),', '{', '    std::mem::swap(a, b);', '}'];
      const AS = ['pub assume_specification<T>[ std::mem::swap::<T> ](a: &mut T, b: &mut T)', '    ensures', '        *final(a) == *old(b),', '        *final(b) == *old(a);'];
      const tags = ['Vec::push', 'Vec::len', 'u64::checked_add', '…'];
      let tx = 486;
      return hd('A label on someone else’s function') +
        rs(40, 112, WR, { gut: ' esss   ', bc: 'tr' }) + lockAt(40, 112, WR, 0) + cap(40, 322, 'a door with a new name: callers must say wrapper_swap', { s: 14 }) +
        land(470, 112, 490, 200, '')+t(486, 136, 'the standard library: grey land', { s: 13, c: 'd' }) + box(530, 150, 230, 44, 'd', { l: 'std::mem::swap', lm: 1, ls: 16, fo: 0.2 }) +
        arr(270, LY(112, 6), 526, 180, 'tr', { dash: 1, sw: 2 }) +
        frag(1, rs(40, 334, AS, { bc: 'tr' }) + lockAt(40, 334, AS, 0) + pill(764, 159, 'ensures …', 'tr', { s: 13, m: 1, h: 26, fo: 0.5 }) + t(764, 202, 'the same contract,', { s: 13, c: 'tr' }) + t(764, 220, 'on swap itself', { s: 13, c: 'tr' })) +
        frag(2, tty(40, 446, 920, TH(3), [er('error: duplicate specification for `core::mem::swap`'), '   ::: …/vstd/std_specs/core.rs:177:1',
          '177 | pub assume_specification<T>[ core::mem::swap::<T> ](a: &mut T, b: &mut T)'])) +
        frag(3, tags.map(s => { const p = pill(tx, 232, s, 'tr', { s: 13, m: 1, h: 26, fo: 0.3 }); tx += pill.width(s, 13, 1) + 8; return p; }).join('') +
          t(486, 280, 'vstd ships hundreds of these, every one orange', { s: 14, c: 'tr', w: 600 }));
    } });

  add({ s: 3, ti: 'When there’s no label', b: '8.4',
    tech: 'Top: main calls 3u64.abs_diff(5). Step 1: terminal with the real "…abs_diff is not supported" error; its help: line (the assume_specification template) in gold. Step 2: crossfade: the filled-in assume_specification (orange, padlock) with the if-version ensures, and main asserting d == 2; green terminal 1 verified, 0 errors. Step 3: caption band.',
    mo: ['abs_diff: vstd has no label for it.', 'Not supported, with a template to fill in.', 'Fill it in: assert(d == 2) verifies.', 'The ensures is yours, and never checked.'],
    vo: "What if there's no label? Call abs diff on a u64. vstd has no spec for it. {s1} Verus says it's not supported, and tells you exactly what to add: an assume specification, with the signature filled in and the contract left empty. {s2} So fill it in: a minus b if a is at least b, and b minus a otherwise. Now asserting that d is two verifies. {s3} What goes into the ensures is up to you, and Verus will never check it.",
    why: 'Writing your own assume_specification, from the help line.',
    svg: () => {
      const AB = ['pub assume_specification[ u64::abs_diff ](a: u64, b: u64) -> (r: u64)', '    ensures', '        r == (if a >= b { a - b } else { b - a });', '', 'fn main() {', '    let d = 3u64.abs_diff(5);', '    assert(d == 2);', '}'];
      return hd('When there’s no label') +
        fragOut(2, rs(40, 112, ['fn main() {', '    let d = 3u64.abs_diff(5);', '}'], { gut: 'eee' })) +
        frag(1, tty(40, 212, 920, TH(5), [er('error: `…abs_diff` is not supported (note: you may be able to add a Verus specification to this'), er('       function with `assume_specification`) …'),
          '  |     let d = 3u64.abs_diff(5);', dm('  = help: the following declaration may resolve this error:'),
          [['          pub assume_specification [core::num::<impl u64>::abs_diff] (_0: u64, _1: u64) -> u64;', 'a']]]), 'next') +
        frag(2, rs(40, 112, AB, { gut: ' ss eepe', bc: 'tr' }) + lockAt(40, 112, AB, 0) + hlb(40, 112, AB, 2, 'a') +
          tty(40, 316, 560, TH(2), ['$ verus abs.rs', ok(1)])) +
        frag(3, box(40, 410, 920, 92, 'tr', { fo: 0.06 }) + t(60, 446, 'Verus tells you exactly which declaration is missing.', { s: 18 }) +
          t(60, 478, 'What goes into the ensures is up to you, and Verus will never check it.', { s: 18, c: 'tr', w: 600 }));
    } });

  add({ s: 3, ti: 'Your turn: a slightly wrong label', b: '8.4',
    tech: 'The wrong label (r == a - b, gold highlight, "forgot: the case a < b") and main calling 3u64.abs_diff(5) then assert(false), at 16 px. Step 1: pause ring and the question. Step 2: green terminal 1 verified, 0 errors and a VERIFIES stamp. ' + PAUSE,
    mo: ['A label written in a hurry: r == a - b.', 'Does assert(false) verify?', 'It does: 1 verified, 0 errors.'],
    vo: "Here's one to try. Someone wrote the abs diff label in a hurry: r equals a minus b. That's right when a is at least b. It forgot the other case. Then main calls three abs diff five, and asserts false. {s1} Does assert false verify? <gap 4> {s2} It does. One verified, zero errors. Verus proved false.",
    why: 'Pause beat 1: a wrong trusted spec makes false provable.',
    svg: () => hd('Your turn: a slightly wrong label') +
      rs(40, 112, ABW, { s: 16, gut: ' ss eepe', bc: 'tr' }) + lockAt(40, 112, ABW, 0, 16) + hlb(40, 112, ABW, 2, 'a', 16) +
      t(776, LY(112, 2, 16) - 4, 'forgot:', { s: 15, c: 'a', w: 700 }) + t(776, LY(112, 2, 16) + 18, 'the case a < b', { s: 15, c: 'a' }) +
      pause(1, 'The spec forgot the case a < b. Does assert(false) verify?', 500, 386) +
      frag(2, tty(100, 430, 560, TH(2), ['$ verus abs.rs', ok(1)]) + stamp(810, 470, 'VERIFIES', 'g', { s: 24 })) });

  add({ s: 3, ti: 'Why false became provable', b: '8.4',
    tech: 'Top: the int number line (lilac) with the u64 segment from 0 (blue, thick); a = 3, b = 5 marked; a - b = -2 a lilac dot off the segment. Step 1: an orange ring flashes at -2, "r == -2 ?"; two lines of explanation. Step 2: the 06d main card, two green checks (5.abs_diff(3) == 2 and 3.abs_diff(5) == 1000), terminal 1 verified. Step 3: second terminal: ./abs prints 3.abs_diff(5) = 2. Step 4: orange caption band.',
    mo: ['a - b with 3 and 5: -2, on the int line.', 'r is a u64; no u64 is -2. Anything follows.', 'The tests you’d write pass; so does e == 1000.', 'Run: it prints 2.', 'A wrong trusted spec makes wrong things provable.'],
    vo: "Why? Put the numbers on a line. In a spec, a minus b is mathematics: three minus five is minus two. {s1} So the label says r is minus two. But r is a u64, and no u64 is minus two. Verus has been told something impossible, and from an impossible fact, anything follows. False included. {s2} And it hides. Five abs diff three is two, verified, just as you'd test it. Three abs diff five equals a thousand? Also verified. {s3} Run it, and it prints two. {s4} A wrong trusted spec doesn't fail loudly. It makes wrong things provable.",
    why: 'The reason behind pause beat 1, and how quietly a wrong spec misleads.',
    svg: () => {
      const X = v => 500 + v * 70;
      const M = ['fn main() {', '    let d = 5u64.abs_diff(3);', '    assert(d == 2);', '    let e = 3u64.abs_diff(5);', '    assert(e == 1000);', '}'];
      return hd('Why false became provable') +
        line(X(-5), 170, X(6) + 20, 170, 'sp', { sw: 2 }) + t(X(-5), 150, 'int', { s: 14, c: 'sp', m: 1 }) +
        line(X(0), 170, X(6) + 20, 170, 'ex', { sw: 8 }) + t(X(0) + 10, 204, 'u64: 0 and up', { s: 14, c: 'ex', m: 1 }) +
        [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map(v => line(X(v), 162, X(v), 178, 'd', { sw: 1.5 })).join('') +
        [-2, 0, 3, 5].map(v => t(X(v), 226, String(v), { a: 'middle', s: 13, c: 'd', m: 1 })).join('') +
        `<circle cx="${X(3)}" cy="170" r="6" fill="${col('ex')}"/><circle cx="${X(5)}" cy="170" r="6" fill="${col('ex')}"/>` +
        t(X(3), 150, 'a', { a: 'middle', s: 15, m: 1 }) + t(X(5), 150, 'b', { a: 'middle', s: 15, m: 1 }) +
        `<circle cx="${X(-2)}" cy="170" r="7" fill="${col('sp')}"/>` + t(X(-2), 146, 'a - b = -2', { a: 'middle', s: 15, c: 'sp', m: 1 }) +
        frag(1, `<circle cx="${X(-2)}" cy="170" r="17" fill="none" stroke="${col('tr')}" stroke-width="3"/>` + t(X(-2) - 150, 204, 'r == -2 ?', { s: 15, c: 'tr', m: 1, w: 700 }) +
          t(60, 262, 'The label says r == -2. But r is a u64, and no u64 is -2.', { s: 17 }) +
          t(60, 288, 'An impossible fact: from it, anything follows, false included.', { s: 17, c: 'tr' })) +
        frag(2, rs(40, 314, M, { gut: 'eepepe' }) + check(334, LY(314, 2) + 8) + check(334, LY(314, 4) + 8) +
          tty(380, 314, 580, TH(2), ['$ verus abs.rs', ok(1)])) +
        frag(3, tty(380, 402, 580, TH(2), ['$ verus abs.rs --compile && ./abs', [['3.abs_diff(5) = 2', 'a']]])) +
        frag(4, box(40, 484, 920, 58, 'tr', { fo: 0.08 }) + t(500, 520, 'A wrong trusted spec doesn’t fail loudly. It makes wrong things provable.', { a: 'middle', s: 20, c: 'tr', w: 700 }));
    } });

  /* ============ S4 · Types and traits from outside ============ */
  add({ s: 4, ti: 'A visitor badge for a type', b: '8.5',
    tech: 'Grey land (left): pub struct Point outside verus!. Green wall; get_x in the garden (ensures r == p.x). Step 1: red "cannot use type … ignored" with the help: declaration in gold. Step 2: crossfade: the two-line external_type_specification badge (orange border, padlock), an orange ExPoint tag clipped onto Point; green 2 verified. Step 3: external_body added to the badge: Point’s fields frost over; red "disallowed: field expression for an opaque datatype" with its two labels. Caption about destructors.',
    mo: ['Point lives outside verus!.', 'get_x can’t use it: help line with the fix.', 'external_type_specification: green.', 'external_body on it: fields hidden, p.x refused.'],
    vo: "Types cross the wall too. Point is an ordinary struct, declared outside the verus macro, and get x reads its x field. {s1} Verus refuses: it can't use Point, because it's declared outside. {s2} Two lines: an external type specification. The name, Ex Point, is arbitrary and never used again. It makes Verus aware of Point and its fields. Now it verifies. {s3} Add external body to it, and Point becomes opaque: its fields are hidden, and p dot x is an error. And Verus assumes every type's destructor can't panic. With an outside type, that's on you.",
    why: 'external_type_specification, and what opaque means.',
    svg: () => {
      const B2 = ['#[verifier::external_type_specification]', 'pub struct ExPoint(Point);'];
      const B3 = ['#[verifier::external_type_specification]', '#[verifier::external_body]', 'pub struct ExPoint(Point);'];
      return hd('A visitor badge for a type') +
        land(40, 112, 432, 120, 'outside verus!: never read') + rs(52, 128, ['pub struct Point { pub x: u32, pub y: u32 }']) +
        wall(490, 108, 236) + rs(510, 112, ['fn get_x(p: &Point) -> (r: u32)', '    ensures r == p.x,', '{', '    p.x', '}'], { gut: 'eseee' }) +
        frag(1, tty(40, 252, 920, TH(6), [er('error: cannot use type `…Point` which is ignored because it is either declared outside the'), er('       verus! macro or it is marked as `external`'),
          ' 7 | fn get_x(p: &Point) -> (r: u32)', dm('   = help: the following declaration may resolve this error:'), [['           #[verifier::external_type_specification]', 'a']], [['           pub struct ExPoint(crate::Point);', 'a']]]), 'next') +
        frag(2, pill(240, 184, 'ExPoint', 'tr', { s: 13, m: 1, h: 24, fo: 0.5 })) +
        frag(2, rs(40, 252, B2, { bc: 'tr' }) + lockAt(40, 252, B2, 0) +
          tty(440, 252, 520, TH(2), ['$ verus point.rs', ok(2)]), 'next') +
        frag(3, rs(40, 252, B3, { bc: 'tr' }) + lockAt(40, 252, B3, 0) + hlb(40, 252, B3, 1, 'tr') +
          rect(224, 130, 214, 34, 'p', 0.28, { rx: 6 }) + t(438, 184, 'fields hidden', { s: 13, c: 'p', a: 'end' }) +
          tty(40, 350, 920, TH(5), [er('error: disallowed: field expression for an opaque datatype'), ' 9 | pub struct ExPoint(Point);',
            dm('   | -------------------------- Verus treats this datatype as `opaque` because it is marked `external_body`'), '12 |     ensures r == p.x,', '   |                  ^^^ this field expression is disallowed']) +
          t(40, 524, 'Verus assumes no type’s destructor can panic; with an outside type, that’s on you.', { s: 15, c: 'tr' }));
    } });

  add({ s: 4, ti: 'A contract for an outside trait', b: '8.5',
    tech: 'Grey land: pub trait Shape (outside verus!). Garden: at_least_three<S: Shape> calls s.sides() and asserts n >= 3. Step 1: red "…Shape::sides is not supported". Step 2: crossfade: the ExShape card (external_trait_specification, type ExternalTraitSpecificationFor: Shape, sides ensures n >= 3; orange, padlock); green 2 verified. Step 3: in the grey land a fan of impl Shape for … pills, each with an orange "?"; caption.',
    mo: ['Shape is outside; a generic function calls sides.', 'Not supported.', 'external_trait_specification: n >= 3. Green.', 'The promise binds every impl, seen or not.'],
    vo: "Traits are the same story. Shape is an outside trait, and at least three is a generic function that calls sides. {s1} Verus knows nothing about sides, so the call isn't supported. {s2} An external trait specification names the trait it's for, and gives sides a contract: n is at least three. Now the assert verifies. {s3} But look at what that promise covers. It binds every implementation of Shape, including ones Verus will never see. That comes back from the other side of the wall.",
    why: 'external_trait_specification, and the promise it puts on strangers.',
    svg: () => {
      const EX = ['#[verifier::external_trait_specification]', 'pub trait ExShape {', '    type ExternalTraitSpecificationFor: Shape;', '', '    fn sides(&self) -> (n: u32)', '        ensures n >= 3;', '}'];
      const imps = ['impl Shape for Triangle', 'impl Shape for Hexagon', 'impl Shape for …'];
      return hd('A contract for an outside trait') +
        land(40, 112, 432, 300, 'outside verus!: never read') + rs(52, 128, ['pub trait Shape {', '    fn sides(&self) -> u32;', '}']) +
        wall(490, 108, 416) + rs(510, 112, ['fn at_least_three<S: Shape>(s: &S) {', '    let n = s.sides();', '    assert(n >= 3);', '}'], { gut: 'eepe' }) +
        frag(1, tty(40, 300, 920, TH(3), [er('error: `…Shape::sides` is not supported (note: you may be able to add a Verus specification to this'), er('       function with `assume_specification`)'),
          '10 |     let n = s.sides();']), 'next') +
        frag(2, rs(510, 232, EX, { gut: '    es ', bc: 'tr' }) + lockAt(510, 232, EX, 0) + tty(510, 412, 450, TH(2), ['$ verus shape.rs', ok(2)])) +
        frag(3, imps.map((s, i) => pill(60, 230 + i * 44, s, 'd', { s: 14, m: 1, h: 30, fo: 0.25 }) + t(296, 252 + i * 44, '?', { s: 22, c: 'tr', w: 800 })).join('') +
          t(40, 450, 'This promise binds every impl of Shape,', { s: 16, c: 'tr', w: 600 }) + t(40, 474, 'including ones Verus never sees.', { s: 16, c: 'tr', w: 600 }));
    } });

  /* ============ S5 · Calling in: unverified callers ============ */
  add({ s: 5, ti: 'Two ways to keep memory safe', b: '8.6',
    tech: 'Split screen. Left, Rust: v[5] on a 3-element Vec. Step 1: terminal: v[1] = 20, then the real index-out-of-bounds panic. Step 2: right, Verus: get with requires i < v.len(), ensures r == v@[i as int], an unchecked read inside (external_body, padlock); a verified main calls get(&v, 1) and get(&v, 5). Step 3: red "precondition not satisfied", failed precondition on i < v.len(), 0 verified, 1 errors.',
    mo: ['Rust: v[5] on a 3-element vector.', 'It checks at run time, and panics.', 'Verus: get has a contract, and no check.', 'A verified caller can’t get past the contract.'],
    vo: "Now the other direction: unverified code calling verified code. First, memory safety. In Rust, indexing past the end of a vector can't read garbage. {s1} The index checks every time, and panics. A safe API has to survive any caller. {s2} Verus works differently. Here's get, with a contract: i must be less than the length. Inside is an unchecked read, with no run-time check. {s3} A verified caller that asks for index five doesn't get past the contract: precondition not satisfied.",
    why: 'Memory safety in Rust comes from checks; in Verus, from contracts.',
    svg: () => {
      const GET = ['#[verifier::external_body]', 'pub fn get(v: &Vec<u64>, i: usize) -> (r: u64)', '    requires', '        i < v.len(),', '    ensures', '        r == v@[i as int],', '{', '    unsafe { *v.get_unchecked(i) }', '}'];
      const CALL = ['let v: Vec<u64> = vec![10, 20, 30];', 'let a = get(&v, 1);', 'let b = get(&v, 5);'];
      return hd('Two ways to keep memory safe') +
        t(40, 128, 'Rust', { s: 20, w: 800 }) + t(96, 128, 'checks every time', { s: 15, c: 'd' }) +
        rs(40, 144, ['let v: Vec<u64> = vec![10, 20, 30];', 'println!("v[1] = {}", v[1]);', 'println!("v[5] = {}", v[5]);']) +
        frag(1, tty(40, 240, 440, TH(3, 13), ['v[1] = 20', er('thread \'main\' … panicked at main.rs:4:28:'), er('index out of bounds: the len is 3 but the index is 5')], { s: 13 }) +
          t(40, 368, 'A safe API has to survive any caller,', { s: 15 }) + t(40, 390, 'so it checks every time, and panics.', { s: 15, c: 'd' })) +
        line(495, 112, 495, 540, 'k', { sw: 1.5 }) +
        frag(2, t(510, 128, 'Verus', { s: 20, w: 800, c: 'pf' }) + t(578, 128, 'checks every caller', { s: 15, c: 'd' }) +
          rs(510, 144, GET, { gut: ' essss   ', bc: 'tr' }) + lockAt(510, 144, GET, 0) +
          rs(510, 370, CALL, { gut: 'eee', title: 'in a verified main:' })) +
        frag(3, hlb(510, 370, CALL, 2, 'r') + tty(510, 450, 450, TH(3, 13), [er('error: precondition not satisfied'), ' 8 |         i < v.len(),', bad(0, 1)], { s: 13 }));
    } });

  add({ s: 5, ti: 'A caller from outside the wall', b: '8.6',
    tech: 'Left (garden): get (external_body, requires i < v.len()). Right (grey land): main outside verus! calling get(&v, 1) and get(&v, 5). Step 1: terminal 0 verified, 0 errors, the zeros in gold. Step 2: ./get prints 20; three terminal tabs for the second call: default build (the optional UB check aborts, exit 134), debug assertions off (a 14-digit garbage number, exit 0), optimized (exit 133, no message). Step 3: caption in gold.',
    mo: ['main moves outside verus!.', '0 verified, 0 errors: nothing was checked.', 'Three builds, three behaviours: abort, garbage, silence.', 'If part of it isn’t verified, all bets are off.'],
    vo: "Now move main outside the wall, into ordinary Rust that Verus never reads. {s1} Verus says zero verified, zero errors. get is trusted, and main was never read, so nothing was checked. {s2} Run it. The first call prints twenty. The second depends on the build. A default build trips an optional undefined-behaviour check, and aborts. With debug assertions off, it prints a fourteen-digit number from beyond the vector. Optimized, it dies with no message at all. {s3} The contract was never checked, because the caller was never verified. Memory safety comes from verification, on both sides of every call.",
    why: 'Memory safety is conditional on verification.',
    svg: () => {
      const GET = ['#[verifier::external_body]', 'pub fn get(v: &Vec<u64>, i: usize) -> (r: u64)', '    requires i < v.len(),', '    ensures r == v@[i as int],', '{ … }'];
      const MAIN = ['fn main() {', '    let v: Vec<u64> = vec![10, 20, 30];', '    println!("get(&v, 1) = {}", get(&v, 1));', '    println!("get(&v, 5) = {}", get(&v, 5));', '}'];
      const tab = (x, title, rows, note) => t(x, 404, title, { s: 13, c: 'd', w: 600 }) + tty(x, 412, 296, TH(4, 13), rows, { s: 13 }) + (note ? t(x + 14, 500, note, { s: 13, c: 'd' }) : '');
      return hd('A caller from outside the wall') +
        rs(40, 112, GET, { gut: ' ess ', bc: 'tr' }) + lockAt(40, 112, GET, 0) +
        wall(489, 108, 280) + land(500, 112, 460, 168, 'outside verus!: Verus never reads this') + rs(512, 124, MAIN, { s: 14 }) +
        frag(1, tty(40, 290, 560, TH(2), ['$ verus get.rs', [['verification results:: ', 'p'], ['0 verified, 0 errors', 'a']]])) +
        frag(2, tty(620, 290, 340, TH(2), ['$ ./get', 'get(&v, 1) = 20']) +
          tab(40, 'default build', [er('unsafe precondition(s) violated:'), er('slice::get_unchecked requires that'), er('the index is within the slice'), dm('exit 134')]) +
          tab(352, 'debug assertions off', [[['get(&v, 5) = 35871566856192', 'a']], dm('exit 0')]) +
          tab(664, 'optimized, debug assertions off', [dm('exit 133')], 'and no message at all')) +
        frag(3, t(40, 552, 'If it verifies, it’s memory safe. If part of it isn’t verified, all bets are off.', { s: 17, c: 'a', w: 700 }));
    } });

  add({ s: 5, ti: 'Promises a stranger has to keep', b: '8.6',
    tech: 'Garden (left): trait Digit (digit ensures d < 10) and spread<T: Digit>, returning 100 / (10 - d). Step 1: the division lit green, "1 verified, 0 errors", "no division by zero". Step 2: grey land (right): struct Ten, impl Digit for Ten returning 10, main calling spread(&Ten); an orange "?" lights on the impl. Step 3: terminal: panicked at digit.rs:12:5: attempt to divide by zero. Step 4: inset: the same impl inside verus! gets "postcondition not satisfied"; the two debts of an unverified caller.',
    mo: ['A verified trait, and a function that relies on it.', 'Proved: no division by zero.', 'An unverified impl returns 10.', 'Run: attempt to divide by zero.', 'Inside the wall it would fail: what a caller owes.'],
    vo: "And here's that trait promise, coming back. Digit is a verified trait: digit promises a value under ten, and spread divides a hundred by ten minus d. {s1} Verus proves it: ten minus d is never zero. {s2} Out in the grey land, an impl of Digit for Ten returns ten. Verus never sees it. {s3} Run it: attempt to divide by zero, at a line Verus proved safe. {s4} Inside the wall, Verus would have caught it: postcondition not satisfied. So an unverified caller owes you two things: every requires on what it calls, and every ensures on every trait it implements for you.",
    why: 'Trait postconditions are assumptions about strangers.',
    svg: () => {
      const TEN = ['struct Ten;', '', 'impl Digit for Ten {', '    fn digit(&self) -> u64 { 10 }', '}', '', 'fn main() {', '    println!("{}", spread(&Ten));', '}'];
      return hd('Promises a stranger has to keep') +
        rs(40, 112, DIGIT, { gut: ' es  eeee' }) + wall(450, 108, 336) +
        frag(1, hlb(40, 112, DIGIT, 7, 'g') + verdict(52, 350, 'unsat', { l: RES(1, 0) }) + t(40, 378, '100 / (10 - d): no division by zero', { s: 15, c: 'g' })) +
        frag(2, land(470, 112, 490, 226) + rs(482, 122, TEN) + t(790, LY(122, 3) + 8, '?', { s: 26, c: 'tr', w: 800 })) +
        frag(3, tty(620, 350, 340, TH(3), ['$ ./digit', er('panicked at digit.rs:12:5:'), er('attempt to divide by zero')]) + cross(436, LY(112, 7) + 8, 'r', 24)) +
        frag(4, t(40, 410, 'the same impl, inside verus!:', { s: 13, c: 'd' }) +
          tty(40, 418, 560, TH(5, 13), [er('error: postcondition not satisfied'), ' 7 |         ensures d < 10;', '   |                 ^^^^^^ failed this postcondition',
            '18 |     fn digit(&self) -> u64 { 10 }', '   |                              -- at the end of the function body'], { s: 13 }) +
          t(620, 478, 'An unverified caller owes:', { s: 15, w: 700 }) + t(620, 502, '· every requires on what it calls', { s: 14 }) + t(620, 524, '· every ensures on traits it implements', { s: 14 }));
    } });

  /* ============ S6 · Defensive APIs, and Drop ============ */
  add({ s: 6, ti: 'Move the precondition into the promise', b: '8.7',
    tech: 'Left: average with requires count != 0 (verified). Right: a small gate diagram: grey land "unverified caller" → a gate in the green wall, signed "requires count != 0". Step 1: terminal, -V check-api-safety: red "safe API violation: requires clause is nontrivial …"; a red "?" at the gate. Step 2: crossfade: average returns Option<u32>, ensures count != 0 ==> r == Some(total / count), count == 0 ==> r is None; the API check green; the gate sign reads "ensures: any count". Step 3: caption band.',
    mo: ['average: requires count != 0.', '-V check-api-safety: safe API violation.', 'Option, with implications: green, and the check passes.', 'A gate you can’t guard vs a promise you keep.'],
    vo: "Here's average, with a precondition: count must not be zero. It verifies. {s1} An experimental flag, check API safety, asks exactly this question, and reports a safe API violation: safe, unverified code could call average without meeting the precondition. {s2} The fix is to move the precondition into the promise. Return an Option: Some of the average if count isn't zero, None if it is. It verifies, and the API check passes. {s3} A precondition is a gate you can't guard from outside the wall. An implication is a promise you keep, whatever comes in.",
    why: 'Defensive APIs: no preconditions where unverified code can reach.',
    svg: () => {
      const A1 = ['pub fn average(total: u32, count: u32) -> (r: u32)', '    requires', '        count != 0,', '    ensures', '        r == total / count,', '{', '    total / count', '}'];
      const A2 = ['pub fn average(total: u32, count: u32) -> (r: Option<u32>)', '    ensures', '        count != 0 ==> r == Some(total / count),', '        count == 0 ==> r is None,', '{', '    if count == 0 { None } else { Some(total / count) }', '}'];
      return hd('Move the precondition into the promise') +
        fragOut(2, rs(40, 112, A1, { gut: 'esssseee' })) +
        land(604, 120, 112, 170) + t(616, 196, 'unverified\ncaller', { s: 14, c: 'p' }) +
        line(728, 120, 728, 186, 'g', { sw: 6 }) + line(728, 230, 728, 290, 'g', { sw: 6 }) + rect(734, 120, 226, 170, 'g', 0.05, { rx: 10 }) +
        arr(680, 208, 760, 208, 'tr', { sw: 2.5 }) +
        fragOut(2, t(748, 152, 'requires', { s: 14, c: 'pf', m: 1, w: 700 }) + t(748, 174, 'count != 0', { s: 15, c: 'sp', m: 1 })) +
        frag(1, t(778, 216, '?', { s: 26, c: 'r', w: 800 }) +
          tty(40, 316, 920, TH(4), ['$ verus avg.rs -V check-api-safety', er('error: safe API violation: `requires` clause is nontrivial for function `…average`;'),
            er('       unverified, safe client code may be able to call this function without'), er('       satisfying the precondition')]), 'next') +
        frag(2, rs(40, 112, A2, { gut: 'esss eee' }) +
          t(748, 152, 'ensures', { s: 14, c: 'pf', m: 1, w: 700 }) + t(748, 174, 'any count: fine', { s: 15, c: 'g' }) + check(790, 218) +
          tty(40, 316, 920, TH(2), ['$ verus avg.rs -V check-api-safety', ok(1)])) +
        frag(3, box(40, 448, 920, 84, 'g', { fo: 0.06 }) + t(500, 482, 'A precondition is a gate you can’t guard from outside the wall.', { a: 'middle', s: 19 }) +
          t(500, 512, 'An implication is a promise you keep, whatever comes in.', { a: 'middle', s: 19, c: 'g', w: 700 }));
    } });

  add({ s: 6, ti: 'A fast path behind unsafe', b: '8.7',
    tech: 'Card: pub unsafe fn average_unchecked (requires count != 0) and the safe average that checks count == 0 and calls it inside unsafe { … }. Step 1: terminal, -V check-api-safety: 2 verified, 0 errors. Step 2: crossfade to the version without the if: the call line lit red; red "precondition not satisfied", failed precondition count != 0, 1 verified, 1 errors. Step 3: the Digit trait through the same check: red "safe API violation: ensures clause is nontrivial for trait method …Digit::digit"; "Trait promises count too."',
    mo: ['An unsafe inner function keeps the requires.', 'Both verify; the API check passes.', 'Drop the check: precondition not satisfied.', 'Trait promises count too.'],
    vo: "A second move gives you a fast path. Keep the precondition on an inner function, and mark it unsafe. The safe average checks count first, then calls it inside an unsafe block. {s1} Both verify, and the API check passes: the public, safe function has no precondition. {s2} Delete the check, and Verus catches it: precondition not satisfied. Verus checks the unsafe function's promise for every verified caller, and the keyword warns everyone else. {s3} Trait promises count too. On the Digit trait, the check reports that safe code could implement digit without meeting its ensures.",
    why: 'unsafe fn as a checked fast path; the API check covers traits.',
    svg: () => {
      const U = ['pub unsafe fn average_unchecked(total: u32, count: u32) -> (r: u32)', '    requires count != 0,', '    ensures r == total / count,', '{', '    total / count', '}', ''];
      const A = U.concat(['pub fn average(total: u32, count: u32) -> (r: Option<u32>)', '    ensures', '        count != 0 ==> r == Some(total / count),', '        count == 0 ==> r is None,', '{', '    if count == 0 { None } else { Some(unsafe { average_unchecked(total, count) }) }', '}']);
      const N = U.concat(['pub fn average(total: u32, count: u32) -> (r: Option<u32>)', '{', '    Some(unsafe { average_unchecked(total, count) })', '}']);
      return hd('A fast path behind unsafe') +
        fragOut(2, rs(40, 112, A, { gut: 'esseee essseee' }) + hlb(40, 112, A, 12, 'g')) +
        frag(1, tty(40, 428, 920, TH(2), ['$ verus avg.rs -V check-api-safety', ok(2)]), 'next') +
        frag(2, rs(40, 112, N, { gut: 'esseee eeee' }) + hlb(40, 112, N, 9, 'r')) +
        frag(2, tty(40, 368, 920, TH(5), [er('error: precondition not satisfied'), ' 6 |     requires count != 0,', '   |              ---------- failed precondition', '14 |     Some(unsafe { average_unchecked(total, count) })', bad(1, 1)]), 'next') +
        frag(3, tty(40, 368, 920, TH(5), ['$ verus digit.rs -V check-api-safety', er('error: safe API violation: `ensures` clause is nontrivial for trait method `…Digit::digit`;'),
            er('       unverified, safe client code may be able to implement this trait without satisfying'), er('       the postcondition'), ' 7 |         ensures d < 10;']) +
          t(40, 545, 'Trait promises count too.', { s: 16, c: 'a', w: 700 }));
    } });

  add({ s: 6, ti: 'Drop runs everywhere', b: '8.7',
    tech: 'Left: one code card that fills in over the steps (Noisy, a helper log_drop, impl Drop). Right top: a scope sketch: a value leaves scope at the closing brace and drop(n) fires through a trapdoor, with the two labels opens_invariants none and no_unwind. Error terminal (right) changes per step: 1 plain drop: must be marked opens_invariants none; 2: must be marked no_unwind; 3 both clauses plus a call to log_drop: cannot show this call will not unwind, callee may open invariants; 4 helper marked too: 3 verified, 0 errors. Caption about unverified Drop impls.',
    mo: ['Drop runs at any line of any function.', 'A plain drop: needs opens_invariants none.', 'Add it: needs no_unwind too.', 'Both, plus a helper call: the helper might unwind.', 'Mark the helper: green.'],
    vo: "Drop crosses the wall without being called: it runs wherever a value leaves scope. So Verus treats every drop as opening no invariants and never unwinding, and a verified Drop must say both. {s1} A plain drop is rejected: it must be marked opens invariants none. {s2} Add that, and it must be marked no unwind too. {s3} Add both and call a helper, and the helper is the problem: it might unwind, or open invariants. {s4} Mark the helper too, and it verifies. An unverified Drop must keep the same promise, unchecked. So don't fill a generic with a type whose destructor might panic.",
    why: 'Drop’s two obligations, checked for verified impls, assumed for the rest.',
    svg: () => {
      const DR = ['struct Noisy { id: u64 }', '', '+3fn log_drop(id: u64)', '+4    opens_invariants none', '+4    no_unwind', '+3{', '+3}', '', 'impl Drop for Noisy {', '    fn drop(&mut self)', '+2        opens_invariants none', '+3        no_unwind', '    {', '+3        log_drop(self.id);', '    }', '}'];
      const TX = 360, TY = 300, TW = 600;
      return hd('Drop runs everywhere') +
        rs(40, 112, DR, { gut: '  essee  essseee ' }) +
        rs(TX, 112, ['{', '    let n = Noisy { id: 1 };', '    …', '}'], { title: 'any function, any line' }) +
        rect(TX + 300, LY(112, 3) - 12, 96, 24, 'tr', 0.25, { rx: 4, sw: 2, dash: 1 }) + t(TX + 348, LY(112, 3) + 5, 'drop(n)', { a: 'middle', s: 14, m: 1, c: 'tr' }) +
        arr(TX + 50, LY(112, 3), TX + 294, LY(112, 3), 'tr', { sw: 2, dash: 1 }) +
        pill(TX + 300, 236, 'opens_invariants none', 'pf', { s: 13, m: 1, h: 26 }) + pill(TX + 300, 268, 'no_unwind', 'pf', { s: 13, m: 1, h: 26 }) +
        frag(1, tty(TX, TY + 10, TW, TH(2, 13), [er('error: a `Drop` implementation must be marked `opens_invariants none`'), ' 8 |     fn drop(&mut self) {'], { s: 13 }), 'next') +
        frag(2, tty(TX, TY + 10, TW, TH(2, 13), [er('error: a `Drop` implementation must be marked `no_unwind`'), ' 8 |     fn drop(&mut self)'], { s: 13 }), 'next') +
        frag(3, tty(TX, TY + 10, TW, TH(7, 13), [er('error: cannot show this call will not unwind, in function marked'), er('       `no_unwind`'),
          dm(' 7 | fn log_drop(id: u64) {'), dm('   = perhaps you need to mark this function as `no_unwind`?'), er('error: callee may open invariants that caller cannot'), '15 |         log_drop(self.id);', bad(2, 1)], { s: 13 }), 'next') +
        frag(4, tty(TX, TY + 10, TW, TH(1, 13), [ok(3)], { s: 13 }) +
          t(TX, 470, 'An unverified Drop must keep the same promise, and nobody checks it.', { s: 15, c: 'tr' }) +
          t(TX, 494, 'Don’t fill a generic with a type whose destructor might panic.', { s: 15, c: 'tr' }));
    } });

  /* ============ S7 · No-cheating mode ============ */
  add({ s: 7, ti: 'The orange tiles, called to account', b: '8.8',
    tech: 'The trust map large (left), four orange tiles. Step 1: "$ verus … --no-cheating" under it; every tile turns red. Step 2: right column lists what no-cheating rejects, each with a padlock: assume / admit; external_body (axioms too); assume_specification; external_fn_specification; assume_termination; assume_external_impl; externals_available_without_declaration. Step 3: #[verifier::external] in grey, "not on the list". Step 4: caption band.',
    mo: ['The map: four orange tiles.', '--no-cheating: every tile is an error.', 'What it rejects.', 'external isn’t on the list.', 'It makes you say where they live.'],
    vo: "Back to the map. {s1} With no-cheating, every orange tile is an error, unless it's in code marked as trusted. {s2} It rejects assume and admit. External body on any function, axioms included. Assume specification and external fn specification. And three rarer attributes. {s3} Plain external isn't on the list. On its own it assumes nothing: verified code just can't call it. {s4} No-cheating doesn't make assumptions go away. It makes you say where they live.",
    why: 'No-cheating mode as an audit of the orange tiles.',
    mm: false,
    svg: () => {
      const L = [['assume(…)  ·  admit()', ''], ['#[verifier::external_body]', 'axioms too'], ['assume_specification', ''], ['#[verifier::external_fn_specification]', ''],
        ['#[verifier::assume_termination]', ''], ['#[verifier::assume_external_impl]', ''], ['externals_available_without_declaration', '']];
      return hd('The orange tiles, called to account') + g(tmap({ tiles: 4 }), { x: 40, y: 112, k: 1.15 }) +
        frag(1, g(tmap({ tiles: 4, red: true, only: 'tiles' }), { x: 40, y: 112, k: 1.15 }) + t(40, 438, '$ verus … --no-cheating', { s: 17, m: 1, c: 'r', w: 700 })) +
        frag(2, t(540, 132, 'rejected, unless marked trusted:', { s: 16, w: 700 }) +
          L.map(([s, n], i) => trust(552, 162 + i * 30) + t(570, 167 + i * 30, s, { s: 14, m: 1, c: 'tr' }) + (n ? t(820, 167 + i * 30, n, { s: 13, c: 'd' }) : '')).join('')) +
        frag(3, t(540, 386, '#[verifier::external]', { s: 14, m: 1, c: 'd' }) + t(540, 410, 'not on the list: on its own, it assumes nothing', { s: 14, c: 'd' })) +
        frag(4, box(40, 468, 920, 64, 'a', { fo: 0.07 }) + t(500, 507, 'No-cheating doesn’t make assumptions go away. It makes you say where they live.', { a: 'middle', s: 19, w: 600 }));
    } });

  add({ s: 7, ti: 'Your turn: which lines are rejected?', b: '8.8',
    tech: 'Two code cards (21_nocheat_pause.rs): lemma_mul_comm with an assume, an external_body print_u64, an external log_line; double with requires x < 1000, and main with assert(d == 42). Five numbered gold markers in the margins. Step 1: pause ring and the question. Step 2: markers 1 and 2 go red with "rejected"; 3, 4, 5 "untouched"; terminal with the two real errors (wrapped). ' + PAUSE,
    mo: ['Five numbered things; plain run: 3 verified.', 'With --no-cheating, which are rejected?', 'Only 1 and 2.'],
    vo: "Here's one to try. Five numbered things: an assume in a lemma, an external body printer, an external logger, a requires, and an assert. Without the flag, it verifies. {s1} With no-cheating, which of the five are rejected? <gap 4> {s2} Just one and two: the assume, and the external body. Requires and assert are checked, so they're never cheating. And external assumes nothing, until something trusted calls it.",
    why: 'Pause beat 2: what counts as cheating.',
    svg: () => {
      const L = ['proof fn lemma_mul_comm(a: int, b: int)', '    ensures a * b == b * a,', '{', '    assume(a * b == b * a);', '}', '', '#[verifier::external_body]', 'fn print_u64(x: u64) {', '    println!("{}", x);', '}', '', '#[verifier::external]', 'fn log_line(s: &str) {', '    println!("{}", s);', '}'];
      const R = ['fn double(x: u64) -> (r: u64)', '    requires x < 1000,', '    ensures r == 2 * x,', '{', '    x + x', '}', '', 'fn main() {', '    let d = double(21);', '    assert(d == 42);', '    print_u64(d);', '}'];
      const MK = [[1, 58, LY(112, 3)], [2, 58, LY(112, 6)], [3, 58, LY(112, 11)], [4, 504, LY(112, 1)], [5, 504, LY(112, 9)]];
      return hd('Your turn: which lines are rejected?') +
        rs(76, 112, L, { gut: 'ppppp  eee     ' }) + rs(520, 112, R, { gut: 'esseee eepee' }) +
        MK.map(([n, x, y]) => marker(n, x, y)).join('') +
        t(520, 410, 'plain run: 3 verified, 0 errors', { s: 14, c: 'd' }) +
        pause(1, 'Run with --no-cheating. Which numbered lines are rejected?', 500, 544, 21) +
        frag(2, MK.slice(0, 2).map(([n, x, y]) => marker(n, x, y, 'r')).join('') +
          t(444, LY(112, 3) + 5, '✗ rejected', { s: 13, c: 'r', w: 700 }) + t(444, LY(112, 6) + 5, '✗ rejected', { s: 13, c: 'r', w: 700 }) +
          t(444, LY(112, 11) + 5, 'untouched', { s: 13, c: 'd' }) + t(804, LY(112, 1) + 5, 'untouched', { s: 13, c: 'd' }) + t(804, LY(112, 9) + 5, 'untouched', { s: 13, c: 'd' }) +
          rect(516, 392, 444, 26, BG, 1) +
          tty(470, 400, 490, TH(4, 13), [er('error: `assume`/`admit` not allowed with `--no-cheating`'), er('error: `external_body`/`assume_specification`'), er('       not allowed with `--no-cheating`'), dm('error: aborting due to 2 previous errors')], { s: 13 }));
    } });

  add({ s: 7, ti: 'A fenced yard for the trusted code', b: '8.8',
    tech: 'Schematic: the garden (green wall) with an orange dashed yard, #[verus::trusted] mod environment, holding lemma_mul_comm (assume) and print_u64 (external_body), padlocks; double and main outside the yard. Step 1: terminal (right) --no-cheating: 3 verified, 0 errors; two rules. Step 2: read_input in the yard with ensures r < limit(), limit() out in the open garden, a red arrow; the real "trusted code may not reference an untrusted item" error (wrapped). Step 3: limit() moves into the yard; 1 verified. Step 4: a green #[verus::untrusted] patch inside the yard with assume(false): red "assume/admit not allowed". Caption.',
    mo: ['Assumptions move into a trusted module: a yard.', '--no-cheating passes.', 'Trusted code reaches out to limit(): refused.', 'Move limit() in: green.', 'An untrusted patch inside is checked again.'],
    vo: "So where do assumptions go? Into a module marked verus trusted: a fenced yard. {s1} Now no-cheating passes. Code is untrusted by default; a trusted module's contents inherit it. {s2} But the yard has one rule. Here, a trusted read input promises r is under limit, and limit lives out in the open garden. No-cheating says: trusted code may not reference an untrusted item in the same crate. {s3} Move limit into the yard, and it passes. {s4} And a module marked untrusted, inside the yard, is checked again, assume false and all. An auditor reads only the yard, so everything it depends on has to be in it.",
    why: '#[verus::trusted], trusted closure, and #[verus::untrusted].',
    svg: () => {
      const item = (y, name, sub, c = 'tr', lock = true) => box(76, y, 298, 48, c, { fo: 0.1, rx: 8 }) + t(90, y + 21, name, { s: 14, m: 1 }) + t(90, y + 40, sub, { s: 13, m: 1, c }) + (lock ? trust(356, y + 22) : '');
      const gbox = (x, y, name, c) => box(x, y, 176, 40, c, { fo: 0.12, rx: 8, l: name, lm: 1, ls: 14, lc: c });
      const TY = 112, TX = 620;
      return hd('A fenced yard for the trusted code') +
        rect(40, 112, 560, 424, 'g', 0.05, { rx: 16, sw: 5 }) + t(56, 138, 'verus!', { s: 14, c: 'g', m: 1 }) +
        rect(60, 150, 330, 370, 'tr', 0.06, { rx: 10, sw: 2.5, dash: 1 }) + t(72, 174, '#[verus::trusted] mod environment', { s: 13, m: 1, c: 'tr' }) +
        item(188, 'proof fn lemma_mul_comm', 'assume(a * b == b * a)') + item(246, 'fn print_u64', '#[verifier::external_body]') +
        gbox(408, 188, 'fn double', 'ex') + gbox(408, 246, 'fn main', 'ex') + arr(408, 266, 378, 266, 'ex', { sw: 2 }) +
        frag(1, tty(TX, TY, 340, TH(2, 12), ['$ verus … --no-cheating', ok(3)], { s: 12 }) + t(TX, 236, '· code is untrusted by default', { s: 14, c: 'd' }) + t(TX, 258, '· children inherit trusted', { s: 14, c: 'd' }), 'next') +
        frag(2, item(304, 'fn read_input', 'ensures r < limit()') + fragOut(3, gbox(408, 330, 'spec fn limit()', 'sp') + arr(374, 336, 404, 346, 'r', { sw: 2.5 }))) +
        frag(2, tty(TX, TY, 340, TH(5, 13), [er('error: trusted code may not reference'), er('an untrusted item in the same crate;'), er('trusted code must be transitively'), er('closed'), '   |   ensures r < limit(),'], { s: 13 }), 'next') +
        frag(3, gbox(198, 360, 'spec fn limit()', 'sp')) +
        frag(3, tty(TX, TY, 340, TH(2, 12), ['$ verus … --no-cheating', ok(1)], { s: 12 }), 'next') +
        frag(4, box(76, 412, 298, 96, 'g', { fo: 0.1, rx: 8 }) + t(90, 434, '#[verus::untrusted]', { s: 13, m: 1, c: 'g' }) + t(90, 454, 'mod verified_model', { s: 13, m: 1, c: 'g' }) +
          t(90, 484, 'assume(false)', { s: 14, m: 1, c: 'r' }) + cross(220, 486) +
          rect(TX - 4, TY - 4, 348, 170, BG, 1) + tty(TX, TY, 340, TH(3, 13), [er('error: `assume`/`admit` not allowed'), er('with `--no-cheating`'), '22 |   assume(false);'], { s: 13 }) +
          t(TX, 330, 'An auditor reads the yard,', { s: 17, w: 600 }) + t(TX, 354, 'and nothing else.', { s: 17, w: 600 }) +
          t(TX, 390, 'So everything the yard', { s: 17, c: 'tr', w: 600 }) + t(TX, 414, 'depends on has to be', { s: 17, c: 'tr', w: 600 }) + t(TX, 438, 'in the yard.', { s: 17, c: 'tr', w: 600 }));
    } });

  add({ s: 7, ti: 'The command line is trusted too', b: '8.8',
    tech: 'Three terminals. 1: --no-cheating --verify-root --verify-function double: red "--verify-root is not allowed with --no-cheating". Step 1: without --no-cheating, the same flags verify one function: "1 verified, 0 errors (partial verification with --verify-*)" in gold. Step 2: --no-cheating --no-verify: nothing printed; a dashed gold outline where the results line should be, "no results line"; echo $? prints 0. Step 3: caption band.',
    mo: ['Flags that switch checks off are refused.', 'Without the flag: partial verification, and it says so.', '--no-verify: no output at all.', 'No results line, no proof.'],
    vo: "The command you ran is trusted too. Flags that switch checks off during development are refused under no-cheating: verify root is not allowed. {s1} Without no-cheating, the same flags verify just one function, and the results line says so: partial verification. {s2} But not every flag is refused. With no verify, the run exits cleanly and prints nothing at all. {s3} So the one line to look for is verification results. No line, no proof.",
    why: 'The results line as the check on the trusted invocation.',
    svg: () => hd('The command line is trusted too') +
      tty(40, 112, 920, TH(2), ['$ verus env.rs --no-cheating --verify-root --verify-function double', er('error: `--verify-root` is not allowed with `--no-cheating`')]) +
      frag(1, tty(40, 210, 920, TH(2), ['$ verus env.rs --verify-root --verify-function double', [[RES(1, 0) + ' (partial verification with `--verify-*`)', 'a']]])) +
      frag(2, tty(40, 308, 920, TH(5), ['$ verus env.rs --no-cheating --no-verify', '', '', '$ echo $?', '0']) +
        rect(52, 360, 420, 36, 'a', 0.06, { rx: 5, sw: 2, dash: 1 }) + t(66, 383, 'no results line', { s: 14, c: 'a', w: 700 })) +
      frag(3, box(40, 464, 920, 70, 'a', { fo: 0.07 }) + t(500, 506, 'The one line to look for: verification results. No line, no proof.', { a: 'middle', s: 21, w: 700 })) });

  /* ============ S8 · What "verified" promises ============ */
  add({ s: 8, ti: 'Three promises, and the small print', b: '8.9',
    tech: 'Top: three green pills, memory safe · no panics · meets its spec, "for code that has opted in and verifies". Step 1: find with a one-line ensures about Some and a body that is just None; right: green 2 verified, "never finds anything". Step 2: the None line appears; red postcondition not satisfied. Step 3: the card becomes the real loop with its invariant; green 3 verified. Caption on the right.',
    mo: ['Three promises.', 'A weak spec: a body of None verifies.', 'Say what None means: red.', 'The real loop: green.'],
    vo: "So what does verified promise? For code that opted in and verifies, three things. Memory safe, no panics, and it meets its specification. {s1} The last is only as strong as the spec. find promises that if it returns Some of i, then v at i is x. The body just returns None. Verified. It never finds anything, and it meets its spec. {s2} Add what None should mean: x isn't in v. Now the lazy body fails. {s3} Write the real loop, with an invariant, and it verifies. The third promise is exactly as strong as what you wrote down.",
    why: 'What verification promises, and why the spec bounds it.',
    svg: () => {
      const W = ['fn find(v: &Vec<u64>, x: u64) -> (r: Option<usize>)', '    ensures', '        r matches Some(i) ==> i < v.len() && v@[i as int] == x,', '+2        r is None ==> forall|j: int| 0 <= j < v.len() ==> v@[j] != x,', '{', '    None', '}'];
      const LP = ['fn find(v: &Vec<u64>, x: u64) -> (r: Option<usize>)', '    ensures', '        r matches Some(i) ==> i < v.len() && v@[i as int] == x,', '        r is None ==> forall|j: int| 0 <= j < v.len() ==> v@[j] != x,', '{', '    let mut k: usize = 0;', '    while k < v.len()', '        invariant', '            k <= v.len(),', '            forall|j: int| 0 <= j < k ==> v@[j] != x,', '        decreases v.len() - k,', '    {', '        if v[k] == x { return Some(k); }', '        k = k + 1;', '    }', '    None', '}'];
      let px = 40;
      return hd('Three promises, and the small print') +
        ['memory safe', 'no panics', 'meets its spec'].map(s => { const p = pill(px, 112, s, 'g', { s: 16, h: 34, fo: 0.18 }); px += pill.width(s, 16) + 12; return p; }).join('') +
        t(px + 8, 135, 'for code that has opted in and verifies', { s: 14, c: 'd' }) +
        frag(1, rs(40, 164, W, { gut: 'esssee e'.replace(' ', 'e') }) + verdict(690, 196, 'unsat', { l: RES(2, 0).replace('verification results:: ', '') }) +
          t(690, 224, 'never finds anything,', { s: 14, c: 'd' }) + t(690, 244, 'and meets its spec', { s: 14, c: 'd' })) +
        frag(2, hlb(40, 164, W, 3, 'r') + verdict(690, 290, 'sat', { l: 'postcondition not satisfied' }) + t(690, 316, 'at the end of the function body:', { s: 14, c: 'd' }) + t(690, 336, 'None', { s: 14, c: 'd', m: 1 })) +
        frag(3, rect(36, 160, 630, 390, BG, 1) + rs(40, 164, LP, { gut: 'essseeeppppeeeeee' }) + verdict(690, 388, 'unsat', { l: RES(3, 0).replace('verification results:: ', '') }) +
          t(690, 414, 'the real loop', { s: 14, c: 'd' }) +
          t(690, 470, 'The third promise is exactly', { s: 16, c: 'a', w: 700 }) + t(690, 494, 'as strong as what you', { s: 16, c: 'a', w: 700 }) + t(690, 518, 'wrote down.', { s: 16, c: 'a', w: 700 }));
    } });

  add({ s: 8, ti: 'What isn’t promised', b: '8.9',
    tech: 'Step 1: four grey cards: fast · won’t run out of memory or stack · returns at all · nothing about code Verus never saw. Step 2: the third card lights gold; spin() ensures r == 7 with loop {}, and main asserting it; red "loop must have a decreases clause" with its help: line. Step 3: the attribute #[verifier::exec_allows_no_decreases_clause] appears; green 3 verified. Step 4: --no-cheating: green too; caption.',
    mo: ['Four things verification doesn’t promise.', 'The four cards.', 'Loops must end: loop {} is an error.', 'Switch the check off: ensures r == 7 verifies.', 'No-cheating accepts it: “if it returns”.'],
    vo: "And four things it doesn't promise. {s1} Speed. Running out of memory or stack. Code Verus never saw. And that a function returns at all. {s2} Verus does check that loops and recursion end. A loop with no decreases clause is an error. {s3} But you can switch that check off for a function. Then spin, which loops forever, verifies with the promise that it returns seven, and so does main's assert. {s4} And no-cheating accepts it: switching off termination checks isn't cheating. A verified result says what a function returns, if it returns.",
    why: 'The limits of the promise, with termination as the sharpest one.',
    svg: () => {
      const SP = ['+3#[verifier::exec_allows_no_decreases_clause]', 'fn spin() -> (r: u64)', '    ensures r == 7,', '{', '    loop {}', '}', '', 'fn main() {', '    let r = spin();', '    assert(r == 7);', '}'];
      const C = ['fast', 'won’t run out of\nmemory or stack', 'returns at all', 'nothing about code\nVerus never saw'];
      return hd('What isn’t promised') +
        frag(1, C.map((s, i) => box(40 + i * 235, 112, 215, 84, i === 2 ? 'a' : 'd', { fo: 0.06 }) + cross(64 + i * 235, 160, 'd', 22) +
          t(88 + i * 235, s.includes('\n') ? 148 : 160, s, { s: 16, w: 600 })).join('')) +
        frag(2, rs(40, 220, SP, { gut: ' eseee eepe' })) +
        frag(2, tty(480, 220, 480, TH(6, 13), ['$ verus spin.rs', er('error: loop must have a `decreases` clause'), ' 8 |     loop {}',
          dm('   = help: to disable this check, use'), dm('     `#[verifier::exec_allows_no_decreases_clause]`'), dm('     on the function')], { s: 13 }), 'next') +
        frag(3, rect(476, 216, 488, 150, BG, 1) + tty(480, 220, 480, TH(2), ['$ verus spin.rs', ok(3)])) +
        frag(4, tty(480, 310, 480, TH(2), ['$ verus spin.rs --no-cheating', ok(3)]) +
          t(480, 432, 'A verified result says what a function', { s: 18, c: 'a', w: 700 }) + t(480, 458, 'returns, if it returns.', { s: 18, c: 'a', w: 700 }));
    } });

  add({ s: 8, ti: 'The bedrock', b: '8.9',
    tech: 'The trust map, small, lifted to the top centre (bedrock lit). Below it, a cross-section builds bottom to top: Verus · Z3 · the Rust compiler · cargo (slate); a layer with gold crack lines, proc macros · unstable Rust features; vstd’s standard-library specs, "for the pinned Rust toolchain" (lilac); the orange ring: your assumptions · precautions for unverified callers; the command you ran (top). Step 5 also brings the caption.',
    mo: ['Lift the map: what lies beneath.', 'Verus, Z3, the Rust compiler, cargo.', 'Cracks: proc macros, unstable features.', 'vstd’s specs, for one pinned toolchain.', 'The orange ring: yours.', 'The command you ran, on top.'],
    vo: "All three promises rest on layers underneath. {s1} At the bottom: Verus itself, the Z3 solver, and Rust's compiler and cargo. {s2} Above that, two cracks. Proc macros can change code before Verus sees it. And unstable Rust features, which Verus tries to reject, but may miss. {s3} Then vstd's specifications for the standard library, written for one pinned Rust toolchain. {s4} Then the orange ring: your own assumptions, and what unverified callers owe. {s5} And on top, the command you ran. The orange ring is the part you write: keep it small, and where an auditor can find it.",
    why: 'What every result is contingent on, as layers.',
    mm: false,
    svg: () => {
      const L = (y, c, a, b, f, extra = '') => frag(f, box(120, y, 760, 50, c, { fo: 0.14, rx: 8 }) + t(140, y + 31, a, { s: 17, w: 700, c: c === 'i' ? 'i' : c }) + t(860, y + 31, b, { s: 14, c: 'd', a: 'end' }) + extra);
      const cracks = [540, 640, 740].map(x => path(`M${x} 404 L${x + 10} 416 L${x - 4} 428 L${x + 8} 440 L${x} 452`, 'a', { sw: 2.5 })).join('');
      return hd('The bedrock') + g(tmap({ ...stage(8) }), { x: 410, y: 92, k: 0.45 }) + arr(500, 226, 500, 212, 'd', { sw: 2 }) +
        L(462, 's', 'Verus · Z3 · the Rust compiler · cargo', 'the tools themselves', 1) +
        L(404, 'a', 'proc macros · unstable Rust features', 'cracks', 2, cracks) +
        L(346, 'sp', 'vstd: standard-library specs', 'for the pinned Rust toolchain', 3) +
        L(288, 'tr', 'the orange ring: your assumptions', 'and what unverified callers owe', 4) +
        L(230, 'i', 'the command you ran', 'flags, and the results line', 5,
          t(500, 542, 'The orange ring is the part you write: keep it small, and where an auditor can find it.', { a: 'middle', s: 16, c: 'tr', w: 600 }));
    } });

  /* ============ S9 · A real project: cargo verus ============ */
  add({ s: 9, ti: 'A new project', b: '8.10',
    tech: 'Left: terminal "cargo verus new --bin my_project" → "Created new Verus project at my_project"; a drawn file tree; src/main.rs card (assert(1 == 0 + 1) inside verus!). Right: Cargo.toml card. Step 1: three numbered markers: vstd dependency, [package.metadata.verus] verify = true in gold (the opt-in), the [lints.rust] verus_only entry in grey; legend. Step 2: terminal: cargo verus verify → Checking my_project, 1 verified. Step 3: the assert becomes 0 + 2: assertion failed, 0 verified, 1 errors, could not compile.',
    mo: ['cargo verus new --bin my_project.', 'Cargo.toml: the dependency, the opt-in, the lint.', 'cargo verus verify: a results line per crate.', 'A wrong assert: the familiar error, inside cargo.'],
    vo: "Now a real project. cargo verus new, with a name, creates one that's ready to verify: a Cargo toml, a main dot rs, and a git ignore. {s1} The Cargo toml has three parts that matter. vstd as a dependency. A package metadata verus section with verify equals true: that's the opt-in. And a lint entry for a config flag called verus only. {s2} main holds one assertion. Run cargo verus verify, and each crate that opted in prints its own results line. {s3} Break the assert, and you get the familiar message, inside cargo's output, and the build fails.",
    why: 'Setting up a verified crate with cargo verus.',
    svg: () => {
      const TOML = ['p|[dependencies]', 'p|vstd = { … }', '', 'a|[package.metadata.verus]', 'a|verify = true', '', 'd|[lints.rust]', 'd|unexpected_cfgs = { level = "warn", check-cfg = [', "d|  'cfg(verus_only)',", 'd|] }'];
      const MR = ['use vstd::prelude::*;', '', 'verus! {', '', 'fn main() {', '    assert(1 == 0 + 1);', '}', '', '} // verus!'];
      return hd('A new project') +
        tty(40, 112, 440, TH(2), ['$ cargo verus new --bin my_project', 'Created new Verus project at my_project']) +
        ['my_project/', '├─ Cargo.toml', '├─ src/main.rs', '└─ .gitignore'].map((s, i) => t(52, 222 + i * 22, s, { s: 15, m: 1, c: i ? 'p' : 'i' })).join('') +
        fragOut(3, rs(40, 318, MR, { gut: '    epe  ', title: 'src/main.rs' })) +
        frag(3, rs(40, 318, MR.map(l => l.replace('0 + 1', '0 + 2')), { gut: '    epe  ', title: 'src/main.rs' }) + hlb(40, 318, MR, 5, 'r')) +
        rs(510, 112, TOML, { title: 'Cargo.toml' }) +
        frag(1, marker(1, 494, LY(112, 1)) + marker(2, 494, LY(112, 4)) + marker(3, 494, LY(112, 7), 'd') + hlb(510, 112, TOML, 4, 'a') +
          t(510, 362, '① vstd as a dependency   ② verify = true: the opt-in', { s: 14 }) + t(510, 384, '③ a lint entry for verus_only: more on that in a moment', { s: 14, c: 'd' })) +
        frag(2, tty(510, 402, 450, TH(3, 13), ['$ cargo verus verify', '    Checking my_project v0.1.0', ok(1)], { s: 13 }), 'next') +
        frag(3, rect(506, 398, 458, 160, BG, 1) + tty(510, 402, 450, TH(5, 13), ['    Checking my_project v0.1.0', er('error: assertion failed'), ' 6 |     assert(1 == 0 + 2);', bad(0, 1), er('error: could not compile `my_project` …')], { s: 13 }));
    } });

  add({ s: 9, ti: 'Opting in an existing crate', b: '8.10',
    tech: 'A three-item checklist ticked in turn: add vstd as a dependency (cargo add vstd) · use vstd::prelude::*; in each root module · [package.metadata.verus] verify = true. Step 4: the third box unticks (red); terminal: the real WARNING that no crate opted in, Checking existing, a dashed gold outline where the results line would be, the cfg warnings, Finished. Step 5: grey caption about crates that were already built.',
    mo: ['An existing crate: three steps.', 'Add vstd.', 'Import the prelude.', 'Opt in: verify = true.', 'Skip the opt-in: it just compiles. No results line.', 'Already built? Change a file or clean.'],
    vo: "An existing crate takes three steps. {s1} Add vstd as a dependency. {s2} Import its prelude in each root module. {s3} And opt in, with verify equals true. {s4} Skip the third step. The assert is wrong, but cargo verus warns that nothing opted in, then compiles the crate anyway. No error, and no results line. {s5} One more catch: opt in a crate that was already built, and cargo may reuse the old build, still with no results line. Change a file, or clean it, before you trust the result.",
    why: 'Opting in by hand, and the silent failure when you don’t.',
    svg: () => {
      const row = (i, a, b) => rect(40, 120 + i * 50, 26, 26, 'd', 0.1, { rx: 5, sw: 2, sc: 'd' }) + t(82, 139 + i * 50, a, { s: 17 }) + t(82 + a.length * 8.6 + 14, 139 + i * 50, b, { s: 15, m: 1, c: 'd' });
      const tick = i => check(53, 142 + i * 50, 'g', 24);
      return hd('Opting in an existing crate') +
        row(0, 'add vstd as a dependency', 'cargo add vstd') + row(1, 'import the prelude in each root module', 'use vstd::prelude::*;') + row(2, 'opt in', '[package.metadata.verus] verify = true') +
        frag(1, tick(0)) + frag(2, tick(1)) + fragOut(4, frag(3, tick(2))) +
        frag(4, cross(53, 242, 'r', 24) + t(40, 300, 'src/main.rs: assert(1 == 0 + 2);  no verify = true', { s: 14, m: 1, c: 'd' }) +
          tty(40, 312, 920, TH(7, 13), ['$ cargo verus verify', dm('WARNING: You asked for verification, but cargo did not find any crates that opted into verification.'), '    Checking existing v0.1.0', '', '',
            dm('warning: unexpected `cfg` condition name: `verus_keep_ghost` …'), '    Finished `dev` profile …'], { s: 13 }) +
          rect(52, 400, 400, 30, 'a', 0.06, { rx: 5, sw: 1.5, dash: 1 }) + t(64, 420, 'no results line', { s: 13, c: 'a', w: 700 })) +
        frag(5, t(40, 516, 'Opted in a crate that was already built? Change a file, or run cargo clean, before trusting the result.', { s: 15, c: 'd' }));
    } });

  add({ s: 9, ti: 'Three subcommands', b: '8.10',
    tech: 'A workspace: digits (lib, last_digit ensures d < 10, d == n % 10) → app (bin, asserts last_digit(1234) == 4). Three lanes build: 1 cargo verus verify: both crates green, "1 verified" each; 2 cargo verus focus -p app: digits a dashed grey box "built, not verified", app green; 3 cargo verus build --release: both green, a terminal ./target/release/app prints 4. Caption: plain cargo build works too.',
    mo: ['A workspace: digits, and app that uses it.', 'verify: every opted-in crate, no binary.', 'focus: skip re-verifying dependencies.', 'build: verify, then compile.'],
    vo: "Bigger projects are workspaces. Here, a library crate, digits, with a verified last digit function, and a binary crate, app, that uses it. {s1} cargo verus verify checks every crate that opted in, dependencies included, and builds no binary. {s2} cargo verus focus, for app, still builds digits, but doesn't verify it again. It's fast while you work on one crate; run a full verify before you commit. {s3} And cargo verus build verifies, then compiles, release mode included. The binary prints four. Plain cargo build still just compiles.",
    why: 'verify, focus and build on a two-crate workspace.',
    svg: () => {
      const lane = (f, y, cmd, dg, ap, extra = '') => frag(f, t(40, y + 34, cmd, { s: 16, m: 1 }) +
        box(330, y, 150, 52, dg ? 'g' : 'd', { fo: dg ? 0.12 : 0.05, dash: !dg, l: 'digits', lm: 1, ls: 16, lc: dg ? 'g' : 'd' }) + arr(482, y + 26, 528, y + 26, 'd', { sw: 2 }) +
        box(530, y, 150, 52, 'g', { fo: 0.12, l: 'app', lm: 1, ls: 16, lc: 'g' }) +
        t(405, y + 72, dg ? '1 verified' : 'built, not verified', { a: 'middle', s: 13, c: dg ? 'g' : 'd', m: dg }) + t(605, y + 72, '1 verified', { a: 'middle', s: 13, c: 'g', m: 1 }) + extra);
      return hd('Three subcommands') +
        t(40, 120, 'digits (lib):', { s: 14, c: 'd' }) + t(140, 120, 'pub fn last_digit(n: u64) -> (d: u64)  ensures d < 10, d == n % 10', { s: 14, m: 1, c: 'p' }) +
        t(40, 144, 'app (bin):', { s: 14, c: 'd' }) + t(140, 144, 'assert(last_digit(1234) == 4);', { s: 14, m: 1, c: 'p' }) +
        lane(1, 170, 'cargo verus verify', 1, 1, t(710, 202, 'every opted-in crate; no binary', { s: 14, c: 'd' })) +
        lane(2, 284, 'cargo verus focus -p app', 0, 1, t(710, 306, 'fast while you work on one crate;', { s: 14, c: 'd' }) + t(710, 326, 'full verify before you commit', { s: 14, c: 'd' })) +
        lane(3, 398, 'cargo verus build --release', 1, 1, tty(710, 392, 250, TH(2, 13), ['$ ./target/release/app', '4'], { s: 13 }) +
          t(40, 540, 'Plain cargo build works too: it compiles, without verifying.', { s: 15, c: 'd' }));
    } });

  add({ s: 9, ti: 'Arguments, and no-cheating as a habit', b: '8.10',
    tech: 'Top: cargo verus verify -p my_crate --release -- --rlimit 60 --expand-errors, brackets "cargo arguments" and "Verus arguments". Step 1: the --fwd-verus-args-to table: all (default for verify, build) · roots (default for focus) · deps. Step 2: terminal: -- --no-cheating reaches vstd: red "--is-vstd is not allowed with --no-cheating". Step 3: with --fwd-verus-args-to roots: both crates green. Step 4: #[verus::trusted] removed from app’s io module: red external_body error at app/src/main.rs:9, could not compile app. Caption band.',
    mo: ['Before --: cargo. After --: every Verus run.', 'Who gets the Verus arguments.', '--no-cheating to everything: vstd is refused.', 'Only to the roots: green.', 'Untrusted io module: caught. A habit.'],
    vo: "Arguments come in two groups. Before the double dash, they go to cargo: which crate, release mode. After it, they go to every Verus run: {s1} A flag meant for your crate may not suit your dependencies. The forward-verus-args-to option chooses who gets them: all verified crates, just the roots you asked for, or just their dependencies. {s2} Pass no-cheating to everything, and vstd itself is refused. {s3} Send it only to the roots, and both of your crates pass. {s4} Take verus trusted off app's IO module, and no-cheating finds the external body at once. That's no-cheating as a habit: one flag in the command you run before every commit.",
    why: 'Passing arguments, and making no-cheating part of the build.',
    svg: () => {
      const CW = 10.8, X0 = 40, at = n => X0 + n * CW;
      const brk = (a, b, l, c) => line(at(a), 146, at(a), 154, c, { sw: 2 }) + line(at(a), 154, at(b), 154, c, { sw: 2 }) + line(at(b), 146, at(b), 154, c, { sw: 2 }) + t((at(a) + at(b)) / 2, 176, l, { a: 'middle', s: 14, c, w: 700 });
      const rowT = (y, k, a, b) => t(52, y, k, { s: 15, m: 1, c: 'a', w: 700 }) + t(124, y, a, { s: 15 }) + (b ? t(124, y + 20, b, { s: 13, c: 'd' }) : '');
      return hd('Arguments, and no-cheating as a habit') +
        t(X0, 136, 'cargo verus verify -p my_crate --release -- --rlimit 60 --expand-errors', { s: 18, m: 1 }) +
        brk(19, 40, 'cargo arguments', 'ex') + brk(44, 71, 'Verus arguments', 'pf') +
        frag(1, t(40, 220, '--fwd-verus-args-to', { s: 15, m: 1, c: 'a', w: 700 }) + t(232, 220, 'who gets them:', { s: 14, c: 'd' }) +
          rowT(254, 'all', 'every verified crate', 'default for verify, build') + rowT(306, 'roots', 'the crates you asked for', 'default for focus') + rowT(358, 'deps', 'just their dependencies')) +
        frag(2, tty(400, 198, 560, TH(3, 13), ['$ cargo verus verify -- --no-cheating', '    Checking vstd …', er('error: `--is-vstd` is not allowed with `--no-cheating`')], { s: 13 })) +
        frag(3, tty(400, 306, 560, TH(5, 13), ['$ cargo verus verify --fwd-verus-args-to roots -- --no-cheating', '    Checking digits v0.1.0', ok(1), '    Checking app v0.1.0', ok(1)], { s: 13 }), 'next') +
        frag(4, rect(396, 302, 568, 150, BG, 1) + t(40, 410, 'take #[verus::trusted] off', { s: 14, c: 'tr', m: 1 }) + t(40, 430, 'app’s io module:', { s: 14, c: 'tr' }) +
          tty(400, 306, 560, TH(5, 13), ['$ cargo verus verify --fwd-verus-args-to roots -- --no-cheating', er('error: `external_body`/`assume_specification` not allowed with'), er('       `--no-cheating`'), '  --> app/src/main.rs:9', er('error: could not compile `app` (bin "app") …')], { s: 13 }) +
          box(40, 464, 920, 60, 'a', { fo: 0.07 }) + t(500, 500, 'No-cheating as a habit: one flag in the command you run before every commit.', { a: 'middle', s: 19, w: 600 }));
    } });

  /* ============ S10 · Ghost erasure and verus_only ============ */
  add({ s: 10, ti: 'What erasure leaves behind', b: '8.11',
    tech: 'Card: ghost_mod with a lilac closed spec fn ghost_fn, and test_mod with use crate::ghost_mod::ghost_fn. Step 1: terminal cargo verus verify: 2 verified. Step 2: plain cargo build: the ghost_fn line fades (erased), a red dashed arrow from the use line to nothing; red E0432 unresolved import. Step 3: #[cfg(verus_only)] appears above the use; plain cargo build: Finished. Caption band.',
    mo: ['A use line that imports a spec function.', 'cargo verus verify: green.', 'Plain cargo build: erased, so the import fails.', '#[cfg(verus_only)] on the use: both builds work.'],
    vo: "Ghost code is erased when you compile: spec and proof functions don't exist in the executable. Here, test mod imports a spec function, ghost fn. {s1} cargo verus verify is happy. {s2} But a plain cargo build erases the spec function, and the use line points at nothing: unresolved import. {s3} The fix is that config flag, verus only. It's on while Verus runs, and off in a plain build. Guard the use line with it, and the import disappears along with the ghost code. Now plain cargo build works too.",
    why: 'Ghost erasure in a real build, and verus_only on use lines.',
    svg: () => {
      const GH = ['pub mod ghost_mod {', '    use vstd::prelude::*;', '    pub closed spec fn ghost_fn() -> bool { true }', '}', '', 'pub mod test_mod {', '+3    #[cfg(verus_only)]', '    use crate::ghost_mod::ghost_fn;', '', '    pub fn exec_fn() -> u64 {', '        1', '    }', '}'];
      return hd('What erasure leaves behind') + rs(40, 112, GH, { gut: '  s      eee ' }) +
        frag(1, tty(520, 112, 440, TH(3, 13), ['$ cargo verus verify', '    Checking my_project v0.1.0', ok(2)], { s: 13 })) +
        frag(2, rect(46, LY(112, 2) - 11, 440, 22, BG, 0.88, { rx: 4 }) + t(266, LY(112, 2) + 5, 'erased in a plain build', { s: 14, c: 'sp', a: 'middle', it: 1, w: 700 }) +
          path(`M300 ${LY(112, 7)} C 360 ${LY(112, 7)}, 360 ${LY(112, 2) + 14}, 330 ${LY(112, 2) + 14}`, 'r', { dash: 1, sw: 2 }) + cross(372, LY(112, 5) + 6, 'r', 22) +
          tty(520, 226, 440, TH(4, 13), ['$ cargo build', er('error[E0432]: unresolved import'), er('       `crate::ghost_mod::ghost_fn`'), '   |   no `ghost_fn` in `ghost_mod`'], { s: 13 })) +
        frag(3, hlb(40, 112, GH, 6, 'a') + tty(520, 356, 440, TH(2, 13), ['$ cargo build', [['    Finished `dev` profile …', 'g']]], { s: 13 }) +
          box(40, 452, 920, 64, 'a', { fo: 0.07 }) + t(500, 491, 'verus_only is on while Verus runs, and off in a plain build.', { a: 'middle', s: 20, w: 600 }));
    } });

  add({ s: 10, ti: 'Your turn: what does cargo build print?', b: '8.11',
    tech: 'Card (16 px): f() -> (u: u32) ensures u != 0, with #[cfg(verus_only)] { return 42; } and #[cfg(not(verus_only))] { return 0; }; main asserts u != 0 and prints it. Right: terminal cargo verus build: 2 verified, 0 errors. Step 1: pause ring and the question. Step 2: terminal: cargo build, ./target/debug/my_project prints f() = 0 in red. ' + PAUSE,
    mo: ['Verus proved u != 0.', 'Built with plain cargo build, what does it print?', 'f() = 0.'],
    vo: "Here's one to try. f promises a non-zero result. Under verus only, it returns forty-two. Otherwise, it returns zero. main asserts that u isn't zero, and prints it. Verus verifies it. {s1} Now build it with plain cargo build, and run it. What does it print? <gap 4> {s2} Zero. Verus proved u isn't zero, and the program prints zero.",
    why: 'Pause beat 3: verus_only can split what is verified from what runs.',
    svg: () => {
      const FM = F40.concat(['', 'fn main() {', '    let u = f();', '    assert(u != 0);', '    print_u32(u);', '}']);
      return hd('Your turn: what does cargo build print?') +
        rs(40, 112, FM, { s: 16, gut: 'ese e ee eepee' }) +
        tty(400, 112, 560, TH(2), ['$ cargo verus build', ok(2)]) + t(400, 228, 'my_project/src/main.rs', { s: 13, c: 'd', m: 1 }) +
        pause(1, 'Verus proved u != 0.\nBuilt with plain cargo build, what does this print?', 680, 280, 21) +
        frag(2, tty(400, 360, 560, TH(3), ['$ cargo build', '$ ./target/debug/my_project', er('f() = 0')]) +
          t(400, 500, 'Verus proved u != 0. The program prints 0.', { s: 19, c: 'r', w: 700 }));
    } });

  add({ s: 10, ti: 'Two programs in one function', b: '8.11',
    tech: 'Two copies of f side by side at 16 px: left "what Verus checked · verus_only on" (the not(verus_only) branch dimmed, "returns 42" in green); right "what cargo build compiled · verus_only off" (the verus_only branch dimmed, "returns 0" in red); a gold crack runs between them: the wall through a function. Step 1: two terminals: cargo verus build && run → 2 verified, f() = 42; cargo build && run → f() = 0. Step 2: caption band.',
    mo: ['Two programs: what Verus checked, what cargo built.', 'cargo verus build prints 42; cargo build prints 0.', 'verus_only: use lines and attributes, never code.'],
    vo: "Why? Verus checks with verus only on, so it sees return forty-two, and the proof is right about that program. A plain cargo build switches it off, and compiles return zero. {s1} Built through cargo verus, the binary prints forty-two. Built plainly, it prints zero. For the first time, the wall runs through the middle of a function. {s2} So verus only lets the code Verus checks differ from the code that ships. Use it on use lines and attributes. Never on code.",
    why: 'The one build switch that splits verified from shipped.',
    svg: () => hd('Two programs in one function') +
      t(40, 128, 'what Verus checked', { s: 16, w: 700, c: 'g' }) + t(216, 128, '· verus_only on', { s: 14, c: 'd' }) +
      t(540, 128, 'what cargo build compiled', { s: 16, w: 700, c: 'r' }) + t(768, 128, '· verus_only off', { s: 14, c: 'd' }) +
      rs(40, 144, F40, { s: 16, dim: [5, 6], gut: 'ese e e ' }) + rs(540, 144, F40, { s: 16, dim: [3, 4], gut: 'ese e e ' }) +
      t(346, LY(144, 4, 16) + 6, 'returns 42', { s: 15, c: 'g', w: 700 }) + t(846, LY(144, 6, 16) + 6, 'returns 0', { s: 15, c: 'r', w: 700 }) +
      path('M470 116 L482 150 L462 190 L484 230 L462 270 L482 310 L470 350', 'a', { sw: 4 }) +
      frag(1, tty(40, 380, 420, TH(3, 13), ['$ cargo verus build && ./target/debug/my_project', ok(2), [['f() = 42', 'g']]], { s: 13 }) +
        tty(540, 380, 420, TH(3, 13), ['$ cargo build && ./target/debug/my_project', '', er('f() = 0')], { s: 13 })) +
      frag(2, box(40, 482, 920, 66, 'a', { fo: 0.07 }) + t(500, 509, 'cfg(verus_only) lets the code Verus checks differ from the code that ships.', { a: 'middle', s: 17 }) +
        t(500, 535, 'Use it on use lines and attributes. Never on code.', { a: 'middle', s: 17, c: 'a', w: 700 })) });

  /* ============ S11 · Tools around the edges ============ */
  add({ s: 11, ti: 'Tools around the edges', b: '8.12',
    tech: 'Three tiles. 1: a drawn editor window, code as bars, one ensures line with a red squiggle; "VS Code: verus-analyzer · Emacs: verus-mode". 2: the real integer_ring error (wrapped) in a terminal; "needs Singular 4.3.2, and Verus built with --features singular". 3: a drawn documentation page for last_digit with its ensures under the signature; "Verusdoc: specs in your docs".',
    mo: ['Three tools.', 'Editors: errors where you type.', 'integer_ring needs Singular.', 'Verusdoc: specs in the docs.'],
    vo: "Three tools around the edges, quickly. {s1} Editors: verus-analyzer for VS Code, and verus-mode for Emacs, show Verus errors where you're typing. {s2} The integer ring proof mode needs an extra solver, Singular, version four point three point two, and a Verus built with the singular feature. Without it, you get this error. {s3} And Verusdoc post-processes rustdoc output, so requires and ensures show up in your documentation.",
    why: 'Names the surrounding tools without dated set-up steps.',
    svg: () => {
      const T = (x, f, inner) => frag(f, box(x, 112, 293, 340, 's', { fo: 0.04 }) + inner);
      const sq = (x, y, w) => path(`M${x} ${y}` + Array.from({ length: Math.floor(w / 8) }, (_, i) => ` l4 ${i % 2 ? -4 : 4} l4 ${i % 2 ? 4 : -4}`).join(''), 'r', { sw: 2 });
      return hd('Tools around the edges') +
        T(40, 1, rect(56, 140, 261, 180, '#0d0f13', 1, { rx: 8, sw: 1.5, sc: 's' }) + [0, 1, 2].map(i => `<circle cx="${72 + i * 14}" cy="154" r="4" fill="${col('s')}" opacity=".45"/>`).join('') +
          [[176, 150, 'ex'], [198, 110, 'sp'], [264, 90, 'ex'], [286, 60, 'ex']].map(([y, w, c]) => rect(72, y, w, 10, c, 0.6, { rx: 4 })).join('') +
          t(72, 230, 'ensures', { s: 14, m: 1, c: 'pf' }) + rect(140, 221, 120, 10, 'sp', 0.6, { rx: 4 }) + sq(140, 238, 120) +
          t(56, 360, 'VS Code: verus-analyzer', { s: 16, w: 600 }) + t(56, 386, 'Emacs: verus-mode', { s: 16, w: 600 }) + t(56, 422, 'errors where you’re typing', { s: 14, c: 'd' })) +
        T(353, 2, tty(369, 140, 261, TH(5, 13), [er('error: please cargo build with'), er('`--features singular` to use'), er('`integer_ring` attribute'), ' 5 | proof fn lemma_mod(…)', ''], { s: 13 }) +
          t(369, 330, 'integer_ring needs Singular 4.3.2,', { s: 15 }) + t(369, 352, 'and a Verus built with', { s: 15 }) + t(369, 374, '--features singular', { s: 15, m: 1, c: 'a' })) +
        T(666, 3, rect(682, 140, 262, 180, 'p', 0.07, { rx: 6, sw: 1.5, sc: 'd' }) + t(698, 168, 'Function last_digit', { s: 16, w: 700 }) +
          t(698, 198, 'pub fn last_digit(n: u64)', { s: 13, m: 1 }) + t(698, 216, '    -> (d: u64)', { s: 13, m: 1 }) + t(698, 246, 'ensures', { s: 13, m: 1, c: 'pf' }) +
          t(698, 266, '    d < 10,', { s: 13, m: 1, c: 'sp' }) + t(698, 284, '    d == n % 10,', { s: 13, m: 1, c: 'sp' }) +
          t(682, 360, 'Verusdoc: specs in your docs', { s: 16, w: 600 }) + t(682, 386, 'post-processes rustdoc output', { s: 14, c: 'd' }));
    } });

  /* ============ S12 · Outro ============ */
  add({ s: 12, ti: 'Where the proof stops', b: '8.13',
    tech: 'The completed trust map on the left (tiles in a yard, a gate, a badge, a second crate, a crack, the bedrock). Four recap rows build on the right, each with a colour chip: Inward (orange), Outward (blue), Audit (red), Build (green). Step 5: the tease in two lines, and the end card band: Where the Proof Stops · Verified Rust · video 8 of 9.',
    mo: ['The whole map.', 'Inward.', 'Outward.', 'Audit.', 'Build.', 'The last piece; end card.'],
    vo: "So, where does the proof stop? {s1} Inward: external body and assume specification are contracts Verus checks every call against, and never proves. {s2} Outward: an unverified caller owes every requires and every trait ensures. So public APIs shouldn't have preconditions, and check API safety checks that. {s3} Audit: no-cheating confines every assumption to trusted code, closed under its own references. And look for the results line. {s4} Build: cargo verus verifies the crates that opt in, and verus only is for use lines and attributes. {s5} Every attribute, flag and keyword here has a precise meaning. Knowing exactly what each one promises is the last piece.",
    why: 'The four lessons over the finished map, and a true tease.',
    mm: false,
    svg: () => {
      const R = (f, y, c, k, a, b) => frag(f, rect(470, y - 14, 14, 14, c, 0.85, { rx: 3 }) + t(494, y, k, { s: 17, w: 800, c }) + t(494, y + 24, a, { s: 14 }) + t(494, y + 44, b, { s: 14, c: 'd' }));
      return hd('Where the proof stops') + g(tmap({ ...stage(10), bed: true }), { x: 40, y: 112, k: 1.0 }) +
        R(1, 132, 'tr', 'Inward', 'external_body, assume_specification: checked at every call,', 'never proved. A wrong one makes wrong things provable.') +
        R(2, 214, 'ex', 'Outward', 'an unverified caller owes every requires and trait ensures;', 'public APIs: no preconditions (-V check-api-safety)') +
        R(3, 296, 'r', 'Audit', '--no-cheating: every assumption in closed #[verus::trusted] code;', 'no results line, no proof') +
        R(4, 378, 'g', 'Build', 'cargo verus verifies the crates that opt in;', 'cfg(verus_only): use lines and attributes only') +
        frag(5, t(500, 452, 'Every attribute, flag and keyword here has a precise meaning.', { a: 'middle', s: 17 }) +
          t(500, 478, 'Knowing exactly what each one promises is the last piece.', { a: 'middle', s: 17, c: 'a', w: 700 }) +
          box(40, 494, 920, 50, 'k', { fo: 0.3 }) + t(500, 526, 'Where the Proof Stops  ·  Verified Rust · video 8 of 9', { a: 'middle', s: 18, w: 700 }));
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
