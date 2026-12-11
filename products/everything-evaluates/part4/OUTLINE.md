# Saying It Shorter
### Shorthand in Lean, and when to use it: characters, strings and slices that cut without copying, the parts of a definition Lean can fill in and the annotations worth keeping, `let`, simultaneous and numeric patterns, `if let`, functions without names, the centred dot, namespaces, angle brackets and string interpolation
*A rendered explainer for D. T. Christiansen, Functional Programming in Lean (built from github.com/leanprover/fp-lean, commit 5c905a9, Lean v4.36.0-rc2; the built HTML is in `material/fp-lean/`): "Characters, Strings, and Slices" (§1.7, with §1.7.1–§1.7.3), "Additional Conveniences" (§1.8.1–§1.8.11) and the "Getting to Know Lean" summary (§1.9), with a one-minute refresher drawn from §1.1–§1.6. Code and messages are those the old deck showed, checked against Lean v4.36.0-rc2, or the source's own (Appendix A).*

A rendered video (Remotion, 1920×1080) of 33 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 33 files `F01.mp3` … `F33.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line: the old deck's "Programming in Lean · video 4 of 4" is dropped, and nothing says "Part 4", "last time" or "as we saw". The two refresher slides (S0.2, S0.3) state what the video leans on as plain facts. The screen never says "the book", "the chapter", "the author(s)" or a section number; tags like *[§1.8.5]* are production notes only. The recorded voice refers only to "this video" (F01, F32) and to Lean itself; no recorded line breaks the rule (Appendix D).
- **No people.** The recorded voice names none ("mathematicians" in F24 is a role; Python in F30 is a language). Anything drawn is type, a press, a case, a cabinet or a diagram, never a figure.
- **Forward references are dropped** on screen. The source's pointers to type classes, dependent types and later chapters (for string patterns and `ToString`) are not shown; the voice says "a lookup table" and stops there.
- **Lean code and outputs are exact.** Every snippet, `#eval` result, type and message on screen is the one the old deck showed (checked against Lean v4.36.0-rc2) or the source's own (Appendix A). Long messages are cut to their key lines, and the cut is shown with "…". Anything drawn that is not from the source is labelled where it could be mistaken for data: the print-shop pictures (*illustration*), the byte ruler and code points (*for example* where a value is picked only to show the idea).
- **The voiceover is fixed.** Same 33 frames, same order, same words, same durations, same cue times, same pause; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (13.36 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "slides" (9.56 s)*). Nothing is scheduled past a scene's recorded end.
- **One pause beat,** S3.7 (F21, the `halve 5` question), found by the `<gap 4>` in its recorded voiceover (4.52–8.52 s). The question stays still and only the amber countdown ring moves, top-right, emptying over exactly 4 s; nothing else is drawn in the top-right while the ring is up, and no step is timed inside the gap.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-4 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: a window edge sliding over characters that never move, a declaration Lean puts back for you, a call tree doubling, a value named once and used twice, an entry moving onto a list, a pattern finding its value, a dot finding its parentheses, a function refusing to go into a string. None is decoration.
  - No device is used twice. The exceptions are the four recurring elements below and the callbacks named as callbacks (S1-5 recalls S1-4's three samples; S3-2 recalls S3-1's call tree; S3-8 recalls S3-6's cord; S4-1 recalls S0-2's press; S5-1 recalls S0-2, S0-3, S1-3 and S3-6; S5-3 recalls the line of sorts, the press and the cord, faintly).
  - The metaphor world of this video is **a print shop**: a string is a line of single metal letters (sorts) in a composing stick; a slice is a frisket, the mask that decides which part of the locked type prints; a string pattern is a logotype, several letters cast as one piece; a successor is one turn of page cord round a block of type; a value named once is standing type, printed twice; a namespace is a labelled drawer in a type cabinet; shorthand is an abbreviation. Plain code motion (a term rewriting, a type appearing in the infoview, an arm lighting) needs no world. Nothing is borrowed from the other worlds of this series (a kitchen, a carpenter's workshop, a shipping port) or of earlier videos (railway, puzzle table, workshop tools, dock and crates, city plan).
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets, *VERIFIED* stamp or rows of status chips; no label maker or label printer, no stencil, split-flap letter, sliding-tile tray, tally counter or nested frames for numerals; no rack and pinion or gears for evaluation. The old deck's stencils, bead-strings and tile rows are redrawn as the print-shop pictures above.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `whiteBalance` (S2-4): the same literal `14` seen under two lights, warm as a `Nat` and cool as an `Int`: Lean picked one because nothing said otherwise;
    - `checkerboard` (S2-5): the transparency pattern showing through each place in the typeless `unzip` where a type should be: the metavariables Lean couldn't fill in;
    - `starburst` (S3-1): the naive `unzip` call tree bursting past what can be drawn as ten pairs reach 2047 calls;
    - `lightTrail` (S3-4): each entry's hop from the input onto `soFar`, the trail showing the order reversing;
    - `vignette` (S3-9): the frame closing in on the one constructor that matters, `Inline.string`;
    - `curves` (S4-2): the expansion Lean echoes back lifted out of the shadows: the shorthand's simpler form showing through.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`/`@remotion/paths`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ for evaluation steps, never ⟹; 1/2, never ½. Lean code stays exactly as Lean prints it.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 18:41.6 of recorded speech (1121.6 s over 33 frames), about **19:03** with ~0.65 s per scene for tails and gaps. 6 sections, 33 slides. |
| **Assumed audience** | A programmer who knows variables, loops, functions and data structures in an everyday language (Python, Java, C#, JavaScript), but has not used a functional language. The refresher (S0.2, S0.3) gives the Lean the video leans on: `#eval`, `def`, function types, constructors and `match`, lists, implicit arguments, `Option` and pairs. |
| **Thesis** | Lean lets you say a great deal in few characters. Strings are cut with slices that move a window instead of copying; definitions can leave out declared type arguments, argument names and many types; `let` names a value once; patterns can match several values, numbers and single constructors; functions need no names, and a centred dot can stand for the parameter. Every one of these is shorthand for the same few ideas underneath: expressions that evaluate, types that say what you meant, and data built from constructors and taken apart by matching. Leave out what Lean can work out, and keep the annotations that say what you meant. |
| **One-line answer** | Write less where Lean can work it out, keep the types that say what you meant; underneath, the shorthand means the same thing. |

**Terminology (all are already in the recorded voiceover; on screen each is introduced once, where it is first said):**
- **`Char`** (single quotes) and **`String`** (double quotes); `++` joins strings; `String.push` adds a character; **dot notation** calls a function in a type's namespace from a value of that type.
- **UTF-8**: the byte encoding strings are stored in; most letters one byte, `α` two.
- **Slice (`String.Slice`)**: a window onto a string, a start and an end; `drop`, `dropEnd`, `dropWhile`, `dropEndWhile` return slices; **`copy`** makes a real string; slices print without quotes.
- **Pattern** (in the string-search sense, not `match`): a character, a string, or a test (`Char → Bool`).
- **Automatic implicit argument**; **pattern-matching definition** (arms straight after the type); **type inference**; **metavariable** (an unknown part Lean couldn't fill in, shown as `?m.3`).
- **`let`** (local definition), **`let rec`** (one that calls itself), **pattern `let`**; **simultaneous matching** (`match xs, ys with`); **`n + 1` patterns**; **`if let`**.
- **Anonymous function** (`fun`, lambda expression, `λ`); the **centred dot** `·`; **namespace**, `namespace … end`, `open … in`; **angle brackets** `⟨…⟩` (typed `\<` and `\>`); **string interpolation** `s!"…{…}…"`; the `ToString` lookup table.

### Notation on screen
- **Lean code is real and short,** in JetBrains Mono with ligatures off, so `=>`, `::`, `:=` and `→` look as Lean prints them. At most six lines in a code card (`unzip` with types left off, S2.5).
- **Token colours** follow the old deck's Lean kit (`storyboard/draw.js`, `lc`): keywords lilac, capitalised type and namespace names teal, string, character and number literals gold, `#eval`/`#check` blue, comments grey.
- **Evaluation steps** use ⇒ in captions and in the rewrite ladder; Lean's own `→` appears only inside types.
- **Messages** are cut to one to four lines, with "…" where a cut was made; the cut lines are the ones the old deck showed.
- **Slices are printed without quotes** wherever Lean prints them that way (`red admira`, `tortoiseshell`); strings keep their quotes.
- **Captions** are plain and short; never more than about three lines of prose beside a code card.

### Visual language
- **Ground and type,** as in the Remotion kit: near-black ground #16181d, panels #1f232b, warm paper-white text #f3efe6, Figtree for words, JetBrains Mono (no ligatures) for code.
- **Colour roles, kept from the series' visual language,** with the kit's hex values:
  - **values** (numbers, strings, characters, `#eval` results) gold #ffbf5e;
  - **types** (`Nat`, `String`, `List α`, type tags) teal #5ec4b6;
  - **constructors and keywords** (`some`, `::`, `Inline.string`, `def`, `let`, `match`, `fun`) lilac #b39dff;
  - **functions and commands** (`#eval`, `#check`, named functions, the press) blue #6aa9ff;
  - **errors** ("Lean says no" cards, rejected patterns) rose #ff6b6b;
  - **checked answers** (✓, accepted definitions) and the slice's frisket edges green #5fd99a;
  - **unknowns and other notations** (metavariables, `?`, look-alike characters, byte values) grey #9aa3b5, dimmed text #a3a9b6.
  - The countdown ring is the kit's amber #ffbf5e; it is the only amber element while it runs.
- **The print shop is drawn flat:** sorts as small slate bodies (#9aa3b5 edges, #262b35 fill) with the character in paper-white on the face; wood (cases, cabinet, the press's frame) as the kit's orange #e08a5b at low opacity; paper as #f3efe6 at low opacity; ink as the text colour. No people, no hands; things move by themselves.
- **The ground stays calm.** Panels are rounded cards; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The Lean code card.** One look for all Lean: a dark editor panel with the code, and to its right or below the infoview, a teal-edged reply panel headed *Lean says* with the output in gold mono. Errors use the same card in rose, headed *Lean says no*, the message in mono and a plain reading under a thin rule. Every slide with code uses it.
2. **The line of sorts.** A string drawn as a row of single metal letters (sorts) in a composing stick, one per character, the `α` sort a little wider. A slice is a **frisket** over the line: two green edges with the opening between them; the sorts never move under it. First drawn in S1.1; used in S1.2–S1.5, S4.7 and called back in S5.1 and S5.3.
3. **The rewrite ladder.** Expressions stacked with ⇒ between them; the part about to be replaced glows gold before it changes. Used in S3.4, S3.7, S4.4 and S5.1.
4. **The countdown ring.** Amber, top-right, empties over 4 s with a soft tick on 4, 3, 2, 1 and a small chime when it closes. Only in S3.7.

### Running examples (all from the source, or shown by the old deck)
- **`length`** in three versions: with `{α : Type}` and `match`; with α left undeclared; with the arms straight after the type (S0.1, S2.1, S2.2).
- **`unzip`** in three versions: calling `unzip xys` twice; with `let unzipped`; with `let (xs, ys)` (S3.1–S3.3), and with every type left off (S2.5).
- **`halve`**: `| 0 => 0 | 1 => 0 | n + 2 => halve n + 1` (S3.6–S3.8).
- **`"small tortoiseshell"`**, cut to `"tortoise"` with no copy until the end (S1.3, called back in S5.1).
- **`Inline`** with `lineBreak`, `string`, `emph`, `strong` (S3.9).
- **`add1`** as a press (S0.2, S4.1), and **`NewNamespace.triple`** (S4.5, S4.7).

---

## S0. Cold open and refresher (~2.0 min) *[§1.8.2, §1.8.7 hook; refresher from §1.1–§1.6]*

**S0.1: The same thing, in fewer words**
- A function that counts the entries in a list, and the same function in fewer words:
  ```lean
  def length {α : Type} (xs : List α) : Nat :=
    match xs with
    | [] => 0
    | y :: ys => Nat.succ (length ys)
  ```
  ```lean
  def length : List α → Nat
    | [] => 0
    | y :: ys => Nat.succ (length ys)
  ```
- A function that adds one, with a keyword and a parameter name, `fun x => x + 1`, or with only a centred dot in parentheses, `(· + 1)`.
- The video is about that kind of shorthand: what Lean lets you leave out, and when it's worth leaving out. It starts with text.

*Voiceover (recorded, F01, 29.20 s; cues s1 3.20 · s2 8.08 · s3 17.60):*
> Here's a function that counts the entries in a list. {s1} And here it is again, saying exactly the same thing, in fewer words. {s2} Or take a function that adds one to a number. You can write it with a keyword and a parameter name, or with nothing but a centred dot in parentheses. {s3} This video is about that kind of shorthand: what Lean lets you leave out, and when it's worth leaving out. And it starts with text, because strings have a trick of their own.

*Animation, slide S0-1 · The same thing, in fewer words*
- On "function" (0.40 s) the four-line `length` sets in on the left in the Lean code card (recurring 1); on "list." (2.24 s) `List α` lights teal.
- **The device: the hellbox** (the bin a print shop throws used type into; *illustration*). s1 (3.20 s): a small hellbox slides in under the card. On "exactly" (4.96 s) `{α : Type}` lifts out of the first line and drops into it; on "same" (5.80 s) `List α` slides from the brackets to the right of the colon and the rest of `(xs : List α)` drops; on "fewer" (6.72 s) `:=` and `match xs with` drop; on "words." (7.04 s) the arms close up under the new first line: the three-line version.
- s2 (8.08 s): on "adds" (9.28 s) `fun x => x + 1` sets in on the right, large. On "keyword" (12.20 s) `fun` lights lilac; on "parameter" (12.80 s) the first `x` lights. On "nothing" (14.56 s) `fun x =>` drops into the hellbox; on "centred" (15.20 s) the body's `x` turns into a `·`; on "parentheses." (16.20 s) parentheses close round it: `(· + 1)`.
- s3 (17.60 s): on "shorthand:" (19.52 s) the two short forms brighten and the long ones dim to outlines; on "out," (21.92 s) the hellbox's front reads *left out*.
- On "text," (26.16 s) a short line of sorts (recurring 2) sets in at the lower right, spelling `text`; on "trick" (28.16 s) a green frisket edge touches its first sort and stops.

**S0.2: A quick refresher: expressions and functions**
- In Lean a program is an expression, and running it means evaluating it: `#eval 1 + 2` gives `3`.
- `def` gives things names:
  ```lean
  def add1 (n : Nat) : Nat := n + 1
  #check (add1)
  ```
  Lean says `add1 : Nat → Nat`.
- A function is a machine with one slot: put in 7, out comes 8.

*Voiceover (recorded, F02, 28.80 s; cues s1 12.32 · s2 23.92):*
> First, a quick refresher on the basics. In Lean, a program is an expression, and running it means evaluating it. Hash-eval one plus two, and Lean answers three. {s1} You give things names with def. Here's add-one. It takes a Nat, a natural number, and returns that number plus one. So its type is Nat arrow Nat. {s2} Think of it as a machine with one slot. Put in seven, and out comes eight.

*Animation, slide S0-2 · A quick refresher: expressions and functions*
- On "expression," (4.88 s) the code card sets in with `#eval 1 + 2`; on "evaluating" (6.88 s) `1 + 2` takes a gold glow; on "three." (11.36 s) the infoview answers `3`.
- s1 (12.32 s): on "def." (13.84 s) `def add1 (n : Nat) : Nat := n + 1` types in; on "Nat," (17.04 s) `(n : Nat)` lights teal; on "returns" (19.20 s) the second `: Nat` lights; on "arrow" (22.64 s) `#check (add1)` and the reply `add1 : Nat → Nat`.
- **The device: a platen press with one feed slot** (*illustration*). s2 (23.92 s): on "machine" (24.64 s) a small hand-fed platen press draws in on the right, a blue nameplate `add1` on its frame and a teal plate `Nat → Nat` under it; on "slot." (25.68 s) its single feed slot glows.
- On "seven," (26.96 s) a sheet printed `7` slides into the slot and the platen closes on it; on "eight." (28.32 s) a sheet printed `8` slides out of the delivery side.

**S0.3: A quick refresher: data**
- Data is built from constructors: a point is a box made by `Point.mk`, holding an `x` (4.3) and a `y` (3.4). `match` checks which constructor built a value and names what's inside:
  ```lean
  match n with
  | Nat.zero => true
  | Nat.succ k => false
  ```
- A list is a chain of cons cells ending in nil: `[2, 3, 5, 7]` writes the whole chain, and `2 :: [3, 5, 7]` adds one entry to the front.
- An argument in curly braces is implicit: Lean works it out, so you never pass it yourself.
  ```lean
  def length {α : Type} (xs : List α) : Nat
  ```
- An `Option` holds `some` value or `none`; a pair holds two values at once: `("five", 5) : String × Int`.

*Voiceover (recorded, F03, 41.36 s; cues s1 14.72 · s2 24.32 · s3 33.12):*
> Data is built from constructors. A point is a box made by Point-dot-mk, holding an x and a y. You take values apart with match, which checks which constructor built a value and names what's inside. {s1} A list is a chain of cons cells, ending in nil. Square brackets write the whole chain at once, and a double colon adds one entry to the front. {s2} An argument in curly braces, like alpha here, is implicit: Lean works it out from the other arguments, so you never pass it yourself. {s3} And two small types do a lot of work. An Option holds either some value, or none. A pair holds two values at once.

*Animation, slide S0-3 · A quick refresher: data*
- **The device: a compositor's case with a label card and compartments** (*illustration*). On "box" (3.44 s) a small wooden case draws in, its brass label holder carrying the lilac card `Point.mk`, two compartments in it; on "x" (6.48 s) `4.3` drops into the first, tagged `x`; on "y." (7.12 s) `3.4` into the second, tagged `y`.
- On "match," (9.60 s) the `match` card sets in beside it; on "constructor" (11.48 s) the arm `| Nat.succ k => false` lights where its constructor name meets a case's label card `Nat.succ`; on "names" (12.88 s) `k` takes a gold underline: the name for what's inside.
- s1 (14.72 s): on "chain" (15.64 s) four small cases in a row, each card `::`, a value compartment (`2`, `3`, `5`, `7`) and a rest compartment with a cord to the next; on "nil." (17.44 s) an empty case carded `[]` ends the row. On "Square" (18.40 s) `[2, 3, 5, 7]` sets above the row; on "double" (21.32 s) `2 :: [3, 5, 7]`, and the first case lifts slightly off the rest.
- s2 (24.32 s): on "curly" (25.20 s) `def length {α : Type} (xs : List α) : Nat` with `{α : Type}` boxed teal; on "implicit:" (28.00 s) a teal note *implicit: Lean works α out*.
- s3 (33.12 s): on "Option" (36.32 s) a case carded `some` holding `2` and an empty case carded `none`; on "pair" (39.44 s) a two-compartment case holding `"five"` and `5`, with the tag `String × Int`.

**S0.4: Saying It Shorter**
- The title, *Saying It Shorter*, and the subtitle *shorthand in Lean, and when to use it*.
- The plan, in four parts: strings and slices; the parts of a definition you can leave out and the parts you shouldn't; naming and matching; functions without names, and namespaces.

*Voiceover (recorded, F04, 21.52 s; cues s1 1.76 · s2 6.32 · s3 11.04 · s4 16.16):*
> So here's the plan. {s1} First, strings, and a clever way to cut them without copying. {s2} Then, the parts of a definition you can leave out, and the parts you shouldn't. {s3} Then, naming things along the way, and matching on more than one thing at once. {s4} And finally, functions with no name at all, and names that live in namespaces.

*Animation, slide S0-4 · Saying It Shorter*
- On "plan." (0.88 s) an ink roller (a brayer, *illustration*) rolls left to right across the top of the frame, and *Saying It Shorter* appears in its wake, with *shorthand in Lean, and when to use it* under it.
- **The device: a job ticket** (*illustration*). s1 (1.76 s): a printer's job ticket pins up under the title with four empty ruled lines; on "strings," (2.48 s) line 1 fills, gold: *Strings and slices*.
- s2 (6.32 s): on "parts" (7.12 s) line 2, teal: *Less to write*. s3 (11.04 s): on "naming" (11.76 s) line 3, lilac: *Naming and matching*.
- s4 (16.16 s): on "functions" (17.28 s) line 4, blue: *Functions without names, and namespaces*. On "namespaces." (20.40 s) line 1 takes a small gold tick: the first job up.

---

## S1. Characters, strings and slices (~3.0 min) *[§1.7, §1.7.1–§1.7.3]*

**S1.1: Characters and strings**
- Text in Lean is Unicode. A `Char` is a single character in single quotes, `'!'`; a `String` is a sequence of characters in double quotes, `"Hello"`.
- `++` joins two strings:
  ```lean
  #eval "Hello, " ++ "world"
  ```
  Lean says `"Hello, world"`.
- `String.push` adds one character to the end, and dot notation calls it straight from the string:
  ```lean
  #eval String.push "Hello" '!'
  #eval "Hello".push '!'
  ```
  Both give `"Hello!"`.

*Voiceover (recorded, F05, 29.60 s; cues s1 11.04 · s2 17.36):*
> In Lean, text is Unicode. A single character is a Char, written in single quotes. A string is a sequence of characters, written in double quotes. {s1} Two plus signs join two strings: Hello, plus world, gives Hello, world. {s2} And String-dot-push adds one character to the end. Like any function in the String namespace, you can call it with a dot, straight from the string itself: Hello, dot push, exclamation mark.

*Animation, slide S1-1 · Characters and strings*
- The line of sorts (recurring 2) is introduced. On "character" (3.36 s) one sort `!` stands alone, captioned *Char · 'single quotes'*; on "sequence" (8.00 s) five sorts `H e l l o` set one by one into a composing stick, captioned *String · "double quotes"*.
- **The device: one stick emptied into another, and a single sort dropped at the end.** s1 (11.04 s): the code card shows `#eval "Hello, " ++ "world"`. On "Hello," (13.76 s) a stick holding `Hello, ` (its space sort visible as a blank body); on "world," (14.64 s) a second stick holding `world`; on "gives" (15.32 s) the second stick tips its sorts into the first after the space; on "Hello," (15.84 s) the infoview: `"Hello, world"`.
- s2 (17.36 s): the code card shows `#eval String.push "Hello" '!'`; on "end." (20.24 s) the lone `!` sort drops into the end of a `Hello` stick, green, and the infoview reads `"Hello!"`.
- On "dot," (24.40 s) the second line `#eval "Hello".push '!'` sets in: `"Hello"` slides from after `String.push` round to the front of `.push`; on "exclamation" (28.52 s) the same reply `"Hello!"` lights again.

**S1.2: Stored as bytes**
- A string is stored as bytes, in the UTF-8 encoding. Most letters take one byte; a Greek alpha takes two. In `"Lean α"`: `4C 65 61 6E 20` and `CE B1`.
- So bytes don't line up with characters, and because Lean never changes a value in place, removing even one character from the front would mean copying the rest into a new string.
- Many string operations return a **slice** instead: a window onto the original string, with a start and an end. The bytes never move.

*Voiceover (recorded, F06, 31.92 s; cues s1 6.08 · s2 13.36 · s3 21.88):*
> Under the hood, a string is stored as bytes, in the encoding called U-T-F-eight. {s1} Most letters take one byte each. A Greek alpha takes two. So the bytes don't line up neatly with the characters. {s2} And because Lean never changes a value in place, removing even one character from the front would mean copying all the rest into a new string. {s3} So many string operations do something cheaper. They return a slice: a window onto the original string, with a start and an end. The bytes never move.

*Animation, slide S1-2 · Stored as bytes*
- **The device: the line tilted to show the bytes on the sorts' feet, then resetting versus a frisket.** On "bytes," (2.32 s) the sorts `L e a n ␣ α` stand in a stick; on "U-T-F-eight." (4.32 s) the line tilts back in CSS 3D until the feet of the sorts face the viewer.
- s1 (6.08 s): on "one" (7.04 s) each foot shows its byte in grey mono: `4C 65 61 6E 20`; on "two." (9.60 s) the `α` sort's foot, a little wider, shows two: `CE B1`. On "line" (11.28 s) a byte ruler under the feet ticks seven bytes against six sorts; the last two ticks fall under one sort. The line tilts back up.
- s2 (13.36 s): on "removing" (16.32 s) the `L` lifts out; on "copying" (19.16 s) the five sorts behind it are picked up one at a time and set again in a new stick below, rose, with a count *6 bytes copied*; on "new" (20.56 s) the new stick is labelled *a new string*.
- s3 (21.88 s): the new stick fades. On "cheaper." (23.96 s) on the original line, the left frisket edge (recurring 2) slides in from the left to just past `L`; on "end." (29.44 s) the right edge sits after `α`. On "move." (31.40 s) the six sorts brighten once where they stand: *the same bytes, a new start*.

**S1.3: A window, not a copy**
- ```lean
  #eval (("small tortoiseshell".drop 6).dropEnd 5).copy
  ```
  Lean says `"tortoise"`.
- `.drop 6` slides the left edge of a window six places to the right: `tortoiseshell : String.Slice` (shown without quotes). `.dropEnd 5` slides the right edge in five: `tortoise`. Nothing has been copied.
- `copy` lifts what's in the window out as a real string: one copy, at the end, instead of one at every step.

*Voiceover (recorded, F07, 34.16 s; cues s1 4.40 · s2 15.76 · s3 24.88):*
> Here's a slice at work, on the words small tortoiseshell. {s1} Drop six characters from the front. Lean doesn't build a new string. It slides the left edge of a window six places to the right, and the result is a String-dot-Slice. {s2} Now drop five from the end. The right edge slides in. The window shows tortoise, and still, not one character has been copied. {s3} Only at the very end does copy lift what's in the window out, as a real string of its own. One copy, at the end, instead of one at every step.

*Animation, slide S1-3 · A window, not a copy*
- On "slice" (0.48 s) the code card sets in; on "tortoiseshell." (2.96 s) nineteen sorts `small tortoiseshell` set in a line, and under it a small counter *characters copied: 0*.
- s1 (4.40 s): on "six" (4.80 s) `.drop 6` lights in the code. On "slides" (9.56 s) the left frisket edge slides right over six sorts, a tiny count 1 … 6 ticking under them as it passes; on "String-dot-Slice." (14.04 s) a teal type tag `: String.Slice` hangs from the opening, with `⇒ tortoiseshell` (no quotes) beside it.
- s2 (15.76 s): on "five" (16.40 s) `.dropEnd 5` lights; on "slides" (18.72 s) the right edge slides in over five sorts; on "tortoise," (20.80 s) `⇒ tortoise`. On "copied." (23.92 s) the counter, still `0`, pulses once.
- **The device: pulling a proof through the frisket** (*illustration*). s3 (24.88 s): on "copy" (26.40 s) `.copy` lights and a sheet of paper lowers over the locked line like a press impression; on "lift" (26.96 s) it lifts away carrying `tortoise` in ink, only the opening's eight letters printed, and the counter turns `8`. On "real" (28.88 s) the printed word gains its quotes, `"tortoise"`, and the infoview shows it.
- On "step." (33.60 s) a green caption under the line: *one copy, at the end*.

**S1.4: Three ways to say what to drop**
- `dropWhile` and `dropEndWhile` remove characters for as long as a pattern matches. The pattern can be a character, a string, or a test:
  ```lean
  #eval "red admiral".dropEndWhile 'l'
  #eval "the the butterfly".dropWhile "the "
  #eval ("a gray grayling".drop 2).dropWhile "gray "
  #eval ("red admiral".dropEndWhile Char.isAlpha).copy
  ```
  Lean says `red admira`, `butterfly`, `grayling` (slices, shown without quotes) and `"red "`.
- Only complete matches are removed: the second `gray` is followed by `l`, not a space, so it stays.
- `Char.isAlpha` is true for letters, so dropping from the end stops at the space.

*Voiceover (recorded, F08, 53.68 s; cues s1 9.68 · s2 21.20 · s3 30.40 · s4 41.60):*
> Functions like drop-While and drop-End-While keep removing characters for as long as a pattern matches. The pattern can be one of three things. {s1} A character. Drop the letter l from the end of red admiral, and you get red admira. Notice there are no quotation marks: Lean shows slices without them. {s2} A string. Drop the word the, and a space, from the front of the the butterfly, and both copies go, leaving butterfly. {s3} Only complete matches are removed. In gray grayling, the first gray and its space go. The second gray is followed by an l, not a space, so it stays. {s4} Or a test: a function that answers true or false. Char-dot-is-Alpha is true for letters, so dropping from the end stops at the space, and red, with its space, is left.

*Animation, slide S1-4 · Three ways to say what to drop*
- **The device: three kinds of sample run along the line, the frisket edge following** (*illustration*). On "pattern" (5.68 s) a short caption *a pattern: a character, a string, or a test*; on "three" (8.32 s) three empty sample holders set at the right: a single sort, a logotype (several letters cast as one piece), and a gauge.
- s1 (9.68 s): row 1, `red admiral`, with its code line. On "letter" (11.40 s) a sample sort `l` slides to the right end; on "end" (12.48 s) it seats over the last `l` and the right frisket edge steps in over it; it tries the `a`, doesn't seat, and stops. On "admira." (15.20 s) `⇒ red admira`. On "quotation" (17.36 s) two dotted grey outlines where quote marks would be, empty: *a slice: shown without quotes*.
- s2 (21.20 s): row 2, `the the butterfly`. On "word" (23.04 s) a logotype `the␣` (one cast piece, four letters); on "front" (25.36 s) it seats over the first `the ` and the left edge jumps four sorts; on "both" (27.44 s) it seats again over the second; on "butterfly." (28.96 s) it fails against `butt` and stops: `⇒ butterfly`.
- s3 (30.40 s): row 3, `gray grayling` (after `.drop 2`). On "first" (34.72 s) a logotype `gray␣` seats over `gray ` and the edge jumps five; on "second" (37.20 s) it tries `grayl`: its last cell, a space, meets `l` and flashes rose; on "stays." (40.40 s) `⇒ grayling`, caption *only whole matches go*.
- s4 (41.60 s): row 4, `red admiral`. On "test:" (42.32 s) a gauge marked `Char.isAlpha` sets at the right end; on "letters," (48.16 s) it runs leftward and each letter passes it green, `l a r i m d a`, the right edge following; on "space," (50.88 s) it sticks at the space sort; on "left." (53.44 s) `.copy` gives `⇒ "red "`, with quotes.

**S1.5: Two messages about patterns**
- Leave the pattern out:
  ```lean
  #eval "red admiral".dropEndWhile
  ```
  Lean says `don't know how to synthesize implicit argument `ρ`` / `@String.dropEndWhile ?m.2 "red admiral"`. In plain words: you didn't say what to drop.
- Pass something that isn't a pattern:
  ```lean
  #eval "12345abcde".dropEndWhile [12]
  ```
  Lean says `failed to synthesize instance of type class` / `String.Slice.Pattern.BackwardPattern [12]`: there is no way to search text for a list of numbers.
- The fix both times: give it a character, a string, or a test.

*Voiceover (recorded, F09, 33.44 s; cues s1 3.28 · s2 16.16 · s3 28.08):*
> Two error messages are worth learning to read here. {s1} Leave the pattern out, and Lean says it doesn't know how to synthesize an implicit argument called rho. In plain words: you didn't say what to drop, so Lean can't tell which kind of pattern you meant. {s2} Pass something that isn't a pattern, like a list holding the number twelve, and Lean says it failed to synthesize a backward pattern for it. It has no way to search text for a list of numbers. {s3} The fix is the same both times: give it a character, a string, or a test.

*Animation, slide S1-5 · Two messages about patterns*
- On "messages" (0.64 s) two code cards set in side by side, each with an empty *Lean says no* card under it.
- **The device: proofreader's marks in the margin** (*illustration*). s1 (3.28 s): on "out," (4.16 s) a gap opens after `dropEndWhile` where a pattern would go; on "synthesize" (6.56 s) the left rose card prints its two lines; on "rho." (8.80 s) `ρ` lights. On "plain" (9.92 s) a proofreader's caret drops into the gap, and in the margin the reading *you didn't say what to drop*.
- s2 (16.16 s): on "list" (18.72 s) `[12]` lights; on "backward" (23.08 s) the right rose card prints, `BackwardPattern [12]` lit; on "search" (25.76 s) the proofreader's wrong-fount mark *wf* is written in the margin beside `[12]`, with the reading *a list of numbers is not something to search text for*.
- s3 (28.08 s): S1-4's three samples return (callback) and drop one by one into the caret's gap, each fitting: on "character," (31.04 s) the sort, on "string," (31.84 s) the logotype, on "test." (32.80 s) the gauge.

---

## S2. Less to write (~3.0 min) *[§1.8.1, §1.8.2, §1.8.4]*

**S2.1: Leave the type argument out**
- `length` with its type argument `α` in curly braces, so it is implicit (as in S0.1).
- You don't have to declare `α`; just use it:
  ```lean
  def length (xs : List α) : Nat :=
    match xs with
    | [] => 0
    | y :: ys => Nat.succ (length ys)
  ```
- When Lean meets a name it doesn't know in a type, it adds it as an implicit argument, `{α : Type}`, automatically. With many type arguments, that saves a great deal of writing.

*Voiceover (recorded, F10, 24.56 s; cues s1 9.12 · s2 12.40):*
> Start with the parts of a definition you can leave out. Here's length, with its type argument, alpha, in curly braces, so it's implicit. {s1} You don't even have to declare alpha. Just use it. {s2} When Lean meets a name it doesn't know in a type, like this alpha, it adds it as an implicit argument for you, automatically. For definitions with lots of type arguments, that saves a great deal of writing.

*Animation, slide S2-1 · Leave the type argument out*
- On "length," (3.68 s) the four-line `length` with `{α : Type}` sets in; on "alpha," (5.84 s) `{α : Type}` takes a teal box; on "implicit." (8.24 s) a small label on the box: *implicit*.
- **The device: the declaration lifted out, and a dotted ghost of it put back by Lean.** s1 (9.12 s): on "declare" (9.92 s) `{α : Type}` lifts clear of the line and the line closes up into the version without it; on "use" (11.44 s) the `α` in `List α` glows teal.
- s2 (12.40 s): on "meets" (12.92 s) a small grey `?` floats over that `α`: a name Lean doesn't know; on "adds" (16.68 s) a dotted teal ghost `{α : Type}` slides back into the gap after `length`, smaller than the original, captioned *added by Lean*; on "automatically." (18.96 s) the `?` goes.
- On "writing." (24.00 s) a small grey count beside the ghost: *10 characters you didn't write*.

**S2.2: Match arms, straight after the type**
- `xs` is used only once: it is handed straight to `match`. When that happens, you can skip naming it.
- Move its type to the right of the colon, so `length`'s type reads `List α → Nat`, and write the match arms in place of `:=`:
  ```lean
  def length : List α → Nat
    | [] => 0
    | y :: ys => Nat.succ (length ys)
  ```
- Three versions, one function. The last one says only what matters: what to do with an empty list, and with an entry followed by the rest.

*Voiceover (recorded, F11, 28.88 s; cues s1 6.24 · s2 8.88 · s3 19.52):*
> Notice that xs, the list, is used only once: it's handed straight to match. {s1} When that happens, you can skip naming it. {s2} Move its type to the right of the colon, so length's type reads List alpha arrow Nat. Then write the match arms directly, in place of the colon-equals. {s3} Three versions, one function. The last one says only what matters: what to do with an empty list, and what to do with an entry followed by the rest.

*Animation, slide S2-2 · Match arms, straight after the type*
- On "xs," (0.72 s) `length` with α undeclared (S2.1's second version) sets in; on "once:" (3.44 s) a thin gold thread joins the `xs` in `(xs : List α)` to the `xs` in `match xs with`; on "match." (5.28 s) the thread pulses once.
- s1 (6.24 s): on "naming" (7.92 s) the thread and both `xs` dim.
- s2 (8.88 s): on "Move" (8.88 s) `List α` slides out of the brackets to the right of the colon; on "arrow" (13.76 s) ` → ` sets between it and `Nat`: `def length : List α → Nat`. On "arms" (16.24 s) the two arms slide up; on "colon-equals." (18.08 s) `:=` and `match xs with` fall away and the arms close up under the first line.
- **The device: three formes locked up with quoins** (*illustration*). s3 (19.52 s): on "versions," (19.76 s) the three versions stand side by side as three small blocks of type, longest to shortest; on "function." (20.88 s) small wedges (quoins) at the foot of each block turn and lock it, and one label `length` spans all three.
- On "empty" (25.20 s) the `| [] => 0` arm of the shortest lights; on "rest." (28.24 s) the `| y :: ys => …` arm lights.

**S2.3: More than one argument**
- With several arguments, separate the patterns with commas:
  ```lean
  def drop : Nat → List α → List α
    | Nat.zero, xs => xs
    | _, [] => []
    | Nat.succ n, x :: xs => drop n xs
  ```
  `#eval drop 2 [1, 2, 3, 4]` gives `[3, 4]`.
- Mix the styles: name some arguments before the colon, and match on the rest:
  ```lean
  def fromOption (default : α) : Option α → α
    | none => default
    | some x => x
  ```
- It is `Option.getD` in the standard library: `(some "salmonberry").getD ""` gives `"salmonberry"`; `none.getD ""` gives `""`.

*Voiceover (recorded, F12, 46.08 s; cues s1 22.56 · s2 27.52 · s3 36.80):*
> The same style works with several arguments: separate the patterns with commas. drop takes a number and a list, and removes that many entries from the front. Zero and any list: give back the list. Anything and an empty list: empty. A successor and a non-empty list: drop one fewer from the rest. {s1} Drop two from one, two, three, four, and you get three, four. {s2} You can also mix the two styles: name some arguments before the colon, and match on the rest. from-Option takes a default, then an Option. {s3} It's in the standard library as Option-dot-get-D. Some salmonberry gives salmonberry. None gives the default, the empty string.

*Animation, slide S2-3 · More than one argument*
- **The device: the arms as a ruled table, a brass rule sliding to the row that matches** (*illustration*). On "commas." (4.32 s) `drop` sets in and thin column rules split its arms into a number column and a list column; on "Zero" (11.20 s) row 1 takes a grey note *zero, any list: the list*; on "Anything" (14.80 s) row 2 *anything, empty: empty*; on "successor" (18.00 s) row 3 *one more: drop one fewer*.
- s1 (22.56 s): `#eval drop 2 [1, 2, 3, 4]` sets in, and a brass rule slides down the table: on "two" (22.88 s) it stops at row 3 with `2, [1, 2, 3, 4]`; on "three," (24.56 s) at row 3 again with `1, [2, 3, 4]`; on "four," (25.04 s) at row 1 with `0, [3, 4]`; on "three," (26.32 s) the infoview: `[3, 4]`.
- s2 (27.52 s): on "name" (29.92 s) `fromOption` sets in below; on "colon," (31.60 s) a bracket over `(default : α)` labelled *named* and one over `Option α → α` labelled *matched*.
- s3 (36.80 s): on "Option-dot-get-D." (38.88 s) a blue `= Option.getD` beside it. On "salmonberry" (41.12 s) `(some "salmonberry").getD ""`: the rule stops at the `some x` row and the infoview shows `"salmonberry"`; on "None" (43.60 s) `none.getD ""`: it stops at the `none` row, and on "default," (44.64 s) the reply `""`.

**S2.4: What Lean can work out**
- Lean can often work types out, on `def` and on `let` alike. As a rule of thumb:
  - literal values usually work: `#check 14` gives `14 : Nat`;
  - return types often work: `def id (x : α) := x` is fine, and Lean finds the return type `α`;
  - parameters usually need their types: `def id x := x` gives `Failed to infer type of binder `x``.
- A type Lean finds may not be the one you meant: `#check (14 : Int)` gives `14 : Int`. Lean picked `Nat` because nothing said otherwise.

*Voiceover (recorded, F13, 36.80 s; cues s1 7.92 · s2 13.60 · s3 20.64 · s4 27.12):*
> Lean can often work types out for itself, so you can leave them off, on def and on let alike. As a rule of thumb: {s1} literal values usually work. Fourteen, on its own, is a Nat. {s2} Return types often work. Give id's argument a type, and Lean works out that it returns the same type. {s3} But parameters usually need their types. Leave x's type off, and Lean fails to infer it. {s4} And even when Lean does find a type, it may not be the one you meant. Fourteen could just as well have been an Int. Lean picked Nat, because nothing said otherwise.

*Animation, slide S2-4 · What Lean can work out*
- s1 (7.92 s): on "literal" (7.92 s) a green row label *literals: usually fine*; on "Fourteen," (10.56 s) `#check 14`; on "Nat." (12.56 s) the reply `14 : Nat`, and a warm teal tag `: Nat` hangs from the `14`.
- s2 (13.60 s): a green row label *return types: often fine*; on "Give" (15.68 s) `def id (x : α) := x`; on "returns" (18.80 s) a green ✓ and the caption *Lean finds the return type α*.
- s3 (20.64 s): a rose row label *parameters: usually needed*; on "Leave" (23.36 s) `def id x := x`, with a dashed empty slot after the `x` where its type would go; on "fails" (25.52 s) the rose card `Failed to infer type of binder `x``.
- **The device: the same 14 under two lights. `whiteBalance`, the video's only one.** s4 (27.12 s): on "meant." (30.28 s) the `14` of row 1 lifts to the centre, larger, its tag `: Nat`. On "Fourteen" (31.20 s) the white balance swings the light on it from warm to cool over about 2 s, the tag turning to `: Int`, and beside it `#check (14 : Int)` with the reply `14 : Int`. On "Nat," (34.48 s) the light swings back warm, the tag back to `: Nat`, and the effect ends; on "otherwise." (36.20 s) a grey caption *nothing said otherwise*.

**S2.5: Err on the side of annotations**
- Err on the side of too many type annotations: they say what you meant; they make errors show up where the mistake is; they help you write (the type is a specification Lean checks you against); and inference is only best effort, with often no single best type.
- With every type left off `unzip`:
  ```lean
  def unzip pairs :=
    match pairs with
    | [] => ([], [])
    | (x, y) :: xys =>
      let unzipped := unzip xys
      (x :: unzipped.fst, y :: unzipped.snd)
  ```
  Lean says `Invalid match expression: This pattern contains metavariables:` / `[]`: unknown parts it couldn't fill in.
- Rule of thumb: a message that says "failed to infer", or shows a metavariable like `?m.3`, is your cue to add a type.

*Voiceover (recorded, F14, 44.48 s; cues s1 7.68 · s2 11.60 · s3 14.88 · s4 21.76 · s5 29.76):*
> So how much should you leave out? Generally, err on the side of too many type annotations, not too few. {s1} They tell a reader what you meant, without making them ask Lean. {s2} They make errors show up where the mistake really is. {s3} They help you write the program: the type is a specification, and Lean checks you against it as you go. {s4} And inference is only best effort. Lean's types are so expressive that there's often no single best type to find. {s5} Leave every type off unzip, for example, and Lean complains that a pattern contains metavariables: unknown parts it couldn't fill in. When a message says failed to infer, or mentions a metavariable, that's your cue to add a type.

*Animation, slide S2-5 · Err on the side of annotations*
- The four reasons build as a numbered list, one per cue, each number in a teal disc: s1 (7.68 s) *they say what you meant*; s2 (11.60 s) *errors show up in the right place*; s3 (14.88 s) *the type is a spec Lean checks as you write*; s4 (21.76 s) *inference is best effort: there may be no single best type*. The list then slides up and dims.
- **The device: holes where the types should be. `checkerboard`, the video's only one.** s5 (29.76 s): on "unzip," (30.96 s) the typeless `unzip` sets in; on "complains" (33.04 s) the rose card prints `Invalid match expression: This pattern contains metavariables:` / `[]`, with `[]` in the first arm lit. On "metavariables:" (34.80 s) at each place in the code where a type would stand (after `pairs`, after the head of the definition, after `unzipped`) a small hole opens and the checkerboard shows through it, the transparency pattern of "nothing here"; on "unknown" (36.32 s) each hole shows a grey `?`; on "fill" (37.44 s) the checkerboard fades.
- On "infer," (40.00 s) a green rule card: *a message says "failed to infer", or shows a metavariable like `?m.3`*; on "add" (43.68 s) its last line: *⇒ add a type annotation*.

---

## S3. Naming and matching (~5.2 min) *[§1.8.3, §1.8.5, §1.8.6, §1.8.9]*

**S3.1: Two calls where one will do**
- `unzip` turns a list of pairs into a pair of lists:
  ```lean
  def unzip : List (α × β) → List α × List β
    | [] => ([], [])
    | (x, y) :: xys =>
      (x :: (unzip xys).fst, y :: (unzip xys).snd)
  ```
- It unzips the rest of the list twice, once for each half, and each of those calls does the same again. With three pairs that is 1 + 2 + 4 + 8 = 15 calls.
- Every extra pair doubles the count: 4 pairs, 31 calls; 10 pairs, 2047 calls, for a job that needs 11.

*Voiceover (recorded, F15, 35.60 s; cues s1 15.04 · s2 20.72 · s3 28.00):*
> Now, naming things. Here's unzip: it turns a list of pairs into a pair of lists. For a pair x, y at the front, put x on the front of the first list, and y on the front of the second. {s1} But look closely: it unzips the rest of the list twice, once for each half. {s2} And each of those calls does the same again, all the way down. With three pairs, that's fifteen calls. {s3} Every extra pair doubles the count. Ten pairs would mean over two thousand calls, for a job that needs eleven.

*Animation, slide S3-1 · Two calls where one will do*
- On "unzip:" (2.96 s) the naive `unzip` sets in; on "x" (10.72 s) `x ::` lights; on "y" (12.96 s) `y ::` lights.
- s1 (15.04 s): on "twice," (18.24 s) both `unzip xys` in the last line glow rose; on "half." (19.84 s) a short rose line runs from each to a single blue node below: two calls from one.
- **The device: the call tree, bursting. `starburst`, the video's only one.** s2 (20.72 s): the tree grows a level at a time, blue nodes on thin lines: on "each" (20.96 s) 2; on "same" (22.40 s) 4; on "down." (23.84 s) 8, labelled *3 pairs, 2, 1, 0* down the left and *1, 2, 4, 8* in rose down the right; on "fifteen" (26.24 s) the counts sum: *15 calls*.
- s3 (28.00 s): on "doubles" (29.20 s) a fifth row of 16 nodes squeezes in: *4 pairs: 31 calls*. On "Ten" (30.72 s) the tree can't be drawn any wider: the starburst bursts from its root for about 2 s while a count runs to *10 pairs: 2047 calls*, then clears. On "eleven." (34.92 s) beside the count, a short straight row of 11 green nodes: *needed: 11*.

**S3.2: Name it once, with let**
- `let` gives a name to a value inside a definition:
  ```lean
  def unzip : List (α × β) → List α × List β
    | [] => ([], [])
    | (x, y) :: xys =>
      let unzipped : List α × List β := unzip xys
      (x :: unzipped.fst, y :: unzipped.snd)
  ```
- `unzipped` is computed once and used twice: three pairs take four calls, not fifteen. Naming a value is also saving it.
- Layout: the expression that uses the name goes on the next line, starting no further right than `let`; or, on one line, separate the two with a semicolon:
  ```lean
  let u := unzip xys; (x :: u.fst, y :: u.snd)
  ```

*Voiceover (recorded, F16, 31.36 s; cues s1 10.80 · s2 13.36 · s3 20.00):*
> The fix is to name the result. let gives a name to a value inside a definition. Here, unzipped is the result of unzipping the rest of the list, {s1} computed once, and then used twice. {s2} Now three pairs take four calls, not fifteen. Naming a value is also saving it. {s3} One layout rule: the expression that uses the name goes on the next line, starting no further right than the word let. Or, to keep it all on one line, separate the two with a semicolon.

*Animation, slide S3-2 · Name it once, with let*
- On "name" (1.20 s) the `let` version sets in; on "let" (2.72 s) `let unzipped` lights green.
- **The device: standing type, set once and printed twice** (*illustration*). On "unzipped" (7.20 s) a small locked block of type labelled `unzipped` sets beside the code, with `unzip xys` cast in it. s1 (10.80 s): on "once," (11.12 s) the block is inked, once; on "used" (12.00 s) two impressions are pulled from it, one landing on `unzipped.fst` and one on `unzipped.snd`, each lighting green; on "twice." (12.32 s) caption *set once, printed twice*.
- s2 (13.36 s): on "four" (14.72 s) a straight chain of four blue call nodes, `3 pairs → 2 → 1 → 0`; on "fifteen." (15.84 s) S3-1's 15-node tree (callback) flashes faintly behind it and fades. On "saving" (18.80 s) caption *naming a value is also saving it*.
- s3 (20.00 s): on "next" (23.60 s) the two layout lines `let unzipped := unzip xys` / `(x :: unzipped.fst, y :: unzipped.snd)` set in; on "further" (25.20 s) a thin vertical rule drops from the first column of `let` through the next line, which starts on it. On "semicolon." (30.40 s) the one-line form sets beside it, its `;` lit.

**S3.3: let with a pattern**
- The result of `unzip xys` is a pair, so instead of one name and two accessor calls, match it straight away against a pair pattern:
  ```lean
  let (xs, ys) : List α × List β := unzip xys
  (x :: xs, y :: ys)
  ```
- `#eval unzip [(1, "a"), (2, "b"), (3, "c")]` gives `([1, 2, 3], ["a", "b", "c"])`.
- This works only when one pattern covers every possible value: a pair has one constructor; a list could be empty or not.

*Voiceover (recorded, F17, 32.24 s; cues s1 5.04 · s2 13.44 · s3 19.92):*
> let can also take a value apart. The result here is a pair, {s1} so instead of one name and two accessor calls, you can match it straight away against a pair pattern, xs and ys. {s2} Unzip one-a, two-b, three-c, and you get the numbers in one list and the letters in the other. {s3} This only works when one pattern covers every possible value. A pair has just one constructor, so a single pattern is enough. A list could be empty or not, so a single pattern won't do.

*Animation, slide S3-3 · let with a pattern*
- On "apart." (1.88 s) the two `let` lines with `unzipped.fst` and `unzipped.snd` set in; on "pair," (4.16 s) `List α × List β` lights teal.
- s1 (5.04 s): on "accessor" (7.16 s) `.fst` and `.snd` glow; on "match" (8.56 s) `unzipped` and both accessors fold into the pattern `(xs, ys)` and the lines re-set as the pattern version; on "xs" (11.28 s) `xs` lights, and on "ys." (12.24 s) `ys`.
- **The device: two galleys, one for numbers and one for letters** (*illustration*). s2 (13.44 s): `#eval unzip [(1, "a"), (2, "b"), (3, "c")]` sets in, and two long trays (galleys) side by side under it. On "one-a," (14.00 s) the pair `(1, "a")` splits, `1` sliding into the left galley and `"a"` into the right; on "two-b," (14.72 s) the second pair; on "three-c," (15.44 s) the third. On "numbers" (16.88 s) the infoview: `([1, 2, 3], ["a", "b", "c"])`.
- s3 (19.92 s): on "pair" (24.16 s) one outline, `Prod.mk` with two slots, and a green ✓ *a pair: one constructor, one pattern covers it*; on "list" (28.32 s) two outlines, `[]` and `::`, and one pattern laid over them covers only one: rose ✗ *a list: one pattern can't cover it*.

**S3.4: let rec: a helper that calls itself**
- A local definition that calls itself has to say so, with `let rec`:
  ```lean
  def reverse (xs : List α) : List α :=
    let rec helper : List α → List α → List α
      | [], soFar => soFar
      | y :: ys, soFar => helper ys (y :: soFar)
    helper xs []
  ```
- `helper [1, 2, 3] []` ⇒ `helper [2, 3] [1]` ⇒ `helper [3] [2, 1]` ⇒ `helper [] [3, 2, 1]` ⇒ `[3, 2, 1]`.
- Without the word `rec`, `helper` wouldn't be allowed to refer to itself.

*Voiceover (recorded, F18, 34.88 s; cues s1 15.92 · s2 23.84 · s3 30.96):*
> One difference from def: a local definition that calls itself has to say so, with let rec. Here's reverse. It uses a helper that walks down the list, moving one entry at a time onto a second list, called so-far. {s1} Start with one, two, three, and nothing so far. One moves over. Then two lands on top of it. {s2} Then three. When the input runs out, so-far holds the list reversed: three, two, one. {s3} Without the word rec, helper wouldn't be allowed to refer to itself.

*Animation, slide S3-4 · let rec: a helper that calls itself*
- On "rec." (6.32 s) the code card sets in with `let rec` lit lilac; on "helper" (9.28 s) `helper` lights in its three places; on "so-far." (14.56 s) at the right, a short line of three sorts `1 2 3` (the input) and beside it an empty copy spike (the spike a printer stacks finished slips on; *illustration*) labelled `soFar`.
- **The device: entries moved one at a time onto the spike, each hop leaving a light trail. `lightTrail`, the video's only one.** s1 (15.92 s): the ladder (recurring 3) starts with `helper [1, 2, 3] []`. On "One" (20.40 s) the `1` lifts off the input and lands on the spike, its arc left as a short light trail: `⇒ helper [2, 3] [1]`; on "two" (22.16 s) `2` lands on top of it: `⇒ helper [3] [2, 1]`.
- s2 (23.84 s): on "three." (24.16 s) `3` lands on top: `⇒ helper [] [3, 2, 1]`, and the trails fade (the effect ends); on "runs" (25.76 s) the input stick stands empty; on "reversed:" (28.00 s) the spike is read top to bottom, `3, 2, 1`: `⇒ [3, 2, 1]`.
- s3 (30.96 s): on "rec," (31.68 s) a lilac thread runs from the call `helper ys (y :: soFar)` back to the name in `let rec helper`; on "wouldn't" (32.80 s) `rec` dims to a ghost and the thread goes slack, rose; on "itself." (34.16 s) `rec` returns and the thread pulls taut.

**S3.5: Match two things at once**
- `match` can inspect several values at once: list them with commas, and write the patterns the same way:
  ```lean
  def drop (n : Nat) (xs : List α) : List α :=
    match n, xs with
    | Nat.zero, ys => ys
    | _, [] => []
    | Nat.succ n , y :: ys => drop n ys
  ```
- Matching on a pair is not the same. Lean rejects this, because inside the pair the link between `xs` and `xs'` is hidden:
  ```lean
  def sameLength (xs : List α) (ys : List β) : Bool :=
    match (xs, ys) with
    | ([], []) => true
    | (x :: xs', y :: ys') => sameLength xs' ys'
    | _ => false
  ```
  Lean says `fail to show termination for sameLength` … `Could not find a decreasing measure.`
- Matching on `xs, ys` keeps each value tied to its own pattern, so Lean sees both lists shrink and accepts it:
  ```lean
  def sameLength (xs : List α) (ys : List β) : Bool :=
    match xs, ys with
    | [], [] => true
    | x :: xs', y :: ys' => sameLength xs' ys'
    | _, _ => false
  ```

*Voiceover (recorded, F19, 40.80 s; cues s1 9.20 · s2 30.64):*
> match can inspect several values at once, too: list them with commas, and write the patterns the same way. Here's drop again, written that way. {s1} It looks like matching on a pair, but there's a real difference. Here's a function that checks whether two lists have the same length, written by matching on the pair of xs and ys. Lean rejects it: it can't show that the function finishes. Wrapped in a pair, the link between xs and the shorter list, xs-prime, is hidden from it. {s2} Match on xs comma ys instead, and Lean keeps track of each value and its own pattern. It can see both lists shrinking, and it accepts the definition.

*Animation, slide S3-5 · Match two things at once*
- On "commas," (3.84 s) the simultaneous `drop` sets in, `match n, xs with` lit lilac; on "patterns" (5.04 s) the comma in each arm lights the same lilac.
- **The device: a parcel that hides the link, then two open threads** (*illustration*). s1 (9.20 s): on "length," (16.08 s) the pair version of `sameLength` sets in at the left; on "pair" (17.92 s) `(xs, ys)` is wrapped in brown paper and tied, like a finished print job. On "rejects" (20.48 s) the rose card under it; on "link" (25.52 s) a thread from `xs'` in the second arm runs back towards `xs` and disappears into the parcel; on "hidden" (29.36 s) it turns rose and fades: *inside a pair, the link to xs is hidden*.
- s2 (30.64 s): on "comma" (31.76 s) the comma version sets in at the right. On "each" (34.80 s) two green threads, one from `xs` to the first pattern of each arm and one from `ys` to the second; on "shrinking," (38.36 s) under them two short lines of sorts each lose one sort, side by side, twice. On "accepts" (39.48 s) a green ✓ *accepted: Lean sees each list shrink*.

**S3.6: Numbers in patterns**
- Numbers can be matched with numerals and `+`, as lists are with square brackets:
  ```lean
  def even (n : Nat) : Bool :=
    match n with
    | Nat.zero => true
    | Nat.succ k => not (even k)
  ```
  ```lean
  def even : Nat → Bool
    | 0 => true
    | n + 1 => not (even n)
  ```
- `n + 1` means one successor around `n`, and `n + 2` two; Lean turns the notation back into successors.
- So `halve` (divide by two, drop the remainder) reads naturally; `halve n + 1` means `(halve n) + 1`:
  ```lean
  def halve : Nat → Nat
    | 0 => 0
    | 1 => 0
    | n + 2 => halve n + 1
  ```

*Voiceover (recorded, F20, 34.96 s; cues s1 10.32 · s2 13.76 · s3 24.32):*
> Numbers can be matched with ordinary numerals and plus, just as lists can be matched with square brackets. Here's even, written with zero and successor. {s1} And here it is with zero, and n plus one. {s2} Behind the scenes, n plus one means one successor wrapped around n. n plus two means two of them. Lean turns this notation back into successors. {s3} So halve, which divides by two and drops the remainder, reads naturally: zero and one both give zero, and n plus two gives half of n, plus one.

*Animation, slide S3-6 · Numbers in patterns*
- On "even," (7.12 s) the first `even` sets in; on "successor." (9.20 s) `Nat.zero` and `Nat.succ k` light lilac. s1 (10.32 s): on "one." (12.88 s) the second `even` sets in beneath, `0` and `n + 1` lit gold.
- **The device: page cord wound round a block of type, one turn per successor** (*illustration*). s2 (13.76 s): on "n" (14.96 s) a small gold block `n` sets at the right; on "wrapped" (17.04 s) a lilac page cord winds once round it, labelled `n + 1`. On "two" (19.20 s) a second `n` block takes two turns, labelled `n + 2`; on "successors." (23.12 s) each turn is tagged `Nat.succ`.
- s3 (24.32 s): on "halve," (24.72 s) `halve` sets in below the `even`s; on "zero" (29.44 s) the arms `0` and `1` light; on "half" (33.28 s) the `n + 2` arm lights and the two-turn block glows; on "plus" (34.20 s) the note `halve n + 1` *means* `(halve n) + 1`.

**S3.7: Your turn: halve 5** *(pause beat)*
- Question: using `halve`, what is `halve 5`?
- Answer: `halve 5` ⇒ `halve 3 + 1` ⇒ `(halve 1 + 1) + 1` ⇒ `(0 + 1) + 1` ⇒ `2`.
- `halve n + 1` means `halve` of `n`, then plus one: a function call binds more tightly than `+`.

*Voiceover (recorded, F21, 33.08 s; cues s1 1.44 · s2 8.52; pause 4.52–8.52):*
> Here's halve again. {s1} Your turn: what is halve of five? `<gap 4>` {s2} Five is three plus two, so halve five is halve three, plus one. Three is one plus two, so that's halve one plus one, plus one. Halve one is zero, so the answer is two. And remember, halve n plus one means halve of n, then plus one: a function call binds more tightly than plus.

*Animation, slide S3-7 · Your turn: halve 5*
- On "halve" (0.44 s) `halve` sets in on the left in the code card.
- s1 (1.44 s): on "turn:" (1.68 s) `#eval halve 5` sets in large at the centre with *Your turn.* in gold under it; on "five?" (3.76 s) the question settles.
- Pause, 4.52–8.52 s: the countdown ring (recurring 4) empties in the top-right corner over exactly 4 s. Nothing else moves.
- **The device: the ladder, with each `+ 1` set aside as a slug in the margin** (*illustration*). s2 (8.52 s): on "Five" (8.52 s) the ring is gone and `halve 5` glows gold (recurring 3); on "halve" (12.36 s) `⇒ halve 3 + 1`, and a small gold slug `+1` slides to the right margin; on "halve" (17.68 s) `⇒ (halve 1 + 1) + 1`, and a second slug joins it; on "zero," (21.48 s) `⇒ (0 + 1) + 1`; on "two." (23.72 s) `⇒ 2` with a green ✓, the two slugs stacking into `2`.
- On "remember," (24.44 s) `halve n + 1` sets under the ladder; on "binds" (31.00 s) parentheses close tightly round `halve n`: `(halve n) + 1`, caption *a function call binds more tightly than +*.

**S3.8: Keep the number on the right**
- Addition is commutative, so you might write `2 + n`. Lean rejects it:
  ```lean
  def halve : Nat → Nat
    | 0 => 0
    | 1 => 0
    | 2 + n => halve n + 1
  ```
  Lean says `Invalid pattern(s): `n` is an explicit pattern variable, but it only occurs in positions that are inaccessible to pattern matching:` / `.(Nat.add 2 n)`.
- The `+` in a pattern isn't addition; it writes successors, and their number has to be the literal on the right. With `n + 2`, Lean peels off two successors and finds `n`; with `2 + n`, there's nothing it can peel.

*Voiceover (recorded, F22, 28.96 s; cues s1 6.16 · s2 13.12):*
> One catch. Addition is commutative, so you might write two plus n instead. {s1} Lean rejects it. The message says n only occurs in positions that are inaccessible to pattern matching. {s2} The plus in a pattern isn't really addition. It's a way of writing successors, and the number of them has to be the literal on the right. With n plus two, Lean peels off two successors and finds n. With two plus n, there's nothing it can peel.

*Animation, slide S3-8 · Keep the number on the right*
- On "commutative," (2.04 s) `halve` sets in with its last arm written `| 2 + n => …`; on "two" (3.96 s) `2 + n` glows rose.
- s1 (6.16 s): on "rejects" (6.48 s) the rose card prints; on "inaccessible" (10.88 s) its last line `.(Nat.add 2 n)` lights, drawn inside a dotted frame.
- **The device: unwinding the cord (callback S3-6).** s2 (13.12 s): on "successors," (16.80 s) S3-6's two-turn block returns at the left, labelled `n + 2`; on "right." (20.40 s) the `2` in `n + 2` lights gold. On "peels" (22.96 s) the cord unwinds, one turn, then the second; on "finds" (24.80 s) the bare `n` block is left, with a green ✓ *Lean peels two successors and finds n*.
- On "two" (26.28 s) at the right, a sealed block labelled `Nat.add 2 n`, no cord end showing; on "peel." (28.40 s) it gives a small shake and stays shut, rose ✗; a banner along the bottom: *in a pattern, the number goes on the right: n + 2*.

**S3.9: if let: when one constructor matters**
- A type for a few pieces of formatted text:
  ```lean
  inductive Inline : Type where
    | lineBreak
    | string : String → Inline
    | emph : Inline → Inline
    | strong : Inline → Inline
  ```
- If only plain strings matter, `match` writes that case and an underscore for the rest; `if let` says it more directly, and because there's an `else`, its pattern doesn't have to cover every case:
  ```lean
  def Inline.string? (inline : Inline) : Option String :=
    match inline with
    | Inline.string s => some s
    | _ => none
  ```
  ```lean
  def Inline.string? (inline : Inline) : Option String :=
    if let Inline.string s := inline then
      some s
    else none
  ```
- `#eval (Inline.string "hi").string?` gives `some "hi"`; `#eval Inline.lineBreak.string?` gives `none`.

*Voiceover (recorded, F23, 40.80 s; cues s1 11.52 · s2 19.84 · s3 36.88):*
> Last in this group: if let. Here's a type for a few pieces of formatted text: a line break, a plain string, emphasis, or strong emphasis. {s1} Suppose you only care whether it's a plain string. With match, you write the case you want, and an underscore to catch all the rest. {s2} if let says the same thing more directly: if this value is an Inline-dot-string, call its contents s, and return some s. Otherwise, none. It's like a let with a pattern, but because there's an else, the pattern doesn't have to cover every case. {s3} A string gives some of its text. A line break gives none.

*Animation, slide S3-9 · if let: when one constructor matters*
- On "type" (3.36 s) `Inline` sets in on the left; each constructor lights as it is named: on "line" (6.32 s) `lineBreak`, on "plain" (7.44 s) `string`, on "emphasis," (8.88 s) `emph`, on "strong" (9.84 s) `strong`.
- **The device: the frame closing in on the one constructor that matters. `vignette`, the video's only one.** s1 (11.52 s): on "only" (12.08 s) the vignette closes round the `string` line, the other three constructors darkening at the edges, for about 2.5 s; on "match," (14.88 s) it opens again and the `match` version sets in at the right. On "underscore" (17.28 s) `_ => none` lights, and a thin arc from it sweeps over the other three constructors.
- s2 (19.84 s): on "if" (19.84 s) the `if let` version sets in under the `match` version; on "contents" (26.28 s) `s` lights in both `Inline.string s` and `some s`; on "Otherwise," (28.88 s) `else none` lights; on "else," (33.52 s) a lilac caption *a pattern let, with an else*.
- s3 (36.88 s): on "string" (37.04 s) `#eval (Inline.string "hi").string?` and the reply `some "hi"`; on "line" (39.32 s) `#eval Inline.lineBreak.string?` and `none`.

---

## S4. Functions without names, and namespaces (~4.1 min) *[§1.8.7, §1.8.8, §1.8.10, §1.8.11]*

**S4.1: Functions without names**
- `fun`, a parameter, a double arrow and the body make a function as an expression:
  ```lean
  #check fun x => x + 1
  #check fun (x : Int) => x + 1
  #check fun {α : Type} (x : α) => x
  ```
  Lean says `fun x => x + 1 : Nat → Nat`, `fun x => x + 1 : Int → Int` and `fun {α} x => x : {α : Type} → α → α`.
- Parameter types go in parentheses, as with `def`, and implicit ones in curly braces.
- These are lambda expressions, after the Greek letter λ; Lean accepts `λ` too, but `fun` is usual.

*Voiceover (recorded, F24, 30.16 s; cues s1 2.16 · s2 14.56 · s3 20.64):*
> Functions don't need names. {s1} Write fun, a parameter, a double arrow, and the body, and you have a function as an expression: fun x, to x plus one. Lean says its type is Nat arrow Nat. {s2} Parameter types go in parentheses, just as with def, and implicit ones in curly braces. {s3} These are called lambda expressions, after the Greek letter lambda that mathematicians use for them. Lean accepts the lambda too, but fun is what you'll usually see.

*Animation, slide S4-1 · Functions without names*
- **The device: the press's nameplate unscrewed (callback S0-2).** On "names." (1.20 s) the `add1` press from S0-2 stands at the left, its blue nameplate on.
- s1 (2.16 s): on "fun," (2.56 s) the nameplate's four screws turn out; on "body," (5.36 s) the plate lifts off and drifts away. On "expression:" (7.64 s) a blank plate takes its place, engraved `fun x => x + 1`; on "Nat." (13.60 s) the code card's first line and its reply `fun x => x + 1 : Nat → Nat`, while a sheet `7` passes through the press once and comes out `8`: it still works.
- s2 (14.56 s): on "parentheses," (15.84 s) the second line and its reply `fun x => x + 1 : Int → Int`; on "curly" (19.28 s) the third and its reply `fun {α} x => x : {α : Type} → α → α`.
- s3 (20.64 s): on "lambda" (21.28 s) a large blue `λ` sort sets in below the card; on "accepts" (26.52 s) it slides into a compartment beside a `fun` logotype: *Lean accepts λ too*; on "usually" (29.28 s) the `fun` logotype steps forward: *but fun is usual*.

**S4.2: Patterns in fun, and def as fun**
- `fun` can take match arms directly, as `def` can. This one returns the predecessor of a number, if there is one:
  ```lean
  #check fun
    | 0 => none
    | n + 1 => some n
  ```
  Lean echoes it back with a named argument and a `match`:
  ```lean
  fun x =>
    match x with
    | 0 => none
    | n.succ => some n : Nat → Option Nat
  ```
- Much of Lean's shorthand expands into simpler forms like this, and sometimes the expansion shows through.
- Any `def` can be a name for a `fun`:
  ```lean
  def double : Nat → Nat := fun
    | 0 => 0
    | k + 1 => double k + 2
  #eval double 21
  ```
  Lean says `42`.

*Voiceover (recorded, F25, 31.12 s; cues s1 8.00 · s2 20.88):*
> fun can take match arms directly, the same way def can. This one returns the predecessor of a number, if there is one. {s1} Ask Lean for its type, and it echoes the function back with a named argument and a match expression. Much of Lean's shorthand expands into simpler forms like this, and sometimes the expansion shows through. {s2} It also means any def can be written as a name for a fun. Here, double is defined as a fun with two arms. Double twenty-one is forty-two.

*Animation, slide S4-2 · Patterns in fun, and def as fun*
- On "arms" (1.04 s) the `#check fun` card sets in; on "predecessor" (5.20 s) the arm `n + 1 => some n` lights.
- **The device: the expansion lifted out of the shadows. `curves`, the video's only one.** s1 (8.00 s): on "echoes" (9.84 s) the infoview fills with the reply, but in deep shadow, barely readable. On "named" (11.44 s) the curves effect lifts the dark tones over about 2 s: `fun x =>` and `match x with` rise into view first; on "match" (12.64 s) the arms follow, and `n.succ` lights where `n + 1` was written. On "shows" (19.52 s) the curve settles and the effect ends, the reply fully legible, with the caption *shorthand expands into simpler forms*.
- s2 (20.88 s): on "fun." (24.08 s) `def double : Nat → Nat := fun` sets in; on "arms." (27.76 s) its two arms; on "twenty-one" (29.12 s) `#eval double 21`; on "forty-two." (30.16 s) the reply `42`.

**S4.3: The centred dot**
- In `fun x => x + 1`, six characters introduce the function (`fun`, `x`, `=>`) and the body is just three.
- A centred dot inside parentheses stands for the parameter, and the parentheses mark the body: `(· + 1)` is the same function.
- Both apply like any other function:
  ```lean
  #eval (fun x => x + x) 5
  #eval (· * 2) 5
  ```
  Both give `10`.

*Voiceover (recorded, F26, 34.32 s; cues s1 10.80 · s2 23.76):*
> For tiny functions, even fun is a lot of ceremony. In fun x, to x plus one, six characters introduce the function, and the body is just three. {s1} So Lean has a shorthand. A centred dot inside parentheses stands for the parameter, and the parentheses mark the body. Open paren, dot, plus one, close paren: the same function. {s2} Both kinds apply like any other function. fun x, to x plus x, applied to five, is ten. And dot times two, applied to five, is ten as well.

*Animation, slide S4-3 · The centred dot*
- **The device: casting off, counting the sorts, then the parentheses closing on the body.** On "ceremony." (2.88 s) `fun x => x + 1` sets in large; on "six" (6.72 s) its non-space characters `f u n x = >` count off one by one in grey, 1 to 6; on "three." (9.92 s) the body's `x + 1` counts off in gold, 1 to 3.
- s1 (10.80 s): on "dot" (13.44 s) a `·` drops in over the body's `x`; on "body." (17.68 s) the six grey characters slide out sideways and are gone. On "Open" (18.56 s) a `(` sets in on the left of the body; on "close" (21.12 s) a `)` on the right: `(· + 1)`; on "same" (22.40 s) caption *the same function*.
- s2 (23.76 s): on "five," (29.04 s) `#eval (fun x => x + x) 5` sets in; on "ten." (29.92 s) its reply `10`. On "two," (31.68 s) `#eval (· * 2) 5`; on "ten" (33.44 s) its reply `10`.

**S4.4: Which parentheses, which dot?**
- The dot makes a function out of the nearest parentheses around it:
  - `(· + 5, 3)` is a function returning a pair: `fun x => (x + 5, 3) : Nat → Nat × Nat`;
  - `((· + 5), 3)` is a pair holding a function: `(fun x => x + 5, 3) : (Nat → Nat) × Nat`.
- Several dots become parameters from left to right: `(· , ·) 1 2` ⇒ `(1, ·) 2` ⇒ `(1, 2)`.

*Voiceover (recorded, F27, 33.28 s; cues s1 4.08 · s2 14.48 · s3 21.68):*
> The dot makes a function out of the nearest parentheses around it. {s1} So in open paren, dot plus five, comma three, close paren, the whole thing is the function: it takes a number, and returns a pair. {s2} Put one more pair of parentheses around dot plus five, and now it's a pair: a function, and the number three. {s3} With several dots, they become parameters from left to right. Two dots, applied to one and two: the first dot takes one, the second takes two, giving the pair one, two.

*Animation, slide S4-4 · Which parentheses, which dot?*
- On "nearest" (2.00 s) a caption across the top: *the dot makes a function of the nearest parentheses around it*.
- **The device: a light that runs out from the dot and stops at the nearest parentheses.** s1 (4.08 s): on "open" (4.96 s) `(· + 5, 3)` sets in large; on "dot" (6.16 s) the dot pulses and a blue light runs outward from it, left and right, until it meets the outer `(` and `)`; on "whole" (9.84 s) the whole expression takes a blue border. On "pair." (13.52 s) the reply `fun x => (x + 5, 3) : Nat → Nat × Nat`, caption *a function returning a pair*.
- s2 (14.48 s): on "parentheses" (15.52 s) `((· + 5), 3)` sets in below; on "dot" (16.56 s) the light runs out again and stops at the inner pair; on "pair:" (18.48 s) only `(· + 5)` takes the border, with the reply `(fun x => x + 5, 3) : (Nat → Nat) × Nat`; on "three." (20.72 s) caption *a pair holding a function*.
- s3 (21.68 s): the ladder (recurring 3): on "Two" (25.44 s) `(· , ·) 1 2`; on "first" (28.32 s) the `1` drops into the first dot: `⇒ (1, ·) 2`; on "second" (29.92 s) the `2` into the second: `⇒ (1, 2)`; on "two." (32.72 s) caption *dots fill left to right*.

**S4.5: Namespaces**
- Every name lives in a namespace, written with a dot: `List.map` and `Array.map` never clash.
- Define a name straight into a namespace, and call it with a dot from any value of that type:
  ```lean
  def Nat.double (x : Nat) : Nat := x + x
  #eval (4 : Nat).double
  ```
  Lean says `8`.
- Or put a run of definitions between `namespace` and `end`:
  ```lean
  namespace NewNamespace
  def triple (x : Nat) : Nat := 3 * x
  def quadruple (x : Nat) : Nat := 2 * x + 2 * x
  end NewNamespace
  ```
- `open … in` uses the names without the prefix for one expression or command; `open` alone does it for the rest of the file:
  ```lean
  open NewNamespace in
  #check quadruple
  ```
  Lean says `NewNamespace.quadruple (x : Nat) : Nat`.

*Voiceover (recorded, F28, 44.32 s; cues s1 10.32 · s2 22.88 · s3 33.60):*
> Every name in Lean lives in a namespace, written with a dot. List-dot-map and Array-dot-map are different names, so they never clash. {s1} You can define a name straight into a namespace. Nat-dot-double lives in Nat, and because Nat is also a type, you can call it with a dot from any Nat: four, dot double, is eight. {s2} Or put a run of definitions between namespace and end. Here, triple and quadruple both land in New-Namespace, and their full names carry its prefix. {s3} To use them without the prefix, open the namespace. Open, then in, does it for a single expression or command. Open on its own does it for the rest of the file.

*Animation, slide S4-5 · Namespaces*
- **The device: a type cabinet of labelled drawers** (*illustration*). On "namespace," (1.92 s) a cabinet stands across the top, three drawers with brass label holders: `List`, `Array`, `Nat`. On "List-dot-map" (4.72 s) the `List` drawer slides open: `map`, `length`, `head?`; on "Array-dot-map" (6.32 s) the `Array` drawer: `map`, `push`; on "clash." (9.28 s) the two `map`s light, each in its own drawer.
- s1 (10.32 s): on "Nat-dot-double" (13.36 s) `def Nat.double …` sets in, and `double` drops into the `Nat` drawer, green; on "type," (17.12 s) the `Nat` label glows teal; on "four," (20.32 s) `#eval (4 : Nat).double`; on "eight." (21.92 s) the reply `8`.
- s2 (22.88 s): on "namespace" (25.04 s) the `namespace … end` block; on "triple" (27.52 s) a fourth drawer `NewNamespace` slides in and `triple` goes into it, and on "quadruple" (28.16 s) `quadruple`; on "prefix." (32.48 s) both names show their full form, `NewNamespace.triple`, `NewNamespace.quadruple`.
- s3 (33.60 s): on "Open," (37.12 s) `open NewNamespace in` / `#check quadruple`, and the `NewNamespace` drawer pulls out onto the bench below; on "single" (39.44 s) the reply `NewNamespace.quadruple (x : Nat) : Nat`, and the drawer slides back home. On "own" (42.16 s) `open NewNamespace` alone pulls it out again, and it stays out: caption *open without in: for the rest of the file*.

**S4.6: Angle brackets**
- Structures can be built without field names: the values in angle brackets, in order, are passed to the constructor. `⟨` and `⟩` are not the less-than and greater-than signs; they're typed `\<` and `\>`.
- Like the curly-brace notation, this needs Lean to know which structure you mean:
  ```lean
  #eval ⟨1, 2⟩
  ```
  Lean says `Invalid `⟨...⟩` notation: The expected type of this term could not be determined`.
- ```lean
  #eval (⟨1, 2⟩ : Point)
  ```
  Lean says `{ x := 1.000000, y := 2.000000 }`.

*Voiceover (recorded, F29, 33.68 s; cues s1 18.00 · s2 29.36):*
> Structures can be built without field names, too. Write the values in angle brackets, in order, and Lean passes them to the constructor. Careful: these aren't the less-than and greater-than signs. They're different characters, typed with a backslash before less-than and greater-than. {s1} Like the curly-brace notation, this needs Lean to know which structure you mean. On its own, angle brackets one, two fails: the expected type couldn't be determined. {s2} Say it's a Point, and you get the point with x one and y two.

*Animation, slide S4-6 · Angle brackets*
- On "angle" (4.32 s) `⟨1, 2⟩` sets in large; on "constructor." (7.84 s) a faint lilac outline `Point.mk ▢ ▢` hovers under it, unnamed slots.
- **The device: two look-alike sorts laid over each other.** On "less-than" (10.64 s) `<1, 2>` sets in grey beside it with a small rose ✗; on "different" (13.20 s) a `⟨` sort and a `<` sort slide together and overlay, outlined in two colours that don't coincide, with their code points under them, `U+27E8` and `U+003C`; on "backslash" (14.96 s) two key captions *type `\<` and `\>`*.
- s1 (18.00 s): on "structure" (21.44 s) `#eval ⟨1, 2⟩` sets in; on "fails:" (25.68 s) the rose card prints; on "determined." (28.12 s) its reading: *which structure? Lean can't tell*.
- s2 (29.36 s): on "Point," (29.92 s) `#eval (⟨1, 2⟩ : Point)`, and the faint outline gains the label `Point.mk`; on "point" (31.12 s) the reply `{ x := 1.000000, y := 2.000000 }`; on "x" (31.84 s) `1` drops into the first slot, and on "y" (32.80 s) `2` into the second.

**S4.7: String interpolation**
- Put `s!` in front of a string, and each expression in curly braces inside it is replaced by its value, much like f-strings in Python:
  ```lean
  #eval s!"three fives is {NewNamespace.triple 5}"
  ```
  Lean says `"three fives is 15"`.
- A function can't go in:
  ```lean
  #check s!"three fives is {NewNamespace.triple}"
  ```
  Lean says `failed to synthesize instance of type class ToString (Nat → Nat)`.
- Lean keeps a lookup table of how to turn each type into text: numbers, strings and floats are in it; functions aren't. It's the same reason `#eval` can't show a function.

*Voiceover (recorded, F30, 40.80 s; cues s1 12.80 · s2 15.12 · s3 26.08):*
> Last shorthand: string interpolation. Put s-bang in front of a string, and any expression in curly braces inside it is replaced by its value, much like f-strings in Python. {s1} Three fives is fifteen. {s2} But not every value can go in. Put the function triple itself in the hole, without its argument, and Lean fails to synthesize a To-String instance for Nat arrow Nat. {s3} Lean keeps a lookup table of how to turn each type into text. Numbers, strings and floats are in it. Functions aren't: there's no standard way to write a function down as text. It's the same reason hash-eval can't show you a function.

*Animation, slide S4-7 · String interpolation*
- **The device: an open slot in a set line, filled with a sort cast to fit** (*illustration*). On "s-bang" (3.76 s) the code card sets in; on "curly" (6.96 s) the line of sorts (recurring 2) spells `three fives is ▢`, the `{…}` an open slot; on "replaced" (8.80 s) `NewNamespace.triple 5` drops below the slot and evaluates there: `⇒ 15`.
- s1 (12.80 s): on "fifteen." (13.92 s) a `15` sort is cast and drops into the slot, and the infoview reads `"three fives is 15"`.
- s2 (15.12 s): on "triple" (18.32 s) the second line, `{NewNamespace.triple}`; on "hole," (19.44 s) a blue block labelled `Nat → Nat` tries the slot and won't seat; on "fails" (21.68 s) the rose card `failed to synthesize instance of type class ToString (Nat → Nat)`.
- s3 (26.08 s): on "lookup" (26.88 s) a specimen book (*illustration*) opens beside it, a tab per type, captioned *how to turn a type into text*; on "Numbers," (30.40 s) the `Nat` tab ✓, on "strings" (31.04 s) `String` ✓, on "floats" (31.52 s) `Float` ✓; on "Functions" (32.88 s) the pages riffle looking for `Nat → Nat`, find no page, ✗.
- On "reason" (38.40 s) a banner along the bottom: *the same reason #eval can't show you a function*.

---

## S5. Wrap-up (~1.3 min) *[§1.9]*

**S5.1: Everything, in six pictures**
- **Evaluation:** replace pieces of an expression with their values, step by step, until only a value is left; names never change, they're labels for values.
- **Functions** take exactly one argument; several arguments means a function that returns a function. **Types:** every expression has one; write most of them down.
- **Data:** new types are built from constructors, which only hold data, and pattern matching takes them apart. **Strings** are UTF-8, and slices cut them without copying.
- **Recursion:** every recursive function must finish, and Lean checks that each call works on something smaller.

*Voiceover (recorded, F31, 47.76 s; cues s1 1.28 · s2 14.88 · s3 21.76 · s4 28.24 · s5 34.64 · s6 40.92):*
> So, to sum up. {s1} In Lean, computing is evaluating: you replace pieces of an expression with their values, step by step, until only a value is left. Names never change; they're labels for values. {s2} Every function takes exactly one argument. Several arguments means a function that returns a function. {s3} Every expression has a type. Write most of them down: they say what you meant, and Lean checks them. {s4} New types are built from constructors, which only hold data, and pattern matching takes them apart again. {s5} Strings are stored as U-T-F-eight, and slices let you cut them without copying. {s6} And every recursive function must finish, which Lean checks by making sure each call works on something smaller.

*Animation, slide S5-1 · Everything, in six pictures*
- **The device: six pages imposed on one sheet, each set as it is named** (*illustration*). On "up." (0.96 s) a large sheet with six empty page outlines, 3 × 2.
- s1 (1.28 s): page 1, *Evaluation*, gold: the ladder (recurring 3) `(1 + 2) * 5` ⇒ `3 * 5` ⇒ `15`, its rungs on "replace" (5.12 s), "step" (7.84 s) and "value" (9.84 s); on "labels" (13.36 s) a line under it, *names are labels for values*. s2 (14.88 s): page 2, *Functions*, blue: the press (callback S0-2) labelled `maximum`; on "Several" (18.00 s) a sheet `3` goes in, and on "returns" (20.00 s) out comes a smaller press labelled `maximum 3`.
- s3 (21.76 s): page 3, *Types*, teal: `14` with the tag `: Nat` and `"Hi"` with `: String`; on "checks" (27.20 s) a green ✓ by each. s4 (28.24 s): page 4, *Data*, lilac: the case carded `some` holding `2` (callback S0-3); on "apart" (33.44 s) the `2` lifts out, tagged `x`.
- s5 (34.64 s): page 5, *Strings*, green: the line `tortoiseshell` with the frisket over `tortoise` (callback S1-3); on "copying." (39.92 s) the sorts brighten once, unmoved.
- s6 (40.92 s): page 6, *Recursion*, grey: the cord-wound block (callback S3-6); on "smaller." (47.04 s) one turn unwinds.

**S5.2: Build it, take it apart**
- The way you write a value, `some 2`, is the way you write the pattern that takes it apart, `some x`. Knowing how to build a value means knowing how to take it apart.
- Everything in this video, from slices to the centred dot, is shorthand for those same few ideas: less to write, and the same meaning underneath.

*Voiceover (recorded, F32, 24.00 s; cues s1 5.68 · s2 14.32):*
> Notice the thread that runs through all of it. The way you write a value, some two, {s1} is the same way you write the pattern that takes it apart: some x. Knowing how to build a value means knowing how to take it apart. {s2} And everything in this video, from slices to the centred dot, is shorthand for those same few ideas. Less to write, and the same meaning underneath.

*Animation, slide S5-2 · Build it, take it apart*
- On "value," (3.68 s) a lilac sort-block reading `some 2` sets in at the left, *build* under it; on "two," (4.88 s) the `2` lights gold.
- **The device: a sort and the matrix it was cast from** (*illustration*). s1 (5.68 s): on "pattern" (7.24 s) at the right, a matrix (the mould a sort is cast in) shaped `some x`, its `x` an open cavity, *take apart* under it; on "apart:" (8.00 s) the sort turns face down and seats in the matrix exactly, the `2` filling the `x` cavity. On "Knowing" (10.40 s) the line in large type: *Knowing how to build a value means knowing how to take it apart.*
- s2 (14.32 s): on "slices" (16.24 s) a row of shorthand sorts sets left to right under the line: `.drop 6`, `{α}`, `| arms`, `let`, `fun`, `⟨1, 2⟩`, `s!"…"`; on "dot," (17.64 s) the last, `(· + 1)`, completes it. On "same" (19.60 s) the row settles down onto the sort and matrix like a strip of abbreviations over one word; on "underneath." (23.20 s) caption *less to write, the same meaning underneath*.

**S5.3: Title card**
- `#eval 1 + 2` ⇒ `3`.
- *Saying It Shorter*. *Everything evaluates.*

*Voiceover (recorded, F33, 4.96 s; cues s1 3.20):*
> Write an expression, and Lean evaluates it. {s1} Everything evaluates.

*Animation, slide S5-3 · Title card*
- On "expression," (0.72 s) `#eval 1 + 2` sets in at the centre, with faint callbacks behind it at about 20% opacity: a line of sorts under a frisket, the press, the cord-wound block; on "evaluates" (2.00 s) `⇒ 3` in gold.
- **The device: the colophon, the printer's closing mark** (*illustration*). s1 (3.20 s): on "Everything" (3.20 s) the title *Saying It Shorter* sets above; on "evaluates." (3.84 s) a small fleuron prints under the expression, and with it *Everything evaluates.* in gold.

---

## Appendix A: Facts and corrections

From the old outline's Check notes and its § 22 source-quality summary; the source's code and messages were compiled against Lean v4.36.0-rc2 when it was built. Those that bear on what is shown:
1. **The cached character count.** The source says a string is "an array of bytes paired with a cached character count". In v4.36.0-rc2, `#print String` shows only `toByteArray : ByteArray` and a proof `isValidUTF8`; any cached count lives in the runtime object and was not verified. S1.2 says only "stored as UTF-8 bytes", as the voice does, and shows no count.
2. **Forward references removed** (standalone rule): the source says string patterns use "type classes and dependent types", explained later; neither S1.4 nor S1.5 says so. It sends readers to the type-class chapter for `ToString` (S4.7), which the screen calls "a lookup table of how to turn each type into text" and stops there. The summary's pointer to *Theorem Proving in Lean 4* is not shown (S5.1, S5.3).
3. **The bytes in S1.2** are computed: `"Lean α".encode('utf-8')` is `4C 65 61 6E 20 CE B1` (α is U+03B1, two bytes). Dropping the `L` and copying the rest copies 6 bytes.
4. **The call counts in S3.1 and S3.2** are computed: naive `unzip` on n pairs makes 2ⁿ⁺¹ − 1 calls (3 pairs: 15; 4 pairs: 31; 10 pairs: 2047); with `let` it makes n + 1 (3 pairs: 4; 10 pairs: 11). The source says "exponential time", which is right.
5. **`halve 5`** ⇒ `halve 3 + 1` ⇒ `(halve 1 + 1) + 1` ⇒ `(0 + 1) + 1` ⇒ `2`, worked by hand from the definition (S3.7).
6. **"Six characters"** in S4.3 is right: `fun`, `x`, `=>` make six non-whitespace characters, and the body `x+1` three.
7. **Code points in S4.6** are computed: `⟨` is U+27E8, `⟩` U+27E9, `<` U+003C.
8. **`{α : Type}`** is 10 characters (S2.1's count).
9. **Version drift.** Messages and metavariable names (`?m.2`, `?m.3`) are exact for v4.36.0-rc2. If the video is ever rebuilt against another Lean version, the examples must be re-run before freezing the scenes.
10. **Checked Lean outputs used on screen** (Lean v4.36.0-rc2; the old deck's, unless marked *source*):
    - `#eval 1 + 2` → `3`; `#check (add1)` → `add1 : Nat → Nat` (S0.2).
    - `#eval "Hello, " ++ "world"` → `"Hello, world"`; `String.push "Hello" '!'` and `"Hello".push '!'` → `"Hello!"` (S1.1, *source*).
    - `"small tortoiseshell".drop 6 : String.Slice`, shown `tortoiseshell`; `(("small tortoiseshell".drop 6).dropEnd 5).copy` → `"tortoise"` (S1.3, *source*; the type was run for the old outline).
    - `red admira`, `butterfly`, `grayling`, `"red "` (S1.4, *source*).
    - `don't know how to synthesize implicit argument `ρ`` / `@String.dropEndWhile ?m.2 "red admiral"`; `failed to synthesize instance of type class` / `String.Slice.Pattern.BackwardPattern [12]` (S1.5, *source*, cut).
    - `#eval drop 2 [1, 2, 3, 4]` → `[3, 4]` (S2.3); `(some "salmonberry").getD ""` → `"salmonberry"`, `none.getD ""` → `""` (S2.3, *source*).
    - `#check 14` → `14 : Nat`; `#check (14 : Int)` → `14 : Int`; `Failed to infer type of binder `x`` (S2.4, *source*).
    - `Invalid match expression: This pattern contains metavariables:` / `[]` (S2.5, *source*), and the typeless `unzip` shown with it (*source*, verbatim).
    - `#eval unzip [(1, "a"), (2, "b"), (3, "c")]` → `([1, 2, 3], ["a", "b", "c"])` (S3.3).
    - `fail to show termination for sameLength` … `Could not find a decreasing measure.` (S3.5, the old deck's cut of the source's message).
    - `Invalid pattern(s): `n` is an explicit pattern variable, but it only occurs in positions that are inaccessible to pattern matching:` / `.(Nat.add 2 n)` (S3.8, *source*).
    - `some "hi"`, `none` (S3.9).
    - `fun x => x + 1 : Nat → Nat`, `fun x => x + 1 : Int → Int`, `fun {α} x => x : {α : Type} → α → α` (S4.1, *source*).
    - `fun x => match x with | 0 => none | n.succ => some n : Nat → Option Nat` (S4.2, *source*); `#eval double 21` → `42` (S4.2).
    - `#eval (fun x => x + x) 5` and `#eval (· * 2) 5` → `10` (S4.3).
    - `fun x => (x + 5, 3) : Nat → Nat × Nat`; `(fun x => x + 5, 3) : (Nat → Nat) × Nat` (S4.4); `(· , ·) 1 2`, `(1, ·) 2`, `(1, 2)` (*source*).
    - `#eval (4 : Nat).double` → `8`; `NewNamespace.quadruple (x : Nat) : Nat` (S4.5, *source*).
    - `Invalid `⟨...⟩` notation: The expected type of this term could not be determined`; `{ x := 1.000000, y := 2.000000 }` (S4.6, *source*).
    - `"three fives is 15"`; `failed to synthesize instance of type class ToString (Nat → Nat)` (S4.7, *source*).
11. **Illustrations, not from the source.** Each is labelled where it could be mistaken for data: the hellbox (S0.1); the platen press (S0.2, S4.1, S5.1); the compositor's cases (S0.3, S5.1); the brayer and job ticket (S0.4); the sorts, composing sticks and frisket (S1, S4.7, S5.1, S5.3); the proof impression (S1.3); the samples, logotypes and gauge (S1.4, S1.5); the proofreader's caret and *wf* mark (S1.5); the dotted ghost (S2.1); the quoins (S2.2); the brass rule (S2.3); the standing-type block and impressions (S3.2); the galleys (S3.3); the copy spike (S3.4); the parcel and threads (S3.5); the page cord (S3.6, S3.8, S5.1); the margin slugs (S3.7); the cabinet (S4.5); the overlaid sorts (S4.6); the slot and specimen book (S4.7); the imposed sheet (S5.1); the sort and matrix (S5.2); the fleuron (S5.3).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied hash-eval, U-T-F-eight, so-far, from-Option, drop-End-While, drop-While, is-Alpha, To-String and New-Namespace; the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `#eval` | "Hash-eval", "hash-eval" | F02, F30 |
| `add1` | "add-one" | F02 |
| `Nat → Nat` | "Nat arrow Nat" | F02, F24, F30 |
| `Point.mk` | "Point-dot-mk" | F03 |
| `α` | "alpha" | F03, F10, F11 |
| UTF-8 | "U-T-F-eight" | F06, F31 |
| `String.push` | "String-dot-push"; `"Hello".push '!'`: "Hello, dot push, exclamation mark" | F05 |
| `String.Slice` | "String-dot-Slice" | F07 |
| `dropWhile`, `dropEndWhile` | "drop-While", "drop-End-While" | F08 |
| `Char.isAlpha` | "Char-dot-is-Alpha" | F08 |
| `ρ` | "rho" | F09 |
| `:=` | "colon-equals" | F11 |
| `fromOption` | "from-Option" | F12 |
| `Option.getD` | "Option-dot-get-D" | F12 |
| `id` | "id's" (as a word) | F13 |
| `soFar` | "so-far" | F18 |
| `xs'` | "xs-prime" | F19 |
| `Inline.string` | "Inline-dot-string" | F23 |
| `fun x => x + 1` | "fun x, to x plus one" | F24, F26 |
| `(· + 1)` | "Open paren, dot, plus one, close paren" | F26 |
| `·` | "centred dot", "dot" | F01, F26, F27, F32 |
| `List.map`, `Array.map`, `Nat.double` | "List-dot-map", "Array-dot-map", "Nat-dot-double" | F28 |
| `NewNamespace` | "New-Namespace" | F28 |
| `⟨`, `⟩` | "angle brackets"; typed "with a backslash before less-than and greater-than" | F29 |
| `s!` | "s-bang" | F30 |
| `ToString` | "To-String" | F30 |

## Appendix C: Build plan

A Remotion project in `products/everything-evaluates/part4/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/every-time-round/video/` (the current Remotion kit): `package.json`, the Remotion config, `src/kit.tsx` (palette `C`, `secF`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Num`, `Ring`), `src/lib.tsx`, `src/chrome.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx`/`Root.tsx`/`index.ts`, `timeline.mjs`, and `tools/` (timing, `stills.mjs`, `frame.mjs`, `meta.mjs`). Set this series' palette (values gold, types teal, constructors and keywords lilac, functions and commands blue, errors rose, checked answers green, unknowns grey; the ring amber), as in *Visual language*.
2. **Replace `creusot.tsx` with `lean.tsx`,** ported from the Lean kit in `storyboard/draw.js` (from about line 608): the token colouring (`KW`, `TOK`, `lc`), the code panel (`codeL`, with line highlights `hi`), the infoview (`info`, *Lean says*), the "Lean says no" card (`nope`, message plus plain reading), the rewrite ladder (`rung`, `ladder`, with the ⟦…⟧ glow) and the type tag (`ttag`). Write `motifs.tsx` for the recurring line of sorts (`Sorts`: one sort per character, the `α` sort wider, an optional CSS-3D tilt to show feet; `Frisket`: two green edges with `from`/`to` keyed to times) and for the print-shop pieces reused as callbacks (the press, the compositor's case, the cord-wound block). The countdown ring is the kit's `Ring`.
3. **Audio.** Copy `deck/audio/F01.mp3 … F33.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 33 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F33`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'9.56s'`, the word's start as written in this outline); a helper `at('slides', 9.56)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
5. **The pause.** F21 has one 4.0 s gap, at 4.519 s for 3.997 s. The countdown ring runs exactly over the gap; every other element in the scene is frozen for its duration, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, applied through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window: `whiteBalance` (S2-4, F13, on the lifted `14` and its tag only, 31.20–35.20 s, warm → cool → warm), `checkerboard` (S2-5, F14, masked to the holes in the typeless `unzip`, 34.80–38.00 s), `starburst` (S3-1, F15, centred on the call tree's root, 30.72–32.80 s), `lightTrail` (S3-4, F18, on the moving entry only, 20.40–25.00 s), `vignette` (S3-9, F23, whole frame, centred on the `string` constructor, 12.08–14.88 s), `curves` (S4-2, F25, on the infoview only, 9.84–19.92 s, the lift itself over 11.44–13.50 s). **Their parameters are unchecked;** read each `.d.ts` before building. Expected handling: `checkerboard` is generated, so render it on its own layer and mask it to the holes; `starburst` needs its centre set at the root node; `lightTrail` needs the moving element alone on its layer so the trail follows only it; `whiteBalance` is animated by its temperature parameter. Test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during the gap, the top-right corner clear while the ring is up, no series line); then render to `out/saying-it-shorter.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 19:03.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Saying It Shorter*, the old deck's title, kept: the recorded F04 is that title slide, and the voice's closing line, "Less to write, and the same meaning underneath" (F32), is its thesis. The old title card's subtitle *shorthand in Lean, and when to use it* stays.
- **Recorded lines that break a rule:** none. F01 ("This video is about that kind of shorthand") and F32 ("everything in this video") refer only to this video. F02 and F03 are phrased as a refresher of the basics, not of another video. F29's "Like the curly-brace notation" and F30's "the same reason hash-eval can't show you a function" state facts about Lean, not pointers to other material. The voice names no person and no source; "mathematicians" (F24) is a role and Python (F30) a language.
- **On screen versus the old reveal.js deck:**
  - No series line anywhere: the old deck's "Programming in Lean · video 4 of 4" is dropped; the title card says only *Saying It Shorter*.
  - The old tile rows become a line of sorts, and the old green slice brackets a frisket (recurring 2). The old "lift the window out" arrow for `copy` (F07) becomes a proof pulled through the frisket.
  - The old bead-strings for `n + 1` and `n + 2` (F20, F22) and the old bead-string card in the wrap-up become page cord wound round a block, one turn per successor; the old "n then + 2 ✗" drawing becomes a sealed `Nat.add 2 n` block. The successor frames of earlier videos (a frame fitted round a panel per numeral) are avoided.
  - The old pattern stencils (the wrap-up's `some x` stencil, F31, F32) become the matrix a sort is cast in. The old green stamps ("same meaning, less to write", "same function") are dropped, to keep clear of the *VERIFIED* stamp of earlier videos.
  - The old function machines (`add1`, `maximum`) become a platen press with one feed slot; S4.1 unscrews its nameplate (callback S0-2).
  - The old namespace folders (F28) become the drawers of a type cabinet. *ML in the Large* drew a cabinet of file drawers for COBOL's files; here the drawers are a type cabinet's, and the device is a drawer pulled onto the bench for one command (`open … in`).
  - The old numbered reasons and rule card (F14) keep their wording; the new idea on that slide is the checkerboard holes where types should be.
  - S0.1's two equivalent programs are made shorter by dropping pieces into a hellbox, rather than by an arrow between two panels.
  - The old shorthand chips (F32) gain `.drop 6`, so the row runs "from slices to the centred dot" as the voice says; the chips are drawn as sorts, not status chips.
  - S1.2's byte ruler and the old "drop the L" row are kept as facts; the resetting of the sorts is labelled an illustration of the copy.
  - S4.6 adds the code points `U+27E8` and `U+003C` under the overlaid sorts, computed (Appendix A.7), to show that the characters differ.
  - S2.1 adds a count, *10 characters you didn't write*, computed (Appendix A.8).
- **Snippets not in the old deck:** the typeless `unzip` in S2.5 is the source's own, verbatim (the old deck showed only `def unzip pairs := …`). No other Lean on screen is new.
- **Heavy effects.** All six were allotted to this video; none is used elsewhere in it, and each sits where its meaning is the slide's idea: `whiteBalance` the same literal read as two types, `checkerboard` the holes Lean couldn't fill, `starburst` the call count past drawing, `lightTrail` the order reversing as entries move, `vignette` the one constructor that matters, `curves` the expansion showing through.
- **Build deviations (Remotion build, 2026-12-10).** The scenes follow this outline; where the build differs:
  - Print-shop pieces are local to this video (`video/src/motifs.tsx`: sorts, stick, frisket, gauge, press, case, cord block, ladder); no kit file was changed.
  - F03: a `Prod.mk` case holds the pair `("five", 5)`; each phase stays up until the next one sets in, so the slide is never empty between cues.
  - F11: the three `length` formes are stacked vertically (side by side they were too small to read), with the quoins at their right.
  - F12: the brass rule is drawn per row, under each arm's comma, rather than as one rule across the card.
  - F13: the `whiteBalance` light falls on a light paper panel carrying `14` and its tag, so the warm/cool shift reads; the rows stay up until 29.70 s, with a caption at s4 (*even when Lean finds a type, it may not be the one you meant*).
  - F14: the holes open in the typeless `unzip` by pushing the following tokens right; the checkerboard is masked to those holes only.
  - F15: the starburst fans downward from the tree's root inside an elliptical mask, behind the tree and clear of the code card.
  - F19: the drop card stays until 15.60 s; on the comma version, colour-coded boxes on `xs`/`ys` and their patterns replace the two green threads (threads crossed the code).
  - F22: the long `Invalid pattern(s)` message is wrapped onto four lines.
  - F25: the `curves` lift is applied to a hand-built copy of the infoview (so the effect has a DOM to work on); the arms brighten from 12.64 s by opacity.
  - F29: the constructor outline starts unnamed and gains `Point.mk` when the voice names it.
  - F30: the `Nat → Nat` block rests under the hole after bouncing off it, rather than above the line.
  - F31: the small press born from `maximum` carries no nameplate (too small for legible type); its name `maximum 3` is set beneath it. Small captions were added on pages 2, 4, 5 and 6.
  - A few short captions not in the outline were added where a slide would otherwise be silent on screen (F05, F06, F28, F30).

## Appendix E: Coverage

| Frame | Slide | Old beat ids (`frames.js` `b`) | Source sections |
|---|---|---|---|
| F01 | S0.1 | 16.hook | §1.8.2, §1.8.7 |
| F02 | S0.2 | 16.recap | §1.1, §1.3 |
| F03 | S0.3 | 16.recap | §1.4, §1.5, §1.6 |
| F04 | S0.4 | 16.map | — |
| F05 | S1.1 | 15.1 | §1.7 |
| F06 | S1.2 | 15.2 | §1.7.1 |
| F07 | S1.3 | 15.3 | §1.7.1 |
| F08 | S1.4 | 15.4 | §1.7.2 |
| F09 | S1.5 | 15.5 | §1.7.3 |
| F10 | S2.1 | 16.1 | §1.8.1 |
| F11 | S2.2 | 16.2 | §1.8.2 |
| F12 | S2.3 | 16.3 | §1.8.2 |
| F13 | S2.4 | 16.4 | §1.8.4 |
| F14 | S2.5 | 16.5 | §1.8.4 |
| F15 | S3.1 | 17.1 | §1.8.3 |
| F16 | S3.2 | 17.2 | §1.8.3 |
| F17 | S3.3 | 17.3 | §1.8.3 |
| F18 | S3.4 | 17.4 | §1.8.3 |
| F19 | S3.5 | 17.5 | §1.8.5 |
| F20 | S3.6 | 17.6 | §1.8.6 |
| F21 | S3.7 | 17.pause | §1.8.6 |
| F22 | S3.8 | 17.6b | §1.8.6 |
| F23 | S3.9 | 17.7 | §1.8.9 |
| F24 | S4.1 | 18.1 | §1.8.7 |
| F25 | S4.2 | 18.2 | §1.8.7 |
| F26 | S4.3 | 18.3 | §1.8.7 |
| F27 | S4.4 | 18.4 | §1.8.7 |
| F28 | S4.5 | 18.5 | §1.8.8 |
| F29 | S4.6 | 18.6 | §1.8.10 |
| F30 | S4.7 | 18.7 | §1.8.11 |
| F31 | S5.1 | 19.1 | §1.9.1–§1.9.6 |
| F32 | S5.2 | 19.2 | §1.9.4 |
| F33 | S5.3 | end | — |

Not used, as in the old outline: the cached character count (Appendix A.1); the source's pointers to type classes, dependent types and later chapters; the summary's pointer to *Theorem Proving in Lean 4*.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the Lean code card, the line of sorts and its frisket, the rewrite ladder, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | the pieces a short form doesn't need dropped into a hellbox | — |
| S0-2 | a platen press with one feed slot: 7 in, 8 out | — |
| S0-3 | compositor's cases with a constructor's label card and compartments | — |
| S0-4 | a brayer inking the title; a job ticket filled line by line | — |
| S1-1 | one composing stick emptied into another; a single sort dropped at the end | — |
| S1-2 | the line tilted to show bytes on the sorts' feet; resetting versus a frisket edge | — |
| S1-3 | a proof pulled through the frisket: only the window prints | — |
| S1-4 | a sample sort, a logotype and a gauge run along the line, the edge following | — |
| S1-5 | proofreader's marks: a caret for the missing pattern, *wf* for `[12]` (callback S1-4) | — |
| S2-1 | the declaration lifted out and a dotted ghost of it put back by Lean | — |
| S2-2 | the type moved right of the colon; three formes locked with quoins | — |
| S2-3 | the arms as a ruled table, a brass rule sliding to the matching row | — |
| S2-4 | the same `14` under warm (`Nat`) and cool (`Int`) light | `whiteBalance` |
| S2-5 | checkerboard holes where the types of `unzip` should be | `checkerboard` |
| S3-1 | the naive call tree doubling, bursting at ten pairs | `starburst` |
| S3-2 | standing type: one block, two impressions (callback S3-1's tree) | — |
| S3-3 | two galleys taking the numbers and the letters | — |
| S3-4 | entries hopping onto a copy spike, landing reversed | `lightTrail` |
| S3-5 | a tied parcel hiding the link to `xs`; two open threads instead | — |
| S3-6 | page cord wound round a block, one turn per successor | — |
| S3-7 | the ladder, each `+ 1` set aside as a margin slug (pause ring) | — |
| S3-8 | the cord unwound from `n + 2`; a sealed `Nat.add 2 n` with no end to pull (callback S3-6) | — |
| S3-9 | the frame closing in on `Inline.string`; an arc for `_` | `vignette` |
| S4-1 | the press's nameplate unscrewed, the press still working (callback S0-2) | — |
| S4-2 | the expansion lifted out of the shadows | `curves` |
| S4-3 | casting off: six characters counted and slid away, parentheses closing on the body | — |
| S4-4 | a light running out from the dot and stopping at the nearest parentheses | — |
| S4-5 | a type cabinet: drawers per namespace, one pulled onto the bench by `open … in` | — |
| S4-6 | two look-alike sorts overlaid, not coinciding, with their code points | — |
| S4-7 | an open slot in a set line filled by a cast sort; a specimen book with no page for functions | — |
| S5-1 | six pages imposed on one sheet (callbacks S0-2, S0-3, S1-3, S3-6) | — |
| S5-2 | a sort seating in the matrix it was cast from; a row of shorthand sorts | — |
| S5-3 | the colophon: a fleuron under `#eval 1 + 2 ⇒ 3` | — |
