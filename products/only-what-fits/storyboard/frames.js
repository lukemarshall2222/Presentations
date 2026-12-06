/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, stamp, card, idcard, check, g,
    term, spark, sub, gear, diamond, snake, note, brace,
    shape, badge, plug, shelf, rule, dtree, flags, jtpl, trouble, droste, gauge, trio, sieve } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'The untyped calculus in ninety seconds', fam: 'rc' },
    { id: 'S2', name: 'Simple types', fam: 'ty' },
    { id: 'S3', name: 'Who writes the types? Church vs Curry', fam: 'cc' },
    { id: 'S4', name: 'Three rules', fam: 'ru' },
    { id: 'S5', name: 'Writing derivations down', fam: 'fl' },
    { id: 'S6', name: 'Three questions, and terms as proofs', fam: 'qs' },
    { id: 'S7', name: 'What λ→ guarantees about typing', fam: 'pr' },
    { id: 'S8', name: 'Computing with types', fam: 'be' },
    { id: 'S9', name: 'The troubles, gone', fam: 'ok' },
    { id: 'S10', name: 'The price, and the wider world', fam: 'lg' },
    { id: 'S11', name: 'Outro', fam: 'in' },
  ];

  // running examples (OUTLINE.md)
  const HERO = 'λy : α → β. λz : α. yz';                  // derivation hero
  const HERO_T = '(α → β) → α → β';
  const CHK = '(λz : β. λu : γ. z)(yx)';                 // type-checking example
  const CHK_CTX = 'x : α → α, y : (α → α) → β';
  const TWO = '(λx. (λy. yx)z)v';                        // two redexes, outcome zv
  const TWO_T = '(λx : α. (λy : α → β. yx)z)v';
  const OMEGA = '(λx. xx)(λx. xx)';
  const at = (x, src, i, s, a = 'middle') => term.at(x, src, i, s, a);
  const idx = (src, ch, from = 0) => [...src].indexOf(ch, from);
  // the hero derivation as a tree (i)-(v); f: fragment index per node
  const heroTree = (f = {}) => ({ j: '⊢ ' + HERO + ' : ' + HERO_T, r: '(abst)', n: '(v)', f: f[5], c: [
    { j: 'y : α → β ⊢ λz : α. yz : α → β', r: '(abst)', n: '(iv)', f: f[4], c: [
      { j: 'y : α → β, z : α ⊢ yz : β', r: '(appl)', n: '(iii)', f: f[3], c: [
        { j: 'y : α → β, z : α ⊢ y : α → β', r: '(var)', n: '(i)', f: f[1] },
        { j: 'y : α → β, z : α ⊢ z : α', r: '(var)', n: '(ii)', f: f[2] }] }] }] });
  // the same derivation as a numbered list
  const HERO_LIST = [
    ['(i)', 'y : α → β, z : α ⊢ y : α → β', '(var)'],
    ['(ii)', 'y : α → β, z : α ⊢ z : α', '(var)'],
    ['(iii)', 'y : α → β, z : α ⊢ yz : β', '(appl) on (i), (ii)'],
    ['(iv)', 'y : α → β ⊢ λz : α. yz : α → β', '(abst) on (iii)'],
    ['(v)', '⊢ ' + HERO + ' : ' + HERO_T, '(abst) on (iv)'],
  ];
  // a small logic rule (gold), premisses over a bar; centred on x, y = conclusion baseline
  const lrule = (x, y, prems, concl, s = 17) => {
    const w = Math.max(prems.join('     ').length, concl.length) * s * 0.6 + 24;
    return (prems.length ? t(x, y - s * 2.3, prems.join('     '), { a: 'middle', s, c: 'l', m: 1, w: 600 }) + line(x - w / 2, y - s * 1.3, x + w / 2, y - s * 1.3, 'l', { sw: 1.6 }) : '') +
      t(x, y, concl, { a: 'middle', s, c: 'l', m: 1, w: 600 });
  };

  const F = [];
  const add = f => F.push(f);

  /* ============ S0 · Cold open ============ */
  add({ s: 0, d: 25, ti: 'A function that won\'t take a type', b: 'S0.1',
    tech: 'xx in big mono. Two lilac badges hang off the two x\'s on leader lines. The equation types itself under them; then the Droste box grows outward-in (each inner σ re-expands into σ → τ, 4 levels, scale tween). Finish with a red crack (zigzag path drawn with drawSVG) across the equation and the NO TYPE stamp thumping in.',
    mo: ['xx types itself, large, in the middle of the frame.', 'A badge tries to attach. The first x is a function: σ → τ. The second x is its input: σ.', 'Same variable, so the two badges must be equal: σ → τ ≡ σ.', 'The σ on the right opens into σ → τ, whose σ opens again: a box inside a box inside a box. It never closes.', 'The badge cracks red. Stamp: no type.'],
    vo: 'Here\'s a function applied to itself. Try to give it a type. The first x is a function, from some sigma to some tau. The second x is its input, so it has type sigma. But it\'s the same x. So sigma-to-tau would have to equal sigma: a box that contains itself, forever. There is no such type.',
    why: 'Opens on the single most concrete thing types forbid, and shows the reason as a picture rather than a lemma. Everything else in the video explains why this failure is a feature.',
    svg: () => term(500, 150, 'xx', { s: 84, a: 'middle', wires: false }) +
      frag(1, line(475, 165, 330, 215, 'd', { sw: 1.5 }) + badge(300, 230, 'σ → τ', { s: 22 }) + t(300, 272, 'the function', { a: 'middle', s: 14, c: 'd' }) +
        line(525, 165, 670, 215, 'd', { sw: 1.5 }) + badge(700, 230, 'σ', { s: 22 }) + t(700, 272, 'its input', { a: 'middle', s: 14, c: 'd' })) +
      frag(2, term(500, 325, 'σ → τ  ≡  σ', { s: 34, a: 'middle', type: true }) + t(500, 352, 'the same x, so the same type', { a: 'middle', s: 14, c: 'd' })) +
      frag(3, droste(270, 375, 460, 120, 3) + t(500, 525, 'it never closes', { a: 'middle', s: 15, c: 'd' })) +
      frag(4, `<path d="M542 282 l-9 10 l11 8 l-10 9 l11 8 l-9 10" fill="none" stroke="#ff6b6b" stroke-width="3.5" stroke-linejoin="round"/>` + stamp(830, 120, 'NO TYPE', 'r', { s: 24 })) });

  add({ s: 0, d: 28, ti: 'The promise', b: 'S0.2',
    tech: 'Three untyped terms slide in from the right with red tags. The lilac sieve wipes in under them; the red ones bounce back up off it (short y yoyo + red arrow), while typed terms drop through and land with badges. The last beat flips one formula between two captions (lilac "a type" and gold "a theorem") with a card-flip on the formula.',
    mo: ['Three terms of the untyped calculus slide past, each with a red tag: xx eats itself, Ω never finishes, Y gives everything a fixed point.', 'A lilac layer slides under them like a sieve. The red terms bounce off it.', 'Well-behaved terms drop through, each wearing a type badge.', 'One formula, A → B → A, flips between two captions: a type, and a theorem.'],
    vo: 'Give every variable a type, check three small rules, and all of this goes away. Every computation finishes. And, oddly, every typed term turns out to be a proof.',
    why: 'States the promise in one picture (the sieve) and plants the video\'s second surprise, propositions as types, before any formalism.',
    svg: () => [['xx', 'eats itself', 190], [OMEGA, 'never finishes', 500], ['Y', 'a fixed point for everything', 810]].map(([s, l, x]) =>
      term(x, 95, s, { s: 30, a: 'middle', wires: false }) + pill(x - D.pill.width(l, 13) / 2, 118, l, 'r', { s: 13, h: 28 })).join('') +
      frag(1, sieve(80, 215, 840, { lx: 930, la: 'end' }) + arr(190, 205, 190, 168, 'r') + arr(500, 205, 500, 168, 'r') + arr(810, 205, 810, 168, 'r')) +
      frag(2, arr(300, 240, 300, 282, 't') + term(300, 320, 'λx : α. x', { s: 24, a: 'middle', wires: false }) + badge(300, 360, 'α → α', { s: 17 }) +
        arr(700, 240, 700, 282, 't') + term(700, 320, 'λx : α. λy : β. x', { s: 24, a: 'middle', wires: false }) + badge(700, 360, 'α → β → α', { s: 17 }) +
        t(500, 410, 'everything that passes computes to an answer', { a: 'middle', s: 15, c: 'g', w: 600 })) +
      frag(3, term(500, 485, 'A → B → A', { s: 36, a: 'middle', type: true }) + t(300, 482, 'a type', { a: 'end', s: 18, c: 't', w: 700 }) +
        t(700, 482, 'a theorem', { s: 18, c: 'l', w: 700 }) + t(500, 525, 'the same thing, read two ways', { a: 'middle', s: 13, c: 'd' })) });

  /* ============ S1 · The untyped calculus in ninety seconds ============ */
  add({ s: 1, d: 35, ti: 'Three ways to build, one way to compute', b: 'S1.1',
    tech: 'Self-contained recap, no callbacks. Reuse the trio motif (untyped variant), the β gear and the redex "fly into the hole" from the draw kit. The diamond is the confluence picture; draw its upper arrows first, then the dashed green lower half.',
    mo: ['Three cards: a variable, an application, an abstraction. The β gear turns beside them.', 'β-reduction in one line: (λx. x² + 1)(3) becomes 3² + 1, then 10.', 'A term with two redexes takes two paths.', 'Both paths reach zv. Caption: outcomes, when they exist, are unique (Church–Rosser).'],
    vo: 'The lambda calculus has three ways to build a term: a variable, an application, and an abstraction, the function taking x to M. And one rule to run it: plug the input into every hole the variable left. Some terms can be run in more than one order, but the paths meet again: an answer, if there is one, is unique.',
    why: 'The video is standalone, so the viewer gets exactly the untyped machinery the rest depends on, and nothing more. The two-redex term returns typed in S8.',
    svg: () => trio(40, 28, { k: 0.78 }) + gear(530, 66, 34, 'g', 'β') + term(590, 74, '(λx. M)N →β M[x := N]', { s: 19, wires: false }) +
      frag(1, term(500, 175, '(λx. x² + 1)(3)  →β  3² + 1  =  10', { s: 24, a: 'middle' })) +
      frag(2, diamond(500, 240, 460, 200, [TWO, '(λy. yv)z', '(λx. zx)v', 'zv'], { terms: true, s: 20, f: 3 })) +
      frag(3, t(500, 520, 'outcomes, when they exist, are unique (Church–Rosser)', { a: 'middle', s: 15, c: 'g', w: 600 })) });

  add({ s: 1, d: 30, ti: 'Too liberal', b: 'S1.2',
    tech: 'Three exhibits, left to right, then the Trouble Card docks bottom-centre (it is the persistent red card used again in S9-S11, built by the trouble helper). The snake loops continuously while on screen.',
    mo: ['Nothing stops xx: something applied to itself.', 'Ω = (λx. xx)(λx. xx) reduces to itself, forever. The snake loops.', 'For every term L there is an M with LM =β M, even when L means "add one".', 'The three problems land on the Trouble Card.'],
    vo: 'This language is tiny, and it can compute anything a computer can. But it\'s too liberal. It lets a function eat itself. It lets calculations run forever. And it gives every function a fixed point, even "add one".',
    why: 'Sets up the Trouble Card, the scorecard that S9 strikes off line by line. The viewer should leave this frame able to name the three problems.',
    svg: () => term(150, 130, 'xx', { s: 46, a: 'middle', wires: false, ink: 'r' }) + t(150, 175, 'nothing stops it', { a: 'middle', s: 14, c: 'd' }) +
      frag(1, term(450, 115, OMEGA, { s: 26, a: 'middle' }) + snake(450, 210, { r: 36, l: 'reduces to itself, forever' })) +
      frag(2, term(800, 120, 'LM =β M', { s: 32, a: 'middle', wires: false }) + t(800, 160, 'for every L, some M', { a: 'middle', s: 15 }) + t(800, 186, 'even when L means "add one"', { a: 'middle', s: 14, c: 'd' })) +
      frag(3, trouble(330, 320)) });

  add({ s: 1, d: 25, ti: 'A function has a domain', b: 'S1.3',
    tech: 'Two simple "machines" (rounded boxes with an input slot on the left). 3 slides in and 9 slides out; 3½ hits the slot, shakes, and bounces back along a curved arrow. The ℚ machine sits underneath and swallows 3½ cleanly.',
    mo: ['square on ℕ: 3 goes in, 9 comes out.', '3½ bounces off the input slot: not in the domain.', 'A second square, on ℚ, accepts 3½ and gives 12¼. Same rule, different domain: a different function.', 'Caption: a function comes with a domain. That\'s the missing ingredient.'],
    vo: 'In mathematics, a function comes with a domain: the things it\'s allowed to take. Square on the natural numbers takes three, and refuses three and a half. Square on the rationals takes both. Same rule, different function. That\'s the missing ingredient. Let\'s add it.',
    why: 'Grounds "type" in a familiar idea before any notation: a domain restricts the inputs. Uses only square on ℕ vs ℚ.',
    svg: () => box(380, 95, 240, 110, 'p', { l: 'square on ℕ', ls: 20 }) + t(230, 160, '3', { a: 'middle', s: 34, c: 'p', w: 700, m: 1 }) + arr(260, 150, 372, 150, 'd') +
      arr(628, 150, 740, 150, 'g') + t(780, 162, '9', { a: 'middle', s: 34, c: 'g', w: 700, m: 1 }) +
      frag(1, t(200, 268, '3½', { a: 'middle', s: 30, c: 'r', w: 700, m: 1 }) + `<path d="M235 255 Q320 230 372 200" fill="none" stroke="#ff6b6b" stroke-width="2.5"/>` +
        arr(360, 214, 262, 270, 'r', { dash: 1 }) + t(280, 315, 'not in the domain', { s: 14, c: 'r', w: 600 })) +
      frag(2, box(380, 330, 240, 110, 'p', { l: 'square on ℚ', ls: 20 }) + t(220, 395, '3½', { a: 'middle', s: 30, c: 'p', w: 700, m: 1 }) + arr(258, 385, 372, 385, 'd') +
        arr(628, 385, 740, 385, 'g') + t(800, 397, '12¼', { a: 'middle', s: 30, c: 'g', w: 700, m: 1 })) +
      frag(3, t(500, 510, 'a function comes with a domain: the things it may take', { a: 'middle', s: 17, c: 't', w: 700 })) });

  /* ============ S2 · Simple types ============ */
  add({ s: 2, d: 30, ti: 'One arrow', b: 'S2.1',
    tech: 'Two definition cards collapse (scale + move) into the one-line grammar. Example badges pop in left to right. The aside contrasts a lilac type variable with the β in →β, which keeps its usual dim arrow-subscript look throughout the video.',
    mo: ['Two cards: a type variable is a type; if σ and τ are types, so is σ → τ.', 'They collapse into one line: T = V | T → T.', 'Examples pop in: γ, β → γ, (γ → α) → (α → (β → γ)).', 'An aside: these α and β are type variables, not the names of renaming and computing.'],
    vo: 'Types start with type variables: alpha, beta, gamma, and so on. Then there\'s exactly one way to build more: if sigma and tau are types, so is sigma arrow tau, the type of functions from one to the other. That\'s all. One quick warning: these alphas and betas are types. They have nothing to do with renaming, or with beta-reduction.',
    why: 'The whole type language in one breath. The aside heads off a real source of confusion, since the same Greek letters now do two jobs.',
    svg: () => card(60, 30, 410, 100, 'type variable', [], 't', { sans: 1 }) + t(80, 100, 'α, β, γ, … are types', { s: 20, c: 'i', w: 600 }) +
      card(530, 30, 410, 100, 'arrow type', [], 't') + t(550, 92, 'if σ and τ are types,', { s: 18 }) + term(550, 118, 'so is σ → τ', { s: 18, wires: false, mark: { 6: 't', 8: 't', 10: 't' } }) +
      frag(1, term(500, 200, 'T = V | T → T', { s: 38, a: 'middle', type: true })) +
      frag(2, badge(150, 285, 'γ', { s: 20 }) + badge(320, 285, 'β → γ', { s: 20 }) + badge(700, 285, '(γ → α) → (α → (β → γ))', { s: 20 })) +
      frag(3, box(150, 345, 700, 160, 'k', { fo: 0.04 }) + term(330, 410, 'λx : α. x', { s: 26, a: 'middle', wires: false }) + t(330, 450, 'α: a type variable', { a: 'middle', s: 15, c: 't', w: 600 }) +
        term(670, 410, '(λx. x)y →β y', { s: 26, a: 'middle', wires: false }) + t(670, 450, 'β: the name of computing', { a: 'middle', s: 15, c: 'd', w: 600 }) +
        t(500, 488, 'same letters, different jobs', { a: 'middle', s: 13, c: 'd', it: 1 })) });

  add({ s: 2, d: 25, ti: 'What types mean', b: 'S2.2',
    tech: 'Badges for basic types, then arrow-type badges with plain captions. The final beat is two side-by-side panels, a paper-grey set and a lilac type, with "vs" between them; no arrow, since one is not derived from the other.',
    mo: ['Basic types: nat, list, bool. Type variables stand for types like these.', 'Arrow types are sets of functions: nat → real; and (nat → int) → (int → nat), a function that takes a function.', 'Sets vs types: ℕ lives in mathematics; nat is how a program codes it.'],
    vo: 'Type variables stand for basic types, like nat for natural numbers, or list. An arrow type is a type of functions: nat to real is every function from naturals to reals. And an arrow type can take a function as its input. One distinction to keep: the set of natural numbers belongs to mathematics; nat is how a program represents it.',
    why: 'Gives the abstract grammar something to mean, and introduces the set/type distinction that richer type theories lean on.',
    svg: () => badge(330, 70, 'nat', { s: 22 }) + badge(500, 70, 'list', { s: 22 }) + badge(670, 70, 'bool', { s: 22 }) + t(500, 120, 'basic types', { a: 'middle', s: 14, c: 'd' }) +
      frag(1, badge(270, 190, 'nat → real', { s: 22 }) + t(270, 232, 'every function from naturals to reals', { a: 'middle', s: 14, c: 'd' }) +
        badge(700, 190, '(nat → int) → (int → nat)', { s: 22 }) + t(700, 232, 'takes a function, returns a function', { a: 'middle', s: 14, c: 'd' })) +
      frag(2, box(120, 290, 320, 200, 'p', { fo: 0.06 }) + t(280, 395, 'ℕ', { a: 'middle', s: 72, c: 'p', w: 700 }) + t(280, 460, 'a set: mathematics', { a: 'middle', s: 16, c: 'p' }) +
        t(500, 400, 'vs', { a: 'middle', s: 22, c: 'd', w: 700 }) +
        box(560, 290, 320, 200, 't', { fo: 0.06 }) + t(720, 392, 'nat', { a: 'middle', s: 52, c: 't', w: 700, m: 1 }) + t(720, 460, 'a type: how a program codes it', { a: 'middle', s: 16, c: 't' })) });

  add({ s: 2, d: 30, ti: 'The two bracket rules match', b: 'S2.3',
    tech: 'Two short equalities, then a "peel" animation: each time an argument plugs in, the leftmost "ρ →" of the badge slides off and fades. Keep the three rows aligned on the left so the shrinking is obvious.',
    mo: ['Arrows group to the right: α₁ → α₂ → α₃ means α₁ → (α₂ → α₃).', 'Application groups to the left: fxy means (fx)y.', 'Why they fit: f : ρ → σ → τ, x : ρ, y : σ. Each argument peels one arrow: f, then fx : σ → τ, then fxy : τ.', 'Caption: one convention mirrors the other, so both can drop their brackets.'],
    vo: 'Two conventions save brackets. Arrows group to the right, and application groups to the left. They\'re made for each other. If f takes a rho, then a sigma, and gives a tau, then f x has type sigma to tau, and f x y has type tau. Each argument peels off one arrow.',
    why: 'A small, satisfying fit that also teaches how to read multi-argument function types, which every later example uses.',
    svg: () => term(110, 80, 'α₁ → α₂ → α₃', { s: 26, type: true }) + t(430, 80, 'means', { s: 16, c: 'd' }) + term(500, 80, 'α₁ → (α₂ → α₃)', { s: 26, type: true }) +
      t(110, 112, 'arrows group to the right', { s: 14, c: 't' }) +
      frag(1, term(110, 175, 'fxy', { s: 26, wires: false }) + t(430, 175, 'means', { s: 16, c: 'd' }) + term(500, 175, '(fx)y', { s: 26, wires: false }) +
        t(110, 207, 'application groups to the left', { s: 14, c: 'a' })) +
      frag(2, term(110, 275, 'f : ρ → σ → τ,   x : ρ,   y : σ', { s: 18, wires: false }) +
        term(170, 340, 'f', { s: 26, a: 'end', wires: false }) + badge(190, 332, 'ρ → σ → τ', { s: 20, a: 'start' }) +
        term(170, 400, 'fx', { s: 26, a: 'end', wires: false }) + badge(190, 392, 'σ → τ', { s: 20, a: 'start' }) + t(340, 398, '← ρ → peeled off', { s: 14, c: 'd' }) +
        term(170, 460, 'fxy', { s: 26, a: 'end', wires: false }) + badge(190, 452, 'τ', { s: 20, a: 'start' }) + t(250, 458, '← σ → peeled off', { s: 14, c: 'd' })) +
      frag(3, t(760, 400, 'one convention\nmirrors the other', { a: 'middle', s: 20, c: 'i', w: 700 })) });

  add({ s: 2, d: 35, ti: 'Typing by common sense', b: 'S2.4',
    tech: 'Introduce the Plug motif: the function badge has a socket on its left edge shaped like its input type; the argument\'s shape slides in and clicks, and the output badge pops out. Non-letter types (σ, τ) use the hexagon shape with the letter inside. The xx beat replays the cold-open crack in small.',
    mo: ['M : σ, read "M has type σ". Each variable has exactly one type.', 'Application: if M : σ → τ and N : σ, then MN : τ. The first plug animation: N\'s shape seats in M\'s socket and τ pops out.', 'Abstraction: if x : σ and M : τ, then λx. M : σ → τ. Example: the identity λx. x : σ → σ.', 'xx can\'t be typed: it would need σ → τ ≡ σ. The badge cracks again.', 'Definition: M is typable if M : σ for some σ.'],
    vo: 'Write M colon sigma for "M has type sigma". Now common sense. An application M N makes sense only if M is a function and N fits its input: then the result has the output type. An abstraction, lambda x M, maps x\'s type to M\'s type. The identity function, for instance, has type sigma to sigma. And x applied to itself? It would need sigma-to-tau to equal sigma. No type at all.',
    why: 'The two typing rules in plain words, with the Plug picture that every later (appl) step reuses.',
    svg: () => term(500, 62, 'M : σ', { s: 34, a: 'middle', wires: false }) + t(500, 96, '"M has type σ" · each variable has exactly one type', { a: 'middle', s: 15, c: 'd' }) +
      frag(1, t(60, 150, 'application', { s: 17, c: 'a', w: 800 }) + term(60, 185, 'M : σ → τ  and  N : σ  give  MN : τ', { s: 17, wires: false }) +
        plug(120, 250, { fn: 'σ → τ', inT: 'σ', argT: 'σ', fit: true, out: 'τ', s: 22 }) + t(60, 305, 'M must be a function; N must fit its input', { s: 14, c: 'd' })) +
      frag(2, t(560, 150, 'abstraction', { s: 17, c: 'b', w: 800 }) + term(560, 185, 'x : σ  and  M : τ  give  λx. M : σ → τ', { s: 17, wires: false }) +
        term(560, 250, 'λx. x : σ → σ', { s: 26, wires: false }) + t(560, 290, 'the identity', { s: 14, c: 'd' })) +
      frag(3, line(40, 340, 960, 340, 'k') + term(160, 410, 'xx', { s: 44, a: 'middle', wires: false, ink: 'r' }) + t(240, 400, 'would need', { s: 16, c: 'd' }) +
        term(340, 400, 'σ → τ ≡ σ', { s: 24, type: true, tyc: 'r' }) + stamp(760, 400, 'untypable', 'r', { s: 20 })) +
      frag(4, t(500, 500, 'typable: M : σ for some type σ', { a: 'middle', s: 18, c: 'g', w: 700 })) });

  /* ============ S3 · Church vs Curry ============ */
  add({ s: 3, d: 20, ti: 'Who writes the types?', b: 'S3.1',
    tech: 'A split screen with a thin vertical divider. Left panel types itself first; right panel slides in. The right panel\'s λx has a dashed, empty badge slot where the type would go.',
    mo: ['Left: Church-style (explicit). Every binder carries its type: λx : σ. M.', 'Right: Curry-style (implicit). No types written: find some that work.'],
    vo: 'Who writes the types down? In Church\'s style, every bound variable gets its type right where it\'s introduced. In Curry\'s style, you write no types at all, and work out whether some types would fit.',
    why: 'Names the two styles before showing each, so the next two frames have a clear frame of reference.',
    svg: () => line(500, 40, 500, 520, 'k') +
      t(250, 90, 'Church-style', { a: 'middle', s: 24, c: 'b', w: 800 }) + t(250, 120, 'explicit', { a: 'middle', s: 15, c: 'd' }) +
      term(250, 250, 'λx : σ. M', { s: 44, a: 'middle', wires: false }) + t(250, 320, 'every binder carries its type', { a: 'middle', s: 16 }) +
      frag(1, t(750, 90, 'Curry-style', { a: 'middle', s: 24, c: '#5fd3e0', w: 800 }) + t(750, 120, 'implicit', { a: 'middle', s: 15, c: 'd' }) +
        term(750, 250, 'λx. M', { s: 44, a: 'middle', wires: false }) + badge(750, 300, '  ?  ', { s: 18, dash: 1 }) + t(750, 350, 'no types written: find some that fit', { a: 'middle', s: 16 })) });

  add({ s: 3, d: 40, ti: 'Curry-style: solving for types', b: 'S3.2',
    tech: 'Sticky notes (lilac) stack on the left as each constraint is spoken; the equalities A ≡ D and A ≡ F flash. The notes then slide right and merge into the scheme card. Three fillings fade in one after the other, each with its resulting type badge.',
    mo: ['(λzu. z)(yx), with no types anywhere.', 'Constraints appear one at a time: λzu. z : A → B; B must be a function type C → D; z : A and z : D, so A ≡ D.', 'Then: y : E → F and x : E; yx : A and yx : F, so A ≡ F.', 'The notes merge into a general scheme: x : E, y : E → A, z : A, u : C, and the term has type C → A.', 'Three different fillings of the scheme, each typing the same term. Many types fit.'],
    vo: 'Curry style. Take this term with no types at all. It\'s an application, so the left part is a function, from some A to some B. B must itself be a function type. Then z and y and x pick up constraints, and two of them force types to be equal. What\'s left is a general scheme. Fill it in however you like, and the term has a type: in fact, many different ones.',
    why: 'Shows type inference as equation-solving, which pays off in S10 (principal types in compilers) and contrasts with uniqueness of types in S7.',
    svg: () => term(500, 58, '(λzu. z)(yx)', { s: 34, a: 'middle' }) + t(500, 88, 'no types anywhere', { a: 'middle', s: 14, c: 'd' }) +
      frag(1, note(40, 112, 410, 'λzu. z : A → B   (it\'s applied to yx)', { c: 't', s: 14, r: -1 }) + note(40, 166, 410, 'B is a function type: B ≡ C → D', { c: 't', s: 14, r: 1 }) +
        note(40, 220, 410, 'z : A  and  z : D,  so  A ≡ D', { c: 't', s: 14, r: -1 })) +
      frag(2, note(40, 274, 410, 'y : E → F  and  x : E', { c: 't', s: 14, r: 1 }) + note(40, 328, 410, 'yx : A  and  yx : F,  so  A ≡ F', { c: 't', s: 14, r: -1 })) +
      frag(3, box(510, 112, 460, 110, 't', { fo: 0.08 }) + t(526, 136, 'the general scheme', { s: 14, c: 't', w: 700 }) +
        term(526, 172, 'x : E, y : E → A, z : A, u : C', { s: 17, wires: false }) + t(526, 206, 'so the term has type', { s: 14, c: 'd' }) + badge(700, 200, 'C → A', { s: 16, a: 'start' })) +
      frag(4, [['x : β, y : β → α, z : α, u : δ', 'δ → α'], ['x : α → α, y : (α → α) → β, z : β, u : γ', 'γ → β'], ['x : α, y : α → α → β, z : α → β, u : α → α', '(α → α) → α → β']]
        .map(([c, ty], i) => term(526, 262 + i * 66, c, { s: 14.5, wires: false }) + t(526, 288 + i * 66, '→ the term has type', { s: 13, c: 'd' }) + badge(660, 283 + i * 66, ty, { s: 14, a: 'start' })).join('') +
        t(500, 525, 'many types fit the same term', { a: 'middle', s: 16, c: '#5fd3e0', w: 700 })) });

  add({ s: 3, d: 40, ti: 'Church-style: contexts and judgements', b: 'S3.3',
    tech: 'Introduce the Context Shelf motif (slate panel of declaration tags). The free y and x dangle from the term; their wires then reach down to the matching tags. The full judgement is assembled under it with three underbraces labelled context / term / type.',
    mo: ['The same term, types written in: (λz : β. λu : γ. z)(yx). The bound z and u get their types at their λ.', 'The free x and y get theirs from a context: a shelf of declarations, x : α → α and y : (α → α) → β.', 'Together they make a judgement: context ⊢ term : type. Braces label the three parts.', 'Read: "in this context, this term has this type". From here on, Church-style.'],
    vo: 'Church style: the bound variables carry their types at their lambdas. The free ones, x and y, get theirs from a context: a list of declarations. Put it all together and you get a judgement: in this context, this term has this type. In mathematics and logic, types are usually fixed in advance, so from here on we\'ll write them down.',
    why: 'Defines the judgement form that every remaining frame is built from, and introduces the Context Shelf as its visual.',
    svg: () => {
      const J = CHK_CTX + ' ⊢ ' + CHK + ' : γ → β', s = 17.5, cx = 500, n = [...J].length, i1 = idx(J, '⊢'), i2 = [...J].lastIndexOf(':');
      const xs = i => at(cx, J, i, s);
      return term(500, 70, CHK, { s: 32, a: 'middle' }) + t(500, 108, 'bound variables: typed at their λ', { a: 'middle', s: 14, c: 'b' }) +
        frag(1, shelf(300, 140, 400, [CHK_CTX.split(', ')[0], CHK_CTX.split(', ')[1]], { title: 'context: types of the free variables', s: 18 })) +
        frag(2, term(cx, 340, J, { s, a: 'middle' }) + brace(xs(0) - 6, xs(i1 - 2) + 6, 352, 'context', 's') +
          brace(xs(i1 + 2) - 6, xs(i2 - 2) + 6, 352, 'term', 'd') + brace(xs(i2 + 2) - 6, xs(n - 1) + 6, 352, 'type', 't')) +
        frag(3, t(500, 450, '"in this context, this term has this type"', { a: 'middle', s: 19, c: 'i', it: 1 }) +
          t(500, 500, 'from here on: Church-style, types written down', { a: 'middle', s: 15, c: 'd' }));
    } });

  /* ============ S4 · Three rules ============ */
  add({ s: 4, d: 30, ti: 'The vocabulary', b: 'S4.1',
    tech: 'The grammar line first. Then four underbraces grow under one judgement, innermost first; each label pops as it is named. Keep the judgement large so the nesting reads at a glance.',
    mo: ['Pre-typed terms: ΛT = V | (ΛT ΛT) | (λV : T. ΛT). The same three ways to build, with a type slot on λ.', 'A statement: yz : β.', 'A declaration: a statement about a variable, z : α.', 'A context: a list of declarations, each with a different variable.', 'A judgement: context ⊢ statement. The empty context is allowed.'],
    vo: 'Some vocabulary. Terms now carry a type on every lambda. A statement says a term has a type. A declaration is a statement about a variable. A context is a list of declarations, each about a different variable. And a judgement puts a context in front of a statement. The context can even be empty.',
    why: 'Four words the rest of the video uses constantly, each attached to a visible part of one judgement.',
    svg: () => {
      const J = 'y : α → β, z : α ⊢ yz : β', s = 34, n = [...J].length, xs = i => at(500, J, i, s), i1 = idx(J, '⊢'), iz = idx(J, 'z');
      return term(500, 70, 'ΛT = V | (ΛT ΛT) | (λV : T. ΛT)', { s: 28, a: 'middle', wires: false }) +
        t(500, 105, 'the same three ways to build, with a type slot on λ', { a: 'middle', s: 14, c: 'd' }) +
        term(500, 230, J, { s, a: 'middle' }) +
        frag(1, brace(xs(i1 + 2) - 8, xs(n - 1) + 8, 250, 'statement', 'i', { s: 15 })) +
        frag(2, brace(xs(iz) - 8, xs(i1 - 2) + 8, 250, 'declaration', 'i', { s: 15 })) +
        frag(3, brace(xs(0) - 10, xs(i1 - 2) + 10, 312, 'context', 's', { s: 15, d: 10 })) +
        frag(4, brace(xs(0) - 14, xs(n - 1) + 14, 380, 'judgement', 'g', { s: 16, d: 12 }) + t(500, 505, 'the empty context is allowed:', { a: 'middle', s: 15, c: 'd' }) +
          term(500, 535, '⊢ λx : α. x : α → α', { s: 18, a: 'middle', wires: false }));
    } });

  add({ s: 4, d: 45, ti: 'Three rules', b: 'S4.2',
    tech: 'Introduce the Rule Card format first (generic "premiss / bar / conclusion"). Then three columns, one per way of building a term, each with its term card as a header and its rule underneath. Colours: (var) grey, (appl) amber, (abst) blue. In (abst) the x : σ tag visibly slides from the context in the premiss into the λ in the conclusion.',
    mo: ['How to read a rule: premisses above a bar, the conclusion below. If everything above holds, you may conclude what\'s below. No premisses: a starting point.', '(var): Γ ⊢ x : σ, if x : σ is in Γ. Copy a type off the shelf.', '(appl): from Γ ⊢ M : σ → τ and Γ ⊢ N : σ, conclude Γ ⊢ MN : τ. The plug test, made formal.', '(abst): from Γ, x : σ ⊢ M : τ, conclude Γ ⊢ λx : σ. M : σ → τ. The declaration leaves the context and becomes the λ\'s annotation.', 'Caption: one rule for each way of building a term.'],
    vo: 'A rule has premisses above a line and a conclusion below: if everything above holds, you may conclude what\'s below. There are three rules. The variable rule: a variable has whatever type the context says. The application rule: if M is a function from sigma to tau, and N has type sigma, then M N has type tau. And the abstraction rule: if M has type tau when x has type sigma, then lambda x of type sigma, M, is a function from sigma to tau. Above the line, x is free, so the context must say what it is. Below, x is bound, and the lambda carries its type.',
    why: 'The core of the video: the entire type system is these three cards, one per way of building a term.',
    svg: () => rule(240, 80, '', ['premiss 1', 'premiss 2'], 'conclusion', 'd', { s: 16 }) + t(470, 52, 'if everything above holds,', { s: 16 }) + t(470, 76, 'you may conclude what\'s below', { s: 16 }) +
      t(470, 104, 'no premisses: a starting point', { s: 14, c: 'd' }) +
      [['(var)', 'variable', 'd', 175], ['(appl)', 'application', 'a', 500], ['(abst)', 'abstraction', 'b', 825]].map(([rn, nm, c, cx], i) => frag(i + 1,
        box(cx - 155, 140, 310, 300, c, { fo: 0.05 }) + pill(cx - D.pill.width(rn, 17) / 2, 156, rn, c, { s: 17 }) + t(cx, 214, nm, { a: 'middle', s: 14, c: 'd' }) +
        (i === 0 ? rule(cx, 300, '', [], 'Γ ⊢ x : σ', c, { s: 17 }) + term(cx, 332, 'if x : σ is in Γ', { s: 14, a: 'middle', wires: false }) +
          t(cx, 390, 'copy a type off the shelf', { a: 'middle', s: 14 })
          : i === 1 ? rule(cx, 300, '', ['Γ ⊢ M : σ → τ', 'Γ ⊢ N : σ'], 'Γ ⊢ MN : τ', c, { s: 14.5 }) + t(cx, 390, 'the plug test, made formal', { a: 'middle', s: 14 })
            : rule(cx, 300, '', ['Γ, x : σ ⊢ M : τ'], 'Γ ⊢ λx : σ. M : σ → τ', c, { s: 15 }) + t(cx, 372, 'x : σ leaves the context', { a: 'middle', s: 14 }) +
              t(cx, 394, 'and becomes the λ\'s annotation', { a: 'middle', s: 14 })))).join('') +
      frag(4, t(500, 500, 'one rule for each way of building a term', { a: 'middle', s: 18, c: 'i', w: 700 })) });

  add({ s: 4, d: 25, ti: '(abst) moves a declaration', b: 'S4.2 (abst)',
    tech: 'Zoom on the abstraction rule with a concrete instance. Premiss row on top, conclusion row below, the bar between. The z : α tag lifts off the top shelf and travels (blue dashed arc) into the λz : α annotation in the conclusion; on the lower shelf its slot stays as a faded outline.',
    mo: ['Premiss: shelf y : α → β, z : α ⊢ yz : β.', 'The (abst) bar.', 'The z : α tag lifts off the shelf and lands in the conclusion as the λ\'s annotation: y : α → β ⊢ λz : α. yz : α → β. The context shrinks by one.', 'Caption: above the line z is free, so the context types it; below, z is bound, and the λ carries its type.'],
    vo: 'Here\'s the abstraction rule in action. Above the line, z is free in y z, so the context has to say what it is. Apply the rule, and the declaration moves: off the shelf, and into the lambda. The context shrinks by one, and the type grows an arrow.',
    why: 'The only rule whose context changes; seeing the tag physically move makes the shrinking context intuitive.',
    svg: () => shelf(60, 50, 300, ['y : α → β', 'z : α'], { s: 18 }) + t(400, 118, '⊢', { s: 30, c: 'd', m: 1 }) + term(450, 118, 'yz : β', { s: 30 }) +
      frag(1, line(60, 210, 860, 210, 'i', { sw: 2 }) + t(875, 216, '(abst)', { s: 16, c: 'b', w: 800 })) +
      frag(2, shelf(60, 250, 300, ['y : α → β', ['z : α', { gone: 1 }]], { s: 18 }) + t(400, 318, '⊢', { s: 30, c: 'd', m: 1 }) +
        term(450, 318, 'λz : α. yz : α → β', { s: 30, wires: false }) +
        `<path d="M200 145 C380 150 420 230 ${at(450, 'λz : α. yz : α → β', 3, 30, 'start')} 290" fill="none" stroke="#6aa9ff" stroke-width="2.2" stroke-dasharray="6 5"/>` +
        t(700, 380, 'the context shrinks by one;', { a: 'middle', s: 15, c: 'd' }) + t(700, 402, 'the type grows an arrow', { a: 'middle', s: 15, c: 'd' })) +
      frag(3, t(500, 480, 'above the line, z is free: the context must type it', { a: 'middle', s: 16 }) +
        t(500, 510, 'below the line, z is bound: its λ carries the type', { a: 'middle', s: 16, c: 'b' })) });

  add({ s: 4, d: 40, ti: 'The first derivation', b: 'S4.3',
    tech: 'A derivation tree (dtree helper) grown from the leaves down: (i) and (ii) by (var), (iii) by (appl), (iv) and (v) by (abst). Each new bar draws left to right, then its conclusion types in. Rule names keep the rule colours. On the left, two arrows sweep the tree in opposite directions for the two readings.',
    mo: ['Empty frame; the goal is a type for λy : α → β. λz : α. yz.', '(i) y : α → β, z : α ⊢ y : α → β, by (var).', '(ii) … ⊢ z : α, by (var).', '(iii) … ⊢ yz : β, by (appl) on (i) and (ii).', '(iv) y : α → β ⊢ λz : α. yz : α → β, by (abst): the context loses z.', '(v) ⊢ λy : α → β. λz : α. yz : (α → β) → α → β, by (abst): the context is empty.', 'Stamp: legal. A term is legal if some context and type make a derivable judgement.', 'Two readings of the same tree: top-down ("I have these, so I get that") and bottom-up ("to get that, find these").'],
    vo: 'Let\'s derive a type. Two variables, typed straight from the context. The application rule joins them: y z has type beta. Then abstraction twice: first z moves into its lambda, then y. The context is empty, and the term has type alpha-to-beta, to alpha, to beta. A term with a derivation like this is called legal. And every rule can be read two ways: downward, from what you have to what follows; or upward, from what you want to what you need.',
    why: 'The first complete derivation, with every rule used. It is the derivation hero, which returns in S5 (list and flags), S6 (as a search) and as a proof of A ⇒ B ⇒ … in logic.',
    svg: () => t(500, 40, 'goal: a type for', { a: 'middle', s: 14, c: 'd' }) + term(500, 70, HERO, { s: 22, a: 'middle', wires: false }) +
      dtree(570, 470, heroTree({ 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 }), { s: 14, rh: 72, gap: 100 }) +
      frag(6, stamp(870, 140, 'LEGAL', 'g', { s: 22 })) +
      frag(7, arr(60, 210, 60, 470, 'g') + t(80, 230, 'top-down:', { s: 14, c: 'g', w: 700 }) + t(80, 250, 'these, so that', { s: 13, c: 'd' }) +
        arr(130, 470, 130, 330, 'a') + t(150, 430, 'bottom-up:', { s: 14, c: 'a', w: 700 }) + t(150, 450, 'to get that,', { s: 13, c: 'd' }) + t(150, 468, 'find these', { s: 13, c: 'd' })) });

  add({ s: 4, d: 35, ti: 'The Three Readings', b: 'S4.4',
    tech: 'Three columns, each with a "using" row (elimination) on top and a "building" row (introduction) below. Maths in paper grey, logic in gold, λ→ in type colours. Then the two rows light (amber, then blue) across all three columns, and a gold link joins the logic flag "assume A" to the x : σ added by (abst).',
    mo: ['Maths: if f ∈ A → B and c ∈ A, then f(c) ∈ B; and if f(x) ∈ B for any x ∈ A, then f ∈ A → B.', 'Logic: ⇒-elimination (modus ponens): from A ⇒ B and A, conclude B. ⇒-introduction: assume A (a flag), derive B, conclude A ⇒ B.', 'λ→: the (appl) and (abst) rules.', 'The rows light across the columns: using a function, using an implication, applying a term; building a function, proving an implication, abstracting.', 'The flag "assume A" lines up with the x : σ that (abst) adds to the context.'],
    vo: 'Line the rules up against mathematics and logic. Applying a function, using an implication, and the application rule are the same move: from "A to B" and an A, get a B. And building a function, proving an implication by assuming A and deriving B, and the abstraction rule are the same move too. The assumption in logic is exactly the declaration in the context.',
    why: 'The first glimpse of propositions-as-types, given visually before it is named in S6.',
    svg: () => [['maths', 'p', 175], ['logic', 'l', 500], ['λ→', 't', 825]].map(([h, c, cx]) => t(cx, 40, h, { a: 'middle', s: 20, c, w: 800 })).join('') +
      t(20, 78, 'using', { s: 13, c: 'a', w: 700 }) + t(20, 268, 'building', { s: 13, c: 'b', w: 700 }) +
      rule(175, 170, '', ['f ∈ A → B', 'c ∈ A'], 'f(c) ∈ B', 'p', { s: 15 }) +
      rule(175, 370, '', ['f(x) ∈ B  (any x ∈ A)'], 'f ∈ A → B', 'p', { s: 15 }) +
      frag(1, lrule(500, 170, ['A ⇒ B', 'A'], 'B') + t(500, 205, 'modus ponens', { a: 'middle', s: 13, c: 'd' }) +
        `<rect x="430" y="282" width="110" height="28" rx="3" fill="#2a2618" stroke="#e8c35a" stroke-width="1.6"/>` + t(485, 302, 'assume A', { a: 'middle', s: 15, c: 'l', w: 600 }) +
        line(430, 310, 430, 345, 'l', { sw: 2 }) + t(450, 340, '⋮   B', { s: 17, c: 'l', m: 1 }) + line(420, 352, 580, 352, 'l', { sw: 1.6 }) + t(500, 376, 'A ⇒ B', { a: 'middle', s: 17, c: 'l', m: 1, w: 600 })) +
      frag(2, rule(825, 170, '', ['Γ ⊢ M : σ → τ', 'Γ ⊢ N : σ'], 'Γ ⊢ MN : τ', 'a', { s: 13 }) +
        rule(825, 370, '', ['Γ, x : σ ⊢ M : τ'], 'Γ ⊢ λx : σ. M : σ → τ', 'b', { s: 14 })) +
      frag(3, `<rect x="10" y="88" width="980" height="132" rx="12" fill="#ffbf5e" fill-opacity=".06" stroke="#ffbf5e" stroke-width="1.5"/>` +
        `<rect x="10" y="278" width="980" height="120" rx="12" fill="#6aa9ff" fill-opacity=".06" stroke="#6aa9ff" stroke-width="1.5"/>`) +
      frag(4, `<path d="M540 296 C640 250 700 300 ${at(825, 'Γ, x : σ ⊢ M : τ', 3, 14)} 330" fill="none" stroke="#e8c35a" stroke-width="2" stroke-dasharray="5 4"/>` +
        t(500, 470, 'an assumption in logic is a declaration in the context', { a: 'middle', s: 17, c: 'l', w: 700 }) +
        t(500, 505, 'using: apply · modus ponens · (appl)', { a: 'middle', s: 13, c: 'd' }) + t(500, 527, 'building: abstract · assume, then conclude · (abst)', { a: 'middle', s: 13, c: 'd' })) });

  /* ============ S5 · Writing derivations down ============ */
  add({ s: 5, d: 30, ti: 'Tree to list', b: 'S5.1',
    tech: 'The small tree at the top "straightens": each judgement flies to its numbered line below, keeping its colour. Margin notes in the rule colours. The swap is a curved double arrow; the dependency graph is five small circles at the bottom.',
    mo: ['The S4 tree, small, at the top.', 'It straightens into five numbered lines, each with a margin note: (var), (appl) on (i) and (ii), (abst) on (iii)…', '(i) and (ii) swap places without harm.', 'A small graph shows the only constraint: each line comes after the lines it uses. A strict partial order.'],
    vo: 'A tree shows the structure, but it spreads out fast. So write the same derivation as a list: one judgement per line, with a note saying which rule made it, and from which lines. The order is almost free. Lines one and two can swap. The only rule is that a line comes after the lines it uses.',
    why: 'Bridges from the tree to the linear formats; the list is the stepping stone to flag notation.',
    svg: () => dtree(500, 178, heroTree(), { s: 10.5, rh: 40, gap: 120 }) + frag(1, arr(500, 196, 500, 222, 'd') +
      HERO_LIST.map(([n, j, why], i) => t(150, 255 + i * 42, n, { s: 14, c: 'd', a: 'end', m: 1 }) + term(165, 255 + i * 42, j, { s: 16, wires: false }) +
        t(960, 255 + i * 42, why, { s: 14, c: why.startsWith('(var)') ? 'd' : why.startsWith('(appl)') ? 'a' : 'b', a: 'end', w: 600 })).join('')) +
      frag(2, `<path d="M118 250 C96 258 96 290 118 297" fill="none" stroke="#ffbf5e" stroke-width="2"/><polygon points="118,250 108,247 111,256" fill="#ffbf5e"/><polygon points="118,297 108,300 111,291" fill="#ffbf5e"/>` +
        t(560, 278, '(i) and (ii) may swap places', { s: 14, c: 'a' })) +
      frag(3, [['i', 300, 478], ['ii', 300, 530], ['iii', 410, 504], ['iv', 510, 504], ['v', 610, 504]].map(([l, x, y]) =>
        `<circle cx="${x}" cy="${y}" r="17" fill="#16181d" stroke="#8b919c" stroke-width="1.8"/>` + t(x, y + 5, l, { a: 'middle', s: 13, m: 1, c: 'i' })).join('') +
        arr(318, 483, 392, 500, 'd') + arr(318, 526, 392, 509, 'd') + arr(428, 504, 492, 504, 'd') + arr(528, 504, 592, 504, 'd') +
        t(650, 498, 'a strict partial order:', { s: 15, c: 'i', w: 700 }) + t(650, 520, 'each line comes after the lines it uses', { s: 14, c: 'd' })) });

  add({ s: 5, d: 40, ti: 'Flags', b: 'S5.2',
    tech: 'The repeated context on every line greys out (mark). It lifts off and becomes two flags whose poles run down beside the lines they govern: a pole ends where (abst) discharges its declaration. Then the (var) lines fade and the list renumbers: the shortened form. Flags are slate boxes; poles are slate lines.',
    mo: ['The list again, with the repeated contexts on the left of every line greyed out as clutter.', 'They lift off and become two flags, y : α → β and z : α, with poles running down beside the lines they govern.', 'Shortened flags: the (var) lines happen silently. Three lines remain.', 'Caption: from here on, flags. They read top to bottom, like a proof in a textbook.'],
    vo: 'Look at the left of every line: the same context, over and over. Flag notation writes each declaration once, as a flag, and its pole runs down beside every line that may use it. When an abstraction discharges a declaration, its pole ends. And since the variable rule is trivial, we can let it happen silently. Three lines. From here on, flags: they read top to bottom, like a proof in a textbook.',
    why: 'Flag notation is how every remaining derivation is drawn, and it mirrors the assumption flags of natural deduction.',
    svg: () => {
      const ctxMark = j => { const m = {}, k = idx(j, '⊢'); for (let i = 0; i < k; i++) m[i] = 'd'; return m; };
      return fragOut(2, HERO_LIST.map(([n, j], i) => t(150, 60 + i * 38, n, { s: 13, c: 'd', a: 'end', m: 1 }) + term(165, 60 + i * 38, j, { s: 14.5, wires: false, mark: ctxMark(j) })).join('') +
          t(960, 60, 'the same context, line after line', { s: 14, c: 'd', a: 'end' })) +
        frag(1, t(960, 282, 'flag notation', { s: 15, c: 's', a: 'end', w: 700 }) + flags(90, 300, [{ flag: 'y : α → β', n: '(a)' }, { flag: 'z : α', n: '(b)' },
          { line: 'y : α → β', n: '(1)', why: '(var) on (a)' }, { line: 'z : α', n: '(2)', why: '(var) on (b)' }, { line: 'yz : β', n: '(3)', why: '(appl) on (1), (2)', whyc: 'a' }, { close: 1 },
          { line: 'λz : α. yz : α → β', n: '(4)', why: '(abst) on (3)', whyc: 'b' }, { close: 1 }, { line: HERO + ' : ' + HERO_T, n: '(5)', why: '(abst) on (4)', whyc: 'b' }], { s: 15, lh: 31 })) +
        frag(2, t(960, 62, 'shortened: (var) happens silently', { s: 15, c: 's', a: 'end', w: 700 }) + flags(90, 80, [{ flag: 'y : α → β', n: '(a)' }, { flag: 'z : α', n: '(b)' },
          { line: 'yz : β', n: '(1)', why: '(appl) on (a), (b)', whyc: 'a' }, { close: 1 }, { line: 'λz : α. yz : α → β', n: '(2)', why: '(abst) on (1)', whyc: 'b' }, { close: 1 },
          { line: HERO + ' : ' + HERO_T, n: '(3)', why: '(abst) on (2)', whyc: 'b' }], { s: 15, lh: 34 })) +
        frag(3, t(500, 540, 'from here on, flags: they read top to bottom, like a proof in a textbook', { a: 'middle', s: 15, c: 'i', w: 600 }));
    } });

  /* ============ S6 · Three questions, and terms as proofs ============ */
  add({ s: 6, d: 30, ti: 'Three questions', b: 'S6.1',
    tech: 'Introduce the judgement template (jtpl helper): three slots, context / term / type, with the unknown slots glowing amber as "?". One row per question, appearing in turn. Type checking has every slot filled and a small amber "?" hovering over the turnstile.',
    mo: ['1 · Well-typedness: ? ⊢ M : ?. Is this term legal at all? (Variant, type assignment: Γ ⊢ M : ?.)', '2 · Type checking: Γ ⊢ M : σ. Is this judgement right?', '3 · Term finding: Γ ⊢ ? : σ. Does anything live in this type?', 'Stamp: all three are decidable in λ→. Faint caption: in richer type systems, term finding often isn\'t.'],
    vo: 'Every typing problem asks about one of the slots. Given a term, does it have a type at all? Given a whole judgement, is it right? And given a type, is there any term of that type? In simple types, all three can be settled by an algorithm. In richer systems, that third question often can\'t.',
    why: 'Organises the next four frames: each one solves one of these questions, using the same goal-directed method.',
    svg: () => [[['?', 'M', '?'], '1 · well-typedness', 'is this term legal at all?'], [['Γ', 'M', 'σ'], '2 · type checking', 'is this judgement right?'], [['Γ', '?', 'σ'], '3 · term finding', 'does anything live in this type?']]
      .map(([q, l, sub], i) => { const el = jtpl(620, 40 + i * 128, q, { w: 170, labels: i === 0 }) + t(30, 66 + i * 128, l, { s: 18, c: 'l', w: 800 }) + t(30, 90 + i * 128, sub, { s: 14, c: 'd' }) +
        (i === 1 ? t(620 - 301 + 170 + 23, 160, '?', { a: 'middle', s: 22, c: 'a', w: 800 }) : '') +
        (i === 0 ? t(30, 140, 'variant, type assignment:', { s: 13, c: 'd' }) + term(195, 140, 'Γ ⊢ M : ?', { s: 15, wires: false }) : '');
      return i ? frag(i, el) : el; }).join('') +
      frag(3, stamp(500, 455, 'ALL DECIDABLE IN λ→', 'g', { s: 20 }) + t(500, 525, 'in richer type systems, term finding often isn\'t', { a: 'middle', s: 14, c: 'd', it: 1 })) });

  add({ s: 6, d: 40, ti: 'Finding a type, goal by goal', b: 'S6.2',
    tech: 'Flags, built bottom-up as a search. Each line first appears as "term : ?" in amber; the "?"s turn lilac in the last step as types flow back down. The right-hand notes name the shape that picked each rule, in that rule\'s colour. Two arrows on the left: goals go up (amber), types come down (lilac).',
    mo: ['Start from the bottom line, (n): λy : α → β. λz : α. yz : ?, in the empty context (no free variables).', 'It\'s a λ, so only (abst) can end here. A flag y : α → β goes up; new goal (m): λz : α. yz : ?.', 'A λ again: flag z : α; new goal (l): yz : ?.', 'An application, so (appl) splits it into two goals: y : ?₁ and z : ?₂.', 'Both are variables: (var) answers them from the flags.', 'Types flow back down, line by line; every "?" turns lilac. ✓'],
    vo: 'Now the first question, done the way you\'d actually do it: start from what you want, and work upward. The term is a lambda, so only the abstraction rule can produce it: raise a flag, and ask for the type of the body. Another lambda, another flag. Now an application, so the application rule splits the goal in two. Both are variables, answered straight from the flags. Then the types flow back down, and we have a derivation.',
    why: 'Shows that derivations can be found mechanically: the term\'s outer shape always picks the rule. This is the Generation Lemma in action, before it is stated.',
    svg: () => flags(110, 92, [{ flag: 'y : α → β', n: '(a)', f: 1 }, { flag: 'z : α', n: '(b)', f: 2 },
      { line: 'y : α → β', n: '(k₁)', why: 'a variable: (var)', f: 4 }, { line: 'z : α', n: '(k₂)', why: 'a variable: (var)', f: 4 },
      { line: 'yz : β', n: '(l)', why: 'an application: (appl)', whyc: 'a', f: 3 }, { close: 1 },
      { line: 'λz : α. yz : α → β', n: '(m)', why: 'a λ: (abst)', whyc: 'b', f: 2 }, { close: 1 },
      { line: HERO + ' : ' + HERO_T, n: '(n)', why: 'a λ: (abst)', whyc: 'b' }], { s: 16, lh: 52, whyX: 975 }) +
      arr(34, 410, 34, 100, 'a') + arr(52, 100, 52, 410, 't') + t(28, 448, 'goals go up', { s: 13, c: 'a', w: 700 }) + t(28, 468, 'types come down', { s: 13, c: 't', w: 700 }) +
      frag(5, check(530, 405, 'g', 26) + t(500, 525, 'the term\'s shape picks the rule; types flow back down', { a: 'middle', s: 16, c: 'i', w: 600 })) });

  add({ s: 6, d: 20, ti: 'The broken twin', b: 'S6.2 (failure)',
    tech: 'Same search on the term with z : β. At the (appl) line, play the Plug jam: the β triangle won\'t seat in the α socket, shakes, and a red spark flies. Then the NO TYPE stamp.',
    mo: ['One letter changed: λy : α → β. λz : β. yz.', 'The search runs as before, up to the application yz.', 'The plug jams: y wants an α; z is a β.', 'Verdict: no type.'],
    vo: 'Change one letter, so z has type beta. Run the same search. At the application, y wants an alpha, but z is a beta. The plug won\'t fit. This term has no type.',
    why: 'A failure case makes the side condition of (appl) concrete, and shows that well-typedness can come out "no".',
    svg: () => term(500, 70, 'λy : α → β. λz : β. yz', { s: 30, a: 'middle', mark: { 17: 'r' } }) + t(500, 108, 'one letter changed: z : β', { a: 'middle', s: 14, c: 'd' }) +
      frag(1, flags(330, 175, [{ flag: 'y : α → β', n: '(a)' }, { flag: 'z : β', n: '(b)' }, { line: 'yz : ?', n: '(l)', why: '(appl)?', whyc: 'a' }], { s: 18, lh: 46 })) +
      frag(2, plug(560, 360, { fn: 'α → β', inT: 'α', argT: 'β', fit: false, s: 28 }) + t(560, 425, 'y wants an α; z is a β', { s: 15, c: 'd' })) +
      frag(3, stamp(500, 500, 'NO TYPE', 'r', { s: 22 })) });

  add({ s: 6, d: 35, ti: 'Type checking', b: 'S6.3',
    tech: 'Goal judgement across the top. Flags (a)-(d); the bottom line appears first with an amber "(?)" note: the type match (appl) still owes. (m₂) resolves from the flags in one step; (m₁) by two (abst) steps; finally the "(?)" is discharged with a green tick.',
    mo: ['Goal: x : α → α, y : (α → α) → β ⊢ (λz : β. λu : γ. z)(yx) : γ → β.', 'An application, so (appl) splits it: (m₁) the function, (m₂) the argument. An amber (?) marks the match still owed.', '(m₂) yx : β, straight from the flags.', '(m₁) λz : β. λu : γ. z : β → γ → β, by two (abst) steps under flags z : β and u : γ.', 'Discharge the (?): β fits the socket β. ✓'],
    vo: 'Second question: check a whole judgement. The term is an application, so split it in two, and make a note: the types still have to match. The argument, y x, is typed straight from the context: beta. The function takes a beta and a gamma and returns the beta. So the input it wants is beta, and the argument is a beta. It fits. The judgement holds.',
    why: 'Type checking uses the same search; the only new thing is the deferred check, which the Plug picture makes easy to follow.',
    svg: () => t(110, 50, 'goal:', { s: 14, c: 'a', w: 700, a: 'end' }) + term(122, 50, CHK_CTX + ' ⊢ ' + CHK + ' : γ → β', { s: 15, wires: false }) +
      flags(110, 112, [{ flag: 'x : α → α', n: '(a)' }, { flag: 'y : (α → α) → β', n: '(b)' }, { flag: 'z : β', n: '(c)', f: 3 }, { flag: 'u : γ', n: '(d)', f: 3 },
        { line: 'z : β', n: '(1)', why: '(var) on (c)', f: 3 }, { close: 1 }, { line: 'λu : γ. z : γ → β', n: '(2)', why: '(abst) on (1)', whyc: 'b', f: 3 }, { close: 1 },
        { line: 'λz : β. λu : γ. z : β → γ → β', n: '(m₁)', why: '(abst) on (2)', whyc: 'b', f: 3 }, { line: 'yx : β', n: '(m₂)', why: '(appl) on (b), (a)', whyc: 'a', f: 2 },
        { line: CHK + ' : γ → β', n: '(n)', why: '(appl) on (m₁), (m₂)   (?)', whyc: 'a', f: 1 }], { s: 15, lh: 41, whyX: 975 }) +
      frag(4, t(975, 500, 'the (?): the function wants a β, and yx is a β', { s: 15, c: 'g', a: 'end', w: 700 }) + check(540, 444, 'g', 24)) });

  add({ s: 6, d: 40, ti: 'Term finding', b: 'S6.4',
    tech: 'Goal at the top with an amber "?" in the term slot. Flags open upward as the type is taken apart; then the terms build downward and the "?" fills in green. The two construction schemes at the bottom are tiny diagrams: in checking, terms go up and types come down; in finding, types go up and terms come down.',
    mo: ['Goal: ⊢ ? : A → B → A, in the empty context.', 'An arrow type, so try (abst): flag x : A; new goal ? : B → A.', 'An arrow again: flag y : B; new goal ? : A.', 'x is right there in a flag: the answer is x.', 'Terms build downward: λy : B. x, then λx : A. λy : B. x.', 'Two construction schemes side by side: checking goes from the term up, types come down; finding goes from the type up, terms come down.'],
    vo: 'Third question: here\'s a type. Is there a term of it? It\'s an arrow type, so try the abstraction rule: assume an x of type A, and look for something of type B to A. Another arrow: assume a y of type B, and now we need an A. But x is right there. Then build back down: lambda y, x. Then lambda x, lambda y, x. Checking starts from a term and works out types; finding starts from a type and works out terms.',
    why: 'Term finding is the problem that becomes proof search; this exact example is re-read as logic in the next frame.',
    svg: () => term(500, 52, '⊢ ? : A → B → A', { s: 28, a: 'middle', wires: false, mark: { 2: 'a' } }) + t(500, 84, 'find a term of this type, in the empty context', { a: 'middle', s: 14, c: 'd' }) +
      flags(250, 140, [{ flag: 'x : A', n: '(a)', f: 1 }, { flag: 'y : B', n: '(b)', f: 2 }, { line: 'x : A', n: '(1)', why: 'x is right there: (var) on (a)', f: 3 }, { close: 1 },
        { line: 'λy : B. x : B → A', n: '(2)', why: '(abst) on (1)', whyc: 'b', f: 4 }, { close: 1 }, { line: 'λx : A. λy : B. x : A → B → A', n: '(3)', why: '(abst) on (2)', whyc: 'b', f: 4, c: 'g' }], { s: 17, lh: 44 }) +
      frag(5, box(60, 360, 400, 170, 'k', { fo: 0.04 }) + t(260, 386, 'checking: start from a term', { a: 'middle', s: 15, c: 'a', w: 700 }) +
        t(180, 510, 'term', { a: 'middle', s: 15, m: 1 }) + arr(180, 492, 180, 420, 'a') + t(180, 412, 'simpler terms', { a: 'middle', s: 14, c: 'd' }) +
        arr(330, 420, 330, 492, 't') + t(330, 412, 'types', { a: 'middle', s: 14, c: 't' }) + t(330, 510, 'its type', { a: 'middle', s: 15, c: 't', m: 1 }) +
        box(540, 360, 400, 170, 'k', { fo: 0.04 }) + t(740, 386, 'finding: start from a type', { a: 'middle', s: 15, c: 't', w: 700 }) +
        t(660, 510, 'type', { a: 'middle', s: 15, c: 't', m: 1 }) + arr(660, 492, 660, 420, 't') + t(660, 412, 'simpler types', { a: 'middle', s: 14, c: 'd' }) +
        arr(810, 420, 810, 492, 'g') + t(810, 412, 'terms', { a: 'middle', s: 14, c: 'g' }) + t(810, 510, 'a term of it', { a: 'middle', s: 15, c: 'g', m: 1 })) });

  add({ s: 6, d: 35, ti: 'Propositions as types', b: 'S6.5',
    tech: 'The flag derivation from the previous frame stays put; gold captions slide in beside each line, re-reading it as a proof. Then the PAT banner, then the lone term with a brace: "this is the whole proof".',
    mo: ['The derivation of λx : A. λy : B. x, unchanged.', 'Gold captions beside each line: (a) assume x proves A; (b) assume y proves B; (1) x still proves A; (2) λy : B. x turns proofs of B into proofs of A; (3) so λx : A. λy : B. x proves A → B → A.', 'The name: PAT, propositions as types and proofs as terms.', 'The term alone is the whole proof: the derivation can be rebuilt from it, and its type is the proposition it proves.', 'Caption: find a term of a type, and you\'ve proved a theorem.'],
    vo: 'Now read that again, as logic. Assume x is a proof of A. Assume y is a proof of B. Then x is still a proof of A. So the function taking y to x turns any proof of B into a proof of A: it proves B implies A. And the whole term proves A implies B implies A. Propositions are types, and proofs are terms. Find a term of a type, and you\'ve proved a theorem. The term is the proof.',
    why: 'The payoff of the S4 Three Readings: the conceptual heart of type theory, shown on an example the viewer has just built.',
    svg: () => flags(100, 80, [{ flag: 'x : A', n: '(a)' }, { flag: 'y : B', n: '(b)' }, { line: 'x : A', n: '(1)' }, { close: 1 },
        { line: 'λy : B. x : B → A', n: '(2)' }, { close: 1 }, { line: 'λx : A. λy : B. x : A → B → A', n: '(3)' }], { s: 16, lh: 48 }) +
      frag(1, [['assume x proves A', 80], ['assume y proves B', 128], ['x still proves A', 176], ['λy : B. x turns proofs of B into proofs of A', 224], ['so λx : A. λy : B. x proves A → B → A', 272]]
        .map(([s, y]) => t(530, y, s, { s: 15, c: 'l', w: 600 })).join('')) +
      frag(2, t(500, 345, 'PAT: propositions as types · proofs as terms', { a: 'middle', s: 22, c: 'l', w: 800 })) +
      frag(3, term(500, 420, 'λx : A. λy : B. x', { s: 32, a: 'middle', wires: false }) +
        t(500, 455, 'the term is the whole proof: the derivation can be rebuilt from it,', { a: 'middle', s: 14, c: 'd' }) +
        t(500, 475, 'and its type is the proposition it proves', { a: 'middle', s: 14, c: 'd' })) +
      frag(4, t(500, 528, '"find a term of a type, and you\'ve proved a theorem"', { a: 'middle', s: 17, c: 'l', it: 1 })) });

  add({ s: 6, d: 20, ti: 'Pause and try', b: 'S6.5 (pause)',
    tech: 'The type badge, large. A 3-2-1 ring timer, then the answer types itself with its binding wires. One gold line re-reads it as logic.',
    mo: ['Find a term of this type, in the empty context: (α → α → γ) → α → β → γ.', 'A three-second pause; the ring timer counts down.', 'Reveal: λx : α → α → γ. λy : α. λz : β. xyy. x needs two α\'s, so feed it y twice; z is never used.'],
    vo: 'Your turn. Find a term of this type. … Here\'s one: take x, y, and z, and return x applied to y, twice. Z is never used. And as logic: if two A\'s give you C, then from an A and a B, you get C.',
    why: 'One active-recall beat in the middle of the video, on the skill just taught.',
    svg: () => t(500, 66, 'pause and try', { a: 'middle', s: 18, c: 'l', w: 800 }) + t(500, 98, 'find a term of this type, in the empty context', { a: 'middle', s: 15, c: 'd' }) +
      badge(500, 170, '(α → α → γ) → α → β → γ', { s: 30 }) +
      frag(1, `<circle cx="500" cy="285" r="38" fill="none" stroke="#343a46" stroke-width="7"/><path d="M500 247 A38 38 0 1 1 467 304" fill="none" stroke="#e8c35a" stroke-width="7" stroke-linecap="round"/>` +
        t(500, 297, '3', { a: 'middle', s: 32, c: 'l', w: 800 })) +
      frag(2, term(500, 410, 'λx : α → α → γ. λy : α. λz : β. xyy', { s: 26, a: 'middle' }) + check(800, 410, 'g', 26) +
        t(500, 455, 'x needs two α\'s, so feed it y twice; z is never used', { a: 'middle', s: 15, c: 'd' }) +
        t(500, 495, 'as logic: if two A\'s give C, then from an A and a B, you get C', { a: 'middle', s: 15, c: 'l' })) });

  /* ============ S7 · What λ→ guarantees about typing ============ */
  add({ s: 7, d: 25, ti: 'Every free variable is declared', b: 'S7.1',
    tech: 'The lemma card on top. The judgement first appears plain, then its binding wires draw: every free occurrence on the right is wired to its declaration on the left. A brace marks dom(Γ).',
    mo: ['Free Variables Lemma: if Γ ⊢ L : σ, then FV(L) ⊆ dom(Γ).', 'On the type-checking judgement, every free occurrence in the term wires back to a declaration in the context.', 'dom(Γ) = (x, y): the declared variables.', 'So no variable\'s type is ever in doubt: free ones get theirs from the context, bound ones at their λ.'],
    vo: 'First guarantee: in any derivable judgement, every free variable of the term is declared in the context. Every dangling wire lands somewhere. Free variables get their types from the context, bound ones from their lambda, so no variable\'s type is ever in doubt.',
    why: 'A simple lemma that also sets up the proof technique (structural induction) in the next frame.',
    svg: () => {
      const J = CHK_CTX + ' ⊢ ' + CHK + ' : γ → β', s = 20, xs = i => at(500, J, i, s), k = idx(J, '⊢');
      return box(140, 28, 720, 84, '#ee8fd8', { fo: 0.06 }) + t(500, 56, 'Free Variables Lemma', { a: 'middle', s: 15, c: '#ee8fd8', w: 800 }) +
        t(372, 92, 'if', { s: 18, c: 'd' }) + term(392, 92, 'Γ ⊢ L : σ', { s: 20, wires: false }) + t(505, 92, ', then', { s: 18, c: 'd' }) + term(565, 92, 'FV(L) ⊆ dom(Γ)', { s: 20, wires: false, ink: 'i' }) +
        term(500, 250, J, { s, a: 'middle', wires: false }) + frag(1, term(500, 250, J, { s, a: 'middle' }) + t(500, 395, 'every dangling wire lands on a declaration', { a: 'middle', s: 16, c: 'i', w: 600 })) +
        frag(2, brace(xs(0) - 6, xs(k - 2) + 6, 264, 'dom(Γ) = (x, y)', 's', { s: 15, m: 1 })) +
        frag(3, t(500, 460, 'free variables get their types from the context; bound ones, at their λ', { a: 'middle', s: 16 }) +
          t(500, 492, 'so no variable\'s type is ever in doubt', { a: 'middle', s: 16, c: 'g', w: 700 }));
    } });

  add({ s: 7, d: 35, ti: 'Proof by structural induction', b: 'S7.1 (proof)',
    tech: 'Left: the S4 derivation tree, small. A green "baton" (a small glowing dot) passes down it from the leaves to the root, one rule at a time. Right: three case cards, one per rule, each lighting as the baton passes a node made by that rule.',
    mo: ['The method: assume the property for the premisses; show it for the conclusion.', 'Case (var): x : σ is in Γ, so x is in dom(Γ).', 'Case (appl): FV(MN) = FV(M) ∪ FV(N), and both are already inside dom(Γ).', 'Case (abst): FV(M) ⊆ dom(Γ) ∪ {x}, and λx removes x.', 'The baton runs down the tree: the property rides down the derivation, rule by rule.'],
    vo: 'How do you prove something about every derivation? By structural induction: assume it holds for the premisses of the last rule, and show it holds for the conclusion. Three rules, three cases. For a variable, it\'s in the context by definition. For an application, the free variables of M N are those of M and those of N. For an abstraction, the lambda removes exactly the variable it took off the shelf. It looks like reasoning backwards, but really the property just rides down the derivation, rule by rule.',
    why: 'The one proof technique every lemma in this section uses, shown once, carefully, on the simplest lemma.',
    svg: () => t(500, 42, 'structural induction', { a: 'middle', s: 18, c: '#ee8fd8', w: 800 }) + t(500, 70, 'assume the property for the premisses; show it for the conclusion', { a: 'middle', s: 15 }) +
      dtree(285, 400, heroTree(), { s: 9, rh: 60, gap: 105 }) +
      frag(1, card(545, 100, 435, 96, 'case (var)', [], 'd', { tc: 'i' }) + t(561, 160, 'x : σ is in Γ, so x ∈ dom(Γ)', { s: 15, m: 1 })) +
      frag(2, card(545, 210, 435, 96, 'case (appl)', [], 'a') + t(561, 262, 'FV(MN) = FV(M) ∪ FV(N)', { s: 15, m: 1 }) + t(561, 286, 'both already inside dom(Γ)', { s: 14, c: 'd' })) +
      frag(3, card(545, 320, 435, 96, 'case (abst)', [], 'b') + t(561, 372, 'FV(M) ⊆ dom(Γ) ∪ {x}', { s: 15, m: 1 }) + t(561, 396, 'and λx removes x', { s: 14, c: 'd' })) +
      frag(4, arr(40, 190, 40, 410, 'g') + `<circle cx="40" cy="300" r="7" fill="#5fd99a"/>` +
        t(500, 480, 'the property rides down the derivation, rule by rule', { a: 'middle', s: 17, c: 'g', w: 700 }) +
        t(500, 510, 'it looks backwards; really it is a forward process', { a: 'middle', s: 14, c: 'd' })) });

  add({ s: 7, d: 25, ti: 'Junk doesn\'t matter', b: 'S7.2',
    tech: 'Three columns, each with a Context Shelf over the same judgement and a green tick that never goes away. Thinning: a junk tag (w : γ) drops on. Condensing: it is swept off (dashed outline). Permutation: two tags swap places with a little arc.',
    mo: ['Thinning: add a declaration of an unused variable, w : γ. Still ⊢ yz : β. ✓', 'Condensing: remove declarations of variables not free in the term. ✓', 'Permutation: reorder the context. ✓', 'Caption: add junk, remove junk, shuffle: the judgement still holds.', 'Caption: contexts are still kept as ordered lists, because in richer systems one declaration can depend on another.'],
    vo: 'Three more facts, all saying the same thing: junk in the context doesn\'t matter. Add a declaration of a variable you never use: still derivable. Remove one: still derivable. Shuffle the order: still derivable. We keep contexts as ordered lists anyway, because in richer type systems, one declaration can depend on another.',
    why: 'Thinning, Condensing and Permutation in one picture; they are the housekeeping the bigger proofs rely on.',
    svg: () => [['Thinning', 'add an unused declaration', ['y : α → β', 'z : α', ['w : γ', { c: 'g' }]]], ['Condensing', 'remove unused declarations', ['y : α → β', 'z : α', ['w : γ', { gone: 1 }]]],
      ['Permutation', 'reorder the context', ['z : α', 'y : α → β']]].map(([h, sub, dd], i) => {
      const cx = 175 + i * 325;
      const el = t(cx, 50, h, { a: 'middle', s: 19, c: '#ee8fd8', w: 800 }) + t(cx, 76, sub, { a: 'middle', s: 14, c: 'd' }) + shelf(cx - 115, 98, 230, dd, { s: 16 }) +
        term(cx - 10, 290, '⊢ yz : β', { s: 22, a: 'middle', wires: false }) + check(cx + 75, 290, 'g', 22);
      return i ? frag(i, el) : el;
    }).join('') +
      frag(3, t(500, 385, 'add junk, remove junk, shuffle: the judgement still holds', { a: 'middle', s: 18, c: 'i', w: 700 }) +
        t(500, 415, 'junk: declarations of variables that don\'t occur free in the term', { a: 'middle', s: 14, c: 'd' })) +
      frag(4, t(500, 490, 'contexts are still ordered lists: in richer systems, one declaration can depend on another', { a: 'middle', s: 14, c: 'd', it: 1 })) });

  add({ s: 7, d: 35, ti: 'The shape picks the rule', b: 'S7.3',
    tech: 'The three term cards (typed) drop their rule pills underneath: the Three Pieces motif closes. Then two panels: the Subterm Lemma (glow a subterm, show its own judgement), and Uniqueness of Types (one green badge for Church-style vs a scatter of dim badges from the Curry example).',
    mo: ['The three term cards, each dropping its rule: variable → (var), application → (appl), abstraction → (abst).', 'Generation Lemma: a judgement about a variable must come from (var), an application from (appl), an abstraction from (abst). Derivations are syntax-directed.', 'Subterm Lemma: every subterm of a legal term is legal. λu : γ. z glows; z : δ ⊢ λu : γ. z : γ → δ, for any δ.', 'Uniqueness of Types: in a given context, a term has at most one type. Contrast: Curry-style, where many types fit.'],
    vo: 'Look at the rules again: there\'s exactly one for each shape of term. So any derivation can be read backwards: the shape of the term tells you which rule came last. That\'s the Generation Lemma. Two consequences. Every piece of a legal term is legal on its own. And in a given context, a term has at most one type, unlike in Curry\'s style, where many types fit.',
    why: 'Closes the Three Pieces / Three Rules motif and states the two lemmas S9 needs (Generation, Uniqueness).',
    svg: () => trio(219, 22, { typed: true, rules: 1 }) +
      frag(1, t(500, 242, 'Generation Lemma: the term\'s shape decides the last rule', { a: 'middle', s: 17, w: 700 }) + t(500, 266, 'derivations are syntax-directed', { a: 'middle', s: 14, c: 'd' })) +
      frag(2, box(30, 295, 455, 235, '#ee8fd8', { fo: 0.04 }) + t(48, 322, 'Subterm Lemma', { s: 16, c: '#ee8fd8', w: 800 }) + t(48, 346, 'every subterm of a legal term is legal', { s: 14 }) +
        term(257, 398, CHK, { s: 22, a: 'middle', wires: false, hl: [[9, 18, 'g', 0.15]] }) + term(257, 455, 'z : δ ⊢ λu : γ. z : γ → δ', { s: 17, a: 'middle', wires: false }) +
        t(257, 485, 'for any type δ', { a: 'middle', s: 13, c: 'd' })) +
      frag(3, box(515, 295, 455, 235, '#ee8fd8', { fo: 0.04 }) + t(533, 322, 'Uniqueness of Types', { s: 16, c: '#ee8fd8', w: 800 }) + t(533, 346, 'in a given context, at most one type', { s: 14 }) +
        t(742, 390, 'Church-style: one context, one type', { a: 'middle', s: 15 }) + badge(742, 422, 'γ → β', { s: 17, c: 'g' }) +
        t(742, 470, 'Curry-style: many types fit', { a: 'middle', s: 15, c: 'd' }) + badge(600, 505, 'δ → α', { s: 13, c: 'd' }) + badge(690, 505, 'γ → β', { s: 13, c: 'd' }) +
        badge(845, 505, '(α → α) → α → β', { s: 13, c: 'd' })) });

  /* ============ S8 · Computing with types ============ */
  add({ s: 8, d: 35, ti: 'β with types', b: 'S8.1',
    tech: 'The typed β rule with the redex glowing amber; in the animation the annotation ": σ" fades as the argument flies in. Then the confluence diamond on the typed two-redex term; every term on it gets a β badge, popping in sequence along both paths.',
    mo: ['(λx : σ. M)N →β M[x := N]: the argument flies into the holes as usual; the type annotation is simply dropped.', 'Context v : α, z : α → β. The typed two-redex term takes both paths.', 'Every term on both paths wears the same badge: β. Both reach zv.', 'Caption: Church–Rosser still holds, because β never looks at types.'],
    vo: 'Computing works exactly as before: plug the argument into the holes, and drop the type annotation. Since reduction never looks at types, the paths still meet: Church–Rosser holds with types too. And watch the badges: every term along both paths has the same type.',
    why: 'Shows that typing changes nothing about computation itself, and previews Subject Reduction visually before it is stated.',
    svg: () => term(500, 62, '(λx : σ. M)N →β M[x := N]', { s: 28, a: 'middle', wires: false, hl: [[0, 12, 'a']] }) + t(500, 98, 'the type annotation is simply dropped', { a: 'middle', s: 14, c: 'd' }) +
      frag(1, t(40, 150, 'context:', { s: 14, c: 's', w: 700 }) + term(102, 150, 'v : α, z : α → β', { s: 16, wires: false }) +
        diamond(500, 160, 520, 250, [TWO_T, '(λy : α → β. yv)z', '(λx : α. zx)v', 'zv'], { terms: true, s: 17 })) +
      frag(2, badge(690, 155, 'β', { s: 15 }) + badge(240, 322, 'β', { s: 15 }) + badge(760, 322, 'β', { s: 15 }) + badge(548, 409, 'β', { s: 15 })) +
      frag(3, t(500, 480, 'Church–Rosser still holds: β never looks at types', { a: 'middle', s: 17, c: 'g', w: 700 }) +
        t(500, 510, 'and every term on both paths keeps the type β', { a: 'middle', s: 15, c: 't' })) });

  add({ s: 8, d: 25, ti: 'Substitution keeps types', b: 'S8.2',
    tech: 'Lemma card on top. Below, M as a large triangle with two x-holes (dashed σ sockets) and its τ badge; N, a small triangle with a σ badge, copies itself into both holes along dashed amber arcs. On the right, the result: the same triangle with N in both holes, and the same τ badge, which never flickers.',
    mo: ['Substitution Lemma: if Γ′, x : σ, Γ″ ⊢ M : τ and Γ′ ⊢ N : σ, then Γ′, Γ″ ⊢ M[x := N] : τ.', 'M : τ with two x-holes, each a σ socket. N : σ copies into both.', 'The result, M[x := N], has the same badge: τ.'],
    vo: 'Here\'s why that works. Substitute N for x, where N has the same type as x, and the result has the same type as before. To the type checker, an x of type sigma and an N of type sigma look exactly alike.',
    why: 'The lemma behind Subject Reduction, as a picture: same-shaped pieces swap without changing the whole.',
    svg: () => box(100, 22, 800, 100, 't', { fo: 0.05 }) + t(120, 48, 'Substitution Lemma', { s: 15, c: 't', w: 800 }) +
      t(120, 80, 'if', { s: 17, c: 'd' }) + term(140, 80, 'Γ′, x : σ, Γ″ ⊢ M : τ', { s: 18, wires: false }) + t(390, 80, 'and', { s: 17, c: 'd' }) + term(428, 80, 'Γ′ ⊢ N : σ', { s: 18, wires: false }) +
      t(120, 108, 'then', { s: 17, c: 'd' }) + term(165, 108, 'Γ′, Γ″ ⊢ M[x := N] : τ', { s: 18, wires: false }) +
      frag(1, sub(250, 250, 'M', 'p', { r: 80, s: 36 }) + shape(215, 375, 'σ', 13, { dash: 1, fo: 0.05 }) + shape(285, 375, 'σ', 13, { dash: 1, fo: 0.05 }) + badge(250, 470, 'τ', { s: 18 }) +
        sub(470, 200, 'N', 'p', { r: 28 }) + badge(470, 275, 'σ', { s: 15 }) +
        `<path d="M448 220 Q330 230 222 358" fill="none" stroke="#ffbf5e" stroke-width="2" stroke-dasharray="5 5"/><path d="M455 232 Q370 290 292 358" fill="none" stroke="#ffbf5e" stroke-width="2" stroke-dasharray="5 5"/>`) +
      frag(2, arr(560, 360, 640, 360, 'd') + sub(790, 250, 'M', 'p', { r: 80, s: 36 }) + sub(755, 368, 'N', 'p', { r: 15, s: 13 }) + sub(825, 368, 'N', 'p', { r: 15, s: 13 }) +
        badge(790, 470, 'τ', { s: 18 }) + t(790, 520, 'M[x := N]: same type', { a: 'middle', s: 15, c: 't', w: 700 })) });

  add({ s: 8, d: 35, ti: 'Subject Reduction', b: 'S8.3',
    tech: 'Theorem banner in green. Two quick examples (3 + 5 : nat; the S6 type-checking term). Then the proof of the key case as three boxes joined by arrows: Generation (appl), Generation (abst), then the Substitution Lemma, ending on a green tick.',
    mo: ['Subject Reduction: if Γ ⊢ L : ρ and L ↠β L′, then Γ ⊢ L′ : ρ. Computing never changes the type.', 'Everyday twin: 3 + 5 : nat becomes 8 : nat.', 'The type-checking example: (λz : β. λu : γ. z)(yx) →β λu : γ. yx, still γ → β, no new derivation needed.', 'The key case, in three beats: Generation splits the redex; Generation opens the λ, forcing the types to match; the Substitution Lemma finishes it. ✓'],
    vo: 'That gives the big one: Subject Reduction. If a term has a type, everything it reduces to has the same type. Three plus five is a number, and so is eight. The proof\'s key case is a single beta step. Generation splits the redex into a function and its argument, and opens up the lambda. The types are forced to match: the input has exactly the type the function expects. Then the Substitution Lemma finishes it.',
    why: 'The central safety property: types are a promise that computation keeps. It is one of the two theorems S9 needs.',
    svg: () => box(60, 18, 880, 80, 'g', { fo: 0.06 }) + t(80, 44, 'Subject Reduction', { s: 15, c: 'g', w: 800 }) +
      t(80, 80, 'if', { s: 17, c: 'd' }) + term(100, 80, 'Γ ⊢ L : ρ', { s: 20, wires: false }) + t(222, 80, 'and', { s: 17, c: 'd' }) + term(258, 80, 'L ↠β L′', { s: 20, wires: false }) +
      t(352, 80, ', then', { s: 17, c: 'd' }) + term(408, 80, 'Γ ⊢ L′ : ρ', { s: 20, wires: false }) + t(920, 80, 'computing never changes the type', { s: 14, c: 'd', a: 'end' }) +
      frag(1, term(80, 150, '3 + 5 : nat', { s: 20, wires: false }) + arr(222, 144, 270, 144, 'd') + term(285, 150, '8 : nat', { s: 20, wires: false })) +
      frag(2, term(80, 205, CHK + ' : γ → β', { s: 17, wires: false }) + arr(425, 199, 470, 199, 'd') + t(447, 190, 'β', { a: 'middle', s: 12, c: 'd' }) +
        term(485, 205, 'λu : γ. yx : γ → β', { s: 17, wires: false }) + t(800, 205, 'same type', { s: 14, c: 'g', w: 700 })) +
      frag(3, t(80, 262, 'the key case, one β step:', { s: 14, c: 'd' }) + term(260, 262, 'Γ ⊢ (λx : σ. M)N : ρ', { s: 16, wires: false }) +
        [['Generation, (appl)', 'a', ['Γ ⊢ λx : σ. M : τ → ρ', 'Γ ⊢ N : τ']], ['Generation, (abst)', 'b', ['Γ, x : σ ⊢ M : φ', 'τ → ρ ≡ σ → φ']], ['Substitution Lemma', 't', ['Γ ⊢ M[x := N] : ρ']]]
          .map(([h, c, ls], i) => box(60 + i * 300, 290, 270, 150, c, { fo: 0.06 }) + t(76 + i * 300, 316, h, { s: 15, c, w: 800 }) +
            ls.map((l, k) => term(76 + i * 300, 352 + k * 30, l, { s: 14, wires: false, type: i === 1 && k === 1 })).join('') +
            (i === 1 ? t(76 + i * 300, 422, 'so τ ≡ σ and ρ ≡ φ', { s: 14, c: 't' }) : '') + (i < 2 ? arr(336 + i * 300, 365, 356 + i * 300, 365, 'd') : check(76 + 2 * 300 + 40, 412, 'g', 26))).join('') +
        t(500, 500, 'the input has exactly the type the function expects, so the substitution is safe', { a: 'middle', s: 15, c: 'i' })) });

  add({ s: 8, d: 35, ti: 'Every computation ends', b: 'S8.4',
    tech: 'Theorem banner. Introduce the Gauge motif: a positive measure on the term whose needle drops with every β step; the reduction chain on the right shows a mini gauge per line. Two notes at the bottom: finite is not fast, and a programming aside.',
    mo: ['Strong Normalisation: every legal term is strongly normalising. Every reduction path ends.', 'The picture: a gauge on the term, a positive measure that drops with each β step, so it can\'t fall forever. The chain on the right reaches zv. (Proof not shown; a classic is Tait, 1967.)', 'Not the same as fast: the gauge falls, but nobody says how high it starts.', 'A programming note: Algol 60, an early high-level language, did not guarantee termination; any language powerful enough has programs that never end.'],
    vo: 'And the other big one: Strong Normalisation. Every legal term reaches a normal form, whatever order you compute in. Picture a gauge on the term that drops with every step and can never go below zero: it has to stop. Finite isn\'t the same as fast, though: nobody says how high the gauge starts. And no general-purpose programming language can promise this: any language powerful enough has programs that never end.',
    why: 'The theorem that dissolves the second trouble. The gauge is an intuition only, captioned as such.',
    svg: () => box(60, 18, 880, 76, 'g', { fo: 0.06 }) + t(80, 44, 'Strong Normalisation', { s: 15, c: 'g', w: 800 }) +
      t(80, 76, 'every legal term is strongly normalising: every reduction path ends', { s: 18 }) +
      frag(1, gauge(200, 250, 100, 0.12, { l: 'a positive measure; each step lowers it' }) + t(200, 312, 'proof not shown; a classic is Tait (1967)', { a: 'middle', s: 13, c: 'd', it: 1 }) +
        term(390, 160, TWO_T, { s: 17, wires: false }) + gauge(930, 165, 22, 0.8) +
        term(390, 225, '→β (λy : α → β. yv)z', { s: 17, wires: false }) + gauge(930, 230, 22, 0.5) +
        term(390, 290, '→β zv', { s: 17, wires: false, mark: { 3: 'g', 4: 'g' } }) + t(470, 290, 'normal form', { s: 14, c: 'g', w: 700 }) + gauge(930, 295, 22, 0.12)) +
      frag(2, card(40, 360, 440, 140, 'finite is not fast', [], 'a') + t(56, 420, 'the measure always falls, but nobody', { s: 15 }) + t(56, 444, 'says how high it starts: the wait can be', { s: 15 }) +
        t(56, 468, 'enormous', { s: 15 })) +
      frag(3, card(520, 360, 440, 140, 'a programming note', [], 'd', { tc: 'i' }) + t(536, 420, 'Algol 60, an early high-level language,', { s: 15 }) +
        t(536, 444, 'did not guarantee termination. Any language', { s: 15 }) + t(536, 468, 'powerful enough has programs that never end.', { s: 15 })) });

  /* ============ S9 · The troubles, gone ============ */
  add({ s: 9, d: 30, ti: 'No self-application', b: 'S9.1',
    tech: 'The Trouble Card returns, docked top right. A four-line proof builds on the left; the impossible equation reprises the cold-open Droste box, small and red. Then a green line strikes "self-application is allowed" on the card, with a tick.',
    mo: ['The Trouble Card returns. Suppose Γ ⊢ MM : τ.', 'Generation (appl): M : σ → τ (as the function) and M : σ (as the argument).', 'Uniqueness of Types: σ → τ ≡ σ.', 'Impossible: the box inside a box, once more.', 'The first line of the Trouble Card is struck through.'],
    vo: 'Now the troubles, one at a time. Suppose some term M could be applied to itself. Generation says the first M has a function type, sigma to tau, and the second has its input type, sigma. Uniqueness of types says those are the same type. Impossible. No term can be applied to itself.',
    why: 'The cold open\'s picture, now as a proof using two named lemmas: the payoff of S7.',
    svg: () => trouble(630, 30, { sf: { 0: 4 } }) +
      t(40, 80, 'suppose', { s: 17, c: 'd' }) + term(120, 80, 'Γ ⊢ MM : τ', { s: 22, wires: false }) +
      frag(1, t(40, 140, 'Generation, (appl):', { s: 15, c: 'a', w: 700 }) + term(40, 178, 'Γ ⊢ M : σ → τ', { s: 20, wires: false }) + t(250, 178, 'as the function', { s: 14, c: 'd' }) +
        term(40, 214, 'Γ ⊢ M : σ', { s: 20, wires: false }) + t(250, 214, 'as the argument', { s: 14, c: 'd' })) +
      frag(2, t(40, 270, 'Uniqueness of Types:', { s: 15, c: '#ee8fd8', w: 700 }) + term(40, 308, 'σ → τ ≡ σ', { s: 26, type: true, tyc: 'r' })) +
      frag(3, droste(40, 340, 380, 100, 3, { c: 'r' }) + t(440, 398, 'impossible', { s: 18, c: 'r', w: 800 })) +
      frag(4, t(500, 515, 'no term can be applied to itself', { a: 'middle', s: 18, c: 'g', w: 700 })) });

  add({ s: 9, d: 20, ti: 'Normal forms, guaranteed', b: 'S9.2',
    tech: 'Card stays docked. Ω and its looping snake appear, then a red cross falls over both: Ω cannot even be typed, because it contains xx. Second line struck.',
    mo: ['Strong Normalisation, directly: every legal term has a normal form.', 'Ω, the term that looped forever, can\'t even be written with types: it contains xx.', 'The second line is struck through.'],
    vo: 'The second trouble falls to Strong Normalisation: every typed computation ends. And the term that looped forever? It can\'t even be written with types. It\'s built out of x applied to itself.',
    why: 'Short beat: the theorem has already been shown; this frame just cashes it in.',
    svg: () => trouble(630, 30, { struck: [0], sf: { 1: 2 } }) +
      t(40, 80, 'Strong Normalisation, directly:', { s: 17, c: 'd' }) + t(40, 112, 'every legal term has a normal form', { s: 20, c: 'g', w: 700 }) +
      frag(1, term(280, 230, OMEGA, { s: 30, a: 'middle', wires: false, ink: 'r' }) + snake(280, 330, { r: 40 }) +
        line(150, 200, 410, 380, 'r', { sw: 4 }) + line(410, 200, 150, 380, 'r', { sw: 4 }) +
        t(280, 430, 'Ω contains xx: it has no type at all', { a: 'middle', s: 16, c: 'r', w: 600 })) +
      frag(2, t(500, 515, 'every typed computation ends', { a: 'middle', s: 18, c: 'g', w: 700 })) });

  add({ s: 9, d: 35, ti: 'Not every function has a fixed point', b: 'S9.3',
    tech: 'Card stays docked. The proof builds line by line on the left, with a tiny V-shaped diagram for the common reduct. Ends with the last line struck and a green summary.',
    mo: ['Take F : σ → τ with σ ≢ τ, and suppose FM =β M.', 'M must have type σ, so FM has type τ.', 'Church–Rosser: FM and M have a common reduct N.', 'Subject Reduction, twice: N : τ and N : σ.', 'Uniqueness of Types: contradiction. ✗', 'And the fixed-point trick needed xx anyway. The last line is struck: all three troubles, gone.'],
    vo: 'The third: does every function have a fixed point? Take any function from sigma to tau, where sigma and tau differ, and suppose F of M equals M. Then M has type sigma, and F of M has type tau. By Church–Rosser they reduce to a common term N. By Subject Reduction, N has type tau, and also type sigma. Contradiction. All three problems, gone. And everything good about the untyped calculus carries over.',
    why: 'Uses every major result of the video together (Church–Rosser, Subject Reduction, Uniqueness of Types), which is a satisfying way to close the proof arc.',
    svg: () => trouble(630, 30, { struck: [0, 1], sf: { 2: 5 } }) +
      t(40, 70, 'take', { s: 17, c: 'd' }) + term(88, 70, 'F : σ → τ', { s: 20, wires: false }) + t(212, 70, 'with', { s: 17, c: 'd' }) + term(256, 70, 'σ ≢ τ', { s: 20, type: true }) +
      t(40, 104, 'and suppose', { s: 17, c: 'd' }) + term(148, 104, 'FM =β M', { s: 20, wires: false }) +
      frag(1, term(40, 160, 'M : σ', { s: 20, wires: false }) + t(118, 160, ', so', { s: 17, c: 'd' }) + term(160, 160, 'FM : τ', { s: 20, wires: false })) +
      frag(2, t(40, 214, 'Church–Rosser: a common reduct N', { s: 17 }) + term(400, 196, 'FM', { s: 20, a: 'middle', wires: false }) + term(560, 196, 'M', { s: 20, a: 'middle', wires: false }) +
        arr(412, 204, 470, 246, 'g', { dash: 1 }) + arr(548, 204, 492, 246, 'g', { dash: 1 }) + term(480, 272, 'N', { s: 20, a: 'middle', wires: false, ink: 'g' })) +
      frag(3, t(40, 320, 'Subject Reduction, twice:', { s: 17 }) + term(270, 320, 'N : τ', { s: 20, wires: false }) + t(345, 320, 'and', { s: 17, c: 'd' }) + term(385, 320, 'N : σ', { s: 20, wires: false })) +
      frag(4, t(40, 372, 'Uniqueness of Types: contradiction', { s: 17, c: 'r', w: 700 }) + t(345, 373, '✗', { s: 22, c: 'r', w: 800 })) +
      frag(5, t(40, 424, 'and the fixed-point trick was built from xx anyway', { s: 15, c: 'd' }) +
        t(500, 505, 'all three troubles, gone; unique outcomes and clean substitution carry over', { a: 'middle', s: 17, c: 'g', w: 700 })) });

  /* ============ S10 · The price, and the wider world ============ */
  add({ s: 10, d: 30, ti: 'Too weak', b: 'S10.1',
    tech: 'Typed numerals as three lines, all pointing to one badge. Two green pills tick on (addition, multiplication), then the list stops. The Trouble Card returns, all struck, and a new red tag slides onto it.',
    mo: ['Numbers in λ→: zero, one, two… each λf : α → α. λx : α. f(…(fx)…), all of type (α → α) → α → α.', 'Addition ✓, multiplication ✓, and that\'s about it: only polynomial-like functions can be defined (Schwichtenberg, 1976).', 'The Trouble Card returns, all three lines struck.', 'A new red tag: too weak to compute most functions.'],
    vo: 'So what\'s the catch? Numbers still work: apply f, n times, and every numeral has the same type. You can add them, and multiply them. And that\'s about it. Simple types fix everything, and in doing so they take away too much: this system can\'t express most computable functions.',
    why: 'The honest ending to the story: the fix has a price, and the price motivates everything beyond simple types.',
    svg: () => [['zero := λf : α → α. λx : α. x', 70], ['one := λf : α → α. λx : α. fx', 110], ['two := λf : α → α. λx : α. f(fx)', 150]].map(([s, y]) => term(60, y, s, { s: 18, wires: false })).join('') +
      line(470, 64, 470, 146, 'd') + arr(480, 105, 560, 105, 'd') + badge(570, 105, '(α → α) → α → α', { s: 20, a: 'start' }) + t(570, 145, 'every numeral, the same type', { s: 14, c: 'd' }) +
      frag(1, pill(60, 196, 'addition ✓', 'g', { s: 16 }) + pill(200, 196, 'multiplication ✓', 'g', { s: 16 }) + t(400, 218, '… and that\'s about it', { s: 18, w: 700 }) +
        t(60, 266, 'definable on these numerals: only polynomial-like functions (Schwichtenberg, 1976)', { s: 14, c: 'd' })) +
      frag(2, trouble(330, 310, { struck: [0, 1, 2], weak: 1, wf: 3 })) });

  add({ s: 10, d: 25, ti: 'Buying power back', b: 'S10.2',
    tech: 'A PCF card with the fixed-point constant and its unfolding rule. Two pills (green gain, red cost). Two lanes for evaluation strategies, each glowing a different part of the same redex.',
    mo: ['PCF (Plotkin, 1977): add a fixed-point constant Yσ : (σ → σ) → σ for every type, with Yσ f → f(Yσ f).', 'Turing-complete again, and non-termination comes back with it. A classic model of functional programming.', 'Evaluation strategies: call-by-value reduces the argument first; call-by-name contracts the redex first.'],
    vo: 'You can buy the power back. The language P C F adds a fixed-point constant at every type, which unfolds itself on demand. It\'s Turing-complete again, and, of course, non-termination comes back with it. It\'s the classic model of functional programming, including the choice of evaluation order: call by value, which evaluates the argument first, or call by name, which plugs it in unevaluated.',
    why: 'Connects the theory to real functional languages: the trade between power and termination is a design choice.',
    svg: () => card(40, 30, 920, 150, 'PCF · Plotkin, 1977', [], 'i') + term(60, 112, 'Yσ : (σ → σ) → σ', { s: 24, wires: false }) + t(60, 150, 'a fixed-point constant at every type', { s: 14, c: 'd' }) +
      term(540, 112, 'Yσ f → f(Yσ f)', { s: 24, wires: false }) + t(540, 150, 'it unfolds itself on demand', { s: 14, c: 'd' }) +
      frag(1, pill(60, 205, 'Turing-complete again', 'g', { s: 16 }) + pill(300, 205, 'non-termination comes back', 'r', { s: 16 }) +
        t(640, 227, 'a classic model of functional programming', { s: 15, c: 'd' })) +
      frag(2, box(40, 290, 440, 210, 'a', { fo: 0.05 }) + t(60, 320, 'call-by-value', { s: 18, c: 'a', w: 800 }) +
        term(260, 400, '(λx : σ. M)N', { s: 30, a: 'middle', wires: false, hl: [[11, 12, 'a', 0.3]] }) + t(260, 460, 'reduce the argument first', { a: 'middle', s: 15 }) +
        box(520, 290, 440, 210, 'b', { fo: 0.05 }) + t(540, 320, 'call-by-name', { s: 18, c: 'b', w: 800 }) +
        term(740, 400, '(λx : σ. M)N', { s: 30, a: 'middle', wires: false, hl: [[0, 12, 'b', 0.2]] }) + t(740, 460, 'contract the redex first', { a: 'middle', s: 15 })) });

  add({ s: 10, d: 25, ti: 'Curry-style in your compiler', b: 'S10.3',
    tech: 'An untyped λx. x on the left, an inference arrow, and its principal type badge. Instances fan out underneath. Credits as plain text; a small lilac sticky recalls the S3 scheme.',
    mo: ['Programmers don\'t want to write types; compilers infer them. λx. x gets α → α: its principal type.', 'Every other type it can have is an instance: nat → nat, bool → bool, (β → γ) → (β → γ).', 'The algorithm, found independently by Hindley (1969), Curry (1969) and Milner (1978). Wand (1987): solve equations between types, using Robinson\'s unification (1965).'],
    vo: 'Curry\'s style lives on in compilers. Programmers don\'t want to write types, so the compiler works them out, by solving equations between types, just as we did earlier. It finds the most general type, the principal type, and every other type the term could have is an instance of it.',
    why: 'Shows the practical descendant of the Curry-style example from S3: type inference, which programmers use every day.',
    svg: () => t(500, 48, 'programmers don\'t want to write types: compilers infer them', { a: 'middle', s: 16, c: 'd' }) +
      term(300, 140, 'λx. x', { s: 40, a: 'middle' }) + arr(390, 128, 520, 128, 't') + t(455, 115, 'infer', { a: 'middle', s: 13, c: 't' }) + badge(630, 128, 'α → α', { s: 28 }) +
      t(630, 182, 'its principal type', { a: 'middle', s: 15, c: 't', w: 700 }) +
      frag(1, t(500, 232, 'every other type is an instance: substitute for α', { a: 'middle', s: 15 }) + badge(260, 275, 'nat → nat', { s: 17 }) + badge(470, 275, 'bool → bool', { s: 17 }) +
        badge(740, 275, '(β → γ) → (β → γ)', { s: 17 })) +
      frag(2, t(60, 360, 'the algorithm, found independently:', { s: 15, c: 'd' }) + t(60, 392, 'Hindley (1969) · Curry (1969) · Milner (1978)', { s: 19, w: 700 }) +
        t(60, 440, 'Wand (1987): solve equations between types,', { s: 16 }) + t(60, 464, 'using Robinson\'s unification (1965)', { s: 16 }) +
        note(640, 380, 320, 'like the scheme from earlier:\nx : E, y : E → A, z : A, u : C', { c: 't', s: 14 })) });

  add({ s: 10, d: 35, ti: 'Where it came from', b: 'S10.4',
    tech: 'A horizontal timeline with four ticks. Then the ID card (idcard helper, lilac) and a short further-reading list.',
    mo: ['A timeline: Russell\'s ramified theory of types (early 1900s); Church\'s simply typed λ-calculus (1940); Turing\'s weak normalisation (1940s, written up by Gandy, 1980); Sanchis and Tait, strong normalisation (1967).', 'ID card: λ→, introduced by Alonzo Church in 1940; ancestor, Russell\'s theory of types; key facts; weakness.', 'Further reading: Hindley (1997) for logic; Pierce (2002) for programming.'],
    vo: 'A little history. Bertrand Russell invented the first type theory, early in the twentieth century, for the foundations of mathematics. In nineteen forty, Alonzo Church simplified it and wrote it in lambda notation: the simply typed lambda calculus, the language of higher-order logic. Turing proved the first normalisation result; Sanchis and Tait proved strong normalisation in the sixties.',
    why: 'Places the system in history and points to two standard references, without citing the source text.',
    svg: () => line(60, 100, 940, 100, 'd') + [['early 1900s', 'Russell: the ramified\ntheory of types', 130], ['1940', 'Church: the simply\ntyped λ-calculus', 370], ['1940s', 'Turing: weak normalisation\n(written up by Gandy, 1980)', 610], ['1967', 'Sanchis, Tait:\nstrong normalisation', 850]]
      .map(([d, l, x]) => `<circle cx="${x}" cy="100" r="6" fill="#b39dff"/>` + t(x, 80, d, { a: 'middle', s: 16, c: 't', w: 800 }) + t(x, 130, l, { a: 'middle', s: 13 })).join('') +
      frag(1, idcard(40, 205, 0.7, { name: 'λ→', fam: 'simple types', fc: 't', rows: [['INTRODUCED', 'Alonzo Church, 1940'], ['ANCESTOR', 'Russell\'s theory of types'],
        ['KEY FACTS', 'unique types · types survive computation\nevery computation ends'], ['WEAKNESS', 'can\'t express most\ncomputable functions']] })) +
      frag(2, t(470, 280, 'further reading', { s: 16, c: 'd', w: 700 }) + t(470, 318, 'Hindley (1997): simple types, for logic', { s: 17 }) + t(470, 350, 'Pierce (2002): types, for programming', { s: 17 })) });

  /* ============ S11 · Outro ============ */
  add({ s: 11, d: 40, ti: 'One arrow, three rules', b: 'S11',
    tech: 'Everything returns: the three term cards with their rules, the Trouble Card (three lines struck, the "too weak" tag pulsing), the lilac sieve. Faint richer types sketch in behind the sieve at low opacity. End on the title card.',
    mo: ['The three cards with their rules, the sieve, and the Trouble Card: three lines struck, one small tag left.', 'The three rules in one line.', 'The "too weak" tag pulses. Faint, richer types sketch in behind: types with parameters (∀α. α → α), types that mention terms.', 'Title card: Only What Fits.'],
    vo: 'One arrow and three rules. A variable is what the context says, an application must fit, and an abstraction moves a declaration into the lambda. Everything that passes computes to an answer, and every type that has a term is a theorem with a proof. To do real mathematics we need richer types, without letting the old troubles back in. That\'s where type theory goes next.',
    why: 'Closes every motif and points forward without naming any particular source or next chapter.',
    svg: () => trio(40, 20, { typed: true, rules: true, k: 0.8 }) + trouble(620, 20, { struck: [0, 1, 2], weak: 1, k: 0.9 }) + sieve(60, 210, 880, { lx: 940, la: 'end' }) +
      frag(1, t(500, 300, 'a variable is what the context says · an application must fit · an abstraction moves a declaration into the λ', { a: 'middle', s: 15 })) +
      frag(2, g(term(300, 375, '∀α. α → α', { s: 26, a: 'middle', type: true }) + t(300, 405, 'types with parameters', { a: 'middle', s: 14, c: 't' }) +
        term(700, 375, 'Vec n', { s: 26, a: 'middle', type: true }) + t(700, 405, 'types that mention terms', { a: 'middle', s: 14, c: 't' }), { op: 0.5 })) +
      frag(3, t(500, 478, 'Only What Fits', { a: 'middle', s: 44, w: 800 }) + t(500, 518, 'one arrow, three rules, and computations that always finish', { a: 'middle', s: 17, c: 'd' })) });

  let acc = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = acc; acc += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: acc };
})(typeof window !== 'undefined' ? window : globalThis);
