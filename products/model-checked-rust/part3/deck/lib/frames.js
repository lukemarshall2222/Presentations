/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 3)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from.
   Code on screen was run with Kani 0.68.0 (CBMC 6.11.0): scratchpad kani/check/part3/, plus
   kani/sb/part3/check/35_should_panic_changed.rs (the changed Device of F18). */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, ring, check, cross, rs, tty, trust, cbmc, verdict, mode, col, n1, hl } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What to carry in', fam: 'pf' },
    { id: 'S2', name: 'Every value of a type', fam: 'sp' },
    { id: 'S3', name: 'Narrowing the cloud', fam: 'a' },
    { id: 'S4', name: 'Your own types', fam: 'sp' },
    { id: 'S5', name: 'Marking a harness', fam: 'pf' },
    { id: 'S6', name: 'Expecting a panic', fam: 'er' },
    { id: 'S7', name: 'Loop bounds', fam: 'a' },
    { id: 'S8', name: 'Choosing the solver', fam: 'z' },
    { id: 'S9', name: 'Stubs and contracts', fam: 'tr' },
    { id: 'S10', name: 'Bounded values', fam: 'a' },
    { id: 'S11', name: 'kani list', fam: 'pf' },
    { id: 'S12', name: 'Outro', fam: 'in' },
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
  // code-card geometry (rs): centre y and baseline of line i, x of column c
  const LY = (y, i, s = 14) => n1(y + 9 + i * s * 1.5 + s * 0.75);
  const BL = (y, i, s = 14) => n1(y + 9 + s + i * s * 1.5);
  const CX = (x, c, s = 14) => n1(x + 16 + c * s * 0.6);
  // a highlight bar behind line i of a code card
  const hlb = (x, y, lines, i, c, s = 14) => rs(x, y, lines, { s, only: 'hl', hl: [i], hc: c });
  // a coloured underline under columns c0 … c0+n of line i
  const ul = (x, y, i, c0, n, s = 14, c = 'a') => line(CX(x, c0, s), BL(y, i, s) + 4, CX(x, c0 + n, s), BL(y, i, s) + 4, c, { sw: 2.5 });
  // rewrite line i of a card in place (covers the old text, keeps the gutter bar)
  const reline = (x, y, i, w, txt, s = 14) => rect(x + 12, y + 9 + i * s * 1.5 - 1, w - 15, s * 1.5 + 1, CARD, 1) +
    `<text x="${n1(x + 16)}" y="${BL(y, i, s)}" font-size="${s}" class="mono" xml:space="preserve" fill="${col('i')}">${hl(txt)}</text>`;
  // a terminal sized to its rows (title-less rows start 30 px down)
  const TT = (x, y, w, rows, o = {}) => { const s = o.s || 13; return tty(x, y, w, n1(30 + rows.length * s * 1.45 + 12), rows, { ...o, s }); };
  TT.h = (n, s = 13) => n1(30 + n * s * 1.45 + 12);
  // Kani output rows
  const CHK = (n, name) => [['Check ' + n + ': ', 'p'], [name, 'i']];
  const STA = st => [['  - Status: ', 'd'], [st, /FAIL|UNSATIS/.test(st) ? 'r' : /SUCC|SATIS/.test(st) ? 'g' : 'a']];
  const DSC = d => [['  - Description: ', 'd'], ['"' + d + '"', 'p']];
  const SUMM = s => [[' ** ' + s, 'p']];
  const VER = (ok, extra = '') => [['VERIFICATION:- ', 'p'], [(ok ? 'SUCCESSFUL' : 'FAILED') + extra, ok ? 'g' : 'r']];
  const DIM = s => [[s, 'd']];
  const CMD = s => [['$ ', 'd'], [s, 'i']];
  const ERR = m => [['error', 'r'], [': ' + m, 'p']];
  // diagonal hatching for values a type does not have
  const hatch = (x, y, w, h, c = 'd', step = 8) => {
    let s = rect(x, y, w, h, c, 0.08, { sw: 1.2 });
    for (let k = -h; k < w; k += step) {
      const t0 = Math.max(0, -k), t1 = Math.min(h, w - k);
      if (t1 > t0) s += line(x + k + t0, y + h - t0, x + k + t1, y + h - t1, c, { sw: 1.2, op: 0.7 });
    }
    return s;
  };
  // a deterministic cloud of dots (every possible value)
  const rnd = seed => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  const dots = (cx, cy, rx, ry, n, c = 'sp', seed = 7, r = 2.6) => {
    const R = rnd(seed); let o = '';
    for (let i = 0; i < n; i++) { const a = R() * 2 * Math.PI, d = Math.sqrt(R()); o += `<circle cx="${n1(cx + Math.cos(a) * d * rx)}" cy="${n1(cy + Math.sin(a) * d * ry)}" r="${r}" fill="${col(c)}" fill-opacity=".75"/>`; }
    return o;
  };
  // a row of cells with mono labels; o.w cell pitch, o.cs per-cell colours, o.tc per-cell text colours
  const cells = (x, y, vals, o = {}) => {
    const w = o.w || 24, h = o.h || 24;
    return vals.map((v, i) => rect(x + i * w, y, w - 3, h, (o.cs && o.cs[i]) || o.c || 'sp', o.fo != null ? o.fo : 0.22, { rx: 3, sw: 1.2 }) +
      (v !== '' ? t(n1(x + i * w + (w - 3) / 2), n1(y + h / 2 + (o.s || 13) * 0.36), String(v), { a: 'middle', s: o.s || 13, m: 1, c: (o.tc && o.tc[i]) || 'i' }) : '')).join('');
  };
  // a horizontal value bar with end labels
  const vbar = (x, y, w, c, l0, l1, o = {}) => rect(x, y, w, o.h || 16, c, o.fo != null ? o.fo : 0.5, { rx: 3 }) +
    (l0 != null ? t(x, y + (o.h || 16) + 18, l0, { s: 13, m: 1, c: 'd' }) : '') + (l1 != null ? t(x + w, y + (o.h || 16) + 18, l1, { s: 13, m: 1, c: 'd', a: 'end' }) : '');
  // a small card: one line of code, one line of what Kani said
  const errCard = (x, y, w, code, err, c = 'r') => box(x, y, w, 62, c, { fo: 0.06, rx: 8, sw: 1.5 }) +
    `<text x="${x + 14}" y="${y + 25}" font-size="14" class="mono" xml:space="preserve" fill="${col('i')}">${hl(code)}</text>` +
    t(x + 14, y + 49, err, { s: 13, m: 1, c });
  // a recap row with a colour chip
  const recapRow = (f, y, c, title, body) => frag(f, rect(40, y - 22, 10, 48, c, 0.9, { rx: 2 }) + t(66, y - 2, title, { s: 20, w: 700 }) + t(66, y + 22, body, { s: 15, c: 'p' }));

  /* ---------------- shared code ---------------- */
  const BAD = ['fn bad_reverse_vector<T: Default>(mut input: Vec<T>) -> Vec<T> {', '    let mut reversed = vec![];', '    for i in 0..input.len() {', '        if i < 16 {', '            reversed.push(input.pop().unwrap());', '        } else {', '            reversed.push(T::default())', '        }', '    }', '    reversed', '}'];
  const GOOD = ['fn reverse_vector<T>(mut input: Vec<T>) -> Vec<T> {', '    let mut reversed = vec![];', '    for _ in 0..input.len() {', '        reversed.push(input.pop().unwrap());', '    }', '    reversed', '}'];
  const HREV = (n, fnn = 'bad_reverse_vector') => ['#[kani::proof]', `#[kani::unwind(${n + 1})]`, 'fn check_reverse_is_its_own_inverse() {', `    let input: Vec<bool> = kani::bounded_any::<_, ${n}>();`, '    let double_reversed =', `        ${fnn}(${fnn}(input.clone()));`, '    for i in 0..input.len() {', '        assert_eq!(input[i], double_reversed[i])', '    }', '}'];
  const HREV_G = 'hhhhhhhhhh';
  // the counterexample Kani found at bound 17 (concrete playback): input, and what came back
  const CE_IN = [1, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1].map(b => b ? 'T' : 'F');
  const CE_OUT = ['F', ...CE_IN.slice(1, 16), 'F'];
  const DEVICE = ['struct Device {', '    is_init: bool,', '}', '', 'impl Device {', '    fn new() -> Self {', '        Device { is_init: false }', '    }', '', '    fn init(&mut self) {', '        assert!(!self.is_init);', '        self.is_init = true;', '    }', '}'];
  const INIT = ['fn init(&mut self) {', '    assert!(!self.is_init);', '    self.is_init = true;', '}'];
  const HDEV = ['#[kani::proof]', '#[kani::should_panic]', 'fn cannot_init_device_twice() {', '    let mut device = Device::new();', '    device.init();', '    device.init();', '}'];
  const MYSUM = ['fn my_sum(vec: &Vec<u32>) -> u32 {', '    let mut sum = 0;', '    for elem in vec {', '        sum += elem;', '    }', '    sum', '}'];
  const HSUM = n => ['#[kani::proof]', `#[kani::unwind(${n})]`, 'fn my_harness() {', '    let vec = vec![1, 2, 3];', '    let sum = my_sum(&vec);', '    assert!(sum == 6);', '}'];
  const AW = ['#[kani::proof]', 'fn verify_with_constraints() {', '    let x: u32 = kani::any_where(|t| *t < 1000); // x < 1000', '    kani::assume(x % 2 == 0);                    // x is even', '    my_function(x);', '}'];

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'It passes for every vector', b: '3.1',
    tech: 'Top-left: bad_reverse_vector (blue, 14 px). Step 1: the "if i < 16" and "T::default()" lines glow red; an amber note on the right: after 16 elements it pushes T::default(), false for a bool. Step 2: the harness card below (teal): bounded_any::<_, 16>() with the 16 underlined gold, unwind(17) underlined gold. Step 3: on the right, a lilac stack of Vec<bool> strips of lengths 0 … 16 flows down into the CBMC machine. Step 4: green stamp SUCCESSFUL and "0 of 605 failed".',
    mo: ['A function that reverses a vector.', 'Its bug: past 16 elements it pads with false.', 'A harness: every Vec<bool> up to length 16.', 'Kani checks all of them.', 'VERIFICATION:- SUCCESSFUL.'],
    vo: "Here's a function that reverses a vector. {s1} It has a bug. After sixteen elements it stops reversing, and pushes the default value instead, which for a bool is false. {s2} Here's a Kani harness for it. It asks for any vector of bools up to length sixteen, reverses it twice, and checks that every element comes back where it started. {s3} Kani checks every one of those vectors at once: every length from zero to sixteen, every pattern of trues and falses. {s4} The verdict: verification successful. Not one of them fails.",
    why: 'The hook: a real proof about wrong code.',
    svg: () => {
      const y1 = 40, y2 = 304, H = HREV(16);
      const strips = [0, 2, 5, 8, 11, 14, 16].map((n, k) => n ? cells(652, 250 + k * 15, Array(n).fill(''), { w: 11, h: 10, fo: 0.4 }) : t(652, 259, '[ ]', { s: 12, m: 1, c: 'sp' })).join('');
      return rs(40, y1, BAD, { s: 14, gut: 'eeeeeeeeeee', title: 'the code under test' }) +
        frag(1, hlb(40, y1, BAD, 3, 'r') + hlb(40, y1, BAD, 6, 'r') +
          box(650, 112, 300, 96, 'a', { fo: 0.08, rx: 6 }) + t(664, 140, 'past 16 elements it stops', { s: 16 }) + t(664, 164, 'reversing and pushes T::default(),', { s: 16 }) + t(664, 188, 'which for a bool is {r|false}', { s: 16 })) +
        frag(2, rs(40, y2, H, { s: 14, gut: HREV_G, title: 'the harness' }) + ul(40, y2, 3, 50, 2) + ul(40, y2, 1, 15, 2)) +
        frag(3, strips + t(652, 238, 'every Vec<bool>, length 0 … 16', { s: 14, c: 'sp', m: 1 }) + arr(760, 360, 760, 384, 'd') + cbmc(700, 390, { w: 120, h: 62 })) +
        frag(4, stamp(830, 492, 'SUCCESSFUL', 'g', { s: 22 }) + t(652, 540, '** 0 of 605 failed (10 unreachable)', { s: 13, m: 1, c: 'p' }));
    } });

  add({ s: 0, ti: 'One element more', b: '3.1',
    tech: 'The harness from F1 at the top-left with a small green "16: SUCCESSFUL" stamp on the right. Step 1: the gold 16 is rewritten 17 and unwind(17) becomes unwind(18). Step 2: two rows of 17 cells under it, the input Kani found (T T T F … T) and what comes back twice reversed (F …); position 0 ringed red; a terminal with Check 34 FAILURE and "1 of 605 failed"; red stamp FAILED. Step 3: an amber line on the right. Step 4: a dark band with the title card: Up to Sixteen · Model-Checked Rust · video 3 of 5, and a one-line promise.',
    mo: ['Bound 16: successful.', 'Raise the bound to 17.', 'A counterexample: 17 elements, the first one true.', 'The proof was true, but not about what we thought.', 'Up to Sixteen · Model-Checked Rust · video 3 of 5.'],
    vo: "So the proof is real, and the code is wrong. {s1} Now raise the bound by one: vectors up to length seventeen, and the unwind limit up to eighteen. {s2} This time Kani finds a counterexample. A vector of seventeen bools, the first one true. Reverse it twice with the broken function, and position zero comes back false. Verification failed. {s3} The first proof was true. It just wasn't about what we thought it was about. {s4} This video is about what goes into a harness, what goes on top of it, and how far a proof really reaches.",
    why: 'Turns the hook, and names the video.',
    svg: () => {
      const y = 76, H = HREV(16), w = rs.size(H, 14).w;
      const cx = 160, cw = 26;
      return hd('One element more') + rs(40, y, H, { s: 14, gut: HREV_G }) + ul(40, y, 3, 50, 2) + ul(40, y, 1, 15, 2) +
        stamp(770, 150, 'SUCCESSFUL', 'g', { s: 18 }) + t(770, 194, 'bound 16', { a: 'middle', s: 14, c: 'd' }) +
        frag(1, reline(40, y, 1, w, '#[kani::unwind(18)]') + reline(40, y, 3, w, '    let input: Vec<bool> = kani::bounded_any::<_, 17>();') + ul(40, y, 3, 50, 2) + ul(40, y, 1, 15, 2) +
          t(620, 254, '16 ⇒ 17', { s: 22, c: 'a', w: 700, m: 1 })) +
        frag(2, t(40, 336, 'input', { s: 14, c: 'd' }) + cells(cx, 318, CE_IN, { w: cw, tc: CE_IN.map(v => v === 'T' ? 'g' : 'p') }) +
          t(40, 372, 'reversed twice', { s: 14, c: 'd' }) + cells(cx, 354, CE_OUT, { w: cw, c: 'ex', tc: CE_OUT.map(v => v === 'T' ? 'g' : 'p') }) +
          rect(cx - 4, 313, cw + 5, 70, 'r', 0, { rx: 5, sw: 2.5 }) +
          TT(40, 400, 620, [CHK(34, 'check_reverse_is_its_own_inverse.assertion.1'), STA('FAILURE'), DSC('assertion failed: input[i] == double_reversed[i]'), SUMM('1 of 605 failed (10 unreachable)')]) +
          stamp(830, 330, 'FAILED', 'r', { s: 22 }) + t(830, 380, 'bound 17', { a: 'middle', s: 14, c: 'd' })) +
        frag(3, t(690, 448, 'The proof was true.', { s: 19, c: 'a', w: 700 }) + t(690, 474, 'It just wasn’t about', { s: 17 }) + t(690, 496, 'what we thought.', { s: 17 })) +
        frag(4, rect(0, 168, 1000, 226, BG, 0.97) + t(500, 262, 'Up to Sixteen', { a: 'middle', s: 58, w: 800 }) +
          t(500, 302, 'Model-Checked Rust · video 3 of 5', { a: 'middle', s: 18, c: 'd' }) +
          t(500, 350, 'what goes into a harness, what goes on top of it, and how far it reaches', { a: 'middle', s: 18, c: 'a', it: 1 }));
    } });

  /* ============ S1 · What to carry in ============ */
  const RT = ['fn halve_then_double(x: u8) -> u8 {', '    (x / 2) * 2', '}', '', '#[kani::proof]', 'fn check_round_trip() {', '    let x: u8 = kani::any();', '    assert!(halve_then_double(x) == x);', '}'];
  add({ s: 1, ti: 'What to carry in', b: '3.2',
    tech: 'Left: halve_then_double (blue bars) and check_round_trip (teal bars), 15 px. Three tiles build on the right. Step 1: the #[kani::proof] line glows teal; "a harness: a test with no chosen input". Step 2: the kani::any() line glows lilac; a lilac byte bar 0 … 255, "all 256 values at once". Step 3: a terminal with Check 4 (FAILURE) and the stamp line; three dim labels name the parts (function.class.number, status, verdict); a red dot at 1 on the byte bar and a caption: 1 halves to 0, doubles to 0.',
    mo: ['A function and a harness.', 'A harness: a test with no chosen input.', 'kani::any(): every value at once.', 'Reading the result: one check failed.'],
    vo: "Three things to carry in. Here's a tiny function: halve a byte, then double it. And under it, a harness. {s1} A harness is like a test with no chosen input. Kani finds every function marked #[kani::proof] and checks it. {s2} The input comes from kani::any(). That's not a random byte. It's all two hundred and fifty-six of them at once. {s3} And the result comes back as a list of checks. Each has a name, function dot class dot number, and a status. Check four failed, so the stamp at the bottom says verification failed. Any odd number breaks it: one halves to zero, and doubles back to zero.",
    why: 'A one-frame refresher so the video stands alone.',
    svg: () => {
      const y = 80, s = 15, X = v => 470 + v * 1.8;
      const ty = 318, row = i => n1(ty + 30 + 13 + i * 13 * 1.45);
      return hd('What to carry in') + rs(40, y, RT, { s, gut: 'eee hhhhh' }) +
        frag(1, hlb(40, y, RT, 4, 'pf', s) + t(470, 134, 'A harness: a test with no chosen input.', { s: 18, c: 'pf', w: 600 }) +
          cap(470, 158, 'Kani finds every #[kani::proof] function and checks it.')) +
        frag(2, hlb(40, y, RT, 6, 'sp', s) + t(470, 206, 'kani::any(): every value at once, not a random one.', { s: 18, c: 'sp', w: 600 }) +
          vbar(X(0), 222, X(255) - X(0), 'sp', '0', '255') + cap(X(128), 258, 'all 256 bytes', { a: 'middle', s: 13 })) +
        frag(3, TT(40, ty, 600, [CHK(4, 'check_round_trip.assertion.1'), STA('FAILURE'), DSC('assertion failed: halve_then_double(x) == x'), SUMM('1 of 4 failed'), VER(false)]) +
          cap(660, row(0) + 2, '← name: function.class.number', { s: 14 }) + cap(660, row(1) + 2, '← status of this one check', { s: 14 }) +
          cap(660, row(4) + 2, '← verdict for the whole harness', { s: 14 }) +
          `<circle cx="${X(1) + 2}" cy="230" r="7" fill="${col('r')}"/>` +
          t(40, 500, 'x = 1:  1 / 2 = 0,  0 × 2 = 0.  Every odd byte breaks it.', { s: 18, c: 'r' }));
    } });

  /* ============ S2 · Every value of a type ============ */
  const TRAIT = ['pub trait Arbitrary', 'where', '    Self: Sized,', '{', '    fn any() -> Self;', '    fn any_array<const MAX_ARRAY_LENGTH: usize>() -> [Self; MAX_ARRAY_LENGTH] {', '        [(); MAX_ARRAY_LENGTH].map(|_| Self::any())', '    }', '}'];
  add({ s: 2, ti: 'Where any() comes from', b: '3.3',
    tech: 'The Arbitrary trait card (lilac bars, 14 px) at the top-left. Step 1: fn any() glows lilac; a note on the right: "one method, one job: stand for every value of the type". Step 2: any_array glows faintly; caption under the card: an array of N independent any()s, and the plain array form. Step 3: a row of lilac chips for what Kani implements it for (integers, bool, char, arrays, tuples, Option, NonZero types), and a dim line: a type gets any() when Kani can hold every value of it.',
    mo: ['The Arbitrary trait.', 'any(): every value of the type.', 'any_array: N independent any()s.', 'Built in for primitives and some standard types.'],
    vo: "So where does kani::any() come from? From a trait, Arbitrary. {s1} It has one method that matters, any, and one job: stand for every value of the type. When you write kani::any() and the type is u32, you get this method for u32. {s2} There's a helper, any array, which builds an array of N independent any values. You rarely need it by name: asking kani::any() for an array type does the same job. {s3} Kani implements Arbitrary for the primitive types, and for some standard library types: arrays, tuples, Option, the non-zero integers. The rule behind the list: a type gets any when Kani can represent every value it could hold.",
    why: 'Names the machinery behind kani::any().',
    svg: () => {
      const y = 84;
      const chips = ['u8 … u128', 'i8 … i128', 'usize, isize', 'bool', 'char', '[T; N]', '(A, B, …)', 'Option<T>', 'NonZeroU8 …'];
      let x = 40, S = '';
      chips.forEach(c => { const w = pill.width(c, 14, true); S += pill(x, 420, c, 'sp', { s: 14, m: true, fo: 0.12 }); x += w + 10; });
      return hd('Where kani::any() comes from') + rs(40, y, TRAIT, { s: 14, gut: 'sssssssss', title: 'inside Kani' }) +
        frag(1, hlb(40, y, TRAIT, 4, 'sp') + t(750, 150, 'one method, one job:', { s: 17, c: 'sp', w: 700 }) + t(750, 176, 'stand for every value', { s: 17 }) + t(750, 200, 'of the type', { s: 17 })) +
        frag(2, hlb(40, y, TRAIT, 5, 'd') + hlb(40, y, TRAIT, 6, 'd') +
          t(40, 330, 'any_array::<N>(): an array of N independent any()s', { s: 16, m: 1, c: 'p' }) +
          cap(40, 356, 'the same job, no import needed:   let z: [char; 10] = kani::any();', { s: 15 })) +
        frag(3, t(40, 404, 'Built in:', { s: 16, c: 'd' }) + S +
          t(40, 500, 'A type gets {sp|any()} when Kani can represent every value it could hold.', { s: 18 }));
    } });

  const BASIC = ['fn my_function(x: u32, y: bool, z: [char; 10]) {', '    if y && x == 7 {', "        assert!(z[3] != 'Q');", '    }', '}', '', '#[kani::proof]', 'fn verify_function() {', '    let x: u32 = kani::any();', '    let y: bool = kani::any();', '    let z: [char; 10] = kani::any();', '    my_function(x, y, z);', '}'];
  add({ s: 2, ti: 'Three inputs at once', b: '3.3',
    tech: 'Left: my_function (blue) and verify_function (teal), 14 px. Step 1: three clouds on the right, each labelled: x: u32 as a long lilac bar 0 … 4 294 967 295; y: bool as two dots, true and false; z: [char; 10] as ten slots, each with its own small cloud. Step 2: a terminal with Check 7 FAILURE "assertion failed: z[3] != \'Q\'" and "1 of 265 failed"; red stamp. Step 3: the three values light up red together: x = 7 on the bar, true, and slot 3 holding \'Q\'.',
    mo: ['Three kinds of any().', 'Three clouds: u32, bool, [char; 10].', 'The assert fails.', 'One combination: y = true, x = 7, z[3] = \'Q\'.'],
    vo: "Here's a function with three inputs: a u32, a bool, and an array of ten chars. It asserts that the fourth char isn't a capital Q, but only when the bool is true and the number is seven. The harness asks kani::any() for all three. {s1} So x is every u32, y is both true and false, and z is ten slots, each one any char, independent of the others. {s2} Kani reports a failure: the assertion about the Q. {s3} It doesn't try values one at a time and hope. It found the one combination of three inputs that breaks the assert: y true, x seven, and a Q in slot three.",
    why: 'Shows that any() on several inputs explores their combinations.',
    svg: () => {
      const y = 80, X0 = 560, X1 = 940;
      const slots = Array.from({ length: 10 }, (_, i) => rect(X0 + i * 38, 252, 33, 40, 'sp', 0.08, { rx: 4, sw: 1.2 }) + dots(X0 + i * 38 + 16.5, 272, 12, 14, 7, 'sp', 11 + i * 7, 1.8)).join('');
      return hd('Three inputs at once') + rs(40, y, BASIC, { s: 14, gut: 'eeeee hhhhhhh' }) +
        frag(1, t(X0, 130, 'x: u32', { s: 15, m: 1, c: 'sp' }) + vbar(X0, 140, X1 - X0, 'sp', '0', '4 294 967 295') +
          t(X0, 210, 'y: bool', { s: 15, m: 1, c: 'sp' }) + `<circle cx="${X0 + 110}" cy="205" r="7" fill="${col('sp')}"/><circle cx="${X0 + 210}" cy="205" r="7" fill="${col('sp')}"/>` +
          t(X0 + 128, 210, 'true', { s: 14, m: 1, c: 'p' }) + t(X0 + 228, 210, 'false', { s: 14, m: 1, c: 'p' }) +
          t(X0, 244, 'z: [char; 10]', { s: 15, m: 1, c: 'sp' }) + slots) +
        frag(2, TT(40, 398, 600, [CHK(7, 'my_function.assertion.2'), STA('FAILURE'), DSC("assertion failed: z[3] != 'Q'"), SUMM('1 of 265 failed (7 unreachable)'), VER(false)]) +
          stamp(820, 470, 'FAILED', 'r', { s: 22 })) +
        frag(3, `<circle cx="${X0 + 3}" cy="148" r="7" fill="${col('r')}"/>` + t(X0 + 80, 130, 'x = 7', { s: 15, m: 1, c: 'r', w: 700 }) +
          `<circle cx="${X0 + 110}" cy="205" r="12" fill="none" stroke="${col('r')}" stroke-width="2.5"/>` +
          rect(X0 + 3 * 38, 252, 33, 40, 'r', 0.35, { rx: 4, sw: 2.5 }) + t(X0 + 3 * 38 + 16.5, 279, "'Q'", { a: 'middle', s: 14, m: 1, c: 'i', w: 700 }) +
          t(X0 + 3 * 38 + 16.5, 314, 'z[3]', { a: 'middle', s: 13, m: 1, c: 'r' }));
    } });

  const CV = ['#[kani::proof]', 'fn char_is_always_valid() {', '    let c: char = kani::any();', '    let n = c as u32;', '    assert!(n <= 0x10FFFF);', '    assert!(n < 0xD800 || n > 0xDFFF);', '}'];
  add({ s: 2, ti: 'Pause: a char that isn’t?', b: '3.3',
    tech: 'Top: a 32-bit strip, not to scale, labelled "a char is stored in 32 bits". Step 1: its parts: 0 … 0xD7FF lilac, the surrogate gap 0xD800 … 0xDFFF hatched grey, 0xE000 … 0x10FFFF lilac, a break mark, then everything above 0x10FFFF hatched grey; caption "most bit patterns aren’t a char". Step 2: the char_is_always_valid harness (teal, 16 px) at the bottom-left and the question in amber on the right. ' + PAUSE + ' Step 4: a terminal "0 of 69 failed (2 unreachable)", "VERIFICATION:- SUCCESSFUL", a green stamp and an answer line.',
    mo: ['A char is 32 bits.', 'Most bit patterns aren’t a char.', 'Can any() hand back one that isn’t?', 'Pause: 4 s.', 'Never: only valid values.'],
    vo: "Every value means every valid value. A char is stored in thirty-two bits. {s1} But most of those bit patterns aren't a char. There's a gap in the middle, the surrogate range, and everything above the highest Unicode code point is out too. {s2} Here's a harness that takes any char, turns it into a number, and asserts it's in neither of those places. Can kani::any() hand back a char in the gap, or above the top? {s3} <gap 4> {s4} Never. Verification successful. kani::any() only makes values that are legal for the type, the same values safe Rust can make.",
    why: 'Pause beat 1: any() means every valid value.',
    svg: () => {
      const y = 126, h = 30;
      const seg = [[60, 300, 'ok'], [300, 380, 'no'], [380, 560, 'ok'], [576, 940, 'no']];
      return hd('Every value means every valid value') +
        t(60, 116, 'a char is stored in 32 bits', { s: 15, c: 'd' }) + rect(60, y, 880, h, 'k', 0.4, { rx: 4, sw: 1.2, sc: 'd' }) +
        frag(1, seg.map(([a, b, k]) => k === 'ok' ? rect(a, y, b - a, h, 'sp', 0.55, { rx: 3 }) : hatch(a, y, b - a, h)).join('') +
          t(568, y + 21, '≈', { a: 'middle', s: 18, c: 'd' }) +
          [[60, '0'], [300, '0xD800'], [380, '0xDFFF'], [560, '0x10FFFF'], [940, '0xFFFFFFFF']].map(([x, l], i) => t(x, y + h + 18, l, { s: 13, m: 1, c: 'd', a: i === 0 ? 'start' : i === 4 ? 'end' : 'middle' })).join('') +
          t(340, y + h + 40, 'surrogates', { a: 'middle', s: 14, c: 'd' }) + t(758, y + h + 40, 'above 0x10FFFF', { a: 'middle', s: 14, c: 'd' }) +
          t(60, 234, 'Most bit patterns aren’t a char.  (not to scale)', { s: 15, c: 'p' })) +
        frag(2, rs(40, 256, CV, { s: 16, gut: 'hhhhhhh' }) +
          t(480, 290, 'Can kani::any() hand back a char', { s: 22, c: 'a', w: 700 }) + t(480, 320, 'in the gap, or above 0x10FFFF?', { s: 22, c: 'a', w: 700 })) +
        ringAt(3) +
        frag(4, TT(480, 350, 420, [SUMM('0 of 69 failed (2 unreachable)'), VER(true)]) + stamp(830, 460, 'NEVER', 'g', { s: 22 }) +
          t(480, 470, 'Only values legal for the type,', { s: 17 }) + t(480, 494, 'the same ones safe Rust can make.', { s: 17 }));
    } });

  const NZ = ['use std::num::NonZeroU8;', '', '#[kani::proof]', 'fn nonzero_is_never_zero() {', '    let n: NonZeroU8 = kani::any();', '    let q = 200 / n.get();', '    assert!(q <= 200);', '}'];
  const VECANY = ['#[kani::proof]', 'fn vec_has_no_any() {', '    let v: Vec<u8> = kani::any();', '    assert!(v.len() < 10);', '}'];
  add({ s: 2, ti: 'Valid values, and where it stops', b: '3.3',
    tech: 'Top-left: the NonZeroU8 harness (14 px). Step 1: a byte strip on the right, 1 … 255 lilac, the 0 cell hatched grey: "the type says: not zero". Step 2: a terminal under it: Check 1 "attempt to divide by zero" SUCCESS, "0 of 10 failed", SUCCESSFUL. Step 3: bottom-left, a harness asking kani::any() for a Vec<u8>; a full-width terminal below with the real compile error E0277. Step 4: to the right of it, a row of lilac cells that runs off the right edge with "…"; a gold line: to get one, give it a bound.',
    mo: ['NonZeroU8.', 'Zero is not a value of the type.', 'So the division is safe.', 'Vec<u8>: no any().', 'A vector can be any length: it needs a bound.'],
    vo: "One more example of the same idea. {s1} A non-zero u8 is a byte that can't be zero. The type says so. {s2} So when Kani checks two hundred divided by n, the divide-by-zero check passes. any never gives zero for this type. {s3} And here's where it stops. Ask kani::any() for a Vec of u8, and the harness doesn't even compile: Vec doesn't implement Arbitrary. {s4} A vector can be any length. There's no every value that Kani could hold for it. To get one, you have to give it a bound.",
    why: 'Valid values once more, and the first unbounded type.',
    svg: () => {
      const y = 76, X = v => v ? 456 + v * 1.9 : 430;
      return hd('Valid values, and where it stops') + rs(40, y, NZ, { s: 14, gut: '  hhhhhh' }) +
        frag(1, hatch(X(0), 122, 20, 18) + rect(X(1), 122, X(255) - X(1), 18, 'sp', 0.5, { rx: 3 }) +
          t(X(0) + 10, 158, '0', { a: 'middle', s: 13, m: 1, c: 'd' }) + t(X(1), 158, '1', { s: 13, m: 1, c: 'd' }) + t(X(255) + 2, 158, '255', { s: 13, m: 1, c: 'd', a: 'end' }) +
          t(X(255) + 2, 112, 'the type says: not zero', { s: 14, c: 'sp', a: 'end' })) +
        frag(2, TT(430, 172, 530, [CHK(1, 'nonzero_is_never_zero.assertion.1'), STA('SUCCESS'), DSC('attempt to divide by zero'), SUMM('0 of 10 failed (1 unreachable)'), VER(true)])) +
        frag(3, rs(40, 330, VECANY, { s: 14, gut: 'hhhhh' }) +
          TT(40, 466, 920, [[['error[E0277]', 'r'], [': the trait bound `std::vec::Vec<u8>: kani::Arbitrary` is not satisfied', 'p']], DIM(' --> 10_vec_any.rs:3:22')])) +
        frag(4, cells(400, 350, Array(21).fill(''), { w: 26, h: 22, fo: 0.3 }) + t(975, 367, '…', { a: 'end', s: 18, c: 'sp' }) +
          cap(400, 396, 'a Vec<u8> can be any length: there is no “every Vec”', { s: 15 }) +
          t(400, 432, 'To get one, give it a bound.', { s: 20, c: 'a', w: 700 }));
    } });

  /* ============ S3 · Narrowing the cloud ============ */
  add({ s: 3, ti: 'any_where: keep what fits', b: '3.4',
    tech: 'Top-left: verify_with_constraints (15 px, teal). Under it, the full u32 strip in lilac, 0 … 4 294 967 295. Step 1: the any_where line glows gold; a gold clamp at the far left of the strip; the rest of the strip fades dark: "x < 1000". Step 2: dashed zoom lines from the sliver to a second, full-width lilac strip 0 … 999. Step 3: a caption: any_where(f) is any value, then keep only those where f is true.',
    mo: ['Every u32.', 'any_where keeps only x < 1000.', 'What’s left: 0 … 999.', 'Any value, then a condition.'],
    vo: "Sometimes every value is too many. Here's a harness that starts with an ordinary u32: every value from zero to about four billion. {s1} The first line uses kani::any_where. It takes a closure, a condition, and keeps only the values that meet it. Here, x less than a thousand. Everything else is gone. {s2} Zoom in, and what's left is the numbers from zero to nine hundred and ninety-nine. {s3} You can read any where as two steps in one line: make any value, then keep only the ones where the condition holds.",
    why: 'Narrowing the input with a condition.',
    svg: () => {
      const y = 80, s = 15;
      return hd('Narrowing the cloud: any_where') + rs(40, y, AW, { s, gut: 'hhhhhh' }) +
        t(60, 278, 'x: u32', { s: 15, m: 1, c: 'sp' }) + vbar(60, 290, 880, 'sp', '0', '4 294 967 295', { h: 20 }) +
        frag(1, hlb(40, y, AW, 2, 'a', s) + rect(64, 289, 877, 22, BG, 0.85) + line(63, 280, 63, 320, 'a', { sw: 4 }) +
          t(80, 328, 'x < 1000', { s: 15, m: 1, c: 'a', w: 700 })) +
        frag(2, line(60, 334, 60, 396, 'd', { dash: 1, sw: 1.5 }) + line(63, 334, 940, 396, 'd', { dash: 1, sw: 1.5 }) +
          vbar(60, 400, 880, 'sp', '0', '999', { h: 20 }) + cap(500, 438, 'what’s left: 0 … 999', { a: 'middle' })) +
        frag(3, t(60, 500, '{pf|kani::any_where(f)}:  any value, then keep only those where f is true', { s: 18, m: 1 }));
    } });

  const MYF = ['fn my_function(x: u32) {', '    assert!(x < 1000);', '    assert!(x % 2 == 0);', '    assert!(x <= 998);', '}'];
  add({ s: 3, ti: 'assume: a comb', b: '3.4',
    tech: 'Top-left: the same harness (14 px); top-right: my_function with its three asserts (blue). A strip of numbered cells: 0 … 15, "…", 996 … 999. Step 1: the assume line glows gold; every odd cell fades: a comb, "even, 0 … 998". Step 2: green ticks beside the three asserts and a terminal "0 of 13 failed", SUCCESSFUL. Step 3: two rose markers above 998 (lit, "reached") and 999 (dark, "never reached"). Step 4: a grey caption on what a narrower cloud costs.',
    mo: ['0 … 999, then assume x is even.', 'Odd values are thrown away.', 'my_function’s asserts all hold.', '998 reached; 999 never.', 'A narrower cloud is a weaker claim.'],
    vo: "The second line narrows it again. {s1} kani::assume says x modulo two is zero. It does the same job as any where, as its own line: Kani throws away every path where the condition is false. Every odd number is gone, and what's left is a comb: zero, two, four, and so on. {s2} The function being checked asserts all three facts: under a thousand, even, and at most nine hundred and ninety-eight. All three hold. {s3} And the top end is exactly right: Kani can reach nine hundred and ninety-eight, and never reaches nine hundred and ninety-nine. {s4} One warning. A narrower cloud means a weaker claim. You've proved the function only for the values that are left.",
    why: 'assume as a filter, and the price of filtering.',
    svg: () => {
      const y = 76, ys = 290, A = [...Array(16).keys()], B = [996, 997, 998, 999];
      const xa = i => 60 + i * 34, xb = i => 640 + i * 60;
      const mf = 640;
      return hd('Narrowing the cloud: assume') + rs(40, y, AW, { s: 14, gut: 'hhhhhh' }) + rs(mf, 230 - 123, MYF, { s: 14, gut: 'eeeee', title: 'the code under test' }) +
        cells(60, ys, A, { w: 34, h: 28, fo: 0.3 }) + t(608, ys + 20, '…', { a: 'middle', s: 18, c: 'sp' }) + cells(640, ys, B, { w: 60, h: 28, fo: 0.3 }) +
        frag(1, hlb(40, y, AW, 3, 'a') + A.filter(v => v % 2).map(v => rect(xa(v) - 1, ys - 1, 34, 30, BG, 0.85)).join('') +
          [997, 999].map(v => rect(xb(v - 996) - 1, ys - 1, 60, 30, BG, 0.85)).join('') +
          t(60, ys + 52, 'even, 0 … 998', { s: 16, c: 'a', w: 700 })) +
        frag(2, [1, 2, 3].map(i => check(mf + 250, LY(107, i) + 6, 'g', 20)).join('') +
          TT(60, 380, 380, [SUMM('0 of 13 failed'), VER(true)])) +
        frag(3, `<polygon points="${xb(2) + 28},${ys - 6} ${xb(2) + 20},${ys - 20} ${xb(2) + 36},${ys - 20}" fill="${col('rd')}"/>` + t(xb(2) + 28, ys - 26, 'reached', { a: 'middle', s: 13, c: 'rd' }) +
          `<polygon points="${xb(3) + 28},${ys - 6} ${xb(3) + 20},${ys - 20} ${xb(3) + 36},${ys - 20}" fill="none" stroke="${col('rd')}" stroke-width="1.5" opacity=".6"/>` + t(xb(3) + 28, ys - 26, 'never', { a: 'middle', s: 13, c: 'd' })) +
        frag(4, t(500, 505, 'A narrower cloud means a weaker claim: you’ve proved it only for what’s left.', { a: 'middle', s: 18, c: 'p' }));
    } });

  /* ============ S4 · Your own types ============ */
  const POINT = ['#[derive(kani::Arbitrary)]', 'struct Point {', '    x: i32,', '    y: i32,', '}', '', 'fn process_point(p: Point) -> i32 {', '    p.x + p.y', '}', '', '#[kani::proof]', 'fn verify_point() {', '    let point: Point = kani::any();', '    process_point(point);', '}'];
  add({ s: 4, ti: 'Derive it: a struct', b: '3.5',
    tech: 'Left: Point with its derive line (lilac bar), process_point (blue) and verify_point (teal), 14 px. Right: a Point box with two empty field slots, x and y. Step 1: two i32 clouds drop into the slots. Step 2: a terminal with Check 1 "attempt to add with overflow" FAILURE, "1 of 1 failed"; red stamp. Step 3: one large value in each cloud turns red, with a caption "for example x = 2147483647, y = 1".',
    mo: ['Derive Arbitrary for a struct.', 'Any x, any y.', 'Adding them can overflow.', 'Including the values you didn’t think of.'],
    vo: "For your own types, the easiest way in is to derive it. Put derive kani Arbitrary on a struct, and kani::any() works for it. {s1} A Point gets any x and any y, each a full i32 cloud. {s2} This function adds the two fields, and Kani finds that the addition can overflow. {s3} For example, the largest i32 plus one. Deriving Arbitrary gives you every Point, including the ones you didn't think of.",
    why: 'Derive gives every value of a user struct.',
    svg: () => {
      const y = 76, bx = 470, by = 120;
      return hd('Your own types: derive') + rs(40, y, POINT, { s: 14, gut: 'seeee eee hhhhh' }) +
        box(bx, by, 440, 140, 'ex', { fo: 0.05 }) + t(bx + 16, by + 26, 'Point', { s: 16, m: 1, c: 'ex', w: 700 }) +
        rect(bx + 30, by + 44, 170, 80, 'k', 0.3, { rx: 8, sw: 1.2, sc: 'd' }) + rect(bx + 240, by + 44, 170, 80, 'k', 0.3, { rx: 8, sw: 1.2, sc: 'd' }) +
        t(bx + 115, by + 142 - 4 + 18, 'x: i32', { a: 'middle', s: 14, m: 1, c: 'd' }) + t(bx + 325, by + 142 - 4 + 18, 'y: i32', { a: 'middle', s: 14, m: 1, c: 'd' }) +
        frag(1, dots(bx + 115, by + 84, 72, 30, 40, 'sp', 5) + dots(bx + 325, by + 84, 72, 30, 40, 'sp', 9)) +
        frag(2, TT(470, 300, 490, [CHK(1, 'process_point.assertion.1'), STA('FAILURE'), DSC('attempt to add with overflow'), SUMM('1 of 1 failed'), VER(false)]) +
          stamp(860, 470, 'FAILED', 'r', { s: 20 })) +
        frag(3, `<circle cx="${bx + 170}" cy="${by + 70}" r="7" fill="${col('r')}"/><circle cx="${bx + 260}" cy="${by + 100}" r="7" fill="${col('r')}"/>` +
          t(470, 470, 'for example', { s: 15, c: 'd' }) + t(470, 494, 'x = 2147483647, y = 1', { s: 15, m: 1, c: 'r' }) +
          t(40, 440, 'Every Point, including', { s: 18, c: 'sp', w: 700 }) + t(40, 466, 'the ones you didn’t think of.', { s: 18, c: 'sp', w: 700 }));
    } });

  const STATUS = ['#[derive(kani::Arbitrary)]', 'enum Status {', '    Ready,', '    Processing(u32),', '    Error { code: (char, i32) },', '}'];
  const MSTAT = ['#[kani::proof]', 'fn verify_status() {', '    let status: Status = kani::any();', '    match status {', '        Status::Ready => kani::cover!(true, "Ready"),', '        Status::Processing(id) => kani::cover!(id == u32::MAX, "Processing(u32::MAX)"),', "        Status::Error { code } => kani::cover!(code.0 == '\\u{10FFFF}' && code.1 == -1, \"Error\"),", '    }', '}'];
  add({ s: 4, ti: 'Derive it: an enum', b: '3.5',
    tech: 'Top-left: Status with its derive line (15 px). Top-right: a lilac cloud splitting three ways into three doors: Ready (one dot), Processing(u32) (a bar), Error { code } (a char cloud and an i32 cloud). Step 1: the doors and their payloads. Step 2: the harness below (14 px), a match with one kani::cover! per arm; three rose triangles on the doors and "3 of 3 cover properties satisfied". Step 3: the rule at the bottom, and a Bag { items: Vec<u8> } that fails to derive (real E0277 text).',
    mo: ['Derive Arbitrary for an enum.', 'Every variant, every payload.', 'All three arms are reached, extremes included.', 'Derive needs every field to implement Arbitrary.'],
    vo: "Enums work the same way. Here's a Status with three variants: Ready, Processing with a u32, and Error with a pair of a char and an i32. {s1} A derived any can be any variant, with any payload. {s2} This harness matches on it and puts a cover in each arm, at the extremes: Processing with the largest u32, Error with the highest char and minus one. Kani reaches all three. {s3} There's one rule. Derive works when every field already implements Arbitrary. A struct with a Vec field doesn't derive: the Vec has no any of its own.",
    why: 'Derive on enums, and the rule that limits derive.',
    svg: () => {
      const y = 76, my = 278;
      const door = (dy, l, inner) => box(660, dy, 290, 40, 'ex', { fo: 0.05, rx: 6 }) + t(672, dy + 25, l, { s: 14, m: 1, c: 'ex' }) + inner;
      const tri = dy => `<polygon points="645,${dy + 20} 633,${dy + 12} 633,${dy + 28}" fill="${col('rd')}"/>`;
      return hd('Your own types: derive') + rs(40, y, STATUS, { s: 15, gut: 'seeeee' }) +
        frag(1, dots(450, 180, 36, 40, 34, 'sp', 21) + arr(492, 170, 640, 132, 'sp', { sw: 1.8 }) + arr(492, 180, 640, 178, 'sp', { sw: 1.8 }) + arr(492, 190, 640, 224, 'sp', { sw: 1.8 }) +
          door(112, 'Ready', `<circle cx="900" cy="132" r="6" fill="${col('sp')}"/>`) +
          door(158, 'Processing(u32)', vbar(830, 171, 100, 'sp', null, null, { h: 14 })) +
          door(204, 'Error { code }', dots(845, 224, 16, 11, 12, 'sp', 3, 2) + dots(905, 224, 16, 11, 12, 'sp', 8, 2))) +
        frag(2, rs(40, my, MSTAT, { s: 14, gut: 'hhhhhhhhh' }) + tri(112) + tri(158) + tri(204) +
          [4, 5, 6].map(i => hlb(40, my, MSTAT, i, 'rd')).join('') +
          t(660, 266, '** 3 of 3 cover properties satisfied', { s: 13, m: 1, c: 'rd' })) +
        frag(3, t(40, 508, 'Derive works when every field already implements Arbitrary.', { s: 18, w: 600 }) +
          t(40, 536, 'struct Bag { items: Vec<u8> }', { s: 14, m: 1, c: 'p' }) +
          t(310, 536, 'error[E0277]: the trait bound `std::vec::Vec<u8>: kani::Arbitrary` is not satisfied', { s: 13, m: 1, c: 'r' }));
    } });

  const EVEN = ['struct Even(u32);', '', 'impl kani::Arbitrary for Even {', '    fn any() -> Self {', '        let val: u32 = kani::any();', '        kani::assume(val % 2 == 0);', '        Even(val)', '    }', '}', '', '#[kani::proof]', 'fn even_halves_exactly() {', '    let e: Even = kani::any();', '    assert!((e.0 / 2) * 2 == e.0);', '}'];
  add({ s: 4, ti: 'Write it yourself', b: '3.5',
    tech: 'Left: struct Even, its hand-written impl kani::Arbitrary (lilac bars) and a harness (teal), 14 px. Step 1: three notes beside the body lines: make any value / throw away the ones you don’t want (gold, the assume line glows) / wrap what’s left. Step 2: a u32 strip becomes a comb (odd ticks fade); a line on NonZeroU8 built the same way. Step 3: a terminal "0 of 6 failed", SUCCESSFUL, green stamp. Step 4: a grey footnote on the Invariant trait.',
    mo: ['A hand-written Arbitrary.', 'Any value, assume, wrap.', 'The u32 cloud becomes a comb.', 'The harness verifies.', 'Another way: the Invariant trait.'],
    vo: "When you want only some values of your type, write the impl yourself. Here's Even, a u32 that should always be even. {s1} The any method makes any u32, assumes it's even, and wraps what's left. {s2} So the cloud of u32s becomes a comb. Kani builds its own non-zero u8 the same way: take any byte, assume it isn't zero, wrap it. {s3} With that, a harness can take any Even and check that halving and doubling gives it back. It verifies. {s4} There's also another way to say which values of a type are valid: the Invariant trait, with one method, is safe.",
    why: 'Manual Arbitrary: constraints that travel with the type.',
    svg: () => {
      const y = 76, X0 = 450;
      const comb = (yy, odd) => Array.from({ length: 40 }, (_, i) => line(X0 + i * 12, yy, X0 + i * 12, yy + 22, 'sp', { sw: 3, op: odd && i % 2 ? 0.12 : 0.85 })).join('');
      return hd('Your own types: write it yourself') + rs(40, y, EVEN, { s: 14, gut: 'e sssssss hhhhh' }) +
        frag(1, hlb(40, y, EVEN, 5, 'a') + cap(410, BL(y, 4) , '← make any value', { c: 'sp', s: 15 }) + cap(410, BL(y, 5), '← throw away the ones you don’t want', { c: 'a', s: 15 }) +
          cap(410, BL(y, 6), '← wrap what’s left', { c: 'sp', s: 15 })) +
        frag(2, t(X0, 268, 'u32', { s: 14, m: 1, c: 'd' }) + comb(276, false) + arr(690, 306, 690, 324, 'd') + t(X0, 340, 'Even', { s: 14, m: 1, c: 'd' }) + comb(348, true) +
          t(X0, 398, 'Kani builds NonZeroU8 the same way:', { s: 15, c: 'p' }) + t(X0, 420, 'any u8, assume it isn’t 0, wrap it.', { s: 15, c: 'p' })) +
        frag(3, TT(40, 430, 380, [SUMM('0 of 6 failed'), VER(true)]) + stamp(560, 468, 'SUCCESSFUL', 'g', { s: 18 })) +
        frag(4, cap(40, 540, 'Another way to say which values are valid: the kani::Invariant trait, one method: is_safe(&self) -> bool.', { s: 15 }));
    } });

  /* ============ S5 · Marking a harness ============ */
  const TAGS = [['#[kani::proof]', 'pf'], ['#[kani::should_panic]', 'pf'], ['#[kani::unwind(<number>)]', 'pf'], ['#[kani::solver(<solver>)]', 'pf'], ['#[kani::stub(<original>, <replacement>)]', 'tr'], ['contract attributes: requires, ensures, …', 'tr']];
  add({ s: 5, ti: 'Written on top of a harness', b: '3.6',
    tech: 'Left: a teal harness card (18 px) with an empty dashed slot above "fn my_harness() {". Step 1: #[kani::proof] drops into the slot: "this function is a harness". Step 2: the attribute list fans out on the right as six teal tags, one per line. Step 3: the last two (stub, contract attributes) turn orange with padlocks: experimental, each needs a -Z flag. Step 4: a line under the card: a harness is the smallest unit Kani verifies.',
    mo: ['A harness card with an empty slot.', '#[kani::proof] marks it.', 'The other attributes.', 'Two are experimental.', 'The smallest unit Kani verifies.'],
    vo: "Now the second half of a harness: what's written on top of it. Everything Kani needs to know about a harness, apart from its body, goes up there as an attribute. {s1} The first one you've already met. #[kani::proof] turns a function into a proof harness: like a test, especially a property-based test, and allowed to use Kani's API, like kani::any(). {s2} Then there are attributes that change how it's checked: should panic, unwind, solver, stub, and the contract attributes. {s3} The last two belong to Kani's experimental features. They need a dash Z flag to switch them on. {s4} And a harness is the smallest unit Kani verifies. Each one gets its own verdict.",
    why: 'The attribute list as a map for the next sections.',
    svg: () => {
      const cy = 214, C = ['', 'fn my_harness() {', '    assert!(1 + 1 == 2);', '}'];
      return hd('Written on top of a harness') + rs(40, cy, C, { s: 18, gut: 'hhhh', w: 340 }) +
        rect(52, cy + 9, 316, 27, 'pf', 0.04, { rx: 5, sw: 1.5, dash: 1 }) +
        frag(1, rect(53, cy + 10, 314, 25, CARD, 1) + `<text x="${56 + 4}" y="${BL(cy, 0, 18)}" font-size="18" class="mono" xml:space="preserve">${hl('#[kani::proof]')}</text>` +
          cap(40, cy + 168, 'this function is a harness', { c: 'pf' })) +
        frag(2, TAGS.map(([l, c], i) => pill(440, 112 + i * 50, l, 'pf', { s: 15, m: true, fo: 0.12 }) + line(384, cy + 22, 436, 127 + i * 50, 'k', { sw: 1.2 })).join('')) +
        frag(3, TAGS.slice(4).map(([l], i) => pill(440, 312 + i * 50, l, 'tr', { s: 15, m: true, fo: 0.16 }) + trust(440 + pill.width(l, 15, true) + 18, 324 + i * 50)).join('') +
          cap(440, 434, 'experimental: each needs a -Z flag', { c: 'tr' })) +
        frag(4, t(40, 500, 'A harness is the smallest unit Kani verifies: one harness, one verdict.', { s: 19 }));
    } });

  const MYH = ['#[kani::proof]', 'fn my_harness() {', '    assert!(1 + 1 == 2);', '}'];
  add({ s: 5, ti: 'Collect, then check', b: '3.6',
    tech: 'Top: a schematic crate strip of function chips, plain fn (grey) and #[kani::proof] fn (teal); the teal ones lift out into a queue into the CBMC machine, one verdict each. Step 2: my_harness (16 px) and a terminal: Checking harness my_harness..., 0 of 2 failed, SUCCESSFUL, Complete - 1 successfully verified harnesses. Steps 3 and 4: two red rule cards: a harness with a parameter, and #[kani::unwind(4)] on a plain function, each with Kani’s real error.',
    mo: ['A crate full of functions.', 'Kani collects the harnesses, one verdict each.', 'One harness, checked.', 'Rule: no parameters.', 'Rule: other attributes need #[kani::proof].'],
    vo: "Run kani on a file, or cargo kani on a crate, and it collects every function with the proof attribute. {s1} Each harness is checked on its own, and each one gets its own verdict. {s2} Here's the smallest possible one, asserting one plus one is two. Kani prints checking harness my harness, verification successful, and a final count: one harness verified. {s3} Two rules come with the attribute. A harness can't take parameters. Its inputs come from kani::any() inside the body, never from a caller. {s4} And the other Kani attributes only go on a harness. Put unwind on a plain function, and Kani refuses to compile it.",
    why: 'What #[kani::proof] does, and its two rules.',
    svg: () => {
      const ch = [['fn', 'd'], ['#[kani::proof] fn', 'pf'], ['fn', 'd'], ['fn', 'd'], ['#[kani::proof] fn', 'pf'], ['fn', 'd']];
      let x = 40, S = '', Q = '';
      ch.forEach(([l, c], i) => { const w = pill.width(l, 13, true); S += pill(x, 80, l, c, { s: 13, m: true, fo: c === 'd' ? 0.06 : 0.14, op: c === 'd' ? 1 : 1 }); if (c === 'pf') Q += arr(x + w / 2, 114, 558 + (Q ? 80 : 0), 146, 'pf', { sw: 1.5 }); x += w + 8; });
      return hd('Collect, then check') + S +
        frag(1, Q + pill(520, 146, 'harness', 'pf', { s: 13, fo: 0.14 }) + pill(600, 146, 'harness', 'pf', { s: 13, fo: 0.14 }) + arr(700, 161, 728, 161, 'd') +
          cbmc(734, 136, { w: 100, h: 50, ls: 18 }) + arr(840, 161, 862, 161, 'd') + check(878, 168, 'g', 20) + check(900, 168, 'g', 20) + cap(734, 206, 'one harness, one verdict', { s: 14 })) +
        frag(2, rs(40, 222, MYH, { s: 15, gut: 'hhhh' }) +
          TT(320, 222, 640, [CMD('kani 12_my_harness.rs'), [['Checking harness my_harness...', 'p']], DIM('…'), SUMM('0 of 2 failed'), VER(true), [['Complete - 1 successfully verified harnesses, 0 failures, 1 total.', 'p']]])) +
        frag(3, errCard(40, 400, 920, '#[kani::proof] fn harness_with_input(x: u8) { … }', 'error: functions used as harnesses cannot have any arguments')) +
        frag(4, errCard(40, 474, 920, '#[kani::unwind(4)] fn not_a_harness() { … }', 'error: the `unwind` attribute also requires the `#[kani::proof]` attribute'));
    } });

  /* ============ S6 · Expecting a panic ============ */
  add({ s: 6, ti: 'Expecting a panic', b: '3.7',
    tech: 'Left: Device (blue, 14 px): new and init, whose first line asserts !self.is_init. Step 1: that assert line glows red; note "a second init must panic". Step 2: on the right, the cannot_init_device_twice harness (teal, 15 px); its #[kani::should_panic] line is boxed with an inverted, dashed stamp outline. Step 3: a caption: negative verification, like #[should_panic] on a unit test.',
    mo: ['A device that initialises once.', 'A second init should panic.', '#[kani::should_panic].', 'Negative verification.'],
    vo: "Sometimes the right behaviour is a panic. Here's a device with an init method. {s1} The first thing init does is assert that the device isn't initialised yet. So calling init twice should panic, and that's what we want to check. {s2} The harness creates a device and calls init twice. On top of it, next to the proof attribute, goes #[kani::should_panic]. It says: this harness is expected to panic. {s3} This is negative verification, the same idea as should panic on an ordinary unit test.",
    why: 'Introduces should_panic on a concrete case.',
    svg: () => {
      const y = 76, hx = 560, hy = 150;
      return hd('Expecting a panic') + rs(40, y, DEVICE, { s: 14, gut: 'eee eeeee eeeee' }) +
        frag(1, hlb(40, y, DEVICE, 10, 'r') + cap(330, BL(y, 10), '← a second init must panic', { c: 'r' })) +
        frag(2, rs(hx, hy, HDEV, { s: 15, gut: 'hhhhhhh' }) + rect(hx + 8, hy + 9 + 22.5 - 1, 212, 24, 'pf', 0, { rx: 4, sw: 2.5, dash: 1 }) +
          t(hx, hy - 12, 'expected to panic', { s: 14, c: 'pf' })) +
        frag(3, t(hx, 400, 'Negative verification:', { s: 19, w: 700 }) + t(hx, 428, 'like #[should_panic] on a unit test.', { s: 18, c: 'p' }));
    } });

  add({ s: 6, ti: 'Pause: a check failed', b: '3.7',
    tech: 'Top: the harness (15 px) and Device::init (15 px) side by side. The question in amber on the right. Under them a terminal with the real check block: Check 1: Device::init.assertion.1, Status: FAILURE, "assertion failed: !self.is_init", "1 of 13 failed", and a VERIFICATION:- line with a dashed blank box. ' + PAUSE + ' Step 2: the box fills: SUCCESSFUL (encountered one or more panics as expected), green; a green stamp; a line on what should_panic changes.',
    mo: ['A check failed.', 'Pause: 4 s. What’s the verdict?', 'SUCCESSFUL: the panic was expected.'],
    vo: "Here's what Kani reports for that harness. Check one, in Device init, failed: the assertion that the device isn't initialised. One of thirteen checks failed. So, with should panic on the harness, what's the verdict? {s1} <gap 4> {s2} Successful: encountered one or more panics, as expected. The check still fails, exactly as before. should panic only changes how the whole harness is judged.",
    why: 'Pause beat 2: should_panic flips the verdict, not the checks.',
    svg: () => {
      const y = 80, ty = 290;
      return hd('A check failed') + rs(40, y, HDEV, { s: 15, gut: 'hhhhhhh' }) + rs(390, y, INIT, { s: 15, gut: 'eeee', title: 'impl Device' }) +
        t(720, 150, 'A check failed.', { s: 22, c: 'a', w: 700 }) + t(720, 182, 'What’s the verdict?', { s: 22, c: 'a', w: 700 }) +
        TT(40, ty, 920, [CHK(1, 'Device::init.assertion.1'), STA('FAILURE'), DSC('assertion failed: !self.is_init'), DIM('…'), SUMM('1 of 13 failed'), [['VERIFICATION:- ', 'p']]], { s: 14 }) +
        fragOut(2, rect(176, ty + 30 + 5 * 14 * 1.45 + 1, 590, 20, 'a', 0.04, { rx: 3, sw: 1.5, dash: 1 })) +
        ringAt(1) +
        frag(2, t(176, n1(ty + 30 + 14 + 5 * 14 * 1.45), 'SUCCESSFUL (encountered one or more panics as expected)', { s: 14, m: 1, c: 'g' }) +
          stamp(840, 486, 'SUCCESSFUL', 'g', { s: 20 }) +
          t(40, 490, 'The check still fails.', { s: 19, w: 700 }) + t(40, 516, 'should_panic changes only how the harness is judged.', { s: 18, c: 'p' }));
    } });

  add({ s: 6, ti: 'Three outcomes', b: '3.7',
    tech: 'A three-row table built one row at a time; each row: a condition (sans), the harness that shows it (mono), and the real VERIFICATION line. Row 1: no check fails (init called once, init_once_does_not_panic) ⇒ red FAILED (encountered no panics, but at least one was expected). Row 2: only panics fail (cannot_init_device_twice) ⇒ green SUCCESSFUL (encountered one or more panics as expected). Row 3: something that isn’t a panic fails: a null-pointer dereference, class safety_check (bad_pointer_is_not_a_panic) ⇒ red FAILED (encountered failures other than panics, which were unexpected).',
    mo: ['should_panic has three outcomes.', 'No check fails: FAILED.', 'Only panics fail: SUCCESSFUL.', 'Something else fails: FAILED.'],
    vo: "There are three ways a should panic harness can come out. {s1} If no check fails at all, it's a failure: encountered no panics, but at least one was expected. That's what happens if the harness calls init only once. {s2} If the only failures are panics, it's a success, as you just saw. {s3} And if something fails that isn't a panic, it's a failure again. Here a null pointer is dereferenced: that's undefined behaviour, reported as a safety check, not a panic. Undefined behaviour is never what you expected.",
    why: 'The full rule for should_panic verdicts.',
    svg: () => {
      const row = (f, y, cond, ex, ok, l, extra = '') => frag(f, rect(40, y, 920, 112, ok ? 'g' : 'r', 0.05, { rx: 8, sw: 1.5 }) +
        t(60, y + 32, cond, { s: 19, w: 700 }) + t(60, y + 58, ex, { s: 14, m: 1, c: 'p' }) + extra +
        t(60, y + 90, 'VERIFICATION:- ', { s: 14, m: 1, c: 'p' }) + t(186, y + 90, l, { s: 14, m: 1, c: ok ? 'g' : 'r' }) +
        (ok ? check(925, y + 70, 'g', 26) : cross(925, y + 70, 'r', 26)));
      return hd('Three outcomes') +
        row(1, 80, 'No check fails', 'init_once_does_not_panic: device.init() once, ** 0 of 13 failed', false, 'FAILED (encountered no panics, but at least one was expected)') +
        row(2, 204, 'Only panics fail', 'cannot_init_device_twice: Device::init.assertion.1 FAILURE', true, 'SUCCESSFUL (encountered one or more panics as expected)') +
        row(3, 328, 'Something that isn’t a panic fails', 'bad_pointer_is_not_a_panic.safety_check.1: "null pointer dereference occurred"', false, 'FAILED (encountered failures other than panics, which were unexpected)') +
        frag(3, t(500, 490, 'Undefined behaviour is never what you expected.', { a: 'middle', s: 19, c: 'p' }));
    } });

  const INIT2 = ['fn init(&mut self) {', '    self.power -= 1;', '    self.is_init = true;', '}'];
  add({ s: 6, ti: 'What counts as a panic', b: '3.7',
    tech: 'Top: the check name Device::init.assertion.1 split into three labelled parts (function · class · number), the middle one lit. Step 2: six chips, each a panic and its real check name, all class assertion: assert!, panic!, unwrap() on None, overflow, index out of bounds, divide by zero. Steps 3–4: the catch: the original init (assert!) and a changed init (assert gone, power -= 1, with power starting at 1; run on Kani 0.68.0), each under the same harness; both report SUCCESSFUL (encountered one or more panics as expected), with different failed checks. Caption: use it beside positive harnesses.',
    mo: ['A check’s name has three parts.', 'The class decides.', 'Every panic Rust can raise is in it.', 'The catch: as written…', '…and after a change. Both green.'],
    vo: "So what counts as a panic? Look at the check's name. {s1} It has three parts: the function, the class, and a number. The class decides. {s2} assert, panic, unwrap on None, overflow, indexing out of bounds, dividing by zero: in Kani 0.68 they all land in the assertion class, and they all count as panics. {s3} There's a catch. should panic can't tell you which panic it saw. Here's init as written, and the harness passes. {s4} Now someone changes init: the assert is gone, and a counter underflows instead. The harness still passes, for a different reason. So use should panic beside positive harnesses that prove what the code does, never instead of them.",
    why: 'The class rule, and why should_panic is a weak claim on its own.',
    svg: () => {
      const ny = 112;
      const part = (x, s, l, c, lit) => t(x, ny, s, { s: 24, m: 1, c: lit ? c : 'p', w: 700 }) + t(x + s.length * 7.2, ny + 26, l, { a: 'middle', s: 13, c: lit ? c : 'd' });
      const chips = [['assert!', 'Device::init.assertion.1'], ['panic!', 'panic_macro.assertion.1'], ['unwrap() on None', '…unwrap_failed.assertion.1'], ['overflow', 'overflow_is_a_panic.assertion.1'], ['index out of bounds', 'index_is_a_panic.assertion.1'], ['divide by zero', 'div_zero_is_a_panic.assertion.1']];
      const cx = i => 40 + (i % 3) * 310, cy = i => 156 + Math.floor(i / 3) * 62;
      return hd('What counts as a panic') +
        part(220, 'Device::init', 'function', 'i', false) + t(399, ny, '.', { s: 24, m: 1, c: 'd' }) + part(419, 'assertion', 'class', 'a', false) + t(555, ny, '.', { s: 24, m: 1, c: 'd' }) + part(575, '1', 'number', 'i', false) +
        frag(1, part(419, 'assertion', 'class', 'a', true) + rect(413, ny - 26, 142, 34, 'a', 0.08, { rx: 5, sw: 1.5 })) +
        frag(2, chips.map(([a, b], i) => box(cx(i), cy(i), 300, 54, 'a', { fo: 0.05, rx: 8, sw: 1.2 }) + t(cx(i) + 12, cy(i) + 22, a, { s: 15, w: 700 }) + t(cx(i) + 12, cy(i) + 44, b, { s: 13, m: 1, c: 'p' })).join('')) +
        frag(3, rs(40, 312, INIT, { s: 14, gut: 'eeee', title: 'init, as written' }) + verdict(326, 360, 'SUCCESS', { l: 'SUCCESSFUL' }) + cap(314, 384, 'fails: !self.is_init', { s: 13, m: 1 })) +
        frag(4, rs(500, 312, INIT2, { s: 14, gut: 'eeee', title: 'after a change (power starts at 1)' }) + verdict(786, 360, 'SUCCESS', { l: 'SUCCESSFUL' }) + cap(774, 384, 'fails: subtract', { s: 13, m: 1 }) + cap(774, 402, 'with overflow', { s: 13, m: 1 }) +
          t(500, 470, 'Both green. should_panic can’t say which panic it saw.', { a: 'middle', s: 18 }) +
          t(500, 500, 'Use it beside positive harnesses, never instead of them.', { a: 'middle', s: 18, c: 'pf' }));
    } });

  /* ============ S7 · Loop bounds ============ */
  const SUMTO = ['fn sum_to(n: u32) -> u64 {', '    let mut s: u64 = 0;', '    for i in 0..n {', '        s += i as u64;', '    }', '    s', '}', '#[kani::proof]', 'fn check_sum_to() {', '    let n: u32 = kani::any();', '    sum_to(n);', '}'];
  add({ s: 7, ti: 'Unwinding a loop', b: '3.8',
    tech: 'Top-left: a loop drawn as a circular track labelled "for … { body }". Step 1: unwinding cuts it into a straight road of copies, lap 1, lap 2, lap 3, with a gold barrier after the last copy: "unwinding assertion: did we need more?". Step 2: below, sum_to with n from kani::any() (14 px) and a terminal whose "Unwinding loop … iteration" counter runs past 5 000 with no verdict (real lines, cut). Step 3: a gold line: #[kani::unwind(N)] sets the limit.',
    mo: ['A loop.', 'Unwound: one copy per lap, and a check at the end.', 'With no limit, unwinding may never stop.', '#[kani::unwind(N)] sets the limit.'],
    vo: "Next, loops. Kani can't check a loop as a loop. {s1} It unwinds it: it copies the body out, once per lap, and puts a check at the end of the copies. Did the loop need more laps than this? That check is the unwinding assertion. If it fails, the proof is incomplete, and verification fails. {s2} With no limit, Kani tries to find the number of laps itself. That doesn't always end. Here the loop runs to n, and n is any u32. Kani keeps unwinding, past five thousand laps, and never reaches a verdict. {s3} The kani unwind attribute sets the limit: unwind every loop up to this many times.",
    why: 'What unwinding is, and why it needs a limit.',
    svg: () => {
      const ry = 140;
      const lap = (x, l) => rect(x, ry - 18, 140, 36, 'ex', 0.12, { rx: 6, sw: 1.5 }) + t(x + 70, ry + 5, l, { a: 'middle', s: 14, c: 'ex' });
      return hd('Unwinding a loop') +
        `<circle cx="120" cy="${ry + 4}" r="44" fill="none" stroke="${col('ex')}" stroke-width="3"/>` + arr(152, ry - 27, 158, ry - 18, 'ex') + t(120, ry + 9, 'body', { a: 'middle', s: 14, c: 'ex' }) + cap(120, ry + 72, 'for … { body }', { a: 'middle', s: 14, m: 1 }) +
        frag(1, arr(184, ry + 2, 222, ry + 2, 'd') + lap(230, 'lap 1') + lap(380, 'lap 2') + lap(530, 'lap 3') + rect(684, ry - 28, 8, 56, 'a', 0.9, { rx: 2 }) +
          t(704, ry - 2, 'did we need more?', { s: 15, c: 'a', w: 700 }) + cap(704, ry + 20, 'unwinding assertion', { s: 14 })) +
        frag(2, rs(40, 238, SUMTO, { s: 14, gut: 'eeeeeeehhhhh' }) +
          TT(330, 238, 630, [[['Checking harness check_sum_to...', 'p']], DIM('Unwinding loop … iteration 1 file 34_unbounded_loop.rs line 3 …'), DIM('Unwinding loop … iteration 2 file 34_unbounded_loop.rs line 3 …'), DIM('…'), [['Unwinding loop … iteration 5676 file 34_unbounded_loop.rs line 3 …', 'a']], DIM('… (no verdict; stopped by hand)')])) +
        frag(3, t(330, 420, '#[kani::unwind(N)]', { s: 20, m: 1, c: 'a', w: 700 }) + t(560, 420, 'sets the limit: every loop, at most N.', { s: 18 }));
    } });

  add({ s: 7, ti: 'Pause: three elements, unwind 3', b: '3.8',
    tech: 'Top-left: my_sum (blue, 15 px); beside it the harness with #[kani::unwind(3)] (the line glows gold); right: vec![1, 2, 3] as three cells. The question in amber. ' + PAUSE + ' Step 2: a terminal with Check 202: my_sum.unwind.0 FAILURE "unwinding assertion loop 0", "1 of 202 failed (201 undetermined)", FAILED, and the grey [Kani] tip line; red stamp.',
    mo: ['Three elements, unwind 3.', 'Pause: 4 s. What does Kani say?', 'FAILED: the unwinding assertion.'],
    vo: "Here's a loop that sums a vector, and a harness that sums one, two, three and checks the answer is six. On top: unwind three. Three elements, and a limit of three. What does Kani say? {s1} <gap 4> {s2} It fails, on the unwinding assertion. The limit counts every arrival at the top of the loop, where it asks for the next element. Three elements need four of those: three that go round, and one that finds nothing left and exits. With three, Kani never gets to see the loop end. So it can't promise anything else either: the other two hundred and one checks are undetermined.",
    why: 'Pause beat 3: the unwind value is iterations plus one.',
    svg: () => {
      const y = 80, s = 15, H = HSUM(3);
      return hd('Three elements, unwind 3') + rs(40, y, MYSUM, { s, gut: 'eeeeeee' }) + rs(398, y, H, { s, gut: 'hhhhhhh' }) + hlb(398, y, H, 1, 'a', s) +
        cells(720, 120, [1, 2, 3], { w: 44, h: 34, s: 16, c: 'ex' }) + cap(720, 178, 'vec![1, 2, 3]', { s: 14, m: 1 }) +
        t(720, 224, 'Three elements, unwind 3.', { s: 19, c: 'a', w: 700 }) + t(720, 250, 'What does Kani say?', { s: 19, c: 'a', w: 700 }) +
        ringAt(1) +
        frag(2, TT(40, 290, 920, [CHK(202, 'my_sum.unwind.0'), STA('FAILURE'), DSC('unwinding assertion loop 0'), SUMM('1 of 202 failed (201 undetermined)'), VER(false), DIM('[Kani] tip: Consider increasing the unwinding value or disabling `--unwinding-assertions`.')], { s: 14 }) +
          stamp(830, 496, 'FAILED', 'r', { s: 20 }) + t(40, 506, 'Three laps, plus one more trip to the top to find the end.', { s: 17 }));
    } });

  add({ s: 7, ti: 'Unwind 4', b: '3.8',
    tech: 'The harness with unwind(3) rewritten to unwind(4) (gold flash). Below, the straight road: gate (a short gold test mark) · lap 1 · gate · lap 2 · gate · lap 3 · gate, the last one short and green: "the test that exits". Step 1: a terminal "0 of 201 failed (2 unreachable)", SUCCESSFUL; green stamp. Step 2: caption: unwind value = most loop iterations + 1; a dim line: with no attribute at all, Kani finds 4 itself here. Step 3: the callback: bounded_any::<_, 16>() beside #[kani::unwind(17)], both gold: sixteen elements, seventeen.',
    mo: ['Unwind 4.', 'Verified.', 'Iterations plus one.', 'Sixteen elements, seventeen.'],
    vo: "Raise it to four. {s1} Now the road has its last short segment, the test that exits, and verification is successful. {s2} So the unwind value is the most iterations any loop makes, plus one. Without any attribute, Kani works this one out by itself and also succeeds, because the vector has a fixed length. The attribute matters when it can't. {s3} That's why the reversing harness said sixteen elements, and unwind seventeen.",
    why: 'Closes the loop rule and ties it to the cold open.',
    svg: () => {
      const y = 80, s = 15, H = HSUM(3), w = rs.size(H, s).w, ry = 330;
      const gate = (x, c = 'a') => rect(x, ry - 22, 6, 44, c, 0.9, { rx: 2 });
      const lap = (x, l) => rect(x, ry - 16, 130, 32, 'ex', 0.12, { rx: 6, sw: 1.5 }) + t(x + 65, ry + 5, l, { a: 'middle', s: 14, c: 'ex' });
      return hd('Unwind 4') + rs(40, y, MYSUM, { s, gut: 'eeeeeee' }) + rs(398, y, H, { s, gut: 'hhhhhhh' }) + reline(398, y, 1, w, '#[kani::unwind(4)]', s) + hlb(398, y, H, 1, 'a', s) +
        gate(60) + lap(76, 'lap 1') + gate(216) + lap(232, 'lap 2') + gate(372) + lap(388, 'lap 3') + gate(528, 'g') + rect(540, ry - 6, 40, 12, 'g', 0.4, { rx: 3 }) +
        t(63, ry - 32, 'test', { a: 'middle', s: 13, c: 'a' }) + t(531, ry - 32, 'test', { a: 'middle', s: 13, c: 'g' }) + cap(590, ry + 5, 'the test that exits', { c: 'g' }) +
        frag(1, TT(720, 110, 240, [SUMM('0 of 201 failed'), VER(true)]) + stamp(840, 230, 'SUCCESSFUL', 'g', { s: 18 })) +
        frag(2, t(60, 420, 'unwind value = most loop iterations + 1', { s: 20, m: 1, c: 'a', w: 700 }) +
          cap(60, 448, 'With no attribute, Kani finds 4 itself here: the vector’s length is fixed.')) +
        frag(3, t(60, 510, 'kani::bounded_any::<_, {a|16}>()', { s: 17, m: 1, c: 'sp' }) + t(420, 510, '#[kani::unwind({a|17})]', { s: 17, m: 1, c: 'pf' }) +
          t(680, 510, 'sixteen elements, seventeen', { s: 17, c: 'a' }));
    } });

  /* ============ S8 · Choosing the solver ============ */
  const SORT = ['#[kani::proof]', '#[kani::solver(cadical)]', 'fn check() {', '    let mut a = [2, 3, 1];', '    a.sort();', '    assert_eq!(a[0], 1);', '    assert_eq!(a[1], 2);', '    assert_eq!(a[2], 3);', '}'];
  add({ s: 8, ti: 'Choosing the solver', b: '3.9',
    tech: 'Left: the sort harness (15 px). Right: the CBMC machine with a small SAT box inside. Step 1: the #[kani::solver(cadical)] line glows teal; a terminal: Solving with CaDiCaL 3.0.0, SUCCESSFUL, Verification Time 0.36 s. Step 2: the SAT box slides out into a row of cartridges: cadical (lit, default), minisat, kissat, a group z3 · bitwuzla · cvc5 ("SMT solvers, installed separately"), and a blank bin="…". Step 3: the measured times under the first three (same verdict each). Step 4: a caption.',
    mo: ['A harness and the machine.', 'Pick the solver on the harness.', 'Interchangeable solvers.', 'Same answer; different time.', 'Write it down if it matters.'],
    vo: "Inside CBMC there's a SAT solver, and you can swap it. {s1} The kani solver attribute picks one for a harness. Here, CaDiCaL, which is the default in Kani 0.68. This harness sorts three numbers and checks the result. {s2} The choices are minisat, cadical, kissat, three SMT solvers, z3, bitwuzla and cvc5, which you have to install yourself, and a custom SAT solver binary. {s3} Same question, different engine. The answer doesn't change. The time it takes can: here about a third of a second for CaDiCaL and MiniSat, half a second for kissat. {s4} The default can change between versions. So if a harness is only fast with one solver, write that solver down, even if it's today's default.",
    why: 'The solver as a replaceable part.',
    svg: () => {
      const y = 84, s = 15;
      const cart = [['cadical', 'g', 'default'], ['minisat', 's'], ['kissat', 's']];
      let x = 40, S = '';
      cart.forEach(([l, c, note], i) => { S += box(x, 372, 140, 52, c === 'g' ? 'pf' : 's', { fo: c === 'g' ? 0.18 : 0.06, rx: 6, l, ls: 16, lm: true }) + (note ? cap(x + 70, 442, note, { a: 'middle', s: 13, c: 'pf' }) : ''); x += 156; });
      S += box(508, 372, 290, 52, 's', { fo: 0.04, rx: 6, dash: 1, l: 'z3 · bitwuzla · cvc5', ls: 16, lm: true }) + cap(653, 442, 'SMT solvers, installed separately', { a: 'middle', s: 13 }) +
        box(814, 372, 146, 52, 's', { fo: 0.02, rx: 6, dash: 1, l: 'bin="…"', ls: 16, lm: true }) + cap(887, 442, 'your own SAT binary', { a: 'middle', s: 13 });
      return hd('Choosing the solver') + rs(40, y, SORT, { s, gut: 'hhhhhhhhh' }) +
        cbmc(380, 110, { w: 200, h: 120, ls: 22 }) + fragOut(2, rect(486, 186, 80, 34, 's', 0.3, { rx: 6, sw: 1.5 }) + t(526, 209, 'SAT', { a: 'middle', s: 16, c: 's', w: 800 })) +
        frag(1, hlb(40, y, SORT, 1, 'pf', s) + TT(610, 120, 350, [[['Solving with CaDiCaL 3.0.0', 'p']], VER(true), DIM('Verification Time: 0.3642087s')])) +
        frag(2, arr(480, 236, 480, 360, 's', { dash: 1 }) + S) +
        frag(3, cap(110, 470, '0.36 s', { a: 'middle', s: 14, m: 1, c: 'p' }) + cap(266, 470, '0.37 s', { a: 'middle', s: 14, m: 1, c: 'p' }) + cap(422, 470, '0.54 s', { a: 'middle', s: 14, m: 1, c: 'p' }) +
          cap(40, 494, 'all three: VERIFICATION:- SUCCESSFUL', { s: 13, m: 1, c: 'g' })) +
        frag(4, t(500, 538, 'If a harness is only fast with one solver, write that solver down, even if it’s the default.', { a: 'middle', s: 17 }));
    } });

  /* ============ S9 · Stubs and contracts ============ */
  const STUB = ['fn read_sensor() -> u8 {', '    42 // stands for real hardware I/O', '}', '', 'fn mock_sensor() -> u8 {', '    kani::any()', '}', '', 'fn scaled() -> u16 {', '    read_sensor() as u16 * 4', '}', '', '#[kani::proof]', '#[kani::stub(read_sensor, mock_sensor)]', 'fn check_scaled() {', '    assert!(scaled() <= 1020);', '}'];
  add({ s: 9, ti: 'Stubs', b: '3.10',
    tech: 'Left: the stub file (14 px): read_sensor (blue, returns 42), mock_sensor (lilac: kani::any()), scaled (blue), and the harness. Right: a diagram: scaled → read_sensor box emitting a fixed 42. Step 1: the #[kani::stub(read_sensor, mock_sensor)] line glows orange with a padlock. Step 2: the read_sensor box is swapped for mock_sensor, which emits a lilac cloud 0 … 255. Step 3: two terminals: without the flag, the real error about the unstable stubbing feature; with -Z stubbing (padlock on the flag), SUCCESSFUL.',
    mo: ['scaled calls read_sensor.', 'A stub attribute on the harness.', 'Kani swaps in mock_sensor.', 'Experimental: -Z stubbing.'],
    vo: "The attribute list ends with two experimental groups. First, stubs. Here, scaled calls read sensor, which stands for real hardware. {s1} The kani stub attribute on the harness names a function and its replacement. {s2} While Kani checks this harness, every call to read sensor goes to mock sensor instead, which returns any byte. So the proof covers every reading the hardware could give, not just forty-two. That's handy for code Kani can't or shouldn't look into. {s3} Stubbing is experimental. Without the flag, Kani refuses. With dash Z stubbing, the harness verifies.",
    why: 'One runnable stub, so the attribute has a picture.',
    svg: () => {
      const y = 76, dx = 520;
      return hd('Stubs') + rs(40, y, STUB, { s: 14, gut: 'eee ses eee hhhh' }) +
        box(dx, 110, 120, 46, 'ex', { fo: 0.08, l: 'scaled', ls: 15, lm: true }) + arr(646, 133, 700, 133, 'd') +
        fragOut(2, box(706, 110, 150, 46, 'ex', { fo: 0.08, l: 'read_sensor', ls: 15, lm: true }) + arr(781, 160, 781, 186, 'ex') + t(781, 210, '42', { a: 'middle', s: 18, m: 1, c: 'ex', w: 700 })) +
        frag(1, hlb(40, y, STUB, 13, 'tr') + trust(410, BL(y, 13) - 5)) +
        frag(2, box(706, 110, 150, 46, 'sp', { fo: 0.1, l: 'mock_sensor', ls: 15, lm: true }) + arr(781, 160, 781, 186, 'sp') + dots(781, 214, 60, 18, 40, 'sp', 13, 2) +
          cap(781, 254, 'any u8: 0 … 255', { a: 'middle', s: 14, m: 1, c: 'sp' })) +
        frag(3, TT(440, 290, 520, [CMD('kani 20_stub.rs'), ERR('Using the stub attribute requires'), [['  activating the unstable `stubbing` feature', 'p']]]) +
          TT(440, 400, 520, [CMD('kani 20_stub.rs -Z stubbing'), [['Checking harness check_scaled...', 'p']], VER(true)]) + trust(694, 437));
    } });

  add({ s: 9, ti: 'Contract attributes', b: '3.10',
    tech: 'One orange-padlocked card, four groups built in turn, each with its job in words and its attribute names as tags (teal for harness-side, lilac for the contract itself), and its -Z flag in an orange chip on the right: checking a function against its contract (proof_for_contract); using a checked contract in place of the function (stub_verified; also -Z stubbing); writing the contract (requires, ensures, modifies, recursion); loop contracts (loop_invariant, loop_modifies, loop_decreases). No code.',
    mo: ['Contract attributes.', 'Check a function against its contract.', 'Use a checked contract instead of the function.', 'Write the contract.', 'Contracts for loops.'],
    vo: "Second, the contract attributes. They let you state what a function or a loop promises, and check that promise once. {s1} proof for contract marks a harness that checks a function against its contract. {s2} stub verified uses a contract that's already been checked in place of the function itself. {s3} requires, ensures, modifies and recursion write the contract on the function. {s4} And loop invariant, loop modifies and loop decreases do the same for loops. All of them are experimental, each with its own dash Z flag.",
    why: 'Names the rest of the attribute list without teaching it.',
    svg: () => {
      const row = (f, y, job, tags, flag) => {
        let x = 300, S = '';
        tags.forEach(([l, c]) => { S += pill(x, y - 20, l, c, { s: 14, m: true, fo: 0.14, h: 28 }); x += pill.width(l, 14, true) + 8; });
        return frag(f, t(70, y - 1, job, { s: 16, w: 600 }) + S + pill(944 - pill.width(flag, 13, true), y - 18, flag, 'tr', { s: 13, m: true, fo: 0.14, h: 24 }));
      };
      return hd('Contract attributes') + box(40, 82, 920, 440, 'tr', { fo: 0.03, rx: 12, sw: 1.5 }) + trust(66, 108) + t(84, 114, 'experimental', { s: 14, c: 'tr', w: 700 }) +
        row(1, 168, 'check a function\nagainst its contract', [['proof_for_contract', 'pf']], '-Z function-contracts') +
        row(2, 268, 'use a checked contract\nin place of the function', [['stub_verified', 'pf']], '-Z function-contracts -Z stubbing') +
        row(3, 368, 'write the contract', [['requires', 'sp'], ['ensures', 'sp'], ['modifies', 'sp'], ['recursion', 'sp']], '-Z function-contracts') +
        row(4, 468, 'contracts for loops', [['loop_invariant', 'sp'], ['loop_modifies', 'sp'], ['loop_decreases', 'sp']], '-Z loop-contracts');
    } });

  /* ============ S10 · Bounded values ============ */
  add({ s: 10, ti: 'Every vector up to a bound', b: '3.11',
    tech: 'Top: the Vec<u8> row of cells from F7, running off the right edge with "…". Step 1: a gold cap drops at length 16; cells past it fade. Step 2: the call kani::bounded_any::<_, 16>() in lilac with the 16 gold, and a triangle of lilac strips of lengths 0 … 16: every length, every element any value. Step 3: chips: Vec<T>, String, Option<Vec<u8>> (all run, SUCCESSFUL), and the trait name BoundedArbitrary. Step 4: a gold line: true up to the bound, and nothing past it.',
    mo: ['There is no every-vector.', 'But there is every vector up to 16.', 'Every length, every element.', 'Several types have it.', 'True up to the bound.'],
    vo: "Back to vectors. There's no every vector. {s1} But there is every vector up to a length you choose. {s2} kani bounded any, with a bound of sixteen, gives every length from zero to sixteen, and every element any value. In Kani 0.68 it needs no extra flag. {s3} It works for more than Vec: a String, or an Option of a Vec, anything that implements the BoundedArbitrary trait. {s4} A proof with a bounded input is true up to the bound. It says nothing past it.",
    why: 'bounded_any: the fix for unbounded types, with its limit stated.',
    svg: () => {
      const X = 60, w = 26;
      const tri = Array.from({ length: 17 }, (_, n) => n ? cells(500, 246 + n * 13, Array(n).fill(''), { w: 15, h: 10, fo: 0.4 }) : '').join('');
      return hd('Every vector up to a bound') +
        cells(X, 120, Array(34).fill(''), { w, h: 24, fo: 0.3 }) + t(975, 138, '…', { a: 'end', s: 18, c: 'sp' }) + cap(X, 172, 'Vec<u8>: any length', { s: 14 }) +
        frag(1, rect(X + 16 * w - 2, 120, 1000 - X - 16 * w + 2, 26, BG, 0.8) + rect(X + 16 * w - 2, 108, 7, 48, 'a', 0.95, { rx: 2 }) + t(X + 16 * w + 14, 172, 'cap: 16', { s: 15, c: 'a', w: 700 })) +
        frag(2, t(X, 232, 'kani::bounded_any::<_, {a|16}>()', { s: 20, m: 1, c: 'sp' }) + tri + cap(500, 240, 'lengths 0 … 16', { s: 14, c: 'sp' }) +
          cap(X, 270, 'every length from 0 to 16,', { s: 16, c: 'p' }) + cap(X, 294, 'every element any value', { s: 16, c: 'p' }) + cap(X, 330, 'no -Z flag needed in Kani 0.68', { s: 14 })) +
        frag(3, ['Vec<T>', 'String', 'Option<Vec<u8>>'].map((l, i) => pill(X + [0, 100, 196][i], 380, l, 'sp', { s: 14, m: true, fo: 0.12 })).join('') +
          t(X, 444, 'anything that implements {sp|kani::BoundedArbitrary}', { s: 16 })) +
        frag(4, t(500, 520, 'True up to the bound. Nothing past it.', { a: 'middle', s: 22, c: 'a', w: 700 }));
    } });

  add({ s: 10, ti: 'Both pass', b: '3.11',
    tech: 'Left: reverse_vector (correct, top) and bad_reverse_vector (bottom), 14 px, blue. A dim line: same harness, bounded_any::<_, 16>(), unwind(17). Step 1: green stamp beside the correct one, "0 of 605 failed", about 7 s. Step 2: green stamp beside the broken one too, "0 of 605 failed", about 9.5 s. Step 3: a line between them: the proof is exactly as strong as its bound.',
    mo: ['A correct reverse and a broken one.', 'The correct one passes.', 'So does the broken one.', 'As strong as its bound.'],
    vo: "Here's what a bound costs. On top, a correct reverse. Underneath, the broken one from the start of this video. Both get the same harness: any vector up to length sixteen, reversed twice. {s1} The correct one verifies. {s2} So does the broken one. Same checks, same counts, both green. {s3} This isn't Kani making a mistake. The proof is exactly as strong as its bound, and the bug only shows up past it.",
    why: 'Incompleteness, stated plainly.',
    svg: () => {
      const y1 = 92, y2 = 276;
      return hd('Both pass') + cap(40, 76, 'same harness: bounded_any::<_, 16>(), unwind(17)', { s: 14, m: 1 }) +
        rs(40, y1, GOOD, { s: 14, gut: 'eeeeeee', title: '' }) + rs(40, y2, BAD, { s: 14, gut: 'eeeeeeeeeee' }) + hlb(40, y2, BAD, 3, 'r') + hlb(40, y2, BAD, 6, 'r') +
        t(800, 234, 'correct', { a: 'middle', s: 15, c: 'd' }) + t(800, 454, 'broken past 16', { a: 'middle', s: 15, c: 'r' }) +
        frag(1, stamp(800, 160, 'SUCCESSFUL', 'g', { s: 20 }) + t(800, 206, '** 0 of 605 failed · ~7 s', { a: 'middle', s: 13, m: 1, c: 'p' })) +
        frag(2, stamp(800, 380, 'SUCCESSFUL', 'g', { s: 20 }) + t(800, 426, '** 0 of 605 failed · ~9.5 s', { a: 'middle', s: 13, m: 1, c: 'p' })) +
        frag(3, t(800, 300, 'As strong as its bound.', { a: 'middle', s: 20, c: 'a', w: 700 }));
    } });

  add({ s: 10, ti: 'Where the bug lives', b: '3.11',
    tech: 'A length axis 0 … 20. Step 1: 0 … 16 shaded gold, "checked"; 17 and up shaded red, "the bug lives here". Step 2: the gold cap moves to 17; the counterexample drops out under the axis (17 cells, T T T F … T) with its double reversal (first cell F) and the red stamp FAILED, "1 of 605 failed". Step 3: caption: a bounded proof says nothing past its bound; try more than one. Step 4: a grey cost line with the measured times.',
    mo: ['Lengths 0 … 20.', 'Checked: 0 … 16. The bug: 17 and up.', 'Bound 17: the counterexample.', 'Try more than one bound.', 'Bigger bounds cost more.'],
    vo: "Put the lengths on a line. {s1} The proof covered zero to sixteen. The bug lives at seventeen and up, just past the edge. {s2} Move the bound to seventeen, and the counterexample drops straight out: seventeen elements, the first one true, and after two reversals position zero is false. {s3} A bounded proof says nothing past its bound. It's useful, but it isn't complete, and it's worth trying more than one bound. {s4} Bigger bounds cost more time: for the broken version, about nine and a half seconds at sixteen, and twelve at seventeen.",
    why: 'Where incompleteness lives, as a picture.',
    svg: () => {
      const X = v => 60 + v * 42, ay = 150, cw = 26, cx = 160;
      return hd('Where the bug lives') + line(X(0), ay, X(20) + 20, ay, 'd', { sw: 2 }) +
        [0, 4, 8, 12, 16, 17, 20].map(v => line(X(v), ay - 6, X(v), ay + 6, 'd') + t(X(v), ay + 26, String(v), { a: 'middle', s: 13, m: 1, c: 'd' })).join('') + t(X(20) + 30, ay + 5, '…', { s: 16, c: 'd' }) +
        cap(X(0), ay + 50, 'vector length', { s: 14 }) +
        frag(1, rect(X(0), ay - 30, X(16) - X(0) + 10, 24, 'a', 0.35, { rx: 3 }) + t(X(8), ay - 40, 'checked: 0 … 16', { a: 'middle', s: 15, c: 'a', w: 700 }) +
          rect(X(17) - 10, ay - 30, X(20) - X(17) + 30, 24, 'r', 0.3, { rx: 3 }) + t(X(18.5), ay - 40, 'the bug: 17 and up', { a: 'middle', s: 15, c: 'r', w: 700 })) +
        frag(2, rect(X(16) + 10, ay - 30, 42, 24, 'a', 0.35) + rect(X(17) + 8, ay - 36, 6, 36, 'a', 0.95, { rx: 2 }) +
          t(40, 262, 'input', { s: 14, c: 'd' }) + cells(cx, 244, CE_IN, { w: cw, tc: CE_IN.map(v => v === 'T' ? 'g' : 'p') }) +
          t(40, 298, 'reversed twice', { s: 14, c: 'd' }) + cells(cx, 280, CE_OUT, { w: cw, c: 'ex', tc: CE_OUT.map(v => v === 'T' ? 'g' : 'p') }) +
          rect(cx - 4, 239, cw + 5, 70, 'r', 0, { rx: 5, sw: 2.5 }) + stamp(820, 330, 'FAILED', 'r', { s: 20 }) +
          t(160, 340, '** 1 of 605 failed (10 unreachable)', { s: 13, m: 1, c: 'p' })) +
        frag(3, t(500, 420, 'A bounded proof says nothing past its bound. Try more than one.', { a: 'middle', s: 20, w: 700 })) +
        frag(4, t(500, 470, 'broken version: bound 16 took about 9.5 s, bound 17 about 12 s. Bigger bounds cost more.', { a: 'middle', s: 15, c: 'd' }));
    } });

  const MYV = ['#[derive(kani::BoundedArbitrary)]', 'struct MyVector<T> {', '    #[bounded]', '    vector: Vec<T>,', '    capacity: usize,', '}', '', '#[kani::proof]', '#[kani::unwind(5)]', 'fn check_my_vector() {', '    let v: MyVector<u8> = kani::bounded_any::<_, 4>();', '    assert!(v.vector.len() <= 4);', '    kani::cover!(v.vector.len() == 4 && v.capacity == usize::MAX);', '}'];
  const TWO = ['#[derive(kani::BoundedArbitrary)]', 'struct TwoBags {', '    #[bounded]', '    a: Vec<u8>,', '    #[bounded]', '    b: Vec<u8>,', '}'];
  add({ s: 10, ti: 'Your own bounded types', b: '3.11',
    tech: 'Left: MyVector<T> with #[derive(kani::BoundedArbitrary)] (lilac bar) and a harness (teal), 14 px. Step 1: the #[bounded] line glows gold; on the right a diagram: the vector field under a gold cap of 4 cells, capacity: usize with an ordinary lilac cloud. Step 2: a terminal: "0 of 155 failed (2 unreachable)", "1 of 1 cover properties satisfied", SUCCESSFUL. Step 3: a second struct, TwoBags, two #[bounded] fields under one cap; caption: one bound per type, shared.',
    mo: ['Derive BoundedArbitrary.', 'Mark the fields that need a bound.', 'Verified; the extremes are reachable.', 'One bound per type, shared.'],
    vo: "Your own types can have bounded values too. Derive kani::BoundedArbitrary, written with the kani path. {s1} Then mark the fields that need a bound with the bounded attribute. Everything else is ordinary Arbitrary: here, capacity is any usize. {s2} With a bound of four, this harness verifies, and a cover shows that length four and the largest capacity are reachable together. {s3} There's one limit. The bound is per type. Mark two fields, and both share the same bound: three here, for both a and b.",
    why: 'BoundedArbitrary for user types, and its one limit.',
    svg: () => {
      const y = 76, rx = 650;
      return hd('Your own bounded types') + rs(40, y, MYV, { s: 14, gut: 'seeeee hhhhhhh' }) +
        frag(1, hlb(40, y, MYV, 2, 'a') + t(rx, 136, 'vector', { s: 14, m: 1, c: 'd' }) + cells(rx + 70, 118, ['', '', '', ''], { w: 30, h: 26, fo: 0.35 }) +
          rect(rx + 70 + 4 * 30, 108, 6, 46, 'a', 0.95, { rx: 2 }) + t(rx + 210, 136, '≤ 4', { s: 15, m: 1, c: 'a' }) +
          t(rx, 196, 'capacity', { s: 14, m: 1, c: 'd' }) + dots(rx + 160, 190, 70, 18, 34, 'sp', 17, 2.2) + cap(rx + 160, 228, 'any usize', { a: 'middle', s: 13, c: 'sp' })) +
        frag(2, TT(40, 410, 460, [SUMM('0 of 155 failed (2 unreachable)'), SUMM('1 of 1 cover properties satisfied'), VER(true)])) +
        frag(3, rs(rx, 270, TWO, { s: 14, gut: 'seeeeee' }) + rect(rx + 316, 300, 6, 120, 'a', 0.95, { rx: 2 }) +
          t(rx, 476, 'one bound per type,', { s: 16, c: 'a', w: 700 }) + t(rx, 500, 'shared by every bounded field', { s: 16, c: 'a' }) +
          cap(rx, 526, 'bounded_any::<_, 3>(): a and b both ≤ 3', { s: 13, m: 1 }));
    } });

  /* ============ S11 · kani list ============ */
  const CROWS = [['example::implementation::bar', 'example::verify::check_bar'], ['example::implementation::foo', 'example::verify::check_foo_u32, example::verify::check_foo_u64'], ['example::implementation::func', 'example::verify::check_func'], ['example::prep::parse', 'NONE'], ['Total: 4', '4']];
  add({ s: 11, ti: 'kani list: contracts', b: '3.12',
    tech: 'A terminal types "cargo kani list -Z function-contracts" (the flag with an orange padlock, since the crate uses contracts) and the header line Kani Rust Verifier 0.68.0 (cargo plugin). Step 2: the Contracts table draws row by row, re-drawn as a clean two-column table (Function | Contract Harnesses), the real rows of the crate’s output (the empty first column and the Crate column, all my_crate, left out). Step 3: the parse row’s NONE cell flashes amber; a caption.',
    mo: ['cargo kani list.', 'The contracts table.', 'One contract nothing checks.'],
    vo: "Last, a way to see what you've got. cargo kani list, or kani list on a single file, gives an overview of the harnesses and contracts in a project. This crate uses contracts, so it needs the dash Z function-contracts flag. {s1} The first table lists every function with a contract, and the harnesses that check each one. bar has one. foo has two, one for u32 and one for u64. func has one. {s2} And parse has none. Four functions have contracts, and one of them isn't checked by anything. This table is how you'd notice.",
    why: 'kani list as a coverage map of contracts.',
    svg: () => {
      const ty = 228, rh = 40, c1 = 60, c2 = 340;
      return hd('kani list') +
        TT(40, 76, 920, [CMD('cargo kani list -Z function-contracts'), [['Kani Rust Verifier 0.68.0 (cargo plugin)', 'p']]], { s: 14 }) + trust(410, 116) +
        t(40, 186, 'Contracts:', { s: 16, w: 700 }) +
        frag(1, rect(40, ty - 26, 920, 34, 's', 0.12, { rx: 4 }) + t(c1, ty - 3, 'Function', { s: 15, w: 700, c: 'p' }) + t(c2, ty - 3, 'Contract Harnesses (#[kani::proof_for_contract])', { s: 15, w: 700, c: 'p' }) +
          CROWS.map(([a, b], i) => { const yy = ty + 10 + i * rh; return line(40, yy, 960, yy, 'k', { sw: 1 }) + t(c1, yy + 26, a, { s: 14, m: 1, c: i === 4 ? 'p' : 'i', w: i === 4 ? 700 : 500 }) + t(c2, yy + 26, b, { s: 14, m: 1, c: b === 'NONE' ? 'p' : 'pf', w: i === 4 ? 700 : 500 }); }).join('')) +
        frag(2, rect(c2 - 8, ty + 10 + 3 * rh + 6, 60, 30, 'a', 0.3, { rx: 4, sw: 2 }) + t(c2 + 72, ty + 10 + 3 * rh + 26, '← a contract nothing checks', { s: 15, c: 'a', w: 700 }) +
          t(40, 490, 'Four functions have contracts. Three are checked by a harness. One isn’t.', { s: 18 }));
    } });

  add({ s: 11, ti: 'kani list: harnesses and files', b: '3.12',
    tech: 'Top: the Standard Harnesses table (re-drawn the same way): check_modify, check_new, Total 2. Step 2: two file icons drop out of a terminal: kani-list.md (--format markdown) and kani-list.json (--format json), the JSON totals shown in a lilac panel. Step 3: caption: list reads the code; it doesn’t verify anything; beside it a cargo kani run of the same crate: Complete - 6 successfully verified harnesses, 0 failures, 6 total.',
    mo: ['Every ordinary harness.', 'The same overview, as a file.', 'list reads; cargo kani verifies.'],
    vo: "The second table lists every ordinary harness, by name: check modify and check new, two in total. {s1} Add dash dash format markdown, or dash dash format json, and you get the same overview as a file you can keep, check in CI, or track over time. {s2} One thing to keep straight. list only reads the code. It doesn't verify anything. To check the six harnesses, you run cargo kani, and here all six verify.",
    why: 'The rest of kani list, and what it does not do.',
    svg: () => {
      const ty = 108, rh = 36;
      const file = (x, y, n, f) => `<path d="M${x} ${y} h56 l18 18 v62 h-74 z" fill="${col('s')}" fill-opacity=".12" stroke="${col('s')}" stroke-width="1.8"/>` +
        t(x + 37, y + 58, n.split('.')[1], { a: 'middle', s: 13, m: 1, c: 's', w: 700 }) + t(x + 37, y + 104, n, { a: 'middle', s: 14, m: 1 }) + t(x + 37, y + 124, f, { a: 'middle', s: 13, m: 1, c: 'd' });
      return hd('kani list') + t(40, 90, 'Standard Harnesses (#[kani::proof]):', { s: 16, w: 700 }) +
        [['Harness', 'h'], ['example::verify::check_modify'], ['example::verify::check_new'], ['Total: 2', 't']].map(([a, k], i) => { const yy = ty + i * rh;
          return (k === 'h' ? rect(40, yy, 520, rh, 's', 0.12, { rx: 4 }) : line(40, yy, 560, yy, 'k', { sw: 1 })) + t(60, yy + 24, a, { s: 14, m: !k || k === 't', w: k ? 700 : 500, c: k ? 'p' : 'pf' }); }).join('') +
        frag(1, TT(600, 108, 360, [CMD('cargo kani list -Z function-contracts'), [['  --format markdown', 'p']], [['Wrote list results to …/kani-list.md', 'd']]]) +
          file(620, 230, 'kani-list.md', '--format markdown') + file(790, 230, 'kani-list.json', '--format json') +
          D.panel(600, 400, 360, ['"standard-harnesses": 2,', '"contract-harnesses": 4,', '"functions-under-contract": 4'], { s: 13, title: 'kani-list.json · totals' })) +
        frag(2, t(40, 300, 'list reads the code.', { s: 20, w: 700 }) + t(40, 328, 'It doesn’t verify anything.', { s: 20, w: 700 }) +
          TT(40, 362, 550, [CMD('cargo kani -Z function-contracts'), DIM('…'), [['Complete - 6 successfully verified harnesses, 0 failures, 6 total.', 'g']]]));
    } });

  /* ============ S12 · Outro ============ */
  add({ s: 12, ti: 'Recap', b: '3.13',
    tech: 'Right: the cold open’s two stamps, small: green "bound 16", red "bound 17". Left: four recap rows, each with its colour chip: any() is every valid value (lilac); attributes say how a harness is checked (teal); a bounded proof is as strong as its bound (gold); kani list shows what you have (slate). Step 5: the amber NONE cell with the one-line tease. Step 6: an end band: Model-Checked Rust · video 3 of 5.',
    mo: ['Up to Sixteen.', 'any() is every valid value.', 'Attributes say how it’s checked.', 'As strong as its bound.', 'kani list shows what you have.', 'A promise nobody has checked yet.', 'Model-Checked Rust · video 3 of 5.'],
    vo: "So: up to sixteen. {s1} kani::any() is every valid value of a type. Arbitrary gives it for primitives and arrays, you can derive it or write it for your own types, and any where and assume narrow it. {s2} Attributes say how a harness is checked. proof marks it, should panic flips the verdict for panics, unwind sets the loop limit, and solver picks the engine. Stubs and contracts are experimental. {s3} A bounded proof is exactly as strong as its bound. bounded any gives every value up to N, and nothing past it. {s4} And kani list shows what you have: harnesses, contracts, and the contracts nothing checks. {s5} A contract with no harness is a promise nobody has checked yet. {s6} Let every input be possible, know how far your proof reaches, and let Kani show you the one that breaks your code.",
    why: 'The video in four lines, and a true tease.',
    svg: () => hd('Up to Sixteen') +
      stamp(830, 190, 'SUCCESSFUL', 'g', { s: 16 }) + t(830, 226, 'bound 16', { a: 'middle', s: 13, c: 'd' }) +
      stamp(830, 290, 'FAILED', 'r', { s: 16 }) + t(830, 326, 'bound 17', { a: 'middle', s: 13, c: 'd' }) +
      recapRow(1, 110, 'sp', 'kani::any() is every valid value', 'Arbitrary for primitives and arrays · derive or write it · any_where, assume narrow it') +
      recapRow(2, 184, 'pf', 'Attributes say how a harness is checked', 'proof · should_panic · unwind · solver · stub and contracts: experimental') +
      recapRow(3, 258, 'a', 'A bounded proof is as strong as its bound', 'bounded_any and BoundedArbitrary: every value up to N, nothing past it') +
      recapRow(4, 332, 's', 'kani list shows what you have', 'harnesses, contracts, and the contracts nothing checks') +
      frag(5, rect(40, 380, 70, 30, 'a', 0.3, { rx: 4, sw: 2 }) + t(75, 401, 'NONE', { a: 'middle', s: 14, m: 1, w: 700 }) +
        t(126, 402, 'A contract with no harness is a promise nobody has checked yet.', { s: 19, c: 'a' })) +
      frag(6, rect(0, 450, 1000, 112.5, BG, 0.97) + t(500, 492, 'Let every input be possible, know how far your proof reaches,', { a: 'middle', s: 19, w: 700 }) +
        t(500, 518, 'and let Kani show you the one that breaks your code.', { a: 'middle', s: 19, w: 700 }) +
        t(500, 546, 'Model-Checked Rust · video 3 of 5', { a: 'middle', s: 14, c: 'd' })) });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
