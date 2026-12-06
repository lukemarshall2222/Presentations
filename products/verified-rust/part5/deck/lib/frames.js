/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 5)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, ring, check, cross, rs, tty, trust, mode, contract, col, n1 } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What to carry in', fam: 'in' },
    { id: 'S2', name: 'Borrows in contracts: old and final', fam: 'ex' },
    { id: 'S3', name: 'Returning a mutable borrow', fam: 'sp' },
    { id: 'S4', name: 'Borrowed data, loops, resolution', fam: 'pf' },
    { id: 'S5', name: 'A list from the root down', fam: 'sp' },
    { id: 'S6', name: 'Contracts on traits', fam: 'ex' },
    { id: 'S7', name: 'Spec and proof in traits; View', fam: 'sp' },
    { id: 'S8', name: 'default_ensures', fam: 'pf' },
    { id: 'S9', name: 'Iterators you write yourself', fam: 'a' },
    { id: 'S10', name: 'Functions as values', fam: 'ex' },
    { id: 'S11', name: 'Closures', fam: 'pf' },
    { id: 'S12', name: 'Strings', fam: 'sp' },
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

  /* ---------------- local helpers (not in the kit) ---------------- */
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const hd = (s, sub) => t(40, 50, s, { s: 24, w: 800 }) + (sub ? t(40 + s.length * 13.2 + 18, 50, sub, { s: 16, c: 'd' }) : '');
  const pause = (f, cue, cx = 500, cy = 470) => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }) + t(cx, cy, cue, { a: 'middle', s: 22, c: 'a', w: 700 }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.rx || 0}" fill="${col(c)}" fill-opacity="${fo}"${o.sw ? ` stroke="${col(o.sc || c)}" stroke-width="${o.sw}"` : ''}${o.dash ? ' stroke-dasharray="5 5"' : ''}/>`;
  const path = (d, c, o = {}) => `<path d="${d}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.2}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>`;
  const BG = '#111318';
  // centre y of line i of a code card drawn by rs(x, y, …, { s })
  const LY = (y, i, s = 14) => n1(y + 9 + i * s * 1.5 + s * 0.75);
  // x of character column c in a code card at x
  const CX = (x, c, s = 14) => n1(x + 16 + c * s * 0.6);
  // a highlight bar behind line i of a code card
  const hlb = (x, y, lines, i, c, s = 14) => rs(x, y, lines, { s, only: 'hl', hl: [i], hc: c });
  // a ✓ / ✗ beside line i of a code card at (·, y), with an optional label
  const mk = (x, y, i, ok, l, s = 14) => (ok ? check : cross)(x, LY(y, i, s) + 7, ok ? 'g' : 'r', 20) + (l ? t(x + 16, LY(y, i, s) + 5, l, { s: 14, c: ok ? 'g' : 'r', w: 700 }) : '');
  // the final-value envelope: sealed (flap down) or, with o.open, opened with its value showing
  const env = (x, y, o = {}) => {
    const w = o.w || 40, h = o.h || 28, c = o.c || 'sp', x0 = n1(x - w / 2), y0 = n1(y - h / 2);
    let s = rect(x0, y0, w, h, c, o.open != null ? 0.08 : 0.22, { rx: 3, sw: 2 });
    s += o.open != null
      ? path(`M${x0} ${y0} L${x} ${n1(y0 - h * 0.5)} L${n1(x0 + w)} ${y0}`, c, { sw: 2 }) + t(x, n1(y + 5.5), String(o.open), { a: 'middle', s: o.vs || 15, m: 1, w: 700, c: o.vc || 'i' })
      : path(`M${x0} ${y0} L${x} ${n1(y + 3)} L${n1(x0 + w)} ${y0}`, c, { sw: 2 });
    if (o.l) s += t(x, n1(y + h / 2 + 17), o.l, { a: 'middle', s: o.ls || 13, m: 1, c: o.lc || c });
    return s;
  };
  // a tuple / row of slots
  const slots = (x, y, vals, o = {}) => {
    const w = o.w || 56, h = o.h || 38;
    return vals.map((v, i) => box(x + i * w, y, w, h, (o.cs && o.cs[i]) || o.c || 'ex', { fo: 0.08, rx: 4, sw: 1.8, dash: o.dash && o.dash[i] }) +
      (v == null ? '' : t(x + i * w + w / 2, y + h / 2 + 6, String(v), { a: 'middle', s: o.s || 16, m: 1, w: 700, c: (o.vcs && o.vcs[i]) || o.vc || 'i' }))).join('') +
      (o.l ? t(x - 10, y + h / 2 + 5, o.l, { a: 'end', s: o.ls || 14, m: 1, c: o.lc || 'd' }) : '');
  };
  // a terminal of verifier output; rows coloured by kind; o.title as a 13 px label above it
  const tcol = r => /^error|^warning/.test(r) ? 'r' : /^verification results/.test(r) ? (/ 0 errors/.test(r) ? 'g' : 'r')
    : /\|\s*\^/.test(r) ? 'r' : /\|\s*-{2,}/.test(r) || /= note/.test(r) ? 'a' : /^\s{3,}\S/.test(r) && !/\|/.test(r) ? 'r' : 'p';
  const term = (x, y, w, rows, o = {}) => {
    const fs = o.s || 13, h = n1(rows.length * fs * 1.45 + 38);
    return (o.title ? t(x + 2, y - 8, o.title, { s: 13, c: o.tc || 'd' }) : '') + tty(x, y, w, h, rows.map(r => Array.isArray(r) ? r : [[r, tcol(r)]]), { s: fs });
  };
  const titleBand = () => rect(0, 175, 1000, 215, BG, 0.95) + line(0, 175, 1000, 175, 'sp', { sw: 1.5, op: 0.5 }) + line(0, 390, 1000, 390, 'sp', { sw: 1.5, op: 0.5 }) +
    t(500, 262, 'The Rust You Already Write', { a: 'middle', s: 52, w: 800 }) +
    t(500, 306, 'Verified Rust · video 5 of 9', { a: 'middle', s: 20, c: 'sp', w: 600 }) +
    t(500, 348, 'mutable references · traits · iterators · closures, each with a contract', { a: 'middle', s: 16, c: 'd' });

  /* ---------------- shared code ---------------- */
  const GMF0 = ['fn get_mut_fst<A, B>(pair: &mut (A, B)) -> (ret: &mut A)', '{', '    &mut pair.0', '}', '', 'fn get_mut_fst_test() {', '    let mut p = (10, 20);', '    let r = get_mut_fst(&mut p);', '    *r = 100;', '    assert(p == (100, 20));', '}'];
  const GMF = ['fn get_mut_fst<A, B>(pair: &mut (A, B)) -> (ret: &mut A)', '    ensures', '        *ret == old(pair).0,', '        *final(pair) == (*final(ret), old(pair).1),', '{', '    &mut pair.0', '}'];
  const GMT = ['fn get_mut_fst_test() {', '    let mut p = (10, 20);', '    let r = get_mut_fst(&mut p);', '    *r = 100;', '    assert(p == (100, 20));', '}'];

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Obvious Rust', b: '5.1',
    tech: 'Left: code card (s 15) get_mut_fst with no contract and its test, inside verus!. Right: tuple p = (10, 20) as two blue slots, r an arrow into slot 0. Step 1: slot 0 overwritten with 100 (gold), 10 struck; caption. Step 2: red terminal under the code: assertion failed under p == (100, 20), "2 verified, 1 errors"; right: "no contract to check against". Step 3: a sealed lilac envelope on the r arrow, labelled final(ret); the puzzle in gold.',
    mo: ['Plain Rust: hand out a borrow, write through it.', 'p becomes (100, 20). Any test would pass.', 'Verus: assertion failed. No contract.', 'What could the contract say? final(ret), sealed.'],
    vo: "Here's Rust you could write without thinking twice. get_mut_fst takes a mutable reference to a pair, and hands back a mutable reference to its first slot. {s1} The test writes a hundred through it, so the pair is now a hundred and twenty. The borrow checker is happy, and any test would pass. {s2} But Verus can't prove the assert. It checks a caller against the contract of the function it calls, never its body, and there's no contract. {s3} So what could the contract say? When the hundred is written, get_mut_fst has already returned. Call that unknown value the final value of ret, and draw it as a sealed envelope: it exists, but nobody can open it yet.",
    why: 'The puzzle of the whole first half: a function that returns a mutable borrow must describe a value it never sees.',
    svg: () => hd('Obvious Rust') + rs(40, 92, GMF0, { s: 15, title: 'inside verus! { … }' }) +
      slots(690, 112, [10, 20], { w: 70, h: 44, l: 'p', ls: 18 }) + t(725, 104, '.0', { a: 'middle', s: 13, c: 'd', m: 1 }) + t(795, 104, '.1', { a: 'middle', s: 13, c: 'd', m: 1 }) +
      arr(725, 236, 725, 162, 'ex') + t(725, 256, 'r', { a: 'middle', s: 18, m: 1, w: 700 }) +
      frag(1, rect(692, 114, 66, 40, BG, 1) + box(690, 112, 70, 44, 'a', { fo: 0.15, rx: 4, sw: 1.8 }) + t(725, 141, '100', { a: 'middle', s: 16, m: 1, w: 700, c: 'a' }) +
        t(620, 296, '*r = 100 writes through the borrow.', { s: 16 }) + cap(620, 320, 'The borrow checker is happy.')) +
      frag(2, t(40, 380, 'verus', { s: 13, c: 'd' }) + term(40, 388, 540, ['error: assertion failed', '15 |     assert(p == (100, 20));', '   |            ^^^^^^^^^^^^^^ assertion failed', 'verification results:: 2 verified, 1 errors']) +
        t(620, 372, 'A caller is checked against', { s: 16 }) + t(620, 394, 'the contract, not the body.', { s: 16 }) + t(620, 416, 'There is no contract.', { s: 16, c: 'r', w: 700 })) +
      frag(3, env(725, 200) + t(752, 205, 'final(ret)', { s: 14, m: 1, c: 'sp' }) + t(620, 466, 'get_mut_fst has already returned when', { s: 17, c: 'a', w: 700 }) +
        t(620, 490, '100 is written. What could its', { s: 17, c: 'a', w: 700 }) + t(620, 514, 'contract possibly say?', { s: 17, c: 'a', w: 700 })) });

  add({ s: 0, ti: 'Where the value ends up', b: '5.1',
    tech: 'Code card get_mut_fst (s 15); the two ensures rows appear at steps 1 and 2; the test card below. Right: old(pair) = (10, 20). Step 1: ret arrow into slot 0 showing 10. Step 2: a second tuple final(pair): slot 0 a dashed socket holding the sealed envelope final(ret), slot 1 = old(pair).1, a dashed line from old slot 1. Step 3: green terminal "3 verified, 0 errors" and the caption. Step 4: the title band over everything.',
    mo: ['Give it a contract.', '*ret == old(pair).0: ret starts at 10.', 'final(pair) is wired to final(ret).', 'Verified: it promises where the value ends up.', 'Title: The Rust You Already Write.'],
    vo: "Here's a contract that works. {s1} The first ensures line is easy: ret starts out pointing at the old first slot. {s2} The second line is the new idea. The pair's final value has, in its first slot, the final value of ret, and in its second slot, whatever was there going in. Neither value is known yet. The line only says how they're connected. {s3} And that's enough for Verus to prove the caller's assert. The function can't know the value, but it can promise where it ends up. {s4} This video takes the Rust you already write, mutable references, traits, iterators and closures, and asks of each: what does its contract look like?",
    why: 'Resolves the puzzle with a relation between final values, and names the video.',
    svg: () => hd('Where the value ends up') +
      rs(40, 80, GMF.map((l, i) => (i === 1 || i === 2 ? '+1' : i === 3 ? '+2' : '') + l), { s: 15 }) + rs(40, 274, GMT, { s: 15 }) +
      slots(700, 120, [10, 20], { w: 64, h: 42, l: 'old(pair)', ls: 14 }) +
      frag(1, arr(732, 228, 732, 166, 'ex') + t(732, 246, 'ret', { a: 'middle', s: 15, m: 1, w: 700 }) + rect(702, 122, 60, 38, 'a', 0.2)) +
      frag(2, slots(700, 300, [null, 20], { w: 64, h: 42, l: 'final(pair)', ls: 14, c: 'sp', dash: [1, 0] }) + env(732, 321, { w: 38, h: 26 }) +
        line(796, 164, 796, 298, 'd', { dash: 1 }) + t(732, 364, 'final(ret)', { a: 'middle', s: 13, m: 1, c: 'sp' }) +
        path('M732 254 C 760 270, 760 290, 740 306', 'sp', { sw: 2, dash: 1 })) +
      frag(3, term(40, 446, 536, ['verification results:: 3 verified, 0 errors']) + check(600, 478, 'g', 26) +
        t(620, 420, 'It can’t know the value.', { s: 17, w: 700 }) + t(620, 446, 'It can promise where it ends up.', { s: 17, c: 'g', w: 700 })) +
      frag(4, titleBand()) });

  /* ============ S1 · What to carry in ============ */
  add({ s: 1, ti: 'What to carry in', b: '5.2',
    tech: 'Four tiles build in turn (2 × 2). 1 Contracts: the add_1 contract card, requires above (callers promise), ensures below (it promises). 2 Three modes: spec / proof / exec pills with one line each; "spec and proof are ghost". 3 Views: a blue Vec row 10 20 30 and its lilac shadow row v@ : Seq<u64>. 4 Loops: a dashed teal wall around "loop body"; the invariant pill passes through, an "anything else" arrow stops at the wall with ✗.',
    mo: ['Four things to carry in.', 'Contracts: a card, not the body.', 'Three modes; spec and proof are ghost.', 'Views: specs talk about v@.', 'A loop knows only its invariant.'],
    vo: "Four things to carry in. {s1} Contracts. requires is what callers must promise; ensures is what the function promises back. Callers see this card, never the body. {s2} Three modes. Spec code says what's true, proof code says why, and exec code does the work. Spec and proof are ghost: checked, then erased. {s3} Views. Specs talk about a mathematical view of the data, written with an at sign. A Vec's view is a sequence. {s4} And loops are checked on their own: inside a loop, Verus knows only what the invariant says.",
    why: 'A one-frame refresher, so the video stands alone.',
    svg: () => {
      const T = (x, y, f, title, c) => frag(f, box(x, y, 445, 210, c, { fo: 0.04 }) + t(x + 18, y + 30, title, { s: 18, w: 800, c }));
      return hd('What to carry in') +
        T(40, 78, 1, 'Contracts', 'sp') + frag(1, contract(58, 120, 'fn add_1(x: &mut u8)', ['*x < 255'], ['*final(x) == *old(x) + 1'], { s: 14, w: 290 }) +
          t(360, 178, 'callers promise', { s: 14, c: 'd' }) + t(360, 224, 'it promises', { s: 14, c: 'd' }) + t(58, 276, 'A caller sees the card, never the body.', { s: 15 })) +
        T(515, 78, 2, 'Three modes', 'pf') + frag(2, mode(535, 122, 'spec', { w: 74 }) + t(625, 140, 'what is true', { s: 15 }) + mode(535, 160, 'proof', { w: 74 }) + t(625, 178, 'why it is true', { s: 15 }) +
          mode(535, 198, 'exec', { w: 74 }) + t(625, 216, 'does the work', { s: 15 }) + t(535, 270, 'spec and proof are ghost: checked, then erased', { s: 15, c: 'pf' })) +
        T(40, 304, 3, 'Views', 'sp') + frag(3, slots(175, 345, [10, 20, 30], { w: 60, h: 36, l: 'v: Vec<u64>', ls: 13, lc: 'ex' }) +
          slots(175, 401, [10, 20, 30], { w: 60, h: 36, c: 'sp', dash: [1, 1, 1], vc: 'sp', l: 'v@: Seq<u64>', ls: 13, lc: 'sp' }) +
          t(368, 425, 'the view', { s: 14, c: 'sp' }) + t(58, 494, 'Specs talk about the view, not the structure.', { s: 15 })) +
        T(515, 304, 4, 'Loops are checked on their own', 'pf') + frag(4, box(735, 345, 200, 105, 'pf', { fo: 0.05, dash: 1, rx: 12 }) + t(835, 405, 'loop body', { a: 'middle', s: 15, c: 'pf', w: 700 }) +
          pill(560, 352, 'invariant', 'pf', { m: 1 }) + arr(670, 367, 790, 367, 'pf') + t(540, 427, 'anything else', { s: 14, c: 'd' }) + arr(645, 422, 728, 422, 'd') + cross(718, 410, 'r', 18) +
          t(535, 494, 'A loop knows only what its invariant says.', { s: 15 }));
    } });

  /* ============ S2 · Borrows in contracts ============ */
  const IMM = ['fn immutable_references_example() {', '    let x: u32 = 0;', '    let y: u32 = 0;', '    let immut_ref_x = &x;', '    let immut_ref_y = &y;', '    assert(immut_ref_x == immut_ref_y);', '}'];
  const BAS = ['fn example_basic() {', '    let mut a = 0;', '    let a_ref = &mut a;', '    *a_ref = 5;', '    assert(a == 5);', '}'];
  add({ s: 2, ti: 'Shared borrows are just values', b: '5.3',
    tech: 'Top strip: the borrow rule. Left: code card immutable_references_example (s 15). Right: two boxes x = 0 and y = 0 at different places, arrows from immut_ref_x and immut_ref_y. Step 1: ✓ on the assert; caption. Step 2: lifetimes caption. Step 3: code card example_basic below (s 15) with ✓ on assert(a == 5); caption about one function with no loop.',
    mo: ['Any number of &T, or exactly one &mut T.', 'Two references to different places: equal.', 'Lifetimes: checked by Rust, ignored by the proof.', 'A &mut inside one function: followed without help.'],
    vo: "First, the borrows themselves. At any moment, a value has any number of shared references, or exactly one mutable one, and that discipline makes borrows easy to verify. {s1} Here x and y are different variables, both zero, and the references point to different places. Verus still proves them equal. To Verus, a shared reference is simply the value it points to. {s2} Lifetimes are checked by Rust as usual, and the proof ignores them. {s3} A mutable reference inside one function is just as easy. Write five through a_ref, and a is five. With no loop in the way, Verus follows the borrow without help.",
    why: 'Shared references cost nothing in a proof; a local &mut is tracked for free.',
    svg: () => hd('Shared borrows are just values') +
      t(40, 92, 'At any moment: any number of shared &T, or exactly one &mut T.', { s: 17, c: 'd' }) +
      rs(40, 114, IMM, { s: 15 }) +
      box(560, 130, 90, 50, 'ex', { fo: 0.08, l: 'x: 0', lm: 1, ls: 16 }) + box(780, 130, 90, 50, 'ex', { fo: 0.08, l: 'y: 0', lm: 1, ls: 16 }) +
      arr(605, 250, 605, 186, 'ex') + arr(825, 250, 825, 186, 'ex') + t(605, 270, 'immut_ref_x', { a: 'middle', s: 14, m: 1 }) + t(825, 270, 'immut_ref_y', { a: 'middle', s: 14, m: 1 }) +
      frag(1, mk(445, 114, 5, true, '', 15) + t(520, 312, 'Different places, equal references:', { s: 16 }) + t(520, 334, 'a shared reference is its value.', { s: 16, c: 'g', w: 700 })) +
      frag(2, t(520, 372, 'Lifetimes: checked by Rust, ignored by the proof.', { s: 15, c: 'd' })) +
      frag(3, rs(40, 330, BAS, { s: 15 }) + mk(295, 330, 4, true, '', 15) + t(520, 440, 'Inside one function, with no loop,', { s: 16 }) + t(520, 462, 'Verus follows a &mut without help.', { s: 16, c: 'g', w: 700 })) });

  const ADD = ['fn add_1(x: &mut u8)', '    requires *x < 255', '    ensures *final(x) == *old(x) + 1', '{', '    *x += 1;', '}', '', 'fn caller() {', '    let mut z: u8 = 41;', '    add_1(&mut z);', '    assert(z == 42);', '}'];
  add({ s: 2, ti: 'Two moments', b: '5.3',
    tech: 'Left: add_1 and its caller (s 15). Step 1: a timeline on the right: snapshot *old(x) = 41 at entry (left), sealed envelope *final(x) at the end (right). Step 2: ✓ on assert(z == 42); the envelope opens to 42. Step 3: red terminal: plain *x in ensures, the real error (wrapped over three rows), caret under x. Step 4: the requires row glows teal; caption "only one moment in requires".',
    mo: ['A &mut parameter.', 'Two moments: old going in, final at the end.', 'The caller: z == 42.', 'Plain *x in ensures: choose old or final.', 'In requires, *x is fine.'],
    vo: "Now a mutable reference as a parameter. add_1 adds one to a u8. {s1} A mutable reference has two moments, and the contract names both. Old of x is the value going in; final of x is the value at the end. So: the final value is the old value plus one. {s2} The caller passes forty-one and gets forty-two. {s3} Write plain star x in the ensures clause, and Verus refuses. It would be ambiguous, so you must choose old or final. {s4} In requires there's only one moment, the entry, so plain star x is fine.",
    why: 'old and final: the two moments of a &mut, and why Verus makes you pick.',
    svg: () => hd('Two moments') + rs(40, 80, ADD, { s: 15 }) +
      frag(1, line(500, 170, 920, 170, 'd', { sw: 2 }) + line(520, 160, 520, 180, 'd') + line(900, 160, 900, 180, 'd') +
        box(490, 100, 64, 40, 'ex', { fo: 0.1, l: '41', lm: 1, ls: 17 }) + t(522, 80, '*old(x)', { a: 'middle', s: 14, m: 1, c: 'sp' }) + t(520, 202, 'entry', { a: 'middle', s: 14, c: 'd' }) +
        env(900, 120, { l: '', w: 46, h: 32 }) + t(900, 80, '*final(x)', { a: 'middle', s: 14, m: 1, c: 'sp' }) + t(900, 202, 'end', { a: 'middle', s: 14, c: 'd' }) +
        t(710, 230, '*final(x) == *old(x) + 1', { a: 'middle', s: 16, m: 1, c: 'sp' })) +
      frag(2, mk(420, 80, 10, true, '', 15) + rect(874, 101, 52, 38, BG, 1) + env(900, 120, { open: 42, w: 46, h: 32, vc: 'g' })) +
      frag(3, t(470, 268, 'with ensures *x == *old(x) + 1:', { s: 14, c: 'd' }) +
        term(470, 278, 490, ['error: to dereference a mutable reference parameter', '       in a postcondition, disambiguate by wrapping', '       it in either `old` or `final`', '6 |     ensures *x == *old(x) + 1', '  |              ^'])) +
      frag(4, hlb(40, 80, ADD, 1, 'pf', 15) + t(40, 405, 'In requires there is only one moment, the entry,', { s: 16 }) + t(40, 427, 'so plain *x is fine there.', { s: 16, c: 'pf', w: 700 })) });

  const CA = ['fn check_and_assert(a: &mut u32)', '    requires *old(a) == 0', '{', '    assert(*old(a) == 0);', '    *a = *a + 1;', '    assert(*a == 1);', '    *a = *a + 1;', '    assert(*a == 2);', '    assert(*old(a) == 0);', '}'];
  const DEC = ['fn decrease(b: &mut u32)', '    requires *old(b) == 10,', '    ensures *final(b) == 0,', '{', '    let mut i: u32 = 0;', '    while *b > 0', '        invariant *b == 10 - i,', '        decreases *b,', '    {', '        *b = *b - 1;', '        i = i + 1;', '    }', '}', '', 'fn complex_example() {', '    let mut d: u32 = 10;', '    decrease(&mut d);', '    assert(d == 0);', '}'];
  const FB = ['fn f(a: &mut u32)', '    requires *old(a) == 0', '    ensures *final(a) == 2', '{', '    *a = *a + 1;', '    assert(*final(a) == 2);', '    *a = *a + 1;', '}'];
  add({ s: 2, ti: 'Inside the body', b: '5.3',
    tech: 'Left: check_and_assert (s 14). Step 1: two value columns beside it, *a and *old(a), on each assert row: 0/0, 1/0, 2/0, 2/0. Right: decrease and its caller (s 14). Step 2: the invariant row glows teal. Step 3: ✓ on assert(d == 0); beside the call, the envelope final(b) opens to 0. Step 4: bottom left, f with assert(*final(a) == 2) mid-body, ✗, and the caption.',
    mo: ['*a: the value now. *old(a): the value on entry.', '*a counts 0, 1, 2; *old(a) stays 0.', 'A loop drains *b; its invariant ties *b to i.', 'At the call site, final(b) opens: d == 0.', 'Mid-body, final(a) is still sealed.'],
    vo: "Inside the body, star a is the current value, and old of a stays the entry value. {s1} a goes zero, one, two, and old of a is zero throughout. {s2} Loops work the same way. decrease drains b from ten to zero, with an invariant tying star b to the counter i. {s3} The caller passes d at ten. When the call returns, the borrow is over, the envelope opens, and d is zero. {s4} What you can't do is read final of a in the middle of the body. It's a promise about the end, and mid-body it's still sealed.",
    why: 'How old and final behave inside a body and across a call, including a loop.',
    svg: () => {
      const V = (i, a, o) => t(372, LY(80, i) + 5, String(a), { a: 'middle', s: 15, m: 1, w: 700 }) + t(440, LY(80, i) + 5, String(o), { a: 'middle', s: 15, m: 1, w: 700, c: 'sp' });
      return hd('Inside the body') + rs(40, 80, CA, { s: 14 }) + rs(560, 80, DEC, { s: 14 }) +
        frag(1, t(372, LY(80, 0) + 5, '*a', { a: 'middle', s: 14, m: 1, c: 'd' }) + t(440, LY(80, 0) + 5, '*old(a)', { a: 'middle', s: 14, m: 1, c: 'd' }) +
          V(3, 0, 0) + V(5, 1, 0) + V(7, 2, 0) + V(8, 2, 0)) +
        frag(2, hlb(560, 80, DEC, 6, 'pf')) +
        frag(3, mk(866, 80, 17, true) + env(925, LY(80, 16), { open: 0, l: 'final(b)', vc: 'g' })) +
        frag(4, rs(40, 330, FB, { s: 14 }) + mk(296, 330, 5, false) + t(330, 450, 'final(a) is a promise', { s: 15 }) + t(330, 472, 'about the end. Mid-body', { s: 15 }) + t(330, 494, 'it is still sealed.', { s: 15, c: 'sp', w: 700 }));
    } });

  /* ============ S3 · Returning a mutable borrow ============ */
  add({ s: 3, ti: 'The wiring', b: '5.4',
    tech: 'Top: get_mut_fst with its contract (s 15). Right: old(pair) (10, 20). Step 1: row 1 highlighted; arrow ret into slot 0 = 10; caption. Step 2: row 2 highlighted; final(pair) below with a socket in slot 0 holding the envelope final(ret), slot 1 fed by a dashed line from old slot 1. Step 3: a lilac banner: "a relation between final values, known before either value is".',
    mo: ['The contract, line by line.', 'ret starts as old(pair).0.', 'final(pair).0 is wired to final(ret).', 'A relation, known before either value is.'],
    vo: "Take get_mut_fst slowly, because it carries the one new idea about mutable borrows. {s1} The first ensures line is about the start: star ret is the old first slot, ten. {s2} The second is about the end. The pair's final first slot is plugged straight into ret's final value, whatever that turns out to be. The second slot is unchanged, since nothing can reach it through ret. {s3} So the contract is a relation between final values. It holds when the function returns, even though neither value exists yet.",
    why: 'The one genuinely new idea about &mut: a returned borrow is specified by wiring final values together.',
    svg: () => hd('The wiring') + rs(40, 80, GMF, { s: 15 }) +
      slots(700, 112, [10, 20], { w: 64, h: 42, l: 'old(pair)', ls: 14 }) +
      frag(1, hlb(40, 80, GMF, 2, 'ex', 15) + arr(732, 214, 732, 158, 'ex') + t(732, 232, 'ret', { a: 'middle', s: 15, m: 1, w: 700 }) + rect(702, 114, 60, 38, 'a', 0.2) +
        t(40, 290, '*ret == old(pair).0', { s: 16, m: 1, c: 'sp' }) + t(260, 290, 'ret starts at 10', { s: 16 })) +
      frag(2, hlb(40, 80, GMF, 3, 'sp', 15) + slots(700, 300, [null, 20], { w: 64, h: 42, l: 'final(pair)', ls: 14, c: 'sp', dash: [1, 0] }) + env(732, 321, { w: 38, h: 26 }) +
        line(796, 156, 796, 298, 'd', { dash: 1 }) + t(806, 230, 'unchanged', { s: 13, c: 'd' }) + t(732, 364, 'final(ret)', { a: 'middle', s: 13, m: 1, c: 'sp' }) +
        t(40, 326, '*final(pair) == (*final(ret), old(pair).1)', { s: 16, m: 1, c: 'sp' }) + t(40, 352, 'slot 0 ends as whatever ret ends as; slot 1 is untouched', { s: 16 })) +
      frag(3, box(40, 410, 920, 96, 'sp', { fo: 0.08 }) + t(500, 450, 'A relation between final values, known before either value is.', { a: 'middle', s: 21, w: 700, c: 'sp' }) +
        t(500, 482, 'whatever ret ends up holding is what pair.0 ends up holding', { a: 'middle', s: 16, c: 'd' })) });

  add({ s: 3, ti: 'The caller', b: '5.4',
    tech: 'Top left: the test (s 15). Top right: the contract on the shelf, instantiated: *final(p) == (*final(r), 20). A timeline across the middle with four ticks: call, *r = 100, borrow ends, assert; a bracket from the call to "borrow ends". Step 1: under "call": the sealed envelope final(r). Step 2: under "*r = 100": the envelope opens, 100; a gold wire to final(p) = (100, 20). Step 3: the bracket closes; ✓ p == (100, 20). Step 4: the shelf row is cut (red strike); red terminal: assertion failed, 2 verified, 1 errors; caption.',
    mo: ['The caller, step by step.', 'The call: the contract goes on the shelf.', '*r = 100: final(r) opens; final(p) = (100, 20).', 'The borrow ends: p == (100, 20).', 'Cut the wire: the assert fails.'],
    vo: "Now the caller. {s1} The call hands back r, and the contract goes on the shelf: p's final value is r's final value, paired with twenty. {s2} Then star r becomes a hundred, and nothing writes through r again. So r's final value is a hundred: the envelope opens, and the hundred runs down the wire. {s3} When the borrow ends, p takes its final value, and the assert is proved. {s4} Delete the second ensures line, and the wire is cut. The caller knows what r started as, but nothing about p, and the assert fails.",
    why: 'Shows the relation doing its job at the call site, and what is lost without it.',
    svg: () => {
      const TX = [130, 380, 630, 860];
      return hd('The caller') + rs(40, 80, ['let mut p = (10, 20);', 'let r = get_mut_fst(&mut p);', '*r = 100;', 'assert(p == (100, 20));'], { s: 15 }) +
        line(60, 252, 940, 252, 'd', { sw: 2 }) + TX.map((x, i) => line(x, 244, x, 260, 'd') + t(x, 236, ['call', '*r = 100', 'borrow ends', 'assert'][i], { a: 'middle', s: 14, m: i === 1 ? 1 : 0, c: 'd' })).join('') +
        frag(1, box(370, 82, 460, 92, 'sp', { fo: 0.06 }) + t(386, 106, 'on the shelf, from the contract:', { s: 14, c: 'd' }) + t(386, 134, '*final(p) == (*final(r), 20)', { s: 17, m: 1, c: 'sp' }) +
          t(386, 160, '*r == 10', { s: 15, m: 1, c: 'sp' }) + env(130, 310, { l: 'final(r)' }) + path('M130 268 L130 272 L630 272 L630 268', 'ex', { sw: 2 })) +
        frag(2, env(380, 310, { open: 100, w: 46, l: 'final(r) == 100', vc: 'a' }) + slots(580, 296, [100, 20], { w: 56, h: 36, c: 'sp', vcs: ['a', 'i'] }) + t(636, 352, 'final(p)', { a: 'middle', s: 13, m: 1, c: 'sp' }) +
          path('M404 310 C 480 310, 520 314, 578 314', 'a', { sw: 2.5 })) +
        frag(3, line(630, 262, 630, 282, 'ex', { sw: 3 }) + check(860, 320, 'g', 28) + t(860, 350, 'p == (100, 20)', { a: 'middle', s: 15, m: 1, c: 'g' })) +
        frag(4, line(380, 128, 668, 128, 'r', { sw: 3 }) + cross(690, 136, 'r', 22) +
          term(40, 400, 470, ['error: assertion failed', '17 |     assert(p == (100, 20));', '   |            ^^^^^^^^^^^^^^ assertion failed', 'verification results:: 2 verified, 1 errors'], { title: 'without the second ensures line' }) +
          t(540, 430, 'No wire: the caller knows what r', { s: 16 }) + t(540, 452, 'started as, and nothing about p.', { s: 16 }) + t(540, 478, 'The assert fails.', { s: 16, c: 'r', w: 700 }));
    } });

  const PS = ['fn pair_split<T, U>(pair: &mut (T, U)) -> ((fst, snd): (&mut T, &mut U))', '    ensures', '        *fst == old(pair).0,', '        *snd == old(pair).1,', '        *final(pair) == (*final(fst), *final(snd)),', '{ (&mut pair.0, &mut pair.1) }'];
  const VI = ['fn vec_index_mut<T>(vec: &mut Vec<T>, i: usize) -> (element: &mut T)', '    requires 0 <= i < vec.len(),', '    ensures', '        *element == old(vec)@[i as int],', '        final(vec)@ == old(vec)@.update(i as int, *final(element)),', '{ &mut vec[i] }'];
  const VT = ['let mut v = vec![10, 20];', '*vec_index_mut(&mut v, 1) = 200;', 'assert(v.len() == 2);', 'assert(v[0] == 10);', 'assert(v[1] == 200);'];
  add({ s: 3, ti: 'Same pattern, two more shapes', b: '5.4',
    tech: 'Top: pair_split (s 14). Step 1: right, final(pair) with two sockets, envelopes final(fst) and final(snd). Step 2: both open, 10 and 20; "*fst = 10; *snd = 20;" and ✓ pair == (10, 20). Middle: vec_index_mut (s 14), and its test below. Step 3: right, old(vec)@ = [10, 20] and final(vec)@ = [10, envelope], the envelope at position i = 1; ".update(1, *final(element))". Step 4: it opens to 200; ✓ on the three asserts; caption.',
    mo: ['Two more functions that hand out borrows.', 'pair_split: two envelopes, one per slot.', '*fst = 10; *snd = 20: pair == (10, 20).', 'vec_index_mut: the envelope lands at position i.', 'Write 200: v == [10, 200], length 2.'],
    vo: "Every function that hands out a mutable borrow says the same kind of thing. {s1} pair_split hands out one borrow per slot, and plugs both envelopes into the final pair. {s2} Write ten and twenty through them, and the pair is ten and twenty. {s3} vec_index_mut borrows one element of a Vec. The Vec's final view is the old view, with position i updated to the element's final value. {s4} Write two hundred at position one, and Verus knows the length is two, and the elements are ten and two hundred. Each contract says where the borrow's final value lands.",
    why: 'The same wiring for a pair of borrows and for an element of a Vec.',
    svg: () => hd('Same pattern, two more shapes') + rs(40, 72, PS, { s: 14 }) + rs(40, 240, VI, { s: 14 }) + rs(40, 404, VT, { s: 14 }) +
      frag(1, slots(760, 120, [null, null], { w: 64, h: 42, c: 'sp', dash: [1, 1] }) + t(824, 110, 'final(pair)', { a: 'middle', s: 13, m: 1, c: 'sp' }) + env(792, 141, { w: 36, h: 24 }) + env(856, 141, { w: 36, h: 24 }) +
        t(792, 182, 'fst', { a: 'middle', s: 13, m: 1, c: 'sp' }) + t(856, 182, 'snd', { a: 'middle', s: 13, m: 1, c: 'sp' })) +
      frag(2, rect(763, 123, 122, 36, BG, 1) + env(792, 141, { open: 10, w: 36, h: 24, vc: 'g' }) + env(856, 141, { open: 20, w: 36, h: 24, vc: 'g' }) +
        t(710, 210, '*fst = 10; *snd = 20;', { s: 14, m: 1 }) + check(718, 234, 'g', 18) + t(732, 233, 'pair == (10, 20)', { s: 14, m: 1, c: 'g' })) +
      frag(3, slots(740, 400, [10, 20], { w: 56, h: 36, c: 'sp', vc: 'sp', l: 'old(vec)@', ls: 13 }) + slots(740, 462, [10, null], { w: 56, h: 36, c: 'sp', dash: [0, 1], vc: 'sp', l: 'final(vec)@', ls: 13 }) +
        env(824, 480, { w: 34, h: 24 }) + t(768, 392, '0', { a: 'middle', s: 13, c: 'd', m: 1 }) + t(824, 392, '1', { a: 'middle', s: 13, c: 'd', m: 1 }) +
        t(740, 522, '.update(1, *final(element))', { s: 13, m: 1, c: 'sp' })) +
      frag(4, rect(808, 465, 32, 30, BG, 1) + env(824, 480, { open: 200, w: 42, h: 26, vs: 13, vc: 'g' }) + [2, 3, 4].map(i => mk(330, 404, i, true)).join('') +
        t(380, 470, 'Each contract says where the', { s: 15 }) + t(380, 492, 'borrow’s final value lands.', { s: 15, c: 'sp', w: 700 })) });

  /* ============ S4 · Borrowed data, loops, resolution ============ */
  const BS = ['let mut x = 0;', 'let x_ref = &mut x;', 'assert(x == 0);', '*x_ref = 20;'];
  const AB = ['let mut x = 0;', 'let x_ref = &mut x;', 'assert(after_borrow(x) == 20);', 'assert(after_borrow(x) == *final(x_ref));', '*x_ref = 20;', 'assert(after_borrow(x) == 20);'];
  add({ s: 4, ti: 'Not even a ghost may look', b: '5.5',
    tech: 'Top: four lines (s 15). Step 1: the E0502 terminal beside them, its three labels on lines 6, 8 and 10. Step 2: below, after_borrow card (s 15); right, envelope after_borrow(x), "the value x will have once its borrows end". Step 3: ✗ on the first after_borrow(x) == 20 (before the write), ✓ on the last (after). Step 4: ✓ on after_borrow(x) == *final(x_ref); a second envelope final(x_ref) wired to the first by a gold line; caption.',
    mo: ['Read x while x_ref is live?', 'A borrow error, from Rust’s own checker.', 'after_borrow(x): the value after the borrows end.', 'Before the write: unknown. After: 20.', 'But it can be wired to final(x_ref).'],
    vo: "While a mutable borrow is live, Rust won't let anyone else read the variable, and Verus extends that to proofs. {s1} Assert that x is zero while x_ref is in use, and you get a borrow error from Rust's own checker. Not even a ghost may look. {s2} What you can write is after_borrow of x: the value x will have once its borrows end. Another sealed envelope. {s3} Before the write, you can't prove it's twenty. After the write, you can. {s4} And at any point you can wire it to another envelope: after_borrow of x equals the final value of x_ref.",
    why: 'No reading through a live &mut, even in a proof; after_borrow is how a spec names the value to come.',
    svg: () => hd('Not even a ghost may look') + rs(40, 80, BS, { s: 15 }) +
      frag(1, term(280, 80, 560, ['error[E0502]: cannot borrow `(Verus spec x)` as immutable', '              because it is also borrowed as mutable', ' 6 |     let x_ref = &mut x;', '   |                 ------ mutable borrow occurs here', ' 8 |     assert(x == 0);', '   |            ^ immutable borrow occurs here', '10 |     *x_ref = 20;', '   |     ----------- mutable borrow later used here'])) +
      frag(2, rs(40, 300, AB, { s: 15 }) + env(600, 360, { w: 48, h: 32 }) + t(600, 410, 'after_borrow(x)', { a: 'middle', s: 14, m: 1, c: 'sp' }) +
        t(600, 432, 'the value x will have', { a: 'middle', s: 14, c: 'd' }) + t(600, 450, 'once its borrows end', { a: 'middle', s: 14, c: 'd' })) +
      frag(3, mk(470, 300, 2, false, '', 15) + mk(470, 300, 5, true, '', 15)) +
      frag(4, mk(470, 300, 3, true, '', 15) + env(820, 360, { w: 48, h: 32 }) + t(820, 410, 'final(x_ref)', { a: 'middle', s: 14, m: 1, c: 'sp' }) +
        line(626, 360, 794, 360, 'a', { sw: 2.5 }) + t(710, 350, '==', { a: 'middle', s: 16, m: 1, c: 'a', w: 700 }) +
        t(500, 510, 'You can’t open the envelope early, but you can wire it to another.', { a: 'middle', s: 17, c: 'a', w: 700 })) });

  const LT = ['fn loop_test() -> (r: u64)', '    ensures r == 30,', '{', '    let mut a = 0;', '    let a_ref = &mut a;', '', '    loop', '        decreases 0nat', '    {', '        *a_ref = 30;', '        return a;', '    }', '}'];
  const LN = ['fn loop_test() -> (r: u64)', '    ensures r == 30,', '{', '    let mut a = 0;', '    let a_ref = &mut a;', '    *a_ref = 30;', '    return a;', '}'];
  add({ s: 4, ti: 'Your turn: a loop that runs once', b: '5.5',
    tech: 'Left: loop_test with a loop whose body writes 30 through a_ref and returns a (s 15). Step 1: right, the same function without the loop (s 14), ✓ "verifies"; the pause ring and the gold question. Step 2: red terminal: postcondition not satisfied, failed this postcondition under r == 30, at this exit under return a; ✗ beside return a in the left card. ' + PAUSE,
    mo: ['A loop that runs exactly once.', 'Without the loop it verifies. With it?', 'Fails: postcondition not satisfied.'],
    vo: "Time to predict. This function borrows a, then enters a loop that writes thirty through the borrow and returns a. The body runs exactly once. {s1} Without the loop, it verifies. With the loop, does it? <gap 4> {s2} It doesn't. Postcondition not satisfied, at this exit.",
    why: 'Pause beat 1: loop isolation applies to borrows too.',
    svg: () => hd('Your turn: a loop that runs once') + rs(40, 80, LT, { s: 15 }) +
      frag(1, rs(560, 80, LN, { s: 14, title: 'without the loop' }) + check(845, 200, 'g', 28) + t(862, 198, 'verifies', { s: 15, c: 'g', w: 700 })) +
      pause(1, 'The loop body runs exactly once. Does this version verify?', 500, 500) +
      frag(2, mk(240, 80, 10, false, '', 15) + term(340, 282, 600, ['error: postcondition not satisfied', ' 5 |     ensures r == 30,', '   |             ^^^^^^^ failed this postcondition', '...', '14 |         return a;', '   |         -------- at this exit', 'verification results:: 2 verified, 1 errors'])) });

  const LB = ['loop', '+2    invariant after_borrow(a) == *final(a_ref),', '    decreases 0nat', '{', '    *a_ref = 30;', '    return a;', '}'];
  add({ s: 4, ti: 'Why: the wire stops at the wall', b: '5.5',
    tech: 'Top: a dashed teal wall around the loop body (*a_ref = 30; return a;), "checked on its own". Outside left: envelopes after_borrow(a) and final(a_ref) joined by a gold wire, "known outside: a_ref came from a". Step 1: the wire runs to the wall and stops, ✗; inside, "a_ref: some &mut" and "a = ?". Step 2: the loop card (s 15) below with the invariant row; the wire passes through the wall (teal) into the body. Step 3: green terminal and caption.',
    mo: ['Outside: a_ref came from a.', 'The connection doesn’t pass the wall.', 'Restate it as an invariant.', 'Verified. A loop forgets what you don’t restate.'],
    vo: "Why? A loop is checked on its own, and knows only its invariant. Outside, Verus knows a_ref came from a: whatever a_ref ends up holding, a ends up holding. {s1} But that connection doesn't pass through the loop's wall. Inside, a_ref is just some mutable reference, and writing thirty through it says nothing about a. {s2} So restate it as an invariant: after_borrow of a equals the final value of a_ref. {s3} Now the wire passes through, and it verifies. A loop forgets what you don't restate, even where a borrow came from.",
    why: 'Explains pause beat 1 with the loop-isolation picture, and fixes it.',
    svg: () => hd('Why: the wire stops at the wall') +
      box(470, 86, 310, 196, 'pf', { fo: 0.04, dash: 1, rx: 14 }) + t(625, 110, 'loop body, checked on its own', { a: 'middle', s: 14, c: 'pf' }) +
      t(500, 236, '*a_ref = 30;', { s: 16, m: 1 }) + t(500, 262, 'return a;', { s: 16, m: 1 }) +
      env(100, 170, { l: 'after_borrow(a)' }) + env(300, 170, { l: 'final(a_ref)' }) + line(122, 170, 278, 170, 'a', { sw: 2.5 }) + t(200, 160, '==', { a: 'middle', s: 15, m: 1, c: 'a', w: 700 }) +
      t(60, 250, 'known outside: a_ref came from a', { s: 15, c: 'd' }) +
      frag(1, line(322, 170, 462, 170, 'a', { sw: 2.5, dash: 1 }) + cross(470, 178, 'r', 26) + t(500, 152, 'a_ref: some &mut u64', { s: 15, c: 'd' }) + t(500, 180, 'a == ?', { s: 16, m: 1, c: 'r' })) +
      frag(2, rs(40, 316, LB, { s: 15 }) + hlb(40, 316, LB, 1, 'pf', 15) + path('M322 174 L358 174 L358 214 L790 214', 'pf', { sw: 3 }) + t(560, 206, 'carried in by the invariant', { s: 14, c: 'pf' })) +
      frag(3, term(540, 330, 420, ['verification results:: 3 verified, 0 errors']) + check(560, 420, 'g', 24) +
        t(580, 420, 'A loop forgets what you', { s: 17, w: 700 }) + t(580, 444, 'don’t restate, including where', { s: 17, w: 700 }) + t(580, 468, 'a borrow came from.', { s: 17, w: 700, c: 'pf' })) });

  const HR = ['let mut x = 0;', 'let x_ref = &mut x;', 'assert(has_resolved(x_ref));', '*x_ref = 20;', 'assert(has_resolved(x_ref));', '*x_ref = 30;', 'assert(has_resolved(x_ref));', 'assert(x == 30);'];
  add({ s: 4, ti: 'When is a borrow done?', b: '5.5',
    tech: 'Left: the has_resolved card (s 15). Right top: definition of resolved. A timeline: &mut x, *x_ref = 20, *x_ref = 30, a cursor. Step 1: ✗ on the first two has_resolved asserts, ✗ marks on the timeline before and between the writes. Step 2: ✓ on the third, ✓ on the timeline after the last write, "no write reachable from here". Step 3: bottom left, the rule card has_resolved(r) ==> *r == *final(r) and the envelope final(x_ref) opening to 30. Step 4: right, the three-line chain to x == 30, ✓ on assert(x == 30); caption about pairs and Vecs.',
    mo: ['Resolved: never written through again.', 'Before and between the writes: not resolved.', 'After the last write: resolved.', 'Resolved: the current value is the final value.', 'The chain to x == 30.'],
    vo: "One more name. A mutable reference is resolved at a point after which nothing will ever write through it again. Verus finds those points by checking which writes are still reachable. {s1} Before the first write, has_resolved fails. Between the writes, it still fails. {s2} After the last write, it holds. {s3} And once a reference is resolved, its current value is its final value: the envelope opens. {s4} That's the chain behind x equals thirty: after_borrow of x is x_ref's final value, which is its current value, which is thirty. Usually this all happens without you. For a pair or a Vec, has_resolved means every borrow inside is done.",
    why: 'Names the moment a final value becomes known, and shows the chain Verus builds.',
    svg: () => {
      const TL = 196, TX = [400, 560, 720];
      return hd('When is a borrow done?') + rs(40, 80, HR, { s: 15 }) +
        box(380, 80, 560, 64, 'pf', { fo: 0.06 }) + t(396, 106, 'resolved: nothing will ever write through it again', { s: 16, w: 700 }) + t(396, 130, 'found by checking which writes are still reachable', { s: 14, c: 'd' }) +
        line(380, TL, 920, TL, 'd', { sw: 2 }) + TX.map((x, i) => line(x, TL - 8, x, TL + 8, 'd') + t(x, TL + 26, ['&mut x', '*x_ref = 20', '*x_ref = 30'][i], { a: 'middle', s: 14, m: 1, c: 'd' })).join('') +
        frag(1, mk(335, 80, 2, false, '', 15) + mk(335, 80, 4, false, '', 15) + cross(480, TL - 10, 'r', 22) + cross(640, TL - 10, 'r', 22)) +
        frag(2, mk(335, 80, 6, true, '', 15) + check(830, TL - 10, 'g', 22) + t(830, TL + 26, 'no write ahead', { a: 'middle', s: 14, c: 'g' })) +
        frag(3, box(40, 312, 420, 52, 'pf', { fo: 0.08 }) + t(56, 344, 'has_resolved(r) ==> *r == *final(r)', { s: 16, m: 1, c: 'pf' }) +
          env(400, 410, { open: 30, w: 46, l: 'final(x_ref)', vc: 'g' })) +
        frag(4, mk(335, 80, 7, true, '', 15) + t(520, 300, 'after_borrow(x) == *final(x_ref)', { s: 15, m: 1, c: 'sp' }) + t(830, 300, 'the borrow', { s: 14, c: 'd' }) +
          t(520, 330, '*final(x_ref) == *x_ref', { s: 15, m: 1, c: 'sp' }) + t(830, 330, 'resolved', { s: 14, c: 'd' }) +
          t(520, 360, '*x_ref == 30', { s: 15, m: 1, c: 'sp' }) + t(830, 360, 'the last write', { s: 14, c: 'd' }) +
          line(520, 374, 920, 374, 'd') + t(520, 400, '⇒  x == 30', { s: 17, m: 1, c: 'g', w: 700 }) +
          t(40, 500, 'For a pair, a struct or a Vec, has_resolved means every borrow inside it is done.', { s: 16, c: 'd' }));
    } });

  /* ============ S5 · A list from the root down ============ */
  const LOOPB = ['*cur = List::Cons(0, Box::new(List::Nil));', 'match cur {', '    List::Cons(_, b) => { cur = &mut *b; }', '    _ => { }', '}'];
  add({ s: 5, ti: 'The list grows downward', b: '5.6',
    tech: 'Top: the loop body (s 14) and two lines about cur. Three snapshot columns, built one per step: top row real memory (list → Cons 0 → … → Nil, cur pointing up at the Nil), bottom row what is known about list’s final value: the envelope; Cons(0, envelope); Cons(0, Cons(0, envelope)). Step 3 also the caption.',
    mo: ['cur: a &mut kept on the Nil at the tail.', 'Start: list’s final value is final(cur).', 'One lap: Cons(0, final(cur)).', 'Two laps: one more node set in stone.'],
    vo: "Things get interesting when a loop moves a borrow. build_zero_list builds a list of zeros from the root down. It keeps cur, a mutable reference, on the Nil at the tail. Each lap writes a node through cur, then moves cur down. {s1} At the start, all that's known about list's final value is that it's whatever cur ends up as: one envelope. {s2} After one lap, the first node is fixed: a cons of zero and cur's final value. {s3} After two laps, two nodes are fixed, and the tail is still an envelope. Every lap sets one more node in stone.",
    why: 'The picture behind the invariant: a final value that becomes concrete as the code runs.',
    svg: () => {
      const node = (x, y, s) => box(x, y, s === 'Nil' ? 48 : 72, 34, s === 'Nil' ? 'd' : 'ex', { fo: 0.1, rx: 6, l: s, lm: 1, ls: 14 });
      const col3 = (x0, n, f, head) => {
        let s = t(x0, 236, head, { s: 16, w: 700 }) + t(x0, 290, 'list', { s: 15, m: 1 });
        let x = x0 + 44;
        for (let k = 0; k < n; k++) { s += node(x, 268, 'Cons 0') + arr(x + 72, 285, x + 88, 285, 'd', { h: 8 }); x += 90; }
        s += node(x, 268, 'Nil') + arr(x + 24, 340, x + 24, 308, 'a') + t(x + 24, 358, 'cur', { a: 'middle', s: 14, m: 1, c: 'a' });
        let k = '';
        for (let j = 0; j < n; j++) k += 'Cons(0, ';
        const w = k.length * 9;
        s += t(x0, 430, k, { s: 15, m: 1, c: 'sp' }) + env(x0 + w + 20, 425, { w: 34, h: 24 }) + t(x0 + w + 40, 430, ')'.repeat(n), { s: 15, m: 1, c: 'sp' });
        return frag(f, s);
      };
      return hd('The list grows downward') + rs(40, 72, LOOPB, { s: 14, title: '' }) +
        t(470, 104, 'cur: a &mut List, kept on the Nil at the tail.', { s: 16 }) + t(470, 130, 'Each lap writes through cur,', { s: 16, c: 'd' }) + t(470, 154, 'then moves cur down to the new child.', { s: 16, c: 'd' }) +
        t(40, 396, 'known about list’s final value:', { s: 14, c: 'd' }) +
        col3(40, 0, 1, 'start') + col3(300, 1, 2, 'after one lap') + col3(620, 2, 3, 'after two laps') +
        frag(1, t(40, 462, 'final(cur)', { s: 13, m: 1, c: 'sp' })) +
        frag(3, t(500, 512, 'Every lap sets one more node in stone. The tail is still an envelope.', { a: 'middle', s: 18, c: 'sp', w: 700 }));
    } });

  const BZ = ['fn build_zero_list(len: u64) -> (list: List)', '    ensures list == append_zeros(len as nat, List::Nil),', '{', '    let mut list = List::Nil;', '    let mut cur = &mut list;', '    let mut i = 0;', '    while i < len', '        invariant', '            0 <= i <= len,', '            *cur == List::Nil,', '            after_borrow(list) == append_zeros(i as nat, *final(cur)),', '        decreases len - i', '    { … }', '    return list;', '}'];
  add({ s: 5, ti: 'The invariant, and the exit', b: '5.6',
    tech: 'Left: build_zero_list with its three invariant rows (s 14), the body cut to { … }. Right column: "append_zeros(n, tail): n zeros in front of tail". Step 1: row 3 glows gold; right, i = 2: Cons(0, Cons(0, envelope)), "the bottom row of the picture". Step 2: rows 2 and 1 glow green; right, the envelope opens to Nil; list == append_zeros(len, Nil) ✓. Steps 3 and 4: red terminals under the card: without row 3, without row 2, each postcondition not satisfied / at this exit; caption.',
    mo: ['Three invariant rows.', 'Row 3 is the picture, in code.', 'At the exit: the envelope opens to Nil.', 'Drop row 3: fails.', 'Drop row 2: fails too.'],
    vo: "Here's the loop's invariant. Row one bounds i. Row two says cur points at a Nil. {s1} Row three is that picture, in code: list's final value is i zeros in front of cur's final value. {s2} At the exit, cur's borrow is done, so its envelope opens, and row two says it holds Nil. That's exactly the postcondition. {s3} Drop row three, and the postcondition fails. {s4} Drop row two, and it fails too: the envelope opens to something, but nothing says what. That's mutable borrows in a proof: describe the final value before you know it, and let it become concrete as the code runs.",
    why: 'Both invariant rows carry weight; the exit is where the envelope opens.',
    svg: () => hd('The invariant, and the exit') + rs(40, 72, BZ, { s: 14 }) +
      t(690, 110, 'append_zeros(n, tail)', { s: 14, m: 1, c: 'sp' }) + t(690, 132, 'n zeros in front of tail', { s: 15 }) +
      frag(1, hlb(40, 72, BZ, 10, 'a') + t(690, 186, 'after two laps:', { s: 14, c: 'd' }) + t(690, 214, 'Cons(0, Cons(0, ', { s: 14, m: 1, c: 'sp' }) + env(845, 209, { w: 30, h: 22 }) + t(864, 214, '))', { s: 14, m: 1, c: 'sp' }) +
        t(690, 240, 'the picture, in code', { s: 14, c: 'a' })) +
      frag(2, hlb(40, 72, BZ, 9, 'g') + hlb(40, 72, BZ, 1, 'g') + t(690, 290, 'at the exit, cur is done:', { s: 14, c: 'd' }) + env(720, 326, { open: 'Nil', w: 48, h: 28, vs: 14, vc: 'g' }) +
        t(752, 331, 'by row 2', { s: 14, c: 'd' }) + t(690, 378, 'list ==', { s: 14, m: 1, c: 'g' }) + t(690, 398, 'append_zeros(len, Nil)', { s: 14, m: 1, c: 'g' }) + check(900, 400, 'g', 22)) +
      frag(3, term(40, 436, 440, ['error: postcondition not satisfied', '20 |     ensures list == append_zeros(len as nat, …', '44 |     return list;', '   |     ----------- at this exit'], { title: 'without row 3' })) +
      frag(4, term(500, 436, 460, ['error: postcondition not satisfied', '20 |     ensures list == append_zeros(len as nat, …', '44 |     return list;', '   |     ----------- at this exit'], { title: 'without row 2: opens to something, but what?' })) });

  /* ============ S6 · Contracts on traits ============ */
  const TRC = ['trait Compressor {', '    fn compress(&self, input: u64) -> (output: u64)', '        ensures output <= input;', '}'];
  const HALF = ['impl Compressor for HalfCompressor {', '    fn compress(&self, input: u64) -> (output: u64)', '        ensures output == input / 2,', '    {', '        input / 2', '    }', '}'];
  const DBL = ['impl Compressor for Doubler {', '    fn compress(&self, input: u64) -> (output: u64)', '    {', '        if input < 100 { input * 2 } else { input }', '    }', '}'];
  add({ s: 6, ti: 'One card for every impl', b: '5.7',
    tech: 'Top: trait Compressor (s 15), one ensures row; beside it "every impl keeps it; every generic caller relies on it". Step 1: HalfCompressor (s 14) below, with ✓ inherited output <= input and ✓ its own output == input / 2. Step 2: Doubler (s 14) at the bottom; red terminal beside it; the trait’s own row turns red with "failed this postcondition".',
    mo: ['A trait’s ensures: a contract for every impl.', 'HalfCompressor keeps it and adds a promise.', 'Doubler breaks it: the trait’s row fails.'],
    vo: "Traits are where contracts pay off. A trait function's requires and ensures form a contract that every implementation must keep. Compressor promises the output is never bigger than the input. {s1} HalfCompressor halves. It inherits that promise and adds its own: exactly half. Verus checks both. {s2} Doubler doubles small inputs. It never mentions the trait's ensures clause, but it's bound by it anyway: postcondition not satisfied, pointing at the trait's own line.",
    why: 'A trait contract binds every impl; an impl may add ensures.',
    svg: () => hd('One card for every impl') + rs(40, 75, TRC, { s: 15 }) +
      t(560, 96, 'every impl must keep it;', { s: 16 }) + t(560, 118, 'every generic caller relies on it', { s: 16, c: 'd' }) +
      frag(1, rs(40, 200, HALF, { s: 14 }) + check(540, 262, 'g', 20) + t(558, 260, 'inherited:  output <= input', { s: 15, m: 1 }) +
        check(540, 292, 'g', 20) + t(558, 290, 'its own:    output == input / 2', { s: 15, m: 1 })) +
      frag(2, rs(40, 382, DBL, { s: 14 }) + hlb(40, 75, TRC, 2, 'r', 15) + t(560, 150, '← failed this postcondition', { s: 15, c: 'r', w: 700 }) +
        term(525, 380, 435, ['error: postcondition not satisfied', ' 6 |   ensures output <= input;', '   |           ^^^^^^^^^^^^^^^ failed this …', '14 |   if input < 100 { input * 2 } …', '   |   ------- at the end of the function body', 'verification results:: 1 verified, 1 errors'])) });

  const HREQ = ['impl Compressor for HalfCompressor {', '    fn compress(&self, input: u64) -> (output: u64)', '        requires input > 0,', '        ensures output == input / 2,', '    {', '        input / 2', '    }', '}'];
  add({ s: 6, ti: 'Add promises, never demands', b: '5.7',
    tech: 'Left: HalfCompressor with an added requires input > 0 (s 14). Step 1: that row red; the real error in a terminal below (wrapped), caret under the signature. Step 2: right, a stack: a generic caller (C: Compressor) calling c.compress(0), the trait card it holds (ensures output <= input), and the impl with its unseen requires, red dashed, ✗. Step 3: gold line "may promise more, never ask for more". Step 4: caption on Bounded::clamp.',
    mo: ['An impl adds requires input > 0.', 'Rejected: requires can only be inherited.', 'A generic caller never heard of it.', 'Promise more; never ask for more.', 'Traits can have requires; impls inherit them.'],
    vo: "Can an implementation add a requires clause, say input above zero? {s1} No. Verus says requires can only be inherited from the trait. {s2} Here's why. A generic caller, written against Compressor, holds only the trait's card. It may call compress with zero, and it has never heard of your requirement. {s3} So an implementation may promise more than the trait, but never ask for more. {s4} The trait itself can have a requires clause, which every implementation inherits, like clamp requiring lo to be at most hi.",
    why: 'Why impls may strengthen ensures but never add requires.',
    svg: () => hd('Add promises, never demands') + rs(40, 75, HREQ, { s: 14 }) +
      frag(1, hlb(40, 75, HREQ, 2, 'r') + term(40, 282, 470, ['error: trait method implementation cannot declare', '       `requires` clauses; these can only be inherited', '       from the trait declaration', '12 |     fn compress(&self, input: u64) -> (output: u64)', '   |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^'])) +
      frag(2, box(560, 120, 380, 66, 'ex', { fo: 0.06 }) + t(578, 146, 'a generic caller, C: Compressor', { s: 15, w: 700 }) + t(578, 172, 'c.compress(0)', { s: 15, m: 1 }) +
        arr(750, 188, 750, 214, 'd') + box(560, 216, 380, 52, 'sp', { fo: 0.08 }) + t(578, 239, 'all it holds: the trait’s card', { s: 13, c: 'd' }) + t(578, 259, 'ensures output <= input', { s: 15, m: 1, c: 'sp' }) +
        arr(750, 270, 750, 296, 'd') + box(560, 298, 380, 52, 'r', { fo: 0.05, dash: 1 }) + t(578, 330, 'HalfCompressor: requires input > 0', { s: 15, m: 1, c: 'r' }) + cross(920, 332, 'r', 22) +
        t(560, 376, 'It has never heard of your requirement.', { s: 15, c: 'd' })) +
      frag(3, t(500, 450, 'An impl may promise more than the trait. It may never ask for more.', { a: 'middle', s: 20, c: 'a', w: 700 })) +
      frag(4, t(500, 500, 'A trait can have requires too; every impl inherits them. Bounded::clamp requires lo <= hi.', { a: 'middle', s: 15, c: 'd' })) });

  const CG = ['fn compress_generic<C: Compressor>(c: &C, x: u64) {', '    let r = c.compress(x);', '    assert(r == x / 2);', '}'];
  const CC = ['fn compress_concrete(c: &HalfCompressor, x: u64) {', '    let r = c.compress(x);', '    assert(r == x / 2);', '}'];
  add({ s: 6, ti: 'Your turn: same assert, two callers', b: '5.7',
    tech: 'Left: compress_generic and compress_concrete (s 15), both asserting r == x / 2. Below: the two contracts in one line, and the note "HalfCompressor is the only Compressor in the program". Step 1: ring and question. Step 2: ✓ verifies beside the concrete assert; ✗ assertion failed beside the generic one; "3 verified, 1 errors". ' + PAUSE,
    mo: ['Two callers, the same assert.', 'Which verify?', 'Concrete verifies; generic fails.'],
    vo: "Your turn. Two callers assert the same thing: r is x over two. One is generic over any Compressor; one takes a HalfCompressor. And HalfCompressor is the only Compressor in the program. {s1} Which verify? <gap 4> {s2} Only the concrete one. Through the generic parameter, the assert fails.",
    why: 'Pause beat 2: a generic caller sees only the trait’s contract.',
    svg: () => hd('Your turn: same assert, two callers') + rs(40, 82, CG, { s: 15 }) + rs(40, 212, CC, { s: 15 }) +
      t(40, 360, 'Compressor:  ensures output <= input', { s: 15, m: 1, c: 'sp' }) + t(40, 386, 'HalfCompressor adds:  ensures output == input / 2', { s: 15, m: 1, c: 'sp' }) +
      t(40, 420, 'HalfCompressor is the only Compressor in the program.', { s: 16, c: 'd', it: 1 }) +
      pause(1, 'Same assert, two callers. Which verify?', 500, 490) +
      frag(2, mk(560, 82, 2, false, 'assertion failed', 15) + t(576, LY(82, 3, 15) + 6, '3 verified, 1 errors', { s: 13, c: 'r', m: 1 }) + mk(560, 212, 2, true, 'verifies', 15)) });

  add({ s: 6, ti: 'Why: a caller sees what it can name', b: '5.7',
    tech: 'Two panels. Step 1: left "inside compress_generic": a dashed box C, "any type with an impl, even ones not written yet", holding only the trait row; under it r <= x ✓, r == x / 2 ✗. Step 2: right "inside compress_concrete": the HalfCompressor box with both rows; r == x / 2 ✓. Step 3: gold banner "A caller sees only the contract it can name."',
    mo: ['Why?', 'Generic: checked once for every possible impl.', 'Concrete: the impl’s own contract.', 'A caller sees only the contract it can name.'],
    vo: "Why? {s1} A generic function is checked once, for every type that could ever implement the trait, including ones not written yet. So inside compress_generic, all Verus knows is the trait's promise: r is at most x. That the only caller passes a HalfCompressor doesn't help. {s2} compress_concrete names the type, so it gets that impl's contract, both rows. {s3} A rule worth keeping: a caller sees only the contract it can name.",
    why: 'Explains pause beat 2; states the principle tested again by pause beat 3.',
    svg: () => hd('Why: a caller sees what it can name') +
      frag(1, box(40, 84, 440, 300, 'd', { fo: 0.03 }) + t(60, 114, 'inside compress_generic', { s: 17, w: 700 }) +
        box(70, 136, 380, 130, 'ex', { fo: 0.04, dash: 1 }) + t(90, 166, 'C', { s: 22, m: 1, w: 800, c: 'ex' }) + t(120, 166, 'any type with an impl,', { s: 15, c: 'd' }) + t(120, 186, 'even ones not written yet', { s: 15, c: 'd' }) +
        box(90, 206, 340, 40, 'sp', { fo: 0.1 }) + t(106, 232, 'ensures output <= input', { s: 15, m: 1, c: 'sp' }) +
        check(90, 312, 'g', 22) + t(110, 310, 'r <= x', { s: 16, m: 1 }) + cross(90, 350, 'r', 22) + t(110, 348, 'r == x / 2', { s: 16, m: 1 })) +
      frag(2, box(520, 84, 440, 300, 'd', { fo: 0.03 }) + t(540, 114, 'inside compress_concrete', { s: 17, w: 700 }) +
        box(550, 136, 380, 130, 'ex', { fo: 0.06 }) + t(570, 166, 'HalfCompressor', { s: 17, m: 1, w: 700, c: 'ex' }) +
        box(570, 180, 340, 36, 'sp', { fo: 0.1 }) + t(586, 204, 'ensures output <= input', { s: 15, m: 1, c: 'sp' }) +
        box(570, 222, 340, 36, 'sp', { fo: 0.1 }) + t(586, 246, 'ensures output == input / 2', { s: 15, m: 1, c: 'sp' }) +
        check(570, 312, 'g', 22) + t(590, 310, 'r <= x', { s: 16, m: 1 }) + check(570, 350, 'g', 22) + t(590, 348, 'r == x / 2', { s: 16, m: 1 })) +
      frag(3, box(40, 414, 920, 80, 'a', { fo: 0.08 }) + t(500, 462, 'A caller sees only the contract it can name.', { a: 'middle', s: 24, c: 'a', w: 800 })) });

  /* ============ S7 · Spec and proof in traits; View ============ */
  const DT = ['trait Distance {', '    spec fn dist(&self, other: &Self) -> nat;', '', '    fn distance(&self, other: &Self) -> (d: u64)', '        ensures d as nat == self.dist(other);', '', '    proof fn valid_distance_metric()', '        ensures', '            forall |x: &Self, y| x.dist(y) == y.dist(x),', '            forall |x: &Self, y| x.dist(y) == 0 <==> x == y,', '            forall |x: &Self, y, z| x.dist(y) <= x.dist(z) + z.dist(y),', '        ;', '}'];
  const DP = ['spec fn dist(&self, other: &Self) -> nat {', '    vstd::math::abs(self.u - other.u)', '}', 'proof fn valid_distance_metric() { }'];
  add({ s: 7, ti: 'A trait that asks for a proof', b: '5.8',
    tech: 'Left: trait Distance (s 14) with mode bars in the gutter: lilac spec, blue exec, teal proof. Step 1: labels to the right of the rows: what the distance is / compute it / prove it’s a distance: symmetric, zero only for equal, triangle. Step 2: bottom, impl for P { u: u64 } (s 14): dist = abs(u − u′), an empty proof body; a number line with two points and the gap; ✓ on the three proof rows. Step 3: the dist body is replaced in red by (self.u - other.u) as nat; the picture becomes one-sided; the symmetric and zero rows turn ✗, triangle "?".',
    mo: ['A trait with spec, exec and proof functions.', 'What it is · compute it · prove it’s a distance.', 'P: the gap on a line. Empty proof: verified.', 'A lopsided dist: symmetry and zero fail.'],
    vo: "A trait can declare spec and proof functions too. Distance asks each implementation for three things. {s1} A spec function, dist, saying what the distance is. An exec function that computes it. And a proof that dist really is a distance: symmetric, zero exactly for equal values, and obeying the triangle inequality. {s2} For points on a line, dist is the gap between them, and the proof body is empty: the solver sees all three facts on its own. {s3} Make dist lopsided, zero whenever the first point is left of the second, and the symmetry and zero rows fail. A trait can demand a proof, and every implementation must supply one.",
    why: 'Traits can carry spec and proof obligations, not only exec ones.',
    svg: () => {
      const RL = (i, s, c) => t(700, LY(72, i) + 5, s, { s: 15, c });
      const OK = i => check(686, LY(72, i) + 7, 'g', 18);
      return hd('A trait that asks for a proof') + rs(40, 72, DT, { s: 14, gut: ' s ee pppppp ' }) +
        frag(1, RL(1, 'what the distance is', 'sp') + RL(3, 'compute it', 'ex') + RL(4, '… and match dist', 'ex') + RL(6, 'prove it’s a distance:', 'pf') +
          RL(8, 'symmetric', 'i') + RL(9, 'zero only for equal', 'i') + RL(10, 'triangle', 'i')) +
        frag(2, rs(40, 390, DP, { s: 14, title: 'impl Distance for P   (struct P { u: u64 })' }) +
          line(500, 450, 920, 450, 'd', { sw: 2 }) + `<circle cx="580" cy="450" r="7" fill="${col('ex')}"/>` + `<circle cx="800" cy="450" r="7" fill="${col('ex')}"/>` +
          t(580, 478, 'a', { a: 'middle', s: 15, m: 1 }) + t(800, 478, 'b', { a: 'middle', s: 15, m: 1 }) + path('M580 430 L580 422 L800 422 L800 430', 'sp', { sw: 2 }) + t(690, 414, 'dist', { a: 'middle', s: 15, m: 1, c: 'sp' }) +
          fragOut(3, OK(8) + OK(9) + OK(10)) + t(500, 520, 'empty proof body: the solver sees all three', { s: 14, c: 'g' })) +
        frag(3, rect(52, 422, 360, 22, '#1b1f27', 1) + t(56, 439, '    (self.u - other.u) as nat', { s: 14, m: 1, c: 'r' }) +
          cross(686, LY(72, 8) + 7, 'r', 18) + cross(686, LY(72, 9) + 7, 'r', 18) + t(686, LY(72, 10) + 7, '?', { a: 'middle', s: 18, c: 'a', w: 800 }) +
          rect(495, 398, 430, 34, BG, 1) + t(690, 418, 'dist(a, b) = 0 when a is left of b', { a: 'middle', s: 14, c: 'r' }));
    } });

  const STK = ['pub struct Stack { data: Vec<u64> }', '', 'impl View for Stack {', '    type V = Seq<u64>;', '    closed spec fn view(&self) -> Seq<u64> { self.data@ }', '}'];
  const CLI = ['let mut s = Stack::new();', 's.push(7);', 's.push(9);', 'assert(s@ == seq![7u64, 9]);', 'let e = s.is_empty();', 'assert(!e);'];
  add({ s: 7, ti: 'View', b: '5.8',
    tech: 'Top left: Stack with a closed view (s 14). Top right: a Stack box, a padlocked Vec inside (7, 9), and the lilac shadow row s@ : Seq<u64> behind frosted glass labelled closed. Step 1: contract cards for push and is_empty. Step 2: the client (s 14) at right, ✓ on both asserts; "the glass never clears". Step 3: the table of standard views and the open / DeepView caption.',
    mo: ['View: a type’s mathematical view, x@.', 'Contracts talk about the view.', 'The client proves things without seeing inside.', 'Standard views; open views; DeepView.'],
    vo: "The trait you'll meet most is View: a type's mathematical view, written with an at sign. This Stack keeps a private Vec, and its view is a sequence. The view is closed: outside its module, nobody sees how it's defined. {s1} Instead, the contracts talk about the view. push appends to it; is_empty is true when it's empty. {s2} That's enough for a client to prove the view is seven, nine, and the stack isn't empty, without looking behind the glass. {s3} Standard types come with views: a Vec is a sequence, a HashMap a map, a HashSet a set. An open view lets callers see through.",
    why: 'Abstraction through View: clients reason about s@ only through contracts.',
    svg: () => hd('View', 'x@ is x.view()') + rs(40, 75, STK, { s: 14 }) +
      box(580, 118, 300, 120, 'ex', { fo: 0.05 }) + t(596, 142, 'Stack', { s: 15, m: 1, w: 700, c: 'ex' }) +
      slots(650, 152, [7, 9], { w: 44, h: 30, s: 14, vc: 'd' }) + trust(760, 168, { c: 'd', l: 'private', ls: 13 }) +
      rect(596, 196, 268, 32, 'sp', 0.22, { rx: 6 }) + t(608, 217, 's@ : Seq<u64>', { s: 14, m: 1, c: 'sp' }) + t(855, 217, 'closed', { a: 'end', s: 13, c: 'sp', w: 700 }) +
      frag(1, contract(40, 240, 'pub fn push(&mut self, val: u64)', [], ['final(self)@ == old(self)@.push(val)'], { s: 14, w: 480 }) +
        contract(40, 340, 'pub fn is_empty(&self) -> (result: bool)', [], ['result <==> self@.len() == 0'], { s: 14, w: 480 })) +
      frag(2, rs(560, 270, CLI, { s: 14, title: 'a client, outside the module' }) + mk(850, 270, 3, true) + mk(850, 270, 5, true) + t(560, 436, 'proved without the glass ever clearing', { s: 14, c: 'g' })) +
      frag(3, t(40, 476, 'Vec<T> → Seq<T>    HashMap<K, V> → Map<K, V>    HashSet<K> → Set<K>    u64 → u64', { s: 15, m: 1, c: 'sp' }) +
        t(40, 508, 'open spec fn view lets callers see through · DeepView views nested elements too', { s: 15, c: 'd' })) });

  /* ============ S8 · default_ensures ============ */
  const RD = ['trait Reducer {', '    fn halve(&self, input: u64) -> (output: u64)', '        ensures output <= input,', '        default_ensures output == input / 2,', '    {', '        input / 2', '    }', '}'];
  const RI = ['impl Reducer for DefaultReducer {}', 'impl Reducer for ThirdReducer {', '    fn halve(&self, input: u64) -> (output: u64)', '        ensures output == input / 3,', '    { input / 3 }', '}'];
  add({ s: 8, ti: 'default_ensures', b: '5.9',
    tech: 'Left: trait Reducer (s 15): ensures row solid (for everyone), default_ensures row in a dashed teal box stapled to the default body. Step 1: the two impls (s 14). Right: a grid, columns r <= x · r == x / 2 · r == x / 3; rows filled one per step: generic H: Reducer (✓ ✗ ✗), DefaultReducer (✓ ✓ ✗), ThirdReducer (✓ ✗ ✓). Step 4 also the caption.',
    mo: ['A default body may promise more.', 'One impl uses the default; one overrides it.', 'Generic caller: the trait’s promise only.', 'DefaultReducer: both.', 'ThirdReducer: its own, not the default’s.'],
    vo: "A trait function can have a default body, and the default may promise more than any override would. That's what default_ensures is for. Everyone gets an output at most the input; the default body also promises exactly half. {s1} DefaultReducer uses the default; ThirdReducer overrides it, dividing by three. {s2} A generic caller gets only the trait's promise. {s3} A caller with a DefaultReducer also gets exactly half. {s4} A caller with a ThirdReducer gets its own promise, a third, but not half. The default can promise more, but only to callers who know they're getting it.",
    why: 'default_ensures: extra promises that hold only when the default body is used.',
    svg: () => {
      const CXs = [690, 800, 910], R = (y, f, label, ok) => frag(f, t(520, y + 5, label, { s: 15, m: 1 }) + ok.map((o, i) => (o ? check : cross)(CXs[i], y + 8, o ? 'g' : 'r', 22)).join(''));
      return hd('default_ensures') + rs(40, 75, RD, { s: 15 }) +
        rect(48, LY(75, 3, 15) - 12, 440, 24, 'pf', 0.06, { rx: 4, sw: 1.5, dash: 1 }) + path(`M492 ${LY(75, 3, 15)} L506 ${LY(75, 3, 15)} L506 ${LY(75, 5, 15)} L492 ${LY(75, 5, 15)}`, 'pf', { sw: 2 }) +
        t(530, LY(75, 2, 15) + 5, 'for everyone', { s: 15, c: 'sp' }) + t(530, LY(75, 3, 15) + 5, 'only with the default body', { s: 15, c: 'pf' }) +
        frag(1, rs(40, 300, RI, { s: 14 })) +
        frag(2, CXs.map((x, i) => t(x, 300, ['r <= x', 'r == x / 2', 'r == x / 3'][i], { a: 'middle', s: 13, m: 1, c: 'd' })).join('') + line(510, 312, 950, 312, 'k')) +
        R(345, 2, 'H: Reducer', [1, 0, 0]) + R(395, 3, '&DefaultReducer', [1, 1, 0]) + R(445, 4, '&ThirdReducer', [1, 0, 1]) +
        frag(4, t(500, 520, 'The default can promise more, but only to callers who know they get the default.', { a: 'middle', s: 17, c: 'pf', w: 700 }));
    } });

  /* ============ S9 · Iterators ============ */
  const VIS = ["pub struct VecIterator<'a, T> {", "    v: &'a Vec<T>,", '    i: usize,', '    j: usize,', '}'];
  const NX = ['fn next(&mut self) -> (ret: Option<Self::Item>)', '{', '    proof { use_type_invariant(&*self); }', '    if self.i < self.j {', '        let i = self.i;', '        self.i = self.i + 1;', '        return Some(&self.v[i]);', '    } else {', '        return None;', '    }', '}'];
  const cells = (x, y, vals, o = {}) => slots(x, y, vals, { w: o.w || 46, h: o.h || 34, s: 15, c: o.c || 'ex', ...o });
  add({ s: 9, ti: 'A trait whose contract is already written', b: '5.10',
    tech: 'Top strip: four step pills. Left: VecIterator (s 14); under it a Vec row with cursors i and j, a teal padlock and the type invariant i <= j <= v.len(). Step 1: right, a dashed lilac label "next’s contract: written in the library", and next (s 14) under it, plain Rust. Step 2: the return row is overwritten in red with v[self.j - 1]; red terminal bottom left with the note pointing into vstd/std_specs/iter.rs. Step 3: a grey strip on PartialEq / Ord / Iterator.',
    mo: ['Four steps; the struct and its invariant.', 'next: plain Rust. Its contract is in the library.', 'Return the wrong element: the library’s postcondition fails.', 'Standard traits get specs, for types that opt in.'],
    vo: "Iterators are a trait whose contract is already written. A custom iterator takes four steps: the struct, the ordinary next method, a spec description, and a constructor. This one walks a Vec with two cursors, i and j, kept in order by a type invariant. {s1} next is plain Rust, with no ensures clause. You don't write next's contract: the library already did. {s2} Make next return the wrong element, and the postcondition that fails isn't in your file. It's in the library's iterator spec. {s3} Standard traits like PartialEq and Ord get specs the same way, for types that opt in.",
    why: 'A custom iterator is checked against a contract it does not write.',
    svg: () => hd('A trait whose contract is already written') +
      ['1  the struct', '2  plain Rust next', '3  a spec description', '4  a constructor'].map((s, i) => pill(40 + i * 190, 70, s, i === 1 ? 'ex' : 'd', { s: 14, w: 176 })).join('') +
      rs(40, 122, VIS, { s: 14 }) + cells(70, 268, [3, 1, 4, 1, 5, 9]) +
      arr(139, 330, 139, 306, 'a') + t(139, 348, 'i', { a: 'middle', s: 15, m: 1, c: 'a', w: 700 }) + arr(323, 330, 323, 306, 'a') + t(323, 348, 'j', { a: 'middle', s: 15, m: 1, c: 'a', w: 700 }) +
      trust(56, 380, { c: 'pf' }) + t(72, 385, 'i <= j <= v.len()', { s: 15, m: 1, c: 'pf' }) + t(260, 385, 'type invariant', { s: 14, c: 'd' }) +
      frag(1, box(480, 116, 440, 36, 'sp', { fo: 0.06, dash: 1 }) + t(496, 140, 'next’s contract: written in the library (vstd)', { s: 15, c: 'sp' }) +
        rs(480, 166, NX, { s: 14, gut: 'eepeeeeeeee' })) +
      frag(2, rect(486, LY(166, 6) - 10, 420, 21, '#1b1f27', 1) + t(CX(480, 0), LY(166, 6) + 5, '        return Some(&self.v[self.j - 1]);', { s: 14, m: 1, c: 'r' }) +
        term(40, 408, 425, ['error: postcondition not satisfied', '  --> vstd/std_specs/iter.rs:79:12', '   = note: failed this postcondition', '54 |   return Some(&self.v[self.j - 1]);', '   |   ------------------- at this exit'])) +
      frag(3, t(490, 450, 'PartialEq, Ord and Iterator all get specs this way,', { s: 15, c: 'd' }) + t(490, 472, 'and only for types that opt in.', { s: 15, c: 'd' })) });

  const SPI = ['+1closed spec fn remaining(&self) -> Seq<Self::Item> {', '+1    self.v@[self.i..self.j].as_ref()', '+1}', '+2closed spec fn decrease(&self) -> Option<nat> {', '+2    Some((self.j - self.i) as nat)', '+2}'];
  const VCT = ["pub fn vec_iter<'a, T>(v: &'a Vec<T>) -> (iter: VecIterator<'a, T>)", '    ensures', '        IteratorSpec::remaining(&iter) == v@.as_ref(),', '        IteratorSpec::remaining(&iter).unref() == iter.elts(),', '        IteratorSpec::decrease(&iter) is Some,'];
  add({ s: 9, ti: 'Describing it', b: '5.10',
    tech: 'Top left: the Vec row with cursors i and j. Step 1: a lilac ribbon remaining() over cells i..j, "known up front"; the remaining spec fn appears top right (s 14). Step 2: decrease = j − i as a countdown, a short gold arrow peek; the decrease spec fn. Step 3: the constructor vec_iter (s 14). Step 4: its last row struck red; red terminal: invariant not satisfied before loop, caret under vec_iter(v); caption. Step 5: green: all_positive over vec_iter, 9 verified.',
    mo: ['Describe the iterator in spec functions.', 'remaining(): everything it will still hand out.', 'decrease: j - i. peek: a look ahead.', 'The constructor tells clients what they start with.', 'Drop decrease is Some: a for loop can’t start.', 'Put it back: all_positive verifies.'],
    vo: "Describing the iterator means a few spec functions. {s1} The key one is remaining: every item it will still hand out, here everything from i to j. It's prophetic, known up front, like a final value. {s2} decrease shrinks on each step, here j minus i, so a for loop knows it ends. peek looks ahead. {s3} The constructor tells clients what they start with: remaining is the whole Vec, and decrease is defined. {s4} Drop that last row, and a for loop in another module fails before it starts. {s5} Put it back, and a loop like all_positive, over this custom iterator, verifies.",
    why: 'The prophetic remaining() sequence, termination, and why the constructor’s ensures matter.',
    svg: () => hd('Describing it') + cells(70, 150, [3, 1, 4, 1, 5, 9]) +
      arr(139, 212, 139, 188, 'a') + t(139, 230, 'i', { a: 'middle', s: 15, m: 1, c: 'a', w: 700 }) + arr(323, 212, 323, 188, 'a') + t(323, 230, 'j', { a: 'middle', s: 15, m: 1, c: 'a', w: 700 }) +
      rs(485, 116, SPI, { s: 14 }) +
      frag(1, rect(118, 112, 182, 28, 'sp', 0.25, { rx: 6, sw: 1.5 }) + t(209, 131, 'remaining()', { a: 'middle', s: 14, m: 1, c: 'sp', w: 700 }) + t(70, 100, 'known up front: prophetic', { s: 14, c: 'sp' })) +
      frag(2, t(372, 168, 'decrease:', { s: 14, c: 'd' }) + t(372, 190, 'j - i = 4', { s: 15, m: 1, c: 'pf', w: 700 }) + path('M139 248 C 160 262, 190 262, 208 250', 'a', { sw: 2 }) + t(214, 262, 'peek', { s: 14, c: 'a' })) +
      frag(3, rs(40, 286, VCT, { s: 14 })) +
      frag(4, line(CX(40, 8), LY(286, 4), CX(40, 46), LY(286, 4), 'r', { sw: 2.5 }) +
        term(40, 432, 470, ['error: invariant not satisfied before loop', '129 |     for x in iter: vec_iter(v)', '    |                    ^^^^^^^^^^^', 'verification results:: 7 verified, 2 errors'], { title: 'a client in another module' }) +
        t(660, 320, 'A for loop needs to know', { s: 16 }) + t(660, 342, 'the iterator ends.', { s: 16, c: 'r', w: 700 })) +
      frag(5, check(560, 478, 'g', 24) + t(580, 476, 'all_positive, written over vec_iter', { s: 15, w: 700 }) + t(580, 500, 'verification results:: 9 verified, 0 errors', { s: 13, m: 1, c: 'g' })) });

  const CTR = ['struct IterCtr {', '    count: u64,', '    len: Tracked<ProphecyGhost<nat>>,', '}'];
  const INF = ['#[verifier::exec_allows_no_decreases_clause]', 'fn infinite_ctr() {', '    for x in iter: IterCtr::new()', '    {', '        assert(x == iter.index@ % (u64::MAX as int + 1));', '    }', '}'];
  add({ s: 9, ti: 'An iterator that never ends', b: '5.10',
    tech: 'Top left: IterCtr (s 14). Top right: an odometer dial wrapping from MAX to 0. Step 1: the remaining() ribbon: 0 1 2 3 4 … then a sealed envelope "len: a ProphecyGhost"; "finite, length unknown". Step 2: the first cell fades, a fresh envelope, "old len == new len + 1"; decrease: None; the client (s 14) with ✓ on its assert. Step 3: captions on soundness and on running both ways.',
    mo: ['A counter that wraps and never stops.', 'remaining(): finite, its length a prophecy.', 'Each next: a fresh envelope, one shorter.', 'Nothing ever contradicts the guess; runs both ways.'],
    vo: "Iterators can also run forever. This counter counts up, and wraps from the largest u64 to zero. {s1} Its remaining sequence is finite, but nobody knows how long: that depends on when the program stops asking. So its length is a prophecy, a ghost value sealed in an envelope. {s2} Each next swaps in a fresh envelope, one shorter than the old. With no decreases measure, the loop is marked as allowed to run forever, and the client still proves each x is its index, wrapped around. {s3} Whatever length you imagine, nothing the program does contradicts it. And it works both ways, with next_back and rev.",
    why: 'Prophecy: the same sealed-envelope idea makes infinite iterators verifiable.',
    svg: () => {
      const dial = [0, 1, 2, 3].map(k => { const a = -Math.PI / 2 + k * 0.55; return t(n1(560 + Math.cos(a) * 44), n1(140 + Math.sin(a) * 44 + 5), String(k), { a: 'middle', s: 13, m: 1 }); }).join('') +
        t(n1(560 + Math.cos(-Math.PI / 2 - 0.75) * 44), n1(140 + Math.sin(-Math.PI / 2 - 0.75) * 44 + 5), 'MAX', { a: 'middle', s: 13, m: 1, c: 'a' });
      return hd('An iterator that never ends') + rs(40, 76, CTR, { s: 14 }) +
        `<circle cx="560" cy="140" r="58" fill="none" stroke="${col('ex')}" stroke-width="2"/>` + dial + t(640, 136, 'counts up, and wraps', { s: 15 }) + t(640, 158, 'from MAX back to 0', { s: 15, c: 'd' }) +
        frag(1, t(40, 228, 'remaining()', { s: 14, m: 1, c: 'sp' }) + fragOut(2, cells(150, 210, [0], { c: 'sp', vc: 'sp' })) + cells(196, 210, [1, 2, 3, 4], { c: 'sp', vc: 'sp' }) + t(400, 233, '…', { s: 18, c: 'sp' }) +
          fragOut(2, env(450, 227, { w: 40, h: 28 })) + t(480, 222, 'len: a ProphecyGhost,', { s: 14, c: 'sp' }) + t(480, 240, 'sealed', { s: 14, c: 'sp' }) +
          t(40, 280, 'a finite sequence, its length unknown', { s: 15, c: 'd' })) +
        frag(2, env(450, 227, { w: 40, h: 28, c: 'a' }) + t(650, 228, 'old len == new len + 1', { s: 14, m: 1, c: 'a' }) + t(650, 252, 'decrease: None', { s: 14, m: 1, c: 'pf' }) +
          rs(40, 306, INF, { s: 14 }) + mk(548, 306, 4, true)) +
        frag(3, t(560, 340, 'Whatever length you imagine,', { s: 16, w: 700 }) + t(560, 362, 'nothing the program does', { s: 16, w: 700 }) + t(560, 384, 'ever contradicts it.', { s: 16, w: 700, c: 'sp' }) +
          t(40, 494, 'Runs both ways too: next_back and .rev(). 42s from the front and 43s from the back: two envelopes.', { s: 15, c: 'd' }));
    } });

  /* ============ S10 · Functions as values ============ */
  const HF = ['fn double(x: u8) -> (res: u8)', '    requires 0 <= x < 128,', '    ensures res == 2 * x,', '{', '    2 * x', '}', '', 'fn higher_order_fn(f: impl Fn(u8) -> u8) -> (res: u8) {', '    f(50)', '}', '', 'fn test() {', '    higher_order_fn(double);', '}'];
  add({ s: 10, ti: 'Your turn: pass a function', b: '5.11',
    tech: 'Left: double, higher_order_fn and test (s 15). Right: "functions as values: Fn · FnMut · FnOnce" and three one-line facts. Step 1: ring and question. Step 2: ✗ beside f(50); red terminal: Call to non-static function fails to satisfy `callee.requires(args)`, caret under f(50). ' + PAUSE,
    mo: ['double accepts 50; test passes double.', 'Does this verify?', 'Fails at f(50): callee.requires(args).'],
    vo: "One more to predict. Rust passes functions as values, through Fn, FnMut and FnOnce. double requires its input to be under a hundred and twenty-eight. higher_order_fn calls its argument with fifty, and test passes it double. {s1} Does this verify? <gap 4> {s2} No. The call f of fifty fails: callee dot requires of args.",
    why: 'Pause beat 3: a higher-order function sees only what it can name about f.',
    svg: () => hd('Your turn: pass a function') + rs(40, 76, HF, { s: 15 }) +
      t(600, 140, 'functions as values:', { s: 16, c: 'd' }) + t(600, 166, 'Fn · FnMut · FnOnce', { s: 17, m: 1, c: 'ex' }) +
      t(600, 206, 'double accepts 0 to 127', { s: 15 }) + t(600, 230, 'higher_order_fn calls f(50)', { s: 15 }) + t(600, 254, 'test passes double', { s: 15 }) +
      pause(1, 'double accepts 50, and test passes double. Does this verify?', 500, 470) +
      frag(2, mk(160, 76, 8, false, '', 15) + term(576, 280, 384, ['error: Call to non-static function fails', '       to satisfy `callee.requires(args)`', '11 |     f(50)', '   |     ^^^^^', 'verification results:: 3 verified, 1 errors'])) });

  const HOR = ['fn higher_order_fn(f: impl Fn(u8) -> u8) -> (res: u8)', '    requires', '        call_requires(f, (50,)),', '{', '    f(50)', '}'];
  add({ s: 10, ti: 'Why: a blank card', b: '5.11',
    tech: 'Left: the box higher_order_fn with a dashed parameter slot f: impl Fn(u8) -> u8 holding a blank card with "?". Right: test, with double and its full contract card; an arrow labelled higher_order_fn(double). Step 1: the "?" fades; the card gets two slots: call_requires(f, (50,)) and call_ensures(f, args, ret); two caption lines and the 1-tuple note. Step 2: the code card with requires call_requires(f, (50,)) (s 14), ✓; "test: double accepts 50 ✓". Step 3: red terminal: with (200,), precondition not satisfied at the call in test.',
    mo: ['Inside higher_order_fn, f’s contract is blank.', 'call_requires and call_ensures fill it in.', 'Require call_requires(f, (50,)): verifies.', 'Ask for 200: test fails at the call.'],
    vo: "Why? higher_order_fn is checked once, for every function it could be handed, and some don't accept fifty. Inside it, f's contract is a blank card. {s1} Two spec functions fill it in. call_requires says f may be called with these arguments. call_ensures says this output is one f might return. Arguments always go in a tuple: fifty-comma is a one-element tuple. {s2} So require call_requires of f with fifty. Now the call verifies, and the obligation moves to test, which can see double's contract. {s3} Ask for two hundred instead, and test fails at the call.",
    why: 'call_requires / call_ensures name a function value’s contract; the obligation moves to whoever can see it.',
    svg: () => hd('Why: a blank card') +
      box(40, 84, 450, 200, 'ex', { fo: 0.04 }) + t(58, 110, 'higher_order_fn', { s: 16, m: 1, w: 700, c: 'ex' }) +
      box(60, 124, 410, 146, 'd', { fo: 0.02, dash: 1 }) + t(74, 146, 'f: impl Fn(u8) -> u8', { s: 14, m: 1, c: 'd' }) +
      box(90, 160, 350, 96, 'sp', { fo: 0.06 }) + fragOut(1, t(265, 222, '?', { a: 'middle', s: 40, c: 'sp', w: 800 })) +
      box(540, 116, 420, 186, 'd', { fo: 0.03 }) + t(558, 140, 'test', { s: 16, m: 1, w: 700 }) +
      contract(558, 152, 'fn double(x: u8) -> (res: u8)', ['0 <= x < 128'], ['res == 2 * x'], { s: 14, w: 380 }) +
      arr(540, 210, 494, 210, 'ex') +
      frag(1, t(106, 190, 'call_requires(f, (50,))', { s: 15, m: 1, c: 'sp' }) + line(106, 206, 424, 206, 'k') + t(106, 234, 'call_ensures(f, args, ret)', { s: 15, m: 1, c: 'sp' }) +
        t(40, 310, 'call_requires(f, args): f may be called with args', { s: 15 }) + t(40, 332, 'call_ensures(f, args, ret): ret is one possible result', { s: 15 }) +
        t(40, 354, '(50,) is a tuple with one element', { s: 14, c: 'd' })) +
      frag(2, rs(40, 372, HOR, { s: 14 }) + mk(150, 372, 4, true) + check(560, 346, 'g', 20) + t(578, 344, 'test: double accepts 50', { s: 15, c: 'g', w: 700 })) +
      frag(3, term(555, 384, 405, ['error: precondition not satisfied', '15 |   call_requires(f, (200,)),', '   |   ---------------- failed precondition', '...', '21 |   higher_order_fn(double);', '   |   ^^^^^^^^^^^^^^^^^^^^^^^'], { title: 'asking for 200 instead' })) });

  const HE = ['fn higher_order_fn(f: impl Fn(u8) -> u8) -> (res: u8)', '    requires', '        call_requires(f, (50,)),', '+1        forall|x, y| call_ensures(f, x, y) ==> y % 2 == 0,', '+1    ensures', '+1        res % 2 == 0,', '{', '    let ret = f(50);', '    return ret;', '}'];
  const TL = ['requires', '    call_requires(f, (50,)),', '    call_ensures(f, (50,), 100),', 'ensures', '    res == 100,'];
  const TRR = ['requires', '    call_requires(f, (50,)),', '    forall|ret| call_ensures(f, (50,), ret) ==> ret == 100,', 'ensures', '    res == 100,'];
  add({ s: 10, ti: 'What comes back', b: '5.11',
    tech: 'Top: higher_order_fn (s 14); step 1 adds the forall call_ensures row and ensures res % 2 == 0; right: "any output of f is even" ✓. Step 2: bottom left card (s 14) with requires call_ensures(f, (50,), 100) and ensures res == 100, ✗ postcondition not satisfied; top right a fan of f(50)’s possible outputs, one labelled 100, the others "?". Step 3: bottom right card with forall|ret| …, ✓. Step 4: the gold rule of thumb.',
    mo: ['call_ensures: what may come back.', 'Every output even ⇒ res is even.', 'The trap: 100 is a possible answer.', 'Whatever it returns is 100: verifies.', 'call_requires as is; call_ensures left of ==>.'],
    vo: "call_ensures tells you what comes back. {s1} Require that every possible output of f is even, and higher_order_fn can promise an even result. {s2} Now a trap. Require call_ensures of f, fifty and a hundred, and promise a hundred back: it fails. That only says a hundred is a possible answer. A function value might not be deterministic. {s3} Say instead: whatever f returns on fifty is a hundred. That verifies. {s4} Rule of thumb: state call_requires as it is, and put call_ensures on the left of an implication.",
    why: 'The positive / negative positions of call_requires and call_ensures.',
    svg: () => {
      const fan = [['100', 'g'], ['?', 'd'], ['?', 'd'], ['?', 'd']].map(([v, c], i) => { const y = 196 + i * 30; return line(700, 256, 800, y, 'd', { sw: 1.5 }) + `<circle cx="812" cy="${y}" r="12" fill="${col(c)}" fill-opacity=".18" stroke="${col(c)}" stroke-width="1.5"/>` + t(834, y + 5, v, { s: 14, m: 1, c }); }).join('');
      return hd('What comes back') + rs(40, 72, HE, { s: 14 }) +
        frag(1, t(600, 112, 'any output of f is even', { s: 16 }) + check(600, 142, 'g', 20) + t(618, 140, 'res % 2 == 0', { s: 15, m: 1, c: 'g' })) +
        frag(2, rs(40, 330, TL, { s: 14, title: '100 is a possible answer' }) + mk(52, 330, 5, false, 'postcondition not satisfied') +
          box(640, 236, 64, 40, 'ex', { fo: 0.08, l: 'f(50)', lm: 1, ls: 14 }) + fan) +
        frag(3, rs(400, 330, TRR, { s: 14, title: 'whatever it returns is 100' }) + mk(412, 330, 5, true, 'verifies')) +
        frag(4, t(500, 520, 'call_requires: state it as it is  ·  call_ensures: put it left of ==>', { a: 'middle', s: 18, c: 'a', w: 700 }));
    } });

  const VM = ['fn vec_map<T: Copy, U>(v: &Vec<T>, f: impl Fn(T) -> U) -> (result: Vec<U>)', '    requires', '        forall|i| #![auto] 0 <= i < v.len() ==> call_requires(f, (v[i],)),', '    ensures', '        result.len() == v.len(),', '        forall|i| 0 <= i < v.len() ==> call_ensures(f, (v[i],), #[trigger] result[i]),'];
  const VMT = ['let v = vec![0u8, 10, 20];', 'let w = vec_map(&v, double);', 'assert(w[2] == 40);'];
  add({ s: 10, ti: 'vec_map', b: '5.11',
    tech: 'Top: vec_map’s contract (s 14). Middle: v = [0, 10, 20] (blue). Step 1: requires row glows; a ✓ above each cell, "f accepts each". Step 2: ensures rows glow; arrows down to result = [0, 20, 40], result[i] gold. Step 3: a cursor j moves along; "the loop’s invariant repeats: f accepts every element". Step 4: the test (s 14), ✓ on w[2] == 40. Step 5: red terminal for [0, 10, 200]: precondition not satisfied, the forall marked failed precondition.',
    mo: ['Map a function over a Vec.', 'requires: f accepts every element.', 'ensures: each result[i] is a possible f(v[i]).', 'The loop restates it in its invariant.', 'double over [0, 10, 20]: w[2] == 40.', 'With 200: the call fails.'],
    vo: "Put it together, and you get map over a Vec. {s1} vec_map requires that f accepts every element. {s2} It ensures the result has the same length, and each element is a possible output of f on the matching input. {s3} Its loop repeats in the invariant that f accepts every element, because a loop knows only its invariant. {s4} Map double over zero, ten and twenty, and the last element is forty. {s5} Make the last input two hundred, and the call fails. The function's contract travels into vec_map, and comes back out in the result.",
    why: 'A full higher-order function: the contract of f flows in through requires and out through ensures.',
    svg: () => {
      const X = k => 140 + k * 100;
      return hd('vec_map') + rs(40, 72, VM, { s: 14 }) +
        slots(X(0), 262, [0, 10, 20], { w: 100, h: 38, l: 'v', ls: 15, lc: 'ex' }) +
        frag(1, hlb(40, 72, VM, 2, 'g') + [0, 1, 2].map(k => check(X(k) + 50, 252, 'g', 18)).join('') + t(460, 256, 'f accepts each', { s: 14, c: 'g' })) +
        frag(2, hlb(40, 72, VM, 5, 'a') + [0, 1, 2].map(k => arr(X(k) + 50, 302, X(k) + 50, 340, 'a')).join('') +
          slots(X(0), 344, [0, 20, 40], { w: 100, h: 38, c: 'a', vc: 'a', l: 'result', ls: 15, lc: 'a' }) + t(460, 368, 'each a possible f(v[i])', { s: 14, c: 'a' })) +
        frag(3, arr(X(1) + 50, 416, X(1) + 50, 388, 'pf') + t(X(1) + 50, 432, 'j', { a: 'middle', s: 15, m: 1, c: 'pf', w: 700 }) +
          t(640, 300, 'The loop fills result left to right.', { s: 15 }) + t(640, 322, 'Its invariant repeats:', { s: 15, c: 'd' }) + t(640, 344, 'f accepts every element.', { s: 15, c: 'pf' })) +
        frag(4, rs(40, 450, VMT, { s: 14 }) + mk(322, 450, 2, true)) +
        frag(5, term(470, 430, 490, ['error: precondition not satisfied', '13 |  forall|i| #![auto] 0 <= i < v.len() ==> call_req…', '   |  ------------------------------- failed precondition', '36 |  let w = vec_map(&v, double);'], { title: 'with vec![0u8, 10, 200]' }));
    } });

  /* ============ S11 · Closures ============ */
  const CL = ['let double = |x: u8| -> (res: u8)', '    requires 0 <= x < 128', '    ensures res == 2 * x', '{', '    2 * x', '};', 'let v = vec![0u8, 10, 20];', 'let w = vec_map(&v, double);', 'assert(w[2] == 40);'];
  add({ s: 11, ti: 'A closure is a function with a contract', b: '5.12',
    tech: 'Left: a closure double with inline requires / ensures, handed to vec_map (s 15). Right: a small function box with its own contract card. Step 1: an arrow from the card into a vec_map box; ✓ on w[2] == 40. Step 2: red terminal: without its requires, possible arithmetic underflow/overflow under 2 * x. Step 3: red terminal: called directly with 200, Call to non-static function fails to satisfy `callee.requires(args)`. Caption.',
    mo: ['A closure with requires and ensures, inline.', 'Handed to vec_map: verifies.', 'No requires: 2 * x may overflow.', 'Called with 200: callee.requires(args) fails.'],
    vo: "Closures work the same way, with the contract written inline. {s1} Hand this one to vec_map, and everything verifies, just as with a named function. {s2} Leave out its requires clause, and the closure itself fails: two times x might overflow. {s3} Call it directly with two hundred, and the call fails, as for any function value. Inline or named, a function value comes with a card, and every call is checked against it.",
    why: 'Closures carry contracts exactly like named functions.',
    svg: () => hd('A closure is a function with a contract') + rs(40, 76, CL, { s: 15 }) +
      box(430, 96, 330, 186, 'pf', { fo: 0.04 }) + t(446, 120, 'a closure, with its own card', { s: 14, c: 'pf' }) +
      contract(446, 134, '|x: u8| -> (res: u8)', ['0 <= x < 128'], ['res == 2 * x'], { s: 14, w: 298 }) +
      frag(1, arr(764, 190, 806, 190, 'ex') + box(810, 160, 130, 60, 'ex', { fo: 0.08, l: 'vec_map', lm: 1, ls: 15 }) + mk(385, 76, 8, true)) +
      frag(2, term(40, 330, 440, ['error: possible arithmetic underflow/overflow', ' 8 |         2 * x', '   |         ^^^^^', 'verification results:: 1 verified, 1 errors'], { title: 'without its requires' })) +
      frag(3, term(510, 330, 450, ['error: Call to non-static function fails', '       to satisfy `callee.requires(args)`', '13 |     let z = double(200);', '   |             ^^^^^^^^^^^'], { title: 'called directly with 200' })) +
      frag(3, t(500, 505, 'Inline or named, a function value comes with a card, and every call is checked against it.', { a: 'middle', s: 17, c: 'pf', w: 700 })) });

  const AK = ['fn add_k(v: &Vec<u8>, k: u8) -> (w: Vec<u8>)', '    requires forall|i: int| 0 <= i < v.len() ==> v[i] + k <= 255,', '    ensures w.len() == v.len(), forall|i: int| #![auto] 0 <= i < v.len() ==> w[i] == v[i] + k,', '{', '    vec_map(v, |x: u8| -> (y: u8)', '        requires x + k <= 255', '        ensures y == x + k', '    { x + k })', '}'];
  add({ s: 11, ti: 'Capture', b: '5.12',
    tech: 'Top: add_k (s 14): a closure that captures k. Step 1: gold rings on the parameter k and on the k in the closure’s requires / ensures, a gold curve between them; ✓ "verifies"; caption about frozen values. Step 2: a table FnOnce / FnMut / Fn with columns may call · may capture · in Verus: moves ✓, mutable borrows ✗, shared borrows ✓. Step 3: red terminal for a closure doing count = count + 1.',
    mo: ['A closure that captures k.', 'Captured values are frozen: the contract uses k.', 'FnOnce, FnMut, Fn: moves and shared borrows ✓.', 'Capturing a mutable borrow: not supported.'],
    vo: "Closures can capture variables. add_k's closure picks up k from the enclosing function, and its contract uses k. {s1} A captured value is frozen when the closure is made, so the contract can treat it as a constant. This verifies. {s2} Rust's closure traits differ in what they may capture. FnOnce may move, FnMut may borrow mutably, and Fn borrows immutably. Verus handles moves and shared borrows. {s3} But not mutable ones: a closure that bumps a counter outside itself is rejected.",
    why: 'What a closure may capture, and what Verus supports.',
    svg: () => {
      const ring2 = (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="${col('a')}" stroke-width="2"/>`;
      const kx0 = CX(40, 22) + 4, kx5 = CX(40, 21) + 4, kx6 = CX(40, 25) + 4;
      const ROW = (y, a, b, c, ok) => t(60, y, a, { s: 15, m: 1, w: 700 }) + t(200, y, b, { s: 15 }) + t(450, y, c, { s: 15 }) + (ok ? check : cross)(720, y + 2, ok ? 'g' : 'r', 20) + t(740, y, ok ? 'supported' : 'not supported', { s: 15, c: ok ? 'g' : 'r' });
      return hd('Capture') + rs(40, 72, AK, { s: 14 }) +
        frag(1, ring2(kx0, LY(72, 0)) + ring2(kx5, LY(72, 5)) + ring2(kx6, LY(72, 6)) + path(`M${kx0 + 8} ${LY(72, 0) + 8} C ${kx0 + 80} ${LY(72, 2) + 10}, ${kx5 + 60} ${LY(72, 4)}, ${kx5 + 10} ${LY(72, 5) - 8}`, 'a', { sw: 2, dash: 1 }) +
          check(560, LY(72, 6) + 7, 'g', 22) + t(578, LY(72, 6) + 5, 'verifies', { s: 15, c: 'g', w: 700 }) +
          t(40, 300, 'A captured value is frozen when the closure is made, so its contract can use it like a constant.', { s: 16, c: 'a' })) +
        frag(2, t(60, 336, 'trait', { s: 13, c: 'd' }) + t(200, 336, 'may be called', { s: 13, c: 'd' }) + t(450, 336, 'may capture by', { s: 13, c: 'd' }) + t(720, 336, 'in Verus', { s: 13, c: 'd' }) + line(40, 344, 960, 344, 'k') +
          ROW(368, 'FnOnce', 'once', 'move', 1) + ROW(396, 'FnMut', 'many times, via &mut', 'mutable borrow', 0) + ROW(424, 'Fn', 'many times, via &', 'shared borrow', 1)) +
        frag(3, term(40, 448, 920, ['error: Verus does not currently support closures capturing a mutable reference for variables of any mode', ' 7 |         count = count + 1;', '   |         ^^^^^^^^^^^^^^^^^']));
    } });

  /* ============ S12 · Strings ============ */
  const SO = ['let x = "hello world";', 'assert(x@.len() == 11);'];
  const SR = ['let x = "hello world";', 'proof {', '    reveal_strlit("hello world");', '}', 'assert(x@.len() == 11);', 'let val = x.get_char(0);', "assert('h' == val);"];
  const SE = ['let x = "hello world";', 'let y = "hello world";', 'assert(x@ == y@);'];
  add({ s: 12, ti: 'Strings', b: '5.13',
    tech: 'Left: three small cards (s 15). Right: "hello world" as a sealed lilac packet, x@ : Seq<char>. Step 1: ✗ on assert(x@.len() == 11) in the first card. Step 2: the reveal card; the packet unseals into eleven character cells, "11"; ✓ on its length assert. Step 3: the h cell lights gold, ✓ on assert(\'h\' == val). Step 4: the third card, two sealed packets with ==, ✓; caption on ASCII.',
    mo: ['A string literal: sealed.', 'Its length can’t be proved.', 'reveal_strlit unseals it: 11 chars.', 'get_char(0) is h.', 'Equal literals: equal without opening.'],
    vo: "Last, strings. A string's view is a sequence of chars, but a literal is sealed by default. {s1} So Verus can't prove hello world has eleven characters. {s2} Reveal the literal, and it unseals: the length is eleven. {s3} And get_char of zero is h. {s4} But two equal literals are equal without opening either. Literals stay sealed until a proof needs what's inside.",
    why: 'A one-frame coda: string literals are opaque until revealed.',
    svg: () => {
      const pk = (x, y, w) => box(x, y, w, 40, 'sp', { fo: 0.14, rx: 6 }) + t(x + 14, y + 26, '"hello world"', { s: 16, m: 1, c: 'st' }) + `<circle cx="${x + w - 22}" cy="${y + 20}" r="10" fill="${col('a')}" fill-opacity=".7"/>`;
      return hd('Strings') + rs(40, 76, SO, { s: 15 }) + pk(470, 84, 250) + t(735, 109, 'x@ : Seq<char>', { s: 15, m: 1, c: 'sp' }) +
        frag(1, mk(300, 76, 1, false, '', 15)) +
        frag(2, rs(40, 160, SR, { s: 15 }) + mk(360, 160, 4, true, '', 15) +
          [...'hello world'].map((ch, k) => box(470 + k * 42, 170, 38, 40, k === 0 ? 'sp' : 'sp', { fo: 0.08, rx: 4, sw: 1.5 }) + t(489 + k * 42, 196, ch === ' ' ? '␣' : ch, { a: 'middle', s: 17, m: 1, c: 'st' })).join('') +
          t(470, 236, 'reveal_strlit: 11 chars', { s: 15, c: 'sp' })) +
        frag(3, box(470, 170, 38, 40, 'a', { fo: 0.3, rx: 4, sw: 2 }) + t(489, 196, 'h', { a: 'middle', s: 17, m: 1, c: 'a', w: 700 }) + t(470, 262, "get_char(0) == 'h'", { s: 15, m: 1, c: 'a' }) + mk(360, 160, 6, true, '', 15)) +
        frag(4, rs(40, 368, SE, { s: 15 }) + mk(250, 368, 2, true, '', 15) + pk(470, 372, 230) + pk(470, 424, 230) + t(720, 422, '==', { s: 20, m: 1, c: 'g', w: 700 }) + check(770, 426, 'g', 24) +
          t(40, 500, 'Literals stay sealed until a proof needs what’s inside.', { s: 17, c: 'sp', w: 700 }) + t(40, 526, 'ASCII strings: is_ascii() unlocks cheap slicing (substring_ascii).', { s: 15, c: 'd' }));
    } });

  /* ============ S13 · Outro ============ */
  add({ s: 13, ti: 'Recap', b: '5.14',
    tech: 'Right: the envelope final(ret) wired into final(pair), from the opening. Left: four lines build, each with a colour chip. Step 5: the E0502 box, faint, with the tease. Step 6: the end card band.',
    mo: ['The Rust you already write, with contracts.', '&mut has two moments.', 'Loops forget borrows too.', 'Traits carry contracts.', 'Functions as values carry contracts.', 'Beyond the borrow checker: unsafe.', 'End card.'],
    vo: "So, the Rust you already write, with contracts. {s1} A mutable reference has two moments, old and final, and a function that hands out a borrow promises where its final value lands. {s2} Loops forget borrows too: after_borrow in an invariant carries the connection. {s3} Traits carry contracts: impls may promise more, never demand more, and generic callers see only the trait's. {s4} Functions as values carry contracts: call_requires for what f accepts, call_ensures for what comes back. {s5} Some Rust gets past the borrow checker only with unsafe: raw pointers, shared memory, threads. There, the proof must track who owns what. {s6} A caller sees only the contract it can name. So name it.",
    why: 'The four ideas, and a true one-line tease.',
    svg: () => {
      const L = (f, y, c, head, body) => frag(f, rect(40, y - 18, 8, 46, c, 0.9, { rx: 3 }) + t(62, y, head, { s: 18, w: 800, c }) + t(62, y + 24, body, { s: 15 }));
      return hd('In short') +
        slots(800, 196, [null, 20], { w: 64, h: 42, l: '', c: 'sp', dash: [1, 0] }) + env(832, 217, { w: 38, h: 26 }) + t(864, 266, 'final(pair)', { a: 'middle', s: 13, m: 1, c: 'sp' }) +
        L(1, 108, 'sp', '&mut has two moments', 'old going in, final at the end; a returned borrow says where its final value lands') +
        L(2, 186, 'pf', 'Loops forget borrows too', 'after_borrow in an invariant carries the connection; done = nothing can write again') +
        L(3, 264, 'ex', 'Traits carry contracts', 'every impl keeps them, may promise more, never demand more; generic callers see the trait’s') +
        L(4, 342, 'a', 'Functions as values carry contracts', 'call_requires: what f accepts · call_ensures: what it may return · closures: inline') +
        frag(5, g(term(40, 400, 520, ['error[E0502]: cannot borrow `(Verus spec x)` as immutable …']), { op: 0.55 }) +
          t(40, 476, 'Some Rust gets past the borrow checker only with unsafe: raw pointers,', { s: 17 }) +
          t(40, 500, 'shared memory, threads. There, the proof has to track who owns what.', { s: 17, c: 'd' })) +
        frag(6, titleBand());
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
