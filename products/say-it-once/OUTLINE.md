# Say It Once *(working title)*
### Monads in Lean, in four parts: one shape behind null checks, errors, logs and counters; the Monad class, its laws and an evaluator that doesn't mind which monad; effects you choose yourself (none, search, an environment); and what do and IO really are

*An outline for four videos on *Functional Programming in Lean*, "Monads" (source text extracted from `material/fp-lean/`, the Monads pages: §4 to §4.7.5). Builder tags like *[§4.1.2]* name the source's headings, for the builder only. Every program, reply and Lean message on screen was run with Lean v4.36.0-rc2 (by full path), and all 36 Lean cases were also run with v4.33.0, which the source was built with: the two agree on every one. `check/check.py` reruns all 37 cases (36 Lean, 1 Python) in a scratch copy and diffs against `check/expected/`: 37/37 match.*

Rendered videos (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **Four videos, each standalone.**
  - ***Say It Once*** (Part 1 here, ~13 min): looking up the first, third, fifth and seventh entries of a list, and the same nesting appearing for `Option`, `Except`, a log and a counter; the `andThen` helper that removes it each time; infix operators, associativity and precedence; `WithLog` and `State`; the shape they share, called a monad.
  - ***Pure and Bind*** (Part 2 here, ~10 min): type classes in two sentences; the `Monad` class (`pure`, `bind`, `>>=`); one function for every monad; `mapM`; `State` and `WithLog` as instances; the identity monad and why Lean needs a hint; the three laws, and an instance that breaks them; an arithmetic evaluator that works with `Option` or `Except`, with division passed in.
  - ***Bring Your Own Effects*** (Part 3 here, ~12 min): why encode effects at all; special operators, `Empty` and `nomatch`; nondeterministic search with `Many`, its laws, `addsTo`, and search inside the evaluator; the reader monad, derived by following the types, with operators looked up by name.
  - ***Behind the Do*** (Part 4 here, ~12 min): the four rules that turn `do` into `>>=`; a non-unit line and its error; `do` in `Option` and `State`; nested actions `(← …)`; `IO` peeled back to `EIO`, `EST`, `EST.Out` and the world token; shared argument types, leading dots, or-patterns and what names they may use.

  "Part 1" to "Part 4" are labels for the builder. No video says them, and none mentions another. Each part recaps what it needs in its first beats: Part 1 recaps `Option`, list lookup with `?`, `match`, pairs and `fun`; Part 2 recaps the four monads of Part 1 and what a type class is; Part 3 recaps `pure`, `bind` and the evaluator; Part 4 recaps `pure` and `bind`, and `do` in an `IO` program.
- **It never points at its source.** Not "the book", "chapter", "section", "listing" or "exercise", and no section numbers. It names no people. It makes no forward references: the source's "will be presented later" (the real `Monad` class) is answered with one sentence on the spot, and its back-references (the running-programs material, "this chapter's introduction") are replaced by recaps.
- **Code and Lean's messages are exact,** as v4.36.0-rc2 prints them (Appendix A lists every difference from the printed text). A message is cropped to the lines being discussed and labelled *output trimmed*. Code that isn't in the source is tagged *for example*; a definition shown in the source's simplified form is tagged *simplified*; anything drawn that isn't real output is tagged *illustration*; code in another language is grey and tagged *sketch* or *another language*.
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each video has **three pause beats**, each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, moving only while the narration is on it. During a countdown only the question and the ring show, and nothing moves. No signature device repeats within a video, across the four, or from earlier outlines in `products/` (grepped; Appendix F). The exceptions are the named recurring elements (the Lean code card, the coupling, the plug socket, the countdown ring), and callbacks named as such.
- **Heavy effects (Remotion), each used once in all four videos, for one meaning:**
  - **Part 1:**
    - `chromaticAberration`, a function doing two jobs at once, its colour channels pulled apart into the lookups and the checks (S2-3);
    - `linearGradient`, each value flowing down into the next step of a pipeline (S2-5);
    - `speckle`, photocopy grain on the nesting that comes back for `Except`: a copy of the code before (S3-3);
    - `tear`, a chain of lookups torn at the first one that fails, the rest never run (S3-5);
    - `turbulentDisplace`, a log file outside Lean's world of functions, churning, while the inside stays still (S4-1);
    - `radialWipe`, `set` sweeping a counter's old value away without reading it (S5-3).
  - **Part 2:**
    - `glow`, the library's own `>>=` lit from within as it's named (S1-4);
    - `pixelate`, the `Id` wrapper breaking up and leaving the value where it was: it was never really there (S4-1);
    - `radialProgressiveBlur`, Lean seeing that some monad is needed and nothing that says which: one sharp `?m.6`, everything else blurred (S4-2);
    - `wave`, `pure` passing through `bind` like a ripple that leaves the line undisturbed (S5-1);
    - `filmBurn`, a `bind` that ignores its steps, burnt through (S5-3);
    - `lightning`, the division by zero at the top of the tree (S6-3).
  - **Part 3:**
    - `brightness`, effects made visible in a function's type (S1-1);
    - `noise`, the static of a socket of type `Empty`, through which nothing can come (S2-2);
    - `linearProgressivePixelate`, the rest of a `Many` that isn't computed yet, coarser the further away (S3-2);
    - `shine`, a law confirmed: one pass along the `=` (S3-5);
    - `barrelDistortion`, the space of choices swelling as a search goes on (S3-7);
    - `contourLines`, the briefing chart every pilot is given: the environment, the same for all (S4-2);
  - **Part 4:**
    - `shadowsHighlights`, the bind translation showing through a `do` block, as if it had been underneath all along (S1-2);
    - `invert`, IO seen from outside, then turned inside out to be seen from inside (S3-1);
    - `venetianBlinds`, the nineteen kinds of `IO.Error`, one slat each (S3-3);
    - `zoomBlur`, rushing down from `IO` into `EIO`, then `EST` (S3-4);
    - `pixelDissolve`, `Void` erasing the world from compiled code (S3-5);
    - `snowFall`, the real world going on in all its detail, outside, while only a token is passed (S3-7).
- **JS devices** (from `JS_ANIMATION_CAPABILITIES.md`, all new, each used once, for one meaning; Appendix C has the ledger rows):
  - **Part 1:** Matter.js **composite stack** *(untried)*, nested matches as slabs piling up and leaning further right with each lookup (S2-2); Rapier **ray cast** *(untried)*, a chain of lookups that stops at the first missing index (S2-8); three.js **`Line2` fat line** *(untried)*, the walk that numbers a tree, a counter riding its tip (S5-4).
  - **Part 2:** D3 **arc ring** *(untried)*, `mapM increment`'s state as arcs round a ring, the list read off their start angles (S3-3); Rapier **glued in either order** *(untried)*, associativity: two assemblies joined in different orders that come out the same (S5-2); Matter.js **mobile** *(untried)*, an expression hanging as a mobile that falls when one division fails (S6-2).
  - **Part 3:** three.js **marching-cubes blobs** *(untried)*, `Many`'s bind: one blob of answers pinching into one per answer, then merging (S3-4); Rapier **character controller** *(untried)*, two choices walking up an expression, one stopped by a division by zero (S3-10); three.js **shared light** *(untried)*, one environment lighting every node at once (S4-6).
  - **Part 4:** Matter.js **lift-out** *(untried)*, nested actions popping out of a line into `let`s above it, in order (S2-3); Rapier **token hand-off** *(untried)*, the world token swallowed and re-emitted by each action, and bypassing the rest after an error (S3-6); Matter.js **twin drop** *(untried)*, an or-pattern's result copied into each pattern, one copy failing (S4-4).
- **Mono rules:** ⇒ never ⟹; 1/2 never ½. Check `~~>`, `>>=`, `←`, `(← …)`, `⊢`, `⊕`, `·`, `ε σ ρ α β`, `E₁ … Eₙ` and `×` in JetBrains Mono. Ligatures stay off (`>>=`, `=>`, `~~>` and `::` must not join).

---

## 0. Production frame

| | Part 1 · *Say It Once* | Part 2 · *Pure and Bind* | Part 3 · *Bring Your Own Effects* | Part 4 · *Behind the Do* |
|---|---|---|---|---|
| **Target runtime** | ≈ 13 min: S0–S6, 27 beats, about 10,700 characters at the real eleven_v4 rate (about 14 a second), plus three 4 s pauses | ≈ 10 min: S0–S7, 23 beats, about 8,200 characters, plus three 4 s pauses | ≈ 12 min: S0–S5, 24 beats, about 9,400 characters, plus three 4 s pauses | ≈ 12 min: S0–S5, 26 beats, about 9,800 characters, plus three 4 s pauses |
| **Assumed audience** | Has written a little Lean: `def`, `#eval`, structures, inductive types, polymorphic types like `List α`. `Option`, `xs[i]?`, `match`, pairs and `fun` are recapped in one beat (S1.1). Knows another language well enough to recognise `?.`, exceptions and a logger. | Same. Has not necessarily seen Part 1: S0.1 recaps the four types and their `andThen`, and S1.1 explains a type class with a three-line example. | Same. S0.1 recaps `pure`, `bind` and the evaluator generic over its division. | Same. S0.1 recaps `pure` and `bind`; S1.1 recaps a `do` block in an `IO` program (`←`, `:=`, a line on its own). |
| **Thesis** | Null checks, errors, logging and a changeable variable look like four different features, each built into other languages. Written in pure Lean, each produces the same nesting, and each is cured by the same move: a helper, `andThen`, that runs a step and hands its result to the next, doing one kind of bookkeeping on the way, plus an `ok` that does none. That shape is a monad. | The shape gets a class: `pure` and `bind`. A function written with them, like `mapM` or an evaluator, works in every monad, and its type says which effects it may have. The identity monad has none. Three laws make sure `pure` does nothing and that only the order of steps matters. | Because a monad can encode any effect, you choose which ones a program has: none at all (`Empty`), a search through every choice (`Many`), or an environment every step can read (`Reader`). The same evaluator runs in all of them unchanged. | `do` is shorthand for `>>=` and `fun`, by four rules, and so works in every monad. `IO` is one more monad: errors plus a state, where the state is the world, passed along as a token that is never used twice. |
| **One-line answer** | Write the bookkeeping once, in `andThen`. | `pure` is no effect; `bind` is this, then that. | The monad brings the effect; the code doesn't change. | Every `←` is a bind. |

**Terminology** (say each once, where it first appears):
- **Part 1:** null; side effect; pure (language); `Option`, `some`, `none`; index; nested; helper; `andThen`; infix operator; left-associative, right-associative; precedence; exception; `Except`, `error`, `ok`; constructor; log; binary tree, leaf, branch; in-order; structure, field; `WithLog`; unit, `()`; `save`; mutable variable; `State`; `get`, `set`; monad; category theory.
- **Part 2:** type class; instance; `Monad`; `pure`; `bind`; `>>=`; `mapM`; identity monad, `Id`; typeclass instance problem, stuck; monad contract; left identity, right identity; associative; expression; primitive operator; evaluator; `applyPrim`; `evaluateM`.
- **Part 3:** effect; special operator; `Prim`, `CanFail`; `Empty`; `nomatch`; unreachable code; nondeterministic search; `choose`; `Many`, `more`; union; `fromList`, `take`, `takeAll`; `addsTo`; environment; reader monad, `Reader`; rho; `read`; placeholder, hole; turnstile, goal; `applyPrimReader`; dynamic variables; parameter objects.
- **Part 4:** `do`; I-O action; run-time system; nested action; operating system; world; token; `#print`; universe; `IO.Error`; `EIO`; `EST`; `EST.Out`; `Void`; `IO.RealWorld`; protected; shared argument types; namespace; leading dot; or-pattern; global definition.

### Notation on screen: the Lean series' visual language
- **Palette and kit:** the Lean series kit (`products/everything-evaluates/partN/video/src/lean.tsx`, `kit.tsx`), with its `LEAN` colour map: values gold, types teal #5ec4b6, constructors and keywords lilac (the kit's violet), functions and commands blue, errors rose (the kit's red), checked answers green, unknowns and other languages grey (slate); comments dim.
- **Colour roles:**
  - values and literals (`10`, `"sea buckthorn"`, `()`) gold;
  - types and monads (`Option`, `Except String`, `State Nat`, `Many`, `Reader Env`, `IO`) teal;
  - constructors and keywords (`some`, `none`, `Except.ok`, `.inl`, `def`, `match`, `do`, `let`, `fun`) lilac;
  - functions, operators and commands (`andThen`, `>>=`, `~~>`, `mapM`, `#eval`, `#print`) blue;
  - Lean's errors rose; warnings orange; checked answers and passed laws green;
  - metavariables (`?m.6`) and code in other languages grey.
- **Recurring elements, all four parts:**
  - **the Lean code card** with its infoview (`LeanCard`, `Info`, and `Nope` for errors), exactly as the earlier Lean videos draw it;
  - **the countdown ring**, amber, top right;
  - **the coupling**: two step cards side by side, joined by a small blue junction labelled with the bind (`andThen` in Part 1, `bind` or `>>=` after), with a teal type tag under the junction. What happens inside the junction is the monad's bookkeeping, and only that changes from monad to monad: a `none` or an error drops straight out of the bottom; two log strips are joined end to end; a counter dial passes through; for `Id`, a plain join with nothing inside. First drawn in 1·S2-4; used in every part.
  - **the plug socket** (Parts 2 and 3): an empty dashed socket at the side of a code card, standing for a function argument that decides the monad's behaviour (`lookup`, `applyDiv`, `applySpecial`). Blue plugs, each tagged with its monad in teal, are pushed in and pulled out; the card's body never moves. First drawn in 2·S2-1.
- **Frames for constructors:** `some`, `none`, `ok`, `error` drawn as small lilac frames with a slot for the value (gold slot for a value, rose for an error), so that "the value inside" is something that can be taken out.
- **Worlds:**
  - All four parts draw their few metaphors from **a gliding club**: sailplanes on a grass airfield among low hills, the small flight logger in each cockpit with its one-line display, the chart legend whose symbols every aeronautical chart shares, the task briefing chart with its contour lines handed to every pilot before take-off, a choice of routes between two turnpoints (along the ridge or straight across the valley), and the club's little printer that turns a logger's record into a paper strip, one line per turnpoint rounded, in order.
  - It is used only where it shows the mechanism: Part 1 in S0-2, S4-3 (the printed strip is the log), S4-5 and S6-2; Part 2 in S0-2, S3-4 and S7-1 (one legend of symbols, read the same on every chart: one class for every monad); Part 3 in S0-2, S4-2 (the briefing chart every pilot is given is the environment) and S5-1; Part 4 in S0-2, S3-7 and S5-2 (the chart laid over the hills, aligned at the end). Code, infoviews and Lean's messages stay plain. No earlier outline uses this world (grepped `glider`, `sailplane`, `gliding club`, `airfield`, `variometer`, `turnpoint`, `flight logger`: no hits for a gliding world; "gliding" occurs only as a verb). It replaces a first choice of world that a parallel outline uses more heavily.
- **Never more than about 4 lines of text** besides a code card, infoview or message.

### Running examples (all run with Lean v4.36.0-rc2; `check/`)
- **Part 1:**
  - **Recap:** `[10, 20, 30][2]?` ⇒ `some 30`; `[10, 20][2]?` ⇒ `none`; `describe` ⇒ `"got 30"`, `"nothing"` (*for example*).
  - **`Option`:** `first`, `firstThird` (`some (10, 30)`, `none`), the fourteen-line `firstThirdFifthSeventh`; `andThen`; the pipeline with and without brackets; `infixl:55 " ~~> "`; `2 ^ 3 ^ 2` ⇒ `512`, `(2 ^ 3) ^ 2` ⇒ `64`; `x < y < z` ⇒ ``error: unexpected token '<'; expected command``; the five-line version (`none` for five numbers, `some (1, 3, 5, 7)` for seven).
  - **`Except`:** the definition; `get` on `ediblePlants` (`Except.ok "sea buckthorn"`, `Except.error "Index 4 not found (maximum is 3)"`); `andThen`, `ok`, `fail`; `firstThird` (`Except.ok ("ramsons", "sea buckthorn")`); the four-lookup version on `ediblePlants` (the index-4 error).
  - **Logging:** `sumAndFindEvens` (`([2, 4], 15)`), `BinTree`, `inorderSum` on a three-node tree (`([1, 2, 3], 6)`, *for example*); `WithLog`, its `andThen`, `ok`, `save`; both rewritten (`{ log := [2, 4], val := 15 }`, `{ log := [1, 2, 3], val := 6 }`); `save 7 … save 8 … ok "done"` ⇒ `{ log := [7, 8], val := "done" }`.
  - **Counting:** `aTree` and its numbering; the Python `number` (prints the same numbering); the state-passing `number`; `State`, `ok`, `get`, `set`, `andThen`; `number` with `~~>`.
- **Part 2:** `Plural` and `twice` (*for example*: `"flags, flags"`, `"4 times over, 4 times over"`); the simplified `Monad` class; the `Option` and `Except` instances; generic `firstThirdFifthSeventh` on `slowMammals` and `fastBirds`, with `Option` (`none`, four birds) and with `getOrExcept` (`Except.error "Index 2 not found (maximum is 1)"`, four birds); `mapM` (*for example*: `some [10, 5, 2]`, `none`); the `State` instance and `increment` (`increment 5 10` ⇒ `(15, 10)`); `mapM increment [1, 2, 3, 4, 5] 0` ⇒ `(15, [0, 1, 3, 6, 10])`; the `WithLog` instance and `saveIfEven` (`{ log := [2, 4], val := [1, 2, 3, 4, 5] }`); `Id` and `mapM (m := Id)` (`[2, 3, 4, 5, 6]`) and the stuck instance problem without the hint; the laws; the bad `Option` instance (`none` against `some 4`); `Expr`, `Arith`, `fourteenDivided`; `evaluateOption` (`none`; *for example* `1 + 2 / 0` ⇒ `none`, `1 + 8 / 2` ⇒ `some 5`); `evaluateExcept` (`Except.error "Tried to divide 14 by zero"`); `evaluateM` with `applyDiv`.
- **Part 3:** `evaluateM` recapped; `Prim`, `CanFail`, `applyPrim` with `applySpecial` (*for example*, the same error); `applyEmpty` with `Id`: `-9`; `Many`, `one`, `union`, `fromList`, `take`, `takeAll`, `bind`, the instance; `fromList [1, 2, 3] >>= …` ⇒ `[10, 11, 20, 21, 30, 31]` (*for example*); `addsTo 15 [1, …, 10]`: twenty answers, `take 3` ⇒ `[[7, 8], [6, 9], [5, 10]]` (*for example*); `NeedsSearch`, `applySearch`: `[3, 6]`, `[]`, and `90 / (choose(-5, 5) + 5)` ⇒ `[9]`; `Reader`, `read`, `Reader.pure`, `Reader.bind` derived through four placeholders; the instance, `Env`, `exampleEnv`, `applyPrimReader`: `9`; `min` ⇒ `0`, `mod` ⇒ `2` (*for example*).
- **Part 4:** an `IO` program reading a name (*for example*: `Your name?`, `On your marks, Ada`); the four rules; `oops` with `get` on a line by itself (``error: Type mismatch``, *for example*); `increment` in `do` and with binds (`(6, 5)`, *for example*); generic `firstThirdFifthSeventh` in `do` (four birds); `number` in `do`; `mapM` in `do`, then with nested actions; `increment` and the shortest `number`; `mapM'` with `increment` from 7 ⇒ `(10, [7, 8, 9])` (*for example*); `#print` of `Nat`, `String.toLower`, `List.head?`, `IO`, `IO.Error`, `EIO`, `EST`, `EST.Out`, `EST.pure`, `EST.bind`; `equal?` (*for example*: `some 3`, `none`); `mirror`, `.empty`; `Weekday.isWeekend`; `condense`, `stringy`, `getTheAlpha` (``Unknown identifier `x` ``), `getTheString` (`"Some string"`, `"twenty"`).

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S2.7, To the power.** `^` is right-associative. What is `2 ^ 3 ^ 2`? *(`512`: it's `2 ^ 9`. With the brackets on the left, `64`.)*
  2. **S3.5, Where it stops.** The four-lookup version with `get`, on the four edible plants. What comes back? *(`Except.error "Index 4 not found (maximum is 3)"`: index 4 is the first lookup that fails, and index 6 is never looked up.)*
  3. **S4.5, Seven, then eight.** `save 7 ~~> fun () => save 8 ~~> fun () => ok "done"`: what are the log and the value? *(`{ log := [7, 8], val := "done" }`: the first step's log comes first.)*
- **Part 2:**
  1. **S3.3, A running sum.** `mapM increment [1, 2, 3, 4, 5] 0`: what pair? *(`(15, [0, 1, 3, 6, 10])`: each step returns the state before it added its number.)*
  2. **S5.3, A bind that breaks it.** `pure x := some x`, `bind opt next := none`. Which law does it break? *(The first: `bind (pure 3) f` is `none`, but `f 3` is `some 4`. The second too.)*
  3. **S6.3, Saying why.** What does `evaluateExcept fourteenDivided` report? *(`Except.error "Tried to divide 14 by zero"`: 45 − 5 × 9 is 0.)*
- **Part 3:**
  1. **S3.6, Every answer, every time.** `fromList [1, 2, 3] >>= fun x => fromList [x * 10, x * 10 + 1]`: which answers, in what order? *(`[10, 11, 20, 21, 30, 31]`.)*
  2. **S3.10, Ninety, divided.** `90 / (choose(-5, 5) + 5)`: what answers? *(Just `[9]`: the `-5` choice divides by zero and is dropped.)*
  3. **S4.7, An unknown name.** With `max` and `mod` in the environment, what does `min 17 5` give? *(`0`, the fallback. `mod 17 5` gives `2`.)*
- **Part 4:**
  1. **S1.5, Translate it.** `let n ← get; set (n + 1); pure n` with binds written out? *(`get >>= fun n => set (n + 1) >>= fun () => pure n`; both give `(6, 5)` from 5.)*
  2. **S2.5, Counting from seven.** The short `mapM` with `fun _ => increment` over `["a", "b", "c"]`, from 7: what pair? *(`(10, [7, 8, 9])`.)*
  3. **S4.5, Some string.** `getTheString (.inr (20, "twenty"))`? *(`"Some string"`: on the right, the copied result means the global `str`.)*

---

# PART 1 · *Say It Once* (~13 min)

## S0. Cold open (~0.7 min) *[Monads intro; §4.1 opening]*

**S0.1: Three things other languages build in**
- In C sharp or Kotlin, question-mark-dot calls a method only if the value isn't null, and a chain of them stops at the first null. Exceptions spare you from checking error codes by hand after every call. And a logging framework lets any function write to a log without handing the log back. Each of these is built into a language, or works by side effects. Lean is pure: it has none of them built in. Yet all three can be written as ordinary code, and they turn out to share one shape.
- *On screen:* three grey cards, *sketch*: `customer?.address?.city` (C#, Kotlin); `try { … } catch (e) { … }`; `log.info("saved")`. Then the line "Lean: none of these built in".

*Animation, slide S0-1*
- The three grey cards set in one by one on "question-mark-dot", "Exceptions" and "logging framework". Each carries a small slate tag in its corner: *built into the language*, *built into the language*, *side effects*.
- On "Lean is pure", the three tags peel off and drop out of frame; the cards stay, bare.
- On "share one shape", each card's outline is traced in blue, and the three traced outlines slide together and land exactly on top of one another: three cards, one shape. End state: the stacked outline, the three sketches dim behind it.

**S0.2: Title**
- Title "Say It Once"; subtitle "one shape for missing values, errors, logs and counters".
- *On screen:* the title card.

*Animation, slide S0-2*
- The gliding club, its first appearance, *illustration*: a grass airfield among low hills in thin line art, a sailplane waiting at the end of the strip, and a close view of its cockpit's flight logger, a small box with a one-line display, dark.
- A hand-sized switch on the logger is flicked, and the display lights with the title, one word per beep. The subtitle fades in under the cockpit rim. Nothing else moves.

## S1. What you need (~0.5 min) *[recap of the first chapter's Option, lists, match, pairs, fun]*

**S1.1: Options, lookups, pairs**
- First, a few pieces of Lean. An Option either holds a value, written some of the value, or holds nothing, written none. Lean uses it where other languages use null. Looking up a list entry with a question mark gives an Option: some of the entry if it's there, none if the list is too short. A match takes an Option apart, with one arm for each case. A pair of two values has a type written with a times sign. And fun x, arrow, makes a function with no name.
- *On screen:* the code card, *for example*:
  ```lean
  #eval [10, 20, 30][2]?
  #eval [10, 20][2]?

  def describe (o : Option Nat) : String :=
    match o with
    | none => "nothing"
    | some n => s!"got {n}"
  ```
  replies `some 30`, `none`; `describe` of each gives `"got 30"`, `"nothing"`; then `(1, 2) : Nat × Nat` and `(fun x => x + 1) 4` ⇒ `5`.

*Animation, slide S1-1*
- `[10, 20, 30]` as three gold chips with their indices `0 1 2` in small grey under them. On "with a question mark", a thin blue probe reaches along under the chips to index 2, lifts the `30`, and comes back holding it in a lilac `some` frame; the infoview prints `some 30`.
- On "too short", the list is `[10, 20]`: the probe reaches past the last chip into empty space and comes back with an empty lilac frame marked `none`.
- On "one arm for each case", the two frames slide to `describe`'s two arms, and each lights the arm it fits. End state: the code card, the four replies, the pair and the `fun` line.

## S2. Checking for none (~4.6 min) *[§4.1.1, §4.1.1.1]*

**S2.1: First and third**
- Say you want the first entry of a list. Index zero, with the question mark, does it, and the answer is an Option, because an empty list has no first entry. Now take the first and the third. Either lookup might fail, so each one needs a match. If the first is none, the answer is none. If it's some of first, look up the third and match again: none gives none, and some of third gives back the pair. Ten, twenty, thirty gives some of ten and thirty.
- *On screen:* `first`; then `firstThird`; replies `some (10, 30)` for `[10, 20, 30]` and `none` for `[10, 20]` (*for example*).
  ```lean
  def firstThird (xs : List α) : Option (α × α) :=
    match xs[0]? with
    | none => none
    | some first =>
      match xs[2]? with
      | none => none
      | some third =>
        some (first, third)
  ```

*Animation, slide S2-1*
- `first` types on alone, two lines; on "no first entry", its result type `Option α` lights teal. It slides up and shrinks as `firstThird` types on below.
- On "each one needs a match", the two `match` blocks are outlined in lilac, the second drawn inside the first.
- On "Ten, twenty, thirty", the three chips run down the code: `10` stops in `some first`, `30` in `some third`, and the pair forms at the last line. Then `[10, 20]`: the second lookup comes back empty, the `| none => none` of the inner match lights, and `none` prints. End state: the code, both replies.

**S2.2: And another, and another**
- Add the fifth entry, and a third match nests inside the second. Add the seventh, and a fourth nests inside that. Each lookup adds the same three lines and pushes everything after it further to the right. Four lookups already take fourteen lines, and most of them say the same thing: if it's none, give back none.
- *On screen:* `firstThirdFifthSeventh`, the fourteen-line version, shrunk to fit; then the count "14 lines · 4 lookups".

*Animation, slide S2-2*
- Matter.js **composite stack** (*untried*; its only use). Each `match` block of the code is a slab with weight, its three lines printed on it. The two slabs of `firstThird` already stand as a stack of two, the upper one offset to the right of the one below.
- On "Add the fifth", a third slab drops onto the top step, offset further right; the stack settles with a small shudder. On "Add the seventh", a fourth lands, further right again, and the whole stack leans, its top now well past its base. The slabs are laid in the code's own indentation.
- On "if it's none, give back none", the four `| none => none` lines, one on each slab, light together down the lean. End state: four slabs, leaning, the count. The physics is for looks; the slabs are only the code's lines.

**S2.3: Two jobs at once**
- The trouble is that this code does two jobs at once. One is getting the entries out. The other is checking that every one of them is there. That second job is done by copying and pasting: the same none line, four times. When code repeats like that, you'd normally lift the repeated part out into a helper. So do that.
- *On screen:* `firstThirdFifthSeventh` at full size; then the four `| none => none` lines in a column.

*Animation, slide S2-3*
- The code card holds the fourteen lines. On "two jobs at once", `chromaticAberration` (its only use) splits the card's colour channels apart, slowly: the lookups and the final `some` drift left on a gold-tinted layer, the four `| none => none` lines drift right on a blue-tinted one. Where they overlapped they were one function; apart, each job can be read on its own.
- On "four times", the blue layer's four lines pull out of their stack and line up in a column, identical, one under another.
- On "lift the repeated part out", the column folds into one line and slides to the top of the slide, waiting for a name. End state: the gold layer, and one lifted line.

**S2.4: and-Then**
- The helper is called and-Then. It takes an optional value, and a function that says what to do next with the value inside. If the optional value is none, and-Then gives back none, and never calls the function. If it's some of x, it calls the function on x. In C sharp or Kotlin, that's the job question-mark-dot does.
- *On screen:* the code; replies `none` and `some 5` (*for example*).
  ```lean
  def andThen (opt : Option α) (next : α → Option β) : Option β :=
    match opt with
    | none => none
    | some x => next x
  ```
  `#eval andThen (none : Option Nat) (fun x => some (x + 1))` ⇒ `none`; `#eval andThen (some 4) (fun x => some (x + 1))` ⇒ `some 5`.

*Animation, slide S2-4*
- **The coupling** (recurring), first drawn: two step cards side by side, the left holding a value, the right holding `fun x => some (x + 1)`, joined by a small blue junction labelled `andThen` with a teal `Option` tag under it.
- On "If the optional value is none", an empty `none` frame slides from the left card into the junction and stops there; the junction sends `none` straight out of its bottom edge, and the right card never lights.
- On "If it's some of x", `some 4` slides in; the junction opens the frame, hands the `4` across into the right card, which lights and gives `some 5`. On "question-mark-dot", the grey C# sketch from S0-1 (callback) sets small beside the junction. End state: the coupling, both replies.

**S2.5: A pipeline**
- Now first-Third reads differently. and-Then the entry at index zero, fun first; and-Then the entry at index two, fun third; then some of the pair. A function passed as the last argument needs no brackets. Put the brackets back, and indent each function's body, and you can see what's going on: each value flows into the next step, as if down a pipeline.
- *On screen:* both versions; reply `some (10, 30)`.
  ```lean
  def firstThird (xs : List α) : Option (α × α) :=
    andThen xs[0]? fun first =>
    andThen xs[2]? fun third =>
    some (first, third)
  ```
  ```lean
  def firstThird (xs : List α) : Option (α × α) :=
    andThen xs[0]? (fun first =>
      andThen xs[2]? (fun third =>
        some (first, third)))
  ```

*Animation, slide S2-5*
- The three-line version types on. On "Put the brackets back", it re-forms into the second version: brackets close round each `fun`, and each body steps right and down.
- On "flows into the next step", `linearGradient` (its only use) runs a soft blue-to-gold gradient down the stepped lines, from `xs[0]?` at the top to `some (first, third)` at the bottom, like liquid finding its way down. The names `first` and `third` brighten as the gradient reaches the places they're used.
- End state: the stepped version under its gradient, and `some (10, 30)`.

**S2.6: An operator of your own**
- Lean lets you make and-Then an infix operator, written between its arguments, like plus. Write infix-l, colon, fifty-five, the symbol in quotes, here a wavy arrow made of two tildes and a greater-than sign, then a double arrow and the function it stands for. The l means left-associative: in a chain, the brackets pile up on the left, as they do for plus. The power sign is right-associative, written infix-r. And plain infix picks neither, so x less than y less than z is an error. The number is the precedence: higher goes first. Plus is sixty-five and times is seventy, so at fifty-five, the wavy arrow waits for the arithmetic on both sides.
- *On screen:* `infixl:55 " ~~> " => andThen`; then `w + x + y + z` = `(((w + x) + y) + z)`; `w ^ x ^ y ^ z` = `w ^ (x ^ (y ^ z))`; `#check x < y < z` with ``error: unexpected token '<'; expected command`` (*output trimmed*); then a scale: `~~>` 55, `+` 65, `*` 70.

*Animation, slide S2-6*
- The declaration types on, and each of its four parts is labelled as it's spoken: *left-associative*, *precedence*, *the symbol*, *the function*.
- On "pile up on the left", `w + x + y + z` sets below, and three opening brackets drop in one after another, each stacking at the left end. On "right-associative", `w ^ x ^ y ^ z`: the brackets drop in at the right end instead. On "picks neither", `x < y < z`: two brackets hover over the left and the right, and neither lands; the line turns rose and Lean's message sets under it.
- On "higher goes first", a vertical scale stands at the right: `*` at 70, `+` at 65, `~~>` at 55, lowest. End state: the declaration, three lines, the scale.

**S2.7: To the power** *(pause beat)*
- A quick question. The power sign is right-associative. So what is two, to the power three, to the power two?
- 4 s.
- Five hundred and twelve. The brackets pile up on the right, so it's two to the power of three squared: two to the ninth. Put the brackets on the left instead, and you get sixty-four.
- *On screen:* `#eval 2 ^ 3 ^ 2`; then `512`; then `#eval (2 ^ 3) ^ 2` ⇒ `64`.

*Animation, slide S2-7*
- The code card holds only `#eval 2 ^ 3 ^ 2`. Stillness; the question and the ring.
- On "pile up on the right", a pair of brackets closes round `3 ^ 2`, and it turns gold and becomes `9`; then `2 ^ 9` becomes `512` in the infoview.
- On "on the left instead", the brackets lift and land round `2 ^ 3` in a second line, which becomes `8`, then `64`. End state: two lines, `512` and `64`.

**S2.8: The pipeline, full length**
- With the operator, first-Third is three short lines: the entry at zero, wavy arrow, fun first; the entry at two, wavy arrow, fun third; some of the pair. And four lookups take five lines instead of fourteen. Run it on a list of five numbers. Indexes zero, two and four are there. Index six isn't, so that and-Then gives none, and the steps after it never run. The answer is none. Give it seven numbers, and it's some of one, three, five and seven.
- *On screen:* the code; replies `none` for `[1, 2, 3, 4, 5]` and `some (1, 3, 5, 7)` for `[1, 2, 3, 4, 5, 6, 7]` (*for example*).
  ```lean
  infixl:55 " ~~> " => andThen

  def firstThirdFifthSeventh (xs : List α) : Option (α × α × α × α) :=
    xs[0]? ~~> fun first =>
    xs[2]? ~~> fun third =>
    xs[4]? ~~> fun fifth =>
    xs[6]? ~~> fun seventh =>
    some (first, third, fifth, seventh)
  ```

*Animation, slide S2-8*
- On "five lines instead of fourteen", the leaning stack from S2-2 (callback) is set small in the corner beside the five straight lines.
- Rapier **ray cast** (*untried*; its only use). Four gates stand in a row in a shallow 3D view, one for each lookup, labelled `xs[0]?`, `xs[2]?`, `xs[4]?`, `xs[6]?`; past them, the result card. Whether each gate is an open frame or a solid wall is set by whether the list has that index. On "Run it on a list of five", a ray is cast from the left: it passes the open frames at 0, 2 and 4, and stops dead on the wall at 6, which lights rose. Past the wall nothing is lit; the result card shows `none`.
- On "seven numbers", the wall at 6 opens into a frame. The ray is cast again, runs the whole row, and the result card lights green: `some (1, 3, 5, 7)`. End state: the open row, both replies. The ray's stopping point is the first missing index, computed from the list.

## S3. Errors that say why (~2.6 min) *[§4.1.2]*

**S3.1: Except**
- None says something went wrong, but not what. Here you'd want to know how long the list was, and which index failed. Most languages would throw an exception. But throwing and catching don't fit Lean's model, where running a program means evaluating an expression step by step. Instead, a function returns a value that is either an error or a result. That type is Except. Except of epsilon and alpha has two constructors: error, holding an epsilon, and ok, holding an alpha. Epsilon is the type of the errors, a little like the exceptions a Java method declares.
- *On screen:* the definition.
  ```lean
  inductive Except (ε : Type) (α : Type) where
    | error : ε → Except ε α
    | ok : α → Except ε α
  deriving BEq, Hashable, Repr
  ```

*Animation, slide S3-1*
- An empty lilac `none` frame from S2-8 sits centre. On "but not what", a grey question mark hangs in it.
- On "either an error or a result", the frame splits into two lilac frames side by side, labelled `error` and `ok`. The `error` frame gets a rose slot marked `ε`; the `ok` frame a gold slot marked `α`.
- On "a little like the exceptions a Java method declares", a grey *sketch* line `int get(int i) throws IndexError` sets small beneath, and its `IndexError` and the `ε` slot are joined by a faint line. End state: the definition, two frames.

**S3.2: A lookup that explains itself**
- Here's a lookup that returns an Except, with a string as its error. If the entry is missing, the message says which index, and what the largest index is. This list of edible plants has four entries. Index two gives ok, sea buckthorn. Index four gives an error: index four not found, maximum is three.
- *On screen:* the code; replies.
  ```lean
  def get (xs : List α) (i : Nat) : Except String α :=
    match xs[i]? with
    | none => Except.error s!"Index {i} not found (maximum is {xs.length - 1})"
    | some x => Except.ok x

  def ediblePlants : List String :=
    ["ramsons", "sea plantain", "sea buckthorn", "garden nasturtium"]
  ```
  `#eval get ediblePlants 2` ⇒ `Except.ok "sea buckthorn"`; `#eval get ediblePlants 4` ⇒ `Except.error "Index 4 not found (maximum is 3)"`.

*Animation, slide S3-2*
- The four plant names as four gold chips, indices `0 1 2 3` under them. On "Index two", the probe from S1-1 (callback) lifts `"sea buckthorn"` and returns it in the `ok` frame.
- On "Index four", the probe reaches past the last chip. The `error` frame comes back, and the message is written into its rose slot letter by letter, the `{i}` and `{xs.length - 1}` holes filling with `4` and `3` as they're reached.
- End state: the code card, both replies.

**S3.3: The same nesting**
- Take two lookups, or four, and the nesting is back. Every match now has an error arm that passes the message on unchanged, and an ok arm that carries on. The fix is the same too: an and-Then for Except. If the first step is an error, pass it on. If it's ok of x, call the next step on x.
- *On screen:* the four-lookup `match` version, shrunk; then:
  ```lean
  def andThen (attempt : Except e α) (next : α → Except e β) : Except e β :=
    match attempt with
    | Except.error msg => Except.error msg
    | Except.ok x => next x
  ```

*Animation, slide S3-3*
- The Except stack builds down and to the right, slab outline by slab outline, in exactly the shape of S2-2's (callback, drawn flat this time). On "the nesting is back", `speckle` (its only use) dusts it with the grain of a photocopy: it is a copy of the one before, with `Except.error msg` written where `none` was.
- On "an error arm that passes the message on", the four `| Except.error msg => Except.error msg` lines light, one per step.
- On "an and-Then for Except", the speckled stack fades, and the coupling (recurring) sets in with its tag now reading `Except String`: an error frame enters the junction and drops straight out of the bottom; an `ok` frame is opened and its value handed on. End state: the code, the coupling.

**S3.4: ok, fail, and the wavy arrow**
- Option and Except share two repeating parts: the check at each step, which and-Then now does, and the final success, some or Except dot ok. So give success a name: ok. And give failure one: fail. With them, get reads more plainly. After the same infix declaration, first-Third with errors is as short as the Option one: get index zero, wavy arrow, fun first; get index two, wavy arrow, fun third; ok of the pair.
- *On screen:* the code; reply `Except.ok ("ramsons", "sea buckthorn")`.
  ```lean
  def ok (x : α) : Except ε α := Except.ok x

  def fail (err : ε) : Except ε α := Except.error err

  def get (xs : List α) (i : Nat) : Except String α :=
    match xs[i]? with
    | none => fail s!"Index {i} not found (maximum is {xs.length - 1})"
    | some x => ok x

  infixl:55 " ~~> " => andThen

  def firstThird (xs : List α) : Except String (α × α) :=
    get xs 0 ~~> fun first =>
    get xs 2 ~~> fun third =>
    ok (first, third)
  ```

*Animation, slide S3-4*
- `ok` and `fail` type on. On "get reads more plainly", the two long constructor names in `get`'s arms shrink into `fail` and `ok` in place.
- On "as short as the Option one", the Option version from S2-8 is set to the left, and this one types on to its right, line for line level with it. The two `~~>` columns line up exactly; only the first word of each line differs (`xs[0]?` against `get xs 0`) and the last line (`some` against `ok`).
- End state: the two versions side by side, and the reply.

**S3.5: Where it stops** *(pause beat)*
- The four-lookup version with errors is just as short. Run it on the edible plants. Remember, there are four of them. What comes back?
- 4 s.
- An error: index four not found, maximum is three. Indexes zero and two are fine. Index four is the first lookup that fails, so its message is the answer, and the lookup of index six never happens.
- *On screen:* the four-line `firstThirdFifthSeventh` with `get` and `ok`; `#eval firstThirdFifthSeventh ediblePlants`; then `Except.error "Index 4 not found (maximum is 3)"`.

*Animation, slide S3-5*
- The four `get` lines as a strip of four joined cards, `get xs 0` to `get xs 6`, with the four plant chips above. Stillness; the question and the ring.
- On "Indexes zero and two are fine", the first two cards turn green. On "the first lookup that fails", `tear` (its only use) rips the strip across between the second card and the third: the third card is rose and holds the message, and the torn-off remainder, `get xs 6` and `ok (…)`, sags and slides out of frame without ever lighting.
- End state: two green cards, one rose card with the message, a ragged edge, and the reply.

## S4. Keeping a log (~2.4 min) *[§4.1.3]*

**S4.1: A sum that remembers**
- A different job. This function adds up a list of whole numbers, and also collects the even ones it passes. It returns a pair: the even numbers, and the sum. For one to five, that's two and four, and fifteen. Programs often walk through data once, working out one main result while collecting something on the side. A log is the usual example. A Lean program that does I-O can write its log to a file. But a file sits outside Lean's world of functions, so proving anything about that log gets much harder.
- *On screen:* the code; reply `([2, 4], 15)`.
  ```lean
  def isEven (i : Int) : Bool :=
    i % 2 == 0

  def sumAndFindEvens : List Int → List Int × Int
    | [] => ([], 0)
    | i :: is =>
      let (moreEven, sum) := sumAndFindEvens is
      (if isEven i then i :: moreEven else moreEven, sum + i)
  ```

*Animation, slide S4-1*
- The list `[1, 2, 3, 4, 5]` as gold chips. On "collects the even ones", the chips pass one by one under a counter that adds each to a running total, and the `2` and the `4` each drop a copy into a small tray beside it. The reply prints: `([2, 4], 15)`.
- On "write its log to a file", a file icon is drawn outside a crisp frame labelled *Lean's functions*. On "outside Lean's world", `turbulentDisplace` (its only use) churns the file icon and everything outside the frame, while the inside stays still and sharp.
- End state: the code, the reply, the still frame and the churning file.

**S4.2: The same shape in a tree**
- Here's another, on a binary tree. A tree is either a leaf, which holds nothing, or a branch, which holds a left tree, a value, and a right tree. In-order-Sum adds up the values, and records each one it visits: the left side first, then the value here, then the right side. Each step returns a pair: a list of what was saved, and a result. The lists are appended, and the results combined. And a small rewrite of sum-and-Find-Evens shows it has exactly the same shape.
- *On screen:* `BinTree`; `inorderSum`; on a small tree (*for example*), `([1, 2, 3], 6)`; then the rewritten `sumAndFindEvens` with its line `let (evenHere, ()) := (if isEven i then [i] else [], ())`, reply `([2, 4], 15)`.
  ```lean
  inductive BinTree (α : Type) where
    | leaf : BinTree α
    | branch : BinTree α → α → BinTree α → BinTree α

  def inorderSum : BinTree Int → List Int × Int
    | BinTree.leaf => ([], 0)
    | BinTree.branch l x r =>
      let (leftVisited, leftSum) := inorderSum l
      let (hereVisited, hereSum) := ([x], x)
      let (rightVisited, rightSum) := inorderSum r
      (leftVisited ++ hereVisited ++ rightVisited,
       leftSum + hereSum + rightSum)
  ```

*Animation, slide S4-2*
- The small tree, `2` with `1` and `3` below it, drawn plainly. On "left side first", the three values are visited in order, 1, 2, 3, and each visit leaves a two-part chip: a list part and a number part.
- On "The lists are appended, and the results combined", the chips slide together in pairs: the list parts join end to end into `[1, 2, 3]`, the number parts add into `6`.
- On "the same shape", the rewritten `sumAndFindEvens` sets beside it, and its `let (evenHere, ())` line and `inorderSum`'s `let (hereVisited, hereSum)` line light together. End state: both programs, both replies.

**S4.3: With-Log**
- So name the pair. A With-Log is a structure with two fields: log, a list of the things saved, and val, the value. Its and-Then runs the first step, hands its value to the next, and appends the two logs, the first one's then the next one's. Here ok means a value with an empty log. And there's one new operation, save, which puts one item in the log and returns nothing interesting: the unit value, a pair of empty brackets.
- *On screen:* the code.
  ```lean
  structure WithLog (logged : Type) (α : Type) where
    log : List logged
    val : α

  def andThen (result : WithLog α β) (next : β → WithLog α γ) : WithLog α γ :=
    let {log := thisOut, val := thisRes} := result
    let {log := nextOut, val := nextRes} := next thisRes
    {log := thisOut ++ nextOut, val := nextRes}

  def ok (x : β) : WithLog α β := {log := [], val := x}

  def save (data : α) : WithLog α Unit :=
    {log := [data], val := ()}
  ```

*Animation, slide S4-3*
- The gliding club (world), *illustration*: after landing, the flight logger is plugged into the club's little printer, which feeds out a narrow strip, one line per turnpoint rounded, in order. That strip is the log; the flight time at the bottom is the value.
- On "appends the two logs", the coupling (recurring), tagged `WithLog`: two step cards each trail a short paper strip; at the junction, the first strip's end is joined to the start of the second, and the value passes on alone.
- On "save", a card with one line on its strip and `()` as its value. End state: the code, the coupling, one long strip.

**S4.4: Logging out of the way**
- With the wavy arrow, both programs say only what they compute. Sum-and-Find-Evens: if i is even, save it, otherwise ok of unit; then sum the rest; then ok of i plus that sum. All the appending happens inside and-Then. And in in-order-Sum, saving x is one line, between the left half and the right.
- *On screen:* the code; replies `{ log := [2, 4], val := 15 }` and `{ log := [1, 2, 3], val := 6 }`.
  ```lean
  def sumAndFindEvens : List Int → WithLog Int Int
    | [] => ok 0
    | i :: is =>
      (if isEven i then save i else ok ()) ~~> fun () =>
      sumAndFindEvens is ~~> fun sum =>
      ok (i + sum)

  def inorderSum : BinTree Int → WithLog Int Int
    | BinTree.leaf => ok 0
    | BinTree.branch l x r =>
      inorderSum l ~~> fun leftSum =>
      save x ~~> fun () =>
      inorderSum r ~~> fun rightSum =>
      ok (leftSum + x + rightSum)
  ```

*Animation, slide S4-4*
- The two definitions type on. On "say only what they compute", every token that deals with the log (`save`, `ok`, the `fun ()`) dims to grey, and what's left in white is the arithmetic: `i + sum`, `leftSum + x + rightSum`.
- On "inside and-Then", the four `~~>` arrows light blue, one after another down the page.
- On "one line, between the left half and the right", `save x ~~> fun () =>` lifts a few pixels and settles back between the two recursive lines. End state: the code, both replies.

**S4.5: Seven, then eight** *(pause beat)*
- Here's a small one. Save seven, wavy arrow, fun unit; save eight, wavy arrow, fun unit; ok of the word done. What's the log, and what's the value?
- 4 s.
- The log is seven, then eight, and the value is the string done. Each save adds one entry, and and-Then appends the first step's log before the next one's, so the entries come out in the order they were saved.
- *On screen:* `#eval save 7 ~~> fun () => save 8 ~~> fun () => ok "done"` (*for example*); then `{ log := [7, 8], val := "done" }`.

*Animation, slide S4-5*
- The one line of code. Stillness; the question and the ring.
- On "Each save adds one entry", the printer strip from S4-3 (callback) feeds out `7`, then `8`, one line each.
- On "the first step's log before the next one's", a short tear-off line marks the join between the `7` and the `8`, and the value `"done"` is printed at the bottom of the strip. End state: the strip, the reply.

## S5. A counter (~2.3 min) *[§4.1.4]*

**S5.1: Numbering in order**
- Last, a counter. To number a tree in order is to label each value with the step at which an in-order walk reaches it. In this tree, a is reached first, so it's zero; then b is one, c two, d three, and e four. Recursion makes this awkward. A value's number depends on the highest number used anywhere in its left subtree, and the right subtree has to carry on from there.
- *On screen:* `aTree`; then the numbering as Lean prints it.
  ```lean
  open BinTree in
  def aTree :=
    branch
      (branch
         (branch leaf "a" (branch leaf "b" leaf))
         "c"
         leaf)
      "d"
      (branch leaf "e" leaf)
  ```
  ```text
  BinTree.branch
    (BinTree.branch
      (BinTree.branch (BinTree.leaf) (0, "a") (BinTree.branch (BinTree.leaf) (1, "b") (BinTree.leaf)))
      (2, "c")
      (BinTree.leaf))
    (3, "d")
    (BinTree.branch (BinTree.leaf) (4, "e") (BinTree.leaf))
  ```

*Animation, slide S5-1*
- `aTree` drawn plainly: `d` at the root, `c` and `e` under it, `a` under `c`, `b` under `a`; leaves as small grey dots. On "a is reached first", the letters take their numbers in order, `0` to `4`, each a small gold badge.
- On "depends on the highest number used anywhere in its left subtree", the whole left subtree of `d` is outlined, and its highest badge, `2`, glows; a thin line runs from it to `d`'s badge, `3`, and on into `e`'s, `4`.
- End state: the numbered tree, and Lean's printed numbering beside it.

**S5.2: A variable you can change**
- In Python, you'd keep a variable holding the next number, and change it as you go: number the left side, take the current number for this value, add one, number the right side. Lean has no variables you can change. But look at such a variable from outside the function. What matters is its value when the function starts, and its value when it ends. So a Lean helper can take the starting number as an argument, and hand back the final number along with its result.
- *On screen:* the Python, grey, *another language*, and its printed result; then the Lean version.
  ```python
  def number(tree):
      num = 0
      def helper(t):
          nonlocal num
          if t is None:
              return None
          else:
              new_left = helper(t.left)
              new_value = (num, t.value)
              num += 1
              new_right = helper(t.right)
              return Branch(left=new_left, value=new_value, right=new_right)

      return helper(tree)
  ```
  ```lean
  def number (t : BinTree α) : BinTree (Nat × α) :=
    let rec helper (n : Nat) : BinTree α → (Nat × BinTree (Nat × α))
      | BinTree.leaf => (n, BinTree.leaf)
      | BinTree.branch left x right =>
        let (k, numberedLeft) := helper n left
        let (i, numberedRight) := helper (k + 1) right
        (i, BinTree.branch numberedLeft (k, x) numberedRight)
    (helper 0 t).snd
  ```

*Animation, slide S5-2*
- The Python card, grey. Its `num` is drawn as a small box at the top; on "change it as you go", the box's number is overwritten, `0`, `1`, `2`, each new digit pushing the old one out.
- On "from outside the function", the helper is drawn as a closed box with the `num` box inside it; only two windows are lit, one at the box's entrance showing `0`, one at its exit showing `5`.
- On "take the starting number as an argument", the Lean card sets beside it: the entrance window becomes the argument `n`, the exit window the first half of the returned pair. End state: both cards.

**S5.3: State**
- That pattern gets a name. A State of sigma and alpha is a function from a starting state to a pair: the final state, and a value. Here ok hands the state back untouched. Reading the variable, get, puts the state in both places: as the state, unchanged, and as the value. Writing it, set, ignores the old state, and puts the new one in. And and-Then runs the first step on the starting state, then passes both its new state and its value on to the next.
- *On screen:* the code.
  ```lean
  def State (σ : Type) (α : Type) : Type :=
    σ → (σ × α)

  def ok (x : α) : State σ α :=
    fun s => (s, x)

  def get : State σ σ :=
    fun s => (s, s)

  def set (s : σ) : State σ Unit :=
    fun _ => (s, ())

  def andThen (first : State σ α) (next : α → State σ β) : State σ β :=
    fun s =>
      let (s', x) := first s
      next x s'
  ```

*Animation, slide S5-3*
- The counter as a round dial with a number on its face, `5`, *illustration*. On "get", the dial is read: its `5` is copied out into the value slot, and the dial keeps its `5`.
- On "set", the call `set 6`: `radialWipe` (its only use) sweeps round the dial's face like a clock hand, wiping the `5` away and the `6` in behind it. The old value isn't read at all.
- On "passes both its new state and its value", the coupling (recurring), tagged `State Nat`: the dial travels through the junction to the next card, with the value riding beside it. End state: the code, the dial at `6`, the coupling.

**S5.4: Numbering with State**
- Now the helper reads like the Python. Number the left side. Get the counter, n. Set it to n plus one. Number the right side. Then return a branch with n paired with x. Start the counter at zero, keep the tree, drop the final count, and the numbering is the same as before. And since State has only the one variable, get and set don't need a name for it.
- *On screen:* the code; the same printed numbering as in S5.1.
  ```lean
  def number (t : BinTree α) : BinTree (Nat × α) :=
    let rec helper : BinTree α → State Nat (BinTree (Nat × α))
      | BinTree.leaf => ok BinTree.leaf
      | BinTree.branch left x right =>
        helper left ~~> fun numberedLeft =>
        get ~~> fun n =>
        set (n + 1) ~~> fun () =>
        helper right ~~> fun numberedRight =>
        ok (BinTree.branch numberedLeft (n, x) numberedRight)
    (helper t 0).snd
  ```

*Animation, slide S5-4*
- three.js **`Line2` fat line** (*untried*; its only use). `aTree` from S5-1 (callback) lies flat in a shallow 3D view, its badges blank. On "Number the left side", a thick blue line begins to draw itself round the tree in walking order, down the left of each branch, under it, and up its right, its width constant on screen whatever the depth.
- On "Get the counter, n. Set it to n plus one", each time the line passes under a value, a small dial (the one from S5-3) rides along its tip, stamps its number on that value's badge, and clicks one on: `a` 0, `b` 1, `c` 2, `d` 3, `e` 4. The order is taken from the printed numbering.
- On "drop the final count", the line ends past `e`, its tip dial reading `5`, which fades: `.snd` keeps only the tree. End state: the trail, the numbered tree, Lean's output.

## S6. One shape (~0.9 min) *[§4.1.5]*

**S6.1: Four times over**
- Look back at the four. Each had a type that takes one more type: Option; Except of epsilon; With-Log of logged; State of sigma. Each had an and-Then, which takes care of one repetitive part of running steps in sequence. Each had an ok, the most boring way to use the type. And each had a few operations of its own: none, fail, save, get and set. An API with that shape is called a monad.
- *On screen:* a table, built column by column.

  | type | and-Then handles | ok | its own operations |
  |---|---|---|---|
  | `Option` | stopping at `none` | `some` | `none` |
  | `Except ε` | passing the error on | `Except.ok` | `fail` |
  | `WithLog logged` | appending the logs | empty log | `save` |
  | `State σ` | passing the state on | state unchanged | `get`, `set` |

*Animation, slide S6-1*
- Four small couplings (recurring), one per row, set in a column at the left, each tagged with its type. On "Each had an and-Then", each junction pulses in turn, playing in a second what it did earlier: a `none` dropping out, an error dropping out, two strips joining, a dial passing through.
- On "the most boring way", the `ok` column fills; on "a few operations of its own", the last column.
- On "called a monad", the table's frame is drawn round all four rows, and the word *monad* is written along its top edge. End state: the table.

**S6.2: Say it once**
- The idea comes from a branch of mathematics called category theory, but you don't need any of that to use one. What matters is this: each monad encodes one kind of side effect, using nothing but pure functions and data. Option is a program that might fail. Except, one that can throw an error. With-Log, one that keeps a log as it runs. State, one with a single variable it can change. In each case, the bookkeeping is written once, in and-Then, and every program that uses it says only what it means.
- *On screen:* "`Option`: might fail · `Except`: throws an error · `WithLog`: keeps a log · `State`: one changeable variable"; then "Say it once."

*Animation, slide S6-2*
- The four lines set in one by one, each beside its coupling from S6-1 (callback).
- The gliding club (world, callback to S0-2): the printed strip from S4-3 lies beside a completed task seen from above: four turnpoints in a line across the hills, each rounded once.
- On "written once", the four couplings slide together into a single junction at the centre, and its label becomes `andThen`, unlabelled by type. On "says only what it means", the closing line *Say it once.* sets under it. End state: one junction, the four effects, the line.

---

# PART 2 · *Pure and Bind* (~10 min)

## S0. Cold open (~0.9 min) *[§4.1 recap; §4.2 opening]*

**S0.1: Four copies of one idea**
- Lean has no null-checks, exceptions or logging built in. Each can be written as ordinary code, around a type that takes another type. Option, for a program that might fail. Except, for one that reports an error. With-Log, for one that keeps a log. State, for one with a variable it can change. Each comes with a helper, and-Then, that runs one step and hands its result to the next, doing that type's bookkeeping on the way. And each has an ok, which wraps a plain value and does nothing else. That's four copies of one idea, with four sets of names.
- *On screen:* the four types, each with its `andThen` signature in one line: `Option α → (α → Option β) → Option β`, and the same for `Except ε`, `WithLog logged`, `State σ`.

*Animation, slide S0-1*
- **The coupling** (recurring): two step cards joined by a blue junction, tagged with a type in teal. Four couplings set in, one per type, on "Option", "Except", "With-Log" and "State".
- On "doing that type's bookkeeping on the way", each junction plays its own move once, in turn: a `none` drops out; an error drops out; two log strips join; a counter dial passes through.
- On "four copies of one idea", the four signatures are laid one over another, and everything that differs between them (the type's name) fades to a grey gap: what's left is one signature with a blank where the type goes. End state: four couplings, one blanked signature.

**S0.2: Title**
- Title "Pure and Bind"; subtitle "one class for every monad, and the laws it keeps".
- *On screen:* the title card.

*Animation, slide S0-2*
- The gliding club (world), *illustration*: an aeronautical chart's legend, the small printed key of symbols (airfield, turnpoint, ridge, airspace), one row per symbol. Every chart in the country uses the same key.
- The title is printed across the legend's header row; the subtitle fills its first row, one word to a column. Nothing else moves.

## S1. The Monad class (~2.0 min) *[§4.2]*

**S1.1: Classes, in a sentence or two**
- That blank is what a type class fills. A class names some operations. An instance supplies them for one particular type. And a function that asks for the class, in square brackets, works for every type that has an instance: Lean finds the right one itself. Here, a small class has one operation, plural, with instances for strings and for numbers. One function, twice, uses it, and works on both.
- *On screen:* the code (*for example*); replies `"flags, flags"` and `"4 times over, 4 times over"`.
  ```lean
  class Plural (α : Type) where
    plural : α → String

  instance : Plural String where
    plural s := s ++ "s"

  instance : Plural Nat where
    plural n := s!"{n} times over"

  def twice [Plural α] (x : α) : String :=
    Plural.plural x ++ ", " ++ Plural.plural x
  ```

*Animation, slide S1-1*
- The class types on; its `plural` line is outlined as an empty slot. On "An instance supplies them", the two instances set in below, and each one's `plural` line slides up into a copy of the slot, so that the class now has two filled versions side by side, tagged `String` and `Nat`.
- On "works for every type that has an instance", `twice "flag"` is evaluated: the `[Plural α]` in its signature lights, a thin line reaches to the `String` instance, and `"flags, flags"` prints. Then `twice 4`: the line reaches to `Nat` instead.
- End state: the code, two replies.

**S1.2: Monad**
- The class for monads is called Monad. Its parameter, m, isn't a type but a type that takes a type, like Option, or Except of string, or State of a number. It has two operations. Pure takes a plain value and wraps it: that's ok. And bind runs one step, and gives its result to a function that says what to do next: that's and-Then. Lean's real class is built from a few smaller classes, but these two are what you write.
- *On screen:* the class, tagged *simplified* (Lean's own `Monad` is built from `Applicative` and `Bind`; Appendix A).
  ```lean
  class Monad (m : Type → Type) where
    pure : α → m α
    bind : m α → (α → m β) → m β
  ```

*Animation, slide S1-2*
- The class types on. On "a type that takes a type", its `m : Type → Type` lights teal, and three teal tags, `Option`, `Except String`, `State Nat`, are tried in the `m` slot one after another: each has one open socket, waiting for a type.
- On "Pure", the `pure` line lights, and the word `ok` from S0-1's couplings slides onto it and fades. On "bind", the same for `andThen`.
- On "a few smaller classes", the class card's border briefly shows faint seams, *illustration* of the real class's parts, and closes again. End state: the two-line class.

**S1.3: Two instances**
- The instances for Option and Except are their and-Then helpers, moved into place. Pure of x is some of x, or Except dot ok of x. Bind looks at the first step: none, or an error, is passed on, and the function is never called. Some of x, or ok of x, hands x to the function. In Lean's library both instances already exist, so you never write them.
- *On screen:* the code.
  ```lean
  instance : Monad Option where
    pure x := some x
    bind opt next :=
      match opt with
      | none => none
      | some x => next x

  instance : Monad (Except ε) where
    pure x := Except.ok x
    bind attempt next :=
      match attempt with
      | Except.error e => Except.error e
      | Except.ok x => next x
  ```

*Animation, slide S1-3*
- The Option `andThen` helper, `def andThen (opt : Option α) (next : α → Option β)`, sits on its own. On "moved into place", its body lifts out whole and drops under `bind opt next :=` in the instance; its header dissolves.
- On "Pure of x", `pure x := some x` types in. The Except instance builds the same way beside it.
- On "already exist", a small green tick and *in Lean's library* set by each instance. End state: both instances.

**S1.4: Bind as an operator**
- Bind has an infix spelling too: greater-than, greater-than, equals. It plays the part the wavy arrow played, and it has the same precedence, fifty-five. Value, bind, function: run the value, then give its result to the function.
- *On screen:* `m >>= f` is `bind m f`; `infixl:55  " >>= " => Bind.bind` (from Lean's library) beside `infixl:55 " ~~> " => andThen`.

*Animation, slide S1-4*
- The two declarations, one above the other, aligned on `infixl:55`. On "greater-than, greater-than, equals", `glow` (its only use) lights `>>=` from within, a soft blue halo, the moment the library's own operator is named.
- On "the same precedence", the two `55`s light together, and a small vertical precedence scale sets at the side, `*` 70, `+` 65, with `>>=` and `~~>` sharing the mark at 55.
- End state: both lines, `>>=` still faintly glowing.

## S2. One function, any monad (~1.6 min) *[§4.2]*

**S2.1: First, third, fifth and seventh, once**
- Now the four-lookup function can be written once, for every monad. It asks for any m with a Monad instance. It takes the lookup as an argument, because different monads fail in different ways. Then each lookup is followed by bind and a function that names its result, and the last line is pure of all four. And because m has a Monad instance, bind and pure are there to use.
- *On screen:* the code.
  ```lean
  def firstThirdFifthSeventh [Monad m] (lookup : List α → Nat → m α)
      (xs : List α) : m (α × α × α × α) :=
    lookup xs 0 >>= fun first =>
    lookup xs 2 >>= fun third =>
    lookup xs 4 >>= fun fifth =>
    lookup xs 6 >>= fun seventh =>
    pure (first, third, fifth, seventh)
  ```

*Animation, slide S2-1*
- The code types on. On "for every monad", the `m` in `[Monad m]` and the `m` in the result type are drawn as two ends of one thread.
- On "takes the lookup as an argument", **the plug socket** (recurring), first drawn: `lookup` gets an empty dashed socket beside the card, labelled *how this monad looks things up*.
- On "bind and pure are there to use", the four `>>=` and the `pure` light, and each sends a faint line back to the `[Monad m]`. End state: the code, the empty socket.

**S2.2: With Option**
- Here are two lists: slow mammals, with two entries, and fast birds, with seven. With a lookup that returns an Option, the slow mammals give none. The fast birds give some of four birds: peregrine falcon, golden eagle, spur-winged goose, and Anna's hummingbird.
- *On screen:* `slowMammals`, `fastBirds`; the two calls with `(fun xs i => xs[i]?)`; replies `none` and `some ("Peregrine falcon", "Golden eagle", "Spur-winged goose", "Anna's hummingbird")`.

*Animation, slide S2-2*
- The plug socket from S2-1 (recurring) takes a blue plug, `fun xs i => xs[i]?`, with a teal `Option` tag on it; the `m` thread turns `Option`.
- On "slow mammals", the two names as two chips: the lookup at 0 lifts the sloth; at 2 it finds nothing, and the lines after it in the code stay dark: `none`.
- On "fast birds", the seven names as a row; the lookups at 0, 2, 4 and 6 lift the four named birds, which slide into a four-part pair: the reply. End state: the plug, two replies.

**S2.3: With Except**
- With a lookup that returns an Except, the very same function reports why. The slow mammals give an error: index two not found, maximum is one. And the fast birds give ok, with the same four birds.
- *On screen:* `getOrExcept`, a lookup returning `Except String` (the source's name); the two calls; replies `Except.error "Index 2 not found (maximum is 1)"` and `Except.ok ("Peregrine falcon", "Golden eagle", "Spur-winged goose", "Anna's hummingbird")`.

*Animation, slide S2-3*
- The Option plug is pulled out of the socket and a second plug, `getOrExcept`, tagged `Except String`, is pushed in. The `m` thread's colour changes from one tag to the other along its length. Nothing else in the code moves.
- On "reports why", the slow mammals run again, and where the code went dark before, a rose card is handed down the remaining lines instead, with the message on it.
- End state: the unchanged function, the new plug, two replies.

## S3. Functions for any monad (~2.5 min) *[§4.2.1]*

**S3.1: mapM**
- Because so many types are monads, a function that works for any monad is worth a lot. Map-M is map for monads: it applies a function to every entry of a list, and uses bind to put the steps in order and collect the results. The function's return type decides which monad. Give it one that can fail, and the whole map can fail. Give it one that keeps a log, or changes a variable, and the map does that. Whoever writes the function decides which effects it may have.
- *On screen:* the code; then, *for example*, `mapM (fun x => if x == 0 then none else some (10 / x))` on `[1, 2, 5]` ⇒ `some [10, 5, 2]`, and on `[1, 0, 5]` ⇒ `none`.
  ```lean
  def mapM [Monad m] (f : α → m β) : List α → m (List β)
    | [] => pure []
    | x :: xs =>
      f x >>= fun hd =>
      mapM f xs >>= fun tl =>
      pure (hd :: tl)
  ```

*Animation, slide S3-1*
- The code types on. On "The function's return type decides", the `m` in `f : α → m β` lights, and a thread runs from it to the `m` in the result.
- On "one that can fail", the example runs on `[1, 2, 5]`: three chips pass one at a time through `f`, each coming out in a `some` frame; the frames are opened and the three values collected into `some [10, 5, 2]`. Then `[1, 0, 5]`: the `0` comes out as `none`, and the collecting stops there.
- End state: the code, both replies.

**S3.2: State as a monad**
- State works too. Its instance needs a type that takes one type, so the state's own type, sigma, becomes a parameter of the instance. That means the type of the state can't change between one get and the next set, which is a sensible rule. Here's increment. It gets the current state, i; sets it to i plus how much; and returns the old value, i.
- *On screen:* the instance and `increment`; *for example*, `increment 5 10` ⇒ `(15, 10)`.
  ```lean
  instance : Monad (State σ) where
    pure x := fun s => (s, x)
    bind first next :=
      fun s =>
        let (s', x) := first s
        next x s'

  def increment (howMuch : Int) : State Int Int :=
    get >>= fun i =>
    set (i + howMuch) >>= fun () =>
    pure i
  ```

*Animation, slide S3-2*
- The instance types on. On "becomes a parameter of the instance", `State σ` lights as a whole: a teal tag with its `σ` already filled, leaving one socket open, the shape the class asks for.
- On "can't change", a `Nat` state and a `String` state are offered to two consecutive steps; the second doesn't fit the first's `σ`, and slides off.
- On "returns the old value", `increment 5` runs from a state of `10`: `get` reads `10`, `set` writes `15`, and the value handed back is the `10`. The pair `(15, 10)` prints. End state: the code, the reply.

**S3.3: A running sum** *(pause beat)*
- Map-M of increment has the type: a list of whole numbers, to a State of whole numbers. Unfold State, and that's a function that takes a list, then a starting number, and returns a pair. So run map-M increment over one, two, three, four, five, starting at zero. What pair comes back?
- 4 s.
- Fifteen, paired with the list zero, one, three, six, ten. The state ends as the total. Each step returns the state as it was before that step added its number, so the list is the running sum, one step behind.
- *On screen:* `mapM increment : List Int → State Int (List Int)`, i.e. `List Int → Int → (Int × List Int)`; `#eval mapM increment [1, 2, 3, 4, 5] 0`; then `(15, [0, 1, 3, 6, 10])`.

*Animation, slide S3-3*
- D3 **arc ring** (seed; its only use). A ring drawn with `d3.arc`, its full circle standing for 15, the total. Empty while the question is asked. Stillness; the question and the ring.
- On "Each step returns the state as it was", five arcs are added round the ring, of sizes 1 to 5, one per entry, each starting where the last ended. As each arc begins, its start angle's label is set at its root and copied into the list below: `0`, `1`, `3`, `6`, `10`.
- On "The state ends as the total", the last arc closes the ring at `15`. End state: a closed ring of five arcs, the reply. The angles are computed from the list, not drawn by eye.

**S3.4: A log as a monad**
- With-Log becomes a monad the same way, with the type of the logged things as a parameter. Save-if-Even uses save, which adds one entry to the log: it logs a number if it's even, and returns it unchanged either way. Map it over one to five, and the log holds two and four, while the value is the list, unchanged.
- *On screen:* the instance and `saveIfEven`; reply `{ log := [2, 4], val := [1, 2, 3, 4, 5] }`.
  ```lean
  instance : Monad (WithLog logged) where
    pure x := {log := [], val := x}
    bind result next :=
      let {log := thisOut, val := thisRes} := result
      let {log := nextOut, val := nextRes} := next thisRes
      {log := thisOut ++ nextOut, val := nextRes}

  def saveIfEven (i : Int) : WithLog Int Int :=
    (if isEven i then
      save i
     else pure ()) >>= fun () =>
    pure i
  ```

*Animation, slide S3-4*
- The gliding club (world), *illustration*: the club's little printer feeds its strip on the right as `mapM saveIfEven` runs. The five chips pass through one by one, each coming out unchanged into the value list on the left.
- On "logs a number if it's even", the `2` and the `4` each leave a line on the strip as they pass; the odd ones leave nothing.
- End state: the value list `[1, 2, 3, 4, 5]`, the strip with `2` and `4`, and the reply.

## S4. A monad with no effects (~1.4 min) *[§4.2.2]*

**S4.1: Id**
- Monads turn effects, like failure or logging, into ordinary data and functions. But sometimes an API is written for any monad, and the code calling it doesn't need any effect. For that there's the identity monad, Id. Id of t is just t. Pure of x is x itself. And bind of x and f is simply f applied to x. With Id, map-M is plain map.
- *On screen:* the code, tagged *simplified* (Lean's library already has `Id`, the same function with universe levels: `#print Id` ⇒ `def Id.{u} : Type u → Type u := fun type => type`, its attribute trimmed).
  ```lean
  def Id (t : Type) : Type := t

  instance : Monad Id where
    pure x := x
    bind x f := f x
  ```

*Animation, slide S4-1*
- A gold `5` inside a lilac frame labelled `Id`. On "Id of t is just t", `pixelate` (its only use) breaks the frame into coarse blocks, which shrink to nothing, leaving the `5` exactly where it was: the wrapper was never really there.
- On "bind of x and f", the coupling (recurring), tagged `Id`: its junction is a plain straight join, with nothing inside; the value passes through untouched into `f`.
- End state: the code, the bare `5`, the plain junction.

**S4.2: Which monad?**
- To use map-M with Id, Lean needs a hint. Here the function adds one, and the list is one to five. Name the monad, m equals Id, and the answer is two to six. Leave it out, and nothing in the code says which monad is meant. Lean stops: typeclass instance problem is stuck. It won't search for an instance until the type it's searching for is fully known.
- *On screen:* the two lines; `numbers` with the hint gives `[2, 3, 4, 5, 6]` (*for example*: `#eval numbers`); without it, the message.
  ```lean
  def numbers := mapM (m := Id) (do return · + 1) [1, 2, 3, 4, 5]
  ```
  ```text
  error: typeclass instance problem is stuck
    Pure ?m.6

  Note: Lean will not try to resolve this typeclass instance problem because the type argument to `Pure` is a metavariable. This argument must be fully determined before Lean will try to resolve the typeclass.
  ```
  (*output trimmed*: the Hint paragraph is cut.)

*Animation, slide S4-2*
- The line with `(m := Id)` and its reply. On "Leave it out", `(m := Id)` lifts out of the line, and where it was, a grey `?m.6` chip appears.
- On "Lean stops", `radialProgressiveBlur` (its only use) holds the `?m.6` chip sharp at the centre while everything around it, the call, the list, the function, blurs more and more towards the edges: Lean can see that a monad is needed, and nothing that would say which. The message card sets in, sharp, below the blur.
- End state: the blurred line, the sharp chip, the message.

## S5. The contract (~1.9 min) *[§4.2.3, §4.2.4]*

**S5.1: Pure changes nothing**
- Every Monad instance should keep a contract, the way equal values must have equal hashes. There are three rules. First, pure is a left identity of bind: bind of pure v and f must be the same as f of v. Second, pure is a right identity: bind of v and pure must be the same as v. Both say the same thing. Pure has no effects, so putting it into the sequence mustn't change anything.
- *On screen:* `bind (pure v) f` = `f v`; `bind v pure` = `v`.

*Animation, slide S5-1*
- The left law as one line of code. On "left identity", `wave` (its only use) sends a single ripple through the line from left to right; where it passes `pure`, `bind (pure v)` folds out of the line, and as the ripple leaves the right edge, the line reads `f v`, otherwise undisturbed.
- On "right identity", the second law sets below, and it settles without any ripple at all: `bind v pure` closes up to `v`.
- On "mustn't change anything", the two results, `f v` and `v`, are underlined in green. End state: both laws.

**S5.2: Order matters, grouping doesn't**
- The third rule: bind is associative. Bind of bind v f, and g, must be the same as bind of v, and a function that binds f of x with g. The bookkeeping of the sequencing mustn't matter, as long as things happen in the same order: v, then f, then g.
- *On screen:* `bind (bind v f) g` = `bind v (fun x => bind (f x) g)`; then "v, then f, then g".

*Animation, slide S5-2*
- Rapier **glued in either order** (*untried*; its only use). Two lanes on a plain grey table in a shallow 3D view, *illustration*; in each, three blocks labelled `v`, `f` and `g` stand left to right.
- On "Bind of bind v f, and g", the upper lane: `v` and `f` are joined first by a fixed joint (a short blue weld flash), then that pair is joined to `g`. On "bind of v, and a function", the lower lane: `f` and `g` are joined first, then `v` to them.
- On "as long as things happen in the same order", both assemblies are tipped off the table onto one rail and slide to a stop side by side: the same three blocks, in the same order, joined the same way. End state: two identical assemblies, both equations. Which joints are made first follows the two sides of the law; the physics is for looks.

**S5.3: A bind that breaks it** *(pause beat)*
- Here's an instance for Option with the right types: pure of x is some of x, but bind always returns none. Which rule does it break?
- 4 s.
- It breaks the first. Bind of pure three and a function that adds one should be the same as that function of three, which is some of four. This bind gives none. It breaks the second too: bind of some of three and pure should be some of three, and it's none again. A bind that ignores its steps isn't sequencing anything.
- *On screen:* the instance; then, *for example*, `badBind (some 3) f` ⇒ `none` against `f 3` ⇒ `some 4`, and `badBind (some 3) some` ⇒ `none`.
  ```lean
  instance : Monad Option where
    pure x := some x
    bind opt next := none
  ```

*Animation, slide S5-3*
- The instance alone. Stillness; the question and the ring.
- On "It breaks the first", the left law from S5-1 (callback) sets above with this bind filled in: the left side computes to `none`, the right to `some 4`, and the `=` between them turns rose.
- On "isn't sequencing anything", `filmBurn` (its only use) burns through the instance card from its `bind` line outwards, like a frame stuck in a projector, leaving its ashes and the two rose results. End state: the burnt card, both comparisons.

## S6. An evaluator (~2.6 min) *[§4.3, §4.3.1, §4.3.2]*

**S6.1: Expressions**
- One kind of program that makes sense in several monads is an evaluator for arithmetic. An expression is either a constant whole number, or a primitive operator applied to two expressions. The operators are plus, minus, times and divide. Two plus three is prim plus, const two, const three. And fourteen divided by forty-five minus five times nine is a tree four levels deep.
- *On screen:* the code.
  ```lean
  inductive Expr (op : Type) where
    | const : Int → Expr op
    | prim : op → Expr op → Expr op → Expr op

  inductive Arith where
    | plus
    | minus
    | times
    | div

  open Expr in
  open Arith in
  def fourteenDivided : Expr Arith :=
    prim div (const 14)
      (prim minus (const 45)
        (prim times (const 5)
          (const 9)))
  ```

*Animation, slide S6-1*
- `twoPlusThree` types on, and beside it a three-node tree: a `plus` node with `2` and `3` hanging under it.
- On "a tree four levels deep", `fourteenDivided` types on, and its tree grows beside it, one node per line as each line appears: `div` at the top, `14` and `minus` under it, `45` and `times` under `minus`, `5` and `9` under `times`.
- End state: both definitions, both trees.

**S6.2: Evaluating with Option**
- Division by zero has no answer, so evaluation might fail, and Option can say so. A constant evaluates to pure of itself. For an operator, evaluate the left side, bind; evaluate the right side, bind; then apply the operator. Dividing by zero gives none. It's clearer with the operator part split off into apply-Prim. Fourteen divided evaluates to none, and so does anything with a failed division inside it.
- *On screen:* the split version; replies `none` for `fourteenDivided` and, *for example*, `none` for `1 + 2 / 0`, `some 5` for `1 + 8 / 2`.
  ```lean
  def applyPrim : Arith → Int → Int → Option Int
    | Arith.plus, x, y => pure (x + y)
    | Arith.minus, x, y => pure (x - y)
    | Arith.times, x, y => pure (x * y)
    | Arith.div, x, y => if y == 0 then none else pure (x / y)

  def evaluateOption : Expr Arith → Option Int
    | Expr.const i => pure i
    | Expr.prim p e1 e2 =>
      evaluateOption e1 >>= fun v1 =>
      evaluateOption e2 >>= fun v2 =>
      applyPrim p v1 v2
  ```

*Animation, slide S6-2*
- Matter.js **mobile** (*untried*; its only use). The expression `1 + 2 / 0`, *for example*, hangs as a mobile: the `plus` node from a hook at the top, its two arms on threads, `1` at one end and the `div` node at the other, with `2` and `0` hanging from that.
- On "evaluate the left side, bind", values rise up the threads from the bottom: `1` reaches `plus`. On "Dividing by zero gives none", the `div` node meets its `0`, and its thread to `plus` snaps; `div`, `2` and `0` fall away. The `plus` arm, unbalanced, swings, and its own hook gives: the whole mobile drops, and `none` is what's left. Which threads snap is taken from the evaluation, not from the simulation.
- On "split off into apply-Prim", the code re-forms: the `match` on the operator moves out into `applyPrim`. End state: the code, the replies.

**S6.3: Saying why** *(pause beat)*
- To report why, change two things: the type says Except of string instead of Option, and dividing by zero gives an error, Tried to divide x by zero, instead of none. Nothing else changes. So what does fourteen divided report?
- 4 s.
- Tried to divide fourteen by zero. Five times nine is forty-five, and forty-five minus forty-five is zero, so the division at the top is fourteen by zero.
- *On screen:* the changed `applyPrim` arm and the signature `evaluateExcept : Expr Arith → Except String Int`; `#eval evaluateExcept fourteenDivided`; then `Except.error "Tried to divide 14 by zero"`.
  ```lean
    | Arith.div, x, y =>
      if y == 0 then
        Except.error s!"Tried to divide {x} by zero"
      else pure (x / y)
  ```

*Animation, slide S6-3*
- The tree of `fourteenDivided` from S6-1 (callback), with the changed arm beside it. Stillness; the question and the ring.
- On "Five times nine", the `times` node turns gold, `45`; on "forty-five minus forty-five", `minus` turns gold, `0`.
- On "the division at the top", `lightning` (its only use) strikes once, from the top of the slide down to the `div` node, as `14 / 0` is attempted; the node turns rose and the error card hangs from it. End state: the tree, the reply.

**S6.4: One evaluator, two ways to fail**
- The Option and Except evaluators differ only in their monad and in how they divide. So write one evaluator, for any monad, and pass it the operator function as an argument. With apply-Prim-Option it gives none; with apply-Prim-Except it gives the message. Then go further: the two operator functions differ only in division, so pass just that in. Now the code says exactly what it means: two ways of evaluating that differ only in how they fail.
- *On screen:* the final version; replies `none` and `Except.error "Tried to divide 14 by zero"`.
  ```lean
  def applyPrim [Monad m]
      (applyDiv : Int → Int → m Int) :
      Arith → Int → Int → m Int
    | Arith.plus, x, y => pure (x + y)
    | Arith.minus, x, y => pure (x - y)
    | Arith.times, x, y => pure (x * y)
    | Arith.div, x, y => applyDiv x y

  def evaluateM [Monad m]
      (applyDiv : Int → Int → m Int) :
      Expr Arith → m Int
    | Expr.const i => pure i
    | Expr.prim p e1 e2 =>
      evaluateM applyDiv e1 >>= fun v1 =>
      evaluateM applyDiv e2 >>= fun v2 =>
      applyPrim applyDiv p v1 v2
  ```

*Animation, slide S6-4*
- `evaluateOption` and `evaluateExcept` side by side. On "differ only in their monad and in how they divide", a diff runs down the two: every line that's the same fades to one shared grey; what's left lit is the two signatures and the two division arms.
- On "write one evaluator", the two cards slide into one, `evaluateM`, with `[Monad m]`; the two lit division arms drop out of it and become two small plugs, `applyDivOption` and `applyDivExcept`, hanging beside a socket labelled `applyDiv` (the plug socket, recurring, callback to S2-1).
- On "differ only in how they fail", each plug is pushed in in turn, and the reply under the card changes: `none`, then the message. End state: one evaluator, two plugs.

## S7. Close (~0.6 min) *[§4.7.2]*

**S7.1: Pure and bind**
- So a monad, in Lean, is any type with a Monad instance: pure, which wraps a value with no effect, and bind, which runs one step and hands its result to the next. The contract makes sure they mean that. And once a function is written with them, like map-M or this evaluator, it works for failure, errors, logs, state, or none of these, and the type says which.
- *On screen:* "`pure`: a value, no effects" · "`bind`: this, then that"; then "Pure and bind."

*Animation, slide S7-1*
- The class from S1-2 (callback) at the centre, its two lines lit. On "works for failure, errors, logs, state", the five couplings (recurring) set round it, tagged `Option`, `Except`, `WithLog`, `State` and `Id`, and each is joined to the class by a thin line.
- The chart legend from S0-2 (callback) slides under the class: one key of symbols, read the same on every chart. The closing line *Pure and bind.* sets beneath. End state: the class, five couplings, the line.

---

# PART 3 · *Bring Your Own Effects* (~12 min)

## S0. Cold open (~0.9 min) *[§4.3 recap: §4.2, §4.3.2]*

**S0.1: An evaluator that doesn't mind which monad**
- In Lean, a monad is a type with two operations. Pure wraps a plain value, with no effect. Bind, written greater-than, greater-than, equals, runs one step and hands its result to a function that says what to do next. Here's an evaluator for arithmetic written with only those two. An expression is a constant, or an operator applied to two expressions. Evaluate both sides, bind; then apply the operator. Division is passed in from outside. Pass in a division that gives none for zero, and the evaluator fails quietly. Pass in one that gives an error, and it says why.
- *On screen:* the class in two lines; then `evaluateM` with its `applyDiv` argument; replies `none` and `Except.error "Tried to divide 14 by zero"` for `fourteenDivided`, i.e. 14 / (45 − 5 × 9).
  ```lean
  def evaluateM [Monad m]
      (applyDiv : Int → Int → m Int) :
      Expr Arith → m Int
    | Expr.const i => pure i
    | Expr.prim p e1 e2 =>
      evaluateM applyDiv e1 >>= fun v1 =>
      evaluateM applyDiv e2 >>= fun v2 =>
      applyPrim applyDiv p v1 v2
  ```

*Animation, slide S0-1*
- The two-line class sets at the top. On "Here's an evaluator", `evaluateM` types on beneath; its two `>>=` and its `pure` light blue, the only monad operations it uses.
- On "Division is passed in from outside", `applyDiv` in the signature becomes **the plug socket** (recurring) at the card's side. On "gives none", a plug tagged `Option` goes in and `none` prints; on "says why", it's swapped for a plug tagged `Except String`, and the message prints.
- End state: the code, the socket with its second plug, two replies.

**S0.2: Title**
- Title "Bring Your Own Effects"; subtitle "no effects, a search, and a shared environment, from one evaluator".
- *On screen:* the title card.

*Animation, slide S0-2*
- The gliding club (world), *illustration*: the stretch of country between two turnpoints, seen from above, with two possible routes drawn as dashed lines, one along the ridge and one straight across the valley: a route choice.
- The title is written along the ridge route, the subtitle along the valley route. Nothing else moves.

## S1. Why encode effects (~0.7 min) *[§4.3 opening; §4.7.1, §4.7.4]*

**S1.1: Honest, and your choice**
- Writing effects as monads costs some syntax. In return you get two things. First, a program has to be honest about its effects, in its type. One glance at a signature tells you everything it can do, not only what it takes and returns. Second, you choose your effects. Only some languages have exceptions. Others have rarer ones: Icon can search through many values, and Scheme and Ruby have continuations. Since a monad can encode any effect, you pick the ones that fit the job, instead of the set a language happened to ship with.
- *On screen:* the signatures `evaluateM … : Expr Arith → Option Int` and `… → Except String Int`; then "Icon: search · Scheme, Ruby: continuations" in grey.

*Animation, slide S1-1*
- Two signatures, dim. On "honest about its effects, in its type", `brightness` (its only use) lifts the two signatures from dim grey to full white, one after the other, and on each, the monad in its result type, `Option` and `Except String`, comes up last and brightest: that is the part that says what the function may do.
- On "you choose your effects", a short shelf of grey labels slides in: *exceptions*, *search*, *continuations*, *logging*, *state*; two of them lift off the shelf and come to rest next to the signatures.
- End state: two bright signatures, the shelf.

## S2. Opening up the operators (~1.6 min) *[§4.3.3, §4.3.3.1]*

**S2.1: Special operators**
- Division's only effect is failure. To allow other effects, take division out of the list of operators. Prim of special has plus, minus and times, and one more case, other, which holds a special operator of some type you choose. Can-Fail is a type with just one, div. The function passed to the evaluator now handles any special operator, not just division.
- *On screen:* the code; *for example*, `evaluateM divExcept` on `14 / (45 − 5 × 9)` ⇒ `Except.error "Tried to divide 14 by zero"`.
  ```lean
  inductive Prim (special : Type) where
    | plus
    | minus
    | times
    | other : special → Prim special

  inductive CanFail where
    | div

  def applyPrim [Monad m]
      (applySpecial : special → Int → Int → m Int) :
      Prim special → Int → Int → m Int
    | Prim.plus, x, y => pure (x + y)
    | Prim.minus, x, y => pure (x - y)
    | Prim.times, x, y => pure (x * y)
    | Prim.other op, x, y => applySpecial op x y
  ```

*Animation, slide S2-1*
- The four operators of the old `Arith` stand as four lilac chips. On "take division out", the `div` chip lifts away, and in its place an empty lilac socket appears, labelled `other`.
- On "Can-Fail is a type with just one", `div` drops back into that socket, now wrapped in a `CanFail` tag; the socket accepts it.
- On "any special operator", `applySpecial` in the code lights, and the plug socket from S0-1 (callback) is relabelled from `applyDiv` to `applySpecial`. End state: the code, the socket filled with `CanFail.div`.

**S2.2: No special operators at all**
- What if you want no effects whatsoever? The type Empty has no constructors, so it has no values. Like Nothing in Scala or Kotlin, it marks code that can never be reached. Use Empty as the special type, and there's nothing you could ever put in the other case. So the function for special operators can never be called, and it doesn't need to return a result. Writing no-match op tells Lean exactly that, and the function fits any monad. With the identity monad, Id, five plus minus fourteen evaluates to minus nine.
- *On screen:* the code; reply `-9`.
  ```lean
  def applyEmpty [Monad m] (op : Empty) (_ : Int) (_ : Int) : m Int :=
    nomatch op

  open Expr Prim in
  #eval evaluateM (m := Id) applyEmpty (prim plus (const 5) (const (-14)))
  ```

*Animation, slide S2-2*
- The `other` socket from S2-1 is shown again with `Empty` written on its rim. On "no values", `noise` (its only use) fills the socket's mouth with a fine grey static, like a channel with no signal: nothing can ever come through.
- On "can never be called", a thin dashed line from the socket to `applyEmpty`'s body stays dashed and grey, a road no value will travel; `nomatch op` is set at its end.
- On "minus nine", the tree `plus` over `5` and `-14` evaluates in one step to `-9`, passing nowhere near the socket. End state: the code, the static-filled socket, the reply.

## S3. A search (~5.4 min) *[§4.3.3.2]*

**S3.1: Pick either**
- Instead of failing at a division by zero, the evaluator could back up and try something else. Add an operator, choose, that picks either of its two arguments. Now an expression has a collection of possible results. A constant n gives just n. Plus, minus or times combine every result on the left with every result on the right. Division does the same, but throws out every zero on the right. And choose of x and y gives both. So one plus choose of two and five gives three and six, and one plus two divided by zero gives nothing at all. Duplicates are kept, which makes the code simpler.
- *On screen:* the four rules, one line each; then `1 + choose(2, 5)` ⇒ `{3, 6}`; `1 + 2 / 0` ⇒ `{}`.

*Animation, slide S3-1*
- The rules set in one line at a time. On "combine every result on the left with every result on the right", two short columns of gold chips meet at a `+` and fill a small grid of sums.
- On "throws out every zero", a `0` chip in the right column is struck through in rose, and its whole row in the grid goes empty.
- On "one plus choose of two and five", the expression as a small tree: the `choose` node holds `2` and `5` side by side, and the `+` node above gives two answers, `3` and `6`. Then `1 + 2 / 0`: the `/` node empties, and so does everything above it. End state: the rules, the two examples.

**S3.2: Many**
- The monad for this needs two cases: no answers at all, and one answer together with the rest. Many has none, and more, which holds a value and a function from unit that produces the rest. It looks like a list. The difference is that the rest isn't stored. It's computed only when that function is called, so whoever uses a Many can stop as soon as it has enough answers.
- *On screen:* the code.
  ```lean
  inductive Many (α : Type) where
    | none : Many α
    | more : α → (Unit → Many α) → Many α
  ```

*Animation, slide S3-2*
- A `Many` of answers drawn as a row of cells, left to right, like a list. On "It looks like a list", a `List` row sets above it, identical.
- On "the rest isn't stored", `linearProgressivePixelate` (its only use) breaks the `Many` row into coarser and coarser blocks from its second cell rightwards: the first answer is sharp, and everything after it is only an outline of what could be computed. The `List` row above stays sharp all the way.
- On "stop as soon as it has enough", a marker is set after the third cell, *illustration*, and only the first three cells come into focus; the rest stay blocky. End state: the code, the two rows.

**S3.3: Helpers**
- One answer is more, with a function that gives none. The union of two collections takes the first one's answers, and then the second's. From-List turns a list into a Many. Take n gives back the first n answers as a list, and take-All gives back all of them.
- *On screen:* the code.
  ```lean
  def Many.one (x : α) : Many α := Many.more x (fun () => Many.none)

  def Many.union : Many α → Many α → Many α
    | Many.none, ys => ys
    | Many.more x xs, ys => Many.more x (fun () => union (xs ()) ys)

  def Many.fromList : List α → Many α
    | [] => Many.none
    | x :: xs => Many.more x (fun () => fromList xs)

  def Many.take : Nat → Many α → List α
    | 0, _ => []
    | _ + 1, Many.none => []
    | n + 1, Many.more x xs => x :: (xs ()).take n

  def Many.takeAll : Many α → List α
    | Many.none => []
    | Many.more x xs => x :: (xs ()).takeAll
  ```

*Animation, slide S3-3*
- The definitions type on in turn, each with a one-line picture beside it in the cell rows of S3-2: `one`, a single cell; `union`, a gold row and a blue row joined end to end, the gold first; `fromList`, a list row turning into a `Many` row; `take 2`, the first two cells lifted out; `takeAll`, every cell lifted out.
- On "the first one's answers, and then the second's", the joined row is traced from its left end to its right, gold then blue.
- End state: the five definitions and their five small pictures.

**S3.4: Bind for a search**
- In a search, bind means: take every possible answer from the first step, run the rest of the program on each of them, and pool everything that comes back. If the first step has three answers, the rest runs three times, and each run can give any number of answers of its own. Their union is the whole search.
- *On screen:* the code.
  ```lean
  def Many.bind : Many α → (α → Many β) → Many β
    | Many.none, _ =>
      Many.none
    | Many.more x xs, f =>
      (f x).union (bind (xs ()) f)
  ```

*Animation, slide S3-4*
- three.js **marching-cubes blobs** (*untried*; its only use). The first step's answers are one soft gold blob, with three bright points inside it, labelled `1`, `2`, `3`.
- On "run the rest of the program on each of them", the blob pinches apart into three blobs, one round each point, as metaballs do; each passes under a small blue `f` gate and comes out as a blob of its own answers, two points each.
- On "pool everything that comes back", the three blobs drift together and merge into one large blob holding all six points, in order: `1`'s first, then `2`'s, then `3`'s. End state: one merged blob, six points, the code. The points' values are the ones in S3-6's reply.

**S3.5: It keeps the contract**
- These obey the monad contract. Take the first law: bind of one v and f should be f of v. Unfold one, and bind gives f of v, unioned with the bind of none, which is none. And a union with nothing on the right is the same as the left. The other two laws hold for the same reason: binding with one wraps each answer and unwraps it again, and regrouping the binds leaves the answers in the same order. So Many is a monad: pure is one, and bind is Many dot bind.
- *On screen:* the steps, by hand:
  ```lean
  Many.bind (Many.one v) f
  Many.bind (Many.more v (fun () => Many.none)) f
  (f v).union (Many.bind Many.none f)
  (f v).union Many.none
  ```
  then `= f v`; then the instance:
  ```lean
  instance : Monad Many where
    pure := Many.one
    bind := Many.bind
  ```

*Animation, slide S3-5*
- The four steps stack, each one rewriting the gold-lit part of the one above. On "a union with nothing on the right", `(f v).union Many.none` closes up to `f v`.
- On "These obey" and again at the end of the steps, the left side `Many.bind (Many.one v) f` is set against the result `f v` with an `=` between; `shine` (its only use) passes once along the `=` as the two sides are confirmed equal.
- On "the other two laws", two lines `bind v one = v` and the grouping equation are set below and ticked in green. The instance types on last. End state: the steps, three laws ticked, the instance.

**S3.6: Every answer, every time** *(pause beat)*
- With the instance, bind is the usual arrow. From-List one, two, three, bind fun x, from-List x times ten and x times ten plus one. Which answers come out, and in what order?
- 4 s.
- Ten, eleven, twenty, twenty-one, thirty, thirty-one. Each of the three answers goes through the function, which gives two answers for it, and the union keeps them in order: all of one's first, then two's, then three's.
- *On screen:* `#eval (Many.fromList [1, 2, 3] >>= fun x => Many.fromList [x * 10, x * 10 + 1]).takeAll` (*for example*); then `[10, 11, 20, 21, 30, 31]`.

*Animation, slide S3-6*
- The one line, alone. Stillness; the question and the ring.
- On "Each of the three answers goes through the function", the three gold chips `1`, `2`, `3` stand in a row; under each, its two answers set in, a pair at a time, left to right.
- On "keeps them in order", the six chips slide down into one line, keeping their order, and the reply prints. End state: the line, six chips, the reply.

**S3.7: Adding up to fifteen**
- Here's a search with Many: every way to pick numbers from a list that add up to a goal. An empty list succeeds only if the goal is zero. Otherwise look at the first number, x. If it's bigger than the goal, it can't be used: search the rest. If not, there are two kinds of answer, and the union takes both: the ones without x, from searching the rest, and the ones with x, from searching the rest for the goal minus x, and putting x in front.
- *On screen:* the code.
  ```lean
  def addsTo (goal : Nat) : List Nat → Many (List Nat)
    | [] =>
      if goal == 0 then
        pure []
      else
        Many.none
    | x :: xs =>
      if x > goal then
        addsTo goal xs
      else
        (addsTo goal xs).union
          (addsTo (goal - x) xs >>= fun answer =>
           pure (x :: answer))
  ```

*Animation, slide S3-7*
- The numbers `1` to `10` as a row of chips, each with an *in* and an *out* side, *illustration*; below them, a field of 1,024 small cells, one for each way of choosing in or out.
- On "two kinds of answer", `barrelDistortion` (its only use) bulges the field outwards from its centre, the space of choices swelling as each number doubles it; then, on "bigger than the goal, it can't be used", the bulge eases back, and whole regions of the field go dark where a number larger than what's left would be needed.
- On "putting x in front", the cells that survive to the end light green. There are 20 of them, the count taken from the reply in S3-8. End state: the code, the field with 20 green cells.

**S3.8: Twenty ways**
- A small helper prints one answer per line. Ask for every answer that adds up to fifteen from one to ten, and there are twenty: seven and eight; six and nine; five and ten; four, five and six; and so on, down to one, two, three, four and five. Because the rest of the search is computed only on demand, take three would stop after the first three.
- *On screen:* `#eval printList (addsTo 15 [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).takeAll` and its twenty lines, in two columns of ten; then, *for example*, `(addsTo 15 [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).take 3` ⇒ `[[7, 8], [6, 9], [5, 10]]`.
  ```lean
  def printList [ToString α] : List α → IO Unit
    | [] => pure ()
    | x :: xs => do
      IO.println x
      printList xs
  ```

*Animation, slide S3-8*
- The twenty lines print down the left column, then the right, at a steady rate, with a small count beside them, `1` to `20`.
- On "take three would stop", the printing is shown again from the start with `take 3`: the first three lines print, and the rest of the column stays as faint dashed outlines that never fill in.
- End state: the twenty lines, the three-line reply.

**S3.9: Search in the evaluator**
- Back to the evaluator. The special operators are now div and choose. Choose gives both of its arguments, from a list. Div gives no answers for a zero, and one answer otherwise. The evaluator itself doesn't change at all. One plus choose of two and five gives three and six. And one plus two divided by zero gives an empty list.
- *On screen:* the code; replies `[3, 6]` and `[]`.
  ```lean
  inductive NeedsSearch
    | div
    | choose

  def applySearch : NeedsSearch → Int → Int → Many Int
    | NeedsSearch.choose, x, y =>
      Many.fromList [x, y]
    | NeedsSearch.div, x, y =>
      if y == 0 then
        Many.none
      else Many.one (x / y)
  ```

*Animation, slide S3-9*
- The `applySpecial` socket from S2-1 (callback); a new plug, `applySearch`, tagged `Many`, slides in. On "doesn't change at all", the `evaluateM` card above it gets a small green tick and nothing in it moves.
- On "three and six", the expression's tree evaluates with its answers shown as chips at each node: `choose` holds `2` and `5`; the `+` node holds `3` and `6`.
- On "an empty list", the `/` node of `1 + 2 / 0` holds nothing, and the `+` above it holds nothing either. End state: the plug, the code, both replies.

**S3.10: Ninety, divided** *(pause beat)*
- One more. Ninety, divided by: choose of minus five and five, plus five. What are the answers?
- 4 s.
- Just one: nine. If choose picks minus five, the sum is zero, and dividing by zero gives no answers, so that choice is dropped. If it picks five, the sum is ten, and ninety divided by ten is nine.
- *On screen:* the `#eval` with `prim (other div) (const 90) (prim plus (prim (other choose) (const (-5)) (const 5)) (const 5))`; then `[9]`.

*Animation, slide S3-10*
- Rapier **character controller** (*untried*; its only use). The expression laid out as a small 3D landscape, *illustration*: a start pad at `choose`, two paths leaving it marked `-5` and `5`, each climbing through a `+ 5` step to the `90 /` summit. Two walkers wait on the pad. Stillness; the question and the ring.
- On "If choose picks minus five", one walker takes the `-5` path; at `+ 5` its label becomes `0`, and at the summit's foot it meets a step higher than a walker can climb. It stops there: no answer.
- On "If it picks five", the other walker takes the `5` path, its label becomes `10`, and it walks up onto the summit, which lights `9`. End state: one walker stopped below, one on top, the reply `[9]`. Which path ends where is taken from the evaluation; the controller only walks it.

## S4. A shared environment (~3.4 min) *[§4.3.3.3]*

**S4.1: Operators by name**
- The evaluator could also let users add their own operators, named by strings: a remainder, say, or a maximum. A table from names to functions is called an environment. Every recursive call needs it. You might think evaluate-M needs another argument, passed down at each call. But passing an argument along like that is itself a monad, called the reader monad. A constant evaluates to a function that ignores the environment. An operator, to a function that passes the environment to both sides. And a custom operator looks itself up in the environment, giving zero if it isn't there.
- *On screen:* the three rules, one line each: `n` ⇒ `fun e => n`; `f + g` ⇒ `fun e => f e + g e`; `f OP g` ⇒ `fun e => h (f e) (g e)` if `e` has `(OP, h)`, otherwise `0`.

*Animation, slide S4-1*
- A small expression tree, `max (5 + 4) (3 * 2)`, *for example*, each node with a grey socket on top waiting for an environment.
- On "passed down at each call", a grey card labelled `env` is passed from the root to each child in turn, down every branch, by hand-off lines that multiply as the tree widens: what an extra argument would mean.
- On "is itself a monad", all those hand-off lines fade, and the three rules set in; the tree's sockets stay, now plain. End state: the tree, the rules.

**S4.2: Reader**
- A Reader of rho and alpha is a function from an environment, rho, to an alpha. Rho is the Greek letter usually used for environments. Read hands you the environment itself. And pure of x is a constant function: whatever the environment, the answer is x.
- *On screen:* the code.
  ```lean
  def Reader (ρ : Type) (α : Type) : Type := ρ → α

  def read : Reader ρ ρ := fun env => env

  def Reader.pure (x : α) : Reader ρ α := fun _ => x
  ```

*Animation, slide S4-2*
- The gliding club (world), *illustration*: the task briefing chart handed out before take-off, the same printed sheet for every pilot. `contourLines` (its only use) draws the hills as contour lines across the sheet, and the task's turnpoints are printed over them.
- On "Read hands you the environment itself", one pilot's copy of the chart is lifted off the pile and held up whole: what `read` returns.
- On "whatever the environment", the sheet is swapped for a different one, *illustration*, and a gold `x` beside it doesn't change. End state: the code, the chart.

**S4.3: Follow the types**
- Bind is trickier. Unfold Reader in its type, and it takes a function from rho to alpha, and a function from alpha to a function from rho to beta, and gives a function from rho to beta. Lean can help you write it. Put an underscore for the body, and Lean says what's in scope, and above a turnstile symbol, what it wants: a function from rho to beta. A function is wanted, so start with fun env. Now Lean wants just a beta, and env is in scope.
- *On screen:* the first two attempts and Lean's messages.
  ```lean
  def Reader.bind {ρ : Type} {α : Type} {β : Type}
    (result : ρ → α) (next : α → ρ → β) : ρ → β :=
    _
  ```
  ```text
  error: don't know how to synthesize placeholder
  context:
  ρ α β : Type
  result : ρ → α
  next : α → ρ → β
  ⊢ ρ → β
  ```
  then the body `fun env => _`, and the same message with `env : ρ` added and `⊢ β`.

*Animation, slide S4-3*
- The signature types on, and its unfolded type is written above it with each `Reader ρ` drawn as `ρ →`. On "Put an underscore", the `_` blinks in the body, and Lean's message sets beside it; its `⊢` line is picked out in teal.
- On "start with fun env", `fun env =>` types in front of the underscore. The message updates in place: one line, `env : ρ`, slides into the context, and the `⊢` line changes from `ρ → β` to `β`.
- End state: the second attempt and its message.

**S4.4: Fill the holes**
- Only next can make a beta, and it needs two arguments, so give it two underscores. Lean says the first must be an alpha, and the second a rho. Only result makes an alpha, so the first becomes result of another underscore. Now both holes want a rho, and env is a rho. So bind is: fun env, next of, result of env, and env. Fold Reader back into the type, and that's the definition.
- *On screen:* `fun env => next _ _` with its two messages' goal lines, `⊢ α` and `⊢ ρ` (*output trimmed* to the goal lines); then `fun env => next (result _) _`, both goals `⊢ ρ`; then:
  ```lean
  def Reader.bind
      (result : Reader ρ α)
      (next : α → Reader ρ β) : Reader ρ β :=
    fun env => next (result env) env
  ```

*Animation, slide S4-4*
- The body `next _ _`; each underscore hangs a small goal tag under it, `α` and `ρ`.
- On "Only result makes an alpha", `result _` replaces the first underscore and its tag turns to `ρ`. On "env is a rho", the `env` in the context is copied twice and each copy drops into one of the two `ρ` holes; both tags disappear.
- On "Fold Reader back", the long type above collapses to `Reader ρ α` and `Reader ρ β`. End state: the finished definition.

**S4.5: Like Id, plus one argument**
- Following the types won't always give a correct program, and you can end up with code you don't understand. But reading finished code is easier than writing it, and filling holes can teach you something. Here, Reader's bind is the identity monad's bind, which just applies the function, with one extra argument passed down to both sides. It keeps the contract too: unfold each law, and both sides end up as the same function.
- *On screen:* `Id`'s `bind x f := f x` above `Reader.bind`'s `fun env => next (result env) env`; then, *by hand*, `Reader.bind (Reader.pure v) f` ⇒ `fun env => f v env` ⇒ `f v`.

*Animation, slide S4-5*
- Id's `bind x f := f x` and Reader's body set one above the other. On "with one extra argument passed down to both sides", the two `env`s in Reader's line light, and everything else in it lines up under Id's line: `next` under `f`, `(result env)` under `x`.
- On "both sides end up as the same function", the three steps of the first law stack below, ending at `f v`, which is underlined green.
- End state: the two binds aligned, the law's steps.

**S4.6: Maximum and remainder**
- So Reader of rho is a monad: pure gives a constant function, and bind passes the environment to both sides. An environment here is a list of pairs: a name, and a function on two whole numbers. The example has max and mod. Apply-Prim-Reader reads the environment, looks the name up, and gives zero if it isn't there. Evaluate max of five plus four and three times two, hand it the environment, and it gives nine.
- *On screen:* the code; reply `9`.
  ```lean
  instance : Monad (Reader ρ) where
    pure x := fun _ => x
    bind x f := fun env => f (x env) env

  abbrev Env : Type := List (String × (Int → Int → Int))

  def exampleEnv : Env := [("max", max), ("mod", (· % ·))]

  def applyPrimReader (op : String) (x : Int) (y : Int) : Reader Env Int :=
    read >>= fun env =>
    match env.lookup op with
    | none => pure 0
    | some f => pure (f x y)
  ```

*Animation, slide S4-6*
- three.js **shared light** (*untried*; its only use). The tree of S4-1 (callback) stands in a dark 3D space as small upright blocks. Until the environment is given, it's unlit.
- On "hand it the environment", a single lamp is switched on above the whole tree: the environment. Every block is lit by the same lamp at once; no light is passed from block to block.
- On "it gives nine", the `+` and `*` blocks show `9` and `6`; the `max` block, lit by the same lamp, finds its name in a small list printed on the lamp's shade, `max`, `mod`, and shows `9`. End state: the lit tree, the code, the reply.

**S4.7: An unknown name** *(pause beat)*
- With the same environment, what does min of seventeen and five give?
- 4 s.
- Zero. The environment has max and mod, but no min. Looking up min gives none, so apply-Prim-Reader returns its fallback, zero. Mod of seventeen and five, on the other hand, gives two.
- *On screen:* `evaluateM applyPrimReader (prim (other "min") (const 17) (const 5)) exampleEnv` (*for example*); then `0`; then `mod` ⇒ `2` (*for example*).

*Animation, slide S4-7*
- The expression and the environment's two names, `max` and `mod`, as two labels. Stillness; the question and the ring.
- On "no min", the name `min` slides along the two labels and matches neither; the `none` arm of `applyPrimReader` lights, and `0` prints.
- On "Mod of seventeen and five", `mod` matches its label, and `2` prints below. End state: both replies.

**S4.8: Elsewhere**
- Like Many, Reader is an effect that's hard to write in most languages, but here it's as easy as any other. The dynamic variables of Common Lisp, Clojure and Emacs Lisp can be used the same way, and Scheme and Racket's parameter objects are exactly this effect. Kotlin's context objects solve a similar problem, but they're a way of passing arguments automatically, which is closer to the reader monad's encoding than to an effect built into a language.
- *On screen:* grey, *other languages*: "Common Lisp, Clojure, Emacs Lisp: dynamic variables · Scheme, Racket: parameter objects · Kotlin: context objects".

*Animation, slide S4-8*
- Three grey cards set in, one per line, each with a short tag. On "exactly this effect", the Scheme and Racket card slides next to the `Reader` code and the two are joined by a green line.
- On "closer to the reader monad's encoding", the Kotlin card slides instead next to `applyPrimReader`'s argument list, joined by a grey dashed line.
- End state: three cards, two joins.

## S5. Close (~0.5 min) *[§4.7.1, §4.7.4]*

**S5.1: One evaluator, five monads**
- The same evaluator has now run in five monads. Option and Except, where a division can fail. Id, with no effects at all. Many, which searches every choice. And Reader, which hands an environment to every step. Not one line of it changed. Each time, the effect came from the monad, and the type said which.
- *On screen:* `evaluateM` with five plugs: `divOption`, `divExcept`, `applyEmpty` with `Id`, `applySearch`, `applyPrimReader`; then "Bring your own effects."

*Animation, slide S5-1*
- The `evaluateM` card at the centre, its socket at the side (callback to S0-1). The five plugs are pushed into the socket one after another, each for a moment, on "Option", "Except", "Id", "Many" and "Reader"; each time, the card's result type changes its last word, and the card's body doesn't move.
- The route-choice chart from S0-2 (callback) sets under it, both routes now traced. The closing line *Bring your own effects.* End state: the card, the five plugs in a row, the line.

---

# PART 4 · *Behind the Do* (~12 min)

## S0. Cold open (~0.8 min) *[§4.4 opening; recap of §4.2]*

**S0.1: Noisy, but honest**
- In Lean, a monad is a type with two operations: pure, which wraps a value with no effect, and bind, which runs one step and hands its result to a function. Option, for programs that can fail. State, for programs with one variable they can change. And many more. Written with the bind operator and a fun for every step, a monadic program says exactly what it does, but it's noisy. Lean has a gentler syntax for it: do. It's the same do you write for programs that do I-O, because I-O is a monad too.
- *On screen:* the class in two lines; then `firstThirdFifthSeventh` written with `>>= fun … =>` on every line, beside the same function with `do`.

*Animation, slide S0-1*
- **The coupling** (recurring): two step cards joined by a blue junction, tagged `Option`, then re-tagged `State Nat`, on the two names.
- On "it's noisy", the five-line `>>=` version types on, and every `>>= fun` and `=>` in it is underlined in grey, eight little marks of punctuation down the right side.
- On "do", the `do` version sets beside it, the grey marks gone. On "I-O is a monad too", a teal `IO` tag joins the two on the coupling. End state: both versions side by side.

**S0.2: Title**
- Title "Behind the Do"; subtitle "how do turns into bind, and what IO really is".
- *On screen:* the title card.

*Animation, slide S0-2*
- The gliding club (world), *illustration*: the hills seen from above at dusk, and the briefing chart laid on top of them, a little misaligned, so that the printed ridges and the real ones don't quite meet.
- The title is printed in the chart's title box, the subtitle in its legend. Nothing else moves.

## S1. What do means (~3.1 min) *[§4.4]*

**S1.1: Do, as you've seen it**
- Here's do as it usually appears, in an I-O program. An I-O action is a description of something to do, which the run-time system carries out. Inside do, statements run in order. A let with a left arrow runs an action and names its result. A let with colon-equals names an ordinary value, and runs nothing. A line on its own runs an action for its effect. That much works in any monad.
- *On screen:* the program (*for example*), its input `Ada`, and its output.
  ```lean
  def main : IO Unit := do
    let stdin ← IO.getStdin
    IO.println "Your name?"
    let line ← stdin.getLine
    let name := line.trimAscii.copy
    IO.println s!"On your marks, {name}"
  ```
  ```text
  Your name?
  On your marks, Ada
  ```

*Animation, slide S1-1*
- The program types on. On "statements run in order", a thin cursor steps down the five lines, one per beat.
- On "A let with a left arrow", the two `←` lines light lilac; on "colon-equals", the `:=` line lights gold; on "A line on its own", the two `IO.println` lines light blue.
- The terminal beside the card prints `Your name?`, takes `Ada`, and prints the greeting as the cursor reaches each line. End state: the program, the terminal.

**S1.2: The first two rules**
- Do is a shorthand, and it translates into bind. There are four rules. First: a do with a single expression in it is just that expression. Second: when the first statement is a let with a left arrow, the do becomes the action, bind, and a function that takes the very same name, with the rest of the block inside it, still a do.
- *On screen:* the rules.
  ```lean
  do E
  ```
  is `E`, and
  ```lean
  do let x ← E₁
     Stmt
     …
     Eₙ
  ```
  is
  ```lean
  E₁ >>= fun x =>
    do Stmt
       …
       Eₙ
  ```

*Animation, slide S1-2*
- The first rule: `do E`; the `do` fades and the `E` stays.
- On "the first statement is a let with a left arrow", the four-line block sets, its first line lit. `shadowsHighlights` (its only use) lifts the shadows of the block, and in what was dark between the lines, the translation shows through, as if it had been there underneath all along: `let x ←` turns into `E₁ >>= fun x =>`, and the remaining lines shift right, into the function's body.
- End state: both rules, the block and its translation side by side.

**S1.3: The other two rules**
- Third: when the first statement is an expression, it's an action that returns unit. So it becomes the action, bind, and a function that matches unit, the empty brackets, before the rest. Fourth: a let with colon-equals isn't an action at all. It becomes an ordinary let, outside the rest of the do. Apply the rules again and again, and any do block becomes binds and functions.
- *On screen:*
  ```lean
  do E₁
     Stmt
     …
     Eₙ
  ```
  is `E₁ >>= fun () => do Stmt … Eₙ`, and
  ```lean
  do let x := E₁
     Stmt
     …
     Eₙ
  ```
  is `let x := E₁` followed by `do Stmt … Eₙ`.

*Animation, slide S1-3*
- The third rule's block; its first line `E₁` gets `>>= fun () =>` written after it, and the `()` is drawn as a small empty pair of brackets that the action's unit result drops into.
- On "isn't an action at all", the fourth rule's `let x := E₁` slides up and out of the `do`, taking the `do` keyword down one line with the rest.
- On "again and again", a five-line do block translates line by line, top to bottom, each line taking one rule, until no `do` is left. End state: the four rules in a column.

**S1.4: A line that isn't unit**
- The third rule has a consequence. A line on its own has to be an action that returns unit, because its result goes into a function that matches only unit. In State, get returns a number. So a do block with get on a line by itself, and then pure zero, doesn't compile: Lean expected a State returning unit, and get isn't one.
- *On screen:* the code (*for example*); the message.
  ```lean
  def oops : State Nat Nat := do
    get
    pure 0
  ```
  ```text
  error: Type mismatch
    _root_.get
  has type
    State ?m.1 ?m.1
  but is expected to have type
    State Nat Unit
  ```

*Animation, slide S1-4*
- The three lines; under `get`, the translation from rule 3 is pencilled in faint grey: `get >>= fun () =>`.
- On "returns a number", `get` hands out a gold `5` chip, *for example*; it reaches the `()` brackets of `fun ()` and doesn't fit them. The line turns rose.
- On "Lean expected", the message sets below, its last line, `State Nat Unit`, underlined. End state: the code and the message.

**S1.5: Translate it** *(pause beat)*
- Here's increment in do: let n, left arrow, get; set n plus one; pure n. What is it with bind written out?
- 4 s.
- Get, bind, fun n; set n plus one, bind, fun unit; pure n. The let with the arrow becomes bind with fun n. The set line becomes bind with fun unit. And the last line stays as it is. Both versions, started at five, give six and five.
- *On screen:* the `do` version; then the bind version; then `(6, 5)` for both (*for example*).
  ```lean
  def increment : State Nat Nat := do
    let n ← get
    set (n + 1)
    pure n
  ```
  ```lean
  def incrementBinds : State Nat Nat :=
    get >>= fun n =>
    set (n + 1) >>= fun () =>
    pure n
  ```

*Animation, slide S1-5*
- The `do` version alone. Stillness; the question and the ring.
- On "The let with the arrow becomes bind", the first line rewrites in place; on "The set line", the second; the last line doesn't move.
- On "Both versions, started at five", the two run side by side on a counter dial, *illustration*, a round face with a number on it: each takes the dial from `5` to `6` and hands back `5`. End state: both versions, both replies.

## S2. Do in any monad (~2.6 min) *[§4.4]*

**S2.1: Four lookups**
- Take a function that looks up four entries of a list, the first, third, fifth and seventh, in any monad. With do, it reads like an ordinary program: let first, left arrow, look up index zero; then two, four and six; then pure of all four. With Option and a list of seven fast birds, it gives four of them: peregrine falcon, golden eagle, spur-winged goose and Anna's hummingbird.
- *On screen:* the code; reply (*for example*) `some ("Peregrine falcon", "Golden eagle", "Spur-winged goose", "Anna's hummingbird")`.
  ```lean
  def firstThirdFifthSeventh [Monad m] (lookup : List α → Nat → m α)
      (xs : List α) : m (α × α × α × α) := do
    let first ← lookup xs 0
    let third ← lookup xs 2
    let fifth ← lookup xs 4
    let seventh ← lookup xs 6
    pure (first, third, fifth, seventh)
  ```

*Animation, slide S2-1*
- The `>>=` version from S0-1 (callback) on the left. On "reads like an ordinary program", each of its lines turns round, one at a time, into a `let … ←` line on the right: the name moves to the front, the arrow reverses, and `>>= fun … =>` falls away.
- On "four of them", the reply prints under the do version.
- End state: the do version and its reply.

**S2.2: Numbering a tree, again**
- To number a tree in order is to label each value with the step at which an in-order walk reaches it. Here it is with State and do. Number the left side. Let n be the counter. Set it to n plus one. Number the right side. And return the branch, with n paired with the value, using ok, which here is another name for pure. Numbering the five-letter tree gives a zero, b one, c two, d three and e four.
- *On screen:* the code; the numbering as Lean prints it (*for example*: the `#eval` isn't in the source).
  ```lean
  def number (t : BinTree α) : BinTree (Nat × α) :=
    let rec helper : BinTree α → State Nat (BinTree (Nat × α))
      | BinTree.leaf => pure BinTree.leaf
      | BinTree.branch left x right => do
        let numberedLeft ← helper left
        let n ← get
        set (n + 1)
        let numberedRight ← helper right
        ok (BinTree.branch numberedLeft (n, x) numberedRight)
    (helper t 0).snd
  ```
  ```text
  BinTree.branch
    (BinTree.branch
      (BinTree.branch (BinTree.leaf) (0, "a") (BinTree.branch (BinTree.leaf) (1, "b") (BinTree.leaf)))
      (2, "c")
      (BinTree.leaf))
    (3, "d")
    (BinTree.branch (BinTree.leaf) (4, "e") (BinTree.leaf))
  ```

*Animation, slide S2-2*
- The tree `a` to `e` drawn plainly, *for example*: `d` at the root, `c` and `e` under it, `a` under `c`, `b` under `a`. Beside it, the code.
- On each line of the narration, its line of code lights, and the tree shows its effect: "Number the left side", the left subtree outlines; "Let n be the counter", a small `n` chip; "Set it to n plus one", the chip clicks on; "Number the right side", the right subtree outlines.
- On "e four", the badges `0` to `4` set on the letters in order. End state: the code, the numbered tree.

**S2.3: Actions inside expressions**
- Map-M with do has a let for each step: let hd be f of x, let tl be map-M of the rest, then pure of hd joined to tl. But do has a shorthand for that too: a nested action. Write a left arrow and an action in brackets, right where its value is wanted. Lean lifts it out into a let of its own, just before the line, in the order they appear. Now map-M is nearly as short as plain map.
- *On screen:* the two versions.
  ```lean
  def mapM [Monad m] (f : α → m β) : List α → m (List β)
    | [] => pure []
    | x :: xs => do
      let hd ← f x
      let tl ← mapM f xs
      pure (hd :: tl)
  ```
  ```lean
  def mapM [Monad m] (f : α → m β) : List α → m (List β)
    | [] => pure []
    | x :: xs => do
      pure ((← f x) :: (← mapM f xs))
  ```

*Animation, slide S2-3*
- Matter.js **lift-out** (*untried*; its only use). The short version's last line, `pure ((← f x) :: (← mapM f xs))`, sits on a shelf; each `(← …)` is a small body with weight, sitting in its place in the line.
- On "Lean lifts it out", the first `(← f x)` pops up out of the line, springs to the shelf above, and settles there as `let hd ← f x`, leaving the name `hd` where it was; the second follows and settles under it as `let tl ← mapM f xs`. They land in the order they appeared, left one first.
- End state: the line, now `pure (hd :: tl)`, with its two hoisted lines above it: the long version, rebuilt. The physics is for looks; the order is the rule's.

**S2.4: The shortest numbering**
- Nested actions shorten the tree numbering too. Increment gets the counter, sets it one higher, and returns the old value. Then the helper is a single expression: pure of a branch, whose left side is the left subtree numbered, whose value is increment paired with x, and whose right side is the right subtree numbered. The nested actions are lifted out left to right, so the left side is numbered first, and the result is the same.
- *On screen:* the code; the same numbering as in S2.2.
  ```lean
  def increment : State Nat Nat := do
    let n ← get
    set (n + 1)
    pure n

  def number (t : BinTree α) : BinTree (Nat × α) :=
    let rec helper : BinTree α → State Nat (BinTree (Nat × α))
      | BinTree.leaf => pure BinTree.leaf
      | BinTree.branch left x right => do
        pure
          (BinTree.branch
            (← helper left)
            ((← increment), x)
            (← helper right))
    (helper t 0).snd
  ```

*Animation, slide S2-4*
- The branch expression, with its three `(← …)` lit in lilac. On "lifted out left to right", three small numbers `1`, `2`, `3` set above the three nested actions, in the order they will run.
- On "the left side is numbered first", the tree from S2-2 (callback) is shown with its left subtree outlined under `1`, the node's own badge under `2`, and the right subtree under `3`.
- End state: the code, the numbered tree.

**S2.5: Counting from seven** *(pause beat)*
- Use the short map-M with a function that ignores its argument and just calls increment. Map it over three strings, a, b and c, starting the counter at seven. What pair comes back?
- 4 s.
- Ten, paired with seven, eight and nine. Each string gets the counter's old value, and the counter goes up by one each time, so it ends at ten.
- *On screen:* `#eval (mapM' (fun (_ : String) => increment) ["a", "b", "c"]) 7` (*for example*; `mapM'` is the short version); then `(10, [7, 8, 9])`.

*Animation, slide S2-5*
- The line of code; under it the three strings as chips, and the counter dial from S1-5 (callback) showing `7`. Stillness; the question and the ring.
- On "Each string gets the counter's old value", each chip in turn reads the dial and takes its number, `7`, `8`, `9`, and the dial clicks on after each.
- On "it ends at ten", the dial shows `10` and the pair prints. End state: three numbered chips, the dial, the reply.

## S3. The I-O monad (~3.9 min) *[§4.5]*

**S3.1: Two ways to look at I-O**
- I-O is a monad, and there are two ways to see what that means. From outside, as the operating system sees it, an I-O action is an instruction to the run-time system: read a line, say, and then call the pure Lean code again with that line. Pure requests nothing. Bind tells it to carry out one step, then call the rest of the program with the result. From inside, as Lean represents it, an I-O action is a pure function. It takes the whole world as an argument, and returns a changed world. The world is a token, and the monad makes sure each token is used exactly once.
- *On screen:* two panels: *from outside*: "an instruction: do this, then call the rest"; *from inside*: "a function: world in, new world out".

*Animation, slide S3-1*
- The outside view first: a box labelled *pure Lean code* with a slot in its wall; a slate card, `read a line`, passes out through the slot to a grey box labelled *run-time system*, and a gold string comes back in through it.
- On "From inside", `invert` (its only use) turns the whole picture inside out: light becomes dark and the two boxes swap which one encloses the other. Now the Lean box is the whole frame, and what passed through the slot is drawn as a small token going in and a new token coming out of one function.
- On "used exactly once", the old token, once it has gone in, is struck through in grey. End state: the two panels, one above the other.

**S3.2: Hash-print**
- To see how that's built, peel back one definition at a time. The hash-print command shows how something is defined. For Nat, it lists two constructors, zero and successor. For String-dot-to-Lower, it shows the function's body. Sometimes it shows things you can ignore for now. List-dot-head-question-mark has a dot and a u after its name, and Type u instead of Type. That's about universes, and it doesn't matter here.
- *On screen:* the three replies, as Lean prints them.
  ```text
  inductive Nat : Type
  number of parameters: 0
  constructors:
  Nat.zero : Nat
  Nat.succ : Nat → Nat
  ```
  ```text
  def String.toLower : String → String :=
  fun s => String.map Char.toLower s
  ```
  ```text
  def List.head?.{u} : {α : Type u} → List α → Option α :=
  fun {α} x =>
    match x with
    | [] => none
    | a :: tail => some a
  ```

*Animation, slide S3-2*
- The code card with `#print Nat`; the reply opens in the infoview. On "String-dot-to-Lower", the next command and reply set below it.
- On "a dot and a u", `.{u}` and `Type u` in the third reply are circled in grey and then dim to the ground colour, set aside.
- End state: three commands, three replies, the universe parts dimmed.

**S3.3: I-O is E-I-O**
- Hash-print I-O, and it says: I-O is E-I-O of I-O-dot-Error. I-O-dot-Error is a type with one constructor for each kind of thing that can go wrong: already exists, resource busy, no such file or directory, permission denied, and so on, nineteen in all, ending with user error, for a message of your own. E-I-O of epsilon and alpha is an action that ends in an error of type epsilon or a value of type alpha. So, like Except, I-O can throw and handle errors.
- *On screen:* the `#print IO` reply, `@[reducible] def IO : Type → Type :=` / `EIO IO.Error`; then the nineteen constructors of `IO.Error`, as printed (`check/expected/io_print.txt`).

*Animation, slide S3-3*
- The `#print IO` reply sets. On "one constructor for each kind of thing", the `IO.Error` reply opens as nineteen lines behind a blind: `venetianBlinds` (its only use) opens the slats one by one from the top, each slat showing one constructor, so that the list is read the way the narration reads it, and then all at once.
- On "user error", the last slat, `IO.Error.userError : String → IO.Error`, lights gold.
- On "like Except", a small `Except` tag sets beside `EIO`. End state: the two replies.

**S3.4: Down another layer**
- Peel again. E-I-O of epsilon and alpha is E-S-T of epsilon, I-O-dot-Real-World, and alpha. And E-S-T is the monad with both errors and state, like Except and State together. A program of type E-S-T is a function that takes a starting state and returns an E-S-T-dot-Out. Here, the state is the world.
- *On screen:* the two replies.
  ```text
  def EIO : Type → Type → Type :=
  fun ε α => EST ε IO.RealWorld α
  ```
  ```text
  def EST : Type → Type → Type → Type :=
  fun ε σ α => Void σ → EST.Out ε σ α
  ```

*Animation, slide S3-4*
- The `IO` reply from S3-3 sits small at the top. On "Peel again", `zoomBlur` (its only use) rushes the view into its `EIO`, the edges streaking, and the `EIO` reply opens where it was.
- On "both errors and state", a second, shorter rush into `EST`, and its reply opens; its `σ` is labelled *state* and its `ε` *errors*.
- On "the state is the world", the `IO.RealWorld` in the `EIO` reply and the `σ` in `EST` are joined by a thin teal line. End state: the three layers, stacked as a trail: `IO`, `EIO`, `EST`.

**S3.5: Ok or error, with the world**
- The state is wrapped in Void, a primitive that erases a value from compiled code: Void of sigma is represented just like unit. And E-S-T-dot-Out is very like Except, with an ok holding a result and an error holding an exception. The difference is that both also hold the final state.
- *On screen:* the reply.
  ```text
  inductive EST.Out : Type → Type → Type → Type
  number of parameters: 3
  constructors:
  EST.Out.ok : {ε σ α : Type} → α → Void σ → EST.Out ε σ α
  EST.Out.error : {ε σ α : Type} → ε → Void σ → EST.Out ε σ α
  ```

*Animation, slide S3-5*
- `Void σ` is drawn as a small teal block on its own. On "erases a value from compiled code", `pixelDissolve` (its only use) dissolves the block pixel by pixel into nothing, leaving only a faint `()` outline where it stood: in the compiled program, the world takes no room.
- On "very like Except", the two constructors set in as two lilac frames, `ok` with a gold slot and `error` with a rose slot, like the Except frames; on "both also hold the final state", each frame grows a second, faint slot marked `Void σ`.
- End state: the reply, two frames each with two slots.

**S3.6: Pure and bind for I-O**
- E-S-T's pure takes the starting state and returns it unchanged, as State's did, inside ok, as Except's did. Its bind passes the starting state to the first action, then checks the result. An error is passed on, with its state, and the second action is never used. Ok, with a value and a new state, goes to the second action. Protected means you have to write the full name, even with the namespace open.
- *On screen:* the replies.
  ```text
  protected def EST.pure : {α ε σ : Type} → α → EST ε σ α :=
  fun {α ε σ} a s => EST.Out.ok a s
  ```
  ```text
  protected def EST.bind : {ε σ α β : Type} → EST ε σ α → (α → EST ε σ β) → EST ε σ β :=
  fun {ε σ α β} x f s =>
    match x s with
    | EST.Out.ok a s => f a s
    | EST.Out.error e s => EST.Out.error e s
  ```

*Animation, slide S3-6*
- Rapier **token hand-off** (*untried*; its only use). Three action blocks stand in a row in a shallow 3D view. A small teal token, the world, rolls into the first; the block swallows it, and a new token of a slightly different shade rolls out of its far side with a gold value beside it. The first token is never seen again.
- On "goes to the second action", the new token and its value roll into the second block, which swallows them and emits a third token. On "An error is passed on", in a second run the second block emits a rose error instead of a value, and the third block is bypassed: the error and its token roll round it.
- End state: the `EST.bind` reply, the row of blocks, the last token. Which blocks are entered follows `EST.bind`'s two arms; the physics is for looks.

**S3.7: The world, as a token**
- Put together, I-O is a monad that tracks state and errors at once. The errors are I-O-dot-Error, the many things that can go wrong. The state is I-O-dot-Real-World. Each basic action takes the world and returns another one, with either an error or a result. Pure hands the world back unchanged, and bind passes the changed world into the next action. Of course, the whole universe doesn't fit in a computer's memory. The world being passed around is only a stand-in, and as long as no world token is ever used twice, that stand-in is safe.
- *On screen:* "`IO` = errors (`IO.Error`) + state (`IO.RealWorld`)"; then "no world token is used twice".

*Animation, slide S3-7*
- The airfield and hills from the title (world, callback to S0-2) seen through the clubhouse window, *illustration*. On "the whole universe doesn't fit", `snowFall` (its only use) begins over the airfield outside: weather, the real world going on in all its detail.
- Inside, on the sill, only the small teal token from S3-6 (callback). On "only a stand-in", the token is picked out by a thin outline, small against the snowing airfield.
- On "never used twice", the token is swapped for a new one, and the old one fades. End state: the window, the snow, one token, the two lines.

## S4. More conveniences (~2.0 min) *[§4.6]*

**S4.1: Arguments of the same type**
- A few small conveniences to finish. When a function takes several arguments of the same type, they can share one colon: x y colon alpha, instead of x colon alpha and y colon alpha. That's worth having when a signature gets long.
- *On screen:* the two versions; *for example*, `equal? 3 3` ⇒ `some 3`, `equal? "spruce" "pine"` ⇒ `none`.
  ```lean
  def equal? [BEq α] (x y : α) : Option α :=
    if x == y then
      some x
    else
      none
  ```

*Animation, slide S4-1*
- `(x : α) (y : α)` sits in the signature. On "share one colon", the two `: α` slide towards each other and become one, the two names closing up inside a single pair of brackets: `(x y : α)`.
- On "worth having", the two replies print. End state: the short signature, both replies.

**S4.2: A leading dot**
- A type's constructors live in its namespace, so you often write Bin-Tree-dot-leaf and Bin-Tree-dot-branch. Where Lean already knows which type is expected, you can leave the namespace out and start the name with a dot. Mirror gets much shorter, though harder to read in a tool that doesn't run Lean, like a code review page. It works for other names in the namespace too, not just constructors.
- *On screen:* the two versions of `mirror`; then `#check (.empty : BinTree Nat)` ⇒ `BinTree.empty : BinTree Nat`.
  ```lean
  def BinTree.mirror : BinTree α → BinTree α
    | .leaf => .leaf
    | .branch l x r => .branch (mirror r) x (mirror l)

  def BinTree.empty : BinTree α := .leaf
  ```

*Animation, slide S4-2*
- The long `mirror`, its six `BinTree.` prefixes in teal. On "leave the namespace out", the six prefixes lift off together and gather into a single `BinTree` tag pinned to the signature's expected type; in each place, a dot is left behind.
- On "harder to read in a tool that doesn't run Lean", the code card is set inside a grey browser frame labelled *code review*, and the dots no longer point anywhere: the tag is out of sight.
- On "other names", `.empty` is resolved by the expected type `BinTree Nat`, and the `#check` reply prints. End state: the short version, the reply.

**S4.3: Or-patterns**
- In a match, several patterns can share one result. Is-Weekend checks for Saturday and for Sunday, with the same result, true. With a bar between them, the two arms become one: dot saturday, bar, dot sunday, arrow, true. And with the argument left unnamed, the whole function is three lines.
- *On screen:* `Weekday`; the four steps of `isWeekend`, ending:
  ```lean
  def Weekday.isWeekend : Weekday → Bool
    | .saturday | .sunday => true
    | _ => false
  ```
  replies `true` for `saturday`, `false` for `friday` (*for example*).

*Animation, slide S4-3*
- The first version, with `Weekday.saturday` and `Weekday.sunday` on two arms, both `=> true`. On "With a bar between them", the second arm slides up beside the first, the two `=> true` fuse into one, and a `|` is drawn between the patterns.
- On "the argument left unnamed", `(day : Weekday)` and `match day with` fold away into `: Weekday → Bool`.
- End state: the three-line version, the replies.

**S4.4: Names in or-patterns**
- Behind the scenes, the shared result is copied into each pattern. So the patterns can bind variables: condense takes a value from either side of a sum. The variables can even have different types, if the result works for both. But the result can only use names bound in every pattern. In get-The-Alpha, x is bound only on the left, so the right-hand copy fails: unknown identifier x.
- *On screen:* `condense`, `stringy`; then `getTheAlpha` and its message.
  ```lean
  def condense : α ⊕ α → α
    | .inl x | .inr x => x

  def stringy : Nat ⊕ Weekday → String
    | .inl x | .inr x => s!"It is {repr x}"

  def getTheAlpha : (Nat × α) ⊕ (Nat × α) → α
    | .inl (n, x) | .inr (n, y) => x
  ```
  ```text
  error(lean.unknownIdentifier): Unknown identifier `x`
  ```

*Animation, slide S4-4*
- Matter.js **twin drop** (*untried*; its only use). The result expression is a small body above two pattern trays, `.inl …` and `.inr …`. On "copied into each pattern", it splits into two identical copies, and each falls into one tray.
- On "different types", in `stringy` each copy lands beside a differently coloured `x`, a gold `Nat` and a lilac `Weekday`, and both fit.
- On "only on the left", in `getTheAlpha` the copy `x` that lands in the `.inr` tray finds only `n` and `y` there; it turns rose, and the message sets under the tray. End state: two trays, one rose copy, the message. The physics is for looks; which copy fails is the compiler's.

**S4.5: Some string** *(pause beat)*
- That copying can surprise you. There's a global definition, str, the words some string. Get-The-String binds str only on the left. On the right, the copy refers to the global one. So what does get-The-String give, called with the right-hand case, twenty and the word twenty?
- 4 s.
- Some string. On the left, str is bound by the pattern, and the left-hand case would give twenty. On the right, there's no str in the pattern, so the copied result means the global str. Or-patterns are clearest when every pattern binds the same names, of the same types.
- *On screen:* the code; `#eval getTheString (.inr (20, "twenty"))`; then `"Some string"`; then the left-hand call ⇒ `"twenty"`.
  ```lean
  def str := "Some string"

  def getTheString : (Nat × String) ⊕ (Nat × β) → String
    | .inl (n, str) | .inr (n, y) => str
  ```

*Animation, slide S4-5*
- The code and the call. Stillness; the question and the ring.
- On "the copied result means the global str", the twin drop's two trays from S4-4 (callback): the left copy of `str` lands beside the pattern's own `str`, and a short line joins them; the right copy finds none, and a long line runs up out of the tray to `def str` at the top of the card.
- On "every pattern binds the same names", both replies stand beside their trays. End state: the code, two lines, two replies.

## S5. Close (~0.7 min) *[§4.7]*

**S5.1: Effects, honestly**
- Lean is pure, so it has no built-in mutable variables, logging or exceptions. But almost any effect can be encoded with functions and data, and then it shows in the type. Functional programming doesn't mean you can't have effects. It means you have to be honest about which ones you use. The Monad class captures the two things that matter: pure, a program with no effects, and bind, which says in what order effects happen. Do lets you write that order as statements, in any monad. And I-O is one monad among many, with the world as its state.
- *On screen:* four lines: "effects are encoded, and shown in the type" · "`pure` and `bind`: no effect, and order" · "`do` works in every monad" · "`IO` = state + errors".

*Animation, slide S5-1*
- The four lines set in one by one. On "in what order effects happen", the coupling (recurring) sets beside the second line, its junction pulsing once.
- On "write that order as statements", a three-line `do` block sets beside the third line, and its translation shows faintly through it, as in S1-2 (callback, without the effect).
- On "the world as its state", the token from S3-6 (callback) sets beside the fourth. End state: the four lines and their small pictures.

**S5.2: Behind the do**
- So the next time you write a do block, you'll know what's behind it: a bind for every arrow, a function for every name, and a monad deciding what happens between the steps.
- *On screen:* a three-line `do` block; then "Behind the do: bind."

*Animation, slide S5-2*
- The chart over the hills from S0-2 (callback): this time the chart is turned until its printed ridges sit exactly on the real ones.
- On "a bind for every arrow", the three-line `do` block sets over the chart, and each of its `←` lights blue in turn; on "a function for every name", each name after a `let` lights lilac. The closing line *Behind the do: bind.* sets under it. End state: the aligned chart, the block, the line.

---

## Appendix A: Corrections and checks (Lean v4.36.0-rc2; v4.33.0 compared)
1. **Both versions agree.** All 36 Lean cases were run with v4.36.0-rc2 and with v4.33.0 (the version the source was built with), and the outputs are byte for byte the same. Everything on screen is v4.36.0-rc2's.
2. **The `Monad` class is simplified.** The source shows a class with only `pure` and `bind`, and says the real one "will be presented later". `#print Monad` shows `class Monad.{u, v} (m : Type u → Type v)` with parents `Monad.toApplicative : Applicative m` and `Monad.toBind : Bind m`, and default fields such as `Functor.map` defined from `>>=` and `pure` (`monad_simple`). 2·S1.2 tags the class *simplified* and says in one sentence that the real class is built from smaller ones; the forward reference is dropped.
3. **`Id` is simplified too.** The source's `def Id (t : Type) : Type := t` stands for the library's `@[implicit_reducible] def Id.{u} : Type u → Type u := fun type => type` (`id_ok`). 2·S4.1 tags it *simplified*; the case uses the library's `Id`, and `mapM (m := Id)` gives `[2, 3, 4, 5, 6]`.
4. **A warning the source leaves out.** The generic `firstThirdFifthSeventh [Monad m] (lookup : …)` compiles with a linter warning in both versions: universes `` `u_2`, `u_1`, `u_3`, `u_4` `` "only occur together" (`monad_ftfs`). It doesn't affect the results, which match the print; the warning is trimmed from 2·S2.1 and 4·S2.1.
5. **Placeholder messages.** The extracted text runs each `don't know how to synthesize placeholder` context onto one line. Lean prints it over several lines, one hypothesis per line (`ρ α β : Type`, `result : ρ → α`, `next : α → ρ → β`, `env : ρ`, then `⊢ …`; `reader_hole1`–`reader_hole4`), and 3·S4.3 shows it that way. With two holes on one line, Lean reports the second hole (by column) before the first; 3·S4.4 crops both messages to their goal lines, labelled *output trimmed*, and hangs each under its own hole.
6. **An error tag the print lacks.** `getTheAlpha` gives ``error(lean.unknownIdentifier): Unknown identifier `x` `` in both versions; the print shows ``Unknown identifier `x` `` without the tag (`conv_or_error`). 4·S4.4 shows the tag.
7. **`String.trim` is gone.** Not in the Monads text, but in the recap program written for 4·S1.1: in v4.33.0 `String.trim` is deprecated ("Use `String.trimAscii` instead", returning a `String.Slice`); in v4.36.0-rc2 it no longer exists (``Invalid field `trim` ``). The recap uses `line.trimAscii.copy` (`recap_io`, run with stdin `Ada`). Worth knowing for any outline that shows the source's `.trim`.
8. **`IO.RealWorld` is a definition, not a bare primitive.** The source calls it "a trivial primitive type"; `#print IO.RealWorld` gives `def IO.RealWorld : Type := IO.RealWorld.nonemptyType.type` (`io_print`). Not shown on screen; 4·S3.7 says only that the world is a stand-in.
9. **"A running sum."** The source says `mapM increment` yields "a running sum". Precisely, each entry is the sum *before* that element is added (`[0, 1, 3, 6, 10]` for `[1, 2, 3, 4, 5]`), and 2·S3.3 says "the running sum, one step behind".
10. **`do` before it's explained.** The `Id` example in the source, `mapM (m := Id) (do return · + 1) [1, 2, 3, 4, 5]`, uses `do` and `return` before `do` is introduced. 2·S4.2 shows the line as printed and calls it only "the function adds one".
11. **Source slips, not voiced:** "a a constant function" (§4.3.3.3); "a bit tricker"; "The environments needs to be passed"; "As described in this chapter's introduction" for `State`, which was introduced in the tree-numbering example, not the introduction; the missing full stop after "equivalent to `map`" (§4.2.2).
12. **Messages that match the print exactly:** the stuck instance problem (`Pure ?m.6`, its Note and Hint; `id_stuck`), cropped to the first two paragraphs in 2·S4.2; ``unexpected token '<'; expected command`` (`infix_noassoc`); the `do` type mismatch (`do_unit_error`); every `#print` reply in 4·S3 (`io_print`), including the nineteen `IO.Error` constructors; the twenty `addsTo 15` answers and their order (`many`); all program outputs, including the numbering of `aTree` (`state_plain`, `state_andthen`, `do_monads`) and the Python version's (`number_py`).
13. **Warnings the source doesn't show, trimmed:** unused-variable warnings for `next` in the bad `Option` instance (`contract_bad`) and for `n` in `getTheString` and `getTheAlpha` (`conv_or`, `conv_or_error`).
14. **Claims checked rather than taken on trust:** the `Except` in Lean's prelude has the same two constructors as the source's (`except_get`); `>>=` is declared `infixl:55` in the library (`Init/Notation.lean`), `+` is 65, `*` is 70, and `^` is `infixr:80` (1·S2.6 voices only the first three numbers); `2 ^ 3 ^ 2` is `512` (`infix_assoc`); the four `Many` helpers keep answers in left-to-right order (`many`); `evaluateM` with `applyEmpty` in `Id` gives `-9` (`eval_prim`); `Reader` with `exampleEnv` gives `9`, and an unknown name gives `0` (`reader`); the do and bind versions of `increment` agree (`do_translate`).
15. **Added and run for the videos** (*for example*): the `Option` recap (`recap_option`), `Plural` and `twice` (`recap_class`), the `IO` recap program (`recap_io`); `firstThird` replies; `andThen` on `none` and `some 4`; `x < y < z`; the five- and seven-number lists; `inorderSum` on a three-node tree; `save 7`/`save 8`; the `mapM` on `[1, 2, 5]` and `[1, 0, 5]`; `increment 5 10`; the bad instance's two comparisons; `1 + 2 / 0` and `1 + 8 / 2`; `fromList [1, 2, 3] >>= …`; `take 3`; `min` and `mod`; `oops`; `incrementBinds`; `mapM'` from 7; `equal?` on numbers and strings; `isWeekend` on `saturday` and `friday`; the `do` versions' replies in 4·S2.1 and 4·S2.2 (four birds; the numbering).
    - Not run, tagged *illustration* or *by hand*: the `Many` law steps of 3·S3.5 and the `Reader` law steps of 3·S4.5 (equational, written by hand); the dials, the logger, the strip, the legend, the charts, blocks, walkers and the window.
16. **Exercises.** Left out, except one: the bad `Option` instance (§4.2.4.2) is 2·S5.3's pause beat. `BinTree.mapM`, the contract checks for `State` and `Except`, readers with failure, the tracing evaluator and the `do` rewrites are not in the videos.
17. **`check/check.py`:** 37 cases (36 Lean files, one Python), each copied to `$TMPDIR/say-it-once-check/` and run there with `~/.elan/toolchains/leanprover--lean4---v4.36.0-rc2/bin/lean` (or `lean --run` when the file's first line is `-- run`, with `<name>.stdin` fed in; `python3 -I` for `.py`). 37/37 match. `python3 check/check.py`, or `--update` to re-record. No `.lake/` is created. Line numbers on screen are those of the cases.

## Appendix B: Pronunciation (ElevenLabs)
- `andThen` "and-Then"; `firstThird` "first-Third"; `firstThirdFifthSeventh` is never read (narration says "the four-lookup function"); `sumAndFindEvens` "sum-and-Find-Evens"; `inorderSum` "in-order-Sum"; `WithLog` "With-Log"; `mapM` "map-M"; `saveIfEven` "save-if-Even"; `applyPrim` "apply-Prim"; `applyPrimReader` "apply-Prim-Reader"; `evaluateM` "evaluate-M"; `CanFail` "Can-Fail"; `fromList` "from-List"; `takeAll` "take-All"; `addsTo` "adds-to"; `isWeekend` "is-Weekend"; `getTheAlpha` "get-The-Alpha"; `getTheString` "get-The-String".
- `~~>` "wavy arrow"; `>>=` "bind", spelled once as "greater-than, greater-than, equals"; `←` "left arrow"; `(← …)` "a left arrow and an action in brackets"; `:=` "colon-equals"; `=>` "double arrow" / "arrow"; `|` "bar"; `⊢` "turnstile"; `×` "times sign"; `?.` "question-mark-dot"; `xs[i]?` "the entry at index i, with the question mark"; `()` "unit" or "the empty brackets".
- `infixl` "infix-l"; `infixr` "infix-r"; `#print` "hash-print"; `#eval` "hash-eval" (not voiced here).
- `IO` "I-O"; `EIO` "E-I-O"; `EST` "E-S-T"; `EST.Out` "E-S-T-dot-Out"; `IO.Error` "I-O-dot-Error"; `IO.RealWorld` "I-O-dot-Real-World"; `String.toLower` "String-dot-to-Lower"; `List.head?` "List-dot-head-question-mark"; `BinTree.leaf` "Bin-Tree-dot-leaf".
- Greek letters: `ε` "epsilon"; `σ` "sigma"; `ρ` "rho"; `α` "alpha"; `β` "beta". `nomatch` "no-match".
- `Id` "I-D"? Write it "Id" and listen: it must be "id" as in "identity" ("the identity monad, Id"). If the voice says "I-D" or "eyed", write "the identity monad" instead and drop the name.
- Lone letters are avoided where a word does: `x` "ex" where unavoidable ("some of x", "fun x"); `n` "en"; `v`, `f`, `g` in the laws "vee", "eff", "gee": listen to "bind v pure".
- Avoid the word *parse* (heard as "pass"); none in the script.
- Plant names: "ramsons" (RAM-sons), "sea buckthorn", "nasturtium" (nuh-STUR-shum). Birds: "Anna's hummingbird".
- Answers never open with a bare "No." (the voice has read it as "Number").

## Appendix C: Build plan
- **Projects:** four Remotion projects, `part1/video` to `part4/video`, from the Lean series kit: copy `products/everything-evaluates/part4/video` (its `lean.tsx` has `LeanCard`, `Info` and `Nope`, `kit.tsx` the palette, `fx.tsx` the `Fx` wrapper for heavy effects).
- **New components:**
  - All parts: **the coupling** (two step cards, a junction with a label and a teal tag, and a slot for the junction's own small animation: drop-out, strip join, dial pass, plain join). Build it once and copy it byte for byte into each project. The constructor frames (`some`/`none`/`ok`/`error`, gold or rose slot).
  - Parts 2 and 3: **the plug socket** (dashed socket, plugs with teal tags; push in, pull out, swap), byte for byte the same in both.
  - Part 1: the probe under a row of value chips; the printer strip; the counter dial; the bracket drops for associativity; the precedence scale; the four-row table.
  - Part 2: the three-step instance builder (helper body lifting into `bind`); the expression trees; the law lines.
  - Part 3: the `Many` cell row; the choice field of 1,024 cells; the expression trees with chips at nodes; the briefing chart; the goal tags under holes.
  - Part 4: the rule cards; the two-panel outside/inside picture; the three `#print` layers; the clubhouse window; the or-pattern trays.
- **JS devices.** Install per the capabilities doc into each part's own `node_modules` (don't add to the shared link). Part 1 needs matter-js, `@dimforge/rapier3d-compat`, three and `@remotion/three` (Line2 is in `three/examples/jsm/lines`); Part 2 needs d3, `@dimforge/rapier3d-compat` with three, matter-js; Part 3 needs three (with `MarchingCubes` from `three/examples/jsm/objects`), `@dimforge/rapier3d-compat`; Part 4 needs matter-js, `@dimforge/rapier3d-compat` with three. Render with `--gl=angle`; bake all physics and read it by frame; freeze every scene before its countdown.
  - **Composite stack (1·S2-2):** `Composites.stack` is the wrong shape; build four rectangles by hand, each offset right by one indent, stacked with `Composite.add`; a small `angularVelocity` on the top two for the lean, then a static support so it stops leaning before the next cue.
  - **Ray cast (1·S2-8):** four colliders, each either a thin frame (two posts and a lintel, with a gap) or a solid cuboid, chosen from the list's length; `world.castRay` from the left; the hit point ends the drawn ray. Recompute for the seven-number list.
  - **`Line2` (1·S5-4):** the walk's path computed from the tree's layout (down the left of each branch, under it, up the right); `LineMaterial` with `linewidth` in pixels so it stays the same width on screen; draw it on by `instanceCount`, and stamp each badge from `check/expected/state_andthen.txt` order.
  - **Arc ring (2·S3-3):** `d3.arc` with `innerRadius`/`outerRadius` fixed; the five arcs' start and end angles from cumulative sums over 15, computed from `[1, 2, 3, 4, 5]`; labels at start angles must match `[0, 1, 3, 6, 10]` from `monad_mapm`.
  - **Glued in either order (2·S5-2):** two lanes of three cuboids; `FixedImpulseJoint` created at the cue times in the two orders; tip both onto a sloped static rail; bake about 2 s. The weld flash is a 6-frame blue glow drawn in 2D over the joint, not the `glow` effect.
  - **Mobile (2·S6-2):** Matter.js bodies hung by `Constraint`s from a static point; snapping a thread = removing its constraint at the cue; the top hook's constraint is removed 0.5 s later so the whole mobile falls. Which threads go is read from the evaluation (`eval_option`), never from the simulation.
  - **Marching-cubes blobs (3·S3-4):** `MarchingCubes` with `resolution` about 48; balls added with `addBall` at positions animated by formula (no physics): one cluster, three clusters, one again. Points drawn as small spheres on top; the six values from `many`.
  - **Character controller (3·S3-10):** `world.createCharacterController`, `setMaxSlopeClimbAngle` and an autostep height lower than the summit step on the `0` path; walk each character along its path with `computeColliderMovement`. The step that stops the first walker is placed because its path's sum is `0`, read from the evaluation.
  - **Shared light (3·S4-6):** one `SpotLight` above the tree with a wide angle and soft penumbra, intensity animated from 0; tiles are `MeshStandardMaterial`; no other light except a faint ambient so the unlit state still reads at 1080p. Node values from `reader`.
  - **Lift-out (4·S2-3):** two small Matter.js bodies, each given an upward impulse at its cue and caught by a static shelf above; their final positions snap to the two `let` lines' layout over the last 8 frames.
  - **Token hand-off (4·S3-6):** Rapier spheres rolled by impulse into three kinematic "block" sensors; on entry, the token is removed and a new one spawned at the far side (by script, not physics). The error run sends the token round the third block on a curved static guide.
  - **Twin drop (4·S4-4):** one Matter.js body that is replaced at the cue by two identical bodies falling into two static trays; which copy turns rose comes from `conv_or_error`.
- **Effect notes** (read REMOTION_GUIDE.md §8 "Effects that don't do what their names suggest" first; test each on a full-size still):
  - `chromaticAberration` needs a dark backing behind the card; render the gold and blue layers separately as well, so the split can finish as two clean layers.
  - `linearGradient` replaces colour; mask it to the stepped code lines and animate its stop positions from top to bottom.
  - `speckle` light, over the flat stack outline only.
  - `tear` along a straight line between the second and third card; animate the lower part away by translation after the tear completes.
  - `turbulentDisplace` masked to the area outside the frame; the frame and its contents stay on a separate, unaffected layer.
  - `radialWipe` centred on the dial's face only, between two renders of the face (`5` and `6`).
  - `glow` on `>>=` alone; keep its radius small so neighbouring code stays readable.
  - `pixelate` on the frame layer only; the `5` stays on its own layer above.
  - `radialProgressiveBlur` centred on the `?m.6` chip; the message card is rendered above the effect, sharp.
  - `wave`: one ripple travelling once; amplitude small enough that the code stays readable at every frame.
  - `filmBurn` centred on the `bind` line; ends with the card mostly gone and the two rose results on a separate layer above.
  - `lightning` one strike, under 0.5 s; its endpoint on the `div` node.
  - `brightness` animated per signature, from 0.35 to 1.
  - `noise` masked to the socket's mouth; low contrast, grey.
  - `linearProgressivePixelate` direction left to right, starting after the first cell; the `List` row above on its own layer.
  - `shine` once along the `=`, under 1 s; washes white above about 0.6, so keep it lower.
  - `barrelDistortion` on the cell field only, eased in and out.
  - `contourLines` draws its own random terrain (REMOTION_GUIDE §8), which is what's wanted: a chart's contours. Fix its seed; print the turnpoints over it on a separate layer.
  - `shadowsHighlights`: start with the translation drawn in very dark text under the block, then lift the shadows so it emerges.
  - `invert` across the whole picture, then the boxes' layout is swapped under it; invert back at the end so the palette is the series' again.
  - `venetianBlinds` horizontal, nineteen slats aligned to the nineteen text lines.
  - `zoomBlur` twice, each under 0.6 s, centred on the target word.
  - `pixelDissolve` on the `Void σ` block only; the `()` outline is a separate layer.
  - `snowFall` masked to the window pane.
- **Values:** all outputs come from `check/expected/*.txt`; nothing in an infoview or message card is typed by hand.
- **JS device ledger rows,** ready to paste into `JS_ANIMATION_CAPABILITIES.md` §11:

| Video | Devices | What they stood for |
|---|---|---|
| Say It Once (FP in Lean, Monads part 1: gliding club), outline 2026-12-19 | Matter.js composite stack (untried); Rapier ray cast (untried); three.js `Line2` fat line (untried) | composite stack: nested `match` blocks as slabs, each lookup adding one further right until the stack leans; ray cast: a chain of `Option` lookups as gates, the ray stopping at the first missing index (short-circuiting), then running through when the list is long enough; `Line2`: the in-order walk that numbers a tree, a counter dial riding the line's tip |
| Pure and Bind (FP in Lean, Monads part 2: gliding club), outline 2026-12-19 | D3 arc ring (untried); Rapier glued in either order (untried); Matter.js mobile (untried) | arc ring: `mapM increment`'s state as arcs round a ring of 15, the returned list read off the arcs' start angles; glued in either order: the associativity law, two assemblies of `v`, `f`, `g` joined in different orders that come out identical; mobile: an arithmetic expression hanging as a mobile whose threads snap and drop everything when a division by zero fails |
| Bring Your Own Effects (FP in Lean, Monads part 3: gliding club), outline 2026-12-19 | three.js marching-cubes blobs (untried); Rapier character controller (untried); three.js shared light (untried) | marching cubes: `Many`'s bind, one blob of answers pinching into one per answer, each run through the function, then merging in order; character controller: two choices of `choose` walking up an expression, the one that divides by zero stopped below the summit; shared light: the reader monad's environment as one lamp lighting every node of the tree at once, nothing passed node to node |
| Behind the Do (FP in Lean, Monads part 4: gliding club), outline 2026-12-19 | Matter.js lift-out (untried); Rapier token hand-off (untried); Matter.js twin drop (untried) | lift-out: nested actions `(← …)` popping out of a line and settling as `let` lines above it, in order; token hand-off: `IO`'s world token swallowed by each action and a new one emitted, an error bypassing the rest; twin drop: an or-pattern's result copied into each pattern, the copy whose pattern lacks the name turning rose |

- **REMOTION_GUIDE heavy-effect ledger rows,** ready to paste:

| Video | Heavy effects used |
|---|---|
| Say It Once (FP in Lean, Monads part 1) *(planned)* | `chromaticAberration`, `linearGradient`, `speckle`, `tear`, `turbulentDisplace`, `radialWipe` |
| Pure and Bind (FP in Lean, Monads part 2) *(planned)* | `glow`, `pixelate`, `radialProgressiveBlur`, `wave`, `filmBurn`, `lightning` |
| Bring Your Own Effects (FP in Lean, Monads part 3) *(planned)* | `brightness`, `noise`, `linearProgressivePixelate`, `shine`, `barrelDistortion`, `contourLines` |
| Behind the Do (FP in Lean, Monads part 4) *(planned)* | `shadowsHighlights`, `invert`, `venetianBlinds`, `zoomBlur`, `pixelDissolve`, `snowFall` |

## Appendix D: Decisions and cuts
1. **Four parts, not three.** The proposal put the `Monad` class, its laws and the whole arithmetic evaluator in one part. Drafted that way it ran to about 25 minutes: the evaluator section alone (special operators, `Empty`, `Many` with its helpers, laws and `addsTo`, and the reader monad derived through four holes) is longer than the class and laws together. So Part 2 is the class, `mapM`, `Id`, the laws and the evaluator in `Option` and `Except` (where it shows "one function, any monad" best); Part 3 is the further effects; Part 4 is `do`, `IO` and the conveniences, as proposed. Part 1 is as proposed.
2. **Part 2 is the shortest (~10 min).** It has nothing that could move into it without breaking Part 3's arc; within the 9–14 minute range.
3. **Recaps.** Each part opens with a recap beat: Part 1 recaps `Option`, `?`-lookup, `match`, pairs and `fun` (the first chapter's material); Part 2 recaps the four monads and adds a two-sentence type-class recap (`Plural`, *for example*), since a viewer may not have seen type classes; Part 3 recaps `pure`, `bind` and `evaluateM`; Part 4 recaps `pure`/`bind` and `do` in `IO`, with a small program written for it.
4. **`Option`'s `?.` comparison is kept** (S0.1 and S2.4 of Part 1): it's the source's motivating example. Java's checked exceptions, Python, Kotlin, Scala, Icon, Scheme, Ruby, Common Lisp, Clojure, Emacs Lisp and Racket are named only where the source names them, in grey.
5. **Infix operators** get two beats and a pause in Part 1 because the source spends a subsection on associativity and precedence; `x < y < z` and its error are shown because the source says "an error" without printing it.
6. **The pause beats** are questions with a single computed answer. The bad `Option` instance (an exercise in the source) is the only exercise used.
7. **Small asides, kept short or cut:** kept as one sentence each: monads come from category theory; `Except`'s error type is like the exceptions a Java method declares; following the types can lead to code you don't understand; the type of the state can't change between `get` and `set`; what `protected` means. Cut: the full `Many` contract argument (one law worked, two stated); the universe syntax of `List.head?`, only named; the source's remark that `IO.RealWorld` needs no representation (Appendix A.8).
8. **The source's back-references** (the running-programs material for the two views of `IO`; "this chapter's introduction") are replaced by Part 4's own recap of an `IO` program and by stating the ideas directly.
9. **JS seeds.** Five of the six Monads seeds are used (ray cast, composite stack, D3 arc, `Line2`, character controller). The Rapier **kinematic conveyor** is not: the earlier Lean videos list "conveyor" among the signature devices not to repeat, and "values carried from step to step" is already the coupling's job. Seven devices are invented (glued in either order, mobile, marching-cubes blobs, shared light, lift-out, token hand-off, twin drop).
10. **Effects.** 24 of the pool's 25 are used, six per part. `noiseDisplacement` is not: `turbulentDisplace` and `noise` already carry its two possible meanings.
11. **Worlds.** One world, a gliding club, spans all four parts (it replaced a first choice of world that the parallel type-classes outline uses more heavily), used lightly (three or four slides a part). Nothing from earlier Lean videos' worlds (kitchen, workshop, port, print shop).
12. **Titles.** *Say It Once*, *Pure and Bind*, *Bring Your Own Effects* and *Behind the Do* don't match any existing title in `VIDEO_INDEX.md` or `viewer/catalog.py` (grepped).
13. **Cuts if long, in order:**
    - Part 1: S2.3's last two sentences; S4.2's rewritten `sumAndFindEvens` (keep `inorderSum`); S5.2's Python (keep the idea).
    - Part 2: S1.4 (fold `>>=` into S1.2); S3.4's narration to two sentences.
    - Part 3: S4.8 (other languages); S3.3's `take`/`takeAll` sentence; S1.1's second half.
    - Part 4: S3.2's `List.head?`; S4.1; S3.5's `Void` sentence.

    Each list saves about a minute.

## Appendix E: Coverage of the source

| Source heading | Topic | Where |
|---|---|---|
| §4 *Monads* (opening) | `?.` in C# and Kotlin; exceptions; logging frameworks; built into languages or done with side effects | 1·S0.1 |
| §4.1 *One API, Many Applications* | Lean has none of these built in; the same pattern solves all | 1·S0.1, 1·S6.1 |
| §4.1.1 *Checking for `none`: Don't Repeat Yourself* | `first`, `firstThird`, the nested `firstThirdFifthSeventh`; two jobs; `andThen`; the pipeline with and without brackets | 1·S1.1, 1·S2.1–S2.5 |
| §4.1.1.1 *Infix Operators* | `infixl:55 " ~~> "`; left/right/non-associative; `x < y < z`; precedence 65 and 70; the short version | 1·S2.6–S2.8 |
| §4.1.2 *Propagating Error Messages* | throwing doesn't fit; `Except`; `get` and `ediblePlants`; the nesting again; `andThen`, `ok`, `fail`; the short versions | 1·S3.1–S3.5 |
| §4.1.3 *Logging* | `sumAndFindEvens`; logs and proofs; `inorderSum`; the rewrite; `WithLog`, `andThen`, `ok`, `save`; both rewritten | 1·S4.1–S4.5 |
| §4.1.4 *Numbering Tree Nodes* | `aTree` and its numbering; the Python; the state-passing helper; `State`, `ok`, `get`, `set`, `andThen`; `number` with `~~>` | 1·S5.1–S5.4 |
| §4.1.5 *Monads: A Functional Design Pattern* | the four parts of the shape; category theory; each monad an effect | 1·S6.1, 1·S6.2 |
| §4.2 *The Monad Type Class* | the class (simplified, `pure`, `bind`); `Option` and `Except` instances; `>>=`; generic `firstThirdFifthSeventh` with `slowMammals`, `fastBirds`, `Option` and `Except` | 2·S1.1–S1.4, 2·S2.1–S2.3; 4·S2.1 |
| §4.2.1 *General Monad Operations* | `mapM`; the `State` instance; `increment`; `mapM increment`; the `WithLog` instance; `saveIfEven` | 2·S3.1–S3.4 |
| §4.2.2 *The Identity Monad* | `Id`, its instance; `mapM (m := Id)`; the stuck instance problem | 2·S4.1, 2·S4.2 |
| §4.2.3 *The Monad Contract* | like `BEq`/`Hashable`; left identity, right identity, associativity | 2·S5.1, 2·S5.2 |
| §4.2.4 *Exercises* (§4.2.4.1, §4.2.4.2) | `BinTree.mapM` (left out); the `Option` contract and the bad instance | 2·S5.3 (pause); rest left out |
| §4.3 *Example: Arithmetic in Monads* | the syntactic cost and the two benefits (honest types; choose your effects) | 3·S1.1 |
| §4.3.1 *Arithmetic Expressions* | `Expr`, `Arith`, `twoPlusThree`, `fourteenDivided` | 2·S6.1 |
| §4.3.2 *Evaluating Expressions* | `evaluateOption`; `applyPrim`; `evaluateExcept`; generic `evaluateM` with `applyPrim` passed in; then `applyDiv` | 2·S6.2–S6.4; 3·S0.1 |
| §4.3.3 *Further Effects* | `Prim special`, `CanFail`, `applyPrim` with `applySpecial`, `divOption`, `divExcept` | 3·S2.1 |
| §4.3.3.1 *No Effects* | `Empty`, `nomatch`, `applyEmpty`, `Id` evaluation `-9` | 3·S2.2 |
| §4.3.3.2 *Nondeterministic Search* | the four rules; `Many`; `one`, `union`, `fromList`, `take`, `takeAll`; `bind`; the contract; the instance; `addsTo`, `printList`, twenty answers; `NeedsSearch`, `applySearch`; `[3, 6]`, `[]` | 3·S3.1–S3.10 |
| §4.3.3.3 *Custom Environments* | the environment; the reader monad; `Reader`, `read`, `pure`; deriving `bind` through holes; like `Id`; the contract; instance; `Env`, `exampleEnv`, `applyPrimReader`, `9`; dynamic variables, parameter objects, Kotlin context objects | 3·S4.1–S4.8 |
| §4.3.3.4 *Exercises* (§4.3.3.4.1–3) | checking contracts; readers with failure; a tracing evaluator | left out (Appendix A.16) |
| §4.4 *`do`-Notation for Monads* | the four translation rules; the unit rule; `firstThirdFifthSeventh`, `number` and `mapM` in `do`; nested actions; `increment`; the shortest `number`; `mapM` with `increment` | 4·S0.1, 4·S1.1–S1.5, 4·S2.1–S2.5 |
| §4.4.1 *Exercises* | rewrite `evaluateM` and `firstThirdFifthSeventh` with `do` | left out |
| §4.5 *The IO Monad* | two perspectives; `#print` (`Nat`, `String.toLower`, `List.head?`); `IO`, `IO.Error`, `EIO`, `EST`, `Void`, `EST.Out`, `EST.pure`, `EST.bind`; the world as a token | 4·S3.1–S3.7 |
| §4.6 *Additional Conveniences* | (introduction) | 4·S4.1 |
| §4.6.1 *Shared Argument Types* | `equal?` | 4·S4.1 |
| §4.6.2 *Leading Dot Notation* | `mirror`; harder to read without Lean; `BinTree.empty` | 4·S4.2 |
| §4.6.3 *Or-Patterns* | `Weekday`, `isWeekend` in four steps; copying the result; `condense`, `stringy`; `getTheAlpha` and its error; `str` and `getTheString` | 4·S4.3–S4.5 |
| §4.7.1 *Encoding Side Effects* | honest about effects | 3·S1.1, 4·S5.1 |
| §4.7.2 *The Monad Type Class* | `pure` and `bind`; contract | 2·S7.1, 4·S5.1 |
| §4.7.3 *`do`-Notation for Monads* | `do` works in any monad | 4·S5.1, 4·S5.2 |
| §4.7.4 *Custom Monads* | effects hard to write elsewhere (search, reader) | 3·S4.8, 3·S5.1 |
| §4.7.5 *The `IO` Monad* | `IO` as state and errors over the world | 4·S3.7, 4·S5.1 |

**Left out:** the exercises (Appendix A.16); the source's forward reference to the full `Monad` class; the pointer back to the running-programs material; the `#print` universe details beyond naming them; `ToTrace` and the tracing evaluator.

## Appendix F: Device ledger

**Grepped before writing** (`products/*/OUTLINE.md`, `products/*/part*/OUTLINE.md`, and §11 of `JS_ANIMATION_CAPABILITIES.md`): "glider", "sailplane", "gliding club", "airfield", "variometer" (no hits; "gliding" only as a verb); "turnpoint", "flight logger", "route choice", "character controller", "composite stack", "Line2", "arc ring", "twin drop" (no hits); "bracket arcs" (*Days, Not Integers* uses arcs to show how an expression groups: so 2·S5-2 uses glued assemblies instead); "hoist" (*Verified Rust* part 3 hoists a quantifier binder into a parameter list, and *Purpose-Built* part 8 an engine; 4·S2-3 is a physics lift-out of nested actions, with a different meaning); "one lamp" (several outlines light one lamp per item; 3·S4-6's single light for a whole tree is the opposite idea); "token hand" (*Purpose-Built* parts 3 and 6 hand a token down a call tree in 2D; 4·S3-6 is a token consumed and re-emitted, in Rapier); "mobile" (only robots and networks); "plug socket" (*Proofs That Last* mentions one as a word); "counter dial" (*RTIC Guide* part 5 has a dial with `rings`; the dial here is a plain illustration of a counter, and its own device is `radialWipe`); "staircase" (an earlier signature device: the nesting here is drawn as a leaning stack of slabs, never called a staircase); "tile", "bead", "ladder", "stencil", "conveyor" (earlier Lean signature devices: values here are chips, and none of the others is used). None of the devices below matches an earlier signature device.

**Part 1:**
- S0-1: three grey sketches losing their *built in* tags; three outlines stacking into one.
- S0-2: a sailplane on a grass airfield (world); the cockpit's flight logger beeps the title on.
- S1-1: a probe reaching under value chips and coming back with a `some` or empty `none` frame.
- S2-1: value chips running down `firstThird` into `some first` and `some third`.
- S2-2: **Matter.js composite stack**, slabs leaning further right with each lookup.
- S2-3: **`chromaticAberration`**, the two jobs split apart.
- S2-4: the coupling (recurring) introduced; a `none` dropping straight out.
- S2-5: **`linearGradient`** running down the stepped pipeline.
- S2-6: brackets dropping in at the left, at the right, or hovering; the precedence scale.
- S2-7: brackets closing round `3 ^ 2`, then round `2 ^ 3` (pause).
- S2-8: **Rapier ray cast** stopping at the wall at index 6; callback to the stack.
- S3-1: the `none` frame splitting into `error` and `ok` frames; a grey Java sketch.
- S3-2: the probe (callback) returning `ok`, or an `error` frame written letter by letter.
- S3-3: **`speckle`**, the copied nesting; the coupling tagged `Except String`.
- S3-4: `get`'s constructors shrinking into `ok` and `fail`; two versions line for line.
- S3-5: **`tear`** through a strip of four cards at the first failure (pause).
- S4-1: chips passing a counter, evens dropped in a tray; **`turbulentDisplace`** on the file outside Lean.
- S4-2: two-part chips from a tree's visits joining into a list and a sum.
- S4-3: the club printer's strip of turnpoints (world); the coupling joining two strips.
- S4-4: log tokens dimmed, leaving the arithmetic in white.
- S4-5: the printer strip (callback) feeding `7` then `8` (pause).
- S5-1: badges numbering `aTree`; a line from the left subtree's highest badge.
- S5-2: Python's `num` box overwritten; a closed helper with an entrance and an exit window.
- S5-3: a counter dial read by `get`; **`radialWipe`** for `set`; the coupling carrying the dial.
- S5-4: **three.js `Line2`** walk round the tree, the dial riding its tip.
- S6-1: four small couplings replaying their bookkeeping; the table framed as *monad*.
- S6-2: the printed strip and a completed task (world, callback); four couplings merging into one.

**Part 2:**
- S0-1: four couplings; four signatures overlaid into one with a blank.
- S0-2: an aeronautical chart's legend (world) with the title in its header.
- S1-1: an instance's line sliding up into the class's slot; a line reaching to the chosen instance.
- S1-2: three teal tags tried in the `m` slot; `ok` and `andThen` landing on `pure` and `bind`.
- S1-3: a helper's body lifting into an instance's `bind`.
- S1-4: **`glow`** on `>>=`; a small precedence scale.
- S2-1: threads between the `m`s; the plug socket (recurring) introduced.
- S2-2: an `Option` plug; the lookups lifting animal names; dark lines after the failure.
- S2-3: the plug swapped for `Except`; a rose card handed down.
- S3-1: chips through `f` into `some` frames; the collecting stopping at a `none`.
- S3-2: `State σ` as a tag with one socket; a mismatched state sliding off.
- S3-3: **D3 arc ring**, the running sum read off the arcs (pause).
- S3-4: the club printer (world) logging the even chips.
- S4-1: **`pixelate`** on the `Id` frame; the coupling's plain junction.
- S4-2: `(m := Id)` lifting out, a grey `?m.6`; **`radialProgressiveBlur`**.
- S5-1: **`wave`** through the left identity law.
- S5-2: **Rapier glued in either order**.
- S5-3: the law (callback) failing; **`filmBurn`** on the instance (pause).
- S6-1: expression trees growing line by line.
- S6-2: **Matter.js mobile** falling at a division by zero.
- S6-3: the tree (callback) evaluating; **`lightning`** at `div` (pause).
- S6-4: a diff of two evaluators; two division plugs in the socket (recurring).
- S7-1: the class with five couplings; the chart legend (world, callback).

**Part 3:**
- S0-1: the evaluator's socket (recurring) with `Option` and `Except` plugs.
- S0-2: a route choice between two turnpoints, ridge or valley (world), title and subtitle on the two routes.
- S1-1: **`brightness`** on two signatures; a shelf of effect labels.
- S2-1: `div` lifted out of four chips, an `other` socket; `CanFail` dropped in.
- S2-2: **`noise`** in an `Empty` socket; a dashed road no value travels.
- S3-1: a grid of sums; a struck zero emptying its row; a `choose` node with two answers.
- S3-2: **`linearProgressivePixelate`** on a `Many` row beside a sharp `List` row.
- S3-3: five small cell-row pictures for the helpers.
- S3-4: **three.js marching-cubes blobs** splitting and merging.
- S3-5: rewrite steps stacking; **`shine`** along the `=`; three laws ticked.
- S3-6: three chips, two answers each, sliding into one line (pause).
- S3-7: a field of 1,024 choices; **`barrelDistortion`**; twenty green cells.
- S3-8: twenty lines printing; `take 3` leaving dashed outlines.
- S3-9: an `applySearch` plug (recurring socket); answer chips at each tree node.
- S3-10: **Rapier character controller**, one walker stopped (pause).
- S4-1: an `env` card handed to every node, hand-off lines multiplying.
- S4-2: **`contourLines`** on the briefing chart (world); the chart held up as `read`.
- S4-3: a hole's goal line updating as `fun env` is typed.
- S4-4: goal tags under holes; `env` copied into both holes.
- S4-5: Id's bind aligned over Reader's; law steps ending in green.
- S4-6: **three.js shared light** on the whole tree.
- S4-7: `min` sliding past `max` and `mod` labels (pause).
- S4-8: three grey language cards joined to the code.
- S5-1: five plugs in turn in the evaluator's socket (callback); the route-choice chart (world, callback).

**Part 4:**
- S0-1: the coupling re-tagged; grey marks under every `>>= fun`; the `do` version beside it.
- S0-2: the briefing chart laid misaligned over the hills at dusk (world).
- S1-1: a cursor stepping down an `IO` program; the terminal answering.
- S1-2: **`shadowsHighlights`**, the bind translation emerging under a `do` block.
- S1-3: a unit result dropping into `()`; a `let` sliding out of the `do`; a block translating line by line.
- S1-4: a gold `5` that doesn't fit the `()` brackets.
- S1-5: lines rewriting in place; a counter dial (pause).
- S2-1: each `>>=` line turning round into a `let … ←` line.
- S2-2: each narrated line lighting its effect on the tree.
- S2-3: **Matter.js lift-out**.
- S2-4: order numbers over three nested actions; the tree (callback).
- S2-5: chips reading the dial (callback) in turn (pause).
- S3-1: a slot between two boxes; **`invert`** turning the picture inside out.
- S3-2: `#print` replies; universe parts dimmed.
- S3-3: **`venetianBlinds`** over the nineteen `IO.Error` constructors.
- S3-4: **`zoomBlur`** from `IO` into `EIO`, then `EST`.
- S3-5: **`pixelDissolve`** on `Void σ`; frames growing a state slot.
- S3-6: **Rapier token hand-off**.
- S3-7: the airfield through the clubhouse window (world, callback); **`snowFall`**; one token on the sill.
- S4-1: two `: α` closing into one.
- S4-2: six `BinTree.` prefixes gathering into one tag; a code-review frame.
- S4-3: two arms fusing under a bar.
- S4-4: **Matter.js twin drop**.
- S4-5: the trays (callback); a long line to the global `str` (pause).
- S5-1: four summary lines with small callbacks (coupling, translation, token).
- S5-2: the chart turned until it sits on the hills (world, callback); each `←` lit.

**Words to listen for when voicing:** "Id" (must be "id" as in identity, not "I-D"); "rho"; "epsilon"; "sigma"; "mod" and "max"; "Anna's"; "ramsons"; "nasturtium"; "infix-l" and "infix-r"; "wavy arrow"; "hash-print"; "E-S-T-dot-Out"; "no-match"; single letters "x", "n", "v", "f", "g" (write "ex", "en", "vee", "eff", "gee" in the script if the voice swallows them); "and-Then" (must not become "and then" with no stress); "map-M" (not "mapum"); "fourteen divided" (said as words in narration, never "fourteenDivided").
