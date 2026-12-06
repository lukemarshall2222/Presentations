/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, stamp, card, idcard, check, g,
    term, brace, note, badge, plug, shelf, rule, flags, gauge, star, tcard, slot, grid, checklist } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Simple types in ninety seconds', fam: 'rc' },
    { id: 'S2', name: 'Terms that take types', fam: 'sl' },
    { id: 'S3', name: 'What type does it have?', fam: 'pi' },
    { id: 'S4', name: 'Two new rules', fam: 'ru' },
    { id: 'S5', name: 'The system λ2', fam: 'sy' },
    { id: 'S6', name: 'A derivation in λ2', fam: 'fl' },
    { id: 'S7', name: 'Computing in λ2', fam: 'be' },
    { id: 'S8', name: 'What carries over', fam: 'ok' },
    { id: 'S9', name: 'Data out of nothing', fam: 'da' },
    { id: 'S10', name: 'The wider world', fam: 'lg' },
    { id: 'S11', name: 'Where it came from', fam: 'hi' },
    { id: 'S12', name: 'Outro', fam: 'in' },
  ];

  // running examples (OUTLINE.md)
  const ID = 'λα : ∗. λx : α. x', ID_T = 'Πα : ∗. α → α';                       // the polymorphic identity
  const TW = 'λα : ∗. λf : α → α. λx : α. f(fx)', TW_T = 'Πα : ∗. (α → α) → α → α'; // Twice, the derivation hero
  const CMP = 'λα, β, γ : ∗. λf : α → β. λg : β → γ. λx : α. g(fx)';            // composition
  const CMP_T = 'Πα, β, γ : ∗. (α → β) → (β → γ) → α → γ';
  const CTX = ['α : ∗', 'x : α → α', 'β : ∗', 'y : (α → α) → β'];               // a λ2-context
  const at = (x, src, i, s, a = 'middle') => term.at(x, src, i, s, a);
  const idx = (src, ch, from = 0) => [...src].indexOf(ch, from);
  const len = s => [...s].length;
  // a term, then ' : ', then a type drawn on its own (so the type's variables are NOT bound by the term's λα)
  const j2 = (x, y, tm, ty, o = {}) => {
    const s = o.s || 22, cw = s * 0.6, n = len(tm) + 3 + len(ty), x0 = x - n * cw / 2;
    return term(x0, y, tm, { s, wires: o.wires, twires: o.twires }) + term(x0 + len(tm) * cw, y, ' : ' + ty, { s, wires: false, hl: o.hl, mark: o.mark });
  };
  // amber '?' at the end of a goal line
  const q = s => ({ [len(s) - 1]: 'a' });
  // a small rule-name pill, centred on x
  const rp = (x, y, name, c, s = 15) => pill(x - pill.width(name, s) / 2, y, name, c, { s, h: 30 });

  const F = [];
  const add = f => F.push(f);

  /* ============ S0 · Cold open ============ */
  add({ s: 0, d: 35, ti: 'Which one is the identity?', b: 'S0.1',
    tech: 'Three identity functions slide in along a top shelf, each with its lilac badge, then a trail of dots. Bottom left: the general λx : α. x tries a nat and jams (the plug kit, red shake). Bottom right: a teal λα : ∗. slides onto the front of the term, the card grows a star-shaped type slot, and three type cards drop into it in turn; each time the type flows down the teal wire into the α and the result appears below.',
    mo: ['Identity functions on a shelf: λx : nat. x, λx : bool. x, λx : nat → bool. x, and a trail of dots. One per type.', 'A general one, λx : α. x, with α a fixed unknown type. Feed it a number: the plug jams.', 'A teal λα : ∗. slides onto the front; the card grows a type slot.', 'nat, bool and nat → bool drop into the slot in turn. Out come the three identities, from one card.'],
    vo: "Here's the function that hands back whatever you give it. Or rather, here are several of them: one for numbers, one for booleans, one for functions. With simple types, every function is stuck at one type. A general version, with some fixed type alpha, won't take a number. What we want is one identity, tuned to a type when you use it. So let the function take the type as an input.",
    why: 'Opens on the exact itch λ2 scratches, in one concrete example. The viewer sees the answer (a type slot) before any formalism.',
    svg: () => [['λx : nat. x', 'nat → nat', 140], ['λx : bool. x', 'bool → bool', 400], ['λx : nat → bool. x', '(nat → bool) → nat → bool', 690]].map(([tm, ty, x]) =>
      term(x, 70, tm, { s: 20, a: 'middle', wires: false }) + badge(x, 110, ty, { s: 14 })).join('') + t(905, 75, '…', { a: 'middle', s: 30, c: 'd' }) +
      line(40, 145, 960, 145, 'k', { sw: 1.5 }) +
      frag(1, term(230, 235, 'λx : α. x', { s: 26, a: 'middle', wires: false }) + plug(190, 310, { fn: 'α → α', inT: 'α', argT: 'nat', fit: false, s: 18 }) +
        t(230, 380, 'α is one fixed type: a nat won\'t fit', { a: 'middle', s: 14, c: 'r' })) +
      frag(2, slot(700, 205, ID, { s: 22, w: 340, lab: 'one identity, tuned to a type' })) +
      frag(3, [['nat', 'λx : nat. x', 560], ['bool', 'λx : bool. x', 710], ['nat → bool', 'λx : nat → bool. x', 870]].map(([ty, tm, x]) =>
        tcard(x, 340, ty, { s: 14 }) + arr(x, 358, x, 392, 'f') + term(x, 420, tm, { s: 15, a: 'middle', wires: false })).join('') +
        t(715, 470, 'the same card, three types', { a: 'middle', s: 14, c: 'f', w: 600 })) });

  add({ s: 0, d: 25, ti: 'The promise', b: 'S0.2',
    tech: 'The Dependency Grid (a recurring motif): a 2 × 2 grid, rows terms / types, columns on terms / on types. The top-left cell is already lit blue; the top-right lights teal on cue. The two bottom cells stay faint with "?". Then three green pills tick in, then three lilac type cards for the data types.',
    mo: ['The Dependency Grid: terms depending on terms is lit (blue).', 'A second cell lights teal: terms depending on types.', 'Three green pills: unique types, types survive computing, every computation ends.', 'Three type cards, Nat, Bool and List: data built from types alone.'],
    vo: 'Terms that take types as inputs. They need one new kind of type and three new rules, and they keep every guarantee of simple types: unique types, types preserved by computing, and computations that always end. And they can build numbers, booleans and data structures out of nothing but types.',
    why: 'States the promise in two pictures: the grid (what is new) and the pills (what is kept). The grid returns at S1, S2 and the outro.',
    svg: () => grid(286, 70, { lit: ['tt', 'ty'], faint: ['yy', 'yt'], f: { ty: 1 }, tags: { tt: 'simple types', ty: 'λ2' } }) +
      frag(2, [['unique types', 120], ['types survive computing', 365], ['every computation ends', 640]].map(([l, x]) => pill(x, 268, l + ' ✓', 'g', { s: 15 })).join('')) +
      frag(3, [['Nat', 330], ['Bool', 500], ['List', 670]].map(([ty, x]) => tcard(x, 370, ty, { s: 20 })).join('') +
        t(500, 425, 'numbers, booleans, lists: built from types alone', { a: 'middle', s: 15, c: 't', w: 600 })) });

  /* ============ S1 · Simple types in ninety seconds ============ */
  add({ s: 1, d: 25, ti: 'Types and judgements', b: 'S1.1',
    tech: 'Self-contained recap, no callbacks. The grammar line types itself; then a judgement assembles with three braces (context / term / type). The context part sits on a faint slate band, so the shelf idea is planted.',
    mo: ['Types: built from type variables with one arrow. T = V | T → T.', 'A judgement: in this context, this term has this type. Braces label context, term, type.', 'Every binder carries its type: λx : σ. M.'],
    vo: 'A quick recap of simple types. Types are built from type variables with a single arrow: sigma to tau is the type of functions from sigma to tau. A judgement says: in this context, this term has this type. The context lists the types of the free variables. And every lambda carries the type of its variable.',
    why: 'The video is standalone, so the viewer gets exactly the simply typed machinery that λ2 extends, and nothing more.',
    svg: () => {
      const J = 'x : α → β, y : α ⊢ x y : β', s = 28, a = i => at(500, J, i, s);
      return term(500, 85, 'T = V | T → T', { s: 34, a: 'middle', type: true }) + t(500, 125, 'a type is a type variable, or an arrow between types', { a: 'middle', s: 15, c: 'd' }) +
        frag(1, `<rect x="${a(0) - 14}" y="198" width="${a(idx(J, '⊢')) - a(0) - 8}" height="46" rx="8" fill="#232833"/>` + term(500, 230, J, { s, a: 'middle' }) +
          brace(a(0) - 8, a(idx(J, '⊢') - 2) + 8, 262, 'context', 's') + brace(a(idx(J, '⊢') + 2) - 8, a(idx(J, 'y', 15)) + 8, 262, 'term', 'i') +
          brace(a(len(J) - 1) - 12, a(len(J) - 1) + 12, 262, 'type', 't') + t(500, 340, '"in this context, this term has this type"', { a: 'middle', s: 16, c: 'd' })) +
        frag(2, term(500, 430, 'λx : σ. M', { s: 30, a: 'middle', wires: false }) + t(500, 470, 'every binder carries its type', { a: 'middle', s: 15, c: 'b' }));
    } });

  add({ s: 1, d: 35, ti: 'Three rules, and flags', b: 'S1.2',
    tech: 'The Rule Wall starts here: three rule cards stacked on the left, each popping with its colour (grey var, amber appl, blue abst). In (abst), the x : σ tag visibly leaves the premiss context and lands as the λ annotation. Right: a small flag derivation, flags rising and poles drawing down.',
    mo: ['(var): a variable has the type its declaration says.', '(appl): a function from σ to τ applied to a σ gives a τ. The plug test.', '(abst): the declaration x : σ moves off the context and into the λ.', 'Flag notation: each declaration is a flag whose pole runs down beside the lines that may use it.'],
    vo: 'Three rules. The variable rule: a variable has the type its declaration says. The application rule: a function from sigma to tau, applied to a sigma, gives a tau. The abstraction rule: if M has type tau assuming x has type sigma, then lambda x, M is a function from sigma to tau, and the assumption moves into the lambda. Derivations are written with flags: each declaration is a flag, and its pole runs down beside every line that may use it.',
    why: 'Exactly the three rules that λ2 keeps and then twins with three teal ones; flags are the notation of S6.',
    svg: () => rule(230, 105, '(var)', [], 'Γ ⊢ x : σ', 'd', { s: 16, side: 'if x : σ is in Γ' }) +
      frag(1, rule(230, 225, '(appl)', ['Γ ⊢ M : σ → τ', 'Γ ⊢ N : σ'], 'Γ ⊢ MN : τ', 'a', { s: 16 })) +
      frag(2, rule(230, 345, '(abst)', ['Γ, x : σ ⊢ M : τ'], 'Γ ⊢ λx : σ. M : σ → τ', 'b', { s: 16 }) +
        t(230, 390, 'the declaration moves into the λ', { a: 'middle', s: 13, c: 'b' })) +
      frag(3, flags(560, 110, [{ flag: 'y : α → β', n: '(a)' }, { flag: 'z : α', n: '(b)' }, { line: 'yz : β', n: '(1)' }, { close: 1 },
        { line: 'λz : α. yz : α → β', n: '(2)' }, { close: 1 }, { line: 'λy : α → β. λz : α. yz : (α → β) → α → β', n: '(3)' }], { s: 14, lh: 38 }) +
        t(560, 400, 'flags: each pole runs beside the lines that may use it', { s: 13, c: 's' })) });

  add({ s: 1, d: 30, ti: 'Safe, and rigid', b: 'S1.3',
    tech: 'Three green pills tick on. The Dependency Grid returns with only the blue cell lit, tagged "first order". The stuck identities from F01 return as a row of small locked cards. The last caption is red.',
    mo: ['Three guarantees: Uniqueness of Types, Subject Reduction, Strong Normalisation.', 'The grid: simple types live in one cell, terms depending on terms. First order.', 'Every type has its own copy of every function: one identity per type.', 'And they compute little: on numbers, add and multiply, and little else.'],
    vo: "What do simple types buy? Every term has at most one type. Computing never changes a type. And every computation ends. Here, terms depend only on terms: a lambda abstracts a term variable, and application feeds in a term. That's called first order. But it's rigid: each function is built for one type, and stays there. And on numbers, you can add and multiply, and not much else.",
    why: 'Names the three properties the ledger in S8 carries over, and sets up both itches λ2 scratches: rigidity and weakness.',
    svg: () => [['Uniqueness of Types', 70], ['Subject Reduction', 375], ['Strong Normalisation', 655]].map(([l, x]) => pill(x, 30, l + ' ✓', 'g', { s: 15 })).join('') +
      frag(1, grid(286, 135, { lit: ['tt'], faint: [], tags: { tt: 'first order' } })) +
      frag(2, [['λx : nat. x', 220], ['λx : bool. x', 500], ['λx : list. x', 780]].map(([tm, x]) => box(x - 105, 340, 210, 50, 'k', { fo: 0.05 }) + term(x, 372, tm, { s: 17, a: 'middle', wires: false })).join('') +
        t(500, 420, 'one copy per type', { a: 'middle', s: 15, c: 'd' })) +
      frag(3, t(500, 490, 'on numbers: add and multiply, and little else', { a: 'middle', s: 17, c: 'r', w: 700 })) });

  /* ============ S2 · Terms that take types ============ */
  add({ s: 2, d: 35, ti: 'The polymorphic identity', b: 'S2.1',
    tech: 'The hero term, large, with its term wire above (x) and its TYPE wire below (teal, from the λα to the α in the annotation): the signature picture of λ2. Braces label the two halves. Then the type-slot animation twice: the type card drops in, flows down the teal wire into the annotation, and the λα : ∗. part folds away as →β fires.',
    mo: ['λα : ∗. λx : α. x, with its two binders: a type, then a value of that type.', '∗ is the type of all types: α : ∗ reads "α is a type".', 'Apply it to nat: (λα : ∗. λx : α. x) nat →β λx : nat. x.', 'Apply it to nat → bool: the identity on functions.', 'A term that depends on a type: second order. The grid\'s teal cell glows.'],
    vo: "Here it is: lambda alpha, lambda x of type alpha, x. The first lambda takes a type. Its own type is star, the type of all types: alpha, star just says alpha is a type. On its own it isn't an identity yet. Hand it a type, say nat, and compute: the nat flows into every alpha, and out comes the identity on numbers. Hand it nat to bool, and you get the identity on functions. A term that depends on a type: that's called second order.",
    why: 'The single most important picture of the video: a binder whose wire lands inside a type annotation.',
    svg: () => {
      const s = 38, a = i => at(500, ID, i, s);
      return term(500, 95, ID, { s, a: 'middle' }) +
        brace(a(0) - 10, a(6) + 8, 160, 'takes a type', 'f') + brace(a(8) - 10, a(16) + 10, 160, 'then a value of that type', 'b') +
        frag(1, t(500, 230, 'α : ∗   "α is a type"   ·   ∗ is the type of all types', { a: 'middle', s: 16, c: 'f', w: 600 })) +
        frag(2, term(500, 310, '(λα : ∗. λx : α. x) nat  →β  λx : nat. x', { s: 24, a: 'middle' }) + t(500, 345, 'the identity on numbers', { a: 'middle', s: 14, c: 'd' })) +
        frag(3, term(500, 405, '(λα : ∗. λx : α. x)(nat → bool)  →β  λx : nat → bool. x', { s: 21, a: 'middle' }) + t(500, 440, 'the identity on functions', { a: 'middle', s: 14, c: 'd' })) +
        frag(4, t(500, 505, 'a term that depends on a type: second order', { a: 'middle', s: 17, c: 'f', w: 700 }));
    } });

  add({ s: 2, d: 30, ti: 'Twice', b: 'S2.2',
    tech: 'First the simply typed doubling term, dim, with two red locks (σ and F are fixed). Then D, the polymorphic version, with braces. Two reductions follow; the second ends in a green n ↦ n + 2.',
    mo: ['Doubling a function, in simple types: λx : σ. F(Fx). Stuck at one σ and one F.', 'Abstract over both: D ≡ λα : ∗. λf : α → α. λx : α. f(fx).', 'D nat →β λf : nat → nat. λx : nat. f(fx): "apply twice", for numbers.', 'D nat suc ↠β λx : nat. suc(suc x): the function n ↦ n + 2.', 'Callout: one type argument, then two term arguments.'],
    vo: 'A second example: applying a function twice. In simple types you can write it, but only for one fixed type and one fixed function. Abstract over both: first the type, then the function. Give it nat, and you get "apply twice", for numbers. Give it the successor function too, and you get the function that adds two.',
    why: 'Twice is the derivation hero of S6 and the reduction chain of S7; introducing it here makes both familiar.',
    svg: () => {
      const s = 26, a = i => at(500, TW, i, s);
      return term(500, 65, 'λx : σ. F(Fx)', { s: 22, a: 'middle', ink: 'd', wires: false }) + t(500, 98, 'in simple types: stuck at one σ and one F', { a: 'middle', s: 14, c: 'r' }) +
        frag(1, t(140, 175, 'D ≡', { a: 'end', s: 26, m: 1 }) + term(500, 175, TW, { s, a: 'middle' }) +
          brace(a(0) - 8, a(6) + 8, 222, 'any type', 'f') + brace(a(8) - 8, a(18) + 8, 222, 'any function on it', 'b')) +
        frag(2, term(500, 310, 'D nat  →β  λf : nat → nat. λx : nat. f(fx)', { s: 21, a: 'middle' })) +
        frag(3, term(450, 375, 'D nat suc  ↠β  λx : nat. suc(suc x)', { s: 21, a: 'middle' }) + t(820, 375, 'n ↦ n + 2', { s: 20, c: 'g', w: 700 })) +
        frag(4, pill(500 - pill.width('one type argument, then two term arguments', 15) / 2, 440, 'one type argument, then two term arguments', 'f', { s: 15 }));
    } });

  add({ s: 2, d: 25, ti: 'Composition', b: 'S2.3',
    tech: 'Composition with three type binders; its three teal type wires fan out below the term to the annotations. Braces group the parts. Then a small A → B → C diagram with F, G and the curved G∘F arrow. The last beat is a line of language-neutral pseudo-code, set in mono, to make the "generics" link.',
    mo: ['∘ ≡ λα, β, γ : ∗. λf : α → β. λg : β → γ. λx : α. g(fx): three types, two functions, then g after f.', 'Feed it types A, B, C and functions F, G: it computes to λx : A. G(F x).', 'The picture: A → B → C, and the composite arrow.', 'What programmers call generics: write it once, pass in the types.'],
    vo: "And composition: three type arguments, then two functions, f and g, and the result is g after f. Feed it three types and two functions, and it computes to exactly the composite. This is what programmers call generics: write the code once, and pass in the types.",
    why: 'Shows several type binders at once (three teal wires) and connects λ2 to something every programmer has used.',
    svg: () => {
      const s = 19, a = i => at(500, CMP, i, s);
      return t(a(0) - 22, 90, '∘ ≡', { a: 'end', s: 22, m: 1 }) + term(500, 90, CMP, { s, a: 'middle' }) +
        brace(a(0) - 8, a(12) + 6, 140, 'three types', 'f') + brace(a(14) - 8, a(37) + 6, 140, 'two functions', 'b') + brace(a(39) - 6, a(len(CMP) - 1) + 6, 140, 'g after f', 'i') +
        frag(1, term(500, 245, '∘ A B C F G  =β  λx : A. G(F x)', { s: 24, a: 'middle', mark: { 2: 't', 4: 't', 6: 't' } })) +
        frag(2, t(330, 345, 'A', { a: 'middle', s: 26, c: 't', w: 700, m: 1 }) + arr(350, 337, 480, 337, 'i') + t(415, 325, 'F', { a: 'middle', s: 17, m: 1 }) +
          t(500, 345, 'B', { a: 'middle', s: 26, c: 't', w: 700, m: 1 }) + arr(520, 337, 650, 337, 'i') + t(585, 325, 'G', { a: 'middle', s: 17, m: 1 }) +
          t(670, 345, 'C', { a: 'middle', s: 26, c: 't', w: 700, m: 1 }) + `<path d="M335 360 Q500 420 662 362" fill="none" stroke="#5fd99a" stroke-width="2"/>` + t(500, 412, 'G ∘ F', { a: 'middle', s: 16, c: 'g', m: 1 })) +
        frag(3, t(500, 480, 'compose<A, B, C>(f, g)', { a: 'middle', s: 22, m: 1, c: 'f' }) + t(500, 515, 'what programmers call generics: write it once, pass in the types', { a: 'middle', s: 15, c: 'd' }));
    } });

  /* ============ S3 · What type does it have? ============ */
  add({ s: 3, d: 30, ti: 'A tempting guess', b: 'S3.1',
    tech: 'Two judgements stacked. The term halves are drawn with their wires; the type halves are drawn separately, so their α has NO wire back (it has escaped). A green ≡ joins the terms; a red ≢ joins the types. The escaped α\'s get a red dashed ring.',
    mo: ['Known: λx : α. x : α → α.', 'The guess: λα : ∗. λx : α. x : ∗ → (α → α). "Takes a type, returns an α → α".', 'Rename the bound α to β: the same term, but the guessed type changes. ≡ between the terms, ≢ between the types.', 'Diagnosis: on the left α is bound; on the right it has escaped. Its wire stops at the colon.'],
    vo: "What type should this have? We know the inner part has type alpha to alpha, so here's a guess: it takes a type, and returns an alpha to alpha. But rename the bound alpha to beta. That's the same term, since renaming a bound variable changes nothing. Yet the guessed type changes. The problem: on the left, alpha is bound. On the right, it has escaped.",
    why: 'Motivates Π the way the source does: by showing the naive arrow type breaks under renaming. The escaped variable is shown, not told.',
    svg: () => {
      const s = 24, A = 'λα : ∗. λx : α. x', TA = '∗ → (α → α)', B = 'λβ : ∗. λx : β. x', TB = '∗ → (β → β)', cw = s * 0.6, n = len(A) + 3 + len(TA), x0 = 500 - n * cw / 2;
      const tx = i => n1(x0 + (len(A) + 3 + i + 0.5) * cw);
      const n1 = v => Math.round(v * 10) / 10;
      return j2(500, 70, 'λx : α. x', 'α → α', { s: 22 }) + t(500, 108, 'known', { a: 'middle', s: 14, c: 'd' }) +
        frag(1, j2(500, 200, A, TA, { s }) + t(500, 245, '"takes a type, returns an α → α"', { a: 'middle', s: 14, c: 'd' })) +
        frag(2, j2(500, 320, B, TB, { s }) + t(at(500, 'x'.repeat(n), 8, s), 268, '≡', { a: 'middle', s: 26, c: 'g', w: 800 }) + t(tx(6), 268, '≢', { a: 'middle', s: 26, c: 'r', w: 800 })) +
        frag(3, [tx(5), tx(9)].map(x => `<circle cx="${x}" cy="192" r="15" fill="none" stroke="#ff6b6b" stroke-width="1.8" stroke-dasharray="4 3"/>`).join('') +
          t(320, 420, 'left: α is bound', { a: 'middle', s: 17, c: 'g', w: 700 }) + t(690, 420, 'right: α has escaped', { a: 'middle', s: 17, c: 'r', w: 700 }) +
          t(500, 465, 'its binding wire stops at the colon', { a: 'middle', s: 14, c: 'd' }));
    } });

  add({ s: 3, d: 30, ti: 'The Π binder', b: 'S3.2',
    tech: 'The full judgement with a Π type: the type now has its own teal wires (below the text) from Π\'s α to the two α\'s. Renamed copy below, with a green check. Then the types of Twice and composition, smaller.',
    mo: ['A new binder for types: λα : ∗. λx : α. x : Πα : ∗. α → α. "For every type α, a function from α to α."', 'Rename on both sides: the same term, the same type. ✓', 'The types of the other examples: D : Πα : ∗. (α → α) → α → α, and composition\'s Π over three types.'],
    vo: "The fix is a new binder, for types: pi. Pi alpha, alpha to alpha, reads: for every type alpha, a function from alpha to alpha. Now the alpha in the type is bound too, so renaming works on both sides at once. Twice gets the type: for every alpha, a function on alpha, to a function on alpha. And composition: for every alpha, beta and gamma.",
    why: 'The payoff of F09. Π is introduced as "the type-level twin of λα", with its own wires.',
    svg: () => term(500, 105, ID + ' : ' + ID_T, { s: 30, a: 'middle' }) +
      t(500, 190, 'Π: "for every type α, a function from α to α"', { a: 'middle', s: 17, c: 'f', w: 700 }) +
      frag(1, term(500, 270, 'λβ : ∗. λx : β. x : Πβ : ∗. β → β', { s: 22, a: 'middle' }) + t(500, 320, 'rename on both sides: the same term, the same type ✓', { a: 'middle', s: 15, c: 'g' })) +
      frag(2, term(80, 405, 'D : ' + TW_T, { s: 20 }) + term(80, 470, '∘ : ' + CMP_T, { s: 20 })) });

  add({ s: 3, d: 25, ti: 'Why "Π"?', b: 'S3.3',
    tech: 'An "infinitely long tuple": a rounded strip divided into compartments, each with a type on top (lilac) and that type\'s identity inside. The strip runs off the right edge with a fade. Then Σ and Π as maths signs.',
    mo: ['Πα : ∗. α → α, large.', 'Picture it as an endless tuple: one component per type, the identity on nat, on bool, on list, and so on.', 'Π is the product sign, as Σ is the sum sign: a Π-type is a product over all types. Also called product types.'],
    vo: "Why the letter pi? In mathematics, pi is the product sign, the way sigma is the sum sign. Picture a polymorphic function as an endless tuple, with one component for every type: the identity on numbers, the identity on booleans, and so on. A pi-type is the product of all those types.",
    why: 'An intuition for the notation, kept short. Flagged in the outline as optional.',
    svg: () => term(500, 75, ID_T, { s: 36, a: 'middle', type: true }) +
      frag(1, box(40, 150, 1000, 120, 'f', { fo: 0.05 }) + [['nat → nat', 'λx : nat. x'], ['bool → bool', 'λx : bool. x'], ['list → list', 'λx : list. x'], ['…', '…']].map(([ty, tm], i) =>
        (i ? line(40 + i * 235, 150, 40 + i * 235, 270, 'f', { sw: 1.5 }) : '') + term(157 + i * 235, 190, ty, { s: 16, a: 'middle', type: true }) + term(157 + i * 235, 240, tm, { s: 17, a: 'middle', wires: false })).join('') +
        t(500, 300, 'one component for every type', { a: 'middle', s: 15, c: 'd' })) +
      frag(2, t(330, 400, 'Σ', { a: 'middle', s: 54, c: 'p', w: 700 }) + t(330, 440, 'sum', { a: 'middle', s: 15, c: 'd' }) +
        t(670, 400, 'Π', { a: 'middle', s: 54, c: 'f', w: 700 }) + t(670, 440, 'product', { a: 'middle', s: 15, c: 'f' }) +
        t(500, 505, 'a Π-type is a product over all types: "product types"', { a: 'middle', s: 16, c: 'i' })) });

  /* ============ S4 · Two new rules ============ */
  add({ s: 4, d: 30, ti: '(abst2)', b: 'S4.1',
    tech: 'Two rule cards side by side: (abst) dim on the left, its new twin (abst2) in teal on the right; matching parts glow together. Below, an instance on a context shelf: the α : ∗ tag lifts off the shelf, flies into the front of the term as λα : ∗., and the type grows a Π.',
    mo: ['(abst2): from Γ, α : ∗ ⊢ M : A, conclude Γ ⊢ λα : ∗. M : Πα : ∗. A. Beside it, (abst), its twin.', 'An instance: α : ∗ on the shelf, ⊢ λx : α. x : α → α; the tag moves into the λ and the type gains a Π.', 'Contexts can now hold type declarations, α : ∗.'],
    vo: "Now the rules. The second-order abstraction rule is a twin of the ordinary one. If M has type A, assuming alpha is a type, then lambda alpha, M has type pi alpha, A. The declaration moves off the context and into the lambda, just as before, but this time it's a type declaration, and the type gains a pi instead of an arrow.",
    why: 'New rules are always shown beside their first-order twins: the Rule Wall motif.',
    svg: () => rule(240, 130, '(abst)', ['Γ, x : σ ⊢ M : τ'], 'Γ ⊢ λx : σ. M : σ → τ', 'b', { s: 15 }) +
      rule(690, 130, '(abst2)', ['Γ, α : ∗ ⊢ M : A'], 'Γ ⊢ λα : ∗. M : Πα : ∗. A', 'f', { s: 18 }) +
      frag(1, shelf(60, 230, 160, ['α : ∗']) + t(245, 272, '⊢', { s: 24, c: 'd', m: 1 }) + term(280, 272, 'λx : α. x : α → α', { s: 20 }) +
        arr(260, 300, 260, 345, 'f') + term(500, 385, '⊢ λα : ∗. λx : α. x : Πα : ∗. α → α', { s: 22, a: 'middle' }) + t(500, 430, 'the type declaration moves into the λ; the type gains a Π', { a: 'middle', s: 14, c: 'f' })) +
      frag(2, t(500, 500, 'new: contexts can hold type declarations, α : ∗', { a: 'middle', s: 17, c: 'f', w: 700 })) });

  add({ s: 4, d: 30, ti: '(appl2)', b: 'S4.2',
    tech: 'The (appl2) card, then the Π Badge animation: I wears a Π badge with a star slot; a nat type card drops in, the Π and its binder fold away, and the badge reads nat → nat. A teal pill states the side condition.',
    mo: ['(appl2): from Γ ⊢ M : Πα : ∗. A and Γ ⊢ B : ∗, conclude Γ ⊢ M B : A[α := B].', 'Instance: I : Πα : ∗. α → α and nat : ∗ give I nat : nat → nat. The nat card drops into the badge\'s slot.', 'A[α := B]: the type, with B for α. Side condition: B has to be a type.'],
    vo: "And the second-order application rule. If M has type pi alpha, A, and B is a type, then M applied to B has type A, with B in place of alpha. The polymorphic identity, applied to nat, has type nat to nat. The side condition matters: B has to be a type, or it wouldn't fit the slot.",
    why: 'Makes A[α := B] visible as a card dropping into a slot, the same gesture as the term-level reduction in F06.',
    svg: () => rule(500, 130, '(appl2)', ['Γ ⊢ M : Πα : ∗. A', 'Γ ⊢ B : ∗'], 'Γ ⊢ M B : A[α := B]', 'f', { s: 19 }) +
      frag(1, term(120, 290, 'I', { s: 32, a: 'middle' }) + t(120, 325, 'the identity', { a: 'middle', s: 12, c: 'd' }) + badge(290, 280, ID_T, { s: 20 }) + star(205, 254, 11, { dash: 1, fo: 0.05 }) +
        t(445, 290, '+', { a: 'middle', s: 28, c: 'd' }) + tcard(530, 280, 'nat', { s: 20 }) + t(530, 325, 'nat : ∗', { a: 'middle', s: 13, c: 'f', m: 1 }) +
        arr(600, 280, 660, 280, 'f') + term(700, 290, 'I nat', { s: 24 }) + badge(880, 280, 'nat → nat', { s: 20 })) +
      frag(2, t(500, 410, 'A[α := B]: the type A, with B put in for α', { a: 'middle', s: 16, c: 't' }) +
        pill(500 - pill.width('side condition: B has to be a type, B : ∗', 15) / 2, 445, 'side condition: B has to be a type, B : ∗', 'f', { s: 15 })) });

  /* ============ S5 · The system λ2 ============ */
  add({ s: 5, d: 35, ti: 'Five ways to build', b: 'S5.1',
    tech: 'The type grammar types itself (Π part teal). Five term cards pop in a row: the three familiar ones plus two teal second-order twins, each twin sliding in beside its first-order card. Then two kinds of variables, then a notation reminder.',
    mo: ['Types: T₂ = V | T₂ → T₂ | Πα : ∗. T₂. One new way to build a type.', 'Terms: five cards. Variable; application and type application; abstraction and type abstraction.', 'Two kinds of variables: term variables x, y, … and type variables α, β, ….', 'Notation: runs of binders combine. Πα, β : ∗. α → β → α means Πα : ∗. Πβ : ∗. α → β → α.'],
    vo: "Here's the whole system, called lambda two. Types: type variables, arrows, and now pi-types. Terms come in five shapes: a variable; two kinds of application, to a term or to a type; and two kinds of abstraction, over a term or over a type. So there are two kinds of variables: term variables like x and y, and type variables like alpha and beta. And runs of binders can be written together.",
    why: 'The complete grammar in one frame, organised as first-order cards with their second-order twins.',
    svg: () => term(500, 65, 'T₂ = V | T₂ → T₂ | Πα : ∗. T₂', { s: 28, a: 'middle', type: true }) +
      frag(1, [['variable', 'x', 'd'], ['application', 'M N', 'a'], ['type application', 'M B', 'f'], ['abstraction', 'λx : σ. M', 'b'], ['type abstraction', 'λα : ∗. M', 'f']].map(([nm, ex, c], i) => {
        const x = 45 + i * 185;
        return box(x, 120, 170, 100, c, { fo: 0.12 }) + t(x + 85, 148, nm, { a: 'middle', s: 14, c, w: 700 }) + term(x + 85, 195, ex, { s: ex.length > 4 ? 19 : 26, a: 'middle', wires: false, mark: ex === 'M B' ? { 2: 't' } : {} });
      }).join('') + t(500, 250, 'first order, and its second-order twin', { a: 'middle', s: 13, c: 'd' })) +
      frag(2, t(500, 320, 'two kinds of variables:', { a: 'middle', s: 16, c: 'd' }) + term(330, 360, 'x, y, …', { s: 22, a: 'middle', wires: false }) + t(330, 390, 'term variables', { a: 'middle', s: 13, c: 'd' }) +
        term(670, 360, 'α, β, …', { s: 22, a: 'middle', type: true }) + t(670, 390, 'type variables', { a: 'middle', s: 13, c: 'd' })) +
      frag(3, term(290, 470, 'Πα, β : ∗. α → β → α', { s: 20, a: 'middle', type: true }) + t(500, 470, 'means', { a: 'middle', s: 14, c: 'd' }) + term(730, 470, 'Πα : ∗. Πβ : ∗. α → β → α', { s: 20, a: 'middle', type: true })) });

  add({ s: 5, d: 40, ti: 'Declare before you use', b: 'S5.2',
    tech: 'The Context Shelf, now ordered: dependency threads (teal) run from each declaration up to the α : ∗ tags it mentions. Tags drop onto the shelf one by one and their threads draw. The last beat shuffles x : α → α above α : ∗ on a second shelf: the thread points down, snaps, and turns red.',
    mo: ['Two kinds of statement: M : σ, a term has a type; σ : ∗, σ is a type.', 'A λ2-context is built one declaration at a time: start empty; add α : ∗; add x : ρ once every type variable in ρ is declared.', 'Build it: α : ∗, then x : α → α (a thread runs up to α).', 'Then β : ∗ and y : (α → α) → β. dom = (α, x, β, y).', 'Shuffle x above α: the thread points down and snaps red. Not a λ2-context.'],
    vo: "Contexts change too. A statement can now say a term has a type, or that something is a type. And since type variables are now variables like any other, they have to be declared before anything uses them. Start from the empty context. Declare alpha. Now x can have type alpha to alpha. Declare beta, and y can use both. Swap x above alpha, and x would be using a type that doesn't exist yet. That's not a valid context.",
    why: 'The one genuinely new constraint on contexts, made visible as threads that must point upward.',
    svg: () => term(150, 60, 'M : σ', { s: 22, a: 'middle', wires: false }) + t(150, 88, 'a term has a type', { a: 'middle', s: 13, c: 'd' }) +
      term(420, 60, 'σ : ∗', { s: 22, a: 'middle', wires: false }) + t(420, 88, 'σ is a type', { a: 'middle', s: 13, c: 'f' }) +
      frag(1, card(520, 115, 440, 130, 'a λ2-context, one declaration at a time', ['∅  is one', 'add  α : ∗  for a new type variable', 'add  x : ρ  once every type variable in ρ', '           is already declared'], 's', { tc: 'f', bs: 14, lh: 19 })) +
      frag(2, shelf(60, 120, 300, [CTX[0], CTX[1], [CTX[2], { f: 3 }], [CTX[3], { f: 3 }]], { threads: true })) +
      frag(3, term(210, 318, 'dom = (α, x, β, y)', { s: 17, a: 'middle', wires: false })) +
      frag(4, shelf(560, 300, 260, ['x : α → α', 'α : ∗'], { threads: true, title: 'shuffled' }) + t(835, 360, '✗', { s: 34, c: 'r', w: 800 }) +
        t(690, 430, 'x uses α before α exists: not a λ2-context', { a: 'middle', s: 14, c: 'r' })) });

  add({ s: 5, d: 30, ti: 'The missing rule', b: 'S5.3',
    tech: 'Five rule pills in a row. The (appl2) card returns with its second premiss glowing amber and a "?" bubble; every pill is scanned for a conclusion of the form … : ∗, and none lights. Then (form) pins up in teal with its side conditions as a small note, and two instances.',
    mo: ['The rules so far: (var), (appl), (abst), (appl2), (abst2).', '(appl2) needs Γ ⊢ B : ∗, but no rule ever concludes anything of type ∗. (appl2) could never fire.', 'The fix, (form): Γ ⊢ B : ∗ if Γ is a λ2-context and every free type variable in B is declared in Γ.', 'Like (var), no premisses: it only appears at the leaves. α : ∗ ⊢ α → α : ∗.'],
    vo: "Put the rules side by side, and there's a gap. The second-order application rule needs to know that B is a type. But no rule ever concludes that something has type star. So that rule could never be used. The fix is a formation rule: B is a type, as long as every type variable in it has been declared. Like the variable rule, it has no premises, so it only appears at the leaves.",
    why: 'A small puzzle with a satisfying fix; it also explains why a third new rule is needed.',
    svg: () => [['(var)', 'd'], ['(appl)', 'a'], ['(abst)', 'b'], ['(appl2)', 'f'], ['(abst2)', 'f']].map(([n, c], i) => rp(180 + i * 160, 30, n, c)).join('') +
      frag(1, rule(500, 190, '(appl2)', ['Γ ⊢ M : Πα : ∗. A', 'Γ ⊢ B : ∗'], 'Γ ⊢ M B : A[α := B]', 'f', { s: 18 }) +
        `<rect x="568" y="128" width="134" height="30" rx="8" fill="#ffbf5e" fill-opacity=".18" stroke="#ffbf5e" stroke-width="1.6"/>` +
        t(500, 245, 'no rule concludes anything of type ∗: this rule could never fire', { a: 'middle', s: 15, c: 'r' })) +
      frag(2, rule(400, 345, '(form)', [], 'Γ ⊢ B : ∗', 'f', { s: 24, ns: 20 }) +
        note(600, 315, 330, 'if Γ is a λ2-context, and every\nfree type variable in B is declared in Γ', { c: 'f', s: 14, r: 0 })) +
      frag(3, term(330, 460, 'α : ∗ ⊢ α → α : ∗', { s: 20, a: 'middle' }) + term(680, 460, 'nat : ∗ ⊢ nat → nat : ∗', { s: 20, a: 'middle' }) +
        t(500, 510, 'like (var): no premisses, so only at the leaves', { a: 'middle', s: 14, c: 'd' })) });

  add({ s: 5, d: 25, ti: 'Six rules', b: 'S5.3',
    tech: 'The Rule Wall, complete: three first-order cards on top, their three teal twins pinned underneath in the same columns, joined by short dashed teal links. Then the definition of legal.',
    mo: ['The three rules of simple types: (var), (appl), (abst).', 'Their three teal twins pin up underneath: (form), (appl2), (abst2).', 'Legal: some λ2-context Γ and type ρ with Γ ⊢ M : ρ.'],
    vo: "So lambda two has six rules: the three of simple types, and three new ones, a twin for each. A term is legal if, in some valid context, it has some type.",
    why: 'The whole system on one wall, for reference, before it is used in S6.',
    svg: () => rule(150, 140, '(var)', [], 'Γ ⊢ x : σ', 'd', { s: 14, ns: 14, side: 'x : σ in Γ' }) +
      rule(470, 140, '(appl)', ['Γ ⊢ M : σ → τ', 'Γ ⊢ N : σ'], 'Γ ⊢ MN : τ', 'a', { s: 13, ns: 14 }) +
      rule(790, 140, '(abst)', ['Γ, x : σ ⊢ M : τ'], 'Γ ⊢ λx : σ. M : σ → τ', 'b', { s: 13, ns: 14 }) +
      frag(1, [150, 470, 790].map(x => line(x, 175, x, 245, 'f', { sw: 1.5 }) + '').join('').replace(/stroke-width="1.5"/g, 'stroke-width="1.5" stroke-dasharray="4 4"') +
        rule(150, 320, '(form)', [], 'Γ ⊢ B : ∗', 'f', { s: 14, ns: 14, side: 'B\'s type variables declared' }) +
        rule(470, 320, '(appl2)', ['Γ ⊢ M : Πα : ∗. A', 'Γ ⊢ B : ∗'], 'Γ ⊢ M B : A[α := B]', 'f', { s: 13, ns: 14 }) +
        rule(790, 320, '(abst2)', ['Γ, α : ∗ ⊢ M : A'], 'Γ ⊢ λα : ∗. M : Πα : ∗. A', 'f', { s: 13, ns: 14 })) +
      frag(2, t(500, 450, 'legal: in some λ2-context Γ, with some type ρ,', { a: 'middle', s: 17, c: 'g', w: 600 }) + term(500, 490, 'Γ ⊢ M : ρ', { s: 22, a: 'middle', wires: false })) });

  /* ============ S6 · A derivation in λ2 ============ */
  add({ s: 6, d: 35, ti: 'Typing Twice, goal by goal', b: 'S6.1',
    tech: 'Goal-directed search in flag notation, read upward. The goal line sits at the bottom with an amber "?". Each step raises a flag (teal for α : ∗, slate for term declarations) and opens a new goal line above. The margin note names the rule the term\'s shape picks. The last beat fills the two simply typed lines.',
    mo: ['Goal: λα : ∗. λf : α → α. λx : α. f(fx) : ?, in the empty context.', 'A second-order λ, so (abst2): flag α : ∗, and a new goal above.', 'Two ordinary λs, so (abst) twice: flags f : α → α and x : α.', 'What remains is simple types: fx : α and f(fx) : α, by (appl).'],
    vo: "Let's derive Twice's type. Start from what we want, with nothing assumed. The term starts with a second-order lambda, so the second-order abstraction rule must come last: raise a flag, alpha is a type, and ask for the type of the body. Two ordinary lambdas: two more flags, f and x. What's left is plain simple types: f x has type alpha, and so does f of f x.",
    why: 'The same goal-directed method as for simple types, with one new kind of flag; the viewer sees that λ2 derivations are not harder, only longer.',
    svg: () => {
      const L = [{ flag: 'α : ∗', n: '(a)', f: 1 }, { flag: 'f : α → α', n: '(b)', f: 2 }, { flag: 'x : α', n: '(c)', f: 2 },
        { line: 'fx : α', n: '(1)', why: '(appl) on (b), (c)', whyc: 'a', f: 3 }, { line: 'f(fx) : α', n: '(2)', why: '(appl) on (b), (1)', whyc: 'a', f: 3 }, { close: 1 },
        { line: 'λx : α. f(fx) : ?', n: '(l)', why: '(abst)', whyc: 'b', mark: q('λx : α. f(fx) : ?'), f: 2 }, { close: 1 },
        { line: 'λf : α → α. λx : α. f(fx) : ?', n: '(m)', why: '(abst)', whyc: 'b', mark: q('λf : α → α. λx : α. f(fx) : ?'), f: 2 }, { close: 1 },
        { line: TW + ' : ?', n: '(n)', why: '(abst2)', whyc: 'f', mark: q(TW + ' : ?') }];
      return flags(110, 70, L, { s: 18, lh: 42, whyX: 940 }) +
        t(60, 520, 'read upward: the term\'s shape picks the rule', { s: 14, c: 'd' });
    } });

  add({ s: 6, d: 30, ti: 'Types flow down', b: 'S6.1',
    tech: 'The same flag block. The three "?" goals turn into types one line at a time, bottom-up order reversed: each new type slides in from the line above it, growing an arrow (blue) or a Π (teal). The final type matches the guess from S3, which floats in faintly and locks on.',
    mo: ['The two simply typed lines are known.', 'λx : α. f(fx) : α → α (the x : α flag closes).', 'λf : α → α. λx : α. f(fx) : (α → α) → α → α.', 'λα : ∗. … : Πα : ∗. (α → α) → α → α (the α : ∗ flag closes into a Π).', 'The guess from earlier, now derived. ✓'],
    vo: "Now the types flow back down. Closing the x flag gives alpha to alpha. Closing the f flag gives a function on alpha, to a function on alpha. And closing the alpha flag turns it into a pi: for every type alpha. That's exactly the type we guessed, now derived.",
    why: 'Shows (abst) and (abst2) side by side in action: one adds an arrow, the other adds a Π.',
    svg: () => {
      const s = 18, cw = s * 0.6, X = 110, ind = 26;
      const L = [{ flag: 'α : ∗', n: '(a)' }, { flag: 'f : α → α', n: '(b)' }, { flag: 'x : α', n: '(c)' },
        { line: 'fx : α', n: '(1)', why: '(appl)', whyc: 'a' }, { line: 'f(fx) : α', n: '(2)', why: '(appl)', whyc: 'a' }, { close: 1 },
        { line: 'λx : α. f(fx) :', n: '(l)', why: '(abst)', whyc: 'b' }, { close: 1 },
        { line: 'λf : α → α. λx : α. f(fx) :', n: '(m)', why: '(abst)', whyc: 'b' }, { close: 1 },
        { line: TW + ' :', n: '(n)', why: '(abst2)', whyc: 'f' }];
      const ty = (depth, row, src, ty, k) => {
        const x = X + depth * ind + 12 + (len(src) + 1) * cw, y = 70 + row * 42;
        return fragOut(k, t(x, y, '?', { s, c: 'a', m: 1, w: 700 })) + frag(k, term(x, y, ty, { s, type: true }));
      };
      return flags(X, 70, L, { s, lh: 42, whyX: 940 }) +
        ty(2, 5, 'λx : α. f(fx) :', 'α → α', 1) + ty(1, 6, 'λf : α → α. λx : α. f(fx) :', '(α → α) → α → α', 2) + ty(0, 7, TW + ' :', TW_T, 3) +
        frag(4, t(500, 420, 'the guess from earlier, now derived ✓', { a: 'middle', s: 17, c: 'g', w: 700 }));
    } });

  add({ s: 6, d: 35, ti: 'Using it', b: 'S6.2',
    tech: 'A stack of numbered judgements, each adding one argument. The type column peels one layer per line: first the Π (teal) folds away as nat drops in, then one arrow per term argument. Margin notes name the rule. D abbreviates Twice (a small key at the top right).',
    mo: ['(5) ∅ ⊢ D : Πα : ∗. (α → α) → α → α.', '(6) By Thinning, the same in any λ2-context Γ.', '(7) Γ ⊢ nat : ∗ by (form); (8) Γ ⊢ D nat : (nat → nat) → nat → nat by (appl2).', '(9) Γ ⊢ suc : nat → nat; (10) Γ ⊢ D nat suc : nat → nat by (appl).', '(11) Γ ⊢ D nat suc two : nat. Each argument peels one layer off the type.'],
    vo: "Now use it. Because junk in the context doesn't matter, the judgement holds in any valid context. In one where nat is a type, the second-order application rule gives D nat a type: a function on numbers, to a function on numbers. Add the successor function, and D nat suc maps numbers to numbers. Add the number two, and the whole thing is a number. Each argument peels one layer off the type.",
    why: 'Shows (form) and (appl2) earning their keep in a realistic chain, and prepares the reduction chain in S7.',
    svg: () => [['(5)', '∅ ⊢ D : ' + TW_T, 'derived', 'd'], ['(6)', 'Γ ⊢ D : ' + TW_T, 'Thinning', 'd'], ['(7)', 'Γ ⊢ nat : ∗', '(form)', 'f'],
      ['(8)', 'Γ ⊢ D nat : (nat → nat) → nat → nat', '(appl2) on (6), (7)', 'f'], ['(9)', 'Γ ⊢ suc : nat → nat', 'given', 'd'],
      ['(10)', 'Γ ⊢ D nat suc : nat → nat', '(appl) on (8), (9)', 'a'], ['(11)', 'Γ ⊢ D nat suc two : nat', '(appl), with two : nat', 'a']].map(([n, j, why, c], i) => {
        const y = 75 + i * 52, el = t(80, y, n, { s: 14, c: 'd', a: 'end', m: 1 }) + term(100, y, j, { s: 19, wires: false }) + t(950, y, why, { s: 13, c, a: 'end' });
        const k = [0, 1, 2, 2, 3, 3, 4][i];
        return k ? frag(k, el) : el;
      }).join('') + t(950, 30, 'D = Twice', { s: 13, c: 'd', a: 'end' }) +
      frag(4, t(500, 470, 'each argument peels one layer off the type: first the Π, then one arrow each', { a: 'middle', s: 15, c: 'f' })) });

  /* ============ S7 · Computing in λ2 ============ */
  add({ s: 7, d: 30, ti: 'Two kinds of β', b: 'S7.1',
    tech: 'Two β rules, one per row, each with its gear colour (blue term-level, teal type-level). The example shows nat flowing along the teal type wire into the annotation. Then α-renaming extends to type binders, under λα and under Π.',
    mo: ['First order, as before: (λx : σ. M)N →β M[x := N]. A term goes in.', 'Second order: (λα : ∗. M)B →β M[α := B]. A type goes in.', 'Example: (λα : ∗. λx : α. x) nat →β λx : nat. x; nat flows into the annotation.', 'Renaming extends too: bound type variables can be renamed, under λα : ∗ and under Π.'],
    vo: "Computing works the same way, at both levels. Apply a term-level lambda to a term, and the term flows into the holes. Apply a type-level lambda to a type, and the type flows into the holes, which now sit inside type annotations. And bound type variables can be renamed, just like bound term variables.",
    why: 'One frame for the whole operational story of λ2; it is short because nothing surprising happens.',
    svg: () => term(500, 90, '(λx : σ. M)N  →β  M[x := N]', { s: 26, a: 'middle', wires: false }) + t(500, 130, 'first order: a term goes in', { a: 'middle', s: 15, c: 'b', w: 600 }) +
      frag(1, term(500, 210, '(λα : ∗. M)B  →β  M[α := B]', { s: 26, a: 'middle', wires: false, mark: { 11: 't', 25: 't' } }) + t(500, 250, 'second order: a type goes in', { a: 'middle', s: 15, c: 'f', w: 600 })) +
      frag(2, term(500, 330, '(λα : ∗. λx : α. x) nat  →β  λx : nat. x', { s: 22, a: 'middle' })) +
      frag(3, term(500, 435, 'λα : ∗. λx : α. x  =α  λβ : ∗. λx : β. x', { s: 19, a: 'middle', twires: false }) + term(500, 480, 'Πα : ∗. α → α  =α  Πβ : ∗. β → β', { s: 19, a: 'middle', twires: false }) +
        t(500, 520, 'bound type variables can be renamed too', { a: 'middle', s: 14, c: 'd' })) });

  add({ s: 7, d: 30, ti: 'The chain', b: 'S7.2',
    tech: 'Four lines of one reduction, each wearing the same nat badge on the right. Each step\'s argument glows as it goes in (teal for the type, amber for the terms). Bottom: two ways to know the badges are right; the easy one gets a green check.',
    mo: ['D nat suc two.', '→β a type goes in: (λf : nat → nat. λx : nat. f(fx)) suc two.', '→β a function goes in: (λx : nat. suc(suc x)) two.', '→β a number goes in: suc(suc two).', 'Every line has type nat: derive each one (laborious), or use Subject Reduction once (easy). ✓'],
    vo: "Here's Twice, applied to nat, the successor, and two. First the type goes in. Then the function. Then the number, leaving the successor of the successor of two. Every line has the same type, nat. You could derive each one. Or use Subject Reduction once: computing never changes a type.",
    why: 'The two kinds of β in one chain; Subject Reduction is used, not just stated.',
    svg: () => [['D nat suc two', '', 'f'], ['→β (λf : nat → nat. λx : nat. f(fx)) suc two', 'a type goes in', 'f'], ['→β (λx : nat. suc(suc x)) two', 'a function goes in', 'a'], ['→β suc(suc two)', 'a number goes in', 'a']].map(([s, l, c], i) => {
      const y = 80 + i * 75, el = term(80, y, s, { s: 21 }) + (l ? t(80, y + 26, l, { s: 13, c }) : '') + badge(900, y - 7, 'nat', { s: 18 });
      return i ? frag(i, el) : el;
    }).join('') + t(920, 40, 'D = Twice', { s: 13, c: 'd', a: 'end' }) +
      frag(4, card(80, 390, 390, 90, 'derive each one', ['four derivations: the laborious way'], 'd', { sans: 1, bs: 14 }) +
        card(530, 390, 390, 90, 'Subject Reduction, once ✓', ['computing never changes a type: the easy way'], 'g', { sans: 1, bs: 14 })) });

  /* ============ S8 · What carries over ============ */
  add({ s: 8, d: 30, ti: 'What carries over', b: 'S8.1',
    tech: 'The Carry-Over Ledger: a checklist whose lines tick green in two quick batches. Permutation gets an amber "!" and a note. A small shuffled shelf (from S5) replays its red snap beside it. Caption: proofs not shown.',
    mo: ['Free Variables, Thinning, Condensing, Generation, Subterm: ✓.', 'Uniqueness of Types, Substitution, Church–Rosser, Subject Reduction, Strong Normalisation: ✓.', 'Permutation: only if the result is still a λ2-context. The shuffled shelf snaps red again.'],
    vo: "What about the guarantees of simple types? Almost all of them carry over: every free variable is declared, junk in the context doesn't matter, the shape of a term picks its rule, types are unique, substitution and computing preserve types, and every computation ends. The one casualty is shuffling the context freely, because a declaration can now depend on an earlier one.",
    why: 'Lets the viewer trust λ2 without re-proving anything; the one exception ties back to F15.',
    svg: () => checklist(110, 80, [['Free Variables', 'ok'], ['Thinning', 'ok'], ['Condensing', 'ok'], ['Generation', 'ok'], ['Subterm', 'ok'], ['Uniqueness of Types', 'ok'],
      ['Substitution', 'ok'], ['Church–Rosser', 'ok'], ['Subject Reduction', 'ok'], ['Strong Normalisation', 'ok'], ['Permutation', 'warn', 'only if the result is still a λ2-context']],
      { s: 17, lh: 36, w: 330, f: [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 2] }) +
      frag(2, shelf(640, 150, 240, ['x : α → α', 'α : ∗'], { threads: true, title: 'shuffled' }) + t(895, 210, '✗', { s: 28, c: 'r', w: 800 })) +
      t(110, 520, 'proofs not shown', { s: 13, c: 'd' }) });

  add({ s: 8, d: 25, ti: 'Pause and try', b: 'S8.2',
    tech: 'Four declaration tags in a row; a teal ring timer counts 3-2-1 through a silence in the narration. Then "five" and the five orders, each drawn as four small tags with their threads; the two ordering constraints as a caption.',
    mo: ['How many orders of α : ∗, β : ∗, f : α → β, x : α make a legal context?', 'A three-second pause; the ring counts down.', 'Five: α β f x, α β x f, α x β f, β α f x, β α x f.', 'Why: α and β must come before f, and α before x.'],
    vo: "Your turn. In how many orders can these four declarations make a valid context? Pause, and count. [long pause] … Five. Alpha and beta must both come before f, and alpha before x.",
    why: 'A quick active beat that exercises the one new idea about contexts.',
    svg: () => t(500, 45, 'pause and try', { a: 'middle', s: 17, c: 'f', w: 800 }) + t(500, 80, 'in how many orders do these make a legal context?', { a: 'middle', s: 15, c: 'd' }) +
      ['α : ∗', 'β : ∗', 'f : α → β', 'x : α'].map((d, i) => box(170 + i * 170, 110, 150, 44, 's', { fo: 0.08 }) + term(245 + i * 170, 139, d, { s: 18, a: 'middle', wires: false })).join('') +
      frag(1, `<circle cx="500" cy="235" r="36" fill="none" stroke="#3fd1c0" stroke-width="5" opacity=".8"/>` + t(500, 247, '3', { a: 'middle', s: 32, c: 'f', w: 800 })) +
      frag(2, t(500, 330, 'five', { a: 'middle', s: 40, c: 'g', w: 800 }) +
        ['α β f x', 'α β x f', 'α x β f', 'β α f x', 'β α x f'].map((s, i) => term(140 + i * 180, 400, s, { s: 22, a: 'middle', wires: false, mark: Object.fromEntries([...s].map((c, k) => [k, /[αβ]/.test(c) ? 'f' : 'i'])) })).join('')) +
      frag(3, t(500, 470, 'α and β before f; α before x', { a: 'middle', s: 17, c: 'f', w: 600 })) });

  /* ============ S9 · Data out of nothing ============ */
  add({ s: 9, d: 35, ti: 'Numbers as a type', b: 'S9.1',
    tech: 'Nat\'s definition, large, with a plain-English reading. The numerals appear one per line; to the right of each, a tiny chain of f-arrows from a dot (zero arrows, one, two). Then Two applied to nat, suc and zero reduces to two sucs.',
    mo: ['Nat ≡ Πα : ∗. (α → α) → α → α: "for any type, given a step and a start, produce an answer".', 'The numerals: Zero, One, Two. Each takes a type, a step f and a start x, and applies f n times.', 'Two nat suc zero ↠β suc(suc zero): n means "apply n times".', 'No numbers were added to the language. The data type is a type; its values are terms.'],
    vo: "Now the surprise. Define a type called Nat: for any type alpha, given a step function and a starting point, produce an alpha. Its values are the numerals. Zero takes a type, a step, and a start, and returns the start. One applies the step once. Two applies it twice. Hand Two the successor function and zero, and it computes to two. No numbers were added to the language. The type is the data type.",
    why: 'The first payoff beyond polymorphism: data types from pure types.',
    svg: () => term(500, 75, 'Nat ≡ Πα : ∗. (α → α) → α → α', { s: 28, a: 'middle' }) + t(500, 120, '"for any type: given a step and a start, produce an answer"', { a: 'middle', s: 15, c: 'd' }) +
      frag(1, [['Zero ≡ λα : ∗. λf : α → α. λx : α. x', 0], ['One  ≡ λα : ∗. λf : α → α. λx : α. fx', 1], ['Two  ≡ λα : ∗. λf : α → α. λx : α. f(fx)', 2]].map(([s, n], i) => {
        const y = 190 + i * 52;
        let ch = `<circle cx="760" cy="${y - 6}" r="5" fill="#ebe7e0"/>`;
        for (let k = 0; k < n; k++) ch += arr(770 + k * 50, y - 6, 812 + k * 50, y - 6, 'g') + `<circle cx="${820 + k * 50}" cy="${y - 6}" r="5" fill="#ebe7e0"/>`;
        return term(80, y, s, { s: 18, twires: false }) + ch;
      }).join('')) +
      frag(2, term(500, 385, 'Two nat suc zero  ↠β  suc(suc zero)', { s: 22, a: 'middle' }) + t(500, 420, 'n means "apply the step n times"', { a: 'middle', s: 15, c: 'g' })) +
      frag(3, t(500, 495, 'no numbers were added to the language: the data type is a type', { a: 'middle', s: 17, c: 't', w: 700 })) });

  add({ s: 9, d: 35, ti: 'Successor and addition', b: 'S9.1',
    tech: 'Suc\'s definition, then a three-line reduction of Suc One ending in Two (green ≡). Then Add, with the "run n, then run m on top" reading drawn as two coloured runs of f-arrows.',
    mo: ['Suc ≡ λn : Nat. λβ : ∗. λf : β → β. λx : β. f(n β f x): run n, then one more f.', 'Suc One ↠β λβ : ∗. λf : β → β. λx : β. f(fx), which is Two.', 'Add ≡ λm, n : Nat. λα : ∗. λf : α → α. λx : α. m α f (n α f x): run n, then run m on top.', 'Add One Two computes to three applications of f.'],
    vo: "Successor: run n, then apply the step one more time. The successor of One computes to Two. Addition: run n from the start, then run m on top of the result. One plus two gives three steps.",
    why: 'Arithmetic as ordinary λ2 terms; numbers are behaviour, not primitives.',
    svg: () => term(500, 70, 'Suc ≡ λn : Nat. λβ : ∗. λf : β → β. λx : β. f(n β f x)', { s: 19, a: 'middle', twires: false }) + t(500, 105, 'run n, then one more f', { a: 'middle', s: 14, c: 'd' }) +
      frag(1, term(120, 165, 'Suc One', { s: 19 }) + term(120, 205, '→β λβ : ∗. λf : β → β. λx : β. f(One β f x)', { s: 19, wires: false }) +
        term(120, 245, '↠β λβ : ∗. λf : β → β. λx : β. f(fx)', { s: 19, wires: false }) + t(720, 245, '≡ Two ✓', { s: 20, c: 'g', w: 700 })) +
      frag(2, term(500, 340, 'Add ≡ λm, n : Nat. λα : ∗. λf : α → α. λx : α. m α f (n α f x)', { s: 17, a: 'middle', twires: false }) + t(500, 375, 'run n from the start, then run m on top', { a: 'middle', s: 14, c: 'd' })) +
      frag(3, term(250, 460, 'Add One Two', { s: 21, a: 'middle' }) + arr(340, 453, 400, 453, 'd') +
        `<circle cx="420" cy="453" r="5" fill="#ebe7e0"/>` + [0, 1, 2].map(k => arr(430 + k * 60, 453, 482 + k * 60, 453, k < 2 ? 'g' : 'a') + `<circle cx="${490 + k * 60}" cy="453" r="5" fill="#ebe7e0"/>`).join('') +
        t(500, 495, 'two from n (green), one from m (amber): three', { a: 'middle', s: 14, c: 'd' })) });

  add({ s: 9, d: 30, ti: 'Booleans as a type', b: 'S9.2',
    tech: 'Bool\'s definition and reading; True and False as two cards that each point at one of two option chips; Neg swaps the chips; And as a two-level choice. A final caption credits the general method.',
    mo: ['Bool ≡ Πα : ∗. α → α → α: "given two options of any type, pick one".', 'True picks the first; False picks the second.', 'Neg ≡ λu : Bool. λα : ∗. λx, y : α. u α y x: swap the options.', 'And ≡ λu, v : Bool. λβ : ∗. λx, y : β. u β (v β x y) y: if u is true, the answer is v; otherwise False.', 'Lists and trees work the same way (Böhm & Berarducci, 1985).'],
    vo: "Booleans work the same way. A Bool is anything that, given two options of any type, picks one. True picks the first, and False the second. Negation swaps the options. And: if u is true, the answer is v; otherwise, false. Lists and trees can be built the same way.",
    why: 'A second data type in fewer beats; the pattern (a data type is the type of its own eliminator) becomes visible.',
    svg: () => term(500, 70, 'Bool ≡ Πα : ∗. α → α → α', { s: 28, a: 'middle' }) + t(500, 110, '"given two options of any type, pick one"', { a: 'middle', s: 15, c: 'd' }) +
      frag(1, term(80, 175, 'True  ≡ λα : ∗. λx, y : α. x', { s: 19, twires: false }) + term(80, 215, 'False ≡ λα : ∗. λx, y : α. y', { s: 19, twires: false }) +
        t(640, 175, 'picks the first', { s: 15, c: 'g' }) + t(640, 215, 'picks the second', { s: 15, c: 'r' })) +
      frag(2, term(80, 290, 'Neg ≡ λu : Bool. λα : ∗. λx, y : α. u α y x', { s: 19, twires: false }) + t(80, 320, 'swap the options', { s: 14, c: 'd' })) +
      frag(3, term(80, 385, 'And ≡ λu, v : Bool. λβ : ∗. λx, y : β. u β (v β x y) y', { s: 19, twires: false }) + t(80, 415, 'if u is true, the answer is v; otherwise False', { s: 14, c: 'd' })) +
      frag(4, t(500, 490, 'lists and trees work the same way (Böhm & Berarducci, 1985)', { a: 'middle', s: 15, c: 't' })) });

  add({ s: 9, d: 25, ti: 'More power, still safe', b: 'S9.3',
    tech: 'Two cards side by side: simple types (short list, the rest greyed) and λ2 (long list, all green). Then the Strong Normalisation gauge from simple types returns, needle falling to zero, with its credit.',
    mo: ['Simple types, on numerals: addition ✓, multiplication ✓, and little else.', 'λ2: every function that second-order arithmetic can prove total. Exponentiation ✓, Ackermann\'s function ✓, and far beyond.', 'And every computation still ends: Strong Normalisation holds (Girard, 1971).'],
    vo: "So how strong is this? With simple types, on numbers, you could add and multiply, and little else. Lambda two can define every function that second-order arithmetic can prove total: exponentiation, Ackermann's function, and far beyond. And still, every computation ends.",
    why: 'Pays off the weakness planted in F05, and states the theorem that makes λ2 remarkable.',
    svg: () => card(60, 50, 400, 230, 'simple types, on numerals', [], 'b', { sans: 1 }) + checklist(90, 125, [['addition', 'ok'], ['multiplication', 'ok'], ['exponentiation', 'todo'], ['…', 'todo']], { s: 16, lh: 36, w: 300 }) +
      frag(1, card(540, 50, 400, 230, 'λ2', [], 'f', { sans: 1 }) + checklist(570, 125, [['addition', 'ok'], ['multiplication', 'ok'], ['exponentiation', 'ok'], ['Ackermann\'s function', 'ok']], { s: 16, lh: 36, w: 300 }) +
        t(740, 305, 'every function second-order arithmetic proves total', { a: 'middle', s: 13, c: 'f' })) +
      frag(2, gauge(500, 440, 55, 0.04, { l: 'every computation still ends' }) + t(500, 530, 'Strong Normalisation (Girard, 1971)', { a: 'middle', s: 13, c: 'd' })) });

  add({ s: 9, d: 30, ti: 'Falsity', b: 'S9.4',
    tech: '⊥ large, then its gold logic reading. An empty judgement with a red ✗ for "no closed term". Last, in a context that assumes x : ⊥, x β : β pops in with its gold caption.',
    mo: ['⊥ ≡ Πα : ∗. α: "a value of every type at once".', 'As logic: "every proposition is true" (gold).', 'No closed term has this type: falsity has no proof, so the logic is consistent.', 'But assume one, x : ⊥, and x β : β for any β: from falsity, anything.'],
    vo: "One more type: for every type alpha, an alpha. A value of every type at once. Read as logic, it says every proposition is true: it's falsity. No closed term has this type, which means falsity has no proof: the logic is consistent. But assume you had one, and you could produce a value of any type you like. From falsity, anything follows.",
    why: 'Connects λ2 back to propositions-as-types in one crisp example, without needing the full logic.',
    svg: () => term(500, 90, '⊥ ≡ Πα : ∗. α', { s: 40, a: 'middle' }) + t(500, 135, '"a value of every type at once"', { a: 'middle', s: 15, c: 'd' }) +
      frag(1, t(500, 185, 'as logic: "every proposition is true", falsity', { a: 'middle', s: 16, c: 'l', w: 600 })) +
      frag(2, term(500, 270, '∅ ⊢ ? : ⊥', { s: 26, a: 'middle', mark: { 4: 'a' } }) + t(620, 270, '✗', { s: 26, c: 'r', w: 800 }) +
        t(500, 310, 'no closed term: falsity has no proof, so the logic is consistent', { a: 'middle', s: 15, c: 'g' })) +
      frag(3, term(500, 405, 'β : ∗, x : ⊥ ⊢ x β : β', { s: 26, a: 'middle' }) + t(500, 450, 'assume one anyway, and you get anything: from falsity, anything', { a: 'middle', s: 15, c: 'l' })) });

  /* ============ S10 · The wider world ============ */
  add({ s: 10, d: 35, ti: 'Parametricity', b: 'S10.1',
    tech: 'A function box with a sealed lilac "α" crate going in and out: it can move the crate but not open it. Then an overloaded F whose three branches each peek at the type (red magnifiers). Then the consequence, in green.',
    mo: ['f : Πα : ∗. α → α must treat α as a black box (Reynolds, 1974).', 'An overloaded F that adds 1 to a number, takes the absolute value of a real and empties a list must inspect the type: not parametric.', 'Consequence: the only closed term of type Πα : ∗. α → α is the identity. The type alone tells you what it does.'],
    vo: "Polymorphic functions have a striking property, called parametricity. A function that works for every type can't look inside the type it's given: it has to treat it as a sealed box. A function that adds one to numbers but empties lists isn't like that: it has to inspect the type first. One consequence: the only closed term of type for every alpha, alpha to alpha, is the identity. The type alone tells you what the function does.",
    why: 'The deepest practical idea in λ2 for programmers, stated with one clean consequence.',
    svg: () => term(500, 60, 'f : Πα : ∗. α → α', { s: 26, a: 'middle', wires: false, twires: true }) + t(930, 40, 'Reynolds, 1974', { s: 13, c: 'd', a: 'end' }) +
      box(400, 100, 200, 90, 'k', { fo: 0.06 }) + t(500, 152, 'f', { a: 'middle', s: 26, m: 1 }) + box(290, 128, 46, 36, 't', { fo: 0.25, l: 'α', ls: 18, lm: 1 }) + arr(340, 146, 395, 146, 't') +
      arr(605, 146, 660, 146, 't') + box(665, 128, 46, 36, 't', { fo: 0.25, l: 'α', ls: 18, lm: 1 }) + t(500, 220, 'it can pass the box along, but never open it', { a: 'middle', s: 14, c: 'd' }) +
      frag(1, [['n : nat', 'n + 1'], ['x : real', '|x|'], ['l : list', 'empty list']].map(([a, b], i) => {
        const y = 285 + i * 38;
        return term(330, y, a, { s: 17, a: 'end', wires: false }) + arr(345, y - 6, 395, y - 6, 'd') + t(410, y, b, { s: 17, m: 1 });
      }).join('') + t(560, 290, 'F', { s: 22, m: 1, c: 'r' }) + t(600, 324, 'must inspect the type: not parametric', { s: 15, c: 'r' })) +
      frag(2, t(500, 445, 'the only closed term of type Πα : ∗. α → α is the identity', { a: 'middle', s: 17, c: 'g', w: 700 }) +
        t(500, 480, 'the type alone tells you what the function does', { a: 'middle', s: 15, c: 'd' })) });

  add({ s: 10, d: 35, ti: 'Self-application, tamed', b: 'S10.2',
    tech: 'λx. xx (with the "no type in simple types" red tag) above; below, its typed λ2 version with two term wires (x twice) and teal type wires; then the two uses of x explained; then the types are erased (fade out letter by letter) back to λx. xx. Ω gets a red caption; SN a green one.',
    mo: ['λx. xx: in simple types, no type.', 'In λ2: λx : (Πα : ∗. α → α). x (σ → σ)(x σ), in context σ : ∗.', 'Feed x a type first: x (σ → σ) is a function on σ → σ; x σ is its input, of type σ → σ.', 'Erase the types: it is λx. xx. But (λx. xx)(λx. xx) still has no type, and every computation still ends.'],
    vo: "Here's something simple types forbid: a function applied to itself. In lambda two, it can be typed. Let x be polymorphic. Feed it the type sigma to sigma, and it becomes a function on sigma to sigma. Feed it sigma, and it becomes something of type sigma to sigma, exactly the input the first one wants. Erase the types, and it's x applied to x. But the term that looped forever still has no type, and every computation still ends.",
    why: 'A surprising, concrete demonstration of the extra power, safely fenced by Strong Normalisation.',
    svg: () => term(500, 65, 'λx. xx', { s: 30, a: 'middle' }) + t(500, 100, 'in simple types: no type', { a: 'middle', s: 14, c: 'r' }) +
      frag(1, term(500, 190, 'λx : (Πα : ∗. α → α). x (σ → σ)(x σ)', { s: 24, a: 'middle' }) + t(500, 245, 'in context σ : ∗', { a: 'middle', s: 13, c: 'd' })) +
      frag(2, term(200, 300, 'x (σ → σ) : (σ → σ) → σ → σ', { s: 18, wires: false }) + t(640, 300, 'the first x: a function on σ → σ', { s: 14, c: 'b' }) +
        term(200, 340, 'x σ : σ → σ', { s: 18, wires: false }) + t(640, 340, 'the second x: its input', { s: 14, c: 'a' })) +
      frag(3, t(500, 405, 'erase the types:  λx. xx', { a: 'middle', s: 18, w: 600 }) + term(500, 455, '(λx. xx)(λx. xx)', { s: 20, a: 'middle', ink: 'r', wires: false }) + t(690, 455, 'still no type', { s: 14, c: 'r' }) +
        t(500, 505, 'and every computation still ends', { a: 'middle', s: 16, c: 'g', w: 700 })) });

  add({ s: 10, d: 30, ti: 'A circle that holds', b: 'S10.3',
    tech: 'Πα : ∗. α → α : ∗ with a teal loop arrow from the final ∗ back to the ∗ inside the quantifier: the type quantifies over a collection it belongs to. Then an old card for Russell (sepia tone), then a green CONSISTENT stamp for Girard.',
    mo: ['Πα : ∗. α → α is itself a type, of type ∗, yet it talks about every type, including itself.', 'Definitions like that are called impredicative.', 'Russell banned impredicativity from his theory of types, fearing contradictions (Whitehead & Russell, 1910).', 'Girard showed the circle is harmless: λ2 is consistent.'],
    vo: "There's a circle hiding here. For every alpha, alpha to alpha is itself a type, yet it talks about every type, itself included. Definitions like that are called impredicative. Bertrand Russell banned them from his theory of types, fearing contradictions. Girard showed that here, the circle is harmless: lambda two is consistent.",
    why: 'A short history-of-ideas beat that makes the system feel daring, and resolved.',
    svg: () => {
      const S = ID_T + ' : ∗', s = 34, a = i => at(500, S, i, s);
      return term(500, 110, S, { s, a: 'middle', twires: false }) +
        `<path d="M${a(len(S) - 1)} 70 C${a(len(S) - 1)} 20 ${a(4)} 20 ${a(4)} 70" fill="none" stroke="#3fd1c0" stroke-width="2.2" marker-end="url(#ah)"/>` +
        `<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#3fd1c0"/></marker></defs>` +
        t(500, 160, 'a type that talks about every type, itself included', { a: 'middle', s: 15, c: 'd' }) +
        frag(1, t(500, 220, 'impredicative', { a: 'middle', s: 26, c: 'f', w: 800 })) +
        frag(2, box(150, 280, 330, 110, 'p', { fo: 0.06 }) + t(315, 315, 'Russell: banned', { a: 'middle', s: 18, w: 700 }) +
          t(315, 345, 'feared contradictions', { a: 'middle', s: 14, c: 'd' }) + t(315, 372, '(Whitehead & Russell, 1910)', { a: 'middle', s: 13, c: 'd' })) +
        frag(3, stamp(700, 335, 'CONSISTENT', 'g', { s: 24 }) + t(700, 410, 'Girard: the circle is harmless', { a: 'middle', s: 15, c: 'g' }));
    } });

  add({ s: 10, d: 30, ti: 'The cost: inference', b: 'S10.4',
    tech: 'Two panels: simple types (λx. x → infer → α → α, green check) and λ2 (λx. xx → infer → a red "?" that never resolves, with the undecidability credit). Then a bridge panel underneath: the weaker polymorphism of real languages.',
    mo: ['Simple types: a compiler can find the types for you. λx. x gets α → α. ✓', 'Full λ2: type inference is undecidable (Wells, 1994).', 'Programming languages use a weaker polymorphism that keeps inference decidable (Milner, 1978; Damas & Milner, 1982): the polymorphism of ML and Haskell.'],
    vo: "There is a price. With simple types, a compiler can work out the types for you. With full lambda two, it can't: type inference is undecidable. So real languages stop just short. They use a weaker polymorphism that keeps inference automatic. That's the polymorphism in languages like ML and Haskell.",
    why: 'Ends the wider-world section on the trade-off a programmer actually meets.',
    svg: () => card(60, 50, 400, 210, 'simple types', [], 'b', { sans: 1 }) + term(170, 150, 'λx. x', { s: 26, a: 'middle', wires: false }) + arr(225, 143, 290, 143, 'd') + t(258, 130, 'infer', { a: 'middle', s: 12, c: 'd' }) +
      badge(360, 143, 'α → α', { s: 20 }) + t(260, 220, 'a compiler can find the types ✓', { a: 'middle', s: 15, c: 'g' }) +
      frag(1, card(540, 50, 400, 210, 'full λ2', [], 'f', { sans: 1 }) + term(650, 150, 'λx. x', { s: 26, a: 'middle', wires: false }) + arr(705, 143, 770, 143, 'd') + t(738, 130, 'infer', { a: 'middle', s: 12, c: 'd' }) +
        t(840, 155, '?', { a: 'middle', s: 34, c: 'r', w: 800 }) + t(740, 220, 'undecidable (Wells, 1994)', { a: 'middle', s: 15, c: 'r' })) +
      frag(2, box(150, 320, 700, 140, 'a', { fo: 0.06 }) + t(500, 365, 'real languages stop just short', { a: 'middle', s: 18, w: 700 }) +
        t(500, 398, 'a weaker polymorphism keeps inference automatic', { a: 'middle', s: 15, c: 'd' }) + t(500, 430, 'Milner (1978) · Damas & Milner (1982) · ML, Haskell', { a: 'middle', s: 14, c: 'a' })) });

  /* ============ S11 · Where it came from ============ */
  add({ s: 11, d: 35, ti: 'Where it came from', b: 'S11',
    tech: 'Two discovery cards side by side, years on top. Then the mini ID card (scaled), then further reading.',
    mo: ['Girard, 1972: System F, for proof theory. Reynolds, 1974: the polymorphic lambda calculus, for programming. Independently.', 'ID card: λ2. Introduced by Girard (1972) and Reynolds (1974); new: terms that depend on types, Π-types; key facts; cost.', 'Further reading: Girard, Lafont & Taylor, Proofs and Types (1989).'],
    vo: "It was discovered twice. Jean-Yves Girard defined it in his thesis in nineteen seventy-two, calling it System F, to capture the functions that second-order arithmetic proves total. Two years later, John Reynolds found it independently, as the polymorphic lambda calculus, to capture what it means for a program to work uniformly at every type.",
    why: 'The two motivations (logic and programming) in one picture, mirroring the two halves of the video.',
    svg: () => card(60, 40, 400, 140, '1972 · Jean-Yves Girard', ['System F, in his PhD thesis', 'for proof theory: the functions', 'second-order arithmetic proves total'], 'f', { sans: 1, bs: 15, lh: 24 }) +
      card(540, 40, 400, 140, '1974 · John Reynolds', ['the polymorphic lambda calculus', 'for programming: parametricity'], 'a', { sans: 1, bs: 15, lh: 24 }) +
      t(500, 205, 'independently', { a: 'middle', s: 13, c: 'd' }) +
      frag(1, idcard(40, 230, 0.68, { name: 'λ2', fam: 'second order', fc: 'f', rows: [['INTRODUCED', 'Girard 1972; Reynolds 1974'], ['NEW', 'terms that depend on types; Π-types'],
        ['KEY FACTS', 'unique types · types survive computation\nevery computation ends'], ['COST', 'type inference is undecidable']] })) +
      frag(2, t(470, 330, 'further reading', { s: 16, c: 'd', w: 700 }) + t(470, 368, 'Girard, Lafont & Taylor (1989):', { s: 17 }) + t(470, 396, 'Proofs and Types', { s: 17, c: 'f' })) });

  /* ============ S12 · Outro ============ */
  add({ s: 12, d: 40, ti: 'For every type', b: 'S12',
    tech: 'Everything returns: the six rule pills (two rows, teal twins under their first-order cards) and the Dependency Grid with two cells lit. The two dark cells glow softly with their names. End on the title card.',
    mo: ['The six rules and the Dependency Grid, two cells lit.', 'Recap line: one function serves every type; Π says "for every type"; the guarantees still hold.', 'The two dark cells glow faintly: types depending on types, types depending on terms.', 'Title card: For Every Type.'],
    vo: "Let terms take types as inputs, and one function serves every type. A new binder, pi, says for every type. Two new rules use it, and one more says what counts as a type. Everything simple types promised still holds, and numbers and booleans fall out of the types themselves. Terms can depend on terms, and now on types. What if types could depend on things too? That's where type theory goes next.",
    why: 'Closes every motif and points forward without naming any particular source or next chapter.',
    svg: () => [['(var)', 'd'], ['(appl)', 'a'], ['(abst)', 'b']].map(([n, c], i) => rp(80 + i * 110, 40, n, c, 14)).join('') +
      [['(form)', 'f'], ['(appl2)', 'f'], ['(abst2)', 'f']].map(([n, c], i) => rp(80 + i * 110, 85, n, c, 14)).join('') +
      grid(470, 50, { lit: ['tt', 'ty'], faint: ['yy', 'yt'], cw: 150, ch: 56 }) +
      frag(1, t(500, 245, 'one function serves every type · Π says "for every type" · the guarantees still hold', { a: 'middle', s: 15 })) +
      frag(2, box(550, 122, 150, 56, 'f', { fo: 0.1, dash: 1 }) + box(708, 122, 150, 56, 'f', { fo: 0.1, dash: 1 }) +
        t(625, 200, 'types on terms', { a: 'middle', s: 12, c: 'f' }) + t(783, 200, 'types on types', { a: 'middle', s: 12, c: 'f' })) +
      frag(3, t(500, 420, 'For Every Type', { a: 'middle', s: 46, w: 800 }) + t(500, 462, 'functions that take types as inputs', { a: 'middle', s: 18, c: 'd' })) });

  let acc = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = acc; acc += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: acc };
})(typeof window !== 'undefined' ? window : globalThis);
