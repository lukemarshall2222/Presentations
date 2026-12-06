/* Storyboard data: one entry per frame (Model-Checked Rust · video 4 of 5, "Write, Measure, Replay").
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 4)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   Code and output on screen were run with Kani 0.68.0 (CBMC 6.11.0); output is cut with "…".
   On screen and in the VO, the video never mentions the documents it is drawn from. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, stamp, check, cross, ring, rs, tty, trust, cbmc, verdict, col, n1, hl } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What to carry in', fam: 'pf' },
    { id: 'S2', name: 'Experimental means -Z', fam: 'tr' },
    { id: 'S3', name: 'The harness Kani writes', fam: 'pf' },
    { id: 'S4', name: 'Which functions get one', fam: 'ex' },
    { id: 'S5', name: 'What goes into it', fam: 'sp' },
    { id: 'S6', name: 'Contracts', fam: 'sp' },
    { id: 'S7', name: '60 seconds, 20 rounds', fam: 'a' },
    { id: 'S8', name: 'What green promises', fam: 'er' },
    { id: 'S9', name: 'Coverage', fam: 'ok' },
    { id: 'S10', name: 'Concrete playback', fam: 'z' },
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
  const hd = (s, x = 40) => t(x, 50, s, { s: 24, w: 800 });
  const ringAt = f => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const BG = '#111318', CARD = '#1b1f27';
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.rx || 0}" fill="${col(c)}" fill-opacity="${fo}"${o.sw ? ` stroke="${col(o.sc || c)}" stroke-width="${o.sw}"` : ''}${o.dash ? ' stroke-dasharray="6 5"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const path = (d, c, o = {}) => `<path d="${d}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.2}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const grp = (inner, op) => `<g opacity="${op}">${inner}</g>`;
  // code-card geometry (rs): centre y and baseline of line i, x of column c
  const LY = (y, i, s = 14) => n1(y + 9 + i * s * 1.5 + s * 0.75);
  const BL = (y, i, s = 14) => n1(y + 9 + s + i * s * 1.5);
  const CX = (x, c, s = 14) => n1(x + 16 + c * s * 0.6);
  // rewrite line i of a card in place, in one colour
  const reline = (x, y, i, w, txt, c = 'a', s = 14) => rect(x + 12, y + 9 + i * s * 1.5 - 1, w - 15, s * 1.5 + 1, CARD, 1) +
    `<text x="${n1(x + 16)}" y="${BL(y, i, s)}" font-size="${s}" class="mono" xml:space="preserve" fill="${col(c)}">${D.e(txt)}</text>`;
  // verdict marks beside a code line (y is the line's centre)
  const ok = (x, y, s = 24) => check(x, y + s * 0.36, 'g', s);
  const no = (x, y, s = 24) => cross(x, y + s * 0.36, 'r', s);

  // terminal rows: "$ …" is a command (its -Z flags orange); other strings get their result words coloured
  const RES = /(SUCCESSFUL|SUCCESS|Success|FAILURE|FAILED|Failure|UNCOVERED|COVERED|SATISFIED|\(bounded\))/;
  const RC = { SUCCESSFUL: 'g', SUCCESS: 'g', Success: 'g', FAILURE: 'r', FAILED: 'r', Failure: 'r', UNCOVERED: 'a', COVERED: 'g', SATISFIED: 'g', '(bounded)': 'a' };
  const K = (s, base = 'p') => s.split(RES).filter(q => q !== '').map(q => [q, RC[q] || base]);
  const CMD = s => s.split(/(-Z [a-z-]+)/).filter(Boolean).map(q => [q, /^-Z /.test(q) ? 'tr' : 'i']);
  const DM = s => [[s, 'd']];
  const AM = s => [[s, 'a']];
  const TT = (x, y, w, rows, o = {}) => {
    const s = o.s || 13;
    const R = rows.map(r => typeof r !== 'string' ? r : r.startsWith('$ ') ? CMD(r) : K(r));
    return tty(x, y, w, n1(30 + rows.length * s * 1.45 + 12), R, { ...o, s });
  };
  const TTh = (n, s = 13) => n1(30 + n * s * 1.45 + 12);
  // the orange padlock after row i of a terminal (len = characters in that row)
  const lockRow = (x, y, i, len, s = 13) => trust(n1(x + 14 + len * s * 0.6 + 16), n1(y + 30 + s + i * s * 1.45 - s * 0.42));
  // an open padlock
  const lockOpen = (x, y, c = 'g', k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-5 -2 V-9 a5 5 0 0 1 10 0 V-7" fill="none" stroke="${col(c)}" stroke-width="2"/>` +
    `<rect x="-7.5" y="-2" width="15" height="11" rx="2" fill="${col(c)}"/><circle cx="0" cy="3" r="1.6" fill="#111318"/></g>`;
  // every value of a type: a lilac cloud of dots
  const cloud = (cx, cy, rx, ry, o = {}) => {
    const n = o.n || Math.round(rx * ry / 55);
    let s = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${col('sp')}" fill-opacity="${o.fo != null ? o.fo : 0.12}" stroke="${col('sp')}" stroke-width="1.5" stroke-dasharray="4 4"${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
    for (let k = 0; k < n; k++) {
      const r = Math.sqrt((k + 0.5) / n), th = k * 2.39996;
      s += `<circle cx="${n1(cx + r * rx * 0.82 * Math.cos(th))}" cy="${n1(cy + r * ry * 0.78 * Math.sin(th))}" r="2.3" fill="${col('sp')}"${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
    }
    return s;
  };
  const dot = (x, y, c = 'r', r = 5) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${col(c)}"/>`;
  // a loop drawn as a coil of n turns, dx apart
  const coil = (x, y, n, dx, h, c = 'p', o = {}) => {
    let s = '';
    for (let k = 0; k < n; k++) s += `<ellipse cx="${n1(x + k * dx)}" cy="${y}" rx="${n1(dx * 0.85)}" ry="${n1(h / 2)}" fill="none" stroke="${col(typeof c === 'function' ? c(k) : c)}" stroke-width="2"${o.op != null ? ` opacity="${typeof o.op === 'function' ? o.op(k) : o.op}"` : ''}/>`;
    return s;
  };
  // tool icons: a pen (write), a ruler (measure), a replay arrow (replay)
  const pen = (x, y, c = 'pf') => `<g transform="translate(${x} ${y}) rotate(40)"><rect x="-7" y="-30" width="14" height="40" rx="3" fill="${col(c)}" fill-opacity=".15" stroke="${col(c)}" stroke-width="2.5"/>` +
    `<path d="M-7 10 L0 26 L7 10 Z" fill="${col(c)}"/><line x1="-7" y1="-20" x2="7" y2="-20" stroke="${col(c)}" stroke-width="2"/></g>`;
  const ruler = (x, y, c = 'a') => `<g transform="translate(${x} ${y}) rotate(-20)">` + rect(-36, -11, 72, 22, c, 0.12, { sw: 2.5, rx: 3 }) +
    [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => line(-30 + i * 7.5, -11, -30 + i * 7.5, -11 + (i % 2 ? 6 : 11), c, { sw: 1.8 })).join('') + '</g>';
  const replay = (x, y, c = 'r') => path(`M ${x + 18} ${y - 14} A 23 23 0 1 0 ${x + 23} ${y + 3}`, c, { sw: 3 }) +
    `<polygon points="${x + 24},${y - 25} ${x + 25},${y - 6} ${x + 8},${y - 13}" fill="${col(c)}"/>` +
    `<polygon points="${x - 6},${y - 9} ${x - 6},${y + 9} ${x + 9},${y}" fill="${col(c)}"/>`;
  const stopwatch = (x, y, c = 'a') => `<circle cx="${x}" cy="${y}" r="26" fill="${col(c)}" fill-opacity=".1" stroke="${col(c)}" stroke-width="2.5"/>` +
    rect(x - 6, y - 36, 12, 8, c, 0.9, { rx: 2 }) + line(x, y, x + 13, y - 13, c, { sw: 3 }) + `<circle cx="${x}" cy="${y}" r="3" fill="${col(c)}"/>`;
  // a framed tile with a colour chip and a title
  const tile = (x, y, w, h, c, title) => box(x, y, w, h, 'k', { fo: 0.04 }) + rect(x + 14, y + 14, 8, 24, c, 0.95, { rx: 2 }) + t(x + 32, y + 32, title, { s: 18, w: 700 });

  /* ---------------- shared code ---------------- */
  const EST = ['fn estimate_size(x: u32) -> u32 {', '    if x < 256 {', '        if x < 128 {', '            return 1;', '        } else {', '            return 3;', '        }', '    } else if x < 1024 {', '        if x > 1022 {', '            panic!("Oh no, a failing corner case!");', '        } else {', '            return 5;', '        }', '    } else {', '        if x < 2048 {', '            return 7;', '        } else {', '            return 9;', '        }', '    }', '}'];
  const HARN = ['#[kani::proof]', 'fn check_estimate_size() {', '    let x: u32 = kani::any();', '    estimate_size(x);', '}'];
  // the second estimate_size (coverage crate, src/lib.rs lines 1–23) and its harness (lines 25–32)
  const V2 = ['fn estimate_size(x: u32) -> u32 {', '    assert!(x < 4096);', '', '    if x < 256 {', '        if x < 128 {', '            return 1;', '        } else {', '            return 3;', '        }', '    } else if x < 1024 {', '        if x > 1022 {', '            return 4;', '        } else {', '            return 5;', '        }', '    } else {', '        if x < 2048 {', '            return 7;', '        } else {', '            return 9;', '        }', '    }', '}'];
  const VS = n => ['#[cfg(kani)]', '#[kani::proof]', 'fn verify_success() {', '    let x: u32 = kani::any();', `a|    kani::assume(x < ${n});`, '    let y = estimate_size(x);', '    assert!(y < 10);', '}'];
  const REG = [[1, 1, 4, 15], [5, 12, 5, 19], [6, 20, 6, 21], [8, 20, 8, 21], [10, 15, 10, 23], [11, 12, 11, 20], [12, 20, 12, 21], [14, 20, 14, 21], [17, 12, 17, 20], [18, 20, 18, 21], [20, 20, 20, 21], [23, 1, 23, 2]];
  const CVX = 66, CVY = 56, RX = 392;
  // the V2 card with its line numbers
  const v2card = (o = {}) => rs(CVX, CVY, V2, { s: 14, gut: 'e'.repeat(23), hl: o.hl, hc: o.hc }) +
    V2.map((_, i) => t(CVX - 7, BL(CVY, i), String(i + 1), { a: 'end', s: 13, c: 'd', m: 1 })).join('');
  // underline one coverage region (line:col – line:col, end exclusive) on the V2 card
  const region = ([l0, c0, l1, c1], c = 'g', op) => {
    let o = '';
    for (let l = l0; l <= l1; l++) {
      const txt = V2[l - 1];
      if (!txt.trim()) continue;
      const a = l === l0 ? c0 - 1 : txt.search(/\S/), b = l === l1 ? c1 - 1 : txt.length;
      if (b > a) o += line(CX(CVX, a), BL(CVY, l - 1) + 4, CX(CVX, b), BL(CVY, l - 1) + 4, c, { sw: 2.5, op });
    }
    return o;
  };
  const SUMH = '| Crate | Selected Function | Kind of Automatic Harness | Verification Result |';
  const SR = (fn, res) => `| sizes | ${fn.padEnd(17)} | #[kani::proof]            | ${res.padEnd(19)} |`;

  /* ============ S0 · Cold open ============ */
  const CA = ['pub fn estimate_size(x: u32) -> u32 {', '    …  // returns 1, 3, 5, 7 or 9', '}'];
  const CB = ['pub fn average(a: u32, b: u32) -> u32 {', '    (a + b) / 2', '}'];
  const CC = ['pub fn midpoint(a: u32, b: u32) -> u32 {', '    a / 2 + b / 2 + (a % 2 + b % 2) / 2', '}'];
  const CD = ['pub fn initial(name: &str) -> Option<char> {', '    name.chars().next()', '}'];
  add({ s: 0, ti: 'Four functions, no harnesses', b: '4.1',
    tech: 'Four blue code cards in a 2 × 2 grid: estimate_size (body folded to "… // returns 1, 3, 5, 7 or 9"), average, midpoint, initial. No harness anywhere. Below, a full-width terminal. Step 1: the command types itself; "-Z autoharness" is orange with a padlock after it. Step 2: "Kani generated automatic harnesses for 3 function(s): …" and the skipped table (initial, dim grey, with its reason); a grey "skipped" tag lands on the initial card. Step 3: the Autoharness Summary rows (midpoint green Success, average and estimate_size red Failure) and the Complete line; ✓ beside midpoint, ✗ beside average and estimate_size.',
    mo: ['Four functions, no tests, no harnesses.', 'One command, behind -Z autoharness.', 'Three selected; initial skipped, with a reason.', 'midpoint passes; average and estimate_size fail.'],
    vo: "Here's a small Rust crate with four functions. estimate_size sorts a number into one of five size classes. average and midpoint both find the middle of two numbers. And initial returns the first character of a name. There are no tests here, and no harnesses. {s1} Now run one command: cargo kani autoharness, with -Z autoharness. {s2} Kani picks three of the four functions to check, and sets initial aside, with a reason. {s3} Then it checks each one for every possible input. midpoint passes. average fails, and so does estimate_size. Kani wrote a harness for three functions, checked every input, and found two bugs. We didn't write a line.",
    why: 'The promise of the video in one run: bugs found with no harness written.',
    svg: () => {
      const ty = 272;
      return hd('Four functions, no harnesses') +
        rs(40, 76, CA, { gut: 'eee' }) + rs(500, 76, CB, { gut: 'eee' }) + rs(40, 170, CC, { gut: 'eee' }) + rs(500, 170, CD, { gut: 'eee' }) +
        TT(40, ty, 920, ['$ cargo kani autoharness -Z autoharness', 'Kani generated automatic harnesses for 3 function(s): …', 'Kani did not generate automatic harnesses for 1 function(s).',
          DM('| sizes | initial          | Requires --bounded-arguments for argument(s) name: &str |'), '…', 'Autoharness Summary:', SUMH,
          SR('midpoint', 'Success'), SR('average', 'Failure'), SR('estimate_size', 'Failure'), 'Complete - 1 successfully verified functions, 2 failures, 3 total.'],
          { f: { 0: 1, 1: 2, 2: 2, 3: 2, 4: 3, 5: 3, 6: 3, 7: 3, 8: 3, 9: 3, 10: 3 } }) +
        frag(1, lockRow(40, ty, 0, 39)) +
        frag(2, pill(740, 199, 'skipped', 'd', { s: 13, h: 24 })) +
        frag(3, ok(450, 210.5) + no(885, 116.5) + no(450, 116.5));
    } });

  add({ s: 0, ti: 'Write, Measure, Replay', b: '4.1',
    tech: 'Top left: the summary table from the run. Step 1: a red-edged tag "which input?" pinned by an arrow to estimate_size’s red row. Step 2: a green-edged tag "did it reach every line?" pinned to midpoint’s green row. Step 3: three tool icons build across the screen, each with its name, the experimental feature under it in orange and a padlock: a pen (Write · autoharness), a ruler (Measure · coverage), a replay arrow (Replay · concrete playback). Step 4: a dark band with the title card.',
    mo: ['A result is half the story.', 'Which input broke estimate_size?', 'Did midpoint’s checks reach every line?', 'Three jobs, three experimental tools.', 'Write, Measure, Replay · video 4 of 5.'],
    vo: "But a result is only half the story. {s1} estimate_size failed. Which input broke it? {s2} midpoint passed. But did its checks actually reach every line? {s3} That's three jobs. Write the harnesses. Measure how much of the code they reached. And replay a failure as an ordinary test you can step through. Kani has a tool for each of them, and all three are experimental. {s4} This video is about all three: write, measure, replay.",
    why: 'Turns the cold open into the three questions the video answers, and names it.',
    svg: () => {
      const ty = 84, ry = i => ty + 30 + 13 + i * 18.85 - 4;
      const tool = (x, icon, name, feat) => icon + t(x, 374, name, { a: 'middle', s: 24, w: 800 }) +
        t(x - 8, 402, feat, { a: 'middle', s: 14, c: 'tr', m: 1 }) + trust(n1(x - 8 + feat.length * 4.2 + 14), 397);
      return hd('Two questions') +
        TT(40, ty, 650, [SUMH, SR('midpoint', 'Success'), SR('average', 'Failure'), SR('estimate_size', 'Failure'), '…', 'Complete - 1 successfully verified functions, 2 failures, 3 total.']) +
        frag(1, arr(722, ry(3), 696, ry(3), 'r') + box(728, ry(3) - 18, 200, 36, 'r', { fo: 0.1, rx: 6, l: 'which input?', ls: 17 })) +
        frag(2, arr(722, ry(1), 696, ry(1), 'g') + box(728, ry(1) - 18, 230, 36, 'g', { fo: 0.1, rx: 6, l: 'did it reach every line?', ls: 16 })) +
        frag(3, tool(200, pen(200, 300), 'Write', 'autoharness') + tool(500, ruler(500, 304), 'Measure', 'coverage') + tool(800, replay(800, 306), 'Replay', 'concrete playback')) +
        frag(4, rect(0, 432, 1000, 130.5, BG, 0.97) + t(500, 490, 'Write, Measure, Replay', { a: 'middle', s: 46, w: 800 }) +
          t(500, 526, 'Model-Checked Rust · video 4 of 5', { a: 'middle', s: 18, c: 'd' }));
    } });

  /* ============ S1 · What to carry in ============ */
  add({ s: 1, ti: 'What to carry in', b: '4.2',
    tech: 'Four tiles built in turn, each with a colour chip. 1 (teal): the check_estimate_size harness, a lilac cloud "every u32" flowing into a blue estimate_size box. 2 (gold): kani::assume(x < 4096); a number line 0 … u32::MAX, lilac up to a gold cut at 4096, dim beyond it ("never checked"). 3 (red): Check 1 / Status: FAILURE / Description, then VERIFICATION:- FAILED and the Complete line. 4 (gold): a loop as a coil, cut by a gold line after a fixed number of turns, turns beyond it dim; a red tag "unwinding assertion".',
    mo: ['Four things to carry in.', 'A harness is a test with every input.', 'Assumptions narrow the cloud.', 'Reading a result.', 'Proofs are bounded.'],
    vo: "First, four things to carry in. {s1} A proof harness is a test with every input. kani::any() stands for every u32 at once, so this one call checks estimate_size for all four billion of them. {s2} Assumptions narrow that cloud. With kani::assume, x less than 4096, inputs the assumption rules out are never checked. {s3} Each check gets a status, and one failure fails the harness. Here the panic is reachable, so the verdict is failed. {s4} And proofs are bounded. Kani unrolls each loop a fixed number of times. If that isn't enough, it says so with a failed unwinding assertion. It doesn't stay quiet.",
    why: 'The Kani basics the rest of the video leans on, so it stands alone.',
    svg: () => {
      const T1 = tile(40, 112, 555, 204, 'pf', 'A harness is a test with every input') +
        rs(56, 158, HARN, { s: 14, gut: 'hhhhh' }) + cloud(392, 222, 42, 38) + t(392, 280, 'every u32', { a: 'middle', s: 14, c: 'sp' }) +
        arr(438, 222, 474, 222, 'd') + box(476, 202, 114, 40, 'ex', { l: 'estimate_size', ls: 13, lm: 1, rx: 6 });
      const T2 = tile(610, 112, 350, 204, 'a', 'Assumptions narrow the cloud') +
        rs(626, 156, ['kani::assume(x < 4096);'], { s: 14 }) +
        rect(630, 236, 80, 18, 'sp', 0.55, { rx: 3 }) + rect(710, 236, 230, 18, 'sp', 0.1, { rx: 3 }) + line(710, 222, 710, 268, 'a', { sw: 3 }) +
        cap(630, 290, '0', { s: 13 }) + t(710, 290, '4096', { a: 'middle', s: 13, c: 'a', m: 1 }) + cap(940, 290, 'u32::MAX', { a: 'end', s: 13, m: 1 }) +
        cap(825, 222, 'never checked', { a: 'middle', s: 14 });
      const T3 = tile(40, 326, 555, 220, 'r', 'Reading a result') +
        TT(56, 368, 534, ['Check 1: estimate_size.assertion.1', '   - Status: FAILURE', '   - Description: "Oh no, a failing corner case!"', '…', 'VERIFICATION:- FAILED', 'Complete - 0 successfully verified harnesses, 1 failures, 1 total.']);
      const T4 = tile(610, 326, 350, 220, 'a', 'Proofs are bounded') +
        coil(644, 430, 13, 20, 54, 'p', { op: k => k < 8 ? 1 : 0.22 }) + line(798, 400, 798, 468, 'a', { sw: 3 }) +
        cap(630, 386, 'unrolled a fixed number of times', { s: 13 }) +
        pill(706, 486, 'unwinding assertion', 'r', { s: 13, m: 1, h: 26 });
      return hd('What to carry in') + frag(1, T1) + frag(2, T2) + frag(3, T3) + frag(4, T4);
    } });

  /* ============ S2 · Experimental means -Z ============ */
  add({ s: 2, ti: 'Experimental means -Z', b: '4.3',
    tech: 'Three orange doors in a row, each with a nameplate and a big padlock: autoharness, coverage, concrete playback. Terminal under them. Step 1: "$ cargo kani autoharness" and the red error; the first door gets a red outline. Step 2: the command again with -Z autoharness; the first padlock is replaced by an open green one and the key "-Z autoharness" appears on the door; the run starts. Step 3: the other doors show their keys: -Z source-coverage (with --coverage), -Z concrete-playback (with --concrete-playback=…). Step 4: one mono line "-Z <feature> = --unstable <feature> · full list: kani --help" and a dim note on change between versions. The orange padlock stays beside every command for the rest of the video.',
    mo: ['Three experimental tools, three locked doors.', 'Without the flag: an error.', 'With -Z autoharness: it runs.', 'The other two keys.', '-Z = --unstable; kani --help lists them.'],
    vo: "All three tools sit behind a flag, because they're experimental. {s1} Ask for autoharness without it, and Kani refuses: the autoharness subcommand is unstable and requires -Z autoharness. {s2} Add the flag, and it runs. {s3} The other two work the same way. Coverage is the coverage option, and its key is -Z source-coverage. Concrete playback is the concrete playback option, and its key is -Z concrete-playback. {s4} -Z is short for dash dash unstable, and kani dash dash help lists every feature. The flag means you always know when you're using one, because experimental options and output can change from one version to the next.",
    why: 'One rule for all three tools: no -Z, no feature.',
    svg: () => {
      const door = (x, name) => box(x, 112, 240, 156, 'tr', { fo: 0.05 }) + t(x + 120, 146, name, { a: 'middle', s: 20, w: 700 });
      const key = (x, k, w) => t(x + 120, 236, k, { a: 'middle', s: 14, m: 1, c: 'tr' }) + t(x + 120, 256, w, { a: 'middle', s: 13, m: 1, c: 'd' });
      const ty = 290;
      return hd('Experimental means -Z') +
        door(70, 'autoharness') + door(380, 'coverage') + door(690, 'concrete playback') +
        fragOut(2, trust(190, 190, { s: 2.4 })) + trust(500, 190, { s: 2.4 }) + trust(810, 190, { s: 2.4 }) +
        frag(1, fragOut(2, box(70, 112, 240, 156, 'r', { fo: 0, sw: 3 }))) +
        frag(2, lockOpen(190, 190, 'g', 2.4) + t(190, 236, '-Z autoharness', { a: 'middle', s: 14, m: 1, c: 'g' })) +
        frag(3, key(380, '-Z source-coverage', 'with --coverage') + key(690, '-Z concrete-playback', 'with --concrete-playback=…')) +
        TT(40, ty, 920, ['$ cargo kani autoharness', [['error', 'r'], [': The `autoharness` subcommand is unstable and requires -Z autoharness', 'i']],
          '$ cargo kani autoharness -Z autoharness', 'Kani generated automatic harnesses for 3 function(s): …'], { f: { 0: 1, 1: 1, 2: 2, 3: 2 } }) +
        frag(2, lockRow(40, ty, 2, 39)) +
        frag(4, t(500, 456, '-Z <feature>  =  --unstable <feature>   ·   full list: kani --help', { a: 'middle', s: 18, m: 1, c: 'tr' }) +
          cap(500, 492, 'Experimental options and output can change from one version to the next.', { a: 'middle', s: 16 }));
    } });

  /* ============ S3 · The harness Kani writes ============ */
  add({ s: 3, ti: 'The harness you would have written', b: '4.4',
    tech: 'Left: the teal check_estimate_size harness (16 px). Step 1: an arrow down to the same shape for any function f: a teal card whose let and call lines are gold (x = kani::any(), one per argument; f(x)). Step 2: on the right, a teal stamp "for each function" presses beside each selected function: blue boxes average, estimate_size, midpoint, each with a dashed teal ghost harness. Step 3: the caption "The harnesses live inside Kani: your source doesn’t change." and the two commands, each with its padlock: cargo kani autoharness -Z autoharness (a package), kani autoharness -Z autoharness file.rs (one file).',
    mo: ['The harness you’d write by hand.', 'Its shape, for any f.', 'Kani writes one for each function.', 'Inside Kani; two ways to run it.'],
    vo: "Here's the harness you'd write by hand for estimate_size: make an arbitrary x, then call the function. {s1} Look at its shape. Nothing in it is really about estimate_size. For any function f, make each argument with kani::any(), then call f. {s2} That's so predictable that Kani can write it for you. For every function it can, it makes one of these harnesses, and checks everything that can go wrong inside: panics, overflow, division by zero, bad memory access. {s3} These harnesses live inside Kani, and your source doesn't change. Use cargo kani autoharness for a package, or kani autoharness with a file name for one file. Either way, with -Z autoharness.",
    why: 'What an automatic harness is: the obvious harness, written for you.',
    svg: () => {
      const T = ['#[kani::proof]', 'fn harness_for_f() {', 'a|    let x = kani::any();  // one per argument', 'a|    f(x);', '}'];
      const fn = (y, name) => box(570, y, 170, 44, 'ex', { l: name, ls: 15, lm: 1, rx: 6 }) + arr(746, y + 22, 780, y + 22, 'pf') +
        box(786, y, 150, 44, 'pf', { fo: 0.05, dash: 1, rx: 6, l: 'harness', ls: 14 });
      return hd('The harness you would have written') +
        rs(60, 96, HARN, { s: 16, gut: 'hhhhh', title: 'by hand' }) +
        frag(1, arr(200, 244, 200, 270, 'd') + rs(60, 292, T, { s: 15, gut: 'hhhhh', title: 'the same shape, for any function f' })) +
        frag(2, box(570, 96, 190, 50, 'pf', { fo: 0.18, rx: 8, l: 'for each function', ls: 17 }) + fn(176, 'average') + fn(236, 'estimate_size') + fn(296, 'midpoint') +
          cap(570, 376, 'checks panics, overflow, division by zero, memory', { s: 14 })) +
        frag(3, t(40, 462, 'The harnesses live inside Kani: your source doesn’t change.', { s: 19, w: 600 }) +
          t(40, 500, '$ cargo kani autoharness {tr|-Z autoharness}', { s: 15, m: 1 }) + trust(408, 495) + cap(450, 500, 'a package') +
          t(40, 530, '$ kani autoharness {tr|-Z autoharness} file.rs', { s: 15, m: 1 }) + trust(426, 525) + cap(450, 530, 'one file'));
    } });

  add({ s: 3, ti: 'Output in three stages', b: '4.4',
    tech: 'Three labelled areas. Step 1, BEFORE: the Selected Function table (average, estimate_size, midpoint) and a grey dashed tray "skipped: initial" (its reason sits in a second table). Step 2, DURING: four small CBMC machines side by side ("-j N caps the threads" beside them) and a terminal where results interleave, each line tagged Thread 1, Thread 12, Thread 9, with average’s short FAILED block. Step 3, AFTER: the summary table, successes first, and the Complete line; a caption "the table to read".',
    mo: ['Output comes in three stages.', 'Before: selected and skipped.', 'During: parallel, in any order.', 'After: the summary table.'],
    vo: "The output comes in three stages. {s1} Before anything runs, two tables: the functions Kani selected, and the ones it skipped, each with a reason. {s2} Then the harnesses run in parallel, one checker per thread, so results arrive in whatever order they finish. Every line is tagged with its thread, and each harness prints a short verdict. If memory runs out, dash j caps the number of threads. {s3} At the end comes the summary table, successes first, and one line with the totals. That table is the one to read.",
    why: 'How to read a parallel autoharness run without getting lost.',
    svg: () => hd('Output in three stages') +
      frag(1, t(40, 104, 'BEFORE', { s: 15, w: 800, c: 'd' }) +
        TT(40, 116, 270, ['| Crate | Selected Function |', '| sizes | average           |', '| sizes | estimate_size     |', '| sizes | midpoint          |']) +
        box(40, 248, 270, 64, 'd', { fo: 0.04, dash: 1, rx: 8 }) + t(56, 274, 'skipped: initial', { s: 14, m: 1, c: 'd' }) + cap(56, 298, 'its reason in a second table', { s: 13 })) +
      frag(2, t(330, 104, 'DURING', { s: 15, w: 800, c: 'd' }) + [0, 1, 2, 3].map(i => cbmc(330 + i * 72, 114, { w: 62, h: 40, ls: 13 })).join('') +
        cap(630, 140, '-j N caps the threads', { s: 14, m: 1 }) +
        TT(330, 166, 630, ['Thread 1: Autoharness: Checking function estimate_size …', 'Thread 12: Autoharness: Checking function average …', 'Thread 12:', 'VERIFICATION RESULT:', ' ** 1 of 3 failed',
          'Failed Checks: attempt to add with overflow', '…', 'Thread 9: Autoharness: Checking function midpoint …'])) +
      frag(3, t(40, 394, 'AFTER', { s: 15, w: 800, c: 'd' }) +
        TT(40, 406, 660, [SUMH, SR('midpoint', 'Success'), SR('average', 'Failure'), SR('estimate_size', 'Failure'), 'Complete - 1 successfully verified functions, 2 failures, 3 total.']) +
        t(724, 462, 'the table to read', { s: 20, w: 700, c: 'a' }) + cap(724, 490, 'successes first,', { s: 15 }) + cap(724, 512, 'then failures', { s: 15 })) });

  add({ s: 3, ti: 'One at a time, in full', b: '4.4',
    tech: 'Top: the command with --output-format=regular appended (padlock). Step 1, left: estimate_size’s block in the familiar per-check form (Check 1: estimate_size.assertion.1, red FAILURE, description, location). Step 2, right: average’s check "attempt to add with overflow" at src/lib.rs:24:5; under it the average card with (a + b) underlined red, and two blue u32 bars whose sum (red past the line) runs beyond a dashed u32::MAX. Step 3, left: the midpoint card with a green ✓, "halves first: nothing overflows". Step 4: a bottom line contrasting terse and regular output.',
    mo: ['--output-format=regular.', 'estimate_size, check by check.', 'average: attempt to add with overflow.', 'midpoint halves first: passes.', 'Terse to scan, regular to read.'],
    vo: "When you want to read one failure in full, add output-format regular. {s1} Now the harnesses run one at a time, and each prints every check, the way plain Kani does. estimate_size: check one, status failure, oh no, a failing corner case, at line ten. {s2} average fails a different check: attempt to add with overflow. a plus b is computed as a u32, and two big u32s add up past the top of the range. {s3} midpoint halves first, so nothing overflows, and every check passes. {s4} So the terse output is for scanning a crate, and regular output is for reading one failure.",
    why: 'Regular output: the per-check report for one harness at a time.',
    svg: () => {
      const cmd = '$ cargo kani autoharness -Z autoharness --output-format=regular';
      return hd('One at a time, in full') +
        TT(40, 76, 600, [cmd]) + lockRow(40, 76, 0, cmd.length) +
        frag(1, TT(40, 154, 480, ['Autoharness: Checking function estimate_size …', '…', 'Check 1: estimate_size.assertion.1', '   - Status: FAILURE', '   - Description: "Oh no, a failing corner case!"', '   - Location: src/lib.rs:10:13 in function estimate_size'])) +
        frag(2, TT(540, 154, 420, ['Check 1: average.assertion.1', '   - Status: FAILURE', '   - Description: "attempt to add with overflow"', '   - Location: src/lib.rs:24:5 in function average']) +
          rs(540, 288, CB, { s: 16, gut: 'eee' }) + line(CX(540, 4, 16), BL(288, 1, 16) + 4, CX(540, 11, 16), BL(288, 1, 16) + 4, 'r', { sw: 2.5 }) +
          t(560, 416, 'a', { s: 14, m: 1, a: 'end' }) + rect(568, 405, 190, 14, 'ex', 0.6, { rx: 3 }) +
          t(560, 438, 'b', { s: 14, m: 1, a: 'end' }) + rect(568, 427, 190, 14, 'ex', 0.6, { rx: 3 }) +
          t(560, 466, 'a + b', { s: 14, m: 1, a: 'end' }) + rect(568, 455, 290, 14, 'ex', 0.6, { rx: 3 }) + rect(858, 455, 90, 14, 'r', 0.75, { rx: 3 }) +
          line(858, 396, 858, 478, 'a', { sw: 2, dash: 1 }) + t(866, 400, 'u32::MAX', { s: 13, m: 1, c: 'a' })) +
        frag(3, rs(40, 332, CC, { s: 15, gut: 'eee' }) + ok(452, LY(332, 1, 15)) + t(40, 446, 'halves first: nothing overflows', { s: 16, c: 'g' })) +
        frag(4, t(40, 530, 'Terse output is for scanning a crate. Regular output is for reading one failure.', { s: 19, w: 600 }));
    } });

  /* ============ S4 · Which functions get a harness ============ */
  add({ s: 4, ti: 'Who’s eligible', b: '4.5',
    tech: 'Top left: a blue crate box "your crate: every function is a candidate" with five function pills (estimate_size, average, midpoint, initial, lookup). Step 1: a grey dashed box "dependencies · not candidates" to its right. Step 2: a row of six gates, checked left to right, each labelled with the question behind a skip reason (compile time only, generic, no body, filters, missing Arbitrary, needs --bounded-arguments). Step 3: a grey skipped tray with two real rows: initial · Requires --bounded-arguments for argument(s) name: &str, and lookup · Missing Arbitrary implementation for argument(s) m: &std::collections::HashMap<u32, u32>; arrows from the last two gates into the tray.',
    mo: ['Every function in your crate is a candidate.', 'Dependencies are not.', 'A row of checks, in order.', 'The first failed check is the skip reason.'],
    vo: "Which functions get a harness? {s1} Every function defined in the crate you're checking is a candidate: free functions, methods, trait implementations. Functions from your dependencies are not. {s2} Each candidate goes through a row of checks, in a fixed order. Can it run outside compile time? Is it generic, with no type that fits? Does it have a body? Does it match your filters? Can Kani make every one of its arguments? {s3} The first check a function fails is the reason it's skipped, and usually that's an argument Kani can't make. initial takes a str, which needs a flag. lookup takes a HashMap, which has no Arbitrary implementation. The table tells you which argument, and why.",
    why: 'Why a function is skipped, and where to look for the reason.',
    svg: () => {
      const fp = (x, y, n) => pill(x, y, n, 'ex', { s: 14, m: 1, h: 30, fo: 0.15 });
      const G6 = [['compile time', 'only?'], ['generic, no', 'type that fits?'], ['no body?'], ['did not match', 'the filters?'], ['missing', 'Arbitrary?'], ['needs --bounded-', 'arguments?']];
      const gx = i => 116 + i * 152;
      return hd('Which functions get a harness') +
        box(40, 84, 540, 150, 'ex', { fo: 0.05 }) + t(56, 110, 'your crate: every function is a candidate', { s: 16, w: 700, c: 'ex' }) +
        fp(56, 128, 'estimate_size') + fp(205, 128, 'average') + fp(304, 128, 'midpoint') + fp(56, 178, 'initial') + fp(155, 178, 'lookup') +
        frag(1, box(610, 124, 350, 110, 'd', { fo: 0.03, dash: 1, op: 0.7 }) + t(785, 170, 'dependencies', { a: 'middle', s: 18, w: 700, c: 'd' }) +
          t(785, 198, 'not candidates', { a: 'middle', s: 15, c: 'd' })) +
        frag(2, cap(40, 266, 'checked in order: the first one a function fails is its reason', { s: 15 }) + arr(60, 302, 950, 302, 'k', { sw: 2 }) +
          G6.map((L, i) => rect(gx(i) - 5, 282, 10, 40, 's', 0.8, { rx: 2 }) + L.map((l, j) => t(gx(i), 342 + j * 17, l, { a: 'middle', s: 13, c: 'p' })).join('')).join('')) +
        frag(3, box(40, 392, 920, 140, 'd', { fo: 0.05, rx: 10 }) + t(56, 420, 'skipped', { s: 16, w: 700, c: 'd' }) +
          t(56, 458, '{i|initial} · Requires --bounded-arguments for argument(s) name: &str', { s: 14, m: 1, c: 'p' }) +
          t(56, 494, '{i|lookup}  · Missing Arbitrary implementation for argument(s) m: &std::collections::HashMap<u32, u32>', { s: 14, m: 1, c: 'p' }) +
          arr(gx(4), 376, gx(4), 404, 'd', { sw: 2 }) + arr(gx(5), 376, gx(5), 404, 'd', { sw: 2 }));
    } });

  add({ s: 4, ti: 'Choosing by name', b: '4.5',
    tech: 'Step 1, top left: the run with --include-pattern \'^sizes::average$\': average selected; estimate_size, initial, midpoint skipped "Did not match provided filters"; Complete - 0 … 1 failures, 1 total. Step 2, right: the pattern in gold above the four paths, the crate prefix "sizes::" lit gold in each; only sizes::average passes (✓), the others dim; "both given? exclude wins." Step 3, bottom: the --list run: selected/skipped tables, then the Standard Harnesses table with a Total of 3; beside it a CBMC machine that stays dark, "never started".',
    mo: ['Choosing functions by name.', '--include-pattern selects average alone.', 'Matched against the path, crate name first; exclude wins.', '--list: what would run, without running it.'],
    vo: "You can also choose functions by name. {s1} include-pattern takes a regular expression, and this one selects average alone. The other three are skipped: did not match provided filters. {s2} The pattern is matched against the function's path, with the crate name in front: sizes, colon colon, average. There's an exclude-pattern too, and when a function matches both, exclude wins. {s3} And to see what would run without running anything, add dash dash list. It prints the tables, and the checker never starts.",
    why: 'Filters, and a dry run, for crates with many functions.',
    svg: () => {
      const p = (y, n, okk) => t(716, y, '{a|sizes::}' + n, { s: 15, m: 1, c: okk ? 'i' : 'd' });
      return hd('Choosing by name') +
        frag(1, TT(40, 76, 640, ["$ cargo kani autoharness -Z autoharness --include-pattern '^sizes::average$'", 'Kani generated automatic harnesses for 1 function(s):', '| sizes | average           |',
          'Kani did not generate automatic harnesses for 3 function(s).', '| sizes | estimate_size    | Did not match provided filters |', '| sizes | initial          | Did not match provided filters |',
          '| sizes | midpoint         | Did not match provided filters |', '…', 'Complete - 0 successfully verified functions, 1 failures, 1 total.'])) +
        frag(2, t(716, 134, "^sizes::average$", { s: 16, m: 1, c: 'a', w: 700 }) + p(170, 'average', 1) + ok(896, 165, 20) + p(198, 'estimate_size') + p(226, 'initial') + p(254, 'midpoint') +
          t(716, 290, 'both given? exclude wins.', { s: 16, c: 'a' })) +
        frag(3, TT(40, 310, 640, ['$ cargo kani autoharness -Z autoharness --list', 'Kani generated automatic harnesses for 3 function(s):', '…', 'Standard Harnesses (#[kani::proof]):',
          '|       | sizes | average       |', '|       | sizes | estimate_size |', '|       | sizes | midpoint      |', '| Total |       | 3             |']) +
          grp(cbmc(760, 350, { w: 130, h: 84 }), 0.3) + t(825, 466, 'never started', { a: 'middle', s: 16, c: 'd' }));
    } });

  const NEQ = ['pub fn not_equal<T: Eq>(x: T, y: T) {', '    if x == y {', '        panic!("x and y are equal");', '    }', '}'];
  add({ s: 4, ti: 'Generics: one type, chosen for you', b: '4.5',
    tech: 'Top left: not_equal<T: Eq> (17 px). Right: a slot-machine reel of candidate types (u32 dim above, i32 in the gold window, usize dim below), "T =" beside it, and the order Kani tries in a dim line. Step 1: the reel stops on i32. Step 2: the regular-output block for not_equal::<i32> (Check 1 FAILURE, "x and y are equal") and its red summary row. Step 3: a stack of grey unchecked instantiations (not_equal::<u8>, ::<String>, ::<MyType>), "not checked", and two caption lines.',
    mo: ['A generic function.', 'Kani picks a type: i32.', 'not_equal::<i32> fails, by name.', 'The other instantiations are never checked.'],
    vo: "Generic functions need one more choice. not_equal takes two values of any type T that implements Eq, and panics if they're equal. {s1} Kani can only check concrete code, so it picks a type for T. It tries i32 first, then u32, usize, u8 and other common types, until one fits the bounds. {s2} Here i32 fits. The harness checks not_equal of i32, finds two equal values, and the name in the table says which instantiation was checked. {s3} And that's the only one. A pass for i32 would tell you nothing about u8, or String, or a type of your own.",
    why: 'A generic function is checked at one type, and the name says which.',
    svg: () => hd('Generics: one type, chosen for you') +
      rs(40, 84, NEQ, { s: 17, gut: 'eeeee' }) +
      t(520, 166, 'T =', { s: 22, m: 1 }) + box(580, 92, 150, 136, 's', { fo: 0.06, rx: 10 }) +
      t(655, 122, 'u32', { a: 'middle', s: 18, m: 1, c: 'd', op: 0.5 }) + t(655, 214, 'usize', { a: 'middle', s: 18, m: 1, c: 'd', op: 0.5 }) +
      frag(1, rect(590, 140, 130, 40, 'a', 0.15, { rx: 6, sw: 2, sc: 'a' }) + t(655, 168, 'i32', { a: 'middle', s: 22, m: 1, c: 'a', w: 700 })) +
      fragOut(1, t(655, 168, 'i32', { a: 'middle', s: 18, m: 1, c: 'd' })) +
      cap(520, 256, 'tries i32, u32, usize, u8, i64, u64, f64, f32, bool, char, …', { s: 13 }) +
      frag(2, TT(40, 274, 700, ['Autoharness: Checking function not_equal::<i32> against all possible inputs...', 'Check 1: not_equal::<i32>.assertion.1', '   - Status: FAILURE', '   - Description: "x and y are equal"', '…',
        '| contract | not_equal::<i32>  | #[kani::proof]              | Failure             |'])) +
      frag(3, ['not_equal::<MyType>', 'not_equal::<String>', 'not_equal::<u8>'].map((n, i) => box(770 + i * 8, 286 + i * 34, 182 - i * 8, 34, 'd', { fo: 0.06, dash: 1, rx: 6, l: n, ls: 13, lm: 1, op: 0.8 })).join('') +
        cap(866, 412, 'not checked', { a: 'middle', s: 15 }) +
        t(40, 476, 'Kani checks one instantiation, and puts it in the name.', { s: 20, w: 600 }) +
        cap(40, 508, 'A pass for i32 says nothing about u8, String, or your own types.', { s: 17 })) });

  /* ============ S5 · What goes into each harness ============ */
  const PT = ['pub struct Point {', '    x: i32,', '    y: i32,', '}', 'impl Point {', '    pub fn manhattan(&self) -> i32 {', '        self.x.abs() + self.y.abs()', '    }', '}'];
  add({ s: 5, ti: 'Values Kani can make', b: '4.6',
    tech: 'Three rows. Step 1: u32 pill → a lilac cloud, "every u32 at once". Step 2: &u32 pill → a lilac box holding one value → "&" arrow → a blue f(&value) box; "kept alive for the whole harness". Step 3: the Point card (private fields, no derive, manhattan); beside it a lilac Point { … } box with a lilac cloud per field and a dim padlock "private fields are fine"; "no #[derive] needed" in gold. Step 4: a terminal with manhattan’s failed check (attempt to add with overflow, shapes.rs line 10) and a dim note that i32::MIN.abs() overflows too.',
    mo: ['What goes into each harness?', 'A type with Arbitrary: kani::any().', 'A reference: a value that lives for the whole harness.', 'Structs and enums: built field by field.', 'manhattan overflows.'],
    vo: "So what goes into each harness? {s1} For a type that implements Arbitrary, like u32, it's kani::any(): every value at once. {s2} For a reference, Kani makes a value, keeps it alive for the whole harness, and passes a reference to it. {s3} Structs and enums don't need anything from you. Point has private fields and no derive, and Kani still builds one, field by field, each field from its own cloud. For an enum, it picks a variant too. {s4} So manhattan gets checked for every point, and it overflows: two absolute values can add up past the top of an i32. And the absolute value of the smallest i32 overflows as well.",
    why: 'Most arguments need no work from you, including your own structs.',
    svg: () => hd('Values Kani can make') +
      frag(1, pill(40, 88, 'u32', 'sp', { s: 15, m: 1 }) + arr(104, 103, 168, 103, 'd') + cloud(236, 103, 58, 22) + t(316, 109, 'every u32 at once', { s: 16 })) +
      frag(2, pill(40, 156, '&u32', 'sp', { s: 15, m: 1 }) + arr(114, 171, 168, 171, 'd') + box(174, 148, 110, 46, 'sp', { fo: 0.1, rx: 6 }) + dot(198, 171, 'sp', 5) +
        t(246, 176, 'value', { a: 'middle', s: 14, m: 1, c: 'sp' }) + arr(290, 171, 360, 171, 'sp') + t(325, 162, '&', { a: 'middle', s: 16, m: 1, c: 'sp' }) +
        box(366, 150, 150, 42, 'ex', { l: 'f(&value)', ls: 15, lm: 1, rx: 6 }) + cap(536, 177, 'kept alive for the whole harness', { s: 16 })) +
      frag(3, rs(40, 224, PT, { s: 15, gut: 'eeeeeeeee' }) +
        box(420, 232, 280, 150, 'sp', { fo: 0.05 }) + t(436, 258, 'Point { … }', { s: 15, m: 1, c: 'sp' }) +
        t(440, 306, 'x: i32', { s: 15, m: 1 }) + cloud(610, 300, 56, 17) + t(440, 352, 'y: i32', { s: 15, m: 1 }) + cloud(610, 346, 56, 17) +
        trust(724, 256, { c: 'd' }) + cap(738, 262, 'private fields are fine', { s: 14 }) +
        t(420, 408, 'no #[derive] needed', { s: 16, c: 'a' })) +
      frag(4, TT(420, 424, 540, ['Failed Checks: attempt to add with overflow', ' File: "shapes.rs", line 10, in Point::manhattan']) + cap(420, 530, 'Also caught: i32::MIN.abs() overflows.', { s: 15 })) });

  add({ s: 5, ti: 'Vectors and slices of numbers', b: '4.6',
    tech: 'Two buckets. Step 1, left: vec_len (assert!(v.len() < 20)); an open-topped bucket with lilac values spilling over the rim, "Vec<u8>: any length"; terminal: Failed Checks: assertion failed: v.len() < 20 / VERIFICATION:- FAILED. Step 2, right: len_under_20 on &[u8] with the same assert; a bucket of values; terminal ** 0 of 16 failed / VERIFICATION:- SUCCESSFUL. Step 3: a thin gold line across the right bucket at 16, and two caption lines.',
    mo: ['Vectors and slices of numbers.', 'Vec<u8>: any length; the assert fails.', '&[u8]: the same assert passes.', 'This version: at most 16 elements, unmarked.'],
    vo: "Vectors and slices of numbers get no length bound that you set. {s1} A Vec of u8 can be any length. Assert that it's shorter than twenty, and Kani finds a longer one: failure. {s2} A slice of u8 behaves differently. The same assert passes. {s3} That's because, in this version, a slice of numbers holds at most sixteen elements, and the table doesn't mark it. A Vec can be any length. So when length matters, check what you were given.",
    why: 'A quiet size limit that a green row doesn’t show.',
    svg: () => {
      const bucket = (x, c = 'p') => path(`M ${x} 236 L ${x + 18} 380 L ${x + 162} 380 L ${x + 180} 236`, c, { sw: 3 });
      const dots = (x, y0, y1, n) => { let s = ''; for (let k = 0; k < n; k++) s += dot(x + 30 + (k * 37) % 120, y1 - 10 - Math.floor(k / 4) * ((y1 - y0) / Math.ceil(n / 4)), 'sp', 5); return s; };
      return hd('Vectors and slices of numbers') +
        frag(1, rs(40, 88, ['pub fn vec_len(v: Vec<u8>) {', '    assert!(v.len() < 20);', '}'], { s: 15, gut: 'eee' }) +
          bucket(110) + dots(110, 200, 380, 26) + t(200, 408, 'Vec<u8>: any length', { a: 'middle', s: 15, m: 1 }) +
          TT(40, 424, 440, ['Failed Checks: assertion failed: v.len() < 20', 'VERIFICATION:- FAILED'])) +
        frag(2, rs(520, 88, ['pub fn len_under_20(data: &[u8]) {', '    assert!(data.len() < 20);', '}'], { s: 15, gut: 'eee' }) +
          bucket(600) + dots(600, 270, 380, 16) + t(690, 408, '&[u8]', { a: 'middle', s: 15, m: 1 }) +
          TT(520, 424, 440, [' ** 0 of 16 failed', 'VERIFICATION:- SUCCESSFUL'])) +
        frag(3, line(598, 262, 782, 262, 'a', { sw: 3 }) + t(792, 267, '16', { s: 16, m: 1, c: 'a', w: 700 }) +
          t(500, 530, 'This version: a slice of numbers holds at most 16 elements, and the table doesn’t say so.', { a: 'middle', s: 17 }));
    } });

  add({ s: 5, ti: 'Strings: opt in, and know the bound', b: '4.6',
    tech: 'Top: one terminal for two runs of bounded.rs. Step 1: the first run, initial skipped with "Requires --bounded-arguments" (dim). Step 2: the second run with --bounded-arguments: initial and short_name rows read "#[kani::proof] (bounded)", the marker gold, Success green. Step 3: short_name’s card (assert!(name.len() <= 4)) with a green ✓ and a gold outline; a ruler of cells: &str up to 4 bytes, slices up to 16 elements. Step 4: the two-line note under the table, and the closing caption.',
    mo: ['Strings are different again.', 'A str argument is skipped …', '… unless you pass --bounded-arguments.', 'Bounded means small: 4 bytes, 16 elements.', 'Results hold only up to the bounds.'],
    vo: "Strings are different again. {s1} A function that takes a str is skipped, unless you opt in. {s2} Pass bounded-arguments, and initial gets a harness. Its row in the table is marked bounded. {s3} Bounded means small. Strings get up to four bytes, and slices of other types up to sixteen elements. short_name asserts that its name is at most four bytes long, and it passes, because no longer string was ever tried. {s4} The note under the table says so: the results only hold up to the bounds. A bounded green means there's no bug in anything this small. Strings are capped low because reasoning about UTF-8 is expensive.",
    why: 'Opting in to strings, and what the "(bounded)" marker means.',
    svg: () => {
      const ty = 112;
      const cells = (x, y, n, w, c) => { let s = ''; for (let k = 0; k < n; k++) s += rect(x + k * w, y, w - 4, 26, c, 0.12, { sw: 2, rx: 3 }); return s; };
      return hd('Strings: opt in, and know the bound') +
        TT(40, ty, 920, ['$ kani autoharness -Z autoharness bounded.rs', DM('| bounded | initial          | Requires --bounded-arguments for argument(s) name: &str    |'),
          '$ kani autoharness -Z autoharness bounded.rs --bounded-arguments', '| bounded | initial           | #[kani::proof] (bounded)  | Success             |', '| bounded | short_name        | #[kani::proof] (bounded)  | Success             |',
          DM('Note: harnesses marked "(bounded)" use bounded nondeterministic values for some arguments (--bounded-arguments);'),
          DM('their verification results only hold up to the bounds, i.e., bugs that require larger input values may be missed.')], { f: { 0: 1, 1: 1, 2: 2, 3: 2, 4: 2, 5: 4, 6: 4 } }) +
        frag(1, lockRow(40, ty, 0, 44)) + frag(2, lockRow(40, ty, 2, 64)) +
        frag(3, rs(40, 312, ['pub fn short_name(name: &str) {', '    assert!(name.len() <= 4);', '}'], { s: 16, gut: 'eee', bc: 'a' }) + ok(394, LY(312, 1, 16)) +
          t(440, 336, '&str', { s: 15, m: 1 }) + cells(520, 318, 4, 30, 'a') + cap(650, 337, 'up to 4 bytes', { s: 15 }) +
          t(440, 382, 'slices', { s: 15, m: 1 }) + cells(520, 364, 16, 24, 'a') + cap(520, 412, 'up to 16 elements', { s: 15 })) +
        frag(4, t(40, 478, 'A bounded green means: no bug in anything this small.', { s: 21, w: 700 }) +
          cap(40, 510, 'Strings are capped low because reasoning about UTF-8 is expensive.', { s: 16 }));
    } });

  /* ============ S6 · Contracts ============ */
  const RP = ['pub fn ratio_plain(n: u32, d: u32) -> u32 {', '    n / d', '}'];
  const RT = ['#[kani::requires(d != 0)]', '#[kani::ensures(|r: &u32| *r <= n)]', 'pub fn ratio(n: u32, d: u32) -> u32 {', '    n / d', '}'];
  add({ s: 6, ti: 'Contracts: assumed in, checked out', b: '4.7',
    tech: 'Left: ratio_plain (no contract). Right: ratio with #[kani::requires(d != 0)] and #[kani::ensures(|r: &u32| *r <= n)] (lilac gutter). Step 1, left: a cloud of d with a red 0 inside → n / d → ✗; the regular-output block "Check 1: ratio_plain.assertion.1 … attempt to divide by zero". Step 2, right: the cloud passes a lilac "requires" gate where the red 0 drops out, through ratio, then a lilac "ensures" gate → ✓; terminal "Checking function ratio’s contract …", the ensures check description, VERIFICATION:- SUCCESSFUL. Step 3: the two summary rows (ratio #[kani::proof_for_contract] Success, ratio_plain #[kani::proof] Failure) and a padlock line: -Z autoharness also turns on function and loop contracts.',
    mo: ['A function with a contract.', 'ratio_plain: divide by zero.', 'ratio: requires assumed, ensures checked.', 'proof_for_contract; contracts come with -Z autoharness.'],
    vo: "If a function has a contract, its automatic harness checks the contract. {s1} Here's ratio_plain: n divided by d, with no contract. Its harness tries every d, including zero, and fails: attempt to divide by zero. {s2} ratio is the same function with a contract. It requires that d is not zero, and ensures the result is at most n. Now Kani says it's checking ratio's contract. The precondition is assumed on the way in, so zero never reaches the division. The postcondition is checked on the way out, and every check passes. {s3} In the table, ratio's harness is a proof for contract. And -Z autoharness turns on function contracts and loop contracts by itself, so you don't need those flags.",
    why: 'With a contract, the function is checked the way callers are promised to use it.',
    svg: () => hd('Contracts: assumed in, checked out') +
      rs(40, 84, RP, { s: 15, gut: 'eee' }) + rs(500, 84, RT, { s: 15, gut: 'cceee' }) +
      frag(1, cloud(96, 240, 46, 26) + dot(118, 240, 'r', 5) + t(126, 245, '0', { s: 14, m: 1, c: 'r', w: 700 }) + cap(96, 284, 'd: every u32', { a: 'middle', s: 13 }) +
        arr(148, 240, 196, 240, 'd') + box(202, 220, 90, 40, 'ex', { l: 'n / d', ls: 15, lm: 1, rx: 6 }) + no(316, 240) +
        TT(40, 300, 420, ['Autoharness: Checking function ratio_plain …', 'Check 1: ratio_plain.assertion.1', '   - Status: FAILURE', '   - Description: "attempt to divide by zero"'])) +
      frag(2, cloud(548, 262, 40, 24) + rect(600, 236, 10, 52, 'sp', 0.9, { rx: 3 }) + cap(605, 230, 'requires', { a: 'middle', s: 13, c: 'sp' }) +
        dot(605, 306, 'r', 5) + t(615, 311, '0', { s: 14, m: 1, c: 'r', w: 700 }) + arr(616, 262, 650, 262, 'd') +
        box(655, 242, 80, 40, 'ex', { l: 'ratio', ls: 15, lm: 1, rx: 6 }) + arr(740, 262, 774, 262, 'd') +
        rect(780, 236, 10, 52, 'sp', 0.9, { rx: 3 }) + cap(785, 230, 'ensures', { a: 'middle', s: 13, c: 'sp' }) + arr(796, 262, 826, 262, 'd') + ok(846, 262) +
        TT(500, 326, 460, ["Autoharness: Checking function ratio's contract …", '…', '   - Description: "|r: &u32| *r <= n"', 'VERIFICATION:- SUCCESSFUL'])) +
      frag(3, TT(40, 450, 700, ['| contract | ratio             | #[kani::proof_for_contract] | Success             |', '| contract | ratio_plain       | #[kani::proof]              | Failure             |']) +
        trust(768, 476) + trust(788, 476) + trust(808, 476) + cap(760, 506, '-Z autoharness also', { s: 14 }) + cap(760, 526, 'turns on function and', { s: 14 }) + cap(760, 546, 'loop contracts', { s: 14 })) });

  add({ s: 6, ti: 'Assumed means trusted', b: '4.7',
    tech: 'Two lilac contract cards. Left: ratio, requires d != 0. Step 1: its requires half gets a gold edge ("assumed"). Under it, a number line of d (0 · 1 … 100 · 101 … u32::MAX) lit lilac everywhere but 0. Step 2: a second card, requires d > 100; its number line lit only past 100; green Success under both. Step 3: a gold bracket over 0 and 1 … 100 on the right line: "never tried". Step 4: two closing lines, and a padlock line on unsafe fn doc comments.',
    mo: ['The precondition is assumed.', 'd != 0: exactly what the division needs.', 'd > 100: still green.', '1 … 100 never tried.', 'unsafe fn rules: write them as requires.'],
    vo: "There's a catch. Whatever you write in requires is assumed, not checked. {s1} Here that's fine. d is not zero is exactly what the division needs. {s2} But make the precondition stronger than it needs to be, say d greater than a hundred, and the harness still passes. {s3} Every d from one to a hundred is a value a real caller could pass, and none of them was tried. A precondition that's too strong hides inputs. {s4} And autoharness doesn't read the safety rules in an unsafe function's doc comments. If callers have obligations, write them as requires.",
    why: 'A precondition narrows the cloud, so a too-strong one hides real inputs.',
    svg: () => {
      const nl = (x0, lit0, lit1) => {
        const y = 314;
        return dot(x0, y, lit0 ? 'sp' : 'k', 6) + rect(x0 + 18, y - 8, 96, 16, 'sp', lit1 ? 0.55 : 0.08, { rx: 3 }) +
          t(x0 + 124, y + 5, '/', { s: 16, c: 'd' }) + rect(x0 + 136, y - 8, 244, 16, 'sp', 0.55, { rx: 3 }) +
          cap(x0, y + 28, '0', { a: 'middle', s: 13, m: 1 }) + cap(x0 + 66, y + 28, '1 … 100', { a: 'middle', s: 13, m: 1 }) + cap(x0 + 258, y + 28, '101 … u32::MAX', { a: 'middle', s: 13, m: 1 });
      };
      const sig = 'fn ratio(n: u32, d: u32) -> u32';
      return hd('Assumed means trusted') +
        D.contract(40, 112, sig, ['d != 0'], ['|r: &u32| *r <= n'], { w: 420, s: 15 }) + nl(60, false, true) +
        frag(1, rect(43, 148, 414, 48, 'a', 0, { sw: 2.5, rx: 6 }) + t(452, 178, 'assumed', { a: 'end', s: 14, c: 'a', w: 700 })) +
        frag(2, D.contract(520, 112, sig, ['d > 100'], ['|r: &u32| *r <= n'], { w: 420, s: 15 }) + nl(540, false, false) +
          verdict(70, 378, 'SUCCESS', { l: 'Success' }) + verdict(550, 378, 'SUCCESS', { l: 'Success' })) +
        frag(3, path('M 534 296 L 534 288 L 674 288 L 674 296', 'a', { sw: 2.5 }) + t(604, 280, 'never tried', { a: 'middle', s: 15, c: 'a', w: 700 })) +
        frag(4, t(40, 438, 'Whatever you write in requires is assumed, not checked.', { s: 21, w: 700 }) +
          cap(40, 468, 'Make it stronger than it needs to be, and the inputs it rules out are never tested.', { s: 16 }) +
          trust(48, 512) + t(66, 518, 'unsafe fn rules in doc comments aren’t read: write them as requires.', { s: 16, c: 'p' }));
    } });

  /* ============ S7 · The defaults ============ */
  add({ s: 7, ti: 'Two limits on every automatic harness', b: '4.8',
    tech: 'Left: a dashed teal "automatic harness" frame (let x = kani::any(); f(x);). Step 1: a gold stopwatch stamped on it, "60 s timeout". Step 2: a coil cut by a gold line after 20 turns, "loop bound 20", and the line "unwinding checks stay on". Step 3: a solid teal "your own harness" frame beside it with no stamps: "keeps the limits it would have anyway". Step 4: --default-unwind N changes the bound; the real error for --harness-timeout without -Z unstable-options.',
    mo: ['Two limits on automatic harnesses.', 'A 60-second timeout.', 'A loop bound of 20; unwinding checks stay on.', 'Your own harnesses keep their usual limits.', 'Changing them.'],
    vo: "Every automatic harness runs under two limits, so that one slow function can't hold up the rest. {s1} A timeout of sixty seconds. {s2} And a loop bound of twenty: each loop is unrolled at most twenty times. Unwinding checks stay on, so a loop that needs more turns fails, instead of being quietly cut short. {s3} Harnesses you wrote yourself, checked in the same run, keep the limits they'd have anyway. {s4} To change the loop bound, pass default-unwind. The timeout option is itself unstable, so changing it needs -Z unstable-options as well.",
    why: 'The defaults behind every autoharness result.',
    svg: () => hd('Two limits on every automatic harness') +
      box(40, 96, 440, 236, 'pf', { fo: 0.04, dash: 1 }) + t(60, 126, 'automatic harness', { s: 18, w: 700, c: 'pf' }) +
      t(60, 156, 'let x = kani::any(); f(x);', { s: 15, m: 1, c: 'p' }) +
      frag(1, stopwatch(120, 238) + t(120, 300, '60 s timeout', { a: 'middle', s: 16, c: 'a', w: 700 })) +
      frag(2, coil(220, 236, 10, 17, 50, 'p') + line(384, 200, 384, 272, 'a', { sw: 3 }) + t(384, 194, '20', { a: 'middle', s: 15, c: 'a', m: 1, w: 700 }) +
        t(300, 300, 'loop bound 20', { a: 'middle', s: 16, c: 'a', w: 700 }) + cap(40, 360, 'Unwinding checks stay on: a loop that needs more turns fails, it isn’t cut short.', { s: 16, c: 'p' })) +
      frag(3, box(520, 96, 440, 236, 'pf', { fo: 0.06 }) + t(540, 126, 'your own harness', { s: 18, w: 700, c: 'pf' }) +
        t(540, 156, '#[kani::proof]', { s: 15, m: 1, c: 'pf' }) + t(740, 238, 'no stamps:', { a: 'middle', s: 16, c: 'd' }) +
        t(740, 262, 'keeps the limits it would have anyway', { a: 'middle', s: 15, c: 'd' })) +
      frag(4, t(40, 410, '{a|--default-unwind N}  changes the loop bound', { s: 16, m: 1, c: 'p' }) +
        TT(40, 432, 920, [[['error', 'r'], [': The `--harness-timeout` option is unstable and requires `-Z unstable-options` to be used.', 'i']]]) +
        cap(40, 520, 'so a different timeout needs a second -Z flag; a different loop bound doesn’t.', { s: 15 })) });

  const DIG = ['pub fn digits(mut n: u32) -> u32 {', '    let mut count = 1;', '    while n >= 10 {', '        n /= 10;', '        count += 1;', '    }', '    count', '}'];
  const BIT = ['pub fn bit_count(mut n: u64) -> u32 {', '    let mut count = 0;', '    while n != 0 {', '        count += (n & 1) as u32;', '        n >>= 1;', '    }', '    count', '}'];
  add({ s: 7, ti: 'Pause: which loop gets through?', b: '4.8',
    tech: 'digits and bit_count side by side (15 px), each loop drawn under it as a coil with a gold line at 20. The question in amber between. ' + PAUSE + ' Step 2: the reveal: digits’ first 9 turns turn green, "✓ at most 9 turns (4,294,967,295 has ten digits)"; bit_count’s coil runs red past the gold line, "✗ up to 64 turns: unwinding assertion loop 0"; the two summary rows. Step 3: the reminder note under the table, gold.',
    mo: ['Each loop unrolled 20 times: which passes?', 'Pause: 4 s.', 'digits passes; bit_count fails its unwinding check.', 'Kani’s reminder: the bound, not a bug.'],
    vo: "Your turn. digits counts the decimal digits of a u32, dividing by ten each time round. bit_count counts the one bits of a u64, shifting right by one each time. Each loop is unrolled twenty times. Which function passes? {s1} <gap 4> {s2} digits passes. A u32 has at most ten digits, so its loop turns at most nine times. bit_count fails its unwinding assertion, because a u64 can need sixty-four turns. {s3} And Kani prints a reminder under the table: automatic harnesses run with a sixty-second timeout and an unwinding bound of twenty. This failure isn't a bug in bit_count. It's the bound, and Kani says so.",
    why: 'Pause beat 1: a failure that is really a bound.',
    svg: () => hd('Your turn') +
      rs(40, 84, DIG, { s: 15, gut: 'eeeeeeee' }) + rs(500, 84, BIT, { s: 15, gut: 'eeeeeeee' }) +
      t(500, 316, 'Each loop is unrolled 20 times. Which function passes?', { a: 'middle', s: 22, w: 700, c: 'a' }) +
      coil(60, 352, 20, 14, 34, 'p', { op: 0.6 }) + line(333, 330, 333, 374, 'a', { sw: 3 }) +
      coil(520, 352, 20, 14, 34, 'p', { op: 0.6 }) + line(793, 330, 793, 374, 'a', { sw: 3 }) +
      ringAt(1) +
      frag(2, coil(60, 352, 9, 14, 34, 'g') + t(40, 398, '✓ at most 9 turns (4,294,967,295 has ten digits)', { s: 15, c: 'g' }) +
        coil(808, 352, 6, 14, 34, 'r', { op: k => 1 - k * 0.14 }) + t(500, 398, '✗ up to 64 turns: unwinding assertion loop 0', { s: 15, c: 'r' }) +
        TT(40, 412, 800, ['| loops | digits            | #[kani::proof]            | Success             |', '| loops | bit_count         | #[kani::proof]            | Failure             |',
          AM('Note that `kani autoharness` sets default --harness-timeout of 60s and --default-unwind of 20.')], { f: { 2: 3 } })) });

  add({ s: 7, ti: 'Raise the bound', b: '4.8',
    tech: 'Top: the run with --default-unwind 65: both rows green, Complete - 2 … 0 failures; no reminder note. Step 1 also draws bit_count’s coil, green, with the old gold line at 20 faded and the new one past 64. Step 2: the same run with 64: bit_count still Failure; gold caption "64 turns + 1 to see the loop end". Step 3: closing lines.',
    mo: ['Raise the bound.', '--default-unwind 65: both pass.', '64 is not enough: 64 turns + 1.', 'Green means every turn was checked.'],
    vo: "So raise the bound. {s1} With default-unwind sixty-five, both functions pass, and the reminder is gone. {s2} Why not sixty-four? Sixty-four turns need a sixty-fifth unrolling to see the loop end. With sixty-four, bit_count still fails. {s3} Kani never quietly stops at the bound. A loop that needs more turns fails its unwinding check, so a green result means every turn was checked.",
    why: 'The fix for a bound failure, and why the bound is never silent.',
    svg: () => hd('Raise the bound') +
      frag(1, TT(40, 84, 760, ['$ kani autoharness -Z autoharness loops.rs --default-unwind 65', '| loops | bit_count         | #[kani::proof]            | Success             |',
        '| loops | digits            | #[kani::proof]            | Success             |', 'Complete - 2 successfully verified functions, 0 failures, 2 total.']) + lockRow(40, 84, 0, 62) +
        t(40, 250, 'bit_count', { s: 15, m: 1 }) + coil(150, 246, 22, 13, 32, 'g') + t(440, 252, '…', { s: 18, c: 'g' }) + coil(470, 246, 3, 13, 32, 'g') +
        line(150 + 19.5 * 13, 222, 150 + 19.5 * 13, 270, 'a', { sw: 2, op: 0.35 }) + t(150 + 19.5 * 13, 288, '20', { a: 'middle', s: 13, c: 'a', m: 1, op: 0.5 }) +
        line(510, 222, 510, 270, 'a', { sw: 3 }) + t(510, 288, '65', { a: 'middle', s: 14, c: 'a', m: 1, w: 700 })) +
      frag(2, TT(40, 314, 760, ['$ kani autoharness -Z autoharness loops.rs --default-unwind 64', '| loops | bit_count         | #[kani::proof]            | Failure             |']) +
        lockRow(40, 314, 0, 62) + t(40, 424, '64 turns + 1 to see the loop end', { s: 19, c: 'a', w: 700 })) +
      frag(3, t(40, 486, 'Kani never quietly stops at the bound.', { s: 23, w: 800 }) + t(40, 518, 'A green result means every turn was checked.', { s: 18, c: 'p' })) });

  /* ============ S8 · What a green row promises ============ */
  add({ s: 8, ti: 'The fine print on a green row', b: '4.9',
    tech: 'Top: midpoint’s green summary row, magnified (16 px, green-edged). Step 1: its definition under it, "Success: no failing check for any input the harness generated", the word "generated" gold. Step 2: three cards for limits already met: one instantiation (not_equal::<i32> only), (bounded) (strings ≤ 4 bytes, slices ≤ 16), slices of numbers ≤ 16 (unmarked). Step 3: three more: no shared arguments (two separate boxes), closures (return anything, change nothing), raw pointers (always aligned, never dangling); a closing line.',
    mo: ['A green row.', 'Success: no failing check for any input generated.', 'Limits you’ve met.', 'Quieter limits.'],
    vo: "So what does a green row promise? {s1} Success means no check failed for any input the harness generated. The word that matters is generated. {s2} Some limits you've already met. One instantiation of each generic function. Bounded strings and slices. And slices of numbers capped at sixteen. {s3} Others are quieter. Arguments never share storage. Closures are modelled as returning anything and changing nothing. Raw pointers are always aligned and never dangling. Green means none of the inputs Kani made breaks it. The question is always which inputs Kani made.",
    why: 'What a Success does and does not cover.',
    svg: () => {
      const cd = (x, y, c, title, l1, l2, m) => box(x, y, 290, 112, 'k', { fo: 0.05 }) + rect(x + 14, y + 16, 8, 80, c, 0.9, { rx: 2 }) +
        t(x + 34, y + 38, title, { s: 18, w: 700, m }) + cap(x + 34, y + 66, l1, { s: 15, c: 'p' }) + cap(x + 34, y + 88, l2, { s: 15 });
      return hd('The fine print on a green row') +
        box(40, 112, 920, 46, 'g', { fo: 0.08, rx: 8 }) + t(500, 141, '| sizes | midpoint          | #[kani::proof]            | {g|Success}             |', { a: 'middle', s: 16, m: 1, c: 'p' }) +
        frag(1, t(500, 196, 'Success: no failing check for any input the harness {a|generated}.', { a: 'middle', s: 22, w: 600 })) +
        frag(2, cd(40, 224, 'ex', 'one instantiation', 'not_equal::<i32> only', 'other types: never checked') +
          cd(355, 224, 'a', '(bounded)', 'strings ≤ 4 bytes,', 'other slices ≤ 16 elements') +
          cd(670, 224, 'a', 'numbers: slices ≤ 16', 'and the table', 'doesn’t mark it')) +
        frag(3, cd(40, 350, 'sp', 'no shared arguments', 'every reference gets', 'its own storage') +
          cd(355, 350, 'sp', 'closures', 'return anything,', 'change nothing') +
          cd(670, 350, 'r', 'raw pointers', 'always aligned,', 'never dangling') +
          t(500, 512, 'Green means none of the inputs Kani made breaks it. Which inputs did it make?', { a: 'middle', s: 19, w: 600 }));
    } });

  const SB = ['use std::cell::Cell;', '', 'pub fn set_both(a: &Cell<u32>, b: &Cell<u32>) {', '    a.set(1);', '    b.set(2);', '    assert!(a.get() == 1);', '}'];
  add({ s: 8, ti: 'Pause: two cells', b: '4.9',
    tech: 'Left: set_both (16 px), no harness on screen. Right: the two questions in amber. ' + PAUSE + ' Step 2: the reveal: the autoharness run of alias.rs prints set_both Success (green). Below, two separate lilac cells a and b, each with its own box: a holds 1, b holds 2; "a.get() == 1" ✓; "autoharness gives each reference its own cell".',
    mo: ['Can a caller make the assert fail? What will autoharness say?', 'Pause: 4 s.', 'Success: a and b are always separate cells.'],
    vo: "Here's a function that takes two references to cells. It sets a to one, sets b to two, and asserts that a still holds one. Can a caller make this assert fail? And what will autoharness report? {s1} <gap 4> {s2} Autoharness reports success. Its harness gives a and b a cell each, so writing to b never touches a.",
    why: 'Pause beat 2: a success that misses an alias.',
    svg: () => hd('Your turn') +
      rs(40, 90, SB, { s: 16, gut: 'eeeeeee' }) +
      t(570, 140, 'Can a caller make', { s: 23, c: 'a', w: 700 }) + t(570, 170, 'this assert fail?', { s: 23, c: 'a', w: 700 }) +
      t(570, 222, 'What will autoharness', { s: 23, c: 'a', w: 700 }) + t(570, 252, 'report?', { s: 23, c: 'a', w: 700 }) +
      ringAt(1) +
      frag(2, TT(40, 300, 680, ['$ kani autoharness -Z autoharness alias.rs', '| alias | set_both          | #[kani::proof]            | Success             |']) + lockRow(40, 300, 0, 42) +
        t(110, 418, 'a', { a: 'middle', s: 18, m: 1, c: 'sp' }) + box(60, 428, 100, 62, 'sp', { fo: 0.1, rx: 8, l: '1', ls: 28, lm: 1 }) +
        t(250, 418, 'b', { a: 'middle', s: 18, m: 1, c: 'sp' }) + box(200, 428, 100, 62, 'sp', { fo: 0.1, rx: 8, l: '2', ls: 28, lm: 1 }) +
        t(350, 466, 'a.get() == 1', { s: 18, m: 1 }) + ok(500, 459) + cap(350, 496, 'autoharness gives each reference its own cell', { s: 15 })) });

  const SCT = ['#[cfg(kani)]', '#[kani::proof]', 'fn same_cell_twice() {', '    let c = Cell::new(0);', '    set_both(&c, &c);', '}'];
  add({ s: 8, ti: 'The caller Kani didn’t imagine', b: '4.9',
    tech: 'Step 1, left: one lilac cell c, with both arrows a and b pointing into it; under it "0 → 1 → 2" and the three calls: a.set(1), b.set(2), a.get() == 1 in red with ✗. Step 2, right: the teal harness same_cell_twice types itself. Step 3: the same command prints two summaries: Manual Harness Summary: Verification failed for - same_cell_twice (red), then the green autoharness row. Step 4: closing lines.',
    mo: ['A caller can pass the same cell twice.', 'Then the assert fails.', 'Say it in your own harness.', 'Two summaries: manual fails, automatic passes.', 'Autoharness is a first pass.'],
    vo: "But a caller can pass the same cell twice. {s1} Then a and b point at one cell. a dot set one writes one, b dot set two overwrites it with two, and the assert fails. {s2} So write that caller as a harness of your own: same_cell_twice. {s3} Run the same command, and you get two summaries. Your harness fails, and the automatic one still says success. {s4} Autoharness never passes the same thing twice; real callers can. An automatic harness is a fast first pass. The harness you write is where you say what callers really do.",
    why: 'An automatic harness can’t know what callers do; yours can.',
    svg: () => hd('The caller Kani didn’t imagine') +
      frag(1, t(90, 112, 'a', { a: 'middle', s: 20, m: 1, c: 'sp' }) + t(390, 112, 'b', { a: 'middle', s: 20, m: 1, c: 'sp' }) +
        arr(100, 120, 176, 148, 'sp') + arr(380, 120, 304, 148, 'sp') +
        box(170, 146, 140, 70, 'sp', { fo: 0.12, rx: 8, l: '2', ls: 32, lm: 1 }) + t(240, 236, 'c', { a: 'middle', s: 16, m: 1, c: 'd' }) +
        t(240, 262, '0 → 1 → 2', { a: 'middle', s: 16, m: 1, c: 'p' }) +
        t(40, 292, 'a.set(1)   b.set(2)   {r|a.get() == 1}', { s: 16, m: 1 }) + no(420, 287)) +
      frag(2, rs(560, 90, SCT, { s: 16, gut: 'hhhhhh' })) +
      frag(3, TT(40, 316, 700, ['Manual Harness Summary:', [['Verification failed for - same_cell_twice', 'r']], 'Complete - 0 successfully verified harnesses, 1 failures, 1 total.', 'Autoharness Summary:',
        '| alias | set_both          | #[kani::proof]            | Success             |', 'Complete - 1 successfully verified functions, 0 failures, 1 total.'])) +
      frag(4, t(40, 506, 'Autoharness never passes the same thing twice. Real callers can.', { s: 20, w: 700 }) +
        cap(40, 536, 'An automatic harness is a fast first pass. The harness you write says what callers really do.', { s: 16 })) });

  /* ============ S9 · Coverage ============ */
  add({ s: 9, ti: 'A green that may not mean much', b: '4.10',
    tech: 'Left: the second estimate_size (blue, 14 px, with line numbers 1–23); lines 2 and 12 highlighted: "asserts x < 4096 up front", "the corner case returns 4". Right: verify_success (teal) with its gold kani::assume(x < 4096). Step 1: a green SUCCESSFUL stamp. Step 2: two lines: a pass only covers the code the harness reached. Step 3: the coverage command with its padlock.',
    mo: ['A second estimate_size and its harness.', 'It passes.', 'But a pass only covers what was reached.', 'Ask for coverage.'],
    vo: "Now, measuring. Here's a second version of estimate_size. It asserts that x is below 4096 up front, and the corner case now returns four instead of panicking. The harness assumes x is below 4096, and checks that the result is under ten. {s1} It passes. {s2} But a pass only covers the code the harness reached. If someone narrows the assumption later, or the function grows a new branch, the harness can stay green while part of the code goes unchecked. {s3} So ask Kani for coverage: cargo kani with the coverage option, -Z source-coverage, and the harness name.",
    why: 'Why a pass alone doesn’t say how much was checked.',
    svg: () => {
      const cmd = '$ cargo kani --coverage -Z source-coverage --harness verify_success';
      return hd('A green that may not mean much', RX) + v2card({ hl: [1, 11], hc: 'a' }) +
        rs(RX, 96, VS(4096), { s: 16, gut: 'hhhhhhhh' }) +
        cap(RX, 340, 'line 2: asserts x < 4096 up front', { s: 15, c: 'a' }) + cap(RX, 362, 'line 12: the corner case returns 4', { s: 15, c: 'a' }) +
        frag(1, stamp(840, 200, 'SUCCESSFUL', 'g', { s: 22 })) +
        frag(2, t(RX, 412, 'A pass only covers the code the harness reached.', { s: 19, w: 700 }) +
          cap(RX, 438, 'Narrow the assumption, or add a branch, and it can stay green.', { s: 15 })) +
        frag(3, TT(RX - 12, 462, 580, [cmd]) + lockRow(RX - 12, 462, 0, cmd.length));
    } });

  add({ s: 9, ti: 'Reading the coverage report', b: '4.10',
    tech: 'Left: the same code with line numbers. Right: the report (Source-based code coverage results, regions grouped by function, each COVERED in green). Step 2: each region lights a green underline under exactly the span it names; 20:20 - 20:21 is the single character 9 in return 9;. Step 3: the key "start line:column – end line:column" and the "[info] Coverage results saved to …/kanicov_…" line.',
    mo: ['Coverage after verification.', 'Regions, grouped by function.', 'Each region is a span of source.', 'The key; results also saved.'],
    vo: "Kani verifies the harness, and then prints the coverage. {s1} It's a list of regions, grouped by function. {s2} Each region names a span of source, from a line and column to a line and column, and it's marked covered when some input reached it. Twenty, twenty to twenty, twenty-one is exactly one character: the nine in return nine. Here, every region was reached. {s3} The same results are also saved under the target directory.",
    why: 'How to read a coverage report against the code.',
    svg: () => hd('Reading the coverage report', RX) + v2card() +
      frag(1, TT(RX, 112, 300, ['Source-based code coverage results:', '', 'src/lib.rs (estimate_size)', ...REG.map(([a, b, c, d]) => ` * ${a}:${b} - ${c}:${d} COVERED`), '', 'src/lib.rs (verify_success)', ' * 27:1 - 32:2 COVERED'])) +
      frag(2, REG.map(r => region(r)).join('') + rect(RX + 4, n1(112 + 30 + 13 + 13 * 18.85 - 14), 292, 19, 'a', 0.16, { rx: 4 }) +
        arr(744, 396, 704, 396, 'a', { sw: 2 }) + t(752, 392, '20:20 - 20:21:', { s: 14, m: 1, c: 'a' }) + t(752, 414, 'the 9 in return 9;', { s: 15, c: 'a', w: 700 }) +
        `<circle cx="${CX(CVX, 19.5)}" cy="${BL(CVY, 19) - 5}" r="9" fill="none" stroke="${col('a')}" stroke-width="2"/>`) +
      frag(3, t(712, 160, 'line:column – line:column', { s: 15, m: 1, c: 'p' }) + cap(712, 184, 'start and end of a region', { s: 14 }) +
        t(RX, 530, '[info] Coverage results saved to …/target/kani/…/kanicov_…', { s: 13, m: 1, c: 'd' })) });

  add({ s: 9, ti: 'Pause: narrow the assumption', b: '4.10',
    tech: 'Left: the code with its green regions, dimmed. Right: verify_success. Step 1: the gold assumption is rewritten in place to kani::assume(x < 2048); and the two questions appear in amber. ' + PAUSE,
    mo: ['Coverage was full.', 'Narrow it: x < 2048. Will it pass? Which region is missed?', 'Pause: 4 s.'],
    vo: "Now narrow the assumption. {s1} x below 2048, instead of 4096. Will verification still pass? And which region won't be reached? {s2} <gap 4>",
    why: 'Pause beat 3: a success that never reached a line.',
    svg: () => hd('Your turn', RX) + v2card() + REG.map(r => region(r, 'g', 0.45)).join('') +
      rs(RX, 96, VS(4096), { s: 16, gut: 'hhhhhhhh' }) +
      frag(1, reline(RX, 96, 4, rs.size(VS(4096), 16).w, '    kani::assume(x < 2048);', 'a', 16) +
        t(RX, 360, 'Will verification still pass?', { s: 24, c: 'a', w: 700 }) + t(RX, 396, 'Which region won’t be reached?', { s: 24, c: 'a', w: 700 })) +
      ringAt(2) });

  add({ s: 9, ti: 'Same green, one region dark', b: '4.10',
    tech: 'Left: the code with its regions: all green except 20:20 – 20:21, amber, with a "?" over the 9 of return 9;. Right: verify_success with x < 2048. Step 1: green SUCCESSFUL stamp. Step 2: a report excerpt, 20:20 - 20:21 UNCOVERED in amber. Step 3: a number line 0 … 4096 under the harness: the lilac cloud stops at a gold cut at 2048; the x ≥ 2048 part is dim, labelled "return 9: never reached"; closing line.',
    mo: ['Verification still passes.', 'SUCCESSFUL.', 'One region now UNCOVERED: the 9.', 'No input past 2048: nothing there was checked.'],
    vo: "Verification still passes. {s1} Same green verdict, same summary line. {s2} But one line in the report has changed. Twenty, twenty to twenty, twenty-one is now uncovered: the nine in return nine. {s3} No input ever got past 2048, so nothing in that branch was checked. Coverage is how you catch a harness that has stopped looking.",
    why: 'The reveal: green, yet part of the function was never reached.',
    svg: () => hd('Same green, one region dark', RX) + v2card() + REG.filter(r => r[0] !== 20).map(r => region(r)).join('') +
      rs(RX, 96, VS(2048), { s: 16, gut: 'hhhhhhhh' }) +
      frag(1, stamp(842, 150, 'SUCCESSFUL', 'g', { s: 22 })) +
      frag(2, region(REG[10], 'a') + `<circle cx="${CX(CVX, 19.5)}" cy="${BL(CVY, 19) - 5}" r="9" fill="none" stroke="${col('a')}" stroke-width="2"/>` + t(CX(CVX, 23), BL(CVY, 19), '?', { a: 'middle', s: 20, c: 'a', w: 800 }) +
        TT(720, 214, 240, ['…', ' * 18:20 - 18:21 COVERED', ' * 20:20 - 20:21 UNCOVERED', ' * 23:1 - 23:2 COVERED'])) +
      frag(3, cloud(480, 400, 78, 26) + rect(400, 426, 160, 6, 'sp', 0.5) + rect(560, 426, 160, 6, 'k', 0.6) + line(560, 368, 560, 444, 'a', { sw: 3 }) +
        cap(400, 462, '0', { s: 13, m: 1 }) + t(560, 462, '2048', { a: 'middle', s: 13, m: 1, c: 'a' }) + cap(720, 462, '4096', { a: 'end', s: 13, m: 1 }) +
        t(640, 392, 'return 9:', { a: 'middle', s: 15, c: 'a' }) + cap(640, 410, 'never reached', { a: 'middle', s: 14, c: 'a' }) +
        t(RX, 512, 'Same green stamp. Nothing in that branch was checked.', { s: 19, w: 700 })) });

  /* ============ S10 · Concrete playback ============ */
  const PB1 = ['/// Test generated for harness `check_estimate_size`', '///', '/// Check for `assertion`: "Oh no, a failing corner case!"', '', '#[test]', 'fn kani_concrete_playback_check_estimate_size_6323293968261416923() {',
    '    let concrete_vals: Vec<Vec<u8>> = vec![', '        // 1023', '        vec![255, 3, 0, 0],', '    ];', '    kani::concrete_playback_run(concrete_vals, check_estimate_size);', '}'];
  add({ s: 10, ti: 'The input, as a test', b: '4.11',
    tech: 'Top left: the red result of check_estimate_size (Check 1 … FAILURE). Top right: a lilac cloud with one red value, 1023, lifted out of it. Step 1: the playback command (padlock). Step 2: the printed test builds line by line (14 px): doc comment, #[test], the name, concrete_vals with // 1023 and vec![255, 3, 0, 0], the concrete_playback_run call. Step 3, right: four byte boxes 255 · 3 · 0 · 0 slot together into 1023 (255 + 3 × 256), "lowest byte first". Step 4: caption "1023: the one input that hits the panic."',
    mo: ['A failed harness, and its input.', 'Ask for concrete playback.', 'Kani prints a unit test.', 'The bytes of the value that broke it.', '1023, as an ordinary test.'],
    vo: "Last, replay. Go back to the harness that failed. Somewhere in that cloud of inputs is one that hits the panic. {s1} Add -Z concrete-playback, and concrete playback equals print. {s2} Kani prints a unit test. It has the harness name, a comment saying which check failed, and a list of concrete values. {s3} Each kani::any() gets the bytes of the value that broke the code, in the order the calls happen. Here there's one: 255, 3, 0, 0. Those are the four bytes of a u32, lowest first, and together they make 1023. {s4} The one input that hits the panic, as an ordinary test.",
    why: 'Concrete playback: a counterexample becomes a #[test].',
    svg: () => {
      const cmd = '$ kani estimate.rs -Z concrete-playback --concrete-playback=print';
      return hd('The input, as a test') +
        TT(40, 76, 420, ['Check 1: estimate_size.assertion.1', '   - Status: FAILURE']) +
        cloud(560, 120, 70, 36) + dot(600, 118, 'r', 6) + arr(612, 112, 700, 96, 'r', { sw: 2 }) + t(708, 102, '1023', { s: 22, m: 1, c: 'r', w: 700 }) +
        frag(1, TT(40, 176, 600, [cmd]) + lockRow(40, 176, 0, cmd.length)) +
        frag(2, rs(40, 252, PB1, { s: 14, gut: 'hhhhhhhhhhhh', hl: [7, 8], hc: 'r' })) +
        frag(3, ['255', '3', '0', '0'].map((b, i) => box(694 + i * 66, 270, 58, 40, 'sp', { fo: 0.12, rx: 6, l: b, ls: 17, lm: 1 })).join('') +
          [0, 1, 2, 3].map(i => cap(723 + i * 66, 332, 'byte ' + i, { a: 'middle', s: 13 })).join('') + arr(820, 342, 820, 372, 'd') +
          t(820, 400, '255 + 3 × 256 = 1023', { a: 'middle', s: 17, m: 1, c: 'i' }) + cap(820, 424, 'four bytes of a u32, lowest first', { a: 'middle', s: 14 })) +
        frag(4, t(694, 478, '1023: the one input', { s: 20, w: 700, c: 'r' }) + t(694, 504, 'that hits the panic.', { s: 20, w: 700, c: 'r' }));
    } });

  const HV = ['#[cfg(kani)]', '#[kani::proof]', 'fn proof_harness() {', '    let a: u8 = kani::any();', '    let b: u16 = kani::any();', '    assert!(a / 2 * 2 == a &&', '            b / 2 * 2 == b);', '}'];
  add({ s: 10, ti: 'Reading the values', b: '4.11',
    tech: 'Left: proof_harness (a: u8, b: u16, assert both are even), teal. Right: the printed test’s name and concrete_vals (14 px): // 254, vec![254], // 65535, vec![255, 255]. Step 1: those four lines highlighted gold. Step 2: "a = 254: 254 / 2 * 2 = 254" ✓ even. Step 3: "b = 65535: 65535 / 2 * 2 = 65534" ✗ odd; the assert with its left half green, right half red; "The bug is in b, not a."',
    mo: ['Two values to read.', 'a = 254, b = 65535.', '254 is even: the left side holds.', '65535 is odd: the && fails on the right.'],
    vo: "print is also the quickest way to see what kani::any() chose. This harness makes a u8 called a, and a u16 called b, and asserts that both are even. {s1} The test holds two values: 254 for a, and 65535 for b. {s2} 254 is even, so the left side holds. {s3} 65535 is odd. Halve it and double it, and you get 65534. So the right side fails. The bug is in b, not a.",
    why: 'Reading what kani::any() produced, value by value.',
    svg: () => hd('Reading the values') +
      rs(40, 92, HV, { s: 16, gut: 'hhhhhhhh' }) +
      rs(380, 112, ['fn kani_concrete_playback_proof_harness_1932303812715308806() {', '    let concrete_vals: Vec<Vec<u8>> = vec![', '        // 254', '        vec![254],', '        // 65535', '        vec![255, 255],', '    ];', '    …'], { s: 14, gut: 'hhhhhhhh' }) +
      frag(1, rs(380, 112, ['', '', '', '', '', '', '', ''], { s: 14, only: 'hl', hl: [2, 3, 4, 5], hc: 'a', w: 570 })) +
      frag(2, t(40, 360, 'a = 254:     254 / 2 * 2 = 254', { s: 18, m: 1 }) + ok(430, 354) + t(452, 362, 'even', { s: 16, c: 'g' })) +
      frag(3, t(40, 404, 'b = 65535:  65535 / 2 * 2 = 65534', { s: 18, m: 1 }) + no(430, 398) + t(452, 406, 'odd', { s: 16, c: 'r' }) +
        t(40, 462, '{g|a / 2 * 2 == a}  &&  {r|b / 2 * 2 == b}', { s: 18, m: 1 }) + t(40, 514, 'The bug is in b, not a.', { s: 22, w: 700 })) });

  const SRC = ['}', '', '/// Test generated for harness `proof_harness`', '…', '#[test]', 'fn kani_concrete_playback_proof_harness_1932303812715308806() {', '    …', '}'];
  add({ s: 10, ti: 'Into your source, and run it', b: '4.11',
    tech: 'Step 1: the inplace run (padlock) prints "INFO: Now modifying the source code …" and the test name; the src/lib.rs card shows the test added under the harness (green bars on the added lines). Step 2: two captions on the right: commit first; an identical test isn’t added twice. Step 3: cargo kani playback … prints output in cargo test’s shape: Running unittests src/lib.rs, test … FAILED, panicked at src/lib.rs:6:5, the assertion. Step 4: three pills, rust-gdb, lldb, editor: "set a breakpoint, step through".',
    mo: ['inplace: the test goes into your file.', 'Kani adds it under the harness.', 'Commit first; no duplicates.', 'Play it back: a cargo test run.', 'Debug it like any test.'],
    vo: "To put the test in your source, use inplace instead of print. {s1} Kani adds the test to the file, right under the harness. {s2} Commit first, so it's easy to undo. And running it again won't add the same test twice. {s3} Then play it back with cargo kani playback, -Z concrete-playback, and the test's name. The output is the one you know from cargo test: running unit tests, the test fails, panicked at line six. {s4} Now it's a test like any other. Run it, set a breakpoint in rust-gdb or lldb, and step through.",
    why: 'The test becomes part of the code, runnable and debuggable.',
    svg: () => {
      const c1 = '$ cargo kani -Z concrete-playback --concrete-playback=inplace';
      const c2 = '$ cargo kani playback -Z concrete-playback -- kani_concrete_playback_proof_harness_1932303812715308806';
      return hd('Into your source, and run it') +
        frag(1, TT(40, 76, 700, [c1, 'INFO: Now modifying the source code to include the concrete playback unit test:', '  - kani_concrete_playback_proof_harness_1932303812715308806.']) + lockRow(40, 76, 0, c1.length) +
          rs(40, 204, SRC, { s: 14, title: 'src/lib.rs' }) + [2, 3, 4, 5, 6, 7].map(i => rect(45, 204 + 9 + i * 21 - 1, 4, 21, 'g', 1, { rx: 2 })).join('')) +
        frag(2, t(650, 236, 'commit first, so it’s easy to undo', { s: 16, c: 'p' }) + cap(650, 264, 'an identical test isn’t added twice', { s: 16 })) +
        frag(3, TT(40, 400, 920, [c2, '     Running unittests src/lib.rs (target/…)', 'test kani_concrete_playback_proof_harness_1932303812715308806 ... FAILED', '…',
          "thread '…' panicked at src/lib.rs:6:5:", [['assertion failed: a / 2 * 2 == a && b / 2 * 2 == b', 'r']]]) + lockRow(40, 400, 0, c2.length)) +
        frag(4, cap(650, 312, 'set a breakpoint, step through', { s: 15 }) + pill(650, 326, 'rust-gdb', 's', { s: 14, m: 1 }) + pill(762, 326, 'lldb', 's', { s: 14, m: 1 }) +
          pill(834, 326, 'editor', 's', { s: 14 }));
    } });

  const CV = ['#[kani::proof]', 'fn find_corner() {', '    let x: u32 = kani::any();', '    kani::cover!(x > 1022 && x < 1024, "the corner case");', '}'];
  add({ s: 10, ti: 'Covers, and the limits', b: '4.11',
    tech: 'Top: find_corner with a rose-highlighted kani::cover!(x > 1022 && x < 1024, "the corner case"); right: Check 1: find_corner.cover.1 · Status: SATISFIED (green). Step 1: the printed test excerpt for the cover (/// Check for `cover`: "the corner case" … // 1023 · vec![255, 3, 0, 0]) and a caption. Step 2: "Limits" with three grey lines. Step 3: the real error from autoharness with playback.',
    mo: ['Covers work too.', 'A reachable cover gives an input that reaches it.', 'Limits.', 'Not with autoharness: write the harness.'],
    vo: "Covers work too. {s1} A reachable cover gives you an input that reaches it. Here, the corner case is satisfied, and playback writes a test with 1023. {s2} A few limits. You get one test for each failing check. And play it back with the same Kani version, and the same options. {s3} Concrete playback isn't available with autoharness. To replay an automatic failure, write the harness yourself, then play it back.",
    why: 'Playback for covers, and where it stops.',
    svg: () => hd('Covers, and the limits') +
      rs(40, 90, CV, { s: 16, gut: 'hhhhh', hl: [3], hc: 'rd' }) +
      TT(640, 112, 320, ['Check 1: find_corner.cover.1', '   - Status: SATISFIED', '   - Description: "the corner case"']) +
      frag(1, rs(40, 248, ['/// Check for `cover`: "the corner case"', '…', '        // 1023', '        vec![255, 3, 0, 0],'], { s: 14, gut: 'hhhh' }) +
        t(500, 290, 'A reachable cover gives you', { s: 18, c: 'rd' }) + t(500, 316, 'an input that reaches it.', { s: 18, c: 'rd' })) +
      frag(2, t(40, 392, 'Limits', { s: 18, w: 700 }) + cap(40, 420, '·  one test per failing check', { s: 16 }) +
        cap(40, 446, '·  play back with the same Kani version and the same options', { s: 16 }) +
        cap(40, 472, '·  not available with autoharness: write a harness, then play it back', { s: 16 })) +
      frag(3, TT(40, 488, 640, [[['error', 'r'], [': The autoharness subcommand does not support concrete playback', 'i']]])) });

  /* ============ S11 · Outro ============ */
  add({ s: 11, ti: 'Write, Measure, Replay', b: '4.12',
    tech: 'Three recap rows build, each with its tool icon, an orange padlock, a title and two lines, and at right the mark it left on estimate_size in this video: a red "estimate_size · Failure" row, an amber "20:20 - 20:21 UNCOVERED", a teal "// 1023 · vec![255, 3, 0, 0]". Step 4: a lilac strip with ratio’s contract attributes and the tease. Step 5: a dark end band with the title and "Model-Checked Rust · video 4 of 5".',
    mo: ['Write, measure, replay.', 'Write: autoharness, and what green doesn’t cover.', 'Measure: coverage.', 'Replay: concrete playback.', 'A contract can stand in for a function.', 'Model-Checked Rust · video 4 of 5.'],
    vo: "So: write, measure, replay. {s1} Write. autoharness makes the obvious harness for every function it can, and runs them all. Read the table, then read what a green row doesn't cover: one instantiation, no shared arguments, bounded sizes, and a loop bound of twenty. {s2} Measure. Coverage shows which parts of the code any input reached. A pass says nothing about the rest. {s3} Replay. Concrete playback turns a counterexample into a test you can run and debug. {s4} One last thing. A contract like ratio's can also stand in for the function it describes, wherever that function is called, so the checker doesn't have to look inside it again. {s5} Write, measure, replay.",
    why: 'The video in three lines, and a true tease.',
    svg: () => {
      const R = (f, yc, icon, title, l1, l2, mark) => frag(f, icon + trust(108, yc - 26) + t(130, yc - 14, title, { s: 22, w: 700 }) +
        t(130, yc + 12, l1, { s: 15, c: 'p' }) + cap(130, yc + 34, l2, { s: 15 }) + mark);
      return hd('Write, measure, replay') +
        R(1, 132, pen(68, 134), 'Write: autoharness', 'Writes x = any(); f(x) for every function it can, and runs them all.', 'Green rows: one instantiation, no shared arguments, bounded sizes, unwind 20.',
          box(690, 112, 270, 40, 'r', { fo: 0.1, rx: 6, l: 'estimate_size · Failure', ls: 15, lm: 1 })) +
        R(2, 234, ruler(68, 236), 'Measure: coverage', 'Shows which parts of the code any input reached.', 'A pass says nothing about the rest.',
          box(690, 214, 270, 40, 'a', { fo: 0.1, rx: 6, l: '20:20 - 20:21 UNCOVERED', ls: 15, lm: 1 })) +
        R(3, 336, replay(68, 338), 'Replay: concrete playback', 'Turns a counterexample into a #[test]', 'you can run and debug.',
          box(690, 316, 270, 40, 'pf', { fo: 0.1, rx: 6, l: '// 1023 · vec![255, 3, 0, 0]', ls: 14, lm: 1 })) +
        frag(4, box(40, 396, 920, 72, 'sp', { fo: 0.07 }) + t(60, 424, '#[kani::requires(d != 0)]  #[kani::ensures(|r: &u32| *r <= n)]', { s: 14, m: 1, c: 'sp' }) +
          t(60, 452, 'A contract like this can also stand in for its function, wherever that function is called.', { s: 16 })) +
        frag(5, rect(0, 482, 1000, 80.5, BG, 0.97) + t(500, 516, 'Write, Measure, Replay', { a: 'middle', s: 26, w: 800 }) +
          t(500, 545, 'Model-Checked Rust · video 4 of 5', { a: 'middle', s: 15, c: 'd' }));
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
