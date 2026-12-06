/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 2)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from.
   All code and Kani output on screen was run with Kani 0.68.0 (CBMC 6.11.0); see the Check notes in OUTLINE.md, Part 2. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, check, cross, ring, rs, tty, cbmc, verdict, note, trust, code, sw, col, n1, hl } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What to carry in', fam: 'pf' },
    { id: 'S2', name: 'Reading the answer', fam: 'z' },
    { id: 'S3', name: 'More than panics', fam: 'er' },
    { id: 'S4', name: 'Assume, call, assert', fam: 'a' },
    { id: 'S5', name: 'Out of bounds', fam: 'ex' },
    { id: 'S6', name: 'Overflow and arithmetic', fam: 'er' },
    { id: 'S7', name: 'Loops and unwinding', fam: 'a' },
    { id: 'S8', name: 'What a bounded proof proves', fam: 'ok' },
    { id: 'S9', name: 'Values of your own types', fam: 'sp' },
    { id: 'S10', name: 'Bounded collections', fam: 'a' },
    { id: 'S11', name: 'Outro', fam: 'in' },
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
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.rx || 0}" fill="${col(c)}" fill-opacity="${fo}"${o.sw ? ` stroke="${col(o.sc || c)}" stroke-width="${o.sw}"` : ''}${o.dash ? ' stroke-dasharray="6 5"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const circ = (x, y, r, c, o = {}) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${o.fill === false ? 'none' : col(c)}" fill-opacity="${o.fo != null ? o.fo : 1}"${o.sw ? ` stroke="${col(c)}" stroke-width="${o.sw}"` : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  // code-card geometry (rs): centre y and baseline of line i, x of column c
  const LY = (y, i, s = 14) => n1(y + 9 + i * s * 1.5 + s * 0.75);
  const BL = (y, i, s = 14) => n1(y + 9 + s + i * s * 1.5);
  const CX = (x, c, s = 14) => n1(x + 16 + c * s * 0.6);
  // a highlight bar behind lines of a code card
  const hlb = (x, y, lines, idx, c, s = 14) => rs(x, y, lines, { s, only: 'hl', hl: [].concat(idx), hc: c });
  // rewrite line i of a card in place
  const reline = (x, y, i, w, txt, s = 14) => rect(x + 12, y + 9 + i * s * 1.5 - 1, w - 15, s * 1.5 + 1, CARD, 1) +
    `<text x="${n1(x + 16)}" y="${BL(y, i, s)}" font-size="${s}" class="mono" xml:space="preserve" fill="${col('i')}">${hl(txt)}</text>`;
  // a terminal sized to its rows
  const TT = (x, y, w, rows, o = {}) => { const s = o.s || 13; return tty(x, y, w, n1(30 + rows.length * s * 1.45 + 12), rows, { ...o, s }); };
  TT.h = (n, s = 13) => n1(30 + n * s * 1.45 + 12);
  // Kani's report lines
  const CHK = (n, name) => `Check ${n}: ${name}`;
  const ST = v => [[' - Status: ', 'p'], [v, v === 'SUCCESS' ? 'g' : v === 'FAILURE' ? 'r' : 'a']];
  const DE = s => ` - Description: "${s}"`;
  const SUM = (txt, bad, extra) => [[' ** ', 'p'], [txt, bad ? 'r' : 'g'], ...(extra ? [[extra, 'a']] : [])];
  const VER = ok => [['VERIFICATION:- ', 'p'], [ok ? 'SUCCESSFUL' : 'FAILED', ok ? 'g' : 'r']];
  const CUT = [['…', 'd']];
  const DIM = s => [[s, 'd']];
  // deterministic scatter
  const rnd = i => { const v = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return v - Math.floor(v); };
  // a cloud of nondeterministic values (lilac)
  const cloud = (cx, cy, rx, ry, o = {}) => {
    const n = o.n || 34, c = o.c || 'sp';
    let s = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${col(c)}" fill-opacity="${o.fo != null ? o.fo : 0.09}" stroke="${col(c)}" stroke-width="2" stroke-dasharray="5 5"/>`;
    for (let i = 0; i < n; i++) {
      const a = rnd(i + (o.seed || 0)) * Math.PI * 2, r = Math.sqrt(rnd(i + 97 + (o.seed || 0))) * 0.82;
      s += circ(cx + Math.cos(a) * r * rx, cy + Math.sin(a) * r * ry, 2.6, c, { op: 0.75 });
    }
    return s;
  };
  // estimate_size as a decision tree: root, three tests, six leaves; leaf 2 is the special branch
  const tree = (x, y, bad = ['panic!', 'r'], o = {}) => {
    const k = o.k || 1, C = [48, 160, 272], L = [23, 73, 135, 185, 247, 297], CL = ['x<128', 'x>1022', 'x<2048'], LL = ['1', '3', bad[0], '5', '7', '9'];
    let s = '';
    C.forEach(cx => { s += line(160, 14, cx, 44, 'd', { sw: 1.5 }); });
    L.forEach((lx, i) => { s += line(C[Math.floor(i / 2)], 68, lx, 100, i === 2 ? bad[1] : 'd', { sw: 1.5 }); });
    if (o.path) s += line(160, 14, 160, 44, 'r', { sw: 3.5 }) + line(160, 68, 135, 100, 'r', { sw: 3.5 });
    s += circ(160, 0, 15, 's', { fo: 0.2, sw: 2 }) + t(160, 5, 'x', { a: 'middle', s: 14, m: 1, c: 's' });
    C.forEach((cx, i) => { s += box(cx - 36, 44, 72, 24, 's', { rx: 6, fo: 0.12, sw: 1.5 }) + t(cx, 61, CL[i], { a: 'middle', s: 13, m: 1, c: 'p' }); });
    L.forEach((lx, i) => {
      const c = i === 2 ? bad[1] : 'ex';
      s += box(lx - 22, 100, 44, 24, c, { rx: 6, fo: i === 2 ? 0.3 : 0.12, sw: 1.5 }) + t(lx, 117, LL[i], { a: 'middle', s: 13, m: 1, c: i === 2 ? bad[1] : 'p' });
    });
    if (o.path) s += circ(135, 136, 6, 'r') + t(135, 158, o.path, { a: 'middle', s: 13, m: 1, c: 'r' });
    return g(s, { x, y, k });
  };
  // a row of buffer cells
  const cells = (x, y, n, w, h, labels, c = 'ex', o = {}) => {
    let s = '';
    for (let i = 0; i < n; i++) s += box(x + i * (w + (o.gap != null ? o.gap : 4)), y, w, h, c, { rx: 4, fo: o.fo != null ? o.fo : 0.15, sw: 1.5 }) +
      (labels ? t(x + i * (w + (o.gap != null ? o.gap : 4)) + w / 2, y + h / 2 + 5, labels[i] != null ? labels[i] : '', { a: 'middle', s: o.s || 14, m: 1, c: o.lc || 'p' }) : '');
    return s;
  };
  // hatched "someone else's memory"
  const hatch = (x, y, w, h, c = 'd') => {
    let s = rect(x, y, w, h, c, 0.08, { rx: 4, sw: 1.5, dash: 1 });
    for (let k = -h; k < w; k += 10) {
      const x1 = Math.max(x, x + k), y1 = y + h - Math.max(0, -k), x2 = Math.min(x + w, x + k + h), y2 = y + h - (Math.min(x + w, x + k + h) - (x + k));
      s += line(x1, y1, x2, y2, c, { sw: 1, op: 0.6 });
    }
    return s;
  };
  // the scissors that cut a loop's copies short
  const scissor = (x, y, c = 'a') => circ(x - 7, y + 14, 5, c, { fill: false, sw: 2 }) + circ(x + 7, y + 14, 5, c, { fill: false, sw: 2 }) +
    line(x - 4, y + 10, x + 6, y - 14, c, { sw: 2.5 }) + line(x + 4, y + 10, x - 6, y - 14, c, { sw: 2.5 });

  /* ---------------- shared code (as run) ---------------- */
  const EST = ['fn estimate_size(x: u32) -> u32 {', '    if x < 256 {', '        if x < 128 {', '            return 1;', '        } else {', '            return 3;', '        }',
    '    } else if x < 1024 {', '        if x > 1022 {', '            panic!("Oh no, a failing corner case!");', '        } else {', '            return 5;', '        }',
    '    } else {', '        if x < 2048 {', '            return 7;', '        } else {', '            return 9;', '        }', '    }', '}'];
  const HAR = ['#[kani::proof]', 'fn check_estimate_size() {', '    let x: u32 = kani::any();', '    estimate_size(x);', '}'];
  const VS = ['#[kani::proof]', 'fn verify_success() {', '    let x: u32 = kani::any();', '    kani::assume(x < 4096);', '    let y = estimate_size(x);', '    assert!(y < 10);', '}'];
  const GW = ['fn get_wrapped(i: usize, a: &[u32]) -> u32 {', '    if a.len() == 0 {', '        return 0;', '    }', '    return a[i % a.len() + 1];', '}'];
  const MP1 = ['fn find_midpoint(low: u32, high: u32) -> u32 {', '    return low + (high - low) / 2;', '}'];
  const IP = ['fn initialize_prefix(length: usize, buffer: &mut [u8]) {', '    // Let\'s just ignore invalid calls', '    if length > buffer.len() {', '        return;', '    }', '', '    for i in 0..=length {', '        buffer[i] = 0;', '    }', '}'];
  const CIP_BODY = ['fn check_initialize_prefix() {', '    const LIMIT: usize = 10;', '    let mut buffer: [u8; LIMIT] = [1; LIMIT];', '', '    let length = kani::any();', '    kani::assume(length <= LIMIT);', '', '    initialize_prefix(length, &mut buffer);', '}'];

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Ten thousand random inputs', b: '2.1',
    tech: 'Left: estimate_size (blue gutter), 21 lines, the panic! line on it. Right: the proptest! block (10,000 cases, config cut with …). Step 1: terminal "test tests::doesnt_crash ... ok", a u32 number line 0 … 4,294,967,295 with 40 green dots raining onto it. Step 2: the panic line glows red; a zoom wedge from the left end of the line opens onto an inset 1020 … 1026 with 1023 red; caption with the odds.',
    mo: ['A function and a property test.', 'Ten thousand random inputs: all pass.', 'One bad input: 1023.'],
    vo: "Here's a small Rust function. It sorts a u32 into size classes, and one branch, deep inside, panics. {s1} A property test throws ten thousand random u32s at it. Every one passes. Not one of them broke it. {s2} But there is exactly one bad input: ten twenty-three, the only number above ten twenty-two and below ten twenty-four. Out of four billion values, ten thousand random tries find it about once in every four hundred and thirty thousand runs.",
    why: 'A bug that random testing almost never finds.',
    svg: () => {
      const X0 = 560, X1 = 940, NY = 392;
      let dots = '';
      for (let i = 0; i < 42; i++) dots += circ(X0 + 6 + rnd(i + 5) * (X1 - X0 - 12), NY - 10 - rnd(i + 51) * 22, 3, 'g', { op: 0.85 });
      const IN = [1020, 1021, 1022, 1023, 1024, 1025, 1026];
      return hd('Ten thousand random inputs') +
        rs(40, 74, EST, { s: 14, gut: 'e'.repeat(21) }) +
        rs(560, 74, ['proptest! {', '    #![proptest_config(…with_cases(10000))]', '    #[test]', '    fn doesnt_crash(x: u32) {', '        estimate_size(x);', '    }', '}'], { s: 14 }) +
        frag(1, TT(560, 250, 400, ['$ cargo test', [['test tests::doesnt_crash ... ', 'p'], ['ok', 'g']], [['test result: ', 'p'], ['ok', 'g'], ['. 2 passed; 0 failed; …', 'p']]]) +
          line(X0, NY, X1, NY, 's', { sw: 3 }) + dots + cap(X0, NY + 20, '0', { s: 13, a: 'middle' }) + cap(X1, NY + 20, '4,294,967,295', { s: 13, a: 'end' }) +
          cap(750, NY + 20, 'u32', { s: 13, a: 'middle', m: 1 })) +
        frag(2, hlb(40, 74, EST, 9, 'r') + circ(X0 + 1, NY, 4, 'r') +
          line(X0 + 1, NY + 4, 580, 436, 'r', { sw: 1.2, dash: 1 }) + line(X0 + 1, NY + 4, 930, 436, 'r', { sw: 1.2, dash: 1 }) +
          box(580, 436, 350, 46, 'r', { fo: 0.04, rx: 6, sw: 1.2 }) +
          IN.map((v, i) => t(612 + i * 48, 465, String(v), { a: 'middle', s: 14, m: 1, c: v === 1023 ? 'r' : 'd', w: v === 1023 ? 800 : 500 })).join('') +
          t(560, 516, '1 bad input in 4,294,967,296. 10,000 random tries hit it', { s: 15, c: 'p' }) +
          t(560, 537, 'about once in 430,000 runs.', { s: 15, c: 'p' }));
    } });

  add({ s: 0, ti: 'Every value at once', b: '2.1',
    tech: 'Left: the teal harness (#[kani::proof], let x: u32 = kani::any();, estimate_size(x)). Step 1: a lilac cloud "x: every u32" flows into the slate CBMC machine; out of it a terminal with the RESULTS entry (FAILURE, the panic message) and the VERIFICATION:- FAILED stamp. Step 2: one red dot pulled from the cloud: x = 1023. Step 3: a dark band with the title card.',
    mo: ['A Kani proof harness.', 'Every u32 goes in; FAILED comes out.', 'The value: x = 1023.', 'One in Four Billion · Model-Checked Rust · video 2 of 5.'],
    vo: "Now the same function, checked with Kani. A proof harness looks like a test, but its input comes from kani::any(). {s1} That x isn't one random number. It stands for every u32 at once. Kani hands the whole cloud to its checker, and the answer comes back almost at once: verification failed, with the panic message. {s2} The value that does it is ten twenty-three. Kani didn't get lucky. It checked every value at once. {s3} This video is about writing harnesses like this one: what Kani checks, how to narrow the inputs, how to handle loops, and how to make values of your own types.",
    why: 'What Kani adds over a test, and the title.',
    svg: () => hd('Every value at once') +
      rs(40, 84, HAR, { s: 17, gut: 'hhhhh' }) +
      frag(1, cloud(200, 340, 150, 62) + t(200, 428, 'x: every u32, 0 … 4,294,967,295', { a: 'middle', s: 15, c: 'sp' }) +
        arr(356, 340, 404, 340, 'sp') + cbmc(410, 300, { w: 130, h: 80 }) + arr(546, 340, 594, 340, 'd') +
        TT(600, 112, 360, ['RESULTS:', CHK(1, 'estimate_size.assertion.1'), ST('FAILURE'), [[' - Description:', 'p']], [['   "Oh no, a failing corner case!"', 'r']], CUT, VER(false)]) +
        stamp(780, 352, 'FAILED', 'r', { s: 24 })) +
      frag(2, circ(268, 366, 7, 'r') + line(268, 366, 300, 470, 'r', { sw: 1.5, dash: 1 }) + t(300, 492, 'x = 1023', { a: 'middle', s: 24, m: 1, c: 'r', w: 800 }) +
        t(640, 470, "Kani didn't get lucky.", { s: 20 }) + t(640, 498, 'It checked every value at once.', { s: 20, c: 'sp' })) +
      frag(3, rect(0, 196, 1000, 170, BG, 0.96) + t(500, 284, 'One in Four Billion', { a: 'middle', s: 58, w: 800 }) +
        t(500, 326, 'Model-Checked Rust · video 2 of 5', { a: 'middle', s: 18, c: 'd' })) });

  /* ============ S1 · What to carry in ============ */
  add({ s: 1, ti: 'What to carry in', b: '2.2',
    tech: 'Four tiles in a 2 × 2 grid, built in turn, each with a colour strip. 1 teal "A proof harness": the harness with #[cfg(kani)] dimmed and captioned "left out of normal builds"; three commands (cargo kani, kani file.rs, --harness name). 2 lilac "kani::any()": the let line and a cloud. 3 slate "The checker": harness + code into CBMC (SAT box inside), "any input that breaks a check?". 4 "The answer": SUCCESS ✓ and FAILURE ✗ rows, stamps SUCCESSFUL / FAILED.',
    mo: ['Four things to carry in.', 'A proof harness.', 'kani::any(): every value.', 'The checker.', 'The answer.'],
    vo: "Before going further, four things to carry with you. {s1} A proof harness looks like a test: a function with no arguments, marked #[kani::proof]. The cfg kani line above it leaves it out of normal builds. cargo kani runs every harness in a crate, kani on a file runs a single file, and the harness flag picks one by name. {s2} kani::any() doesn't pick a value. It stands for every value of its type at once. {s3} Kani turns the harness and everything it calls into one logical question for a solver: is there any input that breaks a check? {s4} And the answer. Successful means no value in the cloud breaks anything. Failed means at least one does.",
    why: 'A one-frame refresher so the video stands alone.',
    svg: () => {
      const T = (i, c, title, body) => {
        const x = 40 + (i % 2) * 470, y = 112 + Math.floor(i / 2) * 218;
        return frag(i + 1, box(x, y, 450, 206, c, { fo: 0.04 }) + rect(x, y + 10, 5, 186, c, 0.9, { rx: 2 }) + t(x + 20, y + 30, title, { s: 18, w: 700, c }) + body(x, y));
      };
      return hd('What to carry in') +
        T(0, 'pf', 'A proof harness', (x, y) => rs(x + 20, y + 44, ['d|#[cfg(kani)]', '#[kani::proof]', 'fn check_estimate_size() {', '    let x: u32 = kani::any();', '    estimate_size(x);', '}'], { s: 14, gut: ' hhhhh' }) +
          cap(x + 150, LY(y + 44, 0) + 5, '← not in normal builds', { s: 13 }) +
          [['cargo kani', 'every harness'], ['kani file.rs', 'one file'], ['--harness name', 'pick one']].map(([c, d], k) =>
            t(x + 310, y + 104 + k * 34, c, { s: 13, m: 1, c: 'pf' }) + cap(x + 310, y + 120 + k * 34, d, { s: 13 })).join('')) +
        T(1, 'sp', 'kani::any()', (x, y) => t(x + 20, y + 64, 'let x: u32 = kani::any();', { s: 16, m: 1 }) + cloud(x + 225, y + 128, 150, 36, { n: 30 }) +
          t(x + 225, y + 192, 'stands for every value of its type, at once', { a: 'middle', s: 15, c: 'sp' })) +
        T(2, 's', 'The checker', (x, y) => box(x + 20, y + 56, 130, 38, 'pf', { l: 'harness', ls: 15, fo: 0.1 }) + box(x + 20, y + 104, 130, 38, 'ex', { l: 'code it calls', ls: 15, fo: 0.1 }) +
          arr(156, 0, 0, 0, 'd', { op: 0 }) + arr(x + 156, y + 99, x + 186, y + 99, 'd') + cbmc(x + 192, y + 56, { w: 120, h: 86 }) +
          box(x + 262, y + 112, 42, 22, 's', { l: 'SAT', ls: 13, fo: 0.25, rx: 4, sw: 1.5 }) + arr(x + 318, y + 99, x + 340, y + 99, 'd') +
          t(x + 348, y + 84, 'any input', { s: 15 }) + t(x + 348, y + 104, 'that breaks', { s: 15 }) + t(x + 348, y + 124, 'a check?', { s: 15 }) +
          cap(x + 20, y + 186, 'one logical question for a solver', { s: 15 })) +
        T(3, 'i', 'The answer', (x, y) => verdict(x + 34, y + 70, 'SUCCESS', { l: 'Status: SUCCESS' }) + verdict(x + 34, y + 98, 'FAILURE', { l: 'Status: FAILURE' }) +
          stamp(x + 120, y + 148, 'SUCCESSFUL', 'g', { s: 17 }) + stamp(x + 332, y + 148, 'FAILED', 'r', { s: 17 }) +
          cap(x + 120, y + 194, 'no value breaks anything', { a: 'middle', s: 14 }) + cap(x + 332, y + 194, 'at least one does', { a: 'middle', s: 14 }));
    } });

  /* ============ S2 · Reading the answer ============ */
  add({ s: 2, ti: 'Anatomy of a result', b: '2.3',
    tech: 'A terminal with the RESULTS entry and SUMMARY block for check_estimate_size, as printed. Step 1: four labels with arrows point at the check name, status, description and location. Step 2: a bracket on the SUMMARY block: "how many checks failed, and where". Step 3: the VERIFICATION line labelled "the verdict for the whole harness", and a caption below.',
    mo: ['A failed run, in full.', 'One check, four fields.', 'The summary.', 'The verdict.'],
    vo: "Here's that failure in full. Kani's report has two parts. {s1} First, the results: one entry per check. A check is one thing that could go wrong. This one has a name, made of the function and the kind of check; a status, failure; a description, here the panic message; and a location: file, line and column. {s2} Then the summary counts how many checks failed, here one of one, and lists each failed check with its file and line. {s3} The last line is the verdict for the whole harness: verification failed.",
    why: 'How to read the report every later frame shows.',
    svg: () => {
      const y0 = 84, s = 14, RY = i => n1(y0 + 30 + s + i * s * 1.45);
      const lab = (i, txt, f) => frag(f, arr(574, RY(i) - 5, 560, RY(i) - 5, 'a', { h: 8, sw: 2 }) + t(584, RY(i), txt, { s: 15, c: 'a' }));
      return hd('Anatomy of a result') +
        TT(40, y0, 510, ['RESULTS:', CHK(1, 'estimate_size.assertion.1'), ST('FAILURE'), DE('Oh no, a failing corner case!'), ' - Location: src/lib.rs:14:13 in function …', '',
          'SUMMARY:', SUM('1 of 1 failed', true), 'Failed Checks: Oh no, a failing corner case!', ' File: "src/lib.rs", line 14, in estimate_size', '', VER(false)], { s }) +
        lab(1, 'check name: function, kind, number', 1) + lab(2, 'status', 1) + lab(3, 'description: what went wrong', 1) + lab(4, 'location: file, line, column', 1) +
        frag(2, line(566, RY(6) - 14, 566, RY(9) + 4, 'a', { sw: 2 }) + line(560, RY(6) - 14, 566, RY(6) - 14, 'a', { sw: 2 }) + line(560, RY(9) + 4, 566, RY(9) + 4, 'a', { sw: 2 }) +
          t(584, RY(7) + 4, 'summary: how many checks failed,', { s: 15, c: 'a' }) + t(584, RY(8) + 6, 'and where each one is', { s: 15, c: 'a' })) +
        lab(11, 'the verdict for the whole harness', 3) +
        frag(3, t(500, 444, 'Each check is one thing that could go wrong.', { a: 'middle', s: 20 }) +
          t(500, 476, 'The summary counts how many did.', { a: 'middle', s: 20, c: 'p' }));
    } });

  const EST_P = ['fn estimate_size(x: u32) -> u32 {', '    if x < 256 {', '        …', '    } else if x < 1024 {', '        if x > 1022 {', '            panic!("Oh no, a failing corner case!");', '        } else {', '            return 5;', '        }', '    } else {', '        …', '    }', '}'];
  add({ s: 2, ti: 'Checks you didn’t write', b: '2.3',
    tech: 'Left: the harness, and under it a dashed empty slot "no assert! of our own". Right: estimate_size, cut with …, panic! line in place. Step 1: a slate pin on the panic! line and a row of chips: what Kani checks by default. Step 2: a green line: "If this had come back SUCCESSFUL, that would be a proof: no u32 makes estimate_size panic."',
    mo: ['No assert! in the harness.', 'Checked by default.', 'Success would be a proof.'],
    vo: "Notice what the harness doesn't have: an assert of its own. We never asked Kani to look for a panic. {s1} It always does. By default, every harness is checked for a whole set of errors: any reachable panic, any failing assert, arithmetic overflow, division by zero, indexing out of bounds, and bad pointer reads. Each place where one of those could happen becomes a check. {s2} And the flip side: if this had come back successful, that would be a proof. No u32 can make this function panic.",
    why: 'Kani checks for errors you never asked about.',
    svg: () => {
      const CH = ['panic!', 'failing assert!', 'overflow', 'division by zero', 'out-of-bounds index', 'bad pointer reads'];
      let x = 40, chips = '';
      CH.forEach(c => { chips += pill(x, 410, c, 's', { s: 14, h: 30, m: c.endsWith('!') }); x += pill.width(c, 14, c.endsWith('!')) + 10; });
      return hd('Checks you didn’t write') +
        rs(40, 92, HAR, { s: 15, gut: 'hhhhh' }) +
        box(40, 236, 293, 44, 'd', { fo: 0.02, dash: 1, sw: 1.5 }) + t(186, 263, 'no assert! of our own', { a: 'middle', s: 15, c: 'd' }) +
        rs(470, 92, EST_P, { s: 14, gut: 'e'.repeat(13) }) +
        frag(1, hlb(470, 92, EST_P, 5, 's') + circ(452, LY(92, 5), 7, 's', { sw: 2, fo: 0.4 }) + line(452, LY(92, 5) + 7, 452, LY(92, 5) + 20, 's', { sw: 2.5 }) +
          t(40, 396, 'Checked in every harness, without asking:', { s: 16, c: 's' }) + chips) +
        frag(2, t(500, 498, 'If this had come back SUCCESSFUL, that would be a proof:', { a: 'middle', s: 19, c: 'g' }) +
          t(500, 526, 'no u32 can make estimate_size panic.', { a: 'middle', s: 19, c: 'g' }));
    } });

  const PB = ['#[test]', 'fn kani_concrete_playback_check_estimate_size_…() {', '    let concrete_vals: Vec<Vec<u8>> = vec![', '        // 1023', '        vec![255, 3, 0, 0],', '    ];', '    kani::concrete_playback_run(concrete_vals, check_estimate_size);', '}'];
  add({ s: 2, ti: 'From failure to a test', b: '2.3',
    tech: 'Top: the command with -Z concrete-playback --concrete-playback=inplace and Kani’s INFO line; an orange padlock chip "-Z concrete-playback · experimental". Step 1: the generated #[test] types itself in; the // 1023 line glows red, with "255 + 3 × 256 = 1023" beside the byte vector. Step 2: cargo kani playback runs it: the same panic, test result FAILED; caption.',
    mo: ['Concrete playback, an experimental feature.', 'The counterexample, as a unit test.', 'It runs as an ordinary failing test.'],
    vo: "By default, Kani tells you that a check fails, not which input made it fail. To get the input, there's concrete playback. It's an experimental feature, so it's switched on with -Z concrete playback. {s1} Kani writes the counterexample into your source file as a unit test. The input is stored as bytes: two fifty-five, three, zero, zero, which is ten twenty-three. {s2} Run it, and it fails as an ordinary test, with the same panic. Kani hands you the input as a test you can run, debug and keep.",
    why: 'Turns a failure into an input you can debug.',
    svg: () => hd('From failure to a test') +
      TT(40, 74, 650, ['$ cargo kani -Z concrete-playback --concrete-playback=inplace', 'INFO: Now modifying the source code to include the concrete playback unit test:', '  - kani_concrete_playback_check_estimate_size_….']) +
      pill(720, 120, '-Z concrete-playback', 'tr', { s: 13, m: 1, h: 28 }) + trust(730, 172) + t(744, 178, 'experimental', { s: 14, c: 'tr', w: 600 }) +
      frag(1, rs(40, 206, PB, { s: 14, gut: 'hhhhhhhh', title: 'src/lib.rs, added by Kani' }) + hlb(40, 206, PB, 3, 'r') +
        t(680, LY(206, 4) + 5, '255 + 3 × 256 = 1023', { s: 15, m: 1, c: 'r' }) + cap(680, LY(206, 4) + 27, 'x, as little-endian bytes', { s: 14 })) +
      frag(2, TT(40, 410, 560, ['$ cargo kani playback -Z concrete-playback', "thread '…' panicked at src/lib.rs:14:13:", [['Oh no, a failing corner case!', 'r']], [['test result: ', 'p'], ['FAILED', 'r'], ['. 2 passed; 1 failed; …', 'p']]]) +
        t(630, 458, 'An ordinary failing test:', { s: 18 }) + t(630, 484, 'run it, debug it, keep it.', { s: 18, c: 'p' })) });

  /* ============ S3 · More than panics ============ */
  const NUL = ['+2d|#[allow(deref_nullptr)]', 'fn estimate_size(x: u32) -> u32 {', '    …', '    } else if x < 1024 {', '        if x > 1022 {', '            unsafe { return *(0 as *const u32) };', '        } else {', '            return 5;', '        }', '    …', '}'];
  add({ s: 3, ti: 'A null pointer', b: '2.4',
    tech: 'Left: estimate_size with the panic! branch replaced by unsafe { return *(0 as *const u32) } (blue, line glowing). Right: the decision tree with that leaf red, labelled *null. Step 1: a compiler terminal stamps red: error: dereferencing a null pointer, = note: #[deny(deref_nullptr)] on by default. Step 2: a grey #[allow(deref_nullptr)] line slides on top ("for the demo only"); Kani’s terminal: Check 2 safety_check FAILURE "null pointer dereference occurred", 1 of 3 failed, FAILED.',
    mo: ['The panic becomes a null-pointer read.', 'The compiler rejects it.', 'With the lint allowed, Kani finds it.'],
    vo: "Kani finds more than panics. Swap the panic for something worse: an unsafe read through a null pointer. {s1} These days the compiler stops this one itself. Dereferencing a null pointer is a hard error, denied by default. {s2} Switch the lint off, just for the demo, and Kani still finds it. The read happens when x is ten twenty-three, and Kani knows that address is null. The check that fails is a safety check: null pointer dereference occurred.",
    why: 'Kani catches undefined behaviour, not just panics.',
    svg: () => hd('A null pointer') +
      rs(40, 84, NUL, { s: 14, gut: ' eeeeeeeeee' }) + hlb(40, 84, NUL, 5, 'r') +
      frag(2, cap(262, LY(84, 0) + 5, '← for the demo only', { s: 13 })) +
      tree(620, 100, ['*null', 'r']) +
      frag(1, TT(540, 270, 420, [[['error', 'r'], [': dereferencing a null pointer', 'p']], CUT, '  = note: `#[deny(deref_nullptr)]` on by default'], { title: 'compiler' }) +
        t(750, 396, 'The compiler catches this one.', { a: 'middle', s: 16, c: 'p' })) +
      frag(2, TT(40, 340, 470, [CHK(2, 'estimate_size.safety_check.2'), ST('FAILURE'), [[' - Description:', 'p']], [['   "null pointer dereference occurred"', 'r']], SUM('1 of 3 failed', true), VER(false)], { title: 'kani' }) +
        t(540, 452, 'With the lint off, Kani finds it:', { s: 17 }) + t(540, 478, 'at x = 1023 the address is null.', { s: 17, c: 'r' })) });

  const SHF = ['fn estimate_size(x: u32) -> u32 {', '    …', '    } else if x < 1024 {', '        if x > 1022 {', '            return 1 << x;', '        } else {', '            return 5;', '        }', '    …', '}'];
  add({ s: 3, ti: 'One the compiler can’t see', b: '2.4',
    tech: 'Left: the branch becomes return 1 << x; (line glowing). Right: the tree with leaf "1<<x". Step 1: a green compiler box "builds, no warnings"; Kani’s terminal: "attempt to shift left with overflow", 1 of 1 failed, FAILED. Step 2: 1023 travels down the tree (red path); a 32-cell u32 ruler with the 1 at bit 0 and an arrow running far off the end: "shifted 1023 places".',
    mo: ['The branch shifts 1 left by x.', 'It builds; Kani reports an overflow.', 'Shifting past 32 bits.'],
    vo: "Here's one the compiler doesn't complain about at all. Make that branch return one, shifted left by x. {s1} It builds, with no warnings. Kani reports a failure: attempt to shift left with overflow. {s2} The only input that reaches this line is ten twenty-three, and a u32 has thirty-two bits. Shifting by more than the width of the type is an overflow. Rust checks for it in debug builds; Kani checks it for every input that can reach it.",
    why: 'A failure no compiler warning points at.',
    svg: () => {
      const bx = k => 40 + k * 18;
      return hd('One the compiler can’t see') +
        rs(40, 84, SHF, { s: 14, gut: 'eeeeeeeeee' }) + hlb(40, 84, SHF, 4, 'r') +
        tree(620, 100, ['1<<x', 'r']) +
        frag(1, box(400, 120, 200, 70, 'g', { fo: 0.06 }) + check(428, 166, 'g', 28) + t(450, 150, 'compiler:', { s: 15, c: 'g' }) + t(450, 172, 'no warnings', { s: 15, c: 'g' }) +
          TT(400, 270, 560, [CHK(1, 'estimate_size.assertion.1'), ST('FAILURE'), DE('attempt to shift left with overflow'), SUM('1 of 1 failed', true), VER(false)], { title: 'kani' })) +
        frag(2, tree(620, 100, ['1<<x', 'r'], { path: 'x = 1023' }) +
          cells(40, 440, 32, 15, 28, Array.from({ length: 32 }, (_, k) => k === 0 ? '1' : ''), 'ex', { gap: 3, s: 13 }) +
          cap(40, 488, 'bit 0', { s: 13 }) + cap(bx(31) + 14, 488, 'bit 31', { s: 13, a: 'end' }) +
          arr(48, 432, 950, 432, 'r', { dash: 1 }) + t(950, 424, 'shifted 1023 places …', { s: 15, c: 'r', a: 'end' }) +
          t(40, 530, 'A u32 has 32 bits: shifting by more than the width is an overflow.', { s: 17, c: 'p' }));
    } });

  /* ============ S4 · Assume, call, assert ============ */
  const EST2 = ['fn estimate_size(x: u32) -> u32 {', '    assert!(x < 4096);', '', '    if x < 256 {', '    …', '    } else if x < 1024 {', '        if x > 1022 {', '            return 4;', '        } else {', '    …', '}'];
  add({ s: 4, ti: 'Say what you expect', b: '2.5',
    tech: 'Left: estimate_size with assert!(x < 4096); at the top (glowing) and the old panic branch now return 4. Step 1: the old harness will_fail on the right (any u32). Step 2: Kani’s terminal: "assertion failed: x < 4096", 1 of 1 failed, FAILED. Step 3: caption: not an interesting failure.',
    mo: ['The function states what it expects.', 'The old harness, unchanged.', 'It fails on the new assert.', 'Not an interesting failure.'],
    vo: "This function seems built for a few thousand inputs, so let it say so. The panic branch now returns four, and the function starts with an assert: x is less than four thousand and ninety-six. {s1} Now run the old harness, which still hands it every u32. {s2} It fails, on the new assert. {s3} That's not interesting. Of course a caller who breaks the function's precondition gets a failure. The harness has to call the function the way it's meant to be called.",
    why: 'A harness that ignores preconditions finds nothing useful.',
    svg: () => hd('Say what you expect') +
      rs(40, 84, EST2, { s: 15, gut: 'eeeeeeeeeee' }) + hlb(40, 84, EST2, [1, 7], 'ex', 15) +
      cap(262, LY(84, 7, 15) + 5, '← was the panic', { s: 14 }) +
      frag(1, rs(430, 84, ['#[kani::proof]', 'fn will_fail() {', '    let x: u32 = kani::any();', '    let y = estimate_size(x);', '}'], { s: 15, gut: 'hhhhh' }) +
        cap(430 + 293 + 14, LY(84, 2, 15) + 5, 'every u32', { s: 14, c: 'sp' })) +
      frag(2, TT(430, 236, 530, [CHK(1, 'estimate_size.assertion.1'), ST('FAILURE'), DE('assertion failed: x < 4096'), CUT, SUM('1 of 1 failed', true), VER(false)])) +
      frag(3, t(500, 470, 'Of course callers who break the precondition fail.', { a: 'middle', s: 20 }) +
        t(500, 500, 'The harness has to call the function the way it’s meant to be called.', { a: 'middle', s: 17, c: 'p' })) });

  add({ s: 4, ti: 'Narrow the cloud', b: '2.5',
    tech: 'Left: verify_success, its assume and assert lines arriving in turn. Right: a lilac cloud "x: every u32". Step 1: the gold kani::assume(x < 4096) line glows; the cloud passes a gold gate and only a thin slice 0 … 4095 comes out. Step 2: teal assert!(y < 10) at the end. Step 3: terminal with two SUCCESS rows, 0 of 2 failed, and a green SUCCESSFUL stamp. Step 4: a gold note: the description is the assertion’s text, whatever the status.',
    mo: ['The harness, before the assume.', 'assume narrows the inputs.', 'assert states the result.', 'Two checks succeed: verified.', 'The description is the assertion’s text.'],
    vo: "Here's a harness that calls it properly. {s1} kani::assume narrows the cloud. It doesn't check anything. It tells Kani: only consider inputs where this holds. Now x runs from zero to four thousand and ninety-five. {s2} Then call the function, and assert what should come out: y is less than ten. {s3} Two checks, both successful, and the harness verifies. {s4} One thing that trips people up. The description is always the assertion's text, assertion failed, even when the check succeeds.",
    why: 'kani::assume and assert!: the two halves of a harness.',
    svg: () => {
      const L = ['#[kani::proof]', 'fn verify_success() {', '    let x: u32 = kani::any();', '+1    kani::assume(x < 4096);', '    let y = estimate_size(x);', '+2    assert!(y < 10);', '}'];
      return hd('Narrow the cloud') +
        rs(40, 84, L, { s: 16, gut: 'hhhhhhh' }) +
        cloud(510, 180, 100, 62) + cap(510, 266, 'x: every u32', { a: 'middle', s: 15, c: 'sp' }) +
        frag(1, hlb(40, 84, L, 3, 'a', 16) + arr(614, 180, 640, 180, 'sp') + rect(646, 124, 10, 112, 'a', 0.9, { rx: 3 }) +
          t(651, 114, 'x < 4096', { a: 'middle', s: 14, m: 1, c: 'a' }) + arr(660, 180, 690, 180, 'sp') +
          rect(696, 170, 200, 20, 'sp', 0.6, { rx: 4 }) + cap(696, 212, '0', { s: 13, m: 1 }) + cap(896, 212, '4095', { s: 13, m: 1, a: 'end' }) +
          t(796, 240, 'only these are considered', { a: 'middle', s: 14, c: 'a' })) +
        frag(2, hlb(40, 84, L, 5, 'pf', 16)) +
        frag(3, TT(40, 300, 520, [CHK(1, 'estimate_size.assertion.1'), ST('SUCCESS'), DE('assertion failed: x < 4096'), CHK(2, 'verify_success.assertion.1'), ST('SUCCESS'), DE('assertion failed: y < 10'), CUT, SUM('0 of 2 failed', false), VER(true)]) +
          stamp(770, 352, 'SUCCESSFUL', 'g', { s: 22 })) +
        frag(4, note(600, 430, 360, 72, 'The description is the assertion’s text,\nwhatever the status.', 'a', { s: 15 }));
    } });

  add({ s: 4, ti: 'The pattern', b: '2.5',
    tech: 'verify_success at 17 px, split by three bands: gold "assume what callers promise" (the any and assume lines), blue "call the code", teal "assert what should come out", each label on the right as its band lights. Step 4: a line comparing with a property test. Step 5: a gold caution box about assume.',
    mo: ['The shape of a harness.', 'Assume what callers promise.', 'Call the code.', 'Assert what should come out.', 'Like a property test, over every value.', 'Every assume removes inputs.'],
    vo: "That's the shape of most harnesses. {s1} First, set up the inputs, and assume what callers promise. {s2} Then call the code. {s3} Then assert what should come out. {s4} It's the shape of a good property test, too. The difference is that the inputs are every value, not a sample. {s5} One caution. Every assume removes inputs from the proof. Keep only the ones callers really promise, or you'll prove something about inputs that never got checked.",
    why: 'The assume, call, assert pattern, named.',
    svg: () => {
      const s = 17, y = 96;
      const band = (f, i0, i1, c, lab) => frag(f, hlb(40, y, VS, Array.from({ length: i1 - i0 + 1 }, (_, k) => i0 + k), c, s) +
        line(384, (LY(y, i0, s) + LY(y, i1, s)) / 2, 410, (LY(y, i0, s) + LY(y, i1, s)) / 2, c, { sw: 2 }) +
        t(420, (LY(y, i0, s) + LY(y, i1, s)) / 2 + 7, lab, { s: 20, c, w: 700 }));
      return hd('The pattern') + rs(40, y, VS, { s, gut: 'hhhhhhh' }) +
        band(1, 2, 3, 'a', 'assume what callers promise') + band(2, 4, 4, 'ex', 'call the code') + band(3, 5, 5, 'pf', 'assert what should come out') +
        frag(4, t(40, 352, 'The shape of a good property test, too.', { s: 20 }) +
          t(40, 382, 'The difference: the inputs are every value, not a sample.', { s: 18, c: 'sp' })) +
        frag(5, box(40, 424, 920, 82, 'a', { fo: 0.07 }) + t(64, 458, 'Every assume removes inputs from the proof.', { s: 19, c: 'a', w: 700 }) +
          t(64, 486, 'Keep only the ones callers really promise.', { s: 17, c: 'p' }));
    } });

  /* ============ S5 · Out of bounds ============ */
  const PT2 = ['proptest! {', '    #[test]', '    fn doesnt_crash(i: usize, a: Vec<u32>) {', '        get_wrapped(i, &a);', '    }', '}'];
  // a 5-element array with an index arrow: % wraps it into range, + 1 steps past the end
  const ARR5 = (x, y, o = {}) => cells(x, y, 5, 56, 40, ['0', '0', '0', '0', '0'], 'ex', { gap: 4 }) +
    [0, 1, 2, 3, 4].map(k => cap(x + 28 + k * 60, y + 60, String(k), { a: 'middle', s: 13, m: 1 })).join('') + (o.after || '');
  add({ s: 5, ti: 'The wrap that overshoots', b: '2.6',
    tech: 'Left: get_wrapped (blue), titled with what it means to do. Right: a 5-element array. Step 1: an index arrow wraps with % onto the last box, then a red + 1 arrow steps one past the end (✗). Step 2: the proptest! block and its terminal: doesnt_crash FAILED, "index out of bounds: the len is 1 but the index is 1" in red; caption.',
    mo: ['get_wrapped and its + 1.', 'The + 1 lands past the end.', 'A property test finds it at once.'],
    vo: "Next, an index that goes out of bounds. This function is meant to wrap a too-large index back into range: take the index modulo the length. But there's a plus one. {s1} The remainder runs from zero to the length minus one, so adding one can land one past the end. {s2} Safe Rust checks every index at run time, so a property test trips over this at once: index out of bounds, the len is one but the index is one.",
    why: 'The bug, and why safe Rust catches it quickly.',
    svg: () => hd('The wrap that overshoots') +
      rs(40, 104, GW, { s: 16, gut: 'eeeeee', title: 'meant to wrap a too-large index back into range' }) + hlb(40, 104, GW, 4, 'r', 16) +
      ARR5(560, 140) +
      frag(1, `<path d="M 600 118 C 700 76, 800 76, 822 132" fill="none" stroke="${col('ex')}" stroke-width="2.5"/>` + arr(820, 124, 822, 136, 'ex', { h: 9 }) +
        t(700, 80, 'i % 5', { a: 'middle', s: 15, m: 1, c: 'ex' }) + box(800, 140, 56, 40, 'g', { rx: 4, fo: 0.25 }) +
        arr(846, 160, 878, 160, 'r') + box(870, 140, 56, 40, 'r', { rx: 4, fo: 0.08, dash: 1, sw: 1.5 }) + cross(898, 170, 'r', 24) +
        t(898, 204, '+ 1', { a: 'middle', s: 15, m: 1, c: 'r' }) + cap(560, 250, 'i % 5 is 0 … 4, so + 1 is 1 … 5', { s: 15 })) +
      frag(2, rs(40, 300, PT2, { s: 14 }) +
        TT(470, 300, 490, ['$ cargo test', [['test bounds_check::tests::doesnt_crash ... ', 'p'], ['FAILED', 'r']], "thread '…' panicked at src/bounds_check.rs:11:12:", [['index out of bounds: the len is 1 but the index is 1', 'r']]]) +
        t(470, 460, 'Safe Rust checks every index at run time,', { s: 17 }) + t(470, 486, 'so random testing trips over this quickly.', { s: 17, c: 'p' })) });

  const GWU = ['fn get_wrapped(i: usize, a: &[u32]) -> u32 {', '    if a.len() == 0 {', '        return 0;', '    }', '    return unsafe { *a.as_ptr().add(i % a.len() + 1) };', '}'];
  add({ s: 5, ti: 'Remove the guard rail', b: '2.6',
    tech: 'Left: the last line now reads through a raw pointer in unsafe (blue, glowing). Right: the 5-element array, with a hatched grey patch after it, "someone else’s memory". Step 1: the + 1 arrow lands on the hatched patch: no crash. Step 2: the same property test goes green (doesnt_crash ... ok, test result ok). Step 3: caption about undefined behaviour.',
    mo: ['The read goes through a raw pointer.', 'It lands on someone else’s memory.', 'The property test passes.', 'Undefined behaviour doesn’t have to crash.'],
    vo: "Now take away the guard rail. Read through a raw pointer instead, in an unsafe block. The bug is the same. {s1} The read still lands one past the end, on memory that belongs to something else. {s2} But now the property test passes. Reading past the end doesn't have to crash. {s3} That's what makes undefined behaviour so hard to find: the program carries on, with a wrong value or worse.",
    why: 'Without the run-time check, testing misses the bug.',
    svg: () => hd('Remove the guard rail') +
      rs(40, 84, GWU, { s: 14, gut: 'eeeeee' }) + hlb(40, 84, GWU, 4, 'r') +
      ARR5(560, 140) + hatch(860, 140, 96, 40) + t(908, 216, 'someone else’s', { a: 'middle', s: 13, c: 'd' }) + t(908, 232, 'memory', { a: 'middle', s: 13, c: 'd' }) +
      frag(1, `<path d="M 600 118 C 700 76, 800 76, 822 132" fill="none" stroke="${col('ex')}" stroke-width="2.5"/>` + arr(820, 124, 822, 136, 'ex', { h: 9 }) +
        t(700, 80, 'i % 5', { a: 'middle', s: 15, m: 1, c: 'ex' }) + arr(836, 160, 884, 160, 'r') + circ(892, 160, 6, 'r') +
        cap(560, 266, 'no crash: the read just returns whatever is there', { s: 15 })) +
      frag(2, TT(40, 300, 560, ['$ cargo test', [['test bounds_check::tests::doesnt_crash ... ', 'p'], ['ok', 'g']], [['test result: ', 'p'], ['ok', 'g'], ['. 1 passed; 0 failed; …', 'p']]]) +
        check(640, 360, 'g', 44) + t(680, 346, 'Same bug.', { s: 20 }) + t(680, 374, 'The test passes.', { s: 20, c: 'g' })) +
      frag(3, t(40, 470, 'Undefined behaviour: reading past the end doesn’t have to crash,', { s: 18 }) +
        t(40, 498, 'so the program carries on, with a wrong value or worse.', { s: 18, c: 'p' })) });

  const BC = ['#[kani::proof]', 'fn bound_check() {', '    let size: usize = kani::any();', '    kani::assume(size < 4096);', '    let index: usize = kani::any();', '    let array: Vec<u32> = vec![0; size];', '    get_wrapped(index, &array);', '}'];
  add({ s: 5, ti: 'Kani on the unsafe version', b: '2.6',
    tech: 'Left: the bound_check harness (assume line gold). Right: two lilac clouds, "index: every usize" and "size" with a gold gate tag "size < 4096". Step 1: Kani’s terminal: Check 256 pointer_dereference FAILURE "dereference failure: pointer outside object bounds", 1 of 355 failed (7 unreachable), FAILED. Step 2: a red value pair: size = 27, index = 6809442636584189951, with the sum worked underneath. Step 3: grey captions on the 355 and the 7 unreachable.',
    mo: ['The harness: any size below 4096, any index.', 'Kani finds the bad read.', 'One counterexample.', 'Why 355 checks.'],
    vo: "Now Kani, on the unsafe version. The harness picks a size, assumes it's below four thousand and ninety-six, picks any index, builds a vector of that size, and calls the function. {s1} Kani reports it: dereference failure, pointer outside object bounds. Kani checks every pointer read, whether or not anything would crash. {s2} Here's one counterexample: a vector of twenty-seven elements, and a huge index. The index modulo twenty-seven is twenty-six, and plus one is twenty-seven: one past the end. {s3} And why three hundred and fifty-five checks? Most of them are inside Vec. Kani checks the library code your harness runs, too. Seven are unreachable: code this harness can never get to.",
    why: 'Kani checks every pointer read, crash or not.',
    svg: () => hd('Kani on the unsafe version') +
      rs(40, 84, BC, { s: 15, gut: 'hhhhhhhh' }) + hlb(40, 84, BC, 3, 'a', 15) +
      cloud(560, 160, 80, 46) + cap(560, 228, 'index: every usize', { a: 'middle', s: 14, c: 'sp' }) +
      cloud(760, 160, 80, 46, { seed: 7 }) + pill(712, 84, 'size < 4096', 'a', { s: 13, m: 1, h: 24 }) + cap(760, 228, 'size: 0 … 4095', { a: 'middle', s: 14, c: 'sp' }) +
      frag(1, TT(40, 300, 590, [CHK(256, 'bounds_check::get_wrapped.pointer_dereference.5'), ST('FAILURE'), DE('dereference failure: pointer outside object bounds'), CUT, 'SUMMARY:', SUM('1 of 355 failed', true, ' (7 unreachable)'), VER(false)])) +
      frag(2, circ(800, 172, 6, 'r') + circ(600, 150, 6, 'r') + t(660, 322, 'size = 27', { s: 17, m: 1, c: 'r', w: 700 }) +
        t(660, 348, 'index = 6809442636584189951', { s: 15, m: 1, c: 'r' }) +
        t(660, 382, 'index % 27 = 26', { s: 15, m: 1, c: 'p' }) + t(660, 406, '26 + 1 = 27', { s: 15, m: 1, c: 'p' }) +
        cap(660, 432, 'one past the end of 27 elements', { s: 14 })) +
      frag(3, cap(40, 502, '355 checks: most are inside Vec. Kani checks the library code your harness runs, too.', { s: 15 }) +
        cap(40, 526, '(7 unreachable): code this harness can never get to.', { s: 15, c: 'a' })) });

  add({ s: 5, ti: 'Fix it, and both verify', b: '2.6',
    tech: 'Two columns, safe and unsafe, with the buggy return line of each. Step 1: each column’s red failure in its own words (index out of bounds … / dereference failure …) with its summary; a caption between. Step 2: the + 1 deleted: the fixed lines, both green, 0 of 350 and 0 of 354 failed (7 unreachable), SUCCESSFUL. Step 3: what was proved.',
    mo: ['The safe and unsafe versions.', 'The same bug, in two words.', 'Remove the + 1: both verify.', 'Every vector up to 4095, every index.'],
    vo: "Put the two versions side by side. {s1} Kani finds the bug in both: in the safe one, an index out of bounds; in the unsafe one, a pointer outside its object. The same bug, reported in the words of each version. {s2} Delete the plus one, and both verify. {s3} That's a proof: no vector up to four thousand and ninety-five elements, and no index at all, makes either version go wrong.",
    why: 'Kani proves the fix, in both versions.',
    svg: () => {
      const m = (x, y, s, c = 'p', sz = 13) => t(x, y, s, { s: sz, m: 1, c });
      return hd('Fix it, and both verify') +
        t(40, 100, 'safe indexing', { s: 17, w: 700, c: 'ex' }) + t(500, 100, 'raw pointer, in unsafe', { s: 17, w: 700, c: 'ex' }) +
        rs(40, 114, ['return a[i % a.len() + 1];'], { s: 14, gut: 'e' }) + rs(500, 114, ['return unsafe { *a.as_ptr().add(i % a.len() + 1) };'], { s: 14, gut: 'e' }) +
        frag(1, cross(52, 196, 'r', 20) + m(70, 192, '"index out of bounds: the length is', 'r') + m(70, 210, ' less than or equal to the given index"', 'r') +
          m(70, 234, ' ** 1 of 351 failed (7 unreachable)') +
          cross(512, 196, 'r', 20) + m(530, 192, '"dereference failure: pointer outside', 'r') + m(530, 210, ' object bounds"', 'r') +
          m(530, 234, ' ** 1 of 355 failed (7 unreachable)') +
          t(500, 284, 'The same bug, reported in the words of each version.', { a: 'middle', s: 18, c: 'p' })) +
        frag(2, t(40, 326, 'without the + 1', { s: 15, c: 'd' }) + t(500, 326, 'without the + 1', { s: 15, c: 'd' }) +
          rs(40, 338, ['return a[i % a.len()];'], { s: 14, gut: 'e' }) + rs(500, 338, ['return unsafe { *a.as_ptr().add(i % a.len()) };'], { s: 14, gut: 'e' }) +
          check(52, 420, 'g', 20) + m(70, 416, ' ** 0 of 350 failed (7 unreachable)') + t(70, 440, 'VERIFICATION:- SUCCESSFUL', { s: 13, m: 1, c: 'g' }) +
          check(512, 420, 'g', 20) + m(530, 416, ' ** 0 of 354 failed (7 unreachable)') + t(530, 440, 'VERIFICATION:- SUCCESSFUL', { s: 13, m: 1, c: 'g' })) +
        frag(3, t(500, 506, 'Proved for every vector up to 4,095 elements, and every index.', { a: 'middle', s: 20, c: 'g' }));
    } });

  /* ============ S6 · Overflow and arithmetic ============ */
  add({ s: 6, ti: 'Division by zero', b: '2.7',
    tech: 'Left: get_wrapped as it was, with its guard. Step 1: the card is replaced by the careless fix (no empty-slice guard, no + 1); % glows gold. Right: an empty slice a = &[] with a.len() == 0 and i % 0 in red. Step 2: Kani’s summary: attempt to calculate the remainder with a divisor of zero, 1 of 350 failed (7 unreachable), FAILED.',
    mo: ['get_wrapped with its guard.', 'A careless fix drops the guard.', 'Kani: the remainder divides by zero.'],
    vo: "A quick one. Say you fix the bounds bug carelessly, and drop the check for an empty slice along with the plus one. {s1} Now the remainder divides by the length, and the length can be zero. {s2} Kani reports it as an arithmetic error, not a bounds error: attempt to calculate the remainder with a divisor of zero.",
    why: 'Division by zero is a default check too.',
    svg: () => {
      const GN = ['fn get_wrapped(i: usize, a: &[u32]) -> u32 {', '    return a[i % a.len()];', '}'];
      return hd('Division by zero') +
        fragOut(1, rs(40, 96, GW, { s: 16, gut: 'eeeeee' }) + hlb(40, 96, GW, [1, 2, 3], 'd', 16)) +
        frag(1, rs(40, 96, GN, { s: 16, gut: 'eee' }) + line(CX(40, 15, 16), BL(96, 1, 16) + 5, CX(40, 16, 16), BL(96, 1, 16) + 5, 'a', { sw: 3 }) +
          cap(40, 200, 'the guard is gone', { s: 15 }) +
          box(600, 112, 100, 46, 'ex', { rx: 6, fo: 0.05, dash: 1, sw: 1.5 }) + t(650, 141, '[ ]', { a: 'middle', s: 16, m: 1, c: 'd' }) +
          t(720, 142, 'a = &[]', { s: 17, m: 1 }) + t(600, 196, 'a.len() == 0', { s: 17, m: 1, c: 'p' }) + t(600, 228, 'i % 0', { s: 20, m: 1, c: 'r', w: 700 }) + cross(680, 230, 'r', 22)) +
        frag(2, TT(40, 300, 640, ['SUMMARY:', SUM('1 of 350 failed', true, ' (7 unreachable)'), [['Failed Checks: ', 'p'], ['attempt to calculate the remainder with a divisor of zero', 'r']], ' File: "gw_nobase.rs", line 2, in get_wrapped', VER(false)]) +
          t(40, 480, 'An empty slice makes % divide by zero: an arithmetic error, not a bounds error.', { s: 18, c: 'p' }));
    } });

  add({ s: 6, ti: 'Adding two numbers', b: '2.7',
    tech: 'Left: simple_addition and its harness (two kani::any() u32s). Right: a u32 ruler. Step 1: two lilac arrows add and the sum runs off the end past 4,294,967,295 (red); Kani: attempt to add with overflow, 1 of 1 failed; a tag: debug builds panic, release builds wrap unless overflow checks are on. Step 2: the body becomes a.wrapping_add(b): the arrow wraps round to the start (green), 0 of 0 failed, SUCCESSFUL.',
    mo: ['Adding two u32s.', 'The sum runs off the end.', 'wrapping_add: nothing left to check.'],
    vo: "Integer overflow next. This function adds two u32s. {s1} Kani finds two values whose sum runs off the end: attempt to add with overflow. A debug build panics here. A release build wraps round silently, unless you turn overflow checks back on. {s2} If wrapping is what you meant, say so, with wrapping add. Then Kani reports zero of zero failed. That's not a typo: the plus was the only thing that could go wrong, so there's nothing left to check.",
    why: 'Overflow is checked; intended wrapping is not an error.',
    svg: () => {
      const R0 = 560, R1 = 930;
      return hd('Adding two numbers') +
        rs(40, 84, ['fn simple_addition(a: u32, b: u32) -> u32 {', '    return a + b;', '}'], { s: 15, gut: 'eee' }) +
        rs(40, 186, ['#[kani::proof]', 'fn add_overflow() {', '    let a: u32 = kani::any();', '    let b: u32 = kani::any();', '    simple_addition(a, b);', '}'], { s: 15, gut: 'hhhhhh' }) +
        line(R0, 150, R1, 150, 's', { sw: 3 }) + cap(R0, 172, '0', { s: 13, a: 'middle' }) + cap(R1, 172, '4,294,967,295', { s: 13, a: 'middle' }) +
        frag(1, arr(R0, 132, 780, 132, 'sp') + t(670, 124, 'a', { a: 'middle', s: 15, m: 1, c: 'sp' }) + arr(780, 132, 962, 132, 'r') + t(870, 124, 'b', { a: 'middle', s: 15, m: 1, c: 'r' }) +
          TT(560, 196, 400, ['SUMMARY:', SUM('1 of 1 failed', true), [['Failed Checks: ', 'p'], ['attempt to add with overflow', 'r']], VER(false)]) +
          note(560, 322, 400, 56, 'debug builds panic here; release builds wrap\nsilently, unless overflow checks are on', 'd', { s: 14, tc: 'p' })) +
        frag(2, rs(40, 400, ['fn simple_addition(a: u32, b: u32) -> u32 {', '    return a.wrapping_add(b);', '}'], { s: 15, gut: 'eee' }) +
          line(R0, 430, R1, 430, 's', { sw: 3 }) + arr(R0, 412, 780, 412, 'sp') + line(780, 412, R1, 412, 'g', { sw: 2.5 }) + arr(R0, 446, 640, 446, 'g') +
          cap(R1 + 10, 416, '↩', { s: 18, c: 'g' }) +
          TT(560, 464, 400, [SUM('0 of 0 failed', false), VER(true)]) + t(40, 530, 'When wrapping is what you meant, say so.', { s: 17, c: 'g' }));
    } });

  add({ s: 6, ti: 'Pause: the midpoint', b: '2.7',
    tech: PAUSE + ' Top: find_midpoint with (low + high) / 2. Step 1: red, attempt to add with overflow, 1 of 3 failed, and a gold tag "a bug that sat in binary searches for years". Step 2: the rewrite low + (high - low) / 2 and the unchanged harness (both kani::any()); on the right, the question. Step 3: ring. Step 4: reveal: 1 of 4 failed, attempt to subtract with overflow; high < low ⇒ high - low < 0, in red.',
    mo: ['The classic midpoint.', 'It overflows.', 'The usual fix; the question.', 'Pause: predict.', 'It underflows instead.'],
    vo: "Here's a classic: the midpoint of two numbers, as found in many binary searches and quicksorts. {s1} Low plus high can overflow, and Kani says so. That bug sat in real binary searches for years. {s2} The usual fix: low, plus half the distance from low to high. There's no more low plus high, and the harness is unchanged: both values come from kani::any(). So, does Kani accept it now? {s3} <gap 4> {s4} No. Attempt to subtract with overflow. Nothing stops a caller passing high smaller than low, and then high minus low goes below zero, in a type that can't.",
    why: 'Pause beat 1: a fix that brings a new failure.',
    svg: () => hd('The midpoint') +
      rs(40, 76, ['fn find_midpoint(low: u32, high: u32) -> u32 {', '    return (low + high) / 2;', '}'], { s: 16, gut: 'eee' }) +
      frag(1, verdict(540, 108, 'FAILURE', { l: 'attempt to add with overflow' }) + t(556, 132, ' ** 1 of 3 failed', { s: 13, m: 1, c: 'p' }) +
        t(556, 158, 'a bug that sat in binary searches for years', { s: 14, c: 'a' })) +
      frag(2, rs(40, 196, MP1, { s: 16, gut: 'eee' }) + hlb(40, 196, MP1, 1, 'ex', 16) +
        rs(40, 302, ['#[kani::proof]', 'fn midpoint_overflow() {', '    let a: u32 = kani::any();', '    let b: u32 = kani::any();', '    let result = find_midpoint(a, b);', '}'], { s: 15, gut: 'hhhhhh' }) +
        t(760, 236, 'No more low + high.', { a: 'middle', s: 20 }) + t(760, 270, 'Does Kani accept it now?', { a: 'middle', s: 24, c: 'a', w: 700 })) +
      ringAt(3) +
      frag(4, TT(560, 310, 400, ['SUMMARY:', SUM('1 of 4 failed', true), [['Failed Checks: ', 'p'], ['attempt to subtract', 'r']], [['  with overflow', 'r']], VER(false)]) +
        t(560, 480, 'high < low  ⇒  high - low < 0', { s: 17, m: 1, c: 'r', w: 700 }) +
        cap(560, 506, 'and a u32 can’t go below zero', { s: 15 })) });

  add({ s: 6, ti: 'Assume, then prove it right', b: '2.7',
    tech: 'Top: find_midpoint (low + (high - low) / 2) and its harness. Step 1: gold kani::assume(a <= b) and a teal assert! against the 64-bit midpoint arrive; terminal 0 of 8 failed, SUCCESSFUL. Step 2: a gold warning flag on the assume: "a new way to call it wrong". Step 3: the body computed in u64 with no assume (struck through): 0 of 7 failed, SUCCESSFUL. Step 4: one line on what correct means.',
    mo: ['The harness, ready for more.', 'Assume a <= b; prove the result right.', 'The assume is a new way to call it wrong.', 'Compute in 64 bits: no assume needed.', 'Two computations, proved equal.'],
    vo: "Here's one way through. {s1} Assume a is at most b, and then assert more than no overflow: the result equals the midpoint worked out in sixty-four bits, where the sum can't overflow. Zero of eight failed. Kani has proved the answer right, for every valid pair. {s2} But that assume is a new way to call the function wrong. Every caller now has to promise that low is at most high. {s3} Or compute in sixty-four bits in the first place. The assume goes, and the same assertion verifies: zero of seven failed. {s4} Two different ways to compute the same thing, proved equal: that's often the most practical meaning of correct.",
    why: 'An assertion against a simpler computation proves correctness.',
    svg: () => {
      const H = ['#[kani::proof]', 'fn midpoint_overflow() {', '    let a: u32 = kani::any();', '    let b: u32 = kani::any();', '+1    kani::assume(a <= b);', '    let result = find_midpoint(a, b);', '+1    assert!(result as u64 == (a as u64 + b as u64) / 2);', '}'];
      return hd('Assume, then prove it right') +
        rs(40, 76, MP1, { s: 15, gut: 'eee' }) + rs(40, 172, H, { s: 15, gut: 'hhhhhhhh' }) +
        frag(1, hlb(40, 172, H, 4, 'a', 15) + hlb(40, 172, H, 6, 'pf', 15) +
          TT(640, 172, 320, [SUM('0 of 8 failed', false), VER(true)]) + t(640, 286, 'the result equals the midpoint', { s: 16 }) + t(640, 308, 'worked out in 64 bits', { s: 16, c: 'p' })) +
        frag(2, pill(300, LY(172, 4, 15) - 13, '⚑ a new way to call it wrong', 'a', { s: 14, h: 26 })) +
        frag(3, line(56, LY(172, 4, 15), 278, LY(172, 4, 15), 'r', { sw: 2.5 }) +
          rs(40, 396, ['fn find_midpoint(low: u32, high: u32) -> u32 {', '    return ((low as u64 + high as u64) / 2) as u32;', '}'], { s: 15, gut: 'eee' }) +
          TT(640, 396, 320, [SUM('0 of 7 failed', false), VER(true)]) + cap(640, 498, 'same assertion, no assume', { s: 15 })) +
        frag(4, t(500, 540, 'Two ways to compute the same thing, proved equal: often the most practical meaning of “correct”.', { a: 'middle', s: 17, c: 'g' }));
    } });

  /* ============ S7 · Loops and unwinding ============ */
  add({ s: 7, ti: 'The off-by-one', b: '2.8',
    tech: 'Left: initialize_prefix (blue). Below: a 10-cell buffer of 1s. Step 1: for length = 10 the cells turn to 0 one by one, i = 0 … 9 (green). Step 2: the 0..=length range glows red; an eleventh write (i = 10) lands in a dashed red cell past the end. Caption.',
    mo: ['initialize_prefix.', 'Ten writes, all in bounds.', 'The eleventh write lands past the end.'],
    vo: "Now loops. This function zeroes the first length bytes of a buffer, and ignores calls where the length is too big. {s1} With a length of ten and a buffer of ten, it writes zero, one, two, all the way to nine. {s2} And then once more. The range includes length itself, so an eleventh pass writes one past the end. The bug only shows on the very last pass, with the very largest length.",
    why: 'A bug that only shows on the last pass of a loop.',
    svg: () => {
      const ci = k => 40 + k * 56;
      return hd('The off-by-one') +
        rs(40, 76, IP, { s: 16, gut: 'eeeeeeeeee' }) +
        t(660, 130, 'length = 10', { s: 18, m: 1, c: 'p' }) + t(660, 160, 'buffer: [u8; 10] = [1; 10]', { s: 15, m: 1, c: 'd' }) +
        fragOut(1, cells(40, 380, 10, 50, 44, Array(10).fill('1'), 'ex', { gap: 6, s: 16 })) +
        frag(1, cells(40, 380, 10, 50, 44, Array(10).fill('0'), 'g', { gap: 6, s: 16, fo: 0.25 }) +
          Array.from({ length: 10 }, (_, k) => cap(ci(k) + 25, 444, 'i=' + k, { a: 'middle', s: 13, m: 1 })).join('')) +
        frag(2, hlb(40, 76, IP, 6, 'r', 16) + box(ci(10), 380, 50, 44, 'r', { rx: 4, fo: 0.1, dash: 1, sw: 2 }) + cross(ci(10) + 25, 410, 'r', 24) +
          cap(ci(10) + 25, 444, 'i=10', { a: 'middle', s: 13, m: 1, c: 'r' }) +
          t(40, 500, '0..=length includes length itself: eleven passes for length = 10.', { s: 18, c: 'r' }));
    } });

  add({ s: 7, ti: 'A loop Kani can’t finish', b: '2.8',
    tech: 'Left: the harness, no unwind attribute: LIMIT = 10, buffer of 1s, length = kani::any() with gold assume(length <= LIMIT). Right: the CBMC machine. Step 1: copies of the loop body ("body" tiles) spill out in a ribbon; the terminal shows "Unwinding loop … iteration 1" … "iteration 5716". Step 2: a clock at four minutes: still unwinding, no verdict.',
    mo: ['The harness, with no loop bound.', 'Kani copies the body, again and again.', 'Four minutes: no verdict.'],
    vo: "Here's a harness for it. It fixes a limit of ten, fills a buffer of that size with ones, picks any length up to the limit, and calls the function. There's no loop bound yet. {s1} Kani doesn't run the loop. It copies the loop's body out, once per pass, and only then asks the solver. Here it can't tell when to stop copying: the length is symbolic, so the copies just keep coming. Iteration five thousand, and counting. {s2} After four minutes there's still no verdict, and no sign of one.",
    why: 'Why Kani needs a loop bound.',
    svg: () => {
      const L = ['#[kani::proof]', ...CIP_BODY];
      let tiles = '';
      for (let k = 0; k < 8; k++) tiles += box(500 + k * 52, 216, 46, 34, 'ex', { rx: 5, fo: 0.15, sw: 1.5, l: 'body', ls: 13 });
      return hd('A loop Kani can’t finish') +
        rs(40, 84, L, { s: 15, gut: 'hhhhhhhhhh' }) + hlb(40, 84, L, 6, 'a', 15) +
        cbmc(500, 112, { w: 130, h: 80 }) + cap(650, 158, 'no unwind attribute', { s: 15, c: 'a' }) +
        frag(1, line(565, 192, 565, 212, 's', { sw: 2 }) + tiles + t(920, 240, '…', { s: 20, c: 'ex' }) +
          TT(500, 274, 460, ['Unwinding loop …initialize_prefix.0 iteration 1 …', CUT, 'Unwinding loop …initialize_prefix.0 iteration 5716 …'])) +
        frag(2, circ(540, 440, 34, 's', { fill: false, sw: 3 }) + line(540, 440, 540, 414, 's', { sw: 3 }) + line(540, 440, 558, 450, 's', { sw: 3 }) +
          t(596, 434, '4 minutes: still unwinding,', { s: 18 }) + t(596, 460, 'no verdict', { s: 18, c: 'a' }));
    } });

  const CIPU = ['#[kani::proof]', '#[kani::unwind(1)] // deliberately too low', ...CIP_BODY];
  add({ s: 7, ti: 'The unwind bound', b: '2.8',
    tech: 'Left: the harness with #[kani::unwind(1)] // deliberately too low (gold). Right: one body copy, then a gold scissor cut; past it, faded dashed copies; a gold diamond at the cut, "unwinding assertion: no path needs another pass". Step 2: the diamond goes red ✗; the terminal: Check 52 initialize_prefix.unwind.0 FAILURE, "unwinding assertion loop 0", 1 of 52 failed (51 undetermined), FAILED, and Kani’s info line. Step 3: three amber ? UNDETERMINED rows "… 51 checks", and the caption.',
    mo: ['#[kani::unwind(1)]: one copy, then cut.', 'The unwinding assertion, at the cut.', 'It fails: the bound is too low.', 'Everything past the cut: undetermined.'],
    vo: "So Kani needs a bound, and #[kani::unwind(1)] gives one: here, deliberately too low. {s1} Kani copies the body once, and cuts the loop there. At the cut, it adds one more check, the unwinding assertion: no path needs another pass. {s2} It fails. The bound is too low, and Kani tells you so. It doesn't pretend that one copy was the whole loop. {s3} Fifty-one other checks come back undetermined: not passed, not failed, just not checked.",
    why: 'The unwinding assertion makes a too-low bound visible.',
    svg: () => {
      let ghosts = '';
      for (let k = 0; k < 5; k++) ghosts += box(620 + k * 52, 150, 46, 34, 'd', { rx: 5, fo: 0.03, sw: 1.2, dash: 1 });
      return hd('The unwind bound') +
        rs(40, 84, CIPU, { s: 14, gut: 'hhhhhhhhhhh' }) + hlb(40, 84, CIPU, 1, 'a') +
        cbmc(480, 130, { w: 70, h: 54, ls: 15 }) + line(550, 167, 556, 167, 's', { sw: 2 }) +
        box(558, 150, 46, 34, 'ex', { rx: 5, fo: 0.15, sw: 1.5, l: 'body', ls: 13 }) + ghosts + cap(752, 212, 'not copied', { a: 'middle', s: 14 }) +
        scissor(612, 132) +
        frag(1, `<polygon points="612,232 624,244 612,256 600,244" fill="${col('a')}" fill-opacity=".3" stroke="${col('a')}" stroke-width="2"/>` +
          line(612, 194, 612, 230, 'a', { sw: 1.5, dash: 1 }) + t(636, 250, 'unwinding assertion:', { s: 15, c: 'a', w: 700 }) + t(636, 272, 'no path needs another pass', { s: 15, c: 'a' })) +
        frag(2, cross(612, 252, 'r', 26) +
          TT(40, 350, 600, [CHK(52, 'initialize_prefix.unwind.0'), ST('FAILURE'), DE('unwinding assertion loop 0'), 'SUMMARY:', SUM('1 of 52 failed', true, ' (51 undetermined)'), VER(false), DIM('[Kani] info: Verification output shows one or more unwinding failures.')])) +
        frag(3, verdict(682, 372, 'UNDETERMINED') + verdict(682, 398, 'UNDETERMINED') + verdict(682, 424, 'UNDETERMINED') + cap(698, 448, '… 51 checks', { s: 14, c: 'a' }) +
          t(668, 494, 'not passed, not failed:', { s: 16 }) + t(668, 518, 'just not checked', { s: 16, c: 'a' }));
    } });

  add({ s: 7, ti: 'Raise it', b: '2.8',
    tech: 'Left: a gold slider for the unwind value, 1 … 12, its marker at 1. Under it a terminal that gains a command per step (cargo kani --harness check_initialize_prefix --unwind 10, then 11). Step 1: marker at 10; right: still red, unwinding assertion loop 0, 1 of 52 failed (51 undetermined). Step 2: marker at 11; the unwinding check goes green and a new red failure: index out of bounds … line 12, 1 of 52 failed. Caption.',
    mo: ['Unwind 1: too low.', 'Unwind 10: still too low.', 'Unwind 11: the real bug shows.'],
    vo: "So raise it. The unwind flag on the command line overrides the attribute for one harness, which is handy while you experiment. {s1} At ten, it's still the unwinding assertion. {s2} At eleven, the unwinding check passes, and a different failure appears: index out of bounds, on line twelve. Ten isn't enough, because the buggy loop starts an eleventh pass. Eleven is, and now we can see the real bug.",
    why: 'Raising the bound until the real bug shows.',
    svg: () => {
      const X = v => 60 + (v - 1) * 40, Y = 150;
      const mk = v => `<polygon points="${X(v)},${Y + 8} ${X(v) - 9},${Y + 24} ${X(v) + 9},${Y + 24}" fill="${col('a')}"/>` + t(X(v), Y + 44, String(v), { a: 'middle', s: 16, m: 1, c: 'a', w: 800 });
      const m = (x, y, s, c = 'p', sz = 13) => t(x, y, s, { s: sz, m: 1, c });
      return hd('Raise it') +
        t(40, 104, 'unwind bound', { s: 16, c: 'a' }) + line(X(1), Y, X(12), Y, 'a', { sw: 4 }) +
        Array.from({ length: 12 }, (_, k) => line(X(k + 1), Y - 7, X(k + 1), Y + 7, 'a', { sw: 2 }) + cap(X(k + 1), Y - 14, String(k + 1), { a: 'middle', s: 13, m: 1 })).join('') +
        fragOut(1, mk(1)) + frag(1, fragOut(2, mk(10))) + frag(2, mk(11)) +
        tty(40, 236, 490, TT.h(2), ['$ cargo kani --harness check_initialize_prefix --unwind 10', '$ cargo kani --harness check_initialize_prefix --unwind 11'], { s: 13, f: { 0: 1, 1: 2 } }) +
        rs(40, 340, ['    for i in 0..=length {', '        buffer[i] = 0;', '    }'], { s: 15, gut: 'eee', title: 'still the buggy loop' }) +
        frag(1, t(580, 120, '--unwind 10', { s: 15, m: 1, c: 'a' }) + verdict(590, 150, 'FAILURE', { l: 'unwinding assertion loop 0' }) +
          m(606, 174, ' ** 1 of 52 failed (51 undetermined)')) +
        frag(2, t(580, 236, '--unwind 11', { s: 15, m: 1, c: 'a' }) + verdict(590, 266, 'SUCCESS', { l: 'unwinding assertion loop 0' }) +
          verdict(590, 296, 'FAILURE', { l: 'index out of bounds: the length' }) + m(606, 316, 'is less than or equal to the given', 'r', 14) + m(606, 336, 'index', 'r', 14) +
          m(606, 362, ' File: "src/lib.rs", line 12, …') + m(606, 384, ' ** 1 of 52 failed') +
          t(40, 490, 'Ten isn’t enough: the buggy loop starts an eleventh pass.', { s: 18 }) +
          t(40, 518, 'Eleven is, and now the real bug shows.', { s: 18, c: 'r' }));
    } });

  const IPF = ['fn initialize_prefix(length: usize, buffer: &mut [u8]) {', '    …', '    for i in 0..length {', '        buffer[i] = 0;', '    }', '}'];
  const CIP10 = ['#[kani::proof]', '#[kani::unwind(10)]', 'fn check_initialize_prefix() {', '    const LIMIT: usize = 10;', '    …', '    kani::assume(length <= LIMIT);', '    initialize_prefix(length, &mut buffer);', '}'];
  add({ s: 7, ti: 'Pause: how high to unwind', b: '2.8',
    tech: PAUSE + ' Left: the fixed loop (0..length) and the harness with #[kani::unwind(10)] (gold). Right: a buffer with at most 10 writes, and the question. Step 1: ring. Step 2: reveal: Failed Checks: unwinding assertion loop 0, 1 of 37 failed (36 undetermined), FAILED. Step 3: the attribute is rewritten to unwind(11): 0 of 37 failed (1 unreachable), SUCCESSFUL. Step 4: bottom strip: 10 blue passes and 11 gold loop tests, "unwind = most passes + 1".',
    mo: ['The fixed loop, unwind(10).', 'Pause: predict.', 'Still the unwinding assertion.', 'unwind(11): verified.', 'One more than the most passes.'],
    vo: "Now fix the bug: the range stops before length, so the loop runs at most ten times. And the harness says unwind ten. The loop now runs at most ten times. With an unwind of ten, what does Kani report? {s1} <gap 4> {s2} The unwinding assertion fails again. One of thirty-seven failed, thirty-six undetermined. {s3} Raise it to eleven, and it verifies. {s4} The bound counts loop tests, not passes. Ten passes need an eleventh test: the one that finds the loop is over. So the unwind bound is one more than the most passes the loop can make.",
    why: 'Pause beat 2: the unwind rule, one more than the passes.',
    svg: () => {
      const L = 40;
      let strip = '';
      for (let k = 0; k < 11; k++) {
        const x = 64 + k * 50;
        strip += `<polygon points="${x},486 ${x + 9},495 ${x},504 ${x - 9},495" fill="${col('a')}" fill-opacity=".35" stroke="${col('a')}" stroke-width="1.5"/>`;
        if (k < 10) strip += box(x + 14, 484, 22, 22, 'ex', { rx: 4, fo: 0.25, sw: 1.2 });
      }
      return hd('How high to unwind') +
        rs(L, 76, IPF, { s: 15, gut: 'eeeeee' }) + hlb(L, 76, IPF, 2, 'g', 15) +
        rs(L, 246, CIP10, { s: 14, gut: 'hhhhhhhh' }) + hlb(L, 246, CIP10, 1, 'a') +
        cells(600, 122, 10, 24, 30, Array(10).fill('0'), 'g', { gap: 4, s: 13, fo: 0.2 }) + cap(600, 174, 'at most 10 writes', { s: 14 }) +
        t(780, 214, 'The loop now runs at most 10 times.', { a: 'middle', s: 17 }) + t(780, 246, 'With unwind(10), what does Kani report?', { a: 'middle', s: 19, c: 'a', w: 700 }) +
        ringAt(1) +
        frag(2, TT(600, 272, 360, [[['Failed Checks: ', 'p'], ['unwinding assertion loop 0', 'r']], SUM('1 of 37 failed', true, ' (36 undetermined)'), VER(false)])) +
        frag(3, reline(L, 246, 1, rs.size(CIP10, 14).w, '#[kani::unwind(11)]') + hlb(L, 246, CIP10, 1, 'a') + TT(600, 384, 360, [SUM('0 of 37 failed', false, ' (1 unreachable)'), VER(true)])) +
        frag(4, strip + t(L, 538, '10 passes, 11 loop tests: unwind = most passes + 1', { s: 16, c: 'a' }) +
          cap(620, 500, '◆ loop test   ■ pass', { s: 14 }));
    } });

  add({ s: 7, ti: 'Where a bound can come from', b: '2.8',
    tech: 'Three gold cards in turn: #[kani::unwind(11)] on the harness ("best: lives with the harness"); --default-unwind 11 ("for harnesses without their own", "the attribute still wins"); --unwind 11 ("only with --harness: override one harness while experimenting"). Step 4: a Cargo.toml card with [workspace.metadata.kani.flags] / default-unwind = "1": every harness stops quickly until it states a real bound.',
    mo: ['Three places a bound can come from.', 'The attribute.', '--default-unwind.', '--unwind, with --harness.', 'A default of 1 in Cargo.toml.'],
    vo: "A bound can come from three places. {s1} Best is the attribute on the harness: it lives with the code it's about. {s2} The default unwind flag sets a bound for every harness that doesn't have its own. A harness's own attribute still wins. {s3} And the unwind flag overrides one harness, so it only works together with the harness flag. That one's for experimenting. {s4} One more trick: set the default unwind to one in your workspace's Cargo dot toml, under Kani's flags. Then every harness with a loop stops quickly, until it states a real bound.",
    why: 'The ways to set an unwind bound, and which wins.',
    svg: () => {
      const C = (i, mono, l1, l2, extra = '') => frag(i + 1, box(40 + i * 310, 112, 290, 190, 'a', { fo: 0.05 }) +
        t(60 + i * 310, 152, mono, { s: 16, m: 1, c: 'a' }) + t(60 + i * 310, 196, l1, { s: 17, w: 700 }) + t(60 + i * 310, 222, l2, { s: 15, c: 'p' }) + extra);
      return hd('Where a bound can come from') +
        C(0, '#[kani::unwind(11)]', 'on the harness', 'best: lives with the harness') +
        C(1, '--default-unwind 11', 'for every harness', 'that has no bound of its own', cap(80 + 310, 268, 'the attribute still wins', { s: 15, c: 'a' })) +
        C(2, '--unwind 11', 'overrides one harness', 'only together with --harness', cap(80 + 620, 268, 'for experimenting', { s: 15 }) +
          TT(40, 450, 600, [[['error', 'r'], [': the following required arguments were not provided:', 'p']], '  --harness <HARNESS_FILTER>'], { title: 'cargo kani, --unwind without --harness' })) +
        frag(4, code(40, 346, ['[workspace.metadata.kani.flags]', 'default-unwind = "1"'], 'p', { s: 17, title: 'Cargo.toml' }) +
          t(460, 374, 'Every harness with a loop stops quickly,', { s: 18 }) + t(460, 402, 'until it states a real bound.', { s: 18, c: 'a' }));
    } });

  /* ============ S8 · What a bounded proof proves ============ */
  add({ s: 8, ti: 'The guarantee, drawn to scale', b: '2.9',
    tech: 'Top: a row of lengths 0 … 10 in green cells, a gold fence, then 11 … 17 fading grey: "proved" / "nothing said". Step 1: a small plot of Verification Time against LIMIT for the fixed loop (20 → 0.14 s, 50 → 0.55 s, 100 → 1.42 s), rising; the three numbers beside it and a line on cost. Step 2: a grey note on parsers and 20-character inputs.',
    mo: ['Proved up to the fence; nothing beyond.', 'Raising the bound costs time.', 'Where bounded proofs get hard.'],
    vo: "So what has this harness proved? Something exact: no length up to ten breaks the function. Beyond the fence, at eleven and up, it says nothing at all. That's a bounded proof. {s1} Raising the bound costs time. With the fixed loop, a limit of twenty takes Kani about a seventh of a second, fifty about half a second, and a hundred about one and a half. This loop is cheap. Others get expensive at five passes. {s2} And some bugs only appear on big inputs. A parser might need twenty characters or more before it misbehaves, which is where bounded proofs get hard.",
    why: 'What a bounded proof covers, and what it costs.',
    svg: () => {
      const cx = k => 40 + k * 48;
      let row = '';
      for (let k = 0; k <= 17; k++) row += box(cx(k), 120, 44, 40, k <= 10 ? 'g' : 'd', { rx: 4, fo: k <= 10 ? 0.22 : 0.06, sw: 1.5, op: k <= 10 ? 1 : 1 - (k - 11) * 0.12 }) +
        t(cx(k) + 22, 146, String(k), { a: 'middle', s: 15, m: 1, c: k <= 10 ? 'g' : 'd', op: k <= 10 ? 1 : 1 - (k - 11) * 0.12 });
      const PX = L => 100 + L * 3.9, PY = s => 480 - s * 140;
      const P = [[20, 0.14], [50, 0.55], [100, 1.42]];
      return hd('The guarantee, drawn to scale') + cap(40, 108, 'length', { s: 14 }) + row +
        rect(cx(11) - 5, 108, 4, 64, 'a', 1, { rx: 2 }) + t(cx(11) - 3, 188, 'LIMIT = 10', { a: 'middle', s: 13, m: 1, c: 'a' }) +
        t(40, 216, 'proved: every length from 0 to 10', { s: 17, c: 'g' }) + t(cx(12), 216, 'beyond the fence: nothing said', { s: 17, c: 'd' }) +
        frag(1, line(PX(0), PY(0), PX(105), PY(0), 'd', { sw: 1.5 }) + line(PX(0), PY(0), PX(0), PY(1.6), 'd', { sw: 1.5 }) +
          [0.5, 1, 1.5].map(v => line(PX(0), PY(v), PX(105), PY(v), 'k', { sw: 1 }) + cap(PX(0) - 8, PY(v) + 5, v.toFixed(1) + ' s', { s: 13, a: 'end' })).join('') +
          `<polyline points="${P.map(([l, s]) => PX(l) + ',' + PY(s)).join(' ')}" fill="none" stroke="${col('a')}" stroke-width="2.5"/>` +
          P.map(([l, s]) => circ(PX(l), PY(s), 5, 'a') + cap(PX(l), PY(0) + 20, String(l), { a: 'middle', s: 13, m: 1 })).join('') +
          cap(PX(52), PY(0) + 42, 'LIMIT (unwind = LIMIT + 1)', { a: 'middle', s: 13 }) + cap(PX(0), PY(1.6) - 10, 'Verification Time', { s: 13 }) +
          P.map(([l, s], k) => t(600, 290 + k * 28, `LIMIT ${String(l).padStart(3)}  ⇒  ${s.toFixed(2)} s`, { s: 15, m: 1, c: 'p' })).join('') +
          t(600, 392, 'This loop is cheap.', { s: 17 }) + t(600, 416, 'Others get expensive at five passes.', { s: 17, c: 'a' })) +
        frag(2, t(600, 470, 'Parsers often misbehave only on inputs', { s: 15, c: 'd' }) + t(600, 491, 'of 20 characters or more: that’s where', { s: 15, c: 'd' }) +
          t(600, 512, 'bounded proofs get hard.', { s: 15, c: 'd' }));
    } });

  add({ s: 8, ti: 'The recipe', b: '2.9',
    tech: 'Three gold numbered steps in turn: 1 bound the problem in the harness (const LIMIT: usize = 10;); 2 start from a guess for unwind and raise it until the unwinding assertion passes (#[kani::unwind(…)]); 3 if it gets slow, shrink the problem, not the unwind. Step 4: one line on whose job the bound is.',
    mo: ['A recipe for bounded proofs.', 'Bound the problem.', 'Raise the unwind until it passes.', 'Slow? Shrink the problem.', 'Kani tells you if the bound was enough.'],
    vo: "Here's the recipe. {s1} One: bound the problem in the harness, with a limit like this one. {s2} Two: start from a guess for the unwind bound, and raise it until the unwinding assertion passes. {s3} Three: if that gets slow, shrink the problem, not the unwind. A lower unwind just brings the failure back. {s4} Kani always tells you whether the bound was enough. Choosing a problem size that's worth proving is up to you.",
    why: 'The method, in three steps.',
    svg: () => {
      const S = (i, title, mono, sub) => frag(i + 1, box(40, 96 + i * 112, 920, 96, 'a', { fo: 0.05 }) +
        t(84, 158 + i * 112, String(i + 1), { a: 'middle', s: 40, c: 'a', w: 800 }) + t(130, 134 + i * 112, title, { s: 20, w: 700 }) +
        t(130, 166 + i * 112, mono, { s: 16, m: 1, c: 'a' }) + (sub ? cap(560, 166 + i * 112, sub, { s: 15 }) : ''));
      return hd('The recipe') +
        S(0, 'Bound the problem in the harness', 'const LIMIT: usize = 10;', 'plus kani::assume(length <= LIMIT)') +
        S(1, 'Guess an unwind bound; raise it until the unwinding assertion passes', '#[kani::unwind(…)]', 'one more than the most passes') +
        S(2, 'If it gets slow, shrink the problem, not the unwind', 'LIMIT ↓', 'a lower unwind only brings the failure back') +
        frag(4, t(500, 470, 'Kani always tells you whether the bound was enough.', { a: 'middle', s: 20 }) +
          t(500, 502, 'Choosing a problem size worth proving is up to you.', { a: 'middle', s: 18, c: 'a' }));
    } });

  /* ============ S9 · Values of your own types ============ */
  add({ s: 9, ti: 'Only valid values', b: '2.10',
    tech: 'Three registers. u32: 32 lilac cells, "4,294,967,296 patterns: all valid". Step 1: NonZeroU32: the same 32 cells; under it the all-zero pattern struck out in red, "not a NonZeroU32". Step 2: bool: one byte (8 cells), with 00000000 → false and 00000001 → true lit and "the other 254 patterns: never produced". Step 3: the rule, and a dim line on the bool run.',
    mo: ['u32: every pattern is valid.', 'NonZeroU32: not the zero pattern.', 'bool: two patterns of 256.', 'Only values Rust allows.'],
    vo: "Back to kani::any(), and the values it can produce. Kani is bit-precise. For a u32, every one of the four billion bit patterns is a valid value, so kani::any() covers them all. {s1} For a non-zero u32, the all-zero pattern isn't a valid value. So it never comes out. {s2} A bool is a byte, but only two of its two hundred and fifty-six patterns are valid: zero and one. {s3} Kani considers every bit pattern the type allows, and only those. A value Rust says can't exist never comes out of kani::any().",
    why: 'kani::any() respects type validity.',
    svg: () => {
      const reg = (y, n, c = 'sp', fo = 0.35) => cells(200, y, n, 15, 28, null, c, { gap: 3, fo });
      return hd('Only valid values') +
        t(40, 134, 'u32', { s: 18, m: 1, c: 'sp' }) + reg(114, 32) + cap(200, 166, '4,294,967,296 patterns: all valid', { s: 15 }) +
        frag(1, t(40, 234, 'NonZeroU32', { s: 18, m: 1, c: 'sp' }) + reg(214, 32) +
          t(200, 270, '00000000 00000000 00000000 00000000', { s: 14, m: 1, c: 'd' }) + line(196, 265, 498, 265, 'r', { sw: 2.5 }) +
          t(516, 270, 'all zeros: not a NonZeroU32', { s: 15, c: 'r' })) +
        frag(2, t(40, 344, 'bool', { s: 18, m: 1, c: 'sp' }) + reg(324, 8, 'd', 0.12) +
          t(380, 336, '00000000  ⇒  false', { s: 15, m: 1, c: 'sp' }) + t(380, 360, '00000001  ⇒  true', { s: 15, m: 1, c: 'sp' }) +
          cap(380, 388, 'the other 254 patterns: never produced', { s: 15 })) +
        frag(3, t(500, 456, 'kani::any() never produces a value Rust says can’t exist.', { a: 'middle', s: 21, m: 0 }) +
          cap(500, 488, 'checked: a kani::any() bool, read as a byte, is always 0 or 1', { a: 'middle', s: 14 }));
    } });

  const SU = ['#[kani::proof]', '#[kani::unwind(3)]', 'pub fn safe_update() {', '    let mut inventory = Inventory { inner: VecMap::new() };', '    let id: ProductId = kani::any();', '    let quantity: NonZeroU32 = kani::any();', '    assert!(quantity.get() != 0, "…");', '    inventory.update(id, quantity);', '    assert!(inventory.get(&id).unwrap() == quantity);', '}'];
  add({ s: 9, ti: 'The inventory', b: '2.10',
    tech: 'Left: Inventory drawn in blue: a box with its field inner: VecMap<ProductId, NonZeroU32> (ProductId = u32); update(id, quantity) arrow in, get(&id) arrow out with Option<NonZeroU32>. Step 1: the safe_update harness on the right (comments cut), its two kani::any() lines lilac. Step 2: the gold #[kani::unwind(3)] line, captioned "VecMap searches with a loop". Step 3: the last assert glows teal: what goes in comes back out.',
    mo: ['An inventory of products.', 'The safe_update harness.', 'unwind(3): VecMap loops.', 'What goes in comes back out.'],
    vo: "Now a type of your own. An inventory maps product ids to quantities, and a quantity is a non-zero u32: a product in stock never has zero of it. Update puts a quantity in, and get reads it back. {s1} The harness starts with an empty inventory, and takes the id and the quantity from kani::any(). It also asserts that the quantity isn't zero. {s2} The unwind of three is there because a vec map looks up keys with a loop. {s3} The last line is the property: whatever goes in with update comes back out of get.",
    why: 'A harness over a type with its own invariant.',
    svg: () => hd('The inventory') +
      box(40, 150, 340, 110, 'ex', { fo: 0.08 }) + t(60, 178, 'Inventory', { s: 18, w: 700, c: 'ex' }) +
      t(60, 210, 'inner: VecMap<ProductId,', { s: 14, m: 1 }) + t(60, 232, '             NonZeroU32>', { s: 14, m: 1 }) +
      cap(40, 136, 'type ProductId = u32;', { s: 14, m: 1 }) +
      arr(120, 310, 120, 266, 'ex') + t(40, 330, 'update(id, quantity)', { s: 14, m: 1, c: 'p' }) +
      arr(300, 266, 300, 310, 'ex') + t(220, 360, 'get(&id)', { s: 14, m: 1, c: 'p' }) + cap(220, 380, '→ Option<NonZeroU32>', { s: 14, m: 1 }) +
      frag(1, rs(420, 112, SU, { s: 14, gut: 'hhhhhhhhhh' }) + hlb(420, 112, SU, [4, 5], 'sp') + cap(420, 368, 'comments cut', { s: 13 })) +
      frag(2, hlb(420, 112, SU, 1, 'a') + t(620, LY(112, 1) + 5, '← VecMap searches with a loop', { s: 14, c: 'a' })) +
      frag(3, hlb(420, 112, SU, 8, 'pf') + t(420, 420, 'Whatever goes in with update', { s: 19 }) + t(420, 448, 'comes back out of get.', { s: 19, c: 'pf' })) });

  add({ s: 9, ti: 'Pause: can kani::any() be zero?', b: '2.10',
    tech: PAUSE + ' Left: the nonzero_any harness: let quantity: NonZeroU32 = kani::any(); assert!(quantity.get() != 0);. Right: the question. Step 1: ring. Step 2: reveal: 0 of 7 failed (1 unreachable), SUCCESSFUL; beside it plain_any with u32: FAILURE, assertion failed: quantity != 0, 1 of 1 failed. Step 3: safe_update’s own result: 0 of 611 failed (10 unreachable), SUCCESSFUL.',
    mo: ['A NonZeroU32 from kani::any().', 'Pause: predict.', 'No zero: it verifies; a u32 fails.', 'The inventory harness verifies.'],
    vo: "Here's that first assertion on its own: a non-zero u32 from kani::any(), and an assert that it isn't zero. kani::any() stands for every value. So, can Kani find a zero here? {s1} <gap 4> {s2} No. It verifies. kani::any() stands for every valid value, and for a non-zero u32, zero isn't one. Change the type to a plain u32, and the same assertion fails at once. {s3} And the whole inventory harness verifies: what goes in with update comes back out of get, for every id and every quantity.",
    why: 'Pause beat 3: every valid value, and only those.',
    svg: () => hd('Can kani::any() be zero?') +
      rs(40, 96, ['#[kani::proof]', 'fn nonzero_any() {', '    let quantity: NonZeroU32 = kani::any();', '    assert!(quantity.get() != 0);', '}'], { s: 16, gut: 'hhhhh' }) +
      t(740, 150, 'kani::any() stands for every value.', { a: 'middle', s: 18 }) + t(740, 186, 'Can Kani find a zero here?', { a: 'middle', s: 24, c: 'a', w: 700 }) +
      ringAt(1) +
      frag(2, TT(40, 262, 460, [SUM('0 of 7 failed', false, ' (1 unreachable)'), VER(true)]) + t(40, 372, 'Every valid value.', { s: 19, c: 'g' }) +
        t(40, 398, 'For NonZeroU32, zero isn’t one.', { s: 19, c: 'p' }) +
        rs(540, 236, ['fn plain_any() {', '    let quantity: u32 = kani::any();', '    assert!(quantity != 0);', '}'], { s: 14, gut: 'hhhh', title: 'the same with a u32' }) +
        TT(540, 350, 420, [ST('FAILURE'), DE('assertion failed: quantity != 0'), SUM('1 of 1 failed', true)])) +
      frag(3, TT(40, 440, 460, ['safe_update:', SUM('0 of 611 failed', false, ' (10 unreachable)'), VER(true)]) +
        t(540, 480, 'What goes in comes back out,', { s: 18 }) + t(540, 506, 'for every id and every quantity.', { s: 18, c: 'g' })) });

  const RT = ['#[derive(Copy, Clone)]', '#[cfg_attr(kani, derive(kani::Arbitrary))]', 'pub enum Rating {', '    One,', '    Two,', '    Three,', '}'];
  const AR = ['pub fn any_rating() -> Rating {', '    match kani::any() {', '        0 => Rating::One,', '        1 => Rating::Two,', '        _ => Rating::Three,', '    }', '}'];
  add({ s: 9, ti: 'Your own types', b: '2.10',
    tech: 'Top left: the Rating enum with #[cfg_attr(kani, derive(kani::Arbitrary))] glowing teal. Step 1: let rating: Rating = kani::any(); fans out into three lilac blobs One, Two, Three; check_rating 0 of 63 failed; caption on derive and cfg_attr. Step 2: any_rating (for a type from another crate) and a tempting bar chart: Three takes almost the whole integer line. Step 3: the bars fade into three equal blobs: three branches, all checked; check_any_rating 0 of 2 failed.',
    mo: ['Derive Arbitrary for your own type.', 'kani::any() of Rating: all three.', 'A type you can’t derive on.', 'Not a biased sample: three branches.'],
    vo: "For your own types, derive Kani's Arbitrary trait. The kani crate only exists when Kani builds your code, so the derive goes behind a cfg attr. {s1} Now kani::any() of Rating stands for all three variants. A derive works when every field already has a kani::any(), and a harness asserting the rating is one, two or three verifies. {s2} For a type from another crate, where you can't add a derive, write a function that builds one from simpler values: match on kani::any(). Zero is One, one is Two, anything else is Three. As a random generator, this would almost always say Three. {s3} But Kani isn't sampling. It sees three branches, and checks all three.",
    why: 'kani::Arbitrary, derived or written by hand.',
    svg: () => {
      const blob = (x, y, l) => box(x - 50, y - 18, 100, 36, 'sp', { rx: 18, fo: 0.2, l, ls: 15, lm: 1 });
      return hd('Your own types') +
        rs(40, 80, RT, { s: 15, gut: 'eeeeeee' }) + hlb(40, 80, RT, 1, 'pf', 15) +
        frag(1, t(500, 112, 'let rating: Rating = kani::any();', { s: 15, m: 1 }) +
          line(640, 124, 560, 170, 'sp') + line(640, 124, 690, 170, 'sp') + line(640, 124, 820, 170, 'sp') +
          blob(560, 188, 'One') + blob(690, 188, 'Two') + blob(820, 188, 'Three') + verdict(510, 246, 'SUCCESS', { l: 'check_rating: 0 of 63 failed', ls: 13 }) +
          cap(40, 284, 'derive works when every field has kani::any();', { s: 14 }) + cap(40, 304, 'cfg_attr(kani, …) keeps it out of normal builds', { s: 14 })) +
        frag(2, rs(40, 340, AR, { s: 15, gut: 'hhhhhhh', title: 'for a type from another crate' }) + hlb(40, 340, AR, 1, 'sp', 15) +
          fragOut(3, t(420, 352, 'as a random generator:', { s: 15, c: 'd' }) +
            rect(420, 380, 3, 30, 'sp', 0.8) + rect(420, 420, 3, 30, 'sp', 0.8) + rect(420, 460, 470, 30, 'sp', 0.6) +
            t(904, 400, 'One', { s: 14, m: 1, c: 'd', a: 'end' }) + t(904, 440, 'Two', { s: 14, m: 1, c: 'd', a: 'end' }) + t(904, 520, 'Three: almost always', { s: 14, m: 1, c: 'p', a: 'end' }))) +
        frag(3, t(420, 352, 'to Kani: three branches, all checked', { s: 15, c: 'sp' }) +
          blob(480, 420, 'One') + blob(620, 420, 'Two') + blob(760, 420, 'Three') + verdict(430, 486, 'SUCCESS', { l: 'check_any_rating: 0 of 2 failed', ls: 13 }));
    } });

  /* ============ S10 · Bounded collections ============ */
  add({ s: 10, ti: 'No argument, no bound', b: '2.11',
    tech: 'Step 1: let arr: [u8; 4] = kani::any(); and four lilac cells, ✓ "fixed size: fine". Step 2: a Vec<u8> drawn as a lilac strip running off the right edge, struck through in red: no kani::any() for Vec. Step 3: two ways out, side by side: teal "build it" (start empty, add a bounded number of entries) and gold BoundedArbitrary (#[derive(kani::BoundedArbitrary)], #[bounded] on the Vec field, kani::bounded_any::<_, 3>(), "checked: items.len() <= 3").',
    mo: ['Collections need a bound.', 'A fixed-size array is fine.', 'A Vec could be any length.', 'Two ways to give the bound.'],
    vo: "Collections need one more idea. {s1} kani::any() works for an array, because its size is part of its type: four bytes, every value of each. {s2} A vector could be any length, and kani::any() takes no arguments, so it has nowhere to put a limit. {s3} So give the bound yourself. Either build the collection: start empty, and add a bounded, nondeterministic number of entries. Or derive BoundedArbitrary, and pass the bound as a parameter.",
    why: 'Why a collection needs an explicit bound.',
    svg: () => hd('No argument, no bound') +
      frag(1, rs(40, 96, ['let arr: [u8; 4] = kani::any();'], { s: 16, gut: 'h' }) + cells(420, 98, 4, 44, 38, null, 'sp', { gap: 6, fo: 0.35 }) +
        check(640, 128, 'g', 28) + t(664, 124, 'fixed size: fine', { s: 17, c: 'g' })) +
      frag(2, t(40, 214, 'Vec<u8>', { s: 17, m: 1, c: 'sp' }) + rect(150, 194, 860, 30, 'sp', 0.25, { rx: 4 }) + line(150, 209, 1000, 209, 'r', { sw: 2.5 }) +
        t(40, 262, 'no kani::any() for a Vec: it could be any length, and any() has no argument for a limit', { s: 16, c: 'r' })) +
      frag(3, box(40, 300, 440, 200, 'pf', { fo: 0.05 }) + t(60, 334, 'Build it', { s: 19, w: 700, c: 'pf' }) +
        t(60, 368, 'start empty, then add a bounded,', { s: 16 }) + t(60, 392, 'nondeterministic number of entries', { s: 16 }) +
        cap(60, 430, 'works for any type, even one', { s: 15 }) + cap(60, 452, 'from another crate', { s: 15 }) +
        box(500, 300, 460, 200, 'a', { fo: 0.05 }) + t(520, 334, 'BoundedArbitrary', { s: 19, w: 700, c: 'a' }) +
        rs(520, 346, ['#[derive(kani::BoundedArbitrary)]', 'struct Basket {', '    #[bounded]', '    items: Vec<u8>,', '}', 'kani::bounded_any::<_, 3>()'], { s: 14 }) +
        cap(842, 440, 'checked:', { s: 13 }) + cap(842, 460, 'len <= 3', { s: 13, m: 1 })) });

  const AI = ['fn any_inventory(bound: u32) -> Inventory {', '    let size: u32 = kani::any();', '    kani::assume(size <= bound);', '    let mut inner = VecMap::new();', '    for _ in 0..size {', '        let id: ProductId = kani::any();', '        let quantity: NonZeroU32 = kani::any();', '        inner.insert(id, quantity);', '    }', '    Inventory { inner }', '}'];
  add({ s: 10, ti: 'Build it yourself', b: '2.11',
    tech: 'Left: any_inventory (teal), the assume and loop lines gold. Step 1: two switches: "up to bound" on (as shown) and "exactly bound" (drop size, loop bound times). Step 2: a timing strip: up to 1 · unwind(3) · 0 of 638 failed · 6 s; up to 2 · unwind(4) · 0 of 638 failed · 9 s; exactly 2 · unwind(4) · 0 of 637 failed · 7 s, each green. Step 3: gold caption: keep these bounds small.',
    mo: ['A builder with a bound.', 'Up to bound, or exactly bound.', 'Small bounds verify in seconds.', 'Keep these bounds small.'],
    vo: "Here's a builder for the inventory. It picks a size, assumes it's at most the bound, and inserts that many entries, each with any id and any quantity. {s1} That gives up to bound entries. For exactly bound, drop the size and loop bound times. {s2} Start the inventory harness from inventories built this way. Up to one entry verifies in about six seconds, up to two in about nine, exactly two in about seven. Note that the unwind goes up with the bound. {s3} Keep these bounds small. Heap structures of unknown size are where Kani slows down fastest.",
    why: 'Bounding a nondeterministic collection by hand.',
    svg: () => {
      const R = (y, a, b, c, d) => check(540, y + 2, 'g', 20) + t(560, y, a, { s: 15, m: 1 }) + t(700, y, b, { s: 15, m: 1, c: 'a' }) + t(800, y, c, { s: 14, m: 1, c: 'g' }) + t(950, y, d, { s: 15, m: 1, a: 'end' });
      return hd('Build it yourself') +
        rs(40, 84, AI, { s: 14, gut: 'hhhhhhhhhhh' }) + hlb(40, 84, AI, [2, 4], 'a') +
        frag(1, sw(546, 120, true) + t(574, 126, 'up to bound', { s: 17, w: 700 }) + cap(574, 148, 'as shown', { s: 14 }) +
          sw(546, 186, false) + t(574, 192, 'exactly bound', { s: 17, w: 700, c: 'p' }) + cap(574, 214, 'drop size; loop bound times', { s: 14 })) +
        frag(2, cap(540, 270, 'safe_update, starting from any_inventory(…)', { s: 14 }) +
          R(300, 'up to 1', 'unwind(3)', '0 of 638', '6 s') + R(332, 'up to 2', 'unwind(4)', '0 of 638', '9 s') + R(364, 'exactly 2', 'unwind(4)', '0 of 637', '7 s') +
          cap(540, 396, 'failed checks, and time end to end', { s: 13 })) +
        frag(3, box(40, 430, 920, 76, 'a', { fo: 0.07 }) + t(64, 462, 'Keep these bounds small.', { s: 19, c: 'a', w: 700 }) +
          t(64, 490, 'Heap structures of unknown size are where Kani slows down fastest.', { s: 17, c: 'p' }));
    } });

  /* ============ S11 · Outro ============ */
  add({ s: 11, ti: 'Recap', b: '2.12',
    tech: 'Right: the estimate_size tree, its special leaf now green. Left: four recap rows build, each with a colour chip, a bold title and two lines: checked without asking (slate), assume call assert (gold/blue/teal), loops need a bound (gold), kani::any() means every valid value (lilac). Step 5: a gold fence line with the tease. Step 6: a dark end band with the one-line answer and "Model-Checked Rust · video 2 of 5".',
    mo: ['Four things to take away.', 'Checked without asking.', 'Assume, call, assert.', 'Loops need a bound.', 'Every valid value.', 'Beyond the bound: contracts.', 'Model-Checked Rust · video 2 of 5.'],
    vo: "So, four things to take away. {s1} Kani checks a lot without being asked: panics, failed asserts, overflow, division by zero, out-of-bounds indexing and bad pointer reads, in your code and in the library code it calls. {s2} A harness has a shape: assume what callers promise, call the code, assert what must come out. {s3} Loops need a bound: an unwind of one more than the most passes. The unwinding assertion tells you when it's too low, and the proof only covers problems up to the size you chose. {s4} And kani::any() means every valid value. Derive Arbitrary for your own types, and build collections with an explicit bound. {s5} A harness proves a loop only up to its bound. Kani can also check a function once against a contract, then rely on that contract wherever the function is called. {s6} Write a harness, let every input be possible, and let Kani show you the one that breaks your code.",
    why: 'The video in four lines, and a true tease.',
    svg: () => {
      const R = (f, y, c, title, b1, b2) => frag(f, (Array.isArray(c) ? c.map((k, j) => rect(40, y - 22 + j * 22, 10, 22, k, 0.9)).join('') : rect(40, y - 22, 10, 66, c, 0.9, { rx: 2 })) +
        t(66, y - 2, title, { s: 20, w: 700 }) + t(66, y + 20, b1, { s: 15, c: 'p' }) + t(66, y + 40, b2, { s: 15, c: 'p' }));
      return hd('One in Four Billion') + tree(658, 130, ['4', 'g']) +
        R(1, 112, 's', 'Checked without asking', 'panics, failed assert!s, overflow, division by zero,', 'out-of-bounds indexing, bad pointer reads; library code too') +
        R(2, 194, ['a', 'ex', 'pf'], 'Assume, call, assert', 'kani::assume narrows the inputs to what callers promise;', 'assert! says what must come out') +
        R(3, 276, 'a', 'Loops need a bound', '#[kani::unwind(n)]: one more than the most passes;', 'the proof covers problems up to the size you chose') +
        R(4, 358, 'sp', 'kani::any() means every valid value', 'derive kani::Arbitrary for your own types;', 'build collections with an explicit bound') +
        frag(5, rect(40, 430, 4, 40, 'a', 1, { rx: 2 }) + t(60, 446, 'A harness proves a loop only up to its bound. Kani can also check a function', { s: 16 }) +
          t(60, 468, 'once against a contract, then rely on that contract wherever it is called.', { s: 16, c: 'sp' })) +
        frag(6, rect(0, 484, 1000, 78.5, BG, 0.97) + t(500, 516, 'Write a harness, let every input be possible, and let Kani show you the one that breaks your code.', { a: 'middle', s: 17, w: 700 }) +
          t(500, 544, 'Model-Checked Rust · video 2 of 5', { a: 'middle', s: 15, c: 'd' }));
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
