# Everything Evaluates *(working title)*
### Programming in Lean from the ground up: evaluation, types, functions, structures, inductive types, pattern matching, recursion, polymorphism, strings, and the shorthand that makes it all concise

*An outline for a presentation of the Introduction and "Getting to Know Lean" (sections 1.1–1.9) of D. T. Christiansen, Functional Programming in Lean (Lean FRO, built here from github.com/leanprover/fp-lean, commit 5c905a9, Lean v4.36.0-rc2). The built HTML is in `material/fp-lean/`.*

This is one outline for the whole of this material. It is long enough to split into several videos; § 20 suggests split points but doesn't fix them. Every section below is written so it can open a video with at most a one-minute recap in front of it.

The format matches the earlier explainers: an animated reveal.js deck with an ElevenLabs voiceover, in the simplified Polylog style.
- **Standalone.** The video assumes no other video. It never says "the book", "the chapter", "the next chapter", "a later chapter", "the section on…", "Hello, World! describes…", "the chapter on type classes", "the final chapter", "exercise" or a section number. Tags like *[§1.3]* are production notes only.
- **Forward references become plain statements.** Where the source says "this is explained later", the video says what is true now ("Lean can accept this once it is given a reason the function stops") or leaves it out.
- **No author or project names on screen.** The video is about Lean, not about its source.
- **Code is real.** Lean checked every code sample and every message in the source when the book was built (Verso compiles them against Lean v4.36.0-rc2). The video shows them as built. Long messages are cut to their key lines, and the cut is shown with "…".
- **Mono rules carry over:** use ⇒ for evaluation steps (the source uses a long arrow) and write 1/2, never ½.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 76 min as one piece (≈ 130 frames), in 19 sections. § 20 suggests four videos of 18–21 min each. |
| **Assumed audience** | A programmer who knows variables, loops, functions and data structures in an everyday language (Python, Java, C#, JavaScript), but has not used a functional language. No Haskell or OCaml is assumed. No mathematics beyond school arithmetic. |
| **Thesis** | In Lean, a program is an expression, and running it means evaluating it: replacing pieces by their values until only a value is left, the way you do arithmetic. Every expression has a type, so data is built from constructors and taken apart by pattern matching. Types are values too, which lets one definition work for every type. The rest is the detail of those three ideas: evaluation, types, and data built from constructors. |
| **One-line answer** | Write expressions, not instructions; build data from constructors, take it apart by matching; and let the types say what you meant. |

---

## 1. What Lean is, and how you talk to it *[Introduction; §1 opening]*

**What the source covers:**
- **Two worlds in one language.** Lean is an interactive theorem prover based on dependent type theory. Dependent type theory unites programs and proofs, so Lean is also a programming language. It was originally developed at Microsoft Research and is now developed at the Lean FRO. It is implemented in Lean itself. This material is about writing programs.
- **Four words describe Lean as a programming language:**
  - **strict:** arguments are fully computed before a function's body runs, as in most languages;
  - **pure:** a program can't modify memory, send email or delete files unless its type says so;
  - **functional:** functions are first-class values, and running a program is modelled on evaluating mathematical expressions;
  - **dependent types:** types can contain programs, and programs can compute types.
- **Who it is for:** programmers new to functional programming, and mathematicians who will need to write proof automation and are used to Python or Mathematica. It is meant to be read in order, and it rewards typing every example in and playing with it.
- **Tools:** `elan` manages Lean toolchains (like rustup or ghcup); `lake` builds packages (like cargo, make or Gradle); `lean` type-checks and compiles files and is usually run by other tools; editor plugins (VS Code, Emacs) show Lean's feedback.
- **The editor is the REPL.** Instead of a separate read-eval-print loop, Lean speaks the Language Server Protocol (extended) and shows its answers in the editor, next to the code. You type `#eval` before an expression and Lean shows its value.
- **Conventions:** code you type, Lean's replies, error messages and warnings each look different. Unicode such as α, β and → is typed with a backslash and a name (`\alpha`).

**Check:**
- The release history (2023–2025) and the publishing notes are about the source, not about Lean. Leave them out.
- "Lean is even implemented in itself" is true of Lean 4 (the compiler and most of the runtime library are in Lean; parts of the runtime are C/C++). Say "largely written in Lean" if it is said at all.

**How it plays in the video:**
- **Hook:** a single line, `#eval 1 + 2`, with `3` appearing beside it in the infoview. "This is the whole idea of Lean as a programming language: you write an expression, and Lean tells you its value."
- **Two worlds:** one Lean logo, two doors: *programs* and *proofs*. This video goes through the programs door.
- **Four words** as four cards that flip: strict, pure, functional, dependent types. Each gets one line and one tiny icon. Pure gets the most weight: a file, an envelope and a database, each crossed out, "unless the type says so".
- **Tools** as one frame of four chips: elan, lake, lean, editor, each with its everyday analogue in grey. This takes about 20 seconds, with no install steps.
- **Editor, not REPL:** a terminal prompt slides away, and the editor with an infoview panel slides in. This editor-and-infoview pair is the visual frame for the rest of the video.
- **Unicode tip:** `\alpha` typed, α appears. One beat.

**Terms introduced:** theorem prover, strict, pure, side effect, functional, dependent type, `#eval`, infoview.

---

## 2. Evaluation: programs are expressions *[§1.1]*

**What the source covers:**
- **Evaluation** finds the value of an expression, as in arithmetic: 2 × (3 + 1) ⇒ 2 × 4 ⇒ 8. A variable's value must be known before an expression with it can be finished.
- **Imperative vs Lean.** Most languages run statements in order over mutable memory, with side effects (files, network, exceptions, databases). In Lean, once a variable has a value it is never reassigned, evaluation has no side effects, and replacing an expression by another with the same value never changes the result. Lean can still print to the console, but I/O isn't the core of how you use it.
- **`#eval`**: `#eval 1 + 2` gives `3`. Precedence is the usual one: `1 + 2 * 5` gives `11`, not 15.
- **Function application is juxtaposition**: `String.append "Hello, " "Lean!"`, not `String.append("Hello, ", "Lean!")`. Parentheses are needed when an argument is itself a call: `String.append "great " (String.append "oak " "tree")` ⇒ `"great oak tree"`.
- **`if` is an expression**, not a statement. Lean has no conditional statements, only conditional expressions (like C's `?:`, or Python's `x if c else y`).
  - `String.append "it is " (if 1 > 2 then "yes" else "no")` ⇒ `String.append "it is " (if false then "yes" else "no")` ⇒ `String.append "it is " "no"` ⇒ `"it is no"`.
- **Message:** `#eval String.append "it is "` fails: "Could not synthesize a `ToExpr`, `Repr`, or `ToString` instance for type String → String". A function given only some of its arguments is a new function waiting for the rest, and Lean can't display a function.
- **Exercises:** 42 + 19; `String.append "A" (String.append "B" "C")`; `String.append (String.append "A" "B") "C"`; `if 3 == 3 then 5 else 7`; `if 3 == 4 then "equal" else "not equal"`.

**Check:**
- Exercise answers (run in Lean v4.36.0-rc2): `61`, `"ABC"`, `"ABC"`, `5`, `"not equal"`.

**How it plays in the video:**
- **The rewrite ladder** is introduced here and recurs throughout: an expression on one line; the sub-expression about to be replaced glows gold; it drops into its value; the next line appears below with ⇒. Start with the arithmetic 2 × (3 + 1), then the same ladder with Lean code.
- **Two worlds, side by side:** left, an imperative program with a variable box whose contents get overwritten (x = 1, then x = 2, an arrow to a file icon); right, the Lean expression whose names are labels stuck on values that never change. Caption: *names are labels, not boxes*.
- **Swap equals for equals:** two expressions with the same value trade places in a bigger expression, and the final value doesn't move.
- **Space means "apply":** `f(x)` morphs into `f x`; the parentheses fall away and a space is left. Then the oak-tree example shows why the parentheses come back for nested calls: without them, the second `String.append` would be handed to the first as an argument (shown as a wrong bracket drawn in rose, then corrected).
- **`if` as expression:** the "it is no" ladder, four rungs.
- **The first "Lean says no" card:** the missing-argument message, cut to its first line, then the plain-English reading: *this is a function still waiting for an argument, and Lean can't print a function.*
- **Pause beat (4 s countdown):** "What do these give?" Show `String.append "A" (String.append "B" "C")` and `String.append (String.append "A" "B") "C"`, then reveal `"ABC"` for both: the grouping changed and the value didn't. Add `if 3 == 4 then "equal" else "not equal"` ⇒ `"not equal"` as a quick second.

**Terms introduced:** evaluation, value, side effect, function application, conditional expression.

---

## 3. Types *[§1.2]*

**What the source covers:**
- **What types do:** they let the compiler choose how values are stored in memory; they document intent and act as a lightweight specification that the compiler enforces; they rule out mistakes such as adding a number to a string, so fewer tests are needed; and they let Lean write boilerplate for you.
- **Lean's types are unusually expressive.** They can say "this sort returns a permutation of its input", or "the return type depends on the argument". They can be a full logic for proofs. Simple types still come first.
- **Every expression has a type** before it can be evaluated. Annotate with `(e : T)`: `#eval (1 + 2 : Nat)`.
- **`Nat`** is the arbitrary-precision natural numbers and the default type for non-negative literals. It has no largest value to wrap round to, so subtraction stops at zero: `(1 - 2 : Nat)` is `0`. `(1 - 2 : Int)` is `-1`. (In C, unsigned subtraction wraps around to a huge number instead.)
- **`#check`** shows a type without evaluating: `#check (1 - 2 : Int)` gives `1 - 2 : Int`.
- **Message:** `#check String.append ["hello", " "] "world"` gives "Application type mismatch: The argument ["hello", " "] has type List String but is expected to have type String".

**Check:** nothing to correct. `#eval (1 - 2 : Nat)` was re-run: `0`.

**How it plays in the video:**
- **Four jobs of a type** as four small icons around a type tag: a memory layout, a contract, a shield, a gear (generated code). About 30 seconds.
- **The type tag** motif starts here: every value can carry a small teal tag (`: Nat`, `: Int`). `#check` shows the tag without opening the box. `#eval` opens it.
- **Natural subtraction:** a number line for Nat that stops at 0. `1 - 2` slides left and bumps the wall at 0. Then the Int line extends left, and the same subtraction lands on -1. One aside: in C an unsigned number wraps around to the top instead, drawn as the line curling round.
- **Type mismatch:** the `["hello", " "]` argument is shown in a List-shaped bracket next to a String-shaped slot; it doesn't fit. Then the message, cut down.

**Terms introduced:** type, type annotation, `Nat`, `Int`, `#check`, type mismatch.

---

## 4. Definitions and functions *[§1.3, §1.3.1]*

**What the source covers:**
- **`def`** gives names: `def hello := "Hello"`, `def lean : String := "Lean"`. Lean uses `:=` for "is defined as", because `=` states equality. A name can be used only after its definition.
- **Functions use the same `def`.** A defined name like `hello` refers directly to its value; it is not a zero-argument function.
- **Arguments go before the type:** `def add1 (n : Nat) : Nat := n + 1`; `#eval add1 7` gives `8`.
  - `def maximum (n : Nat) (k : Nat) : Nat := if n < k then k else n`.
  - `def spaceBetween (before : String) (after : String) : String := String.append before (String.append " " after)`.
- **Calling a function means substituting:** `maximum (5 + 8) (2 * 7)` ⇒ `maximum 13 14` ⇒ `if 13 < 14 then 14 else 13` ⇒ `14`.
- **Function types:** `Nat → Bool`, `Nat → Nat → Nat`. `#check add1` shows the signature `add1 (n : Nat) : Nat`; `#check (add1)` shows the type `add1 : Nat → Nat`. `->` is the ASCII spelling of `→`.
- **Currying:** every function takes exactly one argument. `maximum` takes `n` and returns a function that takes `k`. `#check maximum 3` gives `maximum 3 : Nat → Nat`; `#check spaceBetween "Hello "` gives `String → String`. The name is after the mathematician Haskell Curry. Arrows associate to the right: `Nat → Nat → Nat` means `Nat → (Nat → Nat)`.
- **Exercises:** `joinStringsWith : String → String → String → String`, so `joinStringsWith ", " "one" "and another"` gives `"one, and another"`. What is the type of `joinStringsWith ": "`? Also `volume : Nat → Nat → Nat → Nat`.

**Check:**
- Exercise answers (run): `joinStringsWith ", " "one" "and another"` ⇒ `"one, and another"`; `joinStringsWith ": " : String → String → String`; `volume : Nat → Nat → Nat → Nat`.
- **Currying's history:** the name honours Haskell Curry, but the idea appears earlier, in Frege and in Schönfinkel (1924). The video says "named after the logician Haskell Curry" and doesn't claim he invented it.

**How it plays in the video:**
- **`:=` vs `=`:** two signs side by side: `:=` "make this name mean this", `=` "these two are equal". One beat.
- **Substitution:** the `maximum` ladder. The argument names `n` and `k` in the body light up, the values 13 and 14 fly into their places, then the `if` resolves.
- **Function as a machine:** `add1` is a box with one input slot and one output chute, labelled `Nat → Nat`.
- **Currying, the key image:** `maximum` is drawn as a machine with one slot. Feed it 3 and out comes *another machine*, labelled `maximum 3 : Nat → Nat`. Feed that one 10 and out comes 10. The type `Nat → Nat → Nat` gets invisible parentheses that fade in on the right: `Nat → (Nat → Nat)`.
- **Signature vs type:** `#check add1` vs `#check (add1)`. One frame, the parentheses circled.
- **Pause beat (4 s):** "`joinStringsWith` takes three strings. What is the type of `joinStringsWith ": "`?" Reveal: `String → String → String`; one argument consumed, two to go.

**Terms introduced:** definition, `def`, `:=`, function type, `→`, currying, partial application.

---

## 5. Types are values too *[§1.3.2, §1.3.2.1]*

**What the source covers:**
- **Types are first-class expressions**, so you can define them: `def Str : Type := String`, then `def aStr : Str := "This is a string."` works, because a defined name can be replaced by its definition.
- **The surprise:** `def NaturalNumber : Type := Nat` followed by `def thirtyEight : NaturalNumber := 38` fails: "failed to synthesize instance of type class OfNat NaturalNumber 38 … numerals are polymorphic in Lean". Number literals are overloaded so that new types can use numerals, and the overloading search doesn't unfold every definition first.
- **Three fixes:**
  - `def thirtyEight : NaturalNumber := (38 : Nat)`. This type-checks because `NaturalNumber` *is* `Nat`, by definition.
  - Give `NaturalNumber` its own numeral overloading. This is a more advanced feature.
  - Use `abbrev N : Type := Nat`. Then `def thirtyNine : N := 39` works.
- **Reducible definitions:** `abbrev` marks a definition as *reducible*, always unfolded during overload resolution. Lean doesn't unfold everything, because that would make types huge, slow and unreadable.

**Check:** nothing to correct.

**How it plays in the video:**
- **`Str` as an alias:** the label `Str` is stuck on top of the `String` type tag; peel it back and `String` is underneath.
- **The surprise:** the `NaturalNumber` label sits over `Nat`, and the numeral 38 looks for a "how to read numerals" entry. It checks the outer label only, finds nothing and fails. Show the message cut to "OfNat NaturalNumber 38" and "numerals are polymorphic".
- **Fixes:** (1) put `Nat` on the numeral itself; (2) `abbrev`, drawn as a label made of glass, so the search can see straight through to `Nat`. The second fix is "give NaturalNumber its own numerals", mentioned in one line.
- **Why not always see through?** A tower of nested labels that would balloon if everything were unfolded. One sentence about scale.
- This section is short and sits naturally as the closing section of the first video (see § 20).

**Terms introduced:** `Type`, type alias, overloaded literal, `abbrev`, reducible.

---

## 6. Structures *[§1.4]*

**What the source covers:**
- **Product types for domain concepts.** A structure bundles named fields into a brand-new type, like a struct in C or Rust, or a record in C#. Two structures with the same fields are still different types, for example Cartesian and polar points.
- **`Float`:** `1.2`, `-454.2123215` and `0.0` are Floats; `0` is a Nat unless annotated as `(0 : Float)`.
- **`structure Point where x : Float; y : Float`**. Build one with braces: `def origin : Point := { x := 0.0, y := 0.0 }`. `#eval origin` gives `{ x := 0.000000, y := 0.000000 }`. Read fields with dot notation: `origin.x`.
- **Functions on structures:**
  - `addPoints`: `{ x := 1.5, y := 32 }` plus `{ x := -8, y := 0.2 }` gives `{ x := -6.500000, y := 32.200000 }`.
  - `distance`, the square root of the sum of the squared differences: (1, 2) to (5, -1) is `5.000000`.
- **Same field names, different structures:** a `Point3D` also has `x` and `y`, so `{ x := 0.0, y := 0.0 }` alone fails with "invalid {...} notation, expected type is not known". Annotate it, `({ … } : Point)`, or write `{ x := 0.0, y := 0.0 : Point }`.
- **Updating means copying** *[§1.4.1]:* "set x to 0" means "make a new Point with x = 0 and the other fields from the old one". `def zeroX (p : Point) : Point := { p with x := 0 }`. Writing every field by hand (`{ x := 0, y := p.y }`) is fragile: it breaks when a field is added, invites copy-paste swaps and is long-winded. `fourAndThree` is unchanged after `zeroX fourAndThree`.
- **Behind the scenes** *[§1.4.2]:*
  - Every structure has a constructor, `Point.mk : Float → Float → Point`. Unlike Java or Python constructors, it runs no code; it just holds the data, so it can't validate or preprocess. Rename it with `point ::`.
  - Each field gets an accessor function: `Point.x : Point → Float`. `origin.x` is `Point.x origin`.
  - **Generalized dot notation:** `TARGET.f ARG1 ARG2 …` calls `T.f` where `T` is TARGET's type, and TARGET goes in as the *first argument of type T*, not necessarily the first argument. `"one string".append " and another"`. `fourAndThree.modifyBoth Float.floor` gives `{ x := 4.000000, y := 3.000000 }`, even though the Point is `modifyBoth`'s second argument.
- **Exercises:** `RectangularPrism` and its `volume`; `Segment` (at most two fields) and `length`; which names do `RectangularPrism`, `Hamster` and `Book` (with `makeBook ::`) introduce, and with what types?

**Check:**
- Exercise answers (run): `RectangularPrism.mk : Float → Float → Float → RectangularPrism`; volume of 2×3×4 is `24.000000`; a Segment from (1, 2) to (5, -1) has length `5.000000`. `Hamster` introduces `Hamster`, `Hamster.mk : String → Bool → Hamster`, `Hamster.name : Hamster → String` and `Hamster.fluffy : Hamster → Bool`. `Book` introduces `Book`, `Book.makeBook : String → String → Float → Book`, `Book.title : Book → String`, `Book.author : Book → String` and `Book.price : Book → Float`.

**How it plays in the video:**
- **Constructor blocks** are introduced as a motif: a value is a box with its constructor name on a tab (`Point.mk`) and one slot per field (`x`, `y`). This box shape carries through §§ 7–13.
- **Two points that must not mix:** a Cartesian and a polar point, each a pair of Floats. Different box colours, and a type tag that won't fit the other's slot.
- **distance:** draw the 3-4-5 right triangle between (1, 2) and (5, -1). The legs are 4 and 3, the hypotenuse is 5. The `#eval` output appears on the hypotenuse.
- **Update = copy:** `fourAndThree`'s box stays on the left. A new box is made to its right; the `y` slot is a line pointing back to the old 3.4 (shared), the `x` slot holds a fresh 0. Then `#eval fourAndThree` again shows the old box untouched.
- **Constructors are inert:** a Java constructor drawn as a box with code gears inside; the Lean constructor is an empty frame that takes the parts and holds them. Two frames.
- **Dot notation:** `fourAndThree.modifyBoth Float.floor`. The target slides into the *second* slot of `Point.modifyBoth (f) (p)`, the first slot whose type is Point. Highlight "first argument of the right type".
- **Pause beat (4 s):** show `structure Book where makeBook :: title : String; author : String; price : Float`. "Which names does this create?" Reveal `Book`, `Book.makeBook : String → String → Float → Book` and the three accessors.

**Terms introduced:** structure, product type, field, `Float`, constructor, accessor, structure update (`with`), dot notation.

---

## 7. Inductive types: choices and recursion *[§1.5 intro]*

**What the source covers:**
- **Structures can't express choices** (document owner, editor or reader; the operators of a calculator) or unbounded data (lists, trees, nested expressions).
- **Sum types** allow choices; **recursive types** contain values of themselves; recursive sum types are called **inductive types**, because induction proves things about them. They are consumed by pattern matching and recursive functions.
- **`Bool`** is inductive: `inductive Bool where | false : Bool | true : Bool`. Constructors are inert, as with structures, but there can be more than one. `true` and `false` are exported from the `Bool` namespace.
- **`Nat`** is inductive: `| zero : Nat | succ (n : Nat) : Nat`. 4 is `Nat.succ (Nat.succ (Nat.succ (Nat.succ Nat.zero)))`. Argument names like `n` appear in messages and proofs, but matter less than field names.
- **Comparison with other languages:**
  - In C# or Java, a sealed abstract class `Bool` with subclasses `True` and `False`. Each subclass is a new type, so the class version creates three types where Lean creates one. The Java `Succ` constructor also runs initialisation code.
  - In TypeScript, a tagged union `type Nat = Zero | Succ`. Again more types, but it shows that Lean constructors are like objects carrying a tag.

**Check:** nothing to correct.

**How it plays in the video:**
- **Product vs sum:** a structure box has *all* its slots filled (field AND field); a sum type is a *choice* of boxes (this OR that), drawn as a small rack of differently tabbed boxes, of which a value is exactly one.
- **Bool:** two empty boxes, tabs `true` and `false`.
- **Nat as beads:** `zero` is a small end cap; `succ` is a bead wrapped around another Nat. 4 is four beads on an end cap, drawn as nested boxes that flatten into beads on a string. The bead-string is the Nat motif from here on.
- **The class-hierarchy comparison:** a three-type tree for the Java version vs one type with two constructors for Lean. About 15 seconds; keep TypeScript to one line of narration.

**Terms introduced:** sum type, recursive type, inductive type, `inductive`, `Nat.zero`, `Nat.succ`.

---

## 8. Pattern matching *[§1.5.1]*

**What the source covers:**
- **Matching replaces instance-of checks plus field reads.** One construct both decides which code runs and names the data inside.
- **`isZero`:** `match n with | Nat.zero => true | Nat.succ k => false`. Ladders: `isZero Nat.zero` ⇒ `true`, and `isZero 5` unfolds 5 into succs ⇒ `false`.
- **The bound variable is useful:** `pred` returns `k` from `Nat.succ k`, and returns `Nat.zero` for zero (since Nat has no negatives). `pred 5` ⇒ `4`, `pred 839` ⇒ `838`, `pred 0` ⇒ `0`.
- **Structures can be matched too:** `depth (p : Point3D)` matches `{ x := h, y := w, z := d } => d`. The accessor `p.z` would be simpler here, but structure patterns are sometimes the simplest way to write a function.

**Check:** nothing to correct.

**How it plays in the video:**
- **The matcher:** a value box slides along a row of pattern stencils (the match arms). It drops through the first stencil whose shape fits. When the stencil has a name in a slot (`k`), the contents of that slot get the name and are carried to the right-hand side.
- **`pred 5` ladder:** 5 opens as `succ 4`; the stencil `Nat.succ k` fits; `k` captures 4; the result is 4. Then `pred 0` drops through `Nat.zero` and gives 0.
- **Structure pattern:** a Point3D box meets a stencil with three named holes; `d` lifts out the z field. One frame.

**Terms introduced:** `match`, pattern, pattern variable, branch.

---

## 9. Recursion and termination *[§1.5.2]*

**What the source covers:**
- **Recursive functions mirror recursive data.** `even`: zero is even; `succ k` is even iff `k` is not. This is the **structural recursion** recipe: decide the zero case, then turn the answer for `k` into the answer for `succ k`.
- **Every recursive function must terminate,** by default. That rules out accidental infinite loops, and matters even more for proofs. `evenLoops`, which calls itself on the same `n`, is rejected: "fail to show termination … it is unchanged in the recursive calls".
- **Arithmetic as recursion:**
  - `plus n k` matches on `k`: `n + 0 = n`, and `n + succ k' = succ (n + k')`. The ladder for `plus 3 2` ends in `Nat.succ (Nat.succ 3)` ⇒ `5`.
  - `times` is repeated `plus`, and `minus` is repeated `pred`.
  - The name `k'` ("k prime") signals "related to `k` but not the same".
- **Not everything is structural:** `div n k = if n < k then 0 else succ (div (n - k) k)` terminates whenever `k ≠ 0`, but the recursive call is on `n - k`, not on a piece of the input. Lean rejects it ("failed to prove termination", with the goal `n - k < n`) and asks for evidence that the function stops.

**Check:**
- `div` really does loop when `k = 0`, so the rejection is not just a technicality: as written, `div 5 0` would recurse on `5 - 0 = 5` forever. The video can use this as the reason termination checking matters.
- The source says the manual proof is "explored in the final chapter". The video says only that Lean accepts such functions once it is given a reason they stop.

**How it plays in the video:**
- **`even` on beads:** the bead-string for 3 has its beads peeled off one at a time; each peel flips a true/false light; at the end cap the light starts at true. Read the flips back up: 3 is not even.
- **The recipe card:** "1. What to do at zero. 2. How to turn the answer for k into the answer for k + 1." It recurs as a small card whenever a recursive function is written.
- **Infinite loop rejected:** `evenLoops` drawn as a peel that never removes a bead, an arrow looping back on the same string. Then the "Lean says no" card, cut to "it is unchanged in the recursive calls".
- **`plus 3 2` ladder** in full (about 8 rungs), with the bead picture beside it: two beads move off the right-hand number and are re-wrapped around 3, so 3 + 2 is 3 with two succs wrapped round it.
- **times and minus:** one frame each, code only, with "repeated plus" and "repeated pred" captions.
- **div:** the call `div (n - k) k` drawn with a dashed arrow back to the input. The input shrinks, but not by peeling a bead, so Lean can't see it shrinking. Then `div 5 0` cycles forever, shown as a spinning arrow: *that is exactly why Lean asks*.

**Terms introduced:** recursive function, base case, structural recursion, termination.

---

## 10. Polymorphism: types as arguments *[§1.6 intro]*

**What the source covers:**
- **Types take arguments:** `List Nat`, `List String`, `List (List Point)`, like `List<Nat>` in C# or Java, with a space instead of angle brackets. In functional programming, "polymorphism" means datatypes and definitions that take types as arguments, not subclass overriding.
- **`structure PPoint (α : Type) where x : α; y : α`**. Greek letters are customary for type arguments. `Type` is the type of types, so `Nat`, `List String` and `PPoint Int` all have type `Type`. `natOrigin : PPoint Nat := { x := Nat.zero, y := Nat.zero }`.
- **Polymorphic functions:** `def replaceX (α : Type) (point : PPoint α) (newX : α) : PPoint α := { point with x := newX }`.
  - `#check (replaceX)` gives `(α : Type) → PPoint α → α → PPoint α`: the first argument is *named in the type*, and later arguments refer to it.
  - Giving `Nat` substitutes it into the rest of the type: `replaceX Nat : PPoint Nat → Nat → PPoint Nat`, then `… natOrigin : Nat → PPoint Nat`, then `… 5 : PPoint Nat`.
  - `#eval replaceX Nat natOrigin 5` gives `{ x := 5, y := 0 }`.
- **Types can depend on any value, not just types:** `inductive Sign | pos | neg`. `posOrNegThree (s : Sign) : match s with | Sign.pos => Nat | Sign.neg => Int` returns `(3 : Nat)` or `(-3 : Int)`. Evaluation happens in the expression and in its type at once.

**Check:** nothing to correct.

**How it plays in the video:**
- **PPoint as a template:** the Point box with its two slots stencilled `α`. Drop `Nat` into the α socket on the tab, and both slots turn Nat-coloured.
- **The substitution in the type:** `(α : Type) → PPoint α → α → PPoint α` on one line. Feed `Nat`, and every α in the rest of the type flips to `Nat`, in the same gold glow used for value substitution in § 4. Caption: *the same rule, one level up*.
- **posOrNegThree,** a short teaser: one function, two possible return types; the `match` in the type and the `match` in the body move in lockstep. Caption: *types that depend on values: this is what "dependent types" means.* Keep it under a minute.

**Terms introduced:** polymorphism, type argument, `Type`, α, dependent function type.

---

## 11. Lists *[§1.6.1]*

**What the source covers:**
- **`List`** is the standard linked list, with bracket syntax: `def primesUnder10 : List Nat := [2, 3, 5, 7]`.
- **It is an inductive type:** `inductive List (α : Type) where | nil : List α | cons : α → List α → List α`. (The real definition differs slightly.) `[2, 3, 5, 7]` is `List.cons 2 (List.cons 3 (List.cons 5 (List.cons 7 List.nil)))`.
- **A list is a Nat with data hanging off each succ.** Length replaces each `cons` with `succ` and `nil` with `zero`:
  - `length String ["Sourdough", "bread"]` ⇒ … ⇒ `Nat.succ (Nat.succ Nat.zero)` ⇒ `2`.
- **Functions follow the shape of the data:** recursive types give recursive functions, and polymorphic types give polymorphic functions.
  - `def length (α : Type) (xs : List α) : Nat := match xs with | List.nil => Nat.zero | List.cons y ys => Nat.succ (length α ys)`.
- **Names:** `xs` and `ys` are plural ("exes", "whys"). Patterns can use `[]` and `y :: ys` instead of nil and cons.

**Check:** nothing to correct.

**How it plays in the video:**
- **Cons cells:** `[2, 3, 5, 7]` unfolds into a chain of two-slot cells (value, next) ending in a `nil` cap. This chain is the List motif from here on.
- **The key morph:** the Nat bead-string from § 7 and the list chain are laid side by side. Each cons cell is a bead with a value dangling from it. Then `length` runs: each cons turns into a bead and drops its value, and the nil cap turns into zero. Two beads: 2. Caption: *a list is a number with luggage.*
- **Shape of data, shape of code:** the two-constructor rack for `List` sits next to the two-arm `match` in `length`, joined by lines. One frame.
- **Syntax sugar:** `List.nil` → `[]` and `List.cons y ys` → `y :: ys`, morphing in place.

**Terms introduced:** `List`, `nil`, `cons`, `::`, head, tail.

---

## 12. Implicit arguments *[§1.6.2]*

**What the source covers:**
- **Passing the type is bureaucratic** when the later arguments already decide it. Curly braces make an argument implicit: `def replaceX {α : Type} (point : PPoint α) (newX : α)`. Then `replaceX natOrigin 5` works, and so does `length primesUnder10` (giving `4`).
- **Standard library:** `List.length`, so `primesUnder10.length` gives `4`.
- **Supplying an implicit argument by name:** `List.length (α := Int) : List Int → Nat`.
- **When inference fails:** `[].head?` gives two errors, "don't know how to synthesize implicit argument `α`", with `?m.3`. `?m.N` is a **metavariable**, an unknown part of the program. The two messages share the same metavariable: Lean knows the two unknowns are the same, but not what it is. Fix: `[].head? (α := Int)` or `([] : List Int).head?`, both giving `none`.

**Check:** nothing to correct. (Exact metavariable numbers depend on the Lean version; show `?m.3` as built.)

**How it plays in the video:**
- **Braces hide the type:** `(α : Type)` becomes `{α : Type}`, and in the call the `Nat` argument fades out. Lean fills in the hidden argument by looking at `natOrigin`'s type tag.
- **The empty list:** `[]` is a cons-chain with nothing in it, so there is no value to read the type from. Two question-mark chips `?m.3` appear in the two slots that need it, and a thread joins them (same unknown). Then `(α := Int)` drops into the thread and both chips turn Int.

**Terms introduced:** implicit argument, type inference, named argument, metavariable.

---

## 13. The built-in toolkit: Option, Prod, Sum, Unit, Empty *[§1.6.3]*

**What the source covers:**
- **Option instead of null** *[§1.6.3.1]:* `inductive Option (α : Type) | none | some (val : α)`. An `Option Int` can't be used where an `Int` is expected, so the null check can't be forgotten.
  - Unlike C# or Kotlin nullable types, Options nest: `Option (Option Int)` has `none`, `some none` and `some (some 360)`, while Kotlin treats `T??` as `T?`.
  - `List.head?` returns an Option (`_` in a pattern matches anything without naming it). The naming convention is `head?` (Option), `head!` (crashes on bad input), `headD` (default value), and `head` (needs evidence that the list is non-empty). `?` and `!` are just part of the name.
  - `primesUnder10.head?` gives `some 2`.
- **Prod** *[§1.6.3.2]:* `structure Prod (α β : Type) where fst : α; snd : β`, written `α × β` with pairs `("five", 5)`. Both the type and the pair notation are right-associative: `String × Int × Nat` is `String × (Int × Nat)`. Prefer your own structures for domain concepts; use Prod for generic code or tiny cases.
- **Sum** *[§1.6.3.3]:* `inductive Sum (α β : Type) | inl : α → Sum α β | inr : β → Sum α β` (left and right injection), written `α ⊕ β`.
  - Pet names: `def PetName : Type := String ⊕ String`, with dogs as `inl` and cats as `inr`.
  - `howManyDogs` counts the `inl`s; on `[Spot, Tiger, Fifi, Rex, Floof]` it gives `3`.
  - Function calls bind tighter than infix operators: `howManyDogs morePets + 1`.
- **Unit** *[§1.6.3.4]:* one constructor `unit`, written `()`. It is a placeholder in polymorphic code (`ArithExpr Unit` when there are no source positions to annotate). It plays the role of C's `void` return, without a special feature.
- **Empty** *[§1.6.3.5]:* no constructors, so no value. It marks unreachable code, and `Sum α Empty` rules out a constructor.
- **Why "sum" and "product"** *[§1.6.3.6]:* if α has n values and β has k, then `α ⊕ β` has n + k and `α × β` has n × k. With Bool (2) and Unit (1), `Bool × Unit` has 2 values and `Bool ⊕ Unit` has 3.
- **Exercises:** last entry of a list as an Option; `List.findFirst?`; `Prod.switch`; PetName as a custom type; `zip`; `take`; distribute `α × (β ⊕ γ) → (α × β) ⊕ (α × γ)`; `Bool × α → α ⊕ α`.

**Check:**
- Exercise answers (run): `[1, 2, 3].last?` ⇒ `some 3`; `[1, 4, 6, 9].findFirst? (· > 5)` ⇒ `some 6`; `("five", 5).switch` ⇒ `(5, "five")`; `zip [1, 2, 3] ["a", "b"]` ⇒ `[(1, "a"), (2, "b")]`; `take 3 ["bolete", "oyster"]` ⇒ `["bolete", "oyster"]`; `take 1 …` ⇒ `["bolete"]`. The two type-arithmetic functions type-check (in Lean v4.36.0-rc2).
- The counting rule holds for finite types only. Nat and List have infinitely many values, so the video says "when the types have finitely many values".

**How it plays in the video:**
- **Option as a gift box:** `some` holds a value, `none` is the empty box. A plain Int can't go into an Option-shaped slot, and the reverse doesn't fit either. Nested Options are boxes in boxes: `none`, `some none` (a box holding an empty box), `some (some 360)`. Kotlin's `T??` collapses the nest into one box.
- **The suffix family:** four buttons, `head`, `head?`, `head!` and `headD`, each pressed on an empty list: one asks for evidence, one returns `none`, one crashes (shown as a small red burst), one returns the default.
- **Prod and Sum on one frame:** `×` as a two-slot box (both filled), `⊕` as a two-door box (one door open). Pets: five name tags in a row; inl tags have a dog-ear corner and inr tags a cat-ear corner. `howManyDogs` counts the dog-ears: 3.
- **Unit and Empty:** a single empty box (only one value: `()`) and a box drawn in dashes that can't be opened (no values). One frame each.
- **Counting:** a 2 × 1 grid for `Bool × Unit` (2 cells) and a 2 + 1 row for `Bool ⊕ Unit` (3 cells). Then the general rule, n × k and n + k.
- **Pause beat (4 s):** "How many values does `Bool × Bool` have? And `Bool ⊕ Bool`?" Reveal 4 (a 2 × 2 grid) and 4 (a 2 + 2 row), the same number for different reasons. (This extends the source's Bool/Unit example; both counts are immediate.) Alternative pause: `take 3 ["bolete", "oyster"]` ⇒ the whole list.

**Terms introduced:** `Option`, `some`, `none`, `Prod`, `×`, pair, `Sum`, `⊕`, `inl`/`inr`, `Unit`, `()`, `Empty`, sum and product types.

---

## 14. Messages about datatypes *[§1.6.4]*

**What the source covers:**
- **Universe levels:** `inductive MyType : Type | ctor : (α : Type) → α → MyType` gives "Invalid universe level". A constructor that takes an arbitrary type needs a bigger type. For now, make the type an argument of the inductive type itself.
- **Non-positive occurrence:** `| ctor : (MyType → Int) → MyType` gives "(kernel) arg #1 of 'MyType.ctor' has a non positive occurrence of the datatypes being declared". Allowing it would undermine Lean's logic.
- **Matching a pair breaks termination checking:** `sameLength` matching on `(xs, ys)` is rejected. Matching nested, one parameter at a time, works. (Simultaneous matching, § 17, is the neater fix.)
- **Forgetting a type argument:** `| ctor : α → MyType` gives "type expected, got (MyType : Type → Type)". `MyType` needs an argument to be a type. The same happens with `def ofFive : MyType := ctor 5`.
- **Display code:** `#eval WoodSplittingTool.axe` works, but `#eval allTools` (a list of them) fails with "Could not synthesize a `ToExpr`, `Repr`, or `ToString` instance". Adding `deriving Repr` (as in `Firewood`) makes Lean generate the display code when the type is defined.

**Check:**
- The universe-level fix is explained "in a later chapter". The video gives only the practical fix (make the type a parameter) and says no more.
- The source's pointer to "simultaneous matching, described in the next section" is off by two sections. This doesn't matter in the video, which uses § 17's order.

**How it plays in the video:**
- A **"Lean says no" gallery**: five cards fanned out. The two that teach something get a frame each:
  - **deriving Repr:** a type with no printer. Add `deriving Repr`, and a small printer icon snaps onto the type's tab. Then `[Firewood.birch, Firewood.pine, Firewood.beech]` prints.
  - **"type expected":** `MyType` drawn as a template with an empty α socket. A template isn't a type until the socket is filled.
- **Non-positive occurrence** gets one sentence: some recursive shapes would let you write a loop that never ends, and Lean's logic can't allow that (the same reason as termination in § 9).
- The universe-level and sameLength cards are named and set aside: "the fix is to make the type a parameter" and "we'll see the clean fix for this one in a moment" (only if § 17 is in the same video; otherwise skip the second).
- This section can be cut to under 2 minutes if time is short.

**Terms introduced:** universe level (named only), strict positivity (as "non-positive occurrence"), `deriving Repr`.

---

## 15. Characters, strings and slices *[§1.7]*

**What the source covers:**
- **Strings are Unicode**, a sequence of characters (Unicode code points). Write strings as `"…"` and characters as `'…'`, of types `String` and `Char`.
  - `"Hello, " ++ "world"` gives `"Hello, world"`.
  - `String.push "Hello" '!'`, or `"Hello".push '!'`, gives `"Hello!"`.
- **Slices** *[§1.7.1]:* a string is stored as UTF-8 bytes, so removing even one character can mean copying the rest. Many operations return a **`String.Slice`** instead: a reference to a string plus start and end positions. Several slices can share one string.
  - Operations that return slices: `trimAscii`; `drop` and `dropEnd` (by count); `dropWhile` and `dropEndWhile` (by pattern).
  - `(("small tortoiseshell".drop 6).dropEnd 5).copy` gives `"tortoise"` with no intermediate string, and `copy` makes a real string again.
  - Slices don't cache a character count, so finding their length isn't efficient; `isEmpty` is.
- **Matching patterns** *[§1.7.2]* (not the same as `match` patterns), which can be:
  - a character: `"red admiral".dropEndWhile 'l'` gives `red admira`, with no quotes because it is a slice;
  - a string: `"the the butterfly".dropWhile "the "` gives `butterfly`. Partial matches stay: `("a gray grayling".drop 2).dropWhile "gray "` gives `grayling`;
  - a predicate: `("red admiral".dropEndWhile Char.isAlpha).copy` gives `"red "`.
- **Messages** *[§1.7.3]:*
  - no pattern: "don't know how to synthesize implicit argument `ρ`";
  - a non-pattern such as `[12]`: "failed to synthesize instance of type class String.Slice.Pattern.BackwardPattern [12]".

**Check:**
- **"An array of bytes paired with a cached character count":** in Lean v4.36.0-rc2, `#print String` shows the fields `toByteArray : ByteArray` and a proof `isValidUTF8`. Any cached count lives in the runtime object, not in the logical definition, and I haven't verified it. The video says "stored as UTF-8 bytes" and leaves out the cached count.
- Verified (run): `"small tortoiseshell".drop 6 : String.Slice`, displayed as `tortoiseshell` without quotes. The full string has 19 characters.
- The source says these functions use "features that are explained later in the book, namely type classes and dependent types". The video doesn't say this.

**How it plays in the video:**
- **Char vs String:** a single tile `'!'` vs a row of tiles `"Hello"`; `push` snaps the tile onto the end.
- **UTF-8 bytes:** the tile row lifts to show bytes underneath; most letters are one byte, but an `α` tile sits on two. That is why counting and cutting are not free.
- **The slice window:** "small tortoiseshell" as a tile row; a bracketed window opens over it; `drop 6` slides the left bracket right by 6, and `dropEnd 5` slides the right bracket left by 5. The tiles never move. `copy` lifts the windowed tiles out as a new row: `"tortoise"`. This is the hero image of the section.
- **Three kinds of pattern:** one frame each, with the window edge eating characters: `'l'` (a single l), `"the "` (whole words, twice), and `Char.isAlpha` (letters until the space). Point out the missing quotes once.
- **Messages:** both cut to one line, with the reading "you didn't say what to drop" and "a list of numbers isn't something you can search for in text".

**Terms introduced:** `Char`, `String`, `++`, UTF-8, `String.Slice`, `copy`, pattern (string search sense).

---

## 16. Less to write: auto-implicits, pattern definitions, type inference *[§1.8.1, §1.8.2, §1.8.4]*

**What the source covers:**
- **Automatic implicit parameters:** mention `α` without declaring it, and Lean adds `{α : Type}`: `def length (xs : List α) : Nat`.
- **Pattern-matching definitions:** move the arguments to the right of the colon and write the match arms directly: `def length : List α → Nat | [] => 0 | y :: ys => Nat.succ (length ys)`.
  - Several arguments are separated by commas: `drop : Nat → List α → List α` with `| Nat.zero, xs => xs | _, [] => [] | Nat.succ n, x :: xs => drop n xs`.
  - Named arguments and patterns can be mixed: `fromOption (default : α) : Option α → α`, which is `Option.getD` in the library. `(some "salmonberry").getD ""` gives `"salmonberry"`; `none.getD ""` gives `""`.
- **Type inference** *[§1.8.4]:* types can often be left out, both on `def` and on `let`.
  - Literals usually work, though Lean may pick a more specific type than you meant (`14 : Nat`).
  - Return types often work, but parameters usually need annotations.
  - Write *more* annotations rather than fewer: they say what you meant, they make errors appear in the right place, they guide writing (the type is a spec), and inference is best-effort, with no "most general" type in a system this expressive.
  - `def unzip pairs := …` with no types gives "Invalid match expression: This pattern contains metavariables".
  - `def id (x : α) := x` works; `def id x := x` gives "Failed to infer type of binder `x`".
  - Rule of thumb: "failed to infer" or a metavariable in a message means *add a type*.

**Check:** nothing to correct.

**How it plays in the video:**
- **Shrinking `length`:** the full § 12 definition sits on screen; `{α : Type}` fades out (auto-implicit); then `(xs : List α) … match xs with` collapses into `: List α → Nat` with the arms moving up to replace `:=`. Three versions, one morph. The ending is: *same function, a third of the ink*.
- **`drop` with two patterns:** the arms as a 3-row table (number column, list column).
- **getD:** two one-line evals.
- **When to annotate:** a four-point card (intent, error location, writing aid, best-effort). Then the two failures, `unzip pairs` and `id x`, each cut to one line, ending on the rule of thumb.

**Terms introduced:** auto-bound implicit, pattern-matching definition, type inference.

---

## 17. Naming and matching: let, simultaneous matching, number patterns, if let *[§1.8.3, §1.8.5, §1.8.6, §1.8.9]*

**What the source covers:**
- **`let` for local definitions** *[§1.8.3]:* naming an intermediate value makes code clearer, and computes it once instead of twice.
  - `unzip` written naively calls `unzip xys` twice per element, which takes exponential time.
  - `let unzipped : List α × List β := unzip xys` fixes it. The body goes on the next line at the same column or less; use `;` to keep it on one line.
  - Pattern `let` works when one pattern covers every case: `let (xs, ys) := unzip xys`.
  - Recursive local functions need `let rec`: `reverse` uses a `helper` that moves entries onto `soFar`.
- **Simultaneous matching** *[§1.8.5]:* `match n, xs with | Nat.zero, ys => ys | …`. It looks like matching a pair, but Lean keeps the link between each value and its pattern. That is why `sameLength` matching `(xs, ys)` fails termination checking, and `match xs, ys with` is accepted.
- **Number patterns** *[§1.8.6]:* `| 0 => true | n + 1 => not (even n)`. `n + 2` means two succs around `n`, so `halve` is `| 0 => 0 | 1 => 0 | n + 2 => halve n + 1`. The literal must be on the right: `2 + n` gives "Invalid pattern(s): `n` is an explicit pattern variable, but it only occurs in positions that are inaccessible to pattern matching". `halve n + 1` means `(halve n) + 1`.
- **`if let`** *[§1.8.9]:* when only one constructor matters. With an `Inline` type (lineBreak, string, emph, strong), `Inline.string?` can be written `if let Inline.string s := inline then some s else none`, which reads better than a two-arm `match`.

**Check:**
- **Naive `unzip`:** each element doubles the number of recursive calls. A list of n pairs makes 1 + 2 + 4 + … + 2ⁿ = 2ⁿ⁺¹ − 1 calls, versus n + 1 with `let`. For n = 3 that is 15 calls versus 4. The source says "exponential time", which is correct.
- **`halve 5`** ⇒ `halve 3 + 1` ⇒ `(halve 1 + 1) + 1` ⇒ `(0 + 1) + 1` ⇒ `2`. Checked by hand; this is the pause beat below.

**How it plays in the video:**
- **The call tree:** naive `unzip` on 3 pairs as a binary tree of calls, 15 nodes, which grows explosively when a 4th pair is added (31). Then the `let` version as a straight line of 4 nodes. This is the hero image of the section: *naming a value is also saving it*.
- **`let` pattern:** `unzipped.fst` and `unzipped.snd` collapse into `(xs, ys)`.
- **`reverse` with `let rec`:** two cons-chains; entries hop one at a time from the input onto `soFar`, landing reversed.
- **Simultaneous matching:** the `sameLength` pair version with a pair box hiding the link (rose); then the comma version with two direct threads from `xs` and `ys` to their patterns (green). Lean can follow the threads, so it can see the lists shrinking.
- **Number patterns:** `n + 1` drawn as one bead wrapped round `n`, and `n + 2` as two. `2 + n` is shown as the bead-string written backwards, which Lean can't peel.
- **Pause beat (4 s):** "Using `halve : 0 ↦ 0, 1 ↦ 0, n + 2 ↦ halve n + 1`, what is `halve 5`?" Reveal the ladder ⇒ `2`.
- **`if let`:** a single frame, the two-arm match morphing into the if-let.

**Terms introduced:** `let`, `let rec`, local definition, simultaneous matching, `n + 1` patterns, `if let`.

---

## 18. Functions without names, names in namespaces, and two shorthands *[§1.8.7, §1.8.8, §1.8.10, §1.8.11]*

**What the source covers:**
- **Anonymous functions** *[§1.8.7]:* `fun x => x + 1 : Nat → Nat`; with types, `fun (x : Int) => x + 1`; with implicits, `fun {α : Type} (x : α) => x`.
  - Called lambda expressions after the λ of mathematics; Lean accepts `λ`, but `fun` is usual.
  - Pattern arms work too: `fun | 0 => none | n + 1 => some n`. Lean echoes it back as a named argument with a `match`, because shorthand expands into simpler syntax and the abstraction sometimes leaks.
  - `def double : Nat → Nat := fun | 0 => 0 | k + 1 => double k + 2`.
  - **The centred dot:** `(· + 1)`. The dot makes a function of the nearest enclosing parentheses: `(· + 5, 3)` is a function returning a pair, while `((· + 5), 3)` is a pair holding a function. Several dots become arguments left to right: `(· , ·) 1 2` ⇒ `(1, ·) 2` ⇒ `(1, 2)`.
  - `(fun x => x + x) 5` and `(· * 2) 5` both give `10`.
- **Namespaces** *[§1.8.8]:* `List.map` and `Array.map` don't clash.
  - `def Nat.double` puts a name into `Nat`, so `(4 : Nat).double` gives `8`.
  - `namespace NewNamespace … end NewNamespace` groups definitions (`triple`, `quadruple`).
  - `open NewNamespace in` opens a namespace for one expression or command; `open` alone opens it for the rest of the file.
- **Positional structure arguments** *[§1.8.10]:* `⟨1, 2⟩` (typed `\<` and `\>`, not `<` and `>`) builds a Point when the type is known. `#eval ⟨1, 2⟩` alone fails with "Invalid `⟨...⟩` notation: The expected type of this term could not be determined"; `(⟨1, 2⟩ : Point)` works.
- **String interpolation** *[§1.8.11]:* `s!"three fives is {NewNamespace.triple 5}"` gives `"three fives is 15"`, like Python's f-strings. Interpolating a function fails with "failed to synthesize instance of type class ToString (Nat → Nat)". Lean keeps a table of how to turn types into strings, and functions have no entry.

**Check:**
- "Six non-whitespace characters introduce `fun x => x + 1`" is right: `fun`, `x`, `=>` make 6, and the body `x+1` is 3.
- The source sends readers to "the chapter on type classes" for the ToString table. The video calls it a lookup table and stops there.

**How it plays in the video:**
- **`fun` as an unnamed machine:** the `add1` machine from § 4 loses its nameplate and still works.
- **The dot:** `fun x => x + 1` shrinks into `(· + 1)`: `fun x =>` evaporates, and the `x` in the body turns into a dot. Then the two-dots ladder `(· , ·) 1 2` ⇒ `(1, ·) 2` ⇒ `(1, 2)`, with each dot filled left to right. Then the parentheses rule: draw the parentheses the dot binds to, glowing, in both `(· + 5, 3)` and `((· + 5), 3)`.
- **Namespaces as folders:** `List/`, `Array/`, `Nat/`, `NewNamespace/` with names inside; `open … in` puts a temporary shortcut on the desktop that vanishes after one expression.
- **⟨1, 2⟩:** angle brackets beside the less-than and greater-than signs, which look similar but are different characters. Then the "expected type" error and the annotation fix, one frame.
- **`s!`:** curly-brace holes in a string fill with values; a function dropped into a hole bounces off ("no way to print a function"), the same reason as the very first error in § 2. Close the loop on that.

**Terms introduced:** anonymous function, `fun`, lambda, `·` shorthand, namespace, `open`, `⟨…⟩`, string interpolation, `s!`.

---

## 19. Wrap-up *[§1.9]*

**What the source covers (the summary):**
- **Evaluation:** sub-expressions are replaced by values until a value is left. `if` and `match` branches wait for their condition. Variables never change: they are placeholders for values, not addresses. Values come from `def`, `let`, function arguments and pattern matching.
- **Functions:** first-class; exactly one argument each (currying); no arguments means a `Unit` argument. There are three ways to make one: `fun`, `·`, and `def` or `let`.
- **Types:** every expression has one. A literal like `3` is really two different expressions (one Nat, one Int) spelled the same way. Write most types out. Polymorphism passes types like any other argument, and naming an argument lets later types mention it.
- **Structures and inductive types:** brand-new types with inert constructors. Use `structure` for products and `inductive` for sums. Pattern matching uses the constructors' own syntax, so *knowing how to build a value means knowing how to take it apart*.
- **Strings and slices:** UTF-8 strings, and slices that move positions instead of copying.
- **Recursion:** every recursive function must provably terminate, because otherwise Lean's logic would break. Calls must be on structurally smaller inputs, or come with evidence. The same reason bans constructors that take functions from the type being defined.

**Check:**
- The summary points to *Theorem Proving in Lean 4* for proofs. The video doesn't name other resources unless the user wants an end card.

**How it plays in the video:**
- **Six cards** fly back in: the rewrite ladder (evaluation), the curried machine (functions), the type tag (types), the constructor box with a matching stencil (data), the slice window (strings), and the bead-string being peeled (recursion). Each card gets one sentence.
- **The line to end on:** *knowing how to build a value means knowing how to take it apart.* Show a constructor box and its stencil fitting together.
- **Closing beat:** back to the first frame's `#eval 1 + 2` ⇒ `3`, now with the type tag, the ladder and the bead-string all faintly behind it. *Everything evaluates.*

---

## 20. Running order, runtime and possible split

| § | Section | Est. min | Pause beat |
|---|---|---|---|
| 1 | What Lean is, and how you talk to it | 3.0 | |
| 2 | Evaluation | 4.5 | "ABC" two ways; `if 3 == 4` |
| 3 | Types | 3.0 | |
| 4 | Definitions and functions | 5.0 | type of `joinStringsWith ": "` |
| 5 | Types are values too | 2.5 | |
| 6 | Structures | 6.0 | names introduced by `Book` |
| 7 | Inductive types | 3.5 | |
| 8 | Pattern matching | 3.0 | |
| 9 | Recursion and termination | 5.0 | |
| 10 | Polymorphism | 4.5 | |
| 11 | Lists | 3.5 | |
| 12 | Implicit arguments | 3.0 | |
| 13 | Option, Prod, Sum, Unit, Empty | 6.5 | values in `Bool × Bool` / `Bool ⊕ Bool` |
| 14 | Messages about datatypes | 2.5 | |
| 15 | Characters, strings and slices | 4.0 | |
| 16 | Less to write | 4.0 | |
| 17 | Naming and matching | 5.0 | `halve 5` |
| 18 | Anonymous functions, namespaces, shorthands | 4.5 | |
| 19 | Wrap-up | 2.0 | |
| | **Total** | **≈ 75.5** | |

As one piece this is too long, and the material breaks cleanly in four places. **Suggested split into four standalone videos:**

| Video | Working title | Sections | Est. min | Opens with |
|---|---|---|---|---|
| A | **Everything Evaluates** | §§ 1–5 | ≈ 18 | (nothing needed) |
| B | **Build It, Take It Apart** | §§ 6–9 | ≈ 18.5 | 45 s recap: `#eval`, function application by spaces, `def`, function types |
| C | **Any Type Will Do** | §§ 10–14 | ≈ 21 | 60 s recap: constructor boxes, `match`, the Nat bead-string |
| D | **Saying It Shorter** | §§ 15–18 + § 19 | ≈ 20.5 | 60 s recap: `List`, `{α}`, Option and pairs; § 19 becomes D's ending, recapping all four |

Alternatives:
- **Three videos (≈ 25 min each):** §§ 1–6, §§ 7–13, §§ 14–19. These are longer than the usual ~20 minutes.
- **Trim first:** § 14 can go down to 1 minute (keep `deriving Repr` only), § 5 can fold into § 4, and the tools frame in § 1 can be dropped. That saves about 4 minutes overall.

The four-way split keeps every pause beat with the section that sets it up. Each video ends on a picture that the next one re-introduces rather than assumes: A on types as values, B on termination, C on the datatype gallery, D on the six summary cards.

---

## 21. Visual language and recurring motifs *(provisional)*

- **Editor + infoview:** code on the left in a dark editor panel; Lean's reply on the right in the infoview (teal for values, rose for errors, amber for warnings). This frame persists in every section that shows `#eval` or `#check`.
- **The rewrite ladder:** expressions stacked with ⇒ between them; the sub-expression being replaced glows gold before it changes.
- **Type tags:** small teal chips hanging off values (`: Nat`). `#check` reads the tag, and `#eval` opens the box.
- **Constructor boxes:** a value is a box with a tab naming its constructor and one slot per field. Sum types are racks of differently tabbed boxes; a value is exactly one of them.
- **Pattern stencils:** match arms are cut-out shapes; a value drops through the first one it fits, and named holes capture contents.
- **The Nat bead-string:** `succ` beads on a `zero` end cap. Lists are bead-strings with luggage (cons cells with values hanging off).
- **Curried machines:** a function is a machine with one input slot; multi-argument functions output another machine.
- **The slice window:** brackets sliding over a row of character tiles that never move.
- **"Lean says no" cards:** rose-edged cards with the message cut to one or two lines, then a plain-English reading under it.
- **Colours (provisional):** values gold, types teal, constructors/keywords lilac, errors rose, structure/sharing green, unknowns (metavariables) grey with a "?" glyph.

---

## 22. Source quality summary

- **Code and messages are reliable.** The book's build compiles every example and compares every message against Lean (here v4.36.0-rc2), and the build finished cleanly. All the exercise answers above were run separately in the same version.
- **Prose issues, all minor:**
  - The cached character count in the String representation isn't visible in `#print String`, so it is unverified (§ 15). The video leaves it out.
  - A cross-reference to "the next section" for simultaneous matching is really two sections on (§ 14).
  - Currying is named for Curry but not invented by him (§ 4).
  - The type-arithmetic counting holds for finite types only (§ 13).
- **Forward references to remove** (standalone rule): Hello, World! and batch mode (§ 1, § 2), the final chapter on termination proofs (§ 9), the later chapter on universes (§ 14), type classes and dependent types for string patterns (§ 15), the type-class chapter for `ToString` (§ 18), and *Theorem Proving in Lean 4* (§ 19).
- **Version drift:** messages and metavariable numbers (`?m.3`) are exact for v4.36.0-rc2. If the decks are built against another Lean version, re-run the examples before freezing the frames.
