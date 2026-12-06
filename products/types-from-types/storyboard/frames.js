/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, stamp, card, idcard, check, g,
    term, brace, note, badge, shelf, rule, dtree, flags, star, tcard, grid, checklist, dial, machine, tower, code, spark } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Simple types in ninety seconds', fam: 'rc' },
    { id: 'S2', name: 'Type constructors', fam: 'tc' },
    { id: 'S3', name: 'Kinds', fam: 'ki' },
    { id: 'S4', name: 'The tower', fam: 'to' },
    { id: 'S5', name: 'No type without a derivation', fam: 'dv' },
    { id: 'S6', name: 'Weakening', fam: 'wk' },
    { id: 'S7', name: 'Forming types, on two floors', fam: 'fo' },
    { id: 'S8', name: 'Shortened derivations', fam: 'sh' },
    { id: 'S9', name: 'The conversion rule', fam: 'cv' },
    { id: 'S10', name: 'What carries over', fam: 'ok' },
    { id: 'S11', name: 'The wider world', fam: 'lg' },
    { id: 'S12', name: 'Outro', fam: 'in' },
  ];

  // running examples (OUTLINE.md)
  const SELF = 'λα : ∗. α → α';                       // the self-map constructor, of kind ∗ → ∗
  const TWO = 'λα : ∗. λβ : ∗. α → β';                // two inputs, ∗ → ∗ → ∗
  const TT = 'λα : ∗. λβ : ∗ → ∗. β(β α)';            // Twice, on types: ∗ → (∗ → ∗) → ∗
  const RED = '(λα : ∗. α → α) β';                    // the redex typed in S7 and converted in S9
  const RULES = [['(sort)', 'q'], ['(var)', 'd'], ['(weak)', 's'], ['(form)', 't'], ['(appl)', 'a'], ['(abst)', 'b'], ['(conv)', 'f']];
  const len = s => [...s].length;
  const idx = (src, ch, from = 0) => [...src].indexOf(ch, from);
  const at = (x, src, i, s, a = 'middle') => term.at(x, src, i, s, a);
  // a type-level expression (the whole string scanned as a type)
  const ty = (x, y, src, o = {}) => term(x, y, src, { type: true, ...o });
  // a small rule-name pill, centred on x
  const rp = (x, y, name, c, s = 15) => pill(x - pill.width(name, s) / 2, y, name, c, { s, h: 30 });
  // a row of rule pills centred on x
  const rrow = (x, y, list, s = 15, gap = 12) => {
    const W = list.map(([n]) => pill.width(n, s)), tot = W.reduce((a, b) => a + b, 0) + gap * (list.length - 1);
    let px = x - tot / 2;
    return list.map(([n, c], i) => { const el = pill(px, y, n, c, { s, h: 30 }); px += W[i] + gap; return el; }).join('');
  };
  // a red ✗ / green ✓ after a judgement
  const chip = (x, y, w, label, c, s = 16) => box(x, y, w, 32, c, { rx: 16, fo: 0.14 }) + term(x + w / 2, y + 22, label, { s, a: 'middle', wires: false, ink: c === 'd' || c === 's' ? 'i' : c });
  const no = (x, y, s = 20) => t(x, y, '✗', { s, c: 'r', w: 800 });
  const yes = (x, y, s = 20) => t(x, y, '✓', { s, c: 'g', w: 800 });

  const F = [];
  const add = f => F.push(f);

  /* ============ S0 · Cold open ============ */
  add({ s: 0, d: 30, ti: 'One shape, many types', b: 'S0.1',
    tech: 'Three lilac type badges slide in along the top. Their left and right halves light in matching pairs (same tint under both halves), and a dashed ghost template ♦ → ♦ lifts off them. Bottom left: a small code card, List<T>, with List nat and List bool marked ✓ as types and a bare List marked ✗. Bottom right: the template turns into a Type Machine (lilac box, rose ∗ hopper on top, ∗ chute on the right) printed with λα : ∗. α → α. A β card drops into the hopper and β → β rolls out; then γ → γ and (γ → β) → (γ → β) roll out underneath.',
    mo: ['Three types: β → β, γ → γ, (γ → β) → (γ → β).', 'Their halves light in matching pairs. A template lifts off: ♦ → ♦, the same type on both sides.', 'The same idea as List<T>: List nat is a type, List bool is a type, but List on its own is not.', 'The template becomes a machine, λα : ∗. α → α. Feed it β, and β → β rolls out.', 'Feed it γ, then γ → β: out come the other two. A type constructor.'],
    vo: "These three types have the same shape: something, arrow, the same something. If you've written generic code, you've met this idea. List of T is a type for every T, but List on its own isn't a type: nothing is just a List. Give it a type, and out comes one. So here is a machine for this shape. Feed it beta, and beta to beta rolls out. Feed it gamma, and you get gamma to gamma. A function that takes a type and returns a type: a type constructor.",
    why: 'Opens on something every programmer has used (List<T>) and shows the new object, a function on types, before any formalism.',
    svg: () => {
      const B = [['β → β', 170], ['γ → γ', 430], ['(γ → β) → (γ → β)', 750]];
      const tint = (x, src, a, b, c) => { const s = 22, x0 = x - (badge.w(src, s)) / 2 + s * 0.65; return `<rect x="${x0 + a * s * 0.6 - 2}" y="98" width="${(b - a) * s * 0.6 + 4}" height="6" rx="3" fill="${D.col(c)}" opacity=".8"/>`; };
      return B.map(([src, x]) => badge(x, 70, src, { s: 22 })).join('') +
        frag(1, tint(170, 'β → β', 0, 1, 'f') + tint(170, 'β → β', 4, 5, 'f') + tint(430, 'γ → γ', 0, 1, 'f') + tint(430, 'γ → γ', 4, 5, 'f') +
          tint(750, '(γ → β) → (γ → β)', 0, 7, 'f') + tint(750, '(γ → β) → (γ → β)', 10, 17, 'f') +
          box(400, 132, 200, 52, 'f', { fo: 0.06, dash: 1 }) + t(500, 167, '♦ → ♦', { a: 'middle', s: 30, c: 'f', w: 700, m: 1 }) +
          t(500, 205, 'the same type on both sides of the arrow', { a: 'middle', s: 14, c: 'd' })) +
        frag(2, code(60, 262, ['i|List<T>', 'd|', 't|List<nat>    a type  ✓', 't|List<bool>   a type  ✓', 'r|List         not a type'], { s: 17, title: 'in generic code' })) +
        frag(3, machine(620, 330, { src: SELF, ins: ['∗'], out: '∗', feed: ['β'], res: 'β → β', lab: 'a type constructor: a function from types to types', lc: 'f' })) +
        frag(4, ty(845, 445, 'γ → γ', { s: 17, a: 'middle' }) + ty(845, 480, '(γ → β) → (γ → β)', { s: 17, a: 'middle' }) +
          t(560, 462, 'feed γ, then γ → β:', { s: 14, c: 'd' }));
    } });

  add({ s: 0, d: 24, ti: 'Three questions', b: 'S0.2',
    tech: 'The Dependency Grid (recurring motif): rows terms / types, columns on terms / on types. Top-left (terms on terms) is lit blue from the start. Bottom-right (types on types) lights teal on cue, diagonally opposite. Top-right carries a faint caption, bottom-left a faint "?". Then three question cards drop in. Then the seven rule pills, in their rule colours.',
    mo: ['The Dependency Grid: terms depending on terms is lit.', 'Types depending on types lights up, diagonally across.', 'Three questions: what is a machine\'s type? Who checks that a type is well formed? When a type computes, is it the same type?', 'The answer, in brief: a tower of levels, and seven rules.'],
    vo: "Ordinary functions are terms that depend on terms. Type constructors are types that depend on types. And letting types compute raises three questions. If a machine makes types, what is its type? Once types can be built in endless ways, who checks that a type is well formed? And when a type computes to another, are they the same type? Answering them takes a tower of levels and seven rules.",
    why: 'States the three questions the video answers, so every later section has a reason to exist. The grid returns in S1, S11 and the outro.',
    svg: () => grid(286, 60, { lit: ['tt', 'yy'], faint: ['ty', 'yt'], f: { yy: 1 }, cap: { ty: 'a separate extension' }, tags: { tt: 'ordinary functions', yy: 'type constructors' } }) +
      frag(2, [['What is a machine\'s type?', 40], ['Who checks a type\nis well formed?', 355], ['When a type computes,\nis it the same type?', 670]].map(([q, x], i) =>
        box(x, 240, 290, 92, 'a', { fo: 0.07 }) + t(x + 20, 282 - (q.includes('\n') ? 12 : 0), q, { s: 18, w: 600 }) + t(x + 268, 268, `${i + 1}`, { s: 15, c: 'a', w: 800, a: 'end' })).join('')) +
      frag(3, t(500, 392, 'the answers: a tower of levels, and seven rules', { a: 'middle', s: 16, c: 'd' }) + rrow(500, 412, RULES, 15)) });

  /* ============ S1 · Simple types in ninety seconds ============ */
  add({ s: 1, d: 25, ti: 'Terms, types, judgements', b: 'S1.1',
    tech: 'Self-contained recap, no callbacks. Three example types type themselves in, lilac. Then the three ways to build a term, as three small cards. Then a judgement assembles with three braces (context / term / type); the context part sits on a faint slate band, planting the shelf.',
    mo: ['Types: type variables and one arrow. α, α → β, (α → β) → α.', 'Terms: a variable, an application MN, a function λx : A. M whose binder carries its type.', 'A judgement: in this context, this term has this type.'],
    vo: "First, a quick recap of simple types. Types are built from type variables with one arrow: alpha to beta is the type of functions from alpha to beta. Terms are variables, applications, and functions, and every function says the type of its input. A judgement says: in this context, this term has this type. The context lists the types of the free variables.",
    why: 'The video is standalone: the viewer gets exactly the simply typed machinery that λω generalises, and nothing more.',
    svg: () => {
      const J = 'x : α → β, y : α ⊢ x y : β', s = 28, a = i => at(500, J, i, s);
      return [['α', 260], ['α → β', 500], ['(α → β) → α', 740]].map(([v, x]) => ty(x, 80, v, { s: 30, a: 'middle' })).join('') +
        t(500, 118, 'types: type variables and one arrow', { a: 'middle', s: 15, c: 'd' }) +
        frag(1, [['variable', 'x', 'd'], ['application', 'M N', 'a'], ['function', 'λx : A. M', 'b']].map(([nm, ex, c], i) =>
          box(170 + i * 230, 150, 200, 86, c, { fo: 0.1 }) + t(270 + i * 230, 176, nm, { a: 'middle', s: 14, c, w: 700 }) + term(270 + i * 230, 218, ex, { s: 22, a: 'middle', wires: false })).join('')) +
        frag(2, `<rect x="${a(0) - 14}" y="${300}" width="${a(idx(J, '⊢')) - a(0) - 8}" height="46" rx="8" fill="#232833"/>` + term(500, 332, J, { s, a: 'middle' }) +
          brace(a(0) - 8, a(idx(J, '⊢') - 2) + 8, 364, 'context', 's') + brace(a(idx(J, '⊢') + 2) - 8, a(idx(J, 'y', 15)) + 8, 364, 'term', 'i') +
          brace(a(len(J) - 1) - 12, a(len(J) - 1) + 12, 364, 'type', 't') + t(500, 440, '"in this context, this term has this type"', { a: 'middle', s: 16, c: 'd' }));
    } });

  add({ s: 1, d: 33, ti: 'Three rules, and flags', b: 'S1.2',
    tech: 'The Rule Wall starts: three rule cards stacked on the left, popping in their colours (grey var, amber appl, blue abst). In (abst), the x : A tag visibly leaves the premiss context and lands as the λ annotation. Right: a small flag derivation, flags rising and poles drawing down.',
    mo: ['(var): a variable has the type its declaration says.', '(appl): a function from A to B applied to an A gives a B. The plug test.', '(abst): the declaration x : A moves off the context and into the λ.', 'Flag notation: each declaration is a flag; its pole runs down beside the lines that may use it.'],
    vo: "Three rules. The variable rule: a variable has the type its declaration says. The application rule: a function from A to B, applied to an A, gives a B. The abstraction rule: if M has type B assuming x has type A, then lambda x, M is a function from A to B, and the assumption moves into the lambda. Derivations are written with flags: each declaration is a flag, and its pole runs down beside every line that may use it.",
    why: 'These are the rules λω rewrites and extends; flags are the notation of every derivation in S5–S9.',
    svg: () => rule(230, 105, '(var)', [], 'Γ ⊢ x : A', 'd', { s: 16, side: 'if x : A is in Γ' }) +
      frag(1, rule(230, 225, '(appl)', ['Γ ⊢ M : A → B', 'Γ ⊢ N : A'], 'Γ ⊢ MN : B', 'a', { s: 16 })) +
      frag(2, rule(230, 345, '(abst)', ['Γ, x : A ⊢ M : B'], 'Γ ⊢ λx : A. M : A → B', 'b', { s: 16 }) +
        t(230, 390, 'the declaration moves into the λ', { a: 'middle', s: 13, c: 'b' })) +
      frag(3, flags(560, 110, [{ flag: 'y : α → β', n: '(a)' }, { flag: 'z : α', n: '(b)' }, { line: 'yz : β', n: '(1)' }, { close: 1 },
        { line: 'λz : α. yz : α → β', n: '(2)' }, { close: 1 }, { line: 'λy : α → β. λz : α. yz : (α → β) → α → β', n: '(3)' }], { s: 14, lh: 38 }) +
        t(560, 400, 'flags: each pole runs beside the lines that may use it', { s: 13, c: 's' })) });

  add({ s: 1, d: 30, ti: 'Computing, and a fixed set of types', b: 'S1.3',
    tech: 'Top: a β-reduction with its binding wire; the argument y flows along the wire into the x. Under both sides, matching lilac badges with a green "same type" link (Subject Reduction). Bottom left: a lilac box "the types", a fixed list handed in from outside, with a small stamp "given". Bottom right: the Dependency Grid, small, one cell lit. Last caption: "remember this one".',
    mo: ['β-reduction: (λx : α. f x) y →β f y. The argument flows into every x.', 'Subject Reduction: computing never changes the type. Both sides: β.', 'In simple types, the types are a fixed set, handed in from outside: any arrow expression is a type, no questions asked.', 'The grid: only terms depending on terms. Remember the fixed set: it is about to stop being true.'],
    vo: "Computing is beta-reduction: feed a function an argument, and the argument flows into every x. Subject Reduction says computing never changes a type: both sides here are betas. And one more thing, easy to miss. In simple types, the set of types is fixed in advance. Any arrow expression is a type, no questions asked. Remember that last point. It's about to stop being true.",
    why: 'Plants the two facts λω changes: β now also happens inside types, and types are no longer a fixed set.',
    svg: () => {
      const L = '(λx : α. f x) y', R = 'f y';
      return term(360, 90, L, { s: 28, a: 'middle' }) + t(560, 90, '→β', { a: 'middle', s: 26, c: 'a', w: 700, m: 1 }) + term(660, 90, R, { s: 28, a: 'middle' }) +
        t(500, 140, 'in context f : α → β, y : α', { a: 'middle', s: 14, c: 's' }) +
        frag(1, badge(360, 182, 'β', { s: 18 }) + badge(660, 182, 'β', { s: 18 }) + line(385, 182, 635, 182, 'g', { dash: 1 }) +
          t(510, 214, 'Subject Reduction: computing never changes the type', { a: 'middle', s: 14, c: 'g' })) +
        frag(2, box(60, 270, 430, 190, 't', { fo: 0.06 }) + t(80, 298, 'the types: a fixed set, given in advance', { s: 15, c: 't', w: 700 }) +
          ty(80, 340, 'α    β    γ    α → β', { s: 20 }) + ty(80, 378, '(α → β) → γ    β → β → α    …', { s: 20 }) +
          t(80, 430, 'any arrow expression is a type, no questions asked', { s: 14, c: 'd' })) +
        frag(3, grid(560, 300, { lit: ['tt'], faint: [], cw: 140, ch: 56 }) + t(560, 470, 'remember the fixed set: it is about to go', { s: 14, c: 'r' }));
    } });

  /* ============ S2 · Type constructors ============ */
  add({ s: 2, d: 40, ti: 'A function that returns a type', b: 'S2.1',
    tech: 'Top left: the type α → α grows a teal λα : ∗. on its front; its teal type wire runs below the text into both α\'s. Braces: "takes a type α" / "returns the type α → α". Top right: the Type Machine with the same constructor printed on it. Then three type-level β-reductions type in, one per cue, each with the teal wire carrying the argument into the α\'s; each time the matching card drops into the machine\'s hopper (only the β one is drawn).',
    mo: ['α → α is a type. Abstract it over α: λα : ∗. α → α. Not a type: a machine that makes types.', 'Feed it β: (λα : ∗. α → α) β →β β → β.', 'Feed it γ: you get γ → γ.', 'Feed it γ → β: you get (γ → β) → (γ → β).', 'β-reduction, one level up: the type flows into every α.'],
    vo: "Take the type alpha to alpha, and abstract over alpha. The result, lambda alpha, alpha to alpha, isn't a type. Nothing has this as its type. It's a machine that makes types. Feed it beta and compute: beta flows into both alphas, and you get beta to beta. Feed it gamma, and you get gamma to gamma. Feed it a whole arrow type, and you get that arrow type, arrow itself. It's ordinary beta-reduction, one level up.",
    why: 'The central object of the video, drawn three ways at once: as notation, as a machine, and as computation.',
    svg: () => {
      const s = 30, a = i => at(260, SELF, i, s);
      return term(260, 110, SELF, { s, a: 'middle' }) +
        brace(a(0) - 12, a(5) + 12, 140, 'takes a type α', 'f') + brace(a(8) - 12, a(12) + 12, 140, 'returns α → α', 't') +
        t(260, 214, 'not a type: a machine that makes types', { a: 'middle', s: 15, c: 'd' }) +
        machine(720, 90, { src: SELF, ins: ['∗'], out: '∗', only: 'base' }) +
        frag(1, machine(720, 90, { src: SELF, ins: ['∗'], out: '∗', feed: ['β'], res: 'β → β', only: 'feed' }) +
          ty(60, 290, '(λα : ∗. α → α) β  →β  β → β', { s: 21 })) +
        frag(2, ty(60, 345, '(λα : ∗. α → α) γ  →β  γ → γ', { s: 21 })) +
        frag(3, ty(60, 400, '(λα : ∗. α → α)(γ → β)  →β  (γ → β) → (γ → β)', { s: 21 })) +
        frag(4, t(60, 470, 'β-reduction, one level up: the argument type flows into every α', { s: 16, c: 'f', w: 600 }));
    } });

  add({ s: 2, d: 20, ti: 'More inputs', b: 'S2.2',
    tech: 'A machine with two hoppers, λα : ∗. λβ : ∗. α → β, each hopper with its own teal wire. nat and bool drop in together; nat → bool rolls out. The reduction line types in under it. A small caption: Map<K, V>, and the function type itself.',
    mo: ['A machine with two hoppers: λα : ∗. λβ : ∗. α → β.', 'Feed it nat and bool: out comes nat → bool. (λα : ∗. λβ : ∗. α → β) nat bool ↠β nat → bool.', 'Like Map<K, V>: a type built from two types.'],
    vo: "Machines can take more than one type. This one takes two, alpha and beta, and builds the function type between them. Feed it nat and bool, and out comes nat to bool. Two type parameters, like a map from keys to values.",
    why: 'Shows multi-argument constructors early, because their kinds (∗ → ∗ → ∗) set up the kind grammar in S3.',
    svg: () => machine(420, 180, { src: TWO, ins: ['∗', '∗'], out: '∗', only: 'base' }) + t(420, 290, 'two inputs, one type out', { a: 'middle', s: 13, c: 'd' }) +
      frag(1, machine(420, 180, { src: TWO, ins: ['∗', '∗'], out: '∗', feed: ['nat', 'bool'], res: 'nat → bool', only: 'feed' }) +
        ty(500, 360, '(λα : ∗. λβ : ∗. α → β) nat bool  ↠β  nat → bool', { s: 21, a: 'middle' })) +
      frag(2, code(330, 410, ['t|Map<K, V>'], { s: 18 }) + t(500, 442, 'a type built from two types', { s: 15, c: 'd' })) });

  add({ s: 2, d: 38, ti: 'What type does a machine have?', b: 'S2.3',
    tech: 'Two facts on the left, each with a rose ∗: α : ∗ ("α is a type") and α → α : ∗. Then the big judgement λα : ∗. α → α : ∗ → ∗, with braces under the kind: "a type in" / "a type out". Then the two-input machine\'s kind ∗ → (∗ → ∗). Right: a small empty machine (no printing), its hopper labelled ∗ and its chute labelled ∗, with the caption "∗ → ∗: the type of a machine".',
    mo: ['Two facts: α is a type, α : ∗. And α → α is a type, α → α : ∗.', 'So the machine takes a ∗ and returns a ∗: λα : ∗. α → α : ∗ → ∗.', 'Two inputs: λα : ∗. λβ : ∗. α → β : ∗ → (∗ → ∗).', '∗ → ∗ is a new super-type: the type of a machine that turns one type into another.'],
    vo: "So what is the type of a machine? Alpha is a type: alpha, star. Alpha to alpha is a type too. So lambda alpha, alpha to alpha takes something of type star and returns something of type star. Its type is star to star. The two-input machine has type star to star to star. Star was the type of all types. Now we need more super-types like it: star to star is the type of a machine that turns one type into another.",
    why: 'Answers the first question of S0.2 and introduces the rose colour for the new level before it is named.',
    svg: () => {
      const J = SELF + ' : ∗ → ∗', s = 28, a = i => at(400, J, i, s);
      return ty(80, 80, 'α : ∗', { s: 24 }) + t(200, 80, 'α is a type', { s: 15, c: 'd' }) +
        ty(400, 80, 'α → α : ∗', { s: 24 }) + t(580, 80, 'α → α is a type', { s: 15, c: 'd' }) +
        frag(1, term(400, 200, J, { s, a: 'middle' }) + brace(a(16) - 10, a(16) + 10, 230, 'a type in', 'q', { s: 13 }) +
          brace(a(20) - 10, a(20) + 10, 230, 'a type out', 'q', { s: 13 })) +
        frag(2, term(400, 340, TWO + ' : ∗ → (∗ → ∗)', { s: 24, a: 'middle' }) + t(400, 395, 'two types in, a type out', { a: 'middle', s: 14, c: 'd' })) +
        frag(3, machine(850, 230, { ins: ['∗'], out: '∗', w: 130 }) + t(850, 330, '∗ → ∗', { a: 'middle', s: 22, c: 'q', w: 700, m: 1 }) +
          t(850, 358, 'the type of a machine', { a: 'middle', s: 14, c: 'q' }) +
          t(500, 460, 'star was the type of all types; now we need more super-types like it', { a: 'middle', s: 16, c: 'd' }));
    } });

  /* ============ S3 · Kinds ============ */
  add({ s: 3, d: 30, ti: 'Kinds', b: 'S3.1',
    tech: 'The grammar of kinds in rose: K = ∗ | K → K. Then the grouping note (right-associative), with the bracket appearing around ∗ → ∗. Then a gallery of six kind cards in two rows, rose outlines, each with a small machine icon showing its hoppers (∗ = star, ∗ → ∗ = tiny machine).',
    mo: ['These super-types are called kinds: K = ∗ | K → K.', 'They group to the right, like arrow types: ∗ → ∗ → ∗ means ∗ → (∗ → ∗).', 'A gallery: ∗, ∗ → ∗, ∗ → ∗ → ∗, (∗ → ∗) → ∗, (∗ → ∗) → ∗ → ∗, ∗ → (∗ → ∗) → ∗.', 'Kinds are the types of type constructors.'],
    vo: "These super-types are called kinds. A kind is either star, or an arrow between kinds. They group to the right, just like arrow types: star to star to star means star to, star to star. Here are a few: star, star to star, star to star to star, and kinds with a star to star on the left, for machines that take machines. Kinds are the types of type constructors.",
    why: 'Names the level-3 objects once, with a gallery that later frames can point at.',
    svg: () => t(500, 90, 'K = ∗ | K → K', { a: 'middle', s: 40, c: 'q', w: 700, m: 1 }) + t(500, 130, 'a kind is ∗, or an arrow between kinds', { a: 'middle', s: 15, c: 'd' }) +
      frag(1, ty(500, 190, '∗ → ∗ → ∗   means   ∗ → (∗ → ∗)', { s: 22, a: 'middle' })) +
      frag(2, [['∗', 190, 270], ['∗ → ∗', 500, 270], ['∗ → ∗ → ∗', 810, 270], ['(∗ → ∗) → ∗', 190, 360], ['(∗ → ∗) → ∗ → ∗', 500, 360], ['∗ → (∗ → ∗) → ∗', 810, 360]].map(([k, x, y]) =>
        box(x - 130, y - 30, 260, 56, 'q', { fo: 0.07 }) + ty(x, y + 7, k, { s: 20, a: 'middle' })).join('')) +
      frag(3, t(500, 460, 'kinds are the types of type constructors', { a: 'middle', s: 18, c: 'q', w: 600 })) });

  add({ s: 3, d: 45, ti: 'Variables that are machines', b: 'S3.2',
    tech: 'Left: the context shelf with γ : ∗ and α : ∗ → ∗ (an unknown machine). Right column: α γ : ∗ types in. Then λα : ∗ → ∗. α γ : (∗ → ∗) → ∗, and below it a Type Machine whose hopper is machine-shaped (a tiny machine icon, kind ∗ → ∗). The identity on types, λβ : ∗. β, drops in as a card; γ rolls out, and the reduction line types in. Last: λα : ∗ → ∗. α, which passes a machine straight through, and the Haskell caption.',
    mo: ['A variable can be a machine: α : ∗ → ∗, an unknown machine, next to γ : ∗.', 'An unknown machine applied to a type gives a type: α γ : ∗.', 'Abstract over the machine: λα : ∗ → ∗. α γ : (∗ → ∗) → ∗. Its hopper takes a machine.', 'Feed it the identity on types, λβ : ∗. β. The result has kind ∗, and computes to γ.', 'λα : ∗ → ∗. α : (∗ → ∗) → (∗ → ∗) passes a machine straight through. Code that works for any container.'],
    vo: "If kinds are types of a sort, then there can be variables of any kind. Here alpha has kind star to star: an unknown machine. Apply it to gamma, a type, and you get a type. Now abstract over the machine itself. Lambda alpha of kind star to star, alpha gamma. Its hopper takes a machine, and its kind is: star to star, to star. Feed it the simplest machine there is, the identity on types, and it computes to gamma. In Haskell, this is how you write code that works for any container: lists, optional values, trees. The container itself is the parameter.",
    why: 'Higher kinds are where λω goes beyond "generics"; the machine-shaped hopper makes (∗ → ∗) → ∗ visible.',
    svg: () => shelf(40, 40, 220, ['γ : ∗', 'α : ∗ → ∗']) + t(150, 150, 'α: an unknown machine', { a: 'middle', s: 13, c: 'd' }) +
      frag(1, term(330, 85, 'α γ : ∗', { s: 22 }) + t(470, 85, 'a machine applied to a type: a type', { s: 14, c: 'd' })) +
      frag(2, term(330, 160, 'λα : ∗ → ∗. α γ : (∗ → ∗) → ∗', { s: 22 }) + machine(150, 330, { ins: ['∗ → ∗'], out: '∗', w: 170, only: 'base', lab: 'a hopper that takes a machine' })) +
      frag(3, machine(150, 330, { ins: ['∗ → ∗'], out: '∗', w: 170, feed: ['λβ : ∗. β'], res: 'γ', only: 'feed' }) +
        term(400, 260, '(λα : ∗ → ∗. α γ)(λβ : ∗. β) : ∗', { s: 20 }) + ty(400, 300, '(λα : ∗ → ∗. α γ)(λβ : ∗. β)  ↠β  γ', { s: 20 })) +
      frag(4, term(400, 395, 'λα : ∗ → ∗. α : (∗ → ∗) → (∗ → ∗)', { s: 20 }) + t(400, 445, 'passes a machine straight through', { s: 14, c: 'd' }) +
        t(500, 492, 'in Haskell: code that works for any container. The container itself is the parameter.', { a: 'middle', s: 15, c: 'f' })) });

  add({ s: 3, d: 30, ti: 'Twice, on types', b: 'S3.3',
    tech: 'Top: T ≡ λα : ∗. λβ : ∗ → ∗. β(β α), large, teal wires below; its kind on the next line. Then a two-hopper machine (a star hopper and a machine-shaped hopper) with a context shelf on the right declaring nat : ∗ and List : ∗ → ∗. nat and List drop in; List (List nat) rolls out. Last: the identity machine twice changes nothing.',
    mo: ['T takes a type and a machine, and runs the machine twice: λα : ∗. λβ : ∗ → ∗. β(β α), of kind ∗ → (∗ → ∗) → ∗.', 'Feed it nat and List: T nat List ↠β List (List nat), a list of lists of numbers.', 'Feed it nat and the identity machine: T nat (λγ : ∗. γ) ↠β nat. Twice nothing is nothing.'],
    vo: "Here's a machine that takes a type and a machine, and runs the machine twice. Its kind is star, to star to star, to star. Feed it nat and List, and out comes a list of lists of numbers. Feed it the identity machine instead, and you get nat back: running it twice changes nothing.",
    why: 'A memorable worked example that mixes both input kinds; it is reused in the S4 pause and in S11.',
    svg: () => term(500, 80, 'T ≡ ' + TT, { s: 28, a: 'middle' }) + t(500, 140, 'T  :  ∗ → (∗ → ∗) → ∗', { a: 'middle', s: 22, c: 'q', w: 600, m: 1 }) +
      frag(1, machine(330, 300, { ins: ['∗', '∗ → ∗'], out: '∗', w: 240, feed: ['nat', 'List'], res: 'List (List nat)' }) +
        shelf(760, 200, 200, ['nat : ∗', 'List : ∗ → ∗']) + ty(330, 410, 'T nat List  ↠β  List (List nat)', { s: 20, a: 'middle', plain: [[0, 1]] })) +
      frag(2, term(500, 480, 'T nat (λγ : ∗. γ)  ↠β  nat', { s: 22, a: 'middle' }) + t(500, 515, 'the identity machine, twice: nothing changes', { a: 'middle', s: 14, c: 'd' })) });

  /* ============ S4 · The tower ============ */
  add({ s: 4, d: 40, ti: 'A type for the kinds', b: 'S4.1',
    tech: 'Left: "∗ → ∗ : ?" and the answer □ ("box") popping in rose; three kinds each get ": □". Then the two sorts as pills. Right: the Level Tower builds floor by floor from the bottom: 1 terms, 2 types and constructors, 3 kinds, 4 □. Then two judgement chains climb it as arrows: t : nat : ∗ : □, and List : ∗ → ∗ : □ (starting on floor 2). Last: a red dashed "no term" slot on floor 1 under List.',
    mo: ['What is the type of a kind? A new symbol, □, "box": ∗ : □, ∗ → ∗ : □, (∗ → ∗) → ∗ : □.', 'The two sorts: ∗ and □. The letter s stands for either.', 'The Level Tower: 1 terms, 2 types and constructors, 3 kinds, 4 □.', 'Chains climb it, one floor per colon: t : nat : ∗ : □, and List : ∗ → ∗ : □.', 'No term has type List: a proper constructor has no inhabitants. Only List nat does.'],
    vo: "And what is the type of star to star? One more symbol: box, the type of all kinds. Star has type box, and so does every other kind. Star and box are called the sorts, and the letter s will stand for either one. So now there are four levels. Terms, then types and type constructors, then kinds, then box alone. A judgement climbs one floor per colon: a term, its type, star, box. A machine like List starts one floor up: nothing has type List, only List of something.",
    why: 'The tower is the mental model for the rest of the video: rules that "work on two floors" only make sense once the floors are drawn.',
    svg: () => {
      const Y = n => tower.y(70, n, 96);
      return ty(70, 80, '∗ → ∗ : ?', { s: 26 }) +
        ty(70, 132, '□', { s: 22 }) + t(96, 130, '"box": the type of all kinds', { s: 15, c: 'q', w: 700 }) +
        ['∗ : □', '∗ → ∗ : □', '(∗ → ∗) → ∗ : □'].map((k, i) => ty(70, 180 + i * 42, k, { s: 22 })).join('') +
        frag(1, t(70, 330, 'the two sorts:', { s: 15, c: 'q', w: 700 }) + chip(190, 310, 60, '∗', 'q', 20) + chip(262, 310, 60, '□', 'q', 20) + t(70, 380, 's stands for either sort', { s: 15, c: 'q' })) +
        frag(2, tower(470, 70, { w: 490, fh: 96 })) +
        frag(3, term(700, Y(1), 't', { s: 22, a: 'middle', wires: false }) + ty(700, Y(2), 'nat', { s: 22, a: 'middle' }) + ty(700, Y(3), '∗', { s: 22, a: 'middle' }) +
          ty(790, Y(4), '□', { s: 24, a: 'middle' }) + arr(700, Y(1) - 22, 700, Y(2) + 8, 'i') + arr(700, Y(2) - 22, 700, Y(3) + 8, 't') + arr(708, Y(3) - 20, 778, Y(4) + 6, 'q') +
          ty(880, Y(2), 'List', { s: 22, a: 'middle' }) + ty(880, Y(3), '∗ → ∗', { s: 22, a: 'middle' }) + arr(880, Y(2) - 22, 880, Y(3) + 8, 't') + arr(870, Y(3) - 20, 804, Y(4) + 6, 'q')) +
        frag(4, box(820, Y(1) - 26, 120, 38, 'r', { fo: 0.05, dash: 1 }) + t(880, Y(1) - 1, 'no term', { a: 'middle', s: 14, c: 'r', w: 700 }) +
          t(70, 470, 'a proper constructor has no inhabitants:\nnothing has type List, only List nat', { s: 15, c: 'd' }));
    } });

  add({ s: 4, d: 24, ti: 'The roof', b: 'S4.2',
    tech: 'The tower, small, on the left, with a roof line over floor 4. Right: "□ : ?" and "M → □ : ?" with red ✗. Below, the reason as a row of chips: the subject of every rule\'s conclusion (∗, x, A → B, MN, λx : A. M, or a subject passed through), none of them □.',
    mo: ['Is there anything above □? □ : ? has no answer. Neither does M → □ : ?.', 'Why: every rule concludes about ∗, a variable, an arrow, an application, a λ, or passes a subject through. Never □.', 'Four floors, and a roof.'],
    vo: "Is there a floor above box? No. No judgement ever gives box a type, and so nothing like M to box is ever a kind either. The reason is short: every rule concludes something about star, a variable, an arrow, an application or a lambda, or passes along a subject it already had. None of them is box. Four floors, and a roof.",
    why: 'Closes the tower so viewers do not expect an infinite regress (and answers a question they will have).',
    svg: () => tower(40, 70, { w: 300, fh: 80 }) + `<path d="M30 70 L190 30 L350 70" fill="none" stroke="${D.col('q')}" stroke-width="3" stroke-linejoin="round"/>` +
      ty(500, 120, '□ : ?', { s: 30 }) + no(620, 120, 30) + ty(500, 190, 'M → □ : ?', { s: 30 }) + no(700, 190, 30) +
      frag(1, t(400, 280, 'what every rule concludes about:', { s: 15, c: 'd' }) +
        [['∗', 'q'], ['x', 'd'], ['A → B', 't'], ['M N', 'a'], ['λx : A. M', 'b']].map(([l, c], i) =>
          chip(400 + (i % 3) * 190, 300 + Math.floor(i / 3) * 46, 170, l, c)).join('') + pill(780, 346, 'passed through', 's', { s: 15, w: 170 }) +
        t(400, 420, 'never', { s: 20, c: 'r', w: 800 }) + ty(470, 421, '□', { s: 22 })) +
      frag(2, t(670, 480, 'four floors, and a roof', { a: 'middle', s: 22, c: 'q', w: 700 })) });

  add({ s: 4, d: 30, ti: 'Pause and try: what kind?', b: 'S4.3',
    tech: 'Three cards, each with an expression and an empty rose answer slot. A 3-2-1 ring counts down (needs about 3 s of real silence; see Appendix C). Answers drop into the slots one by one, each followed by a small floor badge (3 for kinds, 4 for □).',
    mo: ['Pause and try: what kind (or sort) is each?', 'Pause: 3, 2, 1.', 'λα : ∗ → ∗. α : (∗ → ∗) → (∗ → ∗).', 'λα : ∗. λβ : ∗ → ∗. β(β α) : ∗ → (∗ → ∗) → ∗.', '(∗ → ∗) → ∗ is a kind, so its type is □.'],
    vo: "Your turn. What is the kind of each of these? The first passes a machine through. The second is our twice machine. And the third is itself a kind. Pause the video and work them out. ... The first is star to star, to star to star. The second: star, to star to star, to star. And the third is a kind, so its type is box.",
    why: 'Active recall right after the tower is introduced; the third item checks the floor model rather than the kind grammar.',
    svg: () => {
      const Q = [['λα : ∗ → ∗. α', '(∗ → ∗) → (∗ → ∗)', '3'], [TT, '∗ → (∗ → ∗) → ∗', '3'], ['(∗ → ∗) → ∗', '□', '4']];
      return t(500, 60, 'what kind (or sort) is each?', { a: 'middle', s: 20, w: 700 }) +
        Q.map(([e, k], i) => box(60, 100 + i * 105, 880, 80, 'k', { fo: 0.04 }) + term(90, 150 + i * 105, e + ' :', { s: 22 }) +
          box(600, 116 + i * 105, 270, 48, 'q', { fo: 0.04, dash: 1 })).join('') +
        frag(1, `<circle cx="920" cy="470" r="34" fill="none" stroke="${D.col('a')}" stroke-width="5" stroke-dasharray="160 54"/>` + t(920, 482, '3', { a: 'middle', s: 32, c: 'a', w: 800 }) +
          t(860, 482, 'pause', { a: 'end', s: 16, c: 'a', w: 700 })) +
        Q.map(([, k, fl], i) => frag(i + 2, ty(735, 148 + i * 105, k, { s: 21, a: 'middle' }) + pill(882, 126 + i * 105, fl, 'q', { s: 13, w: 34, h: 28 }))).join('');
    } });

  /* ============ S5 · No type without a derivation ============ */
  add({ s: 5, d: 30, ti: 'The list of types is gone', b: 'S5.1',
    tech: 'Left: the fixed lilac box of types from S1 returns, then crumbles (fade, slight drop) with a red "gone" stamp. Right: the junk expression (λα : ∗. α → α)(λβ : ∗. β), as a machine whose ∗ hopper is fed a machine card: the hopper jams red. Bottom: the new principle as two judgement templates: Γ ⊢ A : ∗ ("A is a type") and Γ ⊢ K : □ ("K is a kind"), both with a green "derive it" tick.',
    mo: ['In simple types, the types were a fixed set, handed in from outside.', 'Now types are built by computing, and junk is easy to write: (λα : ∗. α → α)(λβ : ∗. β) feeds a machine to a hopper that wants a type. It jams.', 'So the fixed set goes. Something is a type only if the rules derive it: Γ ⊢ A : ∗.', 'The same for kinds: Γ ⊢ K : □. The system checks its own types.'],
    vo: "In simple types, the types were a fixed set, handed in from outside. Now types are built by computing, and junk is easy to write. This expression feeds a machine into a hopper that wants a type. It looks like a type. It isn't. So from here on, nothing is a type just because it looks like one. Something is a type only if the rules derive that it has type star, and a kind only if they derive that it has type box. The system checks its own types, with the same kind of judgement it uses for terms.",
    why: 'The conceptual turn of the video: why λω needs rules like (sort), (var), (weak) and (form) at all. Answers question 2 of S0.2.',
    svg: () => box(60, 70, 360, 150, 't', { fo: 0.06 }) + t(80, 98, 'the types: a fixed set', { s: 15, c: 't', w: 700 }) +
      ty(80, 140, 'α    β    α → β    …', { s: 20 }) + t(80, 190, 'handed in from outside', { s: 14, c: 'd' }) +
      frag(1, machine(700, 150, { src: SELF, ins: ['∗'], out: '∗', feed: ['λβ : ∗. β'], jam: 0 }) + ty(700, 260, '(λα : ∗. α → α)(λβ : ∗. β)', { s: 18, a: 'middle' }) +
        t(700, 305, 'a machine where a type should go: junk', { a: 'middle', s: 14, c: 'r' })) +
      frag(2, stamp(350, 205, 'GONE', 'r', { s: 22 }) + term(250, 390, 'Γ ⊢ A : ∗', { s: 30, a: 'middle' }) + t(250, 430, 'A is a type: derive it', { a: 'middle', s: 15, c: 'g' })) +
      frag(3, term(700, 390, 'Γ ⊢ K : □', { s: 30, a: 'middle' }) + t(700, 430, 'K is a kind: derive it', { a: 'middle', s: 15, c: 'g' }) +
        t(500, 495, 'nothing is a type just because it looks like one', { a: 'middle', s: 17, w: 600 })) });

  add({ s: 5, d: 40, ti: '(sort) and the new (var)', b: 'S5.2',
    tech: 'Rule Wall cards, now the λω versions. (sort) pops rose: ∅ ⊢ ∗ : □. (var) gets a premiss Γ ⊢ A : s and a Sort Dial. Then the double-duty table: two columns light with the dial clicked to □ (∗ : □ admits α : ∗; ∗ → ∗ : □ admits β : ∗ → ∗), then two with the dial on ∗ (α : ∗ admits x : α; α → β : ∗ admits y : α → β). On the shelf sketch at right, each admitted declaration gets a small green "checked" tick.',
    mo: ['(sort): ∅ ⊢ ∗ : □. The one axiom.', '(var): from Γ ⊢ A : s, conclude Γ, x : A ⊢ x : A, if x is new. A declaration goes on the shelf only once its type is shown to be a type or a kind.', 'Dial on □: ∗ : □ lets in α : ∗; ∗ → ∗ : □ lets in β : ∗ → ∗. Type variables.', 'Dial on ∗: α : ∗ lets in x : α; α → β : ∗ lets in y : α → β. Term variables.'],
    vo: "Two rules start everything. The sort rule is the one axiom: in the empty context, star has type box. The new variable rule says: if A has type s, a sort, you may add x of type A to the context, and then x has type A. So a declaration only goes on the shelf once its type has been shown to be a type or a kind. And it does double duty. With s as box, it declares type variables: alpha of type star, or beta of kind star to star. With s as star, it declares term variables: x of type alpha.",
    why: 'Introduces the Sort Dial on the first rule that needs it; the four-column table is the clearest picture of "one rule, two floors".',
    svg: () => {
      const C = [['□', '∗ : □', 'α : ∗'], ['□', '∗ → ∗ : □', 'β : ∗ → ∗'], ['∗', 'α : ∗', 'x : α'], ['∗', 'α → β : ∗', 'y : α → β']];
      return rule(190, 80, '(sort)', [], '∅ ⊢ ∗ : □', 'q', { s: 20 }) +
        frag(1, rule(560, 110, '(var)', ['Γ ⊢ A : s'], 'Γ, x : A ⊢ x : A', 'd', { s: 20, side: 'if x is new', dial: 'both' })) +
        frag(1, t(70, 232, 'premiss  A : s', { s: 14, c: 'd' }) + t(70, 292, 'new  x : A', { s: 14, c: 'd' })) +
        C.map(([d, p, n], i) => frag(i < 2 ? 2 : 3, box(210 + i * 190, 200, 175, 120, i < 2 ? 'q' : 't', { fo: 0.05 }) + ty(297 + i * 190, 236, p, { s: 18, a: 'middle' }) +
          arr(297 + i * 190, 248, 297 + i * 190, 268, 'd') + term(297 + i * 190, 294, n, { s: 18, a: 'middle', wires: false }) + yes(360 + i * 190, 294, 15))).join('') +
        frag(2, dial(400, 370, '□', { l: 'type variables' })) + frag(3, dial(780, 370, '∗', { l: 'term variables' })) +
        frag(3, t(500, 470, 'one rule, two floors', { a: 'middle', s: 18, c: 'q', w: 700 }));
    } });

  add({ s: 5, d: 40, ti: 'A first derivation, and three that fail', b: 'S5.3',
    tech: 'Left: a three-line tree (1) (sort) → (2) (var, dial □) → (3) (var, dial ∗). Right: the same derivation in flags. Then three judgements that should obviously hold slide in, red: (?1), (?2), (?3). Pause-and-try ring on (?3) (needs ~3 s of real silence). Reveal: the missing premiss (?4) α : ∗ ⊢ ∗ : □, with an arrow from (?3) to it, and "(sort) only works in the empty context".',
    mo: ['A first derivation: (1) ∅ ⊢ ∗ : □; (2) α : ∗ ⊢ α : ∗; (3) α : ∗, x : α ⊢ x : α.', 'The same in flags.', 'But (var) only derives the last declaration. These fail: (?1) α : ∗, x : α ⊢ α : ∗; (?2) α : ∗, β : ∗ ⊢ α : ∗; (?3) α : ∗, β : ∗ ⊢ β : ∗.', 'Pause and try: (?3) is the last declaration. Why does it fail?', 'To add β : ∗ after α : ∗, (var) needs (?4) α : ∗ ⊢ ∗ : □. And (sort) only gives ∗ : □ in the empty context.'],
    vo: "Here's a first derivation. Star has type box, so we may declare alpha, a type. Alpha is a type, so we may declare x of type alpha. Three lines, using the variable rule on two floors. But this rule only ever derives the last declaration. In the context alpha, x, we can't even say alpha is a type. Nor in the context alpha, beta. And here's a puzzle: alpha, beta, then beta is a type. Beta is the last declaration, and it still fails. Pause and think about why. ... To declare beta, the variable rule needs star to have type box, in the context alpha. And the sort rule only works in the empty context.",
    why: 'Makes the need for weakening felt before the rule appears; the puzzle is the only pause in this section.',
    svg: () => dtree(250, 200, { j: 'α : ∗, x : α ⊢ x : α', r: '(var)', n: '(3)', c: [{ j: 'α : ∗ ⊢ α : ∗', r: '(var)', n: '(2)', c: [{ j: '∅ ⊢ ∗ : □', r: '(sort)', n: '(1)' }] }] }, { s: 17 }) +
      frag(1, flags(620, 70, [{ line: '∗ : □', n: '(1)', why: '(sort)' }, { flag: 'α : ∗' }, { line: 'α : ∗', n: '(2)', why: '(var) on (1)' }, { flag: 'x : α' }, { line: 'x : α', n: '(3)', why: '(var) on (2)' }], { s: 17, lh: 34, whyX: 960 })) +
      frag(2, [['(?1)', 'α : ∗, x : α ⊢ α : ∗'], ['(?2)', 'α : ∗, β : ∗ ⊢ α : ∗'], ['(?3)', 'α : ∗, β : ∗ ⊢ β : ∗']].map(([n, j], i) =>
        t(90, 300 + i * 44, n, { s: 15, c: 'r', w: 700, m: 1 }) + term(150, 300 + i * 44, j, { s: 20, wires: false }) + no(470, 300 + i * 44)).join('')) +
      frag(3, `<circle cx="540" cy="382" r="24" fill="none" stroke="${D.col('a')}" stroke-width="4" stroke-dasharray="110 40"/>` + t(540, 390, '?', { a: 'middle', s: 22, c: 'a', w: 800 }) +
        t(580, 390, 'the last declaration, and still stuck: why?', { s: 15, c: 'a' })) +
      frag(4, arr(300, 405, 300, 440, 'r') + t(90, 470, '(?4)', { s: 15, c: 'r', w: 700, m: 1 }) + term(150, 470, 'α : ∗ ⊢ ∗ : □', { s: 20, wires: false }) +
        t(330, 470, 'the premiss (var) needs, and nothing gives it', { s: 14, c: 'd' }) + t(330, 500, '(sort) only works in the empty context', { s: 14, c: 'q' })) });

  /* ============ S6 · Weakening ============ */
  add({ s: 6, d: 25, ti: 'Weakening', b: 'S6.1',
    tech: 'The (weak) card pops with its Sort Dial. Under it, the shelf picture: a known judgement A : B on a card, and a new tag x : C being added at the bottom of the shelf, only after a green check that C : s. The judgement card stays green. Caption about thinning.',
    mo: ['(weak): from Γ ⊢ A : B and Γ ⊢ C : s, conclude Γ, x : C ⊢ A : B, if x is new.', 'What you know stays true when you add a declaration at the end, as long as its type is well formed.', 'Adding at the end is weakening; inserting anywhere, thinning, follows from it.'],
    vo: "The fix is called weakening. If you've derived A has type B in some context, and C is a well-formed type or kind there, then you may add x of type C to the end of the context, and A still has type B. What you know stays true when you assume more, as long as the new assumption makes sense. Adding at the end is enough: inserting a declaration anywhere else follows from it.",
    why: 'One rule, one picture; the next frame shows it fixing the four puzzles.',
    svg: () => rule(430, 110, '(weak)', ['Γ ⊢ A : B', 'Γ ⊢ C : s'], 'Γ, x : C ⊢ A : B', 's', { s: 22, side: 'if x is new', dial: 'both' }) +
      frag(1, shelf(120, 200, 260, ['…', ['x : C', { c: 'g' }]], { title: 'context Γ, then x : C' }) + yes(392, 290, 18) + term(412, 290, 'C : s', { s: 14, wires: false }) + t(462, 290, 'first', { s: 13, c: 'g' }) +
        box(520, 230, 260, 60, 'g', { fo: 0.08 }) + term(650, 268, 'A : B', { s: 24, a: 'middle', wires: false }) + t(650, 316, 'still true', { a: 'middle', s: 15, c: 'g' })) +
      frag(2, t(500, 430, 'adding at the end: weakening', { a: 'middle', s: 17, w: 600 }) + t(500, 460, 'inserting anywhere ("thinning") follows from it', { a: 'middle', s: 15, c: 'd' })) });

  add({ s: 6, d: 40, ti: 'The four puzzles, solved', b: 'S6.2',
    tech: 'Four small trees in a 2 × 2 grid, each turning a red puzzle green as it builds. In (?1), the two premisses are the same judgement (2): animate one copy splitting into two. (?4) uses (1) twice the same way. (?2) uses (2) and the new (5). (?3) is (var) on (5). Small dials show which floor each step works on. Bottom: a counter "(1) written out: 7 times".',
    mo: ['Four panels, each with a red puzzle label: (?1), (?4), (?2), (?3).', '(?1): (weak) on (2) and (2). The same judgement twice: once as what we know, once as "the new type α is well formed".', '(?4): (weak) on (1) and (1). Now α : ∗ ⊢ ∗ : □.', '(?2): (weak) on (2) and (?4).', '(?3): (var) on (?4).', 'All green. In full trees, line (1) gets written out seven times.'],
    vo: "Now the puzzles fall one by one. Alpha is a type in the context alpha, x: weaken judgement two, by judgement two itself, used once as what we know and once to check that alpha is well formed. Star has type box in the context alpha: weaken the sort axiom by itself. With that, alpha is a type in the context alpha, beta. And beta is a type there too: the variable rule finally has its premiss. Everything is derivable. But look at the trees: the very first line gets written out seven times.",
    why: 'Each puzzle becomes a one-step tree, so the viewer sees exactly what (weak) buys.',
    svg: () => {
      const T = [
        ['(?1)', { j: 'α : ∗, x : α ⊢ α : ∗', r: '(weak)', n: '(4)', c: [{ j: 'α : ∗ ⊢ α : ∗', n: '(2)' }, { j: 'α : ∗ ⊢ α : ∗', n: '(2)' }] }],
        ['(?4)', { j: 'α : ∗ ⊢ ∗ : □', r: '(weak)', n: '(5)', c: [{ j: '∅ ⊢ ∗ : □', n: '(1)' }, { j: '∅ ⊢ ∗ : □', n: '(1)' }] }],
        ['(?2)', { j: 'α : ∗, β : ∗ ⊢ α : ∗', r: '(weak)', n: '(6)', c: [{ j: 'α : ∗ ⊢ α : ∗', n: '(2)' }, { j: 'α : ∗ ⊢ ∗ : □', n: '(5)' }] }],
        ['(?3)', { j: 'α : ∗, β : ∗ ⊢ β : ∗', r: '(var)', n: '(7)', c: [{ j: 'α : ∗ ⊢ ∗ : □', n: '(5)' }] }]];
      return T.map(([q, node], i) => {
        const x = i % 2 ? 735 : 265, y = i < 2 ? 175 : 345;
        return box(x - 235, y - 105, 470, 150, 'k', { fo: 0.03 }) + t(x - 220, y - 80, q, { s: 14, c: 'r', w: 700, m: 1 }) +
          frag(i + 1, dtree(x, y, node, { s: 14, rh: 54, gap: 74 }) + yes(x + 200, y - 76, 18));
      }).join('') + frag(5, t(500, 500, 'in full trees, line (1) gets written out seven times', { a: 'middle', s: 16, c: 'd' }));
    } });

  add({ s: 6, d: 28, ti: 'Trees vs flags', b: 'S6.3',
    tech: 'The seven results as one flag derivation, left, lines (1)–(7) appearing in order, rule names right-aligned in their colours. Right: two tallies. Line (1): written 7 times in trees, once in flags. Line (2): written once, used four times (four thin slate arrows from later lines back to (2)).',
    mo: ['All seven results as one flag derivation.', 'Line (1) appears once instead of seven times. Line (2) is written once and used four times.'],
    vo: "Here are the same results as one flag derivation. Each fact is written once, and later lines just point back at it. The first line appears once instead of seven times, and line two, written once, is used four times. Trees repeat themselves. Flags don't.",
    why: 'Justifies the flag format used in S7–S9 with a concrete count.',
    svg: () => flags(110, 70, [{ line: '∗ : □', n: '(1)', why: '(sort)' }, { flag: 'α : ∗' }, { line: 'α : ∗', n: '(2)', why: '(var) on (1)' },
      { flag: 'x : α' }, { line: 'x : α', n: '(3)', why: '(var) on (2)' }, { line: 'α : ∗', n: '(4)', why: '(weak) on (2), (2)' }, { close: 1 },
      { line: '∗ : □', n: '(5)', why: '(weak) on (1), (1)' }, { flag: 'β : ∗' }, { line: 'α : ∗', n: '(6)', why: '(weak) on (2), (5)' }, { line: 'β : ∗', n: '(7)', why: '(var) on (5)' }], { s: 18, lh: 40, whyX: 560 }) +
      frag(1, box(640, 120, 310, 100, 'k', { fo: 0.04 }) + t(660, 150, 'line (1)', { s: 15, c: 'd', w: 700 }) + t(660, 190, 'trees: 7 times', { s: 18, c: 'r' }) + t(810, 190, 'flags: once', { s: 18, c: 'g' }) +
        box(640, 250, 310, 100, 'k', { fo: 0.04 }) + t(660, 280, 'line (2)', { s: 15, c: 'd', w: 700 }) + t(660, 320, 'written once, used 4 times', { s: 18, c: 'g' }) +
        t(795, 420, 'trees repeat themselves', { a: 'middle', s: 16, c: 'd' })) });

  /* ============ S7 · Forming types, on two floors ============ */
  add({ s: 7, d: 30, ti: '(form)', b: 'S7.1',
    tech: 'The (form) card pops lilac with its Sort Dial. Then two small trees side by side under dials: dial ∗ builds the arrow type α → β (line 8) from (6) and (7); dial □ builds the arrow kind ∗ → ∗ (line 9) from (5) twice. The "same move" bracket spans both.',
    mo: ['(form): from Γ ⊢ A : s and Γ ⊢ B : s, conclude Γ ⊢ A → B : s.', 'Dial on ∗: (8) α : ∗, β : ∗ ⊢ α → β : ∗. An arrow type.', 'Dial on □: (9) α : ∗ ⊢ ∗ → ∗ : □. An arrow kind.'],
    vo: "Now that types must be derived, we need a rule to build them. The formation rule: if A and B both have sort s, so does A to B. With s as star, it builds arrow types: alpha to beta is a type, from lines six and seven. With s as box, it builds arrow kinds: star to star is a kind. One rule builds arrow types and arrow kinds. Same move, one floor apart.",
    why: 'The cleanest example of double duty; it reuses lines (5)–(7) so the numbering tells a continuous story.',
    svg: () => rule(440, 100, '(form)', ['Γ ⊢ A : s', 'Γ ⊢ B : s'], 'Γ ⊢ A → B : s', 't', { s: 22, dial: 'both' }) +
      frag(1, dial(260, 210, '∗') + dtree(260, 330, { j: 'α : ∗, β : ∗ ⊢ α → β : ∗', r: '(form)', n: '(8)', c: [{ j: 'α : ∗, β : ∗ ⊢ α : ∗', n: '(6)' }, { j: 'α : ∗, β : ∗ ⊢ β : ∗', n: '(7)' }] }, { s: 14, gap: 84 }) +
        t(260, 370, 'an arrow type', { a: 'middle', s: 15, c: 't' })) +
      frag(2, dial(760, 210, '□') + dtree(760, 330, { j: 'α : ∗ ⊢ ∗ → ∗ : □', r: '(form)', n: '(9)', c: [{ j: 'α : ∗ ⊢ ∗ : □', n: '(5)' }, { j: 'α : ∗ ⊢ ∗ : □', n: '(5)' }] }, { s: 14, gap: 84 }) +
        t(760, 370, 'an arrow kind', { a: 'middle', s: 15, c: 'q' }) + t(500, 450, 'same move, one floor apart', { a: 'middle', s: 18, w: 600 })) });

  add({ s: 7, d: 35, ti: '(appl) and (abst), on two floors', b: 'S7.2',
    tech: '(appl) and (abst) cards stacked; (abst) gains its second premiss (highlighted lilac, "the type it hands out must be well formed") and a dial. Right: two example columns under dials: on ∗, a term of type (α → β) → γ; on □, a constructor of kind (∗ → ∗) → ∗. Bottom note: no Π, no term takes a type.',
    mo: ['(appl), as before: from M : A → B and N : A, conclude MN : B.', '(abst) gains a second premiss: Γ ⊢ A → B : s. The type it hands out must be well formed.', 'Both work on two floors: on ∗ they build terms, like one of type (α → β) → γ; on □, constructors, like one of kind (∗ → ∗) → ∗.', 'What λω does not have: no Π, and no term that takes a type. Its functions on types live on floor 2.'],
    vo: "Application stays as it was. Abstraction gains a second premiss: the function type it hands out, A to B, must itself be well formed. And both rules work on two floors. With s as star, they build ordinary functions on terms. With s as box, the same rules build type constructors, like our machine that takes a machine. One thing is missing on purpose: in this system no term takes a type as input. Its functions on types live entirely on the type floor.",
    why: 'Completes the rule set except (conv), and states plainly what λω lacks, so S11 can add it back.',
    svg: () => rule(300, 110, '(appl)', ['Γ ⊢ M : A → B', 'Γ ⊢ N : A'], 'Γ ⊢ MN : B', 'a', { s: 18 }) +
      frag(1, rule(300, 240, '(abst)', ['Γ, x : A ⊢ M : B', 'Γ ⊢ A → B : s'], 'Γ ⊢ λx : A. M : A → B', 'b', { s: 18, dial: 'both' }) +
        `<rect x="${300 - D.rule.w(['Γ, x : A ⊢ M : B', 'Γ ⊢ A → B : s'], 'Γ ⊢ λx : A. M : A → B', 18) / 2 + 12 + term.w('Γ, x : A ⊢ M : B', 18) + 44 - 6}" y="180" width="${term.w('Γ ⊢ A → B : s', 18) + 12}" height="30" rx="6" fill="none" stroke="${D.col('t')}" stroke-width="1.6"/>` +
        t(300, 290, 'the type it hands out must be well formed', { a: 'middle', s: 14, c: 't' })) +
      frag(2, dial(580, 362, '∗') + term(632, 368, 'λf : α → β. … : (α → β) → γ', { s: 15, wires: false }) + t(632, 394, 'a term', { s: 13, c: 'd' }) +
        dial(580, 432, '□') + term(632, 438, 'λα : ∗ → ∗. α γ : (∗ → ∗) → ∗', { s: 14, wires: false }) + t(632, 464, 'a constructor', { s: 13, c: 'd' })) +
      frag(3, box(60, 340, 440, 110, 'r', { fo: 0.05, dash: 1 }) + t(80, 372, 'not in λω:', { s: 15, c: 'r', w: 700 }) +
        t(80, 402, 'no Π, and no term that takes a type', { s: 16 }) + t(80, 430, 'its functions on types live on floor 2', { s: 14, c: 'd' })) });

  add({ s: 7, d: 45, ti: 'Typing a type computation', b: 'S7.3',
    tech: 'Goal on top: in context β : ∗, what is (λα : ∗. α → α) β? The flag derivation (10)–(17) builds line by line on the left, each line lighting its rule pill (rule names right-aligned in rule colours). Right: the reduction (λα : ∗. α → α) β →β β → β with a ∗ badge under each side and a green link: Subject Reduction, one floor up.',
    mo: ['Goal: in context β : ∗, what is (λα : ∗. α → α) β?', 'Build the machine: (12) α → α : ∗ by (form); (13) ∗ → ∗ : □ by (form); (14) λα : ∗. α → α : ∗ → ∗ by (abst).', 'Feed it: (15) β : ∗; (16) (λα : ∗. α → α) β : ∗ by (appl).', 'The other side: (17) β → β : ∗ by (form).', 'Both sides of the reduction have kind ∗: Subject Reduction, one floor up.'],
    vo: "Let's type a type computation. In the context beta, a type, what is lambda alpha, alpha to alpha, applied to beta? First build the machine. Alpha to alpha is a type, by formation. Star to star is a kind, by formation on the box floor. So by abstraction, the machine has kind star to star. Beta is a type, so by application, the whole expression has kind star. And beta to beta, what it computes to, is a type too. Both sides of the reduction live on the same floor, with the same kind: Subject Reduction, one floor up.",
    why: 'The first complete derivation where every λω rule except (conv) and (sort) appears, on a type rather than a term.',
    svg: () => term(500, 50, 'β : ∗ ⊢ ' + RED + ' : ?', { s: 22, a: 'middle', wires: false, mark: { [len('β : ∗ ⊢ ' + RED + ' : ?') - 1]: 'a' } }) +
      flags(90, 110, [{ flag: 'β : ∗' }, { line: '∗ : □', n: '(10)', why: '(weak)' }, { flag: 'α : ∗' }, { line: 'α : ∗', n: '(11)', why: '(var)' },
        { line: 'α → α : ∗', n: '(12)', why: '(form)', f: 1 }, { close: 1 }, { line: '∗ → ∗ : □', n: '(13)', why: '(form)', f: 1 },
        { line: SELF + ' : ∗ → ∗', n: '(14)', why: '(abst) on (12), (13)', f: 1 }, { line: 'β : ∗', n: '(15)', why: '(var)', f: 2 },
        { line: RED + ' : ∗', n: '(16)', why: '(appl) on (14), (15)', f: 2 }, { line: 'β → β : ∗', n: '(17)', why: '(form)', f: 3 }], { s: 17, lh: 38, whyX: 590 }) +
      frag(4, ty(800, 240, RED, { s: 20, a: 'middle' }) + t(800, 290, '↓ β', { a: 'middle', s: 20, c: 'a', w: 700 }) + ty(800, 340, 'β → β', { s: 20, a: 'middle' }) +
        badge(930, 240, '∗', { s: 16 }) + badge(930, 340, '∗', { s: 16 }) + line(930, 256, 930, 324, 'g', { dash: 1 }) +
        t(800, 400, 'Subject Reduction,', { a: 'middle', s: 15, c: 'g' }) + t(800, 422, 'one floor up', { a: 'middle', s: 15, c: 'g' })) });

  /* ============ S8 · Shortened derivations ============ */
  add({ s: 8, d: 28, ti: 'Most of it is bookkeeping', b: 'S8.1',
    tech: 'The full tree behind line (8), α → β : ∗, grows upward: (6) and (7), then (2) and (5), then four copies of (1). Every node is a "this is well formed" check, and they all fade to grey. Below: three chips naming the routine steps.',
    mo: ['To establish (8), α → β : ∗, the full tree needs (1), (2), (5), (6) and (7). All obvious.', 'The routine steps: (sort), (var) and (weak); (form); and the second premiss of (abst). They only check that something is well formed.'],
    vo: "Derivations like these are mostly bookkeeping. Just to establish that alpha to beta is a type, the full tree needs five other judgements, and every one of them is obvious. The routine steps are always the same: the sort, variable and weakening rules, the formation rule, and the second premiss of abstraction. All they do is check that something is well formed.",
    why: 'Sets up shortened derivations by making the cost of full ones visible.',
    svg: () => dtree(500, 330, { j: 'α : ∗, β : ∗ ⊢ α → β : ∗', r: '(form)', n: '(8)', c: [
      { j: 'α : ∗, β : ∗ ⊢ α : ∗', r: '(weak)', n: '(6)', c: [{ j: 'α : ∗ ⊢ α : ∗', r: '(var)', n: '(2)', c: [{ j: '∅ ⊢ ∗ : □', n: '(1)' }] }, { j: 'α : ∗ ⊢ ∗ : □', r: '(weak)', n: '(5)', c: [{ j: '∅ ⊢ ∗ : □', n: '(1)' }, { j: '∅ ⊢ ∗ : □', n: '(1)' }] }] },
      { j: 'α : ∗, β : ∗ ⊢ β : ∗', r: '(var)', n: '(7)', c: [{ j: 'α : ∗ ⊢ ∗ : □', r: '(weak)', n: '(5)', c: [{ j: '∅ ⊢ ∗ : □', n: '(1)' }, { j: '∅ ⊢ ∗ : □', n: '(1)' }] }] }] }, { s: 13, rh: 58, gap: 86 }) +
      t(500, 370, 'one line about types, nine judgements behind it', { a: 'middle', s: 15, c: 'd' }) +
      frag(1, t(500, 420, 'the routine steps:', { a: 'middle', s: 15, c: 'd' }) +
        rrow(500, 440, [['(sort) (var) (weak)', 's'], ['(form)', 't'], ['the second premiss of (abst)', 'b']], 15, 16)) });

  add({ s: 8, d: 32, ti: 'Skip the obvious', b: 'S8.2',
    tech: 'Left: the full derivation of (16) from S7.3, small and grey. Right: the shortened one, five lines, full colour. Lines that disappear fly off left-to-right as faint ghosts. Then a small Claude-free "machine" (the mach icon) labelled "a computer fills in the rest", next to a "debatable" note.',
    mo: ['The full derivation of (16), greyed: two flags and eight lines.', 'Shortened: two flags and three lines: (12), (14) by (abst) on (12) alone, (16).', 'The trade-off: less precise, but people err in long boring stretches, and a computer can fill in every skipped step.'],
    vo: "So we skip them. The derivation of our type computation shrinks to two flags and three lines: alpha to alpha is a type, so the machine has kind star to star, so the application has kind star. Abstraction is cited with its first premiss only. It's less precise, and that's a real cost. But people make mistakes in long boring stretches, and a computer can fill in every skipped step. Write the interesting steps, and let a machine check the rest.",
    why: 'The convention every later derivation uses; the "computer fills it in" point connects to proof assistants without naming any.',
    svg: () => g(flags(60, 80, [{ flag: 'β : ∗' }, { line: '∗ : □', n: '(10)' }, { flag: 'α : ∗' }, { line: 'α : ∗', n: '(11)' }, { line: 'α → α : ∗', n: '(12)' }, { close: 1 },
      { line: '∗ → ∗ : □', n: '(13)' }, { line: SELF + ' : ∗ → ∗', n: '(14)' }, { line: 'β : ∗', n: '(15)' }, { line: RED + ' : ∗', n: '(16)' }], { s: 14, lh: 30 }), { op: 0.45 }) +
      t(60, 410, 'full: 2 flags, 8 lines', { s: 14, c: 'd' }) +
      frag(1, flags(540, 100, [{ flag: 'β : ∗', n: '(a)' }, { flag: 'α : ∗', n: '(b)' }, { line: 'α → α : ∗', n: '(12)', why: '(form) on (b), (b)' }, { close: 1 },
        { line: SELF + ' : ∗ → ∗', n: '(14)', why: '(abst) on (12)' }, { line: RED + ' : ∗', n: '(16)', why: '(appl) on (14), (a)' }], { s: 17, lh: 42 }) +
        t(540, 340, 'shortened: 2 flags, 3 lines', { s: 15, c: 'a', w: 700 }) + t(540, 366, '(abst) cites its first premiss only', { s: 13, c: 'd' })) +
      frag(2, D.mach(620, 450, { c: 'g', k: 0.7 }) + t(680, 440, 'a computer fills in the rest', { s: 16, c: 'g', w: 700 }) +
        t(680, 466, 'less precise: a debatable trade', { s: 14, c: 'd' })) });

  /* ============ S9 · The conversion rule ============ */
  add({ s: 9, d: 28, ti: 'The surprise', b: 'S9.1',
    tech: 'Shelf: β : ∗ and x : (λα : ∗. α → α) β. (var) gives the first judgement, green. The type under it computes (small →β arrow, teal) to β → β. The wanted judgement x : β → β types in, red, with a ✗ and "not derivable".',
    mo: ['Context: β : ∗, x : (λα : ∗. α → α) β. By (var), x : (λα : ∗. α → α) β.', 'That type computes to β → β. So surely x : β → β?', 'Not derivable. No rule ever changes a type by computing it.'],
    vo: "Now the surprise. Declare beta, a type, and x of type lambda alpha, alpha to alpha, applied to beta. By the variable rule, x has that type. And that type computes to beta to beta. So surely x has type beta to beta? It doesn't. Not with these rules. No rule ever changes a type by computing it. The type computes to beta to beta. Everyone can see it. The rules can't.",
    why: 'Question 3 of S0.2, posed as a concrete failure so the new rule feels necessary.',
    svg: () => shelf(60, 60, 360, ['β : ∗', 'x : ' + RED]) +
      term(520, 140, 'x : ' + RED, { s: 24, wires: false }) + t(520, 180, '(var)', { s: 14, c: 'd', w: 700 }) + yes(890, 140) +
      frag(1, arr(680, 160, 680, 230, 'f') + t(695, 205, 'computes to', { s: 14, c: 'f' }) + ty(640, 260, 'β → β', { s: 24 }) +
        term(520, 360, 'x : β → β', { s: 30, wires: false }) + t(720, 360, '?', { s: 30, c: 'a', w: 800 })) +
      frag(2, no(760, 360, 30) + t(520, 410, 'not derivable: no rule computes a type', { s: 17, c: 'r', w: 600 })) });

  add({ s: 9, d: 35, ti: '(conv)', b: 'S9.2',
    tech: 'The (conv) card pops teal with its Sort Dial and the side condition B =β B′. Then the instance as a tree: (18) and (19) over (20), turning the red judgement from the last frame green. Then the backwards use: λy : α. x : α → α converted to (λβ : ∗. β → β) α, with the arrow pointing the other way.',
    mo: ['(conv): from Γ ⊢ A : B and Γ ⊢ B′ : s, conclude Γ ⊢ A : B′, if B =β B′.', '(18) x : (λα : ∗. α → α) β and (19) β → β : ∗ give (20) x : β → β.', 'It works backwards too: from λy : α. x : α → α, conclude λy : α. x : (λβ : ∗. β → β) α.'],
    vo: "So we add a rule: conversion. If A has type B, and B prime is a well-formed type or kind, and B and B prime are beta-equal, then A has type B prime. With it, x has type beta to beta, at last. And it works in both directions. A function of type alpha to alpha also has type lambda beta, beta to beta, applied to alpha: the unreduced form.",
    why: 'States the rule and immediately discharges the S9.1 failure; the backwards example shows =β, not just →β.',
    svg: () => rule(430, 100, '(conv)', ['Γ ⊢ A : B', 'Γ ⊢ B′ : s'], 'Γ ⊢ A : B′', 'f', { s: 22, side: 'if B =β B′', dial: 'both' }) +
      frag(1, dtree(500, 290, { j: 'Γ ⊢ x : β → β', r: '(conv)', n: '(20)', c: [{ j: 'Γ ⊢ x : ' + RED, n: '(18)' }, { j: 'Γ ⊢ β → β : ∗', n: '(19)' }] }, { s: 18, gap: 60 }) +
        yes(680, 290) + t(500, 330, 'Γ ≡ β : ∗, x : ' + RED, { a: 'middle', s: 14, c: 's', m: 1 })) +
      frag(2, term(500, 420, 'λy : α. x : α → α', { s: 20, a: 'middle', wires: false }) + arr(500, 432, 500, 460, 'f') +
        term(500, 488, 'λy : α. x : (λβ : ∗. β → β) α', { s: 20, a: 'middle', wires: false }) + t(720, 450, 'backwards: to the unreduced form', { s: 14, c: 'f' }) +
        t(280, 450, 'in context α : ∗, x : α', { a: 'end', s: 13, c: 's' })) });

  add({ s: 9, d: 32, ti: 'Why check B′?', b: 'S9.3',
    tech: 'Question at top. Then β → γ =β (λα : ∗. β → γ) y, with y declared on a shelf as y : β (a term). A Type Machine printed λα : ∗. β → γ has its ∗ hopper fed the term card y: it jams red. The right side computes to a perfectly good type (teal →β arrow), but is junk. Bottom: the second premiss Γ ⊢ B′ : s lights, and a note that shortened derivations skip it when B′ is obviously fine.',
    mo: ['B is well formed already. Isn\'t B′, since it equals B?', 'No: β → γ =β (λα : ∗. β → γ) y, for any y. With y : β, a term, the hopper wants a type and gets a term. It jams.', 'It computes to a fine type, but is junk itself. So (conv) checks: Γ ⊢ B′ : s. Shortened derivations skip that check when B′ is obviously fine.'],
    vo: "Why does conversion check that B prime is well formed? B already is, and they're equal. But equal up to computing isn't enough. Beta to gamma equals lambda alpha, beta to gamma, applied to anything at all, because alpha isn't used. Apply it to y, a term. The machine wants a type, and gets a term: junk. Yet it computes to a perfectly good type. So conversion insists on its second premiss. In shortened derivations, we skip that check when B prime is obviously fine.",
    why: 'The subtle point of the rule, made concrete with the jam motif from S5.1.',
    svg: () => t(500, 55, 'B is well formed. Isn\'t B′ too, if B =β B′?', { a: 'middle', s: 20, w: 600 }) +
      frag(1, ty(500, 120, 'β → γ  =β  (λα : ∗. β → γ) y', { s: 26, a: 'middle', plain: [[len('β → γ  =β  (λα : ∗. β → γ) '), len('β → γ  =β  (λα : ∗. β → γ) y')]] }) +
        shelf(60, 180, 180, ['β : ∗', 'γ : ∗', ['y : β', { c: 'r' }]]) + t(150, 330, 'y is a term', { a: 'middle', s: 14, c: 'r' }) +
        machine(560, 260, { src: 'λα : ∗. β → γ', ins: ['∗'], out: '∗', feed: ['y'], jam: 0 })) +
      frag(2, t(560, 365, 'computes to a fine type, but is junk itself', { a: 'middle', s: 15, c: 'r' }) +
        t(470, 430, 'so (conv) checks:', { a: 'end', s: 20, w: 700 }) + term(490, 430, 'Γ ⊢ B′ : s', { s: 22, wires: false }) +
        t(500, 470, 'shortened derivations skip it when B′ is obviously fine', { a: 'middle', s: 14, c: 'd' })) });

  add({ s: 9, d: 30, ti: 'Three panels', b: 'S9.4',
    tech: 'Three panels side by side, each a judgement with a β arrow drawn under the subject (panel 1) or under the type (panels 2 and 3, =β in panel 3). Titles: Subject Reduction (a theorem, green), Type Reduction (a special case of conv), Conversion (the rule, teal). Last: the summary line.',
    mo: ['Subject Reduction, a theorem: reduce the subject, keep the type.', 'Type Reduction, a special case of (conv): reduce the type, keep the subject.', 'Conversion, the rule: replace the type by any well-formed convertible one.', 'Computing the subject never needed a new rule. Computing the type did.'],
    vo: "Three ideas, side by side. Subject Reduction is a theorem: compute the subject, and the type stays. Type Reduction goes the other way: compute the type, and the subject keeps it. That one isn't provable without a new rule; it's a special case of conversion. And conversion itself lets you swap a type for any well-formed type it's beta-equal to. Computing the subject never needed a new rule. Computing the type did.",
    why: 'Disambiguates the three easily confused ideas with one picture.',
    svg: () => {
      const P3 = [['Subject Reduction', 'a theorem', 'g', 'A', 'B', 'A′', 'B', '↓ β', 0], ['Type Reduction', 'a special case of (conv)', 'f', 'A', 'B', 'A', 'B′', '↓ β', 1], ['Conversion', 'the rule (conv)', 'f', 'A', 'B', 'A', 'B′', '= β', 1]];
      return P3.map(([ti, sub, c, a1, b1, a2, b2, ar, onT], i) => (i ? v => frag(i, v) : v => v)(box(40 + i * 315, 70, 290, 320, c, { fo: 0.05 }) + t(185 + i * 315, 104, ti, { a: 'middle', s: 18, c, w: 800 }) +
        t(185 + i * 315, 128, sub, { a: 'middle', s: 13, c: 'd' }) + term(185 + i * 315, 190, `Γ ⊢ ${a1} : ${b1}`, { s: 24, a: 'middle', wires: false }) +
        t(185 + i * 315 + (onT ? 52 : 4), 245, ar, { a: 'middle', s: 22, c: 'a', w: 700 }) + term(185 + i * 315, 300, `Γ ⊢ ${a2} : ${b2}`, { s: 24, a: 'middle', wires: false }) +
        (i ? t(185 + i * 315, 345, 'if Γ ⊢ B′ : s', { a: 'middle', s: 14, c: 'q' }) : ''))).join('') +
        frag(3, t(500, 450, 'computing the subject never needed a new rule; computing the type did', { a: 'middle', s: 17, w: 600 }));
    } });

  /* ============ S10 · What carries over ============ */
  add({ s: 10, d: 25, ti: 'The Rule Wall, complete', b: 'S10.1',
    tech: 'All seven rule cards pinned on the wall in two columns, each in its colour; rose Sort Dials on the five whose premisses mention s ((var), (weak), (form), (abst), (conv)). A soft sweep lights each in order.',
    mo: ['The seven rules of λω: (sort), (var), (weak), (form), (appl), (abst), (conv).', 'Five of them carry a sort s, and so work on two floors; (appl) works on both floors without one.'],
    vo: "Here is the whole system: seven rules. The sort axiom. The variable rule and weakening, which build contexts. Formation, which builds types and kinds. Application and abstraction. And conversion. Five of them mention a sort, and so work on two floors at once. Application works on both floors without needing one.",
    why: 'The Rule Wall payoff: the entire system on one screen.',
    svg: () => rule(250, 90, '(sort)', [], '∅ ⊢ ∗ : □', 'q', { s: 15 }) +
      rule(250, 200, '(var)', ['Γ ⊢ A : s'], 'Γ, x : A ⊢ x : A', 'd', { s: 15, dial: 'both' }) +
      rule(250, 310, '(weak)', ['Γ ⊢ A : B', 'Γ ⊢ C : s'], 'Γ, x : C ⊢ A : B', 's', { s: 15, dial: 'both' }) +
      rule(250, 420, '(form)', ['Γ ⊢ A : s', 'Γ ⊢ B : s'], 'Γ ⊢ A → B : s', 't', { s: 15, dial: 'both' }) +
      rule(680, 90, '(appl)', ['Γ ⊢ M : A → B', 'Γ ⊢ N : A'], 'Γ ⊢ MN : B', 'a', { s: 15 }) +
      rule(680, 200, '(abst)', ['Γ, x : A ⊢ M : B', 'Γ ⊢ A → B : s'], 'Γ ⊢ λx : A. M : A → B', 'b', { s: 15, dial: 'both' }) +
      rule(680, 310, '(conv)', ['Γ ⊢ A : B', 'Γ ⊢ B′ : s'], 'Γ ⊢ A : B′', 'f', { s: 15, side: 'if B =β B′', dial: 'both' }) +
      frag(1, t(690, 430, 'five carry a sort s: they work on two floors', { a: 'middle', s: 16, c: 'q', w: 700 }) +
        t(690, 458, '(appl) works on both without one', { a: 'middle', s: 14, c: 'd' })) });

  add({ s: 10, d: 32, ti: 'Unique, up to conversion', b: 'S10.2',
    tech: 'The Carry-Over Ledger: Subject Reduction, Church–Rosser and "every computation ends" tick green; caption "proofs not shown (Barendregt, 1992)". Uniqueness of Types turns amber with the note "up to conversion". Right: the x example, two type badges for one term, linked by =β.',
    mo: ['Most guarantees carry over: Subject Reduction, Church–Rosser, every computation ends.', 'One changes: Uniqueness of Types becomes unique up to conversion. If A : B₁ and A : B₂, then B₁ =β B₂.', 'The example: x has type (λα : ∗. α → α) β and type β → β. Two types, one up to computing.'],
    vo: "Most of the guarantees of simple types survive: computing preserves types, results don't depend on the order of computing, and every computation ends. One changes. A term no longer has exactly one type: x has type lambda alpha, alpha to alpha, applied to beta, and also beta to beta. But any two types of the same term are beta-equal. A term has one type, up to computing.",
    why: 'Answers question 3 of S0.2 and closes the ledger motif.',
    svg: () => checklist(80, 110, [['Subject Reduction', 'ok'], ['Church–Rosser', 'ok'], ['every computation ends', 'ok'], ['Uniqueness of Types', 'warn', 'up to conversion']], { s: 20, lh: 54, w: 330, f: [null, null, null, 1] }) +
      t(80, 340, 'proofs not shown (Barendregt, 1992)', { s: 13, c: 'd' }) +
      frag(1, term(80, 400, 'A : B₁  and  A : B₂   ⟹   B₁ =β B₂', { s: 22, wires: false })) +
      frag(2, term(770, 130, 'x', { s: 34, a: 'middle', wires: false }) + arr(750, 145, 690, 200, 'd') + arr(790, 145, 850, 200, 'd') +
        badge(660, 230, RED, { s: 15 }) + badge(880, 230, 'β → β', { s: 15 }) + t(770, 290, '=β', { a: 'middle', s: 24, c: 'f', w: 800, m: 1 }) +
        t(770, 330, 'two types, one up to computing', { a: 'middle', s: 15, c: 'd' })) });

  /* ============ S11 · The wider world ============ */
  add({ s: 11, d: 28, ti: 'System Fω', b: 'S11.1',
    tech: 'A card: 1972 · Jean-Yves Girard, System Fω, with its result in one line. The Dependency Grid returns: tt and yy lit; ty (terms on types, polymorphism) lights too; yt stays dark with "?".',
    mo: ['Girard, 1972: types depending on types, added to polymorphism, give System Fω. Its number functions are exactly those higher-order arithmetic proves total.', 'λω on its own is a stepping stone. In the grid, Fω lights terms depending on types as well: three cells lit, one dark.'],
    vo: "Types depending on types first appeared in Jean-Yves Girard's thesis in nineteen seventy-two, combined with polymorphism, where terms take types as inputs. He called the result System F omega. The functions on numbers it can define are exactly those that higher-order arithmetic can prove total. On its own, lambda omega is mostly a stepping stone. Put it together with polymorphism, and three of the four cells light up.",
    why: 'Places λω historically and in the grid without referring to any other video.',
    svg: () => card(60, 60, 420, 170, '1972 · Jean-Yves Girard', ['System Fω, in his PhD thesis:', 'types depending on types,', 'added to polymorphism'], 'f', { sans: 1, bs: 16, lh: 26 }) +
      t(60, 270, 'its functions on numbers: exactly those', { s: 15, c: 'd' }) + t(60, 294, 'higher-order arithmetic proves total', { s: 15, c: 'd' }) +
      frag(1, grid(540, 100, { lit: ['tt', 'yy', 'ty'], faint: ['yt'], cw: 160, ch: 70, tags: { ty: 'polymorphism' } }) + t(744, 300, 'Fω: three cells lit', { a: 'middle', s: 16, c: 'f', w: 700 })) });

  add({ s: 11, d: 30, ti: 'In real languages', b: 'S11.2',
    tech: 'A code card in Haskell 98 notation: [] :: * -> *, Maybe :: * -> *, Either :: * -> * -> *. Then the length type with two braces: Πα : ∗. "for every type α" (from polymorphism) and List α (from λω). Then a short caption: Haskell and Scala can take List itself as a parameter.',
    mo: ['Haskell writes kinds as * -> *: the list constructor, Maybe, Either.', 'A length function needs both ideas: Πα : ∗. List α → nat. For every type α, a list of α gives a number.', 'Haskell and Scala can take List itself as a parameter.'],
    vo: "You can see kinds in real languages. Haskell writes the kind of the list constructor as star to star, and Either, which takes two types, as star to star to star. A length function needs both ideas at once: for every type alpha, a list of alpha gives a number. The for-every comes from polymorphism. The list of alpha comes from type constructors. And some languages, like Haskell and Scala, let you take List itself as a parameter.",
    why: 'Grounds the abstract system in something programmers can try, with exact notation.',
    svg: () => {
      const L = 'Πα : ∗. List α → nat', s = 30, a = i => at(500, L, i, s);
      return code(60, 70, ['i|[]     :: * -> *', 'i|Maybe  :: * -> *', 'i|Either :: * -> * -> *'], { s: 20, title: 'Haskell (Haskell 98 report)' }) +
        t(560, 120, 'kinds, written * -> *', { s: 16, c: 'q' }) +
        frag(1, ty(500, 300, L, { s, a: 'middle' }) + line(a(0) - 10, 250, a(6) + 10, 250, 'f', { sw: 2 }) + t(a(3), 238, 'for every type α: polymorphism', { a: 'middle', s: 14, c: 'f', w: 700 }) +
          brace(a(8) - 10, a(13) + 10, 352, 'List α: a type constructor', 't')) +
        frag(2, t(500, 470, 'Haskell and Scala can take List itself as a parameter', { a: 'middle', s: 17, w: 600 }));
    } });

  add({ s: 11, d: 18, ti: 'Mini ID card', b: 'S11.3',
    tech: 'The ID card (scaled), rose header strip for this system. Rows appear one by one.',
    mo: ['λω: types depending on types. New: type constructors, kinds, □. Rules: seven, most on two floors. Kept: Subject Reduction, every computation ends, types unique up to conversion.'],
    vo: "In short: lambda omega. Types that depend on types. New: type constructors, kinds, and box. Seven rules, most of them working on two floors. And it keeps the guarantees, with types unique up to conversion.",
    why: 'A compact recap card, matching the format viewers will have seen for other systems without referring to them.',
    svg: () => idcard(270, 30, 0.85, { name: 'λω', fam: 'types on types', fc: 'q', rows: [['EXTENDED TO', 'System Fω (Girard, 1972)'], ['NEW', 'type constructors · kinds · the sort box'],
      ['RULES', 'seven, most of them on two floors'], ['KEPT', 'Subject Reduction · every computation ends\ntypes unique up to conversion']] }) });

  /* ============ S12 · Outro ============ */
  add({ s: 12, d: 40, ti: 'Types from types', b: 'S12',
    tech: 'Everything returns: the Level Tower (small, left), the seven rule pills, and the Dependency Grid. The recap line types in. The grid\'s last dark cell, types depending on terms, glows faintly. End on the title card.',
    mo: ['The tower, the seven rules, and the grid.', 'Recap: type constructors need kinds, kinds need □; the system derives its own types; one rule makes a type equal what it computes to.', 'The last dark cell glows: types depending on terms.', 'Title card: Types From Types.'],
    vo: "Let types take types as inputs, and you get type constructors. They need kinds, and kinds need a box. Types are no longer handed in from outside: the system derives them, with rules that work on two floors at once. And because types can compute, one more rule says that a type and what it computes to are the same. Terms on terms, terms on types, types on types. One combination is left: a type that depends on a term. That's where type theory goes next.",
    why: 'Closes every motif and points forward without naming any particular source or next video.',
    svg: () => tower(40, 40, { w: 260, fh: 52 }) + rrow(650, 40, RULES, 13, 8) +
      grid(470, 110, { lit: ['tt', 'yy', 'ty'], faint: ['yt'], cw: 150, ch: 56 }) +
      frag(1, t(500, 300, 'constructors need kinds, kinds need a box · the system derives its own types · a type equals what it computes to', { a: 'middle', s: 14 })) +
      frag(2, box(550, 174, 150, 56, 'q', { fo: 0.12, dash: 1 }) + t(625, 250, 'types on terms', { a: 'middle', s: 13, c: 'q' })) +
      frag(3, t(500, 420, 'Types From Types', { a: 'middle', s: 46, w: 800 }) + t(500, 462, 'type constructors, kinds, and a type system that checks its own types', { a: 'middle', s: 18, c: 'd' })) });

  let acc = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = acc; acc += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: acc };
})(typeof window !== 'undefined' ? window : globalThis);
