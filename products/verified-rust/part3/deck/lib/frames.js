/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from.
   Code on screen comes from the checked files in the part's scratch check folder; every snippet verifies as shown
   (or fails exactly as shown). Gold marks triggers and every term that matches one. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, check, cross, spark, ring, rs, tty, z3, verdict, mode, contract, col, n1 } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What to carry in', fam: 'in' },
    { id: 'S2', name: 'forall and exists', fam: 'sp' },
    { id: 'S3', name: 'Triggers', fam: 'a' },
    { id: 'S4', name: 'Valid and good triggers', fam: 'a' },
    { id: 'S5', name: 'Two variables, several triggers', fam: 'a' },
    { id: 'S6', name: 'Matching loops', fam: 'er' },
    { id: 'S7', name: 'exists and choose', fam: 'sp' },
    { id: 'S8', name: 'Proving forall, using exists', fam: 'pf' },
    { id: 'S9', name: 'Binary search', fam: 'ex' },
    { id: 'S10', name: 'broadcast', fam: 'pf' },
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
  const BG = '#111318', CB = '#1b1f27';
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const hd = (s, sub) => t(40, 50, s, { s: 24, w: 800 }) + (sub ? t(40 + s.length * 13.2 + 18, 50, sub, { s: 16, c: 'd' }) : '');
  const pause = (f, cue, cx = 500, cy = 470, s = 22) => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }) + t(cx, cy, cue, { a: 'middle', s, c: 'a', w: 700 }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.rx || 0}" fill="${col(c)}" fill-opacity="${fo}"${o.sw ? ` stroke="${col(o.sc || c)}" stroke-width="${o.sw}"` : ''}${o.dash ? ' stroke-dasharray="5 4"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const path = (d, c, o = {}) => `<path d="${d}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.2}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>`;
  const strip = l => l.replace(/^\+\d+/, '').replace(/^[a-z]{1,2}\|/, '');
  // centre y of line i of a code card drawn by rs(x, y, …, { s })
  const LY = (y, i, s = 14) => n1(y + 9 + i * s * 1.5 + s * 0.75);
  // where a substring sits in line i of a code card: { x1, x2, y1, y2, cx, cy }
  const at = (x, y, lines, i, sub, s = 14, nth = 0) => {
    const L = strip(lines[i]);
    let c = -1; for (let k = 0; k <= nth; k++) c = L.indexOf(sub, c + 1);
    if (c < 0) throw new Error(`at: "${sub}" not in line ${i}`);
    const x1 = x + 16 + c * s * 0.6, x2 = x1 + sub.length * s * 0.6, y1 = y + 9 + i * s * 1.5;
    return { x1, x2, y1, y2: y1 + s * 1.5, cx: (x1 + x2) / 2, cy: y1 + s * 0.75 };
  };
  // a gold box around a term in a code card (a trigger, or a term that matches one)
  const gb = (x, y, lines, i, sub, o = {}) => {
    const p = at(x, y, lines, i, sub, o.s || 14, o.n || 0);
    return rect(p.x1 - 3, p.y1 + 1, p.x2 - p.x1 + 6, p.y2 - p.y1 - 2, o.c || 'a', o.fo != null ? o.fo : 0.16, { rx: 4, sw: o.sw || 1.8, dash: o.dash });
  };
  // a red strike through line i of a code card
  const strike = (x, y, lines, i, s = 14) => { const L = strip(lines[i]), ind = L.length - L.trimStart().length; return line(x + 16 + ind * s * 0.6 - 4, LY(y, i, s), x + 16 + L.length * s * 0.6 + 4, LY(y, i, s), 'r', { sw: 2.5 }); };
  // cover line i of a code card and write a new line in its place
  const cl = (x, y, lines, i, str, s = 14) => {
    const w = rs.size(lines, s).w;
    return rect(x + 8, y + 9 + i * s * 1.5 - 1, w - 16, s * 1.5, CB, 1) +
      `<text x="${x + 16}" y="${n1(y + 9 + s + i * s * 1.5)}" font-size="${s}" class="mono" xml:space="preserve" fill="${col('i')}">${D.hl(str)}</text>`;
  };
  // the trigger as a rubber stamp: a gold face with the pattern, a neck and a knob; (cx, cy) is the face's centre
  const stp = (cx, cy, face, o = {}) => {
    const s = o.s || 16, c = o.c || 'a', w = face.length * s * 0.6 + 26, h = s * 1.9, hw = Math.max(24, w * 0.28);
    return `<g class="stp"${o.op != null ? ` opacity="${o.op}"` : ''}>` +
      rect(cx - hw / 2, cy - h / 2 - 15, hw, 15, c, 0.3, { rx: 3 }) +
      `<ellipse cx="${n1(cx)}" cy="${n1(cy - h / 2 - 23)}" rx="${n1(hw * 0.72)}" ry="9" fill="${col(c)}" fill-opacity=".45"/>` +
      rect(cx - w / 2, cy - h / 2, w, h, c, 0.12, { rx: 6, sw: 2.5 }) +
      t(cx, n1(cy + s * 0.36), face, { a: 'middle', s, m: 1, c, w: 700 }) +
      (o.l ? t(cx, n1(cy + h / 2 + 19), o.l, { a: 'middle', s: o.ls || 13, c: o.lc || 'd' }) : '') + '</g>';
  };
  stp.w = (face, s = 16) => face.length * s * 0.6 + 26;
  // an instance card: one fact the solver made from a quantifier
  const ic = (x, y, s, o = {}) => {
    const fs = o.s || 14, w = o.w || s.length * fs * 0.6 + 24, h = fs * 2.1;
    return box(x, y, w, h, o.c || 'a', { fo: o.fo != null ? o.fo : 0.1, rx: 6, op: o.op, dash: o.dash }) + t(x + 12, n1(y + h / 2 + fs * 0.36), s, { s: fs, m: 1, c: o.tc || 'i', op: o.op });
  };
  ic.w = (s, fs = 14) => s.length * fs * 0.6 + 24;
  // a row of sequence cells; o.cs colours per cell, o.w width, o.gap
  const cells = (x, y, labels, o = {}) => {
    const w = o.w || 56, h = o.h || 38, gp = o.gap != null ? o.gap : 6, fs = o.s || 15;
    return labels.map((l, i) => {
      const c = (o.cs && o.cs[i]) || 'k';
      return box(x + i * (w + gp), y, w, h, c, { fo: c === 'k' ? 0.05 : 0.2, rx: 6, sw: c === 'k' ? 1.5 : 2 }) +
        t(n1(x + i * (w + gp) + w / 2), n1(y + h / 2 + fs * 0.36), l, { a: 'middle', s: fs, m: 1, c: (o.tc && o.tc[i]) || 'i' });
    }).join('');
  };
  const cx = (x, i, w = 56, gp = 6) => x + i * (w + gp) + w / 2;
  // a terminal sized to its rows (13 px mono)
  const ttyH = (n, s = 13) => n1(30 + n * s * 1.45 + 8);
  const et = (x, y, w, rows, o = {}) => tty(x, y, w, ttyH(rows.length, o.s || 13), rows, { s: 13, ...o });
  const R = s => [[s, 'r']], GR = s => [[s, 'g']], DM = s => [[s, 'd']];
  const NOTE = s => [['note:', 'a'], [s, 'p']];
  const WARN = s => [['warning:', 'a'], [s, 'p']];
  const ok = (x, y, l = 'verified', o = {}) => verdict(x, y, 'unsat', { l, ...o });
  const bad = (x, y, l = 'assertion failed', o = {}) => verdict(x, y, 'sat', { l, ...o });
  const blank = (x, y, w, h) => rect(x, y, w, h, BG, 1);
  const known = (x1, x2, y, l = 'known facts') => line(x1, y, x2, y, 's', { sw: 3 }) + t(x1, y + 20, l, { s: 13, c: 's' });
  // a ghost token: a teal disc holding a name, with a tag under it
  const token = (x, y, name, tag, o = {}) => `<circle cx="${x}" cy="${y}" r="${o.r || 38}" fill="${col(o.c || 'pf')}" fill-opacity=".14" stroke="${col(o.c || 'pf')}" stroke-width="2.5"${o.dash ? ' stroke-dasharray="5 4"' : ''}/>` +
    t(x, y + 5, name, { a: 'middle', s: 13, m: 1, c: o.c || 'pf', w: 700 }) + (tag ? t(x, y + (o.r || 38) + 22, tag, { a: 'middle', s: 14, m: 1, c: o.tc || 'g' }) : '');
  // the exists as a bag of witnesses
  const bag = (x, y, w, h, label, o = {}) => path(`M${x + w * 0.12} ${y + h * 0.18} Q${x - w * 0.06} ${y + h} ${x + w / 2} ${y + h} Q${x + w * 1.06} ${y + h} ${x + w * 0.88} ${y + h * 0.18} Z`, o.c || 's', { fill: o.c || 's', fo: 0.12, dash: o.dash }) +
    path(`M${x + w * 0.1} ${y + h * 0.16} Q${x + w / 2} ${y + h * 0.04} ${x + w * 0.9} ${y + h * 0.16}`, o.c || 's', { sw: 3 }) +
    (label ? t(x + w / 2, y + h * 0.62, label, { a: 'middle', s: o.s || 13, m: 1, c: 'i' }) : '');
  // a little car (for "fix the car, don't push it")
  const car = (x, y, c = 's') => path(`M${x} ${y + 26} V${y + 12} H${x + 14} L${x + 26} ${y} H${x + 54} L${x + 66} ${y + 12} H${x + 80} V${y + 26} Z`, c, { fill: c, fo: 0.15 }) +
    `<circle cx="${x + 18}" cy="${y + 28}" r="8" fill="${BG}" stroke="${col(c)}" stroke-width="2.5"/><circle cx="${x + 62}" cy="${y + 28}" r="8" fill="${BG}" stroke="${col(c)}" stroke-width="2.5"/>`;

  /* ---------------- shared code ---------------- */
  const SROW = ['s[0]', 's[1]', 's[2]', 's[3]', 's[4]'];
  const FA = 'forall|i: int| 0 <= i < s.len() ==> #[trigger] is_even(s[i]),';
  const VALS = ['3', '8', '15', '21', '30', '42', '57', '64'];

  /* ============ S0 · Cold open ============ */
  const C1 = ['spec fn is_even(i: int) -> bool {', '    i % 2 == 0', '}', '', 'proof fn test_use_forall(s: Seq<int>)', '    requires', '        5 <= s.len(),', '        ' + FA, '{', '+1    assert(is_even(s[3]));', '}'];
  add({ s: 0, ti: 'Same fact, two answers', b: '3.1',
    tech: 'Lilac is_even one-liner over a teal proof fn whose requires holds the forall (with its #[trigger]). Below, five cells s[0]…s[4], each tagged "even". Step 1: assert(is_even(s[3])) types in; green ✓ and a VERIFIED stamp. Step 2: the line is replaced by assert(s[3] % 2 == 0); a card "by definition: is_even(x) is x % 2 == 0"; the stamp turns red FAILED; a terminal with the real error. Step 3: the caption.',
    mo: ['Every element of s is even.', 'is_even(s[3]): verified.', 's[3] % 2 == 0: assertion failed.', 'Same fact; Verus says no.'],
    vo: "Here's a sequence of integers, s, with at least five elements, and a promise: for every index i in range, s of i is even. {s1} So element three is even. Verus agrees: verified. {s2} Now say the same thing another way. Is even is defined as x mod 2 equals 0, so s of 3 mod 2 equals 0 is exactly the same fact. Verus says: assertion failed. {s3} Same fact. The definition says so. Verus says no. Nothing is broken; this is how the solver works, and once you see why, you can make it work for you.",
    why: 'The puzzle the whole video answers, on the smallest example that shows it.',
    svg: () => hd('Same fact, two answers') + rs(40, 72, C1, { s: 15, gut: 'sss ppppppp' }) +
      cells(40, 372, SROW, { w: 64, cs: ['g', 'g', 'g', 'g', 'g'] }) + SROW.map((_, i) => t(cx(40, i, 64), 432, 'even', { a: 'middle', s: 13, c: 'g' })).join('') +
      cap(40, 466, 'every element of s is even') +
      frag(1, ok(730, LY(72, 9, 15) + 6) + stamp(830, 170, 'VERIFIED', 'g', { s: 22 })) +
      frag(2, cl(40, 72, C1, 9, '    assert(s[3] % 2 == 0);', 15) + blank(715, 280, 245, 32) + bad(730, LY(72, 9, 15) + 6) +
        blank(740, 130, 190, 80) + stamp(830, 170, 'FAILED', 'r', { s: 22 }) +
        box(728, 222, 232, 50, 'sp', { fo: 0.08, rx: 8 }) + t(740, 240, 'by definition', { s: 13, c: 'd' }) + t(740, 262, 'is_even(x): x % 2 == 0', { s: 14, m: 1, c: 'sp' }) +
        et(420, 362, 540, [R('error: assertion failed'), '12 |     assert(s[3] % 2 == 0);', R('   |            ^^^^^^^^^^^^^ assertion failed'), 'verification results:: 1 verified, 1 errors'])) +
      frag(3, t(500, 525, 'Same fact. The definition says so. Verus says no.', { a: 'middle', s: 22, w: 700 })) });

  add({ s: 0, ti: 'Title card', b: '3.1',
    tech: 'A faint field of 25 instance cards is_even(s[-4]) … is_even(s[20]), all grey. Step 1: the card for s[3] lights gold, "the one your proof points at". Step 2: a dark band and the title, with the series line.',
    mo: ['A forall: infinitely many facts.', 'The solver uses the ones your proof points at.', 'What the Solver Sees.'],
    vo: "A forall holds infinitely many facts, one for every value of i. The solver can't use them all. {s1} So it uses only the ones that something in your proof points at. {s2} This video is about how that pointing works: which instances the solver actually sees, and how to make it see the one you need, on purpose.",
    why: 'States the one idea, then the title.',
    svg: () => {
      let field = '';
      for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
        const k = r * 5 + c - 4;
        field += ic(60 + c * 178, 100 + r * 84, `is_even(s[${k}])`, { c: 'd', op: k === 3 ? 0 : 0.3, s: 15 });
      }
      return field +
        frag(1, ic(60 + 2 * 178, 184, 'is_even(s[3])', { c: 'a', s: 15, fo: 0.2 }) + t(60 + 2 * 178 + 70, 238, 'the one your proof points at', { a: 'middle', s: 15, c: 'a', w: 600 })) +
        frag(2, rect(0, 252, 1000, 150, BG, 0.96) + t(500, 330, 'What the Solver Sees', { a: 'middle', s: 58, w: 800 }) + t(500, 370, 'Verified Rust · video 3 of 9', { a: 'middle', s: 18, c: 'd' }));
    } });

  /* ============ S1 · What to carry in ============ */
  add({ s: 1, ti: 'What to carry in', b: '3.2',
    tech: 'Four tiles build in turn. (1) Contracts: binary_search’s contract card, "callers promise" by requires, "the function promises" by ensures. (2) Three modes: spec / proof / exec pills with one-line glosses; ghost; a lemma. (3) Sequences: five cells with s[2] lit, s.len(), and a Vec read as a sequence in a spec. (4) a ==> b: "if a, then b", true whenever a is false.',
    mo: ['What the rest relies on.', 'Contracts.', 'Three modes.', 'Sequences.', '==> : if, then.'],
    vo: "Four things this video leans on. {s1} Contracts. A function carries a card: requires on top, what callers must promise; ensures below, what the function promises back. The body may assume the requires. {s2} Three modes. Spec code says what's true, proof code says why, exec code does the work. Spec and proof are ghost: checked, then erased. A proof function is a lemma: call it, and its ensures becomes a fact. {s3} Sequences. A sequence is a mathematical list: s of i is one element, s dot len its length. In a spec, v of i reads a Vec as a plain sequence. {s4} And implies. a implies b means: if a, then b, and it's true whenever a is false. So a statement about indexes in range says nothing about indexes out of range.",
    why: 'A refresher, so the video stands alone.',
    svg: () => hd('What to carry in') +
      frag(1, box(40, 76, 500, 228, 'sp', { fo: 0.03 }) + t(56, 102, 'Contracts', { s: 18, w: 800, c: 'sp' }) +
        contract(56, 116, 'fn binary_search(v: &Vec<u64>, k: u64) -> (r: usize)', ['forall|i: int, j: int| … v[i] <= v[j]', 'exists|i: int| … k == v[i]'], ['r < v.len()', 'k == v[r as int]'], { s: 14, w: 468 }) +
        t(516, 167, 'what callers promise', { a: 'end', s: 13, c: 'd' }) + t(516, 234, 'what the function promises', { a: 'end', s: 13, c: 'd' })) +
      frag(2, box(560, 112, 400, 192, 'pf', { fo: 0.03 }) + t(576, 138, 'Three modes', { s: 18, w: 800, c: 'pf' }) +
        mode(576, 150, 'spec', { w: 66 }) + t(656, 167, 'what’s true', { s: 15 }) + mode(576, 182, 'proof', { w: 66 }) + t(656, 199, 'why it’s true', { s: 15 }) +
        mode(576, 214, 'exec', { w: 66 }) + t(656, 231, 'does the work', { s: 15 }) +
        t(576, 264, 'spec and proof are ghost: checked, then erased', { s: 14, c: 'd' }) + t(576, 288, 'a proof fn is a lemma: its ensures is a fact', { s: 14, c: 'd' })) +
      frag(3, box(40, 316, 500, 228, 'sp', { fo: 0.03 }) + t(56, 342, 'Sequences', { s: 18, w: 800, c: 'sp' }) +
        cells(56, 360, SROW, { w: 64, cs: ['k', 'k', 'sp', 'k', 'k'] }) + t(cx(56, 2, 64), 420, 'one element', { a: 'middle', s: 13, c: 'sp' }) +
        t(300, 420, 's.len() == 5', { s: 15, m: 1 }) +
        t(56, 466, 'v: Vec<u64>', { s: 15, m: 1, c: 'ex' }) + t(180, 466, 'in a spec, v[i] reads the vector', { s: 15 }) + t(180, 490, 'as a plain sequence of its elements', { s: 15, c: 'd' }) +
        t(56, 524, 'Seq<int>: a mathematical list, no overflow, any length', { s: 13, c: 'd' })) +
      frag(4, box(560, 316, 400, 228, 'pf', { fo: 0.03 }) + t(576, 342, 'Implies', { s: 18, w: 800, c: 'pf' }) +
        t(576, 392, 'a ==> b', { s: 28, m: 1, w: 700 }) + t(576, 424, 'if a, then b', { s: 17 }) + t(576, 448, 'true whenever a is false', { s: 15, c: 'd' }) +
        t(576, 492, '0 <= i < s.len() ==> …', { s: 15, m: 1 }) + t(576, 516, 'says nothing about i out of range', { s: 14, c: 'd' })) });

  /* ============ S2 · forall and exists ============ */
  const C4a = ['requires', '    s.len() == 5,', '    is_even(s[0]),', '    is_even(s[1]),', '    is_even(s[2]),', '    is_even(s[3]),', '    is_even(s[4]),'];
  const C4b = ['spec fn all_evens(s: Seq<int>) -> bool', '    decreases s.len(),', '{', '    if s.len() == 0 {', '        true', '    } else {', '        is_even(s.last())', '            && all_evens(s.drop_last())', '    }', '}'];
  const C4c = ['assert(is_even(s[3])) by {', '    reveal_with_fuel(all_evens, 2);', '}'];
  add({ s: 2, ti: 'Three ways to say “all even”', b: '3.3',
    tech: 'Three columns build. (1) Five requires lines, is_even(s[0]) … is_even(s[4]) (each once), and an amber stamp LENGTH 5 ONLY. (2) Lilac recursive all_evens; below it assert … by { reveal_with_fuel(all_evens, 2); } and a cell row where s[4] and s[3] light teal (two unfoldings from the end) and s[0] stays grey with "?"; caption on fuel. (3) One forall, "one statement, any length".',
    mo: ['How do you say every element is even?', 'A line per element: length 5 only.', 'Recursion: proofs pay in fuel.', 'One forall: any length.'],
    vo: "How would you say that every element of s is even? {s1} One way: a requires line per element. That works, but only for exactly five. {s2} Another: a recursive spec function. The last element is even, and so is everything before it. Any length, but every proof about it pays, in fuel or induction. Unfolding twice from the end reaches s of 4 and s of 3; element zero would need five. {s3} The third way is one statement: for every i in range, s of i is even. Any length, no unfolding. That's a forall, and the rest of this video is about how the solver uses one.",
    why: 'Motivates forall by comparison with what a Rust programmer would try first.',
    svg: () => hd('Three ways to say “all even”') +
      frag(1, t(40, 98, '1 · a line per element', { s: 16, w: 700 }) + rs(40, 112, C4a, { s: 14, gut: 'ssssss s' }) + stamp(130, 322, 'LENGTH 5 ONLY', 'a', { s: 15 })) +
      frag(2, t(260, 98, '2 · recursion', { s: 16, w: 700 }) + rs(260, 112, C4b, { s: 14, gut: 'ssssssssss' }) +
        rs(260, 352, C4c, { s: 14, gut: 'ppp' }) +
        cells(260, 446, SROW, { w: 54, h: 34, s: 14, cs: ['k', 'k', 'k', 'pf', 'pf'], tc: ['d', 'i', 'i', 'i', 'i'] }) + t(cx(260, 0, 54), 495, '?', { a: 'middle', s: 18, c: 'd', w: 800 }) +
        t(580, 470, 'fuel 2: two levels', { s: 13, c: 'pf' }) +
        cap(260, 526, 'recursion: every proof pays in fuel or induction', { s: 14 })) +
      frag(3, t(660, 98, '3 · forall', { s: 16, w: 700 }) + rs(660, 112, ['forall|i: int|', '    0 <= i < s.len()', '        ==> is_even(s[i])'], { s: 15, gut: 'sss' }) +
        t(660, 236, 'one statement, any length', { s: 18, w: 700, c: 'g' }) + cap(660, 262, 'no unfolding, no fuel')) });

  const strip5 = (op) => { const xs = []; for (let k = -4; k <= 4; k++) xs.push(`f(${k})`); return '… ' + op + ' ' + xs.join(` ${op} `) + ' ' + op + ' …'; };
  add({ s: 2, ti: 'An and that never ends', b: '3.3',
    tech: 'Step 1: "forall|i: int| f(i) =" over a strip of instances f(-4) && … && f(4), with … at both ends. Step 2: the same for exists with ||. Step 3: arrows down into the slate Z3 box, an amber "?"; "quantifiers + functions + arithmetic: no solver can decide every statement" (undecidable). Step 4: a gold-edged band: Z3’s bet, and the word trigger in gold.',
    mo: ['A forall is an and that never ends.', 'forall = … && f(0) && f(1) && …', 'exists = … || f(0) || f(1) || …', 'No solver can decide every statement.', 'Z3’s bet: a trigger.'],
    vo: "A forall is really an and that never ends. {s1} For all i, f of i means f of minus four, and f of minus three, and on through zero and one, forever in both directions. {s2} An exists is an or that never ends: at least one of them holds. {s3} The solver can't swallow an infinite list. Worse, once you mix quantifiers, functions and arithmetic, no solver can decide every statement. That's mathematically impossible. {s4} So Z3 makes a bet. It only takes the instances that the proof in front of it seems to need. What decides which ones is called a trigger.",
    why: 'Gives the mental model (infinite and / or) and the reason triggers exist.',
    svg: () => hd('An and that never ends') +
      frag(1, t(40, 106, 'forall|i: int| f(i)   =', { s: 18, m: 1, c: 'sp' }) + t(500, 148, strip5('&&'), { a: 'middle', s: 17, m: 1 })) +
      frag(2, t(40, 206, 'exists|i: int| f(i)   =', { s: 18, m: 1, c: 'sp' }) + t(500, 248, strip5('||'), { a: 'middle', s: 17, m: 1 })) +
      frag(3, arr(500, 266, 500, 304, 'd') + z3(440, 312, { w: 120, h: 80 }) + verdict(586, 362, 'unknown', { l: false, s: 30 }) +
        t(420, 344, 'can’t take', { a: 'end', s: 15, c: 'd' }) + t(420, 366, 'infinitely many', { a: 'end', s: 15, c: 'd' }) +
        t(620, 336, 'quantifiers + functions + arithmetic:', { s: 15 }) + t(620, 360, 'no solver can decide every statement', { s: 15, w: 700 }) + t(620, 384, 'undecidable', { s: 14, c: 'd' })) +
      frag(4, box(40, 430, 920, 100, 'a', { fo: 0.06 }) + t(500, 470, 'Z3’s bet: take only the instances the proof seems to need.', { a: 'middle', s: 20 }) +
        t(500, 508, 'What decides which: a {a|trigger}', { a: 'middle', s: 22, w: 800 })) });

  /* ============ S3 · Triggers ============ */
  const C6 = ['proof fn test_use_forall(s: Seq<int>)', '    requires', '        5 <= s.len(),', '        ' + FA, '{', '    assert(is_even(s[3]));', '}'];
  add({ s: 3, ti: 'A trigger is a shape', b: '3.4',
    tech: 'The proof fn with its forall; #[trigger] is_even(s[i]) boxed gold; to the right a gold stamp whose face reads is_even(s[ ? ]). Step 1: is_even(s[3]) in the assert lights gold; a gold arrow from the stamp; "matches, with i = 3". Step 2: an instance card 0 <= 3 < s.len() ==> is_even(s[3]) lands on the "known facts" shelf, pill i = 3, green ✓. Step 3: below, assert(s[3] % 2 == 0) with s[3] in a dashed grey box; the stamp greyed, "nothing to match"; red ✗; caption.',
    mo: ['The trigger: is_even(s[ ? ]).', 'is_even(s[3]) matches, i = 3.', 'One instance on the shelf: verified.', 's[3] % 2 == 0: nothing to match.'],
    vo: "Here's what a trigger does. The annotation marks is even of s of i as this forall's trigger. Think of it as a rubber stamp with the shape: is even of s of something. {s1} The solver sweeps your proof for terms with that shape. The assert contains is even of s of 3. That matches, with i equal to 3. {s2} So the stamp comes down and prints one instance: if 3 is in range, is even of s of 3. That fact goes on the shelf, and the assert goes through. Every term with the trigger's shape gets an instance. Nothing else does. {s3} Now the cold open makes sense. s of 3 mod 2 equals 0 mentions s of 3, but there's no is even anywhere. Nothing has the stamp's shape, so no instance is printed. Mathematically the same; to the solver, nothing to match.",
    why: 'The core mechanism, drawn: pattern, match, instance.',
    svg: () => hd('A trigger is a shape') + rs(40, 76, C6, { s: 14, gut: 'ppppppp' }) + gb(40, 76, C6, 3, 'is_even(s[i])') +
      stp(822, 172, 'is_even(s[ ? ])', { l: 'the trigger' }) +
      frag(1, gb(40, 76, C6, 5, 'is_even(s[3])', { fo: 0.25 }) + arr(735, 200, 290, 200, 'a') + t(420, 186, 'matches, with i = 3', { s: 14, c: 'a', w: 600 })) +
      frag(2, ic(40, 282, '0 <= 3 < s.len() ==> is_even(s[3])', { s: 15 }) + pill(392, 283, 'i = 3', 'a', { m: 1, s: 14 }) + known(40, 330, 960) +
        ok(500, 304, 'the assert verifies')) +
      frag(3, rs(40, 384, ['assert(s[3] % 2 == 0);'], { s: 15, gut: 'p' }) + gb(40, 384, ['assert(s[3] % 2 == 0);'], 0, 's[3]', { s: 15, c: 'd', fo: 0.06, dash: true }) +
        stp(390, 412, 'is_even(s[ ? ])', { c: 'd', op: 0.5 }) + bad(520, 410, 'nothing to match: no instance') +
        t(40, 488, 'Mathematically the same; to the solver, nothing to match.', { s: 20, w: 700 }) +
        cap(40, 516, 's[3] is there, but no is_even(…) around it')) });

  const C7 = ['proof fn test_use_forall_succeeds1(s: Seq<int>)', '    requires', '        5 <= s.len(),', '        ' + FA, '{', '    assert(is_even(s[3]));', '    assert(s[3] % 2 == 0);', '}'];
  add({ s: 3, ti: 'Your turn: a second assert', b: '3.4',
    tech: 'The proof with two asserts: is_even(s[3]) first, then s[3] % 2 == 0. Trigger boxed gold. Step 1: ring and the question "The trigger hasn’t changed. Does the second assert verify now?" Step 2: both lines get ✓; on the known-facts shelf the instance card from the first assert and the lilac definition card; "Once an instance is made, it stays"; the real results line. ' + PAUSE,
    mo: ['Two asserts, same trigger.', 'Does the second verify now?', 'Yes: the instance stays.'],
    vo: "Your turn. Same trigger. This proof asserts is even of s of 3 first, then s of 3 mod 2 equals 0. {s1} Does the second assert verify now? <gap 4> {s2} It does. The first assert printed the instance for i equal to 3, and it's still on the shelf when the second one runs. With the definition of is even beside it, that gives s of 3 mod 2 equals 0. Once an instance is made, it stays. The first line tells you nothing new, but it hands the solver the term it needed.",
    why: 'Pause beat 1: the viewer predicts that mentioning the term is enough.',
    svg: () => hd('Your turn') + rs(40, 76, C7, { s: 15, gut: 'pppppppp' }) + gb(40, 76, C7, 3, 'is_even(s[i])', { s: 15 }) +
      pause(1, 'The trigger hasn’t changed. Does the second assert verify now?', 500, 318) +
      frag(2, ok(722, LY(76, 5, 15) + 6, 'verified') + ok(722, LY(76, 6, 15) + 6, 'verified') + gb(40, 76, C7, 5, 'is_even(s[3])', { s: 15, fo: 0.25 }) +
        ic(40, 370, '0 <= 3 < s.len() ==> is_even(s[3])', { s: 15 }) + ic(420, 370, 'is_even(x): x % 2 == 0', { s: 15, c: 'sp' }) + known(40, 416, 960) +
        t(40, 476, 'Once an instance is made, it stays.', { s: 20, w: 700, c: 'g' }) + cap(40, 504, 'The first assert hands the solver the term it needed.') +
        t(960, 476, 'verification results:: 2 verified, 0 errors', { a: 'end', s: 13, m: 1, c: 'g' })) });

  const C8 = ['proof fn test_use_forall_succeeds2(s: Seq<int>)', '    requires', '        5 <= s.len(),', '        forall|i: int| 0 <= i < s.len() ==> is_even(#[trigger] s[i]),', '{', '    assert(s[3] % 2 == 0);', '}'];
  add({ s: 3, ti: 'A less picky trigger', b: '3.4',
    tech: 'Top: the old stamp is_even(s[ ? ]) in grey, "before". Step 1: an arrow to a new, smaller gold stamp s[ ? ], "is_even(#[trigger] s[i])"; the code card with the moved annotation, s[i] boxed gold. Step 2: s[3] inside s[3] % 2 == 0 lights gold; an instance card and ✓. Step 3: caption.',
    mo: ['The old stamp: is_even(s[ ? ]).', 'Move the trigger: s[ ? ].', 's[3] matches: verified.', 'Pick the pattern, pick the instances.'],
    vo: "There's a second fix: a less picky trigger. {s1} Move the annotation from is even of s of i to just s of i. The stamp shrinks to the shape: s of something. {s2} Now the s of 3 inside s of 3 mod 2 equals 0 matches on its own. The instance is printed, and the assert verifies, with no help. {s3} Pick the pattern, and you pick which instances the solver makes. A smaller pattern matches more terms.",
    why: 'Shows the trigger is a choice you make.',
    svg: () => hd('A less picky trigger') + stp(200, 136, 'is_even(s[ ? ])', { c: 'd', l: 'before' }) +
      frag(1, arr(300, 136, 400, 136, 'd') + stp(480, 136, 's[ ? ]', { l: 'is_even(#[trigger] s[i])', lc: 'a' }) +
        rs(40, 196, C8, { s: 14, gut: 'ppppppp' }) + gb(40, 196, C8, 3, 's[i]')) +
      frag(2, gb(40, 196, C8, 5, 's[3]', { fo: 0.25 }) + ic(40, 384, '0 <= 3 < s.len() ==> is_even(s[3])', { s: 15 }) + ok(420, 406, 'verifies: 2 verified, 0 errors')) +
      frag(3, t(40, 476, 'Pick the pattern, and you pick which instances the solver makes.', { s: 20, w: 700 }) + cap(40, 504, 'a smaller pattern matches more terms')) });

  const C9 = ['proof fn test_use_forall_succeeds3(s: Seq<int>)', '    requires', '        5 <= s.len(),', '        forall|i: int| 0 <= i < s.len() ==> is_even(s[i]),', '{', '    assert(s[3] % 2 == 0);', '}'];
  const C9b = ['forall|i: int|', '    #![auto]', '    0 <= i < s.len() ==> is_even(s[i]),'];
  add({ s: 3, ti: 'Letting Verus choose', b: '3.4',
    tech: 'The forall with no annotation. Step 1: a terminal with the real notes, cut: "automatically chose triggers for this expression" with the caret under the forall, "trigger 1 of 1" with the caret under s[i], the first two lines of the long note, "…", then the results line. Step 2: gold box under s[i] in the card; "Verus picked s[i]", "when unsure, it tells you". Step 3: the terminal is replaced by the #![auto] version and a clean results line; caption.',
    mo: ['No annotation at all.', 'Verus picks one, and says so.', 'It picked s[i].', '#![auto]: keep it, quietly.'],
    vo: "You don't have to pick a trigger yourself. Leave the annotation off, and Verus chooses. {s1} When it isn't confident, it tells you: automatically chose triggers for this expression, trigger 1 of 1, and a longer note. The proof still verifies. {s2} Here it picked s of i, smaller than is even of s of i. When Verus isn't sure, it tells you what it picked. Read it. {s3} If you're happy with it, add the auto attribute after the bars. That accepts the choice, and the note goes away.",
    why: 'Automatic triggers, and how to read and silence the note.',
    svg: () => hd('Letting Verus choose') + rs(40, 72, C9, { s: 14, gut: 'ppppppp' }) +
      frag(1, et(40, 252, 920, [NOTE(' automatically chose triggers for this expression:'), '10 |         forall|i: int| 0 <= i < s.len() ==> is_even(s[i]),', [['   |         ' + '^'.repeat(49), 'a']],
        NOTE('   trigger 1 of 1:'), '10 |         forall|i: int| 0 <= i < s.len() ==> is_even(s[i]),', [['   |                                                     ^^^^', 'a']],
        NOTE(' Verus printed one or more automatically chosen quantifier triggers'), '      because it had low confidence in the chosen triggers.', '      …', GR('verification results:: 2 verified, 0 errors')])) +
      frag(2, gb(40, 72, C9, 3, 's[i]') + t(640, 140, 'Verus picked {a|s[i]}', { s: 18, w: 700 }) + cap(640, 166, 'smaller than is_even(s[i])', { s: 14 }) + cap(640, 206, 'when unsure, it tells you', { s: 14 })) +
      frag(3, blank(36, 248, 928, 232) + rs(40, 262, C9b, { s: 15, gut: 'sss' }) + gb(40, 262, C9b, 1, '#![auto]', { s: 15 }) +
        tty(480, 262, 480, 62, [GR('verification results:: 2 verified, 0 errors')]) + cap(480, 350, 'no note') +
        t(40, 410, '#![auto]:  “I’ve read it, keep it.”', { s: 20, w: 700, c: 'pf' }) + cap(40, 440, 'it accepts Verus’s choice and silences the note; or write #[trigger] yourself')) });

  /* ============ S4 · Valid and good triggers ============ */
  add({ s: 4, ti: 'What can be a trigger', b: '3.5',
    tech: 'Two rule cards. (1) "Must mention every variable": a stamp s[ ? ] with the ? wired to i. (2) "Built from calls, fields, indexing, arithmetic": == != < <= && || with a red slash. Step 3: the real error for (#[trigger](0 <= i)) (text as this version prints it, not the older wording); "the same for #[trigger] (s[i] == 0)"; caption.',
    mo: ['Two rules.', 'Every variable mentioned.', 'Terms only: no ==, <, &&.', '0 <= i is rejected.'],
    vo: "So what can be a trigger? Two rules. {s1} It must mention every variable the forall quantifies over: when the stamp lands, it has to fix a value for each one. {s2} And it's built from function calls, field accesses, indexing and arithmetic. No equals, no less-than, no and, no or. {s3} Try zero is at most i as a trigger, and Verus stops before the solver even runs: trigger must be a function call, a field access, or arithmetic operator. The same for s of i equals zero. A trigger is a shape to look for in the proof: a term, not a test.",
    why: 'The two validity rules, with the real error.',
    svg: () => hd('What can be a trigger') +
      frag(1, box(40, 84, 440, 168, 'a', { fo: 0.05 }) + t(60, 114, 'Must mention every variable', { s: 18, w: 700 }) +
        stp(150, 186, 's[ ? ]') + arr(198, 186, 278, 186, 'a') + t(290, 192, 'fixes  i', { s: 17, m: 1, c: 'a' }) +
        cap(60, 238, 'the match has to pick a value for each one', { s: 14 })) +
      frag(2, box(520, 112, 440, 140, 'a', { fo: 0.05 }) + t(540, 140, 'Built from calls, fields, indexing, arithmetic', { s: 16, w: 700 }) +
        t(540, 190, '==  !=  <  <=  &&  ||', { s: 22, m: 1, c: 'd' }) + line(532, 200, 830, 172, 'r', { sw: 3 }) +
        cap(540, 236, 'no equality, comparison or boolean operators', { s: 14 })) +
      frag(3, et(40, 272, 920, [R('error: trigger must be a function call, a field access, or arithmetic operator'), '10 |         forall|i: int| (#[trigger](0 <= i)) && i < s.len() ==> is_even(s[i]),', R('   |                        ^^^^^^^^^^^^^^^^^^^^')]) +
        t(40, 400, 'the same for', { s: 15, c: 'd' }) + t(140, 400, '#[trigger] (s[i] == 0)', { s: 15, m: 1 }) + cap(380, 400, '(the solver never runs)') +
        t(40, 460, 'A trigger is a shape to look for in the proof:', { s: 20, w: 700 }) + t(40, 490, 'a term, not a test.', { s: 20, w: 700, c: 'a' })) });

  const C11 = ['spec fn nonnegative(i: int) -> bool { 0 <= i }', '', 'proof fn test_use_forall_bad2(s: Seq<int>)', '    requires', '        5 <= s.len(),', '        forall|i: int| #[trigger] nonnegative(i) && i < s.len() ==> is_even(s[i]),', '{', '+2    assert(nonnegative(3));', '    assert(is_even(s[3]));', '}'];
  add({ s: 4, ti: 'Legal, but useless', b: '3.5',
    tech: 'Top: lilac nonnegative and the proof fn whose trigger is nonnegative(i) (boxed gold); a stamp nonnegative( ? ). Step 1: red ✗ assertion failed beside assert(is_even(s[3])). Step 2: assert(nonnegative(3)) types in above it, gold; ✓ replaces ✗; "fed by hand". Step 3: a dial from picky to eager: is_even(s[i]) · s[i] (gold, needle) · 0 <= i (grey, illegal), each with a gloss. Step 4: piles of instance cards under each tick, 1 · 4 · 10; caption on the trade-off.',
    mo: ['A legal trigger nothing mentions.', 'Nothing matches: assertion failed.', 'Fed by hand: verified.', 'A dial: picky to eager.', 'More matches: more help, more junk.'],
    vo: "A trigger can be legal and still useless. Wrap the test in a spec function, nonnegative of i, and make that the trigger. Verus accepts it. {s1} But nothing in the proof mentions nonnegative, so the stamp never comes down, and the assert fails. {s2} Assert nonnegative of 3 first, and it works. But this forall is about s, and a good trigger talks about s. {s3} Think of a dial from picky to eager. Is even of s of i is picky: it may miss the term you need. s of i fires whenever the proof touches s. Zero is at most i would fire on every number in sight. {s4} More matches: more likely the solver finds the fact you need, and more junk to wade through, which slows it down.",
    why: 'Separates valid from good, and names the trade-off.',
    svg: () => {
      const TX = [180, 500, 820], N = [1, 4, 10];
      return hd('Legal, but useless') + rs(40, 76, C11, { s: 14, gut: 's pppppppp' }) + gb(40, 76, C11, 5, 'nonnegative(i)') +
        stp(872, 160, 'nonnegative( ? )', { s: 14, l: 'the trigger' }) +
        frag(1, bad(800, LY(76, 8) + 6, 'assertion failed', { ls: 13 })) +
        frag(2, blank(785, LY(76, 8) - 14, 175, 28) + ok(800, LY(76, 8) + 6, 'verified', { ls: 13 }) + gb(40, 76, C11, 7, 'nonnegative(3)', { fo: 0.25 }) +
          t(800, LY(76, 7) + 5, 'fed by hand', { s: 13, c: 'a' })) +
        frag(3, line(120, 400, 880, 400, 'd', { sw: 3 }) + t(60, 405, 'picky', { s: 14, c: 'd' }) + t(940, 405, 'eager', { a: 'end', s: 14, c: 'd' }) +
          TX.map(x => line(x, 392, x, 408, 'd', { sw: 3 })).join('') +
          t(TX[0], 380, 'is_even(s[i])', { a: 'middle', s: 15, m: 1 }) + t(TX[1], 380, 's[i]', { a: 'middle', s: 17, m: 1, c: 'a', w: 700 }) + t(TX[2], 380, '0 <= i', { a: 'middle', s: 15, m: 1, c: 'd' }) +
          `<polygon points="${TX[1]},404 ${TX[1] - 9},420 ${TX[1] + 9},420" fill="${col('a')}"/>` +
          t(TX[0], 438, 'few matches; may miss the one', { a: 'middle', s: 13, c: 'd' }) + t(TX[1], 438, 'fires whenever the proof touches s', { a: 'middle', s: 13, c: 'd' }) +
          t(TX[2], 438, 'every number in sight (illegal)', { a: 'middle', s: 13, c: 'd' })) +
        frag(4, TX.map((x, k) => Array.from({ length: N[k] }, (_, j) => rect(x - N[k] * 11 + j * 22 + 2, 452, 18, 14, 'a', 0.25, { rx: 2, sw: 1.2 })).join('')).join('') +
          t(500, 510, 'More matches: more likely to find the right fact, and more junk to wade through.', { a: 'middle', s: 18, w: 600 }));
    } });

  /* ============ S5 · Two variables, several triggers ============ */
  const C12 = ['proof fn test_distinct3(s: Seq<int>)', '    requires', '        5 <= s.len(),', '        forall|i: int, j: int|', '            #![trigger s[i], s[j]]', '            0 <= i < j < s.len() ==> s[i] != s[j],', '{', '    assert(s[4] != s[2]);', '}'];
  const IN12 = [['(2, 2)', '0 <= 2 < 2 ==> …'], ['(2, 4)', '0 <= 2 < 4 ==> s[2] != s[4]'], ['(4, 2)', '0 <= 4 < 2 ==> …'], ['(4, 4)', '0 <= 4 < 4 ==> …']];
  add({ s: 5, ti: 'Two variables, one trigger', b: '3.6',
    tech: '"All distinct" over i and j with #![trigger s[i], s[j]] (boxed gold). Step 1: a two-faced stamp s[ i ] + s[ j ], "one trigger, two faces". Step 2: s[4] and s[2] in the assert light gold; four instance cards (2,2) (2,4) (4,2) (4,4). Step 3: three grey out ("false left side: says nothing"); (2,4) lights green with ✓; caption.',
    mo: ['All distinct: two variables.', 'A trigger of two terms.', 'Two terms in view: four instances.', 'One of them is the one you need.'],
    vo: "Now two variables: all elements distinct. For every i before j, s of i is not s of j. {s1} The not-equals can't be in a trigger, but a trigger can be several terms. This one is the pair s of i, s of j: a stamp with two faces. {s2} The assert mentions s of 4 and s of 2. Each face matches on its own, so the solver tries every combination: four instances. {s3} Three have a false left side, since i must be less than j, so they say nothing. The pair two, four gives s of 2 is not s of 4, which is what the assert needs. Two terms, two faces, four instances, and one is the one you need.",
    why: 'Multi-term triggers, and why they multiply instances.',
    svg: () => hd('Two variables, one trigger') + rs(40, 76, C12, { s: 15, gut: 'ppppppppp' }) + gb(40, 76, C12, 4, 's[i], s[j]', { s: 15 }) +
      frag(1, stp(690, 170, 's[ i ]') + stp(830, 170, 's[ j ]') + line(732, 132, 788, 132, 'a', { sw: 3 }) + t(760, 222, 'one trigger, two faces', { a: 'middle', s: 14, c: 'a' })) +
      frag(2, gb(40, 76, C12, 7, 's[4]', { s: 15, fo: 0.25 }) + gb(40, 76, C12, 7, 's[2]', { s: 15, fo: 0.25 }) +
        t(570, 264, 'four instances', { s: 15, w: 700 }) + IN12.map(([p, s], k) => ic(570, 276 + k * 40, `${p}  ${s}`)).join('')) +
      frag(3, [0, 2, 3].map(k => blank(566, 274 + k * 40, 340, 34).replace('fill-opacity="1"', 'fill-opacity=".65"')).join('') +
        ic(570, 316, '(2, 4)  ' + IN12[1][1], { c: 'g', fo: 0.15 }) + check(920, 337, 'g', 22) + t(570, 448, 'false left side: says nothing', { s: 13, c: 'd' }) +
        t(40, 494, 'Each face matches on its own. Two terms, two faces, four instances;', { s: 18, w: 600 }) +
        t(40, 522, 'one of them is the one you need.', { s: 18, w: 700, c: 'g' })) });

  const ALT = ['==> #[trigger] is_distinct(s[i], s[j])', '==> #[trigger] s[i] != #[trigger] s[j]', '#![trigger s[i], s[j]]'];
  const C13 = ['forall|i: int, j: int|', '    0 <= i < j < s.len() ==> s[i] != #[trigger] s[j],'];
  const L7 = '7 | |             0 <= i < j < s.len() ==> s[i] != #[trigger] s[j],';
  add({ s: 5, ti: 'Writing it, and getting it wrong', b: '3.6',
    tech: 'Step 1: three ways to write the trigger, each verified: one spec call over both elements; both sides of != marked; the #![trigger s[i], s[j]] form; glosses at right; ✓ "all three verify". Step 2: the first mark deleted; the real error "trigger does not cover variable i" (caret spanning the forall; the trailing comment cut). Step 3: a one-faced stamp s[ j ] with "i = ?" in red; caption.',
    mo: ['Ways to write a pair trigger.', 'Three forms, all verify.', 'Drop a mark: refused.', 'Nothing fixes i.'],
    vo: "There's more than one way to write that. {s1} One spec call over both elements. Or mark both sides of the not-equals: the two marked terms form one trigger. Or list the terms after the bars. All three verify. {s2} But drop the first mark, and Verus refuses: trigger does not cover variable i. {s3} s of j fixes j, and nothing fixes i. If the pattern doesn't pin down i, the solver has no idea which i to try.",
    why: 'The three spellings, and the first validity rule in action.',
    svg: () => hd('Writing it, and getting it wrong') +
      frag(1, rs(40, 84, ALT, { s: 15 }) + [['one call, both variables'], ['two marked terms, one trigger'], ['the same, after the bars']].map(([l], i) => cap(470, LY(84, i, 15) + 5, l)).join('') +
        ok(56, 210, 'all three verify')) +
      frag(2, rs(40, 244, C13, { s: 15, gut: 'ss' }) + gb(40, 244, C13, 1, 's[i]', { s: 15, c: 'r', fo: 0.05, dash: true }) + cap(300, 236, 'first mark deleted', { s: 14, c: 'r' }) +
        et(40, 322, 920, [R('error: trigger does not cover variable i'), '6 | /         forall|i: int, j: int|', L7, R('  | |' + '_'.repeat(L7.length - 6) + '^')])) +
      frag(3, stp(720, 276, 's[ j ]') + t(780, 282, 'i = ?', { s: 18, m: 1, c: 'r', w: 700 }) +
        t(40, 478, 'If the pattern doesn’t fix i, the solver has no idea which i to try.', { s: 20, w: 700 })) });

  const C14L = ['forall|i: int, j: int|', '    #![trigger s[i], s[j], is_even(i)]', '    0 <= i < j < s.len() ==> s[i] != s[j],', '…', '+2assert(is_even(2));', 'assert(s[4] != s[2]);'];
  const C14R = ['forall|i: int, j: int|', '    #![trigger a[i], b[j]]', '    #![trigger a[i], c[j]]', '    0 <= i < j < a.len()', '        ==> a[i] != b[j] && a[i] != c[j],', '…', 'assert(a[2] != c[4]);'];
  add({ s: 5, ti: 'More parts, or more triggers', b: '3.6',
    tech: 'Split down the middle. Left, "one trigger, more parts: all must match": #![trigger s[i], s[j], is_even(i)]. Step 1: s[4], s[2] gold, is_even(i) dashed red: ✗. Step 2: assert(is_even(2)) types in, gold; ✓. Right, "more triggers: any may match": two #![trigger] lines. Step 3: a[2], c[4] and the second trigger gold; ✓. Step 4: the second trigger struck; ✗ (checked). Step 5: the AND/OR caption and a grey strip on --triggers.',
    mo: ['Parts vs triggers.', 'All parts must match: fails.', 'Mention is_even(2): verifies.', 'Any trigger may match: verifies.', 'Only the first trigger: fails.', 'More parts: fewer. More triggers: more.'],
    vo: "Several terms in one trigger, or several triggers: these work in opposite directions. {s1} On the left, one trigger with three parts, and all of them must match at once. Nothing mentions is even of anything, so the stamp never comes down, and the assert fails. {s2} Mention is even of 2 first, and all three match. Verified. {s3} On the right, two separate triggers, and either one may match. The assert mentions a of 2 and c of 4, which fits the second, so it verifies. {s4} Keep only the first, and it fails: nothing mentions b. {s5} More parts in one trigger: fewer instances. More triggers: more instances. And to see the triggers Verus picked, run it with the triggers flag.",
    why: 'AND within a trigger, OR across triggers.',
    svg: () => hd('More parts, or more triggers') + line(500, 84, 500, 340, 'k', { sw: 2 }) +
      t(40, 100, 'one trigger, more parts: {a|all} must match', { s: 16, w: 700 }) + rs(40, 114, C14L, { s: 14, gut: 'sss pp' }) + gb(40, 114, C14L, 1, 's[i], s[j], is_even(i)') +
      t(520, 100, 'more triggers: {a|any} may match', { s: 16, w: 700 }) + rs(520, 114, C14R, { s: 14, gut: 'sssss p' }) +
      gb(520, 114, C14R, 1, 'a[i], b[j]') + gb(520, 114, C14R, 2, 'a[i], c[j]') +
      frag(1, gb(40, 114, C14L, 5, 's[4]', { fo: 0.25 }) + gb(40, 114, C14L, 5, 's[2]', { fo: 0.25 }) + gb(40, 114, C14L, 1, 'is_even(i)', { c: 'r', fo: 0.05, dash: true }) +
        bad(56, 300, 'nothing matches is_even(i)')) +
      frag(2, gb(40, 114, C14L, 4, 'is_even(2)', { fo: 0.25 }) + blank(40, 284, 450, 26) + ok(56, 300, 'verified: all three parts match')) +
      frag(3, gb(520, 114, C14R, 6, 'a[2]', { fo: 0.25 }) + gb(520, 114, C14R, 6, 'c[4]', { fo: 0.25 }) + gb(520, 114, C14R, 2, 'a[i], c[j]', { fo: 0.3, sw: 3 }) +
        ok(536, 310, 'the second trigger matches')) +
      frag(4, strike(520, 114, C14R, 2) + blank(520, 294, 440, 26) + bad(536, 310, 'only the first: assertion failed')) +
      frag(5, box(40, 368, 920, 86, 'a', { fo: 0.06 }) + t(500, 402, 'one trigger with more parts: fewer instances', { a: 'middle', s: 18, w: 700 }) +
        t(500, 434, 'more triggers: more instances', { a: 'middle', s: 18, w: 700, c: 'a' }) +
        t(40, 506, 'verus --triggers', { s: 15, m: 1 }) + cap(200, 506, 'prints every trigger Verus chose')) });

  /* ============ S6 · Matching loops ============ */
  const C15L = ['forall|i: int, j: int|', '    0 <= i <= j < s.len() ==> s[i] <= s[j],', '…', 'assert(s[2] <= s[4]);'];
  const C15R = ['forall|i: int|', '    0 <= i < s.len() - 1 ==> s[i] <= s[i + 1],', '…', 'assert(s[2] <= s[4]);'];
  const L16 = '7 | |             0 <= i < s.len() - 1 ==> s[i] <= s[i + 1],';
  add({ s: 6, ti: 'Two ways to say sorted', b: '3.7',
    tech: 'Left, "two indices": the i, j sortedness forall; Verus picks the pair s[i], s[j] (gold); s[2], s[4] light; one instance s[2] <= s[4]; ✓. Step 2: right, "neighbours": the i, i + 1 form. Step 3: the real error (this version’s wording, wrapped at the semicolon), caret spanning the forall; "Verus refuses. Force it, and see why."',
    mo: ['Sorted, two ways.', 'Two indices: one instance, verified.', 'Neighbours: s[i] <= s[i + 1].', 'Verus refuses to pick a trigger.'],
    vo: "Here are two ways to say a sequence is sorted. {s1} With two indices: for every i at most j, s of i is at most s of j. Verus picks the pair s of i, s of j. The assert mentions s of 2 and s of 4, and one instance does it. {s2} The tempting way: each element is at most the next. s of i is at most s of i plus 1. {s3} Verus refuses: it could not automatically infer triggers for this quantifier. Let's force one and see why.",
    why: 'Sets up the matching loop with its good alternative beside it.',
    svg: () => hd('Two ways to say sorted') + line(500, 84, 500, 330, 'k', { sw: 2 }) +
      frag(1, t(40, 100, 'two indices', { s: 17, w: 700 }) + rs(40, 114, C15L, { s: 14, gut: 'ss p' }) + gb(40, 114, C15L, 1, 's[i]') + gb(40, 114, C15L, 1, 's[j]') +
        gb(40, 114, C15L, 3, 's[2]', { fo: 0.25 }) + gb(40, 114, C15L, 3, 's[4]', { fo: 0.25 }) +
        ic(40, 240, 's[2] <= s[4]', { s: 15 }) + cap(180, 262, 'one instance: i = 2, j = 4', { s: 14 }) + ok(56, 310, 'verified') + cap(170, 310, 'trigger chosen by Verus: s[i], s[j]', { s: 13 })) +
      frag(2, t(520, 100, 'neighbours', { s: 17, w: 700 }) + rs(520, 114, C15R, { s: 14, gut: 'ss p' })) +
      frag(3, et(40, 346, 920, [R('error: could not automatically infer triggers for this quantifier;'), R('       use `#[trigger]` annotations to manually mark trigger terms instead'), '6 | /         forall|i: int|', L16, R('  | |' + '_'.repeat(L16.length - 6) + '^')]) +
        t(40, 522, 'Verus refuses. Force it, and see why.', { s: 19, w: 700 })) });

  const C16 = ['forall|i: int| 0 <= i < s.len() - 1 ==> #[trigger] s[i] <= s[i + 1],', '…', 'assert(s[2] <= s[4]);'];
  const ROW10 = Array.from({ length: 10 }, (_, i) => `s[${i}]`);
  const domino = (k) => {
    const c = 40 + (k + 1) * 88 - 4, y = k % 2 === 0 ? 278 : 326, w = ic.w(`s[${k}] <= s[${k + 1}]`), rot = Math.max(0, (k - 3) * 3);
    return `<g transform="rotate(${rot} ${n1(c - w / 2)} ${y + 29})">` + ic(c - w / 2, y, `s[${k}] <= s[${k + 1}]`) + '</g>' +
      line(cx(40, k, 80, 8), 240, c - w / 4, y, 'd', { sw: 1.5, op: 0.6 }) + arr(c + w / 4, y, cx(40, k + 1, 80, 8), 244, 'a', { sw: 2 }) +
      rect(40 + (k + 1) * 88, 200, 80, 40, 'a', 0.22, { rx: 6, sw: 2 });
  };
  add({ s: 6, ti: 'A trigger that feeds itself', b: '3.7',
    tech: 'The neighbour forall with #[trigger] s[i] forced (gold), the assert s[2] <= s[4]; a stamp s[ ? ]. Cells s[0]…s[9]; s[2] gold from the assert. Step 1: the stamp hits s[2]; card s[2] <= s[3]; its new term s[3] lights gold (arrow back up). Step 2: card s[3] <= s[4]; s[4] gold; ✓ the assert verifies. Step 3: cards s[4] <= s[5] … s[8] <= s[9] topple right like dominoes (increasing tilt), each lighting the next cell. Step 4: caption.',
    mo: ['Force the trigger: s[i].', 's[2] ⇒ s[2] <= s[3]: a new term, s[3].', 's[3] <= s[4]: the assert verifies.', 'And on: s[5], s[6], s[7] …', 'A matching loop.'],
    vo: "Force the trigger to be s of i, and assert s of 2 at most s of 4. {s1} The stamp lands on s of 2. The instance says s of 2 is at most s of 3, and that card holds a new term, s of 3, which matches the trigger too. {s2} So the stamp lands again: s of 3 is at most s of 4. Now the solver has its chain, and the assert verifies. {s3} But it doesn't stop. s of 4 is new, so the stamp lands again, and again: s of 5, s of 6, s of 7. The cards topple like dominoes. {s4} Every instance contains a fresh term that matches the trigger again. The trigger feeds itself. That's a matching loop.",
    why: 'The matching loop, animated term by term.',
    svg: () => hd('A trigger that feeds itself') + rs(40, 76, C16, { s: 15, gut: 's p' }) + gb(40, 76, C16, 0, 's[i]', { s: 15 }) + gb(40, 76, C16, 2, 's[2]', { s: 15, fo: 0.25 }) +
      stp(820, 128, 's[ ? ]') +
      cells(40, 200, ROW10, { w: 80, h: 40, gap: 8 }) + rect(40 + 2 * 88, 200, 80, 40, 'a', 0.22, { rx: 6, sw: 2 }) +
      frag(1, domino(2)) +
      frag(2, domino(3) + ok(40, 412, 'assert s[2] <= s[4] verifies, after two instances')) +
      frag(3, [4, 5, 6, 7, 8].map(domino).join('') + t(960, 412, '… and on', { a: 'end', s: 15, c: 'a' })) +
      frag(4, t(40, 474, 'Every instance contains a fresh term that matches the trigger again.', { s: 19, w: 600 }) +
        t(40, 506, 'The trigger feeds itself: a {r|matching loop}.', { s: 21, w: 800 })) });

  add({ s: 6, ti: 'Out of hand', b: '3.7',
    tech: 'Left: the same forced trigger, length ≥ 100, assert s[2] <= s[90]. Step 1: ✓; a strip of tiny dominoes, "88 instances, one after another". Step 2: right, length ≥ 2000, s[2] <= s[1500]; a longer strip running to the edge; the Z3 box with an amber "?", "budget draining". Step 3: the real rlimit error (caret under the function name); the "?" turns red. Step 4: captions.',
    mo: ['How far does it go?', 's[2] <= s[90]: still verifies.', 's[2] <= s[1500]: the budget drains.', 'Resource limit exceeded.', 'Fix the definition: i and j.'],
    vo: "How far does it go? {s1} With a hundred elements, s of 2 at most s of 90 still verifies, eighty-eight instances later. {s2} With two thousand elements, s of 2 at most s of 1500, the dominoes run on and on, and the solver's budget drains. {s3} Verus stops it: function body check, resource limit exceeded. {s4} A matching loop is an infinite loop you wrote in a trigger. The fix is in the definition: quantify over i and j, not i and i plus 1.",
    why: 'A real, checked picture of a matching loop getting out of hand.',
    svg: () => {
      const tiny = (x0, n, gap, y = 226) => Array.from({ length: n }, (_, i) => rect(x0 + i * gap, y, gap - 3, 18, 'a', 0.3, { rx: 2, sw: 1 })).join('');
      return hd('Out of hand') +
        rs(40, 112, ['100 <= s.len(),', '…', 'assert(s[2] <= s[90]);'], { s: 15, title: 'same forall, trigger s[i]', gut: 's p' }) +
        frag(1, ok(300, 160, 'verifies') + tiny(40, 30, 14) + t(470, 241, '…', { s: 15, c: 'a' }) + cap(40, 274, '88 instances, one after another', { s: 14 })) +
        frag(2, rs(520, 112, ['2000 <= s.len(),', '…', 'assert(s[2] <= s[1500]);'], { s: 15, gut: 's p' }) + z3(800, 120, { w: 110, h: 72, ls: 24 }) +
          tiny(520, 40, 11) + t(960, 241, '→', { a: 'end', s: 16, c: 'a' }) + verdict(820, 290, 'unknown', { l: 'budget draining' })) +
        frag(3, blank(800, 270, 160, 30) + bad(820, 290, 'rlimit exceeded') +
          et(40, 306, 920, [R('error: function body check: resource limit (rlimit) exceeded; consider rerunning with `--profile` for more details'), '3 | proof fn test_sorted_bad(s: Seq<int>)', R('  |       ' + '^'.repeat(31)), 'verification results:: 1 verified, 1 errors'])) +
        frag(4, t(40, 470, 'A matching loop is an infinite loop you wrote in a trigger.', { s: 20, w: 700 }) +
          t(40, 506, 'Quantify over i and j, not i and i + 1.', { s: 19, w: 700, c: 'a' }));
    } });

  /* ============ S7 · exists and choose ============ */
  const C18 = ['proof fn test_exists_succeeds() {', '    assert(is_even(4));', '    assert(!is_even(5));', '    assert(is_even(6));', '    assert(exists|i: int| #[trigger] is_even(i));', '}'];
  const C18b = ['proof fn test_exists_fails() {', '    assert(exists|i: int| #[trigger] is_even(i));', '}'];
  add({ s: 7, ti: 'exists: the other direction', b: '3.8',
    tech: 'Header lines: forall — the trigger picks instances to use; exists — it picks candidates to try. The proof with three asserts and the exists; trigger boxed gold; a stamp is_even( ? ). Step 1: is_even(4), is_even(5), is_even(6) light gold; three candidate cards 4 ✓, 5 ✗, 6 ✓; "one witness is enough: verified". Step 2: below, the exists alone: a grey stamp over nothing, ✗ assertion failed; caption.',
    mo: ['exists: the trigger picks candidates.', 'Three candidates; one is enough.', 'No candidates: assertion failed.'],
    vo: "Exists runs the same machinery the other way. For a forall, the trigger picks which instances to use. For an exists, it picks which candidates to try. {s1} To prove there's an even number, the solver needs a witness: one value that makes it true. It looks for terms shaped like is even of something, and finds three: 4 works, 5 doesn't, 6 works. One is enough. Verified. {s2} Take those lines away and ask again. There are infinitely many even numbers, but the proof mentions none, so the stamp has nothing to land on. Assertion failed. The solver didn't think of one.",
    why: 'exists needs a witness, and the trigger is how the solver finds candidates.',
    svg: () => hd('exists: the other direction') +
      t(40, 92, 'forall: the trigger picks which {a|instances} to use.', { s: 16 }) + t(40, 116, 'exists: it picks which {a|candidates} to try.', { s: 16 }) +
      rs(40, 134, C18, { s: 15, gut: 'pppppp' }) + gb(40, 134, C18, 4, 'is_even(i)', { s: 15 }) + stp(760, 168, 'is_even( ? )', { l: 'the exists’s trigger' }) +
      frag(1, [1, 3].map(i => gb(40, 134, C18, i, 'is_even(' + (i === 1 ? 4 : 6) + ')', { s: 15, fo: 0.25 })).join('') + gb(40, 134, C18, 2, 'is_even(5)', { s: 15, fo: 0.25 }) +
        [['i = 4', 'g'], ['i = 5', 'r'], ['i = 6', 'g']].map(([l, c], k) => ic(600, 222 + k * 38, l, { c, s: 15, fo: 0.12 }) + (c === 'g' ? check(700, 245 + k * 38) : cross(700, 245 + k * 38))).join('') +
        ok(740, 285, 'one witness is enough')) +
      frag(2, rs(40, 360, C18b, { s: 15, gut: 'ppp' }) + stp(680, 400, 'is_even( ? )', { c: 'd', op: 0.55 }) + cap(770, 406, 'nothing to land on', { s: 14 }) +
        bad(56, 478, 'assertion failed') +
        t(40, 520, 'Infinitely many even numbers. The solver didn’t think of one.', { s: 19, w: 700 })) });

  const C19 = ['proof fn test_exists_by_odd() {', '    assert(!is_even(5));', '    assert(exists|i: int| #[trigger] is_even(i));', '}'];
  add({ s: 7, ti: 'Your turn: an odd candidate', b: '3.8',
    tech: 'The proof: assert(!is_even(5)), then the exists. A stamp is_even( ? ). Step 1: ring and the question "The proof mentions is_even(5). Does the exists verify?" Step 2: the real error under the exists; is_even(5) lit gold; one candidate card i = 5 ✗ "odd", "no other candidate"; caption. ' + PAUSE,
    mo: ['A candidate, but an odd one.', 'Does the exists verify?', 'No: 5 is odd, and there’s no other.'],
    vo: "Your turn. This proof asserts that 5 is not even, then asks for an even number. {s1} The proof mentions is even of 5. Does the exists verify? <gap 4> {s2} It fails: assertion failed, under the exists. The trigger found a candidate, 5. The candidate is odd, and the solver doesn't go looking for 6. The only candidates it tries are the ones your proof has written down.",
    why: 'Pause beat 2: candidates come from the proof’s terms, not from the solver’s imagination.',
    svg: () => hd('Your turn') + rs(40, 84, C19, { s: 16, gut: 'pppp' }) + gb(40, 84, C19, 2, 'is_even(i)', { s: 16 }) + stp(760, 140, 'is_even( ? )') +
      pause(1, 'The proof mentions is_even(5). Does the exists verify?', 500, 262) +
      frag(2, gb(40, 84, C19, 1, 'is_even(5)', { s: 16, fo: 0.25 }) +
        et(40, 298, 590, [R('error: assertion failed'), '14 |     assert(exists|i: int| #[trigger] is_even(i));', R('   |            ' + '^'.repeat(36) + ' assertion failed'), 'verification results:: 2 verified, 1 errors']) +
        ic(670, 310, 'i = 5', { c: 'r', s: 16, fo: 0.12 }) + cross(760, 334) + t(785, 334, 'odd', { s: 15, c: 'r' }) + cap(670, 380, 'no other candidate', { s: 14 }) +
        t(40, 470, 'The trigger found a candidate. The candidate is odd.', { s: 20, w: 700 }) +
        t(40, 502, 'It doesn’t go looking for 6.', { s: 20, w: 700, c: 'a' })) });

  const C20 = ['uninterp spec fn f(i: int) -> bool;', '', 'proof fn test_choose_succeeds()', '    requires', '        exists|i: int| f(i),', '{', '    let i_witness = choose|i: int| f(i);', '    assert(f(i_witness));', '}'];
  const C20b = ['let x = choose|i: int| f(i);', 'let y = choose|i: int| f(i);', 'assert(x == y);'];
  add({ s: 7, ti: 'choose: take the witness out', b: '3.8',
    tech: 'Lilac uninterp f, and a proof whose requires is exists|i: int| f(i). Step 1: a slate bag labelled with the exists, "from requires". Step 2: the choose expression boxed teal; an arrow from the bag to a teal token i_witness tagged f(i_witness); "Hilbert’s choice operator". Step 3: ✓ beside the assert; caption. Step 4: below, the same choose twice, assert(x == y) ✓, "the same choose, the same value".',
    mo: ['An exists you already know.', 'A bag with a witness in it.', 'choose pulls one out.', 'f(i_witness): verified.', 'Same choose, same value.'],
    vo: "To use an exists you already know, there's choose. Here f is an uninterpreted spec function: Verus knows only its type. {s1} The requires says there's some i with f of i. Think of it as a bag with at least one witness in it. {s2} choose, bar i, f of i, reaches in and pulls one out: i witness. This is Hilbert's choice operator. {s3} Because the exists is known, that value really does satisfy f, and the assert verifies. choose names a witness, when there is one. {s4} And the same choose expression always gives the same value: choose twice, and x equals y.",
    why: 'choose as the way to name a witness.',
    svg: () => hd('choose: take the witness out') + rs(40, 80, C20, { s: 15, gut: 's ppppppp' }) +
      frag(1, gb(40, 80, C20, 4, 'exists|i: int| f(i)', { s: 15, c: 's', fo: 0.12 }) + bag(560, 130, 220, 170, 'exists|i: int| f(i)') + cap(670, 324, 'from requires', { a: 'middle', s: 14 })) +
      frag(2, gb(40, 80, C20, 6, 'choose|i: int| f(i)', { s: 15, c: 'pf', fo: 0.15 }) + path('M690 150 Q760 100 836 190', 'pf', { sw: 2.5 }) + arr(826, 178, 840, 196, 'pf') +
        token(876, 236, 'i_witness', 'f(i_witness)') + cap(670, 360, 'Hilbert’s choice operator', { a: 'middle', s: 14 })) +
      frag(3, ok(470, LY(80, 7, 15) + 6, 'verified') + t(40, 360, 'choose names a witness, when there is one.', { s: 20, w: 700 })) +
      frag(4, rs(40, 420, C20b, { s: 14, title: 'the same choose, the same value', gut: 'ppp' }) + ok(330, LY(420, 2) + 6, 'verified')) });

  const C21 = ['proof fn test_choose_fails() {', '    let i_witness = choose|i: int| f(i);', '    assert(i_witness < 0 || i_witness >= 0);', '    assert(f(i_witness));', '}'];
  const C21b = ['assert(less_than(3, 7));', 'let (x, y) = choose|i: int, j: int| less_than(i, j);', 'assert(x < y);'];
  add({ s: 7, ti: 'No exists, no promise', b: '3.8',
    tech: 'The same choose with no requires. A dashed token i_witness with a blank tag "?". Step 1: the real note (grey-gold), "recommendation not met: cannot prove that there exist values that satisfy the condition of the choose expression", caret under f(i) (wrapped). Step 2: the real error under f(i_witness); the line i_witness < 0 || i_witness >= 0 gets ✓, the f line ✗. Step 3: the tuple choose with assert(less_than(3, 7)) first; ✓; "without the first line: the same note, and x < y fails".',
    mo: ['Take the requires away.', 'A note: no witness provable.', 'f(i_witness): assertion failed.', 'Several at once, into a tuple.'],
    vo: "Now take the requires away. {s1} choose still returns a value; it always does. But Verus can't prove that any value satisfies f, and says so in a note: recommendation not met, cannot prove that there exist values that satisfy the condition of the choose expression. {s2} Then the assert fails. i witness is some integer, so it's negative or it isn't; but f of i witness is unknown. No witness, no promises. {s3} choose can also pick several values at once, into a tuple. Here, asserting less than of 3 and 7 puts a witness pair in view. Without that line, the note comes back, and x less than y fails.",
    why: 'What choose gives without an exists, and the tuple form.',
    svg: () => hd('No exists, no promise') + rs(40, 76, C21, { s: 15, gut: 'ppppp' }) + token(620, 140, 'i_witness', 'f(i_witness) ?', { dash: true, tc: 'd' }) +
      frag(1, et(40, 222, 920, [NOTE(' recommendation not met: cannot prove that there exist values that satisfy'), '      the condition of the choose expression', ' 6 |     let i_witness = choose|i: int| f(i);', [['   |                                    ^^^^', 'a']]])) +
      frag(2, et(40, 344, 920, [R('error: assertion failed'), ' 8 |     assert(f(i_witness));', R('   |            ^^^^^^^^^^^^ assertion failed'), 'verification results:: 1 verified, 1 errors']) +
        ok(740, LY(76, 2, 15) + 6, 'verifies') + bad(740, LY(76, 3, 15) + 6, 'fails')) +
      frag(3, blank(36, 218, 928, 250) + rs(40, 262, C21b, { s: 15, title: 'several at once, into a tuple', gut: 'ppp' }) + gb(40, 262, C21b, 0, 'less_than(3, 7)', { s: 15, fo: 0.25 }) +
        ok(56, 382, 'verified') + t(40, 430, 'without the first line: the same note, and x < y fails', { s: 16 }) +
        cap(40, 456, 'the assert puts the witness pair (3, 7) in view', { s: 14 })) });

  /* ============ S8 · Proving forall, using exists ============ */
  const PF = ['proof fn prove_forall()', '    ensures forall|i: int, j: int|', '        #![trigger dummy(i), dummy(j)]', '        is_distinct(i, j) ==> is_distinct(j, i),', '{ }'];
  const HF = ['proof fn hoisted_forall(i: int, j: int)', '    ensures', '        is_distinct(i, j) ==> is_distinct(j, i),', '{ }'];
  const UE = ['proof fn use_exists(x: int)', '    requires exists|i: int| #![trigger dummy(i)]', '        x == i + 1 && is_distinct(i, 5),', '{ assert(x != 6); }'];
  const HE = ['proof fn hoisted_exists(x: int, i: int)', '    requires x == i + 1 && is_distinct(i, 5),', '{ assert(x != 6); }'];
  add({ s: 8, ti: 'Proving and using', b: '3.9',
    tech: 'A 2×2 table, rows forall / exists, columns proving / using, built cell by cell. Step 1: using forall, gold border "needs a trigger: the solver picks the instances". Step 2: proving exists, gold "needs a trigger: the solver picks the witness". Step 3: the other two plain, "usually just works", with "otherwise: assert forall … by" and "otherwise: choose". Step 4: prove_forall (trigger on dummy, which appears nowhere) beside hoisted_forall, both ✓. Step 5: use_exists beside hoisted_exists, both ✓.',
    mo: ['Four cases.', 'Using a forall: needs a trigger.', 'Proving an exists: needs a trigger.', 'The other two: usually just work.', 'Proving a forall ≈ a parameter.', 'Using an exists ≈ being handed an i.'],
    vo: "Four cases: proving or using, a forall or an exists. {s1} Using a forall: the solver picks instances, and the trigger decides which. {s2} Proving an exists is the mirror image: the solver picks a witness, and again the trigger decides. {s3} The other two usually just work. {s4} Proving a forall is like proving it for a parameter i you know nothing about. Both of these verify with empty bodies. The trigger is on a function that appears nowhere, and it doesn't matter. {s5} Using a known exists is like being handed an i. When the solver picks i, it needs a trigger. When it's handed an arbitrary i, it doesn't.",
    why: 'The 2×2 that organises all four cases.',
    svg: () => {
      const cell = (x, y, c, a, b) => box(x, y, 390, 66, c, { fo: c === 'a' ? 0.08 : 0.03, sw: c === 'a' ? 2.5 : 1.5 }) + t(x + 16, y + 28, a, { s: 17, w: 700, c: c === 'a' ? 'a' : 'i' }) + t(x + 16, y + 52, b, { s: 14, c: 'd' });
      return hd('Proving and using') +
        t(355, 100, 'proving', { a: 'middle', s: 17, w: 700 }) + t(755, 100, 'using', { a: 'middle', s: 17, w: 700 }) +
        t(60, 150, 'forall', { s: 19, m: 1, c: 'pf', w: 700 }) + t(60, 226, 'exists', { s: 19, m: 1, c: 'pf', w: 700 }) +
        frag(1, cell(560, 112, 'a', 'needs a trigger', 'the solver picks the instances')) +
        frag(2, cell(160, 188, 'a', 'needs a trigger', 'the solver picks the witness')) +
        frag(3, cell(160, 112, 'k', 'usually just works', 'otherwise: assert forall … by') + cell(560, 188, 'k', 'usually just works', 'otherwise: choose')) +
        frag(4, t(40, 284, 'proving a forall ≈ a parameter i you know nothing about', { s: 14, c: 'pf' }) + rs(40, 296, PF, { s: 14, gut: 'ppppp' }) + check(455, 320) +
          rs(40, 428, HF, { s: 14, gut: 'pppp' }) + check(455, 452)) +
        frag(5, t(510, 284, 'using an exists ≈ being handed an i', { s: 14, c: 'pf' }) + rs(510, 296, UE, { s: 14, gut: 'pppp' }) + check(890, 320) +
          rs(510, 410, HE, { s: 14, gut: 'ppp' }) + check(890, 434));
    } });

  const LEM = ['spec fn f(i: int) -> bool {', '    is_even(i * i)', '}', '', 'proof fn lemma_even_f(i: int)', '    requires is_even(i),', '    ensures f(i),', '{ … }'];
  const TEF = ['proof fn test_even_f()', '    ensures', '        forall|i: int| is_even(i) ==> f(i),', '{', '+2    lemma_even_f(i);', '}'];
  add({ s: 8, ti: 'When “just works” doesn’t', b: '3.9',
    tech: 'Left: lilac f(i) = is_even(i * i) and the lemma lemma_even_f (body shown as { … }), "the square of an even number is even". Right: test_even_f with ensures forall … and an empty body. Step 1: the real "postcondition not satisfied" with "failed this postcondition" under the forall. Step 2: lemma_even_f(i); types in; the real rustc error "cannot find value `i` in this scope" (its "similar name" suggestion cut). Step 3: caption.',
    mo: ['A forall that needs a lemma.', 'Empty body: postcondition not satisfied.', 'Call the lemma: no i in scope.', 'i lives inside the forall.'],
    vo: "Usually just works; not always. {s1} f of i says i times i is even, and this function promises f of i for every even i. With an empty body: postcondition not satisfied. The solver can't see on its own that the square of an even number is even. {s2} There's a lemma that proves it for one i. We just need an i to hand it. Call lemma even f of i, and Verus stops: cannot find value i in this scope. {s3} There is no i out here. It only exists inside the forall.",
    why: 'Shows exactly what is missing when proving a forall needs a lemma.',
    svg: () => hd('When “just works” doesn’t') + rs(40, 76, LEM, { s: 14, gut: 'sss pppp' }) + cap(40, 282, 'the square of an even number is even', { s: 14 }) +
      rs(360, 76, TEF, { s: 15, gut: 'pppppp' }) +
      frag(1, et(40, 296, 920, [R('error: postcondition not satisfied'), '22 | proof fn test_even_f()', R('   |       ---------------- at the end of the function body'), '24 |         forall|i: int| is_even(i) ==> f(i),', R('   |         ' + '^'.repeat(34) + ' failed this postcondition')])) +
      frag(2, gb(360, 76, TEF, 4, 'i', { s: 15, c: 'r', n: 2 }) +
        et(40, 444, 600, [R('error[E0425]: cannot find value `i` in this scope'), '26 |     lemma_even_f(i);', R('   |                  ^ not found in this scope')])) +
      frag(3, t(670, 486, 'There is no i out here.', { s: 19, w: 700 }) + t(670, 514, 'It lives inside the forall.', { s: 17, c: 'a' })) });

  const AF = ['proof fn test_even_f()', '    ensures', '        forall|i: int| is_even(i) ==> f(i),', '{', '+1    assert forall|i: int| is_even(i) implies f(i) by {', '+1        lemma_even_f(i);', '+1    }', '}'];
  const GC = ['proof fn test_g_proves_f(i: int)', '    requires exists|j: int| g(i, j),', '    ensures f(i),', '{', '    lemma_g_proves_f(i, choose|j: int| g(i, j));', '}'];
  add({ s: 8, ti: 'Step inside, or take it out', b: '3.9',
    tech: 'test_even_f again. Step 1: the assert forall … implies … by { lemma_even_f(i); } block types in; to the right a dashed teal "door": inside, i is a local; assumed is_even(i); to prove f(i); the lemma call gives it. Step 2: ✓ 4 verified, 0 errors; the general caption. Step 3: the mirror case: requires exists|j| g(i, j), lemma_g_proves_f(i, choose|j: int| g(i, j)); notes: the lemma’s statement, and that passing j alone fails (j not in scope); a bag and a token handed over. Step 4: ✓ and the closing line.',
    mo: ['assert forall … by.', 'Inside: i is yours, is_even(i) assumed.', 'The forall comes out: verified.', 'The mirror: choose the witness.', 'Step inside; take it out.'],
    vo: "That's what assert forall is for. {s1} Assert forall i, is even of i implies f of i, by, and a block. The block is a door into the forall: inside, i is a local, and is even of i is assumed. The block has to prove f of i, and the lemma call does. {s2} When the door closes, the whole forall comes out as a fact, and the postcondition verifies. {s3} The mirror case: using an exists when a lemma needs the witness. The requires says there's some j with g of i and j. Passing j fails, since j isn't in scope. So pass choose, bar j, g of i and j. {s4} choose takes the witness out and hands it to the lemma. Verified. To prove a forall, step inside it. To use an exists, take its witness out.",
    why: 'The two tools for the cases that usually just work, when they don’t.',
    svg: () => hd('Step inside, or take it out') + rs(40, 76, AF, { s: 14, gut: 'pppppppp' }) +
      frag(1, box(600, 112, 350, 150, 'pf', { fo: 0.05, dash: true }) + t(620, 140, 'inside the block', { s: 16, w: 700, c: 'pf' }) +
        t(620, 168, 'i:', { s: 14, m: 1 }) + t(660, 168, 'a local you can use', { s: 14 }) + t(620, 194, 'assumed:', { s: 14, c: 'd' }) + t(720, 194, 'is_even(i)', { s: 14, m: 1 }) +
        t(620, 220, 'to prove:', { s: 14, c: 'd' }) + t(720, 220, 'f(i)', { s: 14, m: 1 }) + t(620, 246, 'lemma_even_f(i) gives it', { s: 14, c: 'pf' })) +
      frag(2, ok(56, 290, '4 verified, 0 errors') + t(270, 290, 'assert forall|x| A implies B by { … }:  inside, x is yours and A is assumed; prove B.', { s: 14 })) +
      frag(3, rs(40, 330, GC, { s: 14, gut: 'pppppp' }) + gb(40, 330, GC, 4, 'choose|j: int| g(i, j)', { c: 'pf', fo: 0.15 }) +
        t(510, 352, 'lemma_g_proves_f(i, j): from g(i, j), proves f(i)', { s: 14, m: 1, c: 'd' }) +
        t(510, 378, 'lemma_g_proves_f(i, j);', { s: 14, m: 1 }) + t(710, 378, 'j not in scope', { s: 14, c: 'r' }) +
        bag(520, 400, 130, 90, 'exists j') + arr(660, 445, 760, 445, 'pf') + token(805, 445, 'j', null, { r: 30 })) +
      frag(4, ok(860, 450, 'verified', { ls: 14 }) + t(40, 530, 'To prove a forall, step inside it. To use an exists, take its witness out.', { s: 18, w: 700 })) });

  /* ============ S9 · Binary search ============ */
  const BS = ['fn binary_search(v: &Vec<u64>, k: u64) -> (r: usize)', '    requires', '        forall|i: int, j: int| 0 <= i <= j < v.len() ==> v[i] <= v[j],', '        exists|i: int| 0 <= i < v.len() && k == v[i],', '    ensures', '        r < v.len(),', '        k == v[r as int],'];
  add({ s: 9, ti: 'Binary search: the contract', b: '3.10',
    tech: 'binary_search’s signature, requires and ensures (exec line blue, clauses lilac). Step 1: v[i], v[j] in the sortedness line boxed gold; a two-faced stamp v[ i ] + v[ j ]. Step 2: v[i] in the exists boxed gold; a stamp v[ ? ]. Step 3: a sorted row 3 8 15 21 30 42 57 64 with indices; k = 30 marked; a gold dot under its cell, "the witness"; the promise.',
    mo: ['Binary search over a Vec<u64>.', 'Sorted: trigger v[i], v[j].', 'k is in v: trigger v[i].', 'The witness: wherever k lives.'],
    vo: "Now all of it at once, on binary search over a vector of u64. {s1} The first requires says the vector is sorted, with two indices: for every i at most j, v of i is at most v of j. Its trigger is the pair v of i, v of j. {s2} The second says k is in there somewhere: there exists an i in range with v of i equal to k. Its trigger is v of i. {s3} Picture the vector as a sorted row. The exists has a witness: wherever k lives. And the function promises to return an index r in range, with v of r equal to k.",
    why: 'The contract, with both quantifiers and their triggers in gold.',
    svg: () => hd('Binary search', 'the contract') + rs(40, 76, BS, { s: 15, gut: 'esssssss' }) +
      frag(1, gb(40, 76, BS, 2, 'v[i]', { s: 15 }) + gb(40, 76, BS, 2, 'v[j]', { s: 15 }) + stp(770, 168, 'v[ i ]', { s: 15 }) + stp(880, 168, 'v[ j ]', { s: 15 }) +
        line(790, 130, 860, 130, 'a', { sw: 3 }) + t(825, 212, 'sorted', { a: 'middle', s: 14, c: 'a' })) +
      frag(2, gb(40, 76, BS, 3, 'v[i]', { s: 15 }) + stp(825, 262, 'v[ ? ]', { s: 15, l: 'k is in v', lc: 'a' })) +
      frag(3, VALS.map((_, i) => t(cx(160, i, 70, 8), 334, String(i), { a: 'middle', s: 13, c: 'd' })).join('') +
        cells(160, 344, VALS, { w: 70, h: 44, gap: 8, s: 17, cs: ['k', 'k', 'k', 'k', 'a', 'k', 'k', 'k'] }) +
        `<circle cx="${cx(160, 4, 70, 8)}" cy="410" r="7" fill="${col('a')}"/>` + t(cx(160, 4, 70, 8), 434, 'the witness: k = 30', { a: 'middle', s: 14, c: 'a' }) +
        t(500, 490, 'The promise: return an r with r < v.len() and k == v[r as int].', { a: 'middle', s: 17 })) });

  const LOOP = ['let mut i1: usize = 0;', 'let mut i2: usize = v.len() - 1;', 'while i1 != i2', '    invariant', '        i2 < v.len(),', '        exists|i: int| i1 <= i <= i2 && k == v[i],', '        forall|i: int, j: int| 0 <= i <= j < v.len() ==> v[i] <= v[j],', '    decreases i2 - i1,', '{', '    let ix = i1 + (i2 - i1) / 2;', '    if v[ix] < k {', '        i1 = ix + 1;', '    } else {', '        i2 = ix;', '    }', '}', 'i1'];
  const band = (a, b, lab) => {
    const x1 = cx(40, a, 64, 6) - 26, x2 = cx(40, b, 64, 6) + 26;
    return path(`M${x1} 508 V518 H${x2} V508`, 'i', { sw: 2.5 }) + t(cx(40, a, 64, 6), 540, 'i1', { a: 'middle', s: 14, m: 1, w: 700 }) +
      (a !== b ? t(cx(40, b, 64, 6), 540, 'i2', { a: 'middle', s: 14, m: 1, w: 700 }) : '') + t(640, 534, lab, { s: 14, m: 1, c: 'd' });
  };
  add({ s: 9, ti: 'Binary search: the loop', b: '3.10',
    tech: 'The loop with its invariants (the body of binary_search). The row 3 … 64 under it, k = 30 at index 4 with a gold dot; a bracket from i1 = 0 to i2 = 7. Step 1: the exists invariant highlighted gold; "the witness stays between i1 and i2"; a note that the sortedness forall rides along (dropping it gives "invariant not satisfied at end of loop body"). Step 2: the bracket narrows to 4…7, "each lap: look at ix, move one end past it". Step 3: the bracket shrinks to 4, "i1 == i2: the witness is i1"; ✓ the ensures.',
    mo: ['Two indices close in.', 'Invariant: the witness is between them.', 'Each lap moves one end.', 'They meet: the witness is i1.'],
    vo: "Here's the loop: two indices, i1 and i2, close in on k. {s1} The key invariant is an exists: some i between i1 and i2 still has v of i equal to k. The witness is inside the bracket, and it never leaves. The sortedness forall rides along in the invariant, because the body needs it. {s2} Each lap looks at the midpoint, ix, and moves one end past it. {s3} When i1 meets i2, the witness has nowhere to hide: it's i1. So the function returns i1, and the ensures verifies.",
    why: 'The exists invariant as a witness that stays in a shrinking range.',
    svg: () => hd('Binary search', 'the loop') + rs(40, 64, LOOP, { s: 14, gut: 'eeepppppeeeeeeeee' }) +
      cells(40, 462, VALS, { w: 64, h: 36, gap: 6, cs: ['k', 'k', 'k', 'k', 'a', 'k', 'k', 'k'] }) + `<circle cx="${cx(40, 4, 64, 6)}" cy="492" r="4" fill="${col('a')}"/>` +
      band(0, 7, 'i1 = 0 · i2 = 7') +
      frag(1, D.rs(40, 64, LOOP, { s: 14, only: 'hl', hl: [5], hc: 'a' }) + gb(40, 64, LOOP, 5, 'v[i]') +
        t(700, 110, 'invariant:', { s: 16, w: 700, c: 'a' }) + t(700, 134, 'the witness is still', { s: 15 }) + t(700, 156, 'between i1 and i2', { s: 15 }) +
        t(700, 200, 'the sortedness forall', { s: 14, c: 'd' }) + t(700, 220, 'rides along: drop it, and', { s: 14, c: 'd' }) + t(700, 240, '“invariant not satisfied', { s: 14, c: 'd' }) + t(700, 260, 'at end of loop body”', { s: 14, c: 'd' })) +
      frag(2, blank(36, 502, 924, 50) + band(4, 7, 'i1 = 4 · i2 = 7') + t(700, 320, 'each lap: look at ix,', { s: 15 }) + t(700, 342, 'move one end past it', { s: 15 })) +
      frag(3, blank(36, 502, 924, 50) + band(4, 4, 'i1 = i2 = 4') + t(700, 400, 'i1 == i2:', { s: 16, w: 700, m: 1 }) + t(700, 424, 'the witness is i1', { s: 15, c: 'a' }) +
        ok(716, 456, 'k == v[r as int]', { ls: 14 })) });

  const MAIN = ['fn main() {', '    let mut v: Vec<u64> = Vec::new();', '    v.push(0);', '    v.push(10);', '    v.push(20);', '    v.push(30);', '    v.push(40);', '    assert(v[3] == 30);', '    let r = binary_search(&v, 30);', '    assert(r == 3);', '}'];
  const CALLEE = ['fn binary_search(v: &Vec<u64>, k: u64) -> (r: usize)', '    requires', '        …', '        exists|i: int| 0 <= i < v.len() && k == v[i],'];
  add({ s: 9, ti: 'Your turn: the missing witness', b: '3.10',
    tech: 'main with five pushes and the call; the line assert(v[3] == 30) dimmed and struck (removed). Right: the callee’s exists requires with v[i] gold and a glowing stamp v[ ? ]. Step 1: ring and the question "Without the assert, does the call verify?" Step 2: the real "precondition not satisfied", "failed precondition" under the exists; "push(30) isn’t shaped like v[ ? ]". Step 3: the line comes back; v[3] gold; candidate i = 3 ✓; the clean results line. ' + PAUSE,
    mo: ['main, without one assert.', 'Without it, does the call verify?', 'No: precondition not satisfied.', 'Put it back: v[3] is the witness.'],
    vo: "Your turn. This main builds the vector zero, ten, twenty, thirty, forty, and searches for 30. The line asserting v of 3 equals 30 has been taken out. The callee's exists has the trigger v of i. {s1} Without the assert, does the call verify? <gap 4> {s2} It doesn't: precondition not satisfied, and the failed precondition is the exists. Nothing in main is shaped like v of something; pushing 30 isn't. No candidate. {s3} Put the line back. v of 3 lights up, 3 is a candidate, and the call verifies. The line does nothing when the program runs. For the proof, it's the witness.",
    why: 'Pause beat 3: the witness has to be written down, even in exec code.',
    svg: () => hd('Your turn') + rs(40, 72, MAIN, { s: 14, gut: 'eeeeeeepeee', dim: [7] }) + strike(40, 72, MAIN, 7) +
      rs(420, 120, CALLEE, { s: 14, gut: 'esss' }) + gb(420, 120, CALLEE, 3, 'v[i]') + stp(560, 276, 'v[ ? ]', { l: 'the exists’s trigger', lc: 'a' }) +
      pause(1, 'Without the assert, does the call verify?', 680, 344) +
      frag(2, cap(640, 282, 'push(30) isn’t shaped like v[ ? ]', { s: 14 }) +
        et(40, 362, 920, [R('error: precondition not satisfied'), ' 6 |         exists|i: int| 0 <= i < v.len() && k == v[i],', R('   |         ' + '-'.repeat(44) + ' failed precondition'), '37 |     let r = binary_search(&v, 30);', R('   |             ' + '^'.repeat(21)), 'verification results:: 2 verified, 1 errors'])) +
      frag(3, cl(40, 72, MAIN, 7, '    assert(v[3] == 30);') + gb(40, 72, MAIN, 7, 'v[3]', { fo: 0.25 }) +
        blank(36, 360, 928, 160) + ic(40, 382, 'i = 3:  k == v[3]', { c: 'g', s: 15, fo: 0.12 }) + check(230, 405) +
        t(280, 404, 'verification results:: 3 verified, 0 errors', { s: 14, m: 1, c: 'g' }) +
        t(40, 470, 'The line does nothing when the program runs.', { s: 19, w: 600 }) + t(40, 500, 'For the proof, it’s the witness.', { s: 20, w: 700, c: 'a' })) });

  const FACTS = ['from the if:     v[ix] < k', 'old invariant:   i1 <= i_witness <= i2', '                 k == v[i_witness]', 'sorted:          v[i] <= v[j] when i <= j'];
  const GOAL = ['exists|i: int| ix + 1 <= i <= i2', '    && k == v[i]'];
  const PAIRS = [['(ix, ix)', 0], ['(ix, i_witness)', 0], ['(i_witness, ix)', 1], ['(i_witness, i_witness)', 0]];
  add({ s: 9, ti: 'One lap, in gold', b: '3.10',
    tech: 'Case v[ix] < k (i1 becomes ix + 1). Step 1: a panel of known facts; the two gold terms v[ix] and v[i_witness] boxed. Step 2: the new invariant to prove (exists, trigger v[i]) with a stamp v[ ? ]; two candidate cards: i = ix (ix + 1 <= ix: dead end, ✗) and i = i_witness (needs ix < i_witness, amber ?). Step 3: the sortedness pair stamp lands on the same two terms: four small cards, one lit: i_witness <= ix ==> v[i_witness] <= v[ix]; "so k <= v[ix], but v[ix] < k" with a red spark; "so ix < i_witness". Step 4: the row with ix at 3, the new bracket 4…7 and the gold dot inside; ✓; caption.',
    mo: ['One lap, case v[ix] < k.', 'Two gold terms in view.', 'The new exists tries both.', 'Sortedness rules out i_witness <= ix.', 'The witness is still inside: ✓.'],
    vo: "Here's one lap, and it's the heart of the whole idea. Take the case v of ix less than k, so i1 moves to ix plus 1. {s1} What does the solver know? v of ix is less than k. The old invariant gives a witness, i witness, between i1 and i2, with v of i witness equal to k. And the vector is sorted. Two terms are in view, in gold: v of ix and v of i witness. {s2} The new invariant is an exists with trigger v of i, so those two terms are its candidates. ix is a dead end: it isn't at least ix plus 1. i witness works, if it's past ix. {s3} For that, the sortedness forall lands on the same two terms, in all four combinations. One instance matters: if i witness is at most ix, then k is at most v of ix. But v of ix is less than k. That clashes, so i witness is past ix. {s4} The witness is still inside the new range, and the invariant holds. Two terms, two stamps, and the solver does every step itself. Your job was choosing statements whose triggers meet the terms the code already has.",
    why: 'The whole video’s idea, run on a real loop: triggers meeting the code’s own terms.',
    svg: () => {
      const fx = (i, sub) => { const c = FACTS[i].indexOf(sub); return rect(52 + c * 8.4 - 3, 124 + i * 26 - 16, sub.length * 8.4 + 6, 21, 'a', 0.18, { rx: 4, sw: 1.8 }); };
      return hd('One lap, in gold') + t(40, 92, 'case  v[ix] < k:  i1 becomes ix + 1', { s: 16, w: 700, m: 1 }) +
        frag(1, box(40, 102, 440, 116, 's', { fo: 0.05, rx: 8 }) + FACTS.map((l, i) => t(52, 118 + i * 26 + 6, l, { s: 14, m: 1 })).join('') +
          fx(0, 'v[ix]') + fx(2, 'v[i_witness]') + t(40, 240, 'two terms in view:  {a|v[ix]}  and  {a|v[i_witness]}', { s: 15 })) +
        frag(2, rs(40, 284, GOAL, { s: 14, title: 'the new invariant to prove', gut: 'ss' }) + gb(40, 284, GOAL, 1, 'v[i]') + stp(420, 322, 'v[ ? ]', { s: 15 }) +
          t(520, 100, 'candidates for i:', { s: 15, w: 700 }) +
          ic(520, 114, 'i = ix:  ix + 1 <= ix', { c: 'd', op: 0.7 }) + cross(740, 136) + t(760, 136, 'dead end', { s: 14, c: 'd' }) +
          ic(520, 156, 'i = i_witness:  needs ix < i_witness', { c: 'a' }) + verdict(866, 178, 'unknown', { l: false })) +
        frag(3, t(520, 226, 'sorted, trigger v[i], v[j], on the same two terms:', { s: 14, c: 'd' }) +
          PAIRS.map(([p, lit], k) => ic(520 + (k % 2) * 214, 238 + Math.floor(k / 2) * 36, p, { c: lit ? 'a' : 'd', op: lit ? 1 : 0.5, s: 13 })).join('') +
          ic(520, 318, 'i_witness <= ix ==> v[i_witness] <= v[ix]', { c: 'a', fo: 0.18 }) +
          t(520, 376, 'so k <= v[ix], but v[ix] < k', { s: 15 }) + spark(750, 371, 'r', 12) + t(775, 376, 'clash', { s: 15, c: 'r', w: 700 }) +
          t(520, 402, 'so  ix < i_witness', { s: 16, m: 1, c: 'g', w: 700 })) +
        frag(4, VALS.map((_, i) => t(cx(40, i, 50, 5), 430, i === 3 ? 'ix' : '', { a: 'middle', s: 13, m: 1, c: 'a' })).join('') +
          cells(40, 438, VALS, { w: 50, h: 34, gap: 5, s: 14, cs: ['k', 'k', 'k', 'd', 'a', 'k', 'k', 'k'] }) +
          path(`M${cx(40, 4, 50, 5) - 22} 478 V488 H${cx(40, 7, 50, 5) + 22} V478`, 'g', { sw: 2.5 }) + t(cx(40, 4, 50, 5), 508, 'ix + 1', { a: 'middle', s: 13, m: 1 }) + t(cx(40, 7, 50, 5), 508, 'i2', { a: 'middle', s: 13, m: 1 }) +
          `<circle cx="${cx(40, 4, 50, 5)}" cy="466" r="4" fill="${col('a')}"/>` + ok(500, 450, 'the invariant holds') +
          t(500, 492, 'Two terms, two stamps: the solver does every step itself.', { s: 15, w: 700 }) +
          t(500, 516, 'Your job: statements whose triggers meet the code’s terms.', { s: 15, c: 'a' }));
    } });

  const ADJ = ['requires', '    forall|i: int| 0 <= i < v.len() - 1 ==> #[trigger] v[i] <= v[i + 1],', '…', '    invariant', '        forall|i: int| 0 <= i < v.len() - 1 ==> #[trigger] v[i] <= v[i + 1],'];
  add({ s: 9, ti: 'Push, or fix', b: '3.10',
    tech: 'Sortedness swapped for the neighbour form in requires and invariant. Step 1: the real "while loop: resource limit (rlimit) exceeded" (caret under while i1 != i2 only), and a row of tilting mini dominoes. Step 2: a ten-cell row with v[ix] at 1 and v[i_witness] at 8 in gold, joined only by a chain of one-step links; "The search jumps; this definition only steps." Step 3: a small car; "fix the car before you push it"; caption.',
    mo: ['Sorted the tempting way.', 'A matching loop: rlimit exceeded.', 'Far apart: one link at a time.', 'Fix the definitions, not the proof.'],
    vo: "What if sortedness were written the tempting way, each element at most the next? {s1} Swap it into the requires and the invariant, and the loop hits a matching loop: while loop, resource limit exceeded. {s2} Even without the loop, it can't do the job. v of i witness and v of ix may be far apart, and relating them means walking the chain link by link, by induction. The search jumps; this definition only steps. {s3} If your car breaks down, it's usually better to fix the car than to push it. When the automation fails, check the definitions before you push the proof by hand.",
    why: 'Why the two-index definition matters: the fix is in the spec.',
    svg: () => {
      const C10 = Array.from({ length: 10 }, (_, i) => i === 1 ? 'v[ix]' : i === 8 ? 'v[iw]' : '');
      return hd('Push, or fix') + rs(40, 76, ADJ, { s: 14, gut: 'ss ss' }) + gb(40, 76, ADJ, 1, 'v[i]') + gb(40, 76, ADJ, 4, 'v[i]') +
        frag(1, et(40, 214, 920, [R('error: while loop: resource limit (rlimit) exceeded; consider rerunning with `--profile` for more details'), '13 |     while i1 != i2', R('   |     ^^^^^^^^^^^^^^'), 'verification results:: 2 verified, 1 errors']) +
          Array.from({ length: 7 }, (_, i) => `<g transform="rotate(${i * 7} ${770 + i * 24} 190)">` + rect(770 + i * 24, 150, 14, 40, 'a', 0.3, { rx: 2, sw: 1.2 }) + '</g>').join('')) +
        frag(2, cells(40, 356, C10, { w: 58, h: 36, gap: 6, s: 13, cs: C10.map(l => l ? 'a' : 'k') }) +
          Array.from({ length: 7 }, (_, i) => path(`M${cx(40, i + 1, 58, 6)} 398 Q${cx(40, i + 1, 58, 6) + 32} 420 ${cx(40, i + 2, 58, 6)} 398`, 'd', { sw: 2 })).join('') +
          t(40, 444, 'v[iw] is v[i_witness]: relating it to v[ix] takes seven links, by induction', { s: 13, c: 'd' }) +
          t(690, 372, 'The search jumps;', { s: 18, w: 700 }) + t(690, 398, 'this definition only steps.', { s: 18, w: 700, c: 'a' })) +
        frag(3, car(40, 476) + t(150, 494, 'If your car breaks down, fix the car before you push it.', { s: 18, w: 700 }) +
          cap(150, 520, 'When the automation fails, check the definitions before pushing the proof by hand.', { s: 15 }));
    } });

  /* ============ S10 · broadcast ============ */
  const LEMP = ['pub proof fn seq_contains_orig_elems_after_push<A>(s: Seq<A>, v: A, x: A)', '    requires', '        s.contains(x),', '    ensures', '        s.push(v).contains(x),', '{ … }'];
  const EX30 = ['proof fn example<A>(s: Seq<A>, v: A, x: A)', '    requires', '        s.contains(x),', '{', '    let t = s.push(v);', '    seq_contains_orig_elems_after_push(s, v, x);', '    assert(t.contains(x));', '}'];
  add({ s: 10, ti: 'A lemma you have to call', b: '3.11',
    tech: 'Top: the lemma seq_contains_orig_elems_after_push (requires s.contains(x), ensures s.push(v).contains(x); body shown as { … }). Below: example calls it, then asserts t.contains(x). Step 1: an arrow from the call; the fact card s.push(v).contains(x) lands on a shelf "known here"; ✓. Step 2: the call struck; the shelf empties; the real "assertion failed"; caption.',
    mo: ['An ordinary lemma.', 'Called: its fact is known here.', 'Not called: assertion failed.'],
    vo: "One last tool, built from everything so far. Here's an ordinary lemma: if s contains x, then s with v pushed on the end still contains x. {s1} The example function calls it. Its ensures drops onto the shelf as a fact about this s, this v and this x, and the assert that t contains x verifies. {s2} Delete the call, and the assert fails. A lemma's fact is there only where you call it. Sometimes you'd rather it were simply always there.",
    why: 'Sets up broadcast by showing the cost of an ordinary lemma.',
    svg: () => hd('A lemma you have to call') + rs(40, 76, LEMP, { s: 14, gut: 'pppppp' }) + rs(40, 240, EX30, { s: 14, gut: 'pppppppp' }) +
      frag(1, arr(482, LY(240, 5), 530, 300, 'pf') + ic(540, 290, 's.push(v).contains(x)', { c: 'pf', s: 15 }) + known(540, 336, 960, 'known here') + ok(556, 390, 'assert(t.contains(x)) verifies')) +
      frag(2, strike(40, 240, EX30, 5) + blank(520, 270, 440, 140) +
        et(520, 280, 440, [R('error: assertion failed'), '18 |     assert(t.contains(x));', R('   |            ^^^^^^^^^^^^^ assertion failed'), 'verification results:: 2 verified, 1 errors']) +
        t(40, 470, 'A lemma’s fact is there only where you call it.', { s: 20, w: 700 }) + cap(40, 500, 'Sometimes you’d rather it were always there.')) });

  const LEMB = ['pub broadcast proof fn seq_contains_orig_elems_after_push<A>(s: Seq<A>, v: A, x: A)', '    requires', '        s.contains(x),', '    ensures', '        s.push(v).contains(x),', '{ … }'];
  const LEMT = LEMB.map((l, i) => i === 4 ? '        #[trigger] s.push(v).contains(x),' : l);
  const EX31 = ['proof fn example<A>(s: Seq<A>, v: A, x: A)', '    requires', '        s.contains(x),', '{', '    broadcast use seq_contains_orig_elems_after_push;', '    let t = s.push(v);', '    assert(t.contains(x));', '}'];
  const GRP = ['broadcast use', '    vstd::seq_lib::group_seq_properties;'];
  add({ s: 10, ti: 'broadcast: a lemma that’s always on', b: '3.11',
    tech: 'The lemma, now with broadcast (boxed gold). Step 1: the real warning "broadcast functions should have explicit `#[trigger]` or `#![trigger ...]`". Step 2: #[trigger] lands on s.push(v).contains(x); the warning is replaced by the lemma read as a forall and a stamp s.push(v).contains(x). Step 3: example with broadcast use and no call; t.contains(x) lights gold (t = s.push(v)); ✓ "no call". Step 4: vstd’s group, broadcast use vstd::seq_lib::group_seq_properties; ✓ on the same example.',
    mo: ['Add broadcast.', 'Verus asks for a trigger.', 'Now it is a forall with a stamp.', 'broadcast use: it fires by itself.', 'vstd ships them in groups.'],
    vo: "That's what broadcast is for. Add the word broadcast, and the lemma becomes a forall: for every s, v and x, if s contains x, then s push v contains x. {s1} A forall needs a trigger, and Verus asks for one. {s2} Mark s push v contains x as the trigger. Now the lemma is a stamp, waiting for terms of that shape. {s3} broadcast use switches it on, for one proof or a whole module. In the example, t contains x, with t equal to s push v, has the trigger's shape, and the stamp fires by itself, with no call. {s4} vstd ships these in groups; one broadcast use of its sequence group proves the same example. Use them with care: each ambient fact matches every term of its shape, and costs the solver a little.",
    why: 'broadcast as a forall you switch on, triggers and all.',
    svg: () => hd('broadcast: a lemma that’s always on') + rs(40, 76, LEMB, { s: 14, gut: 'pppppp' }) + gb(40, 76, LEMB, 0, 'broadcast') +
      frag(1, et(40, 232, 920, [WARN(' broadcast functions should have explicit `#[trigger]` or `#![trigger ...]`'), ' 3 | pub broadcast proof fn seq_contains_orig_elems_after_push<A>(s: Seq<A>, v: A, x: A)', [['   | ' + '^'.repeat(40) + '…', 'a']]])) +
      frag(2, cl(40, 76, LEMB, 4, LEMT[4]) + gb(40, 76, LEMT, 4, 's.push(v).contains(x)') +
        blank(36, 228, 928, 100) + t(40, 252, 'now an ambient forall:', { s: 14, c: 'd' }) +
        t(40, 280, 'forall|s, v, x| s.contains(x) ==> s.push(v).contains(x)', { s: 15, m: 1 }) + stp(780, 290, 's.push(v).contains(x)', { s: 14 })) +
      frag(3, rs(40, 336, EX31, { s: 14, gut: 'pppppppp' }) + gb(40, 336, EX31, 6, 't.contains(x)', { fo: 0.25 }) + gb(40, 336, EX31, 4, 'broadcast use', { c: 'pf', fo: 0.12 }) +
        t(540, 356, 't = s.push(v), so t.contains(x)', { s: 14, m: 1 }) + t(540, 378, 'has the trigger’s shape', { s: 14, c: 'a' }) + ok(556, 410, 'verified, with no call')) +
      frag(4, rs(540, 450, GRP, { s: 14, title: 'vstd ships them in groups', gut: 'pp' }) + check(925, 485)) });

  /* ============ S11 · Outro ============ */
  add({ s: 11, ti: 'What the solver sees', b: '3.12',
    tech: 'Four recap lines build, each with a gold number chip. Step 5: an amber RLIMIT EXCEEDED stamp and the one-line tease. Step 6: a dark end band: What the Solver Sees · Verified Rust · video 3 of 9.',
    mo: ['So, what does the solver see?', 'forall: used where a trigger matches.', 'Choose triggers on purpose.', 'Watch for matching loops.', 'exists needs a witness.', 'When the budget runs out…', 'End card.'],
    vo: "So, what does the solver see? {s1} A forall is used only where a trigger matches: instances for terms in your proof with the trigger's shape, and no others. {s2} Choose triggers on purpose: every variable covered, no equals or less-than. Several parts in one trigger: all must match. Several triggers: any may. {s3} Watch for matching loops: quantify over i and j, not i and i plus 1. {s4} An exists needs a witness: mention one to prove it, choose one to use it. And to prove a forall with a lemma, step inside it with assert forall. {s5} When the solver does run out of budget, there are tools for seeing what it was doing all that time. {s6} Write the terms, and the solver sees them.",
    why: 'The method in four lines, a true tease, and the end card.',
    svg: () => {
      const L = (k, f, a, b) => frag(f, pill(40, 76 + k * 70, String(k + 1), 'a', { w: 34, s: 16 }) + t(92, 97 + k * 70, a, { s: 19, w: 700 }) + t(92, 121 + k * 70, b, { s: 15, c: 'd' }));
      return hd('What the solver sees') +
        L(0, 1, 'A forall is used only where a trigger matches.', 'Instances for terms in your proof that have the trigger’s shape, and no others.') +
        L(1, 2, 'Choose triggers on purpose.', 'Every variable covered; no == or <. More parts: all must match. More triggers: any may.') +
        L(2, 3, 'Watch for matching loops.', 'A trigger whose instances make new matches never stops: use i and j, not i and i + 1.') +
        L(3, 4, 'An exists needs a witness.', 'Mention one to prove it, choose one to use it; assert forall … by to prove a forall with a lemma.') +
        frag(5, stamp(150, 384, 'RLIMIT EXCEEDED', 'a', { s: 16 }) + t(300, 390, 'When the solver runs out of budget, there are tools for seeing what it was doing.', { s: 16 })) +
        frag(6, rect(0, 430, 1000, 132.5, BG, 0.96) + line(0, 430, 1000, 430, 'k') + t(500, 492, 'What the Solver Sees', { a: 'middle', s: 40, w: 800 }) + t(500, 528, 'Verified Rust · video 3 of 9', { a: 'middle', s: 17, c: 'd' }));
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
