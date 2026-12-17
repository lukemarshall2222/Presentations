# Reading the Logic *(working title)*
### How a line of WhyML specification is built: words, operators and their strengths, types, terms and formulas, collections, values from the past, the connectives that steer a proof, and matching

*An outline for Part 5 of the Why3 guide series, from `material/Why3-docs.pdf` (Why3 1.9.0), PDF pp. 67–74 (§6.1–6.3, with one line from p. 74 on program `&&` and `||`). A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, eleven_multilingual_v2 for experiments and eleven_v4 for the final.*

- **It is standalone.** It never says "the manual", "the documentation", "this chapter", a section, figure or page number, or names a person, publication or event. It never refers to another video. Anything leaned on from elsewhere (what a goal is, what splitting does) is re-taught in one line.
- **The promise.** One dense specification is put on screen at the start. By the end every symbol in it has been explained and the whole line is read aloud in plain words. That is the thesis: WhyML's logic reads like mathematics, and about a dozen rules decide how any line groups and what it means.
- **Short gaps between scenes:** about 0.6 s, with no end holds. There are three pause beats (S1-6, S3-4, S5-2), each with the 4-second countdown ring. During a countdown only the question shows and nothing moves.
- **One animation per slide, written under its beat (*Animation, slide Sx-y*), and no device twice.** Each animation shows what the narration is on: one moving idea per slide, moving only while the narration is on it. Invented code is tagged *illustration*; code copied from the source is shown exactly.
- **Recurring elements:**
  - **The reading line**: the `bump` specification from S0-1, every token underlined in amber (*unread*). It returns as a callback in S5-4, where `old a[result]` is decoded, and in S8-1, where every underline has turned green.
  - **The series status chip**: green ✓ for *accepted*, red ✗ for *rejected*, amber ? for *warning*, used on syntax that Why3 accepts or refuses.
  - The countdown ring.
- **Heavy effects, each used once and for one meaning:**
  - `lightning`: a tight operator `!` striking its operand before anything else can bind (S1-8).
  - `skew`: the ML habit `'a list` slanting over and righting itself as `list 'a` (S2-1).
  - `grayscale`: a mutable array drained to a grey, read-only snapshot `{array int}` (S2-2).
  - `evolve`: a function literal growing into the if-chain it stands for (S4-3).
  - `vibrance`: the present state in full colour beside the faded pre-state that `old` reads from (S5-1).
  - `contrast`: an `old` that refers to nothing fading out of the formula when Why3 ignores it (S5-4).

  All six are in this series' allotment for Part 5. In the ledger, `lightning`, `skew`, `grayscale`, `vibrance` and `contrast` have 10 uses each and `evolve` 10. None of the related outlines grepped (Appendix D) uses `vibrance` for state or `evolve` for a literal.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 16 min. 9 sections, 32 beats, about 12,500 characters of narration at about 13.5 characters a second (≈ 15:30), plus three 4 s pauses and ≈ 0.6 s gaps. Real eleven_v4 runs have come in 10–25 % under such estimates, so expect 13–15 min. |
| **Assumed audience** | A programmer who has met a functional language or at least `if`/`let`/`match` somewhere, knows what a pre- and postcondition are, and has seen a few lines of WhyML but finds its specifications hard to read. No logic beyond "and, or, not, implies, for all". |
| **Thesis** | A WhyML specification is built from a small set of rules: how words are spelled, how operators get their strength from their characters, how types are written, how terms and formulas mix, how brackets and literals denote values, how `old` and `at` look into the past, how four connectives steer the proof, and how patterns must cover every case. Learn them and any line can be read. |
| **One-line close** | "Every symbol on that line followed a rule, and now you can read it." |

**Terminology.** Each term is said once, where it first appears, with its definition on screen:
- **WhyML** (Why3's language for programs and their specifications), **lexeme**, **identifier**, **qualifier**, **scope**.
- **Infix / prefix / tight operator**, **precedence group**, **associativity**, **chaining**.
- **Term**, **formula**, **mapping** (a pure function value).
- **Snapshot type**, **ghost value**.
- **Pre-state**, **label**, **attribute**, **location**.
- **Goal**, **premise**, **split**, **side condition**.

### Notation on screen
- WhyML code in JetBrains Mono, at most 12 lines at a time, in the series' dark board.
- `->`, `/\`, `\/`, `<>`, `<->` stay as written inside code. Prose and labels use ≤ ≥ ≠ and ⇒.
- Group colours for operator characters, used from S1-5 to S3-6: group 1 teal, group 2 blue, group 3 violet, group 4 orange. Tight operators get a white outline.
- "Why3" is always written Why3. WhyML is spoken "Why M L".

---

## 1. Opening (2 beats, ≈ 0:55)

### S0-1 One line to read *(≈ 30 s)*
**VO:** "Here is a specification written in WhyML, the language Why3 uses for programs and the claims made about them. A function called bump takes an array of integers. It needs the array to be non-empty. It promises that the result is a valid index, that the cell at that index went up by one, and that every other cell stayed the same. At least, that is what it says. The goal of this video is that you can read every symbol of it yourself."

*Animation, slide S0-1.* The `bump` specification (tagged *illustration*; body elided as `= ...`) types itself onto the board:
```
let bump (a: array int) : int
  requires { length a > 0 }
  ensures  { 0 <= result < length a }
  ensures  { a[result] = old a[result] + 1 }
  ensures  { forall j. 0 <= j < length a -> j <> result -> a[j] = old a[j] }
= ...
```
As the line completes, a thin amber underline slides beneath every token (a small amber tally in the corner counts them: *68 unread*). On "non-empty" the `requires` line brightens, on "valid index" the first `ensures`, on "went up by one" the second, on "stayed the same" the third. This is **the reading line**, which stays in the top strip, shrunk, until S0-2 lifts it.

### S0-2 Four layers *(≈ 25 s)*
**VO:** "Reading it takes four layers. First the words: how names, numbers and operators are spelled. Then the types. Then the terms and formulas built from them, and which operator binds tighter than which. And last the meaning: looking into the past, the connectives that steer a proof, and patterns."

*Animation, slide S0-2.* Four horizontal rails slide in under the reading line, labelled *words*, *types*, *terms*, *meaning*. As each layer is named, the tokens that belong to it drop from the line onto its rail like letters falling onto a type rack: `bump`, `a`, `0`, `1`, `->` onto *words*; `array int`, `int` onto *types*; `0 <= result < length a`, `a[j]` onto *terms*; `old`, `forall`, `->` onto *meaning*. The rails stay labelled; the tokens float back up.

---

## 2. Words (9 beats, ≈ 4:35)

### S1-1 Blanks and comments *(≈ 25 s)*
**VO:** "Start with the words. Spaces, tabs and line breaks only separate them. Comments open with a bracket and a star and close with a star and a bracket, and they nest: a comment inside a comment is fine. One trap: a bracket, a star and a bracket with nothing between does not open a comment. That is the multiplication operator, named in brackets."

*Animation, slide S1-1.* A line `(* outer (* inner *) still outer *) x` appears. Arcs, like an editor's bracket matching, spring from each `(*` to its partner `*)`: the inner arc first, nested under the outer one. The whole span greys as *comment*; `x` stays bright. Then `(*)` appears alone: an arc starts from it, finds no partner, and retracts. The three characters snap together into one violet chip labelled *operator: multiplication* with a green ✓.

### S1-2 Numbers and strings *(≈ 40 s)*
**VO:** "Numbers can be written in four bases. Two hundred and fifty-five is two-five-five, or zero-x-F-F in hexadecimal, zero-o-three-seven-seven in octal, or zero-b and eight ones in binary, and underscores may group the digits. Every integer and real constant is exact, with no size limit. Reals are written with a point or an exponent, and can even be hexadecimal, with the exponent still written in decimal. Strings sit in double quotes, with backslash escapes for a quote, a backslash, a newline, a tab, or a character code. A backslash at the end of a line continues the string, and any other escape is an error."

*Animation, slide S1-2.* A **decoder strip**: literals on the upper track, their values on the lower, a small arrow between. `255`, `0xFF`, `0o377`, `0b1111_1111` each slide in and decode to the same lower value **255**. The four arrows converge on it (checked in `check/part5-meaning.py`). `1_000_000` decodes to *one million*. `2.5`, `1e3` and `0x1.8p3` appear on the upper track, the last with its `p3` underlined and a tag *exponent written in decimal*. Then `"a\tb"`: the `\t` pair collapses into a visible tab gap on the lower track. `"say \"hi\""` decodes its quotes. `"\q"` turns red with ✗ *unknown escape: parse error*.

### S1-3 Three kinds of name *(≈ 35 s)*
**VO:** "Names are made of letters, digits, underscores and primes, and the first character decides the kind. A lowercase letter or an underscore starts an ordinary name, for values, functions and types. An uppercase letter starts a constructor or a module. A prime followed by a lowercase letter is a type variable. One shape is reserved: a prime followed by a letter in the middle of a name, as in int-thirty-two prime max. Only Why3 creates those."

*Animation, slide S1-3.* Three chutes at the bottom of the board, labelled *lowercase or _*, *Uppercase*, *'prime*. Names drop from the top one at a time and fall into their chute by their first character: `length`, `_tmp`, `x1'` into the first; `Cons`, `Some`, `Map` into the second; `'a`, `'b` into the third. A lone `_` hovers and drops nowhere (*not a name on its own*). Finally `int32'max` falls toward the first chute and is turned away by a gate marked *reserved for Why3*, with the prime-then-letter pair highlighted in amber.

### S1-4 Qualified names and local opening *(≈ 30 s)*
**VO:** "Names live in scopes, and a dotted prefix reaches into one without importing it: Map dot S dot get means the get inside S inside Map. Put the prefix before a bracket and the whole bracketed expression is read with that scope opened, so Map dot S, bracket, get m i, finds get directly. When the expression already has its own brackets or braces, as a record does, the extra brackets can go."

*Animation, slide S1-4.* `Map.S.get` is drawn as a corridor of doorways. A door marked `Map` opens onto a room with a door marked `S`, which opens onto a room where `get` stands on a plinth. The camera walks through and back. Then `Map.S.(get m i)`: the corridor stays shut, but the bracket pair becomes a window into the `S` room, through which `get` is seen and lit. Last, `M.{ x = 1; y = 2 }`: the braces themselves serve as the window, and a ghost pair of round brackets fades away (*not needed*).

### S1-5 Operators get their strength from their characters *(≈ 45 s)*
**VO:** "Operators are not a fixed list. You build them from symbol characters, which come in four groups: comparison characters like equals, less-than and greater-than; plus and minus; star, slash, backslash and percent; and the rest, such as dot, at, bang and bar. An operator belongs to the lowest group among its characters, and a higher group binds tighter. So dot-star-dot is group three, while dash-greater-dash contains a greater-than, which makes it group one, and the weakest. A prime may end any operator."

*Animation, slide S1-5.* A printer's **type case** with four drawers, numbered and coloured: drawer 1 `= < > ~` (teal), drawer 2 `+ -` (blue), drawer 3 `* / \ %` (violet), drawer 4 `! $ & ? @ ^ . : | #` (orange). On "build them", characters fly out of the drawers to compose `.*.`: two orange dots and a violet star. Its badge reads the lowest drawer number among its pieces, **3**. Then `->-` composes from blue, teal and blue, and its badge drops to **1** because of the teal `>`. A strength bar beside each badge shows 3 longer than 1. On "prime", a `'` clicks onto the end of `+` (`+'`, still group 2). The rule is checked on all 8,420 operators of up to three characters in `check/part5-parse.py`.

### S1-6 Pause: four new operators *(question + 4 s countdown, ≈ 20 s)*
**VO:** "Your turn. Here are four operators: star-star, plus-dot, angle-plus-angle, and at-at. Which group is each in? And how does a, angle-plus-angle, b, plus-dot, c, star-star, d group? Pause the video and try it."

*Animation, slide S1-6.* The four operators sit on blank badges, `**`, `+.`, `<+>`, `@@`, above the expression `a <+> b +. c ** d`. The type case from S1-5 is shown small and still, as the reference. Countdown ring. Nothing moves.

### S1-7 Answer: tightest first *(≈ 30 s)*
**VO:** "Star-star has only group-three characters, so it is group three. Plus-dot has a plus, so group two. Angle-plus-angle has angle brackets, so group one. At-at is all group four. In the expression, star-star binds first, then plus-dot, then angle-plus-angle last: a, angle-plus-angle, the whole of b plus-dot c star-star d."

*Animation, slide S1-7.* The badges fill in, **3**, **2**, **1**, **4**, in their drawer colours, with a green ✓. In the expression, brackets grow outward like rings in water. The first ring closes tight around `c ** d` (violet), the second around `b +. (…)` (blue), the widest around everything right of `<+>` (teal), giving `a <+> (b +. (c ** d))`, which `check/part5-parse.py` prints.

### S1-8 Prefix and tight operators *(≈ 35 s)*
**VO:** "Used in front of a term, any of these operators is a prefix operator, and prefix operators bind tighter than every infix one. Operators that start with a bang or a question mark go further. These tight operators bind tighter even than applying a function, so inv bang x needs no brackets. That is why minus p dot x negates the field x of p, while bang p dot x takes the field x of the record that p holds."

*Animation, slide S1-8.* `inv !x` sits on the board. On "tight", a **`lightning`** bolt strikes from the `!` into `x`, welding them into one white-outlined unit before `inv` can reach it; `inv` then applies to the welded `(!x)`. Below, `- p.x` and `!p.x` are side by side. On the left, `p.x` joins first by plain field access and the `-` attaches to the pair. On the right, the bolt strikes again from `!` to `p` alone, and `.x` attaches to the result. Captions: *negate the field* / *field of the record p holds*. This is the only use of `lightning`.

### S1-9 Attributes and locations *(≈ 25 s)*
**VO:** "Any name, term or expression can also carry a tag. An attribute is free text in square brackets after an at sign, on one line. A location, written with a hash, names a file, a line, and the first and last character. These change nothing about the meaning. They are notes for Why3's tools, such as which goals to split or where an error should point."

*Animation, slide S1-9.* A term `x + y` gets a paper tag pinned to it on a short string: `[@my note]`. Below it, a code listing with a line-number gutter: `[# "bump.mlw" 4 12 30]` drops a map pin onto line 4, and a highlight spans characters 12 to 30. The pin's tooltip reads *file, line, first char, last char*. A small balance next to the term shows the same weight with and without the tag (*same meaning*).

---

## 3. Types (2 beats, ≈ 1:05)

### S2-1 Types are written the other way round *(≈ 40 s)*
**VO:** "Types follow the ML family, with polymorphic types, variants, and records that may have mutable fields, but one habit must change. The type constructor comes first: a list of 'a is written list 'a, and an array of integers, array int. The built-in types are int, mathematical integers with no size limit, real, bool, tuples, the empty tuple called unit, and arrows for functions, which group to the right: int arrow int arrow bool is int arrow, then int arrow bool."

*Animation, slide S2-1.* `'a list` is typed in the ML style. On "must change", **`skew`** tilts it hard to one side, as if read in a mirror held at an angle. It rights itself as `list 'a` with a green ✓, while the old form, slanted, gets a red ✗ and drops away. Then the built-ins line up as tiles: `int` (with a tag *no size limit*), `real`, `bool`, `(int, bool)`, `()` = `unit`. Last, `int -> int -> bool` gets a bracket that grows round its right half: `int -> (int -> bool)`. This is the only use of `skew`.

### S2-2 Snapshots *(≈ 30 s)*
**VO:** "One type form exists only in WhyML: a type in curly braces, a snapshot. A snapshot of an array is a frozen copy that can be read but never written, the type of ghost values that pure logic produces inside a program. For a type that cannot change anyway, the snapshot is the type itself. And a function that wants a mutable array will still accept a snapshot, as long as it does not modify it."

*Animation, slide S2-2.* A coloured array of integers, `a : array int`. On "frozen", **`grayscale`** drains its colour cell by cell and its type label changes to `{array int}`. A read `a[42]` reaches in and comes back with a value (✓). A write `a[42] <- 0` reaches in and is stopped with a red ✗. A small pair of labels below: `{int}` = `int`, `{list 'a}` = `list 'a` (*nothing to freeze*). On the last sentence, a function card `sum (a: array int)` with a tag *reads only* accepts the grey array with ✓. This is the only use of `grayscale`.

---

## 4. Terms and formulas (6 beats, ≈ 3:00)

### S3-1 Terms and formulas mix *(≈ 25 s)*
**VO:** "The logical part of a WhyML file, meaning contracts, assertions, definitions, axioms and lemmas, is made of terms. A term of type bool is a formula. Inside, Why3 still tells proper formulas, built from predicates, connectives and quantifiers, apart from Boolean values. But the syntax does not care, and Why3 converts between the two for you."

*Animation, slide S3-1.* Two figures stand at a doorway. One wears a hat labelled *formula*, carrying `forall i. 0 <= i -> p i`. The other wears a hat labelled *bool value*, carrying `is_empty s`, a function returning `bool`. A sign over the door reads *term of type bool*. Both walk through, and on "converts" their hats swap back and forth once before they settle, both through the door with a green ✓.

### S3-2 What a term can be *(≈ 30 s)*
**VO:** "Terms include constants and names, records and record updates, field access, casts to a type, tuples, and quantifiers over typed variables, which may carry trigger hints for the provers in square brackets. Functions are applied by plain juxtaposition, one argument after another, f x y. But a function can't be left half-applied: f x on its own, when f needs two arguments, is rejected when types are checked."

*Animation, slide S3-2.* A specimen cabinet of labelled drawers, each sliding open on its word:
- `{ x = 1; y = 2 }` (*record*);
- `{ r with x = 3 }` (*update*);
- `r.x` (*field*);
- `(t : int)` (*cast*);
- `(a, b)` (*tuple*);
- `forall i: int, j. P i j` (*quantifier*), with a faint `[ f i ]` tag (*trigger*).

The last drawer holds `f x y`, which slides out whole with ✓. Then `f x` is pulled out alone, and the drawer refuses to close on it: red ✗ *partial application*.

### S3-3 Who binds tighter *(≈ 50 s)*
**VO:** "When a line mixes operators, a fixed order decides the grouping. From loosest to tightest: if and let; attributes; type casts; implication, equivalence, by and so; the ors; the ands; not; then group-one operators such as equals and less-than; then old and at; then groups two, three and four; prefix operators; function application; brackets; and tightest of all, the tight operators. Groups two to four group to the left. Group one groups to the right, and it chains."

*Animation, slide S3-3.* The table stands as a column on the right, loosest at the bottom, each level a slot. On the left, `not a + b * c = d` is spread out with wide gaps. As the narration climbs the column, each operator is a coiled spring whose stiffness matches its level. When its level is named and lit, it contracts and pulls its operands together. `*` (group 3) snaps `b * c` tight. `+` (group 2) pulls `a + (b * c)`. `=` (group 1) joins that to `d`. `not` (the weakest present) closes last, round the whole: `not ((a + (b * c)) = d)`.

### S3-4 Pause: a = b = c *(question + 4 s countdown, ≈ 20 s)*
**VO:** "Here is a test of that last remark. Equals is a group-one operator. So what does a equals b equals c mean? Is it a equals b, compared with c? Is it a, compared with whether b equals c? Or something else? Pause the video and try it."

*Animation, slide S3-4.* `a = b = c` in the centre. Three readings sit on cards beneath: (1) `(a = b) = c`; (2) `a = (b = c)`; (3) `?`. Countdown ring. Nothing moves.

### S3-5 Answer: chains *(≈ 40 s)*
**VO:** "Something else. Group-one operators chain, so a equals b equals c means a equals b and b equals c. The two bracketed readings are different formulas. With a, b and c all false, the chain is true, but a equals b, compared with c, is false. Chains are why zero is at most i, i less than j, j less than length a can be written in one line. It means three comparisons, joined by and."

*Animation, slide S3-5.* Card (3) flips its `?` to `a = b /\ b = c` with a green ✓. The expression becomes a short chain of two rings, `a=b` and `b=c`, sharing the middle link `b`, which glows. A small switch row sets a, b, c to false. The chain's lamp lights *true* while card (1)'s lamp lights *false* (checked in `check/part5-meaning.py`). Then `0 <= i < j < length a` lays out as a chain of three rings, each sharing its end with the next, and a ribbon of `/\` ties them, giving `0 <= i /\ i < j /\ j < length a`.

### S3-6 Operators as names *(≈ 35 s)*
**VO:** "To talk about an operator itself, say to define it, put it in brackets. Bracket minus bracket is the two-argument minus. Bracket minus underscore bracket is the one-argument negation, since the underscore marks the prefix form. Tight operators can't be infix, so they need no marker. A qualifier can sit in front, as in Map dot S dot bracket-pair. And Why3 names the facts it creates about an operator with a prime, as in plus-prime-spec: names you can read but not write yourself."

*Animation, slide S3-6.* A `-` chip is lifted into round brackets and becomes a name card `(-)` labelled *binary minus*, with two input slots. A second `-` goes into brackets with an underscore clicked on, `(-_)`, and its card shows one input slot. `!` goes into brackets bare, `(!)` (*no marker needed*). `Map.S.([]) m i` slides in as a reminder that qualifiers reach operators too. Last, `(+)'spec` appears on a card with a hologram strip *created by Why3*, and a pencil that tries to write it gets a red ✗.

---

## 5. Collections (3 beats, ≈ 1:15)

### S4-1 Brackets mean what a library says *(≈ 35 s)*
**VO:** "Square brackets look like array indexing, but they have no built-in meaning. A library defines what a bracket does for its own type: arrays, maps, sequences. Two libraries can both use brackets in one scope if a prime tells them apart, so a bracket i is one access and s bracket i, prime, is another. Slices are written with two dots."

*Animation, slide S4-1.* A large keyboard key shaped like `[ ]` sits blank. A library card `array` presses against it and prints a legend on the keycap: *get from array*. A second key `[ ]'` (with a prime on the cap) gets its legend from a `seq` card: *get from sequence*. Both keys stay on the board, `a[i]` above the first and `s[i]'` above the second. A third, smaller key shows `a[i..j]` with legends for `a[i..]` and `a[..j]` (*slices*).

### S4-2 In logic, an update makes a new value *(≈ 30 s)*
**VO:** "In a formula nothing changes in place. Writing a bracket i, arrow-left, v inside the brackets doesn't modify a: it is a new collection, equal to a except at i. The in-place assignment, a bracket i, then arrow-left v outside, belongs to programs only, and a formula that contains it is rejected."

*Animation, slide S4-2.* An array strip `a` = `[4, 7, 1]`. On "new collection", a carbon copy peels off its face, offset below. Only cell 1 of the copy turns to `9`, labelled `a[1 <- 9]`, while the original stays `[4, 7, 1]` with a small *unchanged* tag. Then `a[1] <- 9` is typed into a formula box `assert { … }` and the box rejects it with a red ✗ *programs only*.

### S4-3 Function literals *(≈ 45 s)*
**VO:** "WhyML can write a whole function as a literal. This one maps one to "one", two to "two", and everything else to "many". It means exactly: given x, if x is one then "one", else if x is two then "two", else "many". Leave out the underscore case and the last value becomes the default. When the keys are zero, one, two and so on, just list the values. A literal can't be empty."

*Animation, slide S4-3.* `[| 1 => "one"; 2 => "two"; _ => "many" |]` sits on the board. On "means exactly", **`evolve`** grows it, branch by branch, into its if-chain:
```
fun x -> if x = 1 then "one"
         else if x = 2 then "two"
         else "many"
```
Sample inputs 0, 1, 2, 3, 99 roll in and come out as many, one, two, many, many (checked in `check/part5-meaning.py`). Then `[| 1 => "one"; 2 => "two" |]` shows its last arm glowing as the default. `[| "a"; "b"; "c" |]` gains faint keys 0, 1, 2 in front of each value. `[| |]` gets a red ✗. This is the only use of `evolve`.

---

## 6. Looking into the past (4 beats, ≈ 1:55)

### S5-1 old and at *(≈ 40 s)*
**VO:** "Specifications often compare now with before. In a postcondition, old t is the value of t when the function was called. Inside the code, you can plant a label: label L in, followed by the code. Then t at L is the value t had when execution passed that label. Both bind tighter than equals and less-than, so old i greater-than j means the old i compared with today's j."

*Animation, slide S5-1.* Two panels side by side: *on entry* on the left and *now* on the right, each holding a cell `x`. The right panel is in full colour with `x = 6`. On "when the function was called", **`vibrance`** drains the left panel to pale, so it reads as a memory, with `x = 5`. The postcondition `ensures { !x = old !x + 1 }` (*illustration*) draws a thread from `old !x` into the faded panel and from `!x` into the bright one. On "plant a label", a small flag `L` is planted on a third, mid-tone panel between them, and `t at L` threads to it. Last, `old i > j` gets a bracket round `old i` only. This is the only use of `vibrance`.

### S5-2 Pause: old inside a loop *(question + 4 s countdown, ≈ 25 s)*
**VO:** "old can also appear inside the function body, in an assertion or a loop invariant. Here, x holds zero when f is called. The function sets it to five, then loops three times, adding one each time. The invariant mentions old x. Is that zero, or five? Pause the video and try it."

*Animation, slide S5-2.* The program, tagged *illustration*:
```
let f (x: ref int) : unit
= x := 5;
  for i = 0 to 2 do
    invariant { !x = old !x + 5 + i }
    x := !x + 1
  done
```
A side note shows *x = 0 when f is called*. Two answer cards: **0** and **5**. Countdown ring. Nothing moves.

### S5-3 Answer: old means the function's entry *(≈ 35 s)*
**VO:** "Zero. old always means the function's entry, even inside a loop. It doesn't mean the moment before the loop. So the invariant says x is zero plus five plus i: five, six, seven, and eight when the loop ends. If you want the value at the loop's start, plant a label just before it, and write x at L."

*Animation, slide S5-3.* Card **0** gets a green ✓. A dotted look-back line starts at `old !x` in the invariant and climbs up the code. It passes the `for` line, where a decoy marker reads *loop starts here* and the line does not stop, and comes to rest on the `let f` line, where a marker reads *function entry: x = 0*. A small tally beside the invariant fills in with i = 0, 1, 2, 3 and x = 5, 6, 7, 8. Each row gets ✓ (checked in `check/part5-meaning.py`, which also shows the loop-entry reading fails on every row). Then `label L in` is inserted just above `for`, the invariant line is replaced by `!x = (!x at L) + i`, and a second dotted line from `at L` stops at the label.

### S5-4 When old refers to nothing *(≈ 40 s)*
**VO:** "If old points at a moment when none of its variables existed, Why3 warns that the operator is never used, and ignores it. Here x is created inside the code, so old of x is just x, and this assertion proves zero equals zero. The same warning appears when the term could never have changed. The subtle case is a mix: in old a of result, the array existed on entry but result didn't. There, old silently applies to the array and leaves result alone. That's exactly what the bump specification needs."

*Animation, slide S5-4.* `let x = ref 0 in assert { old !x = !x }` (copied from the source). An amber ? chip pops up with the warning text *this `at'/`old' operator is never used*. On "ignores it", **`contrast`** fades the word `old` until it is a ghost, leaving `!x = !x`, which resolves to `0 = 0` with a green ✓. Then the reading line from S0-1 slides down, as a callback, and zooms to `old a[result]`. The `a` tints pale (the past, matching S5-1's colours) and `result` stays bright (the present). There is no warning chip. Their underlines on the reading line turn green. A footnote line: *by the order of binding, `old a[result] + 1` groups as `old (a[result] + 1)`, the same value here, since 1 never changes* (checked in `check/part5-parse.py`). This is the only use of `contrast`.

---

## 7. Connectives (2 beats, ≈ 1:25)

### S6-1 The ordinary connectives *(≈ 45 s)*
**VO:** "The ordinary connectives are not, and, or, implies and if-and-only-if. Not binds tightest, then and, then or, then implication and equivalence at the same, loosest level. All of them group to the right, except equivalence, which chains like equals: A iff B iff C means A iff B, and B iff C. That isn't the same as A iff, B iff C. With A and B false and C true, the chain is false and the nested form is true. To avoid confusion, an implication directly on the right of an equivalence, without brackets, is rejected."

*Animation, slide S6-1.* Two small parse trees grow side by side. On the left is the chain, `(A <-> B) /\ (B <-> C)`. On the right is the nested form, `A <-> (B <-> C)`. Leaf values arrive as numbers, A = 0, B = 0, C = 1, and flow up each tree, node by node, as glowing digits. The left root lands on **0** and the right on **1** (checked in `check/part5-meaning.py`, which finds 4 of 8 rows differ). Then `A <-> B -> C` is typed below and refused with a red ✗ *add brackets*. Throughout, a small ladder in the corner shows `not` above `/\` above `\/` above `-> <->`.

### S6-2 Four connectives that steer the proof *(≈ 55 s)*
**VO:** "Four more connectives mean the same as and, or and implies, but tell Why3 how to cut a goal into smaller goals, or splits. Double-ampersand as a goal splits into A, and A implies B, so the second part may assume the first. As a premise, it's a plain and. Double-bar, as a premise, splits the cases into A, and not A with B, while as a goal it's a plain or. A by B means: prove B, and that B gives A. As a premise, only A is kept. A so B means: prove A, and that A gives B. As a premise, both are kept. Two attributes, stop split and case split, adjust the splitting. In program code, double-ampersand and double-bar are simply the lazy and and or."

*Animation, slide S6-2.* A rule board, four rows (`&&`, `||`, `by`, `so`) by two columns (*as a goal*, *as a premise*). Each cell lights as it is said:
- `&&`: goal → `A` ; `A -> B` / premise → `A /\ B`
- `||`: goal → `A \/ B` / premise → cases `A` ; `not A /\ B`
- `by`: goal → `B` ; side condition `B -> A` / premise → `A`
- `so`: goal → `A` ; side condition `A -> B` / premise → `A /\ B`

Under the board, a concrete goal, `assert { 0 <= i < length a && a[i] > 0 }` (*illustration*), splits into two goal cards. The second card carries the first goal clipped to its corner as an assumption, so `a[i]` is only read when `i` is in range. The split rules are checked as sound on every truth assignment in `check/part5-meaning.py`. On "stop split and case split", two attribute tags, `[@stop_split]` and `[@case_split]`, hang briefly beside the board. On "program code", `&&` gets a small *lazy* tag.

---

## 8. Branching and binding (3 beats, ≈ 1:20)

### S7-1 if, let, fun and match *(≈ 45 s)*
**VO:** "Terms can also branch and bind: if-then-else, let, match, and fun for a function without a name. Such pure functions are values in their own right, of an arrow type. Patterns look like OCaml's, with no when guards and no number patterns, and a match closes with end. One difference: as binds tighter than the comma. In p, comma, q as x, x is only q, not the pair."

*Animation, slide S7-1.* Snippets light up one at a time:
- `if n > 0 then n else -n`;
- `let sq y = y * y in sq 3`;
- `fun x -> x + 1 : int -> int`;
- `match o with None -> 0 | Some v -> v end`, with `end` underlined.

`| 0 -> …` and `| x when x > 0 -> …` are each refused with ✗. Then the pattern `(p, q as x)`: a lasso marked `as x` swings out and settles round `q` alone, not the pair. A faint second lasso round the whole pair is crossed out (*not OCaml's reading*).

### S7-2 Matches must cover every case *(≈ 35 s)*
**VO:** "In logic, a match must cover every case. A let with a pattern is a match with one branch, so let Some x equals o, when o is an option, is rejected in a formula: o could be None. In program code the same let is accepted, but it creates something to prove: that the missing case can't happen."

*Animation, slide S7-2.* `let Some x = o in e` drawn as a path that forks in two: *Some* leads on to `e`, while *None* leads to the edge of the board, where nothing is drawn. Left panel, *in a formula*: the open None edge flashes, and the whole term gets a red ✗ *not exhaustive*. Right panel, *in a program*: the same fork, but a signpost appears at the None edge reading *prove: o is never None*, and the term gets a green ✓ with the obligation attached.

### S7-3 Parameters with or without names *(≈ 30 s)*
**VO:** "Parameters are flexible. As in OCaml, you can give a name and let the type be inferred. Unlike OCaml, you can also give a type with no name, which is handy when only the signature matters: function add, 'a, set 'a, colon set 'a. A plain lowercase word counts as a type when there's no definition, and as a parameter name when there is. Ghost patterns and ghost parameters belong to programs only."

*Animation, slide S7-3.* `function add 'a (set 'a): set 'a` sits on the board. Its two parameter slots are drawn as hanging tags with an empty name line and a filled type line: `'a`, `set 'a`. Below, `function double x = x + x` shows the reverse, a tag with a name and an inferred type in grey. The word `t`, sitting alone in a parameter slot, flips its label between *type* (with no `=`) and *name* (with `= …`). On the last sentence, a small `ghost` tag tries to attach to a formula and is turned away with ✗ *programs only*.

---

## 9. Close (1 beat, ≈ 0:30)

### S8-1 Read it now *(≈ 35 s)*
**VO:** "Back to bump. The array's length is more than zero. Zero is at most the result, and the result is less than the length: one chain, two comparisons. The cell at the result equals its value on entry plus one. Old reaches the array, not the result. And for every j in range, if j is not the result, the cell is what it was on entry. The arrows group to the right. Every symbol on that line followed a rule, and now you can read it."

*Animation, slide S8-1.* The reading line returns full size. As each clause is read, its underlines turn from amber to green and a plain-English gloss writes itself under the clause. Grouping rings from S1-7 reappear faintly on `0 <= result < length a` and on the right-grouped arrows `->`. The corner tally counts down from *68 unread* to *0 unread*. On the last sentence, every underline is green and the tally reads *0*.

---

## Runtime estimate

| Section | Beats | ≈ time |
|---|---|---|
| 1. Opening | 2 | 0:55 |
| 2. Words | 9 | 4:35 |
| 3. Types | 2 | 1:05 |
| 4. Terms and formulas | 6 | 3:00 |
| 5. Collections | 3 | 1:15 |
| 6. Looking into the past | 4 | 1:55 |
| 7. Connectives | 2 | 1:25 |
| 8. Branching and binding | 3 | 1:20 |
| 9. Close | 1 | 0:30 |
| **Total** | **32** | **≈ 16 min** (narration ≈ 12,540 characters ≈ 15:30 at 13.5 cps, three 4 s pauses, 0.6 s gaps) |

---

**Storyboard notes (2026-12-15).** Built in `part5/video`:
- **Files.** `src/script.mjs` plus `src/script/p1.mjs` and `p2.mjs` (32 scenes in 9 chapters, ids `S0001`…`S0801`). Scenes are in `src/scenes/a.tsx`–`e.tsx`, with `index.ts`, `thumb.tsx` and `_shared.tsx` (the reading line, the tally, the accept/reject/warn chips). The numbers on screen live in `src/model.ts`, which asserts them against `check/part5-*.py`: the 68 tokens, operator groups, 255 in four bases, the chain readings, the function literal, the loop tally and the split rules. The spoken forms are in `tools/meta.mjs` `WRITTEN`. The storyboard page is `part5/storyboard/index.html`, with 212 stills. The estimated runtime is **17:35** (narration 17:01 at 13.5 characters a second, plus bumpers, three 4 s pauses and the gaps).
- **Narration.** It is the outline's VO with cue marks, with these changes for speech:
  - "M L family" and "O Caml";
  - `'a` is said "alpha" ("a list of alpha is written list alpha"; "function add, alpha, set alpha, colon, set alpha");
  - a few commas moved so the cues land on the right words.
  
  Nothing was cut.
- **Deviations from the outline:**
  - S1-5: `.*.` assembles on "build them" under a blank badge, and the badge reads 3 on "dot-star-dot".
  - S1-7: the widest ring encloses the whole expression. Drawn around "everything right of `<+>`", it would have coincided with the second ring.
  - S3-3: the column lights from loosest to tightest as each level is named. The springs then contract tightest first (`*`, `+`, `=`, `not`) on "Groups two to four group to the left". The outline asked for both "contracts when named" and that tightest-first order, which conflict; the order was kept.
  - S1-9: the location reads `[# "bump.mlw" 4 13 42]`, so its highlight covers exactly `a[result] = old a[result] + 1`.
  - S2-2: the array is drawn as cells 40–47 of a longer array, so `a[42]` lands on a visible cell.
  - S5-1:
    - the `label L in … t at L` snippet sits lower right, with its own thread, so no thread crosses text;
    - the mid-tone panel uses CSS `saturate`, not an effect.
  - S5-4: the source line is a `Code` card with `old` drawn as its own layer on top, so `contrast` can act on that word alone. On screen it reads exactly as the source.
  - S6-2: the two goals of the example are series `GoalChip`s (pending), and the second carries an "assuming" tag.
  - S7-3: the bare-word example is `function f t : bool` / `= …`, and the ghost tag is turned away from `axiom ax : forall x. p x`. Both are illustrations.
  - S0-1 and S8-1 add a one-line plain gloss for each clause.
  - `Main.tsx` holds the scene push-in still during a countdown.
- **Effects.** No substitutions: all six render.
  - `lightning`: one `Fx` in S1-8 with two strikes.
  - `skew`: S2-1.
  - `grayscale`: S2-2, one `Fx` per cell so the colour drains cell by cell.
  - `evolve`: S4-3, revealing from the top.
  - `vibrance`: S5-1, at a negative amount to drain the entry panel.
  - `contrast`: S5-4, with the amount going to 0, plus fading.
- **Kit bugs worked around in part-local files:**
  - `series.tsx` `Illus` is 19 px, and `Code`'s tag and title are 0.72 × size (20 px at the default size), both under the 24 px floor. A 24 px `Illus` is in `_shared.tsx`, and tagged code cards use size 34.
  - The copied `tools/meta.mjs` had literal backspace characters where its regex needed `\b`.

**Video (2026-12-16).** `out/why3-guide-part5.mp4`, 16:37, 1920×1080 at 30 fps, 9 chapters, 32 scenes. It was voiced by Clyde on eleven_v4 (about 12,637 characters). The storyboard was rebuilt at the voiced timing (212 stills). The three countdowns are silent, and only the ring moves during them. S6-1 now says 'if and only if' in full, because 'iff' is heard as 'if'. Fixed before the render: the balance and its note on S1-9 are clear of the code card, the rejected ML order stays visible on S2-1, and the conversion on S3-1 starts earlier. It plays from `deck/`.

## Appendix A. Coverage

Every point on PDF pp. 67–74 (§6.1–6.3), with where the video communicates it. *VO* = spoken; *screen* = shown.

| # | Point | Page | Slide(s) | How |
|---|---|---|---|---|
| 1 | Blanks (space, tab, CR, LF) separate lexemes and are otherwise ignored | 67 | S1-1 | VO |
| 2 | Comments `(* … *)` nest | 67 | S1-1 | both |
| 3 | `(*)` does not start a comment (it names multiplication) | 67 | S1-1 | both |
| 4 | Strings in double quotes; escapes `\\` `\"` `\n` `\r` `\t` | 67 | S1-2 | both (`\r` on screen only) |
| 5 | Numeric escapes `\DDD` (0–255), `\oOOO` (0–377), `\xXX` | 67 | S1-2 | VO "a character code"; screen lists the three forms |
| 6 | Backslash-newline continues a string; leading spaces after it are ignored | 67 | S1-2 | VO; screen note |
| 7 | Any other escape is a parse error | 67 | S1-2 | both |
| 8 | Integer literals in bases 10, 16 (`0x`), 8 (`0o`), 2 (`0b`), uppercase prefixes too, `_` separators | 67 | S1-2 | both |
| 9 | Real literals: decimal with point and/or exponent; hexadecimal with `p` exponent written in base 10 | 67 | S1-2 | both |
| 10 | Integer and real constants have arbitrary precision | 67 | S1-2 | VO |
| 11 | Identifiers: letters, digits, `_`, primes; three classes by first character | 68 | S1-3 | both |
| 12 | Type variables start with a prime: `'a` | 68 | S1-3 | both |
| 13 | `_` alone is not an identifier | 68 | S1-3 | screen |
| 14 | A prime followed by a letter (`int32'max`) is reserved for Why3 | 68 | S1-3 | both |
| 15 | Qualified names `Map.S.get` use a symbol without importing it | 68 | S1-4 | both |
| 16 | A qualifier before a parenthesised expression opens the scope while parsing it: `Map.S.(get m i)` | 68 | S1-4 | both |
| 17 | The parentheses can be omitted when the expression already has brackets or braces (for example a record) | 68, 71 | S1-4 | both |
| 18 | Operator characters in four groups (`= < > ~`; `+ -`; `* / \ %`; `! $ & ? @ ^ . : \| #`) | 68 | S1-5 | both |
| 19 | An infix operator's group comes from its characters (the lowest group present); a higher group binds tighter (`.*.` vs `->-`) | 68 | S1-5, S1-6, S1-7 | both; pause |
| 20 | Operators may end with primes | 68 | S1-5 | both |
| 21 | Prefix operators bind tighter than infix operators | 68 | S1-8 | VO |
| 22 | Tight operators (`!`, `?` …) bind tighter than application: `inv !x` | 68 | S1-8 | both |
| 23 | Attributes `[@ … ]` on any identifier, term, formula or expression; no newlines or `]`; spaces trimmed | 69 | S1-9 | both (trimming on screen only) |
| 24 | Locations `[# "file" line c1 c2]` | 69 | S1-9 | both |
| 25 | ML-style types: polymorphic types, variants, records with mutable fields | 69 | S2-1 | VO |
| 26 | Type application is prefix: `list 'a`, not `'a list` | 69 | S2-1 | both |
| 27 | Built-in types: `int` (arbitrary precision), `real`, `bool`, arrows, tuples, unit | 69 | S2-1 | both |
| 28 | Arrow types group to the right | 69 | S2-1 | both |
| 29 | A type in a scope `M.(t)`; tuple type syntax | 69 | S1-4 (scope opening, general), S2-1 (tuple) | screen |
| 30 | Snapshot types `{τ}`: types of ghost values produced by pure logical functions in programs | 69 | S2-2 | VO |
| 31 | The snapshot of an immutable type is the type itself (`{int}` = `int`) | 69 | S2-2 | both |
| 32 | A snapshot array can be read (`a[42]`) but not written (`a[42] <- 0` rejected) | 69 | S2-2 | both |
| 33 | A function expecting a mutable type accepts a snapshot if it does not modify it | 69 | S2-2 | both |
| 34 | The logical content of a file: contracts, assertions, logic definitions, axioms, lemmas | 69 | S3-1 | VO |
| 35 | Logical expressions are terms; Boolean terms are formulas; internal distinction, no syntactic one; automatic conversion | 69–70 | S3-1 | both |
| 36 | Term forms: constants, names, records, record update, field access, casts, tuples | 70 | S3-2 | both |
| 37 | Collection access, update, slices (`a[i..j]`, `a[i..]`, `a[..j]`), primed brackets | 70, 72 | S4-1, S4-2 | both |
| 38 | Quantifiers `forall`/`exists` with typed binders and optional triggers | 70–71 | S3-2 | both (triggers named once) |
| 39 | The priority and associativity table, from `if`/`let` to tight operators | 71 | S3-3 | both |
| 40 | `-p.x` negates a field; `!p.x` takes a field of the record in `p` | 71 | S1-8 | both |
| 41 | Groups 2–4 are left-associative; group 1 is right-associative and chained; `=` and `<>` are group 1 | 71 | S3-3, S3-4, S3-5 | both; pause |
| 42 | `0 <= i < j < length a` is three inequalities joined by conjunction | 71 | S3-5 | both |
| 43 | An operator in parentheses is an identifier: `(-)` binary, `(-_)` prefix; tight operators need no marker | 71 | S3-6 | both |
| 44 | A qualifier on a parenthesised operator: `Map.S.([]) m i` | 71 | S3-6 | screen; VO "Map dot S dot bracket-pair" |
| 45 | Curried application; partial application rejected at typing | 72 | S3-2 | both |
| 46 | Bracket operators have no predefined meaning; libraries define them | 72 | S4-1 | both |
| 47 | Primes after the bracket distinguish several bracket operations: `a[i]` vs `s[i]'` | 72 | S4-1 | both |
| 48 | In-place `a[i] <- v` is not allowed in logic; use the pure update `a[i <- v]` | 72 | S4-2 | both |
| 49 | Associated names `(+)'spec`/`(+)_spec`; letter-after-prime names only introduced by Why3 | 72 | S3-6 | both |
| 50 | Function literal `[| t1 => u1; …; _ => d |]` means the if-chain | 72 | S4-3 | both |
| 51 | Without a default, the last value is the default | 72 | S4-3 | both |
| 52 | `[| t1; t2; t3 |]` for keys 0, 1, 2 | 72 | S4-3 | both |
| 53 | Function literals cannot be empty | 72 | S4-3 | both |
| 54 | `at`/`old` refer to past values of mutable variables in postconditions and assertions | 72 | S5-1 | both |
| 55 | `old`/`at` bind tighter than group 1: `old i > j` is `(old i) > j` | 72 | S5-1 | both |
| 56 | `old t` in a postcondition is the pre-state value; `label L in`; `t at L` | 72 | S5-1, S5-3 | both |
| 57 | `old` in the body (assertions, loop invariants) also means function entry, not loop entry | 72 | S5-2, S5-3 | both; pause |
| 58 | `old`/`at` referring to a point where none of its variables is defined: warning, operator ignored; `assert { old !x = !x }` proves `0 = 0` | 72 | S5-4 | both |
| 59 | The same warning when the term is immutable | 72 | S5-4 | VO |
| 60 | Caveat: with mixed variables there is no warning; the operator applies where it makes sense (`old a[i]`) | 73 | S5-4 | both (as `old a[result]`) |
| 61 | `&&`, `\|\|`, `by`, `so` steer goal splitting and give integrated proofs | 73 | S6-2 | VO |
| 62 | `A && B`: as goal, `A` and `A -> B`; as premise, a conjunction | 73 | S6-2 | both |
| 63 | `A \|\| B`: as premise, cases `A` and `not A /\ B`; as goal, a disjunction | 73 | S6-2 | both |
| 64 | `A by B`: side condition `B -> A`; premise keeps `A`; goal becomes `B` | 73 | S6-2 | both |
| 65 | `A so B`: side condition `A -> B`; premise keeps both; goal becomes `A` | 73 | S6-2 | both |
| 66 | The four-subgoal example `(A by (exists x. B so C)) && D` | 73 | *dropped* | Taught in Part 4 of the series, which animates splitting; this part shows the rule board and a different example (`0 <= i < length a && a[i] > 0`) as the brief asks. |
| 67 | `[@stop_split]`, `[@case_split]` control splitting | 73 | S6-2 | both (named only) |
| 68 | Connective precedence: `not` > `/\` `&&` > `\/` `\|\|` > `by` `so` `->` `<->` | 73 | S3-3, S6-1 | both |
| 69 | All binary connectives right-associative except `<->`, which chains | 73 | S6-1 | both |
| 70 | `A <-> B -> C` is rejected | 73 | S6-1 | both |
| 71 | `if`, `match … end`, `let pattern = t in`, local mapping definitions, `fun` | 73–74 | S7-1 | both |
| 72 | Mappings are first-class values of arrow type | 74 | S7-1 | both |
| 73 | Patterns as in OCaml, but no `when` and no numeric constants | 74 | S7-1 | both |
| 74 | `as` binds tighter than the comma: in `(p, q as x)`, `x` is `q` | 74 | S7-1 | both |
| 75 | The closing `end` after `match … with` | 74 | S7-1 | both |
| 76 | `let` with a non-trivial pattern is a one-branch `match` | 74 | S7-2 | VO |
| 77 | Logic matches must be exhaustive (`let Some x = o in e` rejected); programs accept them with a proof obligation | 74 | S7-2 | both |
| 78 | Parameters: name without type, type without name (`function add 'a (set 'a): set 'a`) | 74 | S7-3 | both |
| 79 | A bare lowercase identifier is a type name without a definition, a parameter name with one | 74 | S7-3 | both |
| 80 | Ghost patterns, ghost `as` variables and ghost parameters only in programs | 74 | S7-3 | both |
| 81 | In program expressions, `&&` and `\|\|` are lazy (start of the next section) | 74 | S6-2 | both |
| 82 | The detailed lexical grammar (`char` alternatives, `suffix` rule, `ident_op` cases such as in-place update `[]<-`) | 67–70 | *dropped* | Pure reference: the video teaches the rules the grammar encodes (points 4–20, 43) without the grammar. |
| 83 | Record pattern, constructor pattern, or-pattern, scoped pattern forms | 73–74 | S7-1 (constructor), *rest dropped* | Pure reference; the or-pattern and record patterns are not needed to read a specification. |
| 84 | The start of program expressions (`expr` grammar) on p. 74 | 74 | *dropped* | Belongs to program code, beyond this part's pages; only the lazy `&&`/`\|\|` line is used (point 81). |

84 rows: 81 communicated, 3 dropped. One was taught elsewhere in the series with a substitute example here; two are pure grammar reference, or the program grammar beyond these pages.

---

## Appendix B. Checks

Why3 is not installed and must not be. Everything that can be computed was checked with Python scripts in `products/why3-guide/check/` (run with `python3 -I`):

- **`part5-parse.py` — 8,480 checks pass.**
  - It transcribes the source's operator grammar (`op_char_1..4`, `infix_op_1..4`, `tight_op`) as regular expressions. It confirms the spoken rule ("the lowest group among its characters") agrees with the grammar on **all 8,420 operators of length 1–3** built from the 20 operator characters, and on the operators shown (`.*.` = 3, `->-` = 1, `**` = 3, `+.` = 2, `<+>` = 1, `@@` = 4, `+'` = 2).
  - A precedence-climbing parser built from the priority table prints the grouping of every expression on screen:

    | Expression | Grouping |
    |---|---|
    | `a <+> b +. c ** d` | `(a <+> (b +. (c ** d)))` |
    | `inv !x` | `(inv (!x))` |
    | `- p.x` | `(-(p.x))` |
    | `!p.x` | `((!p).x)` |
    | `0 <= i < j < length a` | three conjuncts |
    | `a = b = c` | `(a = b) /\ (b = c)` |
    | `old i > j` | `((old i) > j)` |
    | `old x + 1` | `(old (x + 1))` |
    | `a[result] = old a[result] + 1` | `old` takes the whole sum |
    | `not a = b` | `(not (a = b))` |
    | `A -> B -> C` | right-grouped |
    | `A <-> B <-> C` | chained |
    | `0 <= i < length a && a[i] > 0` | as shown on screen |

    `A <-> B -> C` is rejected.
- **`part5-meaning.py` — 273 checks pass.**
  - `a = b = c` (chained) differs from `(a = b) = c` on 4 of 8 Boolean rows, including all-false (chain true, bracketed false).
  - `A <-> B <-> C` differs from `A <-> (B <-> C)` on 4 of 8 rows, including A = B = false, C = true (chain false, nested true).
  - The function literal `[|1 => "one"; 2 => "two"; _ => "many"|]` on 0, 1, 2, 3, 99 gives many, one, two, many, many. The default-less form uses the last value, the list shortcut uses keys 0, 1, 2, and an empty literal is refused.
  - The loop program in S5-2: with x = 0 at entry and 5 at loop entry, both `!x = old !x + 5 + i` and `!x = (!x at L) + i` hold at i = 0, 1, 2 and on exit at i = 3 (x = 5, 6, 7, 8). The misreading old = 5 fails on every row.
  - The `&&`, `||`, `by` and `so` split rules are sound on every truth assignment, and the `||` cases are disjoint and cover. The `0 <= i < n && a[i] > 0` split never reads `a[i]` out of range.
  - 255 = `0xFF` = `0o377` = `0b1111_1111`.
- **The S0-1 tally**: the five spec lines of `bump` contain 68 tokens, counting names, numbers, operators and brackets with a simple tokenizer, so the corner tally starts at *68 unread*.

What is **not** machine-checked: that Why3 1.9.0 actually emits the warning text in S5-4 (copied from the source), rejects the forms marked ✗ (all stated in the source), and parses exactly like the table (the parser implements the source's table, not Why3's). The `bump` and `f` programs are illustrations, never run through Why3.

---

## Appendix C. Source notes and corrections

1. **p. 68, grammar typo:** `uident ::= lident_nq ("'" alpha suffix)*` should read `uident_nq`. As printed it would make uppercase identifiers start with a lowercase letter. The video says uppercase names start with an uppercase letter, which is what the prose and the `uident_nq` rule mean.
2. **p. 72 vs the p. 71 table:** the prose says only that `at`/`old` bind tighter than group 1 (`old i > j` = `(old i) > j`). The table also puts them *below* group 2, so `old x + 1` groups as `old (x + 1)`. This is harmless when the added term cannot change, as in `bump`, but it is easy to misread. The video states it once, as a footnote in S5-4, derived from the table and checked by the parser.
3. **p. 67, hexadecimal reals:** the source says the exponent is written in base 10 but not what it scales by. The video says only "the exponent still written in decimal" and does not give `0x1.8p3` a value.
4. **p. 73:** `[@stop_split]` and `[@case_split]` are deferred to the transformation catalogue. The video names them and says they adjust splitting, nothing more.
5. **p. 70:** the term grammar ends "to be continued in term". This is a cross-reference within the grammar, not an error; noted because it is easy to misread in the extracted text.
6. Page images of pp. 68, 71 and 73 were checked against the extracted text, and nothing was lost on these pages: the priority table and the operator grammar are intact.

---

## Appendix D. Devices rejected because earlier outlines used them

Grepped in `plus-one-proved`, `every-time-round` and the other Creusot outlines (`before-after-throughout`, `the-ghost-heap`, `the-last-value-written`, `what-actually-runs`, `written-never-run`, `pure-and-total`, `seen-from-outside`, `frozen-for-the-proof` and others), plus `proving-programs`, `verified-rust/part1–9`, `one-way-in`, `ten-percent-right` and `pause-and-build/part1`. `what-the-proof-used/OUTLINE.md` does not exist locally. No other part of this series had an outline yet when checked.

- **Acetate sheets** laid over the line for the four layers (Creusot outlines): now four rails catching tokens.
- **A card flip** for each connective's goal/premise reading (Checked Twice, Proving Programs, Ten Percent Right, Verified Rust 6): now a lit rule board.
- **Nested boxes** for qualified names (*What Actually Runs*): now a corridor of doorways.
- **Sealed envelopes** for snapshots (Verified Rust): now `grayscale` draining the array.
- **A truth table filling row by row** for the equivalence chain (Verified Rust 1, 3, 4; *Written, Never Run*): now values flowing up two parse trees.
- **Sorting bins** for identifier kinds (several): now chutes by first character.
- **Sockets** for bracket meaning (Verified Rust; *Written, Never Run*): now blank keycaps printed by a library.
- **A funnel or pipes** for terms and formulas merging (*No Ranking Yet*; Verified Rust 2): now hats swapped at a doorway.
- **A padlock springing open** (Verified Rust): not used. The springs in S3-3 are binding strengths, not locks.
- **An odometer or dial** for number bases (several): now a decoder strip.
