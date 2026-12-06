/* Storyboard data for "Saying It Shorter" (Programming in Lean, video 4 of 4): one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration) · b: outline beat ids (OUTLINE.md §§ 15–19)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for the pause beat
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text, and stands alone. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, check, cross, ring, banner, R_, C_, PA, MW,
    lc, codeL, info, nope, rung, ladder, ttag, cbox, stencil, beads, cons, tiles, fmach } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open and refresher', fam: 'in' },
    { id: 'S1', name: 'Characters, strings and slices', fam: 'se' },
    { id: 'S2', name: 'Less to write', fam: 'ge' },
    { id: 'S3', name: 'Naming and matching', fam: 'ac' },
    { id: 'S4', name: 'Functions without names, and namespaces', fam: 'em' },
    { id: 'S5', name: 'Wrap-up', fam: 'tr' },
  ];

  const F = [];
  const add = f => F.push(f);
  const hd = (s, sub) => t(40, 50, s, { s: 24, w: 800 }) + (sub ? t(40 + s.length * 13.2 + 18, 50, sub, { s: 16, c: 'd' }) : '');
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  // baseline of line i in a codeL panel at y, and a glow behind columns c0 .. c0 + n of that line
  const cy = (y, i, s, title) => y + (title ? 36 : 16) + i * s * 1.45 + s * 1.45 * 0.7;
  const hlc = (x, y, i, c0, n, s, c = 'a', title) => R_(x + 16 + c0 * s * MW - 3, cy(y, i, s, title) - s * 0.92, n * s * MW + 6, s * 1.3, c, 0.2, { rx: 4, sw: 1.5 });
  // slice window brackets over a tiles() row at (x, y), tile width w, height h, characters i0 .. i1
  const win = (x, y, w, h, i0, i1, c = 'g') => {
    const L = x + i0 * w - 5, Rr = x + i1 * w + 2;
    return PA(`M${L + 10} ${y - 9} H${L} V${y + h + 9} H${L + 10}`, c, { sw: 3.5 }) + PA(`M${Rr - 10} ${y - 9} H${Rr} V${y + h + 9} H${Rr - 10}`, c, { sw: 3.5 });
  };
  // k succ beads followed by an unknown n (a pattern like n + k)
  const beadN = (x, y, k, o = {}) => {
    let s = line(x, y, x + k * 42 + 8, y, 'v', { sw: 2, op: 0.6 });
    for (let i = 0; i < k; i++) s += C_(x + 16 + i * 42, y, 16, 'v', 0.35, { sw: 2.2 });
    return s + box(x + k * 42 + 6, y - 18, 40, 36, o.c || 'a', { l: 'n', ls: 18, lm: 1, fo: 0.14, rx: 6 });
  };
  // a namespace folder: tab with the name, names inside
  const folder = (x, y, w, h, name, items, c = 'b') =>
    R_(x, y - 22, name.length * 15 * MW + 24, 24, c, 0.3, { rx: 6, sw: 1.8 }) + t(x + 12, y - 5, name, { s: 15, m: 1, c: 'i', w: 600 }) +
    R_(x, y, w, h, c, 0.06, { rx: 8, sw: 2 }) + items.map((it, i) => t(x + 16, y + 28 + i * 24, it, { s: 16, m: 1, c: 'i' })).join('');

  const LEN1 = ['def length {α : Type} (xs : List α) : Nat :=', '  match xs with', '  | [] => 0', '  | y :: ys => Nat.succ (length ys)'];
  const LEN2 = ['def length (xs : List α) : Nat :=', '  match xs with', '  | [] => 0', '  | y :: ys => Nat.succ (length ys)'];
  const LEN3 = ['def length : List α → Nat', '  | [] => 0', '  | y :: ys => Nat.succ (length ys)'];
  const HALVE = ['def halve : Nat → Nat', '  | 0 => 0', '  | 1 => 0', '  | n + 2 => halve n + 1'];

  /* ============ S0 · Cold open and refresher ============ */
  add({ s: 0, d: 35, ti: 'The same thing, in fewer words', b: '16.hook',
    tech: 'Left: an editor panel with the four-line length (implicit {α : Type}, an explicit match). Step 1: an arrow down to the three-line pattern-matching version. Step 2, right column: "fun x => x + 1" large, an arrow down to "(· + 1)". Step 3: a green stamp "same meaning, less to write".',
    mo: ['A function that counts a list.', 'The same function, shorter.', 'fun x => x + 1, or just (· + 1).', 'Same meaning, less to write.'],
    vo: "Here's a function that counts the entries in a list. {s1} And here it is again, saying exactly the same thing, in fewer words. {s2} Or take a function that adds one to a number. You can write it with a keyword and a parameter name, or with nothing but a centred dot in parentheses. {s3} This video is about that kind of shorthand: what Lean lets you leave out, and when it's worth leaving out. And it starts with text, because strings have a trick of their own.",
    why: 'Opens on the payoff: two pairs of equivalent programs, so "shorthand" means something concrete before anything is explained.',
    svg: () => codeL(40, 90, 560, LEN1, { s: 18, title: 'length' }) +
      frag(1, arr(300, 252, 300, 300, 'd', { sw: 2.5 }) + codeL(40, 310, 560, LEN3, { s: 18 })) +
      frag(2, lc(790, 170, 'fun x => x + 1', { s: 26, a: 'middle' }) + arr(790, 200, 790, 250, 'd', { sw: 2.5 }) + lc(790, 295, '(· + 1)', { s: 26, a: 'middle' }) +
        cap(790, 335, 'add one', { a: 'middle' })) +
      frag(3, stamp(500, 480, 'same meaning, less to write', 'g', { s: 24 })) });

  add({ s: 0, d: 30, ti: 'A quick refresher: expressions and functions', b: '16.recap',
    tech: 'Header "A quick refresher". Opening: "#eval 1 + 2" with the infoview answering 3. Step 1: "def add1 (n : Nat) : Nat := n + 1" and "#check (add1)", infoview "add1 : Nat → Nat". Step 2: a blue machine "add1" (Nat → Nat): 7 goes in, 8 comes out.',
    mo: ['#eval 1 + 2 gives 3.', 'def names things; add1 : Nat → Nat.', 'A function is a machine: 7 in, 8 out.'],
    vo: "First, a quick refresher on the basics. In Lean, a program is an expression, and running it means evaluating it. Hash-eval one plus two, and Lean answers three. {s1} You give things names with def. Here's add-one. It takes a Nat, a natural number, and returns that number plus one. So its type is Nat arrow Nat. {s2} Think of it as a machine with one slot. Put in seven, and out comes eight.",
    why: 'The minimum a newcomer needs: evaluation, def, and function types. Phrased as a refresher so the video stands alone.',
    svg: () => hd('A quick refresher', 'the basics, in one minute') +
      codeL(40, 100, 330, ['#eval 1 + 2'], { s: 20 }) + info(390, 96, 130, ['3']) +
      frag(1, codeL(40, 200, 470, ['def add1 (n : Nat) : Nat := n + 1', '#check (add1)'], { s: 18 }) + info(530, 200, 250, ['add1 : Nat → Nat'])) +
      frag(2, box(300, 385, 50, 40, 'a', { l: '7', lm: 1 }) + arr(352, 405, 382, 405, 'd') + fmach(400, 360, { l: 'add1', sub: 'Nat → Nat', w: 170 }) +
        arr(588, 405, 648, 405, 'd') + box(655, 385, 50, 40, 'a', { l: '8', lm: 1 })) });

  add({ s: 0, d: 46, ti: 'A quick refresher: data', b: '16.recap',
    tech: 'Opening: a lilac constructor box Point.mk holding 4.3 and 3.4 (fields x, y); beside it a match on Nat.zero / Nat.succ k. Step 1: the list [2, 3, 5, 7] as a cons chain ending in nil, with "[2, 3, 5, 7]" and "2 :: [3, 5, 7]". Step 2: "def length {α : Type} (xs : List α) : Nat", teal note "implicit: Lean works α out". Step 3: constructor boxes some 2 and none; the pair ("five", 5) : String × Int.',
    mo: ['Build with constructors; take apart with match.', 'A list: a chain of cons cells ending in nil.', 'Curly braces: an implicit argument.', 'Option: some or none. A pair: two values.'],
    vo: "Data is built from constructors. A point is a box made by Point-dot-mk, holding an x and a y. You take values apart with match, which checks which constructor built a value and names what's inside. {s1} A list is a chain of cons cells, ending in nil. Square brackets write the whole chain at once, and a double colon adds one entry to the front. {s2} An argument in curly braces, like alpha here, is implicit: Lean works it out from the other arguments, so you never pass it yourself. {s3} And two small types do a lot of work. An Option holds either some value, or none. A pair holds two values at once.",
    why: 'Recaps exactly the ideas this video leans on: constructor boxes, match, the cons chain and its notation, implicit arguments, Option and pairs.',
    svg: () => hd('A quick refresher', 'data') +
      cbox(60, 130, 'Point.mk', [{ n: 'x', v: '4.3' }, { n: 'y', v: '3.4' }]) +
      codeL(300, 96, 330, ['match n with', '| Nat.zero => true', '| Nat.succ k => false'], { s: 16 }) +
      cap(660, 130, 'build with constructors,') + cap(660, 152, 'take apart with match') +
      frag(1, cons(60, 262, [2, 3, 5, 7], { w: 76, gap: 26, lab: 1 }) + lc(560, 282, '[2, 3, 5, 7]', { s: 18 }) + lc(560, 310, '2 :: [3, 5, 7]', { s: 18 })) +
      frag(2, codeL(60, 345, 440, ['def length {α : Type} (xs : List α) : Nat'], { s: 16 }) + t(520, 377, 'implicit: Lean works α out', { s: 16, c: 'c', w: 600 })) +
      frag(3, cbox(60, 458, 'some', [{ v: '2' }]) + cbox(200, 458, 'none', []) + lc(330, 494, '("five", 5) : String × Int', { s: 18 })) });

  add({ s: 0, d: 25, ti: 'Saying It Shorter', b: '16.map',
    tech: 'Title "Saying It Shorter" large, centred, subtitle "shorthand in Lean, and when to use it". Steps 1–4: four numbered road-map rows: strings and slices (gold), less to write (teal), naming and matching (lilac), functions without names, and namespaces (blue).',
    mo: ['Saying It Shorter.', 'Strings and slices.', 'Less to write.', 'Naming and matching.', 'Functions without names, and namespaces.'],
    vo: "So here's the plan. {s1} First, strings, and a clever way to cut them without copying. {s2} Then, the parts of a definition you can leave out, and the parts you shouldn't. {s3} Then, naming things along the way, and matching on more than one thing at once. {s4} And finally, functions with no name at all, and names that live in namespaces.",
    why: 'The road map: four groups of shorthand, in the order they are shown.',
    svg: () => t(500, 130, 'Saying It Shorter', { a: 'middle', s: 58, w: 800 }) + t(500, 172, 'shorthand in Lean, and when to use it', { a: 'middle', s: 20, c: 'd' }) +
      [['Strings and slices', 'a'], ['Less to write', 'c'], ['Naming and matching', 'v'], ['Functions without names, and namespaces', 'b']].map(([l, c], i) =>
        frag(i + 1, box(200, 210 + i * 72, 600, 56, c, { fo: 0.08 }) + t(235, 246 + i * 72, String(i + 1), { s: 24, c, w: 800 }) + t(275, 246 + i * 72, l, { s: 22, w: 600 }))).join('') });

  /* ============ S1 · Characters, strings and slices ============ */
  add({ s: 1, d: 29, ti: 'Characters and strings', b: '15.1',
    tech: "Opening: one gold tile '!' labelled Char · single quotes; a row of tiles Hello labelled String · double quotes. Step 1: \"#eval \"Hello, \" ++ \"world\"\", infoview \"Hello, world\". Step 2: String.push \"Hello\" '!' and \"Hello\".push '!', infoview \"Hello!\"; the tile row Hello with a green '!' tile snapping onto its end.",
    mo: ['A Char in single quotes; a String in double quotes.', '++ joins two strings.', 'push adds a character at the end, called with a dot.'],
    vo: "In Lean, text is Unicode. A single character is a Char, written in single quotes. A string is a sequence of characters, written in double quotes. {s1} Two plus signs join two strings: Hello, plus world, gives Hello, world. {s2} And String-dot-push adds one character to the end. Like any function in the String namespace, you can call it with a dot, straight from the string itself: Hello, dot push, exclamation mark.",
    why: 'Char versus String and the two everyday operations, before the representation question.',
    svg: () => hd('Characters and strings') +
      tiles(80, 105, '!', { w: 44, h: 46 }) + cap(80, 180, "Char · 'single quotes'") +
      tiles(320, 105, 'Hello', { w: 44, h: 46 }) + cap(320, 180, 'String · "double quotes"') +
      frag(1, codeL(60, 215, 420, ['#eval "Hello, " ++ "world"'], { s: 18 }) + info(500, 210, 230, ['"Hello, world"'])) +
      frag(2, codeL(60, 315, 420, ['#eval String.push "Hello" \'!\'', '#eval "Hello".push \'!\''], { s: 18 }) + info(500, 315, 230, ['"Hello!"']) +
        tiles(60, 430, 'Hello', { w: 40 }) + arr(320, 450, 286, 450, 'g', { sw: 2.5 }) + tiles(326, 430, '!', { w: 40, c: 'g' }) + cap(380, 456, 'push')) });

  add({ s: 1, d: 36, ti: 'Stored as bytes', b: '15.2',
    tech: 'Opening: tiles "Lean α", large. Step 1: a grey byte row under them in hex: 4C 65 61 6E 20, and two narrower bytes CE B1 under α; caption "UTF-8: most letters 1 byte, α 2". Step 2: dropping the L makes a second row "ean α" in grey, caption in rose "a new string: every remaining byte copied". Step 3: instead, green slice brackets over "ean α" on the original row; a green box "a slice: the same bytes, a new start".',
    mo: ['Lean α: six characters.', 'Stored as UTF-8 bytes: α takes two.', 'Removing one character would mean copying the rest.', 'A slice instead: a window onto the same bytes.'],
    vo: "Under the hood, a string is stored as bytes, in the encoding called UTF-8. {s1} Most letters take one byte each. A Greek alpha takes two. So the bytes don't line up neatly with the characters. {s2} And because Lean never changes a value in place, removing even one character from the front would mean copying all the rest into a new string. {s3} So many string operations do something cheaper. They return a slice: a window onto the original string, with a start and an end. The bytes never move.",
    why: 'Motivates slices from the representation, without the unverified cached-count claim.',
    svg: () => {
      const X = 250, W = 70, by = ['4C', '65', '61', '6E', '20'];
      return hd('Stored as bytes') + tiles(X, 110, 'Lean α', { w: W, h: 50 }) +
        frag(1, by.map((b, i) => R_(X + i * W, 190, W - 3, 34, 'p', 0.08, { rx: 5, sw: 1.4 }) + t(X + i * W + 33, 213, b, { a: 'middle', s: 15, m: 1, c: 'p' })).join('') +
          [0, 1].map(k => R_(X + 5 * W + k * 34, 190, 31, 34, 'c', 0.12, { rx: 5, sw: 1.4 }) + t(X + 5 * W + k * 34 + 15, 213, ['CE', 'B1'][k], { a: 'middle', s: 13, m: 1, c: 'c' })).join('') +
          cap(X, 250, 'UTF-8 bytes: most letters take 1, α takes 2')) +
        frag(2, t(X - 20, 320, 'drop the L:', { a: 'end', s: 15, c: 'r', w: 600 }) + tiles(X, 290, 'ean α', { w: W, h: 50, c: 'p' }) +
          cap(X, 370, 'a new string: every remaining byte copied', { c: 'r' })) +
        frag(3, win(X, 110, W, 50, 1, 6) + box(X, 410, 420, 52, 'g', { l: 'a slice: the same bytes, a new start', ls: 18, fo: 0.08 }));
    } });

  add({ s: 1, d: 39, ti: 'A window, not a copy', b: '15.3',
    tech: 'Top: the code (("small tortoiseshell".drop 6).dropEnd 5).copy. A row of 19 gold tiles "small tortoiseshell". Step 1: green brackets open over characters 7–19; ".drop 6 ⇒ tortoiseshell" with the teal tag ": String.Slice". Step 2: the first brackets fade; new brackets over "tortoise"; ".dropEnd 5 ⇒ tortoise". Step 3: an arrow down: the windowed tiles lifted out as a new row "tortoise", ".copy ⇒ "tortoise""; note bottom-left "one copy, at the end".',
    mo: ['small tortoiseshell, as tiles.', 'drop 6: the left edge slides right.', 'dropEnd 5: the right edge slides left.', 'copy: lift the window out as a real string.'],
    vo: "Here's a slice at work, on the words small tortoiseshell. {s1} Drop six characters from the front. Lean doesn't build a new string. It slides the left edge of a window six places to the right, and the result is a String-dot-Slice. {s2} Now drop five from the end. The right edge slides in. The window shows tortoise, and still, not one character has been copied. {s3} Only at the very end does copy lift what's in the window out, as a real string of its own. One copy, at the end, instead of one at every step.",
    why: 'The hero image of the section: the tiles never move, only the window does.',
    svg: () => {
      const X = 177, W = 34, H = 46;
      return hd('A window, not a copy') + codeL(40, 72, 570, ['#eval (("small tortoiseshell".drop 6).dropEnd 5).copy'], { s: 17 }) +
        tiles(X, 190, 'small tortoiseshell', { w: W, h: H }) +
        frag(1, fragOut(2, win(X, 190, W, H, 6, 19)) + lc(X, 285, '.drop 6', { s: 18 }) + t(300, 285, '⇒ tortoiseshell', { s: 18, m: 1, c: 'a' }) + ttag(520, 285, ': String.Slice')) +
        frag(2, win(X, 190, W, H, 6, 14) + lc(X, 322, '.dropEnd 5', { s: 18 }) + t(300, 322, '⇒ tortoise', { s: 18, m: 1, c: 'a' })) +
        frag(3, arr(381 + 4 * W, 340, 381 + 4 * W, 374, 'g', { sw: 2.5 }) + tiles(381, 382, 'tortoise', { w: W, h: H }) +
          lc(381 + 8 * W + 20, 412, '.copy', { s: 18 }) + t(381 + 8 * W + 90, 412, '⇒ "tortoise"', { s: 18, m: 1, c: 'a' }) + cap(40, 520, 'one copy, at the end', { c: 'g', w: 700 }));
    } });

  add({ s: 1, d: 54, ti: 'Three ways to say what to drop', b: '15.4',
    tech: "Four rows, each a line of code over a small tile row with green slice brackets and the gold result. Step 1: \"red admiral\".dropEndWhile 'l' ⇒ red admira, note \"a slice: shown without quotes\". Step 2: \"the the butterfly\".dropWhile \"the \" ⇒ butterfly. Step 3: (\"a gray grayling\".drop 2).dropWhile \"gray \" ⇒ grayling, note \"only whole matches go\". Step 4: (\"red admiral\".dropEndWhile Char.isAlpha).copy ⇒ \"red \".",
    mo: ['Drop while a pattern matches.', 'A character.', 'A string.', 'Only whole matches.', 'A test: a function giving true or false.'],
    vo: "Functions like dropWhile and dropEndWhile keep removing characters for as long as a pattern matches. The pattern can be one of three things. {s1} A character. Drop the letter l from the end of red admiral, and you get red admira. Notice there are no quotation marks: Lean shows slices without them. {s2} A string. Drop the word the, and a space, from the front of the the butterfly, and both copies go, leaving butterfly. {s3} Only complete matches are removed. In gray grayling, the first gray and its space go. The second gray is followed by an l, not a space, so it stays. {s4} Or a test: a function that answers true or false. Char-dot-isAlpha is true for letters, so dropping from the end stops at the space, and red, with its space, is left.",
    why: 'The three kinds of pattern, each with its result visible in the window.',
    svg: () => {
      const R = [
        ['#eval "red admiral".dropEndWhile \'l\'', 'red admiral', [0, 10], 'red admira', 'a slice: shown without quotes'],
        ['#eval "the the butterfly".dropWhile "the "', 'the the butterfly', [8, 17], 'butterfly', ''],
        ['#eval ("a gray grayling".drop 2).dropWhile "gray "', 'gray grayling', [5, 13], 'grayling', 'only whole matches go'],
        ['#eval ("red admiral".dropEndWhile Char.isAlpha).copy', 'red admiral', [0, 4], '"red "', 'letters dropped, the space stays'],
      ];
      return hd('Three ways to say what to drop') + cap(420, 50, 'a pattern: a character, a string, or a test') +
        R.map(([c, s, w, r, n], i) => {
          const y = 98 + i * 108, x2 = 40 + s.length * 24 + 30;
          return frag(i + 1, lc(40, y, c, { s: 16 }) + tiles(40, y + 16, s, { w: 24, h: 32 }) + win(40, y + 16, 24, 32, w[0], w[1]) +
            t(x2, y + 40, '⇒ ' + r, { s: 18, m: 1, c: 'a', w: 600 }) + (n ? cap(x2 + (r.length + 3) * 10.8 + 20, y + 40, n) : ''));
        }).join('');
    } });

  add({ s: 1, d: 40, ti: 'Two messages about patterns', b: '15.5',
    tech: 'Left (step 1): "#eval "red admiral".dropEndWhile" with no pattern; a rose card "don\'t know how to synthesize implicit argument `ρ`", read as "you didn\'t say what to drop". Right (step 2): "#eval "12345abcde".dropEndWhile [12]"; a rose card "failed to synthesize instance of type class String.Slice.Pattern.BackwardPattern [12]", read as "a list of numbers is not a pattern". Step 3: a green box "give it a character, a string, or a test".',
    mo: ['Two messages worth reading.', 'No pattern: Lean can\'t tell which kind you meant.', 'Not a pattern: Lean can\'t search text for it.', 'The fix: a character, a string, or a test.'],
    vo: "Two error messages are worth learning to read here. {s1} Leave the pattern out, and Lean says it doesn't know how to synthesize an implicit argument called rho. In plain words: you didn't say what to drop, so Lean can't tell which kind of pattern you meant. {s2} Pass something that isn't a pattern, like a list holding the number twelve, and Lean says it failed to synthesize a backward pattern for it. It has no way to search text for a list of numbers. {s3} The fix is the same both times: give it a character, a string, or a test.",
    why: 'Reading two messages that look frightening but say something simple.',
    svg: () => hd('Two messages about patterns') +
      frag(1, codeL(30, 88, 460, ['#eval "red admiral".dropEndWhile'], { s: 16 }) +
        nope(30, 160, 460, ["don't know how to synthesize implicit", '  argument `ρ`', '  @String.dropEndWhile ?m.2 "red admiral"'], "you didn't say what to drop", { s: 14 })) +
      frag(2, codeL(510, 88, 460, ['#eval "12345abcde".dropEndWhile [12]'], { s: 16 }) +
        nope(510, 160, 460, ['failed to synthesize instance of type', '  class', '  String.Slice.Pattern.BackwardPattern', '    [12]'], 'a list of numbers is not a pattern', { s: 14 })) +
      frag(3, box(230, 400, 540, 60, 'g', { l: 'give it a character, a string, or a test', ls: 21, fo: 0.08 })) });

  /* ============ S2 · Less to write ============ */
  add({ s: 2, d: 30, ti: 'Leave the type argument out', b: '16.1',
    tech: 'Opening: the four-line length with {α : Type}. Step 1: a rose strike through {α : Type}; an arrow down to the same definition without it. Step 2, right: a teal card "α appears, never declared" / "{α : Type}" added for you.',
    mo: ['length, with an implicit type argument.', 'Leave the declaration out.', 'Lean adds {α : Type} automatically.'],
    vo: "Start with the parts of a definition you can leave out. Here's length, with its type argument, alpha, in curly braces, so it's implicit. {s1} You don't even have to declare alpha. Just use it. {s2} When Lean meets a name it doesn't know in a type, like this alpha, it adds it as an implicit argument for you, automatically. For definitions with lots of type arguments, that saves a great deal of writing.",
    why: 'Automatic implicit parameters: the first and simplest shortening of length.',
    svg: () => {
      const y0 = cy(90, 0, 19) - 6, x0 = 40 + 16 + 11 * 19 * MW;
      return hd('Leave the type argument out') + codeL(40, 90, 560, LEN1, { s: 19 }) +
        frag(1, line(x0 - 3, y0, x0 + 10 * 19 * MW + 3, y0, 'r', { sw: 3.5 }) + arr(300, 238, 300, 262, 'd', { sw: 2.5 }) + codeL(40, 270, 560, LEN2, { s: 19 })) +
        frag(2, box(640, 285, 320, 120, 'c', { fo: 0.08 }) + t(658, 318, 'α appears, never declared:', { s: 16, c: 'c', w: 700 }) +
          lc(658, 356, '{α : Type}', { s: 20 }) + t(658, 388, 'is added for you', { s: 16, c: 'i' }));
    } });

  add({ s: 2, d: 32, ti: 'Match arms, straight after the type', b: '16.2',
    tech: 'Opening: length without the declared α. Step 1: gold glows on "(xs : List α)" and "match xs with": the argument is named only to be matched. Step 2: an arrow down to the three-line version "def length : List α → Nat" with the arms; notes right: 1 its type moves right of the colon, 2 the arms replace :=. Step 3: a green stamp "same function".',
    mo: ['xs is named only to be matched.', 'Skip the name: the type moves right of the colon.', 'The arms take the place of :=.', 'Three versions, one function.'],
    vo: "Notice that xs, the list, is used only once: it's handed straight to match. {s1} When that happens, you can skip naming it. {s2} Move its type to the right of the colon, so length's type reads List alpha arrow Nat. Then write the match arms directly, in place of the colon-equals. {s3} Three versions, one function. The last one says only what matters: what to do with an empty list, and what to do with an entry followed by the rest.",
    why: 'Pattern-matching definitions finish the shrinking of length begun in the cold open.',
    svg: () => hd('Match arms, straight after the type') + codeL(40, 90, 470, LEN2, { s: 19 }) +
      frag(1, hlc(40, 90, 0, 11, 13, 19) + hlc(40, 90, 1, 2, 13, 19)) +
      frag(2, arr(250, 238, 250, 280, 'd', { sw: 2.5 }) + codeL(40, 290, 470, LEN3, { s: 19 }) +
        t(560, 316, '1', { s: 22, c: 'c', w: 800 }) + t(590, 316, "the argument's type moves", { s: 17 }) + t(590, 340, 'right of the colon', { s: 17 }) +
        t(560, 384, '2', { s: 22, c: 'c', w: 800 }) + lc(590, 384, '|', { s: 17 }) + t(606, 384, ' arms take the place of :=', { s: 17 })) +
      frag(3, stamp(760, 480, 'same function', 'g', { s: 24 })) });

  add({ s: 2, d: 44, ti: 'More than one argument', b: '16.3',
    tech: 'Opening: drop : Nat → List α → List α with three comma-separated arms; grey notes beside each arm. Step 1: "#eval drop 2 [1, 2, 3, 4]", infoview [3, 4]. Step 2: fromOption (default : α) : Option α → α with arms none / some x; blue "= Option.getD". Step 3: (some "salmonberry").getD "" and none.getD "", infoview "salmonberry" and "".',
    mo: ['Several arguments: patterns separated by commas.', 'drop 2 [1, 2, 3, 4] gives [3, 4].', 'Mix named arguments and patterns.', 'Option.getD: the value, or the default.'],
    vo: "The same style works with several arguments: separate the patterns with commas. drop takes a number and a list, and removes that many entries from the front. Zero and any list: give back the list. Anything and an empty list: empty. A successor and a non-empty list: drop one fewer from the rest. {s1} Drop two from one, two, three, four, and you get three, four. {s2} You can also mix the two styles: name some arguments before the colon, and match on the rest. fromOption takes a default, then an Option. {s3} It's in the standard library as Option-dot-get-D. Some salmonberry gives salmonberry. None gives the default, the empty string.",
    why: 'Multi-argument pattern definitions, and the mixed style, with a library function the viewer will meet.',
    svg: () => hd('More than one argument') +
      codeL(40, 80, 420, ['def drop : Nat → List α → List α', '  | Nat.zero, xs => xs', '  | _, [] => []', '  | Nat.succ n, x :: xs => drop n xs'], { s: 17 }) +
      ['zero, any list: the list', 'anything, empty: empty', 'one more: drop one fewer'].map((n, i) => cap(480, cy(80, i + 1, 17) - 2, n)).join('') +
      frag(1, codeL(40, 222, 420, ['#eval drop 2 [1, 2, 3, 4]'], { s: 17 }) + info(480, 217, 140, ['[3, 4]'])) +
      frag(2, codeL(40, 308, 500, ['def fromOption (default : α) : Option α → α', '  | none => default', '  | some x => x'], { s: 17 }) + lc(560, 360, '= Option.getD', { s: 17 })) +
      frag(3, codeL(40, 425, 400, ['#eval (some "salmonberry").getD ""', '#eval none.getD ""'], { s: 17 }) + info(470, 420, 220, ['"salmonberry"', '""'])) });

  add({ s: 2, d: 42, ti: 'What Lean can work out', b: '16.4',
    tech: 'Three rows. Step 1: green "literals: usually fine": #check 14 ⇒ 14 : Nat. Step 2: green "return types: often fine": def id (x : α) := x ✓. Step 3: rose "parameters: usually needed": def id x := x, rose card "Failed to infer type of binder `x`". Step 4, right of row 1: #check (14 : Int) ⇒ 14 : Int, grey note "the type you get may not be the one you meant".',
    mo: ['Types Lean can often find for itself.', 'Literals: usually fine.', 'Return types: often fine.', 'Parameters: usually needed.', 'A type, but maybe not the one you meant.'],
    vo: "Lean can often work types out for itself, so you can leave them off, on def and on let alike. As a rule of thumb: {s1} literal values usually work. Fourteen, on its own, is a Nat. {s2} Return types often work. Give id's argument a type, and Lean works out that it returns the same type. {s3} But parameters usually need their types. Leave x's type off, and Lean fails to infer it. {s4} And even when Lean does find a type, it may not be the one you meant. Fourteen could just as well have been an Int. Lean picked Nat, because nothing said otherwise.",
    why: 'Type inference as a rule of thumb, with its one-line failure and its quiet trap.',
    svg: () => hd('What Lean can work out') +
      frag(1, t(40, 100, 'literals: usually fine', { s: 17, c: 'g', w: 700 }) + codeL(40, 112, 330, ['#check 14'], { s: 18 }) + info(390, 108, 180, ['14 : Nat'])) +
      frag(2, t(40, 215, 'return types: often fine', { s: 17, c: 'g', w: 700 }) + codeL(40, 227, 330, ['def id (x : α) := x'], { s: 18 }) + check(400, 262, 'g', 30) + cap(425, 262, 'Lean finds the return type α')) +
      frag(3, t(40, 330, 'parameters: usually needed', { s: 17, c: 'r', w: 700 }) + codeL(40, 342, 330, ['def id x := x'], { s: 18 }) +
        nope(390, 338, 380, ['Failed to infer type of binder `x`'], null, { s: 15 })) +
      frag(4, codeL(620, 112, 210, ['#check (14 : Int)'], { s: 16 }) + info(840, 108, 130, ['14 : Int'], { s: 16 }) + cap(620, 190, 'the type you get may not be the one you meant')) });

  add({ s: 2, d: 49, ti: 'Err on the side of annotations', b: '16.5',
    tech: 'Four numbered reasons appear one by one: they say what you meant; errors show up in the right place; the type is a spec Lean checks as you write; inference is best effort. Step 5: "def unzip pairs := …" with a rose card "Invalid match expression: This pattern contains metavariables: []", read as "unknown parts Lean couldn\'t fill in"; right, a green rule card: a message saying "failed to infer", or ?m.3 ⇒ add a type.',
    mo: ['How much to leave out?', 'Types say what you meant.', 'Errors show up in the right place.', 'The type is a spec, checked as you write.', 'Inference is best effort.', 'failed to infer, or a metavariable: add a type.'],
    vo: "So how much should you leave out? Generally, err on the side of too many type annotations, not too few. {s1} They tell a reader what you meant, without making them ask Lean. {s2} They make errors show up where the mistake really is. {s3} They help you write the program: the type is a specification, and Lean checks you against it as you go. {s4} And inference is only best effort. Lean's types are so expressive that there's often no single best type to find. {s5} Leave every type off unzip, for example, and Lean complains that a pattern contains metavariables: unknown parts it couldn't fill in. When a message says failed to infer, or mentions a metavariable, that's your cue to add a type.",
    why: 'The advice, and the rule of thumb for reading the failures it prevents.',
    svg: () => hd('Err on the side of annotations') +
      ['they say what you meant', 'errors show up in the right place', 'the type is a spec Lean checks as you write', 'inference is best effort: there may be no single best type'].map((p, i) =>
        frag(i + 1, C_(58, 104 + i * 52, 16, 'c', 0.2) + t(58, 110 + i * 52, String(i + 1), { a: 'middle', s: 17, c: 'c', w: 800 }) + t(88, 110 + i * 52, p, { s: 19 }))).join('') +
      frag(5, lc(40, 330, 'def unzip pairs := …', { s: 16 }) +
        nope(40, 345, 430, ['Invalid match expression: This', '  pattern contains metavariables:', '  []'], "unknown parts Lean couldn't fill in", { s: 14 }) +
        box(510, 360, 450, 110, 'g', { fo: 0.08 }) + t(530, 395, 'a message says "failed to infer",', { s: 18 }) + t(530, 422, 'or shows a metavariable like ?m.3', { s: 18 }) +
        t(530, 455, '⇒ add a type annotation', { s: 18, c: 'g', w: 700 })) });

  /* ============ S3 · Naming and matching ============ */
  {
    const NAIVE = ['def unzip : List (α × β) → List α × List β', '  | [] => ([], [])', '  | (x, y) :: xys =>', '    (x :: (unzip xys).fst, y :: (unzip xys).snd)'];
    const i1 = NAIVE[3].indexOf('unzip xys'), i2 = NAIVE[3].indexOf('unzip xys', i1 + 1);
    add({ s: 3, d: 39, ti: 'Two calls where one will do', b: '17.1',
      tech: 'Top left: the naive unzip. Step 1: both "unzip xys" in the last line glow rose. Step 2: below, the call tree for three pairs: 1, 2, 4, 8 blue nodes; rose counts at the right; caption "3 pairs: 1 + 2 + 4 + 8 = 15 calls". Step 3: top right, a card: 4 pairs: 31 calls; 10 pairs: 2047 calls; needed: 11.',
      mo: ['unzip: a list of pairs into a pair of lists.', 'The rest is unzipped twice.', 'Three pairs: fifteen calls.', 'Every extra pair doubles it.'],
      vo: "Now, naming things. Here's unzip: it turns a list of pairs into a pair of lists. For a pair x, y at the front, put x on the front of the first list, and y on the front of the second. {s1} But look closely: it unzips the rest of the list twice, once for each half. {s2} And each of those calls does the same again, all the way down. With three pairs, that's fifteen calls. {s3} Every extra pair doubles the count. Ten pairs would mean over two thousand calls, for a job that needs eleven.",
      why: 'The cost of not naming a value, drawn as a call tree that explodes.',
      svg: () => {
        let tree = '';
        const Y = k => 262 + k * 62, X = (k, j) => 100 + (j + 0.5) * 800 / 2 ** k;
        for (let k = 0; k < 4; k++) for (let j = 0; j < 2 ** k; j++) {
          if (k < 3) tree += line(X(k, j), Y(k), X(k + 1, 2 * j), Y(k + 1), 'b', { sw: 1.5, op: 0.6 }) + line(X(k, j), Y(k), X(k + 1, 2 * j + 1), Y(k + 1), 'b', { sw: 1.5, op: 0.6 });
        }
        for (let k = 0; k < 4; k++) for (let j = 0; j < 2 ** k; j++) tree += C_(X(k, j), Y(k), 12, 'b', 0.35);
        tree += ['3 pairs', '2', '1', '0'].map((l, k) => cap(40, Y(k) + 5, l)).join('') + ['1', '2', '4', '8'].map((l, k) => t(950, Y(k) + 6, l, { a: 'end', s: 17, c: 'r', w: 700 })).join('');
        return codeL(30, 70, 510, NAIVE, { s: 16, title: 'unzip' }) +
          frag(1, hlc(30, 70, 3, i1, 9, 16, 'r', 1) + hlc(30, 70, 3, i2, 9, 16, 'r', 1)) +
          frag(2, tree + t(40, 530, '3 pairs: 1 + 2 + 4 + 8 = 15 calls', { s: 17, c: 'r', w: 700 })) +
          frag(3, box(600, 70, 360, 130, 'r', { fo: 0.06 }) + t(620, 104, '4 pairs: 31 calls', { s: 18, m: 1 }) + t(620, 136, '10 pairs: 2047 calls', { s: 18, m: 1 }) +
            t(620, 176, 'needed: 11', { s: 18, m: 1, c: 'g', w: 700 }));
      } });

    const LETV = ['def unzip : List (α × β) → List α × List β', '  | [] => ([], [])', '  | (x, y) :: xys =>', '    let unzipped : List α × List β := unzip xys', '    (x :: unzipped.fst, y :: unzipped.snd)'];
    const j1 = LETV[4].indexOf('unzipped'), j2 = LETV[4].indexOf('unzipped', j1 + 1);
    add({ s: 3, d: 35, ti: 'Name it once, with let', b: '17.2',
      tech: 'Top: unzip with "let unzipped : List α × List β := unzip xys". Step 1: green glows on "let unzipped" and both uses in the last line; "computed once, used twice". Step 2: a straight chain of four blue calls (3 pairs, 2, 1, 0), "4 calls, not 15". Step 3: two layout cards: the body on the next line, no further right than let; or one line with a semicolon.',
      mo: ['let names the result of the recursive call.', 'Computed once, used twice.', 'Three pairs: four calls.', 'Layout: next line, or a semicolon.'],
      vo: "The fix is to name the result. let gives a name to a value inside a definition. Here, unzipped is the result of unzipping the rest of the list, {s1} computed once, and then used twice. {s2} Now three pairs take four calls, not fifteen. Naming a value is also saving it. {s3} One layout rule: the expression that uses the name goes on the next line, starting no further right than the word let. Or, to keep it all on one line, separate the two with a semicolon.",
      why: 'let as the cure: naming is saving.',
      svg: () => codeL(30, 70, 520, LETV, { s: 16, title: 'unzip, with let' }) +
        frag(1, hlc(30, 70, 3, 4, 12, 16, 'g', 1) + hlc(30, 70, 4, j1, 8, 16, 'g', 1) + hlc(30, 70, 4, j2, 8, 16, 'g', 1) +
          t(580, 175, 'computed once,', { s: 19, c: 'g', w: 700 }) + t(580, 202, 'used twice', { s: 19, c: 'g', w: 700 })) +
        frag(2, [0, 1, 2, 3].map(k => C_(140 + k * 120, 290, 14, 'b', 0.35) + cap(140 + k * 120, 322, ['3 pairs', '2', '1', '0'][k], { a: 'middle' }) +
          (k < 3 ? arr(156 + k * 120, 290, 124 + (k + 1) * 120, 290, 'b', { sw: 2 }) : '')).join('') + t(560, 297, '4 calls, not 15', { s: 22, c: 'g', w: 800 })) +
        frag(3, codeL(30, 370, 450, ['let unzipped := unzip xys', '(x :: unzipped.fst, y :: unzipped.snd)'], { s: 15 }) +
          cap(30, 470, 'the body: next line, no further right than let') +
          codeL(510, 370, 460, ['let u := unzip xys; (x :: u.fst, y :: u.snd)'], { s: 15 }) + cap(510, 446, 'or one line, with a semicolon')) });
  }

  add({ s: 3, d: 36, ti: 'let with a pattern', b: '17.3',
    tech: 'Opening: the two let lines with unzipped.fst and unzipped.snd. Step 1: an arrow down to "let (xs, ys) : List α × List β := unzip xys" / "(x :: xs, y :: ys)"; right, a lilac pair box Prod.mk with slots xs, ys. Step 2: #eval unzip [(1, "a"), (2, "b"), (3, "c")], infoview ([1, 2, 3], ["a", "b", "c"]). Step 3: right: ✓ a pair: one constructor, one pattern; ✗ a list: [] or ::, so one pattern can\'t cover it.',
    mo: ['One name, two accessor calls.', 'Match the pair straight away.', 'Numbers in one list, letters in the other.', 'Only when one pattern covers every value.'],
    vo: "let can also take a value apart. The result here is a pair, {s1} so instead of one name and two accessor calls, you can match it straight away against a pair pattern, xs and ys. {s2} Unzip one-a, two-b, three-c, and you get the numbers in one list and the letters in the other. {s3} This only works when one pattern covers every possible value. A pair has just one constructor, so a single pattern is enough. A list could be empty or not, so a single pattern won't do.",
    why: 'Pattern let, and the condition that makes it safe.',
    svg: () => hd('let with a pattern') +
      codeL(40, 80, 540, ['let unzipped : List α × List β := unzip xys', '(x :: unzipped.fst, y :: unzipped.snd)'], { s: 18 }) +
      frag(1, arr(290, 168, 290, 198, 'd', { sw: 2.5 }) + codeL(40, 205, 540, ['let (xs, ys) : List α × List β := unzip xys', '(x :: xs, y :: ys)'], { s: 18 }) +
        cbox(640, 230, 'Prod.mk', [{ n: 'fst', v: 'xs' }, { n: 'snd', v: 'ys' }])) +
      frag(2, codeL(40, 320, 490, ['#eval unzip [(1, "a"), (2, "b"), (3, "c")]'], { s: 17 }) + info(40, 385, 360, ['([1, 2, 3], ["a", "b", "c"])'], { s: 17 })) +
      frag(3, check(590, 365, 'g', 28) + t(615, 365, 'a pair: one constructor,', { s: 18 }) + t(615, 390, 'one pattern covers it', { s: 18 }) +
        cross(590, 445, 'r', 28) + t(615, 445, 'a list: [] or ::,', { s: 18 }) + t(615, 470, "one pattern can't cover it", { s: 18 })) });

  add({ s: 3, d: 35, ti: 'let rec: a helper that calls itself', b: '17.4',
    tech: 'Left: reverse with "let rec helper". Right, step 1: a ladder helper [1, 2, 3] [] ⇒ helper [2, 3] [1] ⇒ helper [3] [2, 1]. Step 2: ⇒ helper [] [3, 2, 1] ⇒ [3, 2, 1], and the result as a cons chain 3 → 2 → 1 → nil. Step 3: "let rec" glows lilac in the code; a lilac note "a local definition that calls itself needs let rec".',
    mo: ['reverse, with a helper.', 'Entries move one at a time onto soFar.', 'The input runs out: soFar is reversed.', 'Calling itself needs let rec.'],
    vo: "One difference from def: a local definition that calls itself has to say so, with let rec. Here's reverse. It uses a helper that walks down the list, moving one entry at a time onto a second list, called soFar. {s1} Start with one, two, three, and nothing so far. One moves over. Then two lands on top of it. {s2} Then three. When the input runs out, soFar holds the list reversed: three, two, one. {s3} Without the word rec, helper wouldn't be allowed to refer to itself.",
    why: 'let rec, shown working before it is named as the rule.',
    svg: () => codeL(30, 70, 520, ['def reverse (xs : List α) : List α :=', '  let rec helper : List α → List α → List α', '    | [], soFar => soFar', '    | y :: ys, soFar => helper ys (y :: soFar)', '  helper xs []'], { s: 17, title: 'reverse' }) +
      ladder(610, 120, ['helper [1, 2, 3] []', 'helper [2, 3] [1]', 'helper [3] [2, 1]', 'helper [] [3, 2, 1]', '[3, 2, 1]'], { s: 19, steps: [1, 1, 1, 2, 2], gap: 38 }) +
      frag(2, cons(610, 330, [3, 2, 1], { w: 70, gap: 24 })) +
      frag(3, hlc(30, 70, 1, 2, 7, 17, 'v', 1) + box(30, 420, 560, 64, 'v', { fo: 0.08 }) + t(50, 460, 'a local definition that calls itself needs {v|let rec}', { s: 18 })) });

  add({ s: 3, d: 46, ti: 'Match two things at once', b: '17.5',
    tech: 'Top: drop written with "match n, xs with" and comma-separated patterns; note "several values, separated by commas". Step 1, left: sameLength matching the pair (xs, ys); rose card "fail to show termination for sameLength … Could not find a decreasing measure.", read as "inside a pair, the link to xs is hidden". Step 2, right: sameLength with "match xs, ys with" ✓ "accepted: Lean sees each list shrink".',
    mo: ['match on several values, with commas.', 'Matching a pair: rejected.', 'Matching xs, ys: accepted.'],
    vo: "match can inspect several values at once, too: list them with commas, and write the patterns the same way. Here's drop again, written that way. {s1} It looks like matching on a pair, but there's a real difference. Here's a function that checks whether two lists have the same length, written by matching on the pair of xs and ys. Lean rejects it: it can't show that the function finishes. Wrapped in a pair, the link between xs and the shorter list, xs-prime, is hidden from it. {s2} Match on xs comma ys instead, and Lean keeps track of each value and its own pattern. It can see both lists shrinking, and it accepts the definition.",
    why: 'Simultaneous matching, and the termination reason it beats a pair.',
    svg: () => codeL(30, 66, 460, ['def drop (n : Nat) (xs : List α) : List α :=', '  match n, xs with', '  | Nat.zero, ys => ys', '  | _, [] => []', '  | Nat.succ n , y :: ys => drop n ys'], { s: 15 }) +
      t(520, 116, 'several values,', { s: 19, c: 'v', w: 700 }) + t(520, 142, 'separated by commas', { s: 19, c: 'v', w: 700 }) +
      frag(1, codeL(30, 225, 460, ['def sameLength (xs : List α) (ys : List β) : Bool :=', '  match (xs, ys) with', '  | ([], []) => true', "  | (x :: xs', y :: ys') => sameLength xs' ys'", '  | _ => false'], { s: 13 }) +
        nope(30, 357, 460, ['fail to show termination for sameLength', '  …', '  Could not find a decreasing measure.'], 'inside a pair, the link to xs is hidden', { s: 13 })) +
      frag(2, codeL(510, 225, 460, ['def sameLength (xs : List α) (ys : List β) : Bool :=', '  match xs, ys with', '  | [], [] => true', "  | x :: xs', y :: ys' => sameLength xs' ys'", '  | _, _ => false'], { s: 13 }) +
        check(535, 400, 'g', 30) + t(560, 400, 'accepted:', { s: 19, c: 'g', w: 700 }) + t(560, 428, 'Lean sees each list shrink', { s: 19 })) });

  add({ s: 3, d: 36, ti: 'Numbers in patterns', b: '17.6',
    tech: 'Left: even with Nat.zero / Nat.succ k. Step 1: below it, even with | 0 => true | n + 1 => not (even n). Step 2, right: "n + 1" as one lilac succ bead round a gold n; "n + 2" as two beads round n; caption "Lean turns them back into successors". Step 3: halve with | 0 | 1 | n + 2 => halve n + 1; note "halve n + 1 means (halve n) + 1".',
    mo: ['even, with zero and successor.', 'even, with 0 and n + 1.', 'n + 1: one successor around n.', 'halve, with 0, 1 and n + 2.'],
    vo: "Numbers can be matched with ordinary numerals and plus, just as lists can be matched with square brackets. Here's even, written with zero and successor. {s1} And here it is with zero, and n plus one. {s2} Behind the scenes, n plus one means one successor wrapped around n. n plus two means two of them. Lean turns this notation back into successors. {s3} So halve, which divides by two and drops the remainder, reads naturally: zero and one both give zero, and n plus two gives half of n, plus one.",
    why: 'Numeric patterns, tied back to the successor beads.',
    svg: () => codeL(40, 70, 360, ['def even (n : Nat) : Bool :=', '  match n with', '  | Nat.zero => true', '  | Nat.succ k => not (even k)'], { s: 16 }) +
      frag(1, codeL(40, 210, 360, ['def even : Nat → Bool', '  | 0 => true', '  | n + 1 => not (even n)'], { s: 16 })) +
      frag(2, lc(480, 130, 'n + 1', { s: 22 }) + beadN(590, 123, 1) + lc(480, 210, 'n + 2', { s: 22 }) + beadN(590, 203, 2) +
        cap(480, 260, 'Lean turns them back into successors')) +
      frag(3, codeL(40, 335, 360, HALVE, { s: 16 }) + t(480, 390, 'halve: divide by two, drop the remainder', { s: 17 }) +
        lc(480, 430, 'halve n + 1', { s: 18 }) + t(610, 430, 'means', { s: 16, c: 'd' }) + lc(670, 430, '(halve n) + 1', { s: 18 })) });

  add({ s: 3, d: 31, ti: 'Your turn: halve 5', b: '17.pause',
    tech: 'Left: halve. Step 1: "#eval halve 5" large, "Your turn." in gold, the countdown ring top right. Step 2: the ladder halve 5 ⇒ halve 3 + 1 ⇒ (halve 1 + 1) + 1 ⇒ (0 + 1) + 1 ⇒ 2, gold glow on each part about to be replaced, a green ✓ by the 2. ' + PAUSE,
    mo: ['halve, by cases.', 'Your turn: halve 5?', 'halve 5 ⇒ halve 3 + 1 ⇒ … ⇒ 2.'],
    vo: "Here's halve again. {s1} Your turn: what is halve of five? <gap 4> {s2} Five is three plus two, so halve five is halve three, plus one. Three is one plus two, so that's halve one plus one, plus one. Halve one is zero, so the answer is two. And remember, halve n plus one means halve of n, then plus one: a function call binds more tightly than plus.",
    why: 'Pause beat: the viewer evaluates numeric patterns by hand.',
    svg: () => codeL(40, 90, 300, HALVE, { s: 17, title: 'halve' }) +
      frag(1, lc(640, 170, '#eval halve 5', { s: 30, a: 'middle' }) + t(640, 215, 'Your turn.', { a: 'middle', s: 22, c: 'a', w: 700 }) + ring(930, 62, 4, { l: 'pause · 4 s' })) +
      ladder(450, 280, ['⟦halve 5⟧', '⟦halve 3⟧ + 1', '(⟦halve 1⟧ + 1) + 1', '⟦(0 + 1) + 1⟧', '2'], { s: 22, gap: 44, steps: [2, 2, 2, 2, 2] }) +
      frag(2, check(490, 457, 'g', 30)) });

  add({ s: 3, d: 32, ti: 'Keep the number on the right', b: '17.6b',
    tech: 'Left: halve with its last arm written "2 + n", glowing rose. Step 1: a rose card "Invalid pattern(s): `n` is an explicit pattern variable, but it only occurs in positions that are inaccessible to pattern matching: .(Nat.add 2 n)". Step 2: below: "n + 2" as two beads around n ✓ "Lean peels two successors"; "2 + n" as n then "+ 2" ✗ "nothing to peel"; banner "in a pattern, the literal goes on the right".',
    mo: ['2 + n, since addition commutes?', 'Rejected.', 'The literal on the right: successors Lean can peel.'],
    vo: "One catch. Addition is commutative, so you might write two plus n instead. {s1} Lean rejects it. The message says n only occurs in positions that are inaccessible to pattern matching. {s2} The plus in a pattern isn't really addition. It's a way of writing successors, and the number of them has to be the literal on the right. With n plus two, Lean peels off two successors and finds n. With two plus n, there's nothing it can peel.",
    why: 'The one rule of numeric patterns, with the reason.',
    svg: () => codeL(40, 90, 300, ['def halve : Nat → Nat', '  | 0 => 0', '  | 1 => 0', '  | 2 + n => halve n + 1'], { s: 17 }) + hlc(40, 90, 3, 4, 5, 17, 'r') +
      frag(1, nope(380, 90, 580, ['Invalid pattern(s): `n` is an explicit', '  pattern variable, but it only occurs in', '  positions that are inaccessible to', '  pattern matching: .(Nat.add 2 n)'], null, { s: 15 })) +
      frag(2, lc(60, 300, 'n + 2', { s: 22 }) + beadN(150, 293, 2) + check(320, 300, 'g', 28) + cap(60, 345, 'Lean peels two successors and finds n') +
        lc(540, 300, '2 + n', { s: 22 }) + t(640, 300, '2 +', { s: 20, m: 1, c: 'a' }) + box(690, 275, 40, 36, 'a', { l: 'n', ls: 18, lm: 1, fo: 0.14, rx: 6 }) + cross(770, 300, 'r', 28) +
        cap(540, 345, 'a sum Lean cannot take apart') + banner('in a pattern, the number goes on the right: n + 2', { y: 440 })) });

  add({ s: 3, d: 43, ti: 'if let: when one constructor matters', b: '17.7',
    tech: 'Left: inductive Inline with lineBreak, string, emph, strong. Step 1, right: Inline.string? with a two-arm match (Inline.string s => some s, _ => none). Step 2: below it, the same with "if let Inline.string s := inline then some s else none"; note "a pattern let, with an else". Step 3: bottom left: #eval (Inline.string "hi").string? and Inline.lineBreak.string?, infoview some "hi", none.',
    mo: ['A type for formatted text.', 'With match: the case you want, and _ for the rest.', 'With if let: the same, more directly.', 'A string gives some text; a line break gives none.'],
    vo: "Last in this group: if let. Here's a type for a few pieces of formatted text: a line break, a plain string, emphasis, or strong emphasis. {s1} Suppose you only care whether it's a plain string. With match, you write the case you want, and an underscore to catch all the rest. {s2} if let says the same thing more directly: if this value is an Inline-dot-string, call its contents s, and return some s. Otherwise, none. It's like a let with a pattern, but because there's an else, the pattern doesn't have to cover every case. {s3} A string gives some of its text. A line break gives none.",
    why: 'if let as the readable form when only one constructor matters.',
    svg: () => codeL(30, 70, 340, ['inductive Inline : Type where', '  | lineBreak', '  | string : String → Inline', '  | emph : Inline → Inline', '  | strong : Inline → Inline'], { s: 16 }) +
      frag(1, codeL(410, 70, 560, ['def Inline.string? (inline : Inline) : Option String :=', '  match inline with', '  | Inline.string s => some s', '  | _ => none'], { s: 15 })) +
      frag(2, codeL(410, 205, 560, ['def Inline.string? (inline : Inline) : Option String :=', '  if let Inline.string s := inline then', '    some s', '  else none'], { s: 15 }) +
        t(410, 345, 'a pattern let, with an else', { s: 17, c: 'v', w: 700 })) +
      frag(3, codeL(30, 385, 380, ['#eval (Inline.string "hi").string?', '#eval Inline.lineBreak.string?'], { s: 16 }) + info(430, 380, 160, ['some "hi"', 'none'], { s: 17 })) });

  /* ============ S4 · Functions without names, and namespaces ============ */
  add({ s: 4, d: 32, ti: 'Functions without names', b: '18.1',
    tech: 'Opening: the blue machine add1 (Nat → Nat). Step 1: an arrow to a second machine with no name, labelled "fun x => x + 1". Step 2: three #check lines (fun x => x + 1, fun (x : Int) => x + 1, fun {α : Type} (x : α) => x) and the infoview with their types. Step 3: a large blue λ and "a lambda expression: Lean accepts λ too, but fun is usual".',
    mo: ['A named function.', 'The same machine, without a name.', 'Types in parentheses; implicits in braces.', 'Lambda expressions.'],
    vo: "Functions don't need names. {s1} Write fun, a parameter, a double arrow, and the body, and you have a function as an expression: fun x, to x plus one. Lean says its type is Nat arrow Nat. {s2} Parameter types go in parentheses, just as with def, and implicit ones in curly braces. {s3} These are called lambda expressions, after the Greek letter lambda that mathematicians use for them. Lean accepts the lambda too, but fun is what you'll usually see.",
    why: 'Anonymous functions, introduced as the familiar machine minus its nameplate.',
    svg: () => hd('Functions without names') + fmach(120, 110, { l: 'add1', sub: 'Nat → Nat', w: 200 }) +
      frag(1, arr(356, 155, 520, 155, 'd', { sw: 2.5 }) + fmach(560, 110, { l: 'fun x => x + 1', ls: 18, sub: 'Nat → Nat', w: 250 }) + cap(560, 228, 'the same machine, no name')) +
      frag(2, codeL(40, 270, 400, ['#check fun x => x + 1', '#check fun (x : Int) => x + 1', '#check fun {α : Type} (x : α) => x'], { s: 17 }) +
        info(460, 266, 420, ['fun x => x + 1 : Nat → Nat', 'fun x => x + 1 : Int → Int', 'fun {α} x => x : {α : Type} → α → α'], { s: 16 })) +
      frag(3, t(40, 460, 'λ', { s: 48, c: 'b', w: 700 }) + t(90, 450, 'a lambda expression: Lean accepts λ too, but fun is usual', { s: 19 })) });

  add({ s: 4, d: 35, ti: 'Patterns in fun, and def as fun', b: '18.2',
    tech: 'Opening: "#check fun | 0 => none | n + 1 => some n". Step 1: the infoview echoes it as fun x => match x with | 0 => none | n.succ => some n : Nat → Option Nat; grey note "shorthand expands into simpler forms, and sometimes it shows". Step 2: def double : Nat → Nat := fun with two arms, #eval double 21, infoview 42.',
    mo: ['fun with match arms.', 'Lean echoes it back as a match.', 'def double := fun …; double 21 is 42.'],
    vo: "fun can take match arms directly, the same way def can. This one returns the predecessor of a number, if there is one. {s1} Ask Lean for its type, and it echoes the function back with a named argument and a match expression. Much of Lean's shorthand expands into simpler forms like this, and sometimes the expansion shows through. {s2} It also means any def can be written as a name for a fun. Here, double is defined as a fun with two arms. Double twenty-one is forty-two.",
    why: 'Shorthand is sugar over a small core, and Lean sometimes shows the core.',
    svg: () => hd('Patterns in fun') + codeL(40, 80, 300, ['#check fun', '  | 0 => none', '  | n + 1 => some n'], { s: 18 }) +
      frag(1, info(380, 76, 480, ['fun x =>', '  match x with', '  | 0 => none', '  | n.succ => some n : Nat → Option Nat'], { s: 17 }) +
        cap(380, 240, 'shorthand expands into simpler forms, and sometimes it shows')) +
      frag(2, codeL(40, 290, 380, ['def double : Nat → Nat := fun', '  | 0 => 0', '  | k + 1 => double k + 2', '#eval double 21'], { s: 18 }) + info(450, 370, 100, ['42'])) });

  add({ s: 4, d: 36, ti: 'The centred dot', b: '18.3',
    tech: 'Opening: "fun x => x + 1" large; a grey bracket under "fun x =>" (six characters to introduce it) and a gold bracket under "x + 1" (body: three). Step 1: an arrow down to "(· + 1)"; caption "the dot stands for the parameter; the parentheses mark the body". Step 2: #eval (fun x => x + x) 5 and #eval (· * 2) 5, both infoviews 10.',
    mo: ['Six characters to introduce a three-character body.', '(· + 1): the same function.', 'Both apply like any function: 10 and 10.'],
    vo: "For tiny functions, even fun is a lot of ceremony. In fun x, to x plus one, six characters introduce the function, and the body is just three. {s1} So Lean has a shorthand. A centred dot inside parentheses stands for the parameter, and the parentheses mark the body. Open paren, dot, plus one, close paren: the same function. {s2} Both kinds apply like any other function. fun x, to x plus x, applied to five, is ten. And dot times two, applied to five, is ten as well.",
    why: 'The dot shorthand, motivated by counting characters.',
    svg: () => {
      const s = 40, x0 = 500 - 14 * s * MW / 2;
      return hd('The centred dot') + lc(x0, 170, 'fun x => x + 1', { s }) +
        line(x0, 192, x0 + 8 * s * MW, 192, 'd', { sw: 2.5 }) + cap(x0 + 4 * s * MW, 216, 'six characters to introduce it', { a: 'middle' }) +
        line(x0 + 9 * s * MW, 192, x0 + 14 * s * MW, 192, 'a', { sw: 2.5 }) + cap(x0 + 11.5 * s * MW, 216, 'body: three', { a: 'middle', c: 'a' }) +
        frag(1, arr(500, 236, 500, 272, 'd', { sw: 2.5 }) + lc(500, 320, '(· + 1)', { s, a: 'middle' }) +
          cap(500, 358, 'the dot stands for the parameter; the parentheses mark the body', { a: 'middle', s: 16 })) +
        frag(2, codeL(150, 400, 300, ['#eval (fun x => x + x) 5'], { s: 17 }) + info(460, 395, 80, ['10']) +
          codeL(570, 400, 200, ['#eval (· * 2) 5'], { s: 17 }) + info(780, 395, 80, ['10']));
    } });

  add({ s: 4, d: 36, ti: 'Which parentheses, which dot?', b: '18.4',
    tech: 'Step 1: "(· + 5, 3)" with a blue glow over the whole parenthesised expression; infoview fun x => (x + 5, 3) : Nat → Nat × Nat; "a function returning a pair". Step 2: "((· + 5), 3)" with the glow only over "(· + 5)"; infoview (fun x => x + 5, 3) : (Nat → Nat) × Nat; "a pair holding a function". Step 3: the ladder (· , ·) 1 2 ⇒ (1, ·) 2 ⇒ (1, 2); "dots fill left to right".',
    mo: ['The dot binds to the nearest parentheses.', '(· + 5, 3): a function returning a pair.', '((· + 5), 3): a pair holding a function.', 'Several dots: parameters, left to right.'],
    vo: "The dot makes a function out of the nearest parentheses around it. {s1} So in open paren, dot plus five, comma three, close paren, the whole thing is the function: it takes a number, and returns a pair. {s2} Put one more pair of parentheses around dot plus five, and now it's a pair: a function, and the number three. {s3} With several dots, they become parameters from left to right. Two dots, applied to one and two: the first dot takes one, the second takes two, giving the pair one, two.",
    why: 'The binding rule for the dot, and multiple dots.',
    svg: () => hd('Which parentheses, which dot?') + cap(40, 82, 'the dot makes a function of the nearest parentheses around it') +
      frag(1, rung(60, 160, '⟦(· + 5, 3)⟧', { s: 26, arrow: false, hc: 'b' }) + info(380, 120, 440, ['fun x => (x + 5, 3) : Nat → Nat × Nat'], { s: 17 }) +
        cap(380, 204, 'a function returning a pair')) +
      frag(2, rung(60, 285, '(⟦(· + 5)⟧, 3)', { s: 26, arrow: false, hc: 'b' }) + info(380, 245, 440, ['(fun x => x + 5, 3) : (Nat → Nat) × Nat'], { s: 17 }) +
        cap(380, 329, 'a pair holding a function')) +
      frag(3, ladder(100, 400, ['(· , ·) 1 2', '(1, ·) 2', '(1, 2)'], { s: 22, gap: 44 }) + t(420, 444, 'dots fill left to right', { s: 18, c: 'b', w: 700 })) });

  add({ s: 4, d: 46, ti: 'Namespaces', b: '18.5',
    tech: 'Four blue namespace folders across the top: List (map, length, head?), Array (map, push), Nat (succ, zero; step 1 adds double in green), and, step 2, NewNamespace (triple, quadruple). Step 1: def Nat.double and #eval (4 : Nat).double, infoview 8. Step 2: namespace NewNamespace … end NewNamespace. Step 3, right: open NewNamespace in / #check quadruple, infoview NewNamespace.quadruple (x : Nat) : Nat; note "open without in: for the rest of the file".',
    mo: ['Every name lives in a namespace.', 'Define straight into a namespace; call it with a dot.', 'namespace … end groups definitions.', 'open … in: use names without the prefix.'],
    vo: "Every name in Lean lives in a namespace, written with a dot. List-dot-map and Array-dot-map are different names, so they never clash. {s1} You can define a name straight into a namespace. Nat-dot-double lives in Nat, and because Nat is also a type, you can call it with a dot from any Nat: four, dot double, is eight. {s2} Or put a run of definitions between namespace and end. Here, triple and quadruple both land in NewNamespace, and their full names carry its prefix. {s3} To use them without the prefix, open the namespace. Open, then in, does it for a single expression or command. Open on its own does it for the rest of the file.",
    why: 'Namespaces as folders, and the three ways of using them.',
    svg: () => folder(40, 80, 210, 110, 'List', ['map', 'length', 'head?']) + folder(280, 80, 210, 110, 'Array', ['map', 'push']) +
      folder(520, 80, 210, 110, 'Nat', ['succ', 'zero']) + frag(1, t(536, 156, 'double', { s: 16, m: 1, c: 'g', w: 700 })) +
      frag(2, folder(760, 80, 210, 110, 'NewNamespace', ['triple', 'quadruple'])) +
      frag(1, codeL(40, 222, 440, ['def Nat.double (x : Nat) : Nat := x + x', '#eval (4 : Nat).double'], { s: 16 }) + info(500, 218, 90, ['8'], { s: 17 })) +
      frag(2, codeL(40, 315, 460, ['namespace NewNamespace', 'def triple (x : Nat) : Nat := 3 * x', 'def quadruple (x : Nat) : Nat := 2 * x + 2 * x', 'end NewNamespace'], { s: 15 })) +
      frag(3, codeL(530, 315, 440, ['open NewNamespace in', '#check quadruple'], { s: 15 }) + info(530, 395, 440, ['NewNamespace.quadruple (x : Nat) : Nat'], { s: 15 }) +
        cap(530, 490, 'open without in: for the rest of the file')) });

  add({ s: 4, d: 34, ti: 'Angle brackets', b: '18.6',
    tech: 'Opening: "⟨1, 2⟩" large in ink, "<1, 2>" large in grey with a ✗: angle brackets, typed \\< and \\>, are not less-than and greater-than. Step 1: #eval ⟨1, 2⟩ and a rose card "Invalid `⟨...⟩` notation: The expected type of this term could not be determined", read as "which structure? Lean can\'t tell". Step 2: #eval (⟨1, 2⟩ : Point), infoview { x := 1.000000, y := 2.000000 }, and the lilac box Point.mk 1.0 2.0.',
    mo: ['Angle brackets, not less-than and greater-than.', 'Alone, Lean can\'t tell which structure.', 'Say it\'s a Point.'],
    vo: "Structures can be built without field names, too. Write the values in angle brackets, in order, and Lean passes them to the constructor. Careful: these aren't the less-than and greater-than signs. They're different characters, typed with a backslash before less-than and greater-than. {s1} Like the curly-brace notation, this needs Lean to know which structure you mean. On its own, angle brackets one, two fails: the expected type couldn't be determined. {s2} Say it's a Point, and you get the point with x one and y two.",
    why: 'Positional construction, its look-alike characters, and its one requirement.',
    svg: () => t(300, 180, '⟨1, 2⟩', { s: 64, m: 1, a: 'middle', c: 'i', w: 600 }) + cap(300, 222, 'angle brackets: type \\< and \\>', { a: 'middle', s: 16 }) +
      t(700, 180, '<1, 2>', { s: 64, m: 1, a: 'middle', c: 'd', w: 600 }) + cross(850, 128, 'r', 30) + cap(700, 222, 'less-than, greater-than: not the same', { a: 'middle', s: 16 }) +
      frag(1, codeL(40, 270, 300, ['#eval ⟨1, 2⟩'], { s: 18 }) +
        nope(360, 262, 600, ['Invalid `⟨...⟩` notation: The expected', '  type of this term could not be', '  determined'], "which structure? Lean can't tell", { s: 15 })) +
      frag(2, codeL(40, 440, 300, ['#eval (⟨1, 2⟩ : Point)'], { s: 18 }) + info(360, 434, 380, ['{ x := 1.000000, y := 2.000000 }'], { s: 17 }) +
        cbox(790, 460, 'Point.mk', [{ v: '1.0' }, { v: '2.0' }])) });

  add({ s: 4, d: 43, ti: 'String interpolation', b: '18.7',
    tech: 'Opening: #eval s!"three fives is {NewNamespace.triple 5}". Step 1: infoview "three fives is 15". Step 2: #check s!"three fives is {NewNamespace.triple}" with a rose card "failed to synthesize instance of type class ToString (Nat → Nat)", read as "no standard way to write a function as text". Step 3, right: a lookup table "how to turn a type into text": Nat ✓, String ✓, Float ✓, Nat → Nat ✗; banner "the same reason #eval can\'t show a function".',
    mo: ['s! fills holes in a string.', 'three fives is 15.', 'A function in the hole: rejected.', 'A lookup table, with no entry for functions.'],
    vo: "Last shorthand: string interpolation. Put s-bang in front of a string, and any expression in curly braces inside it is replaced by its value, much like f-strings in Python. {s1} Three fives is fifteen. {s2} But not every value can go in. Put the function triple itself in the hole, without its argument, and Lean fails to synthesize a ToString instance for Nat arrow Nat. {s3} Lean keeps a lookup table of how to turn each type into text. Numbers, strings and floats are in it. Functions aren't: there's no standard way to write a function down as text. It's the same reason hash-eval can't show you a function.",
    why: 'Interpolation, and the lookup-table idea behind display, stated without going further.',
    svg: () => hd('String interpolation') + codeL(40, 80, 570, ['#eval s!"three fives is {NewNamespace.triple 5}"'], { s: 18 }) +
      frag(1, info(630, 76, 250, ['"three fives is 15"'])) +
      frag(2, codeL(40, 180, 530, ['#check s!"three fives is {NewNamespace.triple}"'], { s: 17 }) +
        nope(40, 246, 530, ['failed to synthesize instance of type', '  class ToString (Nat → Nat)'], 'no standard way to write a function as text', { s: 15 })) +
      frag(3, box(610, 180, 360, 220, 'c', { fo: 0.06 }) + t(628, 210, 'how to turn a type into text', { s: 16, c: 'c', w: 700 }) +
        [['Nat', 1], ['String', 1], ['Float', 1], ['Nat → Nat', 0]].map(([ty, ok], i) => lc(640, 252 + i * 38, ty, { s: 18 }) + (ok ? check(920, 252 + i * 38, 'g', 24) : cross(920, 252 + i * 38, 'r', 24))).join('') +
        banner("the same reason #eval can't show you a function", { y: 440 })) });

  /* ============ S5 · Wrap-up ============ */
  add({ s: 5, d: 47, ti: 'Everything, in six pictures', b: '19.1',
    tech: 'Six cards, 3 × 2, one per step: 1 evaluation (gold): a three-rung ladder (1 + 2) * 5 ⇒ 3 * 5 ⇒ 15. 2 functions (blue): a machine maximum, fed 3, gives a machine "maximum 3". 3 types (teal): 14 with ": Nat", "Hi" with ": String". 4 data (lilac): the box some 2 beside the green stencil some x. 5 strings (green): tiles "tortoiseshell" with a window over "tortoise". 6 recursion (grey): a bead-string with its first bead peeling off.',
    mo: ['In short.', 'Evaluation.', 'Functions.', 'Types.', 'Data.', 'Strings.', 'Recursion.'],
    vo: "So, to sum up. {s1} In Lean, computing is evaluating: you replace pieces of an expression with their values, step by step, until only a value is left. Names never change; they're labels for values. {s2} Every function takes exactly one argument. Several arguments means a function that returns a function. {s3} Every expression has a type. Write most of them down: they say what you meant, and Lean checks them. {s4} New types are built from constructors, which only hold data, and pattern matching takes them apart again. {s5} Strings are stored as UTF-8, and slices let you cut them without copying. {s6} And every recursive function must finish, which Lean checks by making sure each call works on something smaller.",
    why: 'The whole series in six pictures, each one a motif the viewer has seen or can read at a glance.',
    svg: () => {
      const C = [['Evaluation', 'a'], ['Functions', 'b'], ['Types', 'c'], ['Data', 'v'], ['Strings', 'g'], ['Recursion', 'p']];
      const body = [
        (x, y) => rung(x + 50, y + 82, '(⟦1 + 2⟧) * 5', { s: 18, arrow: false }) + rung(x + 50, y + 120, '3 * 5', { s: 18 }) + rung(x + 50, y + 158, '15', { s: 18 }),
        (x, y) => box(x + 14, y + 90, 32, 30, 'a', { l: '3', ls: 15, lm: 1, rx: 5 }) + fmach(x + 66, y + 75, { l: 'maximum', ls: 14, w: 96, h: 60 }) +
          arr(x + 180, y + 105, x + 198, y + 105, 'd', { sw: 2 }) + fmach(x + 214, y + 75, { l: 'max 3', ls: 14, w: 66, h: 60 }),
        (x, y) => t(x + 40, y + 100, '14', { s: 24, m: 1, c: 'a', w: 600 }) + ttag(x + 90, y + 96, ': Nat') + t(x + 40, y + 160, '"Hi"', { s: 24, m: 1, c: 'a', w: 600 }) + ttag(x + 120, y + 156, ': String'),
        (x, y) => cbox(x + 24, y + 98, 'some', [{ v: '2' }]) + stencil(x + 140, y + 92, 130, 60, 'some x', { fit: 1, s: 16 }),
        (x, y) => tiles(x + 20, y + 90, 'tortoiseshell', { w: 20, h: 34 }) + win(x + 20, y + 90, 20, 34, 0, 8),
        (x, y) => beads(x + 30, y + 110, 4, { r: 14, peel: 1, c: 'v' }) + cap(x + 30, y + 160, 'each call on something smaller'),
      ];
      return C.map(([n, c], i) => {
        const x = 30 + (i % 3) * 320, y = 74 + Math.floor(i / 3) * 228;
        return frag(i + 1, box(x, y, 300, 208, c, { fo: 0.05 }) + t(x + 16, y + 30, n, { s: 18, c, w: 800 }) + body[i](x, y));
      }).join('');
    } });

  add({ s: 5, d: 29, ti: 'Build it, take it apart', b: '19.2',
    tech: 'Opening: the lilac box some 2, "build" under it. Step 1: a green stencil "some x" fits it, "take apart"; the line in large type: "Knowing how to build a value means knowing how to take it apart." Step 2: a row of blue shorthand chips: {α}, | arms, let, fun, (· + 1), ⟨1, 2⟩, s!"…", and "less to write, the same meaning underneath".',
    mo: ['Build: some 2.', 'Take apart: some x.', 'All shorthand for the same few ideas.'],
    vo: "Notice the thread that runs through all of it. The way you write a value, some two, {s1} is the same way you write the pattern that takes it apart: some x. Knowing how to build a value means knowing how to take it apart. {s2} And everything in this video, from slices to the centred dot, is shorthand for those same few ideas. Less to write, and the same meaning underneath.",
    why: 'The line to end on, then the shorthand placed back on top of it.',
    svg: () => cbox(260, 140, 'some', [{ v: '2' }], { h: 70, s: 24 }) + t(310, 250, 'build', { a: 'middle', s: 18, c: 'v', w: 700 }) +
      frag(1, stencil(560, 130, 220, 90, 'some x', { fit: 1, s: 24 }) + t(670, 250, 'take apart', { a: 'middle', s: 18, c: 'g', w: 700 }) +
        t(500, 330, 'Knowing how to build a value', { a: 'middle', s: 28, w: 800 }) + t(500, 370, 'means knowing how to take it apart.', { a: 'middle', s: 28, w: 800 })) +
      frag(2, ['{α}', '| arms', 'let', 'fun', '(· + 1)', '⟨1, 2⟩', 's!"…"'].map((c, i) => box(60 + i * 128, 425, 112, 38, 'b', { l: c, ls: 17, lm: 1, fo: 0.1, rx: 19 })).join('') +
        t(500, 500, 'less to write, the same meaning underneath', { a: 'middle', s: 18, c: 'd' })) });

  add({ s: 5, d: 5, ti: 'Title card', b: 'end',
    tech: 'Faint motifs behind (beads, a cons chain, a tile window). Centre: "#eval 1 + 2" with "⇒ 3". Step 1: the title "Saying It Shorter" and, in gold, "Everything evaluates."',
    mo: ['#eval 1 + 2 ⇒ 3.', 'Saying It Shorter. Everything evaluates.'],
    vo: "Write an expression, and Lean evaluates it. {s1} Everything evaluates.",
    why: 'Closes where the series began: an expression and its value.',
    svg: () => g(beads(80, 80, 4, { r: 12 }) + cons(600, 70, [1, 2], { w: 70, gap: 24 }) + tiles(60, 480, 'tortoiseshell', { w: 22, h: 32 }) + win(60, 480, 22, 32, 0, 8) +
      fmach(720, 450, { l: 'add1', w: 130, h: 60, ls: 16 }), { op: 0.22 }) +
      lc(410, 230, '#eval 1 + 2', { s: 40, a: 'middle' }) + t(610, 230, '⇒ 3', { s: 40, m: 1, c: 'a', a: 'middle', w: 600 }) +
      frag(1, t(500, 360, 'Saying It Shorter', { a: 'middle', s: 56, w: 800 }) + t(500, 405, 'Everything evaluates.', { a: 'middle', s: 24, c: 'a', w: 700 })) });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
