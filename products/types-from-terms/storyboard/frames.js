/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, card, idcard, g, term, brace, shelf, rule, flags, grid, tower, dial,
    machine, mach, code, vcard, lamp, prop, logic, ndrule, dict, dplug, ring, badge } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Simple types in ninety seconds', fam: 'rc' },
    { id: 'S2', name: 'Families of types', fam: 'fm' },
    { id: 'S3', name: 'Π: the output type depends on the input', fam: 'pi' },
    { id: 'S4', name: 'The rules of λP', fam: 'ru' },
    { id: 'S5', name: 'A first derivation', fam: 'dv' },
    { id: 'S6', name: 'Propositions as types', fam: 'pa' },
    { id: 'S7', name: 'Implication and for-all', fam: 'lo' },
    { id: 'S8', name: 'Proving a theorem, backwards', fam: 'bw' },
    { id: 'S9', name: 'Your turn', fam: 'yt' },
    { id: 'S10', name: 'The wider world', fam: 'lg' },
    { id: 'S11', name: 'Outro', fam: 'in' },
  ];

  // running examples (OUTLINE.md)
  const L18 = 'λx : A. λy : P x. y';                      // the inhabitant built in S5
  const T18 = 'Πx : A. P x → P x';                        // its type
  const PRF = 'λz : (Πx : S. Πy : S. Q x y). λu : S. z u u'; // the proof object of S8
  const GOAL = '(Πx : S. Πy : S. Q x y) → Πu : S. Q u u';     // the theorem, coded
  const RULES = [['(sort)', 'q'], ['(var)', 'd'], ['(weak)', 's'], ['(form)', 't'], ['(appl)', 'a'], ['(abst)', 'b'], ['(conv)', 'f']];
  const PI3 = new Set(['(form)', '(appl)', '(abst)']);     // the three rules rewritten for Π
  const len = s => [...s].length;
  const at = (x, src, i, s, a = 'middle') => term.at(x, src, i, s, a);
  const ty = (x, y, src, o = {}) => term(x, y, src, { type: true, ...o });
  const rp = (x, y, name, c, s = 15) => pill(x - pill.width(name, s) / 2, y, name, c, { s, h: 30 });
  // a row of rule pills centred on x; o.pi marks the rules rewritten for Π with a coral Π badge
  const rrow = (x, y, list, s = 15, gap = 12, o = {}) => {
    const W = list.map(([n]) => pill.width(n, s)), tot = W.reduce((a, b) => a + b, 0) + gap * (list.length - 1);
    let px = x - tot / 2;
    return list.map(([n, c], i) => {
      let el = pill(px, y, n, c, { s, h: 30 });
      if (o.pi && PI3.has(n)) el += `<circle cx="${px + W[i] - 4}" cy="${y + 2}" r="10" fill="#16181d" stroke="${D.col('c')}" stroke-width="1.8"/>` + t(px + W[i] - 4, y + 7, 'Π', { a: 'middle', s: 13, c: 'c', w: 800 });
      px += W[i] + gap; return el;
    }).join('');
  };
  // a small sans label followed by a mono context (so ∗ and □ are drawn as glyphs), centred on cx
  const ctxl = (cx, y, lab, src, s = 13) => { const lw = [...lab].length * s * 0.5, x0 = cx - (lw + 8 + term.w(src, s)) / 2; return t(x0, y, lab, { s, c: 's' }) + term(x0 + lw + 8, y, src, { s, wires: false }); };
  const no = (x, y, s = 20) => t(x, y, '✗', { s, c: 'r', w: 800 });
  const yes = (x, y, s = 20) => t(x, y, '✓', { s, c: 'g', w: 800 });
  // a lilac type card with an optional coral mark on some glyphs, centred on x
  const tybox = (x, y, src, o = {}) => {
    const s = o.s || 24, w = term.w(src, s) + 40, h = s * 2;
    return box(x - w / 2, y - h * 0.68, w, h, o.c || 't', { fo: 0.1 }) + ty(x, y, src, { s, a: 'middle', mark: o.mark, wires: false });
  };
  // a ⟺ chain of statements; items: [text, kind ('l' logic | 's' sans | 't' term), step]
  const chain = (x, y, items, o = {}) => items.map(([tx, k, f], i) => {
    const yy = y + i * (o.lh || 46), s = o.s || 17;
    const el = (i ? t(x - 26, yy, '⟺', { s: 16, c: 'd', a: 'middle' }) : '') +
      (k === 'l' ? logic(x, yy, tx, { s }) : k === 't' ? term(x, yy, tx, { s, wires: false }) : t(x, yy, tx, { s: s - 1, c: 'i' }));
    return f != null ? frag(f, el) : el;
  }).join('');
  // dictionary rows (the full nine)
  const DICT = [['S is a set', 'S : ∗', { sans: 1 }], ['A is a proposition', 'A : ∗', { sans: 1 }], ['a ∈ S', 'a : S'], ['p proves A', 'p : A', { sans: 1 }],
    ['P is a predicate on S', 'P : S → ∗', { sans: 1 }], ['A ⇒ B', 'A → B'], ['∀x∈S P(x)', 'Πx : S. P x'], ['(⇒-elim), (∀-elim)', '(appl)', { rc: 'a' }], ['(⇒-intro), (∀-intro)', '(abst)', { rc: 'b' }]];

  const F = [];
  const add = f => F.push(f);

  /* ============ S0 · Cold open ============ */
  add({ s: 0, d: 30, ti: 'A type with a number in it', b: 'S0.1',
    tech: 'Left half: a lilac type card V 3, the 3 in coral (a value inside a type). A grey vector card ⟨4, 1, 7⟩ drops in under it and fits (green ✓); ⟨4, 1⟩ bounces off, tilted red. Right half: a proposition card P 3, "3 is prime", with a dark Inhabitant Lamp. On the last step a green proof card plugs in under it and the lamp lights.',
    mo: ['V 3: the type of vectors of exactly three numbers.', '⟨4, 1, 7⟩ fits. ⟨4, 1⟩ bounces off: wrong length, wrong type.', 'P 3: the statement "3 is prime", as a type. Its lamp is dark.', 'A value of this type would be a proof. Plug one in, and the lamp lights.'],
    vo: "Here's a type with a number inside it: vectors of exactly three numbers. Four, one, seven fits. Four, one doesn't: wrong length, so wrong type. Change the three, and you get a different type: a type that depends on a value. And here's a stranger one: a type that is a statement. Three is prime. What would a value of this type be? A proof.",
    why: 'Opens on the two faces of the new idea, before any notation: types indexed by values (vectors) and types that are statements (propositions). Both return in S2 and S6.',
    svg: () => tybox(250, 100, 'V 3', { s: 30, mark: { 2: 'c' } }) + t(250, 160, 'vectors of exactly three numbers', { a: 'middle', s: 15, c: 'd' }) +
      frag(1, vcard(180, 230, '⟨4, 1, 7⟩', { s: 20 }) + yes(250, 238, 24) +
        `<g transform="rotate(-12 330 300)">${vcard(330, 300, '⟨4, 1⟩', { s: 20, c: 'r' })}</g>` + no(388, 304, 24) + t(250, 360, 'wrong length, wrong type', { a: 'middle', s: 14, c: 'r' })) +
      frag(2, prop(560, 60, 'P 3', { s: 30, say: '"3 is prime"', w: 300 }) + t(710, 245, 'a type that is a statement', { a: 'middle', s: 15, c: 'd' })) +
      frag(3, prop(560, 60, 'P 3', { s: 30, say: '"3 is prime"', w: 300, st: 'on', proof: 'a proof' }) + t(710, 300, 'its values are proofs', { a: 'middle', s: 16, c: 'g', w: 700 })) });

  add({ s: 0, d: 24, ti: 'The missing cell', b: 'S0.2',
    tech: 'The Dependency Grid (recurring motif): rows terms / types, columns on terms / on types. Top-left (terms on terms) lit blue from the start. Bottom-left, types on terms, lights coral on cue: λn : nat. V n. The two right-hand cells stay faint with captions. Then three promise cards drop in, one per sentence.',
    mo: ['The Dependency Grid: terms depending on terms is lit.', 'Types depending on terms lights, directly below.', 'Types become families: one type for every value.', 'A statement is a type, and a proof is a program.', 'Checking a proof is just type checking.'],
    vo: "Ordinary functions are terms that depend on terms. Now let types depend on terms, and two things happen. Types become families: one type for every value. And logic moves into the type system. A statement is a type, a proof is a program, and checking a proof is just type checking.",
    why: 'States what the video delivers. The grid returns in S2 and the outro; the three promises are paid off in S2, S6–S7 and S8.',
    svg: () => grid(286, 50, { lit: ['tt', 'yt'], faint: ['ty', 'yy'], f: { yt: 1 }, cap: { ty: 'polymorphism', yy: 'type constructors' }, tags: { tt: 'ordinary functions', yt: 'families of types' } }) +
      [['types become families:\none type for every value', 40, 'c'], ['a statement is a type,\na proof is a program', 355, 't'], ['checking a proof\nis type checking', 670, 'g']].map(([q, x, c], i) =>
        frag(i + 2, box(x, 300, 290, 92, c, { fo: 0.08 }) + t(x + 145, 338, q, { a: 'middle', s: 17, w: 700, c }))).join('') });

  /* ============ S1 · Recap ============ */
  add({ s: 1, d: 28, ti: 'Terms, types, judgements', b: 'S1.1',
    tech: 'Top: three lilac type badges (nat, α → β, (nat → nat) → nat). Middle: three term cards (variable, application, function), each in its rule colour. Bottom: the judgement x : nat, f : nat → nat ⊢ f x : nat with braces context / term / type. Last: nat : ∗ with its reading "nat is a type"; ∗ is rose.',
    mo: ['Types: type names, type variables, and one arrow.', 'Terms: variables, applications, and functions whose binder carries a type.', 'A judgement: in this context, this term has this type.', 'One more symbol: ∗, the type of all types. nat : ∗ reads "nat is a type".'],
    vo: "A quick recap of simple types. Types are built from type names and variables with one arrow. Terms are variables, applications, and functions, and every function says the type of its input. A judgement says: in this context, this term has this type. And one more symbol: star, the type of all types. Nat, star means: nat is a type.",
    why: 'The video is standalone, so it supplies the minimum of simple types, plus ∗, which every family type (nat → ∗) needs.',
    svg: () => {
      const J = 'x : nat, f : nat → nat ⊢ f x : nat', s = 24, a = i => at(500, J, i, s);
      return [['nat', 200], ['α → β', 500], ['(nat → nat) → nat', 800]].map(([x, px]) => badge(px, 60, x, { s: 20 })).join('') +
        frag(1, [['variable', 'x', 'd', 230], ['application', 'M N', 'a', 500], ['function', 'λx : A. M', 'b', 770]].map(([l, src, c, x]) =>
          box(x - 110, 110, 220, 74, c, { fo: 0.08 }) + t(x, 132, l, { a: 'middle', s: 13, c, w: 700 }) + term(x, 168, src, { s: 22, a: 'middle', wires: false })).join('')) +
        frag(2, term(500, 270, J, { s, a: 'middle' }) + brace(a(0) - 8, a(21) + 8, 286, 'context', 's') + brace(a(25) - 8, a(27) + 8, 286, 'term', 'i') + brace(a(31) - 8, a(33) + 8, 286, 'type', 't') +
          t(500, 350, '"in this context, f x has type nat"', { a: 'middle', s: 15, c: 'd' })) +
        frag(3, term(420, 440, 'nat : ∗', { s: 30, a: 'middle', wires: false }) + t(560, 440, '"nat is a type"', { s: 17, c: 'q' }) + term(392, 485, '∗', { s: 15, wires: false }) + t(410, 485, '("star"): the type of all types', { s: 14, c: 'd' }));
    } });

  add({ s: 1, d: 32, ti: 'Three rules, and flags', b: 'S1.2',
    tech: 'Left: the first three cards of the Rule Wall, (var), (appl), (abst), each a rule card in its colour. Right: a flag derivation: flags f : nat → nat and x : nat, then (1) f x : nat by (appl), the x flag closes, then (2) λx : nat. f x : nat → nat by (abst). Poles run down beside the lines that may use each flag.',
    mo: ['(var): a variable has the type its declaration says.', '(appl): a function of type A → B, fed an A, gives a B.', '(abst): if M : B assuming x : A, then λx : A. M : A → B.', 'Flags: each declaration is a flag whose pole runs beside the lines that may use it.'],
    vo: "Three rules do the work. Variable: a variable has the type its declaration says. Application: a function from A to B, fed an A, gives a B. Abstraction: if M has type B, assuming x has type A, then the function lambda x, M has type A to B. Derivations are written with flags: each declaration is a flag, and its pole runs down beside every line that may use it.",
    why: 'The three rules that S4 rewrites for Π, and the flag notation every derivation in S5 and S8 uses.',
    svg: () => rule(270, 100, '(var)', [], 'Γ ⊢ x : A', 'd', { side: 'if x : A is in Γ' }) +
      frag(1, rule(270, 215, '(appl)', ['Γ ⊢ M : A → B', 'Γ ⊢ N : A'], 'Γ ⊢ M N : B', 'a')) +
      frag(2, rule(270, 330, '(abst)', ['Γ, x : A ⊢ M : B'], 'Γ ⊢ λx : A. M : A → B', 'b')) +
      frag(3, flags(590, 100, [{ flag: 'f : nat → nat', n: '(a)' }, { flag: 'x : nat', n: '(b)' }, { line: 'f x : nat', n: '(1)', why: '(appl) on (a), (b)' }, { close: 1 },
        { line: 'λx : nat. f x : nat → nat', n: '(2)', why: '(abst) on (1)' }], { s: 16, lh: 38, whyX: 985 }) +
        t(780, 300, 'each pole runs beside the lines that may use its flag', { a: 'middle', s: 13, c: 's' })) });

  add({ s: 1, d: 28, ti: 'Computing, and a fixed output type', b: 'S1.3',
    tech: 'Top: (λx : nat. f (f x)) 3 →β f (f 3), the argument flowing into x along its wire. Middle: a function plug f : nat → nat: feed it 7, a nat comes out; the output socket is fixed. Bottom right: a small Dependency Grid with only terms on terms lit.',
    mo: ['β-reduction: the argument flows into every x.', 'A function\'s output type is fixed: nat → nat returns a nat, whatever you feed it.', 'The grid: only terms depending on terms. Hold on to "fixed".'],
    vo: "Computing is beta-reduction: feed a function an argument, and it flows into every x. And in simple types, a function's output type is fixed in advance. Nat to nat returns a nat, whatever you feed it. Hold on to that: the output type is fixed. That's the part we're about to change.",
    why: 'Sets up the contrast for S3: an arrow type cannot let its output type depend on the input value.',
    svg: () => term(300, 100, '(λx : nat. f (f x)) 3', { s: 26, a: 'middle' }) + t(560, 100, '→β', { a: 'middle', s: 26, c: 'a', w: 700, m: 1 }) + term(720, 100, 'f (f 3)', { s: 26, a: 'middle' }) +
      t(500, 155, 'the argument flows into every x', { a: 'middle', s: 14, c: 'd' }) +
      frag(1, dplug(100, 260, { fn: 'f : nat → nat', v: '7', out: 'nat', s: 20 }) + t(260, 330, 'whatever goes in, a nat comes out', { a: 'middle', s: 15, c: 'd' }) +
        t(260, 360, 'the output type is fixed in advance', { a: 'middle', s: 15, c: 't', w: 700 })) +
      frag(2, grid(540, 330, { lit: ['tt'], cw: 150, ch: 56 }) + t(724, 480, 'only terms on terms', { a: 'middle', s: 14, c: 'b' })) });

  /* ============ S2 · Families of types ============ */
  add({ s: 2, d: 32, ti: 'A type for every number', b: 'S2.1',
    tech: 'Left: the Family Machine (recurring motif): a lilac machine printed λn : nat. S n, a value hopper labelled nat (lilac), the chute labelled ∗ (rose). Right: the family fans out, one row per value fed: 0 ↦ {0}, 1 ↦ nat, 2 ↦ {0, 2, 4, …} (grey value card, arrow, lilac type badge). Bottom: λn : nat. S n : nat → ∗, with "a family of types · an indexed type".',
    mo: ['A machine that takes a number: S n, the multiples of n.', 'Feed it 0: {0}.', 'Feed it 1: all of nat. Feed it 2: the evens. The family fans out.', 'Its type: nat → ∗. A number in, a type out. A family of types, also called an indexed type.'],
    vo: "Take the multiples of a number n. Zero gives just zero. One gives every natural number. Two gives the evens. One set, one type, for every number. As a function, that's lambda n, S of n: it takes a term and returns a type. Its type is nat to star: a number in, a type out. This is called a family of types, or an indexed type.",
    why: 'Introduces types depending on terms with the gentlest example, as a machine that is fed values, not types.',
    svg: () => machine(250, 230, { src: 'λn : nat. S n', ins: ['nat'], out: '∗', vals: true, lab: 'a value goes in, a type comes out', lc: 'c' }) +
      [['0', '{0}', 'just zero', 1], ['1', 'nat', 'every natural number', 2], ['2', '{0, 2, 4, …}', 'the evens', 2]].map(([v, out, l, f], i) => {
        const y = 150 + i * 80;
        return frag(f, vcard(560, y, v, { s: 18 }) + arr(584, y, 630, y, 'c') + badge(640, y, out, { s: 18, a: 'start' }) + t(640, y + 34, l, { s: 13, c: 'd' }));
      }).join('') +
      frag(3, ty(330, 450, 'λn : nat. S n : nat → ∗', { s: 24, a: 'middle' }) + t(330, 508, 'a number in, a type out', { a: 'middle', s: 14, c: 'd' }) +
        t(780, 450, 'a family of types', { a: 'middle', s: 18, c: 'c', w: 700 }) + t(780, 478, 'also: an indexed type', { a: 'middle', s: 14, c: 'd' })) });

  add({ s: 2, d: 22, ti: 'Vectors', b: 'S2.2',
    tech: 'Top: λn : nat. V n : nat → ∗, V n the vectors of length n. Middle: the family members V 0 … V 3 as lilac cards, each with one grey vector under it (⟨⟩, ⟨7⟩, ⟨7, 2⟩, ⟨4, 1, 7⟩). Bottom: two programmer promises, each with its type in a card: "returns exactly three things" (V 3), "refuses an empty vector before the program runs" (V 0 with a red ✗).',
    mo: ['V n: the vectors of length n. Another family, nat → ∗.', 'Its members: V 0, V 1, V 2, V 3, each with its own vectors.', 'What programmers get: a promise of exactly three things, or a refusal of the empty vector, checked before the program runs.'],
    vo: "Programmers know this one. V of n is the type of vectors of length n: another family, nat to star. V zero holds only the empty vector, V three holds triples. With types like these, a function can promise to return exactly three things, or refuse an empty vector, before the program ever runs.",
    why: 'Keeps the abstract family idea tied to something a programmer would want; vectors return as the zeros example in S3.',
    svg: () => ty(500, 75, 'λn : nat. V n : nat → ∗', { s: 26, a: 'middle' }) + t(500, 130, 'V n: the vectors of length n', { a: 'middle', s: 15, c: 'd' }) +
      frag(1, [['V 0', '⟨⟩'], ['V 1', '⟨7⟩'], ['V 2', '⟨7, 2⟩'], ['V 3', '⟨4, 1, 7⟩']].map(([T, v], i) => {
        const x = 170 + i * 220;
        return tybox(x, 190, T, { s: 22, mark: { 2: 'c' } }) + vcard(x, 250, v, { s: 18 });
      }).join('')) +
      frag(2, tybox(250, 360, 'V 3', { s: 20, mark: { 2: 'c' } }) + t(250, 405, 'promise exactly three things', { a: 'middle', s: 15, c: 'g' }) +
        tybox(720, 360, 'V 0', { s: 20, c: 'r', mark: { 2: 'c' } }) + no(770, 366, 22) + t(720, 405, 'refuse the empty vector', { a: 'middle', s: 15, c: 'r' }) +
        t(500, 470, 'checked before the program ever runs', { a: 'middle', s: 16, w: 700 })) });

  add({ s: 2, d: 28, ti: 'Statements about a number', b: 'S2.3',
    tech: 'Top: λn : nat. P n : nat → ∗, P n = "n is prime". Two rows: grey 3 → proposition card P 3 "3 is prime" with its lamp lit (true); grey 4 → P 4 "4 is prime", lamp dark with ✗ (false). Bottom: "a function from values to statements: a predicate", and a big λP with "P for predicate".',
    mo: ['P n: the statement "n is prime". Also nat → ∗.', 'Feed it 3: "3 is prime". True.', 'Feed it 4: "4 is prime". False.', 'A function from values to statements is a predicate. That\'s the P in λP.'],
    vo: "Now let the family produce statements instead of sets. P of n is the statement: n is prime. Again nat to star. Feed it three: three is prime, which is true. Feed it four: four is prime, which is false. A function from values to statements is what logic calls a predicate. That's the P in lambda P.",
    why: 'Introduces predicates, and with them the idea that statements can be types. The name λP gets its meaning.',
    svg: () => ty(500, 75, 'λn : nat. P n : nat → ∗', { s: 26, a: 'middle' }) + t(500, 130, 'P n: the statement "n is prime"', { a: 'middle', s: 15, c: 'd' }) +
      frag(1, vcard(280, 190, '3', { s: 20 }) + arr(304, 190, 350, 190, 'c') + prop(360, 158, 'P 3', { s: 22, say: '"3 is prime"', w: 230, st: 'on' }) + t(620, 196, 'true', { s: 16, c: 'g', w: 700 })) +
      frag(2, vcard(280, 290, '4', { s: 20 }) + arr(304, 290, 350, 290, 'c') + prop(360, 258, 'P 4', { s: 22, say: '"4 is prime"', w: 230, st: 'no' }) + t(620, 296, 'false', { s: 16, c: 'r', w: 700 })) +
      frag(3, t(330, 430, 'a function from values to statements:', { a: 'middle', s: 17 }) + t(330, 460, 'a predicate', { a: 'middle', s: 20, c: 'c', w: 800 }) +
        term(760, 450, 'λP', { s: 44, a: 'middle', wires: false, mark: { 1: 'c' } }) + t(760, 490, 'P for predicate', { a: 'middle', s: 14, c: 'd' })) });

  add({ s: 2, d: 24, ti: 'Feeding computes', b: 'S2.4',
    tech: 'Two β-reductions from a term into a type: (λn : nat. S n) 3 →β S 3 and (λn : nat. P n) 3 →β P 3. The 3 travels along the coral wire into n. Then the Dependency Grid: the types-on-terms cell lights coral.',
    mo: ['(λn : nat. S n) 3 →β S 3: the 3 flows into the type.', '(λn : nat. P n) 3 →β P 3: "3 is prime".', 'The grid: types depending on terms lights.'],
    vo: "Feeding a family a value is ordinary beta-reduction. Lambda n, S of n, applied to three, computes to S of three. Lambda n, P of n, applied to three, computes to P of three: the statement that three is prime. A term flows into a type. Types that depend on terms.",
    why: 'Shows that nothing new is needed to compute with families: β-reduction carries a term into a type. Lights the grid cell the video is about.',
    svg: () => {
      const r = (y, src, res) => term(120, y, src, { s: 26, mark: { 16: 'c' } }) + t(560, y, '→β', { a: 'middle', s: 26, c: 'a', w: 700, m: 1 }) + term(620, y, res, { s: 26, wires: false, mark: { 2: 'c' } });
      return r(110, '(λn : nat. S n) 3', 'S 3') + t(500, 160, 'β-reduction, from a term into a type', { a: 'middle', s: 14, c: 'c' }) +
        frag(1, r(220, '(λn : nat. P n) 3', 'P 3') + t(780, 220, '"3 is prime"', { s: 16, c: 'd' })) +
        frag(2, grid(286, 300, { lit: ['tt', 'yt'], faint: ['ty', 'yy'], cw: 170, ch: 64, tags: { yt: 'types on terms' }, cap: { ty: 'polymorphism', yy: 'type constructors' } }));
    } });

  /* ============ S3 · Π ============ */
  add({ s: 3, d: 28, ti: 'An arrow can\'t say it', b: 'S3.1',
    tech: 'Context shelf top right: nat : ∗, V : nat → ∗. Left: zeros 3 : V 3 and zeros 5 : V 5 (coral 3 and 5 in the types). Then an attempt to write zeros\'s type as an arrow: nat → V ?, the ? red. Bottom: two Dependent Plugs (recurring motif): plug 3 into zeros and the output socket reads V 3; plug 5 and it reads V 5, each with a coral wire from the input to the number in the output.',
    mo: ['zeros n: a vector of n zeros. zeros 3 : V 3, zeros 5 : V 5.', 'As an arrow: nat → V ?. The output type can\'t mention the input.', 'The Dependent Plug: plug in 3, the output reads V 3; plug in 5, it reads V 5.'],
    vo: "Here's a function a programmer might want: zeros, which returns n zeros. Zeros of three has type V three. Zeros of five has type V five. Now write its type as an arrow: nat to V of... what? An arrow's output type is fixed. It can't mention the input. We need a type whose output depends on the value that goes in.",
    why: 'Motivates Π by a concrete failure of the arrow type.',
    svg: () => shelf(720, 24, 250, ['nat : ∗', 'V : nat → ∗']) +
      term(60, 90, 'zeros 3 : V 3', { s: 24, wires: false, mark: { 12: 'c' } }) + term(60, 140, 'zeros 5 : V 5', { s: 24, wires: false, mark: { 12: 'c' } }) +
      t(60, 180, 'zeros n: a vector of n zeros', { s: 14, c: 'd' }) +
      frag(1, term(60, 260, 'zeros : nat → V ?', { s: 26, wires: false, mark: { 16: 'r' } }) +
        t(60, 300, 'an arrow\'s output type is fixed: it can\'t mention the input', { s: 15, c: 'r' })) +
      frag(2, dplug(140, 400, { fn: 'zeros', v: '3', out: 'V 3', vi: 2, s: 20 }) + dplug(580, 400, { fn: 'zeros', v: '5', out: 'V 5', vi: 2, s: 20 }) +
        t(500, 525, 'the output\'s type follows the input\'s value', { a: 'middle', s: 15, c: 'c' })) });

  add({ s: 3, d: 36, ti: 'The Π-type', b: 'S3.2',
    tech: 'Top: zeros : Πn : nat. V n, large, with the coral wire from the n after Π into V n. Its reading below. Then Π versus the arrow: Πn : nat. nat is just nat → nat; A → B is shorthand for Πx : A. B when x is not in B. Last, a side-note card on the name "dependent product": with a two-element input type, a Π-type is a pair (Martin-Löf).',
    mo: ['zeros : Πn : nat. V n. "For every n in nat, a V n."', 'When the output ignores the input, Π is just the arrow: Πn : nat. nat is nat → nat.', 'So A → B is shorthand for Πx : A. B, when x is not in B.', 'Why "product": if the input had two values, a Π-type would be a pair of outputs.'],
    vo: "The answer is the pi type. Zeros has type: pi n in nat, V of n. Read it: for every n in nat, a V of n. The output type mentions the input. And when it doesn't, pi is just the arrow: pi n in nat, nat is nat to nat. So the ordinary arrow is the special case where the output doesn't look at the input. Pi is the arrow, grown up. It's also called a dependent product: if the input type had just two values, a pi type would be a pair, one output for each.",
    why: 'Introduces Π-types and the arrow-as-special-case convention used for the rest of the video.',
    svg: () => term(500, 100, 'zeros : Πn : nat. V n', { s: 34, a: 'middle' }) + t(500, 165, '"for every n in nat, a V n"', { a: 'middle', s: 17, c: 'c' }) +
      frag(1, ty(330, 250, 'Πn : nat. nat', { s: 24, a: 'middle' }) + t(500, 250, '=', { a: 'middle', s: 24, c: 'd' }) + ty(640, 250, 'nat → nat', { s: 24, a: 'middle' }) +
        t(500, 285, 'when the output ignores n, Π is the ordinary arrow', { a: 'middle', s: 14, c: 'd' })) +
      frag(2, ty(330, 345, 'A → B', { s: 22, a: 'middle' }) + t(470, 345, 'is short for', { a: 'middle', s: 15, c: 'd' }) + ty(640, 345, 'Πx : A. B', { s: 22, a: 'middle' }) +
        t(780, 345, '(x not in B)', { s: 14, c: 'd' })) +
      frag(3, box(150, 400, 700, 120, 'c', { fo: 0.05, dash: 1 }) + t(170, 428, 'why "dependent product"?', { s: 14, c: 'c', w: 700 }) +
        t(170, 458, 'if A had just two values a₁ and a₂:', { s: 14, c: 'd' }) +
        ty(500, 495, 'Πx : A. B   ≈   B[x := a₁] × B[x := a₂]', { s: 20, a: 'middle', wires: false }) + t(830, 428, 'Martin-Löf', { a: 'end', s: 13, c: 'd' })) });

  add({ s: 3, d: 36, ti: 'Kinds that depend on terms', b: 'S3.3',
    tech: 'Left: nat → ∗ is Πn : nat. ∗; its type is □ ("box"): ∗ : □ and nat → ∗ : □. Right: the Level Tower (recurring motif), four floors, with two judgement chains climbing it: ⟨0, 0, 0⟩ : V 3 : ∗ : □ and V : nat → ∗ : □. Bottom left: what λP does not have, ∗ → ∗, in a red dashed box with ✗.',
    mo: ['nat → ∗ is really Πn : nat. ∗. Its type is □, "box", the type of all kinds.', 'The Level Tower: terms, types, kinds, □. A vector climbs to V 3, to ∗, to □; V climbs to nat → ∗, to □.', 'What λP does not have: ∗ → ∗. A Π takes values, never ∗ itself. Families take numbers, not types.'],
    vo: "The type of a family, nat to star, is a pi type too: pi n in nat, star. And it has a type of its own: box, the type of all kinds. Star has type box, and so does nat to star. Picture four floors: terms, types, kinds, and box. A vector sits on the ground floor, its type V three one floor up. The family V lives on floor two, its kind on floor three. One thing lambda P leaves out: star to star. A pi's input must be a type of values, never star itself. Families of types over values, yes. Machines that turn types into types, no.",
    why: 'Supplies □ and the tower, needed to read the rules in S4, and fixes the boundary of λP (no ∗ → ∗).',
    svg: () => {
      const fh = 72, Y = n => tower.y(40, n, fh);
      return ty(40, 80, 'nat → ∗', { s: 24 }) + t(185, 80, '=', { a: 'middle', s: 22, c: 'd' }) + ty(215, 80, 'Πn : nat. ∗', { s: 24 }) +
        ty(40, 140, '∗ : □', { s: 22 }) + ty(200, 140, 'nat → ∗ : □', { s: 22 }) + term(40, 180, '□', { s: 15, wires: false }) + t(58, 180, '("box"): the type of all kinds', { s: 14, c: 'q' }) +
        frag(1, tower(540, 40, { w: 420, fh, names: { 2: 'types and propositions' } }) +
          vcard(780, Y(1), '⟨0, 0, 0⟩', { s: 15 }) + arr(780, Y(1) - 14, 780, Y(2) + 14, 'd') + ty(780, Y(2) + 6, 'V 3', { s: 18, a: 'middle', mark: { 2: 'c' } }) +
          arr(780, Y(2) - 14, 780, Y(3) + 14, 'd') + ty(780, Y(3) + 8, '∗', { s: 20, a: 'middle' }) + arr(780, Y(3) - 14, 780, Y(4) + 14, 'd') + ty(780, Y(4) + 6, '□', { s: 18, a: 'middle' }) +
          ty(910, Y(2) + 6, 'V', { s: 18, a: 'middle' }) + arr(910, Y(2) - 14, 910, Y(3) + 14, 'd') + ty(910, Y(3) + 6, 'nat → ∗', { s: 18, a: 'middle' }) + arr(910, Y(3) - 14, 910, Y(4) + 14, 'd') + ty(910, Y(4) + 6, '□', { s: 18, a: 'middle' })) +
        frag(2, box(40, 360, 400, 150, 'r', { fo: 0.05, dash: 1 }) + t(60, 390, 'not in λP:', { s: 15, c: 'r', w: 700 }) + ty(170, 440, '∗ → ∗', { s: 28, a: 'middle', wires: false }) + no(240, 446, 26) +
          t(60, 478, 'the input of a Π is always a type of values', { s: 14, c: 'd' }) + t(60, 498, 'families take numbers, not types', { s: 14, c: 'd' }));
    } });

  /* ============ S4 · The rules ============ */
  add({ s: 4, d: 32, ti: 'Four rules that don\'t change', b: 'S4.1',
    tech: 'Top caption: nothing is a type until the rules derive it. Four rule cards in a 2×2 block, each with a one-line plain caption: (sort) ∅ ⊢ ∗ : □; (var) with a Sort Dial; (weak) with a Sort Dial; (conv) with a Sort Dial and its side condition B =β B′.',
    mo: ['The principle: nothing is a type, or a kind, until the rules derive it.', '(sort): the one axiom, ∗ : □. (var): a declaration goes on the shelf once its type is checked.', '(weak): add a declaration at the end, if its type is well formed.', '(conv): swap a type for one it computes to, if the new one is well formed.'],
    vo: "In lambda P, nothing is a type, or a kind, until the rules derive it. Four rules carry over unchanged. Sort: the one axiom, star has type box. Variable: a declaration goes on the shelf once its type has been checked, whether that type is a type or a kind. Weakening: you can add a declaration at the end, as long as its type is well formed. And conversion: a type can be swapped for one it computes to, as long as the new one is well formed too.",
    why: 'The standalone video needs the four structural rules; the dials show they work on two floors (∗ and □).',
    svg: () => t(500, 50, 'nothing is a type (or a kind) until the rules derive it', { a: 'middle', s: 16, c: 's', w: 700 }) +
      frag(1, rule(240, 150, '(sort)', [], '∅ ⊢ ∗ : □', 'q', { s: 18 }) + t(240, 190, 'the one axiom', { a: 'middle', s: 13, c: 'd' }) +
        rule(700, 150, '(var)', ['Γ ⊢ A : s'], 'Γ, x : A ⊢ x : A', 'd', { dial: 'both' }) + t(700, 190, 'a declaration whose type is checked', { a: 'middle', s: 13, c: 'd' })) +
      frag(2, rule(240, 320, '(weak)', ['Γ ⊢ A : B', 'Γ ⊢ C : s'], 'Γ, x : C ⊢ A : B', 's', { dial: 'both' }) + t(240, 360, 'add a declaration at the end', { a: 'middle', s: 13, c: 'd' })) +
      frag(3, rule(690, 320, '(conv)', ['Γ ⊢ A : B', 'Γ ⊢ B′ : s'], 'Γ ⊢ A : B′', 'f', { dial: 'both', side: 'if B =β B′' }) + t(690, 375, 'swap a type for one it computes to', { a: 'middle', s: 13, c: 'd' })) });

  add({ s: 4, d: 32, ti: '(form), rewritten for Π', b: 'S4.2',
    tech: 'The (form) rule, large: from Γ ⊢ A : ∗ and Γ, x : A ⊢ B : s, conclude Γ ⊢ Πx : A. B : s. Two highlights in turn: a coral box around "Γ, x : A" in the second premiss (B may mention x), a rose box around the ∗ of the first premiss (pinned: x is always a value). A Sort Dial sits by the name, labelled "on B only". Bottom: the two instances, Πn : nat. nat : ∗ (dial on ∗) and Πn : nat. ∗ : □ (dial on □).',
    mo: ['(form): from A : ∗ and, with x : A on the shelf, B : s, conclude Πx : A. B : s.', 'Change one: the second premiss gets x : A on its shelf, because B may mention x.', 'Change two: the first premiss is pinned at ∗. x is always a value.', 'Dial on ∗: Πn : nat. nat : ∗, a function type. Dial on □: Πn : nat. ∗ : □, the kind of a family.'],
    vo: "Three rules change, and each change says the same thing. Formation builds a pi type: if A is a type, and B is well formed assuming x of type A, then pi x in A, B is well formed. Notice the second premiss: x goes on the shelf, because B may mention x. And the first is pinned at star: the input is always a value. The dial works on the second premiss only. On star, it builds function types like pi n in nat, nat. On box, it builds the kinds of families, like pi n in nat, star.",
    why: 'Shows exactly how (form) changes for dependency, and why λP cannot form ∗ → ∗.',
    svg: () => {
      const s = 20, P1 = 'Γ ⊢ A : ∗', P2 = 'Γ, x : A ⊢ B : s', pw = term.w(P1, s) + term.w(P2, s) + 44, x1 = 450 - pw / 2, x2 = x1 + term.w(P1, s) + 44, cw = s * 0.6, py = 150 - s * 2.4;
      return rule(450, 150, '(form)', [P1, P2], 'Γ ⊢ Πx : A. B : s', 't', { s }) + dial(780, 124, 'both', { r: 14, l: 'on B only' }) +
        frag(1, box(x2 - 5, py - s * 0.95, 8 * cw + 10, s * 1.3, 'c', { fo: 0.12 }) + t(x2 + 4 * cw, 62, 'B may mention x, so x : A goes on its shelf', { a: 'middle', s: 14, c: 'c' })) +
        frag(2, box(x1 + 8 * cw - 5, py - s * 0.95, cw + 10, s * 1.3, 'q', { fo: 0.12 }) + t(330, 205, 'pinned: the input is always a value', { a: 'middle', s: 14, c: 'q' })) +
        frag(3, ty(250, 330, 'Πn : nat. nat : ∗', { s: 22, a: 'middle' }) + dial(250, 385, '∗', { r: 13 }) + t(250, 430, 'a function type', { a: 'middle', s: 14, c: 'd' }) +
          ty(700, 330, 'Πn : nat. ∗ : □', { s: 22, a: 'middle' }) + dial(700, 385, '□', { r: 13 }) + t(700, 430, 'the kind of a family', { a: 'middle', s: 14, c: 'd' }));
    } });

  add({ s: 4, d: 26, ti: '(appl): the argument goes into the type', b: 'S4.3',
    tech: 'The (appl) rule: from M : Πx : A. B and N : A, conclude M N : B[x := N], with B[x := N] highlighted coral. Below, its instance as a second rule card: zeros : Πn : nat. V n and 3 : nat give zeros 3 : V 3. A coral dashed wire runs from the 3 in the premiss into the 3 of V 3. The context is noted under it.',
    mo: ['(appl): the output type gets the argument substituted in: B[x := N].', 'The instance: zeros : Πn : nat. V n, and 3 : nat.', 'So zeros 3 : V 3. The 3 flows into the type.'],
    vo: "Application changes too. If M has type pi x in A, B, and N has type A, then M applied to N has type B, with N in place of x. The argument goes into the output type. So zeros, applied to three, has type V three. The three flows along the wire, into the type.",
    why: 'The substitution B[x := N] is the heart of dependent application; one instance makes it concrete.',
    svg: () => {
      const s = 20, C = 'Γ ⊢ M N : B[x := N]', i0 = [...C].indexOf('B');
      const P1 = 'zeros : Πn : nat. V n', P2 = '3 : nat', pw = term.w(P1, s) + term.w(P2, s) + 44, x2 = 450 - pw / 2 + term.w(P1, s) + 44, cy = 350;
      return rule(450, 150, '(appl)', ['Γ ⊢ M : Πx : A. B', 'Γ ⊢ N : A'], C, 'a', { s }) +
        box(at(450, C, i0, s) - 8, 150 - s * 0.95, 9 * s * 0.6 + 6, s * 1.3, 'c', { fo: 0.14 }) + t(at(450, C, i0 + 4, s), 195, 'the argument goes into the output type', { a: 'middle', s: 14, c: 'c' }) +
        frag(1, rule(450, cy, '(appl)', [P1, P2], 'zeros 3 : V 3', 'a', { s }) + ctxl(450, cy + 50, 'context:', 'nat : ∗, V : nat → ∗, zeros : Πn : nat. V n')) +
        frag(2, `<path d="M${x2 + 6} ${cy - s * 2.4 + 8} C${x2 + 6} ${cy - 10} ${at(450, 'zeros 3 : V 3', 12, s) + 30} ${cy - 50} ${at(450, 'zeros 3 : V 3', 12, s)} ${cy - s * 0.9}" fill="none" stroke="${D.col('c')}" stroke-width="2.2" stroke-dasharray="5 4"/>` +
          term(450, cy, 'zeros 3 : V 3', { s, a: 'middle', wires: false, mark: { 12: 'c' } }));
    } });

  add({ s: 4, d: 28, ti: '(abst), and the Rule Wall', b: 'S4.3',
    tech: 'The (abst) rule with a Sort Dial: from Γ, x : A ⊢ M : B and Γ ⊢ Πx : A. B : s, conclude Γ ⊢ λx : A. M : Πx : A. B. Its instance below: with n : nat on the shelf, zeros n : V n, so λn : nat. zeros n : Πn : nat. V n. Then the Rule Wall: seven pills, the three rewritten rules wearing coral Π badges.',
    mo: ['(abst): a function\'s type is now a Π. Its second premiss checks that the Π is well formed.', 'The instance: λn : nat. zeros n : Πn : nat. V n.', 'The Rule Wall: seven rules, three of them rewritten for Π.'],
    vo: "And abstraction now hands out pi types: if M has type B assuming x of type A, then lambda x, M has type pi x in A, B, provided that pi type is well formed. For example, lambda n, zeros of n, has type pi n in nat, V of n. That's the whole system: seven rules, and only three of them changed. All three changes say the same thing: the output may depend on the input.",
    why: 'Completes the rule set and summarises what changed in one picture.',
    svg: () => rule(500, 120, '(abst)', ['Γ, x : A ⊢ M : B', 'Γ ⊢ Πx : A. B : s'], 'Γ ⊢ λx : A. M : Πx : A. B', 'b', { s: 18, dial: 'both' }) +
      frag(1, rule(500, 270, '(abst)', ['n : nat ⊢ zeros n : V n', 'Πn : nat. V n : ∗'], '⊢ λn : nat. zeros n : Πn : nat. V n', 'b', { s: 16 }) +
        ctxl(500, 305, 'context, not shown:', 'nat : ∗, V : nat → ∗, zeros : Πn : nat. V n')) +
      frag(2, rrow(500, 400, RULES, 15, 14, { pi: 1 }) + t(500, 470, 'seven rules; the three with Π say: the output may depend on the input', { a: 'middle', s: 15, c: 'c' })) });

  /* ============ S5 · A first derivation ============ */
  add({ s: 5, d: 30, ti: 'A predicate\'s kind', b: 'S5.1',
    tech: 'A flag derivation from scratch, lines (1)–(5): ∗ : □ (sort); flag A : ∗; (2) A : ∗ (var); (3) ∗ : □ (weak); flag x : A; (4) ∗ : □ (weak); the x flag closes; (5) A → ∗ : □ (form). Right: line (5) enlarged with floor labels under each side: A a type (floor 2), ∗ a kind (floor 3); its unabbreviated form Πx : A. ∗.',
    mo: ['(1) ∗ : □. Flag A : ∗: "let A be a type". (2) and (3).', 'Flag x : A. (4) ∗ : □, still, under the new flag.', '(5) A → ∗ : □, by (form).', 'A type of values on the left, ∗ on the right: different floors. The kind of a predicate on A.'],
    vo: "Let's derive something from scratch. Star has type box: the sort rule. Let A be a type: a flag. Under it, A is a type, by the variable rule, and star still has type box, by weakening. Raise a flag, x of type A, and star has type box there too. Close it, and formation gives line five: A to star has type box. A type of values on the left, star on the right: different floors on each side of the arrow. That's the kind of a predicate on A.",
    why: 'Builds the new kind A → ∗ by the rules, not by fiat; the outline asks for the full derivation.',
    svg: () => flags(110, 80, [{ line: '∗ : □', n: '(1)', why: '(sort)' }, { flag: 'A : ∗' }, { line: 'A : ∗', n: '(2)', why: '(var) on (1)' }, { line: '∗ : □', n: '(3)', why: '(weak) on (1), (1)' },
      { flag: 'x : A', f: 1 }, { line: '∗ : □', n: '(4)', why: '(weak) on (3), (2)', f: 1 }, { close: 1 }, { line: 'A → ∗ : □', n: '(5)', why: '(form) on (2), (4)', f: 2, mark: { 0: 'c' } }], { s: 18, lh: 42, whyX: 560 }) +
      frag(3, ty(790, 200, 'A → ∗ : □', { s: 34, a: 'middle' }) + t(at(790, 'A → ∗ : □', 0, 34), 250, 'a type', { a: 'middle', s: 14, c: 't' }) + t(at(790, 'A → ∗ : □', 0, 34), 268, '(floor 2)', { a: 'middle', s: 12, c: 'd' }) +
        t(at(790, 'A → ∗ : □', 4, 34), 250, 'a kind', { a: 'middle', s: 14, c: 'q' }) + t(at(790, 'A → ∗ : □', 4, 34), 268, '(floor 3)', { a: 'middle', s: 12, c: 'd' }) +
        ty(790, 330, 'Πx : A. ∗', { s: 20, a: 'middle' }) + t(790, 362, 'unabbreviated', { a: 'middle', s: 12, c: 'd' }) + t(790, 410, 'the kind of a predicate on A', { a: 'middle', s: 16, c: 'c', w: 700 })) });

  add({ s: 5, d: 30, ti: 'A predicate, and a dependent type', b: 'S5.2',
    tech: 'Continues under the A : ∗ flag (drawn as the open context). Flag P : A → ∗; (6) P : A → ∗ (var); (7) A : ∗ and (8) ∗ : □ (weak). Flag x : A; (9) x : A; (10) P : A → ∗; (11) P x : ∗ (appl). The x flag closes; (12) Πx : A. P x : ∗ (form). The x in P x is coral, with its wire back to the binder. Right-hand callouts appear with each step.',
    mo: ['Flag P : A → ∗: "let P be a predicate on A". (6), (7), (8).', 'Flag x : A. (9) x : A, (10) P : A → ∗.', '(11) P x : ∗. P applied to x is a type: a statement about x.', '(12) Πx : A. P x : ∗. x occurs in the body: a real dependent type.'],
    vo: "Now let P be a predicate on A: another flag. Variable gives P, and weakening carries A and star along. Raise x of type A again. P applied to x is a type: a statement about x. Close the flag, and formation gives line twelve: pi x in A, P of x, is a type. This time x really occurs in the body. A real dependent type.",
    why: 'The first type in the video that actually depends on its variable, derived step by step.',
    svg: () => flags(110, 70, [{ flag: 'A : ∗' }, { flag: 'P : A → ∗' }, { line: 'P : A → ∗', n: '(6)', why: '(var) on (5)' }, { line: 'A : ∗', n: '(7)', why: '(weak) on (2), (5)' }, { line: '∗ : □', n: '(8)', why: '(weak) on (3), (5)' },
      { flag: 'x : A', f: 1 }, { line: 'x : A', n: '(9)', why: '(var) on (7)', f: 1 }, { line: 'P : A → ∗', n: '(10)', why: '(weak) on (6), (7)', f: 1 }, { line: 'P x : ∗', n: '(11)', why: '(appl) on (10), (9)', f: 2 },
      { close: 1 }, { line: 'Πx : A. P x : ∗', n: '(12)', why: '(form) on (7), (11)', f: 3 }], { s: 17, lh: 38, whyX: 600 }) +
      t(800, 130, '"let P be a predicate on A"', { a: 'middle', s: 15, c: 'c' }) +
      frag(2, t(800, 290, 'P x: a statement about x', { a: 'middle', s: 15, c: 't' })) +
      frag(3, ty(800, 400, 'Πx : A. P x', { s: 26, a: 'middle' }) + t(800, 450, 'x occurs in the body:', { a: 'middle', s: 14, c: 'c' }) + t(800, 470, 'a real dependent type', { a: 'middle', s: 14, c: 'c', w: 700 })) });

  add({ s: 5, d: 32, ti: 'An inhabitant', b: 'S5.3',
    tech: 'Continues under flags A : ∗ and P : A → ∗. Flags x : A and y : P x; (13) P x : ∗ (weak); y closes: (14) P x → P x : ∗ (form); x closes: (15) Πx : A. P x → P x : ∗ (form). Fresh flags x : A and y : P x again; (16) y : P x (var); y closes: (17) λy : P x. y : P x → P x (abst); x closes: (18) λx : A. λy : P x. y : Πx : A. P x → P x (abst), with a green ✓.',
    mo: ['Under A and P: flags x : A and y : P x.', '(13)–(15): the type Πx : A. P x → P x is well formed.', '(16), (17): the inner function, λy : P x. y.', '(18): λx : A. λy : P x. y has type Πx : A. P x → P x.'],
    vo: "Now we build a term. First the type: under flags x and y, line thirteen, then fourteen: P of x to P of x is a type. Close x, and fifteen: pi x in A, P of x to P of x, is a type too. Now the term: raise x and y again. y has type P of x. Abstract over y, then over x. Line eighteen: lambda x, lambda y, y, has type pi x in A, P of x to P of x.",
    why: 'Completes the full derivation: a term inhabiting a dependent type, which S7 reads as a proof.',
    svg: () => flags(110, 56, [{ flag: 'A : ∗' }, { flag: 'P : A → ∗' }, { flag: 'x : A' }, { flag: 'y : P x' }, { line: 'P x : ∗', n: '(13)', why: '(weak) on (11), (11)', f: 1 }, { close: 1 },
      { line: 'P x → P x : ∗', n: '(14)', why: '(form) on (11), (13)', f: 1 }, { close: 1 }, { line: 'Πx : A. P x → P x : ∗', n: '(15)', why: '(form) on (7), (14)', f: 1 },
      { flag: 'x : A', f: 2 }, { flag: 'y : P x', f: 2 }, { line: 'y : P x', n: '(16)', why: '(var) on (11)', f: 2 }, { close: 1 }, { line: 'λy : P x. y : P x → P x', n: '(17)', why: '(abst) on (16), (14)', f: 2 },
      { close: 1 }, { line: L18 + ' : ' + T18, n: '(18)', why: '(abst) on (17), (15)', f: 3 }], { s: 15, lh: 34, whyX: 985 }) +
      frag(3, yes(700, 470, 28) + t(730, 468, 'a term of a dependent type', { s: 15, c: 'g', w: 700 })) });

  add({ s: 5, d: 28, ti: 'Two floors, and the short version', b: 'S5.3',
    tech: 'Left: the eighteen line numbers as chips in three rows, each with the sort its rule used: rose □ for (2), (3), (5)–(8); ∗ for (4), (9), (10), (12)–(18); a dim dash for (1) and (11), whose rules have no s. Right: the shortened derivation in flags: (a) A : ∗, (b) P : A → ∗, (c) x : A, (11) P x : ∗, (e) y : P x, (16), (17), (18).',
    mo: ['Each rule\'s dial: □ in the lines about kinds…', '…∗ in the rest. One set of rules, two floors.', 'Shortened: drop the well-formedness checks. Eighteen numbered lines become four.'],
    vo: "Look at which floor each rule worked on. Box, in the lines about kinds. Star, in the rest. One set of rules, two floors. And most of those lines only check that something is well formed. Skip them, and the derivation shrinks from eighteen numbered lines to four. A computer can fill the rest back in.",
    why: 'Shows the double duty of the rules on this derivation, and introduces the shortened derivations S8 uses.',
    svg: () => {
      const BOX = new Set([2, 3, 5, 6, 7, 8]), NONE = new Set([1, 11]);
      const chips = n => {
        const i = n - 1, x = 50 + (i % 6) * 62, y = 120 + Math.floor(i / 6) * 74, k = NONE.has(n) ? '–' : BOX.has(n) ? '□' : '∗';
        const el = box(x, y, 52, 56, NONE.has(n) ? 'k' : 'q', { fo: NONE.has(n) ? 0.03 : BOX.has(n) ? 0.14 : 0.05 }) + t(x + 26, y + 22, `(${n})`, { a: 'middle', s: 13, c: 'i', m: 1 }) +
          (k === '–' ? t(x + 26, y + 46, '–', { a: 'middle', s: 16, c: 'd' }) : term(x + 26, y + 47, k, { s: 18, a: 'middle', wires: false }));
        return el;
      };
      return t(220, 90, 'the sort each rule used', { a: 'middle', s: 15, c: 'q', w: 700 }) +
        Array.from({ length: 18 }, (_, i) => i + 1).filter(n => NONE.has(n) || BOX.has(n)).map(chips).join('') +
        frag(1, Array.from({ length: 18 }, (_, i) => i + 1).filter(n => !NONE.has(n) && !BOX.has(n)).map(chips).join('') +
          t(220, 370, 'one set of rules, two floors', { a: 'middle', s: 15, c: 'q' })) +
        frag(2, flags(480, 90, [{ flag: 'A : ∗', n: '(a)' }, { flag: 'P : A → ∗', n: '(b)' }, { flag: 'x : A', n: '(c)' }, { line: 'P x : ∗', n: '(11)', why: '(appl) on (b), (c)' },
          { flag: 'y : P x', n: '(e)' }, { line: 'y : P x', n: '(16)', why: '(var) on (11)' }, { close: 1 }, { line: 'λy : P x. y : P x → P x', n: '(17)', why: '(abst) on (16)' }, { close: 1 },
          { line: L18 + ' : ' + T18, n: '(18)', why: '(abst) on (17)' }], { s: 14, lh: 34, ind: 22, whyX: 990 }) +
          t(735, 400, 'eighteen numbered lines → four', { a: 'middle', s: 16, c: 'a', w: 700 }) + t(735, 425, 'the skipped checks: well-formedness, filled in by a computer', { a: 'middle', s: 13, c: 'd' }));
    } });

  add({ s: 5, d: 22, ti: 'One judgement, three questions', b: 'S5.4',
    tech: 'Top: judgement (18) in full, context A : ∗, P : A → ∗. Three question cards: is the term well typed? does it have this type? is there any term of this type? The third card glows, and an arrow from it lands on a new green card: is this statement true?',
    mo: ['Line (18), in full.', 'Three questions, answered at once: well typed? this type? any term of this type?', 'The last question is about to become: is this statement true?'],
    vo: "Line eighteen answers three questions at once. Is this term well typed? Does it have this type? And: is there any term of this type at all? Hold on to that last one. It's about to turn into a different question: is this statement true?",
    why: 'Bridges from type theory to logic: inhabitation is the question that becomes truth in S6.',
    svg: () => term(500, 80, 'A : ∗, P : A → ∗ ⊢ ' + L18 + ' : ' + T18, { s: 20, a: 'middle', wires: false }) +
      frag(1, [['Is this term\nwell typed?', 40], ['Does it have\nthis type?', 355], ['Is there any term\nof this type?', 670]].map(([q, x], i) =>
        box(x, 160, 290, 100, i === 2 ? 'a' : 'k', { fo: i === 2 ? 0.12 : 0.05 }) + t(x + 145, 202, q, { a: 'middle', s: 18, w: 700, c: i === 2 ? 'a' : 'i' })).join('')) +
      frag(2, arr(815, 270, 815, 340, 'g') + box(670, 350, 290, 80, 'g', { fo: 0.12 }) + t(815, 398, 'Is this statement true?', { a: 'middle', s: 19, w: 800, c: 'g' })) });

  /* ============ S6 · Propositions as types ============ */
  add({ s: 6, d: 30, ti: 'Sets and propositions are both types', b: 'S6.1',
    tech: 'Two columns. Left: a set is a type, its elements are terms: nat : ∗, 3 : nat. Right: a proposition is a type, its terms are its proofs: A : ∗, p : A, "p proves A", "a proof object". Bottom: the Dictionary (recurring motif) starts, logic in parchment on the left, λP on the right: four rows.',
    mo: ['A set is a type; its elements are terms. nat : ∗, 3 : nat.', 'A proposition is a type too; its terms are its proofs. p : A means "p proves A".', 'The Dictionary: its first four rows.'],
    vo: "Here's the big idea. A set is coded as a type, and its elements as terms: nat is a type, and three has type nat. And a proposition is a type too. Its terms are its proofs. p has type A means: p proves A. Such a p is called a proof object. Start a dictionary: sets and propositions on one side, types on the other.",
    why: 'States propositions-as-types plainly, side by side with the familiar sets-as-types.',
    svg: () => t(250, 60, 'a set is a type', { a: 'middle', s: 18, w: 800, c: 't' }) + term(250, 120, 'nat : ∗', { s: 26, a: 'middle', wires: false }) + term(250, 175, '3 : nat', { s: 26, a: 'middle', wires: false }) +
      t(250, 210, 'its elements are terms', { a: 'middle', s: 14, c: 'd' }) +
      frag(1, t(750, 60, 'a proposition is a type', { a: 'middle', s: 18, w: 800, c: 't' }) + term(750, 120, 'A : ∗', { s: 26, a: 'middle', wires: false }) + term(750, 175, 'p : A', { s: 26, a: 'middle', wires: false }) +
        t(750, 210, '"p proves A": p is a proof object', { a: 'middle', s: 14, c: 'g' })) +
      frag(2, dict(260, 270, DICT.slice(0, 4), { s: 15, lh: 32 })) });

  add({ s: 6, d: 26, ti: 'Inhabited means true', b: 'S6.2',
    tech: 'Two proposition cards with Inhabitant Lamps (recurring motif): P 3, "3 is prime", and P 4, "4 is prime", both dark. A green proof card plugs into P 3 and its lamp lights. P 4 stays dark and gets a red ✗: no term can have this type. Caption below.',
    mo: ['Two statements, two lamps, both dark.', 'P 3 gets a proof: its lamp lights. True.', 'P 4: no term of this type can exist. Dark, ✗. False.', 'A proposition is true when it is inhabited, false when it is not.'],
    vo: "Truth becomes a question about types. Three is prime: there's a term of this type, a proof, so the lamp lights. Four is prime: no term of this type can exist. The lamp stays dark. A proposition is true when it is inhabited, and false when it is not. If there's a term, the statement is true, and the term is its proof.",
    why: 'The Inhabitant Lamp makes "inhabited = true" a visual rule used through S7–S9.',
    svg: () => prop(150, 110, 'P 3', { s: 28, say: '"3 is prime"', w: 270 }) + prop(580, 110, 'P 4', { s: 28, say: '"4 is prime"', w: 270 }) +
      frag(1, prop(150, 110, 'P 3', { s: 28, say: '"3 is prime"', w: 270, st: 'on', proof: 'a proof' }) + t(285, 290, 'true', { a: 'middle', s: 17, c: 'g', w: 700 })) +
      frag(2, prop(580, 110, 'P 4', { s: 28, say: '"4 is prime"', w: 270, st: 'no' }) + t(715, 230, 'no term can have this type', { a: 'middle', s: 14, c: 'r' }) + t(715, 290, 'false', { a: 'middle', s: 17, c: 'r', w: 700 })) +
      frag(3, t(500, 410, 'a proposition is true when it is inhabited,', { a: 'middle', s: 19, w: 700 }) + t(500, 440, 'and false when it is not', { a: 'middle', s: 19, w: 700 })) });

  add({ s: 6, d: 22, ti: 'Predicates', b: 'S6.3',
    tech: 'Left: P : S → ∗, then three instances P a₁ : ∗, P a₂ : ∗, P a₃ : ∗, each a small statement with its own lamp (lit, dark, lit). Right: the Dictionary, its fifth row (P is a predicate on S ↔ P : S → ∗) arriving.',
    mo: ['A predicate on a set S: P : S → ∗.', 'For each a in S, P a is a statement. It holds for a exactly when it is inhabited.', 'The Dictionary gains its fifth row.'],
    vo: "A predicate on a set S has type S to star. For each a in S, P of a is a statement, and it holds for a exactly when that statement is inhabited. Some lamps light, some don't. That's the fifth row of the dictionary.",
    why: 'Connects predicates from S2 to the logic reading, ready for ∀ in S7.',
    svg: () => term(220, 90, 'P : S → ∗', { s: 30, a: 'middle', wires: false }) +
      frag(1, [['P a₁ : ∗', 'on'], ['P a₂ : ∗', 'off'], ['P a₃ : ∗', 'on']].map(([j, st], i) => term(110, 180 + i * 60, j, { s: 22, wires: false }) + lamp(300, 172 + i * 60, st, { r: 10 })).join('') +
        t(220, 380, 'P a holds exactly when P a is inhabited', { a: 'middle', s: 14, c: 'd' })) +
      dict(500, 60, DICT.slice(0, 4).concat([[...DICT[4].slice(0, 2), { ...DICT[4][2], f: 2 }]]), { s: 15, lh: 34 }) });

  /* ============ S7 · Implication and for-all ============ */
  add({ s: 7, d: 30, ti: 'Implication is the arrow', b: 'S7.1',
    tech: 'Left: a chain of equivalences, one line per step, joined by ⟺: A ⇒ B is true · if A is true, B is true · if A is inhabited, B is inhabited · there is a function from proofs of A to proofs of B · A → B is inhabited. Right: the coding, A ⇒ B (parchment) becomes A → B (lilac).',
    mo: ['A ⇒ B is true.', 'If A is true, B is true. If A is inhabited, B is inhabited.', 'There is a function from proofs of A to proofs of B. A → B is inhabited.', 'So implication is coded as the arrow. A proof of an implication is a function on proofs.'],
    vo: "What about implies? A implies B is true. That means: if A is true, B is true. If A is inhabited, B is inhabited. So there is a function turning proofs of A into proofs of B. So A to B is inhabited. Implication is the function arrow. A proof of an implication is a function that turns proofs into proofs.",
    why: 'Derives the coding of ⇒ step by step, so it feels inevitable rather than declared.',
    svg: () => chain(80, 90, [['A ⇒ B is true', 'l'], ['if A is true, B is true', 's', 1], ['if A is inhabited, B is inhabited', 's', 1], ['a function from proofs of A to proofs of B', 's', 2], ['A → B is inhabited', 't', 2]], { lh: 56, s: 18 }) +
      frag(3, box(620, 160, 330, 140, 'k', { fo: 0.05 }) + logic(700, 220, 'A ⇒ B', { s: 28, a: 'middle' }) + arr(760, 210, 820, 210, 'd') + ty(880, 220, 'A → B', { s: 28, a: 'middle' }) +
        t(785, 270, 'implication is the arrow', { a: 'middle', s: 15, c: 't', w: 700 }) + t(785, 350, 'a proof of A ⇒ B: a function', { a: 'middle', s: 14, c: 'd' }) + t(785, 370, 'that turns proofs into proofs', { a: 'middle', s: 14, c: 'd' })) });

  add({ s: 7, d: 32, ti: 'Pause and try: modus ponens', b: 'S7.2',
    tech: 'Top: A ⇒ ((A ⇒ B) ⇒ B) in parchment, then its type with an amber goal: ? : A → (A → B) → B. An amber countdown ring runs through 3 s of real silence. Reveal: λx : A. λf : A → B. f x, green. Bonus: chaining implications, (A ⇒ B) ⇒ ((B ⇒ C) ⇒ (A ⇒ C)), proved by composition λf : A → B. λg : B → C. λa : A. g (f a).',
    mo: ['Prove: A implies that (A implies B) implies B. Find a term of type A → (A → B) → B.', 'Pause: three seconds.', 'λx : A. λf : A → B. f x. Using an implication is applying a function.', 'Bonus: chaining implications is function composition.'],
    vo: "Try one. A implies that, if A implies B, then B. Find a term of type A to, A to B, to B. Pause here. … Take a proof x of A, and a function f from A to B. Apply f to x. Using an implication is just applying a function. And chaining implications? That's function composition: g after f.",
    why: 'First pause-and-try: the viewer writes a proof as a program; needs real silence (a <gap 3> in the narration).',
    svg: () => logic(500, 70, 'A ⇒ ((A ⇒ B) ⇒ B)', { s: 26, a: 'middle' }) + term(500, 140, '? : A → (A → B) → B', { s: 26, a: 'middle', wires: false, mark: { 0: 'a' } }) +
      frag(1, ring(880, 120, 3, { l: 'pause' })) +
      frag(2, term(500, 230, 'λx : A. λf : A → B. f x', { s: 28, a: 'middle' }) + yes(720, 234, 26) + t(500, 275, 'using an implication is applying a function', { a: 'middle', s: 15, c: 'g' })) +
      frag(3, logic(500, 370, '(A ⇒ B) ⇒ ((B ⇒ C) ⇒ (A ⇒ C))', { s: 20, a: 'middle' }) + term(500, 425, 'λf : A → B. λg : B → C. λa : A. g (f a)', { s: 22, a: 'middle' }) +
        t(500, 470, 'chaining implications is function composition', { a: 'middle', s: 15, c: 'g' })) });

  add({ s: 7, d: 26, ti: '"For all" is Π', b: 'S7.3',
    tech: 'Left: the same kind of chain: ∀x∈S P(x) is true · for each x in S, P x is inhabited · a function sending each x to a proof of P x · Πx : S. P x is inhabited. Right: ∀x∈S P(x) becomes Πx : S. P x, its coral wire labelled "for each x".',
    mo: ['∀x∈S P(x) is true: for each x in S, P x is inhabited.', 'So there\'s a function sending each x to a proof of P x. Πx : S. P x is inhabited.', '"For all" is coded as Π. The coral wire is the "for each x".'],
    vo: "For all works the same way. For all x in S, P of x, is true. So for each x, P of x is inhabited. So there's a function sending each x to a proof of P of x. And that function's type is a pi type: pi x in S, P of x. For all is pi. The wire from x into P of x is the for each x.",
    why: 'Completes the logical dictionary with ∀, and shows why Π (not the arrow) is needed: the proof\'s type depends on x.',
    svg: () => chain(80, 100, [['∀x∈S P(x) is true', 'l'], ['for each x in S, P x is inhabited', 's'], ['a function sending each x to a proof of P x', 's', 1], ['Πx : S. P x is inhabited', 't', 1]], { lh: 60, s: 18 }) +
      frag(2, box(600, 160, 380, 170, 'k', { fo: 0.05 }) + logic(680, 220, '∀x∈S P(x)', { s: 22, a: 'middle' }) + arr(752, 212, 790, 212, 'd') + ty(885, 220, 'Πx : S. P x', { s: 22, a: 'middle' }) +
        t(885, 290, 'the wire: "for each x"', { a: 'middle', s: 13, c: 'c' }) + t(790, 360, '"for all" is Π', { a: 'middle', s: 17, c: 'c', w: 700 })) });

  add({ s: 7, d: 36, ti: 'The rules come for free', b: 'S7.4',
    tech: 'The Mirror (recurring motif), twice. Top: the natural-deduction rule (∀-elim) in parchment, left, beside (appl), right; dashed parchment lines join ∀x∈S P(x) ↔ M : Πx : A. B and P(N) ↔ B[x := N]. Bottom: (∀-intro), its "let x ∈ S" flag above P(x) and the conclusion ∀x∈S P(x), beside (abst); the flag joins the context entry x : A. Parts with no partner glow on their own side: the proof objects M, N, M N, λx : A. M (green), and (abst)\'s second premiss (rose dashed box: "the well-formedness check"). Last, a footer: (⇒-elim) and (⇒-intro) are the arrow cases.',
    mo: ['(∀-elim): if P holds for all x in S, and N is in S, then P(N). Beside it, (appl).', 'The parts match: ∀ is Π, and P(N) is B[x := N].', '(∀-intro): if P(x) for an arbitrary x, then for all. Beside it, (abst); the flag is x : A.', 'Only the type side has contexts and proof objects; only (abst) has a well-formedness check.', '(⇒-elim) and (⇒-intro) are the arrow cases of the same two rules.'],
    vo: "Logic has rules for using and proving for all. Using it: if P holds for every x in S, and N is in S, then P holds for N. Put application beside it: the for all is the pi, and P of N is B, with N in place of x. Proving it: if P holds for an arbitrary x, it holds for all. That's abstraction, with the flag x of type A. The type side adds two things: contexts, and proof objects. And abstraction adds one check that logic takes for granted. The rules for implies are the arrow cases of the same two. Logic's rules weren't added to the type system. They were already there.",
    why: 'The payoff of PAT: natural deduction is application and abstraction. One picture per rule pair.',
    svg: () => {
      const s = 15, AP1 = 'Γ, x : A ⊢ M : B', AP2 = 'Γ ⊢ Πx : A. B : s';
      return ndrule(240, 140, '(∀-elim)', ['∀x∈S P(x)', 'N ∈ S'], 'P(N)', { s: 17 }) + rule(730, 140, '(appl)', ['Γ ⊢ M : Πx : A. B', 'Γ ⊢ N : A'], 'Γ ⊢ M N : B[x := N]', 'a', { s }) +
        frag(1, `<path d="M240 ${140 - 6} C400 ${140 + 24} 560 ${140 + 24} ${at(730, 'Γ ⊢ M N : B[x := N]', 13, s)} ${140 + 6}" fill="none" stroke="${D.col('m')}" stroke-width="1.6" stroke-dasharray="4 4"/>` +
          t(470, 190, 'P(N) ↔ B[x := N]', { a: 'middle', s: 13, c: 'm' }) + t(470, 80, '∀ ↔ Π', { a: 'middle', s: 14, c: 'm', w: 700 })) +
        frag(2, `<rect x="120" y="250" width="130" height="28" rx="3" fill="#2a2618" stroke="${D.col('m')}" stroke-width="1.6"/>` + logic(134, 270, 'let x ∈ S', { s: 15 }) +
          line(124, 278, 124, 330, 'm', { sw: 2 }) + logic(150, 318, 'P(x)', { s: 17 }) + line(110, 340, 300, 340, 'm', { sw: 1.6 }) + logic(205, 368, '∀x∈S P(x)', { s: 17, a: 'middle' }) +
          t(310, 345, '(∀-intro)', { s: 15, c: 'm', w: 800 }) +
          rule(725, 360, '(abst)', [AP1, AP2], 'Γ ⊢ λx : A. M : Πx : A. B', 'b', { s }) + t(470, 290, 'the flag ↔ x : A', { a: 'middle', s: 13, c: 'm' })) +
        frag(3, box(725 - (term.w(AP1, s) + term.w(AP2, s) + 44) / 2 + term.w(AP1, s) + 38, 360 - s * 3.4, term.w(AP2, s) + 12, s * 1.45, 'q', { fo: 0.06, dash: 1 }) + t(820, 410, 'abst\'s well-formedness check: no logic twin', { a: 'middle', s: 12, c: 'q' }) +
          t(730, 200, 'only the type side: contexts and proof objects (M, N, M N)', { a: 'middle', s: 12, c: 'g' })) +
        frag(4, t(500, 480, '(⇒-elim) and (⇒-intro): the arrow cases of (appl) and (abst)', { a: 'middle', s: 15, c: 'm', w: 700 }));
    } });

  add({ s: 7, d: 32, ti: 'Line (18), read again', b: 'S7.5',
    tech: 'Left: line (12), (15) and (18) re-read as logic, each with its lamp: (12) ∀x∈A P(x) is a proposition; (15) ∀x∈A (P(x) ⇒ P(x)) is a proposition; (18) λx : A. λy : P x. y proves it (lamp lit). Then Πx : A. P x alone, lamp dark: not a tautology. Right: the Dictionary, complete, nine rows. Footer: no not / and / or / exists: minimal predicate logic.',
    mo: ['(12): "for all x in A, P(x)" is a proposition. (15): so is "for all x, P(x) implies P(x)".', '(18): and λx : A. λy : P x. y proves it. Its lamp lights.', 'Πx : A. P x alone stays dark: not a tautology.', 'The Dictionary, complete. No not, and, or, exists: just implication and for-all. Minimal predicate logic.'],
    vo: "Now read our derivation again. Line twelve says: for all x in A, P of x, is a proposition. Line fifteen: for all x, P of x implies P of x, is a proposition. And line eighteen proves it, with lambda x, lambda y, y. A tautology. But for all x, P of x, on its own, has no inhabitant: it isn't a tautology. Here's the whole dictionary. Notice what's missing: no not, no and, no or, no exists. Just implies and for all. That's minimal predicate logic.",
    why: 'Pays off S5: the derivation was a proof all along. Completes the Dictionary and states the limits of λP\'s logic.',
    svg: () => t(50, 90, '(12)', { s: 13, c: 'd', m: 1 }) + logic(100, 90, '∀x∈A P(x)', { s: 17 }) + t(100, 112, 'is a proposition', { s: 13, c: 'd' }) +
      t(50, 160, '(15)', { s: 13, c: 'd', m: 1 }) + logic(100, 160, '∀x∈A (P(x) ⇒ P(x))', { s: 17 }) + t(100, 182, 'is a proposition', { s: 13, c: 'd' }) +
      frag(1, t(50, 240, '(18)', { s: 13, c: 'd', m: 1 }) + term(100, 240, L18, { s: 17 }) + lamp(330, 234, 'on', { r: 10 }) + t(100, 282, 'proves it: a tautology', { s: 13, c: 'g' })) +
      frag(2, ty(100, 330, 'Πx : A. P x', { s: 17 }) + lamp(250, 324, 'no', { r: 10 }) + t(100, 372, 'no inhabitant: not a tautology', { s: 13, c: 'r' })) +
      frag(3, dict(520, 40, DICT, { s: 14, lh: 30, w1: 200, w2: 250 }) +
        t(500, 440, 'no "not", "and", "or", "exists": just ⇒ and ∀', { a: 'middle', s: 17, w: 700 }) + t(500, 470, 'minimal predicate logic', { a: 'middle', s: 16, c: 'm' })) });

  /* ============ S8 · Proving a theorem, backwards ============ */
  add({ s: 8, d: 26, ti: 'The theorem', b: 'S8.1',
    tech: 'Top: the theorem in parchment, ∀x∈S ∀y∈S Q(x, y) ⇒ ∀u∈S Q(u, u), with its plain-English reading. Below: its natural-deduction proof in parchment, flag style: (a) assume ∀x∈S ∀y∈S Q(x, y); (b) let u ∈ S; (1) ∀y∈S Q(u, y) (∀-elim); (2) Q(u, u) (∀-elim); (3) ∀u∈S Q(u, u) (∀-intro); (4) the implication (⇒-intro).',
    mo: ['The theorem: if Q holds for every pair, it holds for every pair of a thing with itself.', 'Assume the left side. Let u be in S.', '(1), (2): use the assumption twice, at u. (3), (4): close the flags.'],
    vo: "Now a real theorem. Let S be a set, and Q a relation on it. If Q holds for every pair x, y, then it holds for every pair u, u. In ordinary logic: assume Q holds for all pairs. Let u be in S. Then Q holds for u and every y. So Q of u, u. That was for arbitrary u, so for all u. And that proves the implication.",
    why: 'Sets the target in familiar logic first, so the λP version in S8.2–S8.4 can be compared line by line.',
    svg: () => {
      const row = (y, n, src, why, ind = 0, f) => { const el = t(80, y, n, { s: 13, c: 'd', m: 1, a: 'end' }) + logic(100 + ind, y, src, { s: 18 }) + (why ? t(940, y, why, { s: 14, c: 'm', a: 'end' }) : ''); return f != null ? frag(f, el) : el; };
      return logic(500, 70, '∀x∈S ∀y∈S Q(x, y) ⇒ ∀u∈S Q(u, u)', { s: 24, a: 'middle' }) +
        t(500, 110, '"if Q holds for every pair, it holds for every pair of a thing with itself"', { a: 'middle', s: 15, c: 'd' }) +
        frag(1, `<rect x="96" y="174" width="272" height="30" rx="3" fill="#2a2618" stroke="${D.col('m')}" stroke-width="1.6"/>` + row(195, '(a)', 'assume ∀x∈S ∀y∈S Q(x, y)', '', 8) +
          `<rect x="122" y="224" width="130" height="30" rx="3" fill="#2a2618" stroke="${D.col('m')}" stroke-width="1.6"/>` + row(245, '(b)', 'let u ∈ S', '', 34) +
          line(100, 205, 100, 405, 'm', { sw: 2 }) + line(126, 255, 126, 355, 'm', { sw: 2 })) +
        frag(2, row(295, '(1)', '∀y∈S Q(u, y)', '(∀-elim) on (a), (b)', 40) + row(345, '(2)', 'Q(u, u)', '(∀-elim) on (1), (b)', 40) + row(395, '(3)', '∀u∈S Q(u, u)', '(∀-intro) on (2)', 14) +
          row(445, '(4)', '∀x∈S ∀y∈S Q(x, y) ⇒ ∀u∈S Q(u, u)', '(⇒-intro) on (3)', 0));
    } });

  add({ s: 8, d: 24, ti: 'Coding it', b: 'S8.2',
    tech: 'Top: a two-place predicate, curried: Q(a, b) in parchment becomes Q a b, which means (Q a) b; Q : S → S → ∗. Bottom: the context shelf S : ∗, Q : S → S → ∗, and the goal with an amber ?: ? : (Πx : S. Πy : S. Q x y) → Πu : S. Q u u.',
    mo: ['Q takes two values: curry it. Q(a, b) becomes Q a b: feed Q an a, then a b.', 'So Q : S → S → ∗.', 'The goal: find a term of type (Πx : S. Πy : S. Q x y) → Πu : S. Q u u.'],
    vo: "To code it, Q needs two arguments. Curry it: instead of Q of the pair a, b, feed Q an a, then a b. So Q has type S to S to star. And the theorem becomes a type: pi x, pi y, Q x y, to pi u, Q u u. Our job: find a term of that type.",
    why: 'Turns the theorem into a type to inhabit; the amber ? is the goal S8.3 works on.',
    svg: () => logic(250, 100, 'Q(a, b)', { s: 28, a: 'middle' }) + arr(350, 92, 420, 92, 'd') + term(520, 100, 'Q a b', { s: 28, a: 'middle', wires: false }) + t(620, 100, '=', { s: 24, c: 'd' }) +
      term(730, 100, '(Q a) b', { s: 28, a: 'middle', wires: false }) + t(500, 145, 'feed Q an a, then a b', { a: 'middle', s: 14, c: 'd' }) +
      frag(1, term(500, 215, 'Q : S → S → ∗', { s: 28, a: 'middle', wires: false })) +
      frag(2, shelf(40, 300, 200, ['S : ∗', 'Q : S → S → ∗']) + term(270, 370, '? : ' + GOAL, { s: 20, wires: false, mark: { 0: 'a' } }) +
        t(560, 420, 'find a term of this type', { a: 'middle', s: 15, c: 'a' })) });

  add({ s: 8, d: 36, ti: 'Work from the goal', b: 'S8.3',
    tech: 'Left: a derivation built backwards in flags. The goal (n) sits at the bottom under the context flags S : ∗, Q : S → S → ∗, its ? amber. (abst) raises flag z : Πx : S. Πy : S. Q x y and leaves goal (m) ? : Πu : S. Q u u; (abst) again raises flag u : S and leaves goal (l) ? : Q u u. Right: the forward steps z u : Πy : S. Q u y and z u u : Q u u, with their natural-deduction twins in parchment underneath; the last one fills (l).',
    mo: ['The goal, under the context: an arrow type.', 'It\'s an arrow, so (abst): raise flag z. New goal: Πu : S. Q u u.', 'It\'s a Π, so (abst) again: raise flag u. New goal: Q u u.', 'Now forwards: z u : Πy : S. Q u y, then z u u : Q u u. The goal is filled.'],
    vo: "Work backwards from the goal. It's an arrow, so use abstraction: assume z, a proof of the left side, and the new goal is pi u, Q u u. That's a pi, so abstraction again: assume u in S. Now the goal is Q u u. And now go forwards. z applied to u has type pi y, Q u y: u goes in for x. Apply it to u again: Q u u. The goal is filled.",
    why: 'Shows goal-directed proof search, the way proofs are actually found, and that each step matches a natural-deduction step.',
    svg: () => flags(100, 70, [{ flag: 'S : ∗', n: '(a)' }, { flag: 'Q : S → S → ∗', n: '(b)' }, { flag: 'z : Πx : S. Πy : S. Q x y', n: '(c)', f: 1 }, { flag: 'u : S', n: '(d)', f: 2 },
      { line: '? : Q u u', n: '(l)', mark: { 0: 'a' }, f: 2 }, { close: 1 }, { line: '? : Πu : S. Q u u', n: '(m)', why: '(abst)', mark: { 0: 'a' }, f: 1 }, { close: 1 },
      { line: '? : ' + GOAL, n: '(n)', why: '(abst)', mark: { 0: 'a' } }], { s: 14, lh: 38, ind: 22, whyX: 605 }) +
      frag(3, box(620, 140, 360, 230, 'k', { fo: 0.04 }) + t(630, 168, 'forwards', { s: 13, c: 'd', w: 700 }) +
        term(630, 210, 'z u : Πy : S. Q u y', { s: 18, wires: false }) + logic(640, 234, '∀y∈S Q(u, y)', { s: 13 }) +
        term(630, 290, 'z u u : Q u u', { s: 18, wires: false }) + logic(640, 314, 'Q(u, u)', { s: 13 }) + yes(940, 292, 22) +
        t(795, 355, 'u goes in for x, then for y', { a: 'middle', s: 13, c: 'c' })) });

  add({ s: 8, d: 30, ti: 'The proof object', b: 'S8.4',
    tech: 'Top: the finished judgement: context S : ∗, Q : S → S → ∗, the proof object λz : (Πx : S. Πy : S. Q x y). λu : S. z u u, and its type. Below: four chips mapping its parts to natural-deduction steps (λz ↔ ⇒-intro, λu ↔ ∀-intro, z u ↔ ∀-elim, z u u ↔ ∀-elim). Then the solver machine with a ✓: "type checker". Footer: the (conv) subtlety.',
    mo: ['The answer: the proof object, and the theorem as its type.', 'It codes the whole proof: from the term alone, the derivation can be rebuilt.', 'Checking the proof means checking the type: a type checker checks mathematics.', 'If its computed type differs from the stated one only by computing, (conv) makes it count.'],
    vo: "Here's the answer: lambda z, lambda u, z u u. This little term is the proof. It codes every step: from the term alone, you can rebuild the whole derivation. And checking the proof means checking its type. Hand it to a type checker, and the type checker checks your mathematics. One subtlety: the type you compute might differ from the statement you wrote, only by computing. Conversion makes them count as the same.",
    why: 'The climax of PAT: a proof is a term, and proof checking is type checking.',
    svg: () => term(500, 50, 'S : ∗, Q : S → S → ∗ ⊢', { s: 16, a: 'middle', wires: false }) + term(500, 128, PRF, { s: 24, a: 'middle' }) +
      term(500, 194, ': ' + GOAL, { s: 20, a: 'middle', wires: false }) +
      frag(1, [['λz', '(⇒-intro)'], ['λu', '(∀-intro)'], ['z u', '(∀-elim)'], ['z u u', '(∀-elim)']].map(([a, b], i) => {
        const x = 160 + i * 228;
        return box(x - 95, 220, 190, 60, 'k', { fo: 0.05 }) + term(x, 245, a, { s: 17, a: 'middle', wires: false }) + t(x, 268, b, { a: 'middle', s: 13, c: 'm', w: 700 });
      }).join('') + t(500, 310, 'the term codes every step of the proof', { a: 'middle', s: 14, c: 'd' })) +
      frag(2, mach(500, 395, { c: 'g', l: 'type checker', k: 0.8 }) + yes(560, 375, 26) + t(700, 395, 'checking the proof', { s: 15, c: 'g' }) + t(700, 415, '= checking the type', { s: 15, c: 'g' })) +
      frag(3, t(500, 520, 'computed type =β stated proposition? (conv) makes it count', { a: 'middle', s: 14, c: 'f' })) });

  /* ============ S9 · Your turn ============ */
  add({ s: 9, d: 34, ti: 'Your turn', b: 'S9.1',
    tech: 'Top: the statement ∀x∈S (P(x) ⇒ Q(x)) ⇒ (∀y∈S P(y) ⇒ ∀z∈S Q(z)) in parchment. Left: flags S : ∗, P : S → ∗, Q : S → ∗, f : Πx : S. P x → Q x, g : Πy : S. P y, z : S, already raised by (abst); goal ? : Q z in amber. The countdown ring (top right) runs through 3 s of real silence. Reveal on the right: f z : P z → Q z, g z : P z, f z (g z) : Q z (green ✓), then the proof object.',
    mo: ['The statement, and its goal: with f, g and z on the shelf, find a term of type Q z.', 'Pause: three seconds.', 'f z : P z → Q z, and g z : P z.', 'So f z (g z) : Q z. The proof object: λf. λg. λz. f z (g z).'],
    vo: "Your turn. If P implies Q for every x, and P holds for every y, then Q holds for every z. Abstraction has already raised the flags: f, g, and z. Find a term of type Q z. Pause here. … f applied to z turns a proof of P z into a proof of Q z. g applied to z is a proof of P z. Plug one into the other: f z, g z. Each assumption is a function. You prove the statement by plugging them together until the types line up.",
    why: 'Second pause-and-try, now with ∀: the viewer does a whole proof by type-directed plugging; needs real silence.',
    svg: () => logic(500, 60, '∀x∈S (P(x) ⇒ Q(x)) ⇒ (∀y∈S P(y) ⇒ ∀z∈S Q(z))', { s: 20, a: 'middle' }) +
      flags(90, 130, [{ flag: 'S : ∗' }, { flag: 'P : S → ∗' }, { flag: 'Q : S → ∗' }, { flag: 'f : Πx : S. P x → Q x' }, { flag: 'g : Πy : S. P y' }, { flag: 'z : S' },
        { line: '? : Q z', mark: { 0: 'a' } }], { s: 15, lh: 40, ind: 22 }) +
      frag(1, ring(900, 140, 3, { l: 'pause' })) +
      frag(2, term(560, 250, 'f z : P z → Q z', { s: 20, wires: false }) + term(560, 300, 'g z : P z', { s: 20, wires: false })) +
      frag(3, term(560, 360, 'f z (g z) : Q z', { s: 20, wires: false }) + yes(800, 362, 24) +
        term(500, 450, 'λf. λg. λz. f z (g z)', { s: 24, a: 'middle', wires: false }) + t(500, 495, 'plug the assumptions together until the types line up', { a: 'middle', s: 14, c: 'd' })) });

  /* ============ S10 · The wider world ============ */
  add({ s: 10, d: 30, ti: 'Where the idea came from', b: 'S10.1',
    tech: 'A horizontal timeline with five stops, labels alternating above and below: Curry\'s illative logic (first ideas of dependent types); de Bruijn\'s Automath (from the late 1960s, the first system to formalise mathematics in type theory); Howard, 1968, published 1980 (propositions as types); Martin-Löf, 1980 (intuitionistic type theory: λP plus dependent pairs and inductive types); Edinburgh LF, 1987, and Twelf (λP as a framework for defining logics). Header: "Curry–Howard", or "Curry–Howard–de Bruijn".',
    mo: ['Curry: the first ideas. de Bruijn\'s Automath: the first to formalise mathematics in type theory.', 'Howard, 1968: propositions as types. Today: Curry–Howard, or Curry–Howard–de Bruijn.', 'Martin-Löf\'s type theory, and Edinburgh LF with Twelf.'],
    vo: "These ideas have a history. Haskell Curry had the first glimpses of dependent types. Nicolaas de Bruijn's Automath, from the late nineteen sixties, was the first system to formalise mathematics in type theory. William Howard wrote down propositions as types in nineteen sixty-eight, though it was published only in nineteen eighty. That's why it's called Curry–Howard, or Curry–Howard–de Bruijn. Per Martin-Löf built a type theory on lambda P, with dependent pairs and inductive types. And Edinburgh LF uses lambda P as a framework for defining logics.",
    why: 'Credits the people behind the idea, with dates checked in the outline\'s Appendix A.',
    svg: () => {
      const stops = [[110, 'Curry', 'illative logic: first ideas', 0], [300, 'de Bruijn: Automath', 'from the late 1960s', 0], [500, 'Howard, 1968', 'published 1980: propositions as types', 1], [700, 'Martin-Löf, 1980', 'dependent pairs, inductive types', 2], [890, 'Edinburgh LF, 1987', 'and Twelf: λP as a framework', 2]];
      return t(500, 70, 'propositions as types: "Curry–Howard", or "Curry–Howard–de Bruijn"', { a: 'middle', s: 17, c: 'c', w: 700 }) + line(60, 280, 940, 280, 'd', { sw: 2 }) +
        stops.map(([x, h, l, f], i) => {
          const up = i % 2 === 0, el = `<circle cx="${x}" cy="280" r="8" fill="${D.col('c')}"/>` + line(x, up ? 272 : 288, x, up ? 220 : 340, 'k', { sw: 1.5 }) +
            t(x, up ? 190 : 365, h, { a: 'middle', s: 16, w: 700 }) + t(x, up ? 210 : 385, l, { a: 'middle', s: 12, c: 'd' });
          return f ? frag(f, el) : el;
        }).join('');
    } });

  add({ s: 10, d: 24, ti: 'In real tools', b: 'S10.2',
    tech: 'Left: proof assistants built on these ideas, as pills: Coq (now Rocq), Agda, Nuprl. Right: a code card: vectors that carry their length, in Agda (Vec A n) and Idris (Vect n a). Footer: a proof is a term; checking it is type checking.',
    mo: ['Proof assistants: Coq (now Rocq), Agda, Nuprl.', 'Vectors that carry their length are ordinary code in Agda and Idris.', 'Every one runs on the idea here: a proof is a term, and checking it is type checking.'],
    vo: "Today's proof assistants run on these ideas: Coq, now called Rocq, Agda, and Nuprl. And vectors that carry their length are everyday code in languages like Agda and Idris. In every one of them, a proof is a term, and checking it is type checking.",
    why: 'Grounds the system in tools a viewer can try, naming only ones whose claims are confirmed.',
    svg: () => t(240, 110, 'proof assistants', { a: 'middle', s: 16, c: 'd', w: 700 }) +
      [['Coq (now Rocq)', 150], ['Agda', 210], ['Nuprl', 270]].map(([n, y]) => pill(240 - pill.width(n, 18) / 2, y - 20, n, 't', { s: 18, h: 40 })).join('') +
      frag(1, code(520, 110, ['i|Agda:   Vec A n', 'i|Idris:  Vect n a'], { s: 20, title: 'vectors that carry their length' })) +
      frag(2, t(500, 430, 'a proof is a term · checking it is type checking', { a: 'middle', s: 20, w: 700, c: 'g' })) });

  add({ s: 10, d: 16, ti: 'Mini ID card', b: 'S10.3',
    tech: 'The ID card (scaled), coral header strip for this system. Rows appear one by one as the narration names them.',
    mo: ['λP: types depending on terms. New: families of types and Π-types. Rules: seven, three rewritten for Π. Codes minimal predicate logic. Big idea: propositions as types, proofs as terms.'],
    vo: "In short: lambda P. Types that depend on terms. New: families of types and pi types. Seven rules, three of them rewritten for pi. It codes minimal predicate logic. And the big idea: propositions as types, proofs as terms.",
    why: 'A compact recap card, in the same format as recap cards for other systems, without referring to them.',
    svg: () => idcard(270, 25, 0.85, { name: 'λP', fam: 'types on terms', fc: 'c', rows: [['NEW', 'families of types · Π-types (the dependent product)'], ['RULES', 'seven; (form), (appl), (abst) rewritten for Π'],
      ['CODES', 'minimal predicate logic: ⇒ as →, ∀ as Π'], ['BIG IDEA', 'propositions as types, proofs as terms']] }) });

  /* ============ S11 · Outro ============ */
  add({ s: 11, d: 40, ti: 'Types from terms', b: 'S11',
    tech: 'Everything returns: the Dependency Grid (left), the seven rule pills with their Π badges, and a short Dictionary (⇒ ↔ →, ∀ ↔ Π). The recap line types in. Then the missing connectives ¬ ∧ ∨ ∃ flicker red with "not in λP: getting them takes more, by combining extensions", while the grid\'s two faint cells glow faintly and the whole grid gets a dashed outline. End on the title card.',
    mo: ['The grid, the seven rules, and the dictionary.', 'Recap: families of types, output types that depend on inputs; statements are types and proofs are terms; implies is the arrow, for all is Π.', 'Missing: not, and, or, exists. Getting them takes more: combining extensions.', 'Title card: Types From Terms.'],
    vo: "Let types depend on terms, and you get families of types, and functions whose output type depends on their input. Read those types as statements, and their terms are proofs. Implies is the arrow, for all is pi, and the rules of logic are application and abstraction. But this logic has no not, no and, no or, no exists. To get them, we need more: the extensions have to be combined.",
    why: 'Closes every motif. The pointer forward is the one the material itself makes (λP lacks ¬, ∧, ∨, ∃; combining systems supplies them) and names no other video.',
    svg: () => grid(30, 80, { lit: ['tt', 'yt'], faint: ['ty', 'yy'], cw: 150, ch: 60, cap: { ty: 'polymorphism', yy: 'type constructors' } }) + rrow(720, 40, RULES, 13, 8, { pi: 1 }) +
      dict(520, 100, [DICT[5], DICT[6]], { s: 15, lh: 34, w1: 200, w2: 240 }) +
      frag(1, t(500, 300, 'families of types · output types that depend on inputs · statements are types, proofs are terms', { a: 'middle', s: 14 })) +
      frag(2, logic(500, 360, '¬   ∧   ∨   ∃', { s: 26, a: 'middle', c: 'r' }) + t(500, 390, 'not in λP: getting them takes more, by combining the extensions', { a: 'middle', s: 14, c: 'r' }) +
        box(22, 50, 410, 180, 'c', { fo: 0, dash: 1 })) +
      frag(3, t(500, 455, 'Types From Terms', { a: 'middle', s: 46, w: 800 }) + t(500, 495, 'types that depend on values, and proofs that are programs', { a: 'middle', s: 18, c: 'd' })) });

  let acc = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = acc; acc += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: acc };
})(typeof window !== 'undefined' ? window : globalThis);
