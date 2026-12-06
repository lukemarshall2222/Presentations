/* Storyboard data for "Any Type Will Do" (Programming in Lean, video 3 of 4): one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration) · b: outline beat ids (OUTLINE.md §§ 10–14)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for the pause beat
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text, and stands alone. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, check, cross, ring, banner, R_, C_, PA, col, n1,
    lc, codeL, info, nope, rung, ladder, ttag, cbox, stencil, beads, cons, fmach, MW } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'A quick refresher', fam: 'in' },
    { id: 'S2', name: 'Types as arguments', fam: 'ge' },
    { id: 'S3', name: 'Lists', fam: 'ac' },
    { id: 'S4', name: 'Letting Lean find the type', fam: 'em' },
    { id: 'S5', name: 'The toolkit: Option, pairs, sums, Unit, Empty', fam: 'se' },
    { id: 'S6', name: 'When Lean says no', fam: 'er' },
    { id: 'S7', name: 'Outro', fam: 'tr' },
  ];

  const F = [];
  const add = f => F.push(f);
  const hd = (s, sub) => t(40, 50, s, { s: 24, w: 800 }) + (sub ? t(40, 76, sub, { s: 15, c: 'd' }) : '');
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  // a metavariable chip (grey) or a solved one (teal)
  const mchip = (x, y, l, c = 'd') => R_(x - 40, y - 17, 80, 34, c, 0.22, { rx: 17, fill: c }) + t(x, y + 6, l, { a: 'middle', s: 16, m: 1, c: c === 'd' ? 'p' : c, w: 700 });
  // a pet-name tag: gold tag, dog ears (inl, floppy) or cat ears (inr, pointed), the side under it
  const pet = (x, y, name, side, o = {}) => {
    const w = 150, h = 40;
    const ears = side === 'inl'
      ? `<ellipse cx="${x + 18}" cy="${y + 4}" rx="9" ry="15" transform="rotate(25 ${x + 18} ${y + 4})" fill="${col('p')}" fill-opacity=".35" stroke="${col('p')}" stroke-width="1.8"/>` +
        `<ellipse cx="${x + w - 18}" cy="${y + 4}" rx="9" ry="15" transform="rotate(-25 ${x + w - 18} ${y + 4})" fill="${col('p')}" fill-opacity=".35" stroke="${col('p')}" stroke-width="1.8"/>`
      : PA(`M${x + 10} ${y + 2} L${x + 20} ${y - 18} L${x + 32} ${y + 2} Z`, 'p', { fill: 'p', fo: 0.35, sw: 1.8 }) + PA(`M${x + w - 32} ${y + 2} L${x + w - 20} ${y - 18} L${x + w - 10} ${y + 2} Z`, 'p', { fill: 'p', fo: 0.35, sw: 1.8 });
    return ears + box(x, y, w, h, o.c || 'a', { fo: 0.14, rx: 8 }) + t(x + w / 2, y + 27, `"${name}"`, { a: 'middle', s: 17, m: 1, w: 600 }) +
      t(x + w / 2, y + h + 20, side === 'inl' ? 'Sum.inl · dog' : 'Sum.inr · cat', { a: 'middle', s: 13, c: 'd', m: 1 });
  };
  const PETS = [['Spot', 'inl'], ['Tiger', 'inr'], ['Fifi', 'inl'], ['Rex', 'inl'], ['Floof', 'inr']];

  /* ============ S0 · Cold open ============ */
  add({ s: 0, d: 34, ti: 'One length for every list', b: '10.hook',
    tech: 'Three lilac cons chains stacked on the left: [2, 3, 5, 7], ["Sourdough", "bread"], [true, false], each with a teal type tag (List Nat, List String, List Bool). Step 1: a blue machine "length" on the right; three arrows from the tags into it. Step 2: gold results 4 · 2 · 2 out of the spout; a teal caption "the type is just another argument".',
    mo: ['Three lists of three different types.', 'One length function takes them all.', '4, 2, 2. The type is just another argument.'],
    vo: "Here are three lists. Some prime numbers, a couple of words, and two true-or-false values. Each one has a different type. {s1} Now count them. Do you need three different length functions, one for each kind of entry? In Lean, you don't. One function handles all three. {s2} Four, two and two. The trick is that in Lean, a type can be passed to a function like any other argument. That one idea, and what it lets you build, is what this video is about.",
    why: 'A puzzle the viewer can feel before any syntax: one function, three types of list.',
    svg: () => cons(50, 110, [2, 3, 5, 7], { w: 70, gap: 22 }) + ttag(50, 190, ': List Nat') +
      cons(50, 240, ['"Sourdough"', '"bread"'], { w: 200, gap: 22, s: 15 }) + ttag(50, 320, ': List String') +
      cons(50, 370, ['true', 'false'], { w: 110, gap: 22 }) + ttag(50, 450, ': List Bool') +
      frag(1, fmach(680, 230, { l: 'length', w: 160, h: 90, sub: 'List α → Nat' }) +
        arr(480, 132, 660, 258, 'b', { sw: 2 }) + arr(556, 262, 660, 275, 'b', { sw: 2 }) + arr(380, 392, 660, 292, 'b', { sw: 2 })) +
      frag(2, arr(860, 275, 900, 275, 'a', { sw: 2.5 }) + t(910, 260, '4', { s: 24, m: 1, c: 'a', w: 700 }) + t(910, 288, '2', { s: 24, m: 1, c: 'a', w: 700 }) + t(910, 316, '2', { s: 24, m: 1, c: 'a', w: 700 }) +
        t(760, 400, 'the type is just another argument', { a: 'middle', s: 19, c: 'c', w: 700 })) });

  add({ s: 0, d: 30, ti: 'Title and road map', b: '10.hook',
    tech: 'Title "Any Type Will Do" large, centred; dim subtitle. Steps 1–5: five numbered road-map rows build under it: 1 types as arguments (teal), 2 lists (lilac), 3 letting Lean find the type (blue), 4 a toolkit: Option, pairs, sums (gold), 5 when Lean says no (rose).',
    mo: ['Any Type Will Do.', 'Types as arguments.', 'Lists.', 'Letting Lean find the type.', 'A toolkit: Option, pairs, sums.', 'When Lean says no.'],
    vo: "Here's the plan. {s1} First, types as arguments: datatypes and functions that work for any type. {s2} Then lists, the most common example, and why a list is shaped like a number. {s3} Then how Lean works out type arguments for you, and what to do when it can't. {s4} Then a small toolkit every Lean program uses: Option instead of null, pairs, and sums. {s5} And finally, a few messages you'll meet when Lean says no.",
    why: 'Sets out the five stops so each later frame has a place to land.',
    svg: () => t(500, 120, 'Any Type Will Do', { a: 'middle', s: 58, w: 800 }) + t(500, 158, 'polymorphism, lists and the standard toolkit in Lean', { a: 'middle', s: 19, c: 'd' }) +
      [['Types as arguments', 'c'], ['Lists', 'v'], ['Letting Lean find the type', 'b'], ['A toolkit: Option, pairs, sums', 'a'], ['When Lean says no', 'r']].map(([l, c], i) =>
        frag(i + 1, box(250, 190 + i * 64, 500, 52, c, { fo: 0.08 }) + t(285, 224 + i * 64, String(i + 1), { s: 24, c, w: 800 }) + t(325, 224 + i * 64, l, { s: 21, w: 600 }))).join('') });

  /* ============ S1 · A quick refresher ============ */
  add({ s: 1, d: 38, ti: 'Refresher: expressions and functions', b: 'recap',
    tech: 'Heading. Step 1: code card "def add1 (n : Nat) : Nat := n + 1" and a rewrite ladder: add1 7 ⇒ 7 + 1 ⇒ 8, the call glowing gold. Step 2, right: a blue machine "maximum" (Nat → Nat → Nat) fed a gold 3 outputs a second machine "maximum 3" (Nat → Nat); caption "one argument at a time".',
    mo: ['A quick refresher.', 'def names things; evaluation replaces until a value is left.', 'Every function has a type, and takes one argument at a time.'],
    vo: "First, a quick refresher, so everything here stands on its own. In Lean, a program is an expression, and running it means evaluating it. {s1} You define names with def. Here, add-one takes a natural number, a Nat, and adds one. To evaluate add-one of seven, Lean replaces the call with the body, seven plus one, and then that with eight. {s2} Every function has a type. Add-one's is Nat arrow Nat. And every function takes one argument at a time: maximum, given three, hands back a new function, waiting for the second number.",
    why: 'Viewers arriving cold get evaluation, def and function types in under a minute.',
    svg: () => hd('A quick refresher') +
      frag(1, codeL(40, 90, 420, ['def add1 (n : Nat) : Nat := n + 1'], { s: 17 }) +
        ladder(90, 200, ['⟦add1 7⟧', '⟦7 + 1⟧', '8'], { s: 22, gap: 50 }) + cap(40, 370, 'evaluation: replace, until only a value is left')) +
      frag(2, t(30 + 520, 120, 'add1 : Nat → Nat', { s: 18, m: 1, c: 'c' }) +
        t(518, 222, '3', { s: 24, m: 1, c: 'a', w: 700 }) + arr(536, 215, 552, 215, 'a', { sw: 2 }) +
        fmach(570, 170, { l: 'maximum', w: 150, h: 90, ls: 18, sub: 'Nat → Nat → Nat' }) + arr(738, 215, 772, 215, 'b', { sw: 2.5 }) +
        fmach(790, 170, { l: 'maximum 3', w: 150, h: 90, ls: 17, sub: 'Nat → Nat' }) +
        t(745, 310, 'one argument at a time', { a: 'middle', s: 17, c: 'b', w: 700 })) });

  add({ s: 1, d: 40, ti: 'Refresher: data from constructors', b: 'recap',
    tech: 'Top: "structure Point where x : Float, y : Float" and a lilac constructor box Point.mk with gold slots 1.5 and 2.8. Step 1: "inductive Nat where | zero | succ (n : Nat)" and the bead-string for 3 (three succ beads on a zero cap), caption "succ (succ (succ zero))". Step 2: "def pred … match n with | Nat.zero => Nat.zero | Nat.succ k => k"; two stencils, Nat.zero dimmed, Nat.succ k glowing green; "pred 3 ⇒ 2". Green banner.',
    mo: ['A structure bundles fields into a new type.', 'An inductive type: a choice of constructors. Nat: zero and succ.', 'match takes data apart, naming what is inside.'],
    vo: "Second: data. A structure bundles named fields into a brand-new type. A Point holds an x and a y, and its constructor, Point-dot-mk, just holds them, like a box with two slots. {s1} An inductive type offers a choice of constructors. The natural numbers are built from zero and succ, short for successor: one more than another number. So three is three succ beads on a zero cap. {s2} And you take data apart with match. The value drops through the first pattern it fits, and a name like k captures what's inside. That's all you need for what follows.",
    why: 'The three pictures this video builds on: constructor boxes, the bead-string, pattern stencils.',
    svg: () => hd('A quick refresher') +
      codeL(40, 80, 300, ['structure Point where', '  x : Float', '  y : Float'], { s: 16 }) + cbox(400, 112, 'Point.mk', [{ n: 'x', v: '1.5' }, { n: 'y', v: '2.8' }]) +
      frag(1, codeL(40, 205, 340, ['inductive Nat where', '  | zero : Nat', '  | succ (n : Nat) : Nat'], { s: 16 }) + beads(440, 250, 3, { lab: 1 }) + lc(440, 305, 'succ (succ (succ zero))', { s: 16 })) +
      frag(2, codeL(40, 330, 400, ['def pred (n : Nat) : Nat :=', '  match n with', '  | Nat.zero => Nat.zero', '  | Nat.succ k => k'], { s: 16 }) +
        stencil(480, 345, 200, 40, 'Nat.zero', { miss: 1 }) + stencil(480, 395, 200, 40, 'Nat.succ k', { fit: 1 }) + lc(720, 422, 'pred 3  ⇒  2', { s: 20 }) +
        banner('build data with constructors; take it apart with match', { y: 470 })) });

  /* ============ S2 · Types as arguments ============ */
  add({ s: 2, d: 40, ti: 'Types take arguments', b: '10.1',
    tech: 'Left column, mono with teal types: List Nat, List String, List (List Point). Step 1: grey column on the right: List<Nat>, List<String>, List<List<Point>> with the caption "C#, Java: angle brackets · Lean: a space". Step 2: two cards: teal "functional programming: polymorphism = types as arguments" (✓), grey "object-oriented: subclasses overriding behaviour" (dim).',
    mo: ['Lists of numbers, strings, lists of points.', 'Like List<Nat> elsewhere, with a space instead of angle brackets.', 'Polymorphism here means types as arguments.'],
    vo: "Start with something familiar. In Lean, types can take arguments. List Nat is a list of natural numbers, List String a list of strings, and List of List Point a list of lists of points. {s1} If you've used C-sharp or Java, that's List of Nat in angle brackets. Lean just uses a space, the same way it passes an argument to a function. {s2} In functional programming, this is what polymorphism means: datatypes and definitions that take types as arguments. It's not the object-oriented sense, of subclasses overriding their parent's behavior. Here, polymorphism always means types as arguments.",
    why: 'Anchors the word "polymorphism" to the meaning used for the rest of the video.',
    svg: () => hd('Types take arguments') +
      ['List Nat', 'List String', 'List (List Point)'].map((s, i) => lc(80, 140 + i * 50, s, { s: 22 })).join('') +
      frag(1, ['List<Nat>', 'List<String>', 'List<List<Point>>'].map((s, i) => t(560, 140 + i * 50, s, { s: 22, m: 1, c: 'd' })).join('') +
        cap(560, 290, 'C#, Java: angle brackets') + t(80, 290, 'Lean: a space, as for any argument', { s: 15, c: 'c', w: 600 })) +
      frag(2, box(60, 340, 420, 120, 'c', { fo: 0.08 }) + t(80, 372, 'functional programming', { s: 16, c: 'c', w: 700 }) + t(80, 408, 'polymorphism =', { s: 19, w: 600 }) + t(80, 438, 'types as arguments', { s: 19, w: 700, c: 'c' }) + check(450, 375, 'g', 26) +
        box(520, 340, 420, 120, 'd', { fo: 0.05 }) + t(540, 372, 'object-oriented', { s: 16, c: 'd', w: 700 }) + t(540, 408, 'polymorphism =', { s: 19, c: 'd', w: 600 }) + t(540, 438, 'subclasses overriding behaviour', { s: 19, c: 'd', w: 600 })) });

  add({ s: 2, d: 40, ti: 'A point of any type', b: '10.2',
    tech: 'Code: structure PPoint (α : Type) where x : α, y : α. Right: a lilac constructor box tabbed "PPoint α" with two teal α slots. Step 1: natOrigin : PPoint Nat := { x := Nat.zero, y := Nat.zero }; a second box "PPoint Nat" whose slots hold Nat.zero; teal "α := Nat" above it. Step 2: three teal lines "Nat : Type", "List String : Type", "PPoint Int : Type"; card: "Type: the type of types".',
    mo: ['PPoint takes a type, α, and uses it for both fields.', 'Give it Nat: every α becomes Nat.', 'Type is the type of types.'],
    vo: "Here's a point that works for any type. A plain Point insists its coordinates are Floats. But nothing about points needs that. P-Point takes a type, named alpha, and uses it for both fields. Greek letters are the custom for type arguments. {s1} Give it Nat, and alpha is replaced by Nat everywhere: both fields become Nats. Nat-origin is a P-Point of Nat with both coordinates zero. {s2} And what's the type of a type? It's called Type. Nat, List String and P-Point Int all have type Type. Types are ordinary values, so passing one needs no special syntax.",
    why: 'The template picture: a box whose slots are typed by a socket.',
    svg: () => hd('A point of any type') +
      codeL(40, 85, 420, ['structure PPoint (α : Type) where', '  x : α', '  y : α'], { s: 17 }) +
      cbox(560, 110, 'PPoint α', [{ n: 'x', v: 'α', c: 'c' }, { n: 'y', v: 'α', c: 'c' }]) +
      frag(1, codeL(40, 230, 520, ['def natOrigin : PPoint Nat :=', '  { x := Nat.zero, y := Nat.zero }'], { s: 17 }) +
        lc(620, 222, 'α := Nat', { s: 18 }) + cbox(620, 270, 'PPoint Nat', [{ n: 'x', v: 'Nat.zero' }, { n: 'y', v: 'Nat.zero' }])) +
      frag(2, ['Nat : Type', 'List String : Type', 'PPoint Int : Type'].map((s, i) => lc(80, 390 + i * 40, s, { s: 20 })).join('') +
        box(560, 370, 380, 100, 'c', { fo: 0.08 }) + t(580, 405, 'Type', { s: 20, m: 1, c: 'c', w: 700 }) + t(580, 440, 'the type of types', { s: 18, w: 600 })) });

  add({ s: 2, d: 39, ti: 'A function that takes a type', b: '10.3',
    tech: 'Code card at y 110: def replaceX (α : Type) (point : PPoint α) (newX : α) : PPoint α := { point with x := newX }. Step 1: teal dashed arcs above the first line, from the first α to each later α; caption "later arguments refer back to α". Step 2: #check (replaceX) and an infoview in teal: replaceX : (α : Type) → PPoint α → α → PPoint α; the "(α : Type)" part ringed.',
    mo: ['replaceX: its first argument is a type.', 'Later arguments mention α.', '#check: the type names its first argument.'],
    vo: "Functions can take types too. Replace-X swaps out the x coordinate of a P-Point. To work for points of any type, its first argument is the type itself, alpha. {s1} The later arguments mention alpha: the point is a P-Point of alpha, and the new x is an alpha. Whatever type comes first, the rest must agree with it. {s2} Ask Lean for its type with hash-check, and you'll see the first argument named inside the type: alpha, of type Type, then arrow P-Point alpha, arrow alpha, arrow P-Point alpha. The later parts refer back to that name.",
    why: 'Shows the dependent arrow without the jargon: a type that names its argument.',
    svg: () => {
      const L1 = 'def replaceX (α : Type) (point : PPoint α) (newX : α) : PPoint α :=';
      const xs = [...L1.matchAll(/α/g)].map(m => 56 + m.index * 16 * MW + 4.8);
      const arcs = xs.slice(1).map((x, k) => PA(`M${n1(xs[0])} 126 Q${n1((xs[0] + x) / 2)} ${n1(92 - k * 6)} ${n1(x)} 126`, 'c', { sw: 2, dash: 1 }) + C_(x, 128, 3, 'c', 1, { sw: 0 })).join('');
      return hd('A function that takes a type') +
        codeL(40, 110, 700, [L1, '  { point with x := newX }'], { s: 16 }) +
        frag(1, arcs + C_(xs[0], 128, 4, 'c', 1, { sw: 0 }) + cap(760, 140, 'later arguments', { c: 'c', w: 600 }) + cap(760, 160, 'refer back to α', { c: 'c', w: 600 })) +
        frag(2, codeL(40, 230, 340, ['#check (replaceX)'], { s: 17 }) +
          info(40, 310, 640, ['replaceX : (α : Type) → PPoint α → α → PPoint α'], { lc: 'c', s: 17 }) +
          R_(163, 341, 110, 30, 'c', 0.1, { rx: 8, sw: 2 }) + cap(40, 420, 'the first argument has a name, and the rest of the type uses it'));
    } });

  add({ s: 2, d: 41, ti: 'Substitution, one level up', b: '10.3',
    tech: 'Rows in mono, no arrows between them: replaceX : (α : Type) → PPoint α → α → PPoint α; then, one per step, replaceX Nat : PPoint Nat → Nat → PPoint Nat; replaceX Nat natOrigin : Nat → PPoint Nat; replaceX Nat natOrigin 5 : PPoint Nat. The newly applied argument glows gold on each row. Step 4: #eval replaceX Nat natOrigin 5, infoview { x := 5, y := 0 }, and a PPoint Nat box with 5 and 0.',
    mo: ['The type of replaceX.', 'Give it Nat: every α in the rest becomes Nat.', 'Give it natOrigin: a function from Nat is left.', 'Give it 5: a PPoint Nat.', 'Evaluating it works as usual.'],
    vo: "Watch what happens as you supply the arguments one at a time. {s1} Give replace-X the type Nat, and every alpha in the rest of its type becomes Nat. It's exactly how a function call works: the argument's name is replaced by its value, only this time in the type. {s2} Give it nat-origin, and what's left is a function from Nat to a P-Point of Nat. {s3} Give it five, and you have a P-Point of Nat. {s4} And evaluating it works as usual: x is five, y is still zero. A type argument doesn't get in the way of running the code.",
    why: 'The key insight of the section: substitution works the same in types as in values.',
    svg: () => hd('Substitution, one level up') +
      rung(60, 115, 'replaceX : (α : Type) → PPoint α → α → PPoint α', { s: 18, arrow: false }) +
      frag(1, rung(60, 165, '⟦replaceX Nat⟧ : PPoint Nat → Nat → PPoint Nat', { s: 18, arrow: false })) +
      frag(2, rung(60, 215, 'replaceX Nat ⟦natOrigin⟧ : Nat → PPoint Nat', { s: 18, arrow: false })) +
      frag(3, rung(60, 265, 'replaceX Nat natOrigin ⟦5⟧ : PPoint Nat', { s: 18, arrow: false })) +
      frag(4, codeL(40, 320, 440, ['#eval replaceX Nat natOrigin 5'], { s: 17 }) + info(510, 320, 260, ['{ x := 5, y := 0 }']) +
        cbox(60, 440, 'PPoint Nat', [{ n: 'x', v: '5' }, { n: 'y', v: '0' }]) + cap(300, 470, 'same rule as for values: replace the name with what you gave')) });

  add({ s: 2, d: 39, ti: 'Types that depend on values', b: '10.4',
    tech: 'Code card (8 lines): inductive Sign where | pos | neg; def posOrNegThree (s : Sign) : match s with | Sign.pos => Nat | Sign.neg => Int := match s with | Sign.pos => (3 : Nat) | Sign.neg => (-3 : Int). Step 1: the type line glows teal and the body arms gold; right, a table: Sign.pos → Nat → 3, Sign.neg → Int → -3. Step 2: teal card "a type computed from a value: dependent types".',
    mo: ['Any argument can be named, not just a type. A Sign: pos or neg.', 'The return type is a match on the sign; the body matches in lockstep.', 'A type that depends on a value.'],
    vo: "Type arguments are named, so later types can refer to them. But nothing says only types can be named. Here's a type with two values, positive and negative. {s1} Pos-or-neg-three takes a sign, and its return type is computed by a match on that sign: Nat for positive, Int for negative. The body matches on the same sign: three as a Nat, or minus three as an Int. The two matches move in lockstep. {s2} A type that depends on a value. That's what the phrase dependent types means, and it's the most unusual thing about Lean.",
    why: 'A short teaser of dependent types, kept concrete and under a minute.',
    svg: () => hd('Types that depend on values') +
      codeL(40, 85, 560, ['inductive Sign where', '  | pos', '  | neg', '', 'def posOrNegThree (s : Sign) :', '    match s with | Sign.pos => Nat | Sign.neg => Int :=', '  match s with', '  | Sign.pos => (3 : Nat)', '  | Sign.neg => (-3 : Int)'], { s: 15 }) +
      frag(1, R_(46, 85 + 16 + 5 * 21.75 - 2, 548, 21.75, 'c', 0.16, { rx: 4, sw: 1.2 }) + R_(46, 85 + 16 + 7 * 21.75 - 2, 548, 43.5, 'a', 0.14, { rx: 4, sw: 1.2 }) +
        t(650, 120, 'argument', { s: 14, c: 'd', w: 700 }) + t(790, 120, 'type', { s: 14, c: 'c', w: 700 }) + t(880, 120, 'value', { s: 14, c: 'a', w: 700 }) +
        lc(650, 165, 'Sign.pos', { s: 18 }) + lc(790, 165, 'Nat', { s: 18 }) + lc(880, 165, '3', { s: 18 }) +
        lc(650, 215, 'Sign.neg', { s: 18 }) + lc(790, 215, 'Int', { s: 18 }) + lc(880, 215, '-3', { s: 18 }) + line(640, 185, 950, 185, 'k')) +
      frag(2, box(40, 410, 900, 80, 'c', { fo: 0.08 }) + t(60, 445, 'a type computed from a value', { s: 22, w: 700 }) + t(60, 475, 'this is what “dependent types” means', { s: 17, c: 'c', w: 600 })) });

  add({ s: 2, d: 33, ti: 'Evaluating in the type, too', b: '10.4',
    tech: 'Two columns, headed "the expression" (gold) and "its type" (teal). Row 0: posOrNegThree Sign.pos | match Sign.pos with | Sign.pos => Nat | …. Step 1: the body unfolds: match Sign.pos with | Sign.pos => (3 : Nat) | … (type unchanged). Step 2: both resolve: (3 : Nat) | Nat. Step 3: 3 with a teal ": Nat" tag. The match arms are cut with "…" on screen.',
    mo: ['Apply it to Sign.pos: the expression and its type.', 'The name is replaced by its body, a match.', 'Both matches pick the pos branch.', 'The value: 3, a Nat.'],
    vo: "Here's how that evaluates. Apply pos-or-neg-three to positive. On the left, the expression. On the right, its type, which mentions the very same sign. {s1} First, the function's name is replaced by its body: a match on the sign. {s2} Now both matches can be decided at once. The sign is positive, so the value becomes three, as a Nat, and the type becomes Nat. {s3} Three, of type Nat. Evaluation happens in the expression and in its type, by the same rules.",
    why: 'Makes "evaluation in the type" visible: two ladders that move together.',
    svg: () => hd('Evaluating in the type, too') +
      t(60, 110, 'the expression', { s: 15, c: 'a', w: 700 }) + t(560, 110, 'its type', { s: 15, c: 'c', w: 700 }) + line(530, 95, 530, 440, 'k') +
      rung(60, 150, 'posOrNegThree Sign.pos', { s: 16, arrow: false }) + rung(560, 150, 'match Sign.pos with | Sign.pos => Nat | …', { s: 15, arrow: false }) +
      frag(1, rung(60, 230, 'match Sign.pos with', { s: 16 }) + lc(60, 256, '| Sign.pos => (3 : Nat) | …', { s: 16 }) + rung(560, 230, 'match Sign.pos with | Sign.pos => Nat | …', { s: 15 })) +
      frag(2, rung(60, 330, '(3 : Nat)', { s: 18 }) + rung(560, 330, 'Nat', { s: 18 })) +
      frag(3, rung(60, 410, '3', { s: 24 }) + ttag(100, 410, ': Nat', { s: 17 }) + check(500, 412, 'g', 26)) });

  /* ============ S3 · Lists ============ */
  add({ s: 3, d: 33, ti: 'Lists, in square brackets', b: '11.1',
    tech: 'Code: def primesUnder10 : List Nat := [2, 3, 5, 7]. Step 1: code: inductive List (α : Type) where | nil : List α | cons : α → List α → List α; right, two lilac boxes: List.nil (empty) and List.cons with slots head (teal α) and tail (lilac List α). Step 2: captions "nil: the empty list", "cons: a head in front of a tail"; small dim note bottom-left "the library definition differs slightly".',
    mo: ['A list: in square brackets.', 'Behind the brackets: an inductive type with a type argument.', 'nil is empty; cons puts a head in front of a tail.'],
    vo: "Lean's standard list is written in square brackets. Primes-under-ten is the list two, three, five, seven: a List of Nat. {s1} Behind the brackets, List is an inductive type, and like P-Point, it takes a type argument: alpha, the type of its entries. The real library definition differs slightly, but this is the idea. {s2} It has two constructors. Nil is the empty list. Cons takes an entry, called the head, and another list, called the tail, and puts the head in front.",
    why: 'Connects the familiar bracket syntax to constructors the viewer already understands.',
    svg: () => hd('Lists') +
      codeL(40, 85, 520, ['def primesUnder10 : List Nat := [2, 3, 5, 7]'], { s: 17 }) +
      frag(1, codeL(40, 175, 520, ['inductive List (α : Type) where', '  | nil : List α', '  | cons : α → List α → List α'], { s: 17 }) +
        cbox(640, 200, 'List.nil', []) + cbox(640, 320, 'List.cons', [{ n: 'head', v: 'α', c: 'c' }, { n: 'tail', v: 'List α', c: 'v' }])) +
      frag(2, t(780, 236, 'the empty list', { s: 17, w: 600 }) + t(640, 430, 'a head in front of a tail', { s: 17, w: 600 }) +
        cap(40, 520, 'the library’s own definition differs slightly')) });

  add({ s: 3, d: 33, ti: 'Behind the brackets: a chain of cons cells', b: '11.1',
    tech: 'Code: def explicitPrimesUnder10 : List Nat := List.cons 2 (List.cons 3 (List.cons 5 (List.cons 7 List.nil))). Step 1: a lilac cons chain 2 → 3 → 5 → 7 → nil, each cell labelled "cons". Step 2: caption "n entries: n cons cells, then nil"; green ✓ "[2, 3, 5, 7] is the same list".',
    mo: ['The same list, built with its constructors.', 'Each cons: an entry and an arrow to the rest.', 'Completely equivalent; the brackets are easier to read.'],
    vo: "Written out with its constructors, the same list looks like this: cons two, onto cons three, onto cons five, onto cons seven, onto nil. {s1} Picture each cons as a cell with two slots: an entry, and an arrow to the rest of the list. The chain ends at nil. {s2} A list with n entries has exactly n cons cells, and the last one points at nil. The two definitions are completely equivalent. The brackets are just much easier to read.",
    why: 'Introduces the cons-chain picture used for every list from here on.',
    svg: () => hd('Behind the brackets') +
      codeL(40, 85, 700, ['def explicitPrimesUnder10 : List Nat :=', '  List.cons 2 (List.cons 3 (List.cons 5 (List.cons 7 List.nil)))'], { s: 16 }) +
      frag(1, cons(80, 240, [2, 3, 5, 7], { lab: 1 })) +
      frag(2, t(80, 350, 'n entries: n cons cells, then nil', { s: 19, w: 600 }) + check(92, 402, 'g', 24) + lc(115, 402, '[2, 3, 5, 7]', { s: 19 }) + t(268, 402, 'is the very same list', { s: 18, w: 600 })) });

  add({ s: 3, d: 42, ti: 'A list is a number with luggage', b: '11.2',
    tech: 'Top left: the Nat bead-string for 2 (two succ beads, zero cap), "a Nat: 2". Step 1: the bead-string for 4 with gold cargo boxes 2, 3, 5, 7 hanging under the beads: "a list: beads with luggage". Step 2: card on the right "length: each cons → succ, nil → zero". Step 3: rewrite ladder across the bottom (s 15): length String ["Sourdough", "bread"] ⇒ length String (List.cons "Sourdough" (List.cons "bread" List.nil)) ⇒ Nat.succ (length String (List.cons "bread" List.nil)) ⇒ Nat.succ (Nat.succ (length String List.nil)) ⇒ Nat.succ (Nat.succ Nat.zero) ⇒ 2.',
    mo: ['A Nat: succ beads on a zero cap.', 'A list: the same shape, with luggage.', 'Length: drop the luggage. cons → succ, nil → zero.', 'length String ["Sourdough", "bread"] ⇒ … ⇒ 2.'],
    vo: "Here's a useful way to see a list. Remember the natural numbers: a string of succ beads on a zero cap. Two is two beads. {s1} A list is the same shape with luggage. Every cons is a bead with an entry hanging off it, and nil is the cap. A list is a number with luggage. {s2} So finding a list's length means dropping the luggage: replace each cons with a succ, and nil with zero. {s3} For the list sourdough, bread: unfold the brackets, turn the first cons into a succ, then the second, and nil into zero. Two succs on zero is two.",
    why: 'The memorable image of the section; it also explains why length looks like a Nat function.',
    svg: () => hd('A number with luggage') +
      cap(60, 100, 'a Nat: 2') + beads(60, 130, 2, { lab: 1, r: 18 }) +
      frag(1, cap(330, 100, 'a list: beads with luggage') + beads(330, 130, 4, { r: 18, d: 66, cargo: [2, 3, 5, 7] })) +
      frag(2, box(670, 90, 290, 110, 'b', { fo: 0.08 }) + t(690, 120, 'length', { s: 16, c: 'b', w: 700 }) + lc(690, 155, 'cons ↦ succ', { s: 17 }) + lc(690, 185, 'nil  ↦ zero', { s: 17 })) +
      frag(3, ladder(80, 260, ['length String ["Sourdough", "bread"]', 'length String (List.cons "Sourdough" (List.cons "bread" List.nil))', 'Nat.succ (length String (List.cons "bread" List.nil))',
        'Nat.succ (Nat.succ (length String List.nil))', 'Nat.succ (Nat.succ Nat.zero)', '2'], { s: 15, gap: 46 })) });

  add({ s: 3, d: 44, ti: 'Functions follow the shape of the data', b: '11.3',
    tech: 'Code: def length (α : Type) (xs : List α) : Nat := match xs with | List.nil => Nat.zero | List.cons y ys => Nat.succ (length α ys). Step 1: right, List.nil and List.cons boxes, dashed lilac lines from each match arm to its constructor; caption "one arm per constructor". Step 2: the same function with [] and y :: ys patterns; labels "[] is nil · :: is cons". Step 3: bottom-left note: xs, ys said "exes", "whys".',
    mo: ['length: polymorphic and recursive.', 'One match arm for each constructor.', 'Shorter patterns: [] for nil, :: for cons.', 'xs and ys: “exes” and “whys”.'],
    vo: "Here's length as a function. It takes the entry type alpha, and a list of alphas, called exes. It's polymorphic, because it takes a type, and recursive, because it calls itself. {s1} Notice the shape. The list type has two constructors, so the match has two arms: nil gives zero, and cons gives succ of the length of the tail. Recursive data leads to recursive functions, and polymorphic data to polymorphic ones. {s2} Lean lets you write the patterns the way lists are written: empty brackets for nil, and a double colon, read cons, between head and tail. {s3} And names like exes and whys are plurals: lists of x's and y's.",
    why: 'States the design rule "functions follow the shape of the data" with the picture next to the code.',
    svg: () => hd('Functions follow the shape of the data') +
      codeL(40, 85, 560, ['def length (α : Type) (xs : List α) : Nat :=', '  match xs with', '  | List.nil => Nat.zero', '  | List.cons y ys => Nat.succ (length α ys)'], { s: 17 }) +
      frag(1, cbox(700, 110, 'List.nil', []) + cbox(700, 210, 'List.cons', [{ n: 'y', v: 'α', c: 'c' }, { n: 'ys', v: 'List α', c: 'v' }]) +
        line(400, 163, 696, 139, 'v', { dash: 1 }) + line(560, 188, 696, 239, 'v', { dash: 1 }) + cap(700, 312, 'one arm per constructor', { c: 'v', w: 600 })) +
      frag(2, codeL(40, 300, 560, ['def length (α : Type) (xs : List α) : Nat :=', '  match xs with', '  | [] => 0', '  | y :: ys => Nat.succ (length α ys)'], { s: 17 }) +
        lc(640, 380, '[]', { s: 20 }) + t(680, 380, 'is nil', { s: 17, w: 600 }) + lc(640, 420, '::', { s: 20 }) + t(680, 420, 'is cons', { s: 17, w: 600 })) +
      frag(3, t(40, 470, 'xs, ys: plurals, said “exes” and “whys”', { s: 16, c: 'd', w: 600 })) });

  /* ============ S4 · Letting Lean find the type ============ */
  add({ s: 4, d: 37, ti: 'Let Lean work out the type', b: '12.1',
    tech: 'Code: #eval replaceX Nat natOrigin 5 and #eval length String ["Sourdough", "bread"], the type arguments Nat and String ringed in grey: "already decided by the later arguments". Step 1: def replaceX {α : Type} (point : PPoint α) (newX : α) : PPoint α := { point with x := newX }, the braces glowing blue. Step 2: #eval replaceX natOrigin 5 with the infoview { x := 5, y := 0 }; below, natOrigin with its teal tag ": PPoint Nat" and an arrow to "α := Nat".',
    mo: ['Passing the type every time is bureaucratic.', 'Curly braces make an argument implicit.', 'Lean fills it in from the other arguments’ types.'],
    vo: "Passing the type every time is bureaucratic. In replace-X Nat nat-origin five, the Nat is already decided by nat-origin: it's a P-Point of Nat. The same goes for String in length String sourdough bread. {s1} So Lean lets you make an argument implicit: wrap it in curly braces instead of parentheses. Now alpha isn't written at the call. {s2} Lean fills it in itself, by looking at the types of the arguments you did give. Nat-origin's type tag says P-Point Nat, so alpha must be Nat. The answer is the same as before.",
    why: 'Motivates implicit arguments by the redundancy the viewer has just seen.',
    svg: () => hd('Let Lean work out the type') +
      codeL(40, 85, 560, ['#eval replaceX Nat natOrigin 5', '#eval length String ["Sourdough", "bread"]'], { s: 17 }) +
      R_(205, 103, 39, 25, 'd', 0.1, { rx: 6 }) + R_(184, 128, 70, 25, 'd', 0.1, { rx: 6 }) + cap(620, 125, 'already decided by', { w: 600 }) + cap(620, 145, 'the later arguments', { w: 600 }) +
      frag(1, codeL(40, 200, 700, ['def replaceX {α : Type} (point : PPoint α) (newX : α) : PPoint α :=', '  { point with x := newX }'], { s: 16 }) +
        R_(177, 215, 104, 24, 'b', 0.14, { rx: 6 }) + cap(760, 240, 'curly braces:', { c: 'b', w: 700 }) + cap(760, 260, 'an implicit argument', { c: 'b', w: 700 })) +
      frag(2, codeL(40, 310, 420, ['#eval replaceX natOrigin 5'], { s: 17 }) + info(490, 310, 260, ['{ x := 5, y := 0 }']) +
        lc(60, 450, 'natOrigin', { s: 19 }) + ttag(170, 450, ': PPoint Nat', { s: 16 }) + arr(320, 444, 380, 444, 'c', { sw: 2.5 }) + lc(395, 450, 'α := Nat', { s: 20 })) });

  add({ s: 4, d: 37, ti: 'Implicitly, and by name', b: '12.2',
    tech: 'Code: def length {α : Type} (xs : List α) : Nat := match xs with | [] => 0 | y :: ys => Nat.succ (length ys). Step 1: #eval length primesUnder10 and #eval primesUnder10.length, infoview 4 and 4; caption "the library’s List.length: dot notation works". Step 2: #check List.length (α := Int), infoview (teal) List.length : List Int → Nat; caption "give an implicit argument by name".',
    mo: ['length with an implicit type.', 'Apply it directly: 4. The library calls it List.length.', 'Name an implicit argument when you need to.'],
    vo: "Length works the same way. With alpha in curly braces, the recursive call is just length of whys, and you can apply it straight to primes-under-ten. {s1} Four. The standard library calls this function List-dot-length, so the dot notation you'd use for a structure's fields works too: primes-under-ten dot length, also four. {s2} Sometimes Lean can't work out an implicit argument, or you want to fix it yourself. Then give it by name, in parentheses, with colon-equals. List-dot-length with alpha set to Int is a function from lists of integers to Nat.",
    why: 'Covers dot notation for lists and the named-argument escape hatch in one frame.',
    svg: () => hd('Implicitly, and by name') +
      codeL(40, 85, 600, ['def length {α : Type} (xs : List α) : Nat :=', '  match xs with', '  | [] => 0', '  | y :: ys => Nat.succ (length ys)'], { s: 17 }) +
      frag(1, codeL(40, 240, 420, ['#eval length primesUnder10', '#eval primesUnder10.length'], { s: 17 }) + info(490, 240, 120, ['4', '4']) +
        cap(640, 270, 'the library’s List.length,', { w: 600 }) + cap(640, 290, 'so dot notation works', { w: 600 })) +
      frag(2, codeL(40, 370, 420, ['#check List.length (α := Int)'], { s: 17 }) + info(490, 370, 350, ['List.length : List Int → Nat'], { lc: 'c', s: 17 }) +
        cap(40, 480, 'give an implicit argument by name: (α := Int)', { w: 600 })) });

  add({ s: 4, d: 41, ti: 'When there’s nothing to look at', b: '12.3',
    tech: 'Code: #eval [].head?; dim caption "head? asks for a list’s first entry, if it has one". Step 1: two rose "Lean says no" cards, each cut to two lines: "don’t know how to synthesize implicit argument `α`" with "@_root_.List.head? ?m.3 []" and with "@List.nil ?m.3". Step 2: right, an empty list (a lone nil cap) and two grey ?m.3 chips joined by a dashed grey thread; caption "a metavariable: an unknown part of the program · same name, same unknown".',
    mo: ['Ask for the first entry of the empty list.', 'Two errors: Lean can’t find α.', '?m.3: one unknown, used twice.'],
    vo: "Here's a case where inference fails. Head-question-mark asks for the first entry of a list, if it has one. Try it on the empty list. {s1} Lean replies with two errors. It doesn't know how to synthesize the implicit argument alpha: once for head-question-mark, and once for the empty list itself. The empty list has no entries, so there's nothing to read the type from. {s2} The question-mark-m-three in the messages is a metavariable: an unknown part of the program. Both messages use the same one, so Lean knows the two unknowns are the same type. It just doesn't know which type.",
    why: 'Teaches the viewer to read ?m.N in messages, which they will meet constantly.',
    svg: () => hd('When there’s nothing to look at') +
      codeL(40, 85, 300, ['#eval [].head?'], { s: 18 }) + cap(360, 112, 'head? asks for a list’s first entry, if it has one') +
      frag(1, nope(40, 170, 500, ['don\'t know how to synthesize implicit argument `α`', '  @_root_.List.head? ?m.3 []'], null, { s: 14 }) +
        nope(40, 290, 500, ['don\'t know how to synthesize implicit argument `α`', '  @List.nil ?m.3'], 'an empty list: no entry to read the type from', { s: 14 })) +
      frag(2, box(640, 180, 60, 40, 'v', { l: 'nil', ls: 15, lm: 1, fo: 0.3, rx: 6 }) + cap(720, 206, 'nothing inside') +
        mchip(680, 290, '?m.3') + mchip(880, 290, '?m.3') + PA('M720 290 Q780 330 840 290', 'd', { sw: 2, dash: 1 }) +
        t(780, 360, 'a metavariable: an unknown', { a: 'middle', s: 16, c: 'p', w: 600 }) + t(780, 384, 'same name, same unknown', { a: 'middle', s: 16, c: 'p', w: 600 })) });

  add({ s: 4, d: 31, ti: 'Telling Lean the type', b: '12.3',
    tech: 'Opening: the two grey ?m.3 chips and their thread (from the frame before). Step 1: #eval [].head? (α := Int), infoview none; the grey chips fade, teal Int chips take their place. Step 2: #eval ([] : List Int).head?, infoview none; caption "a type annotation works too". Step 3: green banner: a metavariable in a message means: add a type.',
    mo: ['One unknown, used twice.', 'Name the implicit argument: both unknowns solved.', 'Or annotate the list.', 'Rule of thumb: ?m in a message means add a type.'],
    vo: "The fix is to give Lean the missing piece. {s1} Name the implicit argument: head-question-mark with alpha set to Int. Now both unknowns are solved at once, and the answer is none: an empty list has no first entry. {s2} Or annotate the list itself: the empty list, as a List of Int. Same answer. {s3} A rule of thumb worth keeping: when an error mentions a metavariable, Lean is missing a type, and an annotation usually fixes it.",
    why: 'Closes the loop with both fixes and a reusable rule.',
    svg: () => hd('Telling Lean the type') +
      fragOut(1, mchip(680, 330, '?m.3') + mchip(880, 330, '?m.3')) + PA('M720 330 Q780 370 840 330', 'd', { sw: 2, dash: 1 }) +
      frag(1, codeL(40, 90, 460, ['#eval [].head? (α := Int)'], { s: 18 }) + info(530, 90, 140, ['none']) + mchip(680, 330, 'Int', 'c') + mchip(880, 330, 'Int', 'c')) +
      frag(2, codeL(40, 200, 460, ['#eval ([] : List Int).head?'], { s: 18 }) + info(530, 200, 140, ['none']) + cap(40, 300, 'a type annotation works too', { w: 600 })) +
      frag(3, banner('a metavariable (?m) in a message usually means: add a type', { y: 450, label: 'Rule of thumb' })) });

  /* ============ S5 · The toolkit ============ */
  add({ s: 5, d: 40, ti: 'Option, instead of null', b: '13.1',
    tech: 'Code: inductive Option (α : Type) : Type where | none : Option α | some (val : α) : Option α. Right: a "some" box holding gold 360, an empty "none" box. Step 1: a teal dashed slot "expects Int"; an Option box "some 360" bounces off it with a rose ✗; caption "look inside first". Step 2: green banner "the type checker won’t let you forget the check for nothing".',
    mo: ['Option: some holds a value; none holds nothing.', 'An Option Int is not an Int.', 'You can’t forget the check for “nothing”.'],
    vo: "Many languages mark a missing value with null. Lean doesn't. Instead, the standard library has a type called Option, which wraps another type with a way to say nothing's there. Some holds a value. None holds nothing. {s1} An Option Int is a different type from Int, so you can't use one where an Int is expected. You have to look inside first, and decide what to do about none. {s2} That means the type checker won't let you forget the check for a missing value. A nullable type in C-sharp or Kotlin does something similar, with one important difference.",
    why: 'Introduces Option by contrast with null, the problem every programmer knows.',
    svg: () => hd('Option, instead of null') +
      codeL(40, 85, 500, ['inductive Option (α : Type) : Type where', '  | none : Option α', '  | some (val : α) : Option α'], { s: 17 }) +
      cbox(620, 115, 'some', [{ n: 'val', v: '360' }]) + cbox(800, 115, 'none', []) +
      frag(1, R_(80, 270, 200, 70, 'c', 0.04, { rx: 10, dash: 1 }) + t(180, 312, 'expects Int', { a: 'middle', s: 17, c: 'c', w: 600 }) +
        cbox(400, 282, 'some', [{ v: '360' }]) + arr(395, 311, 300, 305, 'r', { sw: 2.5, dash: 1 }) + cross(340, 290, 'r', 28) + t(400, 380, 'look inside first, and handle none', { s: 17, w: 600 })) +
      frag(2, banner('the type checker won’t let you forget the check for nothing', { y: 450 })) });

  add({ s: 5, d: 33, ti: 'Options nest', b: '13.1',
    tech: 'Heading type in mono: Option (Option Int). Three values side by side: an empty none box; a some box holding an empty none box; a some box holding a some box holding 360; mono labels under each. Step 1: grey: Kotlin "T??" two nested dashed grey boxes collapse into one: "T?? = T?". Step 2: dim caption "rarely matters; sometimes it does".',
    mo: ['Option (Option Int): none, some none, some (some 360).', 'Kotlin’s nullable types don’t nest.', 'Rarely matters; sometimes it does.'],
    vo: "Here's that difference. Options nest. An Option of Option Int has three kinds of value: none; some none, a box holding an empty box; and some of some three-sixty. {s1} Kotlin's nullable types don't nest that way. A doubly nullable type is the same as a singly nullable one, so the inner layer simply disappears. {s2} It rarely matters in practice. But when you need to tell 'there was no answer' apart from 'the answer was nothing', the extra layer is there.",
    why: 'Boxes in boxes make the nesting obvious without any theory.',
    svg: () => hd('Options nest') + lc(40, 105, 'Option (Option Int)', { s: 22 }) +
      cbox(60, 180, 'none', [], { h: 100, w: 150 }) + lc(60, 330, 'none', { s: 18 }) +
      cbox(300, 180, 'some', [{ v: '', w: 130, c: 'v', empty: 1 }], { h: 100 }) + cbox(322, 226, 'none', [], { h: 40 }) + lc(300, 330, 'some none', { s: 18 }) +
      cbox(600, 180, 'some', [{ v: '', w: 130, c: 'v', empty: 1 }], { h: 100 }) + cbox(622, 226, 'some', [{ v: '360', w: 64 }], { h: 40, s: 15 }) + lc(600, 330, 'some (some 360)', { s: 18 }) +
      frag(1, t(60, 400, 'Kotlin:', { s: 17, c: 'd', w: 700 }) + t(140, 400, 'T??', { s: 20, m: 1, c: 'd', w: 700 }) +
        R_(200, 375, 90, 50, 'd', 0.05, { rx: 8, dash: 1 }) + R_(212, 385, 66, 30, 'd', 0.05, { rx: 6, dash: 1 }) + arr(305, 400, 350, 400, 'd', { sw: 2 }) +
        R_(365, 380, 70, 40, 'd', 0.05, { rx: 8, dash: 1 }) + t(450, 405, '= T?   the inner layer disappears', { s: 17, c: 'd', w: 600 })) +
      frag(2, cap(60, 480, 'rarely matters, but sometimes you need to tell “no answer” from “the answer was nothing”', { w: 600 })) });

  add({ s: 5, d: 39, ti: 'head?, head!, headD and head', b: '13.1',
    tech: 'Code: def List.head? {α : Type} (xs : List α) : Option α := match xs with | [] => none | y :: _ => some y. Right: #eval primesUnder10.head? → some 2. Step 1: the "y :: _" line highlighted; caption "_ matches anything and names nothing". Step 2: four cards pressed on an empty list: head (teal: needs evidence the list isn’t empty), head? (gold: none), head! (rose: crash), headD (green: the default). Step 3: caption "? and ! are just part of the name".',
    mo: ['List.head?: the first entry, if any.', '_ matches anything, without naming it.', 'A family of names for an operation that can fail.', '? and ! are part of the name.'],
    vo: "Head-question-mark is written with a match: the empty list gives none, and a cons gives some of its head. On primes-under-ten, that's some two. {s1} The underscore in the second pattern matches anything without giving it a name. It says, clearly, that the tail is ignored. {s2} Lean names operations that might fail as a family. Head-question-mark returns an Option. Head-bang crashes on an empty list. Head-D takes a default to return instead. And plain head asks you for evidence that the list isn't empty. {s3} The question mark and the exclamation mark are simply part of the names.",
    why: 'Turns a naming convention into a picture the viewer can recall.',
    svg: () => hd('A first entry, if there is one') +
      codeL(40, 85, 530, ['def List.head? {α : Type} (xs : List α) : Option α :=', '  match xs with', '  | [] => none', '  | y :: _ => some y'], { s: 15 }) +
      codeL(580, 85, 360, ['#eval primesUnder10.head?'], { s: 16 }) + info(580, 150, 200, ['some 2']) +
      frag(1, R_(46, 85 + 16 + 3 * 21.75 - 2, 518, 21.75, 'a', 0.16, { rx: 4, sw: 1.2 }) + cap(580, 245, '_ matches anything, and names nothing', { w: 600 })) +
      frag(2, [['head', 'c', 'needs evidence:', 'the list isn’t empty'], ['head?', 'a', 'returns an Option:', 'none'], ['head!', 'r', 'crashes', 'on an empty list'], ['headD', 'g', 'takes a default', 'and returns it']].map(([n, c, a, b], i) =>
        box(40 + i * 232, 290, 216, 120, c, { fo: 0.08 }) + t(60 + i * 232, 325, n, { s: 22, m: 1, c, w: 700 }) + t(60 + i * 232, 360, a, { s: 15, w: 600 }) + t(60 + i * 232, 384, b, { s: 15, w: 600 })).join('')) +
      frag(3, cap(40, 460, '? and ! are just part of the name, not special syntax', { w: 600 })) });

  add({ s: 5, d: 42, ti: 'Pairs: Prod', b: '13.2',
    tech: 'Code: structure Prod (α : Type) (β : Type) : Type where fst : α, snd : β; right, a Prod.mk box with teal α and β slots. Step 1: def fives : String × Int := { fst := "five", snd := 5 }, then := ("five", 5); "α × β" in teal. Step 2: def sevens : String × Int × Nat := ("VII", 7, 4 + 3) and the same as String × (Int × Nat) := ("VII", (7, 4 + 3)); a nested Prod.mk box: "VII" and an inner pair 7, 4 + 3. Step 3: caption "your own idea? a structure · generic code? a pair".',
    mo: ['Prod: a generic pair, with two type arguments.', 'Written α × β; pairs in parentheses.', 'Longer products nest to the right.', 'Your own idea: a structure. Generic code: a pair.'],
    vo: "Next, pairs. Prod, short for product, joins two values of possibly different types: a first and a second. It's a structure with two type arguments, alpha and beta. {s1} Pairs are so common they get special notation. The type is written alpha cross beta, like a Cartesian product, and a pair is written in parentheses: five the string, and five the number. {s2} Both notations nest to the right: a triple is really a pair whose second half is another pair. {s3} For ideas in your own program, a structure with good field names is usually clearer. Pairs are for generic code, and for tiny jobs.",
    why: 'Pairs as nested boxes; right-nesting is seen, not just stated.',
    svg: () => hd('Pairs: Prod') +
      codeL(40, 80, 520, ['structure Prod (α : Type) (β : Type) : Type where', '  fst : α', '  snd : β'], { s: 16 }) +
      cbox(640, 110, 'Prod.mk', [{ n: 'fst', v: 'α', c: 'c' }, { n: 'snd', v: 'β', c: 'c' }]) + lc(820, 145, 'α × β', { s: 22 }) +
      frag(1, codeL(40, 200, 560, ['def fives : String × Int := { fst := "five", snd := 5 }', 'def fives : String × Int := ("five", 5)'], { s: 15 })) +
      frag(2, codeL(40, 300, 560, ['def sevens : String × Int × Nat := ("VII", 7, 4 + 3)', 'def sevens : String × (Int × Nat) := ("VII", (7, 4 + 3))'], { s: 15 }) +
        cbox(660, 300, 'Prod.mk', [{ n: 'fst', v: '"VII"' }, { v: '', w: 150, c: 'v', empty: 1 }], { h: 96 }) +
        cbox(762, 344, 'Prod.mk', [{ v: '7', w: 40 }, { v: '4 + 3', w: 60 }], { h: 40, s: 15 })) +
      frag(3, cap(40, 470, 'your own idea: a structure with good field names  ·  generic code, tiny jobs: a pair', { w: 600 })) });

  add({ s: 5, d: 45, ti: 'Choices: Sum', b: '13.3',
    tech: 'Code: inductive Sum (α : Type) (β : Type) : Type where | inl : α → Sum α β | inr : β → Sum α β; right, two boxes Sum.inl (α) and Sum.inr (β), "α ⊕ β", caption "left / right injection". Step 1: def PetName : Type := String ⊕ String; def animals : List PetName := [Sum.inl "Spot", Sum.inr "Tiger", Sum.inl "Fifi", Sum.inl "Rex", Sum.inr "Floof"]. Step 2: five gold name tags in a row; dogs (inl) with floppy ears, cats (inr) with pointed ears.',
    mo: ['Sum: this or that.', 'Pet names: dogs on the left, cats on the right.', 'Each name carries its side.'],
    vo: "If a product is this and that, a sum is this or that. A Sum of alpha and beta is either in-L applied to an alpha, or in-R applied to a beta: left injection, and right injection. It's written alpha, circled plus, beta. {s1} Say a pet's name is either a dog's name or a cat's name. Both are strings, so pet-name is String, circled plus, String: in-L for dogs, in-R for cats. Here are five pets. {s2} Each name carries which side it's on. Spot, Fifi and Rex are dogs; Tiger and Floof are cats. In a real program, a custom type with constructors named dog and cat would read better.",
    why: 'Sum as a choice of boxes, with a playful example that makes the sides memorable.',
    svg: () => hd('Choices: Sum') +
      codeL(40, 80, 520, ['inductive Sum (α : Type) (β : Type) : Type where', '  | inl : α → Sum α β', '  | inr : β → Sum α β'], { s: 16 }) +
      cbox(640, 110, 'Sum.inl', [{ v: 'α', c: 'c' }]) + cbox(800, 110, 'Sum.inr', [{ v: 'β', c: 'c' }]) + lc(640, 210, 'α ⊕ β', { s: 22 }) + cap(740, 206, 'left or right injection') +
      frag(1, codeL(40, 230, 560, ['def PetName : Type := String ⊕ String', '', 'def animals : List PetName :=', '  [Sum.inl "Spot", Sum.inr "Tiger", Sum.inl "Fifi",', '   Sum.inl "Rex", Sum.inr "Floof"]'], { s: 15 })) +
      frag(2, PETS.map(([n, s], i) => pet(60 + i * 180, 430, n, s)).join('')) });

  add({ s: 5, d: 35, ti: 'Counting the dogs', b: '13.3',
    tech: 'Code: def howManyDogs (pets : List PetName) : Nat := match pets with | [] => 0 | Sum.inl _ :: morePets => howManyDogs morePets + 1 | Sum.inr _ :: morePets => howManyDogs morePets. Step 1: the five name tags; the dogs get green counts 1, 2, 3, the cats a dim "skip". Step 2: #eval howManyDogs animals → 3; caption "howManyDogs morePets + 1 = (howManyDogs morePets) + 1".',
    mo: ['Match on the list: count inl, skip inr.', 'Down the list: 1, skip, 2, 3, skip.', '3. Function calls bind tighter than +.'],
    vo: "To count the dogs, match on the list. The empty list has no dogs. If the first name is an in-L, a dog, count the rest and add one. If it's an in-R, a cat, just count the rest. The underscores ignore the names themselves. {s1} Down the list: Spot, one. Tiger, skip. Fifi, two. Rex, three. Floof, skip. {s2} Three dogs. One detail in the code: how-many-dogs more-pets plus one means count the rest, then add one. Function calls bind more tightly than operators like plus.",
    why: 'Pattern matching on a sum, with a count the viewer can follow by eye.',
    svg: () => hd('Counting the dogs') +
      codeL(40, 80, 600, ['def howManyDogs (pets : List PetName) : Nat :=', '  match pets with', '  | [] => 0', '  | Sum.inl _ :: morePets => howManyDogs morePets + 1', '  | Sum.inr _ :: morePets => howManyDogs morePets'], { s: 16 }) +
      frag(1, PETS.map(([n, s], i) => pet(60 + i * 180, 300, n, s)).join('') +
        [['1', 'g'], ['skip', 'd'], ['2', 'g'], ['3', 'g'], ['skip', 'd']].map(([l, c], i) => t(135 + i * 180, 395, l, { a: 'middle', s: l === 'skip' ? 16 : 24, c, w: 800 })).join('')) +
      frag(2, codeL(680, 100, 290, ['#eval howManyDogs animals'], { s: 15 }) + info(680, 160, 120, ['3']) +
        cap(40, 450, 'howManyDogs morePets + 1  means  (howManyDogs morePets) + 1', { w: 600 }) + cap(40, 472, 'function calls bind tighter than infix operators')) });

  add({ s: 5, d: 42, ti: 'Unit, and Empty', b: '13.4',
    tech: 'Code: inductive Unit : Type where | unit : Unit; a Unit.unit box; "() : Unit". Step 1: code inductive ArithExpr (ann : Type) : Type where | int | plus | minus | times (each annotated with ann); right, two teal tags: "ArithExpr SourcePos: from a parser, positions everywhere" and "ArithExpr Unit: built by hand, nothing to annotate". Step 2: dim card "like void in C: returns, with nothing interesting". Step 3: a dashed box that can’t be opened: Empty, no constructors, no values.',
    mo: ['Unit: one constructor, one value: ().', 'A placeholder: ArithExpr Unit has nothing to annotate.', 'Like void: a return value with nothing in it.', 'Empty: no constructors, so no values at all.'],
    vo: "Two small types finish the kit. Unit has exactly one constructor, unit, with no arguments, so it has exactly one value, written as empty parentheses. {s1} On its own, that's not much. But in polymorphic code it's a placeholder. This arithmetic-expression type is annotated at every node. Expressions from a parser might carry source positions. Expressions built by hand have none to give, so their annotation type is Unit. {s2} It also plays the part of void in C: a function can return a Unit, meaning nothing interesting. {s3} Empty goes further: no constructors at all, so no values. It marks code that can never be reached.",
    why: 'The two degenerate types, each with one honest use.',
    svg: () => hd('Unit, and Empty') +
      codeL(40, 80, 360, ['inductive Unit : Type where', '  | unit : Unit'], { s: 17 }) + cbox(460, 105, 'Unit.unit', []) + lc(620, 140, '() : Unit', { s: 20 }) +
      frag(1, codeL(40, 190, 590, ['inductive ArithExpr (ann : Type) : Type where', '  | int : ann → Int → ArithExpr ann', '  | plus : ann → ArithExpr ann → ArithExpr ann → ArithExpr ann', '  | minus : ann → ArithExpr ann → ArithExpr ann → ArithExpr ann', '  | times : ann → ArithExpr ann → ArithExpr ann → ArithExpr ann'], { s: 14 }) +
        lc(660, 225, 'ArithExpr SourcePos', { s: 16 }) + cap(660, 247, 'from a parser: positions everywhere') + lc(660, 295, 'ArithExpr Unit', { s: 16 }) + cap(660, 317, 'built by hand: nothing to annotate')) +
      frag(2, box(40, 360, 420, 70, 'd', { fo: 0.05 }) + t(60, 390, 'like void in C:', { s: 17, c: 'p', w: 700 }) + t(60, 415, 'it returns, with nothing interesting', { s: 16, c: 'p' })) +
      frag(3, R_(520, 360, 140, 70, 'v', 0.02, { rx: 10, dash: 1 }) + lc(545, 402, 'Empty', { s: 20 }) + t(680, 390, 'no constructors,', { s: 17, w: 600 }) + t(680, 415, 'no values: unreachable', { s: 17, w: 600 })) });

  add({ s: 5, d: 42, ti: 'Why “sum” and “product”?', b: '13.5',
    tech: 'Top: pills "Bool: 2 values" and "Unit: 1 value". Step 1, left: "Bool × Unit" as a 2 × 1 grid of gold cells (true, ()) and (false, ()); "2 × 1 = 2". Step 2, right: "Bool ⊕ Unit" as a row of three cells Sum.inl true, Sum.inl false, Sum.inr (); "2 + 1 = 3". Step 3: green banner "α has n values, β has k: α × β has n × k, α ⊕ β has n + k (finite types)".',
    mo: ['Count the values: Bool has 2, Unit has 1.', 'Bool × Unit: 2 × 1 = 2.', 'Bool ⊕ Unit: 2 + 1 = 3.', 'Products multiply, sums add.'],
    vo: "Why are they called sums and products? Count the values. Bool has two, true and false. Unit has one. {s1} A pair of a Bool and a Unit picks one of each: true with unit, or false with unit. Two values: two times one. {s2} A sum of Bool and Unit is either a Bool on the left or a Unit on the right: in-L true, in-L false, or in-R unit. Three values: two plus one. {s3} In general, for types with finitely many values: if alpha has n and beta has k, the product has n times k values, and the sum has n plus k.",
    why: 'The names finally make sense: the grid multiplies, the row adds.',
    svg: () => hd('Why “sum” and “product”?') +
      pill(40, 80, 'Bool: 2 values', 'a', { s: 16 }) + pill(220, 80, 'Unit: 1 value', 'a', { s: 16 }) +
      frag(1, lc(60, 170, 'Bool × Unit', { s: 20 }) + box(60, 190, 200, 44, 'a', { l: '(true, ())', ls: 17, lm: 1, fo: 0.12 }) + box(60, 240, 200, 44, 'a', { l: '(false, ())', ls: 17, lm: 1, fo: 0.12 }) +
        t(60, 320, '2 × 1 = 2', { s: 22, w: 700, c: 'g' })) +
      frag(2, lc(400, 170, 'Bool ⊕ Unit', { s: 20 }) + ['Sum.inl true', 'Sum.inl false', 'Sum.inr ()'].map((l, i) => box(400 + i * 186, 190, 178, 44, 'a', { l, ls: 16, lm: 1, fo: 0.12 })).join('') +
        t(400, 270, '2 + 1 = 3', { s: 22, w: 700, c: 'g' })) +
      frag(3, box(40, 380, 920, 100, 'g', { fo: 0.08 }) + t(60, 412, 'if α has n values and β has k:', { s: 18, w: 600 }) +
        lc(60, 448, 'α × β has n × k      α ⊕ β has n + k', { s: 20 }) + cap(600, 412, 'for types with finitely many values')) });

  add({ s: 5, d: 26, ti: 'Your turn: count them', b: '13.pause',
    tech: 'Big mono: Bool × Bool and Bool ⊕ Bool. Step 1: pause beat: "How many values does each have?" with the ring. Step 2: the answer: a 2 × 2 grid (true, true) (true, false) (false, true) (false, false), "2 × 2 = 4"; a row Sum.inl true, Sum.inl false, Sum.inr true, Sum.inr false, "2 + 2 = 4"; green ✓ "same number, different reasons". ' + PAUSE,
    mo: ['Two types built from two Bools.', 'How many values does each have? Your turn.', 'Four, and four: 2 × 2 and 2 + 2.'],
    vo: "Now try one yourself. Here are two more types, each built from two Bools. {s1} How many values does each one have? <gap 4> {s2} Four, and four. The pair picks true or false twice: two times two. The sum picks a side, then true or false: two plus two. The same number, for different reasons.",
    why: 'Pause beat: the counting rule, applied by the viewer.',
    svg: () => hd('Your turn') +
      lc(80, 140, 'Bool × Bool', { s: 30 }) + lc(560, 140, 'Bool ⊕ Bool', { s: 30 }) +
      frag(1, ring(930, 62, 4, { l: 'pause · 4 s' }) + t(500, 210, 'How many values does each have?', { a: 'middle', s: 22, c: 'a', w: 700 })) +
      frag(2, [['(true, true)', '(true, false)'], ['(false, true)', '(false, false)']].map((r, i) => r.map((l, j) => box(60 + j * 200, 250 + i * 50, 192, 42, 'a', { l, ls: 16, lm: 1, fo: 0.12 })).join('')).join('') +
        t(60, 380, '2 × 2 = 4', { s: 22, w: 700, c: 'g' }) +
        ['Sum.inl true', 'Sum.inl false', 'Sum.inr true', 'Sum.inr false'].map((l, i) => box(60 + i * 225, 410, 215, 42, 'a', { l, ls: 16, lm: 1, fo: 0.12 })).join('') +
        t(60, 490, '2 + 2 = 4', { s: 22, w: 700, c: 'g' }) + check(560, 490, 'g', 26) + t(585, 490, 'same number, different reasons', { s: 19, w: 600 })) });

  /* ============ S6 · When Lean says no ============ */
  add({ s: 6, d: 35, ti: 'A type with no printer', b: '14.1',
    tech: 'Code: inductive WoodSplittingTool where | axe | maul | froe; right, #eval WoodSplittingTool.axe → WoodSplittingTool.axe. Step 1: def allTools : List WoodSplittingTool := [axe, maul, froe] and #eval allTools; rose card "Could not synthesize a `ToExpr`, `Repr`, or `ToString` instance for type List WoodSplittingTool" — "no display code for the entries". Step 2: inductive Firewood where | birch | pine | beech deriving Repr; infoview [Firewood.birch, Firewood.pine, Firewood.beech]; a small green printer badge.',
    mo: ['One tool prints fine.', 'A list of them doesn’t: no display code.', 'deriving Repr: Lean writes it when the type is defined.'],
    vo: "When Lean says no, the message usually teaches you something. Here are a few you'll meet with datatypes. A type of wood-splitting tools: axe, maul and froe. Evaluate one, and Lean prints it. {s1} But put all three in a list and evaluate that, and Lean can't. To show a list, it needs display code for the entries, and there isn't any yet. {s2} Add deriving Repr to the definition, and Lean writes the display code when the type is defined. Now a list of firewood prints fine.",
    why: 'The most common datatype error, with its one-line fix.',
    svg: () => hd('A type with no printer') +
      codeL(40, 80, 460, ['inductive WoodSplittingTool where', '  | axe', '  | maul', '  | froe'], { s: 15 }) +
      codeL(540, 80, 420, ['#eval WoodSplittingTool.axe'], { s: 15 }) + info(540, 136, 420, ['WoodSplittingTool.axe'], { s: 16 }) +
      frag(1, codeL(40, 222, 460, ['def allTools : List WoodSplittingTool := [', '  WoodSplittingTool.axe,', '  WoodSplittingTool.maul,', '  WoodSplittingTool.froe', ']', '#eval allTools'], { s: 13, lh: 18 }) +
        nope(540, 222, 420, ['Could not synthesize a `ToExpr`,', '`Repr`, or `ToString` instance', 'for type List WoodSplittingTool'], 'no display code for the entries', { s: 14 })) +
      frag(2, codeL(40, 390, 460, ['inductive Firewood where', '  | birch | pine | beech', 'deriving Repr'], { s: 15 }) +
        info(520, 400, 440, ['[Firewood.birch, Firewood.pine, Firewood.beech]'], { s: 14 }) + pill(520, 482, 'deriving Repr: display code, written for you', 'g', { s: 14 })) });

  add({ s: 6, d: 34, ti: 'Forgetting a type argument', b: '14.2',
    tech: 'Code: inductive MyType (α : Type) : Type where | ctor : α → MyType. Rose card: "type expected, got (MyType : Type → Type)" — "MyType still needs its argument". Step 1: a lilac template box "MyType α" with an empty dashed α socket; teal "MyType : Type → Type"; caption "a function from types to types, not yet a type". Step 2: the fixed code (ctor : α → MyType α) and def ofFive : MyType Nat := MyType.ctor 5, green ✓.',
    mo: ['MyType, written without its argument.', 'MyType : Type → Type is a template, not a type.', 'Fill the socket: MyType α.'],
    vo: "Here's a confusing one. In this definition, the constructor's type ends with MyType. But MyType takes an argument, alpha, and it's missing. {s1} Lean says it expected a type, and got MyType, whose own type is Type arrow Type. That's a template with an empty socket: a function from types to types, not yet a type itself. {s2} Fill the socket, MyType alpha, and the definition is accepted. The same message appears anywhere you forget a type argument: for example, in a definition's signature.",
    why: 'Reading "type expected" correctly saves a lot of confusion.',
    svg: () => hd('Forgetting a type argument') +
      codeL(40, 85, 460, ['inductive MyType (α : Type) : Type where', '  | ctor : α → MyType'], { s: 16 }) +
      nope(540, 85, 420, ['type expected, got', '  (MyType : Type → Type)'], 'MyType still needs its argument', { s: 15 }) +
      frag(1, cbox(80, 270, 'MyType α', [{ v: 'α', c: 'c', empty: 1 }]) + lc(260, 300, 'MyType : Type → Type', { s: 20 }) +
        cap(260, 330, 'a function from types to types, not yet a type', { w: 600 })) +
      frag(2, codeL(40, 380, 560, ['inductive MyType (α : Type) : Type where', '  | ctor : α → MyType α', 'def ofFive : MyType Nat := MyType.ctor 5'], { s: 16 }) + check(640, 432, 'g', 30) + t(665, 432, 'accepted', { s: 18, c: 'g', w: 700 })) });

  add({ s: 6, d: 34, ti: 'Two refusals that protect the logic', b: '14.3',
    tech: 'Two columns. Left (step 1): inductive MyType : Type where | ctor : (α : Type) → α → MyType; rose card "Invalid universe level in constructor `MyType.ctor` …"; green fix line "make α an argument of the type: MyType (α : Type)". Right (step 2): inductive MyType : Type where | ctor : (MyType → Int) → MyType; rose card "(kernel) arg #1 of \'MyType.ctor\' has a non positive occurrence of the datatypes being declared"; caption "it would let you encode functions that never finish".',
    mo: ['Two refusals about what a constructor may take.', 'Any type as an argument: a universe-level error. Fix: make it a parameter.', 'A function that consumes the type: rejected, to protect the logic.'],
    vo: "Two last refusals, both about what a constructor may take. {s1} A constructor that takes any type as an argument is rejected, with a message about universe levels. The practical fix: make the type an argument of the whole datatype, MyType alpha, instead of an argument of the constructor. {s2} And a constructor can't take a function that consumes the very type being defined. Allowing that would let you encode functions that never finish, and that would undermine Lean's logic, the part it uses for proofs.",
    why: 'Names both errors, gives the practical fix and the one-sentence reason, and moves on.',
    svg: () => hd('Two refusals') + line(500, 95, 500, 500, 'k') +
      frag(1, t(40, 100, 'a constructor that takes any type', { s: 16, c: 'd', w: 700 }) +
        codeL(40, 115, 440, ['inductive MyType : Type where', '  | ctor : (α : Type) → α → MyType'], { s: 15 }) +
        nope(40, 205, 440, ['Invalid universe level in', 'constructor `MyType.ctor` …'], null, { s: 14 }) +
        t(40, 340, 'fix: make α an argument of the type', { s: 16, c: 'g', w: 700 }) + lc(40, 372, 'inductive MyType (α : Type) : Type where', { s: 14 }) + lc(40, 396, '  | ctor : α → MyType α', { s: 14 })) +
      frag(2, t(520, 100, 'a function that consumes the type', { s: 16, c: 'd', w: 700 }) +
        codeL(520, 115, 440, ['inductive MyType : Type where', '  | ctor : (MyType → Int) → MyType'], { s: 15 }) +
        nope(520, 205, 440, ['(kernel) arg #1 of \'MyType.ctor\' has a', 'non positive occurrence of the', 'datatypes being declared'], null, { s: 14 }) +
        t(520, 340, 'allowed, it would let you encode', { s: 16, w: 600 }) + t(520, 364, 'functions that never finish,', { s: 16, w: 600 }) + t(520, 388, 'and undermine Lean’s logic', { s: 16, w: 600 })) });

  /* ============ S7 · Outro ============ */
  add({ s: 7, d: 43, ti: 'In short', b: 'end',
    tech: 'Four cards 2 × 2. 1 (teal): a PPoint α template, "types are arguments". 2 (lilac): beads with luggage, "a list is a number with luggage; functions follow the data". 3 (blue): "{α : Type}" and a ?m chip, "braces: Lean finds the type; ?m: add one". 4 (gold): Option · × · ⊕ · Unit · Empty, "the toolkit".',
    mo: ['In short.', 'Types are arguments.', 'Functions follow the shape of the data.', 'Lean finds implicit types; ?m means add one.', 'The toolkit: Option, ×, ⊕, Unit, Empty.'],
    vo: "So, in short. {s1} Types are values in Lean, so a datatype or a function can take one as an argument, and the rest of its type can mention it. {s2} A list is a number with luggage, and functions follow the shape of their data: one arm per constructor, recursive where the type is. {s3} Curly braces let Lean work out type arguments for you. When it can't, a metavariable in the message tells you to add a type. {s4} And the standard kit: Option instead of null, products for this and that, sums for this or that, Unit for nothing much, and Empty for nothing at all.",
    why: 'Four takeaways, each a picture from the video.',
    svg: () => t(40, 55, 'In short', { s: 24, w: 800 }) +
      frag(1, box(40, 85, 450, 190, 'c', { fo: 0.05 }) + cbox(70, 140, 'PPoint α', [{ v: 'α', c: 'c' }, { v: 'α', c: 'c' }]) + t(70, 250, 'types are arguments', { s: 20, w: 700 })) +
      frag(2, box(510, 85, 450, 190, 'v', { fo: 0.05 }) + beads(540, 130, 3, { r: 14, d: 72, cargo: ['a', 'b', 'c'] }) + t(540, 250, 'functions follow the shape of the data', { s: 18, w: 700 })) +
      frag(3, box(40, 295, 450, 190, 'b', { fo: 0.05 }) + lc(70, 350, '{α : Type}', { s: 22 }) + mchip(330, 344, '?m.3') + t(70, 400, 'braces: Lean finds the type', { s: 18, w: 700 }) + t(70, 430, '?m in a message: add one', { s: 18, w: 700 })) +
      frag(4, box(510, 295, 450, 190, 'a', { fo: 0.05 }) + lc(540, 360, 'Option   ×   ⊕   Unit   Empty', { s: 22 }) + t(540, 430, 'the toolkit', { s: 20, w: 700 })) });

  add({ s: 7, d: 5, ti: 'Title card', b: 'end',
    tech: 'A faint PPoint α template box, centred. Step 1: the title in large type over it.',
    mo: ['One template.', 'Any Type Will Do.'],
    vo: "One definition, written once. {s1} Any type will do.",
    why: 'Closes on the title, which is the idea.',
    svg: () => g(cbox(380, 200, 'PPoint α', [{ v: 'α', c: 'c', w: 100 }, { v: 'α', c: 'c', w: 100 }], { h: 80 }), { op: 0.3 }) + frag(1, t(500, 420, 'Any Type Will Do', { a: 'middle', s: 58, w: 800 })) });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
