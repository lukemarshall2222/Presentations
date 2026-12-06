/* Storyboard data for "Before, After, Throughout": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md §§ 1–9)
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
    { id: 'S1', name: 'Ground rules', fam: 'pe' },
    { id: 'S2', name: 'Before and after', fam: 'se' },
    { id: 'S3', name: 'Throughout', fam: 'ac' },
    { id: 'S4', name: 'for loops', fam: 'ge' },
    { id: 'S5', name: 'Stable Rust', fam: 'er' },
    { id: 'S6', name: 'Variants', fam: 'tr' },
    { id: 'S7', name: 'proof_assert!', fam: 'em' },
    { id: 'S8', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const RU = '#f0845a'; // Rust
  const VC = '#f28fce'; // variants: what shrinks
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';

  // Rust, coloured token by token: keywords lilac, types teal, numbers gold, comments dim, lifetimes rust;
  // Creusot: requires gold (before), ensures green (after), result lilac, invariant blue (throughout), variant pink (shrinking),
  // proof_assert! teal (stepping stones), the view operator @ teal
  const RKW = new Set(['fn', 'pub', 'let', 'mut', 'if', 'else', 'return', 'struct', 'enum', 'match', 'impl', 'use', 'mod', 'true', 'false', 'while', 'loop', 'for', 'in', 'break', 'forall']);
  const CK = { requires: 'a', ensures: 'g', result: 'v', invariant: 'b', variant: VC, 'proof_assert!': 'c', check: 'b', logic: 'v', cfg: 'v', trusted: 'r' };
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
    return R_(x, y, w, rH(lines.length, s), o.bc || RU, 0.05, { rx: 10, sw: 1.6 }) + lines.map((l, i) => rl(x + 16, y + 16 + i * lh + lh * 0.7, l, { s, op: o.dim && o.dim.includes(i) ? 0.3 : null })).join('');
  };
  const rY = (py, s, k) => py + 16 + k * s * 1.45 + s * 1.45 / 2;
  const mark = (px, py, s, k, i0, i1, c, top = 16, fo = 0.22) => { const lh = s * 1.45; return R_(px + 16 + i0 * s * MW - 3, py + top + k * lh + 1, (i1 - i0) * s * MW + 6, lh - 2, c, fo, { rx: 4, sw: 1.6 }); };
  const markIn = (px, py, s, k, srcLine, part, c, top = 16) => { const i0 = srcLine.indexOf(part); return mark(px, py, s, k, i0, i0 + [...part].length, c, top); };
  const markLine = (px, py, s, k, srcLine, c) => { const i0 = srcLine.length - srcLine.trimStart().length; return mark(px, py, s, k, i0, srcLine.length, c); };
  // a terminal: lines in mono; a leading "$ " is dimmed; t()'s {c|…} colour markup works inside lines
  const term = (x, y, w, lines, o = {}) => {
    const s = o.s || 17, lh = s * 1.55, h = o.h || 40 + lines.length * lh;
    return R_(x, y, w, h, 's', 0.04, { rx: 10, sw: 1.6 }) + R_(x, y, w, 26, 's', 0.1, { rx: 10, sw: 0 }) + [0, 1, 2].map(i => C_(x + 16 + i * 14, y + 13, 4.5, 'd', 0.6, { sw: 0 })).join('') +
      t(x + 64, y + 18, o.title || 'terminal', { s: 12, c: 'd', m: 1 }) +
      lines.map((l, i) => t(x + 16, y + 36 + i * lh + s * 0.75, l.startsWith('$ ') ? '{d|$ }' + l.slice(2) : l, { s, m: 1, c: 'i', w: 500 })).join('');
  };
  // a goal ticket: a label like [integer overflow] and what it checks
  const ticket = (x, y, lab, sub, c = 'a', o = {}) => box(x, y, o.w || 300, 64, c, { fo: 0.08, rx: 6, dash: o.dash }) + t(x + 14, y + 27, lab, { s: 16, m: 1, c, w: 700 }) + t(x + 14, y + 51, sub, { s: 14, m: 1, c: 'i' });
  // a note card: a title line and dim lines under it
  const note = (x, y, w, title, lines, c = 's', o = {}) => box(x, y, w, o.h || 46 + lines.length * 24, c, { fo: o.fo != null ? o.fo : 0.07 }) + t(x + 18, y + 30, title, { s: o.ts || 18, c: o.tc || (c === 's' ? 'i' : c), w: 700, m: o.m }) +
    lines.map((l, i) => t(x + 18, y + 58 + i * 24, l, { s: 15, c: 'i', m: o.lm })).join('');

  const LOOP0 = ['#[ensures(result == n)]', 'fn loop_add(n: u64) -> u64 {', '    let mut total = 0;', '    while total < n {', '        total += 1;', '    }', '    total', '}'];
  const LOOP1 = ['#[ensures(result == n)]', 'fn loop_add(n: u64) -> u64 {', '    let mut total = 0;', '    #[invariant(total <= n)]', '    while total < n {', '        total += 1;', '    }', '    total', '}'];
  const HEAD0 = ['fn head(v: &[i32]) -> i32 {', '    v[0]', '}'];
  const HEAD1 = ['#[requires(v@.len() >= 1)]', 'fn head(v: &[i32]) -> i32 {', '    v[0]', '}'];
  const HEAD2 = ['#[requires(v@.len() >= 1)]', '#[ensures(v@[0] == result)]', 'fn head(v: &[i32]) -> i32 {', '    v[0]', '}'];

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Obviously it returns n', b: '1',
    tech: 'Left: loop_add with no invariant (Rust panel). Right: a dim thought card "returns n? obviously.". Step 1: a blue card "a prover never runs the loop / it reasons from what is written down". Step 2: four pills fade in under it: before · after · throughout · shrinking.',
    mo: ['A loop that obviously returns n.', 'The prover never runs it.', 'Four kinds of fact to write down.'],
    vo: "Here's a small Rust function. It starts a total at zero, adds one until the total reaches n, and returns it. Obviously, it returns n. {s1} But a prover never runs this loop. It reasons from the code and from what you've written down, and nothing here says how total relates to n while the loop is running. {s2} So you write those facts down: what holds before a function, what holds after it, what holds all the way through a loop, and what shrinks each time round.",
    why: 'Starts from the gap that contracts and invariants fill, on the loop the video will prove.',
    svg: () => rcode(40, 90, 440, LOOP0, { s: 18 }) +
      box(540, 90, 420, 70, 'd', { fo: 0.05, dash: 1 }) + t(750, 133, 'returns n?  obviously.', { a: 'middle', s: 20, c: 'd', w: 600 }) +
      frag(1, note(540, 190, 420, 'a prover never runs the loop', ['it reasons from the code', 'and from what is written down'], 'b')) +
      frag(2, [['before', 'a'], ['after', 'g'], ['throughout', 'b'], ['shrinking', VC]].map(([l, c], i) => pill(540 + i * 106, 330, l, c, { s: 14, w: 98 })).join('')) });

  add({ s: 0, ti: 'Title: Before, After, Throughout', b: '1',
    tech: 'Title "Before, After, Throughout" large; subtitle "Contracts, loop invariants and variants in Creusot". Step 1: five numbered stops: requires (gold) · ensures (green) · invariant (blue) · variant (pink) · proof_assert! (teal), joined by arrows.',
    mo: ['Before, After, Throughout.', 'Five pieces.'],
    vo: "Before, after, throughout. {s1} Five pieces: requires, for what holds before. Ensures, for what holds after. Invariant, for what holds throughout a loop. Variant, for what shrinks. And proof assert, for stepping stones in between. But first, one ground rule that applies to all of them.",
    why: 'A road map: one colour per piece, kept for the rest of the video.',
    svg: () => {
      const stops = [['requires', 'a'], ['ensures', 'g'], ['invariant', 'b'], ['variant', VC], ['proof_assert!', 'c']];
      return t(500, 160, 'Before, After, Throughout', { a: 'middle', s: 56, w: 800 }) + t(500, 206, 'Contracts, loop invariants and variants in Creusot', { a: 'middle', s: 22, c: 'd' }) +
        frag(1, stops.map(([s, c], i) => C_(120 + i * 190, 320, 26, c, 0.18, { sw: 2.2 }) + t(120 + i * 190, 329, String(i + 1), { a: 'middle', s: 22, c, w: 800 }) +
          t(120 + i * 190, 384, s, { a: 'middle', s: 18, m: 1, c, w: 600 }) + (i ? arr(120 + (i - 1) * 190 + 32, 320, 120 + i * 190 - 32, 320, 'd', { sw: 2 }) : '')).join(''));
    } });

  /* ============ S1 · Ground rules ============ */
  add({ s: 1, ti: 'Two builds', b: '2',
    tech: 'A Rust panel with a contract, a proof_assert! and a #[logic] function. Step 1: header "cargo build": requires/ensures lines dim with a rose strike, proof_assert! becomes {} (rose label), the logic function greys out with "gone". Step 2: header "cargo creusot": everything lit, each annotation tagged "to prove".',
    mo: ['Annotations in ordinary Rust.', 'An ordinary build erases them.', 'cargo creusot proves them.'],
    vo: "Every one of these is written as a Rust attribute or macro, and what happens to it depends on who compiles your code. {s1} In an ordinary cargo build, they erase themselves. Requires and ensures vanish. A proof assert becomes an empty block. A logic function disappears completely. Your program runs exactly as if they had never been written. {s2} Only cargo creusot keeps them, and turns each one into something to prove.",
    why: 'Specs cost nothing at run time, and a normal build ignores them.',
    svg: () => {
      const L = ['#[logic]', 'fn double(x: Int) -> Int { x + x }', '', '#[requires(x < 100u32)]', '#[ensures(result@ == double(x@))]', 'fn twice(x: u32) -> u32 {', '    let y = x * 2;', '    proof_assert!(y@ == x@ + x@);', '    y', '}'];
      const X = 40, Y = 74, s = 17;
      return rcode(X, Y, 520, L, { s }) +
        frag(1, t(600, 100, '$ cargo build', { s: 19, m: 1, c: 'i', w: 700 }) +
          [0, 1, 3, 4].map(k => R_(X + 6, rY(Y, s, k) - 10, 500, 20, '#16181d', 0.75, { sw: 0, rx: 3 })).join('') + R_(X + 6, rY(Y, s, 7) - 10, 500, 20, '#16181d', 0.75, { sw: 0, rx: 3 }) +
          t(600, 140, 'requires, ensures: gone', { s: 16, c: 'r' }) + t(600, 166, 'proof_assert!(…)  ⇒  {}', { s: 16, c: 'r', m: 1 }) + t(600, 192, '#[logic] fn: gone', { s: 16, c: 'r', m: 1 }) + t(600, 226, 'runs as if never written', { s: 16, c: 'd' })) +
        frag(2, t(600, 300, '$ cargo creusot', { s: 19, m: 1, c: 'i', w: 700 }) + box(600, 320, 360, 92, 'g', { fo: 0.08 }) + t(620, 354, 'every annotation is kept', { s: 18, c: 'g', w: 700 }) + t(620, 384, 'and becomes something to prove', { s: 16, c: 'i' }));
    } });

  add({ s: 1, ti: 'cfg(creusot) and the prelude', b: '2',
    tech: 'Top: #[cfg(creusot)] on a helper item, caption "compiled only by cargo creusot". Step 1: below, the prelude line in a gold box, and a rose error card: "The `creusot_std` crate is not loaded. You will not be able to verify any code using Creusot until you do so." with the note "Don\'t forget to actually use creusot_std".',
    mo: ['Code only for verification.', 'The import you need.'],
    vo: "If you need code that exists only for verification, mark it with cfg creusot. cargo creusot sets that flag, so the item is compiled there, and an ordinary build skips it. {s1} One more rule: your crate has to actually use creusot std, usually with this prelude import. Forget it, and cargo creusot stops with an error: the creusot std crate is not loaded. The note underneath tells you to add exactly this line.",
    why: 'The two setup rules every verified crate follows.',
    svg: () => rcode(40, 80, 480, ['#[cfg(creusot)]', 'fn only_for_proofs() { /* … */ }'], { s: 18 }) + cap(560, 112, 'compiled by cargo creusot,') + cap(560, 136, 'skipped by cargo build') +
      frag(1, box(40, 230, 480, 56, 'a', { fo: 0.1 }) + rl(60, 265, 'use creusot_std::prelude::*;', { s: 19 }) +
        box(40, 320, 920, 150, 'r', { fo: 0.06 }) + t(64, 356, 'error', { s: 16, c: 'r', w: 800, m: 1 }) +
        t(64, 388, 'The `creusot_std` crate is not loaded. You will not be able', { s: 16, m: 1 }) + t(64, 412, 'to verify any code using Creusot until you do so.', { s: 16, m: 1 }) +
        t(64, 446, "note: Don't forget to actually use creusot_std", { s: 15, m: 1, c: 'd' })) });

  /* ============ S2 · Before and after ============ */
  add({ s: 2, ti: 'A function that can panic', b: '3',
    tech: 'Left: head without a contract. Step 1: a gold ticket "[index in bounds]  0 < v@.len()" with a blue "?" and caption "an empty slice would panic". Step 2: the requires line slides in above the function (gold), the ticket gets a green ✓, caption "assumed inside head".',
    mo: ['head, with no contract.', 'Indexing has a goal.', 'A precondition makes it provable.'],
    vo: "Now the contract. Here's head, which returns the first element of a slice. {s1} Indexing has a contract of its own: the index must be in bounds. So Creusot has to show that zero is less than the slice's length, and nothing here says so. Given an empty slice, this would panic. {s2} The fix is a precondition. Requires, v at dot len, at least one. Inside head, that can now be assumed, and the bounds check goes through.",
    why: 'Preconditions exist because the body needs something from the caller.',
    svg: () => {
      const s = 20;
      return hd('A function that can panic') + fragOut(2, rcode(40, 150, 460, HEAD0, { s })) +
        frag(1, ticket(560, 150, '[index in bounds]', '0 < v@.len()', 'a', { w: 340 }) + fragOut(2, t(930, 192, '?', { a: 'middle', s: 34, c: 'b', w: 800 }) + cap(560, 246, 'an empty slice would panic'))) +
        frag(2, rcode(40, 120, 460, HEAD1, { s }) + markLine(40, 120, s, 0, HEAD1[0], 'a') + check(930, 196, 'g', 32) + cap(560, 246, 'the precondition is assumed inside head', { c: 'g' }));
    } });

  add({ s: 2, ti: 'The view, again', b: '3',
    tech: 'Left: a box "v : &[i32]" (rust orange). An @ arrow to the right: a row of cells "v@ : Seq<i32>". Under the Rust box: dim "len() is program code". Step 1: under the sequence, "v@.len()  ·  v@[0]" in teal with "logic: usable in a contract".',
    mo: ['A slice and its view.', 'len and indexing in logic.'],
    vo: "The at sign is the view operator. It turns the slice, a Rust reference, into a mathematical sequence of i32s. Contracts are written in a logic, and in that logic you can't call the slice's own len method, which is ordinary program code. {s1} On the sequence, length and indexing are logical operations, so a contract can use them freely.",
    why: 'Recalls @ as the bridge from Rust values to logic.',
    svg: () => hd('The view, again') + box(40, 160, 240, 120, RU, { fo: 0.06 }) + t(160, 228, 'v : &[i32]', { a: 'middle', s: 22, m: 1 }) + cap(40, 310, 'len() here is program code') +
      arr(300, 220, 420, 220, 'c', { sw: 3 }) + t(360, 204, '@', { a: 'middle', s: 26, c: 'c', w: 800, m: 1 }) +
      [7, -2, 41, 0, 5].map((v, i) => box(440 + i * 70, 190, 62, 60, 'c', { fo: 0.08, l: String(v), ls: 20, lm: 1, rx: 4 })).join('') + t(440, 282, 'v@ : Seq<i32>', { s: 20, m: 1, c: 'c' }) +
      frag(1, t(440, 350, 'v@.len()   ·   v@[0]', { s: 22, m: 1, c: 'c', w: 700 }) + cap(440, 384, 'logical operations: usable in a contract')) });

  add({ s: 2, ti: 'After: ensures', b: '3',
    tech: 'head with requires and ensures(v@[0] == result) (ensures line marked green). Step 1: "result" ringed in lilac, caption "result: the value head returns".',
    mo: ['The postcondition.', 'result names the return value.'],
    vo: "A postcondition says what holds when the function returns. Here: ensures, v at index zero equals result. {s1} Result is the name for the value being returned. Both sides are ordinary i32s, so the comparison needs no view of its own.",
    why: 'The after half of the contract.',
    svg: () => {
      const s = 20;
      return hd('After: ensures') + rcode(40, 110, 520, HEAD2, { s }) + markLine(40, 110, s, 1, HEAD2[1], 'g') +
        cap(600, 130, 'before: the caller promises', { c: 'a' }) + cap(600, 160, 'after: the function promises', { c: 'g' }) +
        frag(1, markIn(40, 110, s, 1, HEAD2[1], 'result', 'v') + t(40, 330, 'result: the value head returns', { s: 19, c: 'v', w: 600 }));
    } });

  add({ s: 2, ti: 'Only the contract crosses', b: '3',
    tech: 'Left: a caller panel "let x = head(&w);". Right: head drawn as a closed box showing only its two contract lines; the body hidden behind a slate shutter labelled "body: not looked at". Step 1: gold arrow from the call into the box: "must prove: w@.len() >= 1". Step 2: green arrow back: "may assume: x == w@[0]".',
    mo: ['A caller, and head as a sealed box.', 'At the call: prove the precondition.', 'After: assume the postcondition.'],
    vo: "Together, the precondition and the postcondition are the function's contract, its logical signature. And here's the important part: when Creusot checks a caller, it doesn't look inside head at all. {s1} At the call, the caller has to prove the precondition: that w has at least one element. {s2} After the call, it gets to assume the postcondition: x is w's first element. Change head's body however you like, and as long as it still meets its contract, every caller's proof still holds.",
    why: 'Contracts make proofs modular: callers see only the contract.',
    svg: () => hd('Only the contract crosses') +
      rcode(40, 110, 380, ['// a caller', 'let x = head(&w);', '…'], { s: 18 }) +
      box(560, 100, 400, 220, 's', { fo: 0.04 }) + rl(580, 136, '#[requires(v@.len() >= 1)]', { s: 17 }) + rl(580, 166, '#[ensures(v@[0] == result)]', { s: 17 }) + rl(580, 196, 'fn head(v: &[i32]) -> i32', { s: 17 }) +
      R_(580, 216, 360, 84, 's', 0.22, { rx: 6, sw: 0 }) + t(760, 264, 'body: not looked at', { a: 'middle', s: 16, c: 'd', w: 600 }) +
      frag(1, arr(330, 170, 552, 140, 'a', { sw: 2.6 }) + t(40, 380, 'must prove:', { s: 17, c: 'a', w: 700 }) + t(170, 380, 'w@.len() >= 1', { s: 18, m: 1 })) +
      frag(2, arr(552, 176, 330, 200, 'g', { sw: 2.6 }) + t(40, 420, 'may assume:', { s: 17, c: 'g', w: 700 }) + t(170, 420, 'x == w@[0]', { s: 18, m: 1 }) + cap(40, 470, 'change the body: callers\' proofs still hold')) });

  add({ s: 2, ti: 'Pause: delete the requires', b: '3',
    tech: 'Gold question card: head without its requires (struck through in rose), question "Which check fails, and where?". Ring top right. Step 1: green answer card: "the bounds check on v[0], inside head" and the dim note "callers now have nothing to prove". ' + PAUSE,
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Quick question. Delete the requires line from head. Which check fails, and where? <gap 4> {s1} The bounds check on v at zero, inside head itself. Nothing says the slice has an element any more. The callers are fine: with no precondition, they have nothing to prove. The failure shows up exactly where the risk is.",
    why: 'Shows where a missing precondition is caught.',
    svg: () => hd('Your turn') + pz() + box(100, 100, 800, 200, 'a', { fo: 0.07 }) +
      rl(130, 144, '#[requires(v@.len() >= 1)]', { s: 22 }) + line(126, 138, 486, 138, 'r', { sw: 3 }) + rl(130, 178, 'fn head(v: &[i32]) -> i32 { v[0] }', { s: 22 }) +
      t(130, 250, 'Which check fails, and where?', { s: 26, w: 700 }) +
      frag(1, box(100, 330, 800, 120, 'g', { fo: 0.08 }) + t(130, 374, 'the bounds check on v[0], inside head', { s: 23, w: 700 }) + t(130, 414, 'callers now have nothing to prove', { s: 18, c: 'g' })) });

  add({ s: 2, ti: 'Naming the result', b: '3',
    tech: 'Top: #[ensures(|resultat| v@[0] == resultat)] with the binder |resultat| marked lilac. Step 1: below, apair with #[ensures(|(fst, snd)| fst <= snd)], the pattern marked, and a pair (0, 1) split into fst and snd.',
    mo: ['A name of your own.', 'A pattern as the binder.'],
    vo: "Result is only the default name. You can bind your own, with closure notation: a bar, a name, another bar, then the condition. {s1} The binder can even be a pattern. Apair returns a pair, and its postcondition takes it apart into fst and snd, and says the first is at most the second.",
    why: 'The two other ways to name a return value.',
    svg: () => {
      const A = '#[ensures(|resultat| v@[0] == resultat)]', B = ['#[ensures(|(fst, snd)| fst <= snd)]', 'pub fn apair() -> (i32, i32) {', '    (0, 1)', '}'];
      return hd('Naming the result') + rcode(40, 90, 620, [A], { s: 20 }) + markIn(40, 90, 20, 0, A, '|resultat|', 'v') +
        frag(1, rcode(40, 200, 620, B, { s: 20 }) + markIn(40, 200, 20, 0, B[0], '|(fst, snd)|', 'v') +
          box(720, 230, 90, 60, 'v', { fo: 0.08, l: 'fst = 0', ls: 16, lm: 1, rx: 6 }) + box(830, 230, 100, 60, 'v', { fo: 0.08, l: 'snd = 1', ls: 16, lm: 1, rx: 6 }) + t(825, 330, 'fst <= snd  ✓', { a: 'middle', s: 18, m: 1, c: 'g' }));
    } });

  /* ============ S3 · Throughout ============ */
  add({ s: 3, ti: 'What survives a loop', b: '4',
    tech: 'Left: loop_add without an invariant. Right: "after the loop, Creusot knows:" with two green lines: "n is unchanged (the loop never writes it)" and "total >= n (the condition is false)". Step 1: rose card: "result == n?  ✗  needs total <= n".',
    mo: ['Two facts survive.', 'Not enough.'],
    vo: "Back to loop add. After a loop, Creusot knows surprisingly little. It knows that variables the loop never changes keep their values, so n is the same. And it knows the loop's condition is now false, so total is at least n. {s1} That isn't enough to show the result equals n. As far as the prover knows, total could have overshot. What's missing is that total never passes n.",
    why: 'What a loop leaves behind with no invariant.',
    svg: () => hd('What survives a loop') + rcode(40, 80, 440, LOOP0, { s: 18 }) +
      t(540, 110, 'after the loop, Creusot knows:', { s: 18, c: 'd', w: 600 }) +
      check(556, 156, 'g', 22) + t(580, 156, 'n is unchanged', { s: 19, m: 1 }) + cap(580, 180, 'the loop never writes it') +
      check(556, 226, 'g', 22) + t(580, 226, 'total >= n', { s: 19, m: 1 }) + cap(580, 250, 'the condition is now false') +
      frag(1, box(540, 290, 420, 100, 'r', { fo: 0.07 }) + t(560, 330, 'result == n ?', { s: 20, m: 1, w: 700 }) + cross(760, 332, 'r', 26) + t(560, 366, 'needs: total <= n', { s: 17, c: 'r', m: 1 })) });

  add({ s: 3, ti: 'Add an invariant', b: '4',
    tech: 'loop_add with #[invariant(total <= n)] (marked blue) above the while. Caption "true every time the condition is tested". Step 1: right: a stack "total >= n  (loop stopped)" + "total <= n  (invariant)" ⇒ "total == n  ✓" in green.',
    mo: ['The invariant.', 'Together they give total == n.'],
    vo: "So you say it, with an invariant attribute on the loop. Invariant: total is at most n. It's a fact that holds every time the loop is about to test its condition. {s1} Now, at the exit, Creusot has both halves: total is at least n because the loop stopped, and at most n because of the invariant. So total equals n, and the postcondition follows.",
    why: 'The invariant supplies exactly the missing fact.',
    svg: () => {
      const s = 18;
      return hd('Add an invariant') + rcode(40, 80, 440, LOOP1, { s }) + markLine(40, 80, s, 3, LOOP1[3], 'b') + cap(40, 360, 'true each time the condition is tested', { c: 'b' }) +
        frag(1, t(560, 140, 'total >= n', { s: 21, m: 1 }) + cap(760, 140, 'the loop stopped') + t(560, 186, 'total <= n', { s: 21, m: 1, c: 'b' }) + cap(760, 186, 'the invariant', { c: 'b' }) +
          line(560, 208, 900, 208, 'd', { sw: 1.4 }) + t(560, 246, '⇒ total == n', { s: 23, m: 1, c: 'g', w: 700 }) + check(820, 248, 'g', 30));
    } });

  add({ s: 3, ti: 'Three loop-free checks', b: '4',
    tech: 'Left (small, dim): the general shape requires(PRE) / ensures(POST(result)) / CODE_BEFORE_LOOP; #[invariant(INVARIANT)] while CONDITION { LOOP_BODY } CODE_AFTER_LOOP. Right, three cards land one per step: 1 establish (assume PRE; CODE_BEFORE_LOOP; assert INVARIANT), 2 preserve (assume INVARIANT && CONDITION; LOOP_BODY; assert INVARIANT), 3 use (assume INVARIANT && !CONDITION; CODE_AFTER_LOOP; assert POST(result)).',
    mo: ['A loop in general.', 'Check 1: establish.', 'Check 2: preserve.', 'Check 3: use.'],
    vo: "Here's why invariants work. They cut a loop into three pieces of straight-line code, each checked on its own. {s1} First, the code before the loop must establish the invariant, assuming the precondition. {s2} Second, one pass of the body must preserve it: assume the invariant and the condition, run the body once, and show the invariant again. {s3} Third, the code after the loop must establish the postcondition, assuming the invariant, and that the condition is false. None of the three ever has to think about how many times the loop runs.",
    why: 'The reason an invariant is enough: three loop-free proofs.',
    svg: () => {
      const L = ['#[requires(PRE)]', '#[ensures(POST(result))]', 'fn f(x: A) -> B {', '  BEFORE;', '  #[invariant(INV)]', '  while COND {', '    BODY;', '  }', '  AFTER', '}'];
      const card = (k, y, title, l, c) => box(470, y, 490, 112, c, { fo: 0.07 }) + t(490, y + 30, `${k}  ${title}`, { s: 18, c, w: 700 }) +
        l.map((s, i) => t(510, y + 58 + i * 22, s, { s: 15, m: 1 })).join('');
      return hd('Three loop-free checks') + rcode(40, 80, 380, L, { s: 17 }) +
        frag(1, card('1', 80, 'establish', ['assume PRE;  BEFORE;', 'assert INV'], 'a')) +
        frag(2, card('2', 210, 'preserve', ['assume INV && COND;  BODY;', 'assert INV'], 'b')) +
        frag(3, card('3', 340, 'use', ['assume INV && !COND;  AFTER;', 'assert POST(result)'], 'g'));
    } });

  add({ s: 3, ti: 'No invariant, and other invariants', b: '4',
    tech: 'Left: a Rust panel (from Creusot\'s tests): let x = 10; #[invariant(true)] loop { if b { break; } } x, with ensures(result == 10u32); caption "x survives: the loop never writes it". Step 1: right: "invariant" in three pills: loop invariant (blue, lit) · type invariant · resource invariant (dim).',
    mo: ['No invariant means true.', 'Other meanings of the word.'],
    vo: "Leave out the invariant, and it defaults to true, which tells the prover nothing. Facts about variables the loop never touches still survive, like x here, which stays ten. Anything about what the loop changes is lost. {s1} One word of warning: invariant means other things too, like type invariants and resource invariants. Here it always means a loop invariant.",
    why: 'The default, and a naming warning.',
    svg: () => {
      const L = ['#[ensures(result == 10u32)]', 'pub fn unused_in_loop(b: bool) -> u32 {', '    let x = 10;', '    #[invariant(true)]', '    loop {', '        if b { break; }', '    }', '    x', '}'];
      return hd('No invariant at all') + rcode(40, 80, 500, L, { s: 17 }) + markIn(40, 80, 17, 3, L[3], 'true', 'd') + cap(40, 360, 'x survives: the loop never writes it', { c: 'g' }) +
        frag(1, t(600, 120, '"invariant" can mean', { s: 18, c: 'd', w: 600 }) + pill(600, 150, 'loop invariant', 'b', { s: 16, w: 200 }) + pill(600, 200, 'type invariant', 'd', { s: 16, w: 200 }) + pill(600, 250, 'resource invariant', 'd', { s: 16, w: 200 }) + cap(820, 172, 'here, always this one', { c: 'b' }));
    } });

  add({ s: 3, ti: 'Pause: why at most, not less than?', b: '4',
    tech: 'Gold question card: #[invariant(total <= n)] vs #[invariant(total < n)], question "Why <=, and not <?". Ring top right. Step 1: green answer card: "n = 0: 0 < 0 is false, so check 1 fails" and "last pass: total reaches n, so check 2 fails". ' + PAUSE,
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. Why is the invariant total at most n, and not total strictly less than n? <gap 4> {s1} Because the strict version isn't true. When n is zero, the loop never runs, and zero is not less than zero, so the first check fails. When n is bigger, the last pass makes total equal to n, so the second check fails. An invariant has to hold every time the condition is tested, including the last time, when the loop is about to stop.",
    why: 'Makes the viewer run the three checks on a wrong invariant.',
    svg: () => hd('Your turn') + pz() + box(100, 100, 800, 170, 'a', { fo: 0.07 }) +
      rl(130, 146, '#[invariant(total <= n)]', { s: 24 }) + t(560, 146, 'or', { s: 20, c: 'd' }) + rl(130, 190, '#[invariant(total < n)]', { s: 24 }) +
      t(130, 242, 'Why <=, and not < ?', { s: 26, w: 700 }) +
      frag(1, box(100, 300, 800, 150, 'g', { fo: 0.08 }) + t(130, 342, 'n = 0:  0 < 0 is false, so check 1 fails', { s: 21, w: 600 }) +
        t(130, 382, 'last pass:  total reaches n, so check 2 fails', { s: 21, w: 600 }) + t(130, 422, 'it must hold at every test, the last one too', { s: 18, c: 'g' })) });

  /* ============ S4 · for loops ============ */
  add({ s: 4, ti: 'for loops and produced', b: '5',
    tech: 'Top: "for i in 0..4" and a timeline of produced: [], [0], [0, 1], [0, 1, 2], [0, 1, 2, 3] as growing cell rows. Step 1: the lowering sketched: loop { match next(&mut iter) { None => break, Some(elem) => { produced = produced ++ [elem]; BODY } } }. Step 2: two green "free" invariants: "iter_old produces produced, arriving at iter" and "produced is well formed (its type invariant)".',
    mo: ['produced grows each pass.', 'The loop underneath.', 'Two invariants for free.'],
    vo: "For loops get a helper. Inside a for loop's invariant, you can use produced: the sequence of items the iterator has handed out so far. Before the first pass it's empty, and it grows by one item every time round. {s1} Underneath, Creusot rewrites the for loop as a plain loop that calls next, and appends each item to produced, a snapshot that exists only for the proof. {s2} It also adds two invariants of its own, ahead of yours. The iterator, as it was at the start, produces exactly that sequence and arrives at the current iterator. And produced is well formed. That's what makes produced dot len a count of finished passes.",
    why: 'What produced is, and the invariants a for loop gets without asking.',
    svg: () => {
      const rows = [[], [0], [0, 1], [0, 1, 2]];
      return hd('for loops and produced') + rl(40, 110, 'for i in 0..4 { … }', { s: 20 }) +
        rows.map((r, k) => t(40, 160 + k * 36, `pass ${k + 1}`, { s: 14, c: 'd' }) + (r.length ? r.map((v, i) => box(120 + i * 44, 140 + k * 36, 38, 28, 'c', { fo: 0.1, l: String(v), ls: 15, lm: 1, rx: 4 })).join('') : t(120, 160, '[ ]  empty', { s: 15, c: 'c', m: 1 }))).join('') +
        cap(40, 300, 'produced, at the start of each pass') +
        frag(1, rcode(440, 80, 520, ['loop {', '  match next(&mut iter) {', '    None => break,', '    Some(elem) => {', '      produced = produced ++ [elem];', '      BODY', '    }', '  }', '}'], { s: 15, bc: 's' }) + cap(440, 348, 'sketch of the rewrite')) +
        frag(2, box(40, 380, 920, 110, 'g', { fo: 0.07 }) + t(60, 410, 'added for free:', { s: 16, c: 'g', w: 700 }) +
          t(60, 440, 'iter_old produces produced, arriving at iter', { s: 17, m: 1 }) + t(60, 470, 'produced is well formed (its type invariant)', { s: 17, m: 1 }));
    } });

  add({ s: 4, ti: 'Counting, safely', b: '5',
    tech: 'count_zeros (sketch, labelled) with #[invariant(count@ <= produced.len())] marked blue; caption "the invariant count_degree uses in Creusot\'s knights-tour test". Step 1: ticket "[integer overflow]  count += 1" with green ✓ and "count@ <= produced so far < v@.len()". Step 2: ensures line lit green with ✓.',
    mo: ['The invariant.', 'No overflow.', 'The postcondition.'],
    vo: "Here's a typical use: counting the zeros in a slice. The invariant says count is at most the number of indices produced so far. It's the same invariant used by a knights tour example in Creusot's own tests. {s1} It's what rules out overflow. Count only grows when another index comes out, and there are never more of those than the slice's length, so count plus one always fits. {s2} And at the end, every index has been produced, so the postcondition follows: the count is at most the length of the slice.",
    why: 'produced in a real invariant, guarding against overflow.',
    svg: () => {
      const L = ['#[ensures(result@ <= v@.len())]', 'fn count_zeros(v: &[i32]) -> usize {', '    let mut count = 0;', '    #[invariant(count@ <= produced.len())]', '    for i in 0..v.len() {', '        if v[i] == 0 { count += 1; }', '    }', '    count', '}'];
      const s = 17;
      return hd('Counting, safely') + rcode(40, 80, 520, L, { s }) + markLine(40, 80, s, 3, L[3], 'b') + cap(40, 366, 'a sketch; the invariant is the one count_degree uses') + cap(40, 390, 'in Creusot\'s knights-tour test') +
        frag(1, markIn(40, 80, s, 5, L[5], 'count += 1', 'a') + ticket(600, 120, '[integer overflow]', 'count += 1', 'a', { w: 340 }) + check(910, 160, 'g', 30) +
          t(600, 214, 'count@ <= produced so far', { s: 16, m: 1 }) + t(600, 238, '         < v@.len()', { s: 16, m: 1 })) +
        frag(2, markLine(40, 80, s, 0, L[0], 'g') + check(600, 320, 'g', 30) + t(630, 320, 'every index was produced', { s: 17, c: 'g' }));
    } });

  /* ============ S5 · Stable Rust ============ */
  add({ s: 5, ti: 'Building with stable Rust', b: '6',
    tech: 'Top: rose error card "error[E0658]: attributes on expressions are experimental" pointing at a #[invariant] on a while. Step 1: middle: "in a normal build, requires and ensures remove #[invariant] and #[variant] from the loops in their function". Step 2: bottom: #[ensures(true)] in a green box: "promises nothing, but strips the loops".',
    mo: ['Stable Rust says no.', 'requires and ensures clean up.', 'ensures(true).'],
    vo: "One practical snag. Attributes on loops aren't allowed in stable Rust, so an ordinary cargo build would stop with: attributes on expressions are experimental. {s1} Creusot works around it. In a normal build, the requires and ensures attributes remove the invariant and variant attributes from the loops inside their function. {s2} So a function with a loop invariant needs at least one of them. If it has no real contract, ensures true does the job. It promises nothing, but it clears the loops.",
    why: 'Why every function with a loop invariant carries some contract.',
    svg: () => hd('Building with stable Rust') +
      box(40, 80, 920, 70, 'r', { fo: 0.06 }) + t(60, 122, 'error[E0658]: attributes on expressions are experimental', { s: 19, m: 1, c: 'r' }) +
      frag(1, t(40, 200, 'in a normal build, requires and ensures remove', { s: 20, w: 600 }) + rl(40, 238, '#[invariant(…)]', { s: 20 }) + t(230, 238, 'and', { s: 20 }) + rl(282, 238, '#[variant(…)]', { s: 20 }) + t(450, 238, 'from the loops in their function', { s: 20, w: 600 })) +
      frag(2, box(40, 300, 520, 70, 'g', { fo: 0.08 }) + rl(64, 344, '#[ensures(true)]', { s: 22 }) + cap(320, 344, 'promises nothing,') + t(40, 410, 'enough to clear the loops in a function with no real contract', { s: 17, c: 'g' })) });

  /* ============ S6 · Variants ============ */
  add({ s: 6, ti: 'If it returns', b: '7',
    tech: 'Left: nonsense(): #[ensures(result@ == 42)] fn nonsense() -> u64 { while true {} 1 }, caption "never returns, so any postcondition holds". Step 1: right: "termination is checked for" with three rows: logic functions (always: else you could prove false) · ghost code · #[check(terminates)] functions.',
    mo: ['Partial correctness.', 'Where termination is checked.'],
    vo: "So far, every proof has had a hidden if. By default, Creusot proves partial correctness: if the function returns, its postcondition holds. A function that loops forever, like this one, satisfies any postcondition, because it never returns at all. {s1} Termination is checked in three places. Logic functions, always, because one that recursed forever could be used to prove false. Ghost code, too. And ordinary functions you mark with check terminates. That's where variants come in.",
    why: 'Variants only make sense once termination is on the table.',
    svg: () => hd('If it returns') + rcode(40, 80, 440, ['#[ensures(result@ == 42)]', 'fn nonsense() -> u64 {', '    while true {}', '    1', '}'], { s: 18 }) +
      cap(40, 260, 'never returns, so any postcondition "holds"') + t(40, 300, 'partial: if it returns, the postcondition holds', { s: 17, c: 'd' }) +
      frag(1, t(560, 110, 'termination is checked for', { s: 18, c: 'd', w: 600 }) +
        note(560, 130, 400, 'logic functions', ['always: otherwise you could prove false'], VC, { h: 74 }) +
        note(560, 220, 400, 'ghost code', ['erasing it must not change the program'], VC, { h: 74 }) +
        box(560, 310, 400, 74, VC, { fo: 0.07 }) + rl(578, 354, '#[check(terminates)]', { s: 18 }) + cap(800, 354, 'opt in')) });

  add({ s: 6, ti: 'A recursive logic function', b: '7',
    tech: 'sum(seq: Seq<Int>) -> Int with #[logic(open)] and #[variant(seq.len())] (pink), body: if len == 0 { 0 } else { seq[len-1] + sum(seq.subsequence(0, len-1)) }. Step 1: right: a staircase of bars 4, 3, 2, 1, 0 labelled seq.len() at each call, reaching 0.',
    mo: ['The variant.', 'It shrinks to zero.'],
    vo: "A variant is an expression that strictly decreases each time the function calls itself, and can't decrease forever. Here's a logic function that sums a sequence of integers: the last element, plus the sum of everything before it. {s1} Its variant is the sequence's length. Each recursive call gets a sequence one shorter, so the length goes down every time, and since a length can't go below zero, the recursion has to end.",
    why: 'The simplest variant: a length.',
    svg: () => {
      const L = ['#[logic(open)]', '#[variant(seq.len())]', 'pub fn sum(seq: Seq<Int>) -> Int {', '  pearlite! {', '    if seq.len() == 0 { 0 }', '    else {', '      seq[seq.len() - 1]', '        + sum(seq.subsequence(0, seq.len() - 1))', '    }', '  }', '}'];
      const s = 15;
      return hd('A recursive logic function') + rcode(40, 74, 520, L, { s }) + markLine(40, 74, s, 1, L[1], VC) +
        frag(1, [4, 3, 2, 1, 0].map((v, i) => R_(620 + i * 64, 360 - v * 56, 44, v * 56 + 0.1, VC, 0.25, { rx: 3, sw: 1.6 }) + t(642 + i * 64, 388, String(v), { a: 'middle', s: 18, m: 1, c: VC })).join('') + t(620, 120, 'seq.len() at each call', { s: 16, c: VC, m: 1 }) + cap(620, 420, 'down every call, never below 0'));
    } });

  add({ s: 6, ti: 'A loop variant', b: '7',
    tech: 'variant_int from Creusot\'s termination tests: #[check(terminates)], #[ensures(result == x)], total = snapshot!(x@), #[variant(x)] (pink) and #[invariant(*total == x@ + result@)] (blue) on while x > 0 { x -= 1; result += 1 }. Step 1: right: x and result as bars swapping height over passes: (3,0) (2,1) (1,2) (0,3).',
    mo: ['A loop with a variant.', 'x drains into result.'],
    vo: "Loops take variants too. This function is marked check terminates, so its while loop needs one. Variant x: x goes down by one on every pass, and as an unsigned number it can't go below zero. The invariant says x plus result always equals the original x, kept in a snapshot. {s1} So the loop must stop, and when it does, x is zero, and result is the original x.",
    why: 'A variant and an invariant working on the same loop.',
    svg: () => {
      const L = ['#[check(terminates)]', '#[ensures(result == x)]', 'pub fn variant_int(mut x: u32) -> u32 {', '    let mut result = 0;', '    let total = snapshot!(x@);', '    #[variant(x)]', '    #[invariant(*total == x@ + result@)]', '    while x > 0 {', '        x -= 1;', '        result += 1', '    }', '    result', '}'];
      const s = 14;
      return hd('A loop variant') + rcode(40, 70, 480, L, { s }) + markLine(40, 70, s, 5, L[5], VC) + markLine(40, 70, s, 6, L[6], 'b') +
        frag(1, [[3, 0], [2, 1], [1, 2], [0, 3]].map(([a, b], i) => R_(590 + i * 96, 330 - a * 50, 34, a * 50 + 0.1, VC, 0.25, { rx: 3, sw: 1.6 }) + R_(628 + i * 96, 330 - b * 50, 34, b * 50 + 0.1, 'g', 0.25, { rx: 3, sw: 1.6 }) + t(626 + i * 96, 360, `${a} · ${b}`, { a: 'middle', s: 15, m: 1 })).join('') +
          t(590, 130, 'x', { s: 18, m: 1, c: VC, w: 700 }) + t(620, 130, 'result', { s: 18, m: 1, c: 'g', w: 700 }) + cap(590, 400, 'x + result stays 3; x reaches 0'));
    } });

  add({ s: 6, ti: 'What can shrink', b: '7',
    tech: 'A grid of WellFounded types (pink headers): machine integers "smaller each time; bounded below" · Int "smaller each time, and stays ≥ 0" · tuples "left to right: first smaller, or equal and the next smaller" · &T, Box<T> "like the T inside". Step 1: an amber warning card: "warning: variant will be ignored" with the dim note "not a logical function, and not marked to terminate".',
    mo: ['Types that can be variants.', 'An ignored variant.'],
    vo: "Which types can be variants? Any type with a well-founded order, given by the WellFounded trait. Machine integers count, because they're bounded below. Int counts too, but only while it stays at zero or above. Tuples are compared left to right: the first part goes down, or it stays equal while the next part goes down. References and boxes follow whatever they point to. {s1} And if you put a variant on an ordinary function that isn't marked to terminate, Creusot doesn't check it. It warns you instead: variant will be ignored.",
    why: 'What a variant may be, and when it does nothing.',
    svg: () => {
      const cells = [['u32, i64, usize, …', 'smaller each time;', 'bounded below'], ['Int', 'smaller each time,', 'and stays >= 0'], ['(A, B, …)', 'left to right: first smaller,', 'or equal and the next smaller'], ['&T,  Box<T>', 'like the T inside', '']];
      return hd('What can shrink: WellFounded') + cells.map(([h, a, b], i) => { const x = 40 + (i % 2) * 470, y = 80 + Math.floor(i / 2) * 140; return box(x, y, 450, 120, VC, { fo: 0.06 }) + t(x + 20, y + 36, h, { s: 20, m: 1, c: VC, w: 700 }) + t(x + 20, y + 70, a, { s: 17 }) + t(x + 20, y + 96, b, { s: 17 }); }).join('') +
        frag(1, box(40, 380, 920, 100, 'a', { fo: 0.07 }) + t(60, 418, 'warning: variant will be ignored', { s: 19, m: 1, c: 'a', w: 700 }) + t(60, 452, 'on a function that is not logical and not marked to terminate', { s: 16, c: 'd' }));
    } });

  add({ s: 6, ti: 'Pause: why x >= 0?', b: '7',
    tech: 'Gold question card: recursive_add (#[logic], #[variant(x)], #[requires(x >= 0)], if x == 0 { y } else { recursive_add(x - 1, y + 1) }) with the requires line marked, question "Why is the requires needed?". Ring top right. Step 1: green answer card: "an Int variant must stay >= 0" and "from x = -1: -2, -3, … never reaches 0". ' + PAUSE,
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Here's a logic function that adds by moving one from x to y at a time. Its variant is x, an Int. Why does it need the requires, x at least zero? <gap 4> {s1} Because an Int variant only counts while it stays at zero or above. Start at minus one, and the calls go to minus two, minus three, and never reach the base case. The precondition rules that out, so x shrinks toward zero and stops.",
    why: 'Connects Int\'s order to a precondition.',
    svg: () => {
      const L = ['#[logic]', '#[variant(x)]', '#[requires(x >= 0)]', 'fn recursive_add(x: Int, y: Int) -> Int {', '    if x == 0 { y }', '    else { recursive_add(x - 1, y + 1) }', '}'];
      return hd('Your turn') + pz() + box(100, 90, 800, 270, 'a', { fo: 0.06 }) + rcode(120, 104, 620, L, { s: 17, bc: 'a' }) + markLine(120, 104, 17, 2, L[2], 'a') +
        t(130, 340, 'Why is the requires needed?', { s: 24, w: 700 }) +
        frag(1, box(100, 380, 800, 110, 'g', { fo: 0.08 }) + t(130, 420, 'an Int variant must stay >= 0', { s: 22, w: 700 }) + t(130, 458, 'from x = -1:  -2, -3, … never reaches 0', { s: 18, m: 1, c: 'g' }));
    } });

  /* ============ S7 · proof_assert! ============ */
  add({ s: 7, ti: 'A goal in the middle', b: '8',
    tech: 'A Rust panel: let x = 1; let y = 2; proof_assert!(x@ + y@ == 3); (teal macro). A teal ticket "a goal, at this point". Step 1: two columns: assert! (runtime, panics) vs proof_assert! (provers only; ⇒ {} in a normal build).',
    mo: ['A goal anywhere.', 'Never run.'],
    vo: "Last, proof assert. It puts a goal anywhere in a function body. Here, after setting x to one and y to two, it asserts that x plus y is three. It's written in the same logic as contracts, so it can use views and quantifiers. {s1} Unlike assert, it's never checked at run time. In a normal build it turns into an empty block. Only the provers ever see it.",
    why: 'proof_assert! as a goal, not a runtime check.',
    svg: () => {
      const L = ['fn f() {', '    let x = 1;', '    let y = 2;', '    proof_assert!(x@ + y@ == 3);', '}'];
      return hd('A goal in the middle') + rcode(40, 80, 480, L, { s: 19 }) + markLine(40, 80, 19, 3, L[3], 'c') + ticket(580, 120, '[assertion]', 'x@ + y@ == 3', 'c', { w: 320 }) + cap(580, 214, 'a goal, at exactly this point') +
        frag(1, box(40, 300, 440, 150, 'r', { fo: 0.05 }) + rl(64, 340, 'assert!(…)', { s: 20 }) + t(64, 380, 'checked when the program runs', { s: 17 }) + t(64, 410, 'panics if false', { s: 17, c: 'd' }) +
          box(520, 300, 440, 150, 'c', { fo: 0.06 }) + rl(544, 340, 'proof_assert!(…)', { s: 20 }) + t(544, 380, 'checked by the provers', { s: 17 }) + t(544, 410, 'normal build:  ⇒ {}', { s: 17, c: 'd', m: 1 }));
    } });

  add({ s: 7, ti: 'Stepping stones', b: '8',
    tech: 'A snippet from filter_positive in Creusot\'s tests: if t[i] > 0 { proof_assert! { count@ < u@.len() }; u[count] = t[i]; count += 1; } (two lemma calls before it are elided with "…"). Step 1: arrow from the proof_assert! line to the u[count] line: the bounds check leans on it (ticket ✓). Step 2: right: "debugging" with a proof_assert! marker moving down a function strip, ✓ ✓ ✗. Step 3: rose card: #[trusted] proof_assert!: "not proved: an assumption".',
    mo: ['A stepping stone.', 'The indexing leans on it.', 'Debugging.', 'Trusted: an assumption.'],
    vo: "It has two uses. The first is helping the provers. This loop, from Creusot's tests, copies the positive numbers into a new vector, and the bounds check on u at count isn't obvious. {s1} So the code first proves, with a little help, that count is below u's length, as a goal of its own. The indexing then leans on that fact. {s2} The second use is debugging. When a proof fails, put a proof assert halfway through the function and see whether it proves. Move it up or down until you find where your fact stops holding. {s3} You can also mark a proof assert as trusted. Then it isn't proved at all: it's an assumption. Use that rarely, and only on purpose.",
    why: 'How proof_assert! helps provers and people, and the trusted escape hatch.',
    svg: () => {
      const L = ['if t[i] > 0 {', '    // … two lemma calls …', '    proof_assert! { count@ < u@.len() };', '    u[count] = t[i];', '    count += 1;', '}'];
      const s = 17;
      return hd('Stepping stones') + rcode(40, 80, 520, L, { s }) + markLine(40, 80, s, 2, L[2], 'c') +
        frag(1, markIn(40, 80, s, 3, L[3], 'u[count]', 'a') + PA(`M520 ${rY(80, s, 2)} C 560 ${rY(80, s, 2)}, 560 ${rY(80, s, 3)}, 520 ${rY(80, s, 3)}`, 'c', { sw: 2.4 }) + t(570, 184, 'the bounds check leans on it', { s: 16, c: 'c' })) +
        frag(2, t(620, 270, 'debugging', { s: 18, w: 700, c: 'd' }) + R_(620, 290, 30, 150, 's', 0.1, { rx: 4, sw: 1.4 }) +
          [[310, 'g', '✓'], [350, 'g', '✓'], [400, 'r', '✗']].map(([y, c, m]) => line(612, y, 660, y, 'c', { sw: 2.4 }) + t(674, y + 6, m, { s: 20, c, w: 800 })).join('') + cap(700, 356, 'move it until it stops proving')) +
        frag(3, box(40, 380, 520, 100, 'r', { fo: 0.06 }) + rl(60, 418, '#[trusted] proof_assert!(…)', { s: 18 }) + t(60, 454, 'not proved: an assumption. Use rarely.', { s: 16, c: 'r' }));
    } });

  /* ============ S8 · Outro ============ */
  add({ s: 8, ti: 'Before, after, throughout', b: '9',
    tech: 'Five rows, one per piece, each with its colour chip and a phrase: requires · what holds before; ensures · what holds after; invariant · what holds throughout a loop; variant · what shrinks; proof_assert! · stepping stones. Step 1: loop_add with its invariant, small, a large green ✓ and the closing line "it never ran the loop, and still knows: loop_add(n) == n".',
    mo: ['The toolkit.', 'What the tick means.'],
    vo: "So that's the toolkit. Requires, for what holds before. Ensures, for what holds after. Invariants, for what holds throughout a loop. Variants, for what shrinks. And proof assert, for stepping stones in between. {s1} The prover never ran loop add. It still knows that, for every n, it returns n.",
    why: 'Recap, closing on the opening loop.',
    svg: () => {
      const rows = [['requires', 'a', 'what holds before'], ['ensures', 'g', 'what holds after'], ['invariant', 'b', 'what holds throughout a loop'], ['variant', VC, 'what shrinks'], ['proof_assert!', 'c', 'stepping stones']];
      return hd('Before, after, throughout') + rows.map(([k, c, p], i) => pill(40, 84 + i * 50, k, c, { s: 15, w: 150 }) + t(210, 106 + i * 50, p, { s: 18 })).join('') +
        frag(1, rcode(560, 84, 400, LOOP1, { s: 14 }) + check(900, 380, 'g', 60) + t(500, 470, 'it never ran the loop, and still knows:  loop_add(n) == n', { a: 'middle', s: 20, c: 'g', w: 700 }));
    } });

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
