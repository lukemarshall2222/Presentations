/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, term, ring, shelf, rule, flags, droste, check } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Intro', fam: 'in' },
    { id: 'P1', name: 'Can these be typed?', fam: 'cu' },
    { id: 'P2', name: 'Types for K and S', fam: 'cu' },
    { id: 'P3', name: "Annotate it, or show you can't", fam: 'cu' },
    { id: 'P4', name: 'One derivation, three readings', fam: 'rd' },
    { id: 'P5', name: 'Check two judgements', fam: 'ck' },
    { id: 'P6', name: 'Build an inhabitant', fam: 'fi' },
    { id: 'P7', name: "Inhabit it with what you're given", fam: 'fi' },
    { id: 'P8', name: 'Thinning: two cases', fam: 'pr' },
    { id: 'P9', name: 'Uniqueness of Types', fam: 'pr' },
    { id: 'S10', name: 'Outro', fam: 'in' },
  ];

  /* ---------- the frame template ---------- */
  const W = (src, s = 20) => term.w(src, s);
  // a term without wires; types after ':' are lilac
  const L = (x, y, src, s = 20, o = {}) => term(x, y, src, { s, wires: false, ...o });
  // a whole string set as a type (lilac)
  const TY = (x, y, src, s = 20, o = {}) => term(x, y, src, { s, type: true, wires: false, ...o });
  // a row of parts: plain strings are terms, '~words' are grey mono words, '^type' is a type
  const part = (x, y, p, s, o) => p[0] === '~' ? t(x, y, p.slice(1), { s, c: 'd', m: 1 }) : p[0] === '^' ? TY(x, y, p.slice(1), s, o) : L(x, y, p, s, o);
  const plen = p => [...(p[0] === '~' || p[0] === '^' ? p.slice(1) : p)].length;
  const seq = (x, y, parts, s = 18, o = {}) => {
    let out = '', xx = o.a === 'middle' ? x - seq.w(parts, s) / 2 : x;
    const { a, ...po } = o;
    parts.forEach(p => { out += part(xx, y, p, s, po); xx += plen(p) * s * 0.6; });
    return `<g>${out}</g>`;
  };
  seq.w = (parts, s = 18) => parts.reduce((a, p) => a + plen(p) * s * 0.6, 0);
  // problem tag, top left
  const tag = k => `<g class="tag">${pill(24, 14, `Problem ${k} of 9`, 'a', { s: 14, h: 30 })}</g>`;
  // question card (Q frames)
  const qcard = (prompt, body, h = 334) => `<g class="qcard">${box(90, 66, 790, h, 's', { fo: 0.07 })}${t(485, 108, prompt, { a: 'middle', s: 20, w: 600 })}</g><g class="qbody">${body}</g>`;
  // the pause: the countdown ring in the corner and the spoken cue along the bottom
  const pause = (cue, f = 1) => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }) + `<g class="cue">${t(485, 466, cue, { a: 'middle', s: 20, c: 'a', w: 700 })}</g>`);
  // a lettered row of the question card
  const qrow = (y, lab, src, s = 24, x = 170, o = {}) => `<g class="qrow">${t(x - 50, y, lab, { s: 18, c: 'd' })}${L(x, y, src, s, o)}</g>`;
  // question strip (work frames)
  const strip = text => `<g class="strip">${box(24, 56, 760, 40, 's', { fo: 0.07 })}${t(40, 82, text, { s: 14, m: 1, c: 'p' })}</g>`;
  // the toolkit, small, top right; row hi glows amber
  const KIT = ['types', '(var)', '(appl)', '(abst)', 'flags', 'induction'];
  const kit = hi => `<g class="kit">` + box(800, 10, 176, 120, 'k', { fo: 0.25 }) + t(812, 27, 'toolkit', { s: 11, c: 'd', w: 700 }) +
    KIT.map((r, i) => i === hi ? `<g class="kh"><circle cx="815" cy="${41 + i * 15}" r="3" fill="${D.col('a')}"/>${t(824, 45 + i * 15, r, { s: 11, c: 'a', w: 700 })}</g>`
      : t(824, 45 + i * 15, r, { s: 11, c: 'd' })).join('') + '</g>';
  // the green answer box around a term (ty: the whole thing is a type)
  const ans = (x, y, src, s = 20, a, ty) => {
    const w = W(src, s), x0 = a === 'middle' ? x - w / 2 : x;
    return `<g class="ans">${box(x0 - 10, y - s * 0.95, w + 20, s * 1.4, 'g', { fo: 0.1 })}${(ty ? TY : L)(x, y, src, s, { a })}</g>`;
  };
  // justification, small grey
  const jt = (x, y, text, c = 'd', s = 13) => `<g class="jt">${t(x, y, text, { s, c })}</g>`;
  // the takeaway banner
  const banner = (f, text) => frag(f, `<g class="banner">${box(24, 500, 952, 46, 'g', { fo: 0.08 })}${t(44, 529, 'In plain words', { s: 14, c: 'g', w: 700 })}${t(168, 529, text, { s: 16 })}</g>`);
  const no = (x, y, s = 22) => t(x, y, '✗', { s, c: 'r', w: 800 });
  // a type that would have to contain itself: σ → τ inside σ inside σ…, in red
  const snap = (x, y, w = 140, h = 42) => droste(x, y, w, h, 3, { c: 'r' });

  const F = [];
  const add = f => F.push(f);
  const Q = 'Template Q frame: problem tag, question card, then the pause: the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';

  /* ============ S0 · Intro ============ */
  add({ s: 0, d: 20, ti: 'How this works', b: 'S0.1',
    tech: 'Title types in. The four boxes of the strip pop in left to right with their arrows. The ring then runs one quick demo count (about 0.4 s per number, not the real 4 s).',
    mo: ['Title: Pause and Type.', 'The strip: the question → 4 s to try → the answer → in plain words.', 'The ring demonstrates one quick count: 4, 3, 2, 1.'],
    vo: "Nine problems on the simply typed lambda calculus. For each one, I'll read the question, then give you four seconds of quiet. That's your cue to pause the video and work it out. Then we'll go through it together.",
    why: 'Sets the rhythm of the whole video once, so every later pause is expected.',
    svg: () => t(500, 140, 'Pause and Type', { a: 'middle', s: 54, w: 800 }) + t(500, 182, 'nine worked problems in the simply typed lambda calculus', { a: 'middle', s: 18, c: 'd' }) +
      frag(1, [['the question', 's'], ['4 s to try', 'a'], ['the answer', 'g'], ['in plain words', 't']].map(([l, c], i) =>
        box(70 + i * 230, 250, 170, 70, c, { fo: 0.1, l, ls: 17 }) + (i < 3 ? arr(246 + i * 230, 285, 294 + i * 230, 285, 'd') : '')).join('')) +
      frag(2, ring(500, 410, 4, { l: 'pause the video now' })) });

  add({ s: 0, d: 40, ti: 'The toolkit, part 1: types and the three rules', b: 'S0.2',
    tech: 'The Toolkit card builds row by row, one row per sentence of the VO. Each rule row is coloured like its kind of term: (var) grey, (appl) amber, (abst) blue. In the (abst) row, the declaration x : σ visibly slides from the context into the λ. This card is the one that sits small in the top-right corner of every work frame; there, the row in use glows amber.',
    mo: ['The empty card: The toolkit.', 'Types: letters and arrows; arrows group to the right, application to the left.', 'Judgements: in context Γ, M has type σ.', '(var): a variable takes its type from the context.', '(appl): the argument must fit the function\'s input (the plug test).', '(abst): the declaration leaves the context and moves into the λ.'],
    vo: "Here's what we'll need. Types are letters and arrows, and arrows group to the right. A judgement says a term has a type in a context. And there are three rules, one for each kind of term: a variable takes its type from the context, an application needs the argument to fit the function's input, and a lambda turns an assumption into an arrow.",
    why: 'The video is standalone: every rule a solution uses is on this card, so no answer leans on anything unseen.',
    svg: () => {
      const rows = [
        ['types', 't', 'type variables α, β, γ, δ and arrows · arrows group to the right, application to the left', ['^α → β → γ', '~  is  ', '^α → (β → γ)', '~        ', 'xyz', '~  is  ', '(xy)z']],
        ['judgements', 's', 'in context Γ, M has type σ · a context declares each variable at most once', ['x : α → β, y : α ⊢ xy : β']],
        ['(var)', 'd', 'a variable takes its type from the context', ['Γ ⊢ x : σ', '~   if   ', 'x : σ', '~   is in   ', 'Γ']],
        ['(appl)', 'a', 'the argument must fit the function\'s input', ['M : σ → τ', '~   and   ', 'N : σ', '~   give   ', 'MN : τ']],
        ['(abst)', 'b', 'the declaration leaves the context and moves into the λ', ['Γ, x : σ ⊢ M : τ', '~   gives   ', 'Γ ⊢ λx : σ. M : σ → τ']],
      ];
      return t(500, 48, 'The toolkit', { a: 'middle', s: 26, w: 800 }) + box(60, 70, 880, 400, 'k', { fo: 0.04 }) +
        rows.map(([lab, c, rl, ex], i) => { const y = 112 + i * 74; return frag(i + 1, t(90, y, lab, { s: 17, c, w: 700 }) + t(250, y, rl, { s: 15 }) + seq(250, y + 30, ex, 17)); }).join('');
    } });

  add({ s: 0, d: 35, ti: 'The toolkit, part 2: writing it down', b: 'S0.3',
    tech: 'Same card style. The flag example builds as in the explainer: each flag drops in, its pole grows down beside the lines that may use it, and the z pole stops before the (abst) line. A ghosted (var) line fades out to show what "shortened" leaves out. At the end, the whole Toolkit (both parts) shrinks into the top-right corner, where it stays for the rest of the video.',
    mo: ['The card: part 2.', 'Flags: each declaration is a flag, its pole marks where it may be used; the shortened form leaves out the (var) lines.', 'Legal and inhabitant.', 'Induction on a derivation.'],
    vo: "Derivations are written in flag format: each assumption is a flag, and its pole shows where it may be used. A term with a type is called legal, and a term of a type is an inhabitant of it. And to prove something about every derivation, take the last rule used, and assume it's already true for that rule's premisses.",
    why: 'Flags, inhabitants and induction are needed by problems 4–9; they get one row each here.',
    svg: () => t(500, 48, 'The toolkit, part 2', { a: 'middle', s: 26, w: 800 }) + box(60, 70, 880, 400, 'k', { fo: 0.04 }) +
      frag(1, t(90, 110, 'flags', { s: 17, c: 's', w: 700 }) + t(250, 110, 'each declaration is a flag; its pole marks where it may be used', { s: 15 }) +
        t(250, 134, 'shortened: the (var) lines are left out', { s: 14, c: 'd' }) +
        flags(330, 180, [{ flag: 'y : α → β', n: 'a' }, { flag: 'z : α', n: 'b' }, { line: 'yz : β', n: '1', why: '(appl) on a and b' }, { close: 1 },
          { line: 'λz : α. yz : α → β', n: '2', why: '(abst) on 1' }], { s: 16 })) +
      frag(2, t(90, 340, 'legal', { s: 17, c: 'g', w: 700 }) + seq(250, 340, ['~M is legal if  ', 'Γ ⊢ M : σ', '~  for some Γ and σ'], 15) +
        t(250, 366, 'a term of type σ is an inhabitant of σ', { s: 15 })) +
      frag(3, t(90, 420, 'induction', { s: 17, c: 'v', w: 700 }) + t(250, 420, 'to prove something of every derivation: take its last rule,', { s: 15 }) +
        t(250, 444, 'assume it for that rule\'s premisses, and prove it for the conclusion', { s: 15 })) });

  /* ============ P1 · Can these be typed? ============ */
  const P1S = '(a) xxy   (b) xyy   (c) xyx   (d) x(xy)   (e) x(yx)   type each, or show none exists';
  add({ s: 1, d: 16, ti: 'Q: can these be typed?', b: 'P1.Q',
    tech: Q,
    mo: ['The question card: five terms with no types written in.', 'Pause the video and try it. The ring counts 4, 3, 2, 1.'],
    vo: 'Problem one. Here are five little terms with no types written in. For each one, find types for x and y that make it work, or show that none can. Pause the video and try it. [4 s]',
    why: 'A warm-up in typing by hand, with two terms that cannot be typed.',
    svg: () => tag(1) + qcard('Give each term a type, with types for x and y, or show there is none.',
      qrow(190, '(a)', 'xxy', 30, 260) + qrow(250, '(b)', 'xyy', 30, 260) + qrow(310, '(c)', 'xyx', 30, 260) +
      qrow(190, '(d)', 'x(xy)', 30, 580) + qrow(250, '(e)', 'x(yx)', 30, 580) +
      t(485, 370, 'no types are written in: you find them', { a: 'middle', s: 16, c: 'd' })) + pause('Pause the video and try it.') });

  add({ s: 1, d: 45, ti: 'W: (a), (b), (c)', b: 'P1.W1',
    tech: 'Unknown Badges: each variable gets a grey ?₁, ?₂ badge; each "must be" fact pins two badges with a lilac clip. In (a) and (c) the badge for x must contain itself: it stretches around itself and snaps (red Droste box, red ✗). In (b) the badges settle to lilac types and the answer box drops in. Toolkit row "(appl)" glows.',
    mo: ['(a) xxy as given: x is applied, and x is the argument.', '(a): x : σ → τ and x : σ: the badge would contain itself. ✗ not typable.', '(b): y : α; x takes y, then y again: x : α → α → β ⊢ xyy : β.', '(c): x : σ; σ ≡ α → τ, and τ ≡ σ → ρ.', '(c): σ ≡ α → σ → ρ: σ would contain itself. ✗ not typable.'],
    vo: "In a, x is applied to itself. Its type would have to be an arrow whose input is that same type. No type is its own input, so this has no type. In b, x takes y, and the result takes y again. So x takes two alphas: alpha to alpha to beta. The whole term is a beta. In c, x's own type would have to appear inside itself, as its second input. That's impossible, so c has no type either.",
    why: 'The first three show both outcomes: a forced type, and a type that would have to contain itself.',
    svg: () => tag(1) + strip(P1S) + kit(2) +
      t(40, 160, '(a)', { s: 16, c: 'd' }) + L(80, 160, 'xxy ≡ (xx)y', 22) + jt(300, 160, 'x is applied, so x : σ → τ;  x is the argument, so x : σ') +
      frag(1, snap(300, 176) + seq(460, 204, ['^σ → τ ≡ σ', '~: no type is its own input'], 14) + no(790, 206) + t(812, 204, 'not typable', { s: 14, c: 'r', w: 700 })) +
      frag(2, t(40, 272, '(b)', { s: 16, c: 'd' }) + L(80, 272, 'xyy ≡ (xy)y', 22) + jt(300, 272, 'y : α;  x takes y, and the result takes y again') +
        ans(80, 320, 'x : α → α → β,  y : α  ⊢  xyy : β', 20)) +
      frag(3, t(40, 392, '(c)', { s: 16, c: 'd' }) + L(80, 392, 'xyx ≡ (xy)x', 22) + jt(300, 392, 'x : σ;  x takes y, so σ ≡ α → τ;  the result takes x, so τ ≡ σ → ρ')) +
      frag(4, seq(300, 432, ['^σ ≡ α → σ → ρ', '~: σ would contain itself'], 16) + no(700, 434) + t(722, 432, 'not typable', { s: 14, c: 'r', w: 700 })) });

  add({ s: 1, d: 38, ti: 'W: (d), (e)', b: 'P1.W2, P1.T',
    tech: 'Same badge mechanics; both settle. At the end a tally of the five pops in (✗ ✓ ✗ ✓ ✓), and the two ✗ pulse together before the banner.',
    mo: ['(d): x : α → β, y : α, so xy : β.', '(d): the outer x takes xy, so α ≡ β: x : α → α ⊢ x(xy) : α.', '(e): x : α → β; y takes x, so y : (α → β) → ?; its result goes into x.', '(e): ? ≡ α: y : (α → β) → α ⊢ x(yx) : β. The tally of all five.', 'In plain words: two of the five have no type, for one reason.'],
    vo: "In d, x is used twice: on y, and on x of y. Both inputs must be the same type as its output. So x is alpha to alpha, and the term is an alpha. In e, y takes x and gives something x can take. So y has type alpha-to-beta, to alpha, and the term is a beta. In plain words: two of the five have no type, and for the same reason: some variable's type would have to contain itself.",
    why: 'Completes the five, then names the one reason behind both failures.',
    svg: () => tag(1) + strip(P1S) + kit(2) +
      t(40, 160, '(d)', { s: 16, c: 'd' }) + L(80, 160, 'x(xy)', 22) + jt(250, 160, 'x : α → β and y : α, so xy : β') +
      frag(1, jt(250, 188, 'the outer x takes xy, so its input must be β:  α ≡ β') + ans(80, 238, 'x : α → α,  y : α  ⊢  x(xy) : α', 20)) +
      frag(2, t(40, 310, '(e)', { s: 16, c: 'd' }) + L(80, 310, 'x(yx)', 22) + jt(250, 310, 'x : α → β;  y takes x, so y : (α → β) → ?') +
        jt(250, 338, 'and y\'s result goes into x, so ? ≡ α')) +
      frag(3, ans(80, 388, 'x : α → β,  y : (α → β) → α  ⊢  x(yx) : β', 20) +
        [['(a) ✗', 'r'], ['(b) ✓', 'g'], ['(c) ✗', 'r'], ['(d) ✓', 'g'], ['(e) ✓', 'g']].map(([s, c], i) => t(80 + i * 90, 455, s, { s: 17, c, w: 700 })).join('')) +
      banner(4, 'Two of the five have no type, for one reason: a type would have to contain itself.') });

  /* ============ P2 · Types for K and S ============ */
  add({ s: 2, d: 15, ti: 'Q: types for K and S', b: 'P2.Q',
    tech: Q,
    mo: ['The question card: K := λxy. x and S := λxyz. xz(yz).', 'Your turn. The ring counts 4, 3, 2, 1.'],
    vo: 'Problem two. Two famous terms: K, which keeps its first argument, and S, which shares its third argument with the other two. Find a type for each. Your turn. [4 s]',
    why: 'Typing two famous combinators: K is quick, and S forces every type from one starting guess.',
    svg: () => tag(2) + qcard('Find a type for each.', L(485, 190, 'K := λxy. x', 30, { a: 'middle' }) + L(485, 250, 'S := λxyz. xz(yz)', 30, { a: 'middle' }) +
      t(485, 315, 'K keeps its first argument · S shares its third argument with the other two', { a: 'middle', s: 16, c: 'd' }), 300) + pause('Your turn.') });

  add({ s: 2, d: 42, ti: 'W: K, then S from the inside out', b: 'P2.W, P2.T',
    tech: 'Left: K gets its annotations, then its type badge. Right: S as a shortened flag derivation; z is typed first and the badges of y and x are forced in turn (each forced badge flashes lilac). The three (abst) steps are shown as the flags closing, z then y then x. Toolkit rows "(appl)" then "(abst)" glow.',
    mo: ['The strip.', 'K: λx : α. λy : β. x, so K : α → β → α.', 'S: flags x, y, z, with z : α first; y and x are forced.', 'S: xz : β → γ, yz : β, xz(yz) : γ; close the three flags.', 'S : (α → β → γ) → (α → β) → α → γ.', 'In plain words: work outward from the innermost variable.'],
    vo: "K takes an alpha and a beta and gives back the alpha. So K is alpha to beta to alpha. For S, start with z as an alpha. y takes z, so y is alpha to beta. x takes z and then y of z, so x is alpha to beta to gamma. Close the three lambdas, and that's S's type. In plain words: work outward from the innermost variable, and every other type is forced.",
    why: 'Shows the method that the later problems reuse: one guess, then everything forced.',
    svg: () => tag(2) + strip('K := λxy. x    S := λxyz. xz(yz)    find a type for each') + kit(3) + line(450, 130, 450, 480, 'k') +
      t(40, 160, 'K', { s: 20, w: 800 }) +
      frag(1, L(80, 205, 'λx : α. λy : β. x', 20) + jt(80, 240, 'take an α and a β, give back the α') + ans(80, 295, 'K : α → β → α', 20)) +
      t(480, 160, 'S', { s: 20, w: 800 }) +
      flags(510, 205, [{ flag: 'x : α → β → γ', n: 'a', f: 2 }, { flag: 'y : α → β', n: 'b', f: 2 }, { flag: 'z : α', n: 'c', f: 2 },
        { line: 'xz : β → γ', n: '1', why: '(appl) on a and c', f: 3 }, { line: 'yz : β', n: '2', why: '(appl) on b and c', f: 3 },
        { line: 'xz(yz) : γ', n: '3', why: '(appl) on 1 and 2', f: 3 }], { s: 15 }) +
      frag(2, jt(510, 160, 'z first; then y and x are forced')) +
      frag(3, jt(480, 400, 'close c, b and a with (abst), one at a time')) +
      frag(4, ans(480, 446, 'S : (α → β → γ) → (α → β) → α → γ', 18)) +
      banner(5, 'Work outward from the innermost variable, and every other type is forced.') });

  /* ============ P3 · Annotate it, or show you can't ============ */
  const P3A = 'λxy. x(λz. y)y', P3B = 'λxy. x(λz. x)y';
  add({ s: 3, d: 16, ti: "Q: annotate it, or show you can't", b: 'P3.Q',
    tech: Q + ' The one letter that differs (the body of the inner λ) is amber in both terms.',
    mo: ['The question card: λxy. x(λz. y)y and λxy. x(λz. x)y.', 'Try it. The ring counts 4, 3, 2, 1.'],
    vo: 'Problem three. These two terms differ in one letter. For each one, add a type to every bound variable so the term has a type, or show that no choice works. Try it. [4 s]',
    why: 'Church-style annotation: the same search as problem 1, but the answer is a decorated term.',
    svg: () => tag(3) + qcard('Annotate every bound variable so the term has a type, or show none works.',
      qrow(200, '(a)', P3A, 30, 330, { mark: { 11: 'a' } }) + qrow(270, '(b)', P3B, 30, 330, { mark: { 11: 'a' } }) +
      t(485, 340, 'the two differ in one letter', { a: 'middle', s: 16, c: 'd' }), 310) + pause('Try it.') });

  add({ s: 3, d: 42, ti: 'W: one letter makes the difference', b: 'P3.W, P3.T',
    tech: 'In (a) the annotations drop into the term one by one as lilac badges, then the whole type badge. In (b) the inner λ now returns x; x\'s badge tries to wrap around itself and snaps (red Droste box). Toolkit row "(abst)" glows in (a), "(appl)" in (b).',
    mo: ['(a): y : β and z : γ, so λz. y : γ → β.', '(a): x takes that, then y, giving some δ: x : (γ → β) → β → δ.', '(a): the annotated term, and its type.', '(b): if x : σ, then λz : γ. x : γ → σ, and x is applied to it.', '(b): σ ≡ (γ → σ) → …: σ would contain itself. ✗', 'In plain words: one letter turns a legal term into one with no type.'],
    vo: "In a, the inner lambda just returns y, so if y is a beta it's a gamma-to-beta. x takes that, and then y, and gives some delta. That's a full annotation. In b, the inner lambda returns x itself, and x is applied to it. So x's type would have to contain x's type. Just like in problem one, that's impossible. In plain words: swapping y for x changes a legal term into one with no type at all.",
    why: 'The pair makes the cause of untypability visible: one letter, and a type that must contain itself.',
    svg: () => tag(3) + strip(`(a) ${P3A}    (b) ${P3B}    annotate, or show none works`) + kit(3) +
      t(40, 160, '(a)', { s: 16, c: 'd' }) + L(80, 160, P3A, 22) + jt(330, 160, 'y : β and z : γ, so λz. y : γ → β') +
      frag(1, jt(330, 188, 'x takes that, then y, and gives some δ:  x : (γ → β) → β → δ')) +
      frag(2, ans(80, 240, 'λx : (γ → β) → β → δ. λy : β. x(λz : γ. y)y', 19) + seq(80, 280, ['~of type  ', '^((γ → β) → β → δ) → β → δ'], 16)) +
      frag(3, t(40, 345, '(b)', { s: 16, c: 'd' }) + L(80, 345, P3B, 22, { mark: { 11: 'a' } }) + jt(330, 345, 'if x : σ, then λz : γ. x : γ → σ, and x is applied to it')) +
      frag(4, seq(330, 380, ['~so  ', '^σ ≡ (γ → σ) → …'], 17) + snap(330, 398) + t(490, 426, 'σ would contain itself', { s: 14, c: 'r' }) + no(690, 428) + t(712, 426, 'no annotation works', { s: 14, c: 'r', w: 700 })) +
      banner(5, 'One letter turns a legal term into one with no type at all.') });

  /* ============ P4 · One derivation, three readings ============ */
  const P4S = '(a) g ∘ f : A → C   (b) (A ⇒ B) ⇒ ((B ⇒ C) ⇒ (A ⇒ C))   (c) λz : α. y(xz)   (d) compare';
  add({ s: 4, d: 22, ti: 'Q: composition, logic, and a typed term', b: 'P4.Q',
    tech: Q + ' The three columns are the Three Readings in miniature: maths (paper grey), logic (gold), λ→ (blue).',
    mo: ['The question card: three columns, (a) maths, (b) logic, (c) λ→, and (d) below.', 'Your turn. The ring counts 4, 3, 2, 1.'],
    vo: 'Problem four comes in three versions. In maths: show that composing two functions gives a function. In logic: prove that implication chains. And in lambda arrow: find a context where this term has a type. Then say what the three have in common. Your turn. [4 s]',
    why: 'Propositions as types, in one small example the viewer derives three times.',
    svg: () => {
      const colm = (x, c, title, body) => `<g>${box(x, 130, 250, 205, c, { fo: 0.06 })}${t(x + 14, 156, title, { s: 15, c, w: 700 })}${body}</g>`;
      return tag(4) + qcard('One fact, three ways.',
        colm(100, 'p', '(a) maths', t(114, 192, 'if  f : A → B  and  g : B → C,', { s: 14 }) + t(114, 216, 'then  g ∘ f : A → C', { s: 14 }) +
          t(114, 242, '(g ∘ f maps x to g(f(x)))', { s: 13, c: 'd' }) + t(114, 290, 'using function application', { s: 13, c: 'd' }) + t(114, 310, 'and function abstraction', { s: 13, c: 'd' })) +
        colm(360, 'l', '(b) logic', t(374, 192, 'derive', { s: 14 }) + L(374, 220, '(A ⇒ B) ⇒', 15) + L(374, 244, '((B ⇒ C) ⇒ (A ⇒ C))', 15) +
          t(374, 290, 'using ⇒-elim and ⇒-intro', { s: 13, c: 'd' })) +
        colm(620, 'b', '(c) λ→', t(634, 192, 'show this term is legal:', { s: 14 }) + L(634, 228, 'λz : α. y(xz)', 18) + t(634, 290, 'in flag format', { s: 13, c: 'd' })) +
        t(485, 380, '(d) What do the three have in common?', { a: 'middle', s: 18, w: 700 }), 370) + pause('Your turn.');
    } });

  add({ s: 4, d: 40, ti: 'W: maths and logic', b: 'P4.W1',
    tech: 'Left: the maths column builds line by line, each rule name in grey on the right. Right: natural deduction in gold flags (the flag kit with gold poles); ⇒-elim lines appear under the three flags, then the flags close one by one from the inside out as each ⇒-intro line appears. Toolkit row "(appl)" glows during the eliminations, "(abst)" during the introductions.',
    mo: ['The strip.', '(a): take an arbitrary x ∈ A; f(x) ∈ B; g(f(x)) ∈ C (function application, twice).', '(a): so g ∘ f : A → C (function abstraction).', '(b): assume A ⇒ B, B ⇒ C and A; B and C by ⇒-elim.', '(b): close the three assumptions with ⇒-intro, from the inside out.'],
    vo: 'Take any x in A. f sends it into B, and g sends that into C. Since x was arbitrary, g after f is a function from A to C. In logic, assume A implies B, B implies C, and A. Two uses of modus ponens give B, then C. Then close the three assumptions one at a time, from the inside out.',
    why: 'Two of the three readings, side by side, so the shared shape is already visible before (d).',
    svg: () => tag(4) + strip(P4S) + kit(2) + line(480, 130, 480, 480, 'k') +
      t(40, 152, '(a) maths', { s: 16, c: 'p', w: 700 }) +
      frag(1, t(60, 195, 'let x ∈ A be arbitrary', { s: 16, m: 1 }) + t(60, 232, 'f(x) ∈ B', { s: 16, m: 1 }) + jt(260, 232, 'function application') +
        t(60, 269, 'g(f(x)) ∈ C', { s: 16, m: 1 }) + jt(260, 269, 'function application')) +
      frag(2, box(50, 300, 200, 34, 'g', { fo: 0.1 }) + t(60, 323, 'g ∘ f : A → C', { s: 16, m: 1 }) + jt(260, 323, 'function abstraction') +
        jt(60, 360, 'g ∘ f is x ↦ g(f(x)), for arbitrary x ∈ A')) +
      t(500, 152, '(b) logic', { s: 16, c: 'l', w: 700 }) +
      flags(530, 192, [{ flag: 'A ⇒ B', n: 'a', f: 3 }, { flag: 'B ⇒ C', n: 'b', f: 3 }, { flag: 'A', n: 'c', f: 3 },
        { line: 'B', n: '1', why: '⇒-elim on a and c', f: 3 }, { line: 'C', n: '2', why: '⇒-elim on b and 1', f: 3 }, { close: 1 },
        { line: 'A ⇒ C', n: '3', why: '⇒-intro', f: 4 }, { close: 1 }, { line: '(B ⇒ C) ⇒ (A ⇒ C)', n: '4', why: '⇒-intro', f: 4 }, { close: 1 },
        { line: '(A ⇒ B) ⇒ ((B ⇒ C) ⇒ (A ⇒ C))', n: '5', why: '⇒-intro', f: 4, c: 'g' }], { s: 14, c: 'l' }) });

  add({ s: 4, d: 50, ti: 'W: the typed term, and what the three share', b: 'P4.W2, P4.T',
    tech: 'Left: the λ→ flag derivation (slate flags), with the context chosen on screen ("give x and y matching types"). Right: the three-column table builds row by row; as each row appears, the matching lines in the three derivations glow in their colours (maths grey, logic gold, λ→ blue/amber). The last row explains the extra two ⇒-intro steps. Toolkit rows "(appl)" and "(abst)" glow in turn.',
    mo: ['(c): x and y are free, so give them matching types.', '(c): flags x : α → β, y : β → γ, z : α; xz : β, y(xz) : γ; then λz : α. y(xz) : α → γ.', '(d): the table: arbitrary element ↔ assumption ↔ flag; application ↔ ⇒-elim ↔ (appl); abstraction ↔ ⇒-intro ↔ (abst).', '(d): f and g ↔ the outer assumptions ↔ the context; logic closes two more flags.', 'In plain words: one derivation, read three ways.'],
    vo: "In lambda arrow, x and y are free, so give them matching types: alpha to beta, and beta to gamma. Under a flag for z, two applications give a gamma, and the lambda closes it into alpha to gamma. Line up the three, and they're the same derivation. An arbitrary element, an assumption, and a flag are the same move. Applying a function, modus ponens, and the application rule are the same move, and so are the three ways of closing. The logic version just closes two more assumptions: the ones the other two kept as given. In plain words: composing functions, chaining implications and typing y of x z are one derivation, read three ways.",
    why: 'The payoff of the problem: the viewer sees the correspondence in their own three derivations.',
    svg: () => {
      const rows = [['arbitrary x ∈ A', 'assume A', 'flag z : α'], ['function application', '⇒-elim', '(appl)'], ['function abstraction', '⇒-intro', '(abst)'], ['f and g', 'A ⇒ B, B ⇒ C', 'x, y in the context']];
      const cx = [500, 660, 820];
      return tag(4) + strip(P4S) + kit(3) + line(480, 130, 480, 480, 'k') +
        t(40, 152, '(c) λ→', { s: 16, c: 'b', w: 700 }) + jt(130, 152, 'x and y are free: give them matching types') +
        flags(70, 200, [{ flag: 'x : α → β', n: 'a', f: 1 }, { flag: 'y : β → γ', n: 'b', f: 1 }, { flag: 'z : α', n: 'c', f: 1 },
          { line: 'xz : β', n: '1', why: '(appl) on a and c', f: 1 }, { line: 'y(xz) : γ', n: '2', why: '(appl) on b and 1', f: 1 }, { close: 1 },
          { line: 'λz : α. y(xz) : α → γ', n: '3', why: '(abst) on 2', f: 1, c: 'g' }], { s: 15 }) +
        t(500, 152, '(d) the same moves', { s: 16, w: 700 }) +
        frag(2, [['maths', 'p'], ['logic', 'l'], ['λ→', 'b']].map(([h, c], i) => t(cx[i], 190, h, { s: 14, c, w: 700 })).join('') + line(500, 202, 975, 202, 'k') +
          rows.slice(0, 3).map((r, k) => r.map((v, i) => t(cx[i], 232 + k * 36, v, { s: 13 })).join('')).join('')) +
        frag(3, rows[3].map((v, i) => t(cx[i], 340, v, { s: 13 })).join('') + line(500, 354, 975, 354, 'k') +
          jt(500, 384, 'logic also closes the two outer assumptions;') + jt(500, 404, 'maths and λ→ keep them as given (f, g; x, y)')) +
        banner(4, 'Composition, chained implications and y(xz) are one derivation, read three ways.');
    } });

  /* ============ P5 · Check two judgements ============ */
  const CTX5 = 'x : δ → δ → α,  y : γ → α,  z : α → β';
  const ctxFlags = [{ flag: 'x : δ → δ → α', n: 'a' }, { flag: 'y : γ → α', n: 'b' }, { flag: 'z : α → β', n: 'c' }, { flag: 'u : δ', n: 'd' }, { flag: 'v : γ', n: 'e' }];
  add({ s: 5, d: 15, ti: 'Q: check two judgements', b: 'P5.Q',
    tech: Q + ' The context is shown as the Context Shelf (slate), the two judgements to its right.',
    mo: ['The question card: one context, judgements (a) and (b).', 'Try it. The ring counts 4, 3, 2, 1.'],
    vo: "Problem five. Here's a context with three variables, and two judgements. Give a derivation for each, so it's checked. Try it. [4 s]",
    why: 'Type checking: the context, term and type are all given, and the derivation is the check.',
    svg: () => tag(5) + qcard('Give a derivation for each judgement.',
      `<g>${shelf(120, 140, 230, ['x : δ → δ → α', 'y : γ → α', 'z : α → β'])}</g>` +
      qrow(198, '(a)', '⊢ λu : δ. λv : γ. z(yv) : δ → γ → β', 18, 440) + qrow(258, '(b)', '⊢ λu : δ. λv : γ. z(xuu) : δ → γ → β', 18, 440) +
      t(485, 330, 'in (b), you may leave out the (var) lines', { a: 'middle', s: 16, c: 'd' }), 310) + pause('Try it.') });

  add({ s: 5, d: 30, ti: 'W: (a), line by line', b: 'P5.W1',
    tech: 'Shortened flag format. The three context flags are already up; u and v drop in as new flags. Each (appl) line runs the plug test in miniature beside it (the argument\'s shape slides into the socket). The two (abst) lines close v, then u. A green ✓ lands when the last type equals the claimed one. Toolkit row "flags" glows.',
    mo: ['The context as flags a, b, c.', 'New flags d u : δ and e v : γ.', 'yv : α, then z(yv) : β (appl twice).', 'Close v, then u: the claimed type. ✓ u and x are never used, which is fine.'],
    vo: 'For a, raise flags for u and v. y takes v and gives an alpha. z takes that and gives a beta. Close v, then u, and the type is exactly the one claimed.',
    why: 'The derivation is the check: each line follows from the term\'s shape.',
    svg: () => tag(5) + strip(`(a)  ${CTX5}  ⊢  λu : δ. λv : γ. z(yv) : δ → γ → β`) + kit(4) +
      flags(80, 160, [...ctxFlags.slice(0, 3), ...ctxFlags.slice(3).map(q => ({ ...q, f: 1 })),
        { line: 'yv : α', n: '1', why: '(appl) on b and e', f: 2 }, { line: 'z(yv) : β', n: '2', why: '(appl) on c and 1', f: 2 }, { close: 1 },
        { line: 'λv : γ. z(yv) : γ → β', n: '3', why: '(abst) on 2', f: 3 }, { close: 1 },
        { line: 'λu : δ. λv : γ. z(yv) : δ → γ → β', n: '4', why: '(abst) on 3', f: 3, c: 'g' }], { s: 15 }) +
      frag(3, check(600, 413, 'g', 24) + jt(80, 462, 'u and x are never used: extra declarations do no harm')) });

  add({ s: 5, d: 30, ti: 'W: (b), line by line', b: 'P5.W2, P5.T',
    tech: 'Same flags, rebuilt. x takes u twice: the first plug test leaves δ → α, the second leaves α. Side notes on the right name each move. ✓ when the type matches.',
    mo: ['The context and the flags for u and v.', 'xu : δ → α, then xuu : α: x takes u twice.', 'z(xuu) : β.', 'Close v, then u: the claimed type. ✓', 'In plain words: type checking is mechanical.'],
    vo: 'For b, x takes u twice: once to get a delta-to-alpha, then again to get an alpha. z turns that into a beta, and the two lambdas close as before. In plain words: type checking is mechanical: each line follows from the term\'s shape.',
    why: 'A second check with a function applied twice, the one new move.',
    svg: () => tag(5) + strip(`(b)  ${CTX5}  ⊢  λu : δ. λv : γ. z(xuu) : δ → γ → β`) + kit(4) +
      flags(80, 158, [...ctxFlags,
        { line: 'xu : δ → α', n: '1', why: '(appl) on a and d', f: 1 }, { line: 'xuu : α', n: '2', why: '(appl) on 1 and d', f: 1 },
        { line: 'z(xuu) : β', n: '3', why: '(appl) on c and 2', f: 2 }, { close: 1 },
        { line: 'λv : γ. z(xuu) : γ → β', n: '4', why: '(abst) on 3', f: 3 }, { close: 1 },
        { line: 'λu : δ. λv : γ. z(xuu) : δ → γ → β', n: '5', why: '(abst) on 4', f: 3, c: 'g' }], { s: 14 }) +
      frag(1, jt(640, 320, 'x takes u, then u again')) + frag(2, jt(640, 350, 'z turns the α into a β')) +
      frag(3, check(590, 424, 'g', 24) + jt(640, 380, 'close v, then u')) +
      banner(4, 'Type checking is mechanical: each line follows from the shape of the term.') });

  /* ============ P6 · Build an inhabitant ============ */
  const T6A = '(α → α → γ) → α → β → γ', T6B = '((α → γ) → α) → (α → γ) → β → γ';
  const searchBox = (title, rows) => box(600, 150, 376, 240, 'a', { fo: 0.05 }) + t(616, 176, title, { s: 14, c: 'a', w: 700 }) + rows;
  add({ s: 6, d: 14, ti: 'Q: build an inhabitant', b: 'P6.Q',
    tech: Q + ' Both types are set in lilac.',
    mo: ['The question card: two types, empty context.', 'Your turn. The ring counts 4, 3, 2, 1.'],
    vo: 'Problem six. Find a term of each of these two types, with nothing in the context to start from. Your turn. [4 s]',
    why: 'Term finding: the third kind of typing problem, and the first time the viewer builds a term from a type.',
    svg: () => tag(6) + qcard('Find a term of each type, starting from an empty context.',
      t(180, 200, '(a)', { s: 18, c: 'd' }) + TY(230, 200, T6A, 26) + t(180, 270, '(b)', { s: 18, c: 'd' }) + TY(230, 270, T6B, 26) +
      t(485, 340, 'nothing in the context to start from', { a: 'middle', s: 16, c: 'd' }), 310) + pause('Your turn.') });

  add({ s: 6, d: 32, ti: 'W: (a), searching for γ', b: 'P6.W1',
    tech: 'Goal-directed search, bottom-up. Each outer arrow of the goal type becomes a flag (the arrow peels off and drops into a flag); the goal shrinks to γ with an amber "?". In the search panel, x lights amber: it is the only declaration whose type ends in γ. Its two α-sockets are filled by y, twice (y flies into both). z dims: never used.',
    mo: ['The strip.', 'Three outer arrows become flags x, y, z; the goal is γ.', 'Only x ends in γ, and it needs two αs: y, twice.', 'xy : α → γ, xyy : γ.', 'Close z and y; z is never used.', 'The answer: λx : α → α → γ. λy : α. λz : β. xyy.'],
    vo: 'Each arrow on the outside becomes a flag. Then we need a gamma, and only x can make one. It needs two alphas, and y is an alpha, so give it y twice. z is never used, and that\'s fine.',
    why: 'The search method in its simplest form: one producer, inputs already at hand.',
    svg: () => tag(6) + strip(`(a)  find a term of type  ${T6A}`) + kit(3) +
      flags(80, 175, [{ flag: 'x : α → α → γ', n: 'a', f: 1 }, { flag: 'y : α', n: 'b', f: 1 }, { flag: 'z : β', n: 'c', f: 1 },
        { line: 'xy : α → γ', n: '1', why: '(appl) on a and b', f: 3 }, { line: 'xyy : γ', n: '2', why: '(appl) on 1 and b', f: 3 }, { close: 1 },
        { line: 'λz : β. xyy : β → γ', n: '3', why: '(abst) on 2', f: 4 }, { close: 1 },
        { line: 'λy : α. λz : β. xyy : α → β → γ', n: '4', why: '(abst) on 3', f: 4 }], { s: 15 }) +
      searchBox('the search', frag(1, seq(616, 210, ['~goal:  ', '? : γ'], 15, { mark: { 0: 'a' } })) +
        frag(2, seq(616, 246, ['~only  ', 'x', '~  ends in  ', '^γ'], 14) + seq(616, 270, ['~it needs  ', '^α', '~, then  ', '^α'], 14) +
          seq(616, 300, ['y : α', '~: use it twice'], 14)) +
        frag(4, t(616, 350, 'z is never used, and that is fine', { s: 14, c: 'd' }))) +
      frag(5, ans(500, 450, 'λx : α → α → γ. λy : α. λz : β. xyy  :  (α → α → γ) → α → β → γ', 16, 'middle')) });

  add({ s: 6, d: 34, ti: 'W: (b), a chain of two', b: 'P6.W2, P6.T',
    tech: 'Same mechanics. In the search panel, y lights (ends in γ, needs α), then x lights (ends in α, needs α → γ), then an arrow points from x\'s socket back to the flag y: "y itself". The term y(xy) assembles from the outside in.',
    mo: ['The strip.', 'Flags x, y, z; the goal is γ.', 'Only y ends in γ: it needs an α. Only x ends in α: it needs an α → γ, which is y.', 'xy : α, y(xy) : γ.', 'Close z and y.', 'The answer: λx : (α → γ) → α. λy : α → γ. λz : β. y(xy).', 'In plain words: find what produces the atom, then work back.'],
    vo: "Again three flags, and a gamma to make. Only y gives a gamma, but it needs an alpha. Only x gives an alpha, and what x needs is exactly y. So the answer is y applied to x of y. In plain words: to make an atom, find what produces it, and work backwards to its inputs.",
    why: 'The method with a chain of two producers, which is the general case.',
    svg: () => tag(6) + strip(`(b)  find a term of type  ${T6B}`) + kit(3) +
      flags(80, 175, [{ flag: 'x : (α → γ) → α', n: 'a', f: 1 }, { flag: 'y : α → γ', n: 'b', f: 1 }, { flag: 'z : β', n: 'c', f: 1 },
        { line: 'xy : α', n: '1', why: '(appl) on a and b', f: 3 }, { line: 'y(xy) : γ', n: '2', why: '(appl) on b and 1', f: 3 }, { close: 1 },
        { line: 'λz : β. y(xy) : β → γ', n: '3', why: '(abst) on 2', f: 4 }, { close: 1 },
        { line: 'λy : α → γ. λz : β. y(xy) : (α → γ) → β → γ', n: '4', why: '(abst)', f: 4 }], { s: 15 }) +
      searchBox('the search', frag(1, seq(616, 210, ['~goal:  ', '? : γ'], 15, { mark: { 0: 'a' } })) +
        frag(2, seq(616, 246, ['~only  ', 'y', '~  ends in  ', '^γ', '~: needs an  ', '^α'], 14) +
          seq(616, 276, ['~only  ', 'x', '~  ends in  ', '^α', '~: needs an  ', '^α → γ'], 14) + seq(616, 306, ['~and that is  ', 'y', '~  itself'], 14))) +
      frag(5, ans(500, 448, 'λx : (α → γ) → α. λy : α → γ. λz : β. y(xy)  :  ((α → γ) → α) → (α → γ) → β → γ', 15, 'middle')) +
      banner(6, 'To make an atom, find what produces it, and work back to its inputs.') });

  /* ============ P7 · Inhabit it with what you're given ============ */
  const P7 = [['(a)', '(α → β) → α → γ', 'x : α → β → γ'], ['(b)', 'α → (α → β) → γ', 'x : α → β → α → γ'], ['(c)', '(α → γ) → (β → α) → γ', 'x : (β → γ) → γ']];
  add({ s: 7, d: 14, ti: "Q: inhabit it with what you're given", b: 'P7.Q',
    tech: Q + ' The given x of each part sits in a small slate tag beside its type.',
    mo: ['The question card: three types, each with a given x.', 'Try it. The ring counts 4, 3, 2, 1.'],
    vo: 'Problem seven. Now the context gives you an x to work with. Find a term of each type. Try it. [4 s]',
    why: 'Term finding with a context: x is the producer, and the flags supply its inputs.',
    svg: () => tag(7) + qcard('Find a term of each type, using the x you are given.',
      P7.map(([l, ty, cx], i) => { const y = 180 + i * 60; return t(140, y, l, { s: 18, c: 'd' }) + TY(190, y, ty, 22) + t(530, y, 'given', { s: 15, c: 'd' }) + L(590, y, cx, 22); }).join(''), 300) + pause('Try it.') });

  add({ s: 7, d: 32, ti: 'W: (a) and (b)', b: 'P7.W1',
    tech: 'Two columns. In each, the given x sits as a slate tag above the flags; the goal-search lighting picks x (it ends in γ), and its sockets fill from the flags, one flying term per input. Toolkit row "(appl)" glows.',
    mo: ['The strip.', '(a): flags y : α → β, z : α; x makes γ from an α (z) and a β (yz).', '(a): λy : α → β. λz : α. xz(yz).', '(b): flags y : α, z : α → β; x wants α, β, α: y, zy, y.', '(b): λy : α. λz : α → β. xy(zy)y.'],
    vo: 'In a, x makes the gamma from an alpha and a beta. z is the alpha, and y of z is the beta. That\'s S applied to x, in disguise. In b, x wants an alpha, a beta, and an alpha again. y twice, with z of y in the middle.',
    why: 'Two direct uses of the given x: its inputs are all buildable from the flags.',
    svg: () => tag(7) + strip('(a) (α → β) → α → γ,  x : α → β → γ     (b) α → (α → β) → γ,  x : α → β → α → γ') + kit(2) + line(490, 130, 490, 480, 'k') +
      t(40, 152, '(a)', { s: 16, c: 'd' }) + seq(80, 152, ['~given  ', 'x : α → β → γ'], 15) +
      flags(80, 200, [{ flag: 'y : α → β', n: 'a', f: 1 }, { flag: 'z : α', n: 'b', f: 1 },
        { line: 'xz : β → γ', n: '1', why: '(appl) on x and b', f: 1 }, { line: 'yz : β', n: '2', why: '(appl) on a and b', f: 1 },
        { line: 'xz(yz) : γ', n: '3', why: '(appl) on 1 and 2', f: 1 }], { s: 15 }) +
      frag(2, ans(70, 395, 'λy : α → β. λz : α. xz(yz)', 18) + jt(60, 432, 'x is used the way S would use it')) +
      t(510, 152, '(b)', { s: 16, c: 'd' }) + seq(550, 152, ['~given  ', 'x : α → β → α → γ'], 15) +
      flags(550, 200, [{ flag: 'y : α', n: 'a', f: 3 }, { flag: 'z : α → β', n: 'b', f: 3 },
        { line: 'xy : β → α → γ', n: '1', why: '(appl) on x and a', f: 3 }, { line: 'zy : β', n: '2', why: '(appl) on b and a', f: 3 },
        { line: 'xy(zy) : α → γ', n: '3', why: '(appl) on 1 and 2', f: 3 }, { line: 'xy(zy)y : γ', n: '4', why: '(appl) on 3 and a', f: 3 }], { s: 15 }) +
      frag(4, ans(540, 395, 'λy : α. λz : α → β. xy(zy)y', 18) + jt(530, 432, 'x wants an α, a β and an α: y, then zy, then y')) });

  add({ s: 7, d: 42, ti: 'W: (c), build the function x needs', b: 'P7.W2, P7.T',
    tech: 'The search panel tries y first: its path (y needs α, z needs β, no β) is drawn and fades red with a ✗. Then x lights: its socket is shaped like an arrow, β → γ, so a new flag u : β drops in and the small derivation under it builds the function. The finished λu flies into x\'s socket.',
    mo: ['The strip: the given x, and the goal γ.', 'Flags y : α → γ and z : β → α.','Try y: it needs an α; z makes one from a β, and there is none. ✗', 'Use x: it needs a β → γ, so raise a flag u : β and build one: λu : β. y(zu).', 'x(λu : β. y(zu)) : γ.', 'The answer: λy : α → γ. λz : β → α. x(λu : β. y(zu)).', 'In plain words: when the input you need is a function, build it with one more λ.'],
    vo: 'In c, y could make the gamma, but it needs an alpha, and that needs a beta we don\'t have. So use x instead. x wants a function from beta to gamma, and we can build one: take a beta u, turn it into an alpha with z, then into a gamma with y. In plain words: when the input you need is a function, build it with one more lambda.',
    why: 'The hardest search in the set: a dead end, then an input that has to be built.',
    svg: () => tag(7) + strip('(c)  (α → γ) → (β → α) → γ   with   x : (β → γ) → γ') + kit(3) +
      seq(40, 152, ['~given  ', 'x : (β → γ) → γ', '~      goal  ', '? : γ'], 15, { mark: { 0: 'a' } }) +
      flags(80, 200, [{ flag: 'y : α → γ', n: 'a', f: 1 }, { flag: 'z : β → α', n: 'b', f: 1 }, { flag: 'u : β', n: 'c', f: 3 },
        { line: 'zu : α', n: '1', why: '(appl) on b and c', f: 3 }, { line: 'y(zu) : γ', n: '2', why: '(appl) on a and 1', f: 3 }, { close: 1 },
        { line: 'λu : β. y(zu) : β → γ', n: '3', why: '(abst) on 2', f: 3 }, { line: 'x(λu : β. y(zu)) : γ', n: '4', why: '(appl) on x and 3', f: 4, c: 'g' }], { s: 15 }) +
      frag(2, box(600, 150, 376, 100, 'r', { fo: 0.06 }) + t(616, 176, 'try y first', { s: 14, c: 'r', w: 700 }) +
        t(616, 202, 'y needs an α; only z makes one,', { s: 14 }) + t(616, 226, 'and z needs a β: there is none', { s: 14 }) + no(940, 228, 20)) +
      frag(3, box(600, 270, 376, 100, 'g', { fo: 0.06 }) + t(616, 296, 'use x instead', { s: 14, c: 'g', w: 700 }) +
        t(616, 322, 'x needs a β → γ, a function,', { s: 14 }) + t(616, 346, 'so build one under a new flag u : β', { s: 14 })) +
      frag(5, ans(500, 450, 'λy : α → γ. λz : β → α. x(λu : β. y(zu))', 18, 'middle')) +
      banner(6, 'When the input you need is a function, build it with one more λ.') });

  /* ============ P8 · Thinning: two cases ============ */
  const THIN = 'Thinning: if Γ′ ⊆ Γ″ and Γ′ ⊢ M : σ, then Γ″ ⊢ M : σ';
  add({ s: 8, d: 24, ti: 'Q: Thinning, two cases', b: 'P8.Q',
    tech: Q + ' The three rule chips sit under the statement; the (abst) chip is dimmed with a grey ✓ ("done for you").',
    mo: ['The question card: Thinning, its plain reading, and the proof plan; (abst) done, (var) and (appl) to do.', 'Your turn. The ring counts 4, 3, 2, 1.'],
    vo: 'Problem eight. Thinning says that if a term has a type in some context, it keeps that type in any bigger context. The proof goes by induction on the derivation, and the lambda case is done for you. Do the variable case and the application case. Your turn. [4 s]',
    why: 'The first proof about the system itself, kept to its two short cases.',
    svg: () => tag(8) + qcard('Thinning',
      seq(485, 160, ['~if  ', 'Γ′ ⊆ Γ″', '~  and  ', 'Γ′ ⊢ M : σ', '~,  then  ', 'Γ″ ⊢ M : σ'], 21, { a: 'middle' }) +
      t(485, 196, 'adding declarations to a context never breaks a judgement', { a: 'middle', s: 16, c: 'd' }) +
      t(485, 226, 'Γ′ ⊆ Γ″: every declaration of Γ′ is also in Γ″, in the same order', { a: 'middle', s: 14, c: 'd' }) +
      seq(485, 275, ['~by induction on the derivation of  ', 'Γ′ ⊢ M : σ'], 17, { a: 'middle' }) +
      pill(250, 300, '(var): you', 'd', { s: 16 }) + pill(420, 300, '(appl): you', 'a', { s: 16 }) + pill(600, 300, '(abst): done', 'b', { s: 16, fo: 0.04 }) + check(760, 324, 'd', 20) +
      t(485, 385, 'Do the (var) and (appl) cases.', { a: 'middle', s: 18, w: 700 }), 370) + pause('Your turn.') });

  add({ s: 8, d: 28, ti: 'W: the (var) case', b: 'P8.W1',
    tech: 'The (var) Rule Stamp drops in on the left. On the right, the Γ′ shelf, then the longer Γ″ shelf slides in below; the x : σ tag on Γ′ flies down onto the same tag in Γ″ (amber outline on both). Then the conclusion lands in a green box. Toolkit row "(var)" glows.',
    mo: ['The last rule was (var): Γ′ ⊢ x : σ, because x : σ ∈ Γ′.', 'The tag x : σ on the Γ′ shelf.', 'Γ″ holds everything Γ′ holds: x : σ ∈ Γ″.', '(var) again: Γ″ ⊢ x : σ. No premisses, so no induction hypothesis needed.'],
    vo: 'If the last step was the variable rule, then x of type sigma is in the small context. Everything in the small context is in the big one too. So the variable rule gives the same judgement in the big context.',
    why: 'The base case: one lookup, carried over.',
    svg: () => tag(8) + strip(`${THIN}    (var) case`) + kit(1) +
      t(40, 155, 'the last rule was (var)', { s: 15, c: 'd', w: 700 }) +
      rule(230, 225, '(var)', [], 'Γ′ ⊢ x : σ', 'd', { s: 20, side: 'because  x : σ ∈ Γ′' }) +
      frag(1, shelf(560, 150, 180, ['y : ρ', ['x : σ', { c: 'a' }]], { title: 'Γ′' })) +
      frag(2, shelf(560, 270, 260, ['y : ρ', 'w : τ', ['x : σ', { c: 'a' }], 'v : α → β'], { title: 'Γ″, bigger' }) + arr(745, 232, 828, 380, 'a', { dash: 1 })) +
      frag(3, ans(80, 340, 'Γ″ ⊢ x : σ', 22) + jt(250, 340, 'by (var), since x : σ ∈ Γ″', 'g', 14) +
        jt(80, 400, 'no premisses, so no induction hypothesis is needed')) });

  add({ s: 8, d: 36, ti: 'W: the (appl) case', b: 'P8.W2, P8.T',
    tech: 'The (appl) Rule Stamp at the top. Below, its two premisses are copied with Γ′ turning into Γ″, and a green ✓ (the induction hypothesis) lands on each. Then the bar draws and the conclusion drops in, in a green box. The caption about (abst) fades in last. Toolkit rows "induction", then "(appl)" glow.',
    mo: ['The last rule was (appl): premisses Γ′ ⊢ M : σ → τ and Γ′ ⊢ N : σ.', 'Induction hypothesis: both premisses hold in Γ″. ✓ ✓', '(appl) in Γ″: Γ″ ⊢ MN : τ.', 'Why the hypothesis must hold for every bigger context: (abst) extends both.', 'In plain words: the rules only look things up in the context.'],
    vo: 'If the last step was the application rule, it had two premisses. By the induction hypothesis, both still hold in the big context. Apply the rule there, and you get the conclusion in the big context. In plain words: each rule only looks things up in the context, so extra declarations never get in the way.',
    why: 'The inductive case: the hypothesis on the premisses, then the same rule again.',
    svg: () => {
      const pa = 'Γ″ ⊢ M : σ → τ', pb = 'Γ″ ⊢ N : σ', s = 18, x0 = 330 - (W(pa, s) + 44 + W(pb, s)) / 2;
      return tag(8) + strip(`${THIN}    (appl) case`) + kit(2) +
        t(40, 155, 'the last rule was (appl)', { s: 15, c: 'a', w: 700 }) +
        rule(330, 245, '(appl)', ['Γ′ ⊢ M : σ → τ', 'Γ′ ⊢ N : σ'], 'Γ′ ⊢ MN : τ', 'a', { s }) +
        frag(1, L(x0, 337, pa, s) + L(x0 + W(pa, s) + 44, 337, pb, s) + check(x0 + W(pa, s) / 2, 310, 'g', 18) + check(x0 + W(pa, s) + 44 + W(pb, s) / 2, 310, 'g', 18) +
          t(600, 330, 'induction hypothesis:', { s: 14, c: 'g', w: 700 }) + t(600, 350, 'each premiss also holds in Γ″', { s: 14, c: 'g' })) +
        frag(2, line(166, 356, 494, 356, 'i', { sw: 1.6 }) + ans(330, 384, 'Γ″ ⊢ MN : τ', s, 'middle') + t(506, 372, '(appl)', { s: 16, c: 'a', w: 800 })) +
        frag(3, jt(80, 440, 'the (abst) case adds x : ρ to both contexts, so the hypothesis must hold for every bigger context')) +
        banner(4, 'The rules only look things up in the context, so extra declarations never get in the way.');
    } });

  /* ============ P9 · Uniqueness of Types ============ */
  const UNI = 'Uniqueness: if Γ ⊢ M : σ and Γ ⊢ M : τ, then σ ≡ τ    by induction on the shape of M';
  add({ s: 9, d: 24, ti: 'Q: Uniqueness of Types', b: 'P9.Q',
    tech: Q + ' Generation is the tool: three lines in a slate box, each starting with a term shape coloured like its rule.',
    mo: ['The question card: the statement, its plain reading, Generation, and the plan.', 'Try it. The ring counts 4, 3, 2, 1.'],
    vo: 'Last one, problem nine. Prove that in a given context, a term can\'t have two different types. You can use the generation lemma: the shape of a term tells you which rule made its type, and what the premisses were. Try it. [4 s]',
    why: 'The second proof: the shape of the term picks the rule, so the types cannot disagree.',
    svg: () => tag(9) + qcard('Uniqueness of Types',
      seq(485, 150, ['~if  ', 'Γ ⊢ M : σ', '~  and  ', 'Γ ⊢ M : τ', '~,  then  ', '^σ ≡ τ'], 21, { a: 'middle' }) +
      t(485, 182, 'in a fixed context, a term has at most one type', { a: 'middle', s: 16, c: 'd' }) +
      box(120, 202, 730, 150, 'k', { fo: 0.05 }) + t(136, 226, 'you may use Generation: the shape of a term tells you its rule, and the premisses', { s: 14, c: 's' }) +
      seq(146, 262, ['~if  ', 'Γ ⊢ x : σ', '~,  then  ', 'x : σ', '~  is in  ', 'Γ'], 16) +
      seq(146, 294, ['~if  ', 'Γ ⊢ MN : τ', '~,  then  ', 'Γ ⊢ M : ρ → τ', '~  and  ', 'Γ ⊢ N : ρ', '~  for some ρ'], 16) +
      seq(146, 326, ['~if  ', 'Γ ⊢ λx : ρ. M : σ', '~,  then  ', '^σ ≡ ρ → τ', '~  with  ', 'Γ, x : ρ ⊢ M : τ'], 16) +
      t(485, 395, 'Prove it by induction on the shape of M.', { a: 'middle', s: 18, w: 700 }), 370) + pause('Try it.') });

  add({ s: 9, d: 40, ti: 'W: variables and applications', b: 'P9.W1',
    tech: 'Left: the Context Shelf with one x tag; a second, ghost tag x : τ tries to join and merges into the first (a context has one declaration per variable). Right: Generation gives P two arrow badges; the induction-hypothesis ✓ makes them one badge, and the output halves light together. Toolkit row "induction" glows.',
    mo: ['The strip: the statement and the plan.', 'M is a variable x: Generation puts x : σ and x : τ in Γ.', 'A context declares x once, so σ ≡ τ. ✓', 'M is an application PQ: Generation gives P : ρ₁ → σ and P : ρ₂ → τ.', 'Induction hypothesis on P: ρ₁ → σ ≡ ρ₂ → τ.', 'Equal arrows have equal outputs: σ ≡ τ. ✓'],
    vo: 'If M is a variable, both types come from the context. But a context declares each variable only once, so they\'re the same type. If M is an application, generation gives P two arrow types. By the induction hypothesis on P, they\'re the same arrow. So their outputs match, and those outputs are sigma and tau.',
    why: 'The two short cases, side by side.',
    svg: () => tag(9) + strip(UNI) + kit(5) + line(490, 130, 490, 480, 'k') +
      seq(40, 155, ['~M is a variable  ', 'x'], 16) +
      frag(1, seq(60, 195, ['~Generation:  ', 'x : σ', '~  and  ', 'x : τ', '~  are in  ', 'Γ'], 15) +
        shelf(60, 218, 220, ['y : ρ', ['x : σ', { c: 'a' }], 'z : α'], { title: 'Γ' })) +
      frag(2, t(60, 382, 'a context declares x only once,', { s: 15 }) + t(60, 404, 'so the two are the same declaration', { s: 15 }) +
        ans(60, 448, 'σ ≡ τ', 20, undefined, true) + check(150, 450, 'g', 22)) +
      seq(510, 155, ['~M is an application  ', 'PQ'], 16) +
      frag(3, seq(530, 200, ['~Generation:  ', 'Γ ⊢ P : ρ₁ → σ'], 15) + seq(530, 228, ['~and also     ', 'Γ ⊢ P : ρ₂ → τ'], 15)) +
      frag(4, t(530, 280, 'induction hypothesis on P:', { s: 15, c: 'g' }) + TY(530, 312, 'ρ₁ → σ  ≡  ρ₂ → τ', 18)) +
      frag(5, t(530, 365, 'equal arrows have equal outputs', { s: 15 }) + ans(530, 410, 'σ ≡ τ', 20, undefined, true) + check(620, 412, 'g', 22)) });

  add({ s: 9, d: 42, ti: 'W: abstractions', b: 'P9.W2, P9.T',
    tech: 'Generation, twice, as two badge pairs; the ρ written in the term is highlighted and drops into both input halves. The body\'s two types meet under the induction hypothesis (in the extended context, shown as a shelf tag Γ, x : ρ). The chain σ ≡ ρ → σ′ ≡ ρ → τ′ ≡ τ lands in green. Right: the why-every-context note, then the grey Curry-style contrast.',
    mo: ['M is an abstraction λx : ρ. P.', 'Generation, twice: σ ≡ ρ → σ′ and τ ≡ ρ → τ′, with P typed in Γ, x : ρ.', 'The input ρ is written in the term, so both start with ρ.', 'Induction hypothesis on P, in the context Γ, x : ρ: σ′ ≡ τ′.', 'So σ ≡ τ. ✓', 'Without the annotations, λx. x has many types.', 'In plain words: Church-style terms carry their types with them.'],
    vo: 'If M is a lambda, its input type is written right there in the term, so both types start with rho. Generation gives two types for the body, in the context extended with x, and the induction hypothesis says those agree. Same input, same output: the same type. In plain words: Church-style terms carry their types with them, so the type is never in doubt.',
    why: 'The case that explains the result: the annotation fixes the input type.',
    svg: () => tag(9) + strip(UNI) + kit(5) +
      seq(40, 155, ['~M is an abstraction  ', 'λx : ρ. P'], 16) +
      frag(1, seq(60, 205, ['~Generation:  ', '^σ ≡ ρ → σ′', '~  with  ', 'Γ, x : ρ ⊢ P : σ′'], 17) +
        seq(60, 240, ['~and also    ', '^τ ≡ ρ → τ′', '~  with  ', 'Γ, x : ρ ⊢ P : τ′'], 17)) +
      frag(2, t(60, 285, 'the input ρ is written in the term, so both types start with ρ', { s: 14, c: 'd' })) +
      frag(3, seq(60, 325, ['~induction hypothesis on P, in  ', 'Γ, x : ρ', '~:'], 15) + TY(60, 360, 'σ′ ≡ τ′', 20) +
        box(580, 180, 396, 96, 'k', { fo: 0.05 }) + t(596, 206, 'why every context?', { s: 14, c: 'v', w: 700 }) +
        t(596, 230, 'P is typed in Γ, x : ρ, a bigger context,', { s: 14 }) + t(596, 252, 'so the hypothesis must hold there too', { s: 14 })) +
      frag(4, ans(60, 418, 'σ ≡ ρ → σ′ ≡ ρ → τ′ ≡ τ', 20, undefined, true) + check(385, 420, 'g', 22)) +
      frag(5, box(580, 300, 396, 90, 'k', { fo: 0.05 }) + t(596, 326, 'without the annotations', { s: 14, c: 'd', w: 700 }) +
        L(596, 362, 'λx. x', 18) + seq(660, 362, ['~ has type  ', '^α → α', '~,  ', '^β → β', '~, …'], 16)) +
      banner(6, 'Church-style terms carry their types with them, so the type is never in doubt.') });

  /* ============ S10 · Outro ============ */
  add({ s: 10, d: 20, ti: 'Nine answers', b: 'S10',
    tech: 'The nine green answer boxes from the work frames shrink into a 3 × 3 grid, each ticking ✓ in turn. Then the line, then the title card with the ring as its logo (holds ~1.5 s).',
    mo: ['Nine ticks.', 'If one tripped you up, go back to its four seconds and try again.', 'Title card: Pause and Type.'],
    vo: "That's all nine. If one tripped you up, go back to its four seconds and try it again before watching the answer.",
    why: 'Closes on the habit the video is built around.',
    svg: () => [...Array(9)].map((_, i) => { const x = 200 + (i % 3) * 210, y = 70 + Math.floor(i / 3) * 72;
      return box(x, y, 180, 56, 'g', { fo: 0.1 }) + t(x + 72, y + 35, `Problem ${i + 1}`, { a: 'middle', s: 15 }) + t(x + 152, y + 36, '✓', { a: 'middle', s: 20, c: 'g', w: 800 }); }).join('') +
      frag(1, t(500, 330, 'Tripped up? Go back to its four seconds and try again.', { a: 'middle', s: 19, c: 'd' })) +
      frag(2, ring(280, 436, 4, { r: 24 }) + t(510, 452, 'Pause and Type', { a: 'middle', s: 46, w: 800 })) });

  let acc = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = acc; acc += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: acc };
})(typeof window !== 'undefined' ? window : globalThis);
