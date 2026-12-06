/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 1)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from.
   Code and Kani output: checked with Kani 0.68.0 (CBMC 6.11.0). The round_up file was re-run as round_up.rs,
   so its check numbers differ from the outline's 01_round_up.rs run (Check 2 is the add overflow there). */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, check, cross, ring, rs, tty, panel, trust, cbmc, verdict, code, note, col, n1, hl } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'A proof harness', fam: 'pf' },
    { id: 'S2', name: 'Running Kani', fam: 'z' },
    { id: 'S3', name: 'Reading a report', fam: 'ok' },
    { id: 'S4', name: 'Four results', fam: 'er' },
    { id: 'S5', name: 'Cover properties', fam: 'sp' },
    { id: 'S6', name: 'The summary', fam: 'a' },
    { id: 'S7', name: 'Outro', fam: 'in' },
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
  const BG = '#111318';
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.rx || 0}" fill="${col(c)}" fill-opacity="${fo}"${o.sw ? ` stroke="${col(o.sc || c)}" stroke-width="${o.sw}"` : ''}${o.dash ? ' stroke-dasharray="6 5"' : ''}/>`;
  const path = (d, c, o = {}) => `<path d="${d}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.2}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>`;
  const oval = (cx, cy, rx, ry, c, o = {}) => `<ellipse cx="${n1(cx)}" cy="${n1(cy)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="none" stroke="${col(c)}" stroke-width="${o.sw || 2.5}"${o.dash ? ' stroke-dasharray="6 5"' : ''}/>`;
  const dot = (x, y, r, c, op = 1) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${col(c)}" fill-opacity="${op}"/>`;
  // code-card geometry (rs): centre y and baseline of line i, x of column c
  const LY = (y, i, s = 14) => n1(y + 9 + i * s * 1.5 + s * 0.75);
  const BL = (y, i, s = 14) => n1(y + 9 + s + i * s * 1.5);
  const CX = (x, c, s = 14) => n1(x + 16 + c * s * 0.6);
  // a highlight bar behind line i of a code card
  const hlb = (x, y, lines, i, c, s = 14) => rs(x, y, lines, { s, only: 'hl', hl: [i], hc: c });
  // a coloured underline under columns c0 … c0+n of line i
  const ul = (x, y, i, c0, n, s = 14, c = 'r') => line(CX(x, c0, s), BL(y, i, s) + 4, CX(x, c0 + n, s), BL(y, i, s) + 4, c, { sw: 2.5 });
  // a terminal sized to its rows
  const TT = (x, y, w, rows, o = {}) => { const s = o.s || 13; return tty(x, y, w, n1(30 + rows.length * s * 1.45 + 12), rows, { ...o, s }); };
  const DIM = s => [[s, 'd']];
  const VER = ok => [['VERIFICATION:- ', 'p'], [ok ? 'SUCCESSFUL' : 'FAILED', ok ? 'g' : 'r']];
  const ST = (k, c) => [['   - Status: ', 'p'], [k, c]];
  // status colour
  const stc = st => ['SUCCESS', 'SATISFIED', 'SUCCESSFUL'].includes(st) ? 'g' : ['FAILURE', 'UNSATISFIABLE', 'FAILED'].includes(st) ? 'r' : 'a';
  // one check as a tag: its name (dim) over its description, the status at the right
  const tag = (x, y, w, name, desc, st) => box(x, y, w, 44, stc(st), { fo: 0.06, rx: 8, sw: 1.5 }) +
    t(x + 12, y + 17, name, { s: 13, m: 1, c: 'd' }) + t(x + 12, y + 36, desc, { s: 14, m: 1 }) + verdict(x + w - 32 - st.length * 7.8, y + 28, st, { ls: 13 });
  // pseudo-random dots: the cloud of every possible value
  const rnd = seed => { let s = seed; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); };
  const cloud = (x, y, w, h, n, o = {}) => { const R = rnd(o.seed || 7); let s = ''; for (let i = 0; i < n; i++) s += dot(x + R() * w, y + R() * h, o.r || 2.4, o.c || 'sp', o.op || 0.7); return s; };
  const stream = (x1, y1, x2, y2, n, spread, o = {}) => {
    const R = rnd(o.seed || 3); let s = '';
    for (let i = 0; i < n; i++) { const u = R(), j = (R() - 0.5) * 2 * spread * (1 - u * 0.85); s += dot(x1 + (x2 - x1) * u, y1 + (y2 - y1) * u + j, o.r || 2.3, o.c || 'sp', o.op || 0.75); }
    return s;
  };
  // a file and a package
  const fileIc = (x, y, label, c = 'ex') => path(`M ${x} ${y} h 40 l 16 16 v 56 h -56 Z`, c, { fill: c, fo: 0.12, sw: 2 }) + path(`M ${x + 40} ${y} v 16 h 16`, c, { sw: 2 }) +
    (label ? t(x + 28, y + 94, label, { a: 'middle', s: 14, m: 1 }) : '');
  const folderIc = (x, y, w, h, c = 'ex') => path(`M ${x} ${y} h ${n1(w * 0.36)} l 10 12 h ${n1(w * 0.64 - 10)} v ${h - 12} h ${-w} Z`, c, { fill: c, fo: 0.1, sw: 2 });
  // the checker with its solver inside
  const machine = (x, y, w = 150, h = 80) => box(x, y, w, h, 's', { fo: 0.16, rx: 12, sw: 2.5 }) + t(x + 14, y + 28, 'CBMC', { s: 20, c: 's', w: 800 }) +
    box(x + w - 66, y + h - 42, 52, 30, 's', { fo: 0.28, rx: 6, l: 'SAT', ls: 13 });
  // the title band
  const titleCard = () => rect(0, 196, 1000, 160, BG, 0.96) + t(500, 282, 'Read the Verdict', { a: 'middle', s: 58, w: 800 }) +
    t(500, 324, 'Model-Checked Rust · video 1 of 5', { a: 'middle', s: 18, c: 'd' });

  /* ---------------- shared code (all of it run with Kani 0.68.0) ---------------- */
  const RU0 = ['/// Round `x` up to the next multiple of `align`.', 'fn round_up(x: u32, align: u32) -> u32 {', '    (x + align - 1) / align * align', '}'];
  const RU = RU0.slice(1);
  const TEST = ['#[test]', 'fn rounds_up() {', '    assert_eq!(round_up(10, 8), 16);', '    assert_eq!(round_up(16, 8), 16);', '}'];
  const HAR = ['#[kani::proof]', 'fn check_round_up() {', '    let x: u32 = kani::any();', '    let align: u32 = kani::any();', '    let r = round_up(x, align);', '    assert!(r >= x);', '}'];
  const FIXED = ['fn round_up(x: u32, align: u32) -> Option<u32> {', '    if align == 0 {', '        return None;', '    }', '    Some(x.checked_add(align - 1)? / align * align)', '}', '',
    '#[kani::proof]', 'fn check_round_up() {', '    let x: u32 = kani::any();', '    let align: u32 = kani::any();', '    if let Some(r) = round_up(x, align) {', '        assert!(r >= x);', '        assert!(r - x < align);', '    }', '}'];
  const SMALL = ['#[kani::proof]', 'fn check_round_up_small() {', '    let x: u32 = kani::any();', '    let align: u32 = kani::any();', '    kani::assume(align > 0 && align < 8);', '    kani::assume(x < 100 && x > 1000);', '    let r = round_up(x, align);', '    assert!(r >= x);', '}'];

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'It passes its test', b: '1.1',
    tech: 'A plain, uncoloured editor card (round_up.rs): round_up with its doc comment, and a #[test] with two cases. Step 1: a terminal "cargo test … ok", a big green tick, "Ship it?". Step 2: the cloud motif, first appearance: two lilac streams labelled x: u32 and align: u32 pour into a blue round_up box; a counter "4,294,967,296 × 4,294,967,296 pairs". Step 3: a caption right of the box: a test tries the inputs you think of; Kani checks all of them.',
    mo: ['A small function and its test.', 'The test passes.', 'Every pair of inputs.', 'A test tries the ones you think of.'],
    vo: "Here's a small Rust function. round_up rounds x up to the next multiple of align: ten rounds up to sixteen, and sixteen stays sixteen. {s1} A test checks both cases, and it passes. Ship it? {s2} Look at what goes in, though. x can be any u32, and so can align. That's over four billion values each, so about eighteen billion billion pairs. The test tried two. {s3} A test tries the inputs you think of. This video is about a tool that checks all of them.",
    why: 'A familiar starting point: tested code, and how little of its input the test saw.',
    svg: () => hd('A function and its test') +
      code(40, 84, [...RU0, '', ...TEST], 'p', { s: 15, title: 'round_up.rs' }) +
      frag(1, TT(560, 84, 316, ['$ cargo test', [['test rounds_up ... ', 'p'], ['ok', 'g']], [['test result: ', 'p'], ['ok', 'g'], ['. 1 passed; …', 'p']]], { s: 14, title: 'terminal' }) +
        check(640, 262, 'g', 48) + t(680, 252, 'Ship it?', { s: 22, w: 700 })) +
      frag(2, t(40, 394, 'x: u32', { s: 16, m: 1, c: 'sp' }) + t(40, 474, 'align: u32', { s: 16, m: 1, c: 'sp' }) +
        stream(150, 388, 592, 420, 170, 26, { seed: 5 }) + stream(150, 468, 592, 444, 170, 26, { seed: 11 }) +
        box(598, 400, 150, 64, 'ex', { l: 'round_up', lm: 1, ls: 18, fo: 0.12 }) +
        t(40, 534, '4,294,967,296 × 4,294,967,296 pairs', { s: 18, m: 1, c: 'sp' })) +
      frag(3, t(776, 414, 'A test tries the inputs', { s: 15 }) + t(776, 434, 'you think of.', { s: 15 }) +
        t(776, 470, 'Kani checks', { s: 19, w: 700, c: 'pf' }) + t(776, 494, 'all of them.', { s: 19, w: 700, c: 'pf' })) });

  add({ s: 0, ti: 'Kani checks every input', b: '1.1',
    tech: 'round_up (blue bars) at top left. Step 1: the teal proof harness types in below it, kani::any() in teal. Step 2: a terminal "$ kani round_up.rs / Checking harness check_round_up..." and the slate CBMC box with an arrow from the harness. Step 3: red stamp VERIFICATION:- FAILED beside the box; a terminal slides out with " ** 3 of 7 failed" and the three Failed Checks lines (add overflow, subtract overflow, divide by zero), real output, File lines cut. Step 4: a lilac cloud under the harness; one dot turns red and is held up: align = 0, divide by zero. Step 5: the title band: Read the Verdict · Model-Checked Rust · video 1 of 5.',
    mo: ['The function.', 'A proof harness.', 'kani round_up.rs: into CBMC.', 'VERIFICATION:- FAILED, three ways.', 'One red value: align = 0.', 'Read the Verdict · video 1 of 5.'],
    vo: "That tool is Kani. {s1} Below the test, write a proof harness. It looks like a test, but x and align come from kani any, which stands for every u32 at once. It calls round_up and asserts the result is at least x. {s2} Run kani on the file. Kani hands the harness, and the code it calls, to a checker called CBMC. {s3} A few seconds later: verification failed. Three things can go wrong in that one line: an add that overflows, a subtract that overflows, and a divide by zero. {s4} Here's one input that does it: align equals zero. You wrote no check for any of these. Kani found all three, without running the code. {s5} This video is about reading what Kani tells you.",
    why: 'Shows what Kani adds over a test, and names the video.',
    svg: () => hd('Every input at once') +
      rs(40, 84, RU0, { s: 14, gut: ' eee' }) +
      frag(1, rs(40, 218, HAR, { s: 14, gut: 'hhhhhhh', title: 'a proof harness' })) +
      frag(2, TT(520, 84, 360, ['$ kani round_up.rs', 'Checking harness check_round_up...', DIM('…')], { s: 14 }) +
        arr(356, 300, 532, 262, 'd') + cbmc(540, 214, { w: 130, h: 80 })) +
      frag(3, stamp(818, 254, 'VERIFICATION:- FAILED', 'r', { s: 16 }) +
        TT(520, 318, 440, [' ** 3 of 7 failed', [['Failed Checks: attempt to add with overflow', 'r']], [['Failed Checks: attempt to subtract with overflow', 'r']], [['Failed Checks: attempt to divide by zero', 'r']]], { s: 13 })) +
      frag(4, cloud(40, 408, 300, 110, 150, { seed: 21 }) + dot(240, 470, 7, 'r') + `<circle cx="240" cy="470" r="13" fill="none" stroke="${col('r')}" stroke-width="2"/>` +
        line(253, 470, 350, 470, 'r', { sw: 2 }) + t(358, 466, 'align = 0', { s: 20, m: 1, c: 'r', w: 700 }) + cap(358, 490, 'attempt to divide by zero', { s: 14, m: 1 })) +
      frag(5, titleCard()) });

  /* ============ S1 · A proof harness ============ */
  add({ s: 1, ti: 'A harness looks like a test', b: '1.2',
    tech: 'Side by side: left, the #[test] (blue border); right, the #[kani::proof] harness (teal border, teal gutter). Step 1: under the test, a number line with two blue dots: "two inputs, chosen by you"; under the harness, the same line covered by the lilac cloud: "every x, every align". Step 2: two mapping rows: #[test] → cargo test runs every test; #[kani::proof] → Kani checks every harness. Step 3: the closing line in teal.',
    mo: ['A test and a harness.', 'Two inputs, or all of them.', 'cargo test finds tests; Kani finds harnesses.', 'A test whose inputs are every value.'],
    vo: "Put the two side by side. On the left, a test, marked with the test attribute. On the right, a proof harness, marked with the kani proof attribute. Same shape: set up some inputs, call the code, assert something. {s1} The difference is where the inputs come from. The test picks two values of x. The harness takes x from kani any, so it covers every u32 there is. {s2} And just as cargo test finds and runs every test in a crate, Kani finds every harness, and checks it. {s3} A harness is a test whose inputs are every value.",
    why: 'Anchors the harness in something every Rust programmer already writes.',
    svg: () => hd('A harness looks like a test') +
      rs(40, 104, TEST, { s: 15, bc: 'ex', title: 'a test' }) + rs(520, 104, HAR, { s: 15, bc: 'pf', gut: 'hhhhhhh', title: 'a proof harness' }) +
      frag(1, line(40, 330, 440, 330, 'd') + dot(66, 330, 6, 'ex') + dot(78, 330, 6, 'ex') + cap(40, 362, 'x = 10, x = 16: two inputs, chosen by you', { s: 15 }) +
        line(520, 330, 960, 330, 'd') + cloud(520, 316, 440, 28, 260, { seed: 9 }) + cap(520, 362, 'every x, every align: all of them at once', { s: 15, c: 'sp' })) +
      frag(2, t(40, 418, '#[test]', { s: 17, m: 1, c: 'ex' }) + t(230, 418, '→  cargo test finds every test and runs it', { s: 18 }) +
        t(40, 456, '#[kani::proof]', { s: 17, m: 1, c: 'pf' }) + t(230, 456, '→  Kani finds every harness and checks it', { s: 18 })) +
      frag(3, t(500, 520, 'A harness is a test whose inputs are every value.', { a: 'middle', s: 24, w: 700, c: 'pf' })) });

  add({ s: 1, ti: 'kani::any(): every value at once', b: '1.2',
    tech: 'One line, 18 px: let align: u32 = kani::any();. Step 1: a lilac fan from kani::any() spreads over the whole u32 range, 0 … 4,294,967,295. Step 2: the caption "Not a random value: every value, at once." Step 3: two rows: a property test (a few dozen scattered dots) and kani::any() (the full bar). Step 4: the pipeline: harness + the code it calls → one logical question (amber) → CBMC with its SAT box → ✓ no input breaks it / ✗ here is one that does.',
    mo: ['kani::any()', 'Every u32.', 'Not a random value.', 'Sampling versus all of them.', 'One question for a solver.'],
    vo: "Look closer at kani any. {s1} It doesn't pick a number. The value it returns stands for every u32 at once, from zero up to the largest. {s2} Not a random value. Every value. {s3} If you've used property testing, this is the difference. A property test runs your code on a few hundred random inputs. Kani doesn't sample. {s4} In fact, it doesn't run the code at all. It turns the harness, and everything it calls, into one big logical question, and a solver inside CBMC answers it. The answer is either: no input breaks it. Or: here's one that does.",
    why: 'The one idea everything else rests on: a nondeterministic value is all values.',
    svg: () => {
      const ox = CX(328, 23, 18), x0 = 80, x1 = 920;
      let fan = '';
      for (let k = 0; k < 25; k++) fan += line(ox, 134, x0 + k * (x1 - x0) / 24, 204, 'sp', { sw: 1.2, op: 0.45 });
      let samp = ''; const R = rnd(31);
      for (let k = 0; k < 40; k++) samp += dot(240 + R() * 680, 330 + (R() - 0.5) * 8, 3, 'ex', 0.9);
      return hd('kani::any(): every value at once') + rs(328, 84, ['let align: u32 = kani::any();'], { s: 18, gut: 'h' }) +
        frag(1, fan + rect(x0, 204, x1 - x0, 16, 'sp', 0.55, { rx: 4 }) + t(x0, 242, '0', { s: 14, m: 1, c: 'd' }) + t(x1, 242, '4,294,967,295', { a: 'end', s: 14, m: 1, c: 'd' })) +
        frag(2, t(500, 280, 'Not a random value: every value, at once.', { a: 'middle', s: 22, c: 'sp', w: 700 })) +
        frag(3, t(40, 335, 'a property test', { s: 16 }) + line(240, 330, 920, 330, 'k') + samp +
          t(40, 375, 'kani::any()', { s: 16, m: 1, c: 'pf' }) + rect(240, 364, 680, 14, 'sp', 0.55, { rx: 4 })) +
        frag(4, box(40, 424, 200, 72, 'pf', { fo: 0.08 }) + t(140, 455, 'the harness +', { a: 'middle', s: 15 }) + t(140, 476, 'the code it calls', { a: 'middle', s: 15 }) +
          arr(246, 460, 282, 460) + box(288, 424, 170, 72, 'a', { fo: 0.08 }) + t(373, 455, 'one logical', { a: 'middle', s: 15 }) + t(373, 476, 'question', { a: 'middle', s: 15 }) +
          arr(464, 460, 500, 460) + machine(506, 420, 160, 80) + arr(672, 460, 706, 460) +
          verdict(722, 446, 'SUCCESS', { l: 'no input breaks it', ls: 15 }) + verdict(722, 486, 'FAILURE', { l: 'here is one that does', ls: 15 }));
    } });

  const TAGS5 = [
    [1, 7, 'round_up.assertion.1', '"attempt to add with overflow"', 'FAILURE'],
    [2, 15, 'round_up.assertion.2', '"attempt to subtract with overflow"', 'FAILURE'],
    [3, 20, 'round_up.assertion.3', '"attempt to divide by zero"', 'FAILURE'],
    [3, 20, 'round_up.arithmetic_overflow.1', '"attempt to divide by zero"', 'SUCCESS'],
    [3, 20, 'round_up.division-by-zero.1', '"division by zero"', 'SUCCESS'],
    [4, 28, 'round_up.assertion.4', '"attempt to multiply with overflow"', 'SUCCESS'],
    [5, -1, 'check_round_up.assertion.1', '"assertion failed: r >= x"', 'SUCCESS'],
  ];
  add({ s: 1, ti: 'What gets checked', b: '1.2',
    tech: 'round_up’s body at 18 px (blue) above the harness (teal). Right: a stack of check tags, real names and descriptions from the run, each with its status. Step 1: + underlined amber, tag add overflow ✗. Step 2: -, subtract overflow ✗. Step 3: /, three division checks (one ✗, two ✓). Step 4: *, multiply overflow ✓. Step 5: the harness’s assert! glows, its tag ✓; a caption "7 checks · 3 fail · yours holds". Step 6: a slate band: a check wherever Rust could panic, listed; the harness passes only if every check does.',
    mo: ['One line of arithmetic, one assert.', '+ can overflow.', '- can overflow.', '/ can divide by zero.', '* can overflow (it never does here).', 'Your assert: holds.', 'Every possible panic is a check.'],
    vo: "So where did three failures come from, when the harness has just one assert? {s1} Kani adds a check of its own wherever Rust could panic. The plus can overflow. {s2} So can the minus. {s3} The divide can divide by zero, and it gets a few checks of its own. {s4} The multiply could overflow too, though here it never does. {s5} And then there's your assert. Seven checks in all. Three fail. The rest hold, including yours: whenever round_up returns at all, the result is at least x. {s6} So: arithmetic overflow, division by zero, an index out of bounds, an unwrap on None, and your own asserts. Each one becomes a check, and the harness passes only if every check does.",
    why: 'Kani checks more than you wrote: the source of every status that follows.',
    svg: () => {
      const y0 = 84, s = 18, hy = 224;
      return hd('What gets checked') + rs(40, y0, RU, { s, gut: 'eee' }) + rs(40, hy, HAR, { s: 14, gut: 'hhhhhhh' }) +
        TAGS5.map(([f, c, name, desc, st], k) => frag(f, (c >= 0 && (k === 0 || TAGS5[k - 1][1] !== c) ? ul(40, y0, 1, c, 1, s, 'a') : '') +
          (c < 0 ? hlb(40, hy, HAR, 5, 'pf') : '') + tag(520, 112 + k * 47, 440, name, desc, st))).join('') +
        frag(5, t(40, 414, '7 checks · {r|3 fail} · {g|your assert holds}', { s: 17, w: 700 })) +
        frag(6, box(40, 452, 920, 84, 's', { fo: 0.05 }) + t(60, 480, 'A check wherever Rust could panic:', { s: 17, w: 700 }) +
          t(60, 505, '{a|arithmetic overflow} · {a|division by zero} · {a|index out of bounds} · {a|unwrap on None} · {pf|your own asserts}', { s: 16 }) +
          t(60, 527, 'The harness passes only if every check does.', { s: 15, c: 'p' }));
    } });

  add({ s: 1, ti: 'Fix it, then narrow it', b: '1.2',
    tech: 'Left: the fixed round_up returning Option<u32> (None for align == 0, checked_add + ?) and its harness asserting r >= x and r - x < align. Step 1: terminal " ** 0 of 13 failed / VERIFICATION:- SUCCESSFUL" and a green stamp. Step 2: r - x underlined; note: its own subtract-overflow check, SUCCESS. Step 3: a gold card kani::assume(align > 0 && align < 8); the align bar fades and seven gold dots remain (1 … 7). Step 4: a gold band on loop bounds.',
    mo: ['The fixed version.', '0 of 13 failed: SUCCESSFUL.', 'r - x gets its own check.', 'kani::assume narrows the cloud.', 'Loops: unrolled up to a bound.'],
    vo: "Here's a fixed version. It returns an Option: None if align is zero, or if the add would overflow. The harness asserts only when there's a result, and adds a second claim: r minus x is less than align. {s1} Run Kani again. Thirteen checks, none failed: verification successful. {s2} The new subtraction, r minus x, got an overflow check of its own, and it passed. {s3} There's another way to rule inputs out: kani assume. It keeps only the executions where its condition is true. Assume align is between one and seven, and the cloud of align values shrinks to seven. Only inputs that get past an assume are checked. {s4} One more limit: loops. Kani unrolls them up to a bound you can set, and it tells you when the bound wasn't enough.",
    why: 'Green for the right reason, then the two tools that limit what is checked: assume and the loop bound.',
    svg: () => {
      const y = 80, X0 = 600, X1 = 950;
      return hd('Fix it, then narrow it') + rs(40, y, FIXED, { s: 14, gut: 'eeeeee hhhhhhhhh' }) +
        frag(1, TT(520, 80, 360, ['$ kani round_up.rs', DIM('…'), ' ** 0 of 13 failed', VER(1)], { s: 14 }) + stamp(740, 236, 'VERIFICATION:- SUCCESSFUL', 'g', { s: 15 })) +
        frag(2, ul(40, y, 13, 16, 5, 14, 'pf') + t(520, 290, 'r - x: its own check, "attempt to', { s: 14, m: 1, c: 'p' }) + t(520, 310, 'subtract with overflow": ', { s: 14, m: 1, c: 'p' }) + verdict(737, 310, 'SUCCESS', { s: 16, ls: 14 })) +
        frag(3, rs(520, 336, ['let align: u32 = kani::any();', 'a|kani::assume(align > 0 && align < 8);'], { s: 14, gut: 'ha' }) +
          t(520, 432, 'align', { s: 14, m: 1, c: 'sp' }) + rect(X0, 424, X1 - X0, 10, 'sp', 0.12, { rx: 3 }) +
          [1, 2, 3, 4, 5, 6, 7].map(v => dot(X0 + 8 + (v - 1) * 13, 429, 4.5, 'a')).join('') + cap(X0 + 104, 434, '1 … 7: all that is left', { s: 14, c: 'a' })) +
        frag(4, box(40, 468, 920, 66, 'a', { fo: 0.06 }) + t(60, 496, 'Loops are unrolled up to a bound you set.', { s: 18, w: 700, c: 'a' }) +
          t(60, 520, '#[kani::unwind(n)]  ·  --default-unwind <n>  ·  Kani tells you when the bound was too small', { s: 14, m: 1, c: 'p' }));
    } });

  /* ============ S2 · Running Kani ============ */
  add({ s: 2, ti: 'One file, or a whole package', b: '1.3',
    tech: 'A slate strip at the top with the two install commands (dim). Step 1: left, a file icon and "kani round_up.rs": one file, every harness in it. Step 2: right, a package (folder with Cargo.toml and src/) and "cargo kani", with a faint "cargo test" behind it: a whole package, dependencies included. Step 3: a full-width terminal from the align package: two harnesses checked, names with their module path, "Complete - 2 successfully verified harnesses, 0 failures, 2 total."',
    mo: ['Kani installs as a cargo plugin.', 'kani FILE.rs: one file.', 'cargo kani: a package.', 'Every harness, by its module path.'],
    vo: "Kani installs as a cargo plugin, with two commands. {s1} Then there are two ways to run it. kani on a single file builds that file and checks every harness in it. Handy for small examples. {s2} For a real project, run cargo kani in the package. It works like cargo test: it builds the crate with its dependencies, and it finds every harness instead of every test. {s3} In this package it found two harnesses, both inside a module called verification, so their names carry the module path. Two verified, no failures.",
    why: 'The two commands, mapped onto what a Rust programmer already runs.',
    svg: () => hd('One file, or a whole package') +
      box(40, 70, 820, 38, 's', { fo: 0.05, rx: 8 }) + t(56, 95, 'install:', { s: 14, c: 'd' }) + t(124, 95, 'cargo install --locked kani-verifier   ·   cargo kani setup', { s: 15, m: 1, c: 'p' }) +
      frag(1, fileIc(64, 140, 'round_up.rs') + t(150, 168, 'kani round_up.rs', { s: 20, m: 1, c: 'pf', w: 700 }) +
        t(150, 200, 'one file, every harness in it', { s: 16 }) + cap(150, 224, 'small examples, learning', { s: 15 })) +
      frag(2, folderIc(530, 146, 76, 60) + t(568, 228, 'Cargo.toml', { a: 'middle', s: 13, m: 1, c: 'd' }) + t(568, 246, 'src/', { a: 'middle', s: 13, m: 1, c: 'd' }) +
        t(636, 156, 'cargo test', { s: 18, m: 1, c: 'd', op: 0.35 }) + t(626, 176, 'cargo kani', { s: 20, m: 1, c: 'pf', w: 700 }) +
        t(626, 208, 'a whole package, dependencies included', { s: 16 }) + cap(626, 232, 'the way to run it on a real project', { s: 15 })) +
      frag(3, TT(40, 290, 920, ['$ cargo kani', 'Checking harness verification::check_align_one...', DIM('…'), 'Checking harness verification::check_round_up...', DIM('…'),
        [['Complete - ', 'p'], ['2 successfully verified harnesses, 0 failures, 2 total.', 'g']]], { s: 14 }) +
        cap(40, 500, 'Harness names carry their module path: verification::check_round_up.', { s: 15 })) });

  const LIB = ['pub fn round_up(x: u32, align: u32) -> Option<u32> { … }', '', '#[cfg(test)]', 'mod tests {', '    use super::*;', '    #[test]', '    fn rounds_up() { … }', '}', '',
    '#[cfg(kani)]', 'mod verification {', '    use super::*;', '    #[kani::proof]', '    fn check_round_up() { … }', '    #[kani::proof]', '    fn check_align_one() { … }', '}'];
  add({ s: 2, ti: 'Where harnesses live', b: '1.3',
    tech: 'Left: src/lib.rs of the align package (bodies folded as { … }): blue round_up, a #[cfg(test)] mod tests, a teal #[cfg(kani)] mod verification. Step 1: lane 1 "$ cargo build": cfg(kani) not set, the verification block is greyed out, ✓ Finished. Step 2: lane 2 "$ cargo kani": cfg(kani) set for the crate and its dependencies, a pill "kani crate · injected", an arrow to a small CBMC box; the block lights teal. Step 3: a dim note: build scripts and proc macros get cfg(kani_host).',
    mo: ['round_up, tests, harnesses.', 'cargo build: the harnesses aren’t there.', 'cargo kani: cfg(kani), and the kani crate.', 'Build scripts: cfg(kani_host).'],
    vo: "Where do harnesses go? Here's the package's lib.rs: round_up, a test module, and a module of harnesses. {s1} An ordinary cargo build has never heard of the kani crate. So the harness module sits behind cfg kani, the same way tests sit behind cfg test. In a normal build it simply isn't there. {s2} Under cargo kani, the kani cfg is set for your crate and its dependencies, and Kani injects its own kani crate, so kani any and the proof attribute resolve. The harnesses go to the checker. {s3} Build scripts and procedural macros get a different cfg, kani host, because they run while the crate is being built.",
    why: 'The one piece of project layout every Kani user needs.',
    svg: () => {
      const y = 84, s = 14, w = rs.size(LIB, s).w;
      return hd('Where harnesses live') + rs(40, y, LIB, { s, gut: 'e' + ' '.repeat(8) + 'h'.repeat(8), title: 'src/lib.rs' }) +
        frag(1, fragOut(2, rect(46, y + 9 + 9 * 21 - 1, w - 12, 8 * 21 + 2, BG, 0.62, { rx: 4 })) +
          box(580, 112, 380, 104, 'd', { fo: 0.04 }) + t(596, 140, '$ cargo build', { s: 17, m: 1, c: 'p' }) +
          t(596, 164, 'cfg(kani) not set:', { s: 15 }) + t(596, 186, 'mod verification is not compiled', { s: 15, c: 'd' }) + check(936, 162, 'g', 24) + t(596, 206, 'Finished', { s: 14, m: 1, c: 'g' })) +
        frag(2, rect(46, y + 9 + 9 * 21 - 1, w - 12, 8 * 21 + 2, 'pf', 0.08, { rx: 4, sw: 1.5, dash: 1 }) +
          box(580, 230, 380, 172, 'pf', { fo: 0.05 }) + t(596, 258, '$ cargo kani', { s: 17, m: 1, c: 'pf' }) +
          t(596, 284, 'cfg(kani) set, for the crate', { s: 15 }) + t(596, 304, 'and its dependencies', { s: 15 }) +
          pill(596, 318, 'kani crate · injected', 'pf', { s: 14, m: 1 }) + t(596, 378, 'harnesses', { s: 15, c: 'pf' }) + arr(674, 373, 820, 373, 'pf') + cbmc(826, 346, { w: 110, h: 50, ls: 18 })) +
        frag(3, box(580, 416, 380, 64, 's', { fo: 0.05 }) + t(596, 442, 'build scripts, proc macros: {a|cfg(kani_host)}', { s: 15 }) +
          cap(596, 465, 'they run on the host, during the build', { s: 14 }));
    } });

  const TESTSF = ['#[cfg(test)]', 'mod tests {', '    use super::*;', '    #[cfg(kani)]', '    #[kani::proof]', '    fn check_double() {', '        let x: u8 = kani::any();', '        assert!(double(x) >= x as u16);', '    }', '}'];
  add({ s: 2, ti: 'Two things that trip people up', b: '1.3',
    tech: 'Two halves. Step 1: left, a terminal: cargo build’s real warning "unexpected `cfg` condition name: `kani`" with its pointer at #[cfg(kani)] (src/lib.rs:19:7). Step 2: a Cargo.toml card with the [lints.rust] entry cargo suggests, and "✓ no warning". Step 3: right, a harness inside #[cfg(test)] mod tests (the testsflag package), and a terminal: "$ cargo kani" → "No proof harnesses (functions with #[kani::proof]) were found to verify." Step 4: the terminal continues: "$ cargo kani --tests" → tests::check_double, "Complete - 1 successfully verified harnesses, 0 failures, 1 total."',
    mo: ['Two snags.', 'cargo build warns about cfg(kani).', 'Declare it in Cargo.toml.', 'A harness under cfg(test): not found.', '--tests finds it.'],
    vo: "Two things trip people up. {s1} First: since Rust one point eighty, the compiler checks cfg names, and it has never heard of kani. So cargo build warns: unexpected cfg condition name, kani. {s2} The fix goes in Cargo.toml. Tell the lint that kani is an expected cfg, and the warning goes away. {s3} Second: a harness inside a cfg test module. Plain cargo kani doesn't build in test mode, so it finds no harnesses at all. {s4} Add dash dash tests. Now it builds with cfg test set, finds the harness, and verifies it.",
    why: 'Two snags a first-time user hits in the first five minutes.',
    svg: () => hd('Two things that trip people up') +
      frag(1, TT(40, 84, 500, ['$ cargo build', [['warning', 'a'], [': unexpected `cfg` condition name: `kani`', 'i']], '  --> src/lib.rs:19:7', '   |', '19 | #[cfg(kani)]', [['   |       ', 'p'], ['^^^^', 'a']]], { s: 14 })) +
      frag(2, code(40, 344, ['[lints.rust]', 'unexpected_cfgs = { level = "warn", check-cfg = [\'cfg(kani)\'] }'], 'p', { s: 14, title: 'Cargo.toml' }) +
        check(630, 388, 'g', 26) + t(652, 380, 'no warning', { s: 16, c: 'g' })) +
      frag(3, rs(600, 112, TESTSF, { s: 14, gut: '   hhhhhh ', title: 'src/lib.rs' }) +
        TT(40, 416, 920, ['$ cargo kani', [['No proof harnesses (functions with #[kani::proof]) were found to verify.', 'a']], '$ cargo kani --tests',
          [['Complete - ', 'p'], ['1 successfully verified harnesses, 0 failures, 1 total.', 'g']]], { s: 13, f: [0, 0, 4, 4] })) });

  add({ s: 2, ti: 'Flags, and their defaults', b: '1.3',
    tech: 'Left: a terminal "$ cargo kani --harness check_align_one"; at step 1 the output scrolls to "Complete - 1 successfully verified harnesses, 0 failures, 1 total." Step 2: a card of flags at right: --harness <name>, --default-unwind <n> (gold), --tests, and cargo kani --help. Step 3: a Cargo.toml card with [package.metadata.kani.flags]: default-unwind = "1" and output-format = "terse" (the align package’s real settings), an arrow from the card, "same names as on the command line".',
    mo: ['One harness by name.', 'Only check_align_one runs.', 'The common flags.', 'Defaults in Cargo.toml.'],
    vo: "A few flags work with both commands. {s1} dash dash harness checks one harness by name, instead of all of them. Here, only check align one runs. {s2} dash dash default unwind sets a loop bound for every harness. dash dash tests builds in test mode. And cargo kani dash dash help lists the rest. {s3} Any of these can also live in Cargo.toml as a default, under package dot metadata dot kani dot flags, with the same name as on the command line. Then a plain cargo kani picks them up.",
    why: 'The handful of flags worth knowing on day one, and where to keep them.',
    svg: () => hd('Flags, and their defaults') +
      TT(40, 84, 560, ['$ cargo kani --harness check_align_one', 'Checking harness verification::check_align_one...', DIM('…'), [['Complete - ', 'p'], ['1 successfully verified harnesses, 0 failures, 1 total.', 'g']]], { s: 13, f: [0, 1, 1, 1] }) +
      frag(2, box(630, 120, 330, 268, 's', { fo: 0.05 }) +
        [['--harness <name>', 'one harness, by name', 'pf'], ['--default-unwind <n>', 'a loop bound for every harness', 'a'], ['--tests', 'build with cfg(test)', 'pf'], ['cargo kani --help', 'the rest', 'p']]
          .map(([f, d, c], k) => t(648, 152 + k * 62, f, { s: 16, m: 1, c, w: 700 }) + cap(648, 174 + k * 62, d, { s: 14 })).join('')) +
      frag(3, code(40, 300, ['[package.metadata.kani.flags]', 'default-unwind = "1"', 'output-format = "terse"'], 'p', { s: 16, title: 'Cargo.toml' }) +
        arr(624, 330, 362, 338, 'a') + t(40, 450, 'Any flag can be a default in Cargo.toml, under the same name.', { s: 19, w: 700 }) +
        cap(40, 478, 'For a whole workspace: [workspace.metadata.kani.flags].', { s: 15 })) });

  /* ============ S3 · Reading a report ============ */
  const AN = ['{p|Check 2:} round_up.assertion.1', '         - Status: {r|FAILURE}', '         - Description: "attempt to add with overflow"', '         - Location: round_up.rs:3:6 in function round_up'];
  add({ s: 3, ti: 'Anatomy of a check', b: '1.4',
    tech: 'The four-line block for the add-overflow check from the round_up.rs run, enlarged (18 px, rows 56 px apart, spaces for Kani’s tab). Step 1: a dim label over "Check 2:" ("its number in this run") and, at right, "where it lives: function · kind · counter", with round_up underlined. Step 2: Status FAILURE ✗, "the answer". Step 3: Description, "what was checked". Step 4: Location, "file : line : column"; a closing line at the bottom.',
    mo: ['One check, four lines.', 'Number and name.', 'Status: the answer.', 'Description: what was checked.', 'Location: where.'],
    vo: "Now, reading what comes back. For each harness, Kani prints a list of results, one block per check, and every block has the same four lines. {s1} First, the check's number in this run, and its name: the function where the check sits, the kind of check, and a counter. This one lives in round_up, not in the harness. {s2} Then the status. That's the answer: here, failure. {s3} The description says what was checked: attempt to add with overflow. {s4} And the location: file, line and column. Of the four lines, the status is the one that matters.",
    why: 'Teaches the unit every later frame reads: one check.',
    svg: () => {
      const X = 56, Y = [170, 226, 282, 338], cw = 10.8;
      const lead = (x0, y, ly, c = 'd') => line(x0, y - 6, 700, ly - 6, c, { sw: 1.4, dash: 1 });
      return hd('Anatomy of a check') + t(40, 96, 'RESULTS:', { s: 16, m: 1, c: 'd' }) +
        box(40, 118, 650, 250, 's', { fo: 0.04 }) + AN.map((r, i) => t(X, Y[i], r, { s: 18, m: 1, c: 'i' })).join('') +
        frag(1, t(X, Y[0] - 26, 'its number in this run', { s: 13, c: 'd' }) + line(X + 9 * cw, Y[0] + 6, X + 17 * cw, Y[0] + 6, 'ex', { sw: 2.5 }) +
          lead(X + 30 * cw, Y[0], Y[0]) + t(712, Y[0] - 2, 'where it lives:', { s: 16, w: 700 }) + cap(712, Y[0] + 18, 'function · kind · counter', { s: 14 })) +
        frag(2, lead(X + 29 * cw, Y[1], Y[1], 'r') + cross(X + 27 * cw, Y[1] + 1, 'r', 20) + t(712, Y[1] - 2, 'the answer', { s: 18, w: 700, c: 'r' })) +
        frag(3, lead(X + 52 * cw, Y[2], Y[2]) + t(712, Y[2] - 2, 'what was checked', { s: 17, w: 700 })) +
        frag(4, t(712, Y[3] - 2, 'file : line : column', { s: 17, w: 700 }) + cap(712, Y[3] + 18, 'and the function it’s in', { s: 14 }) +
          t(500, 440, 'Four lines for every check. The status is the one that matters.', { a: 'middle', s: 21, w: 700 }) +
          cap(500, 472, 'The name says where the check sits: round_up, not the harness that called it.', { a: 'middle', s: 15 }));
    } });

  const CHIPS = [['add', 'FAILURE'], ['sub', 'FAILURE'], ['div', 'FAILURE'], ['div', 'SUCCESS'], ['div', 'SUCCESS'], ['mul', 'SUCCESS'], ['r >= x', 'SUCCESS']];
  add({ s: 3, ti: 'Three levels of verdict', b: '1.4',
    tech: 'Nested boxes, built bottom-up. Opening: seven check chips in a row (3 ✗ red, 4 ✓ green) for the round_up.rs run. Step 1: the harness box around them, "harness check_round_up", "SUMMARY: ** 3 of 7 failed" and a red stamp VERIFICATION:- FAILED. Step 2: the whole-run box around that, with "Manual Harness Summary: / Verification failed for - check_round_up" and "Complete - 0 successfully verified harnesses, 1 failures, 1 total." Step 3: the Failed Checks lines slide out of the harness box at right, real text with File lines.',
    mo: ['Seven checks.', 'One harness: 3 of 7 failed, FAILED.', 'The whole run: the Complete line.', 'The failures, repeated at the end.'],
    vo: "Statuses roll up in three levels. {s1} At the bottom, the checks: seven here, and three of them failed. One failed check fails the harness. Its summary counts them, three of seven failed, and ends with the verdict: verification failed. {s2} After every harness has run, the last line counts harnesses: zero verified, one failure, one total. {s3} And as a shortcut, a failing harness lists its failed checks again, just before the verdict, with file and line. If you read nothing else, read those.",
    why: 'How one red check becomes a red run, and where to look first.',
    svg: () => hd('Three levels of verdict') +
      CHIPS.map(([l, st], k) => box(80 + k * 66, 410, 60, 50, stc(st), { fo: 0.1, rx: 8, sw: 1.5 }) + t(110 + k * 66, 432, st === 'SUCCESS' ? '✓' : '✗', { a: 'middle', s: 18, c: stc(st), w: 800 }) +
        t(110 + k * 66, 452, l, { a: 'middle', s: 13, m: 1, c: 'p' })).join('') +
      cap(80, 482, 'checks', { s: 14 }) +
      frag(1, box(60, 236, 490, 260, 'pf', { fo: 0.03 }) + t(78, 262, 'harness check_round_up', { s: 16, c: 'pf', w: 700 }) +
        t(78, 300, 'SUMMARY:', { s: 15, m: 1, c: 'd' }) + t(78, 324, ' ** 3 of 7 failed', { s: 17, m: 1, c: 'r' }) + stamp(420, 330, 'VERIFICATION:- FAILED', 'r', { s: 15 })) +
      frag(2, box(40, 118, 920, 396, 's', { fo: 0.02 }) + t(58, 146, 'Manual Harness Summary:   Verification failed for - check_round_up', { s: 14, m: 1, c: 'd' }) +
        t(58, 178, 'Complete - 0 successfully verified harnesses, 1 failures, 1 total.', { s: 16, m: 1, c: 'r' }) + cap(58, 210, 'the whole run: counts harnesses', { s: 14 })) +
      frag(3, panel(560, 236, 376, ['r|Failed Checks: attempt to add with overflow', ' File: "round_up.rs", line 3, in round_up', 'r|Failed Checks: attempt to subtract with overflow', ' File: "round_up.rs", line 3, in round_up', 'r|Failed Checks: attempt to divide by zero', ' File: "round_up.rs", line 3, in round_up'], { s: 12, c: 'r' }) +
        cap(560, 400, 'the failures, repeated', { s: 14, c: 'r' }) + cap(560, 420, 'just before the verdict', { s: 14 })) });

  /* ============ S4 · Four results for a check ============ */
  const SUCC = ['#[kani::proof]', 'fn success_example() {', '    let mut sum = 0;', '    for i in 1..4 {', '        sum += i;', '    }', '    assert_eq!(sum, 6);', '}'];
  const FAIL = ['#[kani::proof]', 'fn failure_example() {', '    let arr = [1, 2, 3];', '    assert_ne!(arr.len(), 3);', '}'];
  const LEG = [['SUCCESS', 'the property holds'], ['FAILURE', 'it doesn’t'], ['UNREACHABLE', 'no execution gets there'], ['UNDETERMINED', 'Kani couldn’t decide']];
  add({ s: 4, ti: 'Four results for a check', b: '1.5',
    tech: 'A legend across the top, used for the rest of the video: green ✓ SUCCESS, red ✗ FAILURE, amber ? UNREACHABLE, amber ? UNDETERMINED, each with a one-line meaning. Below, success_example (left) and failure_example (right). Step 1: running totals beside the loop (i = 1, 2, 3; sum = 1, 3, 6) and the real check block: Check 8: success_example.assertion.2, SUCCESS, "assertion failed: sum == 6". Step 2: failure_example’s block: Check 1: failure_example.assertion.1, FAILURE, "assertion failed: arr.len() != 3". Step 3: the two amber legend entries get a dashed amber outline; a line under them.',
    mo: ['Four statuses.', 'SUCCESS: 1 + 2 + 3 is 6.', 'FAILURE: the length is 3.', 'The other two.'],
    vo: "A check's status is one of four. Success: the property holds. Failure: it doesn't. Unreachable: no execution ever reaches the check. And undetermined: Kani couldn't decide. {s1} Here's success. A loop adds one, two and three, and the harness asserts that the sum is six. It is: success. {s2} And here's failure. An array of three, and an assert that its length isn't three. Failure, as you'd expect. {s3} Those two say what you'd expect. The other two are why this video exists.",
    why: 'The four stamps, introduced once, with the two easy ones shown.',
    svg: () => hd('Four results for a check') +
      LEG.map(([st, d], k) => verdict(54 + k * 214, 106, st, { ls: 15 }) + cap(40 + k * 214, 132, d, { s: 14 })).join('') +
      rs(40, 172, SUCC, { s: 15, gut: 'hhhhhhhh' }) + rs(520, 172, FAIL, { s: 15, gut: 'hhhhh' }) +
      frag(1, ['i = 1   sum = 1', 'i = 2   sum = 3', 'i = 3   sum = 6'].map((r, k) => t(310, 238 + k * 24, r, { s: 15, m: 1, c: k === 2 ? 'g' : 'p' })).join('') +
        panel(40, 390, 430, ['Check 8: success_example.assertion.2', 'g|   - Status: SUCCESS', '   - Description: "assertion failed: sum == 6"'], { s: 13, c: 'g' })) +
      frag(2, panel(520, 390, 440, ['Check 1: failure_example.assertion.1', 'r|   - Status: FAILURE', '   - Description: "assertion failed: arr.len() != 3"'], { s: 13, c: 'r' })) +
      frag(3, box(462, 80, 410, 64, 'a', { fo: 0.04, dash: 1, sw: 1.5 }) + t(500, 524, 'Those two say what you’d expect. The other two are why this video exists.', { a: 'middle', s: 18, w: 700, c: 'a' })) });

  const UNR = ['#[kani::proof]', 'fn unreachable_example() {', '    let x = 5;', '    let y = x + 2;', '    if x > y {', '        assert!(x < 8);', '    }', '}'];
  add({ s: 4, ti: 'Pause: an assert behind an if', b: '1.5',
    tech: 'Left: unreachable_example (16 px). Right: the question. ' + PAUSE + ' Step 2: the path from let y forks at the if: a solid line skips past, a dashed branch into the assert goes nowhere ("5 > 7: never"); amber ? UNREACHABLE beside the assert; the real report below: Check 2: unreachable_example.assertion.2 / UNREACHABLE / "assertion failed: x < 8", " ** 0 of 2 failed (1 unreachable)", VERIFICATION:- SUCCESSFUL, and a green stamp. Step 3: a note: Kani tracks reachability for asserts, overflow, out-of-bounds indexing and division by zero; an unreachable check counts as a pass.',
    mo: ['What status does Kani give assert!(x < 8)?', 'Pause: 4 s.', 'UNREACHABLE, and the harness passes.', 'Unreachable counts as a pass.'],
    vo: "Here's a harness. x is five, y is x plus two, and if x is greater than y, it asserts that x is less than eight. What status does Kani give that assert? {s1} <gap 4> {s2} Unreachable. Five is never greater than seven, so no execution ever gets inside the if. The assert was never tested. And the harness still passes: zero of two failed, one unreachable, verification successful. {s3} Kani tracks reachability for asserts, overflow, out-of-bounds indexing and division by zero, and an unreachable check counts as a pass.",
    why: 'Pause beat 1: predict the status of a check no execution reaches.',
    svg: () => {
      const y = 96, s = 16, xr = 344;
      return hd('Your turn') + rs(40, y, UNR, { s, gut: 'hhhhhhhh' }) +
        t(690, 140, 'What status does Kani give', { a: 'middle', s: 22 }) + t(690, 176, 'assert!(x < 8)?', { a: 'middle', s: 24, m: 1, c: 'a', w: 700 }) +
        ringAt(1) +
        frag(2, dot(xr, LY(y, 3, s), 4, 'p') + line(xr, LY(y, 3, s), xr, LY(y, 4, s), 'p') + dot(xr, LY(y, 4, s), 4, 'p') +
          path(`M ${xr} ${LY(y, 4, s)} C ${xr + 30} ${LY(y, 4, s) + 20}, ${xr + 30} ${LY(y, 6, s) - 10}, ${xr} ${LY(y, 7, s)}`, 'p', { sw: 2 }) +
          line(xr, LY(y, 4, s), xr + 2, LY(y, 5, s), 'a', { dash: 1 }) + t(xr + 46, LY(y, 4, s) + 5, '5 > 7: never', { s: 14, c: 'a' }) +
          verdict(xr + 52, LY(y, 5, s) + 7, 'UNREACHABLE', { ls: 15 }) +
          TT(40, 340, 480, ['Check 2: unreachable_example.assertion.2', ST('UNREACHABLE', 'a'), '   - Description: "assertion failed: x < 8"', DIM('…'), ' ** 0 of 2 failed (1 unreachable)', VER(1)], { s: 14 }) +
          stamp(745, 300, 'VERIFICATION:- SUCCESSFUL', 'g', { s: 15 })) +
        frag(3, note(560, 380, 400, 104, 'Kani tracks reachability for asserts,\noverflow, out-of-bounds indexing and\ndivision by zero. An unreachable check\ncounts as a pass.', 'a', { s: 15 }));
    } });

  const UND = ['#[kani::proof]', 'fn undetermined_example() {', '    let mut x = 0;', '    unsupp(&mut x);', '    assert!(x == 0);', '}', '', 'fn unsupp(x: &mut u8) {', '    unsafe {', '        std::arch::asm!("nop");', '    }', '}'];
  add({ s: 4, ti: 'UNDETERMINED, and a twist', b: '1.5',
    tech: 'Left: undetermined_example and unsupp with inline asm (14 px; the source’s #[feature(asm)] dropped, as in 08_undetermined_clean.rs). Step 1: the asm line becomes a sealed black box ("Kani can’t see in"); the bottom terminal shows the build warning (TerminatorKind::InlineAsm; verification will fail if reachable). Step 2: amber ? UNDETERMINED beside assert!(x == 0), with its check name. Step 3: a red tag on the black box: unsupp.unsupported_construct.1 · FAILURE, its description cut after "supported by Kani."; a red stamp VERIFICATION:- FAILED; the terminal adds " ** 1 of 2 failed (1 undetermined)", VERIFICATION:- FAILED and the ** WARNING line. Step 4: "Kani won’t guess."',
    mo: ['A call into inline assembly.', 'Sealed: the build warns.', 'The assert: UNDETERMINED.', 'The box itself: FAILURE. The harness fails.', 'Kani won’t guess.'],
    vo: "The fourth status. This harness calls a function with one line of inline assembly. {s1} Kani can't model assembly. That line is a sealed box, and the build warns you up front: verification will fail if this construct is reachable. {s2} The assert after the call is undetermined. Kani can't say what x is any more. {s3} And here's the part that's easy to miss. Kani puts a check on the box itself, unsupported construct, and that check fails. So the whole harness fails, with a warning that unsupported code was reached. {s4} Kani won't guess. If it reaches code it can't model, the harness fails.",
    why: 'UNDETERMINED never hides quietly: the harness goes red.',
    svg: () => {
      const y = 84, s = 14, w = rs.size(UND, s).w, xr = 372;
      return hd('UNDETERMINED, and a twist') + rs(40, y, UND, { s, gut: 'hhhhhh eeeee' }) +
        frag(1, rect(52, y + 9 + 9 * 21 - 2, w - 20, 25, '#050608', 1, { rx: 4, sw: 1.5, sc: 's' }) + t(68, BL(y, 9), 'asm  ? ? ?   Kani can’t see in', { s: 14, c: 'd' })) +
        frag(2, verdict(xr, LY(y, 4) + 6, 'UNDETERMINED', { ls: 15 }) + cap(xr + 16, LY(y, 4) + 26, 'undetermined_example.assertion.1', { s: 13, m: 1 })) +
        frag(3, verdict(xr, LY(y, 9) + 6, 'FAILURE', { l: 'unsupp.unsupported_construct.1 · FAILURE', ls: 14 }) +
          cap(xr + 16, LY(y, 9) + 26, '"TerminatorKind::InlineAsm is not currently supported by Kani. …"', { s: 13, m: 1 }) +
          stamp(800, 150, 'VERIFICATION:- FAILED', 'r', { s: 15 })) +
        frag(4, t(xr, 244, 'Kani won’t guess.', { s: 20, w: 800 }) + t(xr, 268, 'If it reaches code it can’t model, the harness fails.', { s: 16, c: 'p' })) +
        TT(40, 362, 920, [[['warning', 'a'], [': Found the following unsupported constructs:', 'p']], '             - TerminatorKind::InlineAsm (1)', '         Verification will fail if one or more of these constructs is reachable.',
          DIM('…'), ' ** 1 of 2 failed (1 undetermined)', VER(0), [['** WARNING: A Rust construct that is not currently supported by Kani was found to be reachable. …', 'a']]], { s: 13, f: [1, 1, 1, 3, 3, 3, 3] });
    } });

  const SMALLF = ['fn round_up(x: u32, align: u32) -> u32 {', '    (x + align - 1) / align * align', '}', '', ...SMALL];
  add({ s: 4, ti: 'Pause: a harness that asks too much', b: '1.5',
    tech: 'Left: round_up (still broken) and check_round_up_small with two assume lines highlighted gold (14 px). Right: the question. ' + PAUSE + ' Step 2: the answer: the gold assumes narrow the lilac cloud. align: seven gold dots. x: two gold bars, x < 100 and x > 1000, that never overlap; "both: no x at all" in red. A green stamp VERIFICATION:- SUCCESSFUL. A gold note under the code: && was meant to be ||.',
    mo: ['round_up still overflows. What is the verdict?', 'Pause: 4 s.', 'SUCCESSFUL: no input gets through.'],
    vo: "Back to the broken round_up, with a narrower harness. Assume align is between one and seven. And assume x is less than a hundred, and greater than a thousand. round_up still has its overflow bug. So what's the verdict? {s1} <gap 4> {s2} Successful. The first assume narrows align to seven values. The second asks for an x below a hundred and above a thousand at the same time. No such x exists, so the cloud is empty, and no input gets through. Someone typed and where they meant or.",
    why: 'Pause beat 2: an over-constrained harness passes.',
    svg: () => {
      const y = 84, s = 14, X0 = 520, X1 = 950, P1 = 590, P2 = 680;
      return hd('Your turn') + rs(40, y, SMALLF, { s, gut: 'eee hhhhhhhhh', hl: [8, 9], hc: 'a' }) +
        t(700, 140, 'round_up still has its overflow bug.', { a: 'middle', s: 20 }) + t(700, 178, 'What is the verdict?', { a: 'middle', s: 26, c: 'a', w: 700 }) +
        ringAt(1) +
        frag(2, t(440, 236, 'align', { s: 15, m: 1, c: 'sp' }) + rect(X0, 228, X1 - X0, 10, 'sp', 0.12, { rx: 3 }) +
          [1, 2, 3, 4, 5, 6, 7].map(v => dot(X0 + 8 + (v - 1) * 13, 233, 4.5, 'a')).join('') + cap(X0 + 104, 238, '1 … 7', { s: 14, c: 'a' }) +
          t(440, 286, 'x', { s: 15, m: 1, c: 'sp' }) + line(X0, 281, X1, 281, 'k') + line(P1, 272, P1, 290, 'd', { sw: 1.5 }) + line(P2, 272, P2, 290, 'd', { sw: 1.5 }) +
          cap(P1, 308, '100', { a: 'middle', s: 13, m: 1 }) + cap(P2, 308, '1000', { a: 'middle', s: 13, m: 1 }) +
          rect(X0, 322, P1 - X0, 12, 'a', 0.7, { rx: 3 }) + t(440, 333, 'x < 100', { s: 13, m: 1, c: 'a' }) +
          rect(P2, 346, X1 - P2, 12, 'a', 0.7, { rx: 3 }) + t(440, 357, 'x > 1000', { s: 13, m: 1, c: 'a' }) +
          t(440, 390, 'both at once: {r|no x at all}', { s: 16 }) +
          stamp(700, 450, 'VERIFICATION:- SUCCESSFUL', 'g', { s: 15 }) +
          note(40, 400, 376, 60, '&& was meant to be ||:\nno x is below 100 and above 1000', 'a', { s: 14 }));
    } });

  const VAC = [
    ['round_up.assertion.1', '"attempt to add with overflow"', 'UNREACHABLE'],
    ['round_up.assertion.2', '"attempt to subtract with overflow"', 'UNREACHABLE'],
    ['round_up.assertion.3', '"attempt to divide by zero"', 'UNREACHABLE'],
    ['round_up.arithmetic_overflow.1', '"attempt to divide by zero"', 'SUCCESS'],
    ['round_up.assertion.4', '"attempt to multiply with overflow"', 'UNREACHABLE'],
    ['check_round_up_small.assertion.1', '"assertion failed: r >= x"', 'UNREACHABLE'],
    ['round_up.division-by-zero.1', '"division by zero"', 'SUCCESS'],
  ];
  add({ s: 4, ti: 'Green, for broken code', b: '1.5',
    tech: 'The real report of the over-constrained harness (04_vacuous.rs) as seven tags in Kani’s order. Step 1: the five UNREACHABLE tags (amber ?): add, subtract, divide, multiply, and the harness’s own assert. Step 2: the two CBMC-level checks, SUCCESS (green ✓), with a dim note "not tracked for reachability". Step 3: a terminal at right " ** 0 of 7 failed (5 unreachable)" / VERIFICATION:- SUCCESSFUL, and a green stamp. Step 4: an amber oval round the stamp; two closing lines at the bottom.',
    mo: ['The report.', 'Five checks: UNREACHABLE.', 'Two: SUCCESS.', '0 of 7 failed: SUCCESSFUL.', 'Green, for a broken function.'],
    vo: "Here's the report. {s1} Five checks are unreachable: the add, the subtract, the divide, the multiply, and your own assert. {s2} Two more come from the checker itself, and they say success. Kani doesn't track whether those are reachable. {s3} Zero of seven failed, five unreachable, and the verdict is green, for a function we know is broken. {s4} Nothing reached the checks, so nothing failed. A passing harness only tells you about the inputs that got through.",
    why: 'The answer to pause beat 2, read off the real report.',
    svg: () => hd('Green, for broken code') +
      VAC.map(([n, d, st], k) => frag(st === 'SUCCESS' ? 2 : 1, tag(40, 80 + k * 50, 580, n, d, st))).join('') +
      frag(2, cap(636, 262, '← not tracked for reachability', { s: 14 })) +
      frag(3, TT(640, 300, 320, [' ** 0 of 7 failed (5 unreachable)', VER(1), DIM('…')], { s: 13 }) + stamp(800, 440, 'VERIFICATION:- SUCCESSFUL', 'g', { s: 14 })) +
      frag(4, oval(800, 440, 154, 40, 'a', { sw: 3 }) + t(40, 456, 'Green, for a function we know is broken.', { s: 22, w: 800, c: 'a' }) +
        t(40, 486, 'Nothing reached the checks, so nothing failed.', { s: 17 }) + t(40, 510, 'A pass only covers the inputs that got through.', { s: 17, c: 'p' })) });

  add({ s: 4, ti: 'Two kinds of empty success', b: '1.5',
    tech: 'Two amber cards. Step 1: left, "an unreachable check": a fork whose dashed branch leads to an assert that nothing reaches. Step 2: right, "an over-constrained harness": two gold assume bars cut the lilac cloud to nothing. Step 3: both arrows meet a green ✓ with an amber outline, "passes without testing anything", and the summary line to look for: " ** 0 of 7 failed (5 unreachable)". Step 4: a rose band: not "can this fail?" but "can this happen?".',
    mo: ['Two ways to pass without testing.', 'An unreachable check.', 'An over-constrained harness.', 'Both: green, and empty.', 'A different question.'],
    vo: "So there are two ways to get a green verdict without testing anything. {s1} An unreachable check, behind a condition that's never true. {s2} And an over-constrained harness, whose assumes rule out every input. {s3} Both pass, and both test nothing. They show up in the summary as unreachable checks, so read that count. {s4} There's a better fix, though: ask Kani a different kind of question. Not, can this fail? But, can this happen?",
    why: 'Names the trap, and turns to the tool that guards against it.',
    svg: () => hd('Two kinds of empty success') +
      frag(1, box(40, 112, 430, 186, 'a', { fo: 0.04 }) + t(60, 142, 'an unreachable check', { s: 19, w: 700, c: 'a' }) +
        dot(120, 176, 5, 'p') + line(120, 176, 120, 280, 'p') + line(120, 204, 200, 244, 'a', { dash: 1 }) + t(214, 250, 'assert!(…)', { s: 15, m: 1, c: 'd' }) +
        t(146, 198, 'if x > y', { s: 14, m: 1, c: 'p' }) + t(214, 274, 'never reached', { s: 14, c: 'a' })) +
      frag(2, box(530, 112, 430, 186, 'a', { fo: 0.04 }) + t(550, 142, 'an over-constrained harness', { s: 19, w: 700, c: 'a' }) +
        cloud(550, 164, 130, 104, 70, { seed: 4 }) + arr(690, 216, 730, 216, 'a') + rect(740, 168, 12, 96, 'a', 0.7, { rx: 3 }) + rect(762, 168, 12, 96, 'a', 0.7, { rx: 3 }) +
        arr(784, 216, 824, 216, 'a') + `<circle cx="870" cy="216" r="30" fill="none" stroke="${col('d')}" stroke-width="2" stroke-dasharray="5 5"/>` + t(870, 270, 'no input left', { a: 'middle', s: 14, c: 'a' })) +
      frag(3, arr(255, 302, 440, 352, 'a') + arr(745, 302, 560, 352, 'a') + check(500, 386, 'g', 40) + oval(500, 372, 34, 30, 'a') +
        t(500, 428, 'passes without testing anything', { a: 'middle', s: 20, w: 700 }) +
        t(500, 458, 'In the summary, look for:   ** 0 of 7 failed {a|(5 unreachable)}', { a: 'middle', s: 16, m: 1, c: 'p' })) +
      frag(4, box(40, 482, 920, 54, 'rd', { fo: 0.08 }) + t(500, 516, 'Not “can this fail?” but “can this happen?”', { a: 'middle', s: 22, w: 700, c: 'rd' })) });

  /* ============ S5 · Cover properties ============ */
  const CLEG = [['SATISFIED', 'Kani found an execution that reaches it with the condition true'], ['UNSATISFIABLE', 'Kani proved the condition can’t be true there'], ['UNREACHABLE', 'the cover itself is never reached'], ['UNDETERMINED', 'Kani couldn’t decide']];
  add({ s: 5, ti: 'Can this happen?', b: '1.6',
    tech: 'Left: a teal-bordered assert!(r >= x) card, "must always hold". Step 1: right, a rose-bordered kani::cover!(x > 1000) card, "can this ever happen?"; under each, what Kani answers with (✓/✗ lines). Step 2: the four cover results as a legend: SATISFIED ✓, UNSATISFIABLE ✗, UNREACHABLE ?, UNDETERMINED ?, each with its meaning. Step 3: a rose note: an unsatisfiable or unreachable cover may mean the harness isn’t checking what you think.',
    mo: ['An assertion: must always hold.', 'A cover: can this ever happen?', 'Four results for a cover.', 'What an unmet cover tells you.'],
    vo: "That's what kani cover is for. An assert asks whether any input breaks a condition. {s1} A cover asks whether any execution reaches this point with the condition true. Kani answers with an example, or a proof that there is none. {s2} A cover has its own results. Satisfied: Kani found an execution that gets there. Unsatisfiable: it proved that none can. Unreachable: the cover itself is never reached. And undetermined, as before. {s3} An unsatisfiable or unreachable cover can mean your harness isn't checking what you think it is.",
    why: 'The question flips: from "can this fail?" to "can this happen?".',
    svg: () => hd('Can this happen?') +
      t(40, 104, 'must always hold', { s: 16, c: 'pf', w: 700 }) + rs(40, 116, ['assert!(r >= x);'], { s: 18, bc: 'pf' }) +
      cap(40, 196, '✓ no input breaks it   ✗ a counterexample', { s: 15 }) +
      frag(1, t(520, 104, 'can this ever happen?', { s: 16, c: 'rd', w: 700 }) + rs(520, 116, ['kani::cover!(x > 1000);'], { s: 18, bc: 'rd' }) +
        cap(520, 196, '✓ an execution that gets there   ✗ a proof there is none', { s: 15 })) +
      frag(2, CLEG.map(([st, d], k) => verdict(56, 262 + k * 44, st, { ls: 15 }) + t(220, 262 + k * 44, d, { s: 16 })).join('')) +
      frag(3, box(40, 450, 920, 70, 'rd', { fo: 0.07 }) + t(60, 480, 'An unsatisfiable or unreachable cover can mean', { s: 18, w: 700 }) +
        t(60, 506, 'the harness isn’t checking what you think it is.', { s: 18, c: 'rd' })) });

  const CSAT = ['#[kani::proof]', '#[kani::unwind(256)]', 'fn cover_satisfied_example() {', '    let mut x: u8 = kani::any();', '    let mut y: u8 = kani::any();', '    y /= 2;', '    let mut i = 0;', '    while x != 0 && y != 0 {', '        kani::cover!(i > 2 && x == 24 && y == 72);', '        if x >= y { x -= y; }', '        else { y -= x; }', '        i += 1;', '    }', '}'];
  add({ s: 5, ti: 'SATISFIED: here is one', b: '1.6',
    tech: 'Left: cover_satisfied_example (14 px), the cover! line in rose. Step 1: the #[kani::unwind(256)] line glows gold; caption at right: unroll the loop up to 256 times, Kani checks that was enough. Step 2: the clouds for x and y collapse to one run, drawn as a ladder: x = 240, y = 144 / 2 = 72; (240, 72) → (168, 72) → (96, 72) → (24, 72) at i = 3, the last rung glowing rose (traced in plain Rust, 09_cover_trace.rs). Step 3: the real report: Check 3 … cover.1 SATISFIED; Check 7 … unwind.0 SUCCESS; " ** 0 of 6 failed", " ** 1 of 1 cover properties satisfied", VERIFICATION:- SUCCESSFUL.',
    mo: ['Can x be 24 and y 72, after more than two rounds?', 'unwind(256): the loop bound.', 'One run that gets there.', 'SATISFIED.'],
    vo: "Here's a cover that's satisfied. Two arbitrary bytes. y is halved, then a loop subtracts the smaller from the larger until one of them is zero. Can x be twenty-four and y seventy-two, after more than two rounds? {s1} The kani unwind attribute on top unrolls the loop up to two hundred and fifty-six times, and Kani checks that's enough. {s2} Kani found a run that gets there. Here's one: x is two forty, and y is one forty-four, halved to seventy-two. Take away seventy-two three times, and x is twenty-four, with i at three. {s3} Satisfied. The unwinding check passes too, so the bound was enough. One of one cover properties satisfied.",
    why: 'A cover that Kani can satisfy, and the run that satisfies it.',
    svg: () => {
      const y = 84, s = 14, R = [['i = 0', '(240, 72)'], ['i = 1', '(168, 72)'], ['i = 2', '(96, 72)'], ['i = 3', '(24, 72)']];
      return hd('SATISFIED: here is one') + rs(40, y, CSAT, { s, gut: 'hhhhhhhhhhhhhh', hl: [8], hc: 'rd' }) +
        frag(1, hlb(40, y, CSAT, 1, 'a') + t(520, 132, 'unroll the loop up to 256 times;', { s: 15, c: 'a' }) + t(520, 152, 'Kani checks that was enough', { s: 15, c: 'a' })) +
        frag(2, cap(520, 190, 'one run:  x = 240,  y = 144 / 2 = 72', { s: 15, m: 1, c: 'p' }) +
          R.map(([i, v], k) => t(540, 224 + k * 30, i, { s: 14, m: 1, c: 'd' }) + t(610, 224 + k * 30, v, { s: 16, m: 1, c: k === 3 ? 'rd' : 'sp', w: k === 3 ? 700 : 500 }) +
            (k < 3 ? arr(712, 218 + k * 30, 712, 238 + k * 30, 'd', { h: 8, sw: 1.8 }) : '')).join('') +
          t(736, 314, '← i > 2 && x == 24 && y == 72', { s: 13, m: 1, c: 'rd' })) +
        frag(3, TT(520, 340, 440, ['Check 3: cover_satisfied_example.cover.1', ST('SATISFIED', 'g'), 'Check 7: cover_satisfied_example.unwind.0', ST('SUCCESS', 'g'), ' ** 0 of 6 failed',
          [[' ** 1 of 1 cover properties satisfied', 'rd']], VER(1)], { s: 13 }));
    } });

  const CUNS = ['#[kani::proof]', '#[kani::unwind(6)]', 'fn cover_unsatisfiable_example() {', '    let bytes: [u8; 5] = kani::any();', '    let s = std::str::from_utf8(&bytes);', '    if let Ok(s) = s {', '        kani::cover!(s.chars().count() <= 1);', '    }', '}'];
  add({ s: 5, ti: 'Pause: one character from five bytes?', b: '1.6',
    tech: 'Left: cover_unsatisfiable_example (15 px), cover! line rose. Right: the question, with a dim hint (a UTF-8 character is 1 to 4 bytes). ' + PAUSE + ' Step 2: a UTF-8 ruler under the code: five byte boxes; four bars of 1, 2, 3 and 4 bytes, each one character; none reaches the fifth box (red ✗ there). The real check: Check 67: cover_unsatisfiable_example.cover.1 / UNSATISFIABLE, and a red ✗. Step 3: a dim caption: not "didn’t find one" but a proof; it took Kani a few minutes, every 5-byte array.',
    mo: ['SATISFIED or UNSATISFIABLE?', 'Pause: 4 s.', 'UNSATISFIABLE: no character is 5 bytes.', 'A proof, not a failed search.'],
    vo: "Your turn. Five arbitrary bytes. If they're valid UTF-8, the cover asks: can that string be at most one character long? Satisfied, or unsatisfiable? {s1} <gap 4> {s2} Unsatisfiable. A UTF-8 character is one to four bytes long. Five valid bytes can't fit in one character, so the string always has at least two. {s3} And that's not Kani saying it didn't find one. It's a proof that none exists, over every five-byte array. That one took a few minutes.",
    why: 'Pause beat 3: predict a cover result that needs a proof, not an example.',
    svg: () => {
      const y = 84, s = 15, bx = 60, bw = 58, gap = 6;
      const B = k => bx + k * (bw + gap);
      return hd('Your turn') + rs(40, y, CUNS, { s, gut: 'hhhhhhhhh', hl: [6], hc: 'rd' }) +
        t(730, 140, 'Five bytes of valid UTF-8,', { a: 'middle', s: 20 }) + t(730, 168, 'read as one character or none.', { a: 'middle', s: 20 }) +
        t(730, 210, 'SATISFIED or UNSATISFIABLE?', { a: 'middle', s: 22, c: 'a', w: 700 }) + cap(730, 240, 'hint: a UTF-8 character is 1 to 4 bytes', { a: 'middle', s: 15 }) +
        ringAt(1) +
        frag(2, [0, 1, 2, 3, 4].map(k => box(B(k), 336, bw, 34, 's', { fo: 0.1, rx: 4, l: 'byte', ls: 13 })).join('') +
          [1, 2, 3, 4].map(n => rect(B(0), 380 + (n - 1) * 20, n * (bw + gap) - gap, 12, 'sp', 0.6, { rx: 3 }) + t(B(n - 1) + bw + 8, 391 + (n - 1) * 20, n + (n === 1 ? ' byte' : ' bytes'), { s: 13, c: 'sp' })).join('') +
          box(B(4), 336, bw, 34, 'r', { fo: 0.12, rx: 4, sw: 2 }) + cross(B(4) + bw / 2, 412, 'r', 30) + t(60, 486, 'No character is 5 bytes: five valid bytes are at least two characters.', { s: 15, c: 'r' }) +
          TT(500, 300, 460, ['Check 67: cover_unsatisfiable_example.cover.1', ST('UNSATISFIABLE', 'r')], { s: 13 }) +
          verdict(520, 420, 'UNSATISFIABLE', { s: 26, ls: 20 })) +
        frag(3, t(60, 524, 'Not “didn’t find one”: a proof there is none.', { s: 17, w: 700 }) + cap(500, 524, 'It took Kani a few minutes: every 5-byte array.', { s: 15 }));
    } });

  const CUNR = ['#[kani::proof]', '#[kani::unwind(6)]', 'fn cover_unreachable_example() {', '    let r1: std::ops::Range<i32> = kani::any()..kani::any();', '    let r2: std::ops::Range<i32> = kani::any()..kani::any();', '    kani::assume(!r1.is_empty());', '    kani::assume(!r2.is_empty());', '    if r2.start > r1.end {', '        if r2.end < r1.end {', '            kani::cover!(r2.contains(&0));', '        }', '    }', '}'];
  add({ s: 5, ti: 'UNREACHABLE: a range that can’t be drawn', b: '1.6',
    tech: 'Left: cover_unreachable_example (14 px), cover! line rose, the two ifs highlighted in turn. Right: a number line with r1 drawn as a blue bar. Step 1: r2.start > r1.end: r2’s start marker lands right of r1.end. Step 2: r2.end < r1.end: its end marker lands left of r1.end, before its own start: the dashed r2 runs backwards, crossed out ("not a non-empty range"). Step 3: amber ? UNREACHABLE on the cover, and the real report: Check 1 … cover.1 UNREACHABLE "cover condition: r2.contains(&0)", " ** 0 of 49 failed", " ** 0 of 1 cover properties satisfied (1 unreachable)", VERIFICATION:- SUCCESSFUL.',
    mo: ['Two non-empty ranges.', 'r2 starts after r1 ends.', 'r2 ends before r1 ends: impossible.', 'UNREACHABLE, and still SUCCESSFUL.'],
    vo: "One more. Two non-empty ranges of i32. {s1} If r2 starts after r1 ends, its start is out here, to the right. {s2} And if r2 also ends before r1 ends, it ends to the left of where it started. A non-empty range can't do that. {s3} So the cover is never reached: unreachable. And the verdict? Still successful. Zero of forty-nine failed. A cover that isn't satisfied doesn't fail the harness.",
    why: 'The third cover result, and the fact that covers never turn the verdict red.',
    svg: () => {
      const y = 84, s = 14, A = 650, Bx = 790, AY = 210;
      return hd('UNREACHABLE: a range that can’t be drawn') + rs(40, y, CUNR, { s, gut: 'hhhhhhhhhhhhh', hl: [9], hc: 'rd' }) +
        line(612, AY, 950, AY, 'd') + rect(A, AY - 9, Bx - A, 18, 'ex', 0.55, { rx: 3 }) + t((A + Bx) / 2, AY - 18, 'r1', { a: 'middle', s: 15, m: 1, c: 'ex' }) +
        line(Bx, AY - 18, Bx, AY + 18, 'ex') + t(Bx, AY + 36, 'r1.end', { a: 'middle', s: 13, m: 1, c: 'ex' }) +
        frag(1, hlb(40, y, CUNR, 7, 'a') + dot(880, AY, 7, 'sp') + t(880, AY - 18, 'r2.start', { a: 'middle', s: 13, m: 1, c: 'sp' })) +
        frag(2, hlb(40, y, CUNR, 8, 'a') + dot(730, AY + 70, 7, 'sp') + t(730, AY + 96, 'r2.end', { a: 'middle', s: 13, m: 1, c: 'sp' }) +
          path(`M 880 ${AY + 10} Q 820 ${AY + 70} 740 ${AY + 70}`, 'r', { sw: 2, dash: 1 }) + cross(838, AY + 64, 'r', 28) + t(612, AY + 130, 'it would end before it starts', { s: 15, c: 'r' })) +
        frag(3, verdict(674, 420, 'UNREACHABLE', { s: 24, ls: 20 }) +
          TT(40, 386, 600, ['Check 1: cover_unreachable_example.cover.1', ST('UNREACHABLE', 'a'), '   - Description: "cover condition: r2.contains(&0)"',
            ' ** 0 of 49 failed', [[' ** 0 of 1 cover properties satisfied (1 unreachable)', 'rd']], VER(1)], { s: 13 }) +
          t(664, 462, 'A cover that isn’t satisfied', { s: 17, w: 700 }) + t(664, 486, 'never fails the harness.', { s: 17, w: 700, c: 'rd' }));
    } });

  const G1 = ['#[kani::proof]', 'fn check_round_up_small() {', '    let x: u32 = kani::any();', '    let align: u32 = kani::any();', '    kani::assume(align > 0 && align < 8);', '    kani::assume(x < 100 && x > 1000);', '    let r = round_up(x, align);', '+1    kani::cover!();', '    assert!(r >= x);', '}'];
  const G2 = ['#[kani::proof]', 'fn check_round_up_small_fixed() {', '    let x: u32 = kani::any();', '    let align: u32 = kani::any();', '    kani::assume(align > 0 && align < 8);', '    kani::assume(x < 100 || x > 1000);', '    kani::assume(x < 1_000_000);', '    let r = round_up(x, align);', '    kani::cover!(x > 1000);', '    assert!(r >= x);', '}'];
  add({ s: 5, ti: 'A cover as a guard', b: '1.6',
    tech: 'Left: the over-constrained harness from the pause beat (05_vacuous_cover.rs). Step 1: a rose kani::cover!(); drops in after the call; below, the real report: Check 1: check_round_up_small.cover.1 UNREACHABLE "cover location", " ** 0 of 7 failed (5 unreachable)", " ** 0 of 1 cover properties satisfied (1 unreachable)" (rose), VERIFICATION:- SUCCESSFUL. Step 2: right, the fixed harness: || instead of && (underlined), x < 1_000_000 added, cover!(x > 1000). Step 3: its report: cover.1 SATISFIED "cover condition: x > 1000", " ** 0 of 7 failed", " ** 1 of 1 cover properties satisfied" (rose), SUCCESSFUL. A rose line under the left report: the verdict stays green either way.',
    mo: ['The empty harness.', 'cover!(): UNREACHABLE. Still green.', 'Fix the typo.', 'cover!(x > 1000): SATISFIED.'],
    vo: "That makes cover a guard against empty success. Take the over-constrained harness, and drop in a bare kani cover right after the call. {s1} It comes back unreachable, and the summary gains a second line: zero of one cover properties satisfied, one unreachable. The verdict is still green. {s2} Now fix the typo. Or, instead of and. Keep x under a million, and cover x greater than a thousand. {s3} Satisfied: one of one. The verdict stays green either way. The cover line is what tells you the harness reached anything.",
    why: 'A cover turns an invisible empty success into a line you can read.',
    svg: () => hd('A cover as a guard') +
      rs(40, 96, G1, { s: 14, gut: 'hhhhhhhrhh', title: 'over-constrained' }) + frag(1, hlb(40, 96, G1, 7, 'rd') +
        TT(40, 336, 450, ['Check 1: check_round_up_small.cover.1', ST('UNREACHABLE', 'a'), '   - Description: "cover location"', ' ** 0 of 7 failed (5 unreachable)',
          [[' ** 0 of 1 cover properties satisfied (1 unreachable)', 'rd']], VER(1)], { s: 13 }) +
        t(40, 518, 'The verdict stays green either way:', { s: 16, w: 700 }) + t(40, 540, 'read the cover line.', { s: 16, w: 700, c: 'rd' })) +
      frag(2, rs(510, 120, G2, { s: 14, gut: 'hhhhhhhhrhh', hl: [6, 8], hc: 'rd', title: 'fixed' }) + ul(510, 120, 5, 25, 2, 14, 'a')) +
      frag(3, TT(510, 386, 450, ['Check 1: check_round_up_small_fixed.cover.1', ST('SATISFIED', 'g'), '   - Description: "cover condition: x > 1000"', ' ** 0 of 7 failed',
        [[' ** 1 of 1 cover properties satisfied', 'rd']], VER(1)], { s: 13 })) });

  /* ============ S6 · The summary, and results for other tools ============ */
  add({ s: 6, ti: 'Read the whole summary', b: '1.7',
    tech: 'The real three-line summary of the UTF-8 harness, enlarged (24 px mono) under SUMMARY:. Step 1: a green oval round "0 of 448 failed": "nothing broke". Step 2: an amber oval round "(29 unreachable)": "checks nothing reached: are any of them yours?". Step 3: a rose oval round the cover line: "was this expected?". Step 4: the verdict line gets a green underline, "the stamp". Step 5: "Three numbers, not one." and a line; a grey aside about the standard library’s UTF-8 code.',
    mo: ['The summary.', 'Nothing broke.', 'Checks nothing reached.', 'Was this expected?', 'The stamp.', 'Three numbers, not one.'],
    vo: "So, the habit to take away. Here's the summary from the UTF-8 harness. {s1} Zero of four hundred and forty-eight failed. Nothing broke. {s2} Twenty-nine unreachable: checks nothing reached. Are any of them yours? {s3} Zero of one cover properties satisfied. Was that what you expected? Here, yes. {s4} And the verdict: successful. {s5} Three numbers, not one. The verdict tells you nothing failed; the other two tell you how much was really tested. Most of those checks are in the standard library's UTF-8 code, which Kani checks too.",
    why: 'The habit the video ends on: read all three lines, not just the stamp.',
    svg: () => {
      const X = 56, cw = 14.4, Y = [196, 284, 360];
      return hd('Read the whole summary') + t(X, 140, 'SUMMARY:', { s: 18, m: 1, c: 'd' }) +
        t(X, Y[0], ' ** 0 of 448 failed', { s: 24, m: 1 }) + t(X + 21.25 * cw, Y[0], '(29 unreachable)', { s: 24, m: 1 }) + t(X, Y[1], ' ** 0 of 1 cover properties satisfied', { s: 24, m: 1 }) +
        t(X, Y[2], 'VERIFICATION:- {g|SUCCESSFUL}', { s: 24, m: 1 }) +
        frag(1, oval(X + 11.5 * cw, Y[0] - 8, 8.35 * cw, 26, 'g') + t(X + 11.5 * cw, Y[0] + 40, 'nothing broke', { a: 'middle', s: 16, c: 'g', w: 700 })) +
        frag(2, oval(X + 29.25 * cw, Y[0] - 8, 8.9 * cw, 26, 'a') + t(640, Y[0] - 12, 'checks nothing reached:', { s: 16, c: 'a', w: 700 }) + t(640, Y[0] + 10, 'are any of them yours?', { s: 16, c: 'a' })) +
        frag(3, oval(X + 18.5 * cw, Y[1] - 8, 20.5 * cw, 26, 'rd') + t(640, Y[1] - 4, 'was this expected?', { s: 16, c: 'rd', w: 700 })) +
        frag(4, line(X, Y[2] + 10, X + 25 * cw, Y[2] + 10, 'g', { sw: 3 }) + t(X + 26 * cw, Y[2] - 4, 'the stamp', { s: 16, c: 'g', w: 700 })) +
        frag(5, t(40, 440, 'Three numbers, not one.', { s: 24, w: 800 }) +
          t(40, 472, 'The stamp says nothing failed. The other two say how much was really tested.', { s: 18, c: 'p' }) +
          cap(40, 512, 'Most of those 448 checks are in the standard library’s UTF-8 code, which Kani checks too.', { s: 15 }));
    } });

  add({ s: 6, ti: 'Shorter, and for machines', b: '1.7',
    tech: 'Top left: a dim column of 13 bars ("regular: every check"). Step 1: a terminal with the real terse output for check_round_up: VERIFICATION RESULT: ** 0 of 13 failed, VERIFICATION:- SUCCESSFUL, Verification Time; a note at right: per harness only the summary and the verdict; output-format = "terse" works in Cargo.toml too. Step 2: bottom left, a SARIF file (round_up.sarif) and the command; a panel with the real fields: ruleId kani.cbmc.assertion, level error, "[check_round_up] attempt to add with overflow", round_up.rs line 3 column 6, and two more results; tag "for code-scanning tools". Step 3: bottom right, kani.json with an orange padlock and the working command (-Z unstable-options --export-json kani.json); its top-level keys; "format may change".',
    mo: ['The regular report: every check.', 'terse: just the summary.', 'SARIF, for code scanning.', 'JSON: unstable.'],
    vo: "The full report is long: a block for every check. {s1} Output format terse cuts it down to the summary: zero of thirteen failed, and the verdict, for each harness. {s2} For other tools, dash dash sarif writes a SARIF report, the format code-scanning tools read. Each failed check becomes one result, with its harness, its description, and the file, line and column. {s3} And Kani can export JSON: tool versions, configuration, and every harness's result. That one is unstable. It needs dash Z unstable options, and its format may change.",
    why: 'The same verdict, shorter for people and structured for tools.',
    svg: () => {
      let bars = ''; for (let k = 0; k < 13; k++) bars += rect(40, 96 + k * 14, 40 + ((k * 23) % 50), 7, 's', 0.35, { rx: 2 });
      return hd('Shorter, and for machines') + bars + cap(40, 296, 'regular:', { s: 13 }) + cap(40, 312, 'every check', { s: 13 }) +
        frag(1, TT(140, 84, 430, ['$ cargo kani --output-format terse', DIM('…'), 'Checking harness verification::check_round_up...', '', 'VERIFICATION RESULT:', ' ** 0 of 13 failed', '', VER(1), 'Verification Time: 2.6067934s'], { s: 13 }) +
          t(600, 140, 'terse: per harness,', { s: 17, w: 700 }) + t(600, 164, 'just the summary and the verdict', { s: 16 }) +
          cap(600, 200, 'or in Cargo.toml:', { s: 14 }) + cap(600, 222, 'output-format = "terse"', { s: 14, m: 1, c: 'p' })) +
        frag(2, fileIc(40, 336, '', 's') + t(68, 432, '.sarif', { a: 'middle', s: 13, m: 1, c: 'd' }) + t(110, 348, '$ kani round_up.rs --sarif round_up.sarif', { s: 13, m: 1, c: 'p' }) +
          panel(110, 360, 378, ['"ruleId": "kani.cbmc.assertion"', '"level": "error"', 'r|[check_round_up] attempt to add with overflow', 'round_up.rs · line 3 · column 6', 'd|… and two more results'], { s: 13, c: 's' }) +
          cap(110, 504, 'SARIF 2.1.0, for code-scanning tools', { s: 14 })) +
        frag(3, fileIc(520, 362, '', 'tr') + trust(588, 372) + t(548, 458, 'kani.json', { a: 'middle', s: 13, m: 1, c: 'd' }) +
          t(520, 348, '$ cargo kani -Z unstable-options --export-json kani.json', { s: 13, m: 1, c: 'tr' }) +
          ['metadata · project · tools', 'harness_metadata · error_details', 'property_details · cbmc', 'verification_results · coverage'].map((r, k) => t(610, 394 + k * 22, r, { s: 14, m: 1, c: 'p' })).join('') +
          t(610, 500, 'versions, config, every harness’s result', { s: 15 }) + t(610, 522, 'unstable: the format may change', { s: 15, c: 'tr' }));
    } });

  /* ============ S7 · Outro ============ */
  const STK = ['SUCCESS', 'FAILURE', 'UNREACHABLE', 'UNDETERMINED', 'SATISFIED', 'UNSATISFIABLE'];
  add({ s: 7, ti: 'Recap', b: '1.8',
    tech: 'Right: the result stamps stacked as a faint column (the six statuses). Left: four recap rows build, each with a colour chip, a bold title and a line: teal harness, red checks, amber green-can-be-empty, rose cover. Step 5: a teal box with the tease on the round_up harness: four billion squared inputs in seconds; loops need a bound, and Kani says when it was too small. Step 6: a dark end band with the one-line answer and "Model-Checked Rust · video 1 of 5".',
    mo: ['Read the verdict.', 'A harness: every value.', 'Kani checks more than your asserts.', 'Green can be empty.', 'Ask “can this happen?”', 'Loops need a bound.', 'Model-Checked Rust · video 1 of 5.'],
    vo: "So, reading the verdict. {s1} A harness is a test whose inputs are every value: the kani proof attribute and kani any, run with kani or cargo kani. {s2} Kani checks more than your asserts: overflow, division by zero, out-of-bounds indexing, panics. Each one is a check with a status. {s3} Green can be empty. Unreachable checks and over-constrained assumes test nothing, and undetermined means Kani couldn't model the code, so the harness fails. {s4} Ask, can this happen, with a cover, and read the cover line of the summary, because a cover never turns the verdict red. {s5} A harness can check four billion squared inputs in seconds. With loops, it needs a bound, and Kani tells you when the bound was too small. {s6} Write a harness, let every input be possible, and let Kani show you the one that breaks your code.",
    why: 'The video in four lines, and a true tease.',
    svg: () => {
      const R = (f, y, c, title, body) => frag(f, rect(40, y - 22, 10, 48, c, 0.9, { rx: 2 }) + t(66, y - 2, title, { s: 20, w: 700 }) + t(66, y + 22, body, { s: 16, c: 'p' }));
      return hd('Read the verdict') +
        g(STK.map((st, k) => verdict(800, 130 + k * 40, st, { ls: 14 })).join(''), { op: 0.45 }) +
        R(1, 108, 'pf', 'A harness is a test whose inputs are every value', '#[kani::proof] · kani::any() · kani file.rs or cargo kani') +
        R(2, 176, 'r', 'Kani checks more than your asserts', 'overflow, division by zero, out of bounds, panics: each a check') +
        R(3, 244, 'a', 'Green can be empty', 'UNREACHABLE and over-constrained assumes test nothing; UNDETERMINED fails') +
        R(4, 312, 'rd', 'Ask “can this happen?” with cover!', 'read the cover line: a cover never turns the verdict red') +
        frag(5, box(40, 362, 700, 80, 'pf', { fo: 0.07 }) + t(60, 394, 'A harness can check four billion squared inputs in seconds.', { s: 18 }) +
          t(60, 422, 'With loops it needs a bound, and Kani tells you when it was too small.', { s: 17, c: 'pf' })) +
        frag(6, rect(0, 462, 1000, 100.5, BG, 0.97) + t(500, 502, 'Let every input be possible, and let Kani show you the one that breaks your code.', { a: 'middle', s: 19, w: 700 }) +
          t(500, 534, 'Model-Checked Rust · video 1 of 5', { a: 'middle', s: 15, c: 'd' }));
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
