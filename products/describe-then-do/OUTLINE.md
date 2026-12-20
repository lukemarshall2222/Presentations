# Describe, Then Do *(working title)*
### Lean programs that talk to the world, in three parts: IO actions as descriptions and `do`; actions as values, and a project built with Lake; a working `cat`, with streams, files, `partial` and the shorthand for nested actions

*An outline for three videos on "Hello, World!" from D. T. Christiansen, *Functional Programming in Lean* (built HTML in `material/fp-lean/Hello___-World___/`: Running a Program, Step By Step, Starting a Project, Worked Example: `cat`, Additional Conveniences, Summary). Builder tags like *[2.4.2]* name the source's numbered headings, for the builder only. Every Lean program, `#eval`, `#check`, `#print`, Lake run and Lean message on screen was run with Lean v4.36.0-rc2 (the version the earlier Lean videos used), called by full path, and compared once with v4.33.0, which built the source. `check/check.py` re-runs all 31 cases in a scratch copy and diffs against `check/expected/`: 31/31 match.*

Rendered videos (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, as in the earlier Lean videos, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **Three videos, each standalone.**
  - ***Describe, Then Do*** (Part 1 here, ~13.5 min): running a program; `main : IO Unit`, which has no arrow and so isn't a function; `Unit`; an `IO` action as a description, and evaluation kept apart from execution; the café's cook and counter worker; the world passed as an argument, and the token that stands for it, which Lean's own definitions turn out to use; `do`, the left arrow against colon-equals, and the greeting program executed one statement at a time.
  - ***Run It Later*** (Part 2 here, ~12 min): why evaluation and execution are kept apart; actions passed to functions (`twice`, `nTimes`, `pure`), kept in a list (`countdown`) and combined (`runActions`); what happens, in order, when that program runs; `#eval` on actions and its limits; then a real project: `lake new`, its files, imports, `lake build` and `lake exe`, the lakefile and its targets, modules and namespaces, `open`.
  - ***A Bucket at a Time*** (Part 3 here, ~12.5 min): `feline`, a small `cat`: reading a block at a time, `dump` and why it must be `partial`, what a stream is, branches with their own `do`, tail calls; opening files, handles that close themselves, `process` and its exit code, the three types `main` may have; testing it; nested actions and the one place they're refused; layout with semicolons and braces; what `partial` costs.

  "Part 1", "Part 2" and "Part 3" are labels for the builder. No video says them, and none mentions another. Each recaps, in one beat, what it needs: Part 2 what an IO action and `do` are; Part 3 that and Lake's three commands.
- **It never points at its source.** Not "the book", "chapter", "section", "exercise", "listing", a page or a heading number. It names no people (the source's example name *David* is a name typed at a prompt, kept; *Ada Lovelace* is a second typed name, *for example*). It makes no forward references: the source's pointer to tail recursion "later in this book" is answered on the spot (3·S2.7).
- **Code and Lean's messages are exact,** as Lean v4.36.0-rc2 prints them (Appendix A lists every difference from the printed text; v4.33.0 prints every message identically). A message is cropped to the lines being discussed and labelled *output trimmed*. Code that isn't in the source is tagged *for example*; anything drawn that isn't real output is tagged *illustration*. Real terminal sessions are drawn from `check/expected/`; where a person types at a prompt, the typed line is drawn in (the check feeds it from a file, so Lean's output doesn't contain it), and the slide says *illustration of an interactive run*.
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each video has **two pause beats**, each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, moving only while the narration is on it. During a countdown only the question and the ring show, and nothing moves. No signature device repeats within a video, across the three, or from earlier outlines in `products/` (grepped; Appendix F). In particular, none of the earlier Lean videos' signature devices: no evaluation ladder (the trace in 2·S3.3 rewrites one card in place, with no rungs), no beads, no tiles or sorts, no stencils, no function machine, no type tags as a device, and the editor's info panel only ever as the code card's reply area. The exceptions are the named recurring elements, and callbacks named as such.
- **Heavy effects (Remotion), each used once in the whole chapter, for one meaning.** The pool allotted to this chapter has fourteen; three videos can't each take six without repeating one, so they are split five, four, five (Appendix D):
  - **Part 1:**
    - `rainFall`, the world outside changing while `1 + 2` stays `3` (S0-1);
    - `scanlines`, the terminal as a real screen out in the world, not part of Lean (S2-1);
    - `blur`, the dining room as the cook sees it: kept out of the kitchen (S3-2);
    - `paper`, the cook's note as what an IO action is: a written description (S3-3);
    - `lightLeak`, the typed line arriving from outside while the program waits (S5-3).
  - **Part 2:**
    - `contrast`, functions that can have effects pushed apart from those that can't, by their types (S2-1);
    - `tvSignalOff`, standard input under `#eval`: no signal, an empty line (S2-3);
    - `pageTurn`, from evaluating `main` completely to executing it (S3-3);
    - `duotone`, one project seen in two tones: its modules, and its namespaces (S5-2).
  - **Part 3:**
    - `linearProgressiveBlur`, input not read yet, fading off into what can't be known in advance (S2-2);
    - `whiteNoise`, `/dev/random`: input that never ends (S2-4);
    - `cylinder`, `dump`'s code wrapped round a drum so its last line meets its first: a tail call as a jump (S2-7);
    - `lines`, whitespace-sensitive layout as a ruled page, the rules lifted away when braces and semicolons take over (S4-4);
    - `shatter`, a proof that tries to rest on a `partial` definition (S5-1).
- **JS devices** (each invented here, or from this chapter's untried seed list; each used once, for one meaning; Appendix C has the ledger rows):
  - **Part 1:** three.js **`TextGeometry` letters** *(seed)*, an action's text lifting off its flat card as solid letters only when it's executed (S2-3); three.js **world token** *(invented)*, one brass token taken and handed on by each primitive, never used twice (S3-6); D3 **binding arcs** *(invented)*, each `let` in a `do` block reaching every later statement that uses its name (S4-3); Rapier **revolute ratchet** *(seed)*, one notch per executed statement and none for `:=` (S5-1, called back in S5-2, S5-3, S5-5).
  - **Part 2:** Matter.js **catapult** *(seed)*, an action held loaded, and `twice` firing it two times (S2-2); D3 **force graph with `forceLink`** *(seed)*, modules pulled together by their imports (S4-3, called back in S5-1); Rough.js **hachure progress** *(seed)*, Lake's build jobs filling in as each one finishes (S4-4).
  - **Part 3:** Matter.js **bucket scoop** *(invented)*, `dump` reading at most one block per trip until a trip comes up empty (S2-3, called back in S2-4); Rapier **descriptor on threads** *(invented)*, a file descriptor held up by one thread per live reference, falling closed when the last is cut (S3-2); three.js **`TubeGeometry` streams** *(seed)*, each input a tube carrying its blocks, joined end to end into standard output (S3-6, called back in S3-7).
- **Mono rules:** ⇒ never ⟹ (not used: there's no ladder here); 1/2 never ½; `←` exactly as Lean prints it (U+2190), `·` (U+00B7) and `⟨ ⟩` (U+27E8, U+27E9), all checked in JetBrains Mono. Ligatures stay off: `:=`, `->`, `<-`, `==` and `!"` must not join.

---

## 0. Production frame

| | Part 1 · *Describe, Then Do* | Part 2 · *Run It Later* | Part 3 · *A Bucket at a Time* |
|---|---|---|---|
| **Target runtime** | ≈ 13.5 min: S0–S6, 23 beats, about 11,200 characters at eleven_v4's real rate (about 14 a second), plus two 4 s pauses | ≈ 12 min: S0–S6, 21 beats, about 9,800 characters, plus two 4 s pauses | ≈ 12.5 min: S0–S5, 23 beats, about 10,200 characters, plus two 4 s pauses |
| **Assumed audience** | A programmer who knows an everyday language and has met Lean's basics: `#eval`, `def`, function types with arrows, `List`, `Option`, strings and `s!` interpolation. Each is recapped in a sentence where it's used. Never seen a functional program do input or output. | Same, plus one sentence each of what an IO action, `do`, the left arrow and `:=` are (S1.1). Has used a command line. | Same, plus Lake's three commands, recapped in S1.1. Knows what standard input, standard output and an exit code are, roughly; each gets a clause. |
| **Thesis** | Evaluating a Lean expression never has side effects. Evaluation produces descriptions, IO actions, and the run-time system executes them, starting with `main`. That's how a language where the same expression always has the same value can greet a different person every time: the description is the same, the world isn't. `do` lists actions in order; a left arrow executes an action and names its result, `:=` only names a value. | Because an IO action is a value, it can be passed, stored, repeated or never run, so ordinary functions do the work of control structures. A program is evaluated completely first, then executed. When one file isn't enough, Lake builds a package of libraries and executables; import works by file, `open` by namespace, and the two are separate. | A real program is still descriptions: streams read a block at a time, files opened as streams and closed for you, arguments in and an exit code out. A loop over input that may never end can't be proved to stop, so it's marked `partial`, at the price of being invisible to proofs. Nested actions shorten the code but never change the order of effects. |
| **One-line answer** | Lean describes; the run-time system does. | Hold an action, run it later. | A loop that may never end, run a bucket at a time. |

**Terminology** (say each once, where it first appears):
- **Part 1:** run (`lean --run`); `main`; `Unit`, `()`; void; side effect; IO action; `IO α`; evaluate, execute; standard output, standard input; run-time system (R-T-S); the world as an argument; world token; `IO.RealWorld`; `do` notation, `do` block, statement; local definition; left arrow, colon-equals; stream; `BaseIO`; accessor notation; newline character; string slice; interpolation.
- **Part 2:** control structure; `twice`; `#eval` on an action; `pure`; `nTimes`; a list of actions; `runActions`; base case; ahead-of-time compiler; executable; Lake, Lean Make; TOML; `lake new`, `lake init`; library; `lean-toolchain`; Git repository; module; `import`; `lake build`, `lake exe`; lakefile; package; target; `defaultTargets`; dependency; namespace; `open`, selective `open`.
- **Part 3:** `cat`, concatenate; standard error; exit code; option; template (`exe`); block, buffer; `USize`, `size_t`; `ByteArray`; `dump`; `partial`; terminate, termination; unsound; POSIX stream; structure field; `BaseIO`; implicit `do` in a branch; scope; tail recursion, tail call; file path; file handle, file descriptor; finalizer; `Option`; `process`; structural recursion; `UInt32`; `argc`, `argv`; nested action; lift; whitespace-sensitive layout; semicolon, curly braces; `rfl` (as "a proof by computation").

### Notation on screen: the Lean series' visual language
- **Palette** (the Remotion kit's `C`):
  - ground #16181d, panel #1f232b, text #f3efe6, dim #a3a9b6;
  - gold #ffbf5e, teal #5ec4b6, lilac #b39dff, blue #6aa9ff, rose #ff6b6b, green #5fd99a, slate #9aa3b5.
- **Colour roles,** as in the earlier Lean videos:
  - values gold: numbers, strings, `()`, a line someone types;
  - types teal: `IO`, `Unit`, `Nat`, `String`, `IO.FS.Stream`, `UInt32`;
  - constructors and keywords lilac: `def`, `do`, `let`, `if`, `then`, `else`, `match`, `with`, `partial`, `open`, `import`, `some`, `none`;
  - functions and commands blue: `#eval`, `#check`, `#print`, `IO.println`, `dump`, `lake build`, `lean --run`;
  - errors rose; checked answers green;
  - unknowns and other languages grey (slate): C's `void` and `int main`, the real `cat`.
- **Recurring elements, all three parts:**
  1. **The Lean code card** (`LeanCard`, with `Info` for Lean's reply and `Nope` for "Lean says no"), from the series' `lean.tsx`. Files carry their name on the tab (`Hello.lean`, `Main.lean`, `Greeting/Smile.lean`).
  2. **The terminal card** (new for this chapter, built once and copied into all three projects): a darker ground #101216; a slate `$` prompt; the command in paper-white; standard output in paper-white; standard error in its own band under a small *stderr* label, in rose; a line someone types in gold; the exit code as a small chip at the bottom right, green for `exit 0`, rose otherwise. It stays a flat card, never a device.
  3. **The countdown ring,** amber, top right, only during pauses.
- **Worlds:**
  - Parts 1 and 2 draw their few pictures from **a rocket launch site**: the pad and its gantry, a flight plan on a clipboard, the launch control room with its countdown clock and a launch sequence board, the weather over the pad. It is used only where it shows the mechanism: Part 1 in S0-1, S0-2 and S6-2 (a plan is the same whatever the weather); Part 2 in S0-2, S3-1, S3-2 and S6-2 (a sequence written in advance, run when the clock starts). Grepped: no earlier outline has a launch site as a world (a rocket appears only as a single object in a few, and one Why3 slide mentions a launch pad).
  - Part 3 draws from **a village well**: the stone well, its windlass and bucket, the spring that feeds it, the trough the bucket is emptied into. Used in S0-2, S2-3, S2-4 and S5-2. Grepped: no earlier outline has a well as a world.
  - **The café** of 1·S3.2–S3.3 isn't a world: it's the source's own analogy, drawn freshly in thin line art, a cross-section with a serving hatch between the cook's side and the counter. It shares no objects with the earlier Lean videos' kitchen (no pan, jug, jars, scale or recipe cards).
  - Code, terminals and Lean's messages stay plain.
- **Never more than about 4 lines of prose** besides a code card or terminal.

### Running examples (all run with Lean v4.36.0-rc2; `check/`)
- **Part 1:** `#eval 1 + 2` (`3`) and `Nat.succ` (`p1_types`); `Hello.lean` and `lean --run`, `Hello, world!` (`p1_hello`); `#check main`, `#check ()`, `IO.println` at `String → IO Unit`, `IO.println "Hello, world!" : IO Unit` (`p1_types`); `#print` of `IO`, `EIO`, `EST` and `IO.RealWorld` (`p1_world`); `HelloName.lean` run with `David` and with `Ada Lovelace   ` (*for example*) (`p1_helloname`); the types of `getStdin`, `getStdout`, `putStrLn`, `getLine`, three `dropEndWhile`s and the interpolated greeting (`p1_steps`); `:=` in place of `←` (`p1_assign_mistake`) and `←` in place of `:=` (`p1_arrow_mistake`), both *for example*.
- **Part 2:** `twice` (`p2_twice`); `rollDie` and `askName` under `#eval`, *for example* (`p2_eval`); `nTimes` and `pure` (`p2_ntimes`); `countdown`, `from5.length`, `runActions (countdown 3)`, and `#eval countdown 3` refused (*for example*) (`p2_countdown`); the countdown program (`p2_countdown_main`); `englishGreeting` (`p2_english`); `lake new greeting`, its files, `lake build`, the binary, `lake exe` (`p2_greeting_new`); `lake init` and `lake build Greeting` (`p2_lake_more`); `Greeting/Smile.lean` (`p2_smile`); `Greeting.Smile.happy` refused, *for example* (`p2_smile_modname`); `open Nat (toFloat)` (`p2_opennat`).
- **Part 3:** the real `cat`, for comparison (`p3_cat`); `lake new feline exe` (`p3_feline_new`); `feline` built and run five ways, two billion bytes through it, and `/dev/urandom` (`p3_feline`); block sizes read from two files, *for example* (`p3_blocks`); `dump` without `partial` (`p3_nopartial`); `#print IO.FS.Stream`, the handle functions, `FilePath`, `20 * 1024` (`p3_stream`); a name used outside its branch, *for example* (`p3_if_scope`); the three types of `main`, *for example* (`p3_main_types`); `feline` with nested actions (`p3_feline_nested`); `getNumA`/`getNumB` refused (`p3_nested_if`), written out, and as an `if` statement (`p3_nested_order`); three layouts (`p3_layout`); `len` and a `partial` copy under `rfl`, *for example* (`p3_partial_proof`).

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S4.4, One character.** Change the arrow in `let input ← stdin.getLine` to `:=`. Does it still compile? *(No: `input` is the action, not the line; Lean's message shows its type as a function from the real world.)*
  2. **S5.4, What's left?** `"Hello...   ".dropEndWhile (fun c => not (c.isAlphanum))`. *(`Hello`: the spaces and dots go; the `o` stops it.)*
- **Part 2:**
  1. **S3.4, Bonjour.** `let englishGreeting := IO.println "Hello!"`, then `IO.println "Bonjour!"`, then `englishGreeting`. What's printed, in what order? *(`Bonjour!`, then `Hello!`.)*
  2. **S5.3, Just one name.** After `open Nat (toFloat)`, does `succ 3` work? *(No: ``Unknown identifier `succ` ``.)*
- **Part 3:**
  1. **S3.7, The missing file.** `feline test1.txt nope.txt test2.txt`, with no `nope.txt`. What appears, and what's the exit code? *(Both files on standard output, `File not found: nope.txt` on standard error, exit code 1.)*
  2. **S4.3, The `if` as a line.** `test2` puts the `if` on its own line in the `do`. What does it print? *(`A`, then `The answer is 0`; `B` never.)*

---

# PART 1 · *Describe, Then Do* (~13.5 min)

## S0. Cold open (~0.8 min) *[2]*

**S0.1: Same program, different answers**
- Ask Lean for one plus two, and it answers three. Ask again tomorrow, and it's still three. In Lean, evaluating the same expression always gives the same result, and that's a big part of what makes Lean programs easy to reason about. But here's a Lean program that asks for your name. Run it twice, and it greets two different people. The world it talks to keeps changing: what people type, what's in a file, whether it's raining at the launch pad. So how does a language where nothing changes run a program like this?
- *On screen:* `#eval 1 + 2` and its reply `3`; then the terminal, two runs of `lean --run HelloName.lean` (*illustration of an interactive run*): `How would you like to be addressed?`, typed `David`, `Hello, David!`; then typed `Ada Lovelace`, `Hello, Ada Lovelace!` (*for example*).

*Animation, slide S0-1*
- The Lean code card (recurring) with `#eval 1 + 2`; on "answers three", a gold `3` sets in its reply area. On "Ask again tomorrow", a small day label above the card turns from *Mon* to *Tue*, and the `3` is set again in exactly the same place: it doesn't so much as flicker.
- On "asks for your name", the terminal card (recurring) slides in on the right and the first run plays: the question, `David` typed in gold, the greeting. On "Run it twice", the second run plays under it with `Ada Lovelace`.
- On "whether it's raining at the launch pad", a small window opens at the top of the slide onto the launch site, the world's first appearance (*illustration*): the rocket on its pad under a clear sky. `rainFall` (its only use) begins in that window only. The code card and its `3` stay dry and still. End state: one unchanged `3`, two different greetings, rain beyond the window.

**S0.2: Title**
- Title "Describe, Then Do"; subtitle "how a language that never changes talks to a world that does".
- *On screen:* the title card.

*Animation, slide S0-2*
- The launch site fills the frame, the rain gone: the rocket on its pad beside the gantry, and on the perimeter fence a clipboard holding the flight plan. The title types itself onto the plan's top sheet, the subtitle on the line under it.
- Nothing launches. The rocket stays exactly where it is: a plan is a description, and nothing else moves.

## S1. What Lean does with an expression (~0.4 min) *[recap]*

**S1.1: Expressions, values, arrows**
- First, what you need to know about Lean. You write an expression, and Lean evaluates it: it replaces each part by its value until a single value is left, the way you'd work out arithmetic. A name, once defined, always stands for the same value. Every expression has a type, checked before anything runs. And a function's type has an arrow in it. Nat-dot-succ has type Nat, arrow, Nat: give it a natural number, such as four, and it gives one back, five.
- *On screen:* `#check (Nat.succ)` → `Nat.succ : Nat → Nat`; `#eval Nat.succ 4` → `5`.

*Animation, slide S1-1*
- The code card with the `#check` line; its reply sets: `Nat.succ : Nat → Nat`. On "an arrow in it", the `→` lights blue and the type parts at the arrow: the left `Nat` drops a little and gains a small grey label *takes*, the right one *gives*.
- On "such as four", the `#eval` line types in under the first; a gold `4` slides into the gap under *takes*, and on "five" a gold `5` comes out under *gives* as the reply `5` sets in the card. End state: the two lines, the parted type, `4` and `5`.

## S2. Running a program (~2.0 min) *[2.1, 2.1.1]*

**S2.1: lean, dash-dash-run**
- The simplest way to run a Lean program is from the command line. Put this in a file called Hello-dot-lean: one definition, named main. Then run lean, dash-dash-run, Hello-dot-lean. Lean finds the definition called main and runs it. The program prints Hello, world! and exits.
- *On screen:* the file, then the terminal.
  ```lean
  def main : IO Unit := IO.println "Hello, world!"
  ```
  ```text
  $ lean --run Hello.lean
  Hello, world!
  ```

*Animation, slide S2-1*
- The code card, tab *Hello.lean*, with its one line. On "run lean, dash-dash-run", the terminal card slides up beside it and the command types in.
- On "finds the definition called main", `main` in the file lights blue, and a thin line draws from the command across to it.
- On "prints", the line appears in the terminal, and `scanlines` (its only use) sweeps once down the terminal card as it arrives: this is a real screen, out in the world, not Lean's own reply area. End state: file, command, `Hello, world!`.

**S2.2: No arrow**
- Look at main's type: I-O Unit. There's no arrow in it, so main isn't a function. It takes no argument at all. And Unit is the simplest type there is. It has just one value, written as empty parentheses. Where C has void functions, every Lean function takes an argument and returns a value, and Unit stands in when there's nothing interesting to pass. A Bool carries one bit of information. A Unit carries none: you know what it is before you look.
- *On screen:* `#check main` → `main : IO Unit`; `#check ()` → `() : Unit`; `void` in grey (C, *sketch*).

*Animation, slide S2-2*
- Two types, one above the other: `Nat.succ : Nat → Nat` (callback to S1-1) and `main : IO Unit`. On "There's no arrow", a thin scanning bar runs along each from the left: on the first it stops at `→`, which glows; on the second it runs off the end and finds nothing.
- On "A Bool carries one bit", a coin with *true* on one face and *false* on the other is tossed and lands twice, once each way, shown side by side: two possible outcomes.
- On "A Unit carries none", a second coin with `()` on both faces is tossed the same way, twice: both landings look the same, and there was nothing to find out. End state: the two types, two coins with their landings.

**S2.3: A description, not a deed**
- So what is I-O Unit? For any type alpha, I-O alpha is the type of a program that, when it's executed, may have side effects, and then either throws an exception or returns a value of type alpha. These programs are called IO actions. Evaluating an expression follows the mathematical rules, with no side effects. Executing an IO action relies on something outside Lean to act on the world. I-O-dot-print-line takes a string and gives back an action. Evaluate it on Hello, world, and you have a value of type I-O Unit, and nothing has been printed. Only when that action is executed is the text written to standard output. It returns Unit, because writing reads nothing interesting back.
- *On screen:* "`IO α`: when executed, may have side effects, then throws an exception or returns an `α`"; `#check (IO.println : String → IO Unit)` → `IO.println : String → IO Unit`; `#check IO.println "Hello, world!"` → `IO.println "Hello, world!" : IO Unit`.

*Animation, slide S2-3*
- three.js **`TextGeometry` letters** (*seed*; its only use). The expression `IO.println "Hello, world!"` sits on a flat card in a shallow 3D scene, lit from one side; the terminal card stands empty beside it. On "Evaluate it", the expression reduces to the card's value: the card turns teal-edged, labelled `: IO Unit`, with the string's letters printed flat on its face. The terminal stays empty; a small caption, *nothing printed yet*.
- On "Only when that action is executed", the letters rise off the card one after another as solid TextGeometry letters, gaining depth and casting shadows, and step down onto the terminal's first line, where they stand: `Hello, world!` as objects in the world.
- On "returns Unit", a gold `()` slides back out of the terminal to the card. End state: the card, still whole and still an action, its face now blank; the solid letters standing in the terminal.

## S3. A pure language in a changing world (~4.0 min) *[2.1.2, 2.1.3]*

**S3.1: The puzzle**
- That raises a real puzzle. In Lean's model of computation, a variable gets exactly one value, and it never changes. Evaluate an expression again, and you get the same result. But a program with no input or output can't ask anyone for data, create a file, or open a network connection. Lean's own compiler is written in Lean, and it reads and writes files. So how can a language where the same expression always has the same value read a file whose contents change over time? The answer is to think about side effects a little differently. There are two good ways to do it.
- *On screen:* "same expression ⇒ same value"; "a file whose contents change"; *illustration*.

*Animation, slide S3-1*
- One card in the middle, *read notes.txt* (*illustration*: words, not Lean). On "the same result", a single arrow runs from it to one value, as a rule should.
- On "a file whose contents change", a file icon beside it shows *buy milk* under a *Mon* label, then *call Ada* under *Tue*. The single arrow splits into two arrows to the two contents; where they part, a rose question mark sets.
- On "think about side effects a little differently", the question mark fades to a dashed outline and holds. End state: one expression, two answers, an open question.

**S3.2: The café**
- Picture a café with two people working in it. A cook fills the orders. A counter worker deals with the customers. The cook is surly, wants no contact with the world outside, and needs peace and quiet, but makes the same excellent coffee and sandwiches every time. The counter worker is friendly, and hopeless in the kitchen. So customers only ever talk to the counter worker, who passes every order back to the cook. And when the cook has a question for a customer, say about an allergy, the cook writes a note. The counter worker asks the customer, and passes back a note with the answer.
- *On screen:* the café (*illustration*); labels *cook*, *counter worker*.

*Animation, slide S3-2*
- The café in cross-section, in thin line art: behind a wall, the cook's side, a coffee machine and a board; in the wall a serving hatch; in front, the counter, the counter worker, and three customers. On "wants no contact with the world outside", the camera settles behind the cook, looking out through the hatch, and `blur` (its only use) softens everything beyond it: customers, chatter marks and street door go to a haze. The cook's own side stays sharp.
- On "passes every order back", an order slip comes in through the hatch and the cook turns to the machine.
- On "the cook writes a note", a folded slip goes out through the hatch, still into the blur; the counter worker, seen from the front again as the blur lifts, turns to a customer; on "passes back a note", a second slip comes in. End state: the hatch, a slip on each side of it.

**S3.3: Who's who**
- In this picture, the cook is the Lean language: give it an order, and it delivers exactly what was asked, every time. The counter worker is the run-time system around a program, which takes payments, hands out food and talks to people. The cook's notes are IO actions, produced by evaluating Lean expressions. The counter worker's replies are the values that come back from carrying them out. Keeping customers away lets the cook concentrate. In the same way, having no side effects lets Lean programs be used in proofs, and lets you understand each part on its own.
- *On screen:* labels *Lean* (on the cook), *run-time system* (on the counter worker); the note `stdin.getLine`, the reply `"David\n"`.

*Animation, slide S3-3*
- The café from S3-2 (callback), front view. On "the cook is the Lean language", a teal label *Lean* hangs on the cook's side of the hatch; on "the run-time system", a grey label *run-time system* on the counter's side.
- On "The cook's notes are IO actions", the outgoing slip is lifted out of the hatch and turned to face us, large. `paper` (its only use) gives it the grain and soft fold of a real slip of paper, and written on it, in the code font, is `stdin.getLine`: an action is a note saying what to do, and doing nothing itself.
- On "the values that come back", the reply slip comes up beside it, also paper, reading `"David\n"` in gold. End state: two slips, one action and one value, and the labelled café behind them.

**S3.4: Inside and outside**
- That's close to how Lean really works. The run-time system, the R-T-S, is written in C, and its primitives carry out all the basic effects. When a program runs, the run-time system takes the main action and executes it, handing work back to the Lean code whenever there's something to compute. Seen from inside Lean, there are no side effects: IO actions are only descriptions. Seen from outside, there's a layer of effects wrapped round a pure core.
- *On screen:* inner disc *Lean: evaluation*; outer ring *R-T-S (in C): execution*.

*Animation, slide S3-4*
- Two concentric shapes: an inner disc, calm and teal-edged, *Lean: evaluation*; an outer ring, *R-T-S (in C): execution*, with small icons round it: a keyboard, a screen, a file. On "takes the main action", a gold chip `main` is passed outward from the disc into the ring.
- On "handing work back", a thin request arrow runs inward from the ring to the disc, and a value chip comes back out.
- On "Seen from inside Lean", the camera pushes into the disc, where nothing moves but chips arriving and leaving; on "Seen from outside", it pulls back past the ring, whose icons are busy: the screen fills with a line, the file icon gains a page. End state: the two rings, the core still.

**S3.5: The world as an argument**
- Here's the second way to think about it. Imagine an IO action as a function that takes the entire world as its argument, and returns a value paired with a new world. Then reading a line of input is a pure function after all: it's given a different world each time. Writing a line is pure too: the world it gives back differs from the one it was given. Only two things must never happen. A program must never use the same world twice, which would be time travel. And it must never fail to hand a world on, which would be the end of the world. If every basic action takes one world and returns one, and actions are only combined in ways that keep that rule, neither can happen.
- *On screen:* `read a line : world → (String, world)` (*illustration*); worlds numbered 1, 2, 3.

*Animation, slide S3-5*
- A function box, *read a line*, with a small round world drawn as a plain circle with a numeral, `1`, going in; out comes a pair: `"David\n"` in gold and a world `2`. On "a different world each time", a second call takes world `2` and returns a different line and world `3`: same box, different arguments, so different results, and nothing impure about it.
- On "use the same world twice", a dashed arrow tries to carry world `1` into the box again; it is struck through in rose, with *time travel*. On "fail to hand a world on", a box that takes world `3` and returns only a value is struck through, with *end of the world*.
- On "neither can happen", the two struck examples fade, and the good chain `1 → 2 → 3` draws through. End state: one unbroken chain of worlds.

**S3.6: A token for the world**
- This model can't be built as it stands: the whole universe won't fit in memory. But a token that stands for the world can. When a program starts, it's given the world token. Each IO primitive takes the token and returns the next one, which goes on to the next step, and at the end the token is handed back to the operating system. Lean's own definitions work this way. Follow what I-O means. It's E-I-O, which is E-S-T over I-O-dot-Real-World, and E-S-T is a function from a world token to a result that carries a world back. The real functions that change the world stay behind that boundary.
- *On screen:* the `#print` replies, *output trimmed*:
  ```text
  @[reducible] def IO : Type → Type :=
  EIO IO.Error
  def EIO : Type → Type → Type :=
  fun ε α => EST ε IO.RealWorld α
  def EST : Type → Type → Type → Type :=
  fun ε σ α => Void σ → EST.Out ε σ α
  ```

*Animation, slide S3-6*
- three.js **world token** (*invented*; its only use). On a dark table, a brass token, a short cylinder embossed with a small globe and the numeral `1`; in a row ahead of it, four flat code plates: `IO.getStdin`, `putStrLn`, `getLine`, `putStrLn`. On "it's given the world token", the token slides to the start of the row.
- On "Each IO primitive takes the token", it slides under the first plate and a token `2` comes out the far side; the `1` is left behind the plate as a translucent ghost that can't be picked up. The same happens at each plate, a little faster each time: `3`, `4`, `5`. On "handed back to the operating system", token `5` drops through a slot in the table labelled *operating system*.
- On "Follow what I-O means", the camera rises; the `#print` replies set at the right, line by line, and in the last one `σ` and the `Void σ` before the arrow light in the token's brass: the token, in Lean's own words. End state: the empty table with four ghosts, and the definitions.

## S4. One thing after another: do (~2.6 min) *[2.1.4]*

**S4.1: Asking for a name**
- Real programs carry out a sequence of effects, not just one, and they make decisions based on what they read. For that, Lean has a small language inside it, called do notation, for putting IO actions together safely. This program asks for your name, then greets you. Its main is a do block. Run it the same way, type David, and it answers: Hello, David!
- *On screen:* `HelloName.lean`; the session (*illustration of an interactive run*).
  ```lean
  def main : IO Unit := do
    let stdin ← IO.getStdin
    let stdout ← IO.getStdout

    stdout.putStrLn "How would you like to be addressed?"
    let input ← stdin.getLine
    let name := input.dropEndWhile Char.isWhitespace

    stdout.putStrLn s!"Hello, {name}!"
  ```
  ```text
  $ lean --run HelloName.lean
  How would you like to be addressed?
  David
  Hello, David!
  ```

*Animation, slide S4-1*
- The program types into the code card, line by line, at an easy pace. On "asks for your name", the `putStrLn` question line lights; on "then greets you", the last line lights.
- On "Run it the same way", the terminal card slides up under the code; the question prints, `David` types in gold, and the greeting prints. End state: program and session.

**S4.2: A sequence of statements**
- The first line is like the one in Hello, except that it ends with the keyword do. That starts a sequence of statements, and every indented line after it belongs to the same sequence. A statement is either a local definition, made with let, or an action to execute. As SQL is a special-purpose language for databases, do notation is one for describing imperative programs. An action built with do is executed by executing its statements, one at a time, in order.
- *On screen:* the program; "statement: a `let`, or an action"; "SQL : databases :: `do` : imperative programs".

*Animation, slide S4-2*
- The program from S4-1. On "ends with the keyword do", `do` lights lilac and a thin vertical rule drops from under it down the left edge of all six statements: one sequence.
- On "either a local definition, made with let, or an action", each statement gets a small marker in the margin, in turn: the four `let` lines a lilac *let*, the two expression lines a blue *action*.
- On "one at a time, in order", a soft highlight steps down the six statements, top to bottom, pausing briefly on each. End state: the rule, the markers.

**S4.3: Arrow or colon-equals**
- Inside a do block, let works a little differently. Normally a local definition is used only in the one expression that follows it. In a do block, a name made with let can be used in every statement after it, to the end of the block. And some of these lets use colon-equals, while others use a left arrow. The arrow means: the expression on the right is an IO action; execute it, and give its result this name. If the right side has type I-O alpha, the name has type alpha. Standard in, standard out and input all come from arrows. Name uses colon-equals, because drop-End-While is an ordinary function on strings, not an action.
- *On screen:* the program; "`let x ← e`: run `e : IO α`, then `x : α`"; "`let x := e`: `x` is the value of `e`".

*Animation, slide S4-3*
- D3 **binding arcs** (*invented*; its only use). The six statements stand in a column, with room in the right margin. On "can be used in every statement after it", each `let` sends arcs, computed by D3 from where its name appears in the code, from its own line to every later line that uses the name: `stdin` to the `getLine` line; `stdout` to the question and to the greeting; `input` to the next line; `name` to the greeting. Each arc is drawn in the colour of its `let` and lands on the exact use.
- On "some of these lets use colon-equals", the three `←` binders light blue and the `:=` binder stays lilac. On "execute it, and give its result this name", the arcs from the `←` lines thicken where they leave the line, as though the arrow's result were flowing down them; the `:=` arc stays thin.
- On "If the right side has type I-O alpha", the type `IO String` appears under `stdin.getLine` and `String` under `input`, and the `IO` slides off. End state: four bindings, their arcs, `IO String` becoming `String`.

**S4.4: One character** *(pause beat)*
- Here's a question. Change the arrow on the input line to colon-equals, and leave everything else alone. Does the program still compile?
- 4 s.
- It doesn't. With colon-equals, input isn't the line someone typed. It's the action that would read it, and an action has no drop-End-While. Look at the type Lean prints for input: a function from the real world to a result that carries a world back. That's the world token, right there in an error message. The other way round fails too. An arrow in front of drop-End-While gives a type mismatch, because a string slice isn't an IO action.
- *On screen:* `let input := stdin.getLine` (*for example*); then the message; then, smaller, the other mistake, *output trimmed*.
  ```text
  Mistake.lean:7:20: error(lean.invalidField): Invalid field `dropEndWhile`: The environment does not contain `Function.dropEndWhile`, so it is not possible to project the field `dropEndWhile` from an expression
    input
  of type
    Void IO.RealWorld → EST.Out IO.Error IO.RealWorld String
  ```
  ```text
  Mistake.lean:7:13: error: Type mismatch
    input.dropEndWhile Char.isWhitespace
  has type
    String.Slice
  but is expected to have type
    IO ?m.8
  ```

*Animation, slide S4-4*
- The program with its input line changed, the `:=` picked out. Stillness: only the question and the ring.
- On "It doesn't", the "Lean says no" card (recurring) opens under the code. Its first line is wrapped to fit; on "Look at the type", the last line, `Void IO.RealWorld → EST.Out IO.Error IO.RealWorld String`, is lifted out and enlarged.
- On "the world token", `IO.RealWorld` in the lifted line lights brass, and a small ghost of the token from S3-6 (callback) sets beside it, numbered `1`. On "The other way round", the second message types in smaller, with `String.Slice` and `IO ?m.8` picked out. End state: both messages, the token beside the first.

## S5. Step by step (~2.6 min) *[2.2]*

**S5.1: Getting the streams**
- Now let's execute the do block one statement at a time. The first is let standard in, left arrow, I-O-dot-get-standard-in. To execute a let with an arrow, Lean first evaluates the expression on the right. It's just a name, so its value is looked up: a built-in primitive action. Then that action is executed, and it returns a value standing for the standard input stream, of type I-O-F-S-Stream. That value gets the name standard in for the rest of the block. Lean writes its type with Base-I-O: an IO action that can't fail. It's an action, not a global variable as in C, because a program can replace its standard streams for a while. The second statement gets standard out the same way.
- *On screen:* `#check IO.getStdin` → `IO.getStdin : BaseIO IO.FS.Stream`; `#check IO.getStdout` → `IO.getStdout : BaseIO IO.FS.Stream`.

*Animation, slide S5-1*
- Rapier **revolute ratchet** (*seed*; introduced here, called back in S5-2, S5-3 and S5-5). Beside the code card, a toothed brass wheel on a hinge, with a spring-loaded pawl resting in one tooth, and a small counter under it, `0`. A cursor sits at the first statement.
- On "first evaluates the expression on the right", `IO.getStdin` glows and is looked up; the wheel doesn't move. On "Then that action is executed", the wheel turns exactly one tooth with a click, the pawl dropping into the next notch, and the counter reads `1`; a teal chip `IO.FS.Stream` drops into the name `stdin`.
- On "The second statement", the cursor moves down; the same happens for `stdout`, and the counter reads `2`. The physics is for looks: the notch count is the number of statements executed, set from the program. End state: two notches, two bound streams.

**S5.2: An expression as a statement**
- Next comes a plain expression: standard out, dot put-string-line, and the question. To execute it, Lean first evaluates it. Put-string-line takes a stream and a string, and returns an IO action. The dot after standard out is accessor notation: the stream is passed as the first argument. So the value is an action that will write the question and a newline. Then the action is executed, and the question appears. A statement that's only an expression makes no new name.
- *On screen:* `#check (IO.FS.Stream.putStrLn)` → `IO.FS.Stream.putStrLn : IO.FS.Stream → String → IO Unit`.

*Animation, slide S5-2*
- The statement `stdout.putStrLn "How would you like to be addressed?"` large. On "accessor notation", it rewrites itself: `stdout.` slides off the front and into the first argument position of `IO.FS.Stream.putStrLn stdout "How would you like to be addressed?"`, matching the type above it, whose first `IO.FS.Stream` lights.
- On "the value is an action", the rewritten expression folds into a teal-edged action card. On "the action is executed", the ratchet (callback to S5-1) clicks to `3`, and the question appears in the terminal.
- On "makes no new name", the name column beside the code, which so far shows `stdin` and `stdout`, gains nothing. End state: the terminal's question; counter `3`.

**S5.3: Waiting for a line**
- Next: let input, left arrow, standard in dot get-line. Get-line takes a stream and returns an action that produces a string. Executing it waits until the user has typed a whole line. Say they type David. The line, David followed by a newline character, becomes input. Then comes let name, colon-equals. This statement is only evaluated, never executed. Drop-End-While takes a string and a pattern, and removes characters from the end for as long as they match. Here the pattern is Char-dot-is-Whitespace, and a newline counts as whitespace, so name is David.
- *On screen:* `IO.FS.Stream.getLine : IO.FS.Stream → IO String`; `"David\n"`; `#eval "David\n".dropEndWhile Char.isWhitespace` → `David`.

*Animation, slide S5-3*
- The ratchet (callback) at `3`. On "waits until the user has typed a whole line", the pawl lifts and holds: the wheel is half-turned, waiting, and the terminal's cursor blinks.
- On "Say they type David", `lightLeak` (its only use, on a copy layer at reduced opacity behind a soft mask) lets a warm light in from the terminal's edge, something from outside, as `David` types in gold and a visible `\n` follows it. The wheel completes its turn and clicks to `4`; `"David\n"` drops into `input`.
- On "only evaluated, never executed", the cursor moves to the `name` line and the wheel stays exactly still. On "a newline counts as whitespace", the `\n` at the end of `"David\n"` lifts off and fades; `David` drops into `name`. End state: counter `4`, `input` and `name` bound.

**S5.4: What's left?** *(pause beat)*
- Drop-End-While works with any test on characters. Hello with three exclamation marks, dropping exclamation marks from the end, gives plain Hello. Lean shows it without quotation marks, because the result is a slice: a view of part of the original string. Now one for you. Hello, then three dots, then three spaces. Drop from the end every character that isn't a letter or a digit. What's left?
- 4 s.
- Hello. The three spaces go, then the three dots, and the letter o stops it.
- *On screen:* `#eval "Hello!!!".dropEndWhile (· == '!')` → `Hello`; then `#eval "Hello...   ".dropEndWhile (fun c => not (c.isAlphanum))`; then its reply `Hello`.

*Animation, slide S5-4*
- The first `#eval` and its reply `Hello`. On "without quotation marks", a thin bracket draws over the `Hello` inside the original `"Hello!!!"`, and the reply is shown to be that bracketed part: a view, not a copy.
- The second `#eval` types in. Stillness: only the question and the ring; the string sits in the code font, each character with a little space around it, the spaces shown as faint dots.
- On "The three spaces go", a caret walks in from the right end: each space, then each dot, lifts and fades as the caret passes; on "the letter o stops it", the caret touches `o`, which lights green, and the reply `Hello` sets. End state: both evals and their replies.

**S5.5: The greeting**
- One statement left. Its string is built by interpolation: s-bang in front of the quotes, and name inside the braces, gives Hello, David, with an exclamation mark. The statement is an expression, so Lean evaluates it, getting an action that prints that line, and then executes the action. The greeting appears. Five statements were executed, one was only evaluated, and the program is done.
- *On screen:* `#eval s!"Hello, {"David"}!"` → `"Hello, David!"` (*for example*); the terminal's last line.

*Animation, slide S5-5*
- The last statement large. On "name inside the braces", the hole `{name}` opens and the gold `David` from the name column drops into it; the string closes up to `"Hello, David!"`.
- On "then executes the action", the ratchet (callback) clicks to `5`, and the greeting prints in the terminal.
- On "Five statements were executed", the six statements of the program are shown small, the five executed ones each with a notch mark beside it and the `name` line with none. End state: counter `5`, program done.

## S6. Close (~0.8 min) *[2.6.1, 2.6.2]*

**S6.1: Descriptions first**
- So evaluating Lean never has side effects. Evaluation produces descriptions: IO actions. The run-time system executes them, starting with main, and hands their results back. A do block lists actions in order: a left arrow executes an action and names its result, while colon-equals only names a value. And main, with no arrow in its type, isn't a function at all. It's the description of a whole program.
- *On screen:* "evaluate: describe · execute: do"; "`←` runs an action and names its result"; "`:=` names a value".

*Animation, slide S6-1*
- The café's two slips from S3-3 (callback) set on the left: `stdin.getLine` and `"David\n"`. On "The run-time system executes them", the slips are replaced, one by one, by the five executed statements of the program, each as a small paper note; the counter from the ratchet (callback to S5-1) stands at `5` below them.
- On "a left arrow executes an action", the three `←` notes light blue; on "colon-equals only names a value", the `name` line sits beside them, unlit.
- On "the description of a whole program", the notes stack into one card labelled `main : IO Unit`. End state: one card, and the three summary lines.

**S6.2: Same plan, any weather**
- That's how a language in which one plus two is always three can greet a different person every time. Evaluating main always gives the same thing: the same description of what to do. What changes is the world it's carried out in.
- *On screen:* the launch site; the line "Describe, then do."

*Animation, slide S6-2*
- The flight plan on its clipboard (callback to S0-2), close up, unchanged. Behind it the sky over the pad passes from grey rain to clear blue in one slow plain colour change: no weather effect this time, only the sky's colour.
- On "the same description", the plan's top sheet is lifted and an identical sheet is under it. On "What changes is the world", the camera draws back to the pad in sunlight, the rocket still standing. The closing line sets at the foot of the frame. End state: the pad, the plan, *Describe, then do.*

---

# PART 2 · *Run It Later* (~12 min)

## S0. Cold open (~0.7 min) *[2.2.4]*

**S0.1: Hold it**
- In Lean, an IO action is a value. It's a description of something to do, and nothing happens until it's executed. That sounds like a technicality, but it changes what you can write. You can hold an action without running it: pass it to a function, keep it in a list, run it twice, or never. So ordinary functions can do the work that loops and other control structures do in other languages.
- *On screen:* `IO.println "shy"`; `twice (IO.println "shy")`; `countdown 5`; an empty terminal.

*Animation, slide S0-1*
- One action card, `IO.println "shy"`, teal-edged, in the middle; an empty terminal card at the right. On "pass it to a function", the card slides into the gap in `twice ( )`; on "keep it in a list", it slides out again and five more cards fan out beside it in a row; on "run it twice, or never", it is set down on its own again.
- Through all of it the terminal stays empty: moving an action around runs nothing. End state: the one card, the empty terminal.

**S0.2: Title**
- Title "Run It Later"; subtitle "actions you can hold, and a program of your own".
- *On screen:* the title card.

*Animation, slide S0-2*
- The launch control room at the launch site, the world's first appearance in this video: a wall with a countdown clock, dark, showing `T−5`, and beside it a launch sequence board with empty card clips. The title is printed on a card that clips onto the board, the subtitle on a second card under it.
- The clock stays dark. Nothing else moves.

## S1. What you need (~0.5 min) *[recap of 2.1]*

**S1.1: Evaluate, then execute**
- A reminder of the basics. Evaluating a Lean expression never has side effects. An expression whose type is I-O of something evaluates to an IO action: a description of a program which, when it's executed, may act on the world and then returns a value. A program's main is such an action, and Lean's run-time system executes it. Inside a do block, statements are executed in order. A let with a left arrow executes an action and names its result. A let with colon-equals only names a value.
- *On screen:* `HelloName.lean` (from `p1_helloname`) and its run with `David` (*illustration of an interactive run*).

*Animation, slide S1-1*
- The greeting program in the code card. On "Evaluating ... never has side effects", the whole card takes a cool even tone, and a margin column headed *evaluate* runs its full height.
- On "the run-time system executes it", a second column, *execute*, opens beside it, and the statements that run an action (the three `←` lines and the two `putStrLn` lines) each get a small mark there, top to bottom, as the session plays in the terminal.
- On "only names a value", the `:=` line is marked in the *evaluate* column alone. End state: the program with its two columns of marks, and the session.

## S2. Actions are values (~2.8 min) *[2.2.4, 2.5.3]*

**S2.1: Why keep them apart?**
- In that program, each action runs as soon as it's produced. So why keep evaluation and execution apart at all, instead of carrying out effects during evaluation, as most languages do? There are two reasons. First, the separation makes a program say which functions can have side effects: it's in their types. Functions without effects are much easier to reason about, in your head or with Lean's proofs, so the separation helps you avoid bugs. Second, an action needn't be executed when it comes into existence. You can mention an action without carrying it out, and that lets ordinary functions work as control structures.
- *On screen:* four signatures from `p1_types`, `p1_steps`: `Nat.succ : Nat → Nat`; `IO.println : String → IO Unit`; `IO.FS.Stream.getLine : IO.FS.Stream → IO String`; `IO.FS.Stream.putStrLn : IO.FS.Stream → String → IO Unit`; then "1. the type says which functions can have effects" · "2. an action can be mentioned without being run".

*Animation, slide S2-1*
- The four signatures stand in a column, all set in the same mid-grey, a shade apart that the eye can't quite separate: the three with `IO` in their result a shade lighter, `Nat.succ` a shade darker.
- On "it's in their types", `contrast` (its only use) rises across the column and pushes the shades apart: the three `IO` signatures go bright, their `IO` lighting teal, and `Nat.succ` drops back to near the ground. The difference was always there, in the types.
- On "mention an action without carrying it out", the second reason's line sets under the first. End state: three bright signatures, one dim, two lines.

**S2.2: twice**
- Here's a first one. The function twice takes an action as its argument, and returns a new action that executes it two times: its body is a do block with the same action written twice. Give it I-O-dot-print-line of shy. Evaluating that argument prints nothing: twice receives the action, not the printing. The result, twice of print shy, is itself an action, of type I-O Unit. Run it with hash-eval, and it prints shy, and then shy again.
- *On screen:* the code; `#check twice (IO.println "shy")` → `twice (IO.println "shy") : IO Unit`; `#eval twice (IO.println "shy")` → `shy`, `shy`.
  ```lean
  def twice (action : IO Unit) : IO Unit := do
    action
    action
  ```

*Animation, slide S2-2*
- Matter.js **catapult** (*seed*; its only use). Beside the code, a small catapult stands loaded: its arm pulled back and latched, a ball in its cup labelled `IO.println "shy"`. A terminal card stands at the far end of its range. On "Evaluating that argument prints nothing", the loaded catapult is slid into the `action` parameter of `twice`; nothing is released, and the terminal stays empty.
- On "itself an action", the whole of `twice (IO.println "shy")` is framed as one bigger card, the catapult inside it, still latched.
- On "Run it with hash-eval", the latch is released: the arm swings, the ball arcs into the terminal and lands as the line `shy`; the arm is reloaded and fires again, and the second `shy` lands under it. The number of shots is set from the code (two `action` lines); the flight is physics for looks. End state: the catapult reloaded and latched, two lines in the terminal.

**S2.3: hash-eval runs actions**
- You've just seen hash-eval run an action. Normally hash-eval evaluates an expression and shows you its value. An IO action can't be shown as text, so for an action hash-eval does more: it executes it, and the effects happen. If the result is Unit, nothing more is shown. If it's something that can be shown, it is: this roll-die action prints rolling, and returns four, and hash-eval shows the four. That's quicker than building a whole program, but it has limits. Reading standard input just gives an empty line. And the editor runs the action again whenever it rechecks the file, at moments you don't choose, so an action that writes files might do it when you don't expect.
- *On screen:* `rollDie` and `askName` (*for example*), and their replies `rolling...`, `4`, `You typed: []`.
  ```lean
  def rollDie : IO Nat := do
    IO.println "rolling..."
    pure 4

  #eval rollDie

  def askName : IO Unit := do
    let stdin ← IO.getStdin
    let input ← stdin.getLine
    IO.println s!"You typed: [{input}]"

  #eval askName
  ```

*Animation, slide S2-3*
- The code card; under `#eval rollDie`, on "prints rolling", the reply `rolling...` sets, and on "shows the four", a gold `4` sets under it.
- On "Reading standard input", a small monitor labelled *standard input* sits by the `askName` lines. It shows a soft grey, as if waiting; on "just gives an empty line", `tvSignalOff` (its only use) turns the monitor to colour bars: no signal reaches it under hash-eval. The reply `You typed: []` sets, the empty brackets picked out.
- On "runs the action again whenever it rechecks the file", a small *rechecked* mark flashes at the card's corner twice, at uneven moments, and each time the `rolling...` reply re-sets. End state: the replies and the bars.

**S2.4: Any number of times**
- The idea behind twice works for any number of times. En-times takes an action and a natural number. For zero, the result is pure, of empty parentheses. The function pure makes an action that has no side effects and simply returns its argument, here the one value of Unit. It does nothing and returns nothing interesting, which makes it utterly boring and very useful. For one more than some number, a do block executes the action once, then executes en-times for the rest. En-times of print Hello, three, prints Hello three times.
- *On screen:* the code; `#eval nTimes (IO.println "Hello") 3` → `Hello` three times; `#check (pure () : IO Unit)` → `pure () : IO Unit`.
  ```lean
  def nTimes (action : IO Unit) : Nat → IO Unit
    | 0 => pure ()
    | n + 1 => do
      action
      nTimes action n
  ```

*Animation, slide S2-4*
- A small dial beside the code shows `3`. On "For one more than some number", the second arm lights; the action runs and `Hello` prints, and the dial turns down to `2`. It happens twice more, a little quicker each time, down to `0`.
- On "For zero", the dial reaches `0` and the first arm lights: a small card `pure ()` slides in, closes softly, and hands back a gold `()`. Nothing prints.
- On "utterly boring and very useful", the `pure ()` card is set beside the code, small and blank. End state: three `Hello`s, the dial at `0`, the `()`.

## S3. Actions in a list (~2.5 min) *[2.2.4, 2.2.5]*

**S3.1: countdown**
- Because actions are values, they can also be kept in data structures, to be executed later. Countdown takes a number and returns a list of IO actions, none of them executed: one that prints each number, counting down, and one that prints Blast off. Applying it has no side effects, and prints nothing. Countdown five is a list of six actions, one for each number from five down to one, plus Blast off for zero. Its length is six. And if you ask hash-eval to show you the list itself, it can't: an action is a description of what to do, and it has no text form.
- *On screen:* the code; `#eval from5.length` → `6`; `#eval countdown 3` and its message, *output trimmed*: ``could not synthesize a `Repr` or `ToString` instance for type`` / `List (IO Unit)` (*for example*).
  ```lean
  def countdown : Nat → List (IO Unit)
    | 0 => [IO.println "Blast off!"]
    | n + 1 => IO.println s!"{n + 1}" :: countdown n

  def from5 : List (IO Unit) := countdown 5
  ```

*Animation, slide S3-1*
- The launch sequence board in the control room (the launch site, callback to S0-2) with six empty clips. On "returns a list of IO actions, none of them executed", six cards clip on in order, each a Lean action: `IO.println "5"` down to `IO.println "1"`, and `IO.println "Blast off!"`. The countdown clock above stays dark.
- On "Its length is six", a small tally under the board counts the clips, `1` to `6`, and the reply `6` sets in the code card.
- On "it can't", the `#eval countdown 3` line types in, and the "Lean says no" card answers, trimmed to its first two lines. End state: six clipped cards, a dark clock, `6`, the message.

**S3.2: runActions**
- Run-Actions takes a list of actions and builds one action that runs them all in order. It has the same shape as en-times: where en-times runs one action for each step down in a number, run-Actions runs the action in each cell of the list. And again, run-Actions doesn't run anything itself. It builds a new action, which has to be placed where it will be executed: as part of main. Here main is run-Actions of from-five. Run the program, and it counts down: five, four, three, two, one, Blast off!
- *On screen:* the code; `$ lean --run Countdown.lean` and its output.
  ```lean
  def runActions : List (IO Unit) → IO Unit
    | [] => pure ()
    | act :: actions => do
      act
      runActions actions

  def main : IO Unit := runActions from5
  ```
  ```text
  5
  4
  3
  2
  1
  Blast off!
  ```

*Animation, slide S3-2*
- `runActions` and `nTimes` (from S2-4, small) side by side. On "the same shape", their arms are joined by thin lines: `[]` to `0`, `act :: actions` to `n + 1`, and the two bodies line up row for row.
- On "doesn't run anything itself", the board from S3-1 (callback) is unclipped as a whole and folded into a single card, `runActions from5`; the clock stays dark.
- On "Run the program", the card is slotted into `main`, and the countdown clock lights: with each line the terminal prints, the clock shows the same number, `5`, `4`, `3`, `2`, `1`; on "Blast off", the clock reads `0` and, through the control room window, the rocket lifts from the pad. End state: six printed lines, the clock at `0`, an empty pad.

**S3.3: Evaluate first, then execute**
- What happens, exactly, when this program runs? First, main is evaluated, all the way, with no side effects. Main becomes run-Actions of from-five. That becomes run-Actions of countdown five, and countdown five becomes the list of six print actions. Then run-Actions of that list becomes one do block: print five, print four, and so on down to Blast off, then pure of empty parentheses. Only now does execution start. The statements of the do block are executed one at a time, and that's the countdown. The last one, pure, has no effects: it's there only because run-Actions needs a base case.
- *On screen:* one card rewritten in place, with a small step counter *evaluating, step 1 of 5*: `main`; `runActions from5`; `runActions (countdown 5)`; `runActions [IO.println "5", …, IO.println "Blast off!"]`; then the `do` block below; then the output.
  ```lean
  do IO.println "5"
     IO.println "4"
     IO.println "3"
     IO.println "2"
     IO.println "1"
     IO.println "Blast off!"
     pure ()
  ```

*Animation, slide S3-3*
- A single card on a page, headed *evaluate*. The expression in it is rewritten in place, with no ladder: on each step named in the narration the changed part dissolves and the new text grows into its place, and a small counter in the card's corner advances, *step 1 of 5* to *step 5 of 5*. The terminal beside it stays empty throughout.
- On "Only now does execution start", `pageTurn` (its only use) turns the page: the *evaluate* page curls over to the left and reveals the same `do` block on a page headed *execute*.
- On "executed one at a time", a highlight steps down the seven statements and the terminal prints each line; on "pure, has no effects", the highlight rests on `pure ()` and the terminal gains nothing. End state: the *execute* page, the full countdown printed.

**S3.4: Bonjour** *(pause beat)*
- Here's a program to step through yourself. Its main is a do block with three statements. First: let english-Greeting, colon-equals, I-O-dot-print-line of Hello. Second: print-line of Bonjour. Third: english-Greeting on its own. What does it print, and in what order?
- 4 s.
- Bonjour, then Hello. The first statement is only evaluated: it gives an action a name without executing it. The second prints Bonjour. The third is a statement that's an expression, so its action is executed, and Hello comes last.
- *On screen:* the program; then the output.
  ```lean
  def main : IO Unit := do
    let englishGreeting := IO.println "Hello!"
    IO.println "Bonjour!"
    englishGreeting
  ```
  ```text
  Bonjour!
  Hello!
  ```

*Animation, slide S3-4*
- The program alone, with an empty terminal. Stillness: only the question and the ring.
- On "only evaluated", the first statement's right side folds into a small action card labelled `englishGreeting`, which is set aside at the margin, unopened.
- On "The second prints Bonjour", `Bonjour!` prints. On "its action is executed", the waiting card slides back into the third statement and `Hello!` prints under `Bonjour!`. End state: the program and two lines, in that order.

## S4. A project with Lake (~3.3 min) *[2.3, 2.3.1, 2.3.2]*

**S4.1: Beyond one file**
- Lean, dash-dash-run, is fine for a single file. As a program gets more serious, you'll want to compile it ahead of time into an executable, split it over several files, and use code from other packages. Lean's standard build tool for this is called Lake, short for Lean Make. A Lake project is usually configured with a TOML file, which says what to build and what it depends on. For unusual needs, the configuration can be written in Lean itself.
- *On screen:* three ways to run Lean, small: `#eval` in the editor, `lean --run File.lean`, `lake build`; "Lake = Lean Make"; `lakefile.toml`.

*Animation, slide S4-1*
- Three rounded frames in a row, growing in size left to right: *the editor* (`#eval`), *one file* (`lean --run`), *a project* (`lake`). On "fine for a single file", the middle frame lights.
- On "split it over several files", the middle frame's single file card splits into three cards that spread out and need the bigger frame: they slide across into *a project*, which lights.
- On "configured with a TOML file", a fourth card, `lakefile.toml`, drops into the project frame on top of the others. End state: the three frames, the project one lit and full.

**S4.2: lake new**
- To start, run lake new greeting, somewhere with no file or folder called greeting yet. That makes a folder called greeting, with these files. Main-dot-lean is where the compiler looks for main. Greeting-dot-lean, and Basic-dot-lean in a Greeting folder, are the start of a library for the program. Lakefile-dot-TOML holds the configuration, and lean-toolchain names the exact Lean version the project uses. Lake also makes the folder a Git repository, with a git-ignore file that leaves out the build products. Usually most of a program's logic lives in its libraries, and Main is a small wrapper that reads the command line and calls them. In a folder that already exists, use lake init instead.
- *On screen:* `$ lake new greeting`; the files Lake made (from `p2_greeting_new`), with `README.md` and `.github/workflows/lean_action_ci.yml` shown dim, *also made*; `lean-toolchain`: `leanprover/lean4:v4.36.0-rc2`; `.gitignore`: `/.lake`.
  ```text
  ./.github/workflows/lean_action_ci.yml
  ./.gitignore
  ./Greeting.lean
  ./Greeting/Basic.lean
  ./lakefile.toml
  ./lean-toolchain
  ./Main.lean
  ./README.md
  ```

*Animation, slide S4-2*
- The terminal, `lake new greeting`. On "with these files", a folder card *greeting* opens beside it and its files set in, one per phrase as each is named: `Main.lean` (blue edge, *main lives here*); `Greeting.lean` and `Greeting/Basic.lean` (gold edge, *library*); `lakefile.toml`; `lean-toolchain`, which turns over to show its one line.
- On "a Git repository", a small *git* badge sets on the folder, and `.gitignore` turns over to show `/.lake`; `README.md` and the workflow file set in dim.
- On "Main is a small wrapper", the library files grow slightly and `Main.lean` shrinks. On "lake init", the folder card's name becomes an already-open folder, and the command changes to `lake init`. End state: the folder and its files.

**S4.3: Who imports whom**
- Basic-dot-lean has one definition: hello is the string world. Greeting-dot-lean imports Greeting-dot-Basic, so anything defined in Basic is available to every file that imports Greeting. In an import, the dots stand for folders on disk. And Main imports Greeting, so main can use hello. It prints Hello, then hello's value, then an exclamation mark.
- *On screen:* the three files.
  ```lean
  -- Greeting/Basic.lean
  def hello := "world"
  ```
  ```lean
  -- Greeting.lean
  -- This module serves as the root of the `Greeting` library.
  -- Import modules here that should be built as part of the library.
  import Greeting.Basic
  ```
  ```lean
  -- Main.lean
  import Greeting

  def main : IO Unit :=
    IO.println s!"Hello, {hello}!"
  ```

*Animation, slide S4-3*
- D3 **force graph with `forceLink`** (*seed*; introduced here, called back in S5-1). The three files as small round nodes labelled with their module names, `Main`, `Greeting`, `Greeting.Basic`, drifting apart. On "Greeting-dot-Lean imports Greeting-dot-Basic", a link forms between those two and the simulation pulls them close; on "Main imports Greeting", a second link forms and `Main` is drawn in. The layout is computed by a baked force simulation; nothing in it is data except the links.
- On "the dots stand for folders", the label `Greeting.Basic` splits at its dot, and a small path `Greeting/Basic.lean` sets under the node.
- On "main can use hello", a gold `"world"` travels from `Greeting.Basic` along the two links to `Main`, and drops into the `{hello}` of the code card. End state: three linked nodes, the filled greeting.

**S4.4: Build and run**
- To build the package, run lake build. A list of build steps goes by, and the program ends up in dot-lake, slash build, slash bin. Run it from there, and it prints Hello, world! Or use lake exe greeting, which builds the program if it needs to, and then runs it.
- *On screen:* the build, *output trimmed* (times replaced by …; the order of the job lines varies); then the two runs.
  ```text
  $ lake build
  ✔ [2/11] Built Greeting.Basic (…)
  ✔ [5/11] Built Greeting (…)
  ✔ [8/11] Built Main (…)
  ✔ [11/11] Built greeting:exe (…)
  Build completed successfully (11 jobs).
  $ ./.lake/build/bin/greeting
  Hello, world!
  $ lake exe greeting
  Hello, world!
  ```

*Animation, slide S4-4*
- Rough.js **hachure progress** (*seed*; its only use). Under the terminal, a hand-drawn bar divided into eleven cells, one per build job; seven of them carry the names of the jobs the build prints (`Greeting.Basic`, `Greeting.Basic:c.o`, `Greeting`, `Greeting:c.o`, `Main`, `Main:c.o`, `greeting:exe`), the rest are Lake's own steps.
- On "A list of build steps goes by", the job lines print one after another, and as each prints, its cell fills with a pencilled hachure that draws itself in; the unnamed cells fill in between. On "Build completed", the last cell fills and the bar is drawn round with a firm outline. The cell count comes from the build's own *11 jobs*.
- On "dot-lake, slash build, slash bin", the path appears with a small `greeting` file icon; on "Run it", the binary's output prints. On "lake exe greeting", the second run prints. End state: the filled bar, the two greetings.

**S4.5: The lakefile**
- The lakefile describes a package: a collection of Lean code to distribute, like an npm package or a Rust crate. This one has three parts: package settings at the top, a library called Greeting, with a capital G, and an executable called greeting, in lower case, whose root file is Main. That's the convention: packages and executables start with a small letter, libraries with a capital. A lakefile has exactly one package, but any number of libraries, executables, and dependencies on other packages, local or from Git. Libraries and executables are called targets. Lake build builds the targets listed in default-Targets. Name another target to build that instead: lake build Greeting builds the library, and no program.
- *On screen:* `lakefile.toml`; then `$ lake build Greeting`, *output trimmed*: `Build completed successfully (6 jobs).`; and `ls .lake/build/bin`: `ls: .lake/build/bin: No such file or directory` (*for example*, `p2_lake_more`).
  ```toml
  name = "greeting"
  version = "0.1.0"
  defaultTargets = ["greeting"]

  [[lean_lib]]
  name = "Greeting"

  [[lean_exe]]
  name = "greeting"
  root = "Main"
  ```

*Animation, slide S4-5*
- The lakefile in a plain card. On "three parts", three brackets draw in the margin: *package* round the first three lines, *library* round `[[lean_lib]]`, *executable* round `[[lean_exe]]`.
- On "with a capital G" and "in lower case", the two names light in turn, the capital `G` and the small `g` picked out. On "Libraries and executables are called targets", both blocks gain a small *target* flag.
- On "default-Targets", a thin arrow runs from `defaultTargets = ["greeting"]` down to the executable's flag. On "lake build Greeting", the arrow swings to the library's flag instead, and the short build output and the `ls` message set below: no program built. End state: the lakefile, two flags, the arrow on the library.

## S5. Modules and namespaces (~1.7 min) *[2.3.3]*

**S5.1: A second module**
- A Lean library is a set of source files, called modules, arranged in a hierarchy. By default a library has one root file, named like the library. To add a module, put a new file in the Greeting folder. Here, Smile-dot-lean defines Expression-dot-happy: a big smile. Main imports Greeting and Greeting-dot-Smile, opens the Expression namespace, and prints: Hello, world, with a big smile!
- *On screen:* the two files; `$ lake exe greeting` → `Hello, world, with a big smile!`.
  ```lean
  -- Greeting/Smile.lean
  def Expression.happy : String := "a big smile"
  ```
  ```lean
  -- Main.lean
  import Greeting
  import Greeting.Smile

  open Expression

  def main : IO Unit :=
    IO.println s!"Hello, {hello}, with {happy}!"
  ```

*Animation, slide S5-1*
- The force graph from S4-3 (callback), three nodes linked. On "put a new file in the Greeting folder", a fourth node, `Greeting.Smile`, appears beside `Greeting.Basic` with no link, and drifts.
- On "Main imports Greeting and Greeting-dot-Smile", a link forms straight from `Main` to `Greeting.Smile`, and the simulation re-settles with all four.
- On "prints", `"a big smile"` travels along the new link into the `{happy}` hole, and the line prints in the terminal. End state: four nodes, three links, the new greeting.

**S5.2: Modules aren't namespaces**
- Notice that happy isn't called Greeting-dot-Smile-dot-happy. Module names and namespaces are separate things. A module is a unit of code distribution: import makes a file's contents available. A namespace is a unit of organisation: open lets you use the names in it without their prefix. A module can put its names into any namespace it likes. Write Greeting-dot-Smile-dot-happy in main, and the build fails: unknown identifier.
- *On screen:* "module: a file · `import`"; "namespace: a prefix · `open`"; the failing line (*for example*), *output trimmed*: ``error: Main.lean:5:38: Unknown identifier `Greeting.Smile.happy` ``.

*Animation, slide S5-2*
- The project drawn once, as a picture: the folder tree on the left (`Greeting/Smile.lean` and its neighbours) and, on the right, the names that exist (`hello`, `Expression.happy`), with thin lines from each file to the names it defines.
- On "A module is a unit of code distribution", `duotone` (its only use) maps the whole picture to two tones of gold: the files stand out, the names recede. On "A namespace is a unit of organisation", the duotone shifts to two tones of teal, and now the names stand out, `Expression` as a prefix shared by nothing in the folder tree. The two hierarchies don't line up: the line from `Smile.lean` runs to `Expression.happy`, crossing the boundary.
- On "the build fails", the duotone lifts, full colour returns, and the failing line with its message sets underneath. End state: the picture, the crossing line, the message.

**S5.3: Just one name** *(pause beat)*
- You can also open only some of a namespace's names, by naming them in parentheses. Nat-dot-to-Float turns a natural number into a Float. After open Nat, with to-Float in parentheses, you can write to-Float of three, and get three point zero. Here's the question. After that same line, does succ of three work?
- 4 s.
- It doesn't: unknown identifier, succ. Only the names in the parentheses lose their prefix. Nat-dot-succ is still there, under its full name.
- *On screen:* the code; `#check toFloat` → `Nat.toFloat (n : Nat) : Float`; `#eval toFloat 3` → `3.000000`; then `#eval succ 3` and ``Unknown identifier `succ` `` (*for example*, `p2_opennat`).
  ```lean
  open Nat (toFloat)

  #eval toFloat 3
  #eval succ 3
  ```

*Animation, slide S5-3*
- A short shelf of names under the label `Nat`: `toFloat`, `succ`, `pred`, `add` and more, each with its `Nat.` prefix showing. On "naming them in parentheses", `toFloat` alone slides forward out of the shelf, and its prefix folds away; the reply `3.000000` sets.
- Stillness: the question, the shelf, the ring.
- On "unknown identifier", `succ` stays where it was, prefix and all, and the "Lean says no" card types in. On "under its full name", `Nat.succ` lights on the shelf. End state: one name forward, the rest in place.

## S6. Close (~0.6 min) *[2.6.1, 2.6.3]*

**S6.1: Held, then run**
- So an IO action is a value. You can pass it to a function, like twice and en-times, keep it in a list, like countdown, and combine many into one, like run-Actions. Nothing happens until an action reaches a place where it's executed: in main, or under hash-eval. The whole program is evaluated first, and executed after. And when one file isn't enough, Lake builds a package: libraries of modules that import each other by file, names organised by namespace, and an executable whose main runs when you start it.
- *On screen:* "pass it · keep it · combine it"; "evaluate all, then execute"; "import: files · open: namespaces".

*Animation, slide S6-1*
- Three small pictures set in a row, each a callback: the latched catapult (S2-2), the clipped launch sequence board (S3-1), and the force graph (S5-1). On "pass it to a function", "keep it in a list", "combine many into one", each lights in turn.
- On "evaluated first, and executed after", the page from S3-3 (callback) shows its *evaluate* heading, then its *execute* heading, as a static pair, no turn this time.
- On "Lake builds a package", the force graph's four nodes are enclosed by a single outline labelled with the package name, `greeting`. End state: three pictures, three summary lines.

**S6.2: Run it later**
- A countdown list is only six descriptions. Clip it on the board today, and it can be run tomorrow, and the day after. Put it where it's executed, and it counts down.
- *On screen:* the launch sequence board; the line "Run it later."

*Animation, slide S6-2*
- The launch control room (callback to S0-2): a new rocket stands on the pad beyond the window, and the same six cards are clipped on the board, untouched since the last launch.
- On "and the day after", a small calendar beside the board turns two days; the cards don't change. On "Put it where it's executed", the clock lights and shows `T−5`, holding there. The closing line sets at the foot of the frame. End state: the board, the lit clock at `T−5`, *Run it later.*

---

# PART 3 · *A Bucket at a Time* (~12.5 min)

## S0. Cold open (~0.8 min) *[2.4]*

**S0.1: cat**
- Cat is one of the oldest Unix tools. Give it some file names, and it writes the files out, one after the other: it concatenates them. Give it a dash, or no names at all, and it reads standard input instead. If a file doesn't exist, cat says so on standard error and carries on with the rest, but its exit code reports the failure. Writing a small cat in Lean touches most of what a real program needs: a project, streams, files, command-line arguments, an exit code, and a loop that may never end.
- *On screen:* the real `cat` in grey (macOS `/bin/cat`, `p3_cat`): `$ cat test1.txt - test2.txt` with `and purr` piped in, and its three lines; `$ cat test1.txt nope.txt test2.txt`, two lines on standard output, `cat: nope.txt: No such file or directory` on standard error, `exit 1`.

*Animation, slide S0-1*
- A grey terminal (another program, not Lean). On "writes the files out, one after the other", two small file cards, `test1.txt` and `test2.txt`, slide in and their lines print in order.
- On "Give it a dash", a dash card is set between the two, with a thin pipe into it from the left carrying `and purr`; the run prints three lines, the piped one in the middle.
- On "If a file doesn't exist", a third run: the middle card is an empty dashed outline, `nope.txt`; the two real files print, the stderr band shows cat's message, and the exit chip turns rose, `exit 1`. End state: the three runs stacked.

**S0.2: Title**
- Title "A Bucket at a Time"; subtitle "a cat of your own: streams, files, and a loop that may not end".
- *On screen:* the title card.

*Animation, slide S0-2*
- A village well, the world's first appearance: a round stone wall, a wooden windlass across the top with its rope wound on the drum, a bucket hanging just above the opening, a trough beside it. The title is cut into a wooden board fixed to the windlass post; the subtitle is chalked under it.
- The bucket hangs still. Nothing else moves.

## S1. What you need (~0.5 min) *[recap of 2.1–2.3]*

**S1.1: Actions, do and Lake**
- First, a reminder. Evaluating a Lean expression has no side effects. An IO action is a description of a program that, when it's executed, may act on the world and then returns a value. Main is the action a program starts from. In a do block, statements are executed in order. A let with a left arrow executes an action and names its result, and pure makes an action that just returns a value. Lake new makes a project, lake build compiles it, and lake exe runs it.
- *On screen:* "IO action: a description, executed later"; "`←` runs and names · `:=` names · `pure x` returns `x`"; "`lake new` · `lake build` · `lake exe`".

*Animation, slide S1-1*
- A small do block (*for example*: `let line ← stdin.getLine`, `let name := line.trimAscii`, `pure name`) is drawn as three statements. On "statements are executed in order", a highlight steps down them; on "A let with a left arrow", the first lights blue; on "pure", the last lights, handing back a gold value.
- On "Lake new makes a project", three command chips line up under it in order, `lake new`, `lake build`, `lake exe`, each with a small icon: a folder, a hammer, a play mark. End state: the three statements and the three chips.

## S2. A block at a time (~4.5 min) *[2.4.1, 2.4.2, 2.4.2.1]*

**S2.1: feline**
- Our cat is called feline. Unlike the usual versions of cat, it has no options: no line numbers, no marking of characters you can't see, no help text. And it can't read more than once from a standard input that's connected to a terminal. Because it's so small, all of it goes in Main-dot-lean. Lake new feline exe starts a project from a template with no library: its lakefile has the package settings and one executable. Check that it builds, with lake build.
- *On screen:* `$ lake new feline exe`; the files (from `p3_feline_new`); `lakefile.toml`; the template's `Main.lean`; the build's last line, `Build completed successfully (5 jobs).` (*output trimmed*).
  ```toml
  name = "feline"
  version = "0.1.0"
  defaultTargets = ["feline"]

  [[lean_exe]]
  name = "feline"
  root = "Main"
  ```
  ```lean
  def main : IO Unit :=
    IO.println s!"Hello, world!"
  ```

*Animation, slide S2-1*
- A row of option flags of the real `cat`, in grey (*sketch*: `-n`, `-v`, `-h`). On "it has no options", each flag tips over and fades.
- On "Lake new feline exe", the terminal runs the command and a folder card opens with its files; the lakefile turns over to show its contents, one `[[lean_exe]]` block and no library block; a dashed outline where a library would go stays empty.
- On "Check that it builds", the build's last line prints, green. End state: the folder, the lakefile, the build line.

**S2.2: A block at a time**
- A proper cat has to cope with input that never ends, like slash-dev-slash-random. So it can't read all of its input into memory before writing it out. Reading one character at a time would work, but it's frustratingly slow. Instead, feline reads a block of bytes, writes that block out, and reads the next. For simplicity, the block size is a conservative twenty kilobytes: buf-size is twenty times one thousand and twenty-four, as a U-size. U-size is like size-T in C: an unsigned whole number type, big enough to hold any valid array size.
- *On screen:* the definition; `#eval (20 * 1024 : USize)` → `20480`; `size_t` in grey (C, *sketch*).
  ```lean
  def bufsize : USize := 20 * 1024
  ```

*Animation, slide S2-2*
- The input drawn as a long strip of bytes, small grey marks, running from the left of the frame off to the far right in perspective. On "input that never ends", `linearProgressiveBlur` (its only use) blurs the strip more and more with distance, so that what's far ahead can't be made out at all: input not yet read can't be known.
- On "Reading one character at a time", a single-character window steps along the near end, slowly, and is stopped after a few marks. On "reads a block of bytes", a wide window marked `20480` settles over the near end of the strip instead, the bytes in it lifting slightly.
- On "big enough to hold any valid array size", the window's label gains its type, `: USize`, in teal. End state: the window on the strip, the blur beyond.

**S2.3: dump**
- The real work is done by dump. It reads up to buf-size bytes from the stream. The end of the input is signalled by read returning an empty byte array. So if the block is empty, dump finishes with pure, of empty parentheses. Otherwise it gets standard out, writes the block, and calls itself for the rest. That's really a while loop: read, write, repeat, until a read comes back empty.
- *On screen:* the code; the block sizes read from two files (*for example*, `p3_blocks`): `test1.txt`: `read 30 bytes`, `read 0 bytes`; a 51,200-byte file: `read 20480 bytes`, `read 20480 bytes`, `read 10240 bytes`, `read 0 bytes`.
  ```lean
  partial def dump (stream : IO.FS.Stream) : IO Unit := do
    let buf ← stream.read bufsize
    if buf.isEmpty then
      pure ()
    else
      let stdout ← IO.getStdout
      stdout.write buf
      dump stream
  ```

*Animation, slide S2-3*
- Matter.js **bucket scoop** (*invented*; introduced here, called back in S2-4). The well from S0-2 (callback) in cross-section: the water in it drawn as small pellets, each a few bytes, settled at the bottom; the bucket on its rope above, with a fill line marked `bufsize`; the trough beside the well labelled *standard output*.
- On "reads up to buf-size bytes", the rope pays out and the bucket dips into the pellets and comes up holding at most its fill line's worth; on "writes the block", it swings over and tips into the trough. It goes down again: the 51,200-byte file gives two full trips and a part-full one, as the case reports, and the code's lines light in step: `stream.read`, `stdout.write`, `dump stream`.
- On "until a read comes back empty", the well is dry: the bucket comes up empty, `buf.isEmpty` lights, and `pure ()` closes the loop. The pellets are physics for looks; how full each trip is comes from the case's block sizes. End state: the empty bucket hanging, the full trough.

**S2.4: Marked partial**
- Dump is marked partial. Lean normally insists that every recursive function can be shown to terminate, and dump calls itself on the same stream, nothing smaller. Take partial away, and Lean refuses: fail to show termination; the parameter stream is unchanged in the recursive calls. No proof could exist, because on an endless input like slash-dev-slash-random, dump really doesn't stop. Marking a function partial lifts the requirement. The price is that partial functions are much harder to prove things about, because letting infinite loops into Lean's logic would make it unsound. Here, there's no alternative.
- *On screen:* the message without `partial` (`p3_nopartial`), *output trimmed*:
  ```text
  dump.lean:3:4: error: fail to show termination for
    dump
  with errors
  failed to infer structural recursion:
  Not considering parameter stream of dump:
    it is unchanged in the recursive calls
  ```

*Animation, slide S2-4*
- The code card with `partial` struck out of the first line; the "Lean says no" card opens under it, and on "unchanged in the recursive calls", that line is picked out.
- On "an endless input like slash-dev-slash-random", the well (callback to S2-3) is shown again, but now its water comes from a spring at the bottom that never stops: `whiteNoise` (its only use) fills the shaft with a seething grain, and the bucket goes down and comes up full, again and again, with no dry trip ever coming.
- On "Marking a function partial", `partial` is written back in, lilac, and the error card folds away. End state: the restored code; the bucket still going, the noise still seething.

**S2.5: What a stream is**
- What is a stream, exactly? I-O-F-S-Stream stands for a POSIX stream, and inside it's a structure with one field for each stream operation, each one an IO action: flush; read some bytes; write bytes; get a line; put a string; and ask whether the stream is a terminal. That last one is a Base-I-O action, a kind that can't fail. Lean fetches the standard input, output and error streams with actions, rather than fixed definitions, because a program can replace them, for instance to capture what some code prints into a string with a stream of its own.
- *On screen:* `#print IO.FS.Stream` (`p3_stream`), *output trimmed* to its fields; `#check IO.getStderr` → `IO.getStderr : BaseIO IO.FS.Stream`.
  ```text
  structure IO.FS.Stream : Type
  number of parameters: 0
  fields:
    IO.FS.Stream.flush : IO Unit
    IO.FS.Stream.read : USize → IO ByteArray
    IO.FS.Stream.write : ByteArray → IO Unit
    IO.FS.Stream.getLine : IO String
    IO.FS.Stream.putStr : String → IO Unit
    IO.FS.Stream.isTty : BaseIO Bool
  ```

*Animation, slide S2-5*
- The six fields as six rows of a panel, each with its name in blue and its type in teal. On each operation as it's named, its row lights in turn; on "ask whether the stream is a terminal", `BaseIO` on the last row is picked out.
- On "read" and "write" being the two `dump` uses, a thin line runs from `stream.read` and `stdout.write` in a small copy of `dump` (callback to S2-3) to the `read` and `write` rows.
- On "a stream of its own", the panel is duplicated and the copy's `write` row is relabelled *into a string* (*illustration*), and it slides in where standard output's panel stood. End state: two panels, one swapped in.

**S2.6: Each branch gets a do**
- Look at the if in dump. When an if is a statement in a do block, each branch gets a do of its own: the lines after else are a sequence of actions, executed in order, as if do were written in front of them. And names made with let inside a branch belong to that branch alone. Use standard out after the if, and Lean says: unknown identifier.
- *On screen:* `dump`'s `if`; then (*for example*, `p3_if_scope`) a `stdout.flush` after the `if`, and ``Unknown identifier `stdout.flush` ``, *output trimmed*.

*Animation, slide S2-6*
- `dump`'s `if` large. On "each branch gets a do of its own", a faint ghost `do` writes itself after `then` and after `else`, in lilac at half strength; each branch gains its own thin rule down its left edge (*illustration*: Lean doesn't print these).
- On "belong to that branch alone", the else branch's rule closes into a bracket, and the name `stdout` inside it is ringed.
- On "Use standard out after the if", the line `stdout.flush` types in below the `if`, outside the bracket; a thread from it reaches for the ringed `stdout` and stops at the bracket. The "Lean says no" card answers. End state: the bracketed branch, the message.

**S2.7: A call that's a jump**
- Will all those calls to dump use up the stack? They won't. The recursive call is the very last thing dump does, and its result is returned as it is, not used in any further computation. That's called tail recursion. With nothing left to remember, the compiler turns the call into a jump back to the top. Two billion bytes go through feline without trouble. At twenty kilobytes a time, that's at least ninety-seven thousand calls.
- *On screen:* `dump`; `$ head -c 2000000000 /dev/zero | feline | wc -c` → `2000000000` (`p3_feline`, the built binary called by its path; *output trimmed*).

*Animation, slide S2-7*
- `dump`'s code on a flat panel. On "the very last thing dump does", `dump stream` at the bottom lights, and everything after it in the function is seen to be nothing: a thin rule under it, empty.
- On "turns the call into a jump back to the top", `cylinder` (its only use) bends the panel round a drum, so that the last line curves away and comes round to meet the first: `dump stream` sits directly above `let buf ← stream.read bufsize`. The drum turns once, slowly, the highlight passing from the last line straight into the first.
- On "two billion bytes", a counter beside the drum runs up the number of turns to `97,657` (two billion over 20,480, rounded up), as the `wc` reply `2000000000` sets in the terminal; the drum never grows. End state: the drum, the count, the reply.

## S3. Files, arguments and an exit code (~4.3 min) *[2.4.2.1–2.4.2.3, 2.4.3]*

**S3.1: Opening a file**
- Dump can copy standard input as it is. To read the files named on the command line, file-Stream opens one. Given a file path, it first checks whether the path exists. If it doesn't, it writes File not found, and the name, to standard error, and returns none. If it does, opening the file takes two steps. Handle-dot-m-k opens the file in read mode and gives back a handle. Then Stream-dot-of-Handle gives that handle the same interface as any POSIX stream, by filling each field of the structure with the matching action on the handle. The result is some stream.
- *On screen:* the code; `IO.FS.Handle.mk : System.FilePath → IO.FS.Mode → IO IO.FS.Handle`; `IO.FS.Stream.ofHandle : IO.FS.Handle → IO.FS.Stream`.
  ```lean
  def fileStream (filename : System.FilePath) : IO (Option IO.FS.Stream) := do
    let fileExists ← filename.pathExists
    if not fileExists then
      let stderr ← IO.getStderr
      stderr.putStrLn s!"File not found: {filename}"
      pure none
    else
      let handle ← IO.FS.Handle.mk filename IO.FS.Mode.read
      pure (some (IO.FS.Stream.ofHandle handle))
  ```

*Animation, slide S3-1*
- The code; beside it, a fork in two lanes drawn from `if`: on "If it doesn't", a dashed file outline goes down the left lane, the stderr band of a small terminal shows the message line (*illustration*), and a lilac `none` comes out at the bottom.
- On "If it does", a solid file goes down the right lane; on "Handle-dot-m-k", it becomes a small handle object, `IO.FS.Handle`, teal.
- On "filling each field of the structure", the six-row stream panel from S2-5 (callback) stands empty, and each row fills in turn with an action drawn from the handle (*illustration*); the panel is wrapped as `some …`, lilac. End state: two lanes, `none` and `some` stream.

**S3.2: Closed for you**
- There's no call to close the file anywhere. A Lean file handle keeps track of a file descriptor, the operating system's number for an open file. When nothing refers to the handle any more, a finalizer closes the descriptor for you.
- *On screen:* "handle → file descriptor"; "no references left → the finalizer closes it".

*Animation, slide S3-2*
- Rapier **descriptor on threads** (*invented*; its only use). A small tag, `fd 3` (*illustration*), hangs in mid-air from three fine threads tied to a rail above; each thread is labelled with something that still refers to the handle: `handle`, `stream`, `dump`'s argument.
- On "When nothing refers to the handle any more", the threads are cut one by one as each reference goes away; with two, then one, the tag swings but holds. On "a finalizer closes the descriptor", the last thread is cut and the tag drops into a tray labelled *operating system: closed*. The physics is for looks; there is exactly one thread per reference named. End state: the empty rail, the tag in the tray.

**S3.3: process**
- The main loop is process, another tail-recursive function. To return a non-zero exit code if any input couldn't be read, it carries the exit code so far, along with the list of names still to handle. There are three cases. No names left: return the exit code. A dash: dump standard input, then process the rest. Anything else is a file name: try to open it. If that fails, skip the file, and carry on with exit code one. If it works, dump it, and carry on with the code unchanged. As with if, each branch of a match that's a statement in a do gets its own do. And the file name goes in angle brackets because a File-Path is a structure with a single field, a string.
- *On screen:* the code; `#print System.FilePath` (`p3_stream`), *output trimmed*: `System.FilePath.toString : String`.
  ```lean
  def process (exitCode : UInt32) (args : List String) : IO UInt32 := do
    match args with
    | [] => pure exitCode
    | "-" :: args =>
      let stdin ← IO.getStdin
      dump stdin
      process exitCode args
    | filename :: args =>
      let stream ← fileStream ⟨filename⟩
      match stream with
      | none =>
        process 1 args
      | some stream =>
        dump stream
        process exitCode args
  ```

*Animation, slide S3-3*
- Above the code, the arguments of one run as a short row of name cards, `test1.txt`, `nope.txt`, `-`, `test2.txt` (*for example*), with a small exit-code chip at the left reading `0`, green.
- On each case as it's named, the first card of the row moves to the matching arm and that arm lights: `test1.txt` to the file arm, then `some`, and the chip is carried on unchanged; `nope.txt` to the file arm, then `none`, and on "carry on with exit code one", the chip is replaced by a rose `1`; `-` to the dash arm; `test2.txt` to the file arm, and the `1` is carried on unchanged. On "No names left", the row is empty and the chip, still `1`, comes out of `pure exitCode`.
- On "angle brackets", `⟨filename⟩` is ringed and the `FilePath` structure's single field appears under it. End state: the empty row, the chip `1`.

**S3.4: Not partial**
- Process isn't marked partial, and doesn't need to be. Each recursive call gets the tail of the list, and every Lean list is finite. That's structural recursion, so Lean can see for itself that process stops.
- *On screen:* `process exitCode args` and `process 1 args`, the `args` in each picked out; "each call gets a shorter list".

*Animation, slide S3-4*
- The two recursive calls in `process` side by side with dump's (callback to S2-7). On "gets the tail of the list", under `process`'s calls a list of four names is drawn and loses its first name with each call, four, three, two, one, none; a small green tick appears when it reaches `[]`.
- On "Lean can see for itself", dump's call is shown beside it with its argument, `stream`, unchanged at every call, and no tick. End state: a shrinking list with a tick, an unchanging stream without one.

**S3.5: Three kinds of main**
- Last comes main, and this time it's a function. A Lean main can have one of three types. I-O Unit is for programs that can't read their arguments and always exit with code zero. I-O U-int-thirty-two is for programs without arguments that report success or failure, like int main of void in C. And List of String, arrow, I-O U-int-thirty-two gets the command-line arguments too, like main with arg-C and arg-V. Give main any other type, and Lean lists the three for you.
- *On screen:* the three types, with `int main(void)` and `int main(int argc, char **argv)` in grey (C, *sketch*); then, *for example* (`p3_main_types`): `Exit3.lean` (`exit 3`), `Args.lean` run with `one two` (`got 2 arguments: [one, two]`), and `Wrong.lean` with ``Wrong.lean:1:4: error: `main` function must have type `(List String →)? IO (UInt32 | Unit | PUnit)` ``.
  ```lean
  def main : IO UInt32 := do
    IO.println "exiting with 3"
    pure 3
  ```

*Animation, slide S3-5*
- Three rows, one per type, each with a small terminal at its end. On "always exit with code zero", the first row's terminal shows the chip `exit 0`. On "report success or failure", the second row runs `Exit3.lean`: `exiting with 3`, and the chip reads `exit 3`, rose. On "gets the command-line arguments too", the third row runs `Args.lean one two`, and the two words travel from the command line into a list `[one, two]` that drops into `args`.
- On "Give main any other type", a fourth row, `def main : IO Nat`, slides in and is stopped by the "Lean says no" card; the message's `(List String →)? IO (UInt32 | Unit | PUnit)` is laid over the three rows above, the optional `List String →` and the choice of result each lining up with the rows that have them. End state: three rows, the message.

**S3.6: Meow**
- Feline's main takes the arguments. With none, it acts as if it had been given a single dash. Otherwise it processes them in order, starting from exit code zero. Build it, and try it. Pipe in It works! with no arguments, and it comes straight back out. Give it two files, and out they come, one after the other. Put a dash between them, and the line piped into standard input appears in the middle.
- *On screen:* `main`; then the runs (`p3_feline`).
  ```lean
  def main (args : List String) : IO UInt32 :=
    match args with
    | [] => process 0 ["-"]
    | _ =>  process 0 args
  ```
  ```text
  $ echo "It works!" | lake exe feline
  It works!
  $ lake exe feline test1.txt test2.txt
  It's time to find a warm spot
  and curl up!
  $ echo "and purr" | lake exe feline test1.txt - test2.txt
  It's time to find a warm spot
  and purr
  and curl up!
  ```
  (The check pipes each input from a file; the screen shows the source's `echo`.)

*Animation, slide S3-6*
- three.js **`TubeGeometry` streams** (*seed*; introduced here, called back in S3-7). Each input is a translucent tube laid along a curve, carrying small lit capsules, its blocks; all of them feed one output tube that runs into the terminal. On "Pipe in It works!", a single tube from *standard input* runs straight to the output, and its capsule arrives as `It works!`.
- On "Give it two files", two tubes, `test1.txt` and `test2.txt`, are joined end to end: the first empties completely into the output before the second's capsules move. Their lines print in order.
- On "Put a dash between them", the join opens and the *standard input* tube is spliced in between the two file tubes; the three empty in turn, and the piped line arrives in the middle. End state: three tubes joined in series, three lines printed.

**S3.7: The missing file** *(pause beat)*
- One more test. Feline, test one, nope, test two, and there's no file called nope. What appears, and what's the exit code?
- 4 s.
- Both real files are printed, and File not found, nope-dot-txt, goes to standard error. The exit code is one. The real cat does the same, in its own words.
- *On screen:* `$ lake exe feline test1.txt nope.txt test2.txt`; then standard output, standard error and the exit code, as three bands (`p3_feline`); then the real `cat`'s message from S0-1, in grey.
  ```text
  It's time to find a warm spot
  and curl up!
  ```
  ```text
  File not found: nope.txt
  ```

*Animation, slide S3-7*
- The tubes from S3-6 (callback): `test1.txt`, then a dashed outline where `nope.txt` would be, then `test2.txt`. Stillness: the question, the tubes, the ring.
- On "Both real files are printed", the first tube empties, the dashed outline passes nothing, and the third empties: two lines in the stdout band. On "goes to standard error", a thin side branch from the dashed outline carries the message into the stderr band.
- On "The exit code is one", the chip `exit 1` sets in rose. On "The real cat does the same", the grey `cat` message from S0-1 (callback) slides in beside the stderr band. End state: two lines, one message each, `exit 1`.

## S4. Shorter ways to say it (~2.4 min) *[2.5.1, 2.5.2]*

**S4.1: Nested actions**
- Several of feline's functions name an action's result, then use it once, straight away: standard out in dump, and file-Exists in file-Stream. There's a shorter way. Write the action in parentheses, with a left arrow in front. Lean lifts it out to the nearest enclosing do, executes it there, binds its result to a fresh name, and puts that name where the action was. These are called nested actions, and they save names that are used only once. The handle could go the same way, but that line would get long and hard to read. Sometimes a name helps.
- *On screen:* the two shorter functions (`p3_feline_nested`, which builds and prints exactly what `feline` did).
  ```lean
  partial def dump (stream : IO.FS.Stream) : IO Unit := do
    let buf ← stream.read bufsize
    if buf.isEmpty then
      pure ()
    else
      (← IO.getStdout).write buf
      dump stream
  ```
  ```lean
  def fileStream (filename : System.FilePath) : IO (Option IO.FS.Stream) := do
    if not (← filename.pathExists) then
      (← IO.getStderr).putStrLn s!"File not found: {filename}"
      pure none
    else
      let handle ← IO.FS.Handle.mk filename IO.FS.Mode.read
      pure (some (IO.FS.Stream.ofHandle handle))
  ```

*Animation, slide S4-1*
- `dump`'s two lines `let stdout ← IO.getStdout` and `stdout.write buf`. On "Write the action in parentheses", they merge: `IO.getStdout` slides down into the second line inside `(← … )`, and the first line closes up.
- On "Lean lifts it out", the reverse is shown as Lean's view (*illustration*): the `(← IO.getStdout)` floats up out of its line to a ghost line just above, `let ✝ ← IO.getStdout`, and a small marker `✝` drops into the hole it left. The ghost fades: you never see the fresh name.
- On "file-Exists in file-Stream", the same merge happens in `fileStream`'s first two lines, and `(← IO.getStderr)` in its third. On "Sometimes a name helps", the `let handle` line is ringed and left as it is. End state: the two shorter functions.

**S4.2: Same order, or not at all**
- A nested action is only shorthand for a statement of the surrounding do. Its effects still happen in the same order, and executing them is never mixed into evaluating an expression. That rules one thing out. Take two helpers. Get-Num-A prints A and returns five. Get-Num-B prints B and returns seven. This test wants zero if A's number is five, and B's number otherwise, with both as nested actions inside an if expression. If Lean allowed it, it would mean: run get-Num-A, run get-Num-B, and then choose. So B would run even when its number isn't needed. To prevent that confusion, Lean refuses: nested action, get-Num-B, must be nested inside a do expression.
- *On screen:* the helpers; `test` and the message (`p3_nested_if`); then what it would have meant, and its output `A`, `B`, `The answer is 0` (`p3_nested_order`).
  ```lean
  def getNumA : IO Nat := do
    (← IO.getStdout).putStrLn "A"
    pure 5

  def getNumB : IO Nat := do
    (← IO.getStdout).putStrLn "B"
    pure 7

  def test : IO Unit := do
    let a : Nat := if (← getNumA) == 5 then 0 else (← getNumB)
    (← IO.getStdout).putStrLn s!"The answer is {a}"
  ```
  ```text
  test.lean:10:50: error: Nested action `← getNumB` must be nested inside a `do` expression.
  ```
  ```lean
  def test : IO Unit := do
    let x ← getNumA
    let y ← getNumB
    let a : Nat := if x == 5 then 0 else y
    (← IO.getStdout).putStrLn s!"The answer is {a}"
  ```

*Animation, slide S4-2*
- `test`'s `let a` line large. On "run get-Num-A, run get-Num-B", both nested actions float up out of the `if`, as they would be lifted (callback to S4-1's ghost lines), and stack above the line as `let x ← getNumA` and `let y ← getNumB`; the `if` is left choosing between `0` and `y`.
- On "B would run even when its number isn't needed", the stacked lines run: `A` prints, then `B`, and `B` is ringed in rose; the choice then takes `0`, and `y`, never used, dims. This is the written-out version, which Lean does accept.
- On "Lean refuses", the stack drops back into the line, the `(← getNumB)` is underlined, and the "Lean says no" card types in. End state: the original line, its message, and the written-out version small beside it.

**S4.3: The if as a line** *(pause beat)*
- Here's the version Lean accepts. Now the if is a statement of its own in the do, so each branch gets a do of its own, and a nested action is lifted only to the top of its own branch. What does test-two print?
- 4 s.
- A, then The answer is zero. B is never printed. Its nested action belongs to the else branch, and the else branch doesn't run.
- *On screen:* `test2` (*for example*, `p3_nested_order`); then its output under `#eval`.
  ```lean
  def test2 : IO Unit := do
    if (← getNumA) == 5 then
      IO.println "The answer is 0"
    else
      IO.println s!"The answer is {← getNumB}"
  ```
  ```text
  A
  The answer is 0
  ```

*Animation, slide S4-3*
- `test2` alone; the ghost `do` after `then` and after `else` drawn faintly, as in S2-6 (callback). Stillness: only the question and the ring.
- On "A, then", `(← getNumA)` lifts to just above the `if`, the nearest `do`, and `A` prints. On "The answer is zero", the then-branch runs.
- On "belongs to the else branch", `(← getNumB)` is seen to lift only as far as the top of the else branch, inside its bracket; the whole branch dims, never entered, and nothing more prints. End state: two lines printed, the else branch dark.

**S4.4: Lines, or braces and semicolons**
- One more convenience. Do blocks are sensitive to whitespace: each action or let starts on its own line, and they all have the same indentation. Nearly all Lean is written that way. When you need control over the layout, or want two small actions on one line, a semicolon can replace a newline, and curly braces can replace the indentation. These three programs mean the same thing. They read the name with trim-ASCII, which trims spaces from both ends. Idiomatic Lean uses braces with do very rarely.
- *On screen:* the three programs side by side (`p3_layout`), each with the same output; *their comments are the source's*.
  ```lean
  -- This version uses only whitespace-sensitive layout
  def main : IO Unit := do
    let stdin ← IO.getStdin
    let stdout ← IO.getStdout

    stdout.putStrLn "How would you like to be addressed?"
    let name := (← stdin.getLine).trimAscii
    stdout.putStrLn s!"Hello, {name}!"
  ```
  ```lean
  -- This version is as explicit as possible
  def main : IO Unit := do {
    let stdin ← IO.getStdin;
    let stdout ← IO.getStdout;

    stdout.putStrLn "How would you like to be addressed?";
    let name := (← stdin.getLine).trimAscii;
    stdout.putStrLn s!"Hello, {name}!"
  }
  ```
  ```lean
  -- This version uses a semicolon to put two actions on the same line
  def main : IO Unit := do
    let stdin ← IO.getStdin; let stdout ← IO.getStdout

    stdout.putStrLn "How would you like to be addressed?"
    let name := (← stdin.getLine).trimAscii
    stdout.putStrLn s!"Hello, {name}!"
  ```

*Animation, slide S4-4*
- The first program alone. On "each action or let starts on its own line", `lines` (its only use) rules the code card like a lined notebook page: one horizontal rule under each statement, and a margin rule at the common indentation, every statement sitting on its line against the margin.
- On "a semicolon can replace a newline, and curly braces can replace the indentation", the second program slides in beside it; the ruling lifts off it as `{` and `}` and the five `;` light in its place.
- On "These three programs mean the same thing", the third program joins, with one rule removed where two actions share a line and a `;` sits there instead; under each, the same two output lines print. End state: three programs, three identical outputs.

## S5. Close (~1.2 min) *[2.6.3, 2.6.4]*

**S5.1: Partial, at a price**
- Lean treats programs as mathematical expressions, so every expression must have a value. That's why it checks that every match covers every case, and that every recursive function either works on smaller pieces or comes with a proof that it stops. Partial is the escape hatch, for programs like feline that handle data that may never end. It has a price. Types can be computed by functions, so the type checker sometimes runs code. It won't run a partial function, which could loop forever. And proofs can't look inside one. With an ordinary recursive length function, Lean checks by computing that the length of one, two, three is three. With a partial copy of the same function, it can't.
- *On screen:* `len` and `lenP` (*for example*, `p3_partial_proof`); both `#eval`s give `3`; the `rfl` for `len` is accepted; the one for `lenP` gives, *output trimmed*:
  ```lean
  def len : List Nat → Nat
    | [] => 0
    | _ :: xs => len xs + 1

  partial def lenP : List Nat → Nat
    | [] => 0
    | _ :: xs => lenP xs + 1

  example : len [1, 2, 3] = 3 := rfl
  example : lenP [1, 2, 3] = 3 := rfl
  ```
  ```text
  len.lean:13:32: error: Type mismatch
    rfl
  has type
    ?m.15 = ?m.15
  but is expected to have type
    lenP [1, 2, 3] = 3
  ```

*Animation, slide S5-1*
- The two definitions side by side, identical but for `partial` and the name. On "the length of one, two, three is three", under `len` a pane of glass is laid from `len [1, 2, 3]` across to `3`, resting on the definition's arms, which light as the computation unfolds through them; the pane holds, and `rfl` turns green.
- On "With a partial copy", the same pane is laid under `lenP`, but `lenP`'s body is drawn as a sealed block, opaque, with nothing for the pane to rest on. The pane sags and `shatter` (its only use) breaks it from the middle outward; the shards fall away, and the "Lean says no" card types in where it was.
- End state: `len` with its whole pane, `lenP` with its message. Both `#eval`s still read `3`: the program runs, only the proof can't see inside.

**S5.2: A bucket at a time**
- So that's a real program. Streams read a block at a time. Files opened as streams, and closed for you. Arguments in, and an exit code out. And one loop that's allowed never to end. All of it written as descriptions, and carried out by the run-time system, one bucket at a time.
- *On screen:* "streams · files · arguments and an exit code · one `partial` loop"; the line "A bucket at a time."

*Animation, slide S5-2*
- The well from S2-3 (callback), at evening. The bucket comes up, tips into the trough, and goes down again, once, at a slow, even pace; the trough's water runs off into a channel labelled *standard output*.
- On "Arguments in, and an exit code out", a small slate beside the well is chalked `exit 0`. On "allowed never to end", the bucket goes down again and the frame holds on the rope paying out. The closing line sets at the foot. End state: the well, the rope moving, *A bucket at a time.*

---

## Appendix A: Corrections and checks (Lean v4.36.0-rc2, compared with v4.33.0)
1. **`IO.println` is polymorphic now.** The source gives its type as `String → IO Unit`. `#check IO.println` prints `IO.println.{u_1} {α : Type u_1} [ToString α] (s : α) : IO Unit`: it prints anything with a `ToString` instance. At `String` it has the source's type, and `#check (IO.println : String → IO Unit)` is accepted (`p1_types`). The screen shows the annotated form (1·S2.3); the narration says "takes a string".
2. **`getStdin`, `getStdout`, `getStderr` and `pathExists` are `BaseIO` actions,** not `IO` ones (`p1_steps`, `p3_stream`, and `System.FilePath.pathExists : System.FilePath → BaseIO Bool`). The source calls them IO actions and introduces `BaseIO` only for `isTty`. A `BaseIO` action can be used wherever an `IO` action is expected. 1·S5.1 and 3·S2.5 say it in a clause.
3. **The world token is real, and verified.** The source says the token model "is a good description of how IO actions … are represented internally". `#print` gives `IO = EIO IO.Error`, `EIO ε α = EST ε IO.RealWorld α`, and `EST ε σ α = Void σ → EST.Out ε σ α`, whose two constructors (`ok`, `error`) each carry a `Void σ` back (`p1_world`; `EST.Out` checked by hand). Using `:=` for `stdin.getLine` makes Lean print the type `Void IO.RealWorld → EST.Out IO.Error IO.RealWorld String` (`p1_assign_mistake`), which 1·S4.4 uses. `Void σ` is an opaque type standing for the token; the video calls it "a world token" and doesn't name `Void`.
4. **`lake new`** also creates `README.md` and `.github/workflows/lean_action_ci.yml`, which the source doesn't list; they're shown dim, *also made* (2·S4.2). `lean-toolchain` holds `leanprover/lean4:v4.36.0-rc2` (v4.33.0 writes `leanprover/lean4:4.33.0`), and `.gitignore` holds `/.lake`. The folder is initialised as a Git repository, with no commit (`p2_greeting_new`). `lake init hi` in an existing folder makes the same set of files (`p2_lake_more`).
5. **Lake's build output.** v4.36.0-rc2 reports 11 jobs for `greeting`, 14 with `Greeting.Smile`, and 5 for `feline`; v4.33.0 reports 8, 10 and 4. The `✔ [n/m]` lines arrive in a different order from run to run (parallel jobs), so `check.py` sorts them and replaces times with `(T)`. The screen shows v4.36.0-rc2's numbers, with times as `…`.
6. **`lake build Greeting`** builds only the library, 6 jobs, and no binary (`p2_lake_more`), as the source says of non-default targets.
7. **`Greeting.Smile` is built although `Greeting.lean` doesn't import it,** because `Main` does (`p2_smile`). The source's wording ("additional module files may be added to the library") is right.
8. **`#eval` on actions.** It executes them and shows a non-`Unit` result (`rollDie` prints `rolling...` and shows `4`, *for example*); reading standard input gives an empty line even when standard input is piped from a file (`p2_eval`: `You typed: []`). That the editor re-runs an action whenever it rechecks a file is editor behaviour; it isn't observable from the command line, and is stated as the source states it.
9. **`#eval countdown 3`** is refused with ``could not synthesize a `Repr` or `ToString` instance for type`` `List (IO Unit)` (`p2_countdown`), added for 2·S3.1. (The earlier Lean videos showed the `String → String` version of this message with `ToExpr` in it; for `List (IO Unit)` Lean names only `Repr` and `ToString`.)
10. **Modules and namespaces.** `Greeting.Smile.happy` gives ``Unknown identifier `Greeting.Smile.happy` `` (`p2_smile_modname`, *for example*); Lake prints a long `trace:` line with the full compile command before it, trimmed. After `open Nat (toFloat)`, `succ` stays unknown (`p2_opennat`, *for example*); `#eval toFloat 3` gives `3.000000`.
11. **`feline`'s three runs** match the source exactly (`p3_feline`). With a missing file, standard output has both files, standard error has `File not found: nope.txt`, and the exit code is 1. In a terminal the stderr line would appear between the two files; the check captures the streams separately, so the screen shows them as separate bands rather than an interleaving. The real `cat` (macOS `/bin/cat`) prints `cat: nope.txt: No such file or directory` and also exits 1 (`p3_cat`).
12. **`lake new feline exe`** makes a `Main.lean` that prints `Hello, world!`; the source's `Hello, cats!` is what it says the file should contain "something like" after editing (`p3_feline_new`).
13. **Without `partial`,** `dump` gives ``fail to show termination for dump … Not considering parameter stream of dump: it is unchanged in the recursive calls … well-founded recursion cannot be used, `dump` does not take any (non-fixed) arguments`` (`p3_nopartial`). The source describes the requirement but doesn't print the message.
14. **`IO.FS.Stream`'s fields** are exactly the six the source lists (`p3_stream`).
15. **Tail calls, checked.** 2,000,000,000 bytes from `/dev/zero` pass through the built `feline` and all come out (`p3_feline`): at 20,480 bytes a read, at least 97,657 recursive calls, with no stack overflow. On `/dev/urandom`, `feline` keeps going until the program reading its output closes the pipe, then stops with `uncaught exception: resource vanished (error code: 32, broken pipe)` (`p3_feline`): the input really doesn't end. Neither message is on screen.
16. **Block sizes** for regular files: 30 then 0 for `test1.txt`; 20,480, 20,480, 10,240, then 0 for a 51,200-byte file (`p3_blocks`, *for example*). They set how full the bucket comes up in 3·S2-3.
17. **Branch scope:** a name made in an `else` branch, used after the `if`, gives ``Unknown identifier `stdout.flush` `` (`p3_if_scope`, *for example*): Lean reads the dotted name as one unknown identifier.
18. **`main`'s types:** `IO UInt32` sets the exit code (`exit 3`), `List String → IO UInt32` receives the arguments, and `IO Nat` gives ``error: `main` function must have type `(List String →)? IO (UInt32 | Unit | PUnit)` `` (`p3_main_types`). The message also allows `PUnit`, a more general form of `Unit`; the video doesn't mention it.
19. **Nested actions:** the message matches the print exactly (`p3_nested_if`); the written-out version prints `A`, `B`, `The answer is 0`; with the `if` as a statement, only `A` and `The answer is 0` (`p3_nested_order`), which confirms the summary's claim that nested actions lift to the nearest `do`, "which may be implicitly part of a branch".
20. **Layout:** the three programs run identically (`p3_layout`). They use `trimAscii`, which trims both ends, where `HelloName` uses `dropEndWhile` on the right only; 3·S4.4 says what `trimAscii` does.
21. **Partiality:** `rfl` proves `len [1, 2, 3] = 3`, and not the same for a `partial` copy (`p3_partial_proof`, *for example*), illustrating the source's "mathematical proofs are unable to inspect the definitions of partial functions".
22. **Claims not run:** that `feline` "cannot read more than once from a standard input that's associated with a terminal device" (needs a terminal); that a finalizer closes the descriptor when no references remain (not observable without tracing system calls); that `#eval` re-runs on recheck (editor). Each is stated as the source states it.
23. **v4.33.0 against v4.36.0-rc2:** every Lean message and program output is identical; only Lake's job counts and the `lean-toolchain` line differ.
24. **The source's pointer** to tail recursion being "described in more detail later in this book" is dropped; 3·S2.7 says what it is. A typo in the source ("more convenient that compiling") doesn't reach the screen.
25. **Added and run for the videos** (*for example*): `#eval 1 + 2`, `#eval Nat.succ 4`, `#check (Nat.succ)` (1·S0.1, S1.1); `Ada Lovelace` as a second name (1·S0.1); the two mistake programs (1·S4.4); `#eval s!"Hello, {"David"}!"` (1·S5.5); `#check twice (IO.println "shy")`, `#check (pure () : IO Unit)`; `rollDie`, `askName`; `#eval countdown 3`; `lake build Greeting`, `lake init`; `Greeting.Smile.happy`; `open Nat (toFloat)` with `succ 3`; the real `cat`; `Blocks.lean`; the two-billion-byte run and `/dev/urandom`; the scope error; `Exit3`, `Args`, `Wrong`; `test2`; `len` and `lenP`.
    - Not run, tagged *illustration*: *read notes.txt* (1·S3.1), the café, the worlds as circles (1·S3.5), `let ✝ ← IO.getStdout` (3·S4.1, Lean's lifted name isn't printable), `fd 3` (3·S3-2), the stream panel's *into a string* copy (3·S2-5).
26. **`check/check.py`:** 31 cases, each copied to a scratch folder and run there with `lean` and `lake` by full path; 31/31 match. `python3 check/check.py`, `--update` to re-record, `--out DIR` to write elsewhere; `FPL_TOOLCHAIN=…/bin` to point it at another toolchain (used once for v4.33.0). It removes each scratch copy, `.lake/` included, and leaves nothing running.

## Appendix B: Pronunciation (ElevenLabs)
Spoken forms follow the earlier Lean videos (`#eval` "hash-eval", `:=` "colon-equals", camelCase names hyphenated, `IO` "I-O"). The narration above is already written in these forms.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `#eval`, `#check`, `#print` | "hash-eval", "hash-check", "hash-print" | throughout |
| `IO`, `IO Unit`, `IO α` | "I-O", "I-O Unit", "I-O alpha" | throughout |
| `BaseIO` | "Base-I-O" | 1·S5.1, 3·S2.5 |
| `EIO`, `EST`, `IO.RealWorld` | "E-I-O", "E-S-T", "I-O-dot-Real-World" | 1·S3.6 |
| RTS | "the R-T-S" | 1·S3.4 |
| `lean --run Hello.lean` | "lean, dash-dash-run, Hello-dot-lean" | 1·S2.1 |
| `()` | "empty parentheses" | throughout |
| `IO.println` | "I-O-dot-print-line"; "print-line" after the first time | throughout |
| `IO.getStdin`, `stdin`, `stdout`, `stderr` | "I-O-dot-get-standard-in", "standard in", "standard out", "standard error" | 1·S5, 3 |
| `IO.FS.Stream` | "I-O-F-S-Stream" | 1·S5.1, 3·S2.5 |
| `putStrLn`, `getLine` | "put-string-line", "get-line" | 1·S5 |
| `dropEndWhile`, `Char.isWhitespace` | "drop-End-While", "Char-dot-is-Whitespace" | 1·S4–S5 |
| `s!` | "s-bang" | 1·S5.5 |
| `←` | "left arrow" | throughout |
| `Nat.succ`, `Nat.toFloat` | "Nat-dot-succ", "Nat-dot-to-Float" | 1·S1.1, 2·S5.3 |
| `nTimes`, `runActions`, `from5` | "en-times", "run-Actions", "from-five" | 2·S2–S3 |
| `englishGreeting` | "english-Greeting" | 2·S3.4 |
| `rollDie` | "roll-die" | 2·S2.3 |
| TOML, `lakefile.toml` | "TOML" (listen: should be "tom-ul"), "lakefile-dot-TOML" | 2·S4 |
| `lean-toolchain`, `.gitignore` | "lean-toolchain", "git-ignore" | 2·S4.2 |
| `defaultTargets` | "default-Targets" | 2·S4.5 |
| `Greeting.Basic`, `Greeting.Smile`, `Expression.happy` | "Greeting-dot-Basic", "Greeting-dot-Smile", "Expression-dot-happy" | 2·S4–S5 |
| `.lake/build/bin` | "dot-lake, slash build, slash bin" | 2·S4.4 |
| `/dev/random` | "slash-dev-slash-random" | 3·S2 |
| `bufsize`, `USize`, `size_t` | "buf-size", "U-size", "size-T" | 3·S2.2 |
| POSIX | "POSIX" (listen: "pozz-icks") | 3·S2.5, S3.1 |
| `fileStream`, `pathExists`, `fileExists` | "file-Stream", "path-Exists", "file-Exists" | 3·S3–S4 |
| `IO.FS.Handle.mk`, `IO.FS.Stream.ofHandle` | "Handle-dot-m-k", "Stream-dot-of-Handle" | 3·S3.1 |
| `System.FilePath` | "File-Path" | 3·S3.3 |
| `UInt32` | "U-int-thirty-two" | 3·S3.5 |
| `argc`, `argv` | "arg-C", "arg-V" | 3·S3.5 |
| `int main(void)` | "int main of void" | 3·S3.5 |
| `getNumA`, `getNumB`, `test2` | "get-Num-A", "get-Num-B", "test-two" | 3·S4.2–S4.3 |
| `trimAscii` | "trim-ASCII" (listen: "trim-ask-ee") | 3·S4.4 |
| `nope.txt` | "nope-dot-txt" | 3·S3.7 |
| `partial`, `dump`, `process`, `feline`, `cat` | as words | 3 |

- Avoid *parse* (heard as "pass"): Part 2 says "reads the command line" for the source's "parsing command lines".
- Answers never open with a bare "No." (the voice has read it as "Number"); they open "It doesn't".
- Code names that start a sentence are capitalised in the script so the voice treats them as words ("Dump is marked partial", "Countdown takes a number"); no sentence opens with a bare keyword (`do`, `let`, `if`, `partial`, `open`, `import`).
- Error codes and line numbers on screen are shown, not read.

## Appendix C: Build plan
- **Projects:** three Remotion projects, `part1/video`, `part2/video`, `part3/video`, each copied from the Lean series kit in `products/everything-evaluates/part4/video` (`kit.tsx`, `lean.tsx`, `chrome.tsx`, `fx.tsx`, `lib.tsx`); remove the copy's `node_modules/.cache`. `lean.tsx` says it is shared and not edited per part, but its `KW` set lacks `import` (`partial`, `do` and `open` are there): add `import` in all three copies identically, and check that `←`, `·`, `⟨` and `⟩` take the default colour.
- **New components:**
  - All parts: **the terminal card** (stdout, stderr band, typed input in gold, exit chip). Build it once and copy it byte for byte.
  - Part 1: the launch site (pad, gantry, rocket, fence and clipboard, a sky that can change colour); the coins; the café in cross-section (hatch, slips); the two rings; the worlds chain; the binding-arc column; the ratchet.
  - Part 2: the launch control room (countdown clock, sequence board with clips, window onto the pad); the dial; the three run-frames; the folder card with turning file cards; the lakefile brackets and flags; the name shelf.
  - Part 3: the well (stone, windlass, rope, bucket, trough, channel); the byte strip; the stream panel (S2-5, S3-1); the two-lane fork; the arguments row with the exit chip; the drum panel for `cylinder`; the three-row `main` panel; the lined page.
- **JS devices.** Install per `JS_ANIMATION_CAPABILITIES.md` §2 into each part's own `node_modules` (don't add to the shared link): Part 1 needs `@remotion/three`, three, `@react-three/fiber`, drei, d3, `@dimforge/rapier3d-compat`; Part 2 needs matter-js, d3, roughjs; Part 3 needs matter-js, `@dimforge/rapier3d-compat`, three, `@remotion/three`. Render with `--gl=angle`. Use the kit's `useS()` for time, bake all physics, seed all randomness.
  - **`TextGeometry` letters (1·S2-3):** `TextGeometry` from `three/examples/jsm/geometries/TextGeometry` with a typeface JSON made from JetBrains Mono (convert once with facetype.js; keep the JSON in the project); one mesh per character so they can rise in turn; hold the render until the font is loaded (`delayRender`). `toneMapped={false}` on the gold material.
  - **World token (1·S3-6):** a `CylinderGeometry` coin with a `MeshStandardMaterial` brass (metalness about 0.8); the globe and numeral are a canvas texture (`textTexture`), redrawn per token. Plates are flat code cards (`textTexture`). Ghosts: the same mesh at opacity 0.25.
  - **Binding arcs (1·S4-3):** D3 computes, from the real code text, the line of each binder and of every later use (a whole-word match of the name), then a path per pair (`d3.linkVertical` turned into a right-margin arc). Draw with `strokeDashoffset`.
  - **Ratchet (1·S5-1):** a Rapier wheel on a revolute joint with a motor that's given one tooth's angle per executed statement on its cue; the pawl a second body on its own revolute joint with a spring. Bake from the cue list; the counter reads from the cue list, not from the wheel's angle. Freeze it in the half-turn during S5-3's wait.
  - **Catapult (2·S2-2):** Matter.js arm as a rectangle on a pinned constraint, a counterweight, a latch as a static body removed on the cue; two launches, the second after a reset to the latched state. The number of launches comes from the code's two `action` lines.
  - **Force graph (2·S4-3, S5-1):** `forceSimulation` with `forceLink` (the import edges from the real files), `forceManyBody`, `forceCenter`; baked; the fourth node added on S5-1's cue and the simulation continued from the last baked frame.
  - **Hachure progress (2·S4-4):** `rough.generator()` rectangles, `fillStyle: 'hachure'`, seed fixed, drawn on with `strokeDashoffset`; eleven cells, from the build's `(11 jobs)`.
  - **Bucket scoop (3·S2-3, S2-4):** Matter.js pellets as small circles; the bucket a compound body on a rope of constraints from a fixed drum point; each trip lifts at most a set count of pellets (the rest are removed on contact, so capacity is exact) and the fill per trip comes from `check/expected/p3_blocks.txt`. For S2-4, refill the well continuously from the bottom.
  - **Descriptor on threads (3·S3-2):** a Rapier body hung by three rope joints from fixed anchors; remove one joint per cue; bake. Draw the threads as thin lines from anchor to body.
  - **Tube streams (3·S3-6, S3-7):** a `CatmullRomCurve3` per input, `TubeGeometry` with a transmission material; capsules placed by `getPointAt(t)` from the frame; the splice in S3-6 is a new curve set made on the cue. Lines printed come from `p3_feline`.
- **Effect notes:**
  - `rainFall` masked to the small window only (1·S0-1).
  - `scanlines` on the terminal card only, one sweep (1·S2-1).
  - `blur` on the dining-room layer only, behind the hatch; the kitchen stays sharp (1·S3-2).
  - `paper` on the slips' layer only (1·S3-3).
  - `lightLeak` on a copy layer at reduced opacity behind a soft mask from the terminal's edge (it fills its rectangle at full strength) (1·S5-3).
  - `contrast` pushes away from mid-grey: start the `IO` signatures a shade above mid-grey (#8a8f99) and `Nat.succ` a shade below (#7a7f89) (2·S2-1).
  - `tvSignalOff` only blends into colour bars: use it on the small monitor's layer, animated from 0 to 1 (2·S2-3).
  - `pageTurn` on the page card only (2·S3-3).
  - `duotone`: two passes, gold pair then teal pair, cross-faded; text stays at least 4.5:1 (2·S5-2).
  - `linearProgressiveBlur` along the strip's length, strongest at the far end (3·S2-2).
  - `whiteNoise` masked to the well's shaft (3·S2-4).
  - `cylinder` on the code panel only; the text must stay readable at the drum's front (3·S2-7).
  - `lines` draws its own rules: mask it to the first code card and set its spacing to the code's line height (3·S4-4).
  - `shatter` on the pane's layer only (3·S5-1).
- **Values:** every output on a terminal or code card comes from `check/expected/*.txt`; nothing is typed by hand.
- **JS device ledger rows,** ready to paste into `JS_ANIMATION_CAPABILITIES.md` §11:

| Video | Devices | What they stood for |
|---|---|---|
| Describe, Then Do (Functional Programming in Lean, "Hello, World!" part 1: launch site; the café drawn as content), outline 2026-12-19 | three.js `TextGeometry` letters (seed); three.js world token (new); D3 binding arcs (new); Rapier revolute ratchet (seed) | TextGeometry `IO.println "Hello, world!"` evaluated to a flat card, its letters rising as solids into the terminal only when executed; world token one brass token taken and handed on by each IO primitive, the used ones left as ghosts, the last dropped back to the operating system; binding arcs each `let` in a `do` block arcing to every later statement that uses its name; ratchet one notch per executed statement of the greeting program, none for the `:=` line, held mid-turn while `getLine` waits |
| Run It Later (Functional Programming in Lean, "Hello, World!" part 2: launch site), outline 2026-12-19 | Matter.js catapult (seed); D3 force graph with `forceLink` (seed); Rough.js hachure progress (seed) | catapult an IO action held loaded and passed to `twice`, firing two lines into the terminal only when run; force graph modules pulled together by their imports, a new module joining when `Main` imports it; hachure progress Lake's eleven build jobs filling in as each line prints |
| A Bucket at a Time (Functional Programming in Lean, "Hello, World!" part 3: village well), outline 2026-12-19 | Matter.js bucket scoop (new); Rapier descriptor on threads (new); three.js `TubeGeometry` streams (seed) | bucket scoop `dump` lifting at most one block per trip (full, full, part-full, then empty), and a spring that never runs dry for `/dev/random`; descriptor on threads a file descriptor held up by one thread per live reference to its handle, falling closed when the last is cut; tube streams each input a tube of blocks, joined end to end into standard output, standard input spliced in for `-` |

- **Heavy-effect ledger rows,** ready to paste into `REMOTION_GUIDE.md` §11:

| Video | Heavy effects used |
|---|---|
| Describe, Then Do (Functional Programming in Lean, "Hello, World!" part 1) *(planned)* | `blur`, `lightLeak`, `paper`, `rainFall`, `scanlines` |
| Run It Later (Functional Programming in Lean, "Hello, World!" part 2) *(planned)* | `contrast`, `duotone`, `pageTurn`, `tvSignalOff` |
| A Bucket at a Time (Functional Programming in Lean, "Hello, World!" part 3) *(planned)* | `cylinder`, `linearProgressiveBlur`, `lines`, `shatter`, `whiteNoise` |

## Appendix D: Decisions and cuts
1. **Three parts, not two.** The proposed two-part split puts running a program, the café, the world token, `do`, the step-by-step trace *and* actions as values into one video: drafted that way, Part 1 came to about thirty beats and over fifteen minutes, past the 14-minute ceiling, with the second part as long again. So:
   - Part 1 keeps the source's first two pages up to the trace: what an action is, why, and `do` executed statement by statement.
   - Part 2 takes "IO Actions as Values" (`twice`, `nTimes`, `countdown`, `runActions`, the evaluation trace, the source's stepping problem as a pause) together with `#eval` on actions, which the source only explains in its conveniences page but uses from `twice` on; then "Starting a Project", which follows naturally from "a program you run later".
   - Part 3 is the `cat` worked example and the conveniences that rewrite it (nested actions on `dump` and `fileStream`, `getNumA`/`getNumB`, layout), ending on the summary's partiality.
2. **Effects five, four, five.** The chapter's pool has fourteen effects; three videos can't each use six without one effect being used twice, which the brief forbids. Part 2 takes four because its Lake half is mostly code and file trees, where a heavy effect would be decoration.
3. **Nested actions are taught on `feline`, as in the source,** so they sit in Part 3; Part 2 doesn't preview them. The flexible-layout programs use nested actions on the greeting program, which Part 3 introduces with one clause (it's in Part 1, but Part 3 can't assume that).
4. **The source's exercises:** the stepping problem (`englishGreeting`) is Part 2's first pause; the `--help` extension for `feline` is left out.
5. **Pauses chosen** so each is answerable from the beat before: Part 1's `:=` mistake (the compiler's answer shows the world token, tying the two halves of the video together) and `dropEndWhile`; Part 2's `englishGreeting` and selective `open`; Part 3's missing file and the `if` that's a statement.
6. **`IO.RealWorld` on screen.** The source says the token model describes the implementation; Lean's own `#print` shows it, so 1·S3.6 follows the definitions for one sentence, and the pause in S4.4 lands on the same type. `Void` is not explained.
7. **Small asides cut:** "it's better to type them in by hand" (2.4); the comparison of a package to `nuget` (npm and Rust crates are kept); the list of what a Lean-format lakefile can hold besides TOML's (external libraries, custom targets, scripts), kept only as "the configuration can be written in Lean itself"; "Lean is written in itself" kept as the compiler that reads files; that `pure ()` in `runActions` is there "only" for the base case is kept.
8. **Worlds.** A launch site serves Parts 1 and 2, because the source's own countdown ends in *Blast off!* and a flight plan is a description that does nothing until it's carried out; a village well serves Part 3, because `dump` is a bucket that goes down until it comes up empty. Both are new (grepped).
9. **JS devices.** All six seeds are used (two in Part 1, three in Part 2, one in Part 3), with four new devices. Part 1 has four devices, Parts 2 and 3 three each.
10. **The ratchet** has appeared before as a drawn illustration (a multi-step reduction in *Nothing But Functions*; the ferris-wheel booth in the RTIC videos). Here it is a Rapier mechanism, and it counts executions, not evaluation steps: the point of 1·S5-3 is that it doesn't move on the `:=` line.
11. **Cuts if long, in order:**
    - Part 1: S3.4 (fold the run-time system into S3.3's last sentence); S2.2's coins; S5.4's lead-in example; S3.5's last sentence.
    - Part 2: S4.1 (open S4.2 with "Lean's build tool is Lake"); S2.4's last two sentences; S6.1's last sentence.
    - Part 3: S3.4 (one sentence into S3.3); S2.5's last sentence; S4.4's `trimAscii` sentence; S2.1's sentence about terminals.

    Each list saves about a minute.

## Appendix E: Coverage of the source

| Source heading | Topic | Where |
|---|---|---|
| 2 (opening) | Lean has a batch compiler, build system and package manager; programs that interact with the world against evaluation | 1·S0.1, 1·S3.1, 2·S4.1 |
| 2.1 Running a Program | `Hello.lean`, `lean --run` | 1·S2.1 |
| 2.1.1 Anatomy of a Greeting | `main : IO Unit`; no arrows, not a function; `Unit`, `void`, zero bits; `IO α`, exceptions, side effects; evaluation against execution; `IO.println : String → IO Unit` | 1·S2.2, 1·S2.3 |
| 2.1.2 Functional Programming vs Effects | same expression, same result; the contradiction; the café; cook = Lean, counter worker = RTS, notes = IO actions, replies = values; proofs and no hidden coupling; RTS in C invokes `main`; inside and outside views | 1·S3.1–S3.4 |
| 2.1.3 Real-World Functional Programming | the world as an argument; time travel, end of the world; abstraction; the token; passed to the OS at the end; `do` composes primitives | 1·S3.5, 1·S3.6, 1·S4.1 |
| 2.1.4 Combining IO Actions | `HelloName.lean`; the session; `do` and its statements; the SQL comparison; `let` scope in `do`; `←` against `:=`; `IO α` to `α`; why `getStdin` is an action; `dropEndWhile`; interpolation | 1·S4.1–S4.4, 1·S5.1 |
| 2.2 Step By Step, 2.2.1 Standard IO | executing `let ← `: evaluate, then execute; `IO.FS.Stream` | 1·S5.1 |
| 2.2.2 Asking a Question | an expression as a statement; `putStrLn`'s type; accessor notation; `getLine`; waiting; `"David\n"`; `:=` only evaluated; `dropEndWhile` and its two examples | 1·S5.2–S5.4 |
| 2.2.3 Greeting the User | interpolation, evaluate then execute | 1·S5.5 |
| 2.2.4 IO Actions as Values | why separate (effects explicit; actions mentioned without running); `twice`; `nTimes`, `pure`; `countdown`, `from5.length`; `runActions`; `main`; the evaluation trace and the base case | 2·S0.1, 2·S2.1, S2.2, S2.4, 2·S3.1–S3.3 |
| 2.2.5 Exercise | `englishGreeting` | 2·S3.4 (pause) |
| 2.3 Starting a Project | ahead-of-time compiling; Lake = Lean Make; TOML or Lean configuration | 2·S4.1 |
| 2.3.1 First steps | `lake new greeting`; the four files; Git, `.gitignore`; logic in libraries, `Main` as a wrapper; `lake init`; `Basic.lean`, `Greeting.lean`, `Main.lean`; dots are folders; `lake build`, `.lake/build/bin`, `lake exe` | 2·S4.2–S4.4 |
| 2.3.2 Lakefiles | package, like npm or a crate; the three items; one package, many libraries, executables, dependencies; naming convention; Lean-format extras (cut to one clause); targets, `defaultTargets`, building a named target | 2·S4.1, 2·S4.5 |
| 2.3.3 Libraries and Imports | modules; root file; `Greeting/Smile.lean`; `open Expression`; modules aren't namespaces; `import` against `open`; `open Nat (toFloat)` | 2·S5.1–S5.3 |
| 2.4 Worked Example: `cat` | what `cat` does; `feline`'s simplifications; the terminal limitation | 3·S0.1, 3·S2.1 |
| 2.4.1 Getting Started | one file; `lake new feline`, removing the library, or `lake new feline exe`; `lake build` | 3·S2.1 |
| 2.4.2 Concatenating Streams | infinite streams, not character by character, blocks; `bufsize`, `USize`, `size_t` | 3·S2.2 |
| 2.4.2.1 Streams | `dump`; `partial` and why, its cost; `IO.FS.Stream` as a structure; `BaseIO`; why the standard streams are actions; a `while` loop; `if` in `do` gets its own `do`, branch scope; tail recursion, a jump; `fileStream`; handles, finalizer, `ofHandle` | 3·S2.3–S2.7, 3·S3.1, 3·S3.2 |
| 2.4.2.2 Handling Input | `process`; the exit code; three cases; `match` in `do`; `⟨filename⟩`; structural recursion | 3·S3.3, 3·S3.4 |
| 2.4.2.3 Main | three types of `main`, and C's equivalents; `feline`'s `main` | 3·S3.5, 3·S3.6 |
| 2.4.3 Meow! | the three test runs | 3·S3.6, 3·S3.7 |
| 2.4.4 Exercise | `--help` | left out |
| 2.5.1 Nested Actions | names used once; lifting to the nearest `do`, a fresh name; `dump` and `fileStream` rewritten; sometimes a name helps; same order, not mixed into evaluation; not from an `if` expression; `getNumA`, `getNumB`, the equivalent program, the error | 3·S4.1–S4.3 |
| 2.5.2 Flexible Layouts for `do` | whitespace-sensitive; semicolons and braces; the three versions; braces are rare | 3·S4.4 |
| 2.5.3 Running IO Actions With `#eval` | `#eval` executes actions; `Unit` shows nothing, others are shown; `runActions (countdown 3)`; limits: empty standard input, re-execution | 2·S2.2, 2·S2.3, 2·S3.1 |
| 2.6.1 Evaluation vs Execution | summary: side effects, `IO`, `pure`, the world model, the three types of `main` | 1·S6.1, 2·S6.1, 3·S3.5 |
| 2.6.2 `do` Notation | summary: statements, `←`, `:=`; branches get `do`; nested actions | 1·S6.1, 3·S2.6, 3·S4 |
| 2.6.3 Compiling and Running Programs | summary: `lean --run`, packages, `lake new`, `lake init`, `lake build` | 2·S6.1, 3·S1.1 |
| 2.6.4 Partiality | every expression has a value; exhaustive matches, termination; `partial` as an escape hatch; not run by the type checker; invisible to proofs | 3·S2.4, 3·S5.1 |

**Left out:** the `--help` exercise; the advice to type the examples by hand; `nuget`; the Lean-format lakefile's list of extras (one clause kept); the pointer to tail recursion later in the source.

## Appendix F: Device ledger

**Grepped before writing** (`products/*/OUTLINE.md`, `products/*/part*/OUTLINE.md`): "launch site", "launch control", "flight plan", "mission control" (none; a rocket appears only as a single object in *Convenience First*, *Not a Computer*, *Purpose-Built*, *Chip to Grip* 5, *Who Owns This* 3, and a Why3 slide mentions a launch pad); "well" as a place, "windlass", "village well" (none); "relay" and "baton" (many: avoided, the world token is a token, not a baton); "ratchet" (drawn illustrations in *Nothing But Functions* and the RTIC videos; see Appendix D.10); "catapult" (only as a dictionary word in an earlier outline); "door closes" (a Rust scope-end door: the finalizer is threads and a falling tag instead); 3D letters (only `Flow` along a curve in *Send It Once*); "arc diagram", "world token", "scoop", "hachure" as progress (K01 fills were used for range coverage in *Every Let Is a Pattern*; here the hachure is a progress bar, as seeded). The earlier Lean videos' devices (Appendix F of each `everything-evaluates/partN/OUTLINE.md`) were read in full; none is repeated.

**Part 1:**
- S0-1: one `3` re-stamped unchanged; two different greetings; **`rainFall`** beyond a window onto the launch site.
- S0-2: the title typed onto a flight plan; a rocket that doesn't launch.
- S1-1: a type parting at its arrow into *takes* and *gives*.
- S2-1: **`scanlines`** sweeping a real terminal.
- S2-2: a scanning bar that finds no arrow; a coin with two faces and a coin with `()` on both.
- S2-3: **three.js `TextGeometry` letters** rising off an action's card only when executed.
- S3-1: one expression splitting to two answers, a question mark at the split.
- S3-2: the café in cross-section; **`blur`** on everything beyond the hatch.
- S3-3: **`paper`**: the cook's note as an action, the reply as a value.
- S3-4: a calm core and a busy outer ring.
- S3-5: a chain of numbered worlds; time travel and the end of the world struck out.
- S3-6: **three.js world token** handed along four primitives.
- S4-1: the program typing in; a session.
- S4-2: a rule from `do` down the statements; *let* and *action* markers.
- S4-3: **D3 binding arcs**.
- S4-4: the error's last line lifted out, the token beside it (callback to S3-6; pause).
- S5-1: **Rapier ratchet**, one notch per executed statement.
- S5-2: `stdout.` sliding into the first argument (ratchet callback).
- S5-3: **`lightLeak`** as the typed line arrives; the ratchet held, then still on `:=` (callback).
- S5-4: a caret walking in from the right (pause).
- S5-5: `{name}` filled; five notches marked on the program (ratchet callback).
- S6-1: slips becoming the five executed statements, stacked into `main` (callbacks to S3-3, S5-1).
- S6-2: the same flight plan under a changing sky (callback to S0-2).

**Part 2:**
- S0-1: an action card moved round while the terminal stays empty.
- S0-2: a dark countdown clock and a launch sequence board.
- S1-1: *evaluate* and *execute* columns down the greeting program.
- S2-1: **`contrast`** separating `IO` signatures from a pure one.
- S2-2: **Matter.js catapult**, held loaded, fired twice.
- S2-3: rollDie's two replies; **`tvSignalOff`** on standard input; *rechecked* flashes.
- S2-4: a dial counting down to `pure ()`.
- S3-1: six actions clipped on the sequence board under a dark clock; the tally.
- S3-2: two definitions' arms joined; the board folded into one card; the clock running down and the rocket lifting.
- S3-3: one card rewritten in place with a step counter; **`pageTurn`** to execution.
- S3-4: an action set aside at the margin, then run (pause).
- S4-1: three frames of growing size, the files moving into the biggest.
- S4-2: a folder card whose files turn over as they're named.
- S4-3: **D3 force graph with `forceLink`**, modules pulled together by imports.
- S4-4: **Rough.js hachure progress**, eleven build cells.
- S4-5: lakefile brackets and target flags, an arrow swung to a named target.
- S5-1: a fourth module joining the graph (callback to S4-3).
- S5-2: **`duotone`**: the project in module tones, then namespace tones.
- S5-3: one name stepping out of a shelf of names (pause).
- S6-1: three small callbacks (S2-2, S3-1, S5-1) and the page headings from S3-3; a package outline.
- S6-2: the same six cards clipped for another day; the clock lit at `T−5` (callback to S0-2).

**Part 3:**
- S0-1: the real `cat` in grey, a missing file as a dashed card.
- S0-2: a village well, the title on the windlass post.
- S1-1: three statements and three command chips.
- S2-1: `cat`'s option flags tipping over; a lakefile with an empty library outline.
- S2-2: a byte strip under **`linearProgressiveBlur`**; a 20480 window.
- S2-3: **Matter.js bucket scoop**.
- S2-4: **`whiteNoise`**, a spring that never stops (scoop callback).
- S2-5: a six-row stream panel, swapped for a copy.
- S2-6: ghost `do`s after `then` and `else`; a thread stopped at the branch's bracket.
- S2-7: **`cylinder`**, `dump` wrapped round a drum; a turn counter.
- S3-1: a two-lane fork, `none` and `some`; the stream panel filled from a handle (callback to S2-5).
- S3-2: **Rapier descriptor on threads**.
- S3-3: name cards walking into arms; an exit chip carried and changed once.
- S3-4: a shrinking list with a tick beside an unchanging stream (callback to S2-7).
- S3-5: three rows of `main` types, the message laid over them.
- S3-6: **three.js `TubeGeometry` streams**, joined in series, standard input spliced in.
- S3-7: the tubes with a dashed gap and a side branch to stderr (callback to S3-6, S0-1; pause).
- S4-1: two lines merging into a nested action; Lean's lifted line as a ghost with `✝`.
- S4-2: both nested actions floating out of an `if`, `B` ringed.
- S4-3: a nested action lifted only to the top of its branch (callback to S2-6; pause).
- S4-4: **`lines`**, the code card ruled like a lined page; the ruling replaced by braces and semicolons.
- S5-1: a pane of glass from `len [1, 2, 3]` to `3`; **`shatter`** on the pane laid over a sealed `lenP`.
- S5-2: the well at evening, the bucket going down again (callback to S2-3).

**Words to listen for when voicing:** "TOML" (should be "tom-ul", not spelled); "POSIX"; "trim-ASCII"; "I-O" (two letters, not "eye-oh" run together, nor "Io"); "E-S-T" and "E-I-O"; "en-times" (should be the letter n); "U-size"; "size-T"; "arg-C", "arg-V"; "R-T-S"; "Handle-dot-m-k"; "nope-dot-txt"; "Ada Lovelace" read as a name; "slash-dev-slash-random"; "ninety-seven thousand"; "twenty times one thousand and twenty-four" read as written; "s-bang"; "Bonjour" (French). Answers open "It doesn't", never "No.".
