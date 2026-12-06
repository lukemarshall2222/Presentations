/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 9)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, check, cross, ring, rs, tty, trust, mode, contract, col, n1, hl } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What to carry in', fam: 'in' },
    { id: 'S2', name: 'What a value is', fam: 'sp' },
    { id: 'S3', name: 'How an expression parses', fam: 'a' },
    { id: 'S4', name: 'Arithmetic, bits and casts', fam: 'z' },
    { id: 'S5', name: 'Operators that are method calls', fam: 'sp' },
    { id: 'S6', name: 'Termination fine print', fam: 'pf' },
    { id: 'S7', name: 'Everything a signature can say', fam: 'ex' },
    { id: 'S8', name: 'Variable modes', fam: 'pf' },
    { id: 'S9', name: 'Running a spec', fam: 'ok' },
    { id: 'S10', name: 'Verus without verus!', fam: 'ex' },
    { id: 'S11', name: 'Attributes, and what isn’t supported', fam: 'tr' },
    { id: 'S12', name: 'One precise rule each', fam: 'z' },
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
  const BG = '#111318';
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const hd = (s, sub) => t(40, 50, s, { s: 24, w: 800 }) + (sub ? t(40 + s.length * 13.2 + 18, 50, sub, { s: 16, c: 'd' }) : '');
  const pause = (f, cue, cx = 500, cy = 470, o = {}) => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }) + t(cx, cy, cue, { a: 'middle', s: o.s || 22, c: 'a', w: 700 }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.rx || 0}" fill="${col(c)}" fill-opacity="${fo}"${o.sw ? ` stroke="${col(o.sc || c)}" stroke-width="${o.sw}"` : ''}${o.dash ? ' stroke-dasharray="5 5"' : ''}/>`;
  const path = (d, c, o = {}) => `<path d="${d}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.2}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>`;
  // mono text (plain colour) and mono text with Rust highlighting
  const m = (x, y, s, o = {}) => t(x, y, s, { m: 1, s: 15, ...o });
  const mh = (x, y, s, fs = 15, o = {}) => `<text x="${x}" y="${y}" font-size="${fs}" class="mono" xml:space="preserve" fill="${col('i')}"${o.a ? ` text-anchor="${o.a}"` : ''}>${hl(s)}</text>`;
  // geometry of rs cards: centre and baseline of line i
  const LY = (y, i, s = 14) => n1(y + 9 + i * s * 1.5 + s * 0.75);
  // a translucent bar behind `n` characters from column c0 of line i of an rs card at (x, y)
  const tok = (x, y, i, c0, n, c = 'a', s = 14, fo = 0.26) => rect(x + 16 + c0 * s * 0.6 - 1, y + 9 + i * s * 1.5 - 1, n * s * 0.6 + 2, s * 1.5, c, fo, { rx: 3 });
  const strike = (x, y, i, c0, n, s = 14, c = 'r') => line(x + 16 + c0 * s * 0.6, LY(y, i, s), x + 16 + (c0 + n) * s * 0.6, LY(y, i, s), c, { sw: 2.5 });
  // ✓ / ✗ beside line i of an rs card
  const ok = (x, y, i, s = 14) => check(x, LY(y, i, s) + s * 0.4, 'g', s + 6);
  const no = (x, y, i, s = 14) => cross(x, LY(y, i, s) + s * 0.4, 'r', s + 6);
  // a terminal sized to its rows
  const termH = (n, s = 13) => n1(30 + n * s * 1.45 + 6);
  const term = (x, y, w, rows, o = {}) => tty(x, y, w, termH(rows.length, o.s || 13), rows, { s: o.s || 13, title: o.title });
  const R = s => [[s, 'r']], GR = s => [[s, 'g']], DM = s => [[s, 'd']], AM = s => [[s, 'a']];
  // a numbered gold marker
  const mk = (x, y, n, o = {}) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${o.r || 11}" fill="${col('a')}"/>` + t(n1(x), n1(y + 4.6), String(n), { a: 'middle', s: 13, c: '#16181d', w: 800 });
  // a section card with a colour chip and a title
  const tile = (x, y, w, h, title, c, o = {}) => box(x, y, w, h, o.bc || 'k', { fo: o.fo != null ? o.fo : 0.18, rx: 10 }) + rect(x + 18, y + 17, 14, 14, c, 0.9, { rx: 3 }) + t(x + 42, y + 30, title, { s: 17, w: 700 });

  /* ---------------- the fine-print file ---------------- */
  // 01_fine_print.rs (5 verified, 0 errors), with two long lines wrapped (re-checked: 5 verified, 0 errors)
  const FP = {
    IS: ['spec fn is_digit(c: char) -> bool {', "    '0' <= c <= '9'", '}'],
    AD: ['spec fn all_digits(s: Seq<char>) -> bool {', '    &&& s.len() > 0', '    &&& forall|i: int| 0 <= i < s.len()', '            ==> is_digit(#[trigger] s[i])', '}'],
    BL: ['spec fn bit_len(n: u64) -> nat', '    decreases n', '    via bit_len_ends', '{', '    if n == 0 { 0 } else { 1 + bit_len(n >> 1) }', '}'],
    BE: ['#[via_fn]', 'proof fn bit_len_ends(n: u64) {', '    assert(n != 0 ==> (n >> 1) < n)', '        by (bit_vector);', '}'],
    DV: ['fn digit_value(c: char) -> u32', '    requires', '        is_digit(c),', '    returns', "        (c as u32 - '0' as u32) as u32,", '    no_unwind', '{', "    c as u32 - '0' as u32", '}'],
    FD: ['fn first_digit(v: &Vec<char>) -> (r: Option<u32>)', '    ensures', '        r matches Some(d) ==> d < 10,', '        r is None <== v@.len() == 0,', '{', '    if v.len() == 0 {', '        return None;', '    }', '    let c = v[0];', "    if '0' <= c && c <= '9' {", '        Some(digit_value(c))', '    } else {', '        None', '    }', '}'],
  };
  const FPOS = { IS: [30, 66], AD: [30, 146], BL: [30, 264], BE: [30, 400], DV: [500, 66], FD: [500, 256] };
  const FGUT = { IS: 'sp', AD: 'sp', BL: 'sp', BE: 'pf', DV: 'ex', FD: 'ex' };
  // marker n: the tokens it lights [card, line, column, length]; dx nudges its number
  const MK = { 1: [['IS', 1, 4, 15]], 2: [['AD', 1, 4, 3], ['AD', 2, 4, 3]], 3: [['FD', 3, 18, 3]], 4: [['DV', 4, 8, 30]], 5: [['FD', 2, 10, 7], ['FD', 3, 10, 2]],
    6: [['BL', 2, 4, 3]], 7: [['DV', 3, 4, 7]], 8: [['DV', 5, 4, 9]], 9: [['BE', 1, 22, 6]] };
  const MKDX = { 3: 36, 4: 6 };
  const CODE = { 1: "'0' <= c <= '9'", 2: '&&& forall|i: int| …', 3: 'r is None <== v@.len() == 0', 4: "(c as u32 - '0' as u32) as u32", 5: 'r matches Some(d) ==> d < 10',
    6: 'decreases n via bit_len_ends', 7: "returns (c as u32 - '0' as u32) as u32", 8: 'no_unwind', 9: 'proof fn bit_len_ends(n: u64)' };
  const GLOSS = { 1: 'a char is a number', 2: '&&& ends a forall', 3: '<== reads backwards', 4: 'spec subtraction is int', 5: 'no match ⇒ true',
    6: 'via proves it shrinks', 7: 'returns is ensures r ==', 8: 'never the trapdoor', 9: 'proof variables are ghost' };
  // compact code card (14 px, tighter line pitch) for the whole file on one screen
  const FLH = 18.5;
  const ccB = (y, i) => y + 20 + i * FLH;
  const cc = (x, y, lines, o = {}) => {
    const w = Math.max(...lines.map(l => l.length)) * 8.4 + 28, h = lines.length * FLH + 12;
    return `<rect x="${x}" y="${y}" width="${n1(w)}" height="${n1(h)}" rx="8" fill="#1b1f27" stroke="${col('k')}" stroke-width="1.5"/>` +
      (o.gut ? `<rect x="${x + 4}" y="${y + 6}" width="4" height="${n1(h - 12)}" rx="2" fill="${col(o.gut)}"/>` : '') +
      lines.map((l, i) => `<text x="${x + 14}" y="${n1(ccB(y, i))}" font-size="14" class="mono" xml:space="preserve" fill="${col('i')}">${hl(l)}</text>`).join('');
  };
  const ccTok = (c, i, c0, n, k = 'a', fo = 0.28) => { const [x, y] = FPOS[c]; return rect(x + 14 + c0 * 8.4 - 1, ccB(y, i) - 14, n * 8.4 + 2, FLH, k, fo, { rx: 3 }); };
  const mkPos = n => { const [c, i] = MK[n][0]; const [x, y] = FPOS[c]; return [x + 14 + FP[c][i].length * 8.4 + 18 + (MKDX[n] || 0), ccB(y, i) - 5]; };
  // the whole file; steps: { n: step } for each marker's number (0 = always shown); tokens light with their marker
  const fullFile = (steps = {}) => Object.keys(FP).map(c => cc(FPOS[c][0], FPOS[c][1], FP[c], { gut: FGUT[c] })).join('') +
    Object.keys(MK).map(n => steps[n] == null ? '' : frag(steps[n], MK[n].map(([c, i, c0, len]) => ccTok(c, i, c0, len)).join('') + mk(...mkPos(n), n))).join('');
  // the corner file: a thumbnail of the same file (bars per line, by mode), with a gold dot per marker; lit markers are larger
  const MINI = { L: [['sp', FP.IS], 0, ['sp', FP.AD], 0, ['sp', FP.BL], 0, ['pf', FP.BE]], R: [['ex', FP.DV], 0, ['ex', FP.FD]] };
  const MPOS = { 1: ['L', 1, 4], 2: ['L', 5, 4], 6: ['L', 12, 4], 9: ['L', 18, 22], 7: ['R', 3, 4], 4: ['R', 4, 8], 8: ['R', 5, 4], 5: ['R', 12, 10], 3: ['R', 13, 18] };
  function mini(x, y, lit = [], o = {}) {
    const p = 2.9, cw = 0.85, CX = { L: 0, R: 52 };
    let s = rect(x - 7, y - 7, 110, 88, '#1b1f27', 1, { rx: 7, sw: 1.2, sc: 'k' });
    for (const k of ['L', 'R']) {
      let i = 0;
      for (const part of MINI[k]) {
        if (!part) { i++; continue; }
        for (const l of part[1]) {
          const ind = l.length - l.trimStart().length;
          s += rect(x + CX[k] + ind * cw, y + i * p, Math.max(2, l.trim().length * cw), 1.8, part[0], 0.55);
          i++;
        }
      }
    }
    const all = o.all !== false;
    for (const n of Object.keys(MPOS)) {
      const [k, i, c] = MPOS[n], on = lit.includes(+n);
      if (!on && !all) continue;
      const cx = x + CX[k] + c * cw, cy = y + i * p + 0.9;
      s += on ? `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="4.6" fill="${col('a')}"/><circle cx="${n1(cx)}" cy="${n1(cy)}" r="8" fill="none" stroke="${col('a')}" stroke-width="1.5" opacity=".7"/>`
        : `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="2.3" fill="${col('a')}" opacity=".75"/>`;
    }
    return s;
  }
  // the corner file with one marker lit, and that marker's line beside it
  const fp = (x, y, n, o = {}) => mini(x, y, [n]) + mk(x + 124, y + 36, n) + mh(x + 144, y + 41, o.code || CODE[n], 15) + (o.note ? cap(x + 144, y + 64, o.note, { s: 14 }) : '');

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Can you read every line?', b: '9.1',
    tech: 'The whole fine-print file on one screen: six compact code cards (14 px) in two columns, each with a mode bar (is_digit, all_digits, bit_len lilac; bit_len_ends teal; digit_value, first_digit blue). Two long lines are wrapped (re-checked: 5 verified, 0 errors). Step 1: green "5 verified, 0 errors" beside the heading. Steps 2–4: nine numbered gold markers pop up three at a time, each with a gold bar behind its token: (1) \'0\' <= c <= \'9\', (2) the two &&&, (3) <==; (4) the double as, (5) matches and is, (6) via; (7) returns, (8) no_unwind, (9) the parameter n of the #[via_fn] proof.',
    mo: ['A small file about decimal digits.', 'It verifies.', 'Markers 1–3: a two-sided comparison, &&&, a left arrow.', 'Markers 4–6: a cast in a cast, matches and is, via.', 'Markers 7–9: returns, no_unwind, a quietly ghost parameter.'],
    vo: "Here's a small Verus file about decimal digits. {s1} It verifies: five verified, no errors. Every line is legal Verus. {s2} But look closer. A comparison with two less-than signs in a row. Three ampersands at the start of a line. An arrow pointing left. {s3} A cast around a subtraction of two casts. A matches, and an is. A via, under decreases. {s4} A returns clause. A no_unwind. And a parameter that's ghost without saying so. How many of these could you explain, exactly?",
    why: 'The question the whole video answers, asked of one file that every later frame comes back to.',
    svg: () => t(30, 42, 'Can you read every line?', { s: 22, w: 800 }) +
      frag(1, check(568, 42, 'g', 22) + m(586, 41, '5 verified, 0 errors', { c: 'g', s: 15, w: 700 })) +
      fullFile({ 1: 2, 2: 2, 3: 2, 4: 3, 5: 3, 6: 3, 7: 4, 8: 4, 9: 4 }) });

  const C2 = ['fn first_digit(v: &Vec<char>) -> (r: Option<u32>)', '    ensures', '        r matches Some(d) ==> d < 10,', '        r is None <== v@.len() == 0,'];
  add({ s: 0, ti: 'One arrow, one character', b: '9.1',
    tech: 'Zoom: first_digit\'s signature and its two ensures lines (16 px), the <== under a gold bar; right, the reading "if v is empty, then r is None". Step 1: the line with the arrow flipped to ==> (red bar), a red ✗ and the real error, cut: postcondition not satisfied … at the end of the function body; 4 verified, 1 errors. Step 2: a drawn panel, no code: a one-element vector holding \'x\' goes into first_digit and None comes out; "not empty, and still None". Step 3: title card over everything: The Fine Print · Verified Rust · video 9 of 9, and the file shrinks to a thumbnail in the bottom-left corner, all nine markers still lit.',
    mo: ['The last line: an arrow pointing left.', 'Flip it: postcondition not satisfied.', 'Why: [\'x\'] is not empty, and still gives None.', 'Title: The Fine Print.'],
    vo: "Zoom in on the last line of first_digit's contract. The arrow points left, so read it from the right: if the vector is empty, the result is None. {s1} Turn that one arrow round, and Verus refuses: postcondition not satisfied. {s2} Now it says the reverse: a None result means the vector was empty. That's false. Hand it a vector holding the letter x: not empty, and still None. One character, a different promise. Here, the fine print is the meaning. {s3} This is The Fine Print.",
    why: 'Shows, before any rule, that one character of spec syntax can change what is proved.',
    svg: () => hd('The arrow that points left') + rs(40, 80, C2, { s: 16 }) + tok(40, 80, 3, 18, 3, 'a', 16) +
      t(590, 126, 'Read it from the right:', { s: 18 }) + t(590, 154, 'if v is empty, then r is None', { s: 18, c: 'a', w: 700 }) +
      frag(1, rs(40, 214, ['r is None ==> v@.len() == 0,'], { s: 16 }) + tok(40, 214, 0, 10, 3, 'r', 16, 0.3) + no(362, 214, 0, 16) +
        term(40, 268, 600, [R('error: postcondition not satisfied'), '   |         r is None ==> v@.len() == 0,', '   |         ^^^^^^^^^^^^^^^^^^^^^^^^^^^ failed this postcondition', '   …  - at the end of the function body', R('verification results:: 4 verified, 1 errors')])) +
      frag(2, box(670, 214, 290, 280, 'k', { fo: 0.12 }) + t(815, 240, 'one element', { a: 'middle', s: 14, c: 'd' }) +
        box(778, 250, 74, 44, 'p', { l: "'x'", lm: 1, ls: 18, fo: 0.08 }) + arr(815, 298, 815, 330) +
        box(725, 334, 180, 46, 'ex', { l: 'first_digit', lm: 1, ls: 16 }) + arr(815, 384, 815, 414) +
        pill(783, 418, 'None', 'r', { s: 16, m: 1, h: 32 }) + t(815, 478, 'not empty, and still None', { a: 'middle', s: 15, c: 'r', w: 600 }) +
        t(40, 456, 'One character, a different promise.', { s: 20, c: 'a', w: 700 })) +
      frag(3, rect(0, 0, 1000, 562.5, BG, 0.97) + t(500, 262, 'The Fine Print', { a: 'middle', s: 62, w: 800 }) +
        t(500, 306, 'Verified Rust · video 9 of 9', { a: 'middle', s: 19, c: 'd' }) +
        mini(44, 452, [1, 2, 3, 4, 5, 6, 7, 8, 9]) + t(166, 500, 'the file stays in the corner', { s: 14, c: 'd' })) });

  /* ============ S1 · What to carry in ============ */
  add({ s: 1, ti: 'What to carry in', b: '9.2',
    tech: 'Four tiles 2 × 2, each with its colour chip. Tile 1 (step 0, blue): the contract card on double (requires x < 1000, ensures r == 2 * x), "caller: shows requires, may assume ensures", "never sees the body". Step 1, tile 2: three mode pills spec / proof / exec with what each is for; "spec + proof are ghost: checked, then erased". Step 2, tile 3: assert(a - b == -2) for two u64s holding 3 and 5; an infinite lilac int line with the blue u64 segment from 0, and a gold dot at -2 off the segment. Step 3, tile 4: Vec<u64> → @ → Seq<u64>, and forall|i: int| 0 <= i < s.len() ==> … read as "for every index of s". All from 00_refresher.rs (4 verified, 0 errors).',
    mo: ['Contracts.', 'Three modes.', 'Spec arithmetic is mathematics.', 'Views and forall.'],
    vo: "Four things to carry in. First, contracts. requires says what a caller must show; ensures says what it may then assume. The caller never sees the body. {s1} Second, three modes. Spec code says what's true, proof code says why, exec code does the work. Spec and proof are ghost: checked, then erased. {s2} Third, arithmetic in a spec is mathematics. Three minus five, on two u64s, is minus two: an int, off the end of the u64 range. {s3} And fourth, v at turns a Vec into its view, a Seq, and this forall reads: for every index of s.",
    why: 'The four ideas the rest of the video leans on, restated so it stands alone.',
    svg: () => hd('What to carry in') +
      tile(40, 80, 450, 220, 'Contracts', 'ex') + contract(58, 120, 'fn double(x: u64) -> (r: u64)', ['x < 1000'], ['r == 2 * x'], { s: 14, w: 300 }) +
      t(372, 178, 'the caller', { s: 14, c: 'd' }) + t(372, 198, 'never sees', { s: 14, c: 'd' }) + t(372, 218, 'the body', { s: 14, c: 'd' }) +
      t(58, 282, 'caller: shows {sp|requires}, may assume {sp|ensures}', { s: 15 }) +
      frag(1, tile(510, 80, 450, 220, 'Three modes', 'sp') +
        mode(530, 124, 'spec', { w: 70 }) + t(616, 141, 'what’s true', { s: 16 }) + mode(530, 160, 'proof', { w: 70 }) + t(616, 177, 'why it holds', { s: 16 }) +
        mode(530, 196, 'exec', { w: 70 }) + t(616, 213, 'does the work', { s: 16 }) +
        t(530, 258, '{sp|spec} and {pf|proof} are ghost:', { s: 15 }) + t(530, 280, 'checked, then erased', { s: 15, c: 'd' })) +
      frag(2, tile(40, 315, 450, 220, 'Spec arithmetic is mathematics', 'pf') + rs(58, 352, ['assert(a - b == -2);'], { s: 15 }) + t(290, 377, 'a == 3, b == 5, both u64', { s: 14, c: 'd' }) +
        line(70, 452, 470, 452, 'sp', { sw: 2 }) + arr(110, 452, 64, 452, 'sp') + arr(430, 452, 476, 452, 'sp') + line(250, 452, 466, 452, 'ex', { sw: 7 }) +
        line(250, 444, 250, 460, 'i', { sw: 2 }) + t(250, 480, '0', { a: 'middle', s: 14 }) + `<circle cx="214" cy="452" r="6" fill="${col('a')}"/>` + t(214, 436, '-2', { a: 'middle', s: 15, c: 'a', w: 700 }) +
        t(80, 436, 'int', { s: 14, c: 'sp', m: 1 }) + t(420, 436, 'u64', { s: 14, c: 'ex', m: 1 }) + cap(58, 514, '-2 is off the u64 range, and still an int', { s: 14 })) +
      frag(3, tile(510, 315, 450, 220, 'Views and forall', 'sp') + box(530, 362, 112, 36, 'ex', { l: 'Vec<u64>', lm: 1, ls: 14 }) + arr(646, 380, 702, 380, 'a') +
        t(674, 371, '@', { a: 'middle', s: 16, c: 'a', m: 1, w: 700 }) + box(706, 362, 112, 36, 'sp', { l: 'Seq<u64>', lm: 1, ls: 14 }) +
        cap(530, 422, 'v@ is the view: the Vec as a sequence', { s: 14, c: 'i' }) + rs(530, 434, ['forall|i: int| 0 <= i < s.len() ==> …'], { s: 14 }) +
        cap(530, 500, 'reads: for every index i of s', { s: 14 })) });

  /* ============ S2 · What a value is ============ */
  add({ s: 2, ti: 'Values as points', b: '9.3',
    tech: 'A faint integer line; u8 as a bright blue segment 0..255. Step 1: char as a lilac segment 0..0x10FFFF with a red-dashed hole at 0xD800–0xDFFF, "surrogates: not chars" (not to scale). Step 2: marker 1: two gold ticks at 48 and 57, and the line \'0\' <= c <= \'9\'. Step 3: split: lilac "in a spec" card, assert((65u16 as char) == \'A\') ✓ (10_char.rs, 2 verified); blue "in running code" card, fn to_char(x: u16) -> char { x as char } with rustc\'s E0604 (10b). Step 4: Box(x) and &y drawn as dashed glass wrappers equal to what they hold; code from 11b_box_ref_ok.rs (3 verified): *b == x, b == Box::new(x), x == y with x: &u64.',
    mo: ['Every type means a piece of mathematics. u8: 0 to 255.', 'char: integers, minus the surrogate hole.', 'Marker 1: a char is a number, so comparisons chain.', 'Specs cast freely; running code can’t.', 'Box and & aren’t there in a spec.'],
    vo: "Start with what a value is, inside a spec. Every type means a piece of mathematics. A u8 is the integers from zero to two hundred and fifty-five. {s1} A char is an integer too: a Unicode scalar value, from zero to just over a million, with one block cut out, the surrogates. {s2} That's why the first marked line works. A character is a number, so comparisons on it chain. {s3} Specs also convert freely with as: sixty-five as a u16, cast to char, is capital A. Running code is stricter: only a u8 becomes a char. {s4} And Box and shared references aren't there at all. A Box of x is just x.",
    why: 'Every later rule about equality starts from what a value means.',
    svg: () => hd('What a value is') +
      line(110, 120, 950, 120, 'd', { sw: 1.5, op: 0.5 }) + m(40, 126, 'u8', { s: 16, c: 'ex' }) + line(130, 120, 330, 120, 'ex', { sw: 7 }) +
      t(130, 146, '0', { a: 'middle', s: 13, c: 'd' }) + t(330, 146, '255', { a: 'middle', s: 13, c: 'd' }) + t(950, 146, 'int', { a: 'end', s: 13, c: 'd', m: 1 }) +
      frag(1, m(40, 206, 'char', { s: 16, c: 'sp' }) + line(130, 200, 560, 200, 'sp', { sw: 7 }) + rect(562, 189, 76, 22, 'r', 0.12, { sw: 1.5, dash: 1 }) + line(640, 200, 900, 200, 'sp', { sw: 7 }) +
        t(130, 226, '0', { a: 'middle', s: 13, c: 'd' }) + t(600, 181, '0xD800–0xDFFF', { a: 'middle', s: 13, c: 'r', m: 1 }) + t(600, 230, 'surrogates: not chars', { a: 'middle', s: 13, c: 'r' }) +
        t(900, 226, '0x10FFFF', { a: 'middle', s: 13, c: 'd', m: 1 }) + cap(730, 252, 'Unicode scalar values', { s: 14 })) +
      frag(2, line(176, 189, 176, 211, 'a', { sw: 3 }) + line(192, 189, 192, 211, 'a', { sw: 3 }) + t(184, 230, '48 … 57', { a: 'middle', s: 13, c: 'a' }) +
        mk(262, 170, 1) + mh(282, 175, "'0' <= c <= '9'", 15)) +
      frag(3, box(40, 268, 445, 120, 'sp', { fo: 0.05 }) + t(56, 290, 'in a spec', { s: 14, c: 'sp', w: 700 }) + rs(56, 300, ["assert((65u16 as char) == 'A');"], { s: 15 }) + ok(388, 300, 0, 15) +
        cap(56, 370, 'any integer type converts to char, and back', { s: 14 }) +
        box(515, 268, 445, 120, 'ex', { fo: 0.05 }) + t(531, 290, 'in running code', { s: 14, c: 'ex', w: 700 }) + rs(531, 300, ['fn to_char(x: u16) -> char { x as char }'], { s: 14 }) + no(915, 300, 0, 14) +
        m(531, 360, 'error[E0604]: only `u8` can be cast as `char`,', { s: 13, c: 'r' }) + m(531, 377, '              not `u16`', { s: 13, c: 'r' })) +
      frag(4, box(50, 416, 112, 58, 'p', { fo: 0.04, dash: 1, rx: 12 }) + t(60, 433, 'Box', { s: 13, c: 'd' }) + box(96, 434, 44, 30, 'sp', { l: 'x', lm: 1, ls: 15, fo: 0.2 }) +
        t(184, 456, '=', { a: 'middle', s: 22 }) + box(206, 434, 44, 30, 'sp', { l: 'x', lm: 1, ls: 15, fo: 0.2 }) +
        box(50, 484, 112, 58, 'p', { fo: 0.04, dash: 1, rx: 12 }) + t(60, 501, '&', { s: 14, c: 'd' }) + box(96, 502, 44, 30, 'sp', { l: 'y', lm: 1, ls: 15, fo: 0.2 }) +
        t(184, 524, '=', { a: 'middle', s: 22 }) + box(206, 502, 44, 30, 'sp', { l: 'y', lm: 1, ls: 15, fo: 0.2 }) +
        rs(300, 420, ['let b = Box::new(x);', 'assert(*b == x);', 'assert(b == Box::new(x));', 'assert(x == y);  // x: &u64, y: u64'], { s: 14 }) +
        ok(648, 420, 1) + ok(648, 420, 2) + ok(648, 420, 3) + t(690, 462, 'in a spec, the', { s: 17, c: 'a' }) + t(690, 486, 'wrapper isn’t there', { s: 17, c: 'a' })) });

  const MA = ['let mut a = 0;', 'let a_ref1 = &mut a;', 'let a_ref2 = &mut a;', 'assert(a_ref1 == a_ref1);', 'assert(a_ref1 == a_ref2);'];
  const MB = ['let a_ref = &mut a;', 'let ghost snapshot1 = a_ref;', 'let ghost snapshot2 = a_ref;', '*a_ref = 30;', 'let ghost snapshot3 = a_ref;', 'assert(snapshot1 == snapshot2);', 'assert(snapshot1 == snapshot3);'];
  const env = (x, y) => rect(x, y, 34, 22, 'p', 0.15, { rx: 2, sw: 1.5, sc: 'p' }) + path(`M${x} ${y} L${x + 17} ${y + 12} L${x + 34} ${y}`, 'p', { sw: 1.5 });
  add({ s: 2, ti: 'Two references to one thing', b: '9.3',
    tech: 'Left: two borrows of a (12_mutref_eq.rs example, trimmed; re-checked: 1 verified, 1 errors). Right: a box "a: 0" with two arrows into it from tags a_ref1 and a_ref2. Step 1: ✓ on a_ref1 == a_ref1, ✗ on a_ref1 == a_ref2. Step 2: each arrow carries a sealed envelope "final" and a borrow tag (borrow 1, borrow 2); caption. Step 3: the snapshot code (as in 12_mutref_eq.rs: ✓ snapshot1 == snapshot2, ✗ snapshot1 == snapshot3) and a strip snapshot1 · snapshot2 · *a_ref = 30 · snapshot3 with a green == bracket over the first two and a red one under 1 and 3. Step 4: the rule as a caption.',
    mo: ['Two mutable borrows of a, both holding 0.', 'Equal to itself; not to the other borrow.', 'Each carries its final value and its borrow.', 'Snapshots: equal until a write.', 'Same borrow, unchanged: never just same value.'],
    vo: "Mutable references are where spec equality gets subtle. Borrow a twice, and both references point at the same zero. {s1} A reference equals itself. But a_ref1 equals a_ref2? Verus can't prove it. {s2} In a spec, a mutable reference also carries the value it will hold when the borrow ends, and which borrow it came from. Two borrows are two different things. {s3} Snapshots of one reference are equal until you write through it. Write thirty, and the next snapshot differs. {s4} So for mutable references, equal means the same borrow, unchanged. Never just the same value.",
    why: 'The first place where spec == and the == you expect part ways.',
    svg: () => hd('Two references to one thing') + rs(40, 84, MA, { s: 15 }) +
      box(700, 122, 96, 62, 'sp', { l: 'a: 0', lm: 1, ls: 17 }) + box(400, 96, 120, 34, 'ex', { l: 'a_ref1', lm: 1, ls: 14 }) + box(400, 176, 120, 34, 'ex', { l: 'a_ref2', lm: 1, ls: 14 }) +
      arr(524, 113, 696, 142, 'ex') + arr(524, 193, 696, 166, 'ex') +
      frag(1, ok(312, 84, 3, 15) + no(312, 84, 4, 15)) +
      frag(2, env(570, 80) + t(612, 96, 'final', { s: 13, c: 'p', m: 1 }) + env(570, 206) + t(612, 222, 'final', { s: 13, c: 'p', m: 1 }) +
        t(460, 89, 'borrow 1', { a: 'middle', s: 13, c: 'a' }) + t(460, 228, 'borrow 2', { a: 'middle', s: 13, c: 'a' }) +
        t(400, 266, 'two borrows: two different references, even holding the same value', { s: 15 })) +
      frag(3, rs(40, 290, MB, { s: 15 }) + ok(372, 290, 5, 15) + no(372, 290, 6, 15) +
        pill(420, 352, 'snapshot1', 'sp', { m: 1, s: 14 }) + pill(536, 352, 'snapshot2', 'sp', { m: 1, s: 14 }) + pill(652, 352, '*a_ref = 30', 'tr', { m: 1, s: 14 }) + pill(786, 352, 'snapshot3', 'sp', { m: 1, s: 14 }) +
        path('M470 346 V328 H586 V346', 'g', { sw: 2 }) + t(528, 320, '==  ✓', { a: 'middle', s: 15, c: 'g', w: 700 }) +
        path('M470 388 V408 H836 V388', 'r', { sw: 2 }) + t(653, 428, '==  ✗', { a: 'middle', s: 15, c: 'r', w: 700 })) +
      frag(4, t(500, 520, 'In a spec, &mut equality means the same borrow, unchanged. Never just the same value.', { a: 'middle', s: 18, c: 'a', w: 600 })) });

  const PTR = ['fn same(x: *mut u8, y: *mut u8) {', '    let b = x == y;', '    if b {', '        assert(x.addr() == y.addr());', '        assert(x == y);', '    }', '}'];
  const STR = ['fn strs(a: &str, b: &str)', '    requires', '        a@ == b@,', '{', '    assert(a == b);', '    assert(a@ =~= b@);', '}'];
  const ptrCard = (y, nm, pc) => m(470, y + 22, nm, { s: 16 }) + box(500, y, 110, 32, 'p', { l: 'addr', ls: 13, fo: 0.08 }) + box(614, y, 110, 32, 'p', { l: 'metadata', ls: 13, fo: 0.08 }) + box(728, y, 140, 32, pc, { l: 'provenance', ls: 13, fo: 0.4 });
  add({ s: 2, ti: 'Equal when running, not when proving', b: '9.3',
    tech: 'Left: same(x, y) on two *mut u8 (13_ptr_eq.rs, 1 verified, 1 errors). Right: two pointer cards, three fields each: addr · metadata · a coloured provenance stripe (teal for x, rose for y); "exec == compares addr and metadata". Step 1: ✓ on the addr assert, ✗ on x == y; gold outline round both provenance stripes, "a spec == also compares provenance". Step 2: strs(a, b) with requires a@ == b@: assert(a == b) ✗, assert(a@ =~= b@) ✓ (14_str_eq + 15_string_view_eq combined; re-checked: 1 verified, 1 errors); two &str cards whose @ views are both "hi". Step 3: the rule.',
    mo: ['Exec == says the pointers are equal.', 'Same address; not provably the same pointer.', 'Strings: equal views, not provably equal strs.', 'Compare what you can see.'],
    vo: "Raw pointers and strings have the opposite trap. Here, running code compares two pointers and finds them equal. {s1} Inside that if, Verus proves the addresses match, but not that the pointers are equal. In a spec, a pointer has three parts: address, metadata, and provenance, which says what memory it may touch. Running code compares only the first two. {s2} Strings are similar: two strs with equal views still can't be proved equal. Compare the views instead. {s3} For pointers and strings, compare what you can see: the address, or the view.",
    why: 'The mirror image of &mut: equal at run time, not provably equal in a spec.',
    svg: () => hd('Equal when running, not when proving') + rs(40, 84, PTR, { s: 15 }) +
      ptrCard(116, 'x', 'pf') + ptrCard(160, 'y', 'rd') + path('M502 210 V218 H722 V210', 'd', { sw: 2 }) + cap(500, 238, 'exec == compares addr and metadata', { s: 14 }) +
      frag(1, ok(420, 84, 3, 15) + no(420, 84, 4, 15) + rect(726, 114, 144, 36, 'a', 0, { rx: 10, sw: 2.5 }) + rect(726, 158, 144, 36, 'a', 0, { rx: 10, sw: 2.5 }) +
        t(500, 262, 'a spec == also compares {a|provenance}', { s: 14 })) +
      frag(2, rs(40, 296, STR, { s: 15 }) + no(316, 296, 4, 15) + ok(316, 296, 5, 15) +
        m(470, 340, 'a', { s: 16 }) + arr(490, 334, 560, 334, 'a') + t(525, 326, '@', { a: 'middle', s: 14, c: 'a', m: 1 }) + box(566, 316, 100, 36, 'sp', { l: '"hi"', lm: 1, ls: 15 }) +
        m(470, 400, 'b', { s: 16 }) + arr(490, 394, 560, 394, 'a') + t(525, 386, '@', { a: 'middle', s: 14, c: 'a', m: 1 }) + box(566, 376, 100, 36, 'sp', { l: '"hi"', lm: 1, ls: 15 }) +
        m(700, 340, 'a@ == b@', { s: 15 }) + check(800, 341, 'g', 20) + m(700, 400, 'a == b', { s: 15 }) + cross(782, 401, 'r', 20) +
        cap(470, 450, 'strings have no extensional equality: compare the views', { s: 14 })) +
      frag(3, t(500, 520, 'For pointers and strings, compare what you can see: the address, or the view.', { a: 'middle', s: 18, c: 'a', w: 600 })) });

  /* ============ S3 · How an expression parses ============ */
  const RUNGS = [['.   ->', 'k'], ['has   is   matches', 'sp'], ['*   /   %', 'k'], ['+   -', 'k'], ['<<   >>', 'k'], ['&   ^   |', 'k'], ['==  !=  <  <=  >  >=', 'k'],
    ['&&   ||', 'k'], ['==>   <==   <==>', 'sp'], ['forall  exists  choose', 'sp'], ['&&&   |||', 'a']];
  const rung = (x, y, w, [l, c], o = {}) => box(x, y, w, o.h || 34, c, { fo: c === 'k' ? 0.35 : 0.14, rx: 6 }) + t(x + w / 2, y + (o.h || 34) / 2 + 5.5, l, { a: 'middle', s: 15, m: 1, c: c === 'k' ? 'i' : c, w: 600 });
  add({ s: 3, ti: 'The ladder', b: '9.4',
    tech: 'Left: the precedence table as a ladder of eleven rungs, tightest at the top; Verus-only rungs lilac (has is matches; the three arrows; forall exists choose), &&& ||| gold at the bottom; a small gold "as ↑" tag on the * / % rung; "tighter" / "looser" down the side. Step 1: trap 1 (50c_returns_prec.rs): returns 2 * x as u16, "reads as 2 * (x as u16)", and the real error cut to its label: the `returns` clause has type `int`. Step 2: trap 2 (24b_has_prec.rs): requires s has x + 1, "reads as (s has x) + 1", E0599 no method named `spec_add` found for type `bool`. Step 3: gold caption.',
    mo: ['The precedence ladder.', 'Trap 1: as binds tighter than *.', 'Trap 2: has binds tighter than +.', 'Check where the brackets really are.'],
    vo: "Next, how an expression parses. Here's the precedence ladder, tightest at the top. Field access, then has, is and matches, then Rust's arithmetic, shifts, bit operators, comparisons, and and or. Below those, the arrows, then forall, exists and choose, and at the very bottom, the triple ampersand and triple bar. {s1} Trap one: two times x as u16. As binds tighter than times, as in Rust, so that's two times the cast, and that's an int. Wrong type. {s2} Trap two: s has x plus one. That's a boolean, plus one. {s3} When a spec says something odd, check where the brackets really are.",
    why: 'The table every other spec-syntax rule hangs off, with the two traps it explains.',
    svg: () => hd('Where the brackets really are') +
      RUNGS.map((r, i) => rung(50, 80 + i * 40, 340, r)).join('') + t(372, 186, 'as ↑', { a: 'end', s: 13, c: 'a', m: 1, w: 700 }) +
      line(412, 92, 412, 508, 'd', { sw: 1.5 }) + arr(412, 120, 412, 86, 'd', { sw: 1.5 }) + arr(412, 480, 412, 514, 'd', { sw: 1.5 }) +
      t(422, 102, 'tighter', { s: 13, c: 'd' }) + t(422, 512, 'looser', { s: 13, c: 'd' }) + cap(50, 545, 'lilac: Verus only · the rest keep Rust’s order', { s: 13 }) +
      frag(1, rs(470, 84, ['fn double(x: u8) -> u16', '    returns', '        2 * x as u16,'], { s: 15 }) + tok(470, 84, 2, 8, 12, 'r', 15) +
        t(730, 124, 'reads as', { s: 13, c: 'd' }) + m(730, 150, '2 * (x as u16)', { s: 16, c: 'a', w: 700 }) +
        term(470, 180, 490, [R('error: type of `returns` clause does not match …'), '   |   ^^^^^^^^^^^^ the `returns` clause has type `int`'])) +
      frag(2, rs(470, 278, ['proof fn prec(s: Set<int>, x: int)', '    requires', '        s has x + 1,'], { s: 15 }) + tok(470, 278, 2, 8, 11, 'r', 15) +
        t(826, 314, 'reads as', { s: 13, c: 'd' }) + m(826, 340, '(s has x) + 1', { s: 16, c: 'a', w: 700 }) +
        term(470, 374, 490, [R('error[E0599]: no method named `spec_add`'), R('              found for type `bool` …'), '   |   method not found in `bool`'])) +
      frag(3, t(470, 490, 'When a spec says something odd,', { s: 18, c: 'a', w: 700 }) + t(470, 516, 'check where the brackets really are.', { s: 18, c: 'a', w: 700 })) });

  const card3 = (x, title, o = {}) => box(x, 112, 296, 420, 'k', { fo: 0.16 }) + (title ? t(x + 16, 140, title, { s: 15, w: 700, c: o.c || 'i' }) : '');
  add({ s: 3, ti: 'Arrows and chains', b: '9.4',
    tech: 'Three cards. Step 1, card 1: a ==> b ==> c = a ==> (b ==> c) = a && b ==> c ✓ (21_implication.rs). Step 2, card 2: marker 3 lights; r is None <== v@.len() == 0 "is the same as" v@.len() == 0 ==> r is None; "P <== Q is Q ==> P"; a <== b <== c = (a <== b) <== c ✓. Step 3, card 1 lower: a <==> b <==> c ✗ with "non-associative operator requires additional parentheses" (22b); (a <==> b && c) = (a == (b && c)) ✓, "<==> binds looser than ==". Step 4, card 3: a <= b < c == d = a <= b && b < c && c == d ✓; a < b > c ✓ (22_chain_eq.rs). Step 5: a == b == c on bools ✗ with the Chainable trait error (22c); gold caption "chains are for integers (and char)".',
    mo: ['Three arrows, two chains.', '==> groups to the right.', 'Marker 3: <== is the same arrow, read from the right.', '<==> doesn’t group: add parentheses.', 'Comparisons chain, pair by pair.', 'Only for integers and char.'],
    vo: "Now the arrows. {s1} Implies groups to the right: A implies B implies C means A implies that B implies C. Or: A and B together imply C. {s2} Marker three is the left arrow: the same arrow, read from the right. If the length is zero, r is None. {s3} If and only if doesn't group at all: chain two, and Verus asks for parentheses. {s4} Comparisons do chain. A at most B, less than C, equal to D, means each neighbouring pair, joined by and. Directions can even mix. {s5} But only on integers and chars. Chain three booleans, and Verus says bool isn't chainable.",
    why: 'Every arrow and chain in the language, each with the rule that decides how it groups.',
    svg: () => hd('Arrows and chains') +
      frag(1, card3(40, '==> groups to the right') + m(56, 182, 'a ==> b ==> c') + m(56, 210, '= a ==> (b ==> c)') + m(56, 238, '= a && b ==> c') + check(206, 239, 'g', 20)) +
      frag(2, card3(357, '') + mk(380, 136, 3) + t(400, 141, '<== reads from the right', { s: 15, w: 700 }) + m(373, 184, 'r is None <== v@.len() == 0', { s: 14 }) +
        rect(373 + 10 * 8.4 - 1, 170, 3 * 8.4 + 2, 19, 'a', 0.28, { rx: 3 }) + cap(373, 212, 'is the same as', { s: 13 }) + m(373, 240, 'v@.len() == 0 ==> r is None', { s: 14 }) +
        m(373, 290, 'P <== Q  is  Q ==> P', { s: 14, c: 'a' }) + cap(373, 316, 'for when the conclusion', { s: 14 }) + cap(373, 336, 'reads better first', { s: 14 }) +
        m(373, 400, 'a <== b <== c', { s: 15 }) + m(373, 428, '= (a <== b) <== c', { s: 15 }) + check(552, 429, 'g', 20) + cap(373, 456, 'groups to the left', { s: 14 })) +
      frag(3, line(56, 290, 320, 290, 'k', { sw: 1.5 }) + t(56, 322, '<==> doesn’t group', { s: 15, w: 700 }) + m(56, 360, 'a <==> b <==> c') + cross(212, 361, 'r', 20) +
        m(56, 388, 'error: non-associative operator', { s: 13, c: 'r' }) + m(56, 406, 'requires additional parentheses', { s: 13, c: 'r' }) +
        m(56, 446, '(a <==> b && c)') + m(56, 472, '= (a == (b && c))') + check(232, 473, 'g', 20) + cap(56, 502, 'it binds looser than ==', { s: 14 })) +
      frag(4, card3(674, 'chains') + m(690, 182, 'a <= b < c == d') + m(690, 208, '= a <= b && b < c') + m(690, 232, '    && c == d') + check(830, 233, 'g', 20) +
        m(690, 280, 'a < b > c') + m(690, 304, '= a < b && b > c') + check(850, 305, 'g', 20) + cap(690, 330, 'directions may mix', { s: 14 })) +
      frag(5, line(690, 350, 954, 350, 'k', { sw: 1.5 }) + m(690, 382, 'a == b == c') + t(800, 382, 'bools', { s: 13, c: 'd' }) + cross(860, 383, 'r', 20) +
        m(690, 410, 'the trait bound `bool:', { s: 13, c: 'r' }) + m(690, 428, 'vstd::prelude::Chainable`', { s: 13, c: 'r' }) + m(690, 446, 'is not satisfied', { s: 13, c: 'r' }) +
        t(690, 488, 'chains are for integers', { s: 16, c: 'a', w: 700 }) + t(690, 510, '(and char)', { s: 16, c: 'a', w: 700 })) });

  add({ s: 3, ti: 'Bullets', b: '9.4',
    tech: 'all_digits from the corner file (16 px) with marker 2 on its two &&& bullets (gold bars). Step 1: gold brackets to the right: "bullet 1" on line 1, "bullet 2: the forall ends here" on lines 2–3; "&&& means and, written in front". Step 2: a short ladder beside it (…, && ||, the arrows, forall exists choose, &&& ||| in gold at the very bottom). Step 3: "add, remove or reorder a bullet without touching the others"; grey caption: =~= and =~~= mean ==; they only change what the solver tries.',
    mo: ['Marker 2: two &&& bullets.', 'Each bullet ends everything before it.', '&&& is the loosest operator, below forall.', 'Lists are safe to edit; =~= means ==.'],
    vo: "Marker two is the triple ampersand. all_digits is written as two bullets, each starting with it. {s1} It means and, written in front, and each bullet ends everything before it. {s2} That's because it's the loosest operator in the language, looser even than forall, so a forall can't swallow the next bullet. {s3} That makes long contracts safe to write as lists: add, remove or reorder a bullet without touching the others. And tilde-equals, in either form, means exactly double equals. It only changes what the solver tries.",
    why: 'The rule that makes &&& lists safe, set up for the pause beat that follows.',
    svg: () => hd('Bullets') + rs(40, 100, FP.AD, { s: 16, gut: 'sssss' }) + tok(40, 100, 1, 4, 3, 'a', 16) + tok(40, 100, 2, 4, 3, 'a', 16) + mk(260, LY(100, 1, 16), 2) +
      frag(1, path(`M490 ${LY(100, 1, 16) - 10} h10 v20 h-10`, 'a', { sw: 2.5 }) + t(512, LY(100, 1, 16) + 5, 'bullet 1', { s: 14, c: 'a', w: 700 }) +
        path(`M490 ${LY(100, 2, 16) - 10} h10 v${24 + 20} h-10`, 'a', { sw: 2.5 }) + t(512, LY(100, 2, 16) + 17, 'bullet 2', { s: 14, c: 'a', w: 700 }) +
        t(40, 282, '{a|&&&} means {i|and}, written in front of each clause', { s: 17 })) +
      frag(2, ['…', '&&   ||', '==>   <==   <==>', 'forall  exists  choose', '&&&   |||'].map((l, i) => rung(640, 130 + i * 40, 280, [l, i === 4 ? 'a' : i === 3 ? 'sp' : 'k'], { h: 32 })).join('') +
        line(932, 140, 932, 322, 'd', { sw: 1.5 }) + t(940, 146, 'tighter', { s: 13, c: 'd' }) + t(940, 330, 'looser', { s: 13, c: 'd' }) +
        t(640, 366, 'the loosest operator of all,', { s: 15 }) + t(640, 388, 'looser even than {sp|forall}', { s: 15 })) +
      frag(3, t(40, 404, 'Add, remove or reorder a bullet', { s: 19, w: 700 }) + t(40, 430, 'without touching the others.', { s: 19, w: 700 }) +
        box(40, 476, 920, 44, 'k', { fo: 0.15 }) + m(60, 504, '=~=', { s: 15, c: 'a' }) + t(100, 504, 'and', { s: 15, c: 'd' }) + m(134, 504, '=~~=', { s: 15, c: 'a' }) +
        t(182, 504, 'mean exactly ==. They only change what the solver tries.', { s: 15, c: 'd' })) });

  const P1 = ['spec fn p1(s: Seq<int>) -> bool {', '    &&& forall|i: int| 0 <= i < s.len() ==> s[i] > 0', '    &&& s.len() > 2', '}'];
  const P2 = ['spec fn p2(s: Seq<int>) -> bool {', '    forall|i: int| 0 <= i < s.len() ==> s[i] > 0 && s.len() > 2', '}'];
  add({ s: 3, ti: 'Your turn: where does forall stop?', b: '9.4',
    tech: 'p1 (two &&& bullets) and p2 (one line, joined by &&) stacked, then let s = Seq::<int>::empty(); two blank verdict boxes p1(s), p2(s) on the right. Step 1: pause ring; cue "s is empty. Which of p1(s) and p2(s) is true?" Step 2: p1(s) red "false", p2(s) green "true" (20_prefix_forall.rs: assert(!p1(s)) and assert(p2(s)) verify, 2 verified; 20b: assert(p1(s)) fails). A lilac bracket under p2\'s line runs from forall to the end, swallowing s.len() > 2 (lilac bar), with ==> in gold; in p1 the bracket stops at the end of bullet 1, and s.len() > 2 (red bar) stands alone. Captions. ' + PAUSE,
    mo: ['p1 and p2, nearly the same.', 'Which is true for the empty sequence?', 'p2 true, p1 false: &&& stops the forall.'],
    vo: "Your turn. p1 puts a forall and a length check in two bullets. p2 writes them on one line, joined by and. Let s be the empty sequence. {s1} Which of p1 of s, and p2 of s, is true? <gap 4> {s2} p2 is true, and p1 is false. In p2, the forall reaches as far right as it can, so the length check sits inside it, behind the implies. On an empty sequence no index passes the test, so the forall holds. In p1, the second bullet stops the forall, and the length check stands alone: zero isn't more than two.",
    why: 'Pause beat 1: the scope rule for forall and &&&, predicted before it is shown.',
    svg: () => hd('Your turn') + rs(40, 84, P1, { s: 15 }) + rs(40, 206, P2, { s: 15 }) + rs(40, 306, ['let s = Seq::<int>::empty();'], { s: 15 }) +
      fragOut(2, box(700, 120, 190, 50, 'k', { l: 'p1(s)', lm: 1, ls: 17, fo: 0.2 }) + box(700, 220, 190, 50, 'k', { l: 'p2(s)', lm: 1, ls: 17, fo: 0.2 })) +
      pause(1, 's is empty. Which of p1(s) and p2(s) is true?', 500, 400, { s: 21 }) +
      frag(2, box(700, 120, 190, 50, 'r', { l: 'p1(s): false', lm: 1, ls: 16, fo: 0.2 }) + box(700, 220, 190, 50, 'g', { l: 'p2(s): true', lm: 1, ls: 16, fo: 0.2 }) +
        path(`M${40 + 16 + 4 * 9} ${LY(206, 1, 15) + 10} v6 H${40 + 16 + 65 * 9} v-6`, 'sp', { sw: 2.5 }) + tok(40, 206, 1, 36, 3, 'a', 15) + tok(40, 206, 1, 54, 11, 'sp', 15, 0.3) +
        path(`M${40 + 16 + 8 * 9} ${LY(84, 1, 15) + 10} v6 H${40 + 16 + 52 * 9} v-6`, 'sp', { sw: 2.5 }) + tok(40, 84, 2, 8, 11, 'r', 15, 0.3) +
        t(500, 446, 's is empty: no i passes 0 <= i < 0, so p2’s forall holds. In p1, s.len() > 2 stands alone.', { a: 'middle', s: 16 }) +
        t(500, 486, 'forall reaches as far right as it can. &&& is the one thing that stops it.', { a: 'middle', s: 19, c: 'a', w: 700 })) });

  /* ============ S4 · Arithmetic, bits and casts ============ */
  const RT = [['u8 + u8', 'int', 'sp'], ['nat * nat', 'nat', 'sp'], ['u8 / u8', 'u8', 'ex'], ['i8 / i8', 'int', 'sp'], ['u8 % u8', 'u8', 'ex']];
  add({ s: 4, ti: 'What type comes out', b: '9.5',
    tech: 'A small table: operand types in, result chip out (30_result_types.rs, 2 verified): u8 + u8 → int, nat * nat → nat, u8 / u8 → u8, i8 / i8 → int, u8 % u8 → u8; the rules in words beside it. Step 1: the i8 / i8 row outlined red, with the E0308 from let d: i8 = x / y (30b). Step 2: marker 4: (c as u32 - \'0\' as u32) as u32, inner subtraction under a lilac bar, outer as u32 under a blue one; the inner value drops onto the infinite int line, and "as u32" carries it down onto the u32 segment. Step 3: a dial for add(255u8, 1u8) wrapping to 0; add(3u8, 4u8) == 7u8 ✓ with the default solver; add(255u8, 1u8) == 0u8 ✗ default, ✓ by (bit_vector) (31b_add_wrap_split.rs).',
    mo: ['Spec arithmetic widens.', 'Signed division gives int: a type error.', 'Marker 4: the outer cast promises a u32.', 'add, sub, mul wrap, in their type.'],
    vo: "In a spec, plus, minus and times on fixed-width integers give an int; on nats they stay nat. Division keeps an unsigned type, and remainder keeps its type. {s1} But signed division gives an int, so storing x over y, two i8s, in an i8 is a type error. {s2} Marker four is this rule at work. Subtracting two u32s gives an int, which could be negative. To promise a u32, digit_value says so with the outer cast. {s3} For wrapping, use add, sub and mul. They stay in their type and wrap, but the default solver only knows them when nothing wraps.",
    why: 'The result-type table, and the reason marker 4 needs two casts.',
    svg: () => hd('What type comes out') + cap(40, 92, 'in a spec', { s: 14 }) +
      RT.map(([e, r, c], i) => { const y = 128 + i * 44; return m(56, y, e, { s: 17 }) + arr(206, y - 6, 262, y - 6) + pill(274, y - 22, r, c, { m: 1, s: 15, h: 28 }); }).join('') +
      t(420, 128, '{sp|+  -  *}  give an {sp|int};  {sp|nat + nat}, {sp|nat * nat}  stay {sp|nat}', { s: 15 }) +
      t(420, 160, '{ex|/}  keeps an unsigned type; on signed types it gives {sp|int}', { s: 15 }) + t(420, 192, '{ex|%}  keeps its type', { s: 15 }) +
      frag(1, rect(44, 240, 340, 32, 'r', 0.1, { rx: 6, sw: 1.5 }) +
        term(420, 228, 500, [R('error[E0308]: mismatched types'), '  |     let d: i8 = x / y;', '  |            --   ^^^^^ expected `i8`, found `int`'])) +
      frag(2, mk(52, 366, 4) + rect(72 + 9.6, 352, 21 * 9.6, 22, 'sp', 0.22, { rx: 3 }) + rect(72 + 23 * 9.6, 352, 6 * 9.6, 22, 'ex', 0.28, { rx: 3 }) + mh(72, 370, "(c as u32 - '0' as u32) as u32", 16) +
        line(70, 430, 520, 430, 'sp', { sw: 2 }) + arr(110, 430, 64, 430, 'sp') + arr(480, 430, 526, 430, 'sp') + m(76, 418, 'int', { s: 14, c: 'sp' }) +
        line(250, 486, 520, 486, 'ex', { sw: 7 }) + m(76, 492, 'u32', { s: 14, c: 'ex' }) + t(250, 510, '0', { a: 'middle', s: 13, c: 'd' }) +
        arr(178, 380, 286, 424, 'sp', { dash: 1, sw: 2 }) + `<circle cx="290" cy="430" r="6" fill="${col('sp')}"/>` + t(304, 418, 'the inner subtraction: an int', { s: 13, c: 'sp' }) +
        arr(290, 437, 290, 479, 'ex', { sw: 2 }) + `<circle cx="290" cy="486" r="6" fill="${col('ex')}"/>` + t(300, 462, 'as u32: back onto u32', { s: 13, c: 'ex' }) +
        cap(40, 540, 'To promise a u32, say so.', { s: 15, c: 'i' })) +
      frag(3, `<circle cx="650" cy="452" r="56" fill="none" stroke="${col('s')}" stroke-width="3"/>` + `<circle cx="650" cy="396" r="5" fill="${col('a')}"/>` +
        t(650, 384, '0', { a: 'middle', s: 13, c: 'a' }) + `<circle cx="625" cy="402" r="4" fill="${col('d')}"/>` + t(598, 392, '255', { a: 'middle', s: 13, c: 'd' }) +
        path('M628 404 Q 636 396 645 396', 'a', { sw: 2.5 }) + m(650, 458, '+1 ⇒ 0', { a: 'middle', s: 14, c: 'a' }) +
        m(730, 402, 'add(3u8, 4u8) == 7u8', { s: 14 }) + check(918, 403, 'g', 18) + m(730, 434, 'add(255u8, 1u8) == 0u8', { s: 14 }) +
        t(730, 460, 'default {r|✗}   by (bit_vector) {g|✓}', { s: 14 }) +
        t(580, 520, 'add, sub, mul stay in their type, and wrap', { s: 15 }) + cap(580, 542, 'the default solver knows them only when nothing wraps', { s: 14 })) });

  add({ s: 4, ti: 'Bits', b: '9.5',
    tech: 'Top: assert(x & 0 == 0) for x: u8, ✗ with the default solver, ✓ by (bit_vector) (33_bits.rs). Step 1: eight bit cells for 1u8 (00000001), "<< 8u8", eight zero cells with the lost 1 dashed red just off the left end; assert((1u8 << 8u8) == 0u8) by (bit_vector) ✓; "no widening". Step 2: the same shift in blue exec code: possible bit shift underflow/overflow. Step 3: (-1i8) & 5i8 == 5i8 ✓ by (bit_vector), "width-independent, even for negatives"; gold "For bits, ask the bit-vector solver."',
    mo: ['x & 0 == 0: the default solver can’t; bit_vector can.', 'Shifting left stays in the type.', 'In running code, the same shift is an error.', '& | ^ ignore the width.'],
    vo: "Bit operators are where the default solver goes quiet. x and zero equals zero, for a u8: obvious, but the default solver can't prove it. Ask the bit-vector solver, and it's proved. {s1} Shifting left keeps the left operand's type: one, shifted left by eight in a u8, is zero. No widening. {s2} In running code, the same shift is an error. {s3} And, or and exclusive or are defined on the values, whatever the width, even for negatives. For bits, ask the bit-vector solver.",
    why: 'Bit operators: what they mean in a spec, and which solver knows it.',
    svg: () => {
      const cells = (x, y, bits, c = 'p') => bits.map((b, k) => box(x + k * 36, y, 32, 32, b === '1' ? 'a' : c, { l: b, lm: 1, ls: 16, fo: b === '1' ? 0.3 : 0.08, rx: 4 })).join('');
      return hd('Bits') + rs(40, 84, ['assert(x & 0 == 0);', 'assert(x & 0 == 0) by (bit_vector);'], { s: 16 }) +
        no(420, 84, 0, 16) + t(448, LY(84, 0, 16) + 5, 'default solver', { s: 14, c: 'd' }) + ok(420, 84, 1, 16) + t(448, LY(84, 1, 16) + 5, 'bit-vector solver', { s: 14, c: 'd' }) +
        cap(40, 184, 'x: u8 · the default solver treats & | ^ << >> as functions it knows nothing about', { s: 15 }) +
        frag(1, m(40, 252, '1u8', { s: 16 }) + cells(90, 230, '00000001'.split('')) + m(392, 252, '<< 8u8', { s: 16, c: 'a', w: 700 }) +
          box(506, 230, 32, 32, 'r', { l: '1', lm: 1, ls: 16, fo: 0.05, dash: 1, rx: 4 }) + cells(560, 230, '00000000'.split('')) + t(522, 282, 'off the end', { a: 'middle', s: 13, c: 'r' }) +
          rs(40, 300, ['assert((1u8 << 8u8) == 0u8) by (bit_vector);'], { s: 15 }) + ok(484, 300, 0, 15) + t(530, 326, 'no widening: << keeps the left operand’s type', { s: 15 })) +
        frag(2, rs(40, 366, ['fn shift_exec(x: u8) -> u8 {', '    x << 8u8', '}'], { s: 15, gut: 'eee' }) +
          term(40, 462, 440, [R('error: possible bit shift underflow/overflow'), '   |     x << 8u8', '   |     ^^^^^^^^'])) +
        frag(3, rs(520, 376, ['assert((-1i8) & 5i8 == 5i8) by (bit_vector);'], { s: 14 }) + ok(936, 376, 0, 14) +
          cap(520, 440, '& | ^ are defined on the values: width-independent, even for negatives', { s: 14 }) +
          t(520, 500, 'For bits, ask the bit-vector solver.', { s: 20, c: 'a', w: 700 }));
    } });

  const lane = (y, inp, op, out, oc) => pill(40, y - 15, inp, 'sp', { m: 1, s: 14 }) + arr(150, y, 196, y) + box(202, y - 17, 96, 34, 's', { l: op, lm: 1, ls: 14, fo: 0.15 }) + arr(302, y, 348, y) + pill(354, y - 15, out, oc, { m: 1, s: 14 });
  add({ s: 4, ti: 'Casts', b: '9.5',
    tech: 'Four lanes into "as" (32b_cast_split.rs). Lane 1: -3 as int → -3, "always exact". Step 1, lane 2: -1int as nat → "?"; ((-1int) as nat) >= 0 ✓, == 0 ✗; "unspecified, but still a nat". Step 2, lane 3: 0xD800 as char → "?", "outside the valid range: unspecified" (rule only, no code). Step 3, lane 4: 300u16 as u8 → 44 (a small dial); (300u16 as u8) == 44 ✗ with the default solver, and the terminal: assertion failed, note: recommendation not met: value may be out of range of the target type …. Step 4: by (bit_vector) ✓; inside the range (requires x < 256), (x as u8) == x ✓ with the default solver. Step 5: grey card: #[verifier::truncate] silences the note; the assertion still fails (99_truncate.rs). Truncation is offered only with bit_vector: in this version compute can\'t reduce it (production note).',
    mo: ['To int: always exact.', 'To nat: a negative gives some unknown nat.', 'To char: outside the range, unknown.', 'To u8: truncates, but the default solver doesn’t know it.', 'bit_vector knows; in range, nothing needed.', 'truncate silences the note, proves nothing.'],
    vo: "Casts with as work between all the integer types, int, nat and char. Casting to int is always exact. {s1} Casting a negative number to nat is unspecified: some nat, at least zero, but you can't prove which. {s2} Casting to char outside the valid range is unspecified too. {s3} Casting to a fixed-width type truncates: three hundred as a u8 is forty-four. That's defined, but the default solver doesn't know it, so this fails. {s4} The bit-vector solver proves it. And inside the range, a cast is exact. {s5} The verifier truncate attribute silences the note. It proves nothing.",
    why: 'One rule per cast target, and the one that needs a different solver.',
    svg: () => hd('Casts') + lane(110, '-3', 'as int', '-3', 'g') + t(470, 116, 'always exact', { s: 16, c: 'g', w: 700 }) +
      frag(1, lane(180, '-1int', 'as nat', '?', 'a') + m(470, 176, '((-1int) as nat) >= 0', { s: 14 }) + check(670, 177, 'g', 18) + m(470, 200, '((-1int) as nat) == 0', { s: 14 }) + cross(670, 201, 'r', 18) +
        t(700, 190, 'unspecified, but still a nat', { s: 14, c: 'd' })) +
      frag(2, lane(250, '0xD800', 'as char', '?', 'a') + t(470, 256, 'outside the valid range: unspecified', { s: 15, c: 'd' })) +
      frag(3, lane(320, '300u16', 'as u8', '44', 'ex') + m(470, 326, '(300u16 as u8) == 44', { s: 15 }) + cross(668, 327, 'r', 20) + t(684, 326, 'default', { s: 13, c: 'd' }) +
        term(40, 352, 920, [R('error: assertion failed'), DM('note: recommendation not met: value may be out of range of the target type …')])) +
      frag(4, m(760, 326, 'by (bit_vector)', { s: 15, c: 'pf' }) + check(910, 327, 'g', 20) +
        t(40, 458, 'Inside the range a cast is exact: with', { s: 16 }) + m(330, 458, 'requires x < 256,', { s: 15, c: 'sp' }) + m(500, 458, '(x as u8) == x', { s: 15 }) + check(650, 459, 'g', 20) +
        cap(670, 458, 'default solver', { s: 14 })) +
      frag(5, box(40, 492, 920, 46, 'k', { fo: 0.15 }) + m(58, 521, '#[verifier::truncate]', { s: 15, c: 'a' }) +
        t(262, 521, 'on the cast silences the note. The assertion still fails: it proves nothing.', { s: 15, c: 'd' })) });

  /* ============ S5 · Operators that are method calls ============ */
  const BAG = ['struct Bag { items: Vec<u64> }', '', 'impl Bag {', '    spec fn spec_has(&self, x: u64) -> bool {', '        self.items@.contains(x)', '    }', '    spec fn spec_index(&self, i: int) -> u64 {', '        self.items@[i]', '    }', '}'];
  const sugar = (y, expr, de, f) => frag(f, m(520, y, expr, { s: 17 }) + check(520 + expr.length * 10.2 + 18, y + 1, 'g', 20) + m(540, y + 26, '= ' + de, { s: 15, c: 'd' }));
  add({ s: 5, ti: 'Your type, the same operators', b: '9.6',
    tech: 'Left: struct Bag { items: Vec<u64> } with two short lilac spec methods, spec_has and spec_index. Right, one at a time, each operator with its desugaring sliding out beneath in grey: step 1 b has 9 = b.spec_has(9) ✓, b !has 8 = !b.spec_has(8) ✓; step 2 b[1] == 9 = b.spec_index(1) == 9 ✓ (a bag of 7 and 9; 24c_has_custom_nohint.rs, reordered so b[1] comes first; re-checked: 2 verified, 0 errors). Step 3: Celsius with a plain spec fn view (no View trait): t@ == 21 = t.view() == 21 for tenths 215 (24d). Step 4: gold caption; grey "in exec code, [] is still Rust’s indexing".',
    mo: ['A Bag with two spec methods.', 'has is spec_has.', '[] is spec_index.', '@ is view.', 'Give your type the method, it gets the operator.'],
    vo: "Some spec operators are method calls in disguise. Here's a Bag with two spec methods: spec_has and spec_index. {s1} b has nine is just b dot spec_has of nine, and not-has is its negation. {s2} Square brackets call spec_index, so b of one is nine. {s3} And the at sign calls view: give Celsius a view method returning whole degrees, and t at is twenty-one. {s4} They look like syntax, but they're found by ordinary method lookup. Give your type the method, and it gets the operator.",
    why: 'Demystifies @, [] and has: they are hooks any type can provide.',
    svg: () => hd('Operators that are method calls') + rs(40, 84, BAG, { s: 15, gut: '   ssssss ' }) +
      sugar(122, 'b has 9', 'b.spec_has(9)', 1) + sugar(186, 'b !has 8', '!b.spec_has(8)', 1) + sugar(260, 'b[1] == 9', 'b.spec_index(1) == 9', 2) +
      frag(3, rs(40, 350, ['struct Celsius { tenths: i32 }', 'impl Celsius {', '    spec fn view(&self) -> int { self.tenths / 10 }', '}'], { s: 14, gut: ' s s' }) +
        m(540, 384, 't@ == 21', { s: 17 }) + check(640, 385, 'g', 20) + m(560, 410, '= t.view() == 21', { s: 15, c: 'd' }) + cap(540, 438, 'tenths: 215 · no View trait needed', { s: 14 })) +
      frag(4, t(500, 492, 'Spelled like syntax, but they’re method calls.', { a: 'middle', s: 18, c: 'a', w: 700 }) +
        t(500, 518, 'Give your type the method, and it gets the operator.', { a: 'middle', s: 18, c: 'a', w: 700 }) + t(500, 546, 'in exec code, [] is still Rust’s indexing', { a: 'middle', s: 14, c: 'd' })) });

  const MCELL = (x, y, l, c) => box(x, y, 160, 32, c, { l, ls: 14, fo: 0.18, rx: 6 });
  add({ s: 5, ti: 'Two ways to match', b: '9.6',
    tech: 'Top: first_digit\'s ensures with marker 5 on matches and is (gold bars). A small table: columns x = None and x = Some(5). Step 1: x matches Some(v) && v > 3: None → "no match ⇒ false" (red), Some(5) → true. Step 2: x matches Some(v) ==> v > 3: None → "no match ⇒ true" (green), Some(5) → true (23_matches.rs, 3 verified). Step 3: is / !is chips: x is None ✓, x !is Some ✓, and x->0 == 5 on Some(5) ✓. Step 4: gold caption.',
    mo: ['Marker 5: matches and is.', 'matches … && : no match ⇒ false.', 'matches … ==> : no match ⇒ true.', 'is names the variant; -> reads a field.', 'Why first_digit’s contract holds on None.'],
    vo: "Marker five uses matches and is. Matches has two forms, which disagree when the pattern doesn't match. {s1} Matches, then and: on None, it's false. {s2} Matches, then implies: if x is a Some, its value is over three. On None, that's true. On Some five, both forms are true. {s3} Is just names the variant, and the thin arrow reads its field. {s4} The arrow form is why first_digit's contract holds when it finds nothing: if the result is a Some, the digit is under ten. If not, there's nothing to check.",
    why: 'The two readings of matches, and why the corner file uses the arrow one.',
    svg: () => hd('Two ways to match') + rs(40, 80, FP.FD.slice(1, 4), { s: 15 }) + tok(40, 80, 1, 10, 7, 'a', 15) + tok(40, 80, 2, 10, 2, 'a', 15) + mk(430, LY(80, 1, 15), 5) +
      cap(460, 120, 'from first_digit’s contract', { s: 14 }) +
      cap(40, 210, 'x: Option<int>', { s: 14 }) + m(620, 210, 'x = None', { a: 'middle', s: 15 }) + m(820, 210, 'x = Some(5)', { a: 'middle', s: 15 }) +
      frag(1, m(40, 254, 'x matches Some(v) && v > 3', { s: 16 }) + MCELL(540, 232, 'no match ⇒ false', 'r') + MCELL(740, 232, 'true', 'g')) +
      frag(2, m(40, 310, 'x matches Some(v) ==> v > 3', { s: 16 }) + MCELL(540, 288, 'no match ⇒ true', 'g') + MCELL(740, 288, 'true', 'g')) +
      frag(3, m(40, 384, 'x is None', { s: 16 }) + check(146, 385, 'g', 20) + m(220, 384, 'x !is Some', { s: 16 }) + check(336, 385, 'g', 20) +
        m(420, 384, 'x->0 == 5', { s: 16 }) + check(526, 385, 'g', 20) + cap(546, 384, 'on Some(5)', { s: 14 }) +
        cap(40, 414, 'is / !is name a variant, unqualified · -> reads that variant’s field', { s: 14 })) +
      frag(4, t(500, 480, 'The arrow form: if it’s a Some, then this holds. If not, there’s nothing to check.', { a: 'middle', s: 18, c: 'a', w: 700 }) +
        t(500, 510, 'That’s why first_digit’s contract holds when it finds no digit.', { a: 'middle', s: 16, c: 'd' })) });

  /* ============ S6 · Termination fine print ============ */
  const STAIR = [['8int => 4int', 'g'], ['8int => -2int', 'r'], ['x => x->0    x = Some(8int)', 'g'], ['s => s[2]', 'g'], ['s => s[1..3]', 'g'], ['s.push(1) => s', 'r']];
  const tread = (i) => { const x = 40 + i * 44, y = 150 + i * 44, [l, c] = STAIR[i];
    return line(x, y, x + 300, y, c === 'g' ? 'pf' : 'r', { sw: 3, dash: c === 'r' }) + m(x + 6, y - 9, l, { s: 15 }) + (c === 'g' ? check(x + 290, y - 8, 'g', 18) : cross(x + 290, y - 8, 'r', 18)); };
  add({ s: 6, ti: 'What “smaller” means', b: '9.7',
    tech: 'Top: decreases_to!(a => b), "a counts as bigger than b". Step 1: a staircase going down, one pair per tread (40_decreases_to.rs, 40b, 40d): 8int => 4int ✓; 8int => -2int ✗ (tread dashed: no step below 0); x => x->0 with x = Some(8int) ✓; s => s[2] ✓; s => s[1..3] ✓; and the rules on the right. Step 2: s.push(1) => s ✗ "not by length alone" (40e). Step 3: decreases_to!(12int, 8int, 1int => 12int, 4int, 50000int) ✓ with 8 and 4 circled: "first difference goes down; after that, anything goes". Step 4: the tuple form ✗ and the comma form ✓. The screen uses suffixed literals: unsuffixed ones are type errors in this version (40c).',
    mo: ['decreases_to: what “down” means.', 'Integers, fields, elements, subranges.', 'Not by length alone.', 'Lists: the first difference decides.', 'A tuple is one value, not a list.'],
    vo: "Decreases-to says what going down means, for a recursion measure. {s1} An integer decreases to a smaller one that's still at least zero, so eight to minus two fails. A datatype decreases to its fields, and a sequence to its elements and to strictly shorter subranges. {s2} But not by length alone: s with one more element pushed doesn't decrease to s. {s3} Lists compare in order: the first pair that differs must go down, and after that, anything goes. {s4} But bracket each side, and it's a tuple, one value, not a list. Then twenty, nine no longer decreases to eleven, fifteen.",
    why: 'The relation every decreases clause is checked against.',
    svg: () => hd('What “smaller” means') + m(40, 100, 'decreases_to!(a => b)', { s: 16, c: 'a', w: 700 }) + t(270, 100, 'a counts as bigger than b, for termination', { s: 15, c: 'd' }) +
      frag(1, [0, 1, 2, 3, 4].map(tread).join('') +
        t(620, 160, 'integers: down, but not below 0', { s: 15 }) + t(620, 190, 'a datatype → its fields', { s: 15 }) + t(620, 220, 'a Seq → its elements,', { s: 15 }) +
        t(620, 242, '  and strictly shorter subranges', { s: 15 }) + t(620, 272, 'a Vec → its view', { s: 15 })) +
      frag(2, tread(5) + t(570, 380, 'not by length alone', { s: 14, c: 'r' })) +
      frag(3, m(40, 430, 'decreases_to!(12int, 8int, 1int => 12int, 4int, 50000int)', { s: 15 }) + check(590, 431, 'g', 20) +
        rect(40 + 21 * 9 - 2, 414, 4 * 9 + 4, 22, 'a', 0, { rx: 6, sw: 2 }) + rect(40 + 42 * 9 - 2, 414, 4 * 9 + 4, 22, 'a', 0, { rx: 6, sw: 2 }) +
        cap(618, 422, 'the first difference goes down;', { s: 14 }) + cap(618, 440, 'after that, anything goes', { s: 14 })) +
      frag(4, m(40, 480, 'decreases_to!((20int, 9int) => (11int, 15int))', { s: 15 }) + cross(470, 481, 'r', 20) + cap(500, 480, 'a tuple is one value, not a list', { s: 14 }) +
        m(40, 518, 'decreases_to!(20int, 9int => 11int, 15int)', { s: 15 }) + check(434, 519, 'g', 20) + cap(500, 518, 'the comma list is compared in order', { s: 14 })) });

  const NX = n => 500 + n * 70;
  add({ s: 6, ti: 'Defined only where it ends', b: '9.7',
    tech: 'steps(n: int), decreases n, counting down to 0 (41_when_none.rs). Step 1: could not prove termination under steps(n - 1); on the integer line, red hops from -1 to -2, -3, … off the left edge. Step 2: when n >= 0 types in (41b_when.rs); the hops and the error fade; the right half of the line goes lilac "defined", the left half grey with an amber "?" "some unknown function"; "terminates ✓". Step 3: reveal_with_fuel(steps, 3); assert(steps(2) == 2) ✓; assert(steps(-1) == 1 + steps(-2)) ✗, with the note recommendation not met pointing at when n >= 0 (so when also acts as a recommends). Step 4: gold caption.',
    mo: ['steps counts down to zero.', 'Not provably terminating: below zero it never stops.', 'when n >= 0: defined only there.', 'Inside: values. Outside: unknown.', 'when buys termination with the values outside it.'],
    vo: "Here's a spec function that counts down to zero. {s1} Verus can't prove it terminates, and it's right: from minus one, it counts down forever. {s2} Add a when clause, n at least zero, and termination may assume it. The price: steps is only defined there. Below zero, it's some unknown function. {s3} So steps of two is two. But steps of minus one, in terms of steps of minus two? Not provable, with a note pointing at when, as if it were a recommends. {s4} When buys termination by giving up the values outside it.",
    why: 'The when clause: what it buys and what it costs.',
    svg: () => hd('Defined only where it ends') +
      rs(40, 80, ['spec fn steps(n: int) -> int', '    decreases n,', '+2    when n >= 0', '{', '    if n == 0 { 0 } else { 1 + steps(n - 1) }', '}'], { s: 15, gut: 'ssssss' }) +
      line(80, 300, 920, 300, 'd', { sw: 2 }) + [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(n => line(NX(n), 293, NX(n), 307, 'd', { sw: 1.5 }) + t(NX(n), 326, String(n), { a: 'middle', s: 13, c: 'd' })).join('') +
      frag(1, fragOut(2, term(520, 112, 440, [R('error: could not prove termination'), '   |     … 1 + steps(n - 1) }', '   |           ^^^^^^^^^^^^']) +
        [-1, -2, -3, -4].map(n => path(`M${NX(n)} 290 Q ${NX(n) - 35} 256 ${NX(n) - 62} 286`, 'r', { sw: 2 })).join('') + arr(NX(-5) - 4, 288, 88, 288, 'r', { sw: 2 }) +
        t(NX(-1), 252, 'steps(-1) → steps(-2) → …', { a: 'middle', s: 13, c: 'r' }))) +
      frag(2, line(80, 300, 496, 300, 'd', { sw: 8, op: 0.55 }) + line(500, 300, 920, 300, 'sp', { sw: 8 }) + t(290, 282, '?', { a: 'middle', s: 28, c: 'a', w: 800 }) +
        cap(290, 352, 'some unknown function', { a: 'middle', s: 14 }) + t(710, 352, 'defined', { a: 'middle', s: 14, c: 'sp', w: 700 }) +
        check(540, 150, 'g', 22) + t(560, 150, 'terminates', { s: 16, c: 'g', w: 700 })) +
      frag(3, rs(40, 380, ['reveal_with_fuel(steps, 3);', 'assert(steps(2) == 2);', 'assert(steps(-1) == 1 + steps(-2));'], { s: 15 }) + ok(404, 380, 1, 15) + no(404, 380, 2, 15) +
        term(460, 380, 500, [DM('note: recommendation not met'), '   |     when n >= 0', '   |          ------ recommendation not met', R('error: assertion failed')])) +
      frag(4, t(500, 528, 'when buys termination by giving up the values outside it.', { a: 'middle', s: 19, c: 'a', w: 700 })) });

  const FLA = ['spec fn floor_log2(n: u64) -> int', '    decreases n', '{', '    if n <= 1 {', '        0', '    } else {', '        proof {', '            assert(n > 1 ==> (n >> 1) < n)', '                by (bit_vector);', '        }', '        floor_log2(n >> 1) + 1', '    }', '}'];
  const FLB = ['spec fn floor_log2(n: u64) -> int', '    decreases n', '    via floor_log2_decreases_proof', '{', '    if n <= 1 { 0 } else { floor_log2(n >> 1) + 1 }', '}', '', '#[via_fn]', 'proof fn floor_log2_decreases_proof(n: u64) {', '    assert(n > 1 ==> (n >> 1) < n)', '        by (bit_vector);', '}'];
  add({ s: 6, ti: 'A proof that the measure shrinks', b: '9.7',
    tech: 'Top: floor_log2 on n >> 1 (42_floor_log2_plain.rs, if-else on one line; re-checked) with could not prove termination under floor_log2(n >> 1). Step 1: two fixes side by side (re-checked together: 5 verified, 0 errors): left, a teal proof { assert(n > 1 ==> (n >> 1) < n) by (bit_vector); } inside the lilac body (42b); right, the body clean with via floor_log2_decreases_proof and a separate teal #[via_fn] proof fn (42c). Step 2: both ✓. Step 3: the error fades; marker 6 on bit_len\'s "decreases n via bit_len_ends", and in red: an empty via function brings the error back (42d).',
    mo: ['The measure shrinks, but the solver can’t see it.', 'Two fixes: inline proof block, or via.', 'Both verify.', 'Marker 6: via keeps the proof out of the definition.'],
    vo: "Sometimes the measure does go down, but the solver can't see it. floor_log2 recurses on n shifted right by one, and the default solver doesn't know what a shift does. {s1} Two fixes. On the left, a proof block inside the body asks the bit-vector solver to show the shift is smaller. On the right, the body stays clean, and decreases names a via function: a proof function with the same parameters that does the same proof. {s2} Both verify. {s3} Marker six is that second form, in bit_len. Leave the via function empty, and the error comes back.",
    why: 'How to hand the termination checker the fact it is missing.',
    svg: () => hd('A proof that the measure shrinks') + rs(40, 80, ['spec fn floor_log2(n: u64) -> int', '    decreases n', '{', '    if n <= 1 { 0 } else { floor_log2(n >> 1) + 1 }', '}'], { s: 14, gut: 'sssss' }) +
      fragOut(3, term(540, 112, 420, [R('error: could not prove termination'), '   |     … floor_log2(n >> 1) + 1 }', '   |       ^^^^^^^^^^^^^^^^^^'])) +
      frag(1, rs(40, 244, FLA, { s: 14, gut: 'ssssssppppsss', title: 'a proof block in the body' }) + rs(470, 244, FLB, { s: 14, gut: 'ssssss ppppp', title: 'a via function' })) +
      frag(2, check(240, 237, 'g', 20) + check(580, 237, 'g', 20)) +
      frag(3, mk(552, 128, 6) + mh(572, 133, 'decreases n via bit_len_ends', 15) + cap(540, 166, 'the same pattern, in bit_len', { s: 14 }) +
        t(540, 190, 'empty the via function: the error comes back', { s: 14, c: 'r' })) });

  /* ============ S7 · Everything a signature can say ============ */
  const sigCard = (x, head, c, slots) => box(x, 112, 290, 182, 'k', { fo: 0.16 }) + rect(x + 1, 113, 288, 34, c, 0.2, { rx: 9 }) + mh(x + 14, 135, head, 15) +
    slots.map((s, j) => m(x + 18, 174 + j * 25, s, { s: 14, c: 'pf' })).join('');
  add({ s: 7, ti: 'The full card', b: '9.8',
    tech: 'Three signature cards, each slot labelled: exec fn (requires · ensures · returns · opens_invariants · no_unwind when …), proof fn (requires · ensures · decreases · by (bit_vector | …)), spec fn (recommends · decreases … when … via · open / closed · uninterp). Step 1: marker 7 on digit_value\'s returns, and "returns e = ensures result == e". Step 2: double with #[verifier::allow_in_spec] and returns (2 * x) as u16; a lilac spec fn quad calls it: quad(3) == 12 ✓ (50_returns.rs, returns on one line; re-checked: 3 verified). Step 3: the attribute struck out; quad goes red: cannot call function `double` with mode exec (50b).',
    mo: ['Every slot a signature can carry.', 'Marker 7: returns e is ensures result == e.', 'allow_in_spec: an exec fn usable in specs.', 'Without it: wrong mode.'],
    vo: "A signature can say more than requires and ensures. An exec function can also have returns, opens_invariants, and an unwind clause. A proof function adds decreases, and a choice of solver. A spec function takes recommends, decreases with when and via, open or closed, and can be uninterp. {s1} Marker seven is returns. Returns e is shorthand for: ensures the result equals e. {s2} With allow_in_spec, an exec function with returns can even be called from a spec, standing for its value. {s3} Without the attribute: wrong mode.",
    why: 'The full set of clauses, with the two that are new here.',
    svg: () => hd('Everything a signature can say') +
      sigCard(40, 'fn', 'ex', ['requires', 'ensures', 'returns', 'opens_invariants', 'no_unwind when …']) +
      sigCard(350, 'proof fn', 'pf', ['requires', 'ensures', 'decreases', 'by (bit_vector | …)']) +
      sigCard(660, 'spec fn', 'sp', ['recommends', 'decreases … when … via', 'open / closed', 'uninterp']) +
      frag(1, mk(52, 330, 7) + mh(72, 335, "returns (c as u32 - '0' as u32) as u32,", 15) + m(450, 335, 'returns e  =  ensures result == e', { s: 15, c: 'a', w: 700 })) +
      frag(2, rs(40, 370, ['#[verifier::allow_in_spec]', 'fn double(x: u8) -> u16', '    returns (2 * x) as u16,', '{', '    2 * (x as u16)', '}'], { s: 14, gut: 'eeeeee' }) +
        rs(340, 370, ['spec fn quad(x: u8) -> int {', '    2 * double(x)', '}'], { s: 14, gut: 'sss' }) + m(640, 400, 'quad(3) == 12', { s: 15 }) + check(780, 401, 'g', 20)) +
      frag(3, strike(40, 370, 0, 0, 26) + term(340, 462, 610, [R('error: cannot call function `double` with mode exec'), '   |     2 * double(x)', '   |         ^^^^^^^^^'])) });

  const GC = ['#[verifier::external_body]', 'fn bail()', '    ensures false,', '{ panic!("index out of bounds"); }', '', 'fn get(v: &Vec<u64>, i: usize) -> (res: u64)', '    ensures', '        i < v.len() && res == v@[i as int],', '    no_unwind when i < v.len()', '{', '    if i < v.len() { v[i] } else { bail(); 0 }', '}'];
  const door = (x, y, k = 1) => box(x, y, 220 * k, 100 * k, 'ex', { l: 'get(v, i)', lm: 1, ls: 17 * k }) +
    arr(x + 110 * k, y + 102 * k, x + 110 * k, y + 148 * k, 'g') + t(x + 122 * k, y + 132 * k, 'returns', { s: 14, c: 'g', w: 700 }) +
    arr(x + 222 * k, y + 50 * k, x + 290 * k, y + 50 * k, 'tr') + t(x + 256 * k, y + 38 * k, 'unwinds', { a: 'middle', s: 13, c: 'tr' });
  add({ s: 7, ti: 'Two ways out of a function', b: '9.8',
    tech: 'Heading, with marker 8 on digit_value\'s no_unwind. Step 1: a red flash of 51d_panic.rs: a plain panic! in verified code fails precondition not satisfied, failed precondition on false in vstd\'s spec of panic. Step 2: the flash fades; get and its trusted bail (51e_no_unwind_when_bail.rs, bail and get\'s if on one line each; re-checked) on the left; right, get drawn as a box with two exits: the bottom exit "returns", with the ensures painted on it; the side exit "unwinds", which leads only to bail() (orange, padlock, external_body); teal "side door shut when i < v.len()". Step 3: in a no_unwind caller with v.len() == 3: get(v, 1) ✓, get(v, 5) ✗, and the real error, cut: cannot show this call will not unwind … this condition needs to hold … call to get might unwind.',
    mo: ['Marker 8: no_unwind.', 'A plain panic! fails: panics must be unreachable.', 'get: ensures on the normal exit; unwinding only via trusted bail.', 'no_unwind callers: get(v, 1) yes, get(v, 5) no.'],
    vo: "Marker eight is no_unwind. A Rust function can leave in two ways: it returns, or it panics and unwinds. {s1} In verified code, a plain panic fails: Verus gives panic a precondition of false, so every panic must be proved unreachable. {s2} So a function that really may unwind goes through trusted code. get's ensures describes the normal exit. Out of range, it calls bail, a trusted function that ensures false, and unwinds. no_unwind when says: if the index is in range, the side door stays shut. {s3} So a no_unwind caller may call get of one, but not get of five.",
    why: 'Unwinding as a second exit, and what no_unwind promises about it.',
    svg: () => hd('Two ways out of a function') + mk(424, 44, 8) + mh(444, 50, 'no_unwind', 15) + cap(540, 50, 'digit_value never unwinds', { s: 14 }) +
      frag(1, fragOut(2, rs(40, 110, ['fn checked(i: usize, n: usize) {', '    if i >= n {', '        panic!("out of bounds");', '    }', '}'], { s: 14, gut: 'eeeee' }) + no(356, 110, 2) +
        term(40, 244, 440, [R('error: precondition not satisfied'), '    |         panic!("out of bounds");', '    ::: vstd/std_specs/core.rs', '    |         false,', '    |         ----- failed precondition']))) +
      frag(2, rs(40, 110, GC, { s: 14, gut: 'eeee eeeeeee' }) + trust(474, LY(110, 1) - 2, { l: 'trusted' }) +
        door(560, 130) + box(856, 162, 96, 36, 'tr', { l: 'bail()', lm: 1, ls: 14 }) + trust(870, 218, { l: 'external_body' }) +
        m(560, 302, 'ensures i < v.len() && …', { s: 13, c: 'sp' }) + m(560, 326, 'side door shut when i < v.len()', { s: 13, c: 'pf' })) +
      frag(3, t(560, 362, 'a no_unwind caller, v.len() == 3:', { s: 14, c: 'd' }) + m(560, 392, 'get(v, 1)', { s: 15 }) + check(660, 393, 'g', 20) +
        m(710, 392, 'get(v, 5)', { s: 15 }) + cross(810, 393, 'r', 20) +
        term(40, 410, 920, [R('error: cannot show this call will not unwind, in function marked `no_unwind`'), '   |     no_unwind when i < v.len()',
          '   |                    ----------- this condition needs to hold to show that the callee will not unwind', '   |     let y = get(v, 5);', '   |             ^^^^^^^^^ call to get might unwind'])) });
  add({ s: 7, ti: 'Your turn: after a call that can’t return', b: '9.8',
    tech: 'get\'s signature card (ensures, no_unwind when) above a caller with requires v.len() == 3 that calls get(v, 5) and then assert(false) (51f_pause_get.rs). Right: the two-exit drawing of get. Step 1: pause ring; cue "v has 3 elements. Does assert(false) verify?" Step 2: green ✓ "3 verified, 0 errors" beside assert(false); on the bottom exit the ensures filled in, "5 < 3", struck through in red; the side exit glows; captions. ' + PAUSE,
    mo: ['get(v, 5) on a three-element vector, then assert(false).', 'Does it verify?', 'Yes: get can’t return here, so the next line never runs.'],
    vo: "Your turn. get's ensures says the index is in range and the result is the element there. This caller has three elements, asks for element five, then asserts false. {s1} Does assert false verify? <gap 4> {s2} It does. get's ensures only describes the normal exit. If get returned here, five would be less than three. It isn't, so the next line never runs, and anything is true there. Mark the caller no_unwind, and Verus would reject the call instead.",
    why: 'Pause beat 2: what an ensures means for a function that may unwind.',
    svg: () => hd('Your turn') + rs(40, 80, ['fn get(v: &Vec<u64>, i: usize) -> (res: u64)', '    ensures', '        i < v.len() && res == v@[i as int],', '    no_unwind when i < v.len()'], { s: 15, gut: 'eeee' }) +
      rs(40, 206, ['fn caller(v: &Vec<u64>)', '    requires', '        v.len() == 3,', '{', '    let y = get(v, 5);', '    assert(false);', '}'], { s: 16, gut: 'eeeeeee' }) +
      door(560, 150) + box(856, 182, 96, 36, 'tr', { l: 'bail()', lm: 1, ls: 14 }) + trust(870, 238) +
      fragOut(2, m(560, 322, 'ensures i < v.len() && …', { s: 13, c: 'sp' })) +
      pause(1, 'v has 3 elements. Does assert(false) verify?', 500, 440, { s: 21 }) +
      frag(2, ok(300, 206, 5, 16) + m(330, LY(206, 5, 16) + 5, '3 verified, 0 errors', { s: 14, c: 'g' }) +
        m(560, 322, 'ensures 5 < 3 && …', { s: 15, c: 'r' }) + line(556, 317, 734, 317, 'r', { sw: 2.5 }) + rect(780, 182, 76, 36, 'tr', 0.25, { rx: 6 }) +
        t(500, 486, 'If get returned here, then 5 < 3. It can’t, so the next line never runs.', { a: 'middle', s: 17 }) +
        t(500, 520, 'An unreachable line can assert anything.', { a: 'middle', s: 18, c: 'a', w: 700 })) });

  add({ s: 7, ti: 'Inherited, and generic', b: '9.8',
    tech: 'Trait Scale (requires x < 100, ensures r >= x) and impl Scale for Twice adding ensures r == 2 * x (53_inherit.rs, clauses on one line; re-checked: 4 verified). Step 1: a concrete call on a Twice proves r == 20 ✓; through S: Scale only r >= 10 ✓. Step 2: "+ requires x < 50" ✗ and "+ no_unwind" ✗ on the impl, each with the real error cut (53b, 53c). Step 3: in a function marked opens_invariants none (52_opens_invariants.rs): quiet() ✓, proof { lemma(); } ✓, plain() ✗, f(1) on a closure ✗, "callee may open invariants that caller cannot"; caption on defaults. Step 4: grey caption on call_requires / call_ensures.',
    mo: ['A trait and an impl.', 'An impl may promise more.', 'It may never ask for more, or change how it exits.', 'opens_invariants: exec any, proof none.', 'Function values: call_requires and call_ensures.'],
    vo: "Traits add one more rule. Scale promises: given x under a hundred, the result is at least x. {s1} An impl may promise more. A direct call on a Twice gets exactly twenty; through a generic, only at least ten. {s2} But an impl can't ask for more: requires can only be inherited. Nor can it change how it exits. {s3} opens_invariants is similar: a function marked none can't call a plain exec function, which defaults to any, or a closure. {s4} And for function values, call_requires and call_ensures carry the contract.",
    why: 'The rules that keep a trait’s contract honest across impls and calls.',
    svg: () => hd('Inherited, and generic') +
      rs(40, 80, ['trait Scale {', '    fn scale(&self, x: u8) -> (r: u16)', '        requires x < 100,', '        ensures r >= x;', '}'], { s: 14 }) +
      rs(40, 214, ['impl Scale for Twice {', '    fn scale(&self, x: u8) -> (r: u16)', '        ensures r == 2 * x,', '    { 2 * (x as u16) }', '}'], { s: 14, gut: 'eeeee' }) + tok(40, 214, 2, 8, 19, 'g', 14, 0.2) +
      frag(1, t(430, 236, 'called on a Twice:', { s: 14, c: 'd' }) + m(430, 262, 'r == 20', { s: 16 }) + check(520, 263, 'g', 20) +
        t(430, 300, 'called through a generic S: Scale:', { s: 14, c: 'd' }) + m(430, 326, 'r >= 10', { s: 16 }) + check(520, 327, 'g', 20) +
        t(570, 262, 'may promise more', { s: 17, c: 'g', w: 700 })) +
      frag(2, m(40, 376, '+ requires x < 50', { s: 15 }) + cross(222, 377, 'r', 18) + m(244, 376, 'error: trait method implementation cannot declare `requires` clauses; …', { s: 13, c: 'r' }) +
        m(40, 406, '+ no_unwind', { s: 15 }) + cross(222, 407, 'r', 18) + m(244, 406, 'error: trait method implementation cannot declare an `unwind` specification; …', { s: 13, c: 'r' })) +
      frag(3, t(40, 448, 'in a function marked {pf|opens_invariants none}:', { s: 14, c: 'd' }) +
        m(40, 476, 'quiet()', { s: 15 }) + check(116, 477, 'g', 18) + m(150, 476, 'proof { lemma(); }', { s: 15 }) + check(320, 477, 'g', 18) +
        m(360, 476, 'plain()', { s: 15 }) + cross(436, 477, 'r', 18) + m(470, 476, 'f(1)', { s: 15 }) + cross(518, 477, 'r', 18) +
        m(546, 476, 'callee may open invariants that caller cannot', { s: 13, c: 'r' }) +
        cap(40, 502, 'exec defaults to any, proof to none; a call through a function value counts as any', { s: 14 })) +
      frag(4, cap(40, 538, 'function values: call_requires / call_ensures carry the contract (through a trait method, only as an implication)', { s: 14 })) });

  /* ============ S8 · Variable modes ============ */
  const ghostIcon = (x, y) => path(`M${x} ${y + 20} v-11 a10 10 0 0 1 20 0 v11 l-5 -4 l-5 4 l-5 -4 z`, 'pf', { fill: 'pf', fo: 0.15, sw: 2 }) + `<circle cx="${x + 7}" cy="${y + 8}" r="1.6" fill="${col('pf')}"/><circle cx="${x + 13}" cy="${y + 8}" r="1.6" fill="${col('pf')}"/>`;
  const MT = [['spec code', 'always', '–', '–'], ['proof code', 'default', 'if marked', '–'], ['exec code', 'let ghost', 'let tracked', 'default']];
  add({ s: 8, ti: 'Two kinds of ghost', b: '9.9',
    tech: 'Marker 9 on bit_len_ends\'s parameter n: "ghost, unless marked tracked". Step 1: a 3 × 3 table, rows spec / proof / exec code, columns ghost / tracked / exec variables. Step 2: a ghost (teal outline) and ghost_copies(t: Token) copying t twice ✓ (63c_ghost_copies.rs). Step 3: a teal coin "tracked: owned like a real value" and twice(tracked t: Token) consuming t twice ✗ with rustc\'s E0382 use of moved value (63_tracked_move.rs). Step 4: forge(t: Token) passing a ghost t to a tracked parameter ✗ expression has mode spec, expected mode proof (63b); gold caption.',
    mo: ['Marker 9: proof parameters are ghost.', 'Which modes live where.', 'Ghost: a fact, copied freely.', 'Tracked: owned, moved once.', 'A ghost can’t pose as tracked.'],
    vo: "Marker nine: in proof code, every variable is ghost unless you mark it tracked. {s1} Here are the modes, by the code a variable lives in. Only exec variables are compiled. {s2} Ghost and tracked are both erased. A ghost value is just a fact: copy it freely. {s3} A tracked value is checked for ownership like a real one. Consume it twice, and Rust stops you. {s4} And a ghost can't pass itself off as tracked. That's what lets a tracked value stand for a permission.",
    why: 'The two erased modes, and why the difference matters.',
    svg: () => hd('Two kinds of ghost') + mk(52, 90, 9) + mh(72, 95, 'proof fn bit_len_ends(n: u64)', 15) + cap(360, 95, 'this n is ghost, unless marked tracked', { s: 14 }) +
      frag(1, ['ghost', 'tracked', 'exec'].map((h, j) => t(232 + j * 90, 140, h, { a: 'middle', s: 14, c: j < 2 ? 'pf' : 'ex', w: 700 })).join('') +
        MT.map((r, i) => t(50, 174 + i * 34, r[0], { s: 15 }) + r.slice(1).map((c, j) => t(232 + j * 90, 174 + i * 34, c, { a: 'middle', s: 14, c: c === '–' ? 'd' : 'i' })).join('') +
          line(44, 184 + i * 34, 460, 184 + i * 34, 'k', { sw: 1 })).join('') + cap(50, 272, 'only exec variables exist in the compiled program', { s: 14 })) +
      frag(2, ghostIcon(520, 126) + t(552, 142, 'ghost: a fact. Copy it freely.', { s: 15, c: 'pf', w: 700 }) +
        rs(520, 156, ['proof fn ghost_copies(t: Token) {', '    let a = t;', '    let b = t;', '}'], { s: 14, gut: 'pppp' }) + ok(846, 156, 2)) +
      frag(3, `<circle cx="52" cy="312" r="10" fill="${col('pf')}" fill-opacity=".3" stroke="${col('pf')}" stroke-width="2"/>` + t(72, 318, 'tracked: owned, like a real value', { s: 15, c: 'pf', w: 700 }) +
        rs(40, 334, ['proof fn twice(tracked t: Token) {', '    consume(t);', '    consume(t);', '}'], { s: 14, gut: 'pppp' }) + no(372, 334, 2) +
        m(40, 460, 'error[E0382]: use of moved value: `t`', { s: 13, c: 'r' })) +
      frag(4, ghostIcon(520, 302) + t(552, 318, 'a ghost can’t pose as tracked', { s: 15, c: 'r', w: 700 }) +
        rs(520, 334, ['proof fn forge(t: Token) {', '    consume(t);', '}'], { s: 14, gut: 'ppp' }) + no(760, 334, 1) +
        m(520, 440, 'error: expression has mode spec, expected mode proof', { s: 13, c: 'r' }) +
        t(500, 516, 'Both are erased. A ghost is just a fact; a tracked value is something you own.', { a: 'middle', s: 18, c: 'a', w: 700 })) });

  const W1 = ['fn takes(x: u32, Ghost(bound): Ghost<int>)', '    requires', '        x < bound,', '{', '    assert(x + 1 <= bound);', '}'];
  const W2 = ['fn test_tracked_mut(Tracked(g): Tracked<&mut int>)', '    ensures', '        *final(g) == *old(g) + 1,', '{', '    proof { *g = *g + 1; }', '}'];
  add({ s: 8, ti: 'Crossing into exec code', b: '9.9',
    tech: 'Step 1: fn takes(x: u32, ghost bound: int) ✗ error: expected `:` (61_exec_param_ghost.rs). Step 2: the wrapped form, Ghost(bound): Ghost<int> under a lilac bar, requires x < bound, and the call takes(5, Ghost(10)) ✓ (62_wrappers.rs). Step 3: test_tracked_mut(Tracked(g): Tracked<&mut int>) with *final(g) == *old(g) + 1, and its caller seeing g == 11 ✓ (62, proof block on one line; re-checked: 5 verified). Step 4: let ghost mut x: assigned inside proof { } ✓, assigned outside ✗ cannot access spec-mode place in executable context (60_ghost_assign.rs, proof block on one line; re-checked); gold caption.',
    mo: ['Exec signatures carry only real values.', 'A ghost parameter doesn’t parse.', 'Wrap it: Ghost<int>.', 'Tracked<&mut int>, the same way.', 'let ghost: assign only in proof.'],
    vo: "Exec functions are compiled, so their parameters must be real values. {s1} A ghost parameter on an exec function doesn't even parse. {s2} Instead, wrap it: Ghost of bound, of type Ghost of int. The pattern unwraps it, and the caller passes Ghost of ten. {s3} Tracked values work the same way, even mutable references. {s4} And a let ghost variable can only be assigned inside a proof block. Running code only passes running values. Ghosts ride along in a box the compiler can erase.",
    why: 'How ghost and tracked data cross an exec signature.',
    svg: () => hd('Crossing into exec code') +
      frag(1, rs(40, 84, ['fn takes(x: u32, ghost bound: int)'], { s: 14, gut: 'e' }) + no(372, 84, 0) + m(40, 144, 'error: expected `:`  (at bound)', { s: 13, c: 'r' })) +
      frag(2, rs(40, 160, W1, { s: 14, gut: 'eeeeee' }) + tok(40, 160, 0, 17, 24, 'sp', 14, 0.25) + rs(40, 316, ['takes(5, Ghost(10));'], { s: 14, gut: 'e' }) + ok(256, 316, 0)) +
      frag(3, rs(470, 120, W2, { s: 14, gut: 'eeeepe' }) + tok(470, 120, 0, 20, 30, 'pf', 14, 0.22) +
        rs(470, 276, ['let tracked mut g = 10int;', 'test_tracked_mut(Tracked(&mut g));', 'assert(g == 11);'], { s: 14, gut: 'eee' }) + ok(806, 276, 2)) +
      frag(4, rs(40, 384, ['fn some_exec_fn() {', '    let ghost mut x = 5int;', '    proof { x = 7; }', '    x = 9;', '}'], { s: 14, gut: 'eeeee' }) + ok(314, 384, 2) + no(314, 384, 3) +
        m(340, 456, 'error: cannot access spec-mode place in executable context', { s: 13, c: 'r' }) +
        t(500, 540, 'Running code passes only running values. Ghosts ride along in a box the compiler erases.', { a: 'middle', s: 17, c: 'a', w: 700 })) });

  const CHEAT = [['proof', 'proof fn example(tracked x: X, y: Y)', 'proof { example(x, y); }'], ['proof', 'proof fn make() -> (tracked ret: (Tracked<X>, Ghost<Y>))', 'let tracked (Tracked(x), Ghost(y)) = make();'],
    ['exec', 'fn example_exec(Tracked(x): Tracked<X>, Ghost(y): Ghost<Y>)', 'example_exec(Tracked(x), Ghost(y));'], ['exec', 'fn f(Tracked(x): Tracked<&mut X>)', 'f(Tracked(&mut x));']];
  add({ s: 8, ti: 'The cheat sheet', b: '9.9',
    tech: 'One card per call pattern, a signature and its call, built row by row (all four checked together with X, Y as empty structs: 6 verified, 0 errors): proof fn example(tracked x: X, y: Y) / proof { example(x, y); }; proof fn make() -> (tracked ret: (Tracked<X>, Ghost<Y>)) / let tracked (Tracked(x), Ghost(y)) = make(); fn example_exec(Tracked(x): Tracked<X>, Ghost(y): Ghost<Y>) / example_exec(Tracked(x), Ghost(y)); fn f(Tracked(x): Tracked<&mut X>) / f(Tracked(&mut x)). A mode tag on each row. Step 4 adds the two-line legend. (A ghost keyword on a proof parameter doesn\'t parse in this version: proof parameters are ghost by default.) Meant to be paused on.',
    mo: ['Four patterns.', 'Proof fn: tracked x, ghost y.', 'Returning tracked and ghost together.', 'Exec fn: wrapped arguments.', 'Tracked &mut; lower-case declares, capitalised wraps.'],
    vo: "Here's the whole pattern on one card. {s1} A proof function takes a tracked x, and a y that's ghost by default. Call it from a proof block. {s2} A proof function can return a tracked and a ghost value together, and exec code unwraps them with let tracked. {s3} An exec function takes them wrapped, and its caller wraps them the same way. {s4} And a tracked mutable reference is passed as Tracked of ampersand-mut x. Lower-case tracked and ghost declare a mode. Capitalised Tracked and Ghost wrap and unwrap.",
    why: 'A reference card worth pausing on.',
    svg: () => hd('The cheat sheet') + CHEAT.map(([md, sig, call], j) => { const y = 80 + j * 96;
      return frag(j + 1, box(40, y, 830, 84, 'k', { fo: 0.16 }) + mode(780, y + 12, md, { w: 70 }) + mh(60, y + 32, sig, 15) + t(60, y + 64, 'call:', { s: 13, c: 'd' }) + mh(104, y + 64, call, 15)); }).join('') +
      frag(4, t(40, 486, 'lower-case {pf|tracked} / {pf|ghost}: declare a mode', { s: 18 }) + t(40, 518, 'capitalised {pf|Tracked(…)} / {pf|Ghost(…)}: wrap or unwrap a value', { s: 18 })) });

  /* ============ S9 · Running a spec ============ */
  const ES = ['exec_spec_verified! {', 'spec fn is_digit(c: char) -> bool {', "    '0' <= c && c <= '9'", '}', 'spec fn all_digits(s: Seq<char>) -> bool {', '    &&& s.len() > 0', '    &&& forall|i: usize| 0 <= i < s.len()', '            ==> is_digit(s[i as int])', '}', '}'];
  const FRAGS = ['integers and char (no int, nat)', 'bounded forall / exists', 'Seq → Vec', 'Map → HashMap', 'Set → HashSet', 'your structs and enums'];
  add({ s: 9, ti: 'A spec that runs', b: '9.10',
    tech: 'Left: is_digit and all_digits (lilac) inside exec_spec_verified! { … } (73_exec_spec_is_digit.rs; blank lines dropped, forall wrapped; re-checked: 3 verified). Step 1: a red flash of the chained form \'0\' <= c <= \'9\' (struck) with E0308 expected `bool`, found `char` (73a): "inside the macro, write chains out with &&". Step 2: generated, along these lines: blue fn exec_is_digit(c: char) -> (res: bool) and fn exec_all_digits(s: &[char]) -> (res: bool), each with a teal ensures res == … (deep_view). Step 3: main calls exec_all_digits(v.as_slice()) and asserts b == all_digits(v@) ✓, 3 verified, 0 errors. Step 4: the supported fragment as chips; gold caption.',
    mo: ['Two spec functions in exec_spec_verified!.', 'Chains must be split with &&.', 'Out come exec versions with ensures.', 'Running code calls them; proofs carry over.', 'The fragment.'],
    vo: "Specs never run, but a spec in a simple enough fragment can be turned into code. Here are is_digit and all_digits, inside exec_spec_verified. {s1} In this macro, a chained comparison is a type error, so write it with and. {s2} Out come exec versions, each with an ensures saying it equals the spec. {s3} Verus proves it, and running code can call them. {s4} The fragment covers fixed-width integers and chars, but not int or nat; bounded quantifiers; sequences, maps and sets; and your own types. Write it once as mathematics, and Verus writes the code.",
    why: 'Specs turned into checked, running code.',
    svg: () => hd('A spec that runs') + rs(40, 80, ES, { s: 14, gut: ' sss sssss ' }) +
      frag(1, rs(40, 322, ["'0' <= c <= '9'"], { s: 14 }) + strike(40, 322, 0, 0, 15) + no(210, 322, 0) +
        m(240, 336, 'error[E0308]: mismatched types', { s: 13, c: 'r' }) + m(240, 354, '… expected `bool`, found `char`', { s: 13, c: 'r' }) +
        cap(40, 388, 'inside the macro, write chains out with &&', { s: 14 })) +
      frag(2, arr(434, 190, 488, 190, 'a') + cap(500, 100, 'generated, along these lines:', { s: 14 }) +
        rs(500, 112, ['fn exec_is_digit(c: char) -> (res: bool)', '    ensures res == is_digit(c),'], { s: 14, gut: 'ep' }) +
        rs(500, 184, ['fn exec_all_digits(s: &[char]) -> (res: bool)', '    ensures res == all_digits(s.deep_view()),'], { s: 14, gut: 'ep' })) +
      frag(3, rs(500, 262, ["let v = vec!['4', '2'];", 'let b = exec_all_digits(v.as_slice());', 'assert(b == all_digits(v@));'], { s: 14, gut: 'eep' }) + ok(866, 262, 2) +
        m(500, 370, '3 verified, 0 errors', { s: 14, c: 'g' })) +
      frag(4, cap(40, 430, 'the fragment', { s: 14 }) + (() => { let x = 40, y = 442, s = ''; FRAGS.forEach(f => { const w = pill.width(f, 14); if (x + w > 960) { x = 40; y += 40; } s += pill(x, y, f, 'ok' === 'ok' ? 'g' : 'g', { s: 14, h: 30, fo: 0.1 }); x += w + 12; }); return s; })() +
        t(500, 546, 'Write it once as mathematics, and Verus writes the code and proves it matches.', { a: 'middle', s: 17, c: 'a', w: 700 })) });

  add({ s: 9, ti: 'Your turn: does the average overflow?', b: '9.10',
    tech: 'spec fn avg(x: u64, y: u64) -> u64 { ((x + y) / 2) as u64 } inside exec_spec_verified!, x + y under a lilac bar; "in the spec, x + y is an int: it can\'t overflow". Step 1: pause ring; cue "Does the generated exec_avg verify?" Step 2: red: possible arithmetic underflow/overflow under (x + y (71b_exec_spec_avg.rs; brace on the signature line, re-checked: 1 verified, 1 errors); a blue u64 segment with the generated x + y shooting off its end in red; gold caption. ' + PAUSE,
    mo: ['avg as a spec: no overflow possible.', 'Does the generated code verify?', 'No: the code adds real u64s.'],
    vo: "Your turn. Here's an average of two u64s, written as a spec. In a spec, x plus y is an int, so it can't overflow, and the cast brings the half back to a u64. {s1} Does the generated exec_avg verify? <gap 4> {s2} It doesn't: possible arithmetic overflow, right under x plus y. The generated code adds two real u64s, and their sum can run off the end. The spec can't overflow. The code it turns into can.",
    why: 'Pause beat 3: the gap between a spec and the code made from it.',
    svg: () => hd('Your turn') + rs(40, 90, ['exec_spec_verified! {', '', 'spec fn avg(x: u64, y: u64) -> u64 {', '    ((x + y) / 2) as u64', '}', '', '}'], { s: 17, gut: '  sss  ' }) + tok(40, 90, 3, 6, 5, 'sp', 17) +
      t(480, 150, 'in the spec, x + y is an int:', { s: 16 }) + t(480, 174, 'it can’t overflow', { s: 16, c: 'sp', w: 700 }) +
      pause(1, 'Does the generated exec_avg verify?', 700, 250, { s: 20 }) +
      frag(2, term(40, 304, 470, [R('error: possible arithmetic underflow/overflow'), '   |     ((x + y) / 2) as u64', '   |      ^^^^^^^']) +
        line(540, 400, 900, 400, 'ex', { sw: 7 }) + t(540, 424, '0', { a: 'middle', s: 13, c: 'd' }) + t(900, 424, 'u64::MAX', { a: 'middle', s: 13, c: 'd', m: 1 }) +
        arr(720, 384, 975, 384, 'r', { sw: 2.5 }) + t(720, 372, 'x + y in the generated code', { s: 13, c: 'r' }) +
        t(500, 486, 'The spec can’t overflow. The code it turns into can.', { a: 'middle', s: 20, c: 'a', w: 700 })) });

  add({ s: 9, ti: 'Recommends becomes requires', b: '9.10',
    tech: 'avg with recommends x + y <= u64::MAX typing in (71c_exec_spec_avg.rs: 2 verified). Step 1: generated, along these lines: fn exec_avg(x: u64, y: u64) -> (res: u64) with a teal requires x + y <= u64::MAX and ensures res == avg(x, y); terminal: 2 verified, 0 errors · exec_avg(3, 5) = 4 (71d). Step 2: exec_spec_unverified! with an orange padlock: the same avg runs, prints 4, then panics: attempt to add with overflow, exit 101, on exec_avg(u64::MAX, 1) (72_exec_spec_unverified.rs); gold caption. Step 3: grey strip, the other direction: #[verus_verify(dual_spec)].',
    mo: ['Say what the spec assumes.', 'recommends becomes the generated requires.', 'Unverified: runs, then panics.', 'The other direction: dual_spec.'],
    vo: "The fix is to say what the spec assumes. {s1} Give avg a recommends: x plus y fits in a u64. The generated function gets it as a requires, so every caller must show it. Now it verifies, and running it prints four. {s2} exec_spec_unverified makes the same function without the proof. It prints four, then panics on the largest u64 plus one. Unverified is for trying a spec on examples. Verified is for code you'll ship. {s3} And for the other direction, dual_spec gives an exec function a spec twin.",
    why: 'Where a spec’s assumptions go when it becomes code.',
    svg: () => hd('Recommends becomes requires') + rs(40, 80, ['exec_spec_verified! {', 'spec fn avg(x: u64, y: u64) -> u64', '+1    recommends', '+1        x + y <= u64::MAX,', '{', '    ((x + y) / 2) as u64', '}', '}'], { s: 15, gut: ' ssssss ' }) +
      frag(1, cap(430, 122, 'generated, along these lines:', { s: 14 }) + rs(430, 132, ['fn exec_avg(x: u64, y: u64) -> (res: u64)', '    requires x + y <= u64::MAX,', '    ensures res == avg(x, y),'], { s: 14, gut: 'epp' }) +
        tok(430, 132, 1, 4, 26, 'pf', 14, 0.22) + term(430, 226, 400, [GR('verification results:: 2 verified, 0 errors'), 'exec_avg(3, 5) = 4'])) +
      frag(2, rs(40, 316, ['exec_spec_unverified! {', 'spec fn avg(x: u64, y: u64) -> u64 {', '    ((x + y) / 2) as u64', '}', '}'], { s: 14, gut: ' sss ' }) + trust(52, 458, { l: 'trusted, not proved' }) +
        term(430, 316, 530, ['exec_avg(3, 5) = 4', R("thread 'main' panicked at …"), R('attempt to add with overflow'), DM('exit 101')]) + cap(430, 446, 'on exec_avg(u64::MAX, 1)', { s: 13 }) +
        t(500, 488, 'Unverified is for trying a spec on examples. Verified is for code you’ll ship.', { a: 'middle', s: 17, c: 'a', w: 700 })) +
      frag(3, box(40, 506, 920, 44, 'k', { fo: 0.15 }) + t(58, 534, 'the other direction:', { s: 15, c: 'd' }) + m(212, 534, '#[verus_verify(dual_spec)]', { s: 15, c: 'a' }) +
        t(470, 534, 'write exec code, get a spec twin', { s: 15 })) });

  /* ============ S10 · Verus without verus! ============ */
  add({ s: 10, ti: 'The same function, two spellings', b: '9.11',
    tech: 'Left, inside verus!: digit_value (requires and returns on one line each; no_unwind left out here) and first_digit\'s header with its matches ensures (re-checked: 2 verified). Step 1, right: the same code as plain Rust with the contract lifted into #[verus_spec(…)] / #[verus_spec(r => …)] above each signature; the bodies identical (84_verus_spec_digit.rs, 2 verified). Step 2: ✓ on both; gold caption. Step 3: two inserts: proof! { assert(s < 200); } and #[verus_spec(invariant …, decreases …)] on a while (80_verus_spec.rs, attribute on one line; re-checked: 2 verified), "loop attributes need #![feature(proc_macro_hygiene)]".',
    mo: ['Inside verus!.', 'The same, as plain Rust with an attribute.', 'Both verify; the function is plain Rust again.', 'proof! blocks and loop attributes.'],
    vo: "Everything so far lives inside the verus macro. There's another spelling. {s1} On the right, the same digit_value as plain Rust. The contract moves into a verus_spec attribute, and the body doesn't change. first_digit too, with r arrow naming the result. {s2} Both verify, and the function is plain Rust again, readable by any Rust tool. {s3} Inside a body, proof bang marks a proof block, and a loop takes its invariant in an attribute, which needs a nightly feature. It's a way to add verification to an existing project gradually.",
    why: 'Verification without changing a project’s syntax.',
    svg: () => hd('The same function, two spellings') + cap(40, 92, 'inside verus!', { s: 14, c: 'ex' }) +
      rs(40, 104, ['fn digit_value(c: char) -> u32', '    requires is_digit(c),', "    returns (c as u32 - '0' as u32) as u32,", '{', "    c as u32 - '0' as u32", '}'], { s: 14, gut: 'eeeeee' }) +
      rs(40, 270, FP.FD.slice(0, 3), { s: 14, gut: 'eee' }) + cap(40, 372, '… the same body', { s: 14 }) +
      frag(1, cap(510, 92, 'plain Rust, the contract in an attribute', { s: 14, c: 'ex' }) +
        rs(510, 104, ['#[verus_spec(', '    requires is_digit(c),', "    returns (c as u32 - '0' as u32) as u32,", ')]', 'fn digit_value(c: char) -> u32 {', "    c as u32 - '0' as u32", '}'], { s: 14, gut: 'ssss ee' }) +
        rs(510, 282, ['#[verus_spec(r =>', '    ensures', '        r matches Some(d) ==> d < 10,', ')]', 'fn first_digit(v: &Vec<char>) -> Option<u32> {'], { s: 14, gut: 'ssss ' })) +
      frag(2, check(146, 93, 'g', 18) + check(830, 93, 'g', 18) + t(40, 424, 'The function itself is plain Rust again: any Rust tool can read it.', { s: 17, c: 'a', w: 700 })) +
      frag(3, rs(40, 452, ['proof! { assert(s < 200); }'], { s: 14, gut: 'p' }) + cap(40, 514, 'a proof block in plain Rust', { s: 14 }) +
        rs(340, 452, ['#[verus_spec(invariant v.len() == i, i <= n, decreases n - i)]', 'while i < n {'], { s: 14, gut: 'se' }) +
        cap(340, 534, 'loop attributes need #![feature(proc_macro_hygiene)]', { s: 14 })) });

  const CM = ['#[verus_spec(sum =>', '    requires x < 100, y < 100,', '    ensures sum < 200,', ')]', 'fn add_small(x: u32, y: u32) -> u32 {', '    x + y', '}', '#[verus_spec]', 'fn thirty() -> u32 {', '    let s = add_small(10, 20);', '    proof! { assert(s < 200); }', '    s', '}', 'fn main() {', '    println!("thirty() = {}", thirty());', '}'];
  add({ s: 10, ti: 'Two builds, one file', b: '9.11',
    tech: 'Left: src/main.rs of a small cargo project: #[verus_spec] add_small and thirty() with a proof! block, and a plain main that prints (81_verus_spec_cargo_main.rs, clauses on one line; re-checked with verus: 2 verified). Step 1: terminal "cargo verus verify" → 2 verified, 0 errors. Step 2: terminal "cargo build", then ./target/debug/spec_attr → thirty() = 30; on the left the attribute lines and the proof! line dim (ghost erasure). Step 3: a card with the with-clause and proof_with! (83_verus_spec_with.rs, excerpt), "ghost arguments ride alongside; unverified callers see the original signature"; captions.',
    mo: ['One plain-Rust file.', 'cargo verus verify: verified.', 'cargo build: proof code erased; prints 30.', 'Ghost arguments; the usual mix.'],
    vo: "So one file builds two ways. {s1} cargo verus verify checks it: two verified, no errors. {s2} Plain cargo build compiles it with the ordinary toolchain, with the attributes and the proof block erased, and it prints thirty. Printing itself stays in unverified code. {s3} Ghost arguments ride alongside, with a with clause and proof_with, and callers that aren't verified see the original signature. Verus checks it. Cargo just builds it. The usual mix: verus_spec for exec code, and the verus macro for spec and proof.",
    why: 'Shows that the attribute form really is plain Rust to the compiler.',
    svg: () => hd('Two builds, one file') + rs(40, 80, CM, { s: 14, gut: 'ssssee eeeeeeeee', title: 'src/main.rs' }) +
      frag(1, term(420, 112, 540, ['$ cargo verus verify', '    Checking spec_attr v0.1.0', GR('verification results:: 2 verified, 0 errors')], { title: 'verify' })) +
      frag(2, term(420, 216, 540, ['$ cargo build', '    Finished `dev` profile …', '$ ./target/debug/spec_attr', 'thirty() = 30'], { title: 'plain build' }) +
        [0, 1, 2, 3, 7, 10].map(i => rect(44, 80 + 9 + i * 21 - 1, 343, 21, BG, 0.7)).join('') + cap(420, 346, 'in the plain build, the attributes and proof! are erased', { s: 14 })) +
      frag(3, rs(420, 372, ['with Tracked(y): Tracked<&mut int>, Ghost(w): Ghost<u32>', 'proof_with!{Tracked(&mut y), Ghost(0) => Ghost(z)}'], { s: 14, gut: 'pp' }) +
        cap(420, 456, 'ghost arguments ride alongside;', { s: 14 }) + cap(420, 476, 'unverified callers see the original signature', { s: 14 }) +
        t(40, 474, 'Verus checks it. Cargo just builds it.', { s: 19, c: 'a', w: 700 }) +
        cap(40, 540, 'the usual mix: #[verus_spec] for exec code, verus! for spec and proof functions', { s: 15 })) });

  /* ============ S11 · Attributes, and what isn’t supported ============ */
  const attr = (i, name, code, right, under) => { const y = 72 + i * 108;
    return box(40, y, 830, 98, 'k', { fo: 0.16 }) + m(56, y + 30, name, { s: 15, c: 'a', w: 700 }) + rs(220, y + 10, code, { s: 14 }) + (right || '') + (under ? under(y) : ''); };
  add({ s: 11, ti: 'Four attributes worth knowing', b: '9.12',
    tech: 'Four cards. Step 1, custom_err on a requires (90_custom_err.rs): withdraw(10, 20) ⇒ error: cannot withdraw more than the balance (the usual text is gone). Step 2, proof_note (90b): precondition not satisfied · failed precondition · note: REQ-7: no overdrafts. Step 3, global layout usize is size == 4 (91_global_usize.rs): x <= 0xffffffff ✗ without it (91b), ✓ with it; grey + small red: on this 64-bit build rustc then reports E0080 … does not have the expected size. Step 4, #[verifier::truncate] on a cast (99_truncate.rs): the note is gone, the assertion still ✗. Step 5: a strip naming the rest: prophetic · memoize · inline · rlimit(infinity) · all_triggers · allow_complex_invariants · assume_external_impl.',
    mo: ['Attributes worth knowing.', 'custom_err: your own error text.', 'proof_note: a note tied to a requirement.', 'global layout: sizes, checked against the machine.', 'truncate: silences, proves nothing.', 'The rest, by name.'],
    vo: "A few attributes are worth knowing by name. {s1} custom_err replaces the error message on a contract clause, in your users' words. {s2} proof_note keeps the message and adds a note, tying it to a requirement. {s3} global layout fixes a type's size. By default a usize might be thirty-two or sixty-four bits, so this assert fails; say four bytes, and it holds. Verus also checks the claim against the machine. {s4} verifier truncate silences the out-of-range note, and proves nothing. {s5} The rest you can look up when you need them.",
    why: 'The handful of attributes that change what you see or what is assumed.',
    svg: () => hd('Attributes worth knowing') +
      frag(1, attr(0, 'custom_err', ['#![verifier::custom_err("cannot withdraw more than the balance")]', 'amount <= balance,'], '',
        y => m(220, y + 90, 'withdraw(10, 20)  ⇒  error: cannot withdraw more than the balance', { s: 13, c: 'r' }))) +
      frag(2, attr(1, 'proof_note', ['#![verifier::proof_note("REQ-7: no overdrafts")]', 'amount <= balance,'], '',
        y => m(220, y + 90, 'error: precondition not satisfied … note: REQ-7: no overdrafts', { s: 13, c: 'r' }))) +
      frag(3, attr(2, 'global layout', ['global layout usize is size == 4;', 'assert(x <= 0xffffffff);  // x: usize'], t(620, 72 + 216 + 46, 'without it {r|✗}    with it {g|✓}', { s: 16 }),
        y => m(220, y + 90, 'on this 64-bit build: error[E0080] … does not have the expected size', { s: 13, c: 'd' }))) +
      frag(4, attr(3, 'truncate', ['let b = #[verifier::truncate] (x as u8);', 'assert(b == x % 256);'], t(620, 72 + 324 + 46, 'note gone, still {r|✗}', { s: 16 }),
        y => cap(220, y + 90, 'silences the out-of-range note; proves nothing', { s: 14 }))) +
      frag(5, m(40, 530, 'prophetic · memoize · inline · rlimit(infinity) · all_triggers · allow_complex_invariants · assume_external_impl', { s: 13, c: 'd' })) });

  const flow = (items, c, x0, y0, o = {}) => { let x = x0, y = y0, s = ''; items.forEach(f => { const w = pill.width(f, 13); if (x + w > 960) { x = x0; y += 36; } s += pill(x, y, f, c, { s: 13, h: 28, fo: 0.14 }); x += w + 10; }); return s; };
  const GREEN = ['functions & methods', 'structs', 'enums', 'traits', 'generics', 'lifetimes', 'closures', 'if / match / if let', 'loop / while', '&  &mut', 'Box  Rc  Arc', 'Vec', 'HashMap / HashSet', 'Option / Result', 'slices', 'arrays', 'strings', 'integer arithmetic', 'bitwise ops', 'macros'];
  const AMBER = ['for', 'iterators', 'closure types (no mutable captures)', 'dyn', 'floating point', 'raw pointers', 'const generics'];
  const nyCard = (x, title, code, errs) => box(x, 274, 295, 150, 'r', { fo: 0.06 }) + t(x + 14, 298, title, { s: 14, c: 'r', w: 700 }) + rs(x + 12, 308, [code], { s: 14 }) +
    errs.map((e, k) => m(x + 14, 372 + k * 17, e, { s: 13, c: e.startsWith('help') ? 'd' : 'r' })).join('');
  add({ s: 11, ti: 'Not yet', b: '9.12',
    tech: 'The supported-features table as a shelf of labelled pills, mostly green (supported). Step 1: amber pills for partly supported. Step 2: three red cards pulled forward, each with the real error cut: (x, y) = (y, x) → Verus does not currently support destructuring assignment (92_unsupported.rs); f: fn(u64) -> u64 → … function pointer types (92c); std::sync::Mutex::new(5u64) → `std::sync::poison::mutex::Mutex` is not supported, help: … external_type_specification (92g); red pills Pin · transmute · printing and I/O (through trusted code) · hardware intrinsics. Step 3: a union card (93_union.rs): reading u.y when u was built as x ✗ "the union must be in the correct variant". Async and Drop are not shown as unsupported: both verify in this version, though the table says otherwise.',
    mo: ['Most of the Rust you write.', 'Some of it partly.', 'Some not yet, each with a clear error.', 'Unions: checked by variant.'],
    vo: "Finally, where Verus stops. Most of the Rust you write is supported. {s1} Some of it only partly: for loops, iterators, trait objects, floats, raw pointers. {s2} And some isn't supported yet: destructuring assignment, function pointer types, the standard Mutex, though Verus suggests how to specify it, and printing, which stays in trusted code. {s3} Unions are supported, and checked by variant. When Verus doesn't support something, it says so before it proves anything.",
    why: 'An honest map of the edge of the supported language.',
    svg: () => hd('Not yet') + pill(300, 30, 'supported', 'g', { s: 13, h: 26 }) + pill(406, 30, 'partly', 'a', { s: 13, h: 26 }) + pill(490, 30, 'not yet', 'r', { s: 13, h: 26 }) +
      flow(GREEN, 'g', 40, 80) +
      frag(1, flow(AMBER, 'a', 40, 196)) +
      frag(2, nyCard(40, 'destructuring assignment', '(x, y) = (y, x);', ['error: Verus does not currently', 'support destructuring assignment']) +
        nyCard(345, 'function pointer types', 'f: fn(u64) -> u64', ['error: Verus does not currently', 'support function pointer types']) +
        nyCard(650, 'std::sync::Mutex', 'std::sync::Mutex::new(5u64)', ['`std::sync::poison::mutex::Mutex`', 'is not supported …', 'help: … external_type_specification']) +
        flow(['Pin', 'transmute', 'printing and I/O (through trusted code)', 'hardware intrinsics'], 'r', 40, 436)) +
      frag(3, box(40, 484, 920, 56, 'k', { fo: 0.16 }) + mh(56, 517, 'union U { x: u8, y: bool }', 15) + m(330, 517, 'u.y', { s: 15 }) + cross(372, 518, 'r', 18) +
        m(392, 517, 'requirement not met: … the union must be in the correct variant', { s: 13, c: 'r' })) });

  /* ============ S12 · One precise rule each ============ */
  const ruleCard = (x, y, n, title) => box(x, y, 455, 205, 'k', { fo: 0.16 }) + `<circle cx="${x + 22}" cy="${y + 24}" r="11" fill="${col('s')}"/>` + t(x + 22, y + 28.6, String(n), { a: 'middle', s: 13, c: '#16181d', w: 800 }) + t(x + 42, y + 30, title, { s: 16, w: 700 });
  add({ s: 12, ti: 'One precise rule each', b: '9.13',
    tech: 'Four cards, each one sentence. Step 1, choose is a function: two identical choose|x: int| big(x), a == b ✓ (95_choose_det.rs, with spec fn big(x) = x > 5). Step 2, specialist solvers start blind: assert(x * y <= 100) by (nonlinear_arith) ✗ despite the function\'s requires; with its own requires ✓ (97_nonlinear_requires.rs, requires on one line; re-checked). Step 3, a type invariant is checked after every write: shift_lo ✗ value may fail to meet its declared type invariant after assignment (98_type_inv.rs, compacted; re-checked). Step 4, trigger groups: forall|x: int| #![trigger f(x)] #![trigger g(x)] f(x) && g(x) ==> x > 0 ✓ (96b), drawn as two keys, each opening the lock alone. (The #[trigger(n)] form is rejected by this version\'s verus! macro; production note.)',
    mo: ['Four precise rules.', 'choose always gives the same value.', 'Specialist solvers see only what you hand them.', 'Type invariants: checked after every write.', 'Any one trigger group fires a quantifier.'],
    vo: "Last, four precise rules for features you'll use every day. {s1} choose is a function: the same choose always gives the same value, even when nothing satisfies it. {s2} Specialist solvers start blind: an assert by nonlinear arithmetic doesn't see the function's requires. Hand it the facts in its own requires. {s3} A type invariant is checked after every write to a field: bump lo, and it may pass hi. {s4} And a quantifier fires when any one of its trigger groups matches. Here, f of something is enough on its own, and so is g.",
    why: 'The rules that decide edge cases in features met every day.',
    svg: () => hd('One precise rule each') +
      frag(1, ruleCard(40, 112, 1, 'choose is a function') + rs(54, 152, ['let a = choose|x: int| big(x);', 'let b = choose|x: int| big(x);', 'assert(a == b);'], { s: 14 }) + ok(352, 152, 2) +
        cap(54, 266, 'same question, same answer, even when there’s none', { s: 14 }) + m(54, 296, 'spec fn big(x: int) -> bool { x > 5 }', { s: 13, c: 'd' })) +
      frag(2, ruleCard(505, 112, 2, 'specialist solvers start blind') + rs(519, 152, ['assert(x * y <= 100) by (nonlinear_arith);'], { s: 14 }) + no(918, 152, 0) +
        rs(519, 202, ['assert(x * y <= 100) by (nonlinear_arith)', '    requires 0 <= x <= 10, 0 <= y <= 10;'], { s: 14 }) + ok(918, 202, 0) +
        cap(519, 296, 'they see only what you hand them', { s: 14 })) +
      frag(3, ruleCard(40, 330, 3, 'a type invariant is checked after every write') +
        rs(54, 366, ['#[verifier::type_invariant]', 'spec fn inv(self) -> bool { self.lo <= self.hi }', 'fn shift_lo(&mut self) {', '    if self.lo < 255 { self.lo = self.lo + 1; }', '}'], { s: 14 }) +
        tok(54, 366, 3, 23, 20, 'r', 14, 0.25) + m(54, 510, 'error: value may fail to meet its declared type', { s: 13, c: 'r' }) + m(54, 527, '       invariant after assignment', { s: 13, c: 'r' })) +
      frag(4, ruleCard(505, 330, 4, 'any one trigger group fires it') + rs(519, 366, ['forall|x: int| #![trigger f(x)] #![trigger g(x)]', '    f(x) && g(x) ==> x > 0'], { s: 14 }) +
        [0, 1].map(k => { const x = 540 + k * 150, y = 470; return `<circle cx="${x}" cy="${y}" r="10" fill="none" stroke="${col('a')}" stroke-width="3"/>` + line(x + 10, y, x + 50, y, 'a', { sw: 3 }) + line(x + 42, y, x + 42, y + 9, 'a', { sw: 3 }) +
          m(x - 8, y + 34, k ? 'g(x)' : 'f(x)', { s: 14, c: 'a' }); }).join('') +
        rect(850, 452, 36, 30, 'g', 0.2, { rx: 4, sw: 2 }) + path('M856 452 v-8 a12 12 0 0 1 24 0 v8', 'g', { sw: 2.5 }) + t(848, 520, 'either key opens it', { a: 'middle', s: 13, c: 'd' })) });

  /* ============ S13 · Outro ============ */
  add({ s: 13, ti: 'The fine print, footnoted', b: '9.14',
    tech: 'The whole file returns, all nine markers lit. Step 1: it fades, and its nine marked lines come back as a footnote list, three at a time: a gold number, the line (15 px), and a three-word gloss in gold: (1) a char is a number · (2) &&& ends a forall · (3) <== reads backwards; step 2: (4) spec subtraction is int · (5) no match ⇒ true · (6) via proves it shrinks; step 3: (7) returns is ensures r == · (8) never the trapdoor · (9) proof variables are ghost. The thumbnail sits bottom-right.',
    mo: ['The file, every marker lit.', 'Footnotes 1–3.', 'Footnotes 4–6.', 'Footnotes 7–9.'],
    vo: "Back to the file. Every marked line now has a footnote. {s1} One: a char is a number. Two: the triple ampersand ends a forall. Three: the left arrow reads backwards. {s2} Four: subtraction in a spec gives an int. Five: no match means true. Six: via proves the measure shrinks. {s3} Seven: returns is ensures, result equals. Eight: never the trapdoor. And nine: proof variables are ghost.",
    why: 'Answers the cold open’s question line by line.',
    svg: () => fragOut(1, t(30, 42, 'Can you read every line?', { s: 22, w: 800 }) + fullFile({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 })) +
      [1, 2, 3].map(f => frag(f, (f === 1 ? hd('The fine print, footnoted') + mini(856, 470, [1, 2, 3, 4, 5, 6, 7, 8, 9]) : '') +
        [1, 2, 3].map(k => { const n = (f - 1) * 3 + k, y = 96 + (n - 1) * 46; return mk(60, y, n) + mh(90, y + 5, CODE[n], 15) + t(520, y + 5, GLOSS[n], { s: 18, c: 'a', w: 700 }); }).join(''))).join('') });

  const RECAP = [['Values', 'sp', 'in a spec, every type means a piece of mathematics;', '&mut, pointers and strings are equal only in the ways you can prove'],
    ['Expressions', 'a', 'the brackets are where precedence puts them;', 'forall reaches right until a &&& stops it'],
    ['Signatures', 'ex', 'returns, no_unwind when, opens_invariants;', 'an impl may promise more, but never ask for more'],
    ['Other spellings', 'g', 'exec_spec_verified! turns specs into checked code;', '#[verus_spec] keeps a function plain Rust']];
  add({ s: 13, ti: 'In short', b: '9.14',
    tech: 'Four recap rows, each with its colour chip, built one at a time: Values (lilac), Expressions (gold), Signatures (blue), Other spellings (green). Step 5: a green banner with the closing line, and the end card line "Verified Rust · video 9 of 9" under it; the thumbnail file with every marker lit, bottom-right.',
    mo: ['So, the fine print:', 'Values.', 'Expressions.', 'Signatures.', 'Other spellings.', 'Say exactly what the code must do.'],
    vo: "So, the fine print. {s1} Values: every type means a piece of mathematics, and references, pointers and strings are equal only in the ways you can prove. {s2} Expressions: the brackets are where precedence puts them, and forall reaches right until a triple ampersand stops it. {s3} Signatures: an impl may promise more, but never ask for more. {s4} Other spellings: exec_spec_verified turns specs into checked code, and verus_spec keeps a function plain Rust. {s5} Say exactly what the code must do, and let the solver check it for every input. Now you can read all of it.",
    why: 'The video in four lines, and the series’ one-line answer.',
    svg: () => hd('In short') + RECAP.map(([h, c, a, b], j) => { const y = 100 + j * 86;
      return frag(j + 1, rect(40, y - 14, 16, 16, c, 0.9, { rx: 3 }) + t(68, y, h, { s: 19, w: 700, c }) + t(68, y + 28, a, { s: 16 }) + t(68, y + 50, b, { s: 16, c: 'd' })); }).join('') +
      frag(5, box(40, 450, 800, 92, 'g', { fo: 0.1 }) + t(440, 486, 'Say exactly what the code must do, and let the solver check it.', { a: 'middle', s: 20, c: 'g', w: 700 }) +
        t(440, 522, 'Verified Rust · video 9 of 9', { a: 'middle', s: 15, c: 'd' }) + mini(866, 460, [1, 2, 3, 4, 5, 6, 7, 8, 9])) });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
