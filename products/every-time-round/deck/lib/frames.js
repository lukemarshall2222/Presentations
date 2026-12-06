/* Storyboard data for "Plus One, Proved": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md §§ 1–10)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   The video stands alone: it never mentions a guide, documentation or section names. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, check, cross, ring, doc, person,
    R_, C_, PA, lc, codeL, cells, col, MW } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What Creusot does', fam: 'pe' },
    { id: 'S2', name: 'A new project', fam: 'em' },
    { id: 'S3', name: 'The contract', fam: 'se' },
    { id: 'S4', name: 'Compile and prove', fam: 'ac' },
    { id: 'S5', name: 'One step at a time', fam: 'ge' },
    { id: 'S6', name: 'When a proof fails', fam: 'tr' },
    { id: 'S7', name: 'Existing projects', fam: 'er' },
    { id: 'S8', name: 'The editor', fam: 'pe' },
    { id: 'S9', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const RU = '#f0845a'; // Rust
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';

  // Rust, coloured token by token: keywords lilac, types teal, numbers gold, comments dim, lifetimes rust;
  // Creusot: requires gold, ensures green, result lilac, the view operator @ teal
  const RKW = new Set(['fn', 'pub', 'let', 'mut', 'if', 'else', 'return', 'struct', 'enum', 'match', 'impl', 'use', 'mod', 'true', 'false', 'while', 'loop', 'for']);
  const CK = { requires: 'a', ensures: 'g', result: 'v', invariant: 'a' };
  const RTOK = /(\/\/.*$)|('[a-zα-ω]\b)|("(?:[^"\\]|\\.)*")|([A-Za-z_]\w*!?)|(\d+\w*)|(\s+)|(.)/g;
  function rl(x, y, src, o = {}) {
    let out = '', m; RTOK.lastIndex = 0; const S = String(src);
    while ((m = RTOK.exec(S)) && m[0] !== '') {
      const [tok, com, lt, str, id, num] = m; let c = null;
      if (com) c = 'd'; else if (lt) c = RU; else if (str || num) c = 'a'; else if (tok === '@') c = 'c';
      else if (id) { if (CK[id]) c = CK[id]; else if (RKW.has(id)) c = 'v'; else if (/!$/.test(id)) c = 'r'; else if (/^([ui](8|16|32|64|128|size)|bool|Int|[A-Z]\w*)$/.test(id)) c = 'c'; }
      out += c ? `<tspan fill="${col(c)}">${D.e(tok)}</tspan>` : D.e(tok);
      if (RTOK.lastIndex >= S.length) break;
    }
    return `<text x="${x}" y="${y}" font-size="${o.s || 18}" fill="${col('i')}" class="mono" xml:space="preserve" font-weight="500"${o.op != null ? ` opacity="${o.op}"` : ''}>${out}</text>`;
  }
  const rH = (n, s = 18) => 16 + n * s * 1.45 + 12;
  const rcode = (x, y, w, lines, o = {}) => {
    const s = o.s || 18, lh = s * 1.45;
    return R_(x, y, w, rH(lines.length, s), RU, 0.05, { rx: 10, sw: 1.6 }) + lines.map((l, i) => rl(x + 16, y + 16 + i * lh + lh * 0.7, l, { s, op: o.dim && o.dim.includes(i) ? 0.35 : null })).join('');
  };
  const rY = (py, s, k) => py + 16 + k * s * 1.45 + s * 1.45 / 2;
  const mark = (px, py, s, k, i0, i1, c, top = 16, fo = 0.22) => { const lh = s * 1.45; return R_(px + 16 + i0 * s * MW - 3, py + top + k * lh + 1, (i1 - i0) * s * MW + 6, lh - 2, c, fo, { rx: 4, sw: 1.6 }); };
  const markIn = (px, py, s, k, srcLine, part, c, top = 16) => { const i0 = srcLine.indexOf(part); return mark(px, py, s, k, i0, i0 + [...part].length, c, top); };
  // a terminal: lines in mono; a leading "$ " is dimmed; t()'s {c|…} colour markup works inside lines
  const term = (x, y, w, lines, o = {}) => {
    const s = o.s || 17, lh = s * 1.55, h = o.h || 40 + lines.length * lh;
    return R_(x, y, w, h, 's', 0.04, { rx: 10, sw: 1.6 }) + R_(x, y, w, 26, 's', 0.1, { rx: 10, sw: 0 }) + [0, 1, 2].map(i => C_(x + 16 + i * 14, y + 13, 4.5, 'd', 0.6, { sw: 0 })).join('') +
      t(x + 64, y + 18, o.title || 'terminal', { s: 12, c: 'd', m: 1 }) +
      lines.map((l, i) => t(x + 16, y + 36 + i * lh + s * 0.75, l.startsWith('$ ') ? '{d|$ }' + l.slice(2) : l, { s, m: 1, c: 'i', w: 500 })).join('');
  };
  const tY = (y, s, k) => y + 36 + k * s * 1.55 + s * 0.75;
  // a file tree: [name, depth, tag?, colour?]
  const tree = (x, y, rows, o = {}) => rows.map(([n, dep, tag, c], i) => t(x + dep * 22, y + i * (o.lh || 34), n, { s: o.s || 18, m: 1, c: c || (n.endsWith('/') ? 'b' : 'i'), w: 600 }) +
    (tag ? t(x + (o.tx || 260), y + i * (o.lh || 34), tag, { s: 15, c: 'd' }) : '')).join('');
  // a goal ticket: a label like [integer overflow] and what it checks
  const ticket = (x, y, lab, sub, c = 'a', o = {}) => box(x, y, o.w || 300, 64, c, { fo: 0.08, rx: 6, dash: o.dash }) + t(x + 14, y + 27, lab, { s: 16, m: 1, c, w: 700 }) + t(x + 14, y + 51, sub, { s: 14, m: 1, c: 'i' });

  const TPL = ['use creusot_std::prelude::*;', '', '#[requires(a@ < i64::MAX@)]', '#[ensures(result@ == a@ + 1)]', 'pub fn add_one(a: i64) -> i64 {', '    a + 1', '}'];

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'A test checks the inputs you thought of', b: '1',
    tech: 'Left: a test card, assert_eq!(add_one(2), 3) with a green ✓. Right: a cloud of grey dots labelled with sample inputs (0, −7, 41, 1,000,000 …) and one rose dot at the far edge labelled i64::MAX. Step 1: a contract card slides over the cloud: "for every a with a < max: result = a + 1". Step 2: all grey dots turn green; a gold fence closes off the rose dot, labelled "the precondition".',
    mo: ['One test, one input.', 'A contract speaks about every input.', 'Every allowed input is covered.'],
    vo: "Here's a unit test. It calls add one with two, and checks that the answer is three. It passes. But it only tells you about the input two. What about zero, or minus seven, or a million? And what about the very largest number an i64 can hold? {s1} A contract says what the function does for every input at once. For every a below the maximum, the result is a plus one. {s2} If a tool can prove that, every allowed input is covered, including the ones you'd never think to test. The edge case isn't forgotten either: the contract fences it off on purpose. That tool, for Rust, is Creusot.",
    why: 'The gap between testing and proving, on the exact function the video will verify.',
    svg: () => {
      const pts = [[640, 160, '0'], [720, 230, '−7'], [600, 300, '41'], [800, 170, '2'], [690, 360, '1,000,000'], [840, 300, '−3'], [770, 400, '12']];
      const dot = ([x, y, l], c) => C_(x, y, 7, c, 0.8, { sw: 0 }) + t(x + 12, y + 5, l, { s: 14, c: 'd' });
      return box(40, 140, 400, 120, 'g', { fo: 0.06 }) + rl(64, 188, 'assert_eq!(add_one(2), 3);', { s: 18 }) + check(410, 230, 'g', 30) + cap(40, 290, 'a test: one input') +
        pts.map(p => fragOut(2, dot(p, 'd'))).join('') + C_(930, 470, 8, 'r', 0.9, { sw: 0 }) + t(985, 500, 'i64::MAX', { a: 'end', s: 15, c: 'r', m: 1 }) +
        frag(1, box(540, 60, 420, 64, 'a', { fo: 0.12 }) + t(560, 100, 'for every a < max:  result = a + 1', { s: 19, w: 700 })) +
        frag(2, pts.map(p => dot(p, 'g')).join('') + PA('M880 520 Q 870 440 960 430', 'a', { sw: 3 }) + t(870, 545, 'the precondition', { a: 'end', s: 15, c: 'a', w: 600 }));
    } });

  add({ s: 0, ti: 'Title: Plus One, Proved', b: '1',
    tech: 'Title "Plus One, Proved" large; subtitle "A first proof with Creusot". Step 1: four numbered stops joined by arrows: 1 a new project · 2 the contract · 3 cargo creusot · 4 when a proof fails.',
    mo: ['Plus One, Proved.', 'Four stops.'],
    vo: "In this video we'll take one tiny function all the way to a proof. {s1} We'll make a new project, read its contract line by line, run the one command that proves it, and then break it on purpose, to see what a failing proof looks like and how to inspect it.",
    why: 'A road map with four stops.',
    svg: () => {
      const stops = [['a new project', 'b'], ['the contract', 'a'], ['cargo creusot', 'g'], ['when a proof fails', 'r']];
      return t(500, 160, 'Plus One, Proved', { a: 'middle', s: 62, w: 800 }) + t(500, 206, 'A first proof with Creusot', { a: 'middle', s: 22, c: 'd' }) +
        frag(1, stops.map(([s, c], i) => C_(155 + i * 230, 320, 26, c, 0.18, { sw: 2.2 }) + t(155 + i * 230, 329, String(i + 1), { a: 'middle', s: 22, c, w: 800 }) +
          t(155 + i * 230, 384, s, { a: 'middle', s: 18, w: 600 }) + (i ? arr(155 + (i - 1) * 230 + 32, 320, 155 + i * 230 - 32, 320, 'd', { sw: 2 }) : '')).join(''));
    } });

  /* ============ S1 · What Creusot does ============ */
  add({ s: 1, ti: 'Rust in, goals out', b: '2',
    tech: 'A conveyor: a Rust crate (rust orange) → creusot-rustc (blue machine) → Coma files (slate cards in a tray labelled verif/). Step 1: Why3 cuts each Coma file into small gold tickets labelled "goals" (verification conditions). Step 2: Why3find hands the tickets to five prover chips (Alt-Ergo, Z3, CVC5, CVC4, Colibri2); green ticks come back. Step 3: caption "all of it: cargo creusot".',
    mo: ['Rust compiled to Coma.', 'Coma becomes goals.', 'Provers check the goals.', 'One command.'],
    vo: "First, what Creusot actually does. It compiles your Rust crate with its own compiler into Coma, a language designed for verification, from a platform called Why3. {s1} Why3 turns the Coma code into verification conditions: small logical goals, each saying that one thing in your code is right. {s2} A tool called Why3find hands those goals to automatic provers, Alt-Ergo, Z3, CVC5 and others, which try to prove them. {s3} You don't run any of these by hand. One command does the whole thing: cargo creusot.",
    why: 'The pipeline, so later commands and file names make sense.',
    svg: () => hd('Rust in, goals out') +
      box(40, 120, 150, 80, RU, { fo: 0.1, l: 'Rust crate', ls: 19 }) + arr(196, 160, 236, 160, 'd', { sw: 2.4 }) + box(240, 120, 190, 80, 'b', { fo: 0.1, l: 'creusot-rustc', ls: 18, lm: 1 }) + arr(436, 160, 476, 160, 'd', { sw: 2.4 }) +
      R_(480, 104, 180, 112, 's', 0.05, { rx: 8, sw: 1.6 }) + [0, 1, 2].map(i => R_(494 + i * 50, 122, 40, 52, 's', 0.15, { rx: 4, sw: 1.4 }) + t(514 + i * 50, 154, 'C', { a: 'middle', s: 15, c: 's', w: 700 })).join('') + t(570, 204, 'verif/  ·  Coma', { a: 'middle', s: 14, c: 'd', m: 1 }) +
      frag(1, arr(666, 160, 706, 160, 'd', { sw: 2.4 }) + t(686, 146, 'Why3', { a: 'middle', s: 13, c: 'd', w: 700 }) + [0, 1, 2, 3].map(i => R_(712 + (i % 2) * 64, 118 + Math.floor(i / 2) * 46, 56, 36, 'a', 0.15, { rx: 4, sw: 1.6 }) + t(740 + (i % 2) * 64, 141 + Math.floor(i / 2) * 46, 'goal', { a: 'middle', s: 13, c: 'a', w: 700 })).join('') + cap(712, 230, 'verification conditions')) +
      frag(2, arr(790, 260, 790, 296, 'd', { sw: 2.4 }) + t(806, 284, 'Why3find', { s: 14, c: 'd', w: 700 }) +
        ['Alt-Ergo', 'Z3', 'CVC5', 'CVC4', 'Colibri2'].map((p, i) => box(300 + i * 134, 310, 120, 54, 'v', { fo: 0.1, l: p, ls: 16 }) + check(360 + i * 134, 396, 'g', 26)).join('')) +
      frag(3, box(250, 440, 500, 70, 'g', { fo: 0.08 }) + t(500, 484, 'all of it:  cargo creusot', { a: 'middle', s: 24, m: 1, w: 700 })) });

  add({ s: 1, ti: 'Getting the tools', b: '2',
    tech: 'Three route cards: "./INSTALL script" (clone the repo, run it; builds a local Opam switch, downloads provers) · "Nix" (nix shell github:creusot-rs/creusot, or a flake) · "by hand" (cargo install, Opam for why3, provers in a bin folder). Step 1: a terminal: $ cargo creusot version, with a dim sketch of its output: Creusot, its nightly toolchain, why3, why3find, provers.',
    mo: ['Three ways to install.', 'Check what you have.'],
    vo: "To install it, there are three routes. A script in the Creusot repository sets up everything, including the provers. If you use Nix, you can get a shell with Creusot in it, with no checkout at all. Or you can install each piece by hand. {s1} Whichever you choose, cargo creusot version tells you what you've got: the Creusot version, the nightly Rust toolchain it uses, and the versions of its tools.",
    why: 'Installation in one frame; the rest of the video assumes it is done.',
    svg: () => {
      const R = [['./INSTALL', 'one script: Why3, Why3find,', 'provers, all in a local switch', 'b'], ['Nix', 'a shell with Creusot in it,', 'no checkout needed', 'v'], ['by hand', 'cargo install, Opam for Why3,', 'provers in a bin folder', 'd']];
      return hd('Getting the tools') + R.map(([a, b, c, k], i) => box(40 + i * 310, 90, 290, 130, k, { fo: 0.07 }) + t(60 + i * 310, 130, a, { s: 22, c: k, w: 800, m: i === 0 }) + t(60 + i * 310, 170, b, { s: 15 }) + t(60 + i * 310, 194, c, { s: 15 })).join('') +
        frag(1, term(40, 270, 620, ['$ cargo creusot version', '{d|Creusot … · toolchain nightly-…}', '{d|why3 … · why3find … · provers …}']) + cap(680, 330, 'output sketched: versions vary', { s: 14 }));
    } });

  /* ============ S2 · A new project ============ */
  add({ s: 2, ti: 'cargo creusot new', b: '3',
    tech: 'Left: a terminal, $ cargo creusot new project-name. Step 1: right, a file tree grows: project-name/ · Cargo.toml ("depends on creusot-std") · why3find.json ("prover settings: leave it") · .gitignore · src/ · lib.rs ("an example with a contract", gold). Step 2: dim line "options: --main · --tests · --no-std".',
    mo: ['One command.', 'A ready project.', 'A few options.'],
    vo: "Now a project. Run cargo creusot new, with a name. {s1} You get a directory with that name, holding an ordinary Rust library, set up for Creusot. Cargo dot toml depends on creusot std, the library that provides contracts. why3find dot json holds settings for the provers: it's best left alone. There's a git ignore file. And source lib dot rs already contains an example function, with a contract. {s2} If you want a main file, a test suite, or a no std crate, there are flags for those too.",
    why: 'What the starting point looks like on disk.',
    svg: () => hd('A new project') + term(40, 90, 440, ['$ cargo creusot new project-name']) +
      frag(1, tree(520, 110, [['project-name/', 0], ['Cargo.toml', 1, 'depends on creusot-std'], ['why3find.json', 1, 'prover settings: leave it'], ['.gitignore', 1, ''], ['src/', 1], ['lib.rs', 2, 'an example, with a contract', 'a']], { tx: 210 })) +
      frag(2, cap(40, 470, 'options:  --main  ·  --tests  ·  --no-std', { s: 17 })) });

  /* ============ S3 · The contract ============ */
  add({ s: 3, ti: 'The example', b: '4',
    tech: 'A Rust panel (size 22) with the generated src/lib.rs, 7 lines. Step 1: the use line lit slate: "brings in the contract attributes". Step 2: the requires line lit gold, label right "what every caller must promise". Step 3: the ensures line lit green, label "what the function promises back"; result lit lilac: "the return value". Step 4: the body lit plain: "the code itself: unchanged Rust".',
    mo: ['The generated file.', 'The import.', 'The precondition.', 'The postcondition.', 'The code.'],
    vo: "Here's the file you get. {s1} The first line imports Creusot's prelude, which brings in the contract attributes. Without it, they won't compile. {s2} Then the contract, as two attributes on the function. Requires is the precondition: what every caller must promise before calling. {s3} Ensures is the postcondition: what the function promises back. In it, result means the value the function returns. {s4} And below that, the function itself, which is completely ordinary Rust: it returns a plus one.",
    why: 'Names each part of the contract before reading it.',
    svg: () => {
      const x = 40, y = 90, s = 22, lab = (k, txt, c) => t(640, rY(y, s, k) + 7, txt, { s: 17, c, w: 700 });
      return hd('The example') + rcode(x, y, 580, TPL, { s }) + t(x, 82, 'src/lib.rs', { s: 14, c: 'd', m: 1 }) +
        frag(1, mark(x, y, s, 0, 0, 29, 's') + lab(0, 'brings in the attributes', 's')) +
        frag(2, mark(x, y, s, 2, 0, 27, 'a') + lab(2, 'what every caller must promise', 'a')) +
        frag(3, mark(x, y, s, 3, 0, 29, 'g') + lab(3, 'what the function promises back', 'g') + t(640, rY(y, s, 3) + 31, 'result: the value returned', { s: 15, c: 'v', w: 600 })) +
        frag(4, mark(x, y, s, 5, 4, 9, 'i', 16, 0.1) + lab(5, 'ordinary Rust', 'i'));
    } });

  add({ s: 3, ti: 'The view operator', b: '4',
    tech: 'Left: a fixed-width box "a : i64" with a ceiling line labelled i64::MAX = 9,223,372,036,854,775,807. Step 1: an @ arrow (teal) from the box to an endless number line on the right: "a@ : Int, a mathematical integer". Step 2: on the number line, "x < x + 1, always" in green; on the box side, "a + 1 can overflow" in rose. Step 3: caption "contracts do their arithmetic on the number line".',
    mo: ['A machine integer has a ceiling.', '@ gives the plain number.', 'No overflow in the logic.', 'Contracts use the number line.'],
    vo: "Notice the little at signs. An i64 is a machine integer: sixty-four bits, with a ceiling at about nine quintillion. {s1} The at sign is Creusot's view operator. It turns a Rust value into its mathematical meaning. For an i64, a at is an Int: an ordinary whole number, with no ceiling at all. {s2} On the number line, x is always less than x plus one. For machine integers that isn't true, because at the top, adding one overflows. {s3} So contracts do their arithmetic on the number line, where it behaves the way you'd expect, and that's why both sides of the ensures are viewed with at.",
    why: 'Explains the one symbol a newcomer will trip over.',
    svg: () => hd('The view operator @') +
      box(60, 150, 200, 200, RU, { fo: 0.06 }) + line(60, 170, 260, 170, 'r', { sw: 3 }) + t(160, 160, 'i64::MAX', { a: 'middle', s: 14, c: 'r', m: 1 }) + t(160, 270, 'a : i64', { a: 'middle', s: 22, m: 1, w: 600 }) + cap(60, 380, '9,223,372,036,854,775,807') +
      frag(1, arr(270, 250, 430, 250, 'c', { sw: 3 }) + t(350, 238, '@', { a: 'middle', s: 30, c: 'c', w: 800, m: 1 }) +
        line(450, 250, 960, 250, 'c', { sw: 3 }) + [0, 1, 2, 3, 4, 5, 6].map(i => line(480 + i * 70, 242, 480 + i * 70, 258, 'c', { sw: 2 })).join('') + t(960, 236, '…', { a: 'end', s: 20, c: 'c' }) + t(450, 236, '…', { s: 20, c: 'c' }) +
        t(600, 300, 'a@ : Int', { s: 22, m: 1, c: 'c', w: 600 }) + t(600, 328, 'a mathematical integer: no ceiling', { s: 16, c: 'd' })) +
      frag(2, t(600, 380, 'x < x + 1, always', { s: 20, c: 'g', w: 700 }) + t(60, 420, 'a + 1 can overflow', { s: 18, c: 'r', w: 700 })) +
      frag(3, box(300, 460, 600, 56, 'g', { fo: 0.08, l: 'contracts do their arithmetic on the number line', ls: 19 })) });

  add({ s: 3, ti: 'Reading the contract', b: '4',
    tech: 'Top: the two attribute lines (size 20). Step 1: below, the contract as one sentence, built in three coloured chunks: "for every a below i64::MAX" (gold) · "add_one(a) returns" (plain) · "a + 1, as a number" (green). Step 2: right, a mini terminal $ cargo build, and the two attribute lines greyed out beside it: "ordinary builds ignore contracts".',
    mo: ['The contract.', 'As a sentence.', 'Ordinary builds ignore it.'],
    vo: "Put together, the contract reads as one sentence. {s1} For every a that's below the maximum i64, add one returns a value which, as a number, is a plus one. That's a claim about every possible input at once. {s2} And it costs nothing at run time. When you build normally, with cargo build or cargo test, the attributes simply disappear. They only exist when Creusot compiles the crate.",
    why: 'Turns the notation into a plain sentence, and removes a worry about run-time cost.',
    svg: () => hd('Reading the contract') + rcode(40, 80, 600, TPL.slice(2, 4), { s: 20 }) +
      frag(1, box(40, 200, 920, 110, 'p', { fo: 0.04 }) + t(64, 244, '{a|for every a below i64::MAX,}  add_one(a) returns', { s: 22, w: 600 }) + t(64, 286, '{g|a value that, as a number, is a + 1}', { s: 22, w: 600 })) +
      frag(2, term(40, 350, 380, ['$ cargo build'], { title: 'a normal build' }) + rcode(460, 350, 500, TPL.slice(2, 4), { s: 17, dim: [0, 1] }) + t(460, 470, 'ordinary builds ignore the attributes', { s: 17, c: 'd', w: 600 })) });

  add({ s: 3, ti: 'Pause: why less-than?', b: '4',
    tech: 'Large gold question card: "requires(a@ < i64::MAX@) — why <, and not ≤?". The body a + 1 shown small as a hint. Ring top right. Step 1: answer card (green): "at a = i64::MAX, a + 1 overflows; < keeps a + 1 in range".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "A quick question. The precondition says a is strictly less than the maximum. Why less than, and not less than or equal? <gap 4> {s1} Because when a equals the maximum, a plus one doesn't fit in an i64. It would overflow: a panic in a debug build, a wrap-around in release. Strictly less than keeps a plus one in range, and that's exactly what the proof will need.",
    why: 'Makes the viewer connect the precondition to the body before seeing the goals.',
    svg: () => hd('Your turn') + pz() + box(100, 120, 800, 130, 'a', { fo: 0.07 }) + rl(130, 172, '#[requires(a@ < i64::MAX@)]', { s: 26 }) + t(130, 222, 'Why <, and not ≤?', { s: 24, w: 700 }) +
      rcode(100, 280, 300, ['    a + 1'], { s: 20 }) + cap(420, 312, 'hint: the body') +
      frag(1, box(100, 380, 800, 110, 'g', { fo: 0.08 }) + t(130, 424, 'at a = i64::MAX, a + 1 overflows', { s: 24, w: 700 }) + t(130, 464, '< keeps a + 1 in range', { s: 19, c: 'g', w: 600 })) });

  /* ============ S4 · Compile and prove ============ */
  add({ s: 4, ti: 'Compile, then prove', b: '5',
    tech: 'A terminal (wide): $ cargo creusot. Step 1: a blue progress bar "compile to Coma" fills. Step 2: a gold progress bar "prove" fills. Step 3: a green ✓ line; below the terminal, a green band "every function in the package meets its contract, for every input its precondition allows".',
    mo: ['Run it.', 'Compile.', 'Prove.', 'What success means.'],
    vo: "In the project directory, run cargo creusot. {s1} First it compiles the crate to Coma. {s2} Then it runs the provers on every goal. {s3} If that succeeds, you know that every function in the package meets its contract: for every argument that satisfies the precondition, the result satisfies the postcondition. Not for the inputs you tried. For all of them.",
    why: 'The single command, and what its success actually guarantees.',
    svg: () => hd('Compile, then prove') + term(40, 80, 920, ['$ cargo creusot', '', '', ''], { h: 190 }) +
      frag(1, t(60, tY(80, 17, 1) + 4, 'compile to Coma', { s: 16, c: 'b', w: 600 }) + R_(260, tY(80, 17, 1) - 12, 400, 18, 'b', 0.5, { rx: 4, sw: 1 })) +
      frag(2, t(60, tY(80, 17, 2) + 4, 'prove', { s: 16, c: 'a', w: 600 }) + R_(260, tY(80, 17, 2) - 12, 400, 18, 'a', 0.5, { rx: 4, sw: 1 })) +
      frag(3, check(80, tY(80, 17, 3) + 8, 'g', 26) + t(104, tY(80, 17, 3) + 4, 'all goals proved', { s: 16, c: 'g', w: 700 }) +
        box(40, 320, 920, 100, 'g', { fo: 0.08 }) + t(500, 362, 'every function meets its contract,', { a: 'middle', s: 22, w: 700 }) + t(500, 396, 'for every input its precondition allows', { a: 'middle', s: 20, c: 'g', w: 600 }) +
        cap(40, 460, 'terminal output sketched', { s: 13 })) });

  add({ s: 4, ti: 'Two goals', b: '5',
    tech: 'Left: the template (size 18). Right: two gold tickets: [integer overflow] "a + 1 fits in an i64" and [add_one ensures] "result@ == a@ + 1". Step 1: a gold arrow from the requires line to the overflow ticket: "this is what the precondition is for"; the ticket gets a green ✓. Step 2: an arrow from the ensures line to the second ticket; green ✓. Dim caption: "the goals, in outline".',
    mo: ['Two things to prove.', 'No overflow, thanks to requires.', 'The promise itself.'],
    vo: "What does it actually have to prove, for add one? Two things. {s1} First, that a plus one doesn't overflow. Machine arithmetic in Rust can overflow, so every addition becomes a goal. This is where the precondition earns its keep: because a is less than the maximum, a plus one fits. {s2} Second, the ensures: that the returned value, viewed as a number, is a plus one. Both go through, and the function is verified.",
    why: 'Shows where each part of the contract is used.',
    svg: () => {
      const x = 40, y = 90, s = 17;
      return hd('Two goals') + rcode(x, y, 460, TPL, { s }) +
        ticket(600, 120, '[integer overflow]', 'a + 1 fits in an i64') + ticket(600, 260, '[add_one ensures]', 'result@ == a@ + 1', 'g') + cap(600, 360, 'the goals, in outline') +
        frag(1, mark(x, y, s, 2, 0, 27, 'a') + arr(470, rY(y, s, 2), 594, 150, 'a', { sw: 2.4 }) + t(600, 212, 'uses the requires', { a: 'start', s: 14, c: 'a', w: 600 }) + check(930, 160, 'g', 30)) +
        frag(2, mark(x, y, s, 3, 0, 29, 'g') + arr(470, rY(y, s, 3), 594, 290, 'g', { sw: 2.4 }) + check(930, 300, 'g', 30) + t(270, 350, 'verified', { a: 'middle', s: 26, c: 'g', w: 800 }));
    } });

  add({ s: 4, ti: 'Where the files go', b: '5',
    tech: 'A file tree under project-name/: verif/ · project_name_rlib/ · project_name/ · add_one.coma (dashed, slate: "rebuilt every run, git-ignored") · add_one/ · proof.json (solid, green: "the proofs found: kept"). Step 1: the .gitignore lines shown at right: target, *.coma, .why3find … with *.coma lit. Step 2: green note "Coma is regenerated; proof.json travels with your code".',
    mo: ['Output goes under verif/.', 'Coma files are ignored by git.', 'The proofs are kept.'],
    vo: "The output lands in a folder called verif. Each function gets its own Coma file, named after the crate and the function. Next to it is a proof dot json file, recording the proofs that were found. {s1} The git ignore file that new created leaves out the Coma files, because they're rebuilt from your Rust on every run. {s2} But it doesn't leave out proof dot json. The proofs travel with your code, so the next run, yours or a colleague's, can start from them.",
    why: 'Explains the files a newcomer will see appear, and which ones matter.',
    svg: () => hd('Where the files go') +
      tree(60, 110, [['project-name/', 0], ['verif/', 1], ['project_name_rlib/', 2], ['project_name/', 3], ['add_one.coma', 4, 'rebuilt every run', 's'], ['add_one/', 4], ['proof.json', 5, 'the proofs found', 'g']], { tx: 330, lh: 40 }) +
      frag(1, box(700, 110, 260, 180, 's', { fo: 0.05 }) + t(716, 136, '.gitignore', { s: 14, c: 'd', m: 1, w: 700 }) + ['target', '_creusot_erasure', '*.coma', '.why3find', '.cargo'].map((l, i) => t(716, 166 + i * 24, l, { s: 16, m: 1, c: l === '*.coma' ? 'a' : 'i' })).join('') + R_(710, 166 + 2 * 24 - 17, 100, 22, 'a', 0.2, { rx: 4, sw: 1.4 })) +
      frag(2, box(60, 420, 900, 70, 'g', { fo: 0.08 }) + t(510, 464, 'Coma is regenerated; proof.json travels with your code', { a: 'middle', s: 21, w: 700 })) });

  /* ============ S5 · One step at a time ============ */
  add({ s: 5, ti: 'The two halves, separately', b: '6',
    tech: 'A switchboard with three rows, each a command and two lamps (compile, prove): cargo creusot (both lit) · --only=coma (compile lit: "fast: typechecks the contracts") · --only=prove (prove lit: "careful: Coma may be stale"). Rows land one by one.',
    mo: ['Both halves.', 'Compile only.', 'Prove only.'],
    vo: "The two halves can be run separately. Plain cargo creusot does both. {s1} With only equals coma, it just compiles. That's quick, and it's a good way to check that your contracts are well-formed, that they typecheck, before you wait for any provers. {s2} With only equals prove, it skips compiling and just runs the provers. Be careful there: if you've changed your Rust since the last compile, the provers are working on out-of-date Coma.",
    why: 'The two flags people use day to day, with their trade-offs.',
    svg: () => {
      const lamp = (x, y, on, c) => C_(x, y, 14, on ? c : 'k', on ? 0.6 : 0.1, { sw: 2 });
      const row = (cmd, a, b, note, nc, i) => { const y = 150 + i * 100; return t(60, y + 6, cmd, { s: 21, m: 1, w: 600 }) + lamp(560, y, a, 'b') + lamp(660, y, b, 'a') + t(720, y + 6, note, { s: 16, c: nc, w: 600 }); };
      return hd('The two halves, separately') + t(560, 110, 'compile', { a: 'middle', s: 14, c: 'b', w: 700 }) + t(660, 110, 'prove', { a: 'middle', s: 14, c: 'a', w: 700 }) +
        row('cargo creusot', 1, 1, 'both', 'd', 0) + frag(1, row('cargo creusot --only=coma', 1, 0, 'fast: typechecks contracts', 'b', 1)) + frag(2, row('cargo creusot --only=prove', 0, 1, 'careful: Coma may be stale', 'r', 2));
    } });

  add({ s: 5, ti: 'Just one function', b: '6',
    tech: 'Top: a grid of eight Coma cards (add_one, sum_up_to, head, …) under verif/. Step 1: $ cargo creusot add_one: only the add_one card lights gold. Step 2: three accepted forms listed: a name (add_one) · a pattern (project_name::*) · a path (verif/…/add_one.coma); dim note "several at once works too".',
    mo: ['Many functions, many files.', 'Pick one by name.', 'Names, patterns or paths.'],
    vo: "In a real crate there are many functions, and so many Coma files. Proving all of them every time gets slow. {s1} You can name what you want: cargo creusot add one runs the proof search just for that function. {s2} The argument can be a plain name, a pattern with a star, like everything in a module, or the full path to a Coma file under verif. You can give several at once.",
    why: 'How to keep the edit–prove loop fast.',
    svg: () => {
      const N = ['add_one', 'sum_up_to', 'head', 'gnome_sort', 'push', 'pop_front', 'len', 'swap'];
      return hd('Just one function') + N.map((n, i) => box(40 + (i % 4) * 230, 90 + Math.floor(i / 4) * 70, 210, 54, 's', { fo: 0.05, l: n + '.coma', ls: 15, lm: 1 })).join('') +
        frag(1, R_(40, 90, 210, 54, 'a', 0.25, { rx: 10, sw: 2.6 }) + term(40, 250, 520, ['$ cargo creusot add_one'])) +
        frag(2, t(600, 270, 'a name', { s: 15, c: 'd', w: 700 }) + t(600, 294, 'add_one', { s: 18, m: 1 }) + t(600, 330, 'a pattern', { s: 15, c: 'd', w: 700 }) + t(600, 354, 'project_name::*', { s: 18, m: 1 }) +
          t(600, 390, 'a path', { s: 15, c: 'd', w: 700 }) + t(600, 414, 'verif/…/add_one.coma', { s: 18, m: 1 }) + cap(600, 460, 'several at once works too'));
    } });

  /* ============ S6 · When a proof fails ============ */
  add({ s: 6, ti: 'Break it on purpose', b: '7',
    tech: 'Left: the template with the ensures line changed to result@ == a@ + 2 (the 2 in rose). Step 1: terminal $ cargo creusot ends with a rose ✗ "1 goal unproved" (sketch). Step 2: the two tickets: [integer overflow] (green ✓) and [add_one ensures] with a blue "?".',
    mo: ['A wrong promise.', 'The run fails.', 'One goal is stuck.'],
    vo: "Let's break it, to see what failure looks like. Change the ensures to say the result is a plus two. The code still adds one, so the promise is now false. {s1} Run cargo creusot, and this time it fails. {s2} Not everything failed, though. Each goal is proved or not on its own, so you can see exactly which one is stuck.",
    why: 'A failing proof, made on purpose, so the IDE has something to show.',
    svg: () => {
      const B = TPL.slice(); B[3] = '#[ensures(result@ == a@ + 2)]';
      return hd('Break it on purpose') + rcode(40, 80, 460, B, { s: 17 }) + markIn(40, 80, 17, 3, B[3], '2', 'r') +
        frag(1, term(40, 320, 460, ['$ cargo creusot', '{r|✗ 1 goal unproved}'], { title: 'terminal · sketch' })) +
        frag(2, ticket(560, 120, '[integer overflow]', 'a + 1 fits in an i64', 'a') + check(900, 160, 'g', 30) +
          ticket(560, 240, '[add_one ensures]', 'result@ == a@ + 2', 'b') + t(900, 290, '?', { a: 'middle', s: 34, c: 'b', w: 800 }));
    } });

  add({ s: 6, ti: 'Pause: which goal still proves?', b: '7',
    tech: 'Gold question card: "With ensures(result@ == a@ + 2), which goal still proves?" Two tickets as options below, unmarked. Ring top right. Step 1: [integer overflow] gets a green ✓ and the note "body and precondition unchanged: a + 1 still fits"; [add_one ensures] stays "?".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "So, which of the two goals still goes through? <gap 4> {s1} The overflow goal. The body still computes a plus one, and the precondition still says a is below the maximum, so the addition still fits. Only the promise about the result is wrong, so only the ensures goal fails.",
    why: 'Shows that goals are independent, and that a failure points at a specific claim.',
    svg: () => hd('Your turn') + pz() + box(100, 110, 800, 110, 'a', { fo: 0.07 }) + rl(130, 156, '#[ensures(result@ == a@ + 2)]', { s: 24 }) + t(130, 200, 'Which goal still proves?', { s: 24, w: 700 }) +
      ticket(100, 260, '[integer overflow]', 'a + 1 fits in an i64', 'a', { w: 380 }) + ticket(520, 260, '[add_one ensures]', 'result@ == a@ + 2', 'b', { w: 380 }) +
      frag(1, check(450, 300, 'g', 34) + t(870, 304, '?', { a: 'middle', s: 32, c: 'b', w: 800 }) +
        box(100, 370, 800, 100, 'g', { fo: 0.08 }) + t(130, 410, '[integer overflow] still proves', { s: 22, w: 700 }) + t(130, 446, 'body and precondition unchanged: a + 1 still fits', { s: 18, c: 'g', w: 600 })) });

  add({ s: 6, ti: 'Looking inside with -i', b: '7',
    tech: 'Top: terminal $ cargo creusot add_one -i. Step 1: a three-pane window sketch titled "Why3 IDE": left pane a goal tree (add_one › [integer overflow] ✓, [add_one ensures] ?); top-right pane "Task" with hypothesis a@ < i64::MAX@ and the goal line ⊢ a@ + 1 = a@ + 2 (rose); bottom-right pane "messages". Step 2: caption "-i opens only when a proof fails".',
    mo: ['Ask for the IDE.', 'Goals, the task, messages.', 'Only on failure.'],
    vo: "To see why, add dash i. {s1} When a proof fails, this opens the Why3 IDE on that function. On the left is the tree of goals: proved ones get a green tick, unproved ones a question mark. Click the stuck goal, and the top right shows its task: what may be assumed, like the precondition, and what has to be shown. Here that's a plus one equals a plus two, which is plainly false. The bottom right shows messages from the provers. {s2} If everything proves, dash i doesn't open anything. It's only there for failures.",
    why: 'The main tool for understanding a failed proof.',
    svg: () => hd('Looking inside with -i') + term(40, 70, 560, ['$ cargo creusot add_one -i']) +
      frag(1, R_(40, 160, 920, 340, 's', 0.04, { rx: 10, sw: 1.6 }) + t(56, 184, 'Why3 IDE', { s: 13, c: 'd', w: 700 }) + line(330, 196, 330, 490, 's', { sw: 1.4 }) + line(330, 400, 950, 400, 's', { sw: 1.4 }) +
        t(56, 226, 'add_one', { s: 16, m: 1 }) + check(76, 264, 'g', 20) + t(96, 262, '[integer overflow]', { s: 14, m: 1 }) + t(76, 298, '?', { a: 'middle', s: 20, c: 'b', w: 800 }) + t(96, 296, '[add_one ensures]', { s: 14, m: 1, c: 'b', w: 700 }) + R_(50, 278, 270, 28, 'b', 0.12, { rx: 4, sw: 1.2 }) +
        t(346, 226, 'Task', { s: 14, c: 'd', w: 700 }) + t(346, 266, 'a@ < i64::MAX@', { s: 18, m: 1, c: 'a' }) + t(346, 300, 'a@ + 1 = a@ + 2', { s: 18, m: 1, c: 'r', w: 700 }) + t(346, 336, 'assume above the line, show below it', { s: 14, c: 'd' }) + line(346, 280, 600, 280, 'd', { sw: 1.2 }) +
        t(346, 426, 'messages', { s: 14, c: 'd', w: 700 }) + t(346, 456, 'provers: unknown / timeout', { s: 14, m: 1, c: 'd' })) +
      frag(2, t(640, 110, '-i opens only on failure', { s: 19, c: 'b', w: 700 })) });

  add({ s: 6, ti: '--ide-always and --replay', b: '7',
    tech: 'Two cards. Left (blue): $ cargo creusot add_one --ide-always: "open the IDE even if it proves; exactly one file". Step 1: right (slate): $ … --ide-always --replay: "re-check the saved proofs; no new search, proof.json unchanged"; a green line "for a proof you are still fixing".',
    mo: ['Open it anyway.', 'Skip the search.'],
    vo: "Two more options. Dash dash ide always opens the IDE even when the proof succeeds, handy for looking around. It needs to pick out exactly one Coma file, so name one function. {s1} And when you know a proof will fail and you're working on it, searching from scratch after every change is slow. Dash dash replay skips the search. It just re-checks the proofs saved in proof dot json, without looking for new ones, and without updating the file.",
    why: 'The two flags for working on a stubborn proof.',
    svg: () => hd('Two more options') +
      box(40, 100, 440, 300, 'b', { fo: 0.06 }) + t(60, 140, '--ide-always', { s: 22, m: 1, c: 'b', w: 700 }) + term(56, 166, 408, ['$ cargo creusot add_one --ide-always'], { s: 14 }) +
      t(60, 270, 'opens the IDE even if it proves', { s: 17 }) + t(60, 300, 'must match exactly one Coma file', { s: 17, c: 'd' }) +
      frag(1, box(520, 100, 440, 300, 's', { fo: 0.06 }) + t(540, 140, '--replay', { s: 22, m: 1, c: 's', w: 700 }) + term(536, 166, 408, ['$ cargo creusot add_one --replay'], { s: 14 }) +
        t(540, 270, 're-checks the proofs in proof.json', { s: 17 }) + t(540, 300, 'no new search, file left unchanged', { s: 17, c: 'd' }) + t(540, 360, 'for a proof you are still fixing', { s: 16, c: 'g', w: 600 })) });

  /* ============ S7 · Existing projects ============ */
  add({ s: 7, ti: 'An existing project', b: '8',
    tech: 'Left: an existing tree my-crate/ · Cargo.toml · src/ · lib.rs · parser.rs. Step 1: $ cargo creusot init (terminal above); Cargo.toml gets a green diff line "+ creusot-std = …"; why3find.json and .gitignore appear (green "+"); src/ gets a dim "untouched". Step 2: a gold note: "add use creusot_std::prelude::*; where you write contracts". Step 3: a dim card at the bottom: "older projects with why3session.xml: cargo creusot why3 ide FILE: does not recompile; prefer -i".',
    mo: ['A crate you already have.', 'init adds what Creusot needs.', 'Then import the prelude.', 'The older workflow.'],
    vo: "You don't have to start from scratch. In a crate you already have, run cargo creusot init. {s1} It adds creusot std to your dependencies, and creates why3find dot json and a git ignore file if they're missing. Your source files are left alone. {s2} So the one thing to add yourself is the prelude import, at the top of any file where you write contracts. {s3} You may also meet an older workflow, in projects that keep why3 session files: cargo creusot why3 ide, with a file. That just opens the IDE on whatever Coma is there, without recompiling, so with current Creusot, dash i is the better choice.",
    why: 'Adding Creusot to real code, and recognising the legacy command.',
    svg: () => hd('An existing project') + term(40, 74, 420, ['$ cargo creusot init']) +
      tree(60, 180, [['my-crate/', 0], ['Cargo.toml', 1], ['src/', 1], ['lib.rs', 2], ['parser.rs', 2]], { lh: 36 }) +
      frag(1, t(250, 216, '+ creusot-std = …', { s: 16, m: 1, c: 'g', w: 600 }) + t(82, 360, '+ why3find.json', { s: 17, m: 1, c: 'g', w: 600 }) + t(82, 392, '+ .gitignore', { s: 17, m: 1, c: 'g', w: 600 }) + t(250, 252, 'untouched', { s: 15, c: 'd' })) +
      frag(2, box(500, 170, 460, 110, 'a', { fo: 0.07 }) + t(520, 204, 'add where you write contracts:', { s: 16, c: 'a', w: 700 }) + rl(520, 246, 'use creusot_std::prelude::*;', { s: 18 })) +
      frag(3, box(40, 440, 920, 70, 's', { fo: 0.04 }) + t(60, 470, 'older projects (why3session.xml):  cargo creusot why3 ide FILE', { s: 16, m: 1, c: 'd' }) + t(60, 496, 'opens the IDE without recompiling; prefer cargo creusot -i', { s: 15, c: 'd' })) });

  /* ============ S8 · The editor ============ */
  add({ s: 8, ti: 'Contracts in the editor', b: '9',
    tech: 'A settings panel ".vscode/settings.json" (mono, size 14): rust-analyzer.check.overrideCommand: ["cargo","creusot","--only=coma","--","--message-format=json"] and rust-analyzer.cargo.extraEnv: RUSTUP_TOOLCHAIN "nightly-2026-10-26", RUSTFLAGS "--cfg creusot --cfg feature=\\"creusot\\"". Step 1: glosses beside each key: "on save, run Creusot\'s compiler" (blue) · "see contracts as Creusot does" (teal); the nightly date gets a dim tag "yours: cargo creusot version". Step 2: a mini editor: #[ensures(reslt@ == a@ + 1)] with a red squiggle under reslt and "cannot find value" (sketch). Step 3: dim footnotes: "rustup only, not under Nix" · "only in Creusot projects".',
    mo: ['Two settings.', 'What each one does.', 'Errors as you type.', 'Two caveats.'],
    vo: "Last, the editor. Rust analyzer can check your contracts as you work, with two settings. {s1} The first replaces the check that runs on save with Creusot's compiler, in only coma mode, so contracts get typechecked too. The second sets the environment so the editor sees the crate the way Creusot does: Creusot's nightly toolchain, and the creusot config flag. The nightly in the example will differ from yours: cargo creusot version tells you which one. {s2} With that in place, a typo in a contract is underlined as soon as you save. {s3} Two caveats: the toolchain setting assumes rustup, so it doesn't work under Nix, and you'll want this only in projects that use Creusot.",
    why: 'Faster feedback on contracts without running the provers.',
    svg: () => {
      const J = ['"rust-analyzer.check.overrideCommand": [', '  "cargo", "creusot", "--only=coma", "--", "--message-format=json"', '],', '"rust-analyzer.cargo.extraEnv": {', '  "RUSTUP_TOOLCHAIN": "nightly-2026-10-26",', '  "RUSTFLAGS": "--cfg creusot --cfg feature=\\"creusot\\""', '}'];
      return hd('Contracts in the editor') + codeL(40, 74, 640, J.map(l => '  ' + l), { s: 14, title: '.vscode/settings.json' }) +
        frag(1, t(700, 120, 'on save: Creusot\'s', { s: 16, c: 'b', w: 700 }) + t(700, 142, 'compiler, not cargo check', { s: 16, c: 'b', w: 700 }) + t(700, 214, 'see the crate the way', { s: 16, c: 'c', w: 700 }) + t(700, 236, 'Creusot does', { s: 16, c: 'c', w: 700 }) +
          t(700, 268, 'nightly: yours from', { s: 14, c: 'd' }) + t(700, 288, 'cargo creusot version', { s: 14, c: 'd', m: 1 })) +
        frag(2, R_(40, 320, 640, 90, 's', 0.04, { rx: 10, sw: 1.6 }) + rl(60, 360, '#[ensures(reslt@ == a@ + 1)]', { s: 18 }) + PA('M160 368 q 5 5 10 0 t 10 0 t 10 0 t 10 0 t 10 0 t 10 0', 'r', { sw: 2 }) + t(60, 396, 'error: cannot find value `reslt` (sketch)', { s: 14, c: 'r', m: 1 })) +
        frag(3, cap(40, 460, 'rustup only: not under Nix  ·  turn it on only in Creusot projects', { s: 16 }));
    } });

  /* ============ S9 · Outro ============ */
  add({ s: 9, ti: 'The loop', b: '10',
    tech: 'A loop of four stations around a circle: write a contract (gold) → cargo creusot (blue) → ✓ (green) or ✗ (rose) → -i (blue): look at the goal → fix the code or the contract → back to the start. Stations land one by one.',
    mo: ['Write a contract.', 'Run cargo creusot.', 'A tick, or a goal to inspect.', 'Fix, and go round again.'],
    vo: "So that's the whole loop. Write a contract above a function. {s1} Run cargo creusot. {s2} If you get a tick, you're done. If not, add dash i, and look at the goal that's stuck. {s3} Then fix whichever is wrong, the code or the contract, and go round again.",
    why: 'The working loop in one picture.',
    svg: () => {
      const cx = 500, cy = 300, r = 170, S = [['write a contract', 'a', -90], ['cargo creusot', 'b', 0], ['✓, or ✗ then -i', 'g', 90], ['fix code or contract', 'r', 180]];
      const at = a => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
      const st = ([l, c, a]) => { const [x, y] = at(a); return R_(x - 120, y - 30, 240, 60, '#16181d', 1, { sw: 0, rx: 8 }) + box(x - 120, y - 30, 240, 60, c, { fo: 0.1, l, ls: 18 }); };
      return hd('The loop') + C_(cx, cy, r, 'k', 0, { sw: 2, dash: 1 }) + st(S[0]) + S.slice(1).map((s, i) => frag(i + 1, st(s))).join('');
    } });

  add({ s: 9, ti: 'What a tick means', b: '10',
    tech: 'The template again, small, with a big green ✓ beside it. Step 1: the sentence "for every a below i64::MAX, add_one(a) = a + 1" in green, and under it "every input, not a sample". Step 2: title card "Plus One, Proved".',
    mo: ['A green tick.', 'What it means.', 'Plus one, proved.'],
    vo: "And when you do get the tick, remember what it means. {s1} Not that add one worked on the inputs you tried, but that for every a the precondition allows, it returns a plus one. Every input, not a sample. {s2} Plus one, proved.",
    why: 'Closes on the guarantee, in one sentence.',
    svg: () => rcode(40, 60, 460, TPL, { s: 17 }) + check(620, 210, 'g', 110) +
      frag(1, t(500, 370, 'for every a below i64::MAX, add_one(a) = a + 1', { a: 'middle', s: 24, c: 'g', w: 700 }) + t(500, 410, 'every input, not a sample', { a: 'middle', s: 19, c: 'd' })) +
      frag(2, t(500, 500, 'Plus One, Proved', { a: 'middle', s: 50, c: 'g', w: 800 })) });

  // numbering and timing: d defaults to an estimate from the narration (2.55 words a second, plus gaps, plus 2 s)
  let start = 0;
  F.forEach((f, i) => {
    f.no = i + 1;
    if (f.d == null) {
      const words = f.vo.replace(/\{s\d+\}|<gap [\d.]+>/g, ' ').split(/\s+/).filter(Boolean).length;
      const gaps = [...f.vo.matchAll(/<gap ([\d.]+)>/g)].reduce((a, m) => a + +m[1], 0);
      f.d = Math.round(words / 2.55 + gaps + 2);
    }
    f.start = start; start += f.d;
  });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: start };
})(typeof window !== 'undefined' ? window : globalThis);
