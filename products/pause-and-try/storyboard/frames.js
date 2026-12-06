/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, term, snake, balloon, ring } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Intro', fam: 'in' },
    { id: 'P1', name: 'Dropping parentheses', fam: 'sy' },
    { id: 'P2', name: 'A renaming that needs a detour', fam: 'sy' },
    { id: 'P3', name: 'Four substitutions', fam: 'sy' },
    { id: 'P4', name: 'Every path from U', fam: 'rd' },
    { id: 'P5', name: 'S and K', fam: 'cm' },
    { id: 'P6', name: 'The successor', fam: 'cm' },
    { id: 'P7', name: 'Testing for zero', fam: 'cm' },
    { id: 'P8', name: 'Loops with no answer', fam: 'nf' },
    { id: 'P9', name: 'Strong normalisation splits', fam: 'nf' },
    { id: 'P10', name: "Turing's fixed point", fam: 'fx' },
    { id: 'S11', name: 'Outro', fam: 'in' },
  ];

  /* ---------- the frame template ---------- */
  const W = (src, s = 20) => term.w(src, s);
  // a term without wires
  const L = (x, y, src, s = 20, o = {}) => term(x, y, src, { s, wires: false, ...o });
  // problem tag, top left
  const tag = k => pill(24, 14, `Problem ${k} of 10`, 'a', { s: 14, h: 30 });
  // question card (Q frames)
  const qcard = (prompt, body, h = 334) => box(90, 66, 790, h, 's', { fo: 0.07 }) + t(485, 108, prompt, { a: 'middle', s: 20, w: 600 }) + body;
  // the pause: the countdown ring in the corner and the spoken cue along the bottom
  const pause = (cue, f = 1) => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }) + t(485, 460, cue, { a: 'middle', s: 20, c: 'a', w: 700 }));
  // a lettered row of the question card
  const qrow = (y, lab, src, s = 24, x = 170) => t(x - 50, y, lab, { s: 18, c: 'd' }) + L(x, y, src, s);
  // question strip (work frames)
  const strip = text => box(24, 56, 760, 40, 's', { fo: 0.07 }) + t(40, 82, text, { s: 14, m: 1, c: 'p' });
  // the toolkit, small, top right; row hi glows amber
  const KIT = ['writing terms', 'renaming (α)', 'substitution', 'β-steps', 'answers (normal forms)'];
  const kit = hi => box(800, 10, 176, 104, 'k', { fo: 0.25 }) + t(812, 27, 'toolkit', { s: 11, c: 'd', w: 700 }) +
    KIT.map((r, i) => (i === hi ? `<circle cx="815" cy="${41 + i * 15}" r="3" fill="${D.col('a')}"/>` : '') +
      t(824, 45 + i * 15, r, { s: 11, c: i === hi ? 'a' : 'd', w: i === hi ? 700 : 500 })).join('');
  // the green answer box around a term
  const ans = (x, y, src, s = 20, a) => {
    const w = W(src, s), x0 = a === 'middle' ? x - w / 2 : x;
    return box(x0 - 10, y - s * 0.95, w + 20, s * 1.4, 'g', { fo: 0.1 }) + L(x, y, src, s, { a });
  };
  // justification, small grey
  const jt = (x, y, text, c = 'd') => t(x, y, text, { s: 13, c });
  // a continuation arrow at the start of a working line
  const cont = (x, y) => arr(x, y - 6, x + 26, y - 6, 'd', { h: 9, sw: 2 });
  // the takeaway banner
  const banner = (f, text) => frag(f, box(24, 500, 952, 46, 'g', { fo: 0.08 }) + t(44, 529, 'In plain words', { s: 14, c: 'g', w: 700 }) + t(168, 529, text, { s: 16 }));
  const no = (x, y, s = 22) => t(x, y, '✗', { s, c: 'r', w: 800 });

  const F = [];
  const add = f => F.push(f);
  const Q = 'Template Q frame: problem tag, question card, then the pause: the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';

  /* ============ S0 · Intro ============ */
  add({ s: 0, d: 20, ti: 'How this works', b: 'S0.1',
    tech: 'Title types in. The four boxes of the strip pop in left to right with their arrows. The ring then runs one quick demo count (about 0.4 s per number, not the real 4 s).',
    mo: ['Title: Pause and Try.', 'The strip: the question → 4 s to try → the answer → in plain words.', 'The ring demonstrates one quick count: 4, 3, 2, 1.'],
    vo: "Ten problems on the untyped lambda calculus. For each one, I'll read the question, then give you four seconds of quiet. That's your cue to pause the video and work it out. Then we'll go through it together.",
    why: 'Sets the rhythm of the whole video once, so every later pause is expected.',
    svg: () => t(500, 140, 'Pause and Try', { a: 'middle', s: 54, w: 800 }) + t(500, 182, 'ten worked problems in the untyped lambda calculus', { a: 'middle', s: 18, c: 'd' }) +
      frag(1, [['the question', 's'], ['4 s to try', 'a'], ['the answer', 'g'], ['in plain words', 'v']].map(([l, c], i) =>
        box(70 + i * 230, 250, 170, 70, c, { fo: 0.1, l, ls: 17 }) + (i < 3 ? arr(246 + i * 230, 285, 294 + i * 230, 285, 'd') : '')).join('')) +
      frag(2, ring(500, 410, 4, { l: 'pause the video now' })) });

  add({ s: 0, d: 40, ti: 'The toolkit', b: 'S0.2',
    tech: 'The Toolkit card builds row by row, one row per sentence of the VO. This card is the one that sits small in the top-right corner of every work frame; there, the row in use glows amber. Examples have no wires (keep it calm).',
    mo: ['The empty card: The toolkit.', 'Writing terms: application groups to the left, a λ reaches as far right as it can, λxy. M is λx. λy. M.', 'Renaming (α): the new name must not be free in the body, nor a binder inside it.', 'Substitution: only free variables are replaced; rename a λ that would capture.', 'β: a redex (λx. M)N steps to M[x := N]; ↠β is many steps, =β is steps either way.', 'Answers: a β-normal form has no redex. Church–Rosser: β-equal terms reduce to a common term.'],
    vo: "Here's everything we'll need. How terms are written. How to rename a variable. How to substitute, without capturing anything. The beta rule. And what counts as an answer: a normal form, with no redex left. By Church–Rosser, beta-equal terms always reduce to a common term.",
    why: 'The video is standalone: every rule a solution uses is on this card, so no answer leans on anything unseen.',
    svg: () => {
      const rows = [
        ['writing terms', 'i', 'application groups to the left; a λ reaches as far right as it can', 'xyz ≡ (xy)z     λx. xy ≡ λx. (xy)     λxy. M ≡ λx. λy. M'],
        ['renaming (α)', 'v', 'the new name must not be free in the body, nor a binder inside it', 'λx. xy =α λu. uy'],
        ['substitution', 'o', 'M[x := N] replaces only free x; rename any λ that would capture', '(λy. yx)[x := y] ≡ λz. zy'],
        ['β-steps', 'a', 'a redex (λx. M)N steps to M[x := N] · ↠β many steps · =β either way', '(λx. xx)y →β yy'],
        ['answers', 'g', 'β-normal form: no redex left · Church–Rosser: β-equal terms meet', 'M =β N  ⇒  M ↠β L  and  N ↠β L,  for some L'],
      ];
      return t(500, 48, 'The toolkit', { a: 'middle', s: 26, w: 800 }) + box(60, 70, 880, 400, 'k', { fo: 0.04 }) +
        rows.map(([lab, c, rule, ex], i) => { const y = 112 + i * 74; return frag(i + 1, t(90, y, lab, { s: 17, c, w: 700 }) + t(270, y, rule, { s: 15 }) + L(270, y + 30, ex, 17)); }).join('');
    } });

  /* ============ P1 · Dropping parentheses ============ */
  const P1A = '(λx. (((xz)y)(xx)))', P1B = '((λx. (λy. (λz. (z((xy)z)))))(λu. u))';
  add({ s: 1, d: 17, ti: 'Q: drop the parentheses', b: 'P1.Q',
    tech: Q,
    mo: ['The question card: two fully parenthesised terms.', 'Pause the video and try it. The ring counts 4, 3, 2, 1.'],
    vo: "Problem one. Here are two terms with every parenthesis written in. Remove as many as the conventions allow, and merge the lambdas. Pause the video and try it. [4 s]",
    why: 'An easy warm-up that also rehearses the conventions every later answer uses.',
    svg: () => tag(1) + qcard('Remove every parenthesis you can, and merge the λs.', qrow(210, '(a)', P1A, 26) + qrow(290, '(b)', P1B, 26)) + pause('Pause the video and try it.') });

  add({ s: 1, d: 40, ti: 'W: drop the parentheses', b: 'P1.W, P1.T',
    tech: 'The question shrinks into the strip. In (a), the parentheses that go fade out in place before the term re-sets; the ones that stay flash white once. In (b), the three λs slide together into λxyz. Toolkit row "writing terms" glows.',
    mo: ['The strip; (a) and (b) as given.', '(a): outer pair goes, (xz)y groups left on its own, (xx) is an argument and keeps its pair: λx. xzy(xx).', '(b): (xy)z needs no pair; z(xyz) keeps its pair.', '(b): the λs merge; the pair around the λ-term stays: (λxyz. z(xyz))(λu. u).', 'In plain words: a parenthesis can go only if the conventions would put it back.'],
    vo: "Outer parentheses go. x z, then y, groups to the left on its own, so those go too. But x x is an argument, so it keeps its brackets. In b, x y z needs no brackets, but z applied to it does. The three lambdas merge into one. And the brackets around the whole function stay, or its body would swallow the argument. In plain words: a parenthesis can go only if the conventions would put it back.",
    why: 'Shows which parentheses survive, and why, rather than just the result.',
    svg: () => tag(1) + strip(`(a) ${P1A}    (b) ${P1B}`) + kit(0) +
      t(40, 170, '(a)', { s: 16, c: 'd' }) + L(80, 170, P1A, 22) +
      frag(1, arr(345, 163, 382, 163, 'd') + L(392, 170, 'λx. ((xz)y)(xx)', 22) + arr(600, 163, 637, 163, 'd') + ans(652, 170, 'λx. xzy(xx)', 22) +
        jt(80, 210, 'the outer pair goes  ·  (xz)y groups to the left on its own  ·  (xx) is an argument, so it keeps its pair')) +
      t(40, 280, '(b)', { s: 16, c: 'd' }) + L(80, 280, P1B, 22) +
      frag(2, cont(80, 335) + L(118, 335, '(λx. λy. λz. z(xyz))(λu. u)', 22) + jt(520, 335, '(xy)z needs no pair; z(xyz) keeps its pair')) +
      frag(3, cont(80, 395) + ans(118, 395, '(λxyz. z(xyz))(λu. u)', 22) + jt(520, 395, 'merge the λs; the pair around the λ-term stays')) +
      banner(4, 'A parenthesis can go only if the conventions would put it back.') });

  /* ============ P2 · A renaming that needs a detour ============ */
  const P2 = 'λx. x(λz. y)  =α  λz. z(λz. y)';
  add({ s: 2, d: 16, ti: 'Q: a renaming with a clash', b: 'P2.Q',
    tech: Q + ' The two terms show their binding wires, so the inner λz is visibly a binder.',
    mo: ['The question card: λx. x(λz. y) =α λz. z(λz. y), with the note that z is already a binder inside.', 'Your turn. The ring counts 4, 3, 2, 1.'],
    vo: "Problem two. Using the renaming rule, show these two terms are alpha-equivalent, even though z is already used as a binder inside the first one. Your turn. [4 s]",
    why: 'The one problem about the side conditions of renaming; the obvious one-step answer is wrong.',
    svg: () => tag(2) + qcard('Using the renaming rule, show that', term(485, 225, P2, { s: 30, a: 'middle' }) +
      t(485, 300, 'even though z is already used as a binder inside the first term', { a: 'middle', s: 16, c: 'd' })) + pause('Your turn.') });

  add({ s: 2, d: 50, ti: 'W: go around the clash', b: 'P2.W, P2.T',
    tech: 'Binding wires on every line; when a name changes, its wire recolours as the letters morph. The direct attempt is drawn first and gets the red ✗, then dims to 40% while the detour builds. Each step\'s rule appears in grey on the right. Toolkit row "renaming" glows.',
    mo: ['The direct rename x → z is tried and gets a red ✗: z is already a binder inside.', '1: λz. y =α λu. y (rename the inner binder; it binds nothing).', '2: λx. x(λz. y) =α λx. x(λu. y) (renaming inside a subterm).', '3: λx. x(λu. y) =α λz. z(λu. y) (now x → z is allowed).', '4: λz. z(λu. y) =α λz. z(λz. y) (rename u back to z).', 'Chain 2, 3, 4: the green answer.', 'In plain words: when a name is in the way, move it, do the rename, and move it back.'],
    vo: "Renaming x to z directly is not allowed. The new name can't already be a binder inside. So go around. First rename the inner z to a fresh u. That's allowed inside the term too. Now nothing is in the way, so rename x to z. Then rename u back to z. Chain the steps together, and you're done. In plain words: when a name is in the way, move it, do the rename, and move it back.",
    why: 'Turns a fussy side condition into a three-move detour that is easy to remember.',
    svg: () => {
      const rows = [['λz. y  =α  λu. y', 'rename the inner binder (it binds nothing)'], ['λx. x(λz. y)  =α  λx. x(λu. y)', 'renaming inside a subterm'],
        ['λx. x(λu. y)  =α  λz. z(λu. y)', 'now x → z is allowed'], ['λz. z(λu. y)  =α  λz. z(λz. y)', 'rename u back to z, inside']];
      return tag(2) + strip('show  λx. x(λz. y) =α λz. z(λz. y)') + kit(1) +
        term(80, 160, 'λx. x(λz. y)', { s: 20 }) + arr(240, 154, 280, 154, 'r') + term(292, 160, 'λz. z(λz. y)', { s: 20 }) + no(456, 162) +
        t(486, 160, 'renaming x → z directly is not allowed: z is already a binder inside', { s: 14, c: 'r' }) +
        rows.map(([src, why], i) => { const y = 225 + i * 55; return frag(i + 1, t(48, y, String(i + 1), { s: 14, c: 'd', w: 700 }) + term(70, y, src, { s: 20 }) + jt(560, y, why)); }).join('') +
        frag(5, ans(70, 450, P2, 20) + jt(560, 450, 'chain 2, 3 and 4 (transitivity)', 'g')) +
        banner(6, 'When a name is in the way, move it, do the rename, and move it back.');
    } });

  /* ============ P3 · Four substitutions ============ */
  const S3 = ['(λx. y(λy. xy))[y := λz. zx]', '((xyz)[x := y])[y := z]', '((λx. xyz)[x := y])[y := z]', '(λy. yyx)[x := yz]'];
  add({ s: 3, d: 14, ti: 'Q: four substitutions', b: 'P3.Q',
    tech: Q,
    mo: ['The question card: four substitutions, (a)–(d).', 'Try it. The ring counts 4, 3, 2, 1.'],
    vo: "Problem three. Work out these four substitutions. Watch for variables that could get captured. Try it. [4 s]",
    why: 'Capture is the main trap of substitution; two of the four need a rename first, and one does nothing at all.',
    svg: () => tag(3) + qcard('Work out these four substitutions.', S3.map((s, i) => qrow(165 + i * 55, `(${'abcd'[i]})`, s, 24)).join('') +
      t(485, 385, 'watch for variables that could get captured', { a: 'middle', s: 16, c: 'a' })) + pause('Try it.') });

  add({ s: 3, d: 36, ti: 'W: substitutions (a) and (b)', b: 'P3.W1',
    tech: 'Binding wires on (a): the free x of λz. zx has a dangling stub, and a red capture spark shows where the outer λx would grab it. The rename x → v recolours the outer wire; then λz. zx flies into the free y only. Toolkit row "substitution" glows.',
    mo: ['(a) as given, with a red spark: the outer λx would capture the free x of λz. zx.', 'Rename the binder x to a fresh v first.', 'Substitute the free y only: λv. (λz. zx)(λy. vy).', '(b): xyz → yyz → zzz.'],
    vo: "In a, the term going in has a free x, and the outer lambda x would capture it. So rename that binder to v first. Then only the first y is free, so only it gets replaced. In b, the x becomes y, then every y becomes z.",
    why: 'The capture case, made visible with wires, before the routine one.',
    svg: () => {
      const A = S3[0], ix = [...A].lastIndexOf('x'), b1 = '((xyz)[x := y])[y := z]  ≡  (yyz)[y := z]  ≡';
      return tag(3) + strip(`(a) ${S3[0]}    (b) ${S3[1]}`) + kit(2) +
        t(40, 170, '(a)', { s: 16, c: 'd' }) + term(80, 170, A, { s: 22, spark: [ix] }) + t(475, 170, 'this free x would be captured by the outer λx', { s: 14, c: 'r' }) +
        frag(1, cont(80, 232) + term(118, 232, 'λv. (y(λy. vy))[y := λz. zx]', { s: 22 }) + jt(530, 232, 'rename the binder x to a fresh v first')) +
        frag(2, cont(80, 294) + ans(118, 294, 'λv. (λz. zx)(λy. vy)', 22) + jt(530, 294, 'only the free y is replaced; λy. vy is left alone')) +
        frag(3, t(40, 380, '(b)', { s: 16, c: 'd' }) + L(80, 380, b1, 22) + ans(80 + W(b1, 22) + 16, 380, 'zzz', 22) +
          jt(80, 418, 'every x becomes y, then every y becomes z'));
    } });

  add({ s: 3, d: 34, ti: 'W: substitutions (c) and (d)', b: 'P3.W2, P3.T',
    tech: 'In (c) the first substitution finds no free x: the bracket flashes and the term passes through unchanged. In (d), a red spark over the free y of yz, the binder renamed to u, then yz drops into the x slot.',
    mo: ['(c): there is no free x, so the first substitution changes nothing.', '(c): the free y becomes z: λx. xzz.', '(d) as given, with a red spark: λy would capture the y of yz.', '(d): rename the binder to u first: λu. uu(yz).', 'In plain words: substitute only free variables, and rename any λ that would capture one.'],
    vo: "In c, the x is bound, so the first substitution changes nothing. The second replaces the free y. In d, the y in y z would be captured, so rename the binder to u, then substitute. In plain words: substitute only free variables, and rename any lambda that would capture one.",
    why: 'Completes the four cases: a no-op substitution and a second capture.',
    svg: () => {
      const c1 = '(λx. xyz)[x := y]  ≡  λx. xyz', c2 = '(λx. xyz)[y := z]  ≡', D4 = S3[3], iy = [...D4].lastIndexOf('y'), d2 = 'λu. (uux)[x := yz]  ≡';
      return tag(3) + strip(`(c) ${S3[2]}    (d) ${S3[3]}`) + kit(2) +
        t(40, 165, '(c)', { s: 16, c: 'd' }) + term(80, 165, c1, { s: 22 }) + jt(80, 200, 'x is bound, not free: nothing changes') +
        frag(1, term(80, 255, c2, { s: 22 }) + ans(80 + W(c2, 22) + 16, 255, 'λx. xzz', 22) + jt(80, 290, 'the free y becomes z; x is not free in z, so no renaming')) +
        frag(2, t(40, 360, '(d)', { s: 16, c: 'd' }) + term(80, 360, D4, { s: 22, spark: [iy] }) + t(340, 360, 'the free y of yz would be captured by λy', { s: 14, c: 'r' })) +
        frag(3, cont(80, 425) + term(118, 425, d2, { s: 22 }) + ans(118 + W(d2, 22) + 16, 425, 'λu. uu(yz)', 22) + jt(640, 425, 'rename the binder to u first')) +
        banner(4, 'Substitute only free variables, and rename any λ that would capture one.');
    } });

  /* ============ P4 · Every path from U ============ */
  const U = '(λz. zxz)((λy. xy)x)';
  add({ s: 4, d: 14, ti: 'Q: every path from U', b: 'P4.Q',
    tech: Q,
    mo: ['The question card: U := (λz. zxz)((λy. xy)x).', 'Try it. The ring counts 4, 3, 2, 1.'],
    vo: "Problem four. Find every redex in U. Then find all the ways to reduce it, and its normal form. Try it. [4 s]",
    why: 'Reduction order in miniature: the order changes the work, never the answer.',
    svg: () => tag(4) + qcard('Find every redex in U, every way to reduce it, and its normal form.', L(485, 230, 'U := ' + U, 32, { a: 'middle' }), 300) + pause('Try it.') });

  add({ s: 4, d: 58, ti: 'W: three paths, one answer', b: 'P4.W, P4.T',
    tech: 'Two amber redex glows (the whole term, the inner (λy. xy)x). Then the path graph grows downward: each arrow draws as its step is named, the argument flying into the holes. Paths 1 and 2 split from the copied term; path 3 runs down the right. All three arrows land on one green node. Toolkit row "β-steps" glows.',
    mo: ['U as given.', 'Two redexes glow: R1, the whole term, and R2, the argument (λy. xy)x. zxz and xy apply variables: no redex.', 'First steps: R1 first copies the argument twice; R2 first gives (λz. zxz)(xx).', 'The copied term splits: contract the left copy, or the right one.', 'All three paths meet at xxx(xx), the β-normal form.', 'In plain words: the order changes the amount of work, not the answer.'],
    vo: "There are two redexes: the whole term, and the argument inside it. Contract the outside first, and the argument is copied twice, so there are two orders to finish in. Contract the inside first, and it's done in two steps. Three paths, one answer: x x x, applied to x x. In plain words: the order changes the amount of work, not the answer.",
    why: 'The path graph shows all three paths at once, and that they cannot disagree.',
    svg: () => {
      const s = 16, nd = (x, y, src, c) => L(x, y, src, s, { a: 'middle', ink: c });
      return tag(4) + strip('U := ' + U) + kit(3) +
        L(80, 158, U, 24) +
        frag(1, L(80, 158, U, 24, { hl: [[0, 20, 'a', 0.1], [10, 19, 'a', 0.28]] }) + t(80, 196, 'R1: the whole term', { s: 14, c: 'a', w: 700 }) +
          t(term.at(80, U, 14, 24), 196, 'R2', { a: 'middle', s: 14, c: 'a', w: 700 }) + jt(410, 158, 'zxz and xy apply variables, not λs: no redex there')) +
        frag(2, nd(500, 250, 'U') + arr(482, 258, 330, 300, 'd') + arr(518, 258, 720, 300, 'd') + t(392, 270, 'R1 first', { a: 'end', s: 13, c: 'd' }) + t(630, 270, 'R2 first', { s: 13, c: 'd' }) +
          nd(270, 322, '(λy. xy)xx((λy. xy)x)') + nd(760, 322, '(λz. zxz)(xx)')) +
        frag(3, arr(240, 332, 175, 372, 'd') + arr(300, 332, 365, 372, 'd') + nd(160, 395, 'xxx((λy. xy)x)') + nd(380, 395, '(λy. xy)xx(xx)')) +
        frag(4, arr(175, 405, 470, 448, 'g') + arr(385, 405, 485, 445, 'g') + arr(760, 332, 525, 445, 'g') +
          t(300, 445, '1', { s: 13, c: 'g', w: 700 }) + t(440, 428, '2', { s: 13, c: 'g', w: 700 }) + t(650, 400, '3', { s: 13, c: 'g', w: 700 }) +
          ans(500, 468, 'xxx(xx)', 20, 'middle') + t(560, 468, 'the β-normal form', { s: 14, c: 'g' })) +
        banner(5, 'The order changes the amount of work, not the answer.');
    } });

  /* ============ P5 · S and K ============ */
  add({ s: 5, d: 20, ti: 'Q: S and K', b: 'P5.Q',
    tech: Q + ' One pause for all four parts (see the open decision in OUTLINE.md, Appendix D).',
    mo: ['The question card: K, S, I and B, and the four facts (a)–(d).', 'Try it. The ring counts 4, 3, 2, 1.'],
    vo: "Problem five. Here are two famous combinators, K and S. Check what each one does with its arguments, then use that to prove the other three facts. Try it. [4 s]",
    why: 'Combinators: once (a) is checked, the rest is bookkeeping with two shortcuts.',
    svg: () => tag(5) + qcard('Check what K and S do, then prove the other three facts.',
      L(485, 150, 'K := λxy. x       S := λxyz. xz(yz)', 22, { a: 'middle' }) + L(485, 186, 'I := λx. x       B := S(KS)K', 20, { a: 'middle' }) +
      qrow(240, '(a)', 'K P Q ↠β P     S P Q R ↠β P R (Q R)', 21) + qrow(282, '(b)', 'S K K ↠β I', 21) + qrow(324, '(c)', 'B U V W ↠β U(VW)', 21) + qrow(366, '(d)', 'S S S K K =β S K K K', 21)) + pause('Try it.') });

  add({ s: 5, d: 42, ti: 'W: what K and S do', b: 'P5.W1',
    tech: 'Arguments fly into the λs one per step. The two results become violet shortcut chips, which then dock onto the small toolkit card (they stay there for W2). In (b), S fires partway; the K chip glows as it finishes the inside.',
    mo: ['(a): K P Q → (λy. P) Q → P.', '(a): S P Q R → … → P R (Q R), one argument per step.', 'The two shortcut chips: K P Q ↠ P and S P Q R ↠ P R (Q R).', '(b): S K K → (λyz. Kz(yz)) K → λz. Kz(Kz).', '(b): the K chip finishes the inside: λz. z ≡ I.'],
    vo: "K takes two arguments and keeps the first. S takes three, and hands the third one to both of the others. S K K only has two arguments, so S fires partway, and the K chip finishes the inside. What's left is the identity.",
    why: 'Establishes the two shortcuts that make (c) and (d) short.',
    svg: () => tag(5) + strip('K := λxy. x    S := λxyz. xz(yz)    I := λx. x') + kit(3) +
      t(40, 160, '(a)', { s: 16, c: 'd' }) + L(80, 160, 'K P Q  ≡  (λxy. x) P Q  →β  (λy. P) Q  →β  P', 20) +
      frag(1, L(80, 205, 'S P Q R  →β  (λyz. Pz(yz)) Q R  →β  (λz. Pz(Qz)) R  →β  P R (Q R)', 20)) +
      frag(2, box(80, 236, 170, 36, 'v', { fo: 0.14 }) + L(165, 260, 'K P Q ↠ P', 17, { a: 'middle' }) + box(266, 236, 250, 36, 'v', { fo: 0.14 }) + L(391, 260, 'S P Q R ↠ P R (Q R)', 17, { a: 'middle' }) +
        t(534, 259, 'shortcuts from here on', { s: 13, c: 'v' })) +
      frag(3, t(40, 335, '(b)', { s: 16, c: 'd' }) + L(80, 335, 'S K K  →β  (λyz. Kz(yz)) K  →β  λz. Kz(Kz)', 20)) +
      frag(4, L(80, 392, '↠β', 20) + ans(125, 392, 'λz. z ≡ I', 20) + jt(290, 392, 'inside: K z (Kz) ↠ z, by the K shortcut')) });

  add({ s: 5, d: 52, ti: 'W: B composes; both sides meet at K', b: 'P5.W2, P5.T',
    tech: 'Left column (c): each line names the chip it used, and the chip glows on the toolkit card. Right column (d): two chains, left side and right side, drop toward one green K; their last arrows draw at the same moment, like a diamond closing.',
    mo: ['(c): B U V W ≡ S(KS)K U V W.', '(c): S fires, then K: S(KU) V W.', '(c): S fires, then K: U(VW). B is composition: apply V, then U.', '(d): the left side, S S S K K ↠ S K (SK) K ↠ K K (SKK).', '(d): the right side, S K K K ↠ K K (KK).', 'Both reach K, so they are β-equal.', 'In plain words: once you know what S and K do, everything else is bookkeeping.'],
    vo: "For B, fire S, then K, then S, then K. B is composition: apply V, then U. For d, reduce both sides. Both end at K, so they're beta-equal. In plain words: once you know what S and K do, everything else is bookkeeping.",
    why: 'Pure bookkeeping, laid out so every step names its shortcut.',
    svg: () => {
      const cl = [['B U V W  ≡  S(KS)K U V W', ''], ['↠  KS U (KU) V W', 'S: P=KS, Q=K, R=U'], ['↠  S(KU) V W', 'K S U ↠ S'], ['↠  KU W (VW)', 'S: P=KU, Q=V, R=W']];
      return tag(5) + strip('shortcuts:  K P Q ↠ P    S P Q R ↠ P R (Q R)    B := S(KS)K') + kit(3) +
        t(40, 150, '(c)', { s: 16, c: 'd' }) + line(495, 130, 495, 480, 'k') +
        cl.map(([src, why], i) => { const y = 160 + i * 50, el = L(70, y, src, 20) + (why ? jt(310, y, why) : ''); return i === 0 ? el : frag(i < 3 ? 1 : 2, el); }).join('') +
        frag(2, ans(70, 360, '↠  U(VW)', 20) + jt(310, 360, 'K U W ↠ U') + t(70, 405, 'B is composition: apply V, then U', { s: 14, c: 'g' })) +
        t(520, 150, '(d)', { s: 16, c: 'd' }) +
        frag(3, t(560, 172, 'left side', { s: 12, c: 'd' }) + L(560, 200, 'S S S K K', 20) + L(560, 250, '↠ S K (SK) K', 20) + L(560, 300, '↠ K K (SKK)', 20)) +
        frag(4, t(800, 172, 'right side', { s: 12, c: 'd' }) + L(800, 200, 'S K K K', 20) + L(800, 250, '↠ K K (KK)', 20)) +
        frag(5, arr(640, 312, 720, 365, 'g') + arr(860, 262, 755, 365, 'g') + ans(737, 392, 'K', 22, 'middle') +
          t(737, 440, 'both reduce to K, so S S S K K =β S K K K', { a: 'middle', s: 14, c: 'g' })) +
        banner(6, 'Once you know what S and K do, everything else is bookkeeping.');
    } });

  /* ============ P6 · The successor ============ */
  add({ s: 6, d: 18, ti: 'Q: the successor', b: 'P6.Q',
    tech: Q,
    mo: ['The question card: suc, zero, one, two; show suc zero =β one and suc one =β two.', 'Try it. The ring counts 4, 3, 2, 1.'],
    vo: "Problem six. Numbers can be written as functions: n means apply f to x, n times. Show that successor of zero is one, and successor of one is two. Try it. [4 s]",
    why: 'Computing with no numbers: the numerals are functions, and successor is one more application.',
    svg: () => tag(6) + qcard('Numbers as functions: n means "apply f to x, n times".',
      L(485, 170, 'suc := λmfx. f(mfx)', 24, { a: 'middle' }) + L(485, 220, 'zero := λfx. x    one := λfx. fx    two := λfx. f(fx)', 21, { a: 'middle' }) +
      qrow(300, '(a)', 'suc zero =β one', 22, 220) + qrow(350, '(b)', 'suc one =β two', 22, 220)) + pause('Try it.') });

  add({ s: 6, d: 38, ti: 'W: one more f', b: 'P6.W, P6.T',
    tech: 'Two stacked blocks. In each, the numeral\'s inner f-applications are tinted grey while the outer f added by suc is tinted amber, so "one more f on the outside" is visible. Toolkit row "β-steps" glows.',
    mo: ['(a): suc zero →β λfx. f(zero f x).', '(a): zero f x collapses to x: λfx. fx ≡ one.', '(b): suc one collapses the same way: λfx. f(fx) ≡ two.', 'In plain words: suc runs the number, then adds one more f.'],
    vo: "Successor lets m do its applications on the inside, then adds one more f on the outside. Zero's inside collapses to x, leaving f of x. One's collapses to f of x, leaving f of f of x. In plain words: successor runs the number, then adds one more f.",
    why: 'Short and mechanical; the colour split shows where the extra f comes from.',
    svg: () => tag(6) + strip('suc := λmfx. f(mfx)    zero := λfx. x    one := λfx. fx    two := λfx. f(fx)') + kit(3) +
      t(40, 160, '(a)', { s: 16, c: 'd' }) + L(80, 160, 'suc zero  →β  λfx. f(zero f x)', 20, { mark: { ['suc zero  →β  λfx. f(zero f x)'.indexOf('f(')]: 'a' } }) + jt(600, 160, 'suc hands f and x to zero, and adds an f outside') +
      frag(1, cont(200, 210) + L(236, 210, 'λfx. f((λx. x)x)', 20) + jt(600, 210, 'zero f →β λx. x') +
        cont(200, 260) + ans(236, 260, 'λfx. fx', 20) + t(350, 260, '≡ one', { s: 18, c: 'g', w: 700 }) + jt(600, 260, '(λx. x)x →β x')) +
      frag(2, t(40, 330, '(b)', { s: 16, c: 'd' }) + L(80, 330, 'suc one  →β  λfx. f(one f x)', 20, { mark: { ['suc one  →β  λfx. f(one f x)'.indexOf('f(')]: 'a' } }) +
        cont(200, 380) + L(236, 380, 'λfx. f((λx. fx)x)', 20) + jt(600, 380, 'one f →β λx. fx') +
        cont(200, 430) + ans(236, 430, 'λfx. f(fx)', 20) + t(386, 430, '≡ two', { s: 18, c: 'g', w: 700 }) + jt(600, 430, '(λx. fx)x →β fx')) +
      banner(3, 'suc runs the number, then adds one more f.') });

  /* ============ P7 · Testing for zero ============ */
  add({ s: 7, d: 16, ti: 'Q: testing for zero', b: 'P7.Q',
    tech: Q,
    mo: ['The question card: true, false, iszero; (a) iszero zero, (b) iszero n for n > 0.', 'Try it. The ring counts 4, 3, 2, 1.'],
    vo: "Problem seven. Show that is-zero of zero gives true, and is-zero of any bigger number gives false. Try it. [4 s]",
    why: 'Booleans as functions, and a test built from them.',
    svg: () => tag(7) + qcard('Show that iszero tells zero apart from every other number.',
      L(485, 165, 'true := λxy. x      false := λxy. y', 22, { a: 'middle' }) + L(485, 210, 'iszero := λz. z(λx. false) true', 22, { a: 'middle' }) +
      qrow(285, '(a)', 'iszero zero ↠β true', 22, 200) + qrow(335, '(b)', 'iszero n ↠β false', 22, 200) +
      t(200 + W('iszero n ↠β false', 22) + 14, 335, 'for every numeral n > 0 (n copies of f)', { s: 15, c: 'd' })) + pause('Try it.') });

  add({ s: 7, d: 42, ti: 'W: one F is enough', b: 'P7.W, P7.T',
    tech: 'F is pinned as a violet chip. In (b), the stack of Fs is drawn with "…" and the outermost F glows amber; on the last step the whole inside folds into F and disappears, leaving false.',
    mo: ['Pin: F := λx. false, which ignores its input.', '(a): iszero zero →β zero F true →β (λx. x) true →β true.', '(b): iszero n →β n F true →β (λx. F(F(…(F x)…))) true.', '(b): →β F(F(…(F true)…)); the outermost F glows.', '(b): it throws its argument away: false.', 'In plain words: one F is enough to turn anything into false.'],
    vo: "Call the function that ignores its input and returns false, F. Zero applies F no times, so the starting value, true, comes straight back. Any bigger number applies F at least once. And the outermost F throws away whatever it's given, and returns false. In plain words: one F is enough to turn anything into false.",
    why: 'The key point is the outermost F; the glow puts the eye on it.',
    svg: () => {
      const a1 = 'iszero zero  →β  zero F true  →β  (λx. x) true  →β';
      return tag(7) + strip('true := λxy. x    false := λxy. y    iszero := λz. z(λx. false) true') + kit(3) +
        box(80, 124, 160, 36, 'v', { fo: 0.14 }) + L(160, 148, 'F := λx. false', 17, { a: 'middle' }) + t(256, 147, 'ignores its input, returns false', { s: 13, c: 'v' }) +
        frag(1, t(40, 215, '(a)', { s: 16, c: 'd' }) + L(80, 215, a1, 20) + ans(80 + W(a1) + 14, 215, 'true', 20)) +
        frag(2, t(40, 285, '(b)', { s: 16, c: 'd' }) + L(80, 285, 'iszero n  →β  n F true', 20) + jt(600, 285, 'n applies F, n times, to true') +
          cont(180, 335) + L(216, 335, '(λx. F(F(…(F x)…))) true', 20)) +
        frag(3, cont(180, 385) + L(216, 385, 'F(F(…(F true)…))', 20, { hl: [[0, 1, 'a', 0.3]] }) + jt(600, 385, 'n ≥ 1, so there is an outermost F')) +
        frag(4, cont(180, 440) + ans(216, 440, 'false', 20) + jt(600, 440, 'F throws away whatever it is given')) +
        banner(5, 'One F is enough to turn anything into false.');
    } });

  /* ============ P8 · Loops with no answer ============ */
  add({ s: 8, d: 18, ti: 'Q: loops with no answer', b: 'P8.Q',
    tech: Q + ' The snake (Ω) and the balloon (ΔΔ) idle beside their terms.',
    mo: ['The question card: Ω and ΔΔ; they do not reduce to a normal form (given); prove they are not even β-equal to one.', 'Try it. The ring counts 4, 3, 2, 1.'],
    vo: "Problem eight. Omega and delta-delta never reduce to a normal form. Prove something stronger: neither one is even beta-equal to a normal form. Try it. [4 s]",
    why: '"Has a normal form" allows backward steps; the proof needs Church–Rosser to rule them out.',
    svg: () => tag(8) + qcard('Two terms that loop.',
      L(485, 165, 'Ω := (λx. xx)(λx. xx)', 24, { a: 'middle' }) + L(485, 210, 'Δ := λx. xxx       ΔΔ', 24, { a: 'middle' }) +
      snake(190, 185, { r: 26 }) + balloon(790, 205, 0.9) +
      t(485, 280, 'given: neither reduces to a normal form', { a: 'middle', s: 16, c: 'd' }) +
      t(485, 330, 'prove: neither is even β-equal to a normal form', { a: 'middle', s: 19, w: 700 })) + pause('Try it.') });

  add({ s: 8, d: 34, ti: 'W: the bridge', b: 'P8.W1',
    tech: 'A zig-zag of arrows, some forward and some backward, joins M to N. Two green dashed arrows then drop from M and N to a common L (Church–Rosser). N gets a green box; L slides up into N; the zig-zag straightens into one forward arrow labelled ↠β. Toolkit row "answers" glows.',
    mo: ['M =β N: a zig-zag of steps, forwards and backwards.', 'Church–Rosser: M ↠ L and N ↠ L for some L.', 'N is a normal form, so it only reduces to itself: L ≡ N.', 'So if M =β N and N is a normal form, then M ↠β N.'],
    vo: "Being beta-equal allows steps backwards. But Church–Rosser gives a common reduct, and a normal form can only reduce to itself. So if a term is beta-equal to a normal form, it reduces to it.",
    why: 'Reduces the question to "what can Ω and ΔΔ reduce to?", which W2 answers.',
    svg: () => {
      const xs = [170, 280, 390, 500, 610, 720, 830], ys = [205, 175, 235, 175, 235, 175, 205];
      let zz = '';
      for (let i = 0; i < 6; i++) zz += i % 2 ? arr(xs[i + 1], ys[i + 1], xs[i] + 6, ys[i] + (ys[i] < ys[i + 1] ? 4 : -4), 'd', { h: 9, sw: 2 }) : arr(xs[i], ys[i], xs[i + 1] - 6, ys[i + 1] + (ys[i + 1] > ys[i] ? -4 : 4), 'd', { h: 9, sw: 2 });
      return tag(8) + strip('prove: Ω and ΔΔ are not β-equal to any normal form') + kit(4) +
        t(500, 145, 'M =β N: a zig-zag of steps, forwards and backwards', { a: 'middle', s: 15, c: 'd' }) +
        L(130, 212, 'M', 26, { a: 'middle' }) + L(870, 212, 'N', 26, { a: 'middle' }) + zz +
        frag(1, arr(145, 228, 482, 342, 'g', { dash: 1 }) + arr(855, 228, 518, 342, 'g', { dash: 1 }) + L(500, 368, 'L', 26, { a: 'middle' }) +
          t(500, 300, 'Church–Rosser: a common reduct L', { a: 'middle', s: 14, c: 'g' })) +
        frag(2, box(848, 186, 44, 36, 'g', { fo: 0.1 }) + t(870, 172, 'a normal form', { a: 'middle', s: 13, c: 'g' }) +
          t(500, 405, 'a normal form only reduces to itself, so L ≡ N', { a: 'middle', s: 15 })) +
        frag(3, t(500, 458, 'so if M =β N and N is a normal form, then M ↠β N', { a: 'middle', s: 19, c: 'g', w: 700 }));
    } });

  add({ s: 8, d: 38, ti: 'W: what the loopers reduce to', b: 'P8.W2, P8.T',
    tech: 'Left: the snake eats its tail once as Ω →β Ω plays. Right: three balloons inflate in turn as ΔΔ →β ΔΔΔ →β ΔΔΔΔ types in; the leftmost ΔΔ in each glows amber (the only redex). Both end with a red ✗ list.',
    mo: ['Ω: one redex, and it gives back Ω.', 'Ω\'s reducts: just Ω, not a normal form. ✗', 'ΔΔ: each step adds one more Δ.', 'Only the leftmost ΔΔ is a redex, and it never goes away. ✗', 'In plain words: if it\'s equal to an answer, it reduces to that answer, and these two never do.'],
    vo: "So we only have to check what each term reduces to. Omega has one redex, and it gives back omega. Nothing else. Delta-delta only ever grows by one more delta, and every one of those still has a redex. In plain words: if it's equal to an answer, it reduces to that answer, and these two never do.",
    why: 'Finishes the proof by listing every reduct, with the two looping motifs.',
    svg: () => tag(8) + strip('prove: Ω and ΔΔ are not β-equal to any normal form') + kit(4) + line(400, 130, 400, 470, 'k') +
      snake(200, 205, { r: 40 }) + L(200, 320, 'Ω  →β  Ω', 24, { a: 'middle' }) +
      frag(1, t(200, 362, 'one redex, and it gives back Ω', { a: 'middle', s: 14, c: 'd' }) + t(200, 405, 'reducts: { Ω }  ·  not a normal form  ✗', { a: 'middle', s: 15, c: 'r' })) +
      frag(2, balloon(600, 232, 0.7) + balloon(690, 232, 0.95) + balloon(800, 232, 1.2) + L(700, 320, 'ΔΔ  →β  ΔΔΔ  →β  ΔΔΔΔ  →β  …', 20, { a: 'middle' })) +
      frag(3, t(700, 362, 'only the leftmost ΔΔ is a redex; each step adds a Δ', { a: 'middle', s: 14, c: 'd' }) + t(700, 405, 'reducts: ΔΔ, ΔΔΔ, …  ·  every one has a redex  ✗', { a: 'middle', s: 15, c: 'r' })) +
      banner(4, "If it's equal to an answer, it reduces to that answer, and these two never do.") });

  /* ============ P9 · Strong normalisation splits ============ */
  add({ s: 9, d: 15, ti: 'Q: strong normalisation splits', b: 'P9.Q',
    tech: Q,
    mo: ['The question card: if MN is strongly normalising, then M and N are too.', 'Try it. The ring counts 4, 3, 2, 1.'],
    vo: "Problem nine. Prove that if M applied to N can't reduce forever, then neither M nor N can on its own. Try it. [4 s]",
    why: 'A short proof by contraposition, and a reminder that the converse fails.',
    svg: () => tag(9) + qcard('Prove:', t(485, 210, 'If MN is strongly normalising, then M and N are too.', { a: 'middle', s: 24, w: 700 }) +
      t(485, 270, 'strongly normalising: no reduction path goes on forever', { a: 'middle', s: 16, c: 'd' }), 260) + pause('Try it.') });

  add({ s: 9, d: 42, ti: 'W: carry the other part along', b: 'P9.W, P9.T',
    tech: 'An infinite path for M runs left to right with a trailing "⋯". A copy of it slides down with N attached on the right of every term; the arrows turn red. Same for N. The converse aside appears in a small red-outlined box.',
    mo: ['Turn it around: suppose M has an infinite path.', 'Carry N along on the right: MN runs forever too.', 'The same works when N runs forever.', 'So if MN can\'t run forever, neither can M or N.', 'The converse fails: λx. xx is a normal form, but (λx. xx)(λx. xx) is Ω.', 'In plain words: a term that can\'t run forever can\'t contain a part that can.'],
    vo: "Turn it around. If M could reduce forever, then M applied to N could too: just keep working on the M part. The same goes for N. So if M N can't run forever, neither can its parts. The reverse isn't true: two harmless halves can make omega. In plain words: a term that can't run forever can't contain a part that can.",
    why: 'The picture of "carrying N along" is the whole proof.',
    svg: () => tag(9) + strip('if MN is strongly normalising, then M and N are too') + kit(4) +
      t(80, 152, 'Turn it around: suppose M has an infinite path.', { s: 16 }) + L(80, 200, 'M₀  →β  M₁  →β  M₂  →β  ⋯', 22) +
      frag(1, L(80, 260, 'M₀N  →β  M₁N  →β  M₂N  →β  ⋯', 22, { ink: 'r' }) + t(500, 260, 'carry N along: MN runs forever too', { s: 14, c: 'r' })) +
      frag(2, L(80, 320, 'MN₀  →β  MN₁  →β  MN₂  →β  ⋯', 22, { ink: 'r' }) + t(500, 320, 'the same if N runs forever', { s: 14, c: 'r' })) +
      frag(3, t(80, 390, "So if MN can't run forever, neither can M or N.", { s: 17, c: 'g', w: 700 })) +
      frag(4, box(590, 368, 380, 100, 'r', { fo: 0.06 }) + t(606, 392, 'the converse fails', { s: 13, c: 'r', w: 700 }) +
        t(606, 418, 'λx. xx is a normal form on its own, but', { s: 14 }) + L(606, 448, '(λx. xx)(λx. xx) ≡ Ω', 16)) +
      banner(5, "A term that can't run forever can't contain a part that can.") });

  /* ============ P10 · Turing's fixed point ============ */
  add({ s: 10, d: 16, ti: "Q: Turing's fixed point", b: 'P10.Q',
    tech: Q,
    mo: ['The question card: U := λzx. x(zzx), Z := UU; show ZM ↠β M(ZM).', 'Try it. The ring counts 4, 3, 2, 1.'],
    vo: "Last one, problem ten. Show that Z of M reduces to M applied to Z of M, for any term M. That makes Z M a fixed point of M. Try it. [4 s]",
    why: 'Self-application at its most useful: a term that unfolds itself.',
    svg: () => tag(10) + qcard('Show that Z unfolds itself.', term(485, 170, 'U := λzx. x(zzx)', { s: 26, a: 'middle' }) + L(485, 215, 'Z := UU', 26, { a: 'middle' }) +
      L(485, 290, 'ZM ↠β M(ZM)', 32, { a: 'middle' }) + t(485, 335, 'for every term M; so ZM is a fixed point of M', { a: 'middle', s: 16, c: 'd' })) + pause('Try it.') });

  add({ s: 10, d: 42, ti: 'W: Z makes a copy of itself', b: 'P10.W, P10.T',
    tech: 'Binding wires on the first line show z and x bound. Step 1: U flies into both z holes (two copies), so UU reappears inside. Step 2: M flies into both x holes. The final UU is boxed and relabelled Z. Toolkit row "β-steps" glows.',
    mo: ['ZM ≡ UUM ≡ (λzx. x(zzx)) U M.', '→β (λx. x(UUx)) M: U fills both z holes (no renaming: U is closed).', '→β M(UUM): M fills both x holes.', '≡ M(ZM), since UU is Z.', "Turing's Z reduces straight to M(ZM); Curry's Y only meets M(YM) at a common reduct.", 'In plain words: self-application lets a term make a copy of itself.'],
    vo: "U gets a copy of itself as z, and rebuilds U U inside. Two steps later, Z M has become M applied to a fresh copy of Z M. This is Turing's fixed-point combinator. Unlike Curry's, it reduces directly to the unfolded form. In plain words: self-application lets a term make a copy of itself.",
    why: 'Two β-steps, each with an argument flying into two holes: the copying is the point.',
    svg: () => tag(10) + strip('U := λzx. x(zzx)    Z := UU    show  ZM ↠β M(ZM)') + kit(3) +
      term(80, 170, 'ZM  ≡  UUM  ≡  (λzx. x(zzx)) U M', { s: 22 }) +
      frag(1, cont(80, 230) + L(118, 230, '(λx. x(UUx)) M', 22) + jt(560, 230, 'z := U   (U has no free variables: no renaming)')) +
      frag(2, cont(80, 290) + L(118, 290, 'M(UUM)', 22, { hl: [[2, 4, 'a', 0.25]] }) + jt(560, 290, 'x := M')) +
      frag(3, L(80, 350, '≡', 22) + ans(118, 350, 'M(ZM)', 22) + jt(560, 350, 'UU is Z', 'g')) +
      frag(4, t(80, 410, "Turing's Z reduces straight to M(ZM).", { s: 14, c: 'd' }) +
        t(80, 434, "Curry's Y := λf. (λx. f(xx))(λx. f(xx)) only meets M(YM) at a common reduct.", { s: 14, c: 'd' })) +
      banner(5, 'Self-application lets a term make a copy of itself.') });

  /* ============ S11 · Outro ============ */
  add({ s: 11, d: 20, ti: 'Ten answers', b: 'S11',
    tech: 'The ten green answer boxes from the work frames shrink into a 5 × 2 grid, each ticking ✓ in turn. Then the line, then the title card with the ring as its logo (holds ~1.5 s).',
    mo: ['Ten ticks.', 'If one tripped you up, go back to its four seconds and try again.', 'Title card: Pause and Try.'],
    vo: "That's all ten. If one tripped you up, go back to its four seconds and try it again before watching the answer.",
    why: 'Closes on the habit the video is built around.',
    svg: () => [...Array(10)].map((_, i) => { const x = 85 + (i % 5) * 170, y = 120 + Math.floor(i / 5) * 84;
      return box(x, y, 150, 60, 'g', { fo: 0.1 }) + t(x + 60, y + 37, `Problem ${i + 1}`, { a: 'middle', s: 15 }) + t(x + 128, y + 38, '✓', { a: 'middle', s: 20, c: 'g', w: 800 }); }).join('') +
      frag(1, t(500, 340, 'Tripped up? Go back to its four seconds and try again.', { a: 'middle', s: 19, c: 'd' })) +
      frag(2, ring(290, 436, 4, { r: 24 }) + t(510, 452, 'Pause and Try', { a: 'middle', s: 46, w: 800 })) });

  let acc = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = acc; acc += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: acc };
})(typeof window !== 'undefined' ? window : globalThis);
