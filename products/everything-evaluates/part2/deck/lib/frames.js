/* Storyboard data for "Build It, Take It Apart" (Programming in Lean, video 2 of 4): one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration) · b: outline beat ids (OUTLINE.md §§ 6–9)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for the pause beat
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text, and stands alone. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, card, check, cross, banner, ring, code, machine, plane, grid, dot, seg, rmark,
    R_, C_, PA, col, n1, lc, codeL, info, nope, rung, ladder, ttag, cbox, stencil, beads, cons, fmach, editor, MW } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'A quick refresher', fam: 'pe' },
    { id: 'S2', name: 'Structures', fam: 'ac' },
    { id: 'S3', name: 'Inductive types', fam: 'ge' },
    { id: 'S4', name: 'Pattern matching', fam: 'em' },
    { id: 'S5', name: 'Recursion and termination', fam: 'tr' },
    { id: 'S6', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const hd = (s, sub) => t(40, 50, s, { s: 24, w: 800 }) + (sub ? t(40, 76, sub, { s: 15, c: 'd' }) : '');
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  // an #eval / #check line with its reply in a fixed column
  const ev = (x, y, src, out, rx, s = 17, oc = 'a') => lc(x, y, src, { s }) + t(rx, y, out, { s, m: 1, c: oc, w: 600 });
  const pause = (cue, cx = 500, cy = 520) => ring(930, 62, 4, { l: 'pause · 4 s' }) + t(cx, cy, cue, { a: 'middle', s: 22, c: 'a', w: 700 });
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  // a value tile (gold)
  const vt = (x, y, v, o = {}) => box(x, y, o.w || 70, o.h || 40, o.c || 'a', { l: v, ls: o.s || 18, lm: 1, fo: 0.14, rx: 6 });
  // a tiny gear icon (code that runs)
  const cog = (x, y, r = 14, c = 'd') => {
    const pts = []; for (let i = 0; i < 16; i++) { const a = Math.PI * i / 8, rr = i % 2 ? r : r * 0.75; pts.push(`${n1(x + rr * Math.cos(a))},${n1(y + rr * Math.sin(a))}`); }
    return `<polygon points="${pts.join(' ')}" fill="${col(c)}" fill-opacity=".2" stroke="${col(c)}" stroke-width="1.8"/>` + C_(x, y, r * 0.25, c, 0.6, { sw: 1 });
  };
  // a curved loop arrow (going round forever)
  const loopA = (x, y, r = 26, c = 'r') => PA(`M${x + r} ${y} A${r} ${r} 0 1 1 ${x} ${y - r}`, c, { sw: 3 }) + arr(x - 8, y - r - 1, x + 2, y - r, c, { sw: 0.1, h: 11 });

  /* ============ S0 · Cold open ============ */
  add({ s: 0, d: 30, ti: 'Build it, take it apart', b: '6.hook',
    tech: 'Two loose gold value tiles, 4.3 and 3.4, on the left. Step 1: they fly into a lilac constructor box with the tab Point.mk, slots x and y. Step 2: on the right a dashed pattern stencil { x := a, y := b } is held up to the box; green labels a = 4.3 and b = 3.4 drop out of it. Step 3: a green stamp "build it · take it apart".',
    mo: ['Two numbers.', 'A constructor builds one value from them.', 'A pattern of the same shape takes it apart.', 'Build it, take it apart.'],
    vo: "Two numbers: four point three, and three point four. {s1} Snap them together and you have a single value, a point, built by its constructor. {s2} To get the numbers back out, you hold up a stencil of the same shape, and each slot hands over what's inside. {s3} That's how data works in Lean. You build values out of constructors, and you take them apart by matching their shape. This video is about both halves.",
    why: 'The whole video in one picture: building with a constructor and taking apart with a pattern are mirror images.',
    svg: () => vt(90, 150, '4.3') + vt(90, 230, '3.4') + cap(125, 300, 'two values', { a: 'middle' }) +
      frag(1, arr(175, 210, 245, 210, 'v', { sw: 3 }) + cbox(260, 180, 'Point.mk', [{ n: 'x', v: '4.3' }, { n: 'y', v: '3.4' }]) + cap(355, 290, 'one value, built by its constructor', { a: 'middle' })) +
      frag(2, arr(470, 210, 540, 210, 'v', { sw: 3, dash: 1 }) + stencil(555, 180, 300, 58, '{ x := a, y := b }') +
        t(600, 290, 'a = 4.3', { s: 19, m: 1, c: 'g', w: 700 }) + t(740, 290, 'b = 3.4', { s: 19, m: 1, c: 'g', w: 700 }) + cap(705, 325, 'taken apart by a pattern', { a: 'middle' })) +
      frag(3, stamp(500, 440, 'build it · take it apart', 'g', { s: 26 })) });

  /* ============ S1 · A quick refresher ============ */
  add({ s: 1, d: 34, ti: 'A quick refresher', b: 'recap',
    tech: 'Heading. Four cards in a 2 × 2 grid build one per step. 1: #eval 1 + 2 with the infoview reply 3, "an expression evaluates to a value". 2: String.append "great " "oak" ⇒ "great oak", "a space applies a function". 3: def add1 (n : Nat) : Nat := n + 1 with #eval add1 7 ⇒ 8, "def gives a name". 4: a blue machine add1 with the teal tag : Nat → Nat, "every function has a type".',
    mo: ['A quick refresher.', 'Expressions evaluate to values.', 'A space applies a function.', 'def gives a name.', 'Functions have types too.'],
    vo: "First, a quick refresher. {s1} In Lean, a program is an expression, and running it means evaluating it. Write hash-eval in front of one, and Lean shows the value. {s2} A function is applied by writing its arguments after it, separated by spaces, with no parentheses or commas. {s3} The def keyword gives a name to a value, or to a function. {s4} And every expression has a type, functions included. add-one takes a Nat and gives back a Nat, so its type is Nat arrow Nat.",
    why: 'Gives a newcomer just enough syntax to read every code panel in this video.',
    svg: () => hd('A quick refresher') +
      frag(1, box(40, 90, 450, 190, 's', { fo: 0.03 }) + lc(64, 140, '#eval 1 + 2', { s: 20 }) + info(300, 112, 160, ['3'], { s: 20 }) + cap(64, 250, 'an expression evaluates to a value')) +
      frag(2, box(510, 90, 450, 190, 's', { fo: 0.03 }) + lc(530, 140, 'String.append "great " "oak"', { s: 17 }) + t(530, 190, '⇒', { s: 20, c: 'd', w: 700 }) + t(560, 190, '"great oak"', { s: 20, m: 1, c: 'a', w: 600 }) + cap(530, 250, 'a space applies a function')) +
      frag(3, box(40, 300, 450, 190, 's', { fo: 0.03 }) + lc(60, 350, 'def add1 (n : Nat) : Nat := n + 1', { s: 16 }) + ev(60, 395, '#eval add1 7', '8', 230, 16) + cap(64, 460, 'def gives a name')) +
      frag(4, box(510, 300, 450, 190, 's', { fo: 0.03 }) + fmach(560, 340, { l: 'add1', w: 140, h: 80 }) + ttag(760, 385, ': Nat → Nat', { s: 17 }) + cap(530, 460, 'every function has a type')) });

  add({ s: 1, d: 27, ti: 'Build It, Take It Apart', b: 'map',
    tech: 'Title "Build It, Take It Apart" large, centred. Steps 1–4: four numbered road-map rows: 1 structures (lilac), 2 inductive types (lilac), 3 pattern matching (blue), 4 recursion (blue).',
    mo: ['Build It, Take It Apart.', 'Structures: values made of parts.', 'Inductive types: values that are one of several shapes.', 'Pattern matching: taking values apart.', 'Recursion: functions that follow the shape of the data.'],
    vo: "Here's the plan. {s1} First, structures: how to bundle several values into one new type. {s2} Then inductive types, for values that come in one of several shapes, including shapes that contain smaller copies of themselves. {s3} Then pattern matching, the one tool for taking all of them apart. {s4} And finally recursion: functions that follow the shape of the data, and why Lean insists that they stop.",
    why: 'The two building halves, then the two taking-apart halves.',
    svg: () => t(500, 140, 'Build It, Take It Apart', { a: 'middle', s: 54, w: 800 }) + t(500, 180, 'structures, inductive types, pattern matching, recursion', { a: 'middle', s: 19, c: 'd' }) +
      [['Structures: values made of parts', 'v'], ['Inductive types: one of several shapes', 'v'], ['Pattern matching: taking values apart', 'b'], ['Recursion: following the shape of the data', 'b']].map(([l, c], i) =>
        frag(i + 1, box(220, 220 + i * 70, 560, 54, c, { fo: 0.08 }) + t(255, 255 + i * 70, String(i + 1), { s: 24, c, w: 800 }) + t(295, 255 + i * 70, l, { s: 21, w: 600 }))).join('') });

  /* ============ S2 · Structures ============ */
  add({ s: 2, d: 41, ti: 'Concepts that come in parts', b: '6.1',
    tech: 'Heading. Step 1, left: a small plane with a point at (3, 4) and dashed legs; under it a lilac box "Cartesian" with slots x 3.0, y 4.0. Step 2, right: the same point reached by a radius r = 5 at angle θ; a lilac box "Polar" with slots r 5.0, θ 0.93. Step 3: an arrow from the Polar box toward a slot labelled "expects a Cartesian point" ends in a red ✗: "same data, different types".',
    mo: ['Many ideas are made of smaller parts.', 'A point in Cartesian form: two floats.', 'In polar form: also two floats.', 'Separate types keep them from being mixed up.'],
    vo: "Most programs start by finding the ideas in a problem and giving each one a shape in code. Often an idea is made of smaller parts. {s1} A point on a plane, for example, is an x and a y: two floating-point numbers. {s2} But a point can also be described by a distance and an angle, which is two floating-point numbers as well. {s3} The data look the same, but they mean different things, and mixing them up would be a bug. Lean's answer is the structure: a bundle of named parts that becomes a brand-new type, never confused with any other.",
    why: 'Motivates structures as named, distinct types, not just tuples.',
    svg: () => {
      const M = plane(120, 300, 30), N = plane(610, 300, 30);
      return hd('Concepts that come in parts') +
        frag(1, grid(M, -0.5, 6, -0.5, 5.5, { nogrid: 1 }) + seg(M, [3, 0], [3, 4], 'd', { dash: 1 }) + seg(M, [0, 4], [3, 4], 'd', { dash: 1 }) + dot(M, [3, 4], 'a', { l: '(3, 4)', lc: 'a' }) +
          cbox(110, 380, 'Cartesian', [{ n: 'x', v: '3.0' }, { n: 'y', v: '4.0' }])) +
        frag(2, grid(N, -0.5, 6, -0.5, 5.5, { nogrid: 1 }) + seg(N, [0, 0], [3, 4], 'a', { sw: 2.5 }) + dot(N, [3, 4], 'a', { l: 'r = 5', lc: 'a' }) +
          PA(`M${N(1.2, 0)[0]} ${N(1.2, 0)[1]} A36 36 0 0 0 ${n1(N(0.72, 0.96)[0])} ${n1(N(0.72, 0.96)[1])}`, 'c', { sw: 2 }) + t(N(1.5, 0.5)[0], N(1.5, 0.5)[1], 'θ', { s: 16, c: 'c', w: 700 }) +
          cbox(600, 380, 'Polar', [{ n: 'r', v: '5.0' }, { n: 'θ', v: '0.93' }])) +
        frag(3, arr(800, 410, 860, 410, 'r', { sw: 2.5 }) + box(865, 385, 110, 50, 'd', { fo: 0.04, dash: 1 }) + t(920, 404, 'expects', { a: 'middle', s: 12, c: 'd' }) + t(920, 422, 'Cartesian', { a: 'middle', s: 13, c: 'd', w: 700 }) +
          cross(830, 395, 'r', 26) + t(500, 520, 'same data, different types', { a: 'middle', s: 20, c: 'r', w: 700 }));
    } });

  add({ s: 2, d: 30, ti: 'Floats', b: '6.1',
    tech: 'Heading. Three #check lines with their teal type tags: 1.2 : Float, -454.2123215 : Float, 0.0 : Float. Step 1: #check 0 gives 0 : Nat, with the tag in a different teal shade and a note "no decimal point: a Nat". Step 2: #check (0 : Float) gives 0 : Float, a green note "annotate it".',
    mo: ['Numbers with a decimal point are Floats.', 'Without one, 0 is a Nat.', 'Annotate it to get a Float.'],
    vo: "The parts of a point will be floating-point numbers, so a quick word about those. Lean's floating-point type is called Float, and any number written with a decimal point is a Float: one point two, a long negative number, zero point zero. {s1} Leave out the decimal point, though, and plain zero is a Nat, a natural number. {s2} If you want a Float there, say so with a type annotation: zero, colon, Float.",
    why: 'Prevents the first surprise a newcomer hits when filling Float fields.',
    svg: () => hd('Floats') +
      ['#check 1.2', '#check -454.2123215', '#check 0.0'].map((s, i) => lc(120, 140 + i * 56, s, { s: 22 }) + ttag(560, 140 + i * 56, i === 1 ? '-454.2123215 : Float' : (i ? '0.0 : Float' : '1.2 : Float'), { s: 18 })).join('') +
      frag(1, lc(120, 340, '#check 0', { s: 22 }) + ttag(560, 340, '0 : Nat', { s: 18 }) + cap(120, 372, 'no decimal point: a Nat')) +
      frag(2, lc(120, 440, '#check (0 : Float)', { s: 22 }) + ttag(560, 440, '0 : Float', { s: 18 }) + t(120, 472, 'annotate it, and it is a Float', { s: 15, c: 'g', w: 600 })) });

  add({ s: 2, d: 32, ti: 'Declaring a structure', b: '6.1',
    tech: 'Left: a code panel with structure Point where / x : Float / y : Float, the keyword lilac and the types teal. Step 1: def origin : Point := { x := 0.0, y := 0.0 } appears under it, and on the right a lilac constructor box Point.mk builds with slots x 0.0, y 0.0. Step 2: #eval origin with the infoview { x := 0.000000, y := 0.000000 }. Step 3: #eval origin.x ⇒ 0.000000, with a gold arrow from the box\'s x slot.',
    mo: ['structure Point: two Float fields, x and y.', 'Build one with curly braces.', 'Evaluating it shows the same shape.', 'Dot notation reads one field.'],
    vo: "Here's how a point is declared. The keyword structure, the name Point, and then its fields: x, a Float, and y, a Float. That's a new type. {s1} To make a value of it, give every field a value inside curly braces. The origin is x zero, y zero. {s2} Evaluate origin, and Lean shows it back in the same curly-brace form. {s3} And to read a single field, use a dot, just as in C, Python or JavaScript. origin-dot-x is zero.",
    why: 'Declaration, construction, display and field access: the four things you do with any structure.',
    svg: () => hd('Declaring a structure') +
      codeL(40, 90, 430, ['structure Point where', '  x : Float', '  y : Float'], { s: 20 }) +
      frag(1, lc(40, 250, 'def origin : Point :=', { s: 18 }) + lc(40, 278, '  { x := 0.0, y := 0.0 }', { s: 18 }) + cbox(600, 120, 'Point.mk', [{ n: 'x', v: '0.0' }, { n: 'y', v: '0.0' }]) + cap(760, 155, 'origin')) +
      frag(2, lc(40, 350, '#eval origin', { s: 18 }) + info(40, 370, 440, ['{ x := 0.000000, y := 0.000000 }'], { s: 17 })) +
      frag(3, arr(637, 200, 637, 255, 'a', { sw: 2.5 }) + lc(600, 285, '#eval origin.x', { s: 18 }) + info(600, 300, 200, ['0.000000'], { s: 17 })) });

  add({ s: 2, d: 27, ti: 'Functions on points', b: '6.1',
    tech: 'Code panel: def addPoints (p1 : Point) (p2 : Point) : Point := { x := p1.x + p2.x, y := p1.y + p2.y }. Step 1: two constructor boxes, p1 (1.5, 32) and p2 (-8, 0.2); gold arrows add slot to slot into a third box (-6.5, 32.2). Step 2: the #eval and the infoview { x := -6.500000, y := 32.200000 }.',
    mo: ['addPoints: add the coordinates.', 'Slot by slot.', 'Lean agrees.'],
    vo: "Functions can take structures as arguments. Adding two points means adding their coordinates: the new x is p-one's x plus p-two's x, and the same for y. The result is built with curly braces, just like origin. {s1} So one point five, thirty-two, plus minus eight, zero point two, adds slot by slot. {s2} Evaluate it, and Lean gives minus six point five, thirty-two point two.",
    why: 'Shows fields read with dots and a new structure built in one expression.',
    svg: () => hd('Functions on points') +
      codeL(40, 85, 920, ['def addPoints (p1 : Point) (p2 : Point) : Point :=', '  { x := p1.x + p2.x, y := p1.y + p2.y }'], { s: 19 }) +
      frag(1, cbox(70, 240, 'p1', [{ n: 'x', v: '1.5' }, { n: 'y', v: '32' }]) + t(270, 278, '+', { s: 34, c: 'd', w: 700 }) + cbox(310, 240, 'p2', [{ n: 'x', v: '-8' }, { n: 'y', v: '0.2' }]) +
        t(510, 278, '=', { s: 34, c: 'd', w: 700 }) + cbox(550, 240, 'result', [{ n: 'x', v: '-6.5' }, { n: 'y', v: '32.2' }])) +
      frag(2, lc(70, 400, '#eval addPoints { x := 1.5, y := 32 } { x := -8, y := 0.2 }', { s: 17 }) + info(70, 420, 450, ['{ x := -6.500000, y := 32.200000 }'], { s: 17 })) });

  add({ s: 2, d: 24, ti: 'The distance between two points', b: '6.1',
    tech: 'Code panel: def distance (p1 p2 : Point) : Float := Float.sqrt (((p2.x - p1.x) ^ 2.0) + ((p2.y - p1.y) ^ 2.0)). Step 1: a plane with (1, 2) and (5, −1); the horizontal leg 4 and vertical leg 3 dashed, a right-angle mark. Step 2: the hypotenuse in gold, labelled 5, and the infoview 5.000000.',
    mo: ['distance: Pythagoras, in code.', 'From (1, 2) to (5, −1): legs 4 and 3.', 'The distance is 5.'],
    vo: "Here's a second function: the distance between two points. Take the differences in x and in y, square them, add them, and take the square root. {s1} From one, two to five, minus one, the x difference is four and the y difference is three. {s2} So the distance is five, a three-four-five triangle, and Lean agrees: five point zero.",
    why: 'A familiar formula makes the code easy to read and the answer easy to check.',
    svg: () => {
      const M = plane(560, 330, 46);
      return hd('The distance between two points') +
        codeL(40, 85, 920, ['def distance (p1 : Point) (p2 : Point) : Float :=', '  Float.sqrt (((p2.x - p1.x) ^ 2.0) + ((p2.y - p1.y) ^ 2.0))'], { s: 18 }) +
        frag(1, grid(M, -0.5, 6, -2, 3.2, { ticks: 1 }) + dot(M, [1, 2], 'a', { l: '(1, 2)', lo: [-52, -10] }) + dot(M, [5, -1], 'a', { l: '(5, −1)', lo: [10, 18] }) +
          seg(M, [1, 2], [5, 2], 'c', { dash: 1 }) + seg(M, [5, 2], [5, -1], 'c', { dash: 1 }) + rmark(M, [5, 2], [-1, 0], [0, -1], 12, 'c') +
          t(M(3, 2)[0], M(3, 2)[1] - 10, '4', { a: 'middle', s: 18, c: 'c', w: 700 }) + t(M(5, 0.5)[0] + 12, M(5, 0.5)[1], '3', { s: 18, c: 'c', w: 700 })) +
        frag(2, seg(M, [1, 2], [5, -1], 'a', { sw: 3.5 }) + t(M(3, 0.5)[0] + 18, M(3, 0.5)[1] - 14, '5', { a: 'middle', s: 22, c: 'a', w: 800 }) +
          lc(40, 250, '#eval distance', { s: 17 }) + lc(40, 276, '  { x := 1.0, y := 2.0 }', { s: 17 }) + lc(40, 302, '  { x := 5.0, y := -1.0 }', { s: 17 }) + info(40, 320, 200, ['5.000000'], { s: 18 }));
    } });

  add({ s: 2, d: 32, ti: 'Same field names, which structure?', b: '6.1',
    tech: 'Code panel: structure Point3D where x y z : Float. Step 1: #check { x := 0.0, y := 0.0 } with a "Lean says no" card: invalid {...} notation, expected type is not known; plain reading "Point, or Point3D?". Step 2: two fixes with green type tags: ({ x := 0.0, y := 0.0 } : Point) and { x := 0.0, y := 0.0 : Point }.',
    mo: ['Point3D also has fields x and y.', 'Braces alone: Lean can\'t tell which structure.', 'Say which, outside or inside the braces.'],
    vo: "Different structures can share field names. A three-dimensional point also has an x and a y, plus a z. {s1} So curly braces on their own aren't always enough. Check x zero, y zero with nothing else around it, and Lean refuses: the expected type is not known. It doesn't know which structure you mean. {s2} The fix is to say which. Add a type annotation around the braces, or, more briefly, put colon Point inside them, after the last field.",
    why: 'The first "Lean says no" of the video, with its plain reading and the fix.',
    svg: () => hd('Same field names, which structure?') +
      codeL(40, 85, 330, ['structure Point3D where', '  x : Float', '  y : Float', '  z : Float'], { s: 18 }) +
      frag(1, lc(430, 110, '#check { x := 0.0, y := 0.0 }', { s: 18 }) + nope(430, 130, 520, ['invalid {...} notation,', 'expected type is not known'], 'Point, or Point3D? Lean can\'t tell.', { s: 16 })) +
      frag(2, t(40, 330, 'Say which:', { s: 18, c: 'g', w: 700 }) + lc(40, 380, '#check ({ x := 0.0, y := 0.0 } : Point)', { s: 18 }) + ttag(540, 380, ': Point', { s: 16 }) +
        lc(40, 440, '#check { x := 0.0, y := 0.0 : Point}', { s: 18 }) + ttag(540, 440, ': Point', { s: 16 }) + check(680, 412, 'g', 30)) });

  add({ s: 2, d: 43, ti: 'Updating means copying', b: '6.2',
    tech: 'Heading. Code: def zeroX (p : Point) : Point := { x := 0, y := p.y }. Step 1: three rose notes beside it: "add a field: every update breaks", "same-typed fields: easy to swap by mistake", "long-winded". Step 2: the green replacement def zeroX (p : Point) : Point := { p with x := 0 }, with "start from p, change x" under it.',
    mo: ['zeroX: a new point with x set to zero.', 'Copying every field by hand is fragile.', 'with: start from p, change only x.'],
    vo: "Now suppose you want to set a point's x to zero. In most languages that means overwriting memory. In Lean it means making a fresh point, with the new x and everything else copied from the old one. You could write that out in full: x is zero, y is p's y. {s1} But that's fragile. Add a field to the structure and every update like this breaks. With several fields of the same type, it's easy to copy one into the wrong place. And it's long-winded. {s2} So Lean has a shorthand. Write the old value, then the keyword with, then only the fields that change.",
    why: 'Introduces the with syntax by showing what it saves you from.',
    svg: () => hd('Updating means copying') +
      codeL(40, 90, 450, ['def zeroX (p : Point) : Point :=', '  { x := 0, y := p.y }'], { s: 19 }) +
      frag(1, ['add a field: every update breaks', 'same-typed fields: easy to swap', 'long and bureaucratic'].map((s, i) => cross(540, 120 + i * 40, 'r', 20) + t(560, 126 + i * 40, s, { s: 17, c: 'p' })).join('')) +
      frag(2, codeL(40, 290, 450, ['def zeroX (p : Point) : Point :=', '  { p with x := 0 }'], { s: 19, c: 'g' }) + check(520, 340, 'g', 30) +
        t(560, 330, 'start from p,', { s: 19, c: 'g', w: 700 }) + t(560, 356, 'change only x', { s: 19, c: 'g', w: 700 })) });

  add({ s: 2, d: 35, ti: 'The original stays put', b: '6.2',
    tech: 'Left: the constructor box fourAndThree (4.3, 3.4). Step 1: zeroX makes a new box to its right: x slot 0.0 fresh (gold), y slot drawn dashed with a green line back to the old 3.4, "shared, not copied". Step 2: three evals stacked on the left: #eval fourAndThree ⇒ { x := 4.300000, y := 3.400000 }, #eval zeroX fourAndThree ⇒ { x := 0.000000, y := 3.400000 }, #eval fourAndThree ⇒ the original again, ticked green.',
    mo: ['fourAndThree: x 4.3, y 3.4.', 'zeroX makes a new point; y is shared with the old one.', 'The original is unchanged.'],
    vo: "Here's what that means in practice. Take a point, four-and-three, with x four point three and y three point four. {s1} Applying zero-x doesn't touch it. It builds a new point: a fresh zero for x, and for y, a reference to the very same three point four. Nothing is overwritten. {s2} Evaluate the original, then zero-x of it, then the original again, and the original hasn't changed. Since old values never change, you can always reason about a new value in terms of the old one.",
    why: 'Makes immutability visible: a new box beside an untouched one.',
    svg: () => hd('The original stays put') +
      cbox(80, 130, 'fourAndThree', [{ n: 'x', v: '4.3' }, { n: 'y', v: '3.4' }]) +
      frag(1, arr(300, 160, 380, 160, 'b', { sw: 3 }) + t(340, 148, 'zeroX', { a: 'middle', s: 14, c: 'b', m: 1, w: 700 }) +
        cbox(400, 130, 'new point', [{ n: 'x', v: '0.0' }, { n: 'y', v: '', empty: 1, w: 70 }]) + PA('M517 160 C 500 240 240 240 225 192', 'g', { sw: 2.5, dash: 1 }) +
        t(380, 260, 'y is shared, not copied', { a: 'middle', s: 16, c: 'g', w: 600 })) +
      frag(2, ev(80, 340, '#eval fourAndThree', '{ x := 4.300000, y := 3.400000 }', 400) + ev(80, 390, '#eval zeroX fourAndThree', '{ x := 0.000000, y := 3.400000 }', 400) +
        ev(80, 440, '#eval fourAndThree', '{ x := 4.300000, y := 3.400000 }', 400) + check(780, 446, 'g', 26) + t(805, 446, 'unchanged', { s: 17, c: 'g', w: 700 })) });

  add({ s: 2, d: 42, ti: 'Constructors just hold data', b: '6.3',
    tech: 'Left, grey: a C#-style constructor card, Point(double x, double y) { validate(x, y); this.x = x; this.y = y; }, with a small cog, "runs code". Right: Point.mk drawn as an empty lilac frame; 1.5 and 2.8 drop into its slots, "just holds the parts". Step 1: #check (Point.mk) ⇒ Point.mk : Float → Float → Point as a teal tag. Step 2: the declaration with point :: on its second line, "rename it".',
    mo: ['Every structure has a constructor.', 'In Java or C#, a constructor runs code.', 'In Lean, a constructor just holds the parts.', 'It is a function: Float → Float → Point.', 'You can rename it.'],
    vo: "Every structure has a constructor, but the word means something different here. {s1} In Java or C sharp, a constructor is code that runs when an object is made. It can check its arguments and reject bad ones. {s2} A Lean constructor runs no code at all. It just gathers the data into the new value. By default, Point's constructor is called Point-dot-mk, and you can call it directly, though the curly braces are the usual style. {s3} It's an ordinary function: two Floats in, a Point out. {s4} And if you'd like a different name, write it, followed by two colons, at the top of the structure.",
    why: 'Heads off the object-oriented reading of "constructor".',
    svg: () => hd('Constructors just hold data') +
      frag(1, code(40, 90, 410, ['Point(double x, double y) {', '  validate(x, y);', '  this.x = x; this.y = y;', '}'], { title: 'C# · Java', lc: ['d', 'd', 'd', 'd'] }) + cog(420, 120, 16) + cap(60, 250, 'a constructor that runs code')) +
      frag(2, vt(560, 90, '1.5', { w: 60 }) + vt(640, 90, '2.8', { w: 60 }) + arr(600, 136, 600, 168, 'a', { sw: 2 }) + arr(670, 136, 670, 168, 'a', { sw: 2 }) +
        cbox(560, 200, 'Point.mk', [{ n: 'x', v: '1.5' }, { n: 'y', v: '2.8' }]) + cap(560, 310, 'just holds the parts')) +
      frag(3, lc(40, 360, '#check (Point.mk)', { s: 19 }) + ttag(320, 360, 'Point.mk : Float → Float → Point', { s: 17 })) +
      frag(4, codeL(40, 400, 330, ['structure Point where', '  point ::', '  x : Float', '  y : Float'], { s: 15, hi: 1 }) + t(400, 470, 'now Point.point instead of Point.mk', { s: 16, c: 'd' })) });

  add({ s: 2, d: 25, ti: 'Accessors', b: '6.3',
    tech: 'Heading. Two #check lines: (Point.x) : Point → Float and (Point.y) : Point → Float, teal tags. Step 1: a blue machine Point.x takes the origin box in and gives out the gold 0.0. Step 2: two evals side by side, origin.x and Point.x origin, both ⇒ 0.000000, joined by "the same call".',
    mo: ['Each field gets an accessor function.', 'Point.x takes a Point and returns its x.', 'origin.x is Point.x origin.'],
    vo: "Alongside the constructor, every field gets an accessor function with the field's name. Point-dot-x takes a Point and returns a Float, and so does Point-dot-y. {s1} Hand Point-dot-x a point, and out comes its x. {s2} In fact, the dot you wrote earlier is just a shorter way to call it. origin-dot-x and Point-dot-x origin are the same call, and both give zero.",
    why: 'Shows that dot access is ordinary function application, which sets up the general dot rule.',
    svg: () => hd('Accessors') +
      lc(60, 120, '#check (Point.x)', { s: 19 }) + ttag(320, 120, 'Point.x : Point → Float', { s: 17 }) +
      lc(60, 170, '#check (Point.y)', { s: 19 }) + ttag(320, 170, 'Point.y : Point → Float', { s: 17 }) +
      frag(1, cbox(60, 250, 'origin', [{ n: 'x', v: '0.0' }, { n: 'y', v: '0.0' }]) + arr(260, 280, 330, 280, 'v', { sw: 3 }) +
        fmach(350, 235, { l: 'Point.x', w: 170, h: 90 }) + arr(540, 280, 600, 280, 'a', { sw: 3 }) + vt(610, 260, '0.0')) +
      frag(2, ev(60, 420, '#eval origin.x', '0.000000', 300) + ev(520, 420, '#eval Point.x origin', '0.000000', 790) +
        t(410, 500, 'the same call', { a: 'middle', s: 18, c: 'g', w: 700 }) + PA('M180 432 Q 500 500 640 432', 'g', { sw: 2, dash: 1 })) });

  add({ s: 2, d: 47, ti: 'Dot notation, in general', b: '6.3',
    tech: 'A rule card: TARGET.f ARG1 ARG2 … calls T.f, where T is TARGET\'s type; TARGET goes in as the first argument of type T. Step 1: "one string".append " and another" ⇒ "one string and another". Step 2: def Point.modifyBoth (f : Float → Float) (p : Point) : Point; the call fourAndThree.modifyBoth Float.floor; a lilac arrow drops fourAndThree into the second argument slot, highlighted, "first argument of type Point". Step 3: infoview { x := 4.000000, y := 3.000000 }.',
    mo: ['The general rule.', 'It works for any function, not just fields.', 'The target fills the first argument of its type.', 'Both coordinates rounded down.'],
    vo: "That dot works for much more than fields. Here's the general rule. Write a target, a dot, a function name and some arguments. Lean looks up the function in the namespace of the target's type, and passes the target in as the first argument of that type. {s1} So a string can call String-dot-append with a dot, even though append isn't a field. {s2} The first argument of that type isn't always the first argument. modify-Both takes a function first and then a point, but you can still write four-and-three, dot, modify-Both, Float-dot-floor. The point slides into the second slot, because that's the first one that expects a Point. {s3} And both coordinates are rounded down: four and three.",
    why: 'The general dot rule is used constantly; the second-slot example shows it isn\'t just "first argument".',
    svg: () => hd('Dot notation, in general') +
      box(40, 80, 920, 60, 'b', { fo: 0.06 }) + lc(60, 118, 'TARGET.f ARG1 ARG2 …', { s: 20 }) + t(360, 118, 'calls T.f with TARGET as its first argument of type T', { s: 17, c: 'p' }) +
      frag(1, ev(60, 190, '#eval "one string".append " and another"', '"one string and another"', 560)) +
      frag(2, codeL(40, 220, 920, ['def Point.modifyBoth (f : Float → Float) (p : Point) : Point :=', '  { x := f p.x, y := f p.y }'], { s: 18 }) +
        R_(56 + 41 * 10.8 - 3, 238, 11 * 10.8 + 6, 24, 'v', 0.25, { rx: 5 }) + lc(60, 350, '#eval fourAndThree.modifyBoth Float.floor', { s: 19 }) +
        PA('M150 330 C 200 300 520 300 558 264', 'v', { sw: 2.5, dash: 1 }) + t(640, 320, 'first argument of type Point', { s: 15, c: 'v', w: 700 })) +
      frag(3, info(60, 380, 420, ['{ x := 4.000000, y := 3.000000 }'], { s: 18 })) });

  add({ s: 2, d: 38, ti: 'Your turn: which names?', b: '6.ex',
    tech: 'A code panel: structure Book where / makeBook :: / title : String / author : String / price : Float. Step 1: pause beat, "Which names does this create, with what types?" ' + PAUSE + ' Step 2: five green-ticked answers: Book : Type; Book.makeBook : String → String → Float → Book; Book.title : Book → String; Book.author : Book → String; Book.price : Book → Float.',
    mo: ['A structure for books, with a renamed constructor.', 'Which names does it create? Your turn.', 'The type, its constructor, and three accessors.'],
    vo: "Time to try it yourself. Here's a structure for books. Its constructor has been renamed make-Book, and it has three fields: a title, an author and a price. {s1} Which names does this declaration create, and what are their types? <gap 4> {s2} Five names. Book itself, a new type. Book-dot-make-Book, the constructor, which takes two strings and a Float and gives back a Book. And three accessors: title and author, each from a Book to a String, and price, from a Book to a Float.",
    why: 'Pause beat: the viewer applies constructor and accessor naming to a fresh structure.',
    svg: () => hd('Your turn: which names?') +
      codeL(40, 90, 380, ['structure Book where', '  makeBook ::', '  title : String', '  author : String', '  price : Float'], { s: 19 }) +
      frag(1, pause('Which names, with which types?', 240, 330)) +
      frag(2, [['Book', ': Type'], ['Book.makeBook', ': String → String → Float → Book'], ['Book.title', ': Book → String'], ['Book.author', ': Book → String'], ['Book.price', ': Book → Float']].map(([n, ty], i) =>
        check(460, 116 + i * 52, 'g', 22) + lc(482, 122 + i * 52, n, { s: 17 }) + t(482 + lc.w(n, 17) + 10, 122 + i * 52, ty, { s: 17, m: 1, c: 'c', w: 600 })).join('')) });

  /* ============ S3 · Inductive types ============ */
  add({ s: 3, d: 51, ti: 'When a structure isn\'t enough', b: '7.1',
    tech: 'Heading. Step 1: two "one of" rows: a document permission, owner OR editor OR reader (three pills), and a calculator operator, + OR − OR ×. Step 2: an "any size" row: a short chain and a small tree, "lists, trees, expressions inside expressions". Step 3: two pictures side by side: a structure box, all slots filled, "product: this AND that"; a rack of three differently tabbed boxes with one picked, "sum: this OR that". Step 4: the definition line: recursive sum types are inductive types.',
    mo: ['Some ideas don\'t fit a structure.', 'Choices: one of several kinds.', 'Unbounded data: lists, trees, nested expressions.', 'Structures are AND; these need OR.', 'Inductive types: choices that can contain themselves.'],
    vo: "Structures put several things together. But plenty of ideas don't look like that. {s1} Some are choices. A user who can open a document is its owner, or an editor, or a reader. A calculator's operator is plus, or minus, or times. {s2} Others have no fixed size: a list can always be one item longer, a tree can always grow another branch, and an arithmetic expression can contain other expressions. {s3} A structure is an and: this field and that field. These need an or. Types with a choice of shapes are called sum types, and structures are product types. {s4} When the choices can also contain smaller values of the same type, you have an inductive type. And you take them apart by pattern matching, with recursive functions.",
    why: 'Names sum, product and inductive types from examples before any syntax.',
    svg: () => hd('When a structure isn\'t enough') +
      frag(1, t(40, 115, 'one of:', { s: 17, c: 'd', w: 700 }) + pill(130, 95, 'owner', 'v', { s: 16 }) + pill(230, 95, 'editor', 'v', { s: 16 }) + pill(335, 95, 'reader', 'v', { s: 16 }) +
        pill(470, 95, '+', 'v', { s: 18, w: 46 }) + pill(530, 95, '−', 'v', { s: 18, w: 46 }) + pill(590, 95, '×', 'v', { s: 18, w: 46 })) +
      frag(2, t(40, 180, 'any size:', { s: 17, c: 'd', w: 700 }) + cons(140, 158, [1, 2, 3], { w: 60, h: 36, gap: 22, s: 15 }) +
        [[560, 160], [520, 200], [600, 200], [500, 240], [540, 240]].map(([x, y]) => C_(x + 90, y - 6, 10, 'v', 0.3)).join('') +
        line(650, 154, 610, 194, 'v') + line(650, 154, 690, 194, 'v') + line(610, 194, 590, 234, 'v') + line(610, 194, 630, 234, 'v') + cap(740, 205, 'lists, trees, expressions')) +
      frag(3, cbox(70, 310, 'structure', [{ n: 'field', v: 'a' }, { n: 'field', v: 'b' }]) + t(160, 420, 'product: this AND that', { a: 'middle', s: 18, c: 'v', w: 700 }) +
        cbox(470, 310, 'this', [], { h: 50, dash: 0, fo: 0.25 }) + cbox(570, 310, 'that', [], { h: 50, fo: 0.04 }) + cbox(670, 310, 'other', [], { h: 50, fo: 0.04 }) +
        t(640, 420, 'sum: this OR that', { a: 'middle', s: 18, c: 'v', w: 700 })) +
      frag(4, banner('A sum type whose choices can contain the type itself is an inductive type.', { label: 'Definition' })) });

  add({ s: 3, d: 42, ti: 'Bool is an inductive type', b: '7.2',
    tech: 'Code: inductive Bool where / | false : Bool / | true : Bool. Step 1: two empty lilac constructor boxes, tabs Bool.false and Bool.true, "two constructors, no arguments". Step 2: a note: true and false are exported, so you write them alone. Step 3: "constructors hold data, run no code; but now there can be more than one".',
    mo: ['inductive Bool: two constructors.', 'Two empty boxes: false and true.', 'Exported: written without Bool-dot.', 'Inert like a structure\'s, but more than one.'],
    vo: "Many of Lean's built-in types are inductive types, defined in the standard library. Bool is one. The first line names the new type, and each line after it, starting with a bar, describes a constructor. {s1} Bool has two: false and true, and neither takes any arguments, so each value is an empty box with a name on it. {s2} The constructor names live in Bool's namespace, but the library exports them, so you can write true and false on their own. {s3} As with structures, constructors just hold data and run no code. The difference is that an inductive type can have more than one.",
    why: 'The simplest sum type, in the constructor-box picture.',
    svg: () => hd('Bool is an inductive type') +
      codeL(40, 90, 380, ['inductive Bool where', '  | false : Bool', '  | true : Bool'], { s: 20 }) +
      frag(1, cbox(520, 120, 'Bool.false', [], { h: 46 }) + cbox(720, 120, 'Bool.true', [], { h: 46 }) + cap(520, 200, 'two constructors, no arguments')) +
      frag(2, lc(520, 260, 'true', { s: 22 }) + t(600, 260, 'and', { s: 17, c: 'd' }) + lc(650, 260, 'false', { s: 22 }) + cap(520, 290, 'exported: no Bool-dot needed')) +
      frag(3, box(40, 360, 920, 70, 'v', { fo: 0.06 }) + t(60, 390, 'Like a structure\'s constructor: it just holds data and runs no code.', { s: 18 }) +
        t(60, 416, 'Unlike a structure: there can be more than one.', { s: 18, c: 'v', w: 700 })) });

  add({ s: 3, d: 40, ti: 'Nat: zero, or one more', b: '7.3',
    tech: 'Code: inductive Nat where / | zero : Nat / | succ (n : Nat) : Nat. Step 1: the zero cap alone, labelled zero; then a succ bead wrapped around a smaller Nat, "succ: one greater than". Step 2: Nat.succ (Nat.succ (Nat.succ (Nat.succ Nat.zero))) in mono, and under it a bead-string of four succ beads ending in the zero cap: 4. Step 3: a note "the Nat inside succ is the type being defined: Nat is recursive".',
    mo: ['inductive Nat: zero, or the successor of a Nat.', 'zero is an end cap; succ is a bead around a smaller number.', 'Four is four beads on a zero.', 'succ contains a Nat: Nat is recursive.'],
    vo: "The natural numbers are an inductive type too. A Nat is either zero, or the successor of another Nat. {s1} Successor means one greater than. Think of zero as an end cap, and each successor as a bead threaded on, wrapping a smaller number. {s2} So four is Nat-dot-succ of Nat-dot-succ of Nat-dot-succ of Nat-dot-succ of Nat-dot-zero: four beads on a zero cap. {s3} The only real difference from Bool is that succ takes an argument, and that argument is a Nat, the very type being defined. That's what makes Nat recursive, and why it can be as large as you like.",
    why: 'Introduces the bead-string picture used for the rest of the video.',
    svg: () => hd('Nat: zero, or one more') +
      codeL(40, 90, 470, ['inductive Nat where', '  | zero : Nat', '  | succ (n : Nat) : Nat'], { s: 20 }) +
      frag(1, beads(620, 140, 0, { r: 20 }) + beads(760, 140, 1, { lab: 1, r: 20 }) + cap(760, 205, 'one greater than')) +
      frag(2, lc(40, 300, 'Nat.succ (Nat.succ (Nat.succ (Nat.succ Nat.zero)))', { s: 19 }) + beads(160, 370, 4, { lab: 1, r: 22 }) + t(470, 380, '= 4', { s: 30, c: 'a', w: 800, m: 1 })) +
      frag(3, banner('succ takes a Nat: the type being defined. That makes Nat recursive.', { label: 'Recursive' })) });

  add({ s: 3, d: 38, ti: 'Compared with classes', b: '7.4',
    tech: 'Left, grey: a C# class hierarchy: abstract class Nat {} with subclasses Zero and Succ (Succ holds a Nat and has a constructor that assigns it); a little tree of three grey type boxes Nat → Zero, Succ, "three types". Step 1, right: Lean: one teal type box Nat with two lilac constructors zero and succ beneath it, "one type, two constructors". Step 2: a grey TypeScript line type Nat = Zero | Succ with "tagged objects", one line.',
    mo: ['In C# or Java: an abstract class and two subclasses.', 'In Lean: one type, two constructors.', 'TypeScript: a union of tagged objects.'],
    vo: "If you've used an object-oriented language, here's the comparison. In C sharp or Java, you might write Nat as an abstract class with two subclasses, Zero and Succ. That makes three types, and Succ's constructor is code that runs. {s1} The Lean definition makes only one type, Nat, with two constructors. They're more like subclasses than like constructors, but they aren't types of their own. {s2} In TypeScript you'd write a union of objects, each with a tag saying which kind it is. Lean's constructors are like those tags, again without the extra types.",
    why: 'Anchors inductive types in what an object-oriented programmer already knows.',
    svg: () => hd('Compared with classes') +
      code(40, 90, 420, ['abstract class Nat {}', 'class Zero : Nat {}', 'class Succ : Nat {', '  public Nat n;', '  public Succ(Nat pred) { n = pred; }', '}'], { title: 'C#', lc: Array(6).fill('d'), s: 14, lh: 22 }) +
      box(150, 300, 90, 40, 'd', { l: 'Nat', ls: 16, fo: 0.08 }) + box(90, 380, 90, 40, 'd', { l: 'Zero', ls: 16, fo: 0.08 }) + box(210, 380, 90, 40, 'd', { l: 'Succ', ls: 16, fo: 0.08 }) +
      line(195, 340, 135, 380, 'd') + line(195, 340, 255, 380, 'd') + cap(195, 450, 'three types', { a: 'middle' }) +
      frag(1, box(640, 110, 120, 46, 'c', { l: 'Nat', ls: 20, lm: 1 }) + line(700, 156, 620, 210, 'v') + line(700, 156, 780, 210, 'v') +
        cbox(560, 230, 'Nat.zero', [], { h: 40 }) + cbox(720, 230, 'Nat.succ', [{ v: 'n', w: 54 }], { h: 50 }) + t(700, 320, 'one type, two constructors', { a: 'middle', s: 18, c: 'v', w: 700 })) +
      frag(2, R_(520, 380, 440, 80, 'd', 0.04, { rx: 10 }) + t(540, 405, 'TypeScript', { s: 13, c: 'd', w: 700 }) +
        t(540, 440, 'type Nat = Zero | Succ', { s: 18, m: 1, c: 'p' }) + t(820, 440, 'tagged objects', { s: 14, c: 'd' })) });

  /* ============ S4 · Pattern matching ============ */
  add({ s: 4, d: 40, ti: 'Pattern matching', b: '8.1',
    tech: 'Left, grey: the object-oriented way: if (n is Succ s) … s.n …, "check which kind, then read its fields". Right: def isZero (n : Nat) : Bool := match n with | Nat.zero => true | Nat.succ k => false. Step 1: the two match arms become two dashed stencils, Nat.zero → true and Nat.succ k → false. Step 2: a green line "one step: decide which case, and name what\'s inside".',
    mo: ['Elsewhere: check the kind, then read the fields.', 'In Lean: match.', 'Each arm is a stencil.', 'Deciding and naming, in one step.'],
    vo: "So how do you use a value of an inductive type? In many languages, you first check which subclass you've got, with something like instance-of, and then read the fields that subclass has. {s1} In Lean, one construct does both: match. Here's is-Zero. It matches its argument n against each constructor in turn. {s2} Think of each arm as a stencil. If n was built with Nat-dot-zero, the first stencil fits and the answer is true. If it was built with Nat-dot-succ, the second fits and the answer is false. {s3} Choosing the branch and naming the data inside happen together.",
    why: 'Introduces match and the stencil picture.',
    svg: () => hd('Pattern matching') +
      code(40, 90, 380, ['if (n is Succ s) {', '  … s.n …', '}'], { title: 'elsewhere', lc: ['d', 'd', 'd'] }) + cap(40, 230, 'check which kind, then read its fields') +
      frag(1, codeL(460, 90, 500, ['def isZero (n : Nat) : Bool :=', '  match n with', '  | Nat.zero => true', '  | Nat.succ k => false'], { s: 19 })) +
      frag(2, stencil(460, 260, 230, 52, 'Nat.zero') + arr(700, 286, 760, 286, 'd', { sw: 2 }) + lc(775, 293, 'true', { s: 20 }) +
        stencil(460, 330, 230, 52, 'Nat.succ k') + arr(700, 356, 760, 356, 'd', { sw: 2 }) + lc(775, 363, 'false', { s: 20 })) +
      frag(3, banner('One step: decide which case it is, and name what\'s inside.', { label: 'match' })) });

  add({ s: 4, d: 26, ti: 'isZero, step by step', b: '8.1',
    tech: 'Two short ladders. Left: isZero Nat.zero ⇒ match Nat.zero with … ⇒ true, the Nat.zero stencil glowing green. Step 1: right: isZero 5 ⇒ isZero (Nat.succ (Nat.succ (Nat.succ (Nat.succ (Nat.succ Nat.zero))))) ⇒ match … ⇒ false. Step 2: under it, a five-bead string slides along the two stencils: it doesn\'t fit Nat.zero (dim) and drops through Nat.succ k (green).',
    mo: ['isZero Nat.zero: the first stencil fits.', 'isZero 5: 5 is five successors on a zero.', 'It fits the second stencil: false.'],
    vo: "Here it is step by step. is-Zero of zero becomes a match on Nat-dot-zero. The first stencil fits, so the result is true. {s1} Now is-Zero of five. Five is really Nat-dot-succ applied five times to zero. {s2} That value doesn't fit the zero stencil, but it does fit succ-k, so the result is false. Lean only had to look at the outermost bead.",
    why: 'The rewrite ladder applied to match, with the beads showing which stencil fits.',
    svg: () => hd('isZero, step by step') +
      ladder(70, 110, ['isZero Nat.zero', 'match ⟦Nat.zero⟧ with …', 'true'], { s: 19, gap: 40 }) + stencil(420, 92, 180, 40, 'Nat.zero', { fit: 1, s: 16 }) +
      frag(1, ladder(70, 290, ['isZero 5', 'isZero (Nat.succ (Nat.succ (Nat.succ (Nat.succ (Nat.succ Nat.zero)))))'], { s: 15, gap: 34 })) +
      frag(2, rung(70, 358, 'match … with', { s: 15 }) + rung(70, 392, 'false', { s: 15 }) +
        beads(330, 460, 5, { r: 15 }) + stencil(620, 435, 150, 48, 'Nat.zero', { miss: 1, s: 15 }) + stencil(790, 435, 170, 48, 'Nat.succ k', { fit: 1, s: 15 })) });

  add({ s: 4, d: 42, ti: 'pred: the name inside', b: '8.2',
    tech: 'Three evals: pred 5 ⇒ 4, pred 839 ⇒ 838, pred 0 ⇒ 0 ("no negatives: stop at zero"). Step 1: the code def pred (n : Nat) : Nat := match n with | Nat.zero => Nat.zero | Nat.succ k => k, the k highlighted gold. Step 2: the ladder pred 5 ⇒ pred (Nat.succ 4) ⇒ match … ⇒ 4, and a five-bead string whose outer bead is peeled off (dashed): k is the four beads left.',
    mo: ['pred: one less, but never below zero.', 'The k in the pattern names the number inside.', 'pred 5: peel one bead, keep the rest.'],
    vo: "The name in a pattern isn't decoration. Take pred, the predecessor, one less than a number. Pred of five is four, pred of eight hundred thirty-nine is eight hundred thirty-eight, and since Nat has no negative numbers, pred of zero is just zero. {s1} The code checks which constructor built n. If it was zero, the answer is zero. If it was succ, the name k now stands for the number inside, and that's exactly the predecessor. {s2} So pred of five becomes pred of succ four. The pattern succ-k fits, k is four, and the answer is four: peel one bead, and keep the rest.",
    why: 'Shows a pattern variable carrying data out of a constructor.',
    svg: () => hd('pred: the name inside') +
      ev(60, 110, '#eval pred 5', '4', 300, 18) + ev(60, 145, '#eval pred 839', '838', 300, 18) + ev(60, 180, '#eval pred 0', '0', 300, 18) + cap(400, 180, 'no negative numbers: stop at zero') +
      frag(1, codeL(40, 210, 430, ['def pred (n : Nat) : Nat :=', '  match n with', '  | Nat.zero => Nat.zero', '  | Nat.succ k => k'], { s: 18 }) + R_(56 + 13 * 10.8 - 1, 306, 12.8, 22, 'a', 0.3, { rx: 3 }) + R_(56 + 18 * 10.8 - 1, 306, 12.8, 22, 'a', 0.3, { rx: 3 })) +
      frag(2, ladder(560, 245, ['pred 5', 'pred (⟦Nat.succ 4⟧)', 'match Nat.succ 4 with …', '4'], { s: 17, gap: 36 }) +
        beads(560, 440, 5, { r: 17, peel: 1 }) + t(560, 500, 'peel one bead: k is the four that are left', { s: 15, c: 'a', w: 600 })) });

  add({ s: 4, d: 29, ti: 'Matching a structure', b: '8.3',
    tech: 'Code: def depth (p : Point3D) : Float := match p with | { x := h, y := w, z := d } => d. Step 1: a Point3D box (1.0, 2.0, 3.0) meets a stencil with three named holes h, w, d; the d slot lifts out, gold 3.0. Step 2: a grey note "here p.z would be simpler; sometimes a structure pattern is the simplest way".',
    mo: ['Structures can be matched too.', 'Named holes capture the fields.', 'Here p.z would do; sometimes a pattern is simpler.'],
    vo: "Pattern matching works on structures too. To get the depth of a three-D point, match it against a pattern with a name for each field: h, w and d. {s1} The point fits, each name captures its field, and the function returns d, three point zero here. {s2} Here, p-dot-z would be simpler. But when you need several fields at once, a structure pattern can be the clearest way to write it.",
    why: 'Completes the picture: every kind of data you can build, you can match.',
    svg: () => hd('Matching a structure') +
      codeL(40, 90, 500, ['def depth (p : Point3D) : Float :=', '  match p with', '  | { x := h, y := w, z := d } => d'], { s: 19 }) +
      frag(1, cbox(80, 270, 'Point3D.mk', [{ n: 'x', v: '1.0' }, { n: 'y', v: '2.0' }, { n: 'z', v: '3.0' }]) + arr(350, 300, 420, 300, 'v', { sw: 3 }) +
        stencil(440, 272, 340, 56, '{ x := h, y := w, z := d }', { fit: 1 }) + arr(735, 330, 780, 400, 'a', { sw: 2.5 }) + vt(760, 405, '3.0') + t(850, 432, 'd', { s: 20, m: 1, c: 'g', w: 700 })) +
      frag(2, cap(40, 480, 'here p.z would be simpler; sometimes a structure pattern is the clearest way')) });

  /* ============ S5 · Recursion and termination ============ */
  add({ s: 5, d: 41, ti: 'Recursion follows the data', b: '9.1',
    tech: 'Left: a green recipe card: 1. what to do at zero; 2. how to turn the answer for k into the answer for k + 1. Step 1: code def even (n : Nat) : Bool := match n with | Nat.zero => true | Nat.succ k => not (even k). Step 2: a three-bead string; above the zero cap "true", then moving outward each bead flips the light: false, true, false; "even 3 = false".',
    mo: ['The recipe: zero first, then one more.', 'even: zero is even; one more flips it.', 'even 3: true, false, true, false.'],
    vo: "Because Nat is recursive, you can't write one match arm per number. Functions on it are recursive too, and they follow a recipe. First, decide what to do at zero. Then, decide how to turn the answer for k into the answer for one more than k. {s1} Here's even. Zero is even, so that's true. And a successor is even exactly when the number before it isn't, so the answer is not, even of k. {s2} Start at the zero cap with true, and each bead flips it: false, true, false. Three is not even. This shape is called structural recursion.",
    why: 'The recipe card recurs; the beads make the recursion visible.',
    svg: () => hd('Recursion follows the data') +
      card(40, 90, 420, 120, 'The recipe', ['1. what to do at zero', '2. turn the answer for k', '   into the answer for k + 1'], 'g', { bs: 17, lh: 24 }) +
      frag(1, codeL(500, 90, 460, ['def even (n : Nat) : Bool :=', '  match n with', '  | Nat.zero => true', '  | Nat.succ k => not (even k)'], { s: 18 })) +
      frag(2, beads(260, 380, 3, { r: 24, lab: 1 }) + [['false', 284], ['true', 346], ['false', 408], ['true', 470]].map(([v, x], i) =>
        t(x, 330, v, { a: 'middle', s: 17, m: 1, c: v === 'true' ? 'g' : 'r', w: 700 })).join('') +
        arr(470, 300, 300, 300, 'd', { sw: 2 }) + cap(380, 290, 'each bead flips it', { a: 'middle' }) + t(560, 390, 'even 3 = false', { s: 22, m: 1, c: 'a', w: 700 })) });

  add({ s: 5, d: 32, ti: 'Every recursion must stop', b: '9.2',
    tech: 'Heading. Two reasons with icons: "no accidental infinite loops" and "proofs depend on it". Step 1: code def evenLoops (n : Nat) : Bool := match n with | Nat.zero => true | Nat.succ k => not (evenLoops n), the n in the recursive call circled red; a red loop arrow over a bead-string that never loses a bead. Step 2: a "Lean says no" card: fail to show termination for evenLoops … it is unchanged in the recursive calls; plain reading "it never gets smaller".',
    mo: ['Lean checks that every recursive function stops.', 'evenLoops calls itself on the same n.', 'Lean refuses: n never gets smaller.'],
    vo: "Unlike most languages, Lean checks that every recursive function eventually reaches its base case. For programs, that rules out accidental infinite loops. For proofs, it matters even more. {s1} So here's a broken version of even. In the successor case, it calls itself on n again, instead of on k. Nothing ever gets smaller, so it would go round forever. {s2} Lean won't accept it. The message says it couldn't show termination, because the argument is unchanged in the recursive call.",
    why: 'The first termination failure, with its message and reading.',
    svg: () => hd('Every recursion must stop') +
      t(60, 110, '•  no accidental infinite loops', { s: 19 }) + t(60, 145, '•  proofs depend on it', { s: 19 }) +
      frag(1, codeL(40, 180, 470, ['def evenLoops (n : Nat) : Bool :=', '  match n with', '  | Nat.zero => true', '  | Nat.succ k => not (evenLoops n)'], { s: 18 }) +
        `<ellipse cx="${56 + ("  | Nat.succ k => not (evenLoops n)".indexOf("evenLoops n") + 10.5) * 10.8}" cy="${196 + 3 * 26.1 + 12}" rx="11" ry="15" fill="none" stroke="${col('r')}" stroke-width="2.5"/>` +
        beads(120, 420, 3, { r: 18 }) + loopA(200, 380, 26)) +
      frag(2, nope(540, 180, 420, ['fail to show termination for', '  evenLoops', '…', 'it is unchanged in the', '  recursive calls'], 'It never gets smaller.', { s: 15 })) });

  add({ s: 5, d: 42, ti: 'Adding by recursion', b: '9.3',
    tech: 'Code: def plus (n : Nat) (k : Nat) : Nat := match k with | Nat.zero => n | Nat.succ k\' => Nat.succ (plus n k\'). Step 1: a ladder: plus 3 2 ⇒ plus 3 (Nat.succ (Nat.succ Nat.zero)) ⇒ Nat.succ (plus 3 (Nat.succ Nat.zero)) ⇒ Nat.succ (Nat.succ (plus 3 Nat.zero)) ⇒ Nat.succ (Nat.succ 3) ⇒ 5; a note: each ⇒ is one match. Step 2: beads: a two-bead string loses its beads one at a time, and they are re-threaded onto a three-bead string, making five.',
    mo: ['plus: match only on the second number.', 'plus 3 2, step by step.', 'Two beads move over onto three: five.'],
    vo: "Addition can be written the same way. It takes two numbers, but only needs to look at the second. Adding zero to n gives n. Adding the successor of k-prime gives the successor of n plus k-prime. The prime is a hint that k-prime is related to k, but not the same. {s1} Here's plus three two. Two is succ of succ of zero. Each step matches one bead and moves it outside the recursive call, until the call reaches zero and gives back three. {s2} In beads: the two beads come off one at a time and are threaded back onto three. That's five.",
    why: 'A longer ladder that ends in a number the viewer can check, with the bead picture making it intuitive.',
    svg: () => hd('Adding by recursion') +
      codeL(40, 80, 560, ['def plus (n : Nat) (k : Nat) : Nat :=', '  match k with', '  | Nat.zero => n', "  | Nat.succ k' => Nat.succ (plus n k')"], { s: 18 }) +
      frag(1, ladder(80, 250, ['plus 3 2', 'plus 3 (Nat.succ (Nat.succ Nat.zero))', 'Nat.succ (plus 3 (Nat.succ Nat.zero))', 'Nat.succ (Nat.succ (plus 3 Nat.zero))', 'Nat.succ (Nat.succ 3)', '5'], { s: 17, gap: 33 }) +
        cap(80, 455, 'each ⇒ is one match')) +
      frag(2, beads(680, 110, 2, { r: 15 }) + cap(690, 150, 'two') + arr(760, 165, 760, 205, 'v', { sw: 2.5 }) +
        beads(620, 250, 5, { r: 15 }) + `<rect x="616" y="230" width="80" height="40" rx="8" fill="none" stroke="${col('v')}" stroke-width="2" stroke-dasharray="4 4"/>` + cap(620, 300, 'moved over') + cap(720, 300, 'three') + t(860, 260, '= 5', { s: 24, m: 1, c: 'a', w: 800 })) });

  add({ s: 5, d: 27, ti: 'Multiplying and subtracting', b: '9.3',
    tech: 'Two code panels side by side. Left, captioned "times: repeated plus": match k with | Nat.zero => Nat.zero | Nat.succ k\' => plus n (times n k\'). Right, captioned "minus: repeated pred": match k with | Nat.zero => n | Nat.succ k\' => pred (minus n k\'). Step 1: three evals under them: times 3 4 ⇒ 12, minus 7 2 ⇒ 5, minus 2 7 ⇒ 0.',
    mo: ['times is repeated plus; minus is repeated pred.', 'They work: 12, 5, and 0.'],
    vo: "Once you see addition as applying successor k times, the rest follow. Multiplication adds n to itself k times, and subtraction takes the predecessor k times. Both have the same shape: an answer at zero, then a step from k-prime to its successor. {s1} Three times four is twelve. Seven minus two is five. And two minus seven is zero, because pred stops at zero.",
    why: 'Shows the recipe is a pattern, not a one-off.',
    svg: () => hd('Multiplying and subtracting') +
      codeL(40, 90, 445, ['def times (n : Nat) (k : Nat) : Nat :=', '  match k with', '  | Nat.zero => Nat.zero', "  | Nat.succ k' => plus n (times n k')"], { s: 15.5 }) + cap(40, 245, 'times: repeated plus') +
      codeL(515, 90, 445, ['def minus (n : Nat) (k : Nat) : Nat :=', '  match k with', '  | Nat.zero => n', "  | Nat.succ k' => pred (minus n k')"], { s: 15.5 }) + cap(515, 245, 'minus: repeated pred') +
      frag(1, ev(80, 330, '#eval times 3 4', '12', 330, 20) + ev(80, 380, '#eval minus 7 2', '5', 330, 20) + ev(80, 430, '#eval minus 2 7', '0', 330, 20) + cap(390, 430, 'pred stops at zero')) });

  add({ s: 5, d: 43, ti: 'Not every recursion is structural', b: '9.4',
    tech: 'Code: def div (n : Nat) (k : Nat) : Nat := if n < k then 0 else Nat.succ (div (n - k) k), "division as repeated subtraction". Step 1: a "Lean says no" card: fail to show termination for div … failed to prove termination … ⊢ n - k < n; plain reading "n − k is smaller, but not by peeling a bead". Step 2: a red ladder div 5 0 ⇒ Nat.succ (div (5 - 0) 0) ⇒ … div 5 0 … with a spinning loop arrow, "with k = 0 it really never stops". Step 3: green line "give Lean a reason it stops, and it accepts".',
    mo: ['div: division as repeated subtraction.', 'Lean can\'t see that n − k is smaller.', 'And with k = 0, it really would loop.', 'Give Lean a reason it stops, and it accepts.'],
    vo: "Not every function fits the recipe. Division can be written as repeated subtraction: if n is less than k, the answer is zero; otherwise it's one more than n minus k, divided by k. {s1} Lean rejects it. The recursive call isn't on a bead peeled off the input. It's on n minus k, the result of another function, so Lean can't see that it's getting smaller. {s2} And it's right to worry. Divide five by zero, and five minus zero is five again, so the function would call itself forever. {s3} When a function like this really does terminate, you can give Lean the reason, and then it's accepted.",
    why: 'Ends the termination story on why the check matters, without forward references.',
    svg: () => hd('Not every recursion is structural') +
      codeL(40, 80, 520, ['def div (n : Nat) (k : Nat) : Nat :=', '  if n < k then', '    0', '  else Nat.succ (div (n - k) k)'], { s: 18 }) + cap(40, 240, 'division as repeated subtraction') +
      frag(1, nope(590, 80, 370, ['fail to show termination for', '  div', '…', 'failed to prove termination', '⊢ n - k < n'], 'Smaller, but not by peeling a bead.', { s: 14, ps: 15 })) +
      frag(2, ladder(80, 300, ['div 5 0', 'Nat.succ (div (5 - 0) 0)', 'Nat.succ (div 5 0)', '…'], { s: 18, gap: 38, hc: 'r' }) + loopA(520, 360, 32) + t(570, 370, 'with k = 0, it never stops', { s: 18, c: 'r', w: 700 })) +
      frag(3, banner('Give Lean a reason the function stops, and it accepts it.', { label: 'Termination' })) });

  /* ============ S6 · Outro ============ */
  add({ s: 6, d: 36, ti: 'Build it, take it apart', b: 'end',
    tech: 'Three cards build in turn. 1, lilac: a constructor box, "build: structures and inductive types; braces, with, constructors". 2, blue: a stencil, "take apart: match, one arm per constructor". 3, green: a bead-string with the recipe, "recurse: follow the shape, and stop". Banner: "Knowing how to build a value means knowing how to take it apart."',
    mo: ['In short.', 'Build values from constructors.', 'Take them apart with match.', 'Recursion follows the shape, and must stop.'],
    vo: "So, in short. {s1} You build values from constructors: structures bundle named fields, and inductive types offer a choice of constructors, some of which can contain smaller values of the same type. {s2} You take values apart with match, one arm per constructor, using the same shapes you built them with. {s3} And recursive functions follow the shape of the data: an answer at zero, a step to the next one, and a guarantee from Lean that they stop. Knowing how to build a value means knowing how to take it apart.",
    why: 'Three takeaways, each a picture from the video.',
    svg: () => t(60, 65, 'In short', { s: 24, w: 800 }) +
      frag(1, box(40, 100, 290, 300, 'v', { fo: 0.05 }) + cbox(85, 160, 'Point.mk', [{ v: '4.3' }, { v: '3.4' }]) + t(185, 300, 'build:', { a: 'middle', s: 20, c: 'v', w: 700 }) + t(185, 328, 'constructors', { a: 'middle', s: 20, w: 700 })) +
      frag(2, box(355, 100, 290, 300, 'b', { fo: 0.05 }) + stencil(390, 160, 220, 52, 'Nat.succ k') + t(500, 300, 'take apart:', { a: 'middle', s: 20, c: 'b', w: 700 }) + t(500, 328, 'match', { a: 'middle', s: 20, w: 700 })) +
      frag(3, box(670, 100, 290, 300, 'g', { fo: 0.05 }) + beads(720, 185, 3, { r: 18, peel: 1 }) + t(815, 300, 'recurse:', { a: 'middle', s: 20, c: 'g', w: 700 }) + t(815, 328, 'follow the shape, and stop', { a: 'middle', s: 18, w: 700 }) +
        banner('Knowing how to build a value means knowing how to take it apart.', { y: 440 })) });

  add({ s: 6, d: 3, ti: 'Title card', b: 'end',
    tech: 'A constructor box and its matching stencil, faint, side by side. Step 1: the title in large type over them.',
    mo: ['A box and its stencil.', 'Build It, Take It Apart.'],
    vo: "Build it. {s1} Take it apart.",
    why: 'Closes on the title, which is the picture.',
    svg: () => g(cbox(250, 180, 'Point.mk', [{ v: '4.3' }, { v: '3.4' }]) + stencil(560, 180, 260, 58, '{ x := a, y := b }'), { op: 0.3 }) +
      frag(1, t(500, 400, 'Build It, Take It Apart', { a: 'middle', s: 56, w: 800 })) });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
