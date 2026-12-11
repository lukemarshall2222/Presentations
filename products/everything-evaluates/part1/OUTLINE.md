# Everything Evaluates
### Lean from its first line: evaluation step by step, types as tags, definitions and one-argument functions, and types that are values too
*An explainer for the Introduction and the opening of "Getting to Know Lean" (sections 1.1 Evaluating Expressions, 1.2 Types and 1.3 Functions and Definitions, with 1.3.1 Defining Functions and 1.3.2 Defining Types) of D. T. Christiansen, Functional Programming in Lean (built from github.com/leanprover/fp-lean, commit 5c905a9, Lean v4.36.0-rc2; HTML in `material/fp-lean/`). Section tags like *[§1.2]* are production notes only.*

A rendered video (Remotion, 1920×1080) of 32 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 32 files `F01.mp3` … `F32.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line (the old deck's "Programming in Lean · video 1 of 4" and its subtitle "programming in Lean, from the ground up" are gone), no "Part 1", no "as we saw". The screen never says "the book", "the chapter", "the author(s)", "this section" or a section number. The recorded voice refers only to "this video" (F02, F03) and once ahead within it (F15, "again in a few minutes", which S4-5 answers); nothing it says points outside the video (Appendix D).
- **No people beyond what the recorded voice already names.** The voice names one person, Haskell Curry (F26); the screen names him only there, in a caption. Microsoft Research and the Lean FRO are said (F03) but not shown. Anything drawn is a utensil, a jar, a card or a diagram, never a figure: no cooks, no hands.
- **Forward references are dropped** on screen. The source's pointers to later material (Hello, World!, batch mode, type classes) are not shown; the voice says none of them.
- **Lean code and outputs are exact.** Every Lean line, `#eval` result, `#check` reply and error message on screen is the one the old deck showed, checked against Lean v4.36.0-rc2 when the series was built (Appendix A). Nothing is re-run and no new Lean output is invented. Long messages are cut to their key lines, the cut shown with "…". Arithmetic that is not Lean (`2 × (3 + 1)`, `(1 + 2) * 5 ⇒ 15`, the C value) is drawn as a caption, never in the code card. Anything drawn that is not from the source is labelled on screen: *illustration* for the kitchen pictures, *sketch* for other languages' syntax and the terminal, *for example* for invented values.
- **The voiceover is fixed.** Same 32 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (8.48 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "evaluates." (23.28 s)*). Nothing is scheduled past a scene's recorded end.
- **Two pause beats** (S2.9 and S4.6, frames F16 and F27), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; during the gap the question stays still, only the ring moves, and nothing else is drawn in the top-right corner while the ring is up.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-1 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: a sub-expression reducing to its value, a type tag pressed onto a value, a name standing for its definition, an argument filling one place of a function and leaving the rest waiting, a label Lean can or cannot see through. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below (the Lean code card, the reduction ladder, the type tag, the recipe card, the countdown ring) and the callbacks named as callbacks (S4-5 answers S2-8's half-filled card; S6-1 brings back S0-2's menu card with small pictures from S2-1, S3-2, S4-5 and S5-3; S6-2 brings back S0-1's first line).
  - The metaphor world of this video is **a kitchen**: a pan that reduces a sauce, a measuring jug, a kitchen scale, mise en place, a utensil drawer, labelled jars on a pantry shelf, an egg tray, a kitchen timer, a pasta roller, recipe cards annotated in pencil, a table laid for guests, a conversion chart inside a cupboard door, dough that rises over its bowl, a menu. Plain code motion (a term reducing, a reply appearing in the infoview, a type line losing an arrow) needs no world. Nothing is borrowed from the worlds of the other videos made from this material (a carpenter's workshop, a shipping port, a print shop) or from earlier remakes (clockwork and tools; plugs, sockets and crates; the puzzle table; the railway).
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, shelf of lidded boxes, claim tickets, plate dispenser or *VERIFIED* stamp; no hoppers in series or gears for currying; no argument dropping into the holes of a β-step; no prompt exchange with a type chip docking before the value; no binding tower of plates; no Y-joint of pipes for `if`. ✓ and ✗ appear small, beside a result; they are never a slide's main idea.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `exposure` (S1-3): the kitchen's dark corners brought up to full light: in Lean nothing happens out of sight;
    - `fractalNoise` (S2-1): steam off a pan while an expression reduces, stopping when only a value is left;
    - `liquidContours` (S2-2): the liquid in a jug that is emptied and refilled: a variable as a box you overwrite;
    - `dotGrid` (S3-1): the field of memory cells behind a jar, for a type's first job, how a value is stored;
    - `skew` (S4-5): `Nat → Nat → Nat` leaning to the right as its brackets fall on the right-hand pair: the arrows group to the right;
    - `cornerPin` (S5-1): the `Str` label peeled back by its corner, in perspective, to show `String` underneath.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D hinges, two camera moves). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ for evaluation steps, never ⟹; 1/2, never ½. Lean's own `→` stays as Lean prints it.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 16:19.1 of recorded speech (979.1 s over 32 frames), about **16:40** with ~0.65 s per scene for tails and gaps. 7 sections, 32 slides. |
| **Assumed audience** | A programmer who knows variables, loops, functions and data structures in an everyday language (Python, Java, C#, JavaScript) but has not used a functional language. No Haskell, OCaml or mathematics beyond school arithmetic. |
| **Thesis** | In Lean a program is an expression, and running it means evaluating it: replacing pieces by their values until only a value is left, as in arithmetic. Names are given values once and never changed, so equals can always be swapped for equals. Every expression has a type, checked before anything runs. Functions are defined with the same `def`, are called by substituting their arguments, and take one argument at a time. Types are values too: they can be named, and Lean sees through a name only when it is told to. |
| **One-line answer** | Write an expression; Lean tells you its value, and its type before that. |

**Terminology (all already in the recorded voiceover; each is said once, where it first appears):**
- **Theorem prover; dependent type theory;** the four words **strict, pure, functional, dependent types**; **side effect**.
- **elan, lake, lean,** the editor plugin; the **infoview** (the panel where Lean's answers appear); **REPL**.
- **Expression, value, evaluation;** **`#eval`**; **function application** (a space, not brackets); **conditional expression** (`if … then … else …`).
- **Type,** type annotation `(e : T)`, **`Nat`** (natural numbers, no largest, subtraction stops at zero), **`Int`**; **`#check`**; **type mismatch**.
- **`def`, `:=`** (defining) versus `=` (equality); **function type** `Nat → Nat`, ASCII `->`; **signature** versus type; **currying**.
- **`Type`,** a type defined with `def`; **numeral** (number literal) and its lookup; **`abbrev`**; **reducible**.

### Notation on screen
- **Code is real and short,** in JetBrains Mono with ligatures off, coloured token by token as in the old deck's Lean kit: keywords (`def`, `abbrev`, `if`, `then`, `else`) lilac; string and number literals gold; commands (`#eval`, `#check`) blue; capitalised names (`Nat`, `Int`, `String`, `Type`, `List`) teal; everything else paper-white. At most 6 lines in a panel (S4-2).
- **Evaluation steps** use ⇒ between rungs of the ladder, never ⟹; arithmetic captions use × (`2 × (3 + 1)`) and Lean code uses `*`.
- **Function types** are written with Lean's `→`; `->` appears once, as the ASCII spelling (S4-4).
- **Lean's replies** are shown exactly as the infoview prints them: strings with their quotes (`"Hello, Lean!"`), `#check` replies as `expression : type`.
- **Large numbers:** the C value `4294967295` is written as one mono number, as the old deck did.
- **Never more than ~3 lines of prose** beside a code card. Lists build one item at a time.

### Visual language
- **Ground and type,** from the Remotion kit (`products/every-time-round/video/src/kit.tsx`): near-black ground #16181d, panels #1f232b, text #f3efe6, dim text #a3a9b6; Figtree for words, JetBrains Mono for code.
- **The series' colour roles** (from the old outline's visual language), at the kit's hex values:
  - **values** gold #ffbf5e (numbers, strings, the result of each rung);
  - **types** teal #5ec4b6 (type tags, `Nat`, `Int`, `String`, `Type`); the old storyboard's teal #5fd3e0 is replaced by the kit's;
  - **constructors and keywords** lilac #b39dff (`def`, `abbrev`, `if … then … else`);
  - **functions and commands** blue #6aa9ff (`#eval`, `#check`, a function's name when it is the subject);
  - **errors** rose #ff6b6b (the "Lean says no" state, ✗);
  - **checked answers** green #5fd99a (✓, the slide's takeaway line);
  - **unknowns and other languages** grey, slate #9aa3b5 (`x = ?`, the C and Python sketches, the terminal).
  - The countdown ring is the kit's amber (#ffbf5e, the same hex as gold); it appears only in the top-right corner and only during the two pauses, so it is never read as a value.
- **The kitchen is drawn flat,** in thin paper-white line art on the dark ground, with fills only where a colour role says so (a gold value in a jar, a teal label). No people, no hands: things slide, tip and drop on their own.
- **The ground stays calm.** Panels are rounded cards; the camera moves only where a slide's animation says so (S1-1, S3-2).

### Recurring elements
1. **The Lean code card.** One look for all Lean: a dark editor panel with a tab *Main.lean* on the left, and the **infoview** on its right, where each reply sets level with the line that asked for it. Its **"Lean says no" state**: the infoview takes a rose edge, shows the message cut to its key lines (cuts marked "…"), and a one-line plain reading in sans under it. First drawn in S0-1; in nearly every slide with code.
2. **The reduction ladder.** An expression on one rung; the sub-expression about to be replaced glows gold, sinks into its value, and the next rung sets below with ⇒. First drawn in S2-1; also in S2-4, S2-6, S2-7, S4-3 and (small) S0-2 and S6-1.
3. **The type tag.** A small teal label, `: Nat`, pressed onto a value as onto a jar. First pressed on in S3-2; read in S3-4; also in S3-3, S5-1 and S6-1.
4. **The recipe card.** A function drawn as a card: its name at the head, *needs* (each argument with its type), *makes* (the result type) and *method* (the body). First drawn half-filled in S2-8, laid out fully in S4-2, annotated in S4-3, and handing back a smaller card in S4-5.
5. **The countdown ring.** Amber, top-right, empties over exactly 4 s with a soft tick on 4, 3, 2, 1 and a small chime when it closes; only during the two `<gap 4>` pauses (S2.9, S4.6).

### Running examples (all from the source, as the old deck showed them)
- `#eval 1 + 2` ⇒ `3` (S0, S1, S6).
- `String.append`: `"Hello, " "Lean!"`, the great oak tree, "it is no", and the missing-argument message (S1.5, S2).
- `add1`, `maximum`, `spaceBetween` (S4), with `joinStringsWith` for the second pause.
- `Str`, `NaturalNumber`, `N` (S5).

### Pause beats (4 s countdown ring each)
1. **S2.9, two ways to nest.** `String.append "A" (String.append "B" "C")` and `String.append (String.append "A" "B") "C"`. *What does each one evaluate to?* *(Both `"ABC"`: the grouping changed, the value didn't. Then `if 3 == 4 then "equal" else "not equal"` ⇒ `"not equal"`.)*
2. **S4.6, one argument in.** `joinStringsWith : String → String → String → String`. *What is the type of `joinStringsWith ": "`?* *(`String → String → String`: one argument used up, two to go.)*

---

## S0. Cold open (~0.9 min) *[Introduction; §1 opening]*

**S0.1: One line, one value**
- One line of Lean in the code card, and its answer in the infoview:
  ```lean
  #eval 1 + 2
  ```
  The infoview: `3`.
- The whole idea of Lean as a programming language: write an expression, and Lean tells you its value.
- No list of instructions run in order, no variables changing behind your back: just expressions and their values. Everything evaluates.

*Voiceover (recorded, F01, 24.32 s; cues s1 4.96 · s2 8.48):*
> Here's a single line of Lean. Hash-eval, one plus two. {s1} And right beside it, Lean answers: three. {s2} That's the whole idea of Lean as a programming language. You write an expression, and Lean tells you its value. No list of instructions to run in order, and no variables changing behind your back. Just expressions, and their values. Everything evaluates.

*Animation, slide S0-1 · One line, one value*
- On "line" (0.80 s) the Lean code card (recurring 1) sets in, centre-left, empty but for its tab *Main.lean*. On "Hash-eval," (1.76 s) `#eval` types in, blue; on "one" (3.52 s) `1 + 2` follows, gold numerals.
- s1 (4.96 s): on "beside" (5.48 s) the infoview opens on the card's right; on "three." (7.52 s) a gold `3` sets in it, level with the line.
- **The device: a long method card torn away.** s2 (8.48 s): on "expression," (12.40 s) a caption under the card, *Write an expression.*; on "value." (14.32 s) its second line, *Lean tells you its value.* On "instructions" (16.12 s) a grey method card pins up to the left (*sketch*): numbered steps `1. set x to 0`, `2. add 1 to x`, `3. print x`; on "variables" (17.92 s) its `x` flickers 0, 1, 2.
- On "back." (19.44 s) the method card tears along its top edge and drops out of frame. On "Everything" (22.72 s) only the code card and its `3` remain; on "evaluates." (23.28 s) the `3` brightens once and holds.

**S0.2: Title and road map**
- The title, *Everything Evaluates*, and the subtitle *Expressions, types and functions in Lean*. No series line.
- Four stops: evaluation, step by step (gold); types, which every expression has before it is evaluated (teal); definitions and functions, each taking exactly one argument (blue); types are values too (lilac).

*Voiceover (recorded, F02, 27.60 s; cues s1 3.12 · s2 10.96 · s3 15.52 · s4 22.96):*
> This video builds up from that one line. {s1} First, evaluation: how Lean finds the value of an expression, step by step, the way you'd work out arithmetic. {s2} Then types, which every expression has before it can be evaluated. {s3} Then definitions and functions, including the surprising fact that every Lean function takes exactly one argument. {s4} And finally, a twist: in Lean, types are values too.

*Animation, slide S0-2 · Title and road map*
- On "video" (0.32 s) the title sets large, centred; on "line." (2.16 s) the subtitle under it, dim.
- **The device: a menu card, its four courses written in as they are said** (*illustration*). s1 (3.12 s): the title lifts to the head of a tall card and a thin double rule draws under it. On "evaluation:" (3.92 s) course 1, *Evaluation*, gold; on "step" (7.84 s) a tiny garnish beside it, `2 × 4 ⇒ 8`.
- s2 (10.96 s): on "types," (11.36 s) course 2, *Types*, teal, with a tiny `: Nat` beside it.
- s3 (15.52 s): on "definitions" (15.84 s) course 3, *Definitions and functions*, blue; on "one" (21.68 s) a small note under it, *one argument each*.
- s4 (22.96 s): on "twist:" (24.00 s) course 4, *Types are values too*, lilac. On "values" (26.48 s) courses 2–4 dim and course 1 takes a small gold dot: where the video starts.

---

## S1. What Lean is, and how you talk to it (~2.6 min) *[Introduction; §1 opening]*

**S1.1: Two doors into one language**
- Lean began as an interactive theorem prover: a tool for writing mathematical proofs and having a computer check every step.
- It is built on dependent type theory, in which programs and proofs are made of the same stuff, so Lean is also a programming language; it is largely written in Lean.
- Two doors into Lean; this video goes through the programs door.

*Voiceover (recorded, F03, 32.88 s; cues s1 13.28 · s2 28.16):*
> Lean began life as a theorem prover: a tool for writing mathematical proofs, and having a computer check every step. It was first developed at Microsoft Research, and is now developed at the Lean F-R-O. {s1} It's built on a logic called dependent type theory, and in that logic, programs and proofs are made of the same stuff. So Lean is also a programming language, and a serious one: Lean is largely written in Lean itself. {s2} There are two doors into Lean, then. This video goes through the programs door.

*Animation, slide S1-1 · Two doors into one language*
- On "theorem" (1.44 s) a slate panel *Lean*, captioned *an interactive theorem prover*; on "proofs," (4.48 s) a short column of three proof lines sets beside it (*illustration*); on "every" (6.56 s) each takes a small green ✓, top to bottom. The organisations named next are not drawn (Appendix D).
- **The device: one kitchen, two doors, one pantry** (*illustration*). s1 (13.28 s): on "logic" (14.00 s) the panel opens into a floor plan, a pantry shelf along its back wall labelled *dependent type theory*, teal. On "programs" (17.96 s) a swing door in the left wall, *programs*, blue; on "proofs" (18.48 s) one in the right wall, *proofs*, green; on "same" (19.72 s) a dotted path runs from the one pantry to both doors.
- On "programming" (22.24 s) the programs door brightens; on "largely" (25.64 s) a caption under the plan: *Lean is largely written in Lean*.
- s2 (28.16 s): on "doors" (28.72 s) both doors outline once. On "programs" (31.96 s) the programs door swings open on a CSS 3D hinge and the camera pushes a little towards it; the proofs door stays shut and dims.

**S1.2: Four words for Lean**
- As a programming language, Lean is described by four words.
- **Strict:** a function's arguments are worked out first, before its body runs. **Pure:** a program can't quietly change memory, send an email or delete a file.
- **Functional:** functions are values like any other, and running a program works like evaluating a mathematical expression. **Dependent types:** types can contain programs, and programs can compute types.

*Voiceover (recorded, F04, 34.56 s; cues s1 4.48 · s2 12.40 · s3 19.52 · s4 26.72):*
> As a programming language, Lean is described with four words. {s1} Strict: when you call a function, its arguments are worked out first, before the body runs, just as in most languages. {s2} Pure: a program can't quietly change memory, or send an email, or delete a file. {s3} Functional: functions are values like any other, and running a program works like evaluating a mathematical expression. {s4} And dependent types, the most unusual of the four: types can contain programs, and programs can compute types.

*Animation, slide S1-2 · Four words for Lean*
- **The device: mise en place, four ramekins filled as their words are said** (*illustration*). On "four" (3.04 s) four empty ramekins are set out in a row.
- s1 (4.48 s): on "Strict:" (4.48 s) ramekin 1 takes its word; on "arguments" (7.28 s) two small gold chips drop into it, already prepared; on "body" (9.48 s) a pan outline beside it lights only now, after they are in: *arguments first*.
- s2 (12.40 s): on "Pure:" (12.40 s) ramekin 2, green; on "quietly" (14.40 s) its gloss, *nothing changes quietly*. (The effects themselves are the next slide's.)
- s3 (19.52 s): on "Functional:" (19.52 s) ramekin 3, blue; on "values" (21.20 s) a blue function chip `f` drops in among gold value chips, the same size as they are.
- s4 (26.72 s): on "dependent" (27.44 s) ramekin 4, teal; on "programs," (31.92 s) a teal type chip opens a crack to show a small gold expression inside it; on "compute" (33.68 s) an arrow from a gold expression back to a teal chip.

**S1.3: Pure: unless the type says so**
- In most languages any function call might write to a file, send a message over the network or update a database: side effects.
- In Lean, evaluating an expression can't do any of that on the quiet. A program can still do those things, but only when its type says so.
- A function whose type says nothing about effects just computes a value, and can be trusted to do only that.

*Voiceover (recorded, F05, 30.80 s; cues s1 14.48 · s2 19.20):*
> Pure deserves a closer look, because it shapes everything else. In most languages, any function call might write to a file, send a message over the network, or update a database. Those are called side effects. {s1} In Lean, evaluating an expression can't do any of that on the quiet. {s2} A Lean program can still do those things, but only when its type says so. A function whose type says nothing about effects just computes a value, and you can trust it to do only that.

*Animation, slide S1-3 · Pure: unless the type says so*
- On "languages," (5.44 s) a grey function card (*illustration*) sits in the middle of a dim kitchen, its corners in shadow.
- **The device: the kitchen's dark corners brought into the light. `exposure`, the video's only one.** On "file," (7.92 s) a file icon appears in the left-hand shadow, a thin line running to it from the card; on "network," (9.52 s) an envelope, top right; on "database." (10.96 s) a database, bottom right. On "side" (13.04 s) a rose caption, *side effects*.
- s1 (14.48 s): on "evaluating" (15.52 s) `exposure` lifts the whole frame over about two seconds until no corner is left in shadow; by "quiet." (18.24 s) the effect is off, and each icon takes a rose ✗ and its thin line is cut.
- s2 (19.20 s): on "type" (22.72 s) a teal label clips to the card's head, *its type says so*, and the three icons return, dim, drawn inside the label's outline: declared, not hidden. On "nothing" (25.68 s) a second card beside it, labelled only `Nat → Nat` (*for example*), with no icons near it; on "value," (27.76 s) a gold value slides out of it; on "trust" (28.96 s) a green caption, *it does only that*.

**S1.4: Four tools**
- **elan** installs Lean and switches between its versions (like rustup); **lake** builds projects and fetches their dependencies (like cargo or make).
- **lean** checks and compiles files, usually run for you; an **editor plugin** (VS Code, Emacs) shows what Lean has to say as you type.

*Voiceover (recorded, F06, 25.12 s; cues s1 3.28 · s2 14.48):*
> To work in Lean, you'll meet four tools. {s1} Ee-lan installs Lean and switches between its versions, the way rust-up does for Rust. And Lake builds projects and fetches their dependencies, like cargo or make. {s2} Lean itself checks and compiles files, though you'll rarely run it by hand. And an editor plugin, for V-S Code or Emacs, shows you what Lean has to say as you type.

*Animation, slide S1-4 · Four tools*
- **The device: a utensil drawer, each compartment filled as its tool is named** (*illustration*). On "four" (1.84 s) a drawer slides out toward the viewer, four empty compartments.
- s1 (3.28 s): on "Ee-lan" (3.28 s) compartment 1 takes a blue chip `elan`; on "versions," (6.08 s) its gloss, *installs and switches Lean versions*; on "rust-up" (7.20 s) grey, *like rustup*. On "Lake" (9.28 s) compartment 2, `lake`; on "dependencies," (11.84 s) *builds projects, fetches dependencies*; on "cargo" (12.72 s) grey, *like cargo or make*.
- s2 (14.48 s): on "Lean" (14.48 s) compartment 3, `lean`, *checks and compiles files*; on "rarely" (17.72 s) grey, *usually run for you*. On "editor" (19.68 s) compartment 4, *editor plugin*; on "V-S" (20.88 s) grey, *VS Code, Emacs*; on "shows" (22.72 s) its gloss, *shows Lean's feedback as you type*.

**S1.5: The editor is the REPL**
- Many languages give you a REPL: a prompt where you type an expression and the answer prints underneath.
- Lean puts that loop inside your editor: write `#eval` in front of any expression, and the answer appears beside the code, in the infoview; it updates as you type.
  ```lean
  #eval 1 + 2
  #eval String.append "Hello, " "Lean!"
  ```
  The infoview: `3` and `"Hello, Lean!"`.
- Unicode such as α and arrows: type a backslash and a name; `\alpha` becomes α.

*Voiceover (recorded, F07, 34.16 s; cues s1 6.56 · s2 21.92):*
> Many languages give you a repple: a prompt where you type an expression, and the answer prints underneath. {s1} Lean puts that loop inside your editor instead. You write hash-eval in front of any expression in your file, and the answer appears beside your code, in a panel called the infoview. Change the code, and the answer updates as you type. {s2} One practical tip. Lean code uses symbols like the Greek letter alpha, and arrows. To type one, write a backslash followed by its name: backslash alpha becomes alpha.

*Animation, slide S1-5 · The editor is the REPL*
- On "repple:" (1.36 s) a grey terminal panel, *a REPL* (*sketch*), with `> 1 + 2`; on "underneath." (5.36 s) `3` prints under it and a fresh `> _` below.
- **The device: the answer turning from underneath to beside.** s1 (6.56 s): on "editor" (8.64 s) the code card (recurring 1) slides in at left, and the terminal turns a quarter-turn about its left edge to stand at the card's right side: it is now the infoview. On "hash-eval" (10.56 s) `#eval 1 + 2` types into the card; on "beside" (14.72 s) `3` sets in the infoview, level with its line; on "infoview." (17.04 s) the panel's label, *infoview*.
- On "Change" (18.32 s) a second line types in, `#eval String.append "Hello, " "Lean!"`; on "updates" (19.92 s) its answer appears level with it.
- s2 (21.92 s): a tip strip along the bottom. On "alpha," (26.00 s) a large `α` at its right; on "backslash" (29.12 s) `\alpha` types in at its left, mono; on "becomes" (32.72 s) the six characters fold together into one `α`; on "alpha." (33.44 s) the strip's caption, *a backslash and a name*.

---

## S2. Evaluation: programs are expressions (~4.6 min) *[§1.1]*

**S2.1: Evaluation is arithmetic**
- Evaluating means finding an expression's value, as in arithmetic: 2 × (3 + 1) ⇒ 2 × 4 ⇒ 8. A value can't be simplified any further.
- An expression with a variable, `x + 1`, can't be finished until the value of `x` is known.
- In Lean, programs are expressions, and running a program means evaluating it.

*Voiceover (recorded, F08, 33.20 s; cues s1 8.08 · s2 12.32 · s3 19.44):*
> So what does evaluating mean? It's what you already do with arithmetic. Take two times, three plus one. {s1} First, three plus one is replaced by its value, four. {s2} Then two times four becomes eight. Eight can't be simplified any further. It's a value, and you're done. {s3} If an expression contains a variable, like x plus one, you can't finish until you know what x is. In Lean, programs are expressions, and running a program means evaluating it, exactly like this.

*Animation, slide S2-1 · Evaluation is arithmetic*
- On "Take" (5.12 s) `2 × (3 + 1)` sets large on the first rung of the reduction ladder (recurring 2), sitting in the outline of a wide pan (*illustration*); on "three" (6.64 s) `(3 + 1)` glows gold.
- **The device: a sauce reduced in the pan. `fractalNoise`, the video's only one.** s1 (8.08 s): on "replaced" (9.92 s) steam rises off the pan, a soft drifting `fractalNoise` texture masked to a column above it; on "four." (11.44 s) `(3 + 1)` sinks into `4` and the next rung sets, `⇒ 2 × 4`.
- s2 (12.32 s): on "times" (12.96 s) `2 × 4` glows; on "eight." (14.24 s) `⇒ 8`, gold. On "further." (16.64 s) the steam thins and stops: nothing is left to reduce. On "value," (17.80 s) the `8` takes a small tag, *value*.
- s3 (19.44 s): on "variable," (20.80 s) a second, cold pan to the right holds `x + 1`; on "x" (22.08 s) a grey `x = ?` chip hangs from its `x`; on "know" (24.80 s) the caption *can't finish until x has a value*. On "programs" (27.56 s) a banner across the bottom: *running a program means evaluating it*.

**S2.2: Names are labels, not boxes**
- In most languages a program is a list of instructions carried out in order, and a variable is a box in memory: put one in, overwrite it with two, and along the way perhaps save a file or send a request. Those extra actions are side effects.
- In Lean, once a name has a value it is never reassigned, and evaluating an expression has no side effects at all.
  ```lean
  def x : Nat := 1
  ```
- A Lean name isn't a box you can refill; it's a label stuck on a value.

*Voiceover (recorded, F09, 34.08 s; cues s1 7.76 · s2 19.28 · s3 28.72):*
> In most languages, a program is a list of instructions carried out in order, and a variable is a box in memory. {s1} You put one in the box, then later overwrite it with two, and along the way the program might save a file or send a request. Those extra actions are the side effects. {s2} Lean works the way mathematics does. Once a name has a value, it's never reassigned, and evaluating an expression has no side effects at all. {s3} So a Lean name isn't a box you can refill. It's a label stuck on a value.

*Animation, slide S2-2 · Names are labels, not boxes*
- Two panels. On "most" (0.24 s) the left one, grey, *most languages* (*sketch*): `x = 1`, `x = 2`, `save(x)`. On "box" (6.24 s) a measuring jug is drawn beside them, `x` lettered on its side (*illustration*).
- **The device: a jug emptied and refilled. `liquidContours`, the video's only one.** s1 (7.76 s): on "one" (8.08 s) liquid fills the jug to a mark `1`; on "overwrite" (9.92 s) it tips out and refills to a mark `2`, `liquidContours` rippling across the liquid while it sloshes, settling by "way" (12.08 s). On "file" (13.76 s) a drip runs from the jug's spout to a file icon, rose; on "side" (17.52 s) the caption *side effect*.
- s2 (19.28 s): the right panel, *Lean*. On "mathematics" (20.16 s) the code card holds `def x : Nat := 1`; on "value," (22.88 s) a gold value tile `1` sets under it; on "reassigned," (23.84 s) a dashed `2` drifts toward the tile and fades before it touches; on "effects" (27.44 s) green, *never reassigned · no side effects*.
- s3 (28.72 s): on "label" (32.56 s) a paper tag lettered `x` is tied to the tile's corner; on "value." (33.84 s) a banner under both panels: *names are labels, not boxes*.

**S2.3: Swap equals for equals**
- `10 - (2 + 2)` is 6. `(2 + 2)`, `(3 + 1)` and plain `4` all have the same value, so any one can be swapped in for another and the whole still comes out as 6.
- In Lean this is always true, however big the program: nothing else is going on behind the scenes, so each piece can be understood on its own.

*Voiceover (recorded, F10, 32.00 s; cues s1 6.72 · s2 12.16 · s3 18.00):*
> This gives you a powerful guarantee. Look at ten minus, two plus two. It's six. {s1} Two plus two, three plus one, and plain four all have the same value. {s2} So you can swap any one of them in for another, and the whole expression still comes out as six. {s3} In Lean that's always true, however big the program. Replacing an expression with another one of the same value never changes the result, because nothing else is going on behind the scenes. You can understand each piece on its own.

*Animation, slide S2-3 · Swap equals for equals*
- On "ten" (3.20 s) `10 - (2 + 2)` sets at left; on "six." (5.76 s) `⇒ 6`, gold.
- **The device: three ingredients on a kitchen scale, one reading** (*illustration*). s1 (6.72 s): a kitchen scale stands at right with a blank display. On "Two" (6.72 s) a bowl marked `(2 + 2)` sets on its pan and the display reads `4`; on "three" (7.96 s) it is swapped for a bowl marked `(3 + 1)`: still `4`; on "four" (9.60 s) for a bare `4`: still `4`. On "same" (10.88 s) the three bowls stand in a row in front of the scale, a gold `4` on each.
- s2 (12.16 s): on "swap" (12.64 s) the `(2 + 2)` in the left expression slides out and the `(3 + 1)` bowl's contents slide in, a new row; on "another," (14.20 s) a third row with `4`; on "six." (16.96 s) each row's `⇒ 6` turns green, unmoved.
- s3 (18.00 s): on "behind" (28.08 s) a dim caption, *nothing else going on*; on "piece" (30.72 s) each sub-expression of `10 - (3 + 1)` takes its own thin outline, one at a time.

**S2.4: #eval, and the order of operations**
- To ask Lean for a value, write `#eval` in front of an expression:
  ```lean
  #eval 1 + 2 * 5
  ```
  The infoview: `11`.
- The usual order of operations: multiplication first, so `2 * 5` is 10 and `1 + 10` is 11. Not 15; for the addition first, add parentheses: (1 + 2) * 5 ⇒ 15.

*Voiceover (recorded, F11, 27.04 s; cues s1 9.20 · s2 11.44 · s3 20.88):*
> To ask Lean for a value, write hash-eval in front of an expression. Hash-eval, one plus two times five. {s1} Lean replies: eleven. {s2} The usual order of operations applies. Multiplication comes first, so two times five is ten, and one plus ten is eleven. {s3} Not fifteen. If you want the addition first, you add parentheses, just as you would on paper.

*Animation, slide S2-4 · #eval, and the order of operations*
- On "hash-eval" (2.56 s) the code card sets in; on "Hash-eval," (5.36 s) `#eval` types in; on "one" (6.72 s) `1 + 2 * 5` follows.
- s1 (9.20 s): on "eleven." (10.40 s) `11` in the infoview.
- **The device: the tighter operator pulls its numbers close.** s2 (11.44 s): a copy of `1 + 2 * 5` drops onto the reduction ladder (recurring 2) under the card. On "Multiplication" (14.16 s) the spaces round `*` close up, so `2*5` sits tight as one block while `1 +` stays apart; on "ten," (17.76 s) the block sinks into `10`, rung `⇒ 1 + 10`; on "eleven." (20.04 s) `⇒ 11`.
- s3 (20.88 s): on "fifteen." (21.20 s) a grey `15` appears beside the `11` and is struck through, rose. On "parentheses," (24.48 s) a caption line (arithmetic, not the code card): brackets close round `1 + 2`, and this time it is the `+` that pulls tight, `(1 + 2) * 5 ⇒ 15`; on "paper." (26.40 s) dim, *brackets first, when you want them*.

**S2.5: A space means "apply"**
- Most languages write a function, then its arguments in brackets separated by commas. Lean writes the function, a space, then the arguments, separated by spaces:
  ```lean
  #eval String.append "Hello, " "Lean!"
  ```
  The infoview: `"Hello, Lean!"`.

*Voiceover (recorded, F12, 30.88 s; cues s1 11.04 · s2 15.28 · s3 28.40):*
> Calling a function is the most common thing a program does, so Lean keeps it short. Most languages write the function, then its arguments in brackets, separated by commas. {s1} Lean just writes the function, then a space, then the argument. {s2} So to join two strings, you don't write String-dot-append, open bracket, the two strings, close bracket. You write String-dot-append, then the first string, then the second, separated by spaces. {s3} And Lean answers: Hello, Lean!

*Animation, slide S2-5 · A space means "apply"*
- On "Most" (5.52 s) grey `f(x, y)` sets large, *most languages* (*sketch*); on "brackets," (8.40 s) its brackets light; on "commas." (9.92 s) its comma.
- **The device: a bench scraper sweeps the brackets off the board** (*illustration*). s1 (11.04 s): on "function," (12.08 s) a steel bench scraper slides in from the left, flat along the line; on "space," (13.04 s) it sweeps through: brackets and comma tumble off the board's edge like crumbs, and the letters close up to `f x y`; on "argument." (14.08 s) the caption *Lean: a space means apply*.
- s2 (15.28 s): on "String-dot-append," (17.76 s) a grey line, `String.append("Hello, ", "Lean!")`, labelled *not Lean*; on "bracket." (21.28 s) it is struck through. On "String-dot-append," (22.80 s) the code card with `#eval String.append "Hello, " "Lean!"`; on "first" (24.48 s) the first string underlines; on "second," (25.68 s) the second.
- s3 (28.40 s): on "answers:" (28.96 s) the infoview opens; on "Hello," (30.00 s) the reply sets in it, gold.

**S2.6: Calls inside calls**
- Brackets come back when an argument is itself a call. Without them, `String.append "great " String.append "oak " "tree"` hands the first `String.append` four arguments where it expects two.
- With brackets, the inner call is a single argument, evaluated first:
  ```lean
  String.append "great " (String.append "oak " "tree")
  ```
  ⇒ `String.append "great " "oak tree"` ⇒ `"great oak tree"`.
- The same rule as arithmetic, where the brackets in (1 + 2) * 5 go first.

*Voiceover (recorded, F13, 28.88 s; cues s1 4.24 · s2 12.96 · s3 19.32):*
> Brackets come back when an argument is itself a function call. {s1} Leave them out, and Lean reads the second String-dot-append as just another argument to the first one: four arguments, where it expects two. {s2} With brackets, the inner call is a single argument. Lean finds its value first, oak tree, {s3} and then appends that to great, giving great oak tree. It's the same rule as in arithmetic, where the brackets in one plus two, times five, go first.

*Animation, slide S2-6 · Calls inside calls*
- On "argument" (1.60 s) `String.append` sets at the head of a ladder rung, two dashed rings under it, *two arguments*.
- **The device: a bowl inside a bowl** (*illustration*). s1 (4.24 s): on "Leave" (4.24 s) the bracket-less line sets, its edge rose; on "second" (6.16 s) its second `String.append` lights. On "four" (10.16 s) its four would-be arguments drop as four loose items, numbered 1–4, toward the two rings: two land, two roll off the counter, rose. On "two." (11.92 s) caption *four arguments? it takes two*.
- s2 (12.96 s): on "brackets," (13.20 s) the bracketed line replaces it, and the inner call is drawn inside a small bowl; on "single" (14.96 s) the small bowl drops into the second ring as one item. On "first," (17.60 s) the small bowl glows gold (the ladder's redex, recurring 2); on "oak" (18.36 s) it sinks into `"oak tree"`: rung `⇒ String.append "great " "oak tree"`.
- s3 (19.32 s): on "great," (20.48 s) the outer call glows; on "giving" (21.20 s) `⇒ "great oak tree"`. On "arithmetic," (24.24 s) a dim caption, *like (1 + 2) * 5: brackets first*.

**S2.7: "if" is an expression**
- Many languages have an `if` statement (which instructions to run) and a conditional expression (C's `?:`). Lean has only the expression, `if … then … else …`; its job is to produce a value.
- The ladder:
  ```lean
  String.append "it is " (if 1 > 2 then "yes" else "no")
  ```
  ⇒ `String.append "it is " (if false then "yes" else "no")` ⇒ `String.append "it is " "no"` ⇒ `"it is no"`.

*Voiceover (recorded, F14, 33.76 s; cues s1 11.68 · s2 21.04 · s3 25.84 · s4 31.28):*
> Many languages have two kinds of conditional. An if statement, which decides which instructions to run, and a conditional expression, like the question-mark-colon operator in C. {s1} Lean has only the expression: if, then, else. Its whole job is to produce a value. Here's one, inside a string append. {s2} First the condition: one is greater than two, which is false. {s3} With a false condition, the whole if becomes its else branch: the string no. {s4} And appending gives: it is no.

*Animation, slide S2-7 · "if" is an expression*
- On "if" (3.20 s) grey, *statement* (*sketch*): `if (c) { … } else { … }`; on "conditional" (7.04 s) grey, *expression*: `c ? a : b`; on "C." (10.72 s) both take a small label, *C*.
- s1 (11.68 s): on "only" (12.40 s) the statement sketch is struck and fades; on "if," (13.76 s) `if c then a else b` sets in Lean colours; on "value." (17.52 s) a gold slot opens under it, *one value*. On "append." (20.08 s) the ladder's first rung sets.
- **The device: two pans on two burners** (*illustration*). s2 (21.04 s): on "condition:" (21.80 s) `1 > 2` glows, and the two branches sit in two small pans over two lit burners, `then` on the left, `else` on the right; on "false." (24.80 s) the rung `⇒ … (if false then "yes" else "no")` sets.
- s3 (25.84 s): on "false" (26.08 s) the `then` burner goes out and its pan slides back; on "else" (28.84 s) the `else` pan tips its string into the slot. On the word "no." (30.48 s) the rung `⇒ String.append "it is " "no"`.
- s4 (31.28 s): on "gives:" (32.00 s) the last rung, `⇒ "it is no"`, gold.

**S2.8: Lean says no: a missing argument**
- Leave out the last argument:
  ```lean
  #eval String.append "it is "
  ```
  Lean says no:
  ```
  Could not synthesize a `ToExpr`, `Repr`, or `ToString` instance for type
    String → String
  ```
- A function given only some of its arguments doesn't fail: it becomes a new function, waiting for the rest. And a function isn't something Lean can print.

*Voiceover (recorded, F15, 27.12 s; cues s1 5.60 · s2 12.48):*
> Now leave out the last argument. Hash-eval, String-dot-append, it is. {s1} Lean says no, with a long message about not being able to display a value of type String arrow String. {s2} Here's what it means. A function given only some of its arguments doesn't fail. It becomes a new function, still waiting for the rest. And a function isn't something Lean can print. You'll meet these half-fed functions again in a few minutes.

*Animation, slide S2-8 · Lean says no: a missing argument*
- On "last" (0.80 s) the code card; on "Hash-eval," (2.08 s) `#eval String.append "it is "` types in, and the cursor waits at the end of the line.
- s1 (5.60 s): on "no," (6.24 s) the infoview turns to its "Lean says no" state (recurring 1): rose edge, the message's three lines; on "String" (10.40 s) `String → String` underlines; its plain reading, *Lean can't print a function*.
- **The device: an empty plate at the pass** (*illustration*). s2 (12.48 s): on "function" (14.28 s) `String.append` is drawn under the card as a recipe card (recurring 4, first drawn here), two *needs* lines, the first filled with `"it is "`; on "waiting" (19.44 s) the second line stays a dashed blank with a grey "?".
- On "print." (23.04 s) beside the card an empty plate slides onto the pass, and stays empty: *a value can be served; a recipe still waiting can't*. On "half-fed" (24.56 s) the card's blank line pulses once.

**S2.9: Your turn: two ways to nest** *(pause beat 1)*
- Two expressions that nest `String.append` in different ways:
  ```lean
  String.append "A" (String.append "B" "C")
  String.append (String.append "A" "B") "C"
  ```
- Question: what does each one evaluate to? Answer: both `"ABC"`. The grouping changed; the value didn't.
- One more: `if 3 == 4 then "equal" else "not equal"` ⇒ `"not equal"`, since three isn't four.

*Voiceover (recorded, F16, 30.98 s; cues s1 6.96 · s2 12.90 · s3 19.94; pause 8.91–12.90):*
> Time to try one yourself. Here are two expressions that nest String-dot-append in different ways. {s1} What does each one evaluate to? `<gap 4>` {s2} Both give the same value: the string A B C. The grouping changed, but the value didn't. {s3} And one more, quickly. If three equals four, then equal, else not equal. Three isn't four, so the answer is the else branch: not equal.

*Animation, slide S2-9 · Your turn: two ways to nest*
- On "two" (2.48 s) the two lines set, one above the other; on "nest" (3.60 s) the inner call of each is ringed in thin gold: on the right in the first line, on the left in the second.
- s1 (6.96 s): on "evaluate" (7.76 s) the question sets in gold above them, *What does each one evaluate to?* Then everything is still.
- Pause, 8.91–12.90 s: the countdown ring (recurring 5) empties in the top-right corner. Nothing else moves.
- **The device: two nestings folding into one result.** s2 (12.90 s): on "string" (14.98 s) each line folds inward from its ring, inner call first, to a single gold tile, `"ABC"`, each with a small ✓; on "grouping" (17.18 s) the two tiles slide together and merge into one; on "didn't." (18.90 s) green, *the grouping changed; the value didn't*.
- s3 (19.94 s): on "If" (21.70 s) a third line, `if 3 == 4 then "equal" else "not equal"`; on "isn't" (26.74 s) `3 == 4` reduces to `false`; on "else" (28.82 s) the else branch glows; on "not" (29.94 s) `⇒ "not equal"`, green.

---

## S3. Types (~2.3 min) *[§1.2]*

**S3.1: Four jobs of a type**
- Every Lean expression has a type, and types do four jobs: they tell the compiler how to store a value in memory; they tell other programmers what you meant (a small specification the compiler makes sure the code meets); they rule out whole classes of mistakes, such as adding a number to a string, so fewer tests are needed; and they let Lean write routine code for you.
- Lean's types can say far more than most (even "this sort returns a reordering of its input"), but the simple types come first.

*Voiceover (recorded, F17, 35.44 s; cues s1 4.80 · s2 8.16 · s3 16.24 · s4 22.56):*
> Every Lean expression has a type, and types do four jobs. {s1} They tell the compiler how to store a value in memory. {s2} They tell other programmers what you meant. A type is a small specification, and the compiler makes sure the code meets it. {s3} They rule out whole classes of mistakes, like adding a number to a string, so you need fewer tests. {s4} And they let Lean write some routine code for you. Lean's types can say far more than most: even, this sort returns a reordering of its input. But the simple types come first.

*Animation, slide S3-1 · Four jobs of a type*
- On "type," (1.68 s) a jar sets in at centre with a large blank label (*illustration*); on "four" (3.44 s) the label rules itself into four lines.
- **The device: a jar's label, read line by line.** s1 (4.80 s): on "store" (6.32 s) line 1, *storage: how it sits in memory*, and `dotGrid` lays a field of memory dots behind the jar (its only use, about 4.8–8.0 s); on "memory." (7.28 s) a short row of the dots lights gold where the value sits; then the grid fades.
- s2 (8.16 s): on "meant." (9.96 s) line 2, *contents: what you meant*; on "specification," (12.16 s) a thin teal outline draws round the jar's contents; on "meets" (15.28 s) the contents settle inside it, with a small ✓.
- s3 (16.24 s): on "mistakes," (17.92 s) line 3, *warnings: mistakes ruled out*; on "adding" (19.12 s) a gold number tile and a gold string tile (*illustration*) slide together and bounce apart; on "tests." (21.60 s) a small caption, *fewer tests*.
- s4 (22.56 s): on "routine" (24.40 s) line 4, *routine code written for you*. On "reordering" (31.36 s) a dim note bottom-left: *a type can even say: this sort returns a reordering of its input*; on "simple" (33.52 s) the note fades and the jar stays.

**S3.2: Every value wears a type tag**
- Every expression needs a type before Lean will evaluate it. Lean usually works it out, but it can always be stated, with a colon inside brackets:
  ```lean
  #eval (1 + 2 : Nat)
  ```
  The infoview: `3`.
- `Nat` is the natural numbers: 0, 1, 2 and upward, with no largest. It is the type Lean picks by default for a number like 3.

*Voiceover (recorded, F18, 30.56 s; cues s1 13.76 · s2 16.24):*
> Every expression needs a type before Lean will evaluate it. Usually Lean works the type out on its own, but you can always state it, with a colon inside brackets. One plus two, colon, Nat. {s1} The answer is still three. {s2} Picture every value wearing a small tag that says its type. Nat is the natural numbers: zero, one, two, and upward, with no largest one. It's the type Lean picks by default for a number like three.

*Animation, slide S3-2 · Every value wears a type tag*
- On "colon" (8.88 s) the code card sets in; on "One" (10.72 s) `#eval (1 + 2 : Nat)` types in; on "Nat." (12.88 s) its `: Nat` lights teal.
- s1 (13.76 s): on "three." (15.04 s) `3` in the infoview.
- s2 (16.24 s): on "value" (17.04 s) a gold `3` in a small jar below the card; on "tag" (18.40 s) the type tag (recurring 3), a teal label `: Nat`, is pressed onto the jar.
- **The device: a pantry shelf of Nat jars with no end** (*illustration*). On "natural" (21.44 s) a shelf runs in from the left; on "zero," (22.80 s) a jar `0`, on "one," (23.60 s) `1`, on "two," (24.12 s) `2`, each with its `: Nat` tag. On "upward," (24.64 s) jars `3, 4, 5, …` fill in faster and the camera pans right along the shelf, which runs off the edge of the frame; on "largest" (25.76 s) a caption, *no largest*. On "default" (28.76 s) dim, *the default type for a number like 3*.

**S3.3: Subtraction that stops at zero**
- `Nat` has no negative numbers, so subtraction stops at zero; for negatives, ask for `Int`:
  ```lean
  #eval (1 - 2 : Nat)
  #eval (1 - 2 : Int)
  ```
  The infoview: `0`, then `-1`.
- In C, unsigned numbers wrap around: 1 - 2 lands on the largest number the type can hold (4294967295 for 32 bits). `Nat` has no largest number to wrap to.

*Voiceover (recorded, F19, 28.96 s; cues s1 6.80 · s2 9.20 · s3 16.80):*
> Because Nat has no negative numbers, subtraction stops at zero. One minus two, as a Nat, {s1} is zero, not minus one. {s2} If you want negative numbers, ask for Int, the integers. One minus two, as an Int, is minus one. {s3} Compare C, where unsigned numbers wrap around: one minus two lands on the largest number the type can hold. Nat has no largest number to wrap round to, so it stops at zero instead.

*Animation, slide S3-3 · Subtraction that stops at zero*
- **The device: an egg tray that empties and stops** (*illustration*). On "Nat" (0.40 s) the code card's first line, `#eval (1 - 2 : Nat)`; on "zero." (3.76 s) an egg tray tagged `: Nat` (recurring 3) holding one egg. On "minus" (5.04 s) two dashed egg outlines lift out of the tray, but there is only one egg to take.
- s1 (6.80 s): on "zero," (6.96 s) the tray is empty and the infoview reads `0`; on "minus" (7.92 s) a grey `-1` drifts toward the tray and is struck through, rose: *no negatives*.
- s2 (9.20 s): on "Int," (11.28 s) the second line, `#eval (1 - 2 : Int)`, and a teal number line from −3 to 3 slides in under the tray, tagged `: Int`; on "One" (13.28 s) a gold dot at 1; on "minus" (15.44 s) it slides two steps left to −1, and the infoview reads `-1`.
- s3 (16.80 s): on "unsigned" (18.08 s) bottom-left, in grey, a kitchen timer's display reads `1` (*illustration; C, unsigned, 32-bit*); on "lands" (21.36 s) it counts down past `0` and rolls round to `4294967295`. On "largest" (25.12 s) the empty tray's tag gains *no largest to wrap to*; on "stops" (27.44 s) the tray's `0` brightens once.

**S3.4: #check reads the tag**
- `#check` gives the type without the value:
  ```lean
  #check (1 - 2 : Int)
  ```
  The infoview: `1 - 2 : Int`. The subtraction is never done.
- `#check` reads the tag; `#eval` opens the box.

*Voiceover (recorded, F20, 21.44 s; cues s1 8.56 · s2 16.16):*
> Sometimes you want the type without the value. For that there's hash-check. Hash-check, one minus two, as an Int. {s1} Lean replies with the expression and its type: one minus two, colon, Int. It never does the subtraction. {s2} Think of it this way. Hash-check reads the tag, and hash-eval opens the box.

*Animation, slide S3-4 · #check reads the tag*
- On "hash-check." (4.00 s) the code card sets in; on "Hash-check," (5.20 s) `#check (1 - 2 : Int)` types in, `#check` blue.
- s1 (8.56 s): on "replies" (8.88 s) the infoview reads `1 - 2 : Int`, the expression paper-white and the type teal; on "never" (14.24 s) a dim `-1` appears under it and is crossed out: never computed.
- **The device: a sealed jar whose label is read, then a jar tipped out** (*illustration*). s2 (16.16 s): a stoneware jar with its type tag `: Int` (recurring 3), contents unseen. On "reads" (18.08 s) a thin reading line sweeps across the label, and a blue caption sets, *#check reads the tag*; the jar stays sealed. On "opens" (20.24 s) the jar tips onto a plate and a gold `-1` slides out; on "box." (20.72 s) the caption *#eval opens it*.

**S3.5: Lean says no: a type mismatch**
- When an expression can't be given a type, both commands refuse. `String.append` handed a list of two strings where it expects one string:
  ```lean
  #check String.append ["hello", " "] "world"
  ```
  Lean says no:
  ```
  Application type mismatch: The argument
    ["hello", " "]
  has type
    List String
  but is expected to have type
    String
  ```
- The argument doesn't fit the slot, and this is found before the program ever runs.

*Voiceover (recorded, F21, 24.40 s; cues s1 10.56 · s2 18.72):*
> When an expression can't be given a type, both commands refuse. Here, String-dot-append is handed a list of two strings, where it expects a single string. {s1} Lean says: application type mismatch. The argument has type List String, but is expected to have type String. {s2} The argument simply doesn't fit the slot. And you find out before the program ever runs.

*Animation, slide S3-5 · Lean says no: a type mismatch*
- On "commands" (2.92 s) the code card sets in; on "String-dot-append" (5.20 s) the line types in; on "list" (6.88 s) its list argument underlines.
- s1 (10.56 s): on "application" (11.60 s) the infoview's "Lean says no" state, with the message; on "List" (15.12 s) `List String` underlines teal; on "String." (17.68 s) the expected `String` underlines teal.
- **The device: a two-jar tray refused by a one-jar holder** (*illustration*). s2 (18.72 s): under the card, an ingredient holder, a ring sized for one jar and tagged `String`. On "argument" (19.04 s) a tray carrying two small jars, tagged `List String`, lowers onto it; on "fit" (20.16 s) it catches on the rim, rocks once and stops, rose ✗. On "before" (22.36 s) green, *caught before it runs*.

---

## S4. Definitions and functions (~3.5 min) *[§1.3, §1.3.1]*

**S4.1: def, and colon-equals**
- `def` gives a name. Lean uses `:=` for defining and keeps `=` for saying two things are equal. Most definitions also state their type.
  ```lean
  def hello := "Hello"
  def lean : String := "Lean"
  #eval String.append hello (String.append " " lean)
  ```
  The infoview: `"Hello Lean"`.
- Names can be used in any expression that comes after their definitions.

*Voiceover (recorded, F22, 33.28 s; cues s1 7.36 · s2 22.80):*
> To give something a name, use def. Def hello, colon-equals, the string Hello. {s1} Notice the colon-equals. Lean uses it for defining, and saves the plain equals sign for saying that two things are equal. Most definitions also state their type: def lean, colon String, colon-equals Lean. {s2} Now both names can be used, in any expression that comes after their definitions. String-dot-append, hello, then a space and lean, gives Hello Lean.

*Animation, slide S4-1 · def, and colon-equals*
- On "def." (2.16 s) the code card sets in; on "Def" (3.20 s) `def hello := "Hello"` types in, `def` lilac.
- s1 (7.36 s): on "colon-equals." (7.92 s) the `:=` glows lilac. Two small cards set at right: on "defining," (10.60 s) `:=`, *make this name mean this* (lilac); on "equal." (14.40 s) `=`, *these two are equal* (grey). On "def" (18.24 s) the second line, `def lean : String := "Lean"`; on "String," (19.84 s) its `: String` lights teal.
- **The device: a prep list, ticked top to bottom** (*illustration*). s2 (22.80 s): on "both" (23.12 s) a small green tick appears in the gutter beside each `def` line; on "after" (26.08 s) a thin rule draws under the two defs, labelled *usable below this line*. On "String-dot-append," (27.92 s) the third line types in under the rule; on "hello," (29.44 s) a thread runs from its `hello` up to line 1; on "lean," (30.96 s) from its `lean` up to line 2. On "Hello" (32.16 s) the infoview shows `"Hello Lean"`.

**S4.2: Functions use def too**
- Functions use the same `def`: the arguments go after the name, each with its type, then the result type.
  ```lean
  def add1 (n : Nat) : Nat := n + 1
  #eval add1 7
  def maximum (n : Nat) (k : Nat) : Nat :=
    if n < k then k else n
  def spaceBetween (before : String) (after : String) : String :=
    String.append before (String.append " " after)
  ```
  The infoview: `8`.
- More arguments means more brackets, separated by spaces.

*Voiceover (recorded, F23, 31.92 s; cues s1 12.32 · s2 16.08 · s3 27.44):*
> Functions use the same def. The arguments go after the name, each with its type, and the result type comes after them. Add one takes a Nat called n, and returns n plus one. {s1} Hash-eval, add one, seven, gives eight. {s2} More arguments just means more brackets, separated by spaces. Maximum takes two Nats, n and k, and returns k if n is less than k, and otherwise n. {s3} And space-between takes two strings, and joins them with a space in the middle.

*Animation, slide S4-2 · Functions use def too*
- **The device: a definition unfolding into a recipe card** (recurring 4, laid out in full here). On "def." (1.36 s) `def add1 (n : Nat) : Nat := n + 1` types into the code card. On "arguments" (2.64 s) its `(n : Nat)` lifts out, down to a card below, as *needs: n : Nat*; on "result" (5.96 s) the `: Nat` after it as *makes: Nat*; on "Add" (7.92 s) the card's head takes the name `add1`, blue; on "returns" (10.52 s) `n + 1` as *method: n + 1*.
- s1 (12.32 s): on "add" (13.48 s) `#eval add1 7` types in; on "eight." (15.28 s) `8` in the infoview.
- s2 (16.08 s): on "brackets," (17.68 s) the two `maximum` lines; its two `(… : Nat)` groups glow. On "Maximum" (20.24 s) a second card, `maximum`, *needs: n : Nat, k : Nat*, *makes: Nat*; on "returns" (23.68 s) its *method*, `if n < k then k else n`.
- s3 (27.44 s): on "space-between" (27.68 s) the two `spaceBetween` lines; on "strings," (29.28 s) a third card, *needs: before : String, after : String*; on "middle." (31.48 s) its *makes: String*.

**S4.3: A call is substitution**
- Calling a function is evaluation too. Lean is strict, so the arguments are evaluated first; then the argument names in the body are replaced by those values:
  maximum (5 + 8) (2 * 7) ⇒ maximum 13 14 ⇒ if 13 < 14 then 14 else 13 ⇒ 14.
- Substitute, then evaluate: that's all a function call is.

*Voiceover (recorded, F24, 33.84 s; cues s1 7.36 · s2 13.48 · s3 26.36):*
> Calling a function is evaluation too. Take maximum, of five plus eight, and two times seven. {s1} First the arguments are evaluated, because Lean is strict: thirteen and fourteen. {s2} Then the argument names in the body are replaced by those values. n becomes thirteen, and k becomes fourteen, giving: if thirteen is less than fourteen, then fourteen, else thirteen. {s3} The condition is true, so the answer is fourteen. Substitute, then evaluate. That's all a function call is.

*Animation, slide S4-3 · A call is substitution*
- On "maximum," (3.36 s) the definition of `maximum` on one line at the top, small; on "five" (4.48 s) the ladder's first rung (recurring 2), `maximum (5 + 8) (2 * 7)`.
- s1 (7.36 s): on "evaluated," (8.48 s) both arguments glow gold; on "strict:" (10.64 s) a small caption, *strict: arguments first*; on "thirteen" (11.44 s) `(5 + 8)` sinks into `13`, on "fourteen." (12.44 s) `(2 * 7)` into `14`: rung 2, `maximum 13 14`.
- **The device: the recipe annotated in pencil.** s2 (13.48 s): `maximum`'s recipe card (recurring 4) slides in at right with its method line large, `if n < k then k else n`. On "n" (17.44 s) a pencil stroke strikes each `n` and `13` is written small above it, gold; on "k" (19.20 s) each `k`, with `14`. On "giving:" (20.83 s) the annotated line lifts onto the ladder as rung 3, `if 13 < 14 then 14 else 13`.
- s3 (26.36 s): on "true," (27.12 s) `13 < 14` glows and reads `true`; on "fourteen." (28.56 s) rung 4, `14`; on "Substitute," (29.60 s) a green banner, *substitute, then evaluate*.

**S4.4: Function types**
- Functions have types: `Nat → Bool`, `Nat → Nat`, `Nat → Nat → Nat`. A function from `Nat` to `Nat` has type `Nat → Nat`.
- `#check` by name shows the signature, with the argument's name; in brackets, the type itself:
  ```lean
  #check add1
  #check (add1)
  #check (maximum)
  ```
  The infoview: `add1 (n : Nat) : Nat`, then `add1 : Nat → Nat`, then `maximum : Nat → Nat → Nat`.
- `->` (a hyphen and a greater-than sign) is the ASCII spelling of `→`.

*Voiceover (recorded, F25, 35.92 s; cues s1 7.68 · s2 12.96 · s3 19.28 · s4 30.16):*
> Functions have types too. A function that takes a Nat and returns a Nat has type Nat arrow Nat. {s1} Picture add one as a machine: a Nat goes in, and a Nat comes out. {s2} If you hash-check add one by name, Lean shows its signature, including the argument's name. {s3} Put the name in brackets, and Lean shows the type itself: Nat arrow Nat. And maximum, with two arguments, has type Nat arrow Nat arrow Nat. {s4} If the arrow is awkward to type, a hyphen followed by a greater-than sign means the same thing.

*Animation, slide S4-4 · Function types*
- On "types" (0.80 s) three example types set in a row, `Nat → Bool`, `Nat → Nat`, `Nat → Nat → Nat`; on "arrow" (6.16 s) `Nat → Nat` brightens.
- **The device: a pasta roller with its type on the side** (*illustration*). s1 (7.68 s): on "machine:" (9.04 s) a hand-cranked pasta roller, `add1 : Nat → Nat` lettered on its side plate; on "in," (10.80 s) a gold sheet marked `7` feeds between the rollers; on "out." (12.08 s) it comes out the other side marked `8` (*for example*).
- s2 (12.96 s): on "hash-check" (13.28 s) the code card with `#check add1`; on "signature," (16.60 s) the infoview, `add1 (n : Nat) : Nat`, captioned *the signature*; on "argument's" (17.76 s) its `(n : Nat)` underlines.
- s3 (19.28 s): on "brackets," (19.92 s) `#check (add1)`, its brackets glowing; on "itself:" (21.76 s) `add1 : Nat → Nat`, captioned *the type itself*; on "maximum," (24.80 s) `#check (maximum)`; on "Nat" (27.60 s) `maximum : Nat → Nat → Nat`.
- s4 (30.16 s): a strip bottom-left. On "hyphen" (32.52 s) a large `-`; on "greater-than" (33.60 s) a `>` beside it; on "same" (35.16 s) the strip reads `Nat -> Nat  =  Nat → Nat`.

**S4.5: One argument at a time**
- Behind the scenes, every Lean function takes exactly one argument. Given one Nat, `maximum` returns another function, `maximum 3`, waiting for the second; given 10, that gives 10.
  ```lean
  #check maximum 3
  #check spaceBetween "Hello "
  ```
  The infoview: `maximum 3 : Nat → Nat`, then `spaceBetween "Hello " : String → String`.
- `Nat → Nat → Nat` means `Nat → (Nat → Nat)`: the arrows group to the right. This is currying, after the logician Haskell Curry.

*Voiceover (recorded, F26, 42.72 s; cues s1 11.28 · s2 16.96 · s3 19.84 · s4 30.32):*
> Here's the surprise. Behind the scenes, every Lean function takes exactly one argument. Maximum looks as if it takes two. But give it just one, three, {s1} and what comes out is another function: maximum three, which is waiting for the second number. {s2} Give that one ten, and out comes ten. {s3} Lean agrees. Hash-check maximum three says its type is Nat arrow Nat. And space-between, given hello, is a function from String to String. {s4} So Nat arrow Nat arrow Nat really means Nat arrow, in brackets, Nat arrow Nat: the arrows group to the right. This trick is called currying, after the logician Haskell Curry.

*Animation, slide S4-5 · One argument at a time*
- On "surprise." (0.48 s) `maximum`'s recipe card (recurring 4), *needs: n : Nat, k : Nat*, its type `Nat → Nat → Nat` along its lower edge. On "two." (8.40 s) both *needs* lines blink; on "three," (10.72 s) a gold `3` drops onto the first.
- **The device: a card that hands back a smaller card** (callback: S2-8's half-filled card, as F15's voice promised). s1 (11.28 s): on "another" (12.32 s) the filled card slides down into a holder and a fresh, shorter card slides out of it: head `maximum 3`, one line, *needs: k : Nat*, edge `Nat → Nat`; on "waiting" (15.12 s) its one blank pulses.
- s2 (16.96 s): on "ten," (17.60 s) a gold `10` drops onto the blank; on "ten." (18.88 s) a gold `10` slides out under the card (*for example*).
- s3 (19.84 s): on "Hash-check" (21.28 s) the code card with `#check maximum 3`; on "Nat." (24.64 s) its reply, `maximum 3 : Nat → Nat`; on "space-between," (25.60 s) `#check spaceBetween "Hello "`; on "String." (29.36 s) `spaceBetween "Hello " : String → String`.
- s4 (30.32 s): **`skew`, the video's only one.** On "Nat" (30.64 s) `Nat → Nat → Nat` large across the lower third. On "brackets," (34.64 s) brackets fade in round the right-hand `Nat → Nat`, and `skew` leans the whole line to the right for about two seconds, the right-hand pair sliding under its brackets; on "right." (37.92 s) it stands straight again, `Nat → (Nat → Nat)`. On "currying," (39.84 s) a caption, *currying*; on "Haskell" (41.60 s) its second line, *after the logician Haskell Curry*.

**S4.6: Your turn: one argument in** *(pause beat 2)*
- `joinStringsWith` puts its first string between the other two: `joinStringsWith ", " "one" "and another"` ⇒ `"one, and another"`. Its type is `String → String → String → String`.
- Question: what is the type of `joinStringsWith ": "`? Answer: `String → String → String`. One argument is used up; the result is a function still waiting for two more strings.

*Voiceover (recorded, F27, 35.22 s; cues s1 17.68 · s2 25.70; pause 21.71–25.70):*
> Your turn. Suppose join-strings-with puts its first string between the other two. So join-strings-with, a comma, one, and another, gives: one, comma, and another. Its type is String arrow String arrow String arrow String. {s1} What's the type of join-strings-with, given just a colon and a space? `<gap 4>` {s2} String arrow String arrow String. One argument has been used up, so the result is a function still waiting for two more strings.

*Animation, slide S4-6 · Your turn: one argument in*
- On "join-strings-with" (1.76 s) the name sets at the top; on "between" (4.24 s) a small sketch under it: three string tiles, the first sliding in between the other two. On "comma," (7.76 s) the example line `joinStringsWith ", " "one" "and another"`; on "gives:" (9.96 s) `⇒ "one, and another"`, gold.
- **The device: a table laid for three** (*illustration*). On "Its" (13.12 s) the type line `joinStringsWith : String → String → String → String`, and under it a table with three place settings, one under each `String →`, each an empty plate marked `String`, and a serving dish at the end under the last `String`.
- s1 (17.68 s): on "type" (18.08 s) the question in gold, *What is the type of*; on "colon" (20.40 s) `joinStringsWith ": "` large under it. Then everything is still.
- Pause, 21.71–25.70 s: the countdown ring (recurring 5) empties in the top-right corner. Nothing else moves.
- s2 (25.70 s): the string `": "` takes its seat on the first plate, and the first `String →` in the type line is struck through. On "used" (30.42 s) the answer line, `joinStringsWith ": " : String → String → String`, with a small ✓; on "waiting" (33.22 s) the two empty plates glow: *two to go*.

---

## S5. Types are values too (~1.8 min) *[§1.3.2, §1.3.2.1]*

**S5.1: Defining a type**
- Types are expressions like any other, so they can be defined with `def`:
  ```lean
  def Str : Type := String
  def aStr : Str := "This is a string."
  ```
- It works by the same rule as everything else: a defined name can be replaced by its definition. Under the `Str` label is `String`.

*Voiceover (recorded, F28, 30.24 s; cues s1 12.80 · s2 20.80):*
> In Lean, types aren't a separate language bolted on. They're expressions like any other, so you can define them with def. Def Str, colon Type, colon-equals String. {s1} Now Str can be used as a type. Def a-Str, colon Str: this is a string. {s2} It works because of the same rule as everything else: a defined name can be replaced by its definition. Peel back the Str label, and String is underneath.

*Animation, slide S5-1 · Defining a type*
- On "expressions" (4.24 s) a dim caption, *types are expressions too*; on "Def" (8.08 s) `def Str : Type := String` types into the code card, `Type` and `String` teal.
- s1 (12.80 s): on "Str" (13.28 s) a jar beside the card wears the type tag `String` (recurring 3), and a second paper label, `Str`, is pressed on over it. On "a-Str," (16.08 s) `def aStr : Str := "This is a string."` types in; on "string." (19.76 s) a small green ✓.
- **The device: the label peeled back by its corner. `cornerPin`, the video's only one.** s2 (20.80 s): on "replaced" (24.80 s) a caption, *a defined name can be replaced by its definition*. On "Peel" (26.80 s) `cornerPin` drags the `Str` label's lower-right corner up and across, so the label peels back in perspective; on "underneath." (29.44 s) `String` shows beneath it, and the peeled corner holds.

**S5.2: Lean says no: a numeral with nowhere to go**
- The same with numbers:
  ```lean
  def NaturalNumber : Type := Nat
  def thirtyEight : NaturalNumber := 38
  ```
  Lean says no (cut):
  ```
  failed to synthesize instance of type class
    OfNat NaturalNumber 38
  numerals are polymorphic in Lean, but the
  numeral `38` cannot be used …
  ```
- A number literal can stand for a value of many types, so new types can use numerals too. Lean looks the expected type up in a table: it finds `Nat`, `Int` and `Float`, but doesn't look underneath the `NaturalNumber` label.

*Voiceover (recorded, F29, 38.24 s; cues s1 12.96 · s2 18.96):*
> So try the same with numbers. Def Natural-Number, colon Type, colon-equals Nat. Then def thirty-eight, colon Natural-Number, colon-equals thirty-eight. {s1} Lean says no. It failed to find a way to read the numeral thirty-eight as a Natural-Number. {s2} Here's why. In Lean, a number literal can stand for a value of many types, so that new types can use numerals too. To read one, Lean looks up the expected type in a table. It finds entries for Nat, Int and Float. But it doesn't look underneath the Natural-Number label, so it finds nothing.

*Animation, slide S5-2 · Lean says no: a numeral with nowhere to go*
- On "Natural-Number," (2.40 s) `def NaturalNumber : Type := Nat` types into the code card; on "thirty-eight," (7.84 s) `def thirtyEight : NaturalNumber := 38`.
- s1 (12.96 s): on "no." (13.60 s) the infoview's "Lean says no" state, the message cut to four lines; on "numeral" (16.08 s) `OfNat NaturalNumber 38` underlines; its plain reading, *no way to read 38 as a NaturalNumber*.
- **The device: a conversion chart inside the cupboard door** (*illustration*). s2 (18.96 s): on "literal" (21.36 s) a gold `38` stands alone at left; on "many" (23.12 s) faint copies of it fan out, each with a different teal tag (*for example*). On "table." (29.96 s) a cupboard door swings open, a chart pinned inside it, *how to read a numeral*; its rows set: on "Nat," (31.84 s) `Nat` ✓, on "Int" (32.64 s) `Int` ✓, on "Float." (33.20 s) `Float` ✓.
- On "underneath" (34.80 s) the `38`, carrying the jar label `NaturalNumber`, runs its finger-line down the chart's rows; on "nothing." (37.52 s) it reaches the bottom with no match, rose ✗, and a dim caption: *the chart is read by name; the label hides Nat*.

**S5.3: Two fixes, and glass labels**
- Fix 1: say the numeral is a `Nat`; it type-checks because `NaturalNumber` is `Nat` by definition.
  ```lean
  def thirtyEight : NaturalNumber := (38 : Nat)
  ```
- Fix 2: define the name with `abbrev` instead of `def`; Lean always sees straight through it.
  ```lean
  abbrev N : Type := Nat
  def thirtyNine : N := 39
  ```
- Definitions Lean unfolds like this are called reducible. Lean doesn't unfold everything, because types would balloon into huge expressions, slow to check and hard to read.

*Voiceover (recorded, F30, 38.72 s; cues s1 2.16 · s2 11.76 · s3 28.24):*
> There are two easy fixes. {s1} You can tell Lean the numeral is a Nat: thirty-eight, colon Nat. That type-checks, because Natural-Number is Nat, by definition. {s2} Or define the name with abbrev, instead of def. Abbrev N, colon Type, colon-equals Nat. Now thirty-nine works as an N. An abbrev is like a label made of glass: Lean always sees straight through it. {s3} Definitions that Lean unfolds like this are called reducible. Lean doesn't unfold everything, because types would balloon into huge expressions, slow to check and hard to read.

*Animation, slide S5-3 · Two fixes, and glass labels*
- On "fixes." (1.12 s) two empty slots, *fix 1* and *fix 2*.
- s1 (2.16 s): on "numeral" (3.20 s) slot 1 takes `def thirtyEight : NaturalNumber := (38 : Nat)`; on "Nat." (6.40 s) its `(38 : Nat)` takes a teal underline; on "type-checks," (7.52 s) a small green ✓; on "definition." (10.64 s) a caption, *NaturalNumber is Nat, by definition*.
- **The device: a label made of glass.** s2 (11.76 s): on "abbrev," (13.28 s) a lilac `abbrev` sets in slot 2; on "Abbrev" (15.44 s) `abbrev N : Type := Nat`; on "thirty-nine" (20.24 s) `def thirtyNine : N := 39`, with a ✓. On "glass:" (24.80 s) a jar tagged `Nat` (recurring 3) takes a clear glass label `N` over its tag, the `Nat` readable through it; on "through" (26.88 s) a gold `39` reads the jar and its line of sight passes straight through `N` to `Nat`.
- s3 (28.24 s): on "reducible." (30.56 s) a teal caption, *reducible: always unfolded*. On "balloon" (34.56 s) a short expression in a mixing bowl swells like proving dough (*illustration*), rising over the rim; on "huge" (35.44 s) it fills the lower half of the frame; on "read." (38.40 s) it sinks back into the bowl.

---

## S6. Outro (~0.5 min)

**S6.1: In short**
- A Lean program is an expression, and running it means evaluating it: replacing pieces by their values until only a value is left.
- Every expression has a type, a tag `#check` can read, checked before anything runs.
- Functions are values too, and each takes a single argument at a time.
- Types are values as well: they can be named, and Lean can see through the names.

*Voiceover (recorded, F31, 27.44 s; cues s1 1.76 · s2 11.12 · s3 17.44 · s4 22.24):*
> So, in short. {s1} A Lean program is an expression, and running it means evaluating it: replacing pieces by their values until only a value is left. {s2} Every expression has a type, a tag that hash-check can read, checked before anything runs. {s3} Functions are values too, and each one takes a single argument at a time. {s4} And types are values as well. You can name them, and Lean can see through the names.

*Animation, slide S6-1 · In short*
- **The device: the menu card returns, each course served with its dish** (callback: S0-2's menu card; the small pictures recall S2-1, S3-2, S4-5 and S5-3). On "short." (0.80 s) the menu card sets in with its four courses, all dim.
- s1 (1.76 s): on "expression," (3.32 s) course 1 lights gold, and a small pan with `2 × 4` sets beside it (callback S2-1); on "values" (8.08 s) it reduces, and by "left." (10.16 s) the pan holds `8`.
- s2 (11.12 s): on "type," (12.24 s) course 2 lights teal, with a small jar tagged `: Nat` (callback S3-2); on "before" (15.72 s) a small green ✓ beside it.
- s3 (17.44 s): on "single" (20.40 s) course 3 lights blue, with a small card handing back a smaller card (callback S4-5).
- s4 (22.24 s): on "types" (22.48 s) course 4 lights lilac, with a jar tagged `Nat` under a glass label (callback S5-3); on "through" (26.44 s) the glass label goes fully clear.

**S6.2: Title card**
- The opening line, `#eval 1 + 2`, and its answer, `3`, faint; the title, *Everything Evaluates*.

*Voiceover (recorded, F32, 3.36 s; cues s1 1.60):*
> Write an expression. {s1} Lean tells you its value.

*Animation, slide S6-2 · Title card*
- **The device: the first line, once more** (callback: S0-1). On "Write" (0.00 s) S0-1's code card sets in faint, `#eval 1 + 2` beside its `3`; on "expression." (0.72 s) the line brightens a little.
- s1 (1.60 s): on "Lean" (1.60 s) the title *Everything Evaluates* sets large over the card; on "value." (2.56 s) the `3` glows once, and nothing moves after.

---

## Appendix A: Facts and corrections

The Lean shown is the old deck's, which took every snippet and message from the source as built (fp-lean commit 5c905a9; the build compiles each example and compares each message against **Lean v4.36.0-rc2**). The exercise answers were run separately in that version when the series was made. Nothing was re-run for this outline.

**Lean outputs used on screen (v4.36.0-rc2):**

| Slide | Input | Lean's reply |
|---|---|---|
| S0-1, S1-5, S6-2 | `#eval 1 + 2` | `3` |
| S1-5, S2-5 | `#eval String.append "Hello, " "Lean!"` | `"Hello, Lean!"` |
| S2-4 | `#eval 1 + 2 * 5` | `11` |
| S2-6 | `String.append "great " (String.append "oak " "tree")` | ⇒ `"great oak tree"` (ladder from the source) |
| S2-7 | `String.append "it is " (if 1 > 2 then "yes" else "no")` | ⇒ `"it is no"` (ladder from the source) |
| S2-8 | `#eval String.append "it is "` | ``Could not synthesize a `ToExpr`, `Repr`, or `ToString` instance for type`` / `String → String` |
| S2-9 | the two nestings; `if 3 == 4 then "equal" else "not equal"` | `"ABC"`, `"ABC"`; `"not equal"` (run) |
| S3-2 | `#eval (1 + 2 : Nat)` | `3` |
| S3-3 | `#eval (1 - 2 : Nat)`; `#eval (1 - 2 : Int)` | `0` (re-run for the old outline); `-1` |
| S3-4 | `#check (1 - 2 : Int)` | `1 - 2 : Int` |
| S3-5 | `#check String.append ["hello", " "] "world"` | `Application type mismatch: The argument ["hello", " "] has type List String but is expected to have type String` |
| S4-1 | the two defs, then `#eval String.append hello (String.append " " lean)` | `"Hello Lean"` |
| S4-2 | `#eval add1 7` | `8` |
| S4-4 | `#check add1`; `#check (add1)`; `#check (maximum)` | `add1 (n : Nat) : Nat`; `add1 : Nat → Nat`; `maximum : Nat → Nat → Nat` |
| S4-5 | `#check maximum 3`; `#check spaceBetween "Hello "` | `maximum 3 : Nat → Nat`; `spaceBetween "Hello " : String → String` |
| S4-6 | type of `joinStringsWith ": "` | `String → String → String` (run); `joinStringsWith ", " "one" "and another"` ⇒ `"one, and another"` (run) |
| S5-1 | `def Str : Type := String`; `def aStr : Str := "This is a string."` | accepted |
| S5-2 | `def thirtyEight : NaturalNumber := 38` | `failed to synthesize instance of type class` / `OfNat NaturalNumber 38` / ``numerals are polymorphic in Lean, but the numeral `38` cannot be used …`` (cut) |
| S5-3 | `(38 : Nat)` fix; `abbrev N : Type := Nat`, `def thirtyNine : N := 39` | accepted |

**Facts and corrections that bear on the screen** (from the old outline's Check notes and §22):
1. **Currying is named for Curry, not invented by him** (it appears earlier, in Frege and in Schönfinkel). The caption says only *after the logician Haskell Curry*, as the voice does.
2. **"Lean is largely written in Lean"** (S1-1): Lean 4's compiler and most of its runtime library are in Lean; parts of the runtime are C/C++. The caption keeps "largely".
3. **The C value** (S3-3): 1 − 2 in 32-bit unsigned arithmetic is 2^32 − 1 = 4294967295, computed. It is labelled *C, unsigned, 32-bit*; it is not Lean output.
4. **"A reordering of its input"** (S3-1): the source says a sort can be typed to return a permutation of its input; the voice and the note say "reordering".
5. **Messages are exact for v4.36.0-rc2.** If the video were rebuilt against another Lean version, the three messages (S2-8, S3-5, S5-2) would have to be re-checked before freezing.
6. **Not shown, as in the old outline:** the release history and publishing notes; install steps; the source's pointers to later material (Hello, World!, batch mode, type classes); the second fix for `NaturalNumber` (its own numeral overloading) is not drawn, as the voice doesn't mention it.
7. **Illustrations, not from the source.** Each is labelled where it could be mistaken for data: the method card (S0-1); the menu card (S0-2, S6-1); the floor plan (S1-1); the ramekins (S1-2); the function cards and the icons (S1-3); the drawer (S1-4); the terminal (S1-5, *sketch*); the pan and steam (S2-1); the jug, `x = 1` sketch and file (S2-2); the scale (S2-3); the scraper and `f(x, y)` (S2-5); the bowls and rings (S2-6); the C sketches and the pans (S2-7); the plate (S2-8); the jar label and tiles (S3-1); the shelf (S3-2); the egg tray, number line and timer (S3-3); the jar and plate (S3-4); the tray and holder (S3-5); the prep-list ticks (S4-1); the pasta roller (S4-4); the card holder (S4-5); the table (S4-6); the chart and cupboard (S5-2); the glass label and dough (S5-3). Values drawn only for the picture (the `7`/`8` sheet in S4-4, the `10` in S4-5, the fan of tags in S5-2) are labelled *for example*.

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied hash-eval, hash-check, Ee-lan, Lake, Lean itself, rust-up, V-S Code, Lean F-R-O, repple and Natural-Number; the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `#eval` | "hash-eval" | F01, F07, F11, F15, F20, F23 |
| `#check` | "hash-check" | F20, F25, F26, F31 |
| `elan` | "Ee-lan" | F06 |
| `lake`, `lean` | "Lake", "Lean itself" | F06 |
| rustup | "rust-up" | F06 |
| VS Code | "V-S Code" | F06 |
| Lean FRO | "Lean F-R-O" | F03 |
| REPL | "repple" | F07 |
| `\alpha`, α | "backslash alpha", "alpha" | F07 |
| `String.append` | "String-dot-append" | F12, F13, F15, F16, F21, F22 |
| `?:` | "the question-mark-colon operator" | F14 |
| `:=` | "colon-equals" | F22, F28, F29, F30 |
| `(1 + 2 : Nat)` | "One plus two, colon, Nat" | F18 |
| `→`, `Nat → Nat` | "arrow", "Nat arrow Nat" | F15, F25, F26, F27 |
| `->` | "a hyphen followed by a greater-than sign" | F25 |
| `add1` | "add one" | F23, F25 |
| `spaceBetween` | "space-between" | F23, F26 |
| `joinStringsWith` | "join-strings-with" | F27 |
| `aStr` | "a-Str" | F28 |
| `NaturalNumber` | "Natural-Number" | F29, F30 |
| `thirtyEight`, `thirtyNine` | "thirty-eight", "thirty-nine" | F29, F30 |
| `abbrev` | "abbrev" | F30 |
| `"ABC"` | "the string A B C" | F16 |

## Appendix C: Build plan

A Remotion project in `products/everything-evaluates/part1/video/`, from the current Remotion kit, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/every-time-round/video/`: `package.json`, the Remotion config, `src/kit.tsx` (palette `C`, `secF`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Num`, `Ring`), `src/chrome.tsx`, `src/lib.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx`, `src/Root.tsx`, `src/index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Set this series' palette: values gold, types teal #5ec4b6, keywords lilac (`violet`), functions and commands blue, errors red (rose), checked green, unknowns slate; text #f3efe6. Drop `creusot.tsx` and `motifs.tsx`.
2. **`lean.tsx`, the Lean code card and highlighter,** ported from the Lean kit in `part1/storyboard/draw.js` (from about line 608): the tokeniser `TOK` and keyword set `KW`, colouring token by token (`lc`: comments dim, strings, characters and numbers gold, `#commands` blue, keywords lilac, all-capitalised dotted names and `Type`/`Prop` teal); the code panel (`codeL`, with a highlighted line); the editor frame with its *Main.lean* tab; the infoview (`info`, values gold, types teal, `err` rose); the "Lean says no" card (`nope`: rose edge, cut message, plain reading); and the ladder rung (`rung`/`ladder`, with ⟦…⟧ marking the redex glow). Add `TypeTag` (the teal jar label) and `RecipeCard` (head, *needs*, *makes*, *method*, blanks with a `fill` keyed to a time, and a `strike`/`pencil` overlay for S4-3).
3. **Audio.** Copy `deck/audio/F01.mp3 … F32.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 32 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F32`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'23.28s'`, the word's start as written in this outline); a helper `at('evaluates', 23.28)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
5. **Pauses.** F16 and F27 each have one 4.0 s gap (at 8.91 s and 21.71 s). The countdown ring runs exactly over the gap; every other element in those scenes is frozen for its duration, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, applied through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window: `exposure` (S1-3, whole frame, 15.52–18.24 s), `fractalNoise` (S2-1, masked to the steam column over the pan, 9.92–16.64 s), `liquidContours` (S2-2, masked to the jug's liquid, 9.92–12.08 s), `dotGrid` (S3-1, behind the jar only, 4.80–7.96 s), `skew` (S4-5, on the `Nat → Nat → Nat` line only, 34.64–37.92 s), `cornerPin` (S5-1, on the `Str` label only, 26.80–29.44 s, then held as a plain transform). **Their parameters are unchecked;** read each `.d.ts` before building. Expected handling: `fractalNoise` and `dotGrid` are generated textures, so render each on its own layer and mask it; `liquidContours` should be masked to the jug's interior so the code stays sharp; `cornerPin` needs four corner points animated from the label's flat rectangle to the peeled shape, with the `String` tag drawn beneath as plain DOM; `exposure` should ramp up and back within its window so the scene ends at normal brightness. Test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline and against Appendix A for every Lean line; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line, ✓/✗ never a slide's main idea); then render to `out/everything-evaluates.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 16:40.
8. **Not part of this plan:** publishing, uploading, committing, running Lean, and any change to the recorded audio.

### Build notes (storyboard pass, 2026-12-10)
Scenes are in `video/src/scenes/s0–s6.tsx`, local devices in `video/src/motifs.tsx`; the stills page is `storyboard/remotion/index.html` (120 stills, shows 16:50).
- **Heavy effects, as built:**
  - `exposure`: stops ramp 0 → 1.5 → 0 inside 15.52–18.24 s. A DOM vignette that fades out goes with it.
  - `fractalNoise`: drawn on its own source column with a radial alpha falloff, 9.92 s to 16.64 s + 26 f.
  - `liquidContours`: clipped by a CSS `clipPath` inset to the liquid level, 9.92–12.08 s.
  - `dotGrid`: runs 6.32 s to `s2` + 14 f, not the planned 4.80–7.96 s, so that it starts on the jar line. The gold row comes from a gold band in the source.
  - `skew`: x = −28·sin(πp), origin [0.5, 0.45], on a widened box so the line is never clipped.
  - `cornerPin`: bottom-left corner also moves so the quad stays convex. Held afterwards as a CSS `matrix3d` (`quadMatrix`).
- **Local devices instead of kit changes:**
  - `NopeM` is lean.tsx's `Nope` with underline marks.
  - `Editor` aligns each infoview reply level with its line.
  - lean.tsx is unchanged.
- **Deviations from the beats:**
  - S1-1: the door swings in-plane on the floor plan rather than on a 3D hinge.
  - S2-8: the error message is wrapped to three lines.
  - S4-3: the method line sits on its own panel under the recipe card.
  - S4-6 / S5-2: the fan adds the *for example* values Nat, Int, Float and UInt8.
  - S5-3: the dough shows the neutral words "unfolded …", not invented Lean.
  - S4-1 (F22), after review: no threads from the uses back to the defs. Instead each def's name lights with its use. The infoview sits under the card, and the "usable below this line" label is outside the card's right edge.
  - A few short captions were added: "then the body", "never computed", "memory cells".

## Appendix D: Decisions

- **Title.** *Everything Evaluates*, the old deck's, kept: the recorded voice ends F01 on "Everything evaluates." The subtitle is new, *Expressions, types and functions in Lean*; the old subtitle, "programming in Lean, from the ground up", carried the series' name and is dropped.
- **Recorded lines that break a rule:** none that point outside the video. Left as recorded and noted:
  - F02 ("This video builds up from that one line") and F03 ("This video goes through the programs door") refer only to this video.
  - F03 names Microsoft Research and the Lean FRO: organisations, not people. The old outline kept project names off the screen; they are said, not shown.
  - F15 ends "You'll meet these half-fed functions again in a few minutes": it points ahead within this video, not outside it. S4-5 is drawn as its named callback.
  - F26 names Haskell Curry, the only person in the voice; the caption names him there and nowhere else, without claiming he invented currying (Appendix A.1).
  - F06 names rustup, Rust, cargo, make, VS Code and Emacs as everyday analogues; they appear only as grey captions.
- **Lean on screen.** Every Lean line is from the old deck; no snippet is taken from the old outline or the source beyond what the deck showed, and no output is new. Arithmetic captions (`2 × (3 + 1)`, `10 - (2 + 2) ⇒ 6`, `(1 + 2) * 5 ⇒ 15`) are drawn as captions, as the old deck did, never in the code card. The `Nat → Nat` card in S1-3 is labelled *for example*; no effectful Lean type is shown, since the voice names none.
- **On screen versus the old reveal.js deck:**
  - No series line anywhere.
  - S0-1: the old caption "no statements · no changing variables · just values" becomes a grey method card that tears away.
  - S0-2: the old numbered road map becomes a menu card, which returns in S6-1 in place of the old four summary cards.
  - S1-1: the old Lean box with two doors becomes a floor plan with one pantry behind both doors (the voice's "made of the same stuff").
  - S1-2: the old four cards become four ramekins of mise en place. The strict one shows its ingredients prepared before the pan lights.
  - S1-3: the old icons with ✗ and a green stamp keep their icons, now in the corners of a dim kitchen lit by `exposure`; the stamp becomes a teal label on the function card.
  - S1-4: the old four chips become a drawer of four compartments, analogues still grey.
  - S1-5: the old fade from terminal to editor becomes a quarter-turn: the answer turns from underneath to beside.
  - S2-1: the old ladder keeps its rungs, set in a pan; the steam is the slide's device. `x = ?` stays.
  - S2-2: the old struck box becomes a jug emptied and refilled; the gold tile and its name tag stay.
  - S2-3: the old arrows into one tile become a kitchen scale reading `4` for all three.
  - S2-4: the old ladder stays, with the multiplication's operands pulled tight.
  - S2-5: `f(x)` becomes `f(x, y)` (a sketch) so that the commas the voice mentions are there to sweep away.
  - S2-6: the old numbered underlines become four loose items, two rolling off; the inner call becomes a bowl inside a bowl.
  - S2-7: the old grey Python line is dropped (the voice names only C); C's `if` statement is sketched beside `c ? a : b`. The ladder stays; the device is two pans on two burners.
  - S2-8: the old blue machine with one slot fed becomes the recipe card (recurring 4) with one blank, and an empty plate.
  - S2-9: unchanged in content; the two answers fold into one tile.
  - S3-1: the old four corner icons become four lines of a jar's label (storage, contents, warnings, code written for you).
  - S3-2: the old tag stays as recurring element 3; the old dim "0, 1, 2, 3, … with no largest" becomes a pantry shelf running off the frame.
  - S3-3: the old Nat number line with a wall becomes an egg tray; the Int line stays; the old grey C line becomes a kitchen timer rolling round.
  - S3-4: the old closed and opened boxes become a jar whose label is read while sealed, then a jar tipped onto a plate. A jar, not a lidded box.
  - S3-5: the old peg and slot become a two-jar tray and a one-jar holder.
  - S4-1: the old two cards stay; the prep-list ticks and the rule under the definitions are new, for "comes after their definitions".
  - S4-2: the old code lines are now also laid out as recipe cards (recurring 4).
  - S4-3: the old `n ↦ 13`, `k ↦ 14` chips become pencil annotations on the recipe card. Values are not dropped into holes, a device earlier lambda-calculus videos used.
  - S4-4: the old blue machine becomes a pasta roller, since the voice says "machine".
  - S4-5: the old machine-out-of-a-machine becomes a card handing back a smaller card. An earlier video drew currying as hoppers in series, so machines are avoided here. `skew` carries "the arrows group to the right".
  - S4-6: the old strike-through stays; the table laid for three is new.
  - S5-1: the old peeled label stays and is the `cornerPin` slide.
  - S5-2: the old table "how to read a numeral" becomes a conversion chart inside a cupboard door. Its rows (Nat, Int, Float) are the voice's.
  - S5-3: the glass label stays; the old three growing boxes become dough rising over its bowl.
  - S6-2: unchanged.
- **Heavy effects.** All six were allotted to this video, and each sits where its meaning is the slide's idea: `exposure` nothing in the dark (pure), `fractalNoise` the steam of a reduction, `liquidContours` contents that change (a mutable variable), `dotGrid` memory cells (storage), `skew` the lean of right-grouping arrows, `cornerPin` peeling a type alias back to its definition. `dotGrid` was used once before as a field of type instances (*Only What Fits*), and `exposure` once for a value computed once (*Standard Issue* 3). The meanings here differ.
- **Colours.** The old storyboard's teal (#5fd3e0) is replaced by the kit's teal (#5ec4b6), and its ink (#ebe7e0) by the kit's text colour (#f3efe6). The roles are unchanged.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`frames.js` `b`, the old outline's section) | Source section |
|---|---|---|---|
| F01 | S0.1 | 1.hook (§1 hook) | Introduction; §1 opening |
| F02 | S0.2 | 1.hook (title, road map) | — |
| F03 | S1.1 | 1 (two worlds) | Introduction |
| F04 | S1.2 | 1 (four words) | Introduction |
| F05 | S1.3 | 1 (pure) | Introduction |
| F06 | S1.4 | 1 (tools) | Introduction (Getting Lean set up) |
| F07 | S1.5 | 1 (editor not REPL; Unicode) | §1 opening; Introduction (conventions) |
| F08 | S2.1 | 2 (evaluation is arithmetic) | §1.1 |
| F09 | S2.2 | 2 (imperative vs Lean) | §1.1 |
| F10 | S2.3 | 2 (swap equals for equals) | §1.1 |
| F11 | S2.4 | 2 (`#eval`, precedence) | §1.1 |
| F12 | S2.5 | 2 (application by juxtaposition) | §1.1 |
| F13 | S2.6 | 2 (nested calls) | §1.1 |
| F14 | S2.7 | 2 (`if` as expression) | §1.1 |
| F15 | S2.8 | 2 (missing-argument message) | §1.1 |
| F16 | S2.9 | 2.pause (exercises) | §1.1 (exercises) |
| F17 | S3.1 | 3 (what types do) | §1.2 |
| F18 | S3.2 | 3 (annotation, `Nat`) | §1.2 |
| F19 | S3.3 | 3 (natural subtraction, `Int`) | §1.2 |
| F20 | S3.4 | 3 (`#check`) | §1.2 |
| F21 | S3.5 | 3 (type mismatch) | §1.2 |
| F22 | S4.1 | 4 (`def`, `:=`) | §1.3 |
| F23 | S4.2 | 4 (defining functions) | §1.3.1 |
| F24 | S4.3 | 4 (substitution) | §1.3.1 |
| F25 | S4.4 | 4 (function types, signature vs type, `->`) | §1.3.1 |
| F26 | S4.5 | 4 (currying) | §1.3.1 |
| F27 | S4.6 | 4.pause (exercise) | §1.3.1 (exercises) |
| F28 | S5.1 | 5 (`Str`) | §1.3.2 |
| F29 | S5.2 | 5 (`NaturalNumber` message) | §1.3.2 |
| F30 | S5.3 | 5 (fixes, `abbrev`, reducible) | §1.3.2, §1.3.2.1 |
| F31 | S6.1 | 1–5 (summary) | — |
| F32 | S6.2 | end | — |

Not used, as in the old outline: the release history and publishing notes; who the material is for and how to read it; install steps; the second fix for `NaturalNumber` (own numeral overloading, a more advanced feature); the `volume` exercise; the source's forward references.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (Lean code card, reduction ladder, type tag, recipe card, countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a long method card torn away, leaving one line and its value | — |
| S0-2 | a menu card, four courses written in as said | — |
| S1-1 | one kitchen floor plan, two doors fed by one pantry | — |
| S1-2 | mise en place: four ramekins filled as their words are said | — |
| S1-3 | the kitchen's dark corners lit; side effects declared on the label | `exposure` |
| S1-4 | a utensil drawer, four compartments filled | — |
| S1-5 | the terminal turning a quarter-turn into the infoview; `\alpha` folding into α | — |
| S2-1 | an expression reduced in a pan, steam stopping at the value | `fractalNoise` |
| S2-2 | a measuring jug emptied and refilled; a name tag tied to a fixed value | `liquidContours` |
| S2-3 | three ingredients on a kitchen scale, one reading | — |
| S2-4 | the tighter operator pulling its numbers close | — |
| S2-5 | a bench scraper sweeping brackets and commas off the board | — |
| S2-6 | a bowl inside a bowl; loose arguments rolling off the counter | — |
| S2-7 | two pans on two burners, the false condition putting one out | — |
| S2-8 | an empty plate at the pass beside a half-filled recipe card | — |
| S2-9 | two nestings folding into one merged result tile (pause ring) | — |
| S3-1 | a jar's label read line by line; memory dots behind the jar | `dotGrid` |
| S3-2 | a pantry shelf of Nat jars running off the frame | — |
| S3-3 | an egg tray that empties and stops; a kitchen timer rolling round | — |
| S3-4 | a sealed jar's label scanned; the jar tipped onto a plate | — |
| S3-5 | a two-jar tray refused by a one-jar holder | — |
| S4-1 | a prep list ticked top to bottom; threads from the use up to the names | — |
| S4-2 | a definition unfolding into a recipe card | — |
| S4-3 | the recipe annotated in pencil, each name struck and its value written over | — |
| S4-4 | a pasta roller with its type on the side; `-` and `>` making `→` | — |
| S4-5 | a card that hands back a smaller card (callback S2-8); the type leaning right | `skew` |
| S4-6 | a table laid for three, one seat taken (pause ring) | — |
| S5-1 | the alias label peeled back by its corner | `cornerPin` |
| S5-2 | a conversion chart inside a cupboard door, read by name | — |
| S5-3 | a glass label over `Nat`; dough rising over its bowl | — |
| S6-1 | the menu card returned, each course with its dish (callbacks S0-2, S2-1, S3-2, S4-5, S5-3) | — |
| S6-2 | the first line, faint, under the title (callback S0-1) | — |
