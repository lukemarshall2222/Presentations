/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   svg: () => sketch in a 1000 x 562.5 viewBox */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, stamp, card, idcard, check, strike, g,
    term, spark, tree, sub, pieces, gear, ledger, diamond, snake, balloon, plot, note, lens, brace } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What a function is made of', fam: 'fn' },
    { id: 'S2', name: 'Stripping it down: λ-terms', fam: 'tm' },
    { id: 'S3', name: 'Free and bound', fam: 'bd' },
    { id: 'S4', name: 'Renaming: α-conversion', fam: 'al' },
    { id: 'S5', name: 'Substitution, done properly', fam: 'sb' },
    { id: 'S6', name: 'β-reduction: computing', fam: 'be' },
    { id: 'S7', name: 'Normal forms and confluence', fam: 'nf' },
    { id: 'S8', name: 'Every function has a fixed point', fam: 'fx' },
    { id: 'S9', name: 'The Ledger, and the wider world', fam: 'lg' },
    { id: 'S10', name: 'Outro', fam: 'in' },
  ];

  const HERO = '(λx. (λy. yx)z)v';   // the book's Example 1.8.2; outcome zv
  const OMEGA = '(λx. xx)(λx. xx)';
  const FROM_EX = (x, y, a = 'end') => t(x, y, 'from the exercises', { a, s: 12, c: 'd', it: 1 });

  // the full ledger (book §1.11), used in S9 and S10
  const GOOD = ['abstraction, application and β capture\nhow functions behave', 'variable binding handled cleanly', 'substitution made rigorous',
    'conversion: "equal by calculation"', 'normal forms as outcomes', 'confluence (Church–Rosser)', 'outcomes are unique', 'fixed points solve recursion', 'Turing-complete'];
  const BAD = ['self-application (xx, MM) is allowed', 'normal forms are not guaranteed:\ninfinite computations', 'every term has a fixed point'];

  // "apply f, k times": dots joined by k hops
  const hops = (x, y, k) => {
    let s = '';
    for (let j = 0; j < k; j++) s += `<path d="M${x + j * 60 + 7} ${y - 4} q23 -24 46 0" fill="none" stroke="#5fd3e0" stroke-width="2"/><polygon points="${x + j * 60 + 53},${y - 4} ${x + j * 60 + 43},${y - 9} ${x + j * 60 + 46},${y + 1}" fill="#5fd3e0"/>`;
    for (let j = 0; j <= k; j++) s += `<circle cx="${x + j * 60}" cy="${y}" r="5" fill="#ebe7e0"/>`;
    return s + t(x - 18, y + 5, 'x', { a: 'end', s: 13, c: 'd', m: 1 });
  };

  const F = [];
  const add = f => F.push(f);

  /* ============ S0 · Cold open ============ */
  add({ s: 0, d: 22, ti: 'A function, given an input', b: 'S0.1a',
    tech: 'Glyph-per-cell mono text (term helper) so the 3 can physically fly from the argument into the hole x left behind: animate a clone of "3" along an arc, while the λx. and the parentheses fade. Ding SFX on 10.',
    mo: ['Empty dark frame; a cursor blinks.', 'The line (λx. x² + 1)(3) types itself.', 'The 3 flies into the hole where x was: 3² + 1.', 'It settles to 10, with a soft ding.'],
    vo: 'Here\'s a function being given an input. Swap the input in where the variable was, and you get an answer: three squared plus one. Ten.',
    why: 'Opens on something every viewer already understands, written in the notation of the whole video. The binding wire is already there, quietly, before anyone explains it.',
    svg: () => `<rect x="470" y="140" width="4" height="44" fill="#ebe7e0" opacity=".7"/>` +
      frag(1, `<rect x="0" y="100" width="1000" height="120" fill="#111318"/>` + term(500, 190, '(λx. x² + 1)(3)', { s: 52, a: 'middle' })) +
      frag(2, `<path d="M${term.at(500, '(λx. x² + 1)(3)', 13, 52, 'middle')} 140 Q600 40 ${term.at(500, '(λx. x² + 1)(3)', 5, 52, 'middle')} 128" fill="none" stroke="#ffbf5e" stroke-width="2.5" stroke-dasharray="6 6"/>` +
        arr(500, 225, 500, 275, 'd') + term(500, 340, '3² + 1', { s: 52, a: 'middle', mark: { 0: 'a' } })) +
      frag(3, arr(500, 375, 500, 420, 'd') + t(500, 500, '10', { a: 'middle', s: 72, c: 'g', w: 800, m: 1 }) + check(570, 480, 'g', 30)) });

  add({ s: 0, d: 25, ti: 'The term that never finishes', b: 'S0.1b',
    tech: 'Same swap animation as F01. The right half is copied twice, into both x holes of the left half\'s body. After the swap, cross-fade to an identical line and tick the counter. From step 3 the counter spins on a loop while the line just flickers.',
    mo: ['A second line, built from nothing but λs, letters and brackets: (λx. xx)(λx. xx).', 'The same swap runs: the right half flies into both holes of the left half\'s body.', 'Out comes the identical term. A step counter reads 1.', 'Again, and again: the counter spins, the line never changes. A small snake curls beside it.'],
    vo: 'Here\'s another, written in the same language, using nothing but functions. Do the same swap, and you get back exactly what you started with. Do it again. And again. Forever.',
    why: 'The second half of the hook: the same rule that computed 10 can also run forever. It seeds the Loopers and the Ledger\'s red column before either has a name.',
    svg: () => term(500, 150, OMEGA, { s: 46, a: 'middle' }) +
      frag(1, [5, 6].map(i => `<path d="M${term.at(500, OMEGA, 12, 46, 'middle')} 165 Q${(term.at(500, OMEGA, i, 46, 'middle') + term.at(500, OMEGA, 12, 46, 'middle')) / 2} ${i === 5 ? 245 : 225} ${term.at(500, OMEGA, i, 46, 'middle')} 165" fill="none" stroke="#ffbf5e" stroke-width="2.5" stroke-dasharray="6 6"/>`).join('') +
        t(500, 270, 'the argument goes into both holes', { a: 'middle', s: 15, c: 'a' })) +
      frag(2, t(140, 345, '→β', { s: 26, c: 'd', m: 1 }) + term(530, 350, OMEGA, { s: 46, a: 'middle' }) + pill(830, 400, 'step 1', 'd', { s: 15 })) +
      frag(3, t(500, 450, '→β  →β  →β  →β  …', { a: 'middle', s: 24, c: 'r', m: 1 }) + pill(800, 470, 'step 1,048,576', 'r', { s: 15 }) + snake(160, 480, { r: 34, l: 'never finishes' })) });

  add({ s: 0, d: 25, ti: 'Three pieces, and a ledger', b: 'S0.2',
    tech: 'The pieces are the motif that returns in S2.1 and the outro: build them once as a component (pieces helper). The gear rotates slowly whenever β is mentioned. The Ledger is a persistent card: in later frames it slides in from the right edge.',
    mo: ['Dark frame.', 'Three cards drop in: abstraction, application, variable.', 'The β gear turns beside them. Caption: small enough to fit on a card; powerful enough to compute anything computable.', 'The Ledger appears: what we gained, what went wrong. A question mark in each column.'],
    vo: 'This is the lambda calculus: one kind of thing, functions, built two ways and run by one rule. It\'s small enough to fit on a card, and powerful enough to compute anything a computer can. Let\'s build it from scratch, see what it guarantees, and see what goes wrong, because what goes wrong is the reason types exist.',
    why: 'States the promise and the shape of the video. The Ledger gives the viewer a running scorecard, so every later section ends by adding to it.',
    svg: () => pieces(160, 50, { f: [1, 1, 1, 2] }) +
      frag(2, t(500, 240, 'fits on a card · computes anything computable', { a: 'middle', s: 18, c: 'd' })) +
      frag(3, ledger(200, 290, 600, 230, [], [], {}) + t(350, 420, '?', { a: 'middle', s: 64, c: 'g', w: 800 }) + t(650, 420, '?', { a: 'middle', s: 64, c: 'r', w: 800 })) });

  /* ============ S1 · What a function is made of ============ */
  add({ s: 1, d: 30, ti: 'From expression to function', b: 'S1.1',
    tech: 'The dial is a simple SVG knob; turning it to 3 updates the output with a number tween. The λx. slides in from the left and pushes the expression right. Wires stay off until λx. arrives, then the binding wire draws on.',
    mo: ['x² + 1 on its own, with a dial on x.', 'The dial turns to 3; the output reads 10.', 'A blue λx. slides in front: λx. x² + 1, "the function mapping x to x² + 1". Its binding wire draws on.', 'Two cards: x² is a number (the square of some fixed x); λx. x² is a function.'],
    vo: 'An expression like x squared plus one tells you how to get an output from an input. Put a lambda x in front, and it becomes the function itself: the function mapping x to x squared plus one. The lambda says x isn\'t a particular value here. It\'s a placeholder for whatever comes in.',
    why: 'The book\'s §1.1–1.2 starting point. The number-versus-function distinction (Remark 1.2.2) is subtle and worth one card, because the rest of the chapter depends on telling them apart.',
    svg: () => term(560, 110, 'x² + 1', { s: 44, a: 'middle', wires: false }) +
      `<circle cx="300" cy="95" r="34" fill="#1b1f27" stroke="#8b919c" stroke-width="2"/><line x1="300" y1="95" x2="300" y2="66" stroke="#ebe7e0" stroke-width="3" stroke-linecap="round"/>` + t(300, 150, 'x', { a: 'middle', s: 16, c: 'd', m: 1 }) +
      frag(1, `<line x1="300" y1="95" x2="326" y2="80" stroke="#ffbf5e" stroke-width="3" stroke-linecap="round"/>` + t(300, 178, 'x = 3', { a: 'middle', s: 15, c: 'a', m: 1 }) +
        arr(660, 96, 720, 96, 'd') + t(740, 112, '10', { s: 40, c: 'g', w: 800, m: 1 })) +
      frag(2, term(500, 270, 'λx. x² + 1', { s: 44, a: 'middle' }) + t(500, 315, 'the function mapping x to x² + 1', { a: 'middle', s: 17, c: 'b' })) +
      frag(3, box(110, 370, 360, 150, 'p', { fo: 0.06 }) + term(290, 425, 'x²', { s: 36, a: 'middle', wires: false }) + t(290, 470, 'a number:', { a: 'middle', s: 15, c: 'p', w: 700 }) + t(290, 493, 'the square of some fixed x', { a: 'middle', s: 15, c: 'd' }) +
        box(530, 370, 360, 150, 'b', { fo: 0.06 }) + term(710, 425, 'λx. x²', { s: 36, a: 'middle' }) + t(710, 470, 'a function:', { a: 'middle', s: 15, c: 'b', w: 700 }) + t(710, 493, 'give it any x, get x²', { a: 'middle', s: 15, c: 'd' })) });

  add({ s: 1, d: 35, ti: 'Two ways to build, one way to compute', b: 'S1.2',
    tech: 'Three cards in the pieces style. The β card\'s example uses M[x := N], read aloud as "M with N in place of x". The example strip types in line by line; each →β arrow pulses amber as the gear ticks once.',
    mo: ['Card: Abstraction. From a term M and a variable x, build λx. M.', 'Card: Application. From terms M and N, build M N.', 'The β gear card: (λx. M)N becomes M[x := N], "M with N in place of x".', 'Three examples stream in: a constant function, a function as an input, and sin minus cos.'],
    vo: 'That gives us two ways to build things. Abstraction: from an expression and a variable, make a function. Application: put a function next to an argument. And one way to compute, called beta-reduction: a function applied to an argument becomes its body, with the argument in place of the variable. Functions can even be the inputs.',
    why: 'The whole calculus on one slide (the book\'s "two construction principles and one evaluation rule"). The examples show constant functions and functions-as-arguments early, so neither surprises later.',
    svg: () => card(30, 30, 300, 170, 'Abstraction', [], 'b') + t(46, 90, 'from M and x, build', { s: 15, c: 'd' }) + term(180, 160, 'λx. M', { s: 38, a: 'middle', wires: false, hues: 1 }) +
      frag(1, card(350, 30, 300, 170, 'Application', [], 'a') + t(366, 90, 'from M and N, build', { s: 15, c: 'd' }) + term(500, 160, 'M N', { s: 38, a: 'middle' })) +
      frag(2, card(670, 30, 300, 170, 'β-reduction', [], 'g') + gear(930, 62, 22, 'g') + term(820, 120, '(λx. M)N', { s: 26, a: 'middle', wires: false, hues: 1 }) + t(820, 146, '↓', { a: 'middle', s: 20, c: 'g' }) +
        term(820, 180, 'M[x := N]', { s: 26, a: 'middle', wires: false })) +
      frag(3, term(80, 280, '(λy. 5)(3)  →β  5', { s: 22, mark: { 12: 'g', 13: 'g' } }) + t(940, 280, 'a constant function', { a: 'end', s: 15, c: 'd' }) +
        term(80, 345, '(λx. x)(λy. y)  →β  λy. y', { s: 22, mark: { 16: 'g', 17: 'g' } }) + t(940, 345, 'a function as the input', { a: 'end', s: 15, c: 'd' }) +
        term(80, 410, '(λx. sin x − cos x)(3 + 5)', { s: 22 }) + term(140, 470, '→β  sin(3 + 5) − cos(3 + 5)', { s: 22, mark: { 0: 'g', 1: 'g' } }) + t(940, 470, 'ordinary maths still works', { a: 'end', s: 15, c: 'd' })) });

  add({ s: 1, d: 25, ti: '"Application" doesn\'t run anything', b: 'S1.2 (Remark 1.2.5)',
    tech: 'The gear sits still and grey until step 2, then turns once and goes green. The √7 drops out of the gear.',
    mo: ['(λx. √x)(7): the call has been built. Nothing has happened yet.', 'A still, grey gear above it. Caption: "application" only means writing a function next to its argument.', 'The gear turns: only now does √7 appear, labelled "the answer comes from β-reduction".'],
    vo: 'Careful with one word. Applying a function, here, just means writing it next to its argument. That builds a new expression, and nothing happens yet. The answer only appears when we reduce.',
    why: 'The book flags "application" as deceptive. Making the distinction visual now saves confusion in S6, where reduction can happen in many places at once.',
    svg: () => term(500, 300, '(λx. √x)(7)', { s: 56, a: 'middle' }) + t(500, 360, 'application: built, not run', { a: 'middle', s: 17, c: 'a' }) +
      frag(1, gear(500, 110, 48, 'd') + t(500, 190, '"application" = writing a function next to its argument', { a: 'middle', s: 16, c: 'd' })) +
      frag(2, gear(500, 110, 48, 'g') + arr(500, 380, 500, 430, 'g') + t(500, 500, '√7', { a: 'middle', s: 56, c: 'g', w: 800, m: 1 }) + t(640, 490, 'the answer comes\nfrom β-reduction', { s: 15, c: 'g' })) });

  add({ s: 1, d: 30, ti: 'One argument at a time', b: 'S1.3',
    tech: 'The pair-taking version morphs into the curried version: (x, y) splits into two λs. Left column: two β steps, each consuming one argument. Right column: stop after one and the result is still a function.',
    mo: ['λ(x, y). x² + y takes a pair.', 'It morphs into λx. (λy. x² + y): a function that returns a function.', 'Feed 3, then 5: two β steps, ending at 3² + 5.', 'Feed only 3 and stop: λy. 3² + y is a perfectly good function. Caption: Curry; the idea is already in Schönfinkel (1924).'],
    vo: 'What about functions of two arguments? Take one argument at a time. The function takes x, and returns a function that takes y. Give it three and then five, and you get three squared plus five. Give it only three, and you get a function still waiting for y. This trick is called currying, after Haskell Curry, though Schönfinkel had the idea first.',
    why: 'Justifies the book\'s choice to use only one-argument functions (Remark 1.2.6), and introduces partial application, which programmers recognise.',
    svg: () => term(500, 70, 'λ(x, y). x² + y', { s: 34, a: 'middle', wires: false }) + t(500, 105, 'takes a pair', { a: 'middle', s: 15, c: 'd' }) +
      frag(1, term(500, 185, 'λx. (λy. x² + y)', { s: 34, a: 'middle' }) + t(500, 220, 'a function that returns a function', { a: 'middle', s: 15, c: 'b' })) +
      frag(2, box(30, 250, 450, 270, 'k', { fo: 0.04 }) + t(50, 280, 'give it 3, then 5', { s: 15, c: 'd', w: 700 }) +
        term(50, 330, '(λx. λy. x² + y)(3)(5)', { s: 21 }) + term(50, 400, '→β (λy. 3² + y)(5)', { s: 21 }) + term(50, 470, '→β 3² + 5', { s: 21, mark: { 3: 'g', 4: 'g', 6: 'g', 8: 'g' } })) +
      frag(3, box(520, 250, 450, 270, 'b', { fo: 0.04 }) + t(540, 280, 'give it only 3, and stop', { s: 15, c: 'd', w: 700 }) +
        term(540, 330, '(λx. λy. x² + y)(3)', { s: 21 }) + term(540, 400, '→β λy. 3² + y', { s: 21 }) + t(540, 455, 'still a function, waiting for y', { s: 15, c: 'b' }) +
        t(540, 500, 'Curry; already in Schönfinkel (1924)', { s: 13, c: 'd', it: 1 })) });

  add({ s: 1, d: 15, ti: 'A loose end', b: 'S1.4',
    tech: 'xx appears huge with both wires dangling. The pin is a small red pushpin that carries a card to the Ledger\'s red column (the Ledger slides in from the right).',
    mo: ['xx (something applied to itself) and y(λu. u): nothing in the rules forbids them.', 'A red ? pins xx to the Ledger\'s red column, labelled "parked".'],
    vo: 'Notice that nothing stops us writing x applied to itself. For now, we\'ll treat it like any other expression. But remember it.',
    why: 'The book\'s Remark 1.2.2(1) parks self-application without comment. Pinning it now makes the payoff in S8 (fixed points) feel earned.',
    svg: () => term(280, 250, 'xx', { s: 110, a: 'middle' }) + term(280, 380, 'y(λu. u)', { s: 34, a: 'middle' }) + t(280, 450, 'allowed by the rules', { a: 'middle', s: 16, c: 'd' }) +
      frag(1, ledger(540, 120, 420, 230, [], [['? xx: self-application\n   (parked for now)', null]], { s: 14 })) });

  /* ============ S2 · Stripping it down ============ */
  add({ s: 2, d: 20, ti: 'Throw away the numbers', b: 'S2.1',
    tech: 'The pile is ordinary maths in paper grey. At step 1 it greys further and falls off the bottom edge with gravity and slight rotation. At step 2 the three pieces and the gear rise from below.',
    mo: ['A pile of familiar maths: x² + 1, sin, +, 3, √7, ×.', 'It greys out and falls away.', 'What remains: variables, abstraction, application, and β.'],
    vo: 'To study functions in their purest form, the lambda calculus throws away numbers, arithmetic, everything except functions themselves. What\'s left: variables, the two ways to build, and the one rule.',
    why: 'Marks the move from informal functions to the formal system (§1.3). Viewers should feel how little is left.',
    svg: () => fragOut(1, [['x² + 1', 200, 120, -8], ['sin(π)', 420, 90, 5], ['+', 600, 140, 0], ['3', 760, 100, -4], ['√7', 300, 210, 6], ['×', 520, 220, -10], ['10', 700, 230, 3], ['cos', 850, 200, -6]]
      .map(([s, x, y, r]) => t(x, y, s, { a: 'middle', s: 38, c: 'p', m: 1, r, w: 600 })).join('')) +
      frag(1, `<g opacity=".18">${[['x² + 1', 200, 520, 28], ['sin(π)', 430, 540, -20], ['3', 760, 530, 40], ['√7', 620, 548, 12]]
        .map(([s, x, y, r]) => t(x, y, s, { a: 'middle', s: 34, c: 'p', m: 1, r })).join('')}</g>`) +
      frag(2, pieces(160, 230, {})) });

  add({ s: 2, d: 30, ti: 'The grammar', b: 'S2.2',
    tech: 'Definition 1.3.2 as three cards, then they collapse (scale down and slide together) into the one-line abstract syntax. Examples pop in grouped by their final construction step, each with wires on.',
    mo: ['Card 1: a variable is a term.', 'Cards 2 and 3: if M and N are terms, (MN) is a term; if u is a variable and M a term, (λu. M) is a term.', 'A stamp: and nothing else.', 'They collapse into one line: Λ = V | (ΛΛ) | (λV. Λ).', 'Examples pop in, grouped by their last construction step.'],
    vo: 'Here is the entire language. A variable is a term. Two terms side by side make a term. And lambda, a variable, dot, a term, makes a term. Nothing else is a term. Written as a grammar, it\'s one line.',
    why: 'The inductive definition is the formal heart of the section; the one-line grammar is what viewers should remember.',
    svg: () => card(30, 30, 300, 120, '1 · Variable', [], 'd') + t(46, 90, 'if u is a variable,', { s: 15, c: 'd' }) + t(46, 118, 'u is a term', { s: 18, c: 'i', w: 600 }) +
      frag(1, card(350, 30, 300, 120, '2 · Application', [], 'a') + t(366, 90, 'if M and N are terms,', { s: 15, c: 'd' }) + t(366, 118, '(MN) is a term', { s: 18, c: 'i', w: 600, m: 1 }) +
        card(670, 30, 300, 120, '3 · Abstraction', [], 'b') + t(686, 90, 'if u is a variable and M a term,', { s: 15, c: 'd' }) + t(686, 118, '(λu. M) is a term', { s: 18, c: 'i', w: 600, m: 1 })) +
      frag(2, stamp(500, 190, 'AND NOTHING ELSE', 'a', { s: 16, r: -4 })) +
      frag(3, t(500, 268, 'Λ = V | (ΛΛ) | (λV. Λ)', { a: 'middle', s: 40, w: 700, m: 1 })) +
      frag(4, t(60, 330, 'variable', { s: 15, c: 'd', w: 700 }) + term(60, 380, 'x', { s: 26 }) + term(110, 380, 'y', { s: 26 }) + term(160, 380, 'z', { s: 26 }) +
        t(300, 330, 'application last', { s: 15, c: 'a', w: 700 }) + term(300, 380, '(xx)', { s: 26 }) + term(300, 440, '(x(xz))', { s: 26 }) + term(300, 500, '((λx. x)(λx. x))', { s: 22 }) +
        t(650, 330, 'abstraction last', { s: 15, c: 'b', w: 700 }) + term(650, 380, '(λx. (xz))', { s: 26 }) + term(650, 440, '(λy. (λz. x))', { s: 26 }) + term(650, 500, '(λx. (λx. (xx)))', { s: 22 })) });

  add({ s: 2, d: 15, ti: 'Meet the λ-calculus', b: 'S2.2 (ID card)',
    tech: 'A trading-card style ID card flips in (rotateY). The sticky note slaps on afterwards. Keep the "why λ" line hedged: the book itself says it is not clear.',
    mo: ['The ID card flips in.', 'A sticky note: why λ? Nobody is quite sure.'],
    vo: 'The lambda calculus was invented by Alonzo Church in the nineteen-thirties, as a foundation for mathematics, and to pin down which functions can be computed at all. Why the letter lambda? Even the historians aren\'t sure.',
    why: 'A short human beat between definitions, with the history the book gives (Remark 1.3.1).',
    svg: () => idcard(130, 40, 1, { name: 'λ-calculus', fam: 'model of computation', fc: 'b',
      rows: [['INVENTOR', 'Alonzo Church, 1930s'], ['AIM', 'a formal foundation for mathematics,\nand a precise account of what is computable'], ['PIECES', 'variables · abstraction · application · β']] }) +
      frag(1, note(650, 150, 290, 'Why λ?\nNobody is quite sure.\n(Cardone & Hindley, 2009)', { s: 17, r: 3 })) });

  add({ s: 2, d: 35, ti: 'Terms are trees', b: 'S2.3',
    tech: 'The tree grows from the root, node by node. Subtrees light up one at a time with a dashed glow (the A-key view shows them all at once). The binder label inside the λ node gets a red ✗ to show it is not a subterm. The hero tree is built with the same component and stays for S3.',
    mo: ['y(λx. (xz)) unfolds into its tree: a, y, λx, a, x, z (the book\'s Fig. 1.1).', 'Subtrees light up in turn: the subterms. Six of them, counting the term itself.', 'The x written inside the λ node does not light up: it is a label, not a subterm.', 'The hero term (λx. (λy. yx)z)v builds its own tree beside it.'],
    vo: 'Every term has a shape, and it\'s a tree. Application nodes have two children, lambda nodes have one, and variables are the leaves. The pieces of a term, its subterms, are exactly the subtrees. One catch: the x written inside a lambda node is a label, not a subterm. Here\'s a second tree we\'ll keep coming back to.',
    why: 'Trees make every later idea (free and bound, substitution, reduction) visual. The hero term gets introduced here so it is familiar by S6.',
    svg: () => term(230, 70, 'y(λx. (xz))', { s: 26, a: 'middle' }) + tree(230, 140, 'y(λx. (xz))', { a: 'middle', dx: 70, dy: 70 }) +
      frag(1, tree(230, 140, 'y(λx. (xz))', { a: 'middle', dx: 70, dy: 70, only: 'hl', hl: { 2: 'a', 3: 'g' } }) +
        t(230, 430, 'subterms: y(λx.(xz)) · y · λx.(xz) · xz · x · z', { a: 'middle', s: 14, c: 'a', m: 1 })) +
      frag(2, t(330, 222, '✗', { s: 24, c: 'r', w: 800 }) + t(360, 214, 'a label,', { s: 13, c: 'r' }) + t(360, 232, 'not a subterm', { s: 13, c: 'r' })) +
      frag(3, line(500, 40, 500, 520, 'k', { dash: 1 }) + term(760, 70, HERO, { s: 26, a: 'middle' }) + tree(760, 120, HERO, { a: 'middle', dx: 62, dy: 58 }) +
        t(760, 520, 'the hero term', { a: 'middle', s: 15, c: 'd', w: 700 })) });

  add({ s: 2, d: 30, ti: 'Fewer parentheses, and a trap', b: 'S2.4',
    tech: 'Run Exercise 1.1(b) through the four conventions; each rule removes its parentheses with a quick "pop". The trap shows two small trees: the correct reading (green ✓) and the tempting wrong one (red ✗).',
    mo: ['A fully bracketed term: ((λx. (λy. (λz. (z((xy)z)))))(λu. u)).', 'Rules 1 and 2: drop the outermost brackets; application associates left, so MNL means ((MN)L).', 'Rules 3 and 4: application binds tighter than λ; nested λs merge. Result: (λxyz. z(xyz))(λu. u).', 'The trap: λy. y(xy) means λy. (y(xy)), not (λy. y)(xy). Two trees, ✓ and ✗.'],
    vo: 'Fully bracketed terms are hard to read, so there are four shortcuts. Drop the outer brackets. Application groups to the left. Application binds tighter than lambda. And nested lambdas merge into one. These save ink, but they\'re treacherous. When in doubt, draw the tree.',
    why: 'The conventions are needed to read every later term on screen; the trap (from Notation 1.3.10) is the one that bites.',
    svg: () => term(500, 70, '((λx. (λy. (λz. (z((xy)z)))))(λu. u))', { s: 21, a: 'middle', wires: false, hues: 1 }) +
      frag(1, pill(40, 100, '1 · drop outer brackets', 'd', { s: 13 }) + pill(260, 100, '2 · MNL = ((MN)L)', 'a', { s: 13 })) +
      frag(2, pill(450, 100, '3 · application before λ', 'a', { s: 13 }) + pill(690, 100, '4 · λxy. M = λx. (λy. M)', 'b', { s: 13 }) +
        term(500, 190, '(λxyz. z(xyz))(λu. u)', { s: 30, a: 'middle' })) +
      frag(3, line(40, 230, 960, 230, 'k', { dash: 1 }) + term(500, 280, 'λy. y(xy)', { s: 30, a: 'middle' }) +
        tree(260, 330, 'λy. (y(xy))', { a: 'middle', dx: 56, dy: 52, r: 15 }) + t(260, 530, 'λy. (y(xy))  ✓', { a: 'middle', s: 16, c: 'g', w: 700, m: 1 }) +
        tree(740, 330, '(λy. y)(xy)', { a: 'middle', dx: 56, dy: 52, r: 15 }) + t(740, 530, '(λy. y)(xy)  ✗', { a: 'middle', s: 16, c: 'r', w: 700, m: 1 })) });

  /* ============ S3 · Free and bound ============ */
  add({ s: 3, d: 30, ti: 'Same letter, different jobs', b: 'S3.1',
    tech: 'Tags fade in under each glyph, aligned with term.at. Then the binding wires draw on with DrawSVG: the bound x arcs up to its binder; the free x and y get dangling dashed stubs.',
    mo: ['x(λx. xy), large, without wires.', 'Tags under each variable: free, binding, bound, free.', 'Binding wires draw on: the bound x arcs to its binder; the free x and y dangle.'],
    vo: 'Look at this term. The same letter x plays three different roles. The first x is free: nothing binds it. The x right after the lambda is binding. The x inside is bound, tied to that lambda. And y is free. From now on, each binder gets its own colour, and a wire to every variable it binds.',
    why: 'Introduces the Binding Wires motif on the book\'s own example (§1.4), the one where one letter is both free and bound.',
    svg: () => {
      const s = 'x(λx. xy)', S = 70, X = 500;
      const tag = (i, l, c) => line(term.at(X, s, i, S, 'middle'), 310, term.at(X, s, i, S, 'middle'), 340, c) + t(term.at(X, s, i, S, 'middle'), 362, l, { a: 'middle', s: 16, c, w: 700 });
      return term(X, 280, s, { s: S, a: 'middle', wires: false }) +
        frag(1, tag(0, 'free', 'd') + tag(3, 'binding', '#5fd3e0') + tag(6, 'bound', '#5fd3e0') + line(term.at(X, s, 7, S, 'middle'), 340, term.at(X, s, 7, S, 'middle'), 380, 'd') + t(term.at(X, s, 7, S, 'middle'), 402, 'free', { a: 'middle', s: 16, c: 'd', w: 700 })) +
        frag(2, term(X, 280, s, { s: S, a: 'middle', only: 'wires', ws: 3, lift: 14 }) + term(X, 280, s, { s: S, a: 'middle', wires: false, hues: 1, mark: { 0: 'd', 7: 'd' } }) +
          t(500, 460, 'same letter, different jobs', { a: 'middle', s: 18, c: 'd' }));
    } });

  add({ s: 3, d: 25, ti: 'The root-path test', b: 'S3.2',
    tech: 'Each leaf sends a glowing path up toward the root. If it passes a λ node with its own name, that node rings in the leaf\'s hue (bound). Free leaves reach the root with a grey dashed path.',
    mo: ['The hero term\'s tree, from F12.', 'The x and y leaves walk up: each passes a λ with its own name, which rings. Bound.', 'The z and v leaves reach the root without meeting a λz or λv. Free. FV = {z, v}.'],
    vo: 'In a tree, there\'s a simple test. From a variable, walk up toward the root. If you pass a lambda with the same name, the variable is bound. If you reach the root without one, it\'s free. In our hero term, x and y are bound, and z and v are free.',
    why: 'Gives viewers a mechanical test they can run on any term, and settles the hero term\'s free variables before S6.',
    svg: () => term(330, 60, HERO, { s: 26, a: 'middle' }) + tree(330, 110, HERO, { a: 'middle', dx: 80, dy: 76 }) +
      frag(1, tree(330, 110, HERO, { a: 'middle', dx: 80, dy: 76, only: 'paths', paths: [[0, '#ee8fd8'], [1, '#5fd3e0']] }) +
        tree(330, 110, HERO, { a: 'middle', dx: 80, dy: 76, ring: { 1: '#5fd3e0', 3: '#ee8fd8' } }) + t(700, 200, 'x and y: bound', { s: 20, c: 'i', w: 700 })) +
      frag(2, tree(330, 110, HERO, { a: 'middle', dx: 80, dy: 76, only: 'paths', paths: [[2, 'd', 1], [3, 'd', 1]] }) +
        t(700, 260, 'z and v: free', { s: 20, c: 'd', w: 700 }) + box(690, 320, 260, 70, 'k', { fo: 0.06 }) + t(820, 365, 'FV = {z, v}', { a: 'middle', s: 26, w: 700, m: 1 })) });

  add({ s: 3, d: 20, ti: 'Computing the free variables', b: 'S3.3',
    tech: 'Definition 1.4.1 as three mono lines. The worked example (Examples 1.4.2) unfolds line by line, with each rule\'s line pulsing as it is used.',
    mo: ['Three rules for FV, the set of free variables.', 'Worked on λx. xy: FV(xy) minus {x}, which is ({x} ∪ {y}) minus {x}, which is {y}.'],
    vo: 'The same idea as three rules. A variable is free in itself. Free variables of an application are those of both sides. And a lambda removes its own variable. For lambda x, x y, that leaves just y.',
    why: 'The book\'s recursive definition, kept short; the worked example matches the tree test from F15.',
    svg: () => box(180, 40, 640, 170, 'k', { fo: 0.05 }) +
      t(220, 90, 'FV(x)     = {x}', { s: 24, m: 1 }) + t(220, 135, 'FV(MN)    = FV(M) ∪ FV(N)', { s: 24, m: 1, c: 'a' }) + t(220, 180, 'FV(λx. M) = FV(M) \\ {x}', { s: 24, m: 1, c: 'b' }) +
      frag(1, t(220, 270, 'FV(λx. xy) = FV(xy) \\ {x}', { s: 22, m: 1 }) + t(388, 315, '= ({x} ∪ {y}) \\ {x}', { s: 22, m: 1 }) + t(388, 360, '= {x, y} \\ {x}', { s: 22, m: 1 }) +
        t(388, 405, '= {y}', { s: 26, m: 1, c: 'g', w: 700 }) + term(800, 330, 'λx. xy', { s: 34, a: 'middle' })) });

  add({ s: 3, d: 15, ti: 'Closed terms', b: 'S3.4',
    tech: 'Three terms with wires. Two have no dangling stubs and glow; the third has one stub that wiggles.',
    mo: ['Three terms, wires drawn.', 'Two have no dangling wires: closed, also called combinators. The third has a y hanging off it.'],
    vo: 'A term with no free variables, no dangling wires, is called closed, or a combinator. These two are closed. This one isn\'t: its y is hanging loose.',
    why: 'Combinators (Definition 1.4.3) return in S8 and S9 (Y, S, K).',
    svg: () => term(150, 150, 'λxyz. xxy', { s: 38 }) + term(150, 270, 'λxy. xxy', { s: 38 }) + term(150, 390, 'λx. xxy', { s: 38 }) +
      frag(1, t(600, 150, 'closed ✓', { s: 22, c: 'g', w: 700 }) + t(600, 270, 'closed ✓', { s: 22, c: 'g', w: 700 }) + t(600, 390, 'not closed: y dangles', { s: 22, c: 'd', w: 700 }) +
        t(500, 490, 'closed term = combinator', { a: 'middle', s: 20, c: 'i', w: 700 })) });

  /* ============ S4 · Renaming ============ */
  add({ s: 4, d: 25, ti: 'Names don\'t matter', b: 'S4.1–4.2',
    tech: 'Two terms with identical wire shapes; only the labels differ. In step 1, the relabel animation recolours the glyphs at both ends of a wire at once.',
    mo: ['λx. x² and λu. u², side by side: the wires are identical.', 'The rule: λx. M =α λy. M with every free x renamed y. A whole wire is relabelled at once: λx. x(λz. xy) becomes λu. u(λz. uy).'],
    vo: 'The name of an input is just a temporary label. Lambda x, x squared, and lambda u, u squared, are the same function. So we may rename a binder, together with every variable on its wire. That\'s called alpha-conversion.',
    why: 'Sets up α (Definition 1.5.1) as relabelling a whole wire, which makes the two failure conditions in F19 easy to see.',
    svg: () => term(270, 150, 'λx. x²', { s: 56, a: 'middle' }) + t(500, 150, '=α', { a: 'middle', s: 36, c: 'v', m: 1, w: 700 }) + term(730, 150, 'λu. u²', { s: 56, a: 'middle' }) +
      t(500, 220, 'same function, different label', { a: 'middle', s: 16, c: 'd' }) +
      frag(1, box(100, 270, 800, 90, 'v', { fo: 0.07 }) + t(500, 325, 'λx. M  =α  λy. M  with x renamed y', { a: 'middle', s: 24, m: 1 }) +
        term(290, 460, 'λx. x(λz. xy)', { s: 32, a: 'middle' }) + t(500, 460, '=α', { a: 'middle', s: 26, c: 'v', m: 1 }) + term(710, 460, 'λu. u(λz. uy)', { s: 32, a: 'middle' }) + check(900, 460)) });

  add({ s: 4, d: 35, ti: 'Two ways renaming goes wrong', b: 'S4.2',
    tech: 'Two columns. In each failure, the wire snaps onto the wrong binder with a red spark (spark helper). The behaviour strip under each shows the meaning change in plain words.',
    mo: ['Condition 1 card: the new name must not already be free in M.', 'λx. y → λy. y: the dangling y snaps onto the new binder (red spark). "Every input gives y" becomes "every input gives itself".', 'Condition 2 card: the new name must not be a binder inside M.', 'λx. λy. x → λy. λy. y: the inner λy grabs the renamed variable. "Return the first input" becomes "return the second".'],
    vo: 'Renaming has two conditions. First, the new name mustn\'t already be free inside. Rename x to y in lambda x, y, and the loose y gets captured: a constant function becomes the identity. Second, the new name mustn\'t be a binder inside. Rename x to y in lambda x, lambda y, x, and the inner lambda grabs it: "return the first input" becomes "return the second". Renaming must never change which binder a variable belongs to.',
    why: 'The two conditions are the whole subtlety of α. Showing each as a wire snapping to the wrong binder makes the rule obvious rather than legalistic.',
    svg: () => card(30, 30, 450, 90, 'Condition 1', [], 'v') + t(46, 96, 'the new name is not already free in M', { s: 16, c: 'i' }) +
      frag(1, term(70, 220, 'λx. y', { s: 40 }) + arr(230, 205, 290, 205, 'r') + term(310, 220, 'λy. y', { s: 40, wc: { 4: 'r' }, mark: { 1: 'r', 4: 'r' }, spark: [4] }) +
        t(46, 300, 'every input ↦ y', { s: 16, c: 'd' }) + t(46, 330, 'every input ↦ itself', { s: 16, c: 'r', w: 700 }) + t(260, 315, 'constant → identity', { s: 15, c: 'r' })) +
      frag(2, card(520, 30, 450, 90, 'Condition 2', [], 'v') + t(536, 96, 'the new name is not a binder inside M', { s: 16, c: 'i' })) +
      frag(3, term(545, 220, 'λx. λy. x', { s: 32 }) + arr(745, 205, 790, 205, 'r') + term(800, 220, 'λy. λy. y', { s: 26, wc: { 8: 'r' }, mark: { 8: 'r' }, spark: [8] }) +
        t(536, 300, 'return the first input', { s: 16, c: 'd' }) + t(536, 330, 'return the second input', { s: 16, c: 'r', w: 700 })) +
      t(500, 470, 'Renaming must never change which binder a variable belongs to.', { a: 'middle', s: 19, w: 700 }) });

  add({ s: 4, d: 25, ti: 'Pause and try', b: 'S4.3 (Exercise 1.2)',
    tech: 'A 3-second ring timer counts down after the question. The reveal overlays wires on each option; (a) matches the target\'s wire shape, (b) and (c) don\'t.',
    mo: ['Which of these are α-equivalent to λx. x(λx. x)? Options (a), (b), (c). A 3-second timer.', 'Reveal with wires: only (a). In (b) the inner function returns the outer input; in (c) the last x is free.'],
    vo: 'Try one. Which of these mean the same as lambda x, x applied to lambda x, x? Pause if you like. Only the first. In the second, the inner function returns the outer input. In the third, the last x isn\'t bound by anything.',
    why: 'A chance to use the wires as a tool. The puzzle is the book\'s Exercise 1.2.',
    svg: () => term(500, 100, 'λx. x(λx. x)', { s: 44, a: 'middle' }) + t(500, 150, 'which are α-equivalent to this?', { a: 'middle', s: 16, c: 'd' }) +
      `<circle cx="880" cy="90" r="26" fill="none" stroke="#b39dff" stroke-width="4"/>` + t(880, 99, '3', { a: 'middle', s: 24, c: 'v', w: 800 }) +
      [['(a)', 'λy. y(λx. x)'], ['(b)', 'λy. y(λx. y)'], ['(c)', 'λy. y(λy. x)']].map(([l, s], i) =>
        t(150, 260 + i * 100, l, { s: 22, c: 'd', w: 700 }) + term(220, 260 + i * 100, s, { s: 32, wires: false })).join('') +
      frag(1, [['(a)', 'λy. y(λx. x)', '✓ same wiring', 'g'], ['(b)', 'λy. y(λx. y)', '✗ inner returns the outer input', 'r'], ['(c)', 'λy. y(λy. x)', '✗ the last x is free', 'r']].map(([l, s, v, c], i) =>
        term(220, 260 + i * 100, s, { s: 32, only: 'wires' }) + t(560, 260 + i * 100, v, { s: 18, c, w: 700 })).join('')) });

  add({ s: 4, d: 25, ti: 'Working modulo α', b: 'S4.4',
    tech: 'A cloud of α-variants converges into one box. Then the Barendregt convention: a clashing term (red ✗), rewritten with distinct names (green ✓). The clash shows as two different wires with the same letter.',
    mo: ['A cloud of renamed variants of one term: λx. λy. x, λu. λv. u, λa. λb. a, λp. λq. p.', 'They converge into one box: one abstract term, "modulo α". α-equivalence is an equivalence relation, and works inside subterms.', 'The Barendregt convention: every binder gets a distinct name, different from every free variable. (λxy. xz)(λxz. z) is rewritten (λxy. xz)(λuv. v).'],
    vo: 'Since renaming changes nothing, we treat all these variants as one and the same term. And we choose names to make life easy: every binder gets its own name, different from every free variable. This is called the Barendregt convention, and from here on, it means clashes simply can\'t happen.',
    why: 'Convention 1.7.2 and the Barendregt convention (1.7.4) are what let the rest of the chapter, and this video, stop worrying about names.',
    svg: () => [['λx. λy. x', 120, 80], ['λu. λv. u', 420, 60], ['λa. λb. a', 150, 200], ['λp. λq. p', 430, 190]].map(([s, x, y]) => term(x, y, s, { s: 24 })).join('') +
      frag(1, arr(560, 130, 640, 130, 'v') + box(660, 85, 300, 80, 'v', { fo: 0.1 }) + term(810, 138, 'λx. λy. x', { s: 28, a: 'middle' }) + t(810, 195, 'one term, modulo α', { a: 'middle', s: 16, c: 'v', w: 700 })) +
      frag(2, line(40, 250, 960, 250, 'k', { dash: 1 }) + t(500, 300, 'Barendregt convention: every binder distinct, and distinct from the free variables', { a: 'middle', s: 17, c: 'i', w: 600 }) +
        term(300, 400, '(λxy. xz)(λxz. z)', { s: 30, a: 'middle' }) + t(300, 460, '✗ z is free here and bound there', { a: 'middle', s: 15, c: 'r' }) +
        term(720, 400, '(λxy. xz)(λuv. v)', { s: 30, a: 'middle' }) + t(720, 460, '✓ no clashes', { a: 'middle', s: 15, c: 'g' })) });

  /* ============ S5 · Substitution ============ */
  add({ s: 5, d: 35, ti: 'Four clauses', b: 'S5.1',
    tech: 'Four panels, each a mini tree operation (Definition 1.6.1). Panel 4 previews the rename-first step that F23 dramatises. The footnote at the end: P[x := N] is an instruction, not itself a λ-term.',
    mo: ['x[x := N] ≡ N: the leaf is replaced by N\'s whole subtree.', 'y[x := N] ≡ y: a different variable; nothing happens.', '(PQ)[x := N]: the substitution splits and goes down both branches.', '(λy. P)[x := N]: it enters the λ, but first renames y to a fresh z if y is free in N.', 'Footnote: P[x := N] is not itself a λ-term; it\'s an instruction you carry out until it disappears.'],
    vo: 'Beta-reduction needs substitution: putting N in place of x. Here it is, precisely. On x itself, you get N. On any other variable, nothing happens. On an application, substitute on both sides. And on a lambda, you go inside, but if the lambda\'s variable occurs free in N, rename it first.',
    why: 'The formal definition, made concrete. The fourth clause is the subtle one, so it gets a visual cue that F23 pays off.',
    svg: () => {
      const panel = (x, y, rule, inner) => box(x, y, 455, 215, 'k', { fo: 0.04 }) + t(x + 20, y + 36, rule, { s: 19, m: 1, c: 'a', w: 600 }) + inner;
      return panel(30, 25, 'x[x := N] ≡ N', `<circle cx="150" cy="150" r="20" fill="#111318" stroke="#8b919c" stroke-width="2.2"/>` + t(150, 157, 'x', { a: 'middle', s: 20, m: 1, w: 700 }) + arr(195, 150, 285, 150, 'a') + sub(350, 145, 'N', 'a', { r: 30 })) +
        frag(1, panel(515, 25, 'y[x := N] ≡ y', `<circle cx="640" cy="150" r="20" fill="#111318" stroke="#8b919c" stroke-width="2.2"/>` + t(640, 157, 'y', { a: 'middle', s: 20, m: 1, w: 700 }) + arr(685, 150, 775, 150, 'd') +
          `<circle cx="830" cy="150" r="20" fill="#111318" stroke="#8b919c" stroke-width="2.2"/>` + t(830, 157, 'y', { a: 'middle', s: 20, m: 1, w: 700 }) + t(830, 205, 'nothing to do', { a: 'middle', s: 14, c: 'd' }))) +
        frag(2, panel(30, 255, '(PQ)[x := N]', `<circle cx="250" cy="320" r="18" fill="#ffbf5e" fill-opacity=".16" stroke="#ffbf5e" stroke-width="2.2"/>` + t(250, 326, 'a', { a: 'middle', s: 17, c: 'a', w: 700 }) +
          line(250, 338, 170, 380, 'd') + line(250, 338, 330, 380, 'd') + sub(170, 410, 'P', 'p', { r: 26 }) + sub(330, 410, 'Q', 'p', { r: 26 }) +
          t(110, 460, '[x := N]', { a: 'middle', s: 14, c: 'a', m: 1 }) + t(395, 460, '[x := N]', { a: 'middle', s: 14, c: 'a', m: 1 }))) +
        frag(3, panel(515, 255, '(λy. P)[x := N]', `<rect x="665" y="300" width="56" height="34" rx="17" fill="#6aa9ff" fill-opacity=".18" stroke="#6aa9ff" stroke-width="2.2"/>` + t(693, 323, 'λy', { a: 'middle', s: 17, c: 'b', w: 700, m: 1 }) +
          line(693, 334, 693, 380, 'd') + sub(693, 410, 'P', 'p', { r: 26 }) + t(620, 460, '[x := N]', { a: 'middle', s: 14, c: 'a', m: 1 }) +
          t(770, 330, 'y free in N?', { s: 15, c: 'r', w: 700 }) + t(770, 352, 'rename y → z first', { s: 15, c: 'i' }))) +
        frag(4, t(500, 515, 'P[x := N] is not a λ-term: it\'s an instruction, carried out until it disappears', { a: 'middle', s: 15, c: 'd', it: 1 }));
    } });

  add({ s: 5, d: 35, ti: 'Capture', b: 'S5.2',
    tech: 'Left column: the naive graft. The y inside xy is free (dangling stub) before the graft; after, its wire snaps to λy (red, spark). Right column: rename the binder to z first (its wire recolours), then the graft lands and the y keeps dangling (green ✓).',
    mo: ['The problem: (λy. yx)[x := xy]. The y in xy is free.', 'Naive: graft xy in for x, giving λy. y(xy). The free y snaps onto λy: captured. Red ✗.', 'Replay: rename the binder to z first: λz. zx.', 'Then graft: λz. z(xy). The y stays free. Green ✓.'],
    vo: 'Here\'s the trap. Substitute x y for x in lambda y, y x. Do it naively, and the y you put in gets captured by the lambda y: it was free, and now it\'s bound. That changes the meaning. The fix: rename the binder first, to z, then substitute. Now the y stays free, exactly as it should.',
    why: 'Capture is the reason substitution needs a careful definition at all (Examples 1.6.4). It is the single most important picture in S5.',
    svg: () => term(500, 90, '(λy. yx)[x := xy]', { s: 38, a: 'middle', plain: [[9, 10]] }) + t(500, 140, 'the y in xy is free', { a: 'middle', s: 16, c: 'd' }) +
      frag(1, box(30, 180, 440, 330, 'r', { fo: 0.04 }) + t(50, 215, 'naive', { s: 16, c: 'r', w: 700 }) +
        term(250, 330, 'λy. y(xy)', { s: 42, a: 'middle', wc: { 7: 'r' }, mark: { 7: 'r' }, spark: [7], lift: 6 }) + t(250, 410, 'the free y got captured', { a: 'middle', s: 17, c: 'r', w: 700 }) + t(250, 470, '✗', { a: 'middle', s: 40, c: 'r', w: 800 })) +
      frag(2, box(530, 180, 440, 330, 'g', { fo: 0.04 }) + t(550, 215, 'rename first', { s: 16, c: 'g', w: 700 }) + term(750, 285, 'λz. zx', { s: 34, a: 'middle' }) + t(750, 320, 'y → z', { a: 'middle', s: 15, c: 'd', m: 1 })) +
      frag(3, arr(750, 335, 750, 365, 'd') + term(750, 415, 'λz. z(xy)', { s: 42, a: 'middle' }) + t(750, 470, '✓ y stays free', { a: 'middle', s: 17, c: 'g', w: 700 })) });

  add({ s: 5, d: 30, ti: 'Order matters', b: 'S5.3',
    tech: 'Two conveyor belts process the same x through two substitutions in opposite orders. Then Lemma 1.6.5 with its two side conditions, and the book\'s Fig. 1.2–1.3 picture (M with holes, N carrying a y, L with "no x").',
    mo: ['Belt 1: x, then [x := y], then [y := x]: out comes x.', 'Belt 2: x, then [y := x], then [x := y]: out comes y.', 'The safe swap (Lemma 1.6.5): M[x := N][y := L] ≡ M[y := L][x := N[y := L]], if x ≢ y and x is not free in L.', 'Caption: the book leaves the proof out, as "not hard, but rather boring".'],
    vo: 'Doing two substitutions in a row? Order matters. These two orders send the same x to different places. There\'s a safe way to swap them, if you also substitute into N, and L has no free x. The book skips the proof: not hard, it says, but rather boring.',
    why: 'Shows that substitution has algebra of its own, and gives a light moment. Marked as cuttable in the outline (Appendix D).',
    svg: () => {
      const belt = (y, a, b, out, c) => box(40, y - 40, 920, 70, 'k', { fo: 0.04 }) + t(90, y + 8, 'x', { a: 'middle', s: 28, m: 1, w: 700 }) + arr(115, y, 175, y, 'd') +
        pill(185, y - 18, a, 'a', { s: 16, w: 150 }) + arr(345, y, 405, y, 'd') + pill(415, y - 18, b, 'a', { s: 16, w: 150 }) + arr(575, y, 635, y, 'd') + t(680, y + 10, out, { a: 'middle', s: 32, m: 1, c, w: 800 });
      return belt(90, '[x := y]', '[y := x]', 'x', 'g') +
        frag(1, belt(200, '[y := x]', '[x := y]', 'y', 'r') + t(840, 150, 'different!', { a: 'middle', s: 20, c: 'r', w: 700 })) +
        frag(2, box(40, 270, 920, 150, 'a', { fo: 0.06 }) + t(500, 320, 'M[x := N][y := L]  ≡  M[y := L][x := N[y := L]]', { a: 'middle', s: 24, m: 1, w: 600 }) +
          t(500, 375, 'provided x ≠ y and x is not free in L', { a: 'middle', s: 18, c: 'a', w: 700 })) +
        frag(3, t(500, 480, '"not hard, but rather boring"', { a: 'middle', s: 20, c: 'd', it: 1 }) + t(500, 510, 'the book, on this proof', { a: 'middle', s: 13, c: 'd' }));
    } });

  /* ============ S6 · β-reduction ============ */
  add({ s: 6, d: 30, ti: 'One step', b: 'S6.1',
    tech: 'The redex glows amber. Tree surgery: the λx node and the argument detach, and N flies into each hole x left in M. Then two worked examples; the last uses a lens to find a redex inside a bigger term (compatibility).',
    mo: ['(λx. M)N →β M[x := N]: the redex glows amber; its result is the contractum.', 'Tree surgery: binder and argument detach, and N drops into every hole x left in M.', 'Example: (λx. x(xy))N →β N(Ny): N duplicated into both holes.', 'Compatibility: a lens finds a redex inside λz. ((λx. x)(λy. y)), which reduces to λz. λy. y.'],
    vo: 'Now, computing. Wherever a lambda meets an argument, there\'s a redex: a reducible expression. Reduce it: strip off the lambda, and drop the argument into every hole its variable left. If x appears twice, you get two copies. And a redex can sit anywhere, even deep inside a bigger term.',
    why: 'β (Definition 1.8.1) as a visual operation, including the two facts people miss: arguments get copied, and reduction happens inside subterms.',
    svg: () => term(500, 75, '(λx. M)N  →β  M[x := N]', { s: 32, a: 'middle', hl: [[0, 8, 'a']], wires: false, hues: 1 }) +
      t(term.at(500, '(λx. M)N  →β  M[x := N]', 4, 32, 'middle'), 122, 'redex', { a: 'middle', s: 14, c: 'a', w: 700 }) + t(term.at(500, '(λx. M)N  →β  M[x := N]', 19, 32, 'middle'), 122, 'contractum', { a: 'middle', s: 14, c: 'g', w: 700 }) +
      frag(1, tree(250, 160, '(λx.M)N', { a: 'middle', dx: 90, dy: 50, r: 16 }) + arr(380, 215, 470, 215, 'a') +
        sub(610, 220, 'M', 'p', { r: 46, s: 22 }) + sub(588, 238, 'N', 'a', { r: 12, s: 11 }) + sub(634, 238, 'N', 'a', { r: 12, s: 11 }) + t(740, 230, 'N in every hole x left', { s: 15, c: 'a' })) +
      frag(2, term(500, 370, '(λx. x(xy))N  →β  N(Ny)', { s: 30, a: 'middle', hl: [[0, 12, 'a']] })) +
      frag(3, term(470, 470, 'λz. ((λx. x)(λy. y))  →β  λz. λy. y', { s: 26, a: 'middle', hl: [[5, 19, 'a']] }) + lens(term.at(470, 'λz. ((λx. x)(λy. y))  →β  λz. λy. y', 11, 26, 'middle'), 462, 40, 'a')) });

  add({ s: 6, d: 30, ti: 'Two redexes, one destination', b: 'S6.2',
    tech: 'The hero term glows in two places with two shades. Each branch is a different choice. Both branches converge on zv, foreshadowing the Diamond in S7.',
    mo: ['The hero term glows in two places: the whole term, and the inner (λy. yx)z.', 'Redex 1, the whole term: → (λy. yv)z.', 'Redex 2, the inner part: → (λx. zx)v.', 'One more step each: both reach zv.'],
    vo: 'Our hero term has two redexes. Reduce the outside one, and you get lambda y, y v, applied to z. Reduce the inside one instead, and you get lambda x, z x, applied to v. Different results. But take one more step on each, and they meet again: z v. Hold that thought.',
    why: 'Shows that reduction involves choices (Example 1.8.2), and plants the confluence question.',
    svg: () => term(500, 90, HERO, { s: 40, a: 'middle', hl: [[0, 16, 'o', 0.08], [5, 14, 'a', 0.25]] }) +
      t(220, 60, 'redex 1: the whole term', { a: 'middle', s: 14, c: 'o', w: 700 }) + t(790, 60, 'redex 2: the inner part', { a: 'middle', s: 14, c: 'a', w: 700 }) +
      frag(1, arr(410, 130, 290, 220, 'o') + term(230, 280, '(λy. yv)z', { s: 36, a: 'middle' })) +
      frag(2, arr(590, 130, 710, 220, 'a') + term(770, 280, '(λx. zx)v', { s: 36, a: 'middle', hue0: 0 })) +
      frag(3, arr(290, 320, 440, 420, 'g', { dash: 1 }) + arr(710, 320, 560, 420, 'g', { dash: 1 }) + term(500, 470, 'zv', { s: 52, a: 'middle', mark: { 0: 'g', 1: 'g' }, wires: false }) +
        t(500, 525, 'they meet again', { a: 'middle', s: 16, c: 'g', w: 700 })) });

  add({ s: 6, d: 20, ti: 'The snake', b: 'S6.3',
    tech: 'Replays F02 with the vocabulary now named: Ω, redex, body. The snake loop plays continuously from step 2.',
    mo: ['Ω := (λx. xx)(λx. xx). The whole term is a redex.', 'Its body xx is filled with two copies of the argument.', 'Out comes Ω again: the snake eats its tail.'],
    vo: 'Remember the term that never finished? Call it omega. It\'s a redex. Its body is x applied to x, and both x\'s get a copy of the argument. Which gives you omega again.',
    why: 'Names the opening\'s mystery with the tools just introduced (Example 1.8.2(3)).',
    svg: () => t(120, 140, 'Ω :=', { s: 40, m: 1, w: 700, c: 'r' }) + term(560, 140, OMEGA, { s: 44, a: 'middle', hl: [[0, 16, 'a', 0.1]] }) +
      frag(1, brace(term.at(560, OMEGA, 5, 44, 'middle') - 12, term.at(560, OMEGA, 6, 44, 'middle') + 12, 165, 'body', 'a') +
        brace(term.at(560, OMEGA, 8, 44, 'middle') - 12, term.at(560, OMEGA, 15, 44, 'middle') + 12, 165, 'argument, copied twice', 'a')) +
      frag(2, t(120, 340, '→β', { s: 36, m: 1, c: 'd' }) + term(560, 340, OMEGA, { s: 44, a: 'middle' }) + t(560, 400, '= Ω again', { a: 'middle', s: 20, c: 'r', w: 700 }) + snake(500, 480, { r: 38 })) });

  add({ s: 6, d: 35, ti: 'Many steps, both directions', b: 'S6.4',
    tech: '↠β is a chain of single steps; =β is a zigzag whose arrows may point either way. The completing-the-square strip (from the start of §1.9) shows mathematicians computing "backwards" on purpose.',
    mo: ['↠β: a chain of zero or more →β steps, always left to right.', '=β: a zigzag; each arrow may point either way. All four hero terms are β-equal.', 'Completing the square: a calculation done "backwards" on purpose, read off for the extreme value.'],
    vo: 'Several steps in a row is written with a double arrow. And if we allow steps in either direction, we get beta-equality: two terms are equal if a zigzag of steps connects them. That sounds odd, but mathematicians calculate backwards all the time. Completing the square is exactly that.',
    why: 'Introduces ↠β and =β (Definitions 1.8.3, 1.8.5), needed for normal forms and Church–Rosser.',
    svg: () => t(60, 80, '↠β', { s: 32, m: 1, c: 'o', w: 700 }) + t(150, 80, 'M₀ →β M₁ →β M₂ →β … →β Mₙ', { s: 24, m: 1 }) + t(150, 115, 'zero or more steps, left to right', { s: 15, c: 'd' }) +
      frag(1, t(60, 200, '=β', { s: 32, m: 1, c: 'o', w: 700 }) + term(150, 200, '(λy. yv)z  →β  zv  ←β  (λx. zx)v', { s: 22, wires: false }) + t(150, 235, 'a zigzag: arrows may point either way', { s: 15, c: 'd' }) +
        t(150, 275, 'all β-equal:  ' + HERO + '   (λy. yv)z   (λx. zx)v   zv', { s: 15, m: 1, c: 'o' })) +
      frag(2, box(40, 320, 920, 200, 'p', { fo: 0.04 }) + t(60, 350, 'completing the square: calculating backwards on purpose', { s: 15, c: 'p', w: 700 }) +
        t(80, 400, 'ax² + bx + c  ←  a(x² + (b/a)x) + c', { s: 21, m: 1, c: 'p' }) + t(80, 445, '              ←  a(x + b/2a)² − b²/4a + c', { s: 21, m: 1, c: 'p' }) +
        t(80, 495, 'extreme value  c − b²/4a,  at  x = −b/2a', { s: 18, m: 1, c: 'g', w: 600 })) });

  /* ============ S7 · Normal forms and confluence ============ */
  add({ s: 7, d: 30, ti: 'What counts as an answer', b: 'S7.1',
    tech: 'zv turns green: no redex left. Then the two Loopers: the snake (Ω) and the balloon (ΔΔ), which inflates on each step.',
    mo: ['β-normal form: no redex left. zv turns green. "Has a normal form" means: is β-equal to one.', 'Ω reduces only to itself: the snake. No normal form.', 'ΔΔ, with Δ := λx. xxx, inflates: ΔΔ → ΔΔΔ → ΔΔΔΔ → …: the balloon.'],
    vo: 'When a term has no redex left, it\'s in normal form: that\'s an answer. z v is one. But some terms never get there. Omega only ever reduces to itself. And delta delta is worse: every step makes it bigger.',
    why: 'Defines outcomes (Definition 1.9.1) and gives the two non-examples their own icons (Examples 1.9.3).',
    svg: () => term(220, 140, 'zv', { s: 72, a: 'middle', mark: { 0: 'g', 1: 'g' }, wires: false }) + t(420, 110, 'β-normal form:', { s: 22, c: 'g', w: 700 }) + t(420, 145, 'no redex left. An outcome.', { s: 18, c: 'i' }) +
      t(420, 180, '"M has a normal form": M =β some normal form', { s: 15, c: 'd' }) +
      frag(1, snake(160, 330, { r: 42 }) + term(260, 340, 'Ω  →β  Ω  →β  Ω  →β  …', { s: 22 }) + t(260, 380, 'only reduces to itself', { s: 15, c: 'r' })) +
      frag(2, t(600, 290, 'Δ := λx. xxx', { s: 20, m: 1, c: 'i' }) + balloon(620, 460, 0.7) + balloon(700, 460, 1) + balloon(800, 460, 1.4) + balloon(920, 460, 1.9) +
        t(760, 530, 'ΔΔ → ΔΔΔ → ΔΔΔΔ → …', { a: 'middle', s: 18, m: 1, c: 'r' })) });

  add({ s: 7, d: 35, ti: 'Choice matters', b: 'S7.2',
    tech: 'Two paths from (λu. v)Ω: the outer redex discards Ω and finishes in one step; contracting Ω loops forever with a spinning counter. The table of examples ends on the weak/strong distinction.',
    mo: ['(λu. v)Ω has two redexes: the whole term, and Ω inside it.', 'Path A, the outer redex: u doesn\'t appear in the body, so Ω is thrown away. v, in one step. Green.', 'Path B, always contracting Ω: the counter spins forever. Red.', 'Weakly normalising: some path reaches a normal form. Strongly normalising: every path does. A table of the examples.'],
    vo: 'Now look at lambda u, v, applied to omega. Reduce the outside first, and omega is simply thrown away: you get v, in one step. But keep reducing omega, and you never finish. So a term can have an answer, and still let you miss it. We call it weakly normalising if some path reaches an answer, and strongly normalising if every path does.',
    why: 'The book\'s Example 1.9.3(4) and Definition 1.9.6. This is the beat that later motivates evaluation strategies (F40).',
    svg: () => term(500, 80, '(λu. v)Ω', { s: 48, a: 'middle', hl: [[0, 8, 'o', 0.08], [7, 8, 'r', 0.3]] }) +
      frag(1, arr(430, 110, 260, 180, 'g') + t(200, 170, 'path A', { a: 'middle', s: 15, c: 'g', w: 700 }) + term(220, 240, 'v', { s: 48, a: 'middle', mark: { 0: 'g' }, wires: false }) + t(220, 280, 'one step, done', { a: 'middle', s: 15, c: 'g' })) +
      frag(2, arr(570, 110, 740, 180, 'r') + t(800, 170, 'path B', { a: 'middle', s: 15, c: 'r', w: 700 }) + snake(700, 240, { r: 28 }) + pill(760, 225, 'step 9,999…', 'r', { s: 14 })) +
      frag(3, (() => {
        const rows = [[HERO, '✓', '✓'], ['(λu. v)Ω', '✓', '✗'], ['Ω', '✗', '✗'], ['ΔΔ', '✗', '✗']];
        return box(150, 320, 700, 220, 'k', { fo: 0.04 }) + t(560, 350, 'weakly', { a: 'middle', s: 15, c: 'd', w: 700 }) + t(720, 350, 'strongly', { a: 'middle', s: 15, c: 'd', w: 700 }) +
          t(560, 370, 'some path ends', { a: 'middle', s: 12, c: 'd' }) + t(720, 370, 'every path ends', { a: 'middle', s: 12, c: 'd' }) +
          rows.map(([s, w, st], i) => term(180, 405 + i * 36, s, { s: 18, wires: false }) + t(560, 405 + i * 36, w, { a: 'middle', s: 20, c: w === '✓' ? 'g' : 'r', w: 800 }) +
            t(720, 405 + i * 36, st, { a: 'middle', s: 20, c: st === '✓' ? 'g' : 'r', w: 800 })).join('');
      })()) });

  add({ s: 7, d: 35, ti: 'Church–Rosser', b: 'S7.3',
    tech: 'The Diamond motif: solid arrows for the given reductions, dashed green for the promised common reduct (Theorem 1.9.8, the book\'s Fig. 1.5). Its arithmetic twin is the book\'s Fig. 1.6.',
    mo: ['M reduces to N₁ and to N₂.', 'There is an N₃ that both reduce to: the Diamond closes.', 'Its arithmetic twin: (3 + 5)·(7 − 3) → 8·(7 − 3) or (3 + 5)·4, both → 8·4 → 32.', 'Caption: the proof is much harder than it looks (about four pages in Barendregt, 1992; a short proof by Takahashi, 1995).'],
    vo: 'Here\'s the big theorem. If a term can reduce to two different things, those two can always be brought back together. It\'s called the Church–Rosser theorem, or confluence. It\'s what you expect from calculation: the order you work in shouldn\'t change the answer. In the lambda calculus, that\'s a theorem, and its proof is surprisingly hard.',
    why: 'The chapter\'s central positive result, shown as the Diamond motif that S7.4 and S9 reuse.',
    svg: () => diamond(260, 80, 320, 300, ['M', 'N₁', 'N₂', 'N₃'], { s: 30, al: '↠β', f: 1 }) +
      t(260, 470, 'Church–Rosser (confluence)', { a: 'middle', s: 18, c: 'g', w: 700 }) +
      frag(2, line(500, 50, 500, 500, 'k', { dash: 1 }) + diamond(745, 80, 330, 260, ['(3 + 5)·(7 − 3)', '8·(7 − 3)', '(3 + 5)·4', '8·4'], { s: 17 }) +
        arr(745, 355, 745, 400, 'g') + t(745, 430, '32', { a: 'middle', s: 26, c: 'g', w: 800, m: 1 })) +
      frag(3, t(500, 525, 'proof: "a little more than four pages" (Barendregt, 1992) · short algebraic proof: Takahashi (1995)', { a: 'middle', s: 14, c: 'd', it: 1 })) });

  add({ s: 7, d: 40, ti: 'Why the outcome is unique', b: 'S7.4',
    tech: 'A zigzag M =β N (alternating peaks and valleys; arrows point downhill). Diamonds close under each pair of neighbouring valleys, one segment at a time (the induction of Corollary 1.9.9, the book\'s Figs 1.7–1.10), down to a common reduct L. Then two green cards (Lemma 1.9.10) slide into the Ledger.',
    mo: ['A zigzag M =β N: peaks and valleys joined by β steps pointing downhill.', 'Diamonds close under each pair of neighbouring valleys, one segment at a time.', 'A common reduct L sits below both M and N.', 'Two green cards: (1) if a term has an outcome, computing forwards reaches it; (2) a term has at most one normal form. Both go into the Ledger.'],
    vo: 'Confluence has a powerful consequence. Any zigzag between two terms can be zipped up, diamond by diamond, into a single point below both. So if a term has an answer, you can reach it just by computing forwards. And a term can\'t have two different answers. An answer, if there is one, is the answer. But notice that "if".',
    why: 'Turns the theorem into the two facts viewers should keep (Corollary 1.9.9, Lemma 1.9.10), and sets up the Ledger\'s first green entries.',
    svg: () => {
      const P = [[100, 80, 'M'], [230, 170, ''], [360, 80, ''], [490, 170, ''], [620, 80, ''], [750, 170, ''], [880, 80, 'N']];
      let zz = '';
      for (let i = 0; i < P.length - 1; i++) {
        const [a, b] = P[i][1] < P[i + 1][1] ? [P[i], P[i + 1]] : [P[i + 1], P[i]];
        zz += arr(a[0] + (b[0] > a[0] ? 14 : -14), a[1] + 10, b[0] + (b[0] > a[0] ? -14 : 14), b[1] - 10, 'i', { sw: 2 });
      }
      zz += P.map(([x, y, l]) => `<circle cx="${x}" cy="${y}" r="7" fill="#ebe7e0"/>` + (l ? t(x, y - 18, l, { a: 'middle', s: 22, m: 1, w: 700 }) : '')).join('');
      const V = [[230, 170], [490, 170], [750, 170]];
      const dia = arr(240, 180, 350, 250, 'g', { dash: 1 }) + arr(480, 180, 370, 250, 'g', { dash: 1 }) + arr(500, 180, 610, 250, 'g', { dash: 1 }) + arr(740, 180, 630, 250, 'g', { dash: 1 }) +
        `<circle cx="360" cy="258" r="6" fill="#5fd99a"/><circle cx="620" cy="258" r="6" fill="#5fd99a"/>` +
        arr(370, 266, 480, 325, 'g', { dash: 1 }) + arr(610, 266, 500, 325, 'g', { dash: 1 });
      return zz + t(490, 230, '', {}) + frag(1, dia) +
        frag(2, `<circle cx="490" cy="335" r="9" fill="#5fd99a"/>` + t(490, 370, 'L', { a: 'middle', s: 24, m: 1, c: 'g', w: 800 }) +
          `<path d="M100 92 Q130 330 470 336" fill="none" stroke="#5fd99a" stroke-width="1.5" stroke-dasharray="3 6" opacity=".6"/><path d="M880 92 Q850 330 510 336" fill="none" stroke="#5fd99a" stroke-width="1.5" stroke-dasharray="3 6" opacity=".6"/>`) +
        frag(3, box(60, 410, 420, 120, 'g', { fo: 0.08 }) + t(80, 445, '1 · forward is enough', { s: 18, c: 'g', w: 700 }) + t(80, 475, 'if M has a normal form N,', { s: 15 }) + t(80, 498, 'then M ↠β N', { s: 15, m: 1 }) +
          box(520, 410, 420, 120, 'g', { fo: 0.08 }) + t(540, 445, '2 · at most one outcome', { s: 18, c: 'g', w: 700 }) + t(540, 475, 'a λ-term has at most', { s: 15 }) + t(540, 498, 'one β-normal form', { s: 15 }));
    } });

  /* ============ S8 · Fixed points ============ */
  add({ s: 8, d: 20, ti: 'Fixed points in ordinary maths', b: 'S8.1',
    tech: 'Two discrete plots over the naturals with the diagonal f(n) = n dashed. Fixed points are where a dot sits on the diagonal. Do not use the book\'s 2n example (0 is a fixed point of it; see OUTLINE Appendix A).',
    mo: ['f(n) = n² on the naturals: 0 and 1 sit on the diagonal, circled.', 's(n) = n + 1: no dot ever touches the diagonal.'],
    vo: 'A fixed point of a function is an input it leaves unchanged. Squaring has two: zero and one. Adding one has none at all: every number moves.',
    why: 'Grounds "fixed point" in familiar maths before the surprising theorem.',
    svg: () => plot(90, 110, 330, 330, [[0, 0], [1, 1], [2, 4], [3, 9]], { title: 'f(n) = n²', fixed: [0, 1] }) + t(255, 520, 'fixed points: 0 and 1', { a: 'middle', s: 17, c: 'g', w: 700 }) +
      frag(1, plot(580, 110, 330, 330, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]], { title: 's(n) = n + 1', c: 'a' }) + t(745, 520, 'no fixed point at all', { a: 'middle', s: 17, c: 'r', w: 700 })) });

  add({ s: 8, d: 40, ti: 'Every term has one', b: 'S8.2',
    tech: 'Theorem 1.10.1, proved by one β step on screen. An underbrace marks the copy of M inside the result. In step 2 the two xx\'s glow: the parked self-application from F08 comes back. Y is the same trick, packaged as a combinator.',
    mo: ['Theorem: for every term L there is a term M with LM =β M.', 'Build M := (λx. L(xx))(λx. L(xx)). It is a redex; one β step gives L applied to a copy of M.', 'The two xx\'s glow: the self-application parked in F08 is the trick.', 'Curry\'s Y ≡ λy. (λx. y(xx))(λx. y(xx)), with L(YL) =β YL for every L.', 'Footnote: even the λ-version of "add one" gets a fixed point, but it isn\'t a number.'],
    vo: 'In the lambda calculus, every term has a fixed point. Here\'s the proof, in one step. Given any L, build this term M. It\'s a redex, and reducing it gives L applied to M itself. The trick is x applied to x: the self-application we parked earlier. Package it up and you get Curry\'s Y combinator, which finds a fixed point for anything. Even "add one" gets one, though it isn\'t a number. That\'s not how functions are supposed to behave.',
    why: 'The chapter\'s most surprising theorem, shown with its whole proof because the proof is one line.',
    svg: () => {
      const M = '(λx. L(xx))(λx. L(xx))', R = 'L((λx. L(xx))(λx. L(xx)))';
      return box(130, 25, 740, 60, 'r', { fo: 0.06 }) + t(500, 64, 'for every L there is an M with  LM =β M', { a: 'middle', s: 22, w: 700 }) +
        frag(1, t(90, 160, 'M :=', { s: 26, m: 1, w: 700 }) + term(560, 160, M, { s: 30, a: 'middle', hl: [[0, 22, 'a', 0.08]] }) +
          t(90, 245, '→β', { s: 26, m: 1, c: 'd' }) + term(560, 245, R, { s: 30, a: 'middle' }) +
          brace(term.at(560, R, 2, 30, 'middle') - 9, term.at(560, R, 23, 30, 'middle') + 9, 262, 'M', 'a', { s: 18, m: 1 })) +
        frag(2, term(560, 160, M, { s: 30, a: 'middle', hl: [[7, 9, 'r', 0.3], [18, 20, 'r', 0.3]], only: 'wires', wires: true }) +
          `<rect x="${term.at(560, M, 7, 30, 'middle') - 12}" y="133" width="40" height="38" rx="6" fill="none" stroke="#ff6b6b" stroke-width="2.5"/><rect x="${term.at(560, M, 18, 30, 'middle') - 12}" y="133" width="40" height="38" rx="6" fill="none" stroke="#ff6b6b" stroke-width="2.5"/>` +
          t(900, 120, 'xx: the parked\nself-application', { a: 'end', s: 14, c: 'r', w: 700 })) +
        frag(3, box(80, 330, 840, 110, 'b', { fo: 0.06 }) + t(890, 365, 'Curry\'s fixed-point combinator', { a: 'end', s: 16, c: 'b', w: 700 }) +
          term(110, 420, 'Y ≡ λy. (λx. y(xx))(λx. y(xx))', { s: 24 }) + t(890, 420, 'L(YL) =β YL', { a: 'end', s: 22, m: 1, c: 'g', w: 700 })) +
        frag(4, t(500, 500, 'even λx. (x + 1) has a fixed point, but it isn\'t a number', { a: 'middle', s: 16, c: 'd', it: 1 }));
    } });

  add({ s: 8, d: 30, ti: 'Recursive equations come free', b: 'S8.3',
    tech: 'The recipe as three cards in a row. The worked example (Examples 1.10.3(1)) solves Mx =β xMx, with the abstraction step highlighted.',
    mo: ['Any equation M =β …M… (M on both sides) can be solved.', 'Recipe: abstract the right-hand side into L ≡ λz. …z…, then take M := YL.', 'Worked: find M with Mx =β xMx. Use L := λy. λx. xyx, and M := YL works.'],
    vo: 'That weird theorem has a nice consequence. Any equation where M appears on both sides has a solution. Replace M on the right by a variable, wrap it in a lambda, and take the fixed point. For example: find M where M x equals x M x. Take this L, apply Y, done.',
    why: 'Connects fixed points to recursion, which is what makes them useful rather than merely strange.',
    svg: () => t(500, 80, 'M =β  … M …', { a: 'middle', s: 38, m: 1, w: 700 }) + t(500, 120, 'M on both sides', { a: 'middle', s: 16, c: 'd' }) +
      frag(1, [['1 · write the right side', '… M …'], ['2 · abstract M', 'L ≡ λz. … z …'], ['3 · take the fixed point', 'M := YL']].map(([h, b], i) =>
        box(40 + i * 320, 170, 280, 110, i === 2 ? 'g' : 'b', { fo: 0.06 }) + t(60 + i * 320, 205, h, { s: 15, c: i === 2 ? 'g' : 'b', w: 700 }) + t(180 + i * 320, 255, b, { a: 'middle', s: 22, m: 1 })).join('') +
        arr(325, 225, 355, 225, 'd') + arr(645, 225, 675, 225, 'd')) +
      frag(2, box(40, 320, 920, 200, 'k', { fo: 0.04 }) + t(60, 355, 'worked example', { s: 15, c: 'd', w: 700 }) +
        t(80, 405, 'find M with  Mx =β xMx', { s: 22, m: 1 }) + t(80, 450, 'so  M =β λx. xMx', { s: 22, m: 1 }) +
        t(560, 405, 'L :=', { s: 22, m: 1 }) + term(640, 405, 'λy. λx. xyx', { s: 22 }) + t(560, 455, 'M := YL', { s: 26, m: 1, c: 'g', w: 700 }) + check(720, 455)) });

  add({ s: 8, d: 30, ti: 'Numbers from nothing', b: 'S8.4 (Exercises 1.10–1.11)',
    tech: 'Church numerals: each is "apply f n times", drawn with f-arrows hopping along x. The add one one reduction plays as a chain (verified by hand; see OUTLINE Appendix A). Label: from the exercises.',
    mo: ['Church numerals: zero := λfx. x, one := λfx. fx, two := λfx. f(fx). "Apply f n times."', 'add := λmnfx. mf(nfx).', 'add one one ↠β two, as a chain of β steps.'],
    vo: 'Without numbers, how do you compute anything? You build numbers out of functions. Zero applies f no times, one applies it once, two applies it twice. Addition is a function too, and adding one and one really does reduce to two.',
    why: 'Answers the obvious "how do you compute with no numbers?" using the chapter\'s exercises (1.10–1.11), clearly labelled.',
    svg: () => FROM_EX(970, 30) +
      [['zero', 'λfx. x', 0], ['one', 'λfx. fx', 1], ['two', 'λfx. f(fx)', 2]].map(([n, s, k], i) =>
        t(60, 90 + i * 60, n + ' :=', { s: 22, m: 1, c: 'i' }) + term(200, 90 + i * 60, s, { s: 22 }) + hops(540, 84 + i * 60, k)).join('') +
      t(700, 220, 'apply f, n times', { s: 16, c: 'b', w: 700 }) +
      frag(1, t(60, 290, 'add :=', { s: 22, m: 1 }) + term(200, 290, 'λmnfx. mf(nfx)', { s: 22 })) +
      frag(2, box(40, 330, 920, 200, 'k', { fo: 0.04 }) +
        term(70, 370, 'add one one', { s: 22, wires: false, hues: 1 }) + term(70, 415, '↠β λfx. one f (one f x)', { s: 22, wires: false, hues: 1 }) + term(70, 460, '↠β λfx. one f (f x)', { s: 22, wires: false, hues: 1 }) +
        term(70, 505, '↠β λfx. f (f x)', { s: 22, wires: false, hues: 1 }) + t(500, 505, '≡ two  ✓', { s: 24, m: 1, c: 'g', w: 700 })) });

  add({ s: 8, d: 35, ti: 'Booleans, and recursion', b: 'S8.4–8.5 (Exercises 1.12–1.14, 1.19)',
    tech: 'true and false as "pick the first / pick the second" with a little fork. The factorial equation is shown as an equation; Y solves it; pred is a sealed box. Final step: three cards fly into the Ledger.',
    mo: ['true := λxy. x (pick the first), false := λxy. y (pick the second). If-then-else is λx. xuv.', 'iszero := λz. z(λx. false)true.', 'Factorial as an equation: fac x =β if (iszero x) then 1 else mult x (fac (pred x)). Y solves it. pred is a sealed box: harder.', 'Footnote: Turing\'s Z := UU, U := λzx. x(zzx). Ledger: + recursive equations solvable; − every term has a fixed point; − self-application allowed.'],
    vo: 'True and false are functions too: true picks the first of two things, false picks the second. So if-then-else is just application. With a zero test, multiplication and a predecessor, the factorial becomes an equation with fac on both sides, and the fixed-point combinator solves it. Numbers, booleans, branching, recursion: all of it is just functions. Into the ledger: recursion, in green. Fixed points everywhere, and self-application, in red.',
    why: 'Completes the picture of a full programming language built from three rules, and fills the Ledger for S8.',
    svg: () => FROM_EX(970, 30) +
      t(60, 80, 'true  :=', { s: 20, m: 1 }) + term(200, 80, 'λxy. x', { s: 22 }) + t(400, 80, 'pick the first', { s: 15, c: 'd' }) +
      t(60, 125, 'false :=', { s: 20, m: 1 }) + term(200, 125, 'λxy. y', { s: 22 }) + t(400, 125, 'pick the second', { s: 15, c: 'd' }) +
      t(600, 80, 'if x then u else v:', { s: 15, c: 'd' }) + term(600, 125, 'λx. xuv', { s: 22 }) +
      frag(1, t(60, 185, 'iszero :=', { s: 20, m: 1 }) + term(200, 185, 'λz. z(λx. false)true', { s: 22 })) +
      frag(2, box(40, 220, 920, 120, 'a', { fo: 0.05 }) + term(60, 265, 'fac x =β if (iszero x) then 1 else mult x (fac (pred x))', { s: 18, wires: false }) +
        t(60, 315, 'fac appears on both sides: Y solves it.', { s: 16, c: 'g', w: 700 }) + box(720, 290, 220, 38, 'd', { fo: 0.15, l: 'pred: harder (sealed)', ls: 13 })) +
      frag(3, t(60, 375, 'Turing\'s own:  Z := UU,  U := λzx. x(zzx)', { s: 16, m: 1, c: 'd' }) +
        ledger(60, 395, 880, 150, [['recursive equations can be solved', null]], [['every term has a fixed point', null], ['self-application is allowed (xx)', null]], { s: 15 })) });

  /* ============ S9 · The Ledger, and the wider world ============ */
  add({ s: 9, d: 30, ti: 'The balance sheet', b: 'S9.1',
    tech: 'The Ledger, full size, fills in the book\'s own §1.11 conclusions. Green items tick in quickly; the three red items land slowly, one by one.',
    mo: ['The Ledger, full size, headers only.', 'The green column fills: nine things we gained.', 'The red column fills: three things that went wrong.'],
    vo: 'Here\'s the book\'s own balance sheet. We gained a clean account of functions, variable binding, a rigorous substitution, calculation as equality, outcomes, confluence, unique answers, recursion through fixed points, and a language as powerful as any computer. And on the other side: functions can be applied to themselves, computations can run forever, and every function has a fixed point.',
    why: 'Pays off the Ledger motif with the chapter\'s conclusions verbatim in spirit (§1.11).',
    svg: () => ledger(40, 40, 920, 470, GOOD.map(s => [s, 1]), BAD.map((s, i) => [s, 2]), { s: 16, lh: 36 }) });

  add({ s: 9, d: 20, ti: 'As powerful as any computer', b: 'S9.2',
    tech: 'Four formalisms as cards converge on one shape labelled "the computable functions". Keep the Church–Turing thesis worded as a thesis, not a theorem.',
    mo: ['Church\'s λ-definability (1936) and Turing\'s machines (1936).', 'Herbrand–Gödel computability and general recursive functions join: all four capture the same functions.', 'Caption: the Church–Turing thesis.'],
    vo: 'Church defined computable as definable in the lambda calculus. Turing defined it with his machines. They turned out to capture exactly the same functions, and so did every other definition people tried. The belief that this is the right notion of computable is the Church–Turing thesis.',
    why: 'Context from §1.12: Turing-completeness is why this tiny language matters.',
    svg: () => box(380, 220, 240, 110, 'g', { fo: 0.12 }) + t(500, 270, 'the computable', { a: 'middle', s: 20, c: 'g', w: 700 }) + t(500, 298, 'functions', { a: 'middle', s: 20, c: 'g', w: 700 }) +
      box(40, 60, 280, 90, 'b', { fo: 0.08 }) + t(180, 100, 'λ-definable', { a: 'middle', s: 20, c: 'b', w: 700 }) + t(180, 128, 'Church, 1936', { a: 'middle', s: 14, c: 'd' }) + arr(280, 150, 390, 220, 'b') +
      box(680, 60, 280, 90, 'a', { fo: 0.08 }) + t(820, 100, 'Turing machines', { a: 'middle', s: 20, c: 'a', w: 700 }) + t(820, 128, 'Turing, 1936', { a: 'middle', s: 14, c: 'd' }) + arr(720, 150, 610, 220, 'a') +
      frag(1, box(40, 400, 280, 90, 'v', { fo: 0.08 }) + t(180, 440, 'Herbrand–Gödel', { a: 'middle', s: 20, c: 'v', w: 700 }) + t(180, 468, 'systems of equations', { a: 'middle', s: 14, c: 'd' }) + arr(280, 400, 390, 330, 'v') +
        box(680, 400, 280, 90, 'o', { fo: 0.08 }) + t(820, 440, 'general recursive', { a: 'middle', s: 20, c: 'o', w: 700 }) + t(820, 468, 'functions', { a: 'middle', s: 14, c: 'd' }) + arr(720, 400, 610, 330, 'o')) +
      frag(2, t(500, 540, 'the Church–Turing thesis', { a: 'middle', s: 18, c: 'i', w: 700 })) });

  add({ s: 9, d: 40, ti: 'Neighbours and descendants', b: 'S9.3',
    tech: 'Four cards from §1.12 flip in one by one. The de Bruijn notation is illustrative (the book gives none; 1-based shown). The strategy card replays (λu. v)Ω from F30, with leftmost picking path A.',
    mo: ['Combinatory logic (Schönfinkel, 1924): just K and S. Pause and try: SKK ↠β λx. x.', 'de Bruijn indices: names replaced by numbers counting binders; α-conversion disappears. λx. λy. x ↦ λ λ 2 (illustrative).', 'Lisp (McCarthy, 1958): the first implementation as a programming language.', 'Evaluation strategies: always contracting the leftmost redex finds the normal form if one exists. (λu. v)Ω → v.', 'Further reading: Barendregt (1981), the standard reference; Hindley & Seldin (2008), a gentler start.'],
    vo: 'A few neighbours. Combinatory logic gets by with just two combinators, K and S, and no variables at all. De Bruijn replaced names with numbers, so renaming disappears. Lisp, in nineteen fifty-eight, turned the lambda calculus into a programming language. And since a term can have many redexes, languages need a strategy: always reducing the leftmost one is guaranteed to find the answer, if there is one.',
    why: 'The book\'s Further Reading (§1.12), compressed into four connections a programmer will recognise.',
    svg: () => card(30, 30, 455, 205, 'Combinatory logic · Schönfinkel, 1924', [], 'b') + term(50, 100, 'K := λxy. x', { s: 20 }) + term(50, 140, 'S := λxyz. xz(yz)', { s: 20 }) +
      t(50, 185, 'pause and try:', { s: 14, c: 'd' }) + term(170, 185, 'SKK ↠β λx. x', { s: 20 }) + t(50, 215, 'no variables bound at all', { s: 14, c: 'd' }) +
      frag(1, card(515, 30, 455, 205, 'de Bruijn indices', [], 'v') + term(535, 110, 'λx. λy. x', { s: 24 }) + t(720, 110, '↦', { s: 24, c: 'd' }) + t(760, 110, 'λ λ 2', { s: 24, m: 1, c: 'v', w: 700 }) +
        t(535, 160, 'count binders instead of naming them:', { s: 14, c: 'i' }) + t(535, 182, 'α-conversion disappears', { s: 14, c: 'i' }) + t(535, 215, 'illustrative notation', { s: 12, c: 'd', it: 1 })) +
      frag(2, card(30, 260, 455, 205, 'Lisp · McCarthy, 1958', [], 'a') + t(50, 340, '(lambda (x) (* x x))', { s: 20, m: 1, c: 'a' }) +
        t(50, 390, 'the first implementation of the', { s: 15 }) + t(50, 412, 'λ-calculus as a programming language', { s: 15 }) + t(50, 445, 'illustrative snippet', { s: 12, c: 'd', it: 1 })) +
      frag(3, card(515, 260, 455, 205, 'Evaluation strategies', [], 'g') + term(535, 340, '(λu. v)Ω  →β  v', { s: 24, hl: [[0, 8, 'g', 0.12]] }) +
        t(535, 390, 'leftmost redex first: finds the', { s: 15 }) + t(535, 412, 'normal form whenever one exists', { s: 15 })) +
      frag(4, t(500, 515, 'further reading: Barendregt (1981) · Hindley & Seldin (2008)', { a: 'middle', s: 16, c: 'd' })) });

  /* ============ S10 · Outro ============ */
  add({ s: 10, d: 40, ti: 'Types, as a filter', b: 'S10',
    tech: 'The red column lifts off the Ledger and hovers. A thin "types" layer slides under the three pieces like a sieve; xx and Ω bounce off it (red), the hero term drops through (green). End on the title card.',
    mo: ['The Ledger\'s red column lifts off and hovers.', 'A thin layer labelled "types" slides under the three pieces, like a filter.', 'xx and Ω bounce off it; the hero term passes through.', 'Title card: Nothing But Functions. Next in the book: the simply typed lambda calculus.'],
    vo: 'The untyped lambda calculus is beautiful, and dangerously permissive. A function can eat itself, a calculation can run forever, and every function has a fixed point. The fix is to add types: natural restrictions on which terms are allowed. Keep the good, and rule out the bad.',
    why: 'Ends on the chapter\'s own conclusion (§1.11): the negative properties are why the rest of the book adds types.',
    svg: () => box(560, 30, 400, 160, 'r', { fo: 0.06 }) + t(580, 62, 'what went wrong', { s: 16, c: 'r', w: 800 }) + BAD.map((s, i) => t(580, 95 + i * 30, '− ' + s.replace('\n', ' '), { s: 13.5 })).join('') +
      frag(1, pieces(40, 30, { k: 0.72 }) + `<rect x="40" y="250" width="920" height="16" rx="8" fill="#6aa9ff" fill-opacity=".35" stroke="#6aa9ff" stroke-width="2"/>` +
        t(500, 245, 'types', { a: 'middle', s: 16, c: 'b', w: 800 })) +
      frag(2, term(200, 225, 'xx', { s: 30, a: 'middle', wires: false, ink: 'r' }) + arr(185, 192, 150, 150, 'r') + term(330, 225, 'Ω', { s: 30, a: 'middle', ink: 'r' }) + arr(345, 192, 380, 150, 'r') +
        term(720, 330, HERO, { s: 24, a: 'middle', wires: false, ink: 'g' }) + arr(720, 270, 720, 300, 'g') + t(720, 365, 'passes through', { a: 'middle', s: 14, c: 'g' })) +
      frag(3, t(500, 460, 'Nothing But Functions', { a: 'middle', s: 44, w: 800 }) + t(500, 505, 'Next in the book: the simply typed lambda calculus', { a: 'middle', s: 17, c: 'd' })) });

  let acc = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = acc; acc += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: acc };
})(typeof window !== 'undefined' ? window : globalThis);
