# Evidence, Please *(working title)*
### Propositions, proofs and type classes in Lean, in four parts: evidence and lookups that can't miss; classes and instances; how the instance search is steered; and the instances, defaults and conversions Lean writes for you

*An outline for four videos on* Functional Programming in Lean, *the "Propositions, Proofs, and Indexing" pages and the "Overloading and Type Classes" pages that follow them: source text in the coordinator's scratch folder, `interlude.txt` and `classes.txt`. Builder tags like *[Positive Numbers]* name the source headings, for the builder only. Every program and Lean message on screen was run with Lean 4.36.0-rc2 (`~/.elan/toolchains/leanprover--lean4---v4.36.0-rc2/bin/lean`, called by full path; no shim, no `lake`, nothing fetched). `check/check.py` runs all 79 cases in a scratch copy and diffs against `check/expected/`: 79/79 match, and 79/79 are identical under Lean 4.33.0.*

Rendered videos (Remotion, 1920×1080) with an ElevenLabs voiceover: eleven_multilingual_v2 for experiments, eleven_v4 for the final.
- **Four videos, each standalone.**
  - ***Evidence, Please*** (Part 1, ~14 min): propositions and nonsense; propositions as types and evidence as values; `rfl`, `Prop` and `theorem`; tactics, goals, `decide`, `simp`, `grind`; the connectives and their evidence; a lookup as a small theorem, evidence as an argument, `?` and `!`; three messages you may meet (`def` versus `abbrev`, `Inhabited`, a stray space); arrays; a non-empty list with an in-bounds proposition and a lookup that takes evidence.
  - ***Count from One*** (Part 2, ~13 min): why overloading by type falls short; type classes and instances; `Pos`; `Plus`, `HAdd`/`Add`, `ToString`, `Mul`; numerals through `Zero`, `One` and `OfNat`; `LT4`; `OfNat Pos (n + 1)`; instance implicits, the table, unification; instances that need instances, and the search tree when it succeeds and when it fails; why `OfNat.ofNat` takes its number explicitly.
  - ***Found by Search*** (Part 3, ~13 min): mixed-type addition; `HAdd` with three types; a stuck search; output parameters; default instances; every operator as a class (arithmetic and bitwise tables); `GetElem`, with `Pos` and `Bool` indices; `==` and `=`; `Decidable` and `if`; `LT`/`LE` for `Pos`, `inferInstance`; `Ord`.
  - ***Written for You*** (Part 4, ~14 min): `Hashable` and `mixHash`; deriving; `Append`/`HAppend`; functors, `<$>`, one layer down, the two rules, default methods and `mapConst`; coercions: paths, `Coe Pos Nat`, chains and circles, `Option`, only on a mismatch, `CoeDep`, `CoeSort`, `CoeFun`, and their limits; instance constructor syntax; `example`.

  "Part 1" to "Part 4" are labels for the builder. No video says them, and none mentions another. Parts 2–4 recap what they need in a sentence or two where it's used: `Pos` and its `OfNat` instance (Part 3 S1.1, Part 4 S1.2), the non-empty list and its in-bounds proposition (Part 3 S4.1), and the instance table (each part draws it afresh).
- **It never points at its source.** Not "the book", "chapter", "interlude", "section", "listing", "exercise", or a page. It names no people. No forward references: the source's pointers ahead ("discussed in another section", "a feature that has not yet been introduced") are answered on the spot or dropped.
- **First-chapter material is recapped where needed,** in a clause: `#eval`/`#check` (Part 1 S1.5), structures with `{ … }` (Part 1 S6.2), polymorphic `PPoint` (Part 2 S5.4), `deriving Repr` (Part 4 S2.1), interpolated strings and `IO.println` (Part 2 S3.1), `IO` reading a line (Part 4 S5.1).
- **Code and messages are exact,** as Lean 4.36.0-rc2 prints them (Appendix A lists every difference from the printed text). Lean's command-line `error(lean.synthInstanceFailed):` codes and file positions are dropped from the cards, as the editor shows them. A message is cropped to the lines being discussed and labelled *output trimmed*. Code that isn't in the source is tagged *for example* and is in `check/`; anything drawn that isn't real output is tagged *illustration* or *sketch* (other languages, always grey).
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each video has **three pause beats** except Part 4, which has two, each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, moving only while the narration is on it. During a countdown only the question and the ring show, and nothing moves. No signature device repeats within a video, across the four, or from earlier outlines in `products/` (grepped; Appendix F). The exceptions are the named recurring elements, and callbacks named as such.
- **Heavy effects (Remotion `@remotion/effects`), each used once in the four videos, for one meaning:**
  - **Part 1:**
    - `grayscale`, sentences that aren't propositions, drained of colour: not false, outside (S1-1);
    - `outline`, both sides of an equation traced as silhouettes that coincide or don't (S1-4);
    - `regionBlur`, the long proof a tactic builds, real and checked but out of sight (S2-2);
    - `halftone`, a crash offered as a value of an empty type: a forgery, printed dots (S5-2);
    - `pattern`, an array as one cell repeated edge to edge in memory (S6-1);
    - `magnify`, a lens showing how far `¬` reaches (S6-3).
  - **Part 2:**
    - `shrinkwrap`, per-type copies of an overloaded method, each sealed to its one type (S0-1);
    - `dropShadow`, a class card casting the same shadow as type cards: a class is a type (S2-1);
    - `tint`, a superseded instance, still in the table, no longer chosen (S3-2);
    - `linearGradientTint`, the two-way bridge between `OfNat α 0` and `Zero α` (S4-2);
    - `radialProgressivePixelate`, `?m.1`, an unknown drawn as unresolved detail (S5-1);
    - `emboss`, an instance as a structure value with real contents (S5-3).
  - **Part 3:**
    - `scale`, a `Nat` stretched to fit the slot a `Pos` fixed, and springing back (S1-1);
    - `thermalVision`, a stuck search: known types hot, the unknown result cold (S2-1);
    - `colorCorrection`, an unwanted default spreading a colour cast down a program to an error far away (S3-1);
    - `waves`, inputs that never run out, behind the row of function inputs (S5-2);
    - `vibrance`, decidable propositions lifted to the vividness of Booleans (S5-3);
    - `lut`, `>` and `≥` graded into the colours of `<` and `≤`: the same classes (S5-4).
  - **Part 4:**
    - `hue`, equal values given equal colours by their hashes (S1-1);
    - `flannel`, the woven sameness of a hand-written forty-line diff (S2-2);
    - `rings`, one ring per `some` that a coercion adds (S5-4);
    - `bevelAlpha`, the `x :: xs` shape a dependent coercion accepts, raised as a key (S5-6);
    - `longShadows`, a monoid casting the shadow of its carrier type (S6-1);
    - `halftoneLinearGradient`, a coercion chain getting harder to read towards its far end (S6-5).

  Unused from the pool: `sphere`, `zigzag` (24 of 26 used).
- **JS devices** (invented, each used once, for one meaning; none in the ledger of `JS_ANIMATION_CAPABILITIES.md` §11; Appendix C has the ledger rows):
  - **Part 1:** Rapier **index carriage** on a prismatic joint, the index stopped where the list ends (S0-1); D3 **checking lanes**, `scaleBand` lanes, `def`s checked in sequence and `theorem` proofs side by side (S1-5); Matter.js **weld split**, `And` evidence taken apart and one half handed to `Or.inl` (S3-2).
  - **Part 2:** three.js **morph-target numeral**, one mesh with a target per `OfNat LT4 n` instance, and no target for 4 (S4-3); Matter.js **instance sieve**, collision filters set from the instance table, `Pos` falling past `[Zero α]` (S5-2); D3 **search tree**, `d3.tree` from Lean's own `synthInstance` trace, succeeding for `Add (PPoint Nat)` and backtracking to failure for `Zero Pos` (S5-4, S5-5).
  - **Part 3:** D3 **output wheel**, a radial `d3.cluster`, inputs on the inner rings choosing the output leaf (S2-3); Matter.js **default springs**, spring constraints whose stiffness the attribute raises from 0 (S3-3); three.js **input row into fog**, infinitely many inputs for function equality (S5-2).
  - **Part 4:** three.js **lathe from a profile**, `LatheGeometry` turning the type's profile into its derived instance, regrown when the type changes (S2-1, S2-2); D3 **course rescale**, `d3.line` through fixed linear scales, mapped one layer and two layers down, and collapsed by a law-breaking map (S4-2, S4-3); Rapier **coercion rope**, links on spherical joints, one per coercion in a chain (S5-3).
- **Mono rules:** ⇒ never ⟹; 1/2 never ½. Lean's own `→`, `↦` (only in instance-table drawings), `⊢`, `∧`, `∨`, `¬`, `≤`, `≥`, `↑`, `⟨⟩`, `·`, `<$>`, `&&&`, `|||`, `^^^`, `~~~`, `<<<`, `>>>` and `?m.16` must be checked in JetBrains Mono with ligatures off (`<$>`, `>>>`, `|||` and `==` must not join).

---

## 0. Production frame

| | Part 1 · *Evidence, Please* | Part 2 · *Count from One* | Part 3 · *Found by Search* | Part 4 · *Written for You* |
|---|---|---|---|---|
| **Target runtime** | ≈ 13.9 min: S0–S7, 25 beats, about 11,500 characters at about 14 a second, plus three 4 s pauses | ≈ 12.7 min: S0–S6, 24 beats, about 10,700 characters, plus three pauses | ≈ 12.3 min: S0–S6, 24 beats, about 10,350 characters, plus three pauses | ≈ 13.8 min: S0–S8, 26 beats, about 11,500 characters, plus two pauses |
| **Assumed audience** | Has written a few Lean definitions: `def`, `#eval`, `#check`, `List`, `String`, structures, pattern matching, `Option`, implicit type arguments. | Same. No proofs needed beyond "a proposition is a type". | Same, plus `Pos` and type classes, recapped in a sentence where used. | Same, plus classes, instances, out-params, recapped where used. |
| **Thesis** | A proposition is a type, and a proof is a value of it that Lean checks. Tactics build that value for you. A lookup in square brackets is a small theorem about the position, proved behind the scenes or handed back to the caller. | Overloading by type can't be named in a polymorphic signature. A type class can: it names the operations, instances supply them per type, and Lean finds the instance by searching its table, building instances from instances. Numerals are overloaded too, number by number. | Instance search starts only when its inputs are known. Output parameters let an instance decide the rest; default instances fill gaps. Every operator, from `+` to `[]` to `<`, is a class. An `if` needs a `Decidable` instance. | Lean writes code for you: derived instances that track the type, default methods, and coercions inserted where a type doesn't fit, each with its own rules and limits. A functor's map changes only the entries. |
| **One-line answer** | Evidence, please. | Count from one, and let Lean find the instances. | Inputs choose; the search does the rest. | Write the type; Lean writes the rest. |

**Terminology** (say each once, where it first appears):
- **Part 1:** proposition; proof; evidence; reflexivity (`rfl`); `Prop`; theorem; tactic; goal; proof state; turnstile; decision procedure; `decide`; `simp`; `grind`; connective; constructor; implication; in bounds; option; `abbrev`; unfold; `Inhabited`; instance table (named only); array; non-empty list; head; tail.
- **Part 2:** overloading; polymorphic; type class; instance; method; namespace; heterogeneous; homogeneous ("same type"); literal; numeral; automatic implicit argument; metavariable (shown as "question mark", named once); instance implicit; unification; recursive instance search; structure.
- **Part 3:** input parameter; output parameter (`outParam`, said "out-param"); stuck; type annotation; default instance; attribute; desugaring ("shorthand"); bitwise; fixed-width; `GetElem`; Boolean equality; propositional equality; decidable; `Decidable`; `inferInstance`; `Ordering`; `Ord`.
- **Part 4:** hash; `UInt64`; `mixHash`; deriving; code generator ("deriving handler"); append; functor; map; identity function; composition; default method; constant function; coercion; chain; dependent coercion; sort; carrier; monoid; `CoeFun`; serializer; field notation; `example`.

### Notation on screen: the Lean series' visual language
- **Ground and type,** from the Remotion kit (`products/every-time-round/video/src/kit.tsx`, as copied for the Lean series): ground #16181d, panels #1f232b, text #f3efe6, dim #a3a9b6; Figtree for words, JetBrains Mono for code, ligatures off.
- **Colour roles:**
  - values and literals (numbers, strings, `true`/`false` as data, evidence chips) gold;
  - types, classes as types, propositions as types (`Nat`, `Pos`, `Prop`, `1 + 1 = 2` when shown as a type) teal #5ec4b6;
  - constructors and keywords (`def`, `theorem`, `abbrev`, `class`, `instance`, `where`, `by`, `Pos.one`, `Or.inl`, `some`) lilac;
  - functions and commands (`#eval`, `#check`, `Pos.plus`, `toNat`, the `<$>` map) blue;
  - errors rose; warnings orange; checked answers and accepted lines green; unknowns (`?m.…`, `?u.…`, `u_1`) and other languages grey (slate).
- **Recurring elements, all parts:**
  - the **Lean code card**, the infoview reply (`Info`) and the error card (`Nope`), from `partN/video/src/lean.tsx` (`LeanCard`, `Info`, `Nope`), as in the earlier Lean videos;
  - the **countdown ring**;
  - **the goal panel** (Part 1 only): the infoview under a small *goal* heading, with a *facts you may assume* band above the `⊢` line;
  - **the instance table** (Parts 1–4; introduced in Part 1 S5-2): a narrow ruled panel at the right, headed *instances*. Each row reads `Class Type ↦ implementation`; the newest row drops in on top. A lookup is a marker running down from the top; a found row lights; a failed search leaves an empty rose row at the foot, named. Rows with instance arguments show a dashed link down to the row they need. Superseded rows stay, tinted (Part 2 S3-2). It is a drawing of what Lean does, tagged *illustration* the first time in each part; real instance names appear only where Lean printed them.
  - **the adapter** (Part 4 only): a small lilac clip that snaps onto a value when a coercion is inserted, labelled with the function Lean inserted where `#check` shows it.
- **Never more than about 4 lines of text** besides a code card, a reply or a message.
- **Worlds:**
  - All four parts draw their few metaphors from **an orienteering race in a forest**: the white-and-hatched control flag; a runner's control card with numbered boxes and a pin punch; the magenta course on a white map, start triangle and numbered control circles; a map's grid reference; a course scaled on the map.
  - It is used only where it shows the mechanism: a punched box as evidence, and no box for a control not on the course (Part 1 S1-2, S7-2); controls numbered from one (Part 2 S0-3, S1-1, S6-2); control 3 plus five more is control 8, and a Boolean grid reference (Part 3 S0-2, S4-4, S6-2); a course as a list of points, mapped and scaled (Part 4 S0-2, S4-2, S4-3, S8-2). Code, replies and messages stay plain.
  - Grepped: only `model-checked-rust` part 2 has an "orienteering route card", as one device; no earlier outline uses a race, control card, punch or course map as a world. None of the banned worlds is used.

### Running examples (all run with Lean 4.36.0-rc2; `check/`)
- **Part 1:**
  - **Lookups:** `woodlandCritters` (`"hedgehog"`, `"deer"`, `"snail"`); `[3]` fails with `⊢ 3 < woodlandCritters.length` (`p1_index`); `third` without evidence (`⊢ 2 < xs.length`, `p1_third`) and with it (`"snail"`); `third ["rabbit"] (by decide)`, *decide proved … is false* (`p1_rabbit`); `thirdOption` (`some "snail"`, `none`) and `[1]!` (`"deer"`) (`p1_third_ok`).
  - **Proofs:** `onePlusOneIsTwo := rfl`, and `1 + 1 = 15` with its two errors (`p1_rfl`); `1 + 1 = 2 : Prop`; the `theorem` versions (`p1_theorem`); `5 < 18 := rfl` refused, `by decide` accepted (`p1_rfl_lt`); `And.intro`, `Or.inl`/`inr` signatures, `andImpliesOr` and its unused-variable warning, the five `by decide` theorems (`p1_connectives`); `def` hides the proposition from `simp` and `decide`, `abbrev` doesn't (`p1_unfold`, `p1_unfold_abbrev`).
  - **Messages:** `Inhabited α` (`p1_inhabited`, fixed in `p1_inhabited_fix`); `woodlandCritters [1]`, *Function expected* (`p1_space`).
  - **Arrays and non-empty lists:** `northernTrees` (size `4`, `"elm"`, `⊢ 8 < northernTrees.size`) (`p1_array`); `idahoSpiders` with `get?` at 0, 4, 5 (`p1_nel`); `inBounds` as an `abbrev`, the two theorems, `get 4 (by decide)` → `"Cat-faced Spider"` (`p1_nel2`).
- **Part 2:**
  - **`Pos`:** `7` refused (`OfNat Pos 7`), `+` and `*` refused (`HAdd Pos Pos ?m.3`, `HMul Pos Pos ?m.3`) (`p2_pos`, `p2_pos_ops`); `Plus` (`Plus : Type → Type`, `plus 5 3` → `8`, `Plus Float` refused) (`p2_plus`); `Add Pos` (`p2_add`); `posToString` output and `"There are 7"` (`p2_tostring`); `[7, 49, 14]` (`p2_mul`); `(1 : Pos)` → `1` (`p2_one`); `LT4.three`, `LT4.zero`, `OfNat LT4 4` refused (`p2_lt4`); `eight`, and `OfNat Pos 0` refused (`p2_ofnat_pos`); `(7 : Pos) + 7` → `14`, `(8 : Pos) * 2` → `16` (`p2_close`, *for example*).
  - **Polymorphism:** `IO.println : ?m.1 → IO Unit` and `@IO.println`'s full type; `@Add.add` (`p2_println`); `sumOfContents` → `10`, `Zero Pos` refused (`p2_sum`); `PPoint` addition `{ x := 31, y := 42 }` (`p2_ppoint`); the two real search traces (`p2_search_trace`); `@OfNat.ofNat` (`p2_one`); the `Zero`/`OfNat 0` and `One`/`OfNat 1` bridges (`p2_zero_one_bridge`).
- **Part 3:**
  - **Search:** `(3 : Pos) + (5 : Nat)` and the reverse → `8` (`p3_hadd`); `HPlus` stuck, then annotated → `8` (`p3_hplus_stuck`); with `outParam` → `8` (`p3_hplus_out`); the `HPlus α α α` instance, `HPlus.hPlus 5 3 : Nat`, `HPlus.hPlus 5 : ?m.2 → ?m.3` (`p3_default`), and with `@[default_instance]`, `Nat → Nat` (`p3_default2`); `fun x => x + 5 : Nat → Nat`, `5 : Nat`, `5 : Int`, the bitwise examples (`p3_literal_default`).
  - **Indexing:** the `NonEmptyList` instance, `"Banded Garden Spider"`, `"Wolf Spider"`, `⊢ idahoSpiders.inBounds 9` (`p3_getelem`); `Pos` index: `"deer"`, `"snail"`, `⊢ woodlandCritters.length > Pos.toNat 3` (`p3_getelem_pos`); `Bool` index: `3`, `5` (`p3_getelem_bool`).
  - **Equality and order:** `false`, `true`, `BEq (Nat → Nat)` refused, the function equality as a `Prop`, its `funext` proof, `2 < 4 : Prop`, `1`, the `Decidable` failure (`p3_eq`); `Decidable (3 < 5)` refused (`p3_ord`); `"less"`, `"more"`, `Ordering.lt`/`eq`/`gt` (`p3_ord2`); the `inferInstance` mismatch (`p3_ord_mismatch`); `GT.gt`/`GE.ge` unfold to `<`/`≤` (`p3_operators`, `p3_ge`).
- **Part 4:**
  - **Hashing and deriving:** hashes of `1` and `2` as `Pos` (`0`, `7999773623304365860`), `mixHash`'s type, the `BinTree` instances (`p4_hash`); derived `BEq`/`Hashable` (`p4_deriving`, `p4_extras`); the `Spider` clause (`p4_deriving_clause`); *No deriving handlers … `ToString`* (`p4_deriving_tostring`).
  - **Append and functors:** the two appends (`p4_append`); the `<$>` examples and instances (`p4_functor`); the course scaled and collapsed (`p4_course`); `bothX id` → `{ x := 3, y := 3 }`, `swapped` → `{ x := 5, y := 3 }` (`p4_functor_bad`, `p4_extras`); `concat` → `"Wolf Spider"` (`p4_concat`); `mapConst` → `[0, 0, 0]` (`p4_extras`).
  - **Coercions:** `fileDumper` run on `critters.txt` (`p4_coe_path`); `drop (2 : Pos)` refused, then `[3, 4]` and `List.drop (Pos.toNat 2) …` (`p4_coe_pos_err`, `p4_coe_pos`); `B.b` (`p4_coe_circular`); `some (some (some "Please don't tell me"))` (`p4_coe_option`); `392` refused, then fixed (`p4_coe_ofnat`, `p4_coe_ofnat_fix`); `lastSpider`, birds accepted, `noBirds` refused (`p4_coe_nel`, `p4_coe_nel_empty`); the unannotated `lastSpider` and the field error (`p4_coe_nel_noann`, `p4_coe_nel_field`); `foldMap` → `17`, `160`, `"hds"` and `if true = true then 1 else 2 : Nat` (`p4_coesort`); `add5 3` refused, then `8`; the JSON response (`p4_coefun`, `p4_coefun2`); `Display` and `example` (`p4_conveniences`).

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S3.4, A less-than.** `rfl` proves `2 + 3 = 5` and `15 - 8 = 7`. Does it prove `5 < 18`? *(No: it proves equalities only. `by decide` does.)*
  2. **S4.3, Just a rabbit.** `third ["rabbit"] (by decide)`: what happens? *(It fails, and `decide` says the proposition is false.)*
  3. **S5.1, Behind a name.** Change one word so that `simp` and `decide` can prove `OnePlusOneIsTwo`. *(`abbrev`.)*
- **Part 2:**
  1. **S2.3, Adding decimals.** `plus 5.2 917.25861` with instances for `Nat` and `Pos` only. *(An error: `failed to synthesize Plus Float`.)*
  2. **S3.3, Times.** `[seven * Pos.one, seven * seven, Pos.succ Pos.one * seven]`. *(`[7, 49, 14]`.)*
  3. **S5.2, Asking for instances.** Does `fourPos.sumOfContents` work? *(No: `Zero Pos`.)*
- **Part 3:**
  1. **S3.4, A function with a five.** The type of `fun x => x + 5`? *(`Nat → Nat`, by two default instances.)*
  2. **S4.3, Counting from one.** `woodlandCritters[(1 : Pos)]`? *(`"deer"`; the hedgehog is out of reach.)*
  3. **S5.4, Less than, for Pos.** `if (3 : Pos) < 5 then …` with only `LT Pos`? *(An error: `Decidable (3 < 5)`.)*
- **Part 4:**
  1. **S4.3, A careless map.** `bothX id { x := 3, y := 5 }`? *(`{ x := 3, y := 3 }`: the first rule is broken.)*
  2. **S5.5, Only on a mismatch.** `392` as an `Option (Option (Option Nat))`: will Lean add three `some`s? *(No: a missing `OfNat` instance isn't a type mismatch.)*

---

# PART 1 · *Evidence, Please* (~14 min)

*Effects:* `grayscale` (S1-1), `outline` (S1-4), `regionBlur` (S2-2), `halftone` (S5-2), `pattern` (S6-1), `magnify` (S6-3). *JS devices:* Rapier **index carriage** on a prismatic joint (S0-1); D3 **checking lanes** (S1-5); Matter.js **weld split** (S3-2). *World:* an orienteering race in a forest (S0-2, S1-2, S7-2).

## S0. Cold open (~0.8 min) *[Interlude, opening]*

**S0.1: A position that isn't there**
- Here's a list of three animals. Square brackets after it pick out one entry by position, counting from zero. Position zero is the hedgehog. Position two is the snail. Now ask for position three. In most languages that compiles, and the program fails when it runs. Lean won't compile it. It says it tried to prove that three is less than the length of the list, and couldn't. Behind that message are three ideas: propositions, proofs, and tactics.
- *On screen:* the code; `"hedgehog"` and `"snail"` in the infoview; then the error for `oops`, *output trimmed* to its first line and its goal.
  ```lean
  def woodlandCritters : List String :=
    ["hedgehog", "deer", "snail"]

  def hedgehog := woodlandCritters[0]
  def snail := woodlandCritters[2]

  def oops := woodlandCritters[3]
  ```
  ```text
  failed to prove index is valid, possible solutions:
    …
  ⊢ 3 < woodlandCritters.length
  ```

*Animation, slide S0-1*
- Rapier **index carriage** on a prismatic joint (*invented*; its only use). Under the list's three gold cells runs a steel rail, seen from a low angle. On it sits a small carriage, the index, joined to the rail by a slider that allows one motion only, along the rail. The joint's travel limit is set from the list: the stop is bolted just past cell 2, computed as `length − 1`. On "Position zero", the carriage glides under `"hedgehog"` and the cell lifts a few pixels; on "Position two", it glides on under `"snail"`.
- On "ask for position three", the code card's last line types in and the carriage is driven on towards a cell that isn't there. It meets the stop, rebounds a centimetre and settles against it; nothing has run yet, and the stop is where the compiler stands. On "couldn't", the rose goal line `⊢ 3 < woodlandCritters.length` is stamped on the stop's face.
- On "three ideas", three words set under the rail, *propositions · proofs · tactics*. End state: the carriage at the stop, the goal on it, the three words. The physics is for looks; where the stop stands comes from the list's length.

**S0.2: Title**
- Title "Evidence, Please"; subtitle "propositions, proofs, and lookups that can't miss".
- *On screen:* the title card.

*Animation, slide S0-2*
- The orienteering race, its first appearance, *illustration*: a forest clearing at first light in thin paper-white line art. A control flag, the white-and-hatched kite that marks a checkpoint, hangs from its stake, turning slowly a quarter turn on its cord. Clipped to the stake, a pin punch on a short chain; the title is printed on the flag's white half.
- The subtitle sets under the stake. Nothing else moves.

## S1. Propositions and evidence (~3.3 min) *[Propositions and Proofs]*

**S1.1: True, false, or neither**
- A proposition is a statement that can be true or false. One plus one equals two is a proposition. So is one plus one equals fifteen; it's just false. All birds can fly; Paris is the capital of France. All propositions. But some grammatical sentences aren't. One plus green equals ice cream. At least one gorg is a fleep. They aren't false. They don't mean anything. And Lean is about one kind of proposition only: the mathematical kind, which depends on nothing but definitions. It has nothing to say about birds or capitals.
- *On screen:* two columns, built line by line. *Propositions:* `1 + 1 = 2`; addition is commutative; there are infinitely many prime numbers; `1 + 1 = 15`; Paris is the capital of France; Buenos Aires is the capital of South Korea; all birds can fly. *Not propositions:* 1 + green = ice cream; all capital cities are prime numbers; at least one gorg is a fleep. Then a caption: "Lean: mathematical propositions only".

*Animation, slide S1-1*
- The left column builds in the series' colours: each sentence on a small card, values gold in the two equations. On "it's just false", the `1 + 1 = 15` card gets a thin rose underline, but stays in the column with the others: false is still a proposition.
- On "some grammatical sentences aren't", the three nonsense cards set in the right column in the same colours. On "They don't mean anything", `grayscale` (its only use) drains the right column, and only it, to flat grey, from full colour to none over a second: not false, not true, simply outside.
- On "nothing but definitions", the three sentences about the world in the left column (birds, Paris, Buenos Aires) dim to half; the two equations and the two sentences about numbers stay bright. End state: a bright mathematical group, a dimmed world group, a grey nonsense column, and the caption.

**S1.2: A punch on the card**
- A proof is a convincing argument that a proposition is true. Proofs written for people skip the tedious steps. Lean lets you skip them too, then fills in every missing step itself, and checks each one by machine. Think of an orienteering race. Runners find control points in a forest, and at each one they punch a box on their card. If a runner says they visited control three, the punch in box three is the evidence. For a control that isn't on the course, there's no punch anyone could show.
- *On screen:* "proof: a convincing argument"; "Lean fills in the missing steps, and checks each one"; the control card, *illustration*.

*Animation, slide S1-2*
- Two short lines type on. On "fills in every missing step", the second line opens like a fan into a dozen thin grey steps beneath it, each with a green tick appearing in turn, fast: the steps a person skipped.
- On "orienteering race", the fan folds away and a runner's control card slides in, the race's world: three numbered boxes and a course list beside them, *1 · 2 · 3*. On "punch a box", the pin punch from the title comes down on box 1, then 2, and leaves each time its own pattern of pin holes. On "control three", it punches box 3.
- On "isn't on the course", a pencilled claim appears under the card, *visited control 7*. The punch hovers over the card, finds no box numbered 7, and lifts away without striking. End state: three punched boxes, and an unanswerable claim.

**S1.3: Propositions are types**
- In Lean, this idea is built into the type system. A type says what counts as a program of that type. Nat arrow List String: anything with that type is a function from a number to a list of strings. A proposition is a type too. It says what counts as evidence that the statement is true. To prove it, you give Lean a piece of evidence, and Lean checks it, the same way it checks any value against its type. If the statement is false, there's no evidence to give.
- *On screen:* two rows: `Nat → List String` with "what counts as a program of this type"; `1 + 1 = 2` with "what counts as evidence that it's true"; then `1 + 1 = 15` with "no evidence exists".

*Animation, slide S1-3*
- The first row: `Nat → List String` in teal, and below it a gold value, `fun n => …` (*sketch*), rising to meet it. On "checks", a thin teal line joins them and both settle: a value accepted by its type.
- On "A proposition is a type too", the second row's statement is drawn in the same teal as the type above it, the same weight and size; the two rows now look alike, which is the point. Below it a gold evidence chip, labelled only *evidence*, rises and is joined by the same teal line.
- On "there's no evidence to give", the third row, `1 + 1 = 15`, sets below; the space under it is a dashed outline, and nothing rises into it. End state: three rows, two joined, one empty.

**S1.4: Reflexivity**
- Here's the simplest piece of evidence. One plus one equals two can be written in Lean directly, as a type. Its evidence is R-F-L, short for reflexivity: everything is equal to itself. R-F-L proves an equality when both sides are already the same value. One plus one computes to two, so the definition is accepted. Try it on one plus one equals fifteen, and Lean says type mismatch: R-F-L has the type, something equals the same something, but the type expected has two different sides. It adds that one plus one isn't the same as fifteen.
- *On screen:* the code; then the two errors for line 2, as Lean prints them. *Output trimmed:* today's Lean also warns that line 1 holds a proof in a `def` (shown in S1-5).
  ```lean
  def onePlusOneIsTwo : 1 + 1 = 2 := rfl

  def onePlusOneIsFifteen : 1 + 1 = 15 := rfl
  ```
  ```text
  Type mismatch
    rfl
  has type
    ?m.16 = ?m.16
  but is expected to have type
    1 + 1 = 15
  ```
  ```text
  Not a definitional equality: the left-hand side
    1 + 1
  is not definitionally equal to the right-hand side
    15
  ```

*Animation, slide S1-4*
- The first line alone, large. On "both sides are already the same value", `outline` (its only use) traces each side of the `=` with a bright edge, as a silhouette. The left silhouette is the shape of `1 + 1`; on "computes to two", the left side reduces in place to `2`, and its outline redraws as the shape of `2`. The two outlines are laid over each other and coincide; the line ticks green.
- On "one plus one equals fifteen", the second line sets below and the same thing happens: `1 + 1` becomes `2`, but its outline is laid over `15`'s and they don't coincide; the mismatch shows as rose where the two edges part.
- On "type mismatch", the first message opens in the infoview, its `?m.16 = ?m.16` drawn as two identical outlines side by side; on "isn't the same as fifteen", the second message sets under it. End state: two lines, one green, one rose, and the two messages.

**S1.5: A theorem**
- So what's the type of a proposition? Hash-check one plus one equals two, and Lean says: Prop. Type is the type of data types, like Nat and String. Prop is the type of propositions. A proposition that's been proved is called a theorem, and Lean has a keyword for it: theorem, instead of def. It tells readers this is a proof, and it helps Lean. With a definition, which value you chose matters: an addition that always returns zero is wrong. With a proof, only the fact that there is evidence matters. So nothing after it waits for its details, and Lean can check proofs side by side. Today's Lean even warns you when a def holds a proof.
- *On screen:* `#check (1 + 1 = 2)` with `1 + 1 = 2 : Prop`; then the theorem version, which compiles; then the warning for `def onePlusOneIsTwo`, *output trimmed*.
  ```lean
  def OnePlusOneIsTwo : Prop := 1 + 1 = 2

  theorem onePlusOneIsTwo : OnePlusOneIsTwo := rfl
  ```
  ```text
  Definition `onePlusOneIsTwo` is a proposition; use `theorem` instead of `def`
  ```

*Animation, slide S1-5*
- D3 **checking lanes** (*invented*; its only use), *illustration*: a timeline drawn with `d3.scaleBand` lanes, one lane per processor core, four lanes, time running left to right. Five declarations of a small file wait at the left as bars: two `def`s whose values later code uses, three `theorem`s.
- On "which value you chose matters", the run is shown with everything as `def`: each bar is checked in one lane, and each later bar waits for the bar it depends on to finish, so they line up end to end. On "only the fact that there is evidence matters", the same run again with the three proofs as `theorem`s: each theorem's statement is checked in place, and its proof bar drops into a free lane and is checked there, side by side with the rest. The file finishes sooner, and the finish line is drawn where it lands.
- On "warns you", the warning sets in the infoview in orange. End state: the two timelines, one long and one short, the `Prop` line and the warning. The lane timings are drawn, not measured.

## S2. Tactics (~1.4 min) *[Tactics]*

**S2.1: Goals and by**
- Writing evidence out by hand gets tedious, so proofs are usually written with tactics. A tactic is a small program that builds evidence for you. It works on the proof state: the goal, which is what's left to prove, shown after a turnstile sign, and the facts you're allowed to assume. Each tactic turns the goal into new goals, and the proof is complete when there are none left. The word by starts tactic mode. Here one tactic, decide, finishes the goal. Decide runs a decision procedure: a program that works out whether a statement is true or false, and builds the evidence either way. It's for concrete values, like one and two.
- *On screen:* the code; the goal panel, `⊢ 1 + 1 = 2`; then, after `decide`, an empty goal panel with the caption "no goals left".
  ```lean
  theorem onePlusOneIsTwo : 1 + 1 = 2 := by
    decide
  ```

*Animation, slide S2-1*
- The goal panel, the series' infoview under a small heading *goal*, recurring in this video. On "shown after a turnstile sign", `⊢ 1 + 1 = 2` sets in it, and the `⊢` takes a short gold underline. Above it an empty band, labelled *facts you may assume*, stays empty for now.
- On "turns the goal into new goals", a sketch beside the panel (*illustration*) splits one goal card into two smaller cards, then one of those into nothing, the count in the corner going 1, 2, 1, 0.
- On "decide", the word types into the code card; the goal line in the panel is tested and fades out, leaving the caption *no goals left*. End state: the theorem, an empty panel.

**S2.2: Why tactics**
- Tactics take care of the boring parts of a proof. They keep working when a definition changes a little. And because one tactic proves many different statements, Lean can run them for you, behind the scenes. That's what happens when you index a list: a tactic tries to prove the position is in bounds, using facts about arithmetic and anything already known. Two more tactics matter. Simp, short for simplify, rewrites the goal into the simplest form it can, often until it's plainly true. Behind it, a long, detailed proof is built, but you never see it. And grind uses methods from automatic solvers. It never stops halfway: it proves the whole goal, or fails.
- *On screen:* three lines, one per reason; then `simp` with "rewrites the goal until it's simple"; `grind` with "proves it all, or fails".

*Animation, slide S2-2*
- The three reasons as three short lines. On "behind the scenes", the cold open's list (callback to S0-1) slides up small beside them: a lookup `woodlandCritters[2]`, and a faint *tactic* tag behind the brackets, running.
- On "Simp", a goal card `⊢ 0 + n = n` (*for example*) is rewritten twice beside its name, ending as a green `True`. On "a long, detailed proof is built", a tall box opens under it, packed with dense lines of proof term, and `regionBlur` (its only use) blurs everything inside the box's rectangle: built, checked, and out of sight. The box stays, blurred.
- On "grind", one more card is tried and either goes fully green or fully rose, nothing between. End state: three reasons, the blurred proof box, two tactic names.

## S3. Connectives (~2.4 min) *[Connectives]*

**S3.1: And**
- Logic has building blocks too: and, or, not, true, false, and implies. They're called connectives, and each one says what counts as its evidence. To prove this and that, you prove both. So evidence for an and is a pair: evidence for the left side, and evidence for the right. In Lean, it's built by a constructor, And dot intro, which takes the two pieces. One plus one equals two, and Str appended with ing equals String: And dot intro, R-F-L, R-F-L. Decide finds that proof on its own, too.
- *On screen:* `#check @And.intro` and its reply; the two proofs.
  ```lean
  theorem addAndAppend' : 1 + 1 = 2 ∧ "Str".append "ing" = "String" :=
    And.intro rfl rfl

  theorem addAndAppend : 1 + 1 = 2 ∧ "Str".append "ing" = "String" := by
    decide
  ```
  ```text
  @And.intro : ∀ {a b : Prop}, a → b → a ∧ b
  ```

*Animation, slide S3-1*
- The six connectives' names set in a row in lilac and fade back. On "a pair", two gold evidence chips, labelled *for A* and *for B*, slide together side by side under an `∧` and are joined by a short bar.
- On "And dot intro", the `#check` reply sets in the infoview; its `a → b → a ∧ b` lights piece by piece as the two chips enter: one argument, then the other, then the pair.
- On "R-F-L, R-F-L", the two chips are relabelled `rfl` and `rfl`, each sitting under its own side of the long statement. On "on its own", the `by decide` version types beneath. End state: the pair under the statement, two proofs.

**S3.2: Or, and implies**
- Or is different. To prove this or that, you need only one side, so there are two constructors: Or dot in-L takes evidence for the left side, and Or dot in-R for the right. Implication is a function. Evidence that this implies that is a function turning evidence for this into evidence for that. And because evidence is data, you can take it apart. Here's a proof that an and implies an or. It's a function. It matches on the pair, takes out the left evidence, and hands it to in-L. The right evidence is never used, and Lean even warns about that.
- *On screen:* the two `#check` replies; the proof; the unused-variable warning's first line, *output trimmed*.
  ```lean
  theorem andImpliesOr : A ∧ B → A ∨ B :=
    fun andEvidence =>
      match andEvidence with
      | And.intro a b => Or.inl a
  ```
  ```text
  @Or.inl : ∀ {a b : Prop}, a → a ∨ b
  @Or.inr : ∀ {a b : Prop}, b → a ∨ b
  Variable name `b` is not explicitly referenced.
  ```

*Animation, slide S3-2*
- Matter.js **weld split** (*invented*; its only use). The pair from S3-1 (callback) as one compound body with weight, two blocks `a` and `b` welded by a stiff constraint, the weld drawn as a short gold bar. It rests on a ledge. Below the ledge stand two open cradles, `Or.inl` and `Or.inr`, each shaped to take one block.
- On "take it apart", the `match` line lights and the weld constraint is removed: the two blocks part. On "hands it to in-L", block `a` is nudged off the ledge, falls and settles in the `Or.inl` cradle, which closes round it. Block `b` slides to the other end of the ledge and stops there, untouched.
- On "Lean even warns", a small orange flag rises beside `b` and the warning's line types in. End state: `a` in `Or.inl`, `b` left on the ledge. The physics is for looks; which block goes where is the code's.

**S3.3: True, false, not**
- Two more. True has exactly one piece of evidence, True dot intro. False has none at all; that's what makes it false. Not, in front of a statement, is a function that would turn evidence for it into evidence for False. Since nothing is evidence for False, that function can exist only if the statement has no evidence either. Decide handles all of these when everything is concrete, from one plus one equals two or three is less than five, to False implies True.
- *On screen:* the table, row by row; then the five theorems, which all compile.
  | Connective | Lean | Evidence |
  |---|---|---|
  | True | `True` | `True.intro : True` |
  | False | `False` | none |
  | A and B | `A ∧ B` | `And.intro : A → B → A ∧ B` |
  | A or B | `A ∨ B` | `Or.inl : A → A ∨ B` or `Or.inr : B → A ∨ B` |
  | A implies B | `A → B` | a function from evidence for A to evidence for B |
  | not A | `¬A` | a function from evidence for A to evidence for `False` |
  ```lean
  theorem onePlusOneOrLessThan : 1 + 1 = 2 ∨ 3 < 5 := by decide
  theorem notTwoEqualFive : ¬(1 + 1 = 5) := by decide
  theorem trueIsTrue : True := by decide
  theorem trueOrFalse : True ∨ False := by decide
  theorem falseImpliesTrue : False → True := by decide
  ```

*Animation, slide S3-3*
- The table's rows set one at a time. In the *Evidence* column each cell holds gold chips where evidence exists: one chip for `True`; for `False`, a dashed empty cell that stays empty however long the slide holds.
- On "Not, in front of a statement", the `¬A` row draws a thin arrow from an `A` chip towards the empty `False` cell; on "only if the statement has no evidence either", the `A` chip at the arrow's tail fades to a dashed outline too: nothing goes in, so nothing has to come out.
- On "Decide handles all of these", the five theorems type in one after another, each one's line briefly lit as Lean accepts it. End state: the table, the five lines.

**S3.4: A less-than** *(pause beat)*
- A question. R-F-L proves two plus three equals five, and fifteen minus eight equals seven. Does R-F-L prove that five is less than eighteen?
- 4 s.
- It doesn't. R-F-L proves equalities only, and five is less than eighteen isn't one. Lean says so: the conclusion should be an equality. The statement is still true, and by decide proves it.
- *On screen:* the four theorems; then the message, *output trimmed*; then the `by decide` version.
  ```lean
  theorem a1 : 2 + 3 = 5 := rfl
  theorem a2 : 15 - 8 = 7 := rfl
  theorem a4 : 5 < 18 := rfl
  theorem a5 : 5 < 18 := by decide
  ```
  ```text
  Not a definitional equality: the conclusion should be an equality, but is `(Nat.succ 5).le 18`
  ```

*Animation, slide S3-4*
- The first three lines, without `a5`. Stillness; only the question and the ring.
- On "It doesn't", the two equalities' `=` signs light green and the `<` in the third line lights rose: R-F-L has the shape *something = the same something*, and there's no `=` here to fit it. The message opens under it, with `(Nat.succ 5).le 18` dimmed as a detail.
- On "by decide proves it", the `a5` line types in and is accepted. End state: three green lines and the message.

## S4. Evidence as an argument (~2.2 min) *[Evidence as Arguments; Indexing Without Evidence]*

**S4.1: A list of any length**
- Back to lookups. Here's a function, third, that returns the entry at position two of any list. Lean rejects it, with the same message as before. This time the goal is: two is less than the length of xs. Above the goal are the facts Lean has to work with: alpha is a type, and xs is a list of alphas. Nothing there says how long xs is. It might have three entries. It might have none, or one, or two. So there's nothing to prove the goal from.
- *On screen:* the code; the message, *output trimmed* to its first line, the two facts and the goal.
  ```lean
  def third (xs : List α) : α := xs[2]
  ```
  ```text
  failed to prove index is valid, possible solutions:
    …
  α : Type ?u.3
  xs : List α
  ⊢ 2 < xs.length
  ```

*Animation, slide S4-1*
- The goal panel (recurring) opens beside the code, now with its *facts* band filled: `α : Type ?u.3` and `xs : List α`, the `?u.3` in grey. On "the goal is", `⊢ 2 < xs.length` sets beneath them.
- On "It might have three entries", a ghost list of three cells appears beside `xs`, with a marker at position two that finds its cell. On "none, or one, or two", the ghost list changes length, 0, 1, 2, and the marker hangs each time over empty space.
- On "nothing to prove the goal from", the ghost list fades out, and the *facts* band is shown to hold no line about length. End state: the code, the panel.

**S4.2: The caller brings the evidence**
- So make the caller bring the evidence. Add an argument named ok, whose type is: the length of xs is greater than two. That isn't a test that runs. It's a proposition, and ok must be evidence that it's true. Inside the function, ok is a fact Lean can use, and the lookup is accepted. Now whoever calls third has to prove their list is long enough. For a list you can see, by decide does that, and third of woodland critters is snail.
- *On screen:* the code; `#check (woodlandCritters.length > 2)` with `woodlandCritters.length > 2 : Prop`; the call and `"snail"`.
  ```lean
  def third (xs : List α) (ok : xs.length > 2) : α := xs[2]

  #eval third woodlandCritters (by decide)
  ```

*Animation, slide S4-2*
- The goal `⊢ 2 < xs.length` from S4-1 (callback) sits in the function body. On "Add an argument", it lifts out of the body and travels up into the parameter list, where it becomes the teal type of a new parameter, `(ok : xs.length > 2)`. Inside the body, the *facts* band gains a line, `ok : xs.length > 2`, and the lookup's brackets settle.
- On "whoever calls third", the camera pans down to a call site below the definition, and the parameter's teal type is seen arriving there as an empty space after `woodlandCritters`.
- On "by decide", `(by decide)` types into the space; it is tested against the concrete list, and a gold evidence chip fills the space. `"snail"` prints. End state: definition and call, the obligation moved from inside to outside.

**S4.3: Just a rabbit** *(pause beat)*
- Now call third on a list with one entry, rabbit, and ask decide for the evidence again. What happens?
- 4 s.
- It fails, and the message says more than "I couldn't". Decide works out the answer either way. Here it found the statement false: tactic decide proved that the proposition, the length of the list with rabbit in it is greater than two, is false.
- *On screen:* the call; then the message.
  ```lean
  #eval third ["rabbit"] (by decide)
  ```
  ```text
  Tactic `decide` proved that the proposition
    ["rabbit"].length > 2
  is false
  ```

*Animation, slide S4-3*
- The call alone, the empty evidence space after `["rabbit"]` shown as in S4-2. Stillness; the question and the ring.
- On "It fails", the space stays empty and its outline turns rose. On "Decide works out the answer either way", a small balance beside it, *illustration*, settles on the side labelled *false*: the decision was made, not abandoned.
- The message types in, `["rabbit"].length > 2` in its middle line lit rose. End state: the call, the message.

**S4.4: Without evidence**
- When a proof isn't practical, there are two other ways to write a lookup. A question mark after the brackets gives you an option: some of the entry if it's there, and none if it isn't. Third option of woodland critters is some snail. Of a list of two, it's none. An exclamation mark, read bang, also checks while the program runs, but instead of an option it gives the entry itself, and stops the program with an error if it's out of bounds. Woodland critters, position one, bang, is deer.
- *On screen:* the code and its three replies.
  ```lean
  def thirdOption (xs : List α) : Option α := xs[2]?

  #eval thirdOption woodlandCritters
  #eval thirdOption ["only", "two"]
  #eval woodlandCritters[1]!
  ```
  ```text
  some "snail"
  none
  "deer"
  ```

*Animation, slide S4-4*
- The three forms of lookup side by side as small labels: `xs[i]` *needs evidence*, `xs[i]?`, `xs[i]!`. On "question mark after the brackets", the `?` form lights, and two outcomes branch below it: a gold `some` card that opens to show its entry, and an empty `none` card.
- On "Third option of woodland critters", the `some "snail"` branch lights; on "Of a list of two", the `none` branch.
- On "bang", the `!` form lights, and a small clock symbol appears on it: the check moves from writing time to running time. `"deer"` prints. End state: three forms, the `?` branches, three replies.

## S5. Messages you may meet (~2.1 min) *[Messages You May Meet]*

**S5.1: Behind a name** *(pause beat)*
- Simp and decide don't look inside a definition made with def. Name the proposition one plus one is two with def, as before, and try to prove it by simp. Lean says: simp made no progress. By decide: failed to synthesize Decidable, one plus one is two. Neither can see the equation behind the name. Change one word in the definition, and both proofs go through. Which word?
- 4 s.
- Abbrev. A definition made with abbrev is unfolded wherever it's used, so simp and decide see one plus one equals two, and both succeed.
- *On screen:* the code and both messages, *output trimmed*; then the same file with `abbrev`, which compiles.
  ```lean
  def OnePlusOneIsTwo : Prop := 1 + 1 = 2

  theorem onePlusOneIsStillTwo : OnePlusOneIsTwo := by
    simp

  theorem onePlusOneIsStillTwo' : OnePlusOneIsTwo := by
    decide
  ```
  ```text
  `simp` made no progress
  ```
  ```text
  failed to synthesize
    Decidable OnePlusOneIsTwo
  ```

*Animation, slide S5-1*
- The name `OnePlusOneIsTwo` drawn as a folded note card standing on the definition line; the equation is written inside the fold, and only the name shows on the outside. On "simp made no progress", a small `simp` tag reads the outside of the card and turns back; the first message sets. On "By decide", the same with a `decide` tag, and the second message.
- Stillness for the question; only the ring.
- On "Abbrev", `def` is rewritten as `abbrev` in the code, and the card unfolds flat in one motion, `1 + 1 = 2` now face up. The two tactic tags try again and both lines turn green; the messages clear. End state: the open card, the corrected code.

**S5.2: Crashing needs a value**
- A stranger one. Unsafe third uses bang, so it needs no evidence at all. Yet Lean refuses it: failed to synthesize, Inhabited alpha. The reason: Lean is a logic too. A crashing program still has a type, and must stand for some value of it. If a type had no values, like a false proposition, a crash would conjure one: fake evidence. So only types known to have at least one value may crash. Lean keeps a table of them, and an unknown alpha isn't in it. Ask for it in square brackets, Inhabited alpha, and the function compiles.
- *On screen:* the code and the message, *output trimmed*; then the version that asks for `[Inhabited α]` (*for example*) and `"snail"` for the three animals.
  ```lean
  def unsafeThird (xs : List α) : α := xs[2]!
  ```
  ```text
  failed to synthesize instance of type class
    Inhabited α
  ```
  ```lean
  def unsafeThird [Inhabited α] (xs : List α) : α := xs[2]!
  ```

*Animation, slide S5-2*
- On "a false proposition", a crash is drawn as a sealed envelope stamped *crash*, offered towards the empty `False` cell from S3-3 (callback), as if it were evidence. On "fake evidence", `halftone` (its only use) is applied to the envelope alone: under it the envelope breaks into printed dots, a forgery, not a real value, and the cell refuses it.
- On "Lean keeps a table", **the instance table** appears for the first time, a recurring element from here on: a narrow ruled panel at the right, headed *instances*, with rows such as `Inhabited Nat`, `Inhabited String`, `Inhabited (List α)` (*for example*). A lookup for `Inhabited α` runs down the rows and finds none; an empty rose row is left at the bottom with that name.
- On "Ask for it", `[Inhabited α]` types into the signature, and the empty row is filled from the caller's side, a dashed link out to *whoever calls*. The code compiles. End state: the table, the fixed signature.

**S5.3: One space too many**
- And one that's easy to make. Put a space between the list and the brackets, and Lean reads the line another way. A space means a function is being applied. So Lean thinks you're calling woodland critters as a function, with a list holding the number one as its argument. It says: function expected. Woodland critters has the type List String. It's not a function.
- *On screen:* the line and the message.
  ```lean
  #eval woodlandCritters [1]
  ```
  ```text
  Function expected at
    woodlandCritters
  but this term has type
    List String

  Note: Expected a function because this term is being applied to the argument
    [1]
  ```

*Animation, slide S5-3*
- `woodlandCritters[1]` in large code type. On "Put a space", the `[1]` steps one character to the right, leaving a visible gap.
- On "A space means a function is being applied", the brackets re-colour: `[1]` was the lookup's grey punctuation and becomes a gold list value, and `woodlandCritters` is lit in function blue, a function call drawn in the series' colours.
- On "function expected", its type `List String` sets under it in teal, and the blue drains back to white. End state: the spaced line and the message.

## S6. Arrays, and lists that can't be empty (~2.3 min) *[Arrays and Indexing: Arrays; Non-Empty Lists]*

**S6.1: Arrays**
- Lists aren't the only things with positions. Lean's arrays are usually faster. A list is a chain of cells, each pointing to the next, so reaching position ninety means following ninety pointers. An array is one unbroken block of memory, so every position is a single step away. You write an array like a list, with a hash sign in front. Northern trees has size four, and at position two is elm. Position eight doesn't compile: Lean can't prove that eight is less than the size. Changing an array normally means making a changed copy, but if nothing else refers to it, Lean changes it in place.
- *On screen:* the code and its replies; the message for position eight, *output trimmed* to its first line and its goal.
  ```lean
  def northernTrees : Array String :=
    #["sloe", "birch", "elm", "oak"]

  #eval northernTrees.size
  #eval northernTrees[2]
  #eval northernTrees[8]
  ```
  ```text
  4
  "elm"
  failed to prove index is valid, possible solutions:
    …
  ⊢ 8 < northernTrees.size
  ```

*Animation, slide S6-1*
- On "a chain of cells", a list is drawn as four cells scattered at different heights, each with an arrow to the next; a marker follows the arrows one hop at a time to reach the last.
- On "one unbroken block", the four cells are gathered into one strip, and `pattern` (its only use) repeats a single cell edge to edge into a long, even band, the array's memory, with no gaps and no arrows; a marker jumps straight to any cell along it.
- On "a changed copy", the strip is duplicated with one cell changed; on "changes it in place", the copy is withdrawn and the original's cell changes where it stands. End state: the code, the replies, one strip.

**S6.2: A head and a tail**
- You can write your own lookups that ask for evidence. A non-empty list is a structure with a head, its first entry, and a tail, an ordinary list that may be empty. So it always has at least one entry. Idaho spiders has five. A lookup that returns an option has three cases. Position zero is the head. Past zero with an empty tail, there's nothing. Otherwise, look one position earlier in the tail. Or, shorter: after zero, look in the tail, one place earlier, with a question mark.
- *On screen:* the structure; `idahoSpiders`; both versions of `get?`; replies for positions 0, 4 and 5 (*for example*).
  ```lean
  structure NonEmptyList (α : Type) : Type where
    head : α
    tail : List α

  def NonEmptyList.get? : NonEmptyList α → Nat → Option α
    | xs, 0 => some xs.head
    | {head := _, tail := []}, _ + 1 => none
    | {head := _, tail := h :: t}, n + 1 => get? {head := h, tail := t} n
  ```
  ```lean
  def NonEmptyList.get? : NonEmptyList α → Nat → Option α
    | xs, 0 => some xs.head
    | xs, n + 1 => xs.tail[n]?
  ```
  ```text
  some "Banded Garden Spider"
  some "Cat-faced Spider"
  none
  ```

*Animation, slide S6-2*
- `idahoSpiders` drawn as one gold head cell, set apart and slightly larger, then a gap, then four tail cells. On "always has at least one entry", the head cell is shown on its own with the tail emptied: still a value.
- On "three cases", the three arms of the first `get?` light in turn, each with the matching picture: the head taken; an empty tail with nothing to give; a lookup that drops the head, steps into the tail and counts one less.
- On "shorter", the first version folds into the second, its last two arms merging into `xs.tail[n]?`. The three replies print. End state: the spiders, the short version, three replies.

**S6.3: In bounds, by proof**
- Which positions are valid? With one entry, only zero. With two, zero and one. In general, a position is valid if it's no more than the length of the tail. Write that as a proposition, in-bounds, and write it with abbrev, so the tactics can see through the name. Now decide proves that two is in bounds for Idaho spiders, and that five isn't. The not sign reaches over everything after it. And a lookup can now take evidence, and return the entry itself, not an option.
- *On screen:* the code; `"Cat-faced Spider"` for position four (*for example*).
  ```lean
  abbrev NonEmptyList.inBounds (xs : NonEmptyList α) (i : Nat) : Prop :=
    i ≤ xs.tail.length

  theorem atLeastThreeSpiders : idahoSpiders.inBounds 2 := by decide

  theorem notSixSpiders : ¬idahoSpiders.inBounds 5 := by decide

  def NonEmptyList.get (xs : NonEmptyList α)
      (i : Nat) (ok : xs.inBounds i) : α :=
    match i with
    | 0 => xs.head
    | n + 1 => xs.tail[n]

  #eval idahoSpiders.get 4 (by decide)
  ```

*Animation, slide S6-3*
- The spiders from S6-2 (callback), with position numbers under them, 0 to 4. On "With one entry", only the head shows, with `0` green; "With two", one tail cell joins, `0` and `1` green. On "no more than the length of the tail", the full list returns, the tail's four cells are bracketed with the label `xs.tail.length = 4`, and the green numbers run 0 to 4, the last one exactly at the bracket's end.
- On "decide proves", the two theorems type in; a marker stands at 2, inside the green run, then at 5, past it. On "The not sign reaches over everything after it", `magnify` (its only use) sets a lens over `¬idahoSpiders.inBounds 5`; inside the lens a pair of faint brackets draws itself from just after `¬` to the end of the line, `¬(idahoSpiders.inBounds 5)`, and the lens lifts.
- On "the entry itself", `get` types in, and its call at 4 returns `"Cat-faced Spider"`, a plain string with no `some` round it. End state: the code, the reply.

## S7. Close (~0.6 min) *[Interlude, summary of ideas]*

**S7.1: What a proof is for**
- So: a proposition is a statement, and in Lean it's a type. Evidence is a value of that type, and a proof is giving Lean that value to check. And-evidence is a pair, or-evidence is one side, an implication is a function. Tactics build evidence for you. And a lookup in square brackets is a small theorem, proved behind the scenes, or handed back to the caller to prove.
- *On screen:* four lines: "proposition = type"; "evidence = a value of it"; "tactics build evidence"; "`xs[i]` needs `i` in bounds, proved".

*Animation, slide S7-1*
- The four lines set one by one. Beside each, a small picture from earlier in this video returns (callbacks): the two outlines that coincide (S1-4), the welded pair parting (S3-2), the goal panel emptying (S2-1), the index carriage against its stop (S0-1).
- On "handed back to the caller", the carriage's stop is shown to be the very `ok` parameter from S4-2, the rail now bolted to the function's signature. End state: four lines, four pictures.

**S7.2: Show your card**
- Next time Lean stops you at a lookup and shows you a goal, you'll know what it's asking for. Not a test. A piece of evidence: that the position is really there.
- *On screen:* `⊢ 3 < woodlandCritters.length`; then "Evidence, please."

*Animation, slide S7-2*
- The finish of the orienteering race (callback to S0-2 and S1-2), *illustration*: the control card from S1-2 is handed across a table and read; its three punched boxes are checked against the course list and the official's pen ticks the line.
- On "really there", the goal from the cold open sets over the card, and the closing words *Evidence, please.* set under it. End state: the card, the goal, the line.

---

# PART 2 · *Count from One* (~13 min)

*Effects:* `shrinkwrap` (S0-1), `dropShadow` (S2-1), `tint` (S3-2), `linearGradientTint` (S4-2), `radialProgressivePixelate` (S5-1), `emboss` (S5-3). *JS devices:* three.js **morph-target numeral** (S4-3); Matter.js **instance sieve** with collision filters (S5-2); D3 **search tree** with backtracking, `d3.tree` (S5-4, S5-5). *World:* the orienteering race, controls numbered from one (S1-1, S6-2).

## S0. Cold open (~1.5 min) *[Overloading and Type Classes, opening]*

**S0.1: Plus, for some types only**
- In many languages, the built-in types get special treatment. In C or Java, plus adds whole numbers and decimals, but not the big numbers from someone else's library. Some languages let you overload an operator, or a method, for a new type, and the compiler picks the version by the types. But overloading has a limit. Suppose a method is overloaded for strings, byte arrays and files. A second method that should work for any of those can't say so. It has to be overloaded again, once per type, and so on, all the way up. And some operators end up defined for every pair of types, sensible or not, like equality in Java, which can crash or quietly give a wrong answer.
- *On screen:* `a + b` with `int`, `double`: accepted; `BigNumber`: refused (grey, other-language code, *sketch*); then `size(String)`, `size(byte[])`, `size(File)` (*sketch*) and a second method `describe(…)` copied three times beneath them.

*Animation, slide S0-1*
- Grey other-language snippets (*sketch*, not Lean). On "not the big numbers", `BigNumber` slides up to the `+` and is turned back; the two built-ins sit on either side of it, at ease.
- On "once per type", three overloads of `size` stand in a row, and a second method, `describe`, has to be copied under each one. On "and so on, all the way up", a third level copies again under each copy, nine boxes now. On "can't say so", `shrinkwrap` (its only use) wraps each copy in clear film, drawn tight to its one type, its wrinkles following the box: sealed, each copy usable for its own type and no other.
- On "every pair of types", a small grid of `==` cells fills in rose wherever the pair makes no sense, a string beside a number. End state: the wrapped copies, the rose grid.

**S0.2: Classes of types**
- Lean's answer is the type class, an idea that comes from Haskell. A type class describes a set of operations that can be overloaded. To overload them for a type, you write an instance: an implementation of each operation for that type. The class Add describes types that can be added, and the instance of Add for Nat says how. The words class and instance have little to do with classes and objects in object-oriented languages. A type class is closer to an interface in Java or C sharp. One difference: you can write an instance for a type you didn't write yourself. That makes it most like a trait in Rust.
- *On screen:* "type class: a set of overloadable operations"; "instance: their code for one type"; `Add` and `instance : Add Nat` as labels; then a three-column strip: "Java/C# interface · Rust trait · Lean type class", with "instances for other people's types" ticked under the last two.

*Animation, slide S0-2*
- The class `Add` as a lilac label with one empty slot, *add*, under it. On "you write an instance", a card `Add Nat` docks beneath and its slot fills with blue *Nat.add* text, the implementation for one type.
- On "little to do with classes and objects", a grey sketch of an object-oriented class box, fields and a pointer to an object, appears beside it and is crossed off with one stroke.
- On "an interface", the strip sets with three columns; on "a type you didn't write yourself", a green tick lands under *Rust trait* and *Lean type class*, none under *interface*. End state: the class, its instance, the strip.

**S0.3: Title**
- Title "Count from One"; subtitle "type classes, instances, and the search that finds them".
- *On screen:* the title card.

*Animation, slide S0-3*
- The orienteering race returns, *illustration*: a start triangle drawn in magenta on a white map sheet, with the control circles of a short course after it, numbered *1, 2, 3, 4*. There is no control zero; the start is a triangle, not a number.
- The title sets beside the course; the numeral *1* on the first circle takes a brief gold underline. End state: the course and the title.

## S1. Positive numbers (~1.3 min) *[Positive Numbers]*

**S1.1: A type that starts at one**
- Some numbers are never zero. Line and column numbers in a compiler's messages start at one. The length of a non-empty list is never zero. Controls on a course are numbered from one. Instead of using Nat and checking everywhere that the number isn't zero, you can make a type that has only positive numbers. It's like Nat, with one difference: the starting case is one, not zero. A Pos is either one, or the successor of another Pos.
- *On screen:* "line 1, column 1" in a compiler message (*sketch*); the declaration.
  ```lean
  inductive Pos : Type where
    | one : Pos
    | succ : Pos → Pos
  ```

*Animation, slide S1-1*
- A compiler message (*sketch*) with its `1:1` position lit; then a non-empty list's length `5`, lit; then the course from S0-3 (callback) with its numbers lit. On "checking everywhere", a row of small grey `assert n ≠ 0` (*sketch*) tags crowds into a function and is swept out.
- On "the starting case is one", the declaration types in. Beside it, a short row of values builds: `Pos.one`, then `Pos.succ` wraps it, then wraps that, each wrap a lilac ring round the last.
- On "not zero", a zero slot at the start of the row is drawn dashed and stays empty. End state: the declaration and three nested values.

**S1.2: Exact, but awkward**
- The type is exact, but awkward to use. Writing seven as a number is rejected: failed to synthesize, Of-Nat, Pos, seven. Numerals in Lean can stand for many types, but this one has no way to be a Pos. So you write seven as six successors of one. Adding with plus fails too, failed to synthesize, H-Add, Pos, Pos, and so does multiplying. Each message starts with failed to synthesize. That means an overloaded operation hasn't been implemented for this type. And it names the class that needs an instance.
- *On screen:* the three definitions and their messages, *output trimmed* to two lines each.
  ```lean
  def seven : Pos := 7

  def seven : Pos :=
    Pos.succ (Pos.succ (Pos.succ (Pos.succ (Pos.succ (Pos.succ Pos.one)))))

  def fourteen : Pos := seven + seven
  def fortyNine : Pos := seven * seven
  ```
  ```text
  failed to synthesize instance of type class
    OfNat Pos 7
  failed to synthesize instance of type class
    HAdd Pos Pos ?m.3
  failed to synthesize instance of type class
    HMul Pos Pos ?m.3
  ```

*Animation, slide S1-2*
- `def seven : Pos := 7` types in; the `7` turns rose and the first message sets. On "six successors of one", the long version types under it, its six `Pos.succ` words counted off by six small gold ticks over them.
- On "Adding with plus fails too", the two operator lines type in and their messages set below.
- On "names the class", the class name in each message, `OfNat`, `HAdd`, `HMul`, lifts out of its line in lilac and lines up at the right as three labels: the work still to do. End state: code, messages, three class names.

## S2. Classes and instances (~2.2 min) *[Classes and Instances; Overloaded Addition]*

**S2.1: Anatomy of a class**
- A type class has a name, some parameters, and some methods. Here's one called Plus. Its parameter, alpha, is the type being overloaded. Its one method, plus, takes two alphas and returns an alpha. Method doesn't mean what it means for objects. There's no object and no private state. It's simply an operation that can be overloaded. And a type class is itself a type. The type of Plus is Type arrow Type: give it a type, alpha, and you get the type of ways to overload plus for alpha.
- *On screen:* the declaration, with three labels: *name*, *parameter*, *method*; then `#check Plus` (*for example*) and `Plus : Type → Type`.
  ```lean
  class Plus (α : Type) where
    plus : α → α → α
  ```

*Animation, slide S2-1*
- The declaration types in. On "a name, some parameters, and some methods", three thin brackets point to `Plus`, `(α : Type)` and the `plus` line, each with its label.
- On "no object and no private state", a grey object box (*sketch*) with a lock icon on its fields appears beside `plus` and dissolves.
- On "a type class is itself a type", the whole class card lifts off the page, and `dropShadow` (its only use) gives it a soft shadow on the page below, the same shadow as two type cards, `Nat` and `String`, lifted beside it: the same kind of thing. On "Type arrow Type", `Plus : Type → Type` sets under the three. End state: the declaration, three lifted cards, the type.

**S2.2: Writing an instance**
- To overload plus for Nat, write an instance. The colon after the word instance is there because Plus Nat is a type. Each method gets a value; here plus is Nat dot add. Methods live in a namespace named after the class, so it's Plus dot plus. Open just that one name, and plus five three is eight. For Pos, write the addition: one plus anything is its successor, and a successor plus anything is the successor of the smaller sum. Add an instance for Pos, and plus works on both types. Fourteen is plus seven seven.
- *On screen:* the code; `8`.
  ```lean
  instance : Plus Nat where
    plus := Nat.add

  open Plus (plus)

  #eval plus 5 3

  def Pos.plus : Pos → Pos → Pos
    | Pos.one, k => Pos.succ k
    | Pos.succ n, k => Pos.succ (n.plus k)

  instance : Plus Pos where
    plus := Pos.plus

  def fourteen : Pos := plus seven seven
  ```

*Animation, slide S2-2*
- **The instance table** (recurring) slides in at the right, empty, headed *instances*. On "write an instance", the instance types in, and a row `Plus Nat ↦ Nat.add` drops into the table.
- On "Open just that one name", `open Plus (plus)` types in, and the long name `Plus.plus` in a small call beside it shortens to `plus`; `8` prints.
- On "Add an instance for Pos", the second instance types in, and a row `Plus Pos ↦ Pos.plus` drops in on top of the first: newest first. End state: the code, two rows in the table.

**S2.3: Adding decimals** *(pause beat)*
- With those two instances, what does plus five point two, nine hundred seventeen point two five eight six one give?
- 4 s.
- An error. There's no instance of Plus for Float, so Lean says: failed to synthesize, Plus Float. It looked in its table and found nothing for that type.
- *On screen:* the line; then the message, *output trimmed*.
  ```lean
  #eval plus 5.2 917.25861
  ```
  ```text
  failed to synthesize instance of type class
    Plus Float
  ```

*Animation, slide S2-3*
- The line, and the table with its two rows. Stillness; the question and the ring.
- On "no instance of Plus for Float", a lookup marker runs down the table past `Plus Pos` and `Plus Nat`, and stops at the bottom on an empty rose row labelled `Plus Float`. The message sets. End state: the table, the empty row, the message.

**S2.4: The real plus sign**
- Lean's own plus sign is shorthand for a class named H-Add, for heterogeneous addition. Writing ex plus why means H-Add dot H-add, ex, why. Heterogeneous means the two sides may have different types: an instance could add a Nat to a Float and give a Float. There's a simpler class, Add, where both sides have the same type, and the library is set up so that an Add instance is found when H-Add's two types match. So an instance of Add for Pos is enough, and seven plus seven works.
- *On screen:* `x + y` ⟶ `HAdd.hAdd x y`; then the code.
  ```lean
  instance : Add Pos where
    add := Pos.plus

  def fourteen : Pos := seven + seven
  ```

*Animation, slide S2-4*
- `x + y` sits large; on "shorthand for", the `+` opens like a lid to show `HAdd.hAdd` underneath, the two operands sliding to its sides.
- On "different types", `HAdd` is shown with two arms carrying differently coloured operands, a `Nat` and a `Float`, joining into one `Float` result.
- On "an instance of Add for Pos is enough", a row `Add Pos ↦ Pos.plus` drops into the table, and a dashed link runs from it to the library's own row beneath, `instHAdd : [Add α] → HAdd α α α`, as Lean prints it: the same-type route. `seven + seven` is accepted. End state: the code, the table with three rows.

## S3. Strings and multiplication (~1.5 min) *[Conversion to Strings; Overloaded Multiplication]*

**S3.1: Showing a Pos**
- Another built-in class is To-String. Its instance decides how a value appears inside an interpolated string, and how I-O dot print-line shows it. One way to show a Pos is to reveal its structure. Pos-to-string takes a Boolean that says whether it's at the top, and wraps each inner successor in parentheses. Use it for a To-String instance, and the result is informative, but overwhelming.
- *On screen:* the code; then the output.
  ```lean
  def posToString (atTop : Bool) (p : Pos) : String :=
    let paren s := if atTop then s else "(" ++ s ++ ")"
    match p with
    | Pos.one => "Pos.one"
    | Pos.succ n => paren s!"Pos.succ {posToString false n}"

  instance : ToString Pos where
    toString := posToString true

  #eval s!"There are {seven}"
  ```
  ```text
  "There are Pos.succ (Pos.succ (Pos.succ (Pos.succ (Pos.succ (Pos.succ Pos.one)))))"
  ```

*Animation, slide S3-1*
- The code types in. On "wraps each inner successor in parentheses", the `paren` line lights, and beside it the nested lilac rings from S1-1 (callback) are drawn as text, each inner ring gaining a pair of brackets.
- On "informative, but overwhelming", the output types out along one long line that runs past the edge of the frame; the frame pans right to follow it to the closing quote, and back. End state: the code, the long output.

**S3.2: The newest instance wins**
- Every Pos has a matching Nat. Pos to-Nat converts it, and then To-String for Nat does the rest. Write a second instance that does that, and there are seven. When there's more than one instance, the most recent takes precedence. And because Pos now has a To-String instance, hash-eval seven just prints seven.
- *On screen:* the code; `"There are 7"`; `7`.
  ```lean
  def Pos.toNat : Pos → Nat
    | Pos.one => 1
    | Pos.succ n => n.toNat + 1

  instance : ToString Pos where
    toString x := toString (x.toNat)

  #eval s!"There are {seven}"
  #eval seven
  ```

*Animation, slide S3-2*
- On "Write a second instance", a row `ToString Pos ↦ via toNat` drops into the table on top of `ToString Pos ↦ posToString` (shown arriving at the start of the beat, above the addition rows).
- On "the most recent takes precedence", `tint` (its only use) washes the older row in a pale slate colour at 0.6: still in the table, no longer chosen. A lookup marker runs down from the top and stops at the new row without reaching the tinted one.
- On "just prints seven", the two outputs set. End state: the code, the table with the older row tinted.

**S3.3: Times** *(pause beat)*
- Multiplication works the same way: times is shorthand for H-Mul, and for two arguments of the same type, an instance of Mul is enough. Here it is for Pos. Now: seven times one, seven times seven, and two times seven. What does Lean print?
- 4 s.
- Seven, forty-nine, and fourteen, each shown through the To-String instance.
- *On screen:* the code; then `[7, 49, 14]`.
  ```lean
  def Pos.mul : Pos → Pos → Pos
    | Pos.one, k => k
    | Pos.succ n, k => n.mul k + k

  instance : Mul Pos where
    mul := Pos.mul

  #eval [seven * Pos.one,
         seven * seven,
         Pos.succ Pos.one * seven]
  ```

*Animation, slide S3-3*
- The code types in; a row `Mul Pos ↦ Pos.mul` drops into the table. Stillness for the question and the ring.
- On "Seven, forty-nine, and fourteen", the three results type in one at a time under their three expressions. End state: the code, the list.

## S4. Numbers you can type (~2.4 min) *[Literal Numbers]*

**S4.1: Zero and one**
- Writing out constructors is tiresome. A function from Nat to Pos would have problems of its own. Pos can't be zero, so the function would have to give a bigger number than you asked for, or an option. And calling it everywhere would make Pos much clumsier than Nat. When an exact type is clumsy, people stop using it. So Lean lets you overload the numbers themselves, with three classes: Zero, One, and Of-Nat. Zero is for types with a value naturally written zero. Pos has none, so it gets no instance. One is for a value naturally written one, and for Pos that's Pos dot one. With that instance, one, as a Pos, prints one.
- *On screen:* `Nat → Pos`, with two crossed options: "0 ↦ 1?" and "`Option Pos`"; then the code and `1`.
  ```lean
  class Zero (α : Type) where
    zero : α

  class One (α : Type) where
    one : α

  instance : One Pos where
    one := Pos.one

  #eval (1 : Pos)
  ```

*Animation, slide S4-1*
- An arrow `Nat → Pos`. On "a bigger number than you asked for", `0` goes in and `1` comes out, and the pair is struck through. On "or an option", the arrow's end grows into `Option Pos`, a box around every answer, and that is struck through too.
- On "three classes", three lilac labels set: `Zero`, `One`, `OfNat`. On "it gets no instance", the `Zero` label gets an empty dashed row under it for Pos, and it stays empty.
- On "Pos dot one", a row `One Pos ↦ Pos.one` drops into the table; `1` prints. End state: three class labels, the code, `1`.

**S4.2: A class that takes a number**
- Every other numeral goes through Of-Nat. This class has two parameters. The first is the type. The second isn't a type at all: it's the number written in the program. So an instance can be for one particular number and not the others. Types in Lean are values like any other, so nothing stops a class from taking a plain number. It also lets the library connect the classes. Wherever there's an instance of Of-Nat for zero, there's a Zero instance, and the other way round. The same goes for Of-Nat one, and One.
- *On screen:* the class, with its unnamed `Nat` parameter labelled "the literal itself"; then two two-way arrows: `OfNat α 0 ⟷ Zero α` and `OfNat α 1 ⟷ One α`.
  ```lean
  class OfNat (α : Type) (_ : Nat) where
    ofNat : α
  ```

*Animation, slide S4-2*
- The class types in. On "isn't a type at all", the `(_ : Nat)` parameter lights gold, a value colour, against the teal of `α`, and a numeral `7` from S1-2 (callback) drops into it.
- On "for one particular number", a row in the table reads `OfNat ? 7` with the `7` gold, as one number's own instance.
- On "connect the classes", the two two-way arrows draw. `linearGradientTint` (its only use) runs along each arrow, from the lilac of `OfNat` at one end to the lilac of `Zero` (or `One`) at the other, with the blend in the middle: one fact, reachable from either end. End state: the class and the two arrows.

**S4.3: Less than four**
- Here's a type with four values, the numbers below four. Any numeral at all would make no sense for it, but zero to three do. So write four instances: Of-Nat L-T-four zero is L-T-four zero, and so on up to three. Three, as an L-T-four, is L-T-four three. Zero is L-T-four zero. And four is still rejected: failed to synthesize, Of-Nat, L-T-four, four.
- *On screen:* the type; the four instances; `LT4.three`, `LT4.zero`; the message for `(4 : LT4)`, *output trimmed*.
  ```lean
  inductive LT4 where
    | zero
    | one
    | two
    | three

  instance : OfNat LT4 0 where
    ofNat := LT4.zero

  instance : OfNat LT4 1 where
    ofNat := LT4.one

  instance : OfNat LT4 2 where
    ofNat := LT4.two

  instance : OfNat LT4 3 where
    ofNat := LT4.three

  #eval (3 : LT4)
  #eval (0 : LT4)
  #eval (4 : LT4)
  ```
  ```text
  failed to synthesize instance of type class
    OfNat LT4 4
  ```

*Animation, slide S4-3*
- three.js **morph-target numeral** (*invented*; its only use). A single soft-lit 3D numeral sits beside the code, one mesh built with four morph targets, the shapes of `0`, `1`, `2` and `3`, in gold. Each instance that types in adds one target to the mesh, and a small slot under it lights: 0, 1, 2, 3.
- On "Three, as an L-T-four", the mesh's influences blend from its resting shape to the `3` target over half a second, and `LT4.three` prints; on "Zero is", it morphs back down to `0`, and `LT4.zero` prints.
- On "four is still rejected", a `4` is asked for: there is no target to blend towards, and the mesh shivers in place without changing shape, its slot row ending in a dashed fifth slot. The message sets. End state: the numeral at `0`, four lit slots, one dashed. The morph is for looks; which shapes exist is the four instances.

**S4.4: Every number but zero**
- For Pos, an instance should work for every number except zero. Put another way: for any natural number, call it en, the instance works for en plus one. Instances can take automatic implicit arguments, just as functions do. So the instance is written for en plus one, and its helper, nat-plus-one, builds a Pos one bigger than en. Now eight is a Pos. And zero is rejected: failed to synthesize, Of-Nat, Pos, zero.
- *On screen:* the code; the message for `zero`, *output trimmed*.
  ```lean
  instance : OfNat Pos (n + 1) where
    ofNat :=
      let rec natPlusOne : Nat → Pos
        | 0 => Pos.one
        | k + 1 => Pos.succ (natPlusOne k)
      natPlusOne n

  def eight : Pos := 8

  def zero : Pos := 0
  ```
  ```text
  failed to synthesize instance of type class
    OfNat Pos 0
  ```

*Animation, slide S4-4*
- A gold number line from 0 to 9 under the code. On "for en plus one", the instance's `(n + 1)` lights, and its pattern is laid along the line: every mark from 1 onwards fits the shape *something plus one* and lights teal, and the mark at 0 stays dark.
- On "one bigger than en", `8` is written; it splits into `7 + 1`, and the helper's arrows build `Pos.succ` rings seven deep round `Pos.one`.
- On "zero is rejected", a `0` is tried against the pattern, finds no *plus one* in it, and turns rose. End state: the line, lit from 1, and the message.

## S5. Type classes and polymorphism (~3.3 min) *[Type Classes and Polymorphism]*

**S5.1: Square brackets in a type**
- A function can work with any type that has a certain instance. I-O dot print-line works for any type with To-String. Ask Lean for its type, and you get a question mark: the input type is still unknown. That's Lean trying to fill in the hidden arguments, without enough to go on. Put an at sign in front of the name, and you see the whole type. Curly braces, alpha, for a hidden type. Square brackets, To-String alpha: an instance Lean has to find. Then alpha, and an I-O action. Ignore the little you underscore one after Type for now.
- *On screen:* both `#check`s and their replies.
  ```lean
  #check (IO.println)
  #check @IO.println
  ```
  ```text
  IO.println : ?m.1 → IO Unit
  @IO.println : {α : Type u_1} → [ToString α] → α → IO Unit
  ```

*Animation, slide S5-1*
- The first reply sets. On "still unknown", `radialProgressivePixelate` (its only use) is centred on `?m.1`: the placeholder is coarse blocks at its centre, the blocks shrinking outwards until, by the edge of the line, the text is sharp. An unknown, shown as unresolved detail.
- On "Put an at sign", the second reply sets beneath, and the pixelation lifts as the hidden parts appear in full. On "Curly braces", `{α : Type u_1}` lights; on "Square brackets", `[ToString α]` lights lilac; on "an I-O action", the rest. `u_1` is greyed.
- End state: both replies, the second fully lit.

**S5.2: Asking for instances** *(pause beat)*
- To sum a list, you need two instances: Add, to add the entries, and Of-Nat zero, for the empty list's answer. Zero alpha says the same thing, and reads more easily. The standard library has this as List dot sum. On four Nats, one to four, the sum is ten. Now take four Pos values, one to four. Does the sum work?
- 4 s.
- It doesn't. Lean says: failed to synthesize, Zero Pos. An empty list of Pos would need a sum of zero, and zero isn't a Pos.
- *On screen:* the code; `10`; then the message, *output trimmed*.
  ```lean
  def List.sumOfContents [Add α] [Zero α] : List α → α
    | [] => 0
    | x :: xs => x + xs.sumOfContents

  def fourNats : List Nat := [1, 2, 3, 4]
  #eval fourNats.sumOfContents

  def fourPos : List Pos := [1, 2, 3, 4]
  #eval fourPos.sumOfContents
  ```
  ```text
  failed to synthesize instance of type class
    Zero Pos
  ```

*Animation, slide S5-2*
- Matter.js **instance sieve** with collision filters (*invented*; its only use). Under the code, two shelves, labelled `[Add α]` and `[Zero α]`, stand one above the other over a tray marked `sumOfContents`. Each shelf's collision mask is set from the instance table: a type token is caught by a shelf only if it has that instance, and otherwise falls through. On "On four Nats", a `Nat` token drops, rests on each shelf in turn as it tips it down to the tray, and `10` prints.
- Stillness for the question; the `Pos` token waits above the shelves, unmoving, through the countdown.
- On "It doesn't", the `Pos` token is dropped. The `[Add α]` shelf catches it; the `[Zero α]` shelf doesn't, and the token falls straight past it, missing the tray, and lands on the floor below by the message. End state: `Nat` in the tray, `Pos` on the floor, the message. The fall is for looks; which shelf catches what is the table's.

**S5.3: Found in a table**
- Arguments in square brackets are called instance implicits. Behind the scenes, every type class defines a structure, with one field for each method. An instance is a value of that structure, with each field filled in. At each call, Lean finds a value to pass for every instance implicit. How it finds it is the difference. For ordinary hidden arguments, Lean uses unification: it solves for the one value that makes the types fit, using only the types at hand. For instance implicits, it looks in its table of instances.
- *On screen:* the class `Plus` beside a structure with one field, `plus : α → α → α`; the instance `Plus Nat` beside a structure value `{ plus := Nat.add }`; then two columns: "ordinary implicit: solved from the types" and "instance implicit: looked up in the table".

*Animation, slide S5-3*
- The `Plus` class card from S2-1 (callback) turns over, and on its back is a plain structure with one field. On "with each field filled in", the `Plus Nat` row is pulled out of the instance table and opened, and `emboss` (its only use) raises its filled field, `plus := Nat.add`, in relief: a real value with real contents, not a label.
- On "unification", a call `IO.println 5` (*for example*) sits in the middle; a teal thread runs from `5 : Nat` to `{α}` and the `α` fills in: solved from the types.
- On "looks in its table", from `[ToString α]` a lookup marker crosses to the instance table, runs down it and returns with an embossed value card that drops into the bracket. End state: the two columns, each with its picture.

**S5.4: Instances that need instances**
- Instances can ask for instances too, just as the Of-Nat instance took a number. Take the point type with two fields, ex and why, of any type alpha. Adding two points should add their ex fields and their why fields. So an Add instance for points needs an Add instance for alpha. When Lean meets a sum of two points of Nats, it finds the point instance, and that starts a second search, for Add Nat. The result is a structure that holds a reference to the Add Nat instance it found.
- *On screen:* the code; `{ x := 31, y := 42 }` for a sum of two `PPoint Nat` values (*for example*).
  ```lean
  structure PPoint (α : Type) where
    x : α
    y : α

  instance [Add α] : Add (PPoint α) where
    add p1 p2 := { x := p1.x + p2.x, y := p1.y + p2.y }
  ```

*Animation, slide S5-4*
- D3 **search tree** (*invented*; used here and in S5-5): a `d3.tree` layout, drawn top-down, its nodes and links taken from Lean's own trace of this search (*check/expected/p2_search_trace.txt*). On "a sum of two points of Nats", the root node sets: the goal `Add (PPoint Nat)`. Under it fan out its three candidates, in the order Lean tries them, newest first: `instAddPPoint`, then two library instances, greyed.
- On "finds the point instance", the link to `instAddPPoint` draws in green, and from that node a child goal grows: `Add Nat`. On "a second search", its own candidates fan out under it, and the link to `instAddNat` draws in green; the two library candidates at each level are never tried and stay grey.
- On "holds a reference", the tree folds up from the leaves: the `Add Nat` value is packed inside the `Add (PPoint Nat)` value, drawn as one card inside another. End state: the folded result card beside the code.

**S5.5: When the search fails**
- This is what failed to synthesize really means. For Zero Pos, Lean tries a route through Of-Nat zero, and the Pos instance, which only fits a number plus one. Then routes through the library's general classes, each one a dead end. Only when every route has failed does it give up. And when it succeeds, it has put the pieces together by itself. A library of instances that take instances is a set of building blocks, and Lean assembles them given nothing but the type you need. A function with square brackets is a standing request to do that, so nobody wires it up by hand.
- *On screen:* the search tree for `Zero Pos`, its node labels shortened (*output trimmed*); then "building blocks, assembled from the type".

*Animation, slide S5-5*
- The D3 search tree (continued from S5-4) clears and regrows from a new root, `Zero Pos`, from the same trace. On "a route through Of-Nat zero", one branch grows to `OfNat Pos 0` and then to the Pos instance; the link turns rose where `OfNat Pos 0` meets `OfNat Pos (?m + 1)`, and the search climbs back up the branch, the link fading as it goes.
- On "routes through the library's general classes", further branches grow down to depth five, labels shortened to *Semiring Pos*, *Ring Pos*, *Field Pos* and so on, each ending in a rose leaf with no instances, each retraced in turn. On "give up", the root turns rose.
- On "building blocks", the PPoint tree from S5-4 returns small beside it, all green, its nodes drawn as fitted blocks. End state: one dead tree, one built one.

**S5.6: Why Of-Nat's number is explicit**
- One more detail. Declaring a class makes three things: a structure for the implementations, a namespace with the class's name, and in it, one function per method that takes its implementation from an instance. That's like the field functions of a structure, except that the instance is found by Lean, not passed by you. Add dot add's type starts with a hidden alpha: the arguments show which type you meant. But the Of-Nat method takes its number as an ordinary argument. The number isn't part of any other argument's type, so Lean couldn't work it out. It has to be given.
- *On screen:* three lines: structure, namespace, one function per method; then the two `#check` replies.
  ```text
  @Add.add : {α : Type u_1} → [self : Add α] → α → α → α
  @OfNat.ofNat : {α : Type u_1} → (x : Nat) → [self : OfNat α x] → α
  ```

*Animation, slide S5-6*
- On "three things", the class declaration splits into three stacked pieces: a structure card, a namespace folder, and a function tag per method, which slides into the folder.
- On "the arguments show which type you meant", in `@Add.add`'s reply a teal thread runs back from the two trailing `α`s to the hidden `{α}`, and the brace dims: Lean can solve it.
- On "isn't part of any other argument's type", in `@OfNat.ofNat`'s reply, a thread tries to run back to `(x : Nat)` from the rest of the line and finds nothing to start from; `(x : Nat)` stays lit, round brackets, explicit. End state: the three pieces, two replies.

## S6. Close (~0.7 min) *[Type Classes and Overloading, summary]*

**S6.1: What a class gives you**
- So: a type class names some operations, and an instance supplies them for one type. Plus, times, To-String and numerals are all overloaded this way, and the newest instance wins. A class can take a number as well as a type, so a numeral can work for some numbers and not others. And a function asks for instances in square brackets. Lean finds them in its table, building them from other instances when it has to.
- *On screen:* four lines: "class: the operations"; "instance: their code for one type"; "`OfNat α n`: numerals, one number at a time"; "`[C α]`: found by search".

*Animation, slide S6-1*
- The four lines set. Beside each, a small picture from earlier in this video returns (callbacks): the class card lifting with its shadow (S2-1), the tinted older row (S3-2), the morphing numeral (S4-3), the green search tree (S5-4).
- End state: four lines, four pictures.

**S6.2: Control one**
- Pos counts from one, like the controls on a course. And now it reads like any other number type: seven plus seven, eight times two. Lean found every instance it needed in its table.
- *On screen:* `(7 : Pos) + 7` and `14`, `(8 : Pos) * 2` and `16` (*for example*); the course.

*Animation, slide S6-2*
- The course from S0-3 (callback). On "counts from one", a runner's line is drawn from the start triangle to control *1* and on round the course.
- On "Lean found every instance", the instance table, small beside the map, shows its rows lighting once, top to bottom. End state: the course run, the table.

---

# PART 3 · *Found by Search* (~13 min)

*Effects:* `scale` (S1-1), `thermalVision` (S2-1), `colorCorrection` (S3-1), `waves` (S5-2), `vibrance` (S5-3), `lut` (S5-4). *JS devices:* D3 **output wheel**, a radial `d3.cluster` (S2-3); Matter.js **default springs** with stiffness (S3-3); three.js **input row into fog** (S5-2). *World:* the orienteering race: control numbers, and a map's grid reference (S0-2, S4-4, S6-2).

## S0. Cold open (~0.7 min) *[Controlling Instance Search, opening]*

**S0.1: A Pos plus a Nat**
- Three as a Pos, plus five as a Nat, is eight. Turn it round, three as a Nat plus five as a Pos: eight again. Two different types on the two sides of one plus sign. An Add instance can't do that, and the one Lean picks here was chosen without being named. This is about how Lean searches for instances, and how you steer that search.
- *On screen:* the two lines and their outputs, `8` and `8`.
  ```lean
  #eval (3 : Pos) + (5 : Nat)
  #eval (3 : Nat) + (5 : Pos)
  ```

*Animation, slide S0-1*
- The two lines, each operand underlined in its own type colour: `Pos` in one teal shade, `Nat` in a darker teal. On "Turn it round", the two operands of the first line swap places in an arc and the second line reads out its own `8`.
- On "chosen without being named", the instance table (recurring) slides in at the right with its many rows, and a faint marker runs down it and comes back with one row, unnamed on the screen. End state: two lines, two eights, the table.

**S0.2: Title**
- Title "Found by Search"; subtitle "steering how Lean picks an instance".
- *On screen:* the title card.

*Animation, slide S0-2*
- The orienteering map, *illustration*: control *3* circled in magenta, and from it five short legs to five more circles, ending at control *8*. A runner's line traces it.
- The title sets over the map's white margin. End state: the course and the title.

## S1. Mixing types (~1.2 min) *[Controlling Instance Search; Heterogeneous Overloadings]*

**S1.1: Two functions that Add can't use**
- Adding a Nat to a Pos always gives a Pos. So does adding a Pos to a Nat. Here are both: add-Nat-Pos and add-Pos-Nat. Each counts down the Nat, wrapping the Pos in one more successor each time. But the Add class can't use them. Its one method takes two arguments of the same type and returns that type.
- *On screen:* the code; then `Add`'s method type, `add : α → α → α` (*for example*).
  ```lean
  def addNatPos : Nat → Pos → Pos
    | 0, p => p
    | n + 1, p => Pos.succ (addNatPos n p)

  def addPosNat : Pos → Nat → Pos
    | p, 0 => p
    | p, n + 1 => Pos.succ (addPosNat p n)
  ```

*Animation, slide S1-1*
- The code types in. On "wrapping the Pos in one more successor", `addPosNat (3 : Pos) 2` (*for example*) is shown as a Pos with two lilac rings added round it, the Nat counting `2, 1, 0` beside it.
- On "two arguments of the same type", `Add`'s method is drawn as two equal slots, both labelled `α`. A `Pos` card fills the first and fixes `α`; a `Nat` card tries the second, and `scale` (its only use) stretches it horizontally and squeezes it vertically to make it fit the shape the first slot set, distorting its label, until it springs back to its own shape and drops out.
- End state: the two functions, and `Add`'s slots with one card in them.

**S1.2: Three types in the class**
- H-Add, the class behind the plus sign, takes three types: the left argument's, the right argument's, and the result's. So write two instances. H-Add Nat Pos Pos uses add-Nat-Pos. H-Add Pos Nat Pos uses add-Pos-Nat. And both mixed sums give eight.
- *On screen:* the code; `8`, `8`.
  ```lean
  instance : HAdd Nat Pos Pos where
    hAdd := addNatPos

  instance : HAdd Pos Nat Pos where
    hAdd := addPosNat
  ```

*Animation, slide S1-2*
- `HAdd` drawn with three labelled slots: *left*, *right*, *result*. On "two instances", two rows drop into the table, `HAdd Nat Pos Pos` and `HAdd Pos Nat Pos`, their three types in three columns.
- On "both mixed sums give eight", the two lines from S0-1 (callback) run once more, and a marker picks each one's row out of the table by its first two columns. End state: the code, two rows lit.

## S2. Inputs and outputs (~2.3 min) *[Heterogeneous Overloadings; Output Parameters]*

**S2.1: Stuck**
- Write your own copy of that class, called H-Plus, with the same two instances. It ought to work the same. It doesn't. Lean says: typeclass instance problem is stuck, H-Plus Pos Nat, question mark. It won't search, because the third type, the result, is unknown. Every type of the class has to be known before the search begins.
- *On screen:* the class and its two instances; the call; the message, *output trimmed* to its first two lines and its note.
  ```lean
  class HPlus (α : Type) (β : Type) (γ : Type) where
    hPlus : α → β → γ

  instance : HPlus Nat Pos Pos where
    hPlus := addNatPos

  instance : HPlus Pos Nat Pos where
    hPlus := addPosNat

  #eval toString (HPlus.hPlus (3 : Pos) (5 : Nat))
  ```
  ```text
  typeclass instance problem is stuck
    HPlus Pos Nat ?m.6

  Note: Lean will not try to resolve this typeclass instance problem because the third
  type argument to `HPlus` is a metavariable.
  ```

*Animation, slide S2-1*
- The class and instances type in, quickly. On "It doesn't", the call types in, and the message sets.
- On "the third type, the result, is unknown", the problem line `HPlus Pos Nat ?m.6` is shown large, and `thermalVision` (its only use) is applied to it: `Pos` and `Nat` glow hot, yellow and red, known; `?m.6` sits cold and blue. The search needs every part of the line warm before it will start, and it doesn't start.
- End state: the hot-and-cold line above the message.

**S2.2: Only the search could say**
- Why is it stuck? After hash-eval, Lean works out the type of the expression by itself. Here it can't. The instance H-Plus Pos Nat Pos would say the answer is a Pos. But only the search could find that instance, and the search won't start until the answer's type is known. Nothing else in the program says it should be a Pos. One way out is to say it yourself: a type annotation on the whole expression. That gives eight. But it's a nuisance for everyone who uses Pos.
- *On screen:* a loop drawn as two arrows: "search needs the result type" ⟶ "result type needs the search"; then the annotated line and `8`.
  ```lean
  #eval (HPlus.hPlus (3 : Pos) (5 : Nat) : Pos)
  ```

*Animation, slide S2-2*
- Two short captions sit in a circle, joined by two arrows chasing each other round: on "only the search could find that instance", the first arrow draws; on "won't start until the answer's type is known", the second, closing the loop. A small dot runs round it twice, getting nowhere.
- On "say it yourself", `: Pos` types into the line, and a straight arrow cuts across the circle from outside, into *result type*; the loop opens. `8` prints.
- On "a nuisance", the annotation is copied onto three more calls (*sketch*), each one greyed. End state: the open loop, the annotated line.

**S2.3: An output parameter**
- The better way is to mark the result as an output parameter. Most parameters of a class are inputs: they're used to choose an instance. For Of-Nat, both the type and the number choose. But sometimes the search should start before every type is known, and let the instance it finds fill in the rest. Write out-param before the third type, and the call gives eight with no annotation. Think of it as a function. Each instance tells Lean how to get the outputs from the inputs. So the search can decide types elsewhere in the program, and build a program of that type from the instances it finds.
- *On screen:* the class with `outParam`; the call and `8`.
  ```lean
  class HPlus (α : Type) (β : Type) (γ : outParam Type) where
    hPlus : α → β → γ

  #eval HPlus.hPlus (3 : Pos) (5 : Nat)
  ```

*Animation, slide S2-3*
- D3 **output wheel** (*invented*; its only use): a radial `d3.cluster` dendrogram. The root `HPlus` sits at the centre. Its first ring of branches is the first input type, its second ring the second input type, and every leaf on the outer circle is the output type that pair leads to, all leaves on one circle as `d3.cluster` places them. Branches come from the instances in the table: `Nat, Pos → Pos`, `Pos, Nat → Pos`, and, faint, a few library pairs such as `Nat, Nat → Nat` (*for example*).
- On "used to choose an instance", the two inner rings light teal: inputs. On "out-param", the outer ring of leaves turns from teal to a warm tone: outputs, not to be supplied.
- On "Think of it as a function", the path `Pos` then `Nat` lights from the centre outwards and arrives at its leaf, `Pos`; the leaf's label flies into the result slot of the call, and `8` prints. End state: the wheel with one lit path.

## S3. Defaults (~2.5 min) *[Default Instances; Arithmetic]*

**S3.1: An instance used anyway**
- So inputs and outputs decide when the search starts: not until all the inputs are known. Sometimes even that's too strict, and the search should run with some inputs still unknown. That's what a default instance is for. It's a bit like a default value for an optional argument in Python or Kotlin, except it picks a type. When a default instance can be used, it will be. That can let a program type-check instead of failing on unknown types. But it makes the choice harder to predict. If an unwanted default is picked, an expression gets a type you didn't expect, and the error turns up somewhere else entirely. So use them sparingly.
- *On screen:* `def greet(name="world")` (*sketch*, grey); "default instance: used even when some inputs are unknown"; "use sparingly".

*Animation, slide S3-1*
- The grey Python line (*sketch*): the default value `"world"` slides into an empty argument. Beside it, an empty type slot `?` is filled the same way by a type card, `Nat`.
- On "harder to predict", the slot is filled by the wrong card. A small program of six lines (*sketch*) sits below it, and `colorCorrection` (its only use) gives it a colour cast that spreads from that slot line by line, warmer in temperature with each line, until a rose error mark appears on the sixth line, far from where the cast began.
- On "use them sparingly", the cast is pulled back. End state: the slot, the program, the caption.

**S3.2: Plain addition as a special case**
- Here's where one helps. Ordinary addition is a special case of H-Plus, where all three types are the same. So any type with Add gets an H-Plus instance, alpha alpha alpha. H-Plus of three and five, both Nats, gives eight. Hash-check it with both arguments, and the type is Nat. But give it only the first argument, five, as a Nat, and the type has two question marks: one for the other argument, one for the result. The instance is used only when both arguments' types are known.
- *On screen:* the code and its three replies.
  ```lean
  instance [Add α] : HPlus α α α where
    hPlus := Add.add

  #eval HPlus.hPlus (3 : Nat) (5 : Nat)
  #check HPlus.hPlus (5 : Nat) (3 : Nat)
  #check HPlus.hPlus (5 : Nat)
  ```
  ```text
  8
  HPlus.hPlus 5 3 : Nat
  HPlus.hPlus 5 : ?m.2 → ?m.3
  ```

*Animation, slide S3-2*
- The instance types in; a row `HPlus α α α ← Add α` drops into the table, its three `α` cells the same colour. On "both Nats", the call's two arguments fill the first two cells, both `Nat`, and the third cell follows; `8` prints, then the first `#check` reply.
- On "only the first argument", one argument fills the first cell; the second and third cells stay empty and grey, and the reply sets with its two question marks lit grey.
- End state: the code, three replies, the row with two empty cells.

**S3.3: Making it the default**
- Almost always, when someone gives one argument to an addition, the other one has the same type. So make this instance a default, with the attribute default-instance in front of it. Now the same hash-check gives Nat arrow Nat. Lean filled in the unknown types with the default, alpha alpha alpha.
- *On screen:* the code; `HPlus.hPlus 5 : Nat → Nat`.
  ```lean
  @[default_instance]
  instance [Add α] : HPlus α α α where
    hPlus := Add.add

  #check HPlus.hPlus (5 : Nat)
  ```

*Animation, slide S3-3*
- Matter.js **default springs** with stiffness (*invented*; its only use). The three `α` cells from S3-2 (callback) are three blocks on a horizontal track; the first is pinned in place as `Nat`. The other two hang loose, grey, joined to the first by spring constraints of stiffness zero: slack lines.
- On "default-instance", the attribute types in, and both springs' stiffness is raised from 0 to 0.08. The springs tighten and pull the two loose blocks across to sit beside the first, where they settle after a short overshoot and take its colour, `Nat`.
- On "Nat arrow Nat", the reply sets. End state: three blocks in a row, all `Nat`, and the reply. The springs are for looks; the pull comes from the attribute.

**S3.4: A function with a five** *(pause beat)*
- Every operator that comes in a mixed version and a same-type version has a default instance like this. Now ask Lean for the type of a function that takes ex and returns ex plus five. Nothing says what ex is. What type does Lean give it?
- 4 s.
- Nat arrow Nat. The default same-type instance makes ex the same type as five. And five by itself is a Nat, because the Of-Nat instance for Nat is a default instance too. Write five as an Int, and it's an Int.
- *On screen:* `#check fun x => x + 5`; then the replies.
  ```text
  fun x => x + 5 : Nat → Nat
  5 : Nat
  5 : Int
  ```

*Animation, slide S3-4*
- The line alone. Stillness; the question and the ring.
- On "Nat arrow Nat", the reply sets. On "makes ex the same type as five", the springs from S3-3 (callback) are shown small, the `x` block pulled to sit beside the `5` block. On "a default instance too", `#check 5` and `5 : Nat` set, and then `(5 : Int)` with `5 : Int`. End state: three replies.

**S3.5: Every operator is a name**
- In Lean, unlike C plus plus, an operator is shorthand for a named function. So you overload the name, not the symbol. Plus, minus, times, divide, remainder and power each have a mixed class: H-Add, H-Sub, H-Mul, H-Div, H-Mod and H-Pow. Drop the first letter for the same-type version: H-Add dot H-add becomes Add dot add. Minus in front of one value is Neg. The bitwise operators work the same way, for fixed-width types like U-Int-eight: and, or, exclusive or, complement, and the two shifts. The names And and Or were already taken by logic, so their same-type classes are And-Op and Or-Op. Twelve and ten, bitwise, is eight.
- *On screen:* the two tables, row by row; then one example line and `8`.
  | Expression | Desugaring | Class |
  |---|---|---|
  | `x + y` | `HAdd.hAdd x y` | `HAdd` |
  | `x - y` | `HSub.hSub x y` | `HSub` |
  | `x * y` | `HMul.hMul x y` | `HMul` |
  | `x / y` | `HDiv.hDiv x y` | `HDiv` |
  | `x % y` | `HMod.hMod x y` | `HMod` |
  | `x ^ y` | `HPow.hPow x y` | `HPow` |
  | `- x` | `Neg.neg x` | `Neg` |

  | Expression | Desugaring | Class |
  |---|---|---|
  | `x &&& y` | `HAnd.hAnd x y` | `HAnd` |
  | `x \|\|\| y` | `HOr.hOr x y` | `HOr` |
  | `x ^^^ y` | `HXor.hXor x y` | `HXor` |
  | `~~~x` | `Complement.complement x` | `Complement` |
  | `x >>> y` | `HShiftRight.hShiftRight x y` | `HShiftRight` |
  | `x <<< y` | `HShiftLeft.hShiftLeft x y` | `HShiftLeft` |
  ```lean
  #eval (12 : UInt8) &&& 10
  ```

*Animation, slide S3-5*
- The arithmetic table builds row by row. On "Drop the first letter", in each class cell the `H` lifts off and a faint same-type name shows under it: `Add`, `Sub`, `Mul`, `Div`, `Mod`, `Pow`.
- On "The bitwise operators", the second table builds. On "And-Op and Or-Op", in the `HAnd` and `HOr` rows the dropped-`H` names come out as `And` and `Or`, are bumped by the lilac logic connectives `∧` and `∨` already sitting there, and are renamed `AndOp` and `OrOp`.
- On "Twelve and ten", two rows of eight bit cells set, `00001100` and `00001010`; the column where both are 1 lights, and the result row `00001000` reads `8`. End state: both tables, the bit rows.

## S4. Overloading indexing (~2.2 min) *[Overloading Indexing]*

**S4.1: The indexing class**
- Back to the non-empty list of Idaho spiders, its in-bounds proposition, and get, which takes evidence. To let square brackets work on it, write an instance of Get-Elem. Get-Elem has four parameters: the type of the collection, the type of the index, the type of the entries, and a function that says what counts as evidence that an index is in bounds. The entry type and the evidence function are outputs. The one method takes a collection, an index and the evidence, and returns an entry.
- *On screen:* the class, a simplified version of the library's (see Appendix A); the four parameters labelled.
  ```lean
  class GetElem
      (coll : Type)
      (idx : Type)
      (item : outParam Type)
      (inBounds : outParam (coll → idx → Prop)) where
    getElem : (c : coll) → (i : idx) → inBounds c i → item
  ```

*Animation, slide S4-1*
- The spiders from the first lookups return small at the top left, as head and tail cells, with `inBounds` and `get` as two labels under them.
- On "four parameters", the class types in and each parameter gets its label: *collection*, *index*, *entry*, *what counts as evidence*. On "are outputs", the last two labels take the warm output tone of the output wheel (S2-3, callback).
- On "returns an entry", the method line lights: three arrows in, one out. End state: the class, labelled.

**S4.2: Brackets for spiders**
- For non-empty lists, the collection is the non-empty list, the index is a Nat, the entry is alpha, and the evidence is in-bounds. The instance just hands over to get. Now a non-empty list is as easy to use as a list. Idaho spiders at zero is the banded garden spider. At two, the wolf spider. And at nine, it doesn't compile: Lean can't prove that nine is in bounds.
- *On screen:* the instance; the lookups and their replies; the message for `[9]`, *output trimmed* to its first line and its goal.
  ```lean
  instance : GetElem (NonEmptyList α) Nat α NonEmptyList.inBounds where
    getElem := NonEmptyList.get

  #eval idahoSpiders[0]
  #eval idahoSpiders[2]
  #eval idahoSpiders[9]
  ```
  ```text
  "Banded Garden Spider"
  "Wolf Spider"
  failed to prove index is valid, possible solutions:
    …
  ⊢ idahoSpiders.inBounds 9
  ```

*Animation, slide S4-2*
- The four labels from S4-1 fill one by one with the instance's arguments, `NonEmptyList α`, `Nat`, `α`, `NonEmptyList.inBounds`, and a row with those four cells drops into the instance table.
- On "at zero", brackets close round the head cell; on "At two", round the third cell. On "at nine", the brackets reach past the last cell into empty space and turn rose; the goal sets. End state: the instance, two replies, the goal.

**S4.3: Counting from one** *(pause beat)*
- The collection and the index are inputs, so you can index an old collection with a new type. Here's an instance that lets a Pos index into a list: it turns the Pos into a Nat and looks that up. Woodland critters is hedgehog, deer and snail. What does woodland critters at one, as a Pos, give?
- 4 s.
- Deer. One as a Pos is one as a Nat, and position one is the second entry. Two gives snail, and three doesn't compile. And nothing gives the hedgehog: a Pos can't be zero, so it can never point at the first entry.
- *On screen:* the instance; the line; then `"deer"`, `"snail"`, and the goal for `(3 : Pos)`, *output trimmed*.
  ```lean
  instance : GetElem (List α) Pos α
      (fun list n => list.length > n.toNat) where
    getElem (xs : List α) (i : Pos) ok := xs[i.toNat]

  #eval woodlandCritters[(1 : Pos)]
  ```
  ```text
  "deer"
  "snail"
  ⊢ woodlandCritters.length > Pos.toNat 3
  ```

*Animation, slide S4-3*
- The three critters as cells numbered 0, 1, 2 from the Nat side. Stillness; the question and the ring.
- On "Deer", a Pos marker `1` drops onto the numbers and lands on cell 1; `"deer"` prints. On "Two gives snail", the marker moves to cell 2. On "three doesn't compile", it steps off the end, rose.
- On "nothing gives the hedgehog", the marker tries to move left of 1 and is held: there is no Pos below one. Cell 0 dims, out of reach. End state: the cells, the hedgehog dimmed, the replies.

**S4.4: A Boolean index**
- An index needn't be a number at all. A Boolean can pick a field of a point: false for ex, true for why. On a map, that's a grid reference: false for the easting, true for the northing. Both Booleans are always valid, so the evidence is the proposition True, which is always proved. A point with three and five gives three at false, and five at true.
- *On screen:* the instance; `3`, `5` for `p` with `x := 3, y := 5` (*for example*).
  ```lean
  instance : GetElem (PPoint α) Bool α (fun _ _ => True) where
    getElem (p : PPoint α) (i : Bool) _ :=
      if not i then p.x else p.y
  ```

*Animation, slide S4-4*
- A map grid square, *illustration* of the race's world, with a control circle in it. On "false for the easting", a lilac `false` tag slides along the bottom edge and stops under the control; on "true for the northing", a `true` tag slides up the side.
- On "always valid", the evidence slot in the instance row holds a single green `True` chip that never changes, whatever index is tried.
- On "three at false, and five at true", the two tags read `3` and `5`. End state: the map square, the instance, two replies.

## S5. Equality and ordering (~3.3 min) *[Equality and Ordering]*

**S5.1: Two kinds of equals**
- Lean has two kinds of equality, because it's a theorem prover too. Boolean equality, written double equals, is the one from other languages: a function that takes two values and returns a Boolean. Lean is pure, and pointers can't be seen, so there's no separate test for being the same object. Octopus double-equals cuttlefish is false. Octopodes double-equals octo appended with podes is true. Double equals is a type class, B-Eq. Some values can't be compared that way. Two functions: failed to synthesize, B-Eq, Nat arrow Nat. Propositional equality, a single equals sign, is a statement, not a program. It's a type, whose values are evidence.
- *On screen:* the three lines and replies, the last *output trimmed*; then `x == y` ⟶ `BEq.beq x y`, and `x = y : Prop`.
  ```lean
  #eval "Octopus" == "Cuttlefish"
  #eval "Octopodes" == "Octo".append "podes"
  #eval (fun (x : Nat) => 1 + x) == (Nat.succ ·)
  ```
  ```text
  false
  true
  failed to synthesize instance of type class
    BEq (Nat → Nat)
  ```

*Animation, slide S5-1*
- Two columns: `==` on the left, `=` on the right. On "returns a Boolean", the first two lines run in the left column, each ending in a gold `false` or `true` value chip.
- On "Two functions", the third line runs and ends in a rose empty chip, and `BEq (Nat → Nat)` appears as an empty rose row at the foot of the instance table.
- On "a statement, not a program", the right column fills with a teal card, `(fun x => 1 + x) = fun x => x.succ`, the type colour, no value chip under it. End state: the two columns.

**S5.2: Equal functions**
- Any two expressions of the same type can be stated equal. One plus ex, and the successor of ex: as functions, their equality is a perfectly good statement. In mathematics, two functions are equal if equal inputs always give equal outputs. So this one is even true. But it can't be checked by running something, since there are infinitely many inputs. It takes a one-line proof.
- *On screen:* the `#check` and its reply; then a one-line proof (*for example*), which compiles.
  ```lean
  #check (fun (x : Nat) => 1 + x) = (Nat.succ ·)

  theorem sameFun : (fun (x : Nat) => 1 + x) = (Nat.succ ·) :=
    funext fun x => Nat.add_comm 1 x
  ```
  ```text
  (fun x => 1 + x) = fun x => x.succ : Prop
  ```

*Animation, slide S5-2*
- three.js **input row into fog** (*invented*; its only use). A row of gold input tiles, `0, 1, 2, 3, …`, runs from the front of the frame away into the distance, scene fog thickening so that the far tiles fade to nothing. Over each tile stand two small outputs, one from each function: `1 + x` and `x.succ`. On "equal inputs always give equal outputs", the camera tracks slowly along the row, and each pair of outputs matches and ticks.
- On "infinitely many inputs", the camera keeps going and the row keeps coming out of the fog; behind it, `waves` (its only use) rolls generated stripes, pale blue, endlessly towards the horizon. The ticking never finishes.
- On "a one-line proof", the camera stops, the theorem types over the scene, and a single green tick covers the whole row at once, near and far. End state: the row, the theorem.

**S5.3: Decidable**
- In programs, Booleans are usually easier. But the line between Booleans and propositions blurs. Some propositions are decidable: they can be checked like a Boolean, by a decision procedure that returns evidence either way. Equality and order on Nats, equality of strings, and ands and ors of decidable propositions are all decidable. And if works with decidable propositions. Two is less than four is a proposition, yet if two is less than four, then one, else two, gives one. Not every proposition is decidable. If it were, a computer could prove anything true just by running a procedure. A decidable proposition has an instance of the Decidable class, which holds its procedure. Use an undecidable one in an if, like function equality, and Lean can't find that instance.
- *On screen:* `#check 2 < 4` and `2 < 4 : Prop`; the `if` and `1`; then the function-equality `if` and its message, *output trimmed*.
  ```lean
  #eval if 2 < 4 then 1 else 2
  #eval if (fun (x : Nat) => 1 + x) = (Nat.succ ·) then "yes" else "no"
  ```
  ```text
  failed to synthesize instance of type class
    Decidable ((fun x => 1 + x) = fun x => x.succ)
  ```

*Animation, slide S5-3*
- A shelf of teal proposition cards in muted tones: `2 < 4`, `"a" = "b"`, `3 = 3 ∧ 1 < 2`, and the function equality from S5-2. On "checked like a Boolean", `vibrance` (its only use, amount 0.5) lifts the muted colours, and the three decidable cards come up to full colour, as vivid as the gold Booleans beside them; the function equality, already the least saturated card, stays dull.
- On "gives one", the first `if` types in and its condition card slides into the `if`'s slot; `1` prints.
- On "can't find that instance", the dull card is slid into a second `if` and is refused, and a rose row `Decidable (…)` joins the foot of the instance table. End state: the shelf, both `if`s, the message.

**S5.4: Less than, for Pos** *(pause beat)*
- Less than, less or equal, greater than and greater or equal are also classes: L-T and L-E. Greater than just flips the arguments of less than. For Pos, define both by converting to Nat: ex is less than why if their Nats are. Now: if three, as a Pos, is less than five, then less, else not less. What does Lean say?
- 4 s.
- An error: failed to synthesize, Decidable, three less than five. Searching for an instance, Lean doesn't look inside the definition of less than for Pos, so it never sees the Nat comparison underneath.
- *On screen:* the table, row by row; the two instances; the line; then the message, *output trimmed*.
  | Expression | Desugaring | Class |
  |---|---|---|
  | `x < y` | `LT.lt x y` | `LT` |
  | `x ≤ y` | `LE.le x y` | `LE` |
  | `x > y` | `GT.gt x y`, that is `y < x` | `LT` |
  | `x ≥ y` | `GE.ge x y`, that is `y ≤ x` | `LE` |
  ```lean
  instance : LT Pos where
    lt x y := LT.lt x.toNat y.toNat

  instance : LE Pos where
    le x y := LE.le x.toNat y.toNat

  #eval if (3 : Pos) < 5 then "less" else "not less"
  ```
  ```text
  failed to synthesize instance of type class
    Decidable (3 < 5)
  ```

*Animation, slide S5-4*
- The table builds. On "just flips the arguments", `lut` (its only use) grades the `>` and `≥` rows through a table that maps their colours onto the colours of the `<` and `≤` rows above them: different symbols, graded into the same two classes. Then the instances type in, and the line. Stillness for the question; only the ring.
- On "An error", the message sets. On "doesn't look inside", the condition `3 < 5` is drawn as a closed lid labelled `LT Pos`, with `3.toNat < 5.toNat` printed faintly inside; a lookup marker taps the lid and goes back to the table without opening it.
- End state: the table, the instances, the message, the closed lid.

**S5.5: Infer-instance**
- To bridge the gap, use infer-instance, which finds an instance if one exists. The type annotation points it at the unfolded proposition: Decidable, ex to-Nat less than why to-Nat. That's a comparison of Nats, which is decidable. Now three is less than five gives less, and five less or equal three gives more. Lean also checks that you unfolded the right thing. Pair less or equal with the less than comparison, and it's a type mismatch.
- *On screen:* the two instances; `"less"`, `"more"`; then the wrong instance and its message.
  ```lean
  instance {x : Pos} {y : Pos} : Decidable (x < y) :=
    (inferInstance : Decidable (x.toNat < y.toNat))

  instance {x : Pos} {y : Pos} : Decidable (x ≤ y) :=
    (inferInstance : Decidable (x.toNat ≤ y.toNat))
  ```
  ```text
  Type mismatch
    inferInstance
  has type
    Decidable (x.toNat < y.toNat)
  but is expected to have type
    Decidable (x ≤ y)
  ```

*Animation, slide S5-5*
- The closed lid from S5-4 (callback). On "points it at the unfolded proposition", the annotation lifts the lid, and the faint Nat comparison inside comes up to full strength; a marker finds `Decidable (Nat …)` in the table straight away. Two rows `Decidable (x < y)` and `Decidable (x ≤ y)` drop into the table.
- On "gives less", `"less"` and `"more"` print.
- On "Pair less or equal with the less than comparison", the second instance's annotation is edited to the `<` form; the lid's label `≤` and the inside `<` don't match, the edge between them goes rose, and the message sets. End state: two instances, two replies, the message.

**S5.6: Compare, once**
- Checking less than, and then equals, can mean two trips over a large value. Java and C sharp have compare-to methods that do all three at once and return a negative number, zero, or a positive number. Lean doesn't give numbers that job. It has a type with three values: less, equal and greater. The Ord class gives you compare. For Pos, compare one with one is equal, one with a successor is less, a successor with one is greater, and two successors compare what's inside. Compare three and five: less. Seven and seven: equal. Nine and two: greater.
- *On screen:* `Ordering`; `Pos.comp` and the instance; the three replies (*for example*).
  ```lean
  inductive Ordering where
    | lt
    | eq
    | gt

  def Pos.comp : Pos → Pos → Ordering
    | Pos.one, Pos.one => Ordering.eq
    | Pos.one, Pos.succ _ => Ordering.lt
    | Pos.succ _, Pos.one => Ordering.gt
    | Pos.succ n, Pos.succ k => comp n k

  instance : Ord Pos where
    compare := Pos.comp
  ```
  ```text
  Ordering.lt
  Ordering.eq
  Ordering.gt
  ```

*Animation, slide S5-6*
- Two long values side by side (*sketch*). On "two trips", a marker runs along both to answer *less?*, comes back, and runs again to answer *equal?*.
- On "a negative number, zero, or a positive number", a grey integer dial (*sketch*) shows `-1 · 0 · 1`; on "three values", it's replaced by three lilac labels, `lt`, `eq`, `gt`.
- On "two successors compare what's inside", `compare 3 5` is shown as two stacks of rings peeled one ring at a time from each, together, until one runs out: one trip. The replies set. End state: the code, three replies.

## S6. Close (~0.6 min) *[Type Classes for Common Syntax, summary]*

**S6.1: Steering the search**
- So: a class's parameters are inputs, which choose the instance, or out-params, which the instance decides. The search starts only when the inputs are known, unless a default instance steps in. Every operator, from plus to square brackets to less than, is a class you can give instances. And for an if, a proposition needs a Decidable instance: a way to check it.
- *On screen:* four lines: "inputs choose, outputs follow"; "defaults fill gaps"; "every operator is a class"; "`if` needs `Decidable`".

*Animation, slide S6-1*
- The four lines set. Beside each, a small picture from earlier in this video returns (callbacks): the output wheel's lit path (S2-3), the tightened springs (S3-3), the Pos marker held off the hedgehog (S4-3), the vivid proposition cards (S5-3).
- End state: four lines, four pictures.

**S6.2: Control eight**
- Three as a Pos, plus five as a Nat, is eight. Now you know how Lean found that: by the inputs, through the instance table, to a Pos.
- *On screen:* `(3 : Pos) + (5 : Nat)` and `8`; the course from S0-2.

*Animation, slide S6-2*
- The course from S0-2 (callback), the runner's line ending at control *8*. On "by the inputs", the call's two types light; on "through the instance table", the `HAdd Pos Nat Pos` row lights; on "to a Pos", the result. End state: the course, the line, `8`.

---

# PART 4 · *Written for You* (~14 min)

*Effects:* `hue` (S1-1), `flannel` (S2-2), `rings` (S5-4), `bevelAlpha` (S5-6), `longShadows` (S6-1), `halftoneLinearGradient` (S6-5). *JS devices:* three.js **lathe from a profile**, `LatheGeometry` (S2-1); D3 **course rescale**, a `d3.line` course through linear scales (S4-2, S4-3); Rapier **coercion rope** of spherical joints (S5-3). *World:* the orienteering race: the course as a list of points on a map (S0-2, S4-2, S4-3, S8-2).

## S0. Cold open (~0.7 min) *[Deriving Standard Classes, by way of a hook]*

**S0.1: Thirty lines, or one**
- Here's a binary tree, with a hand-written equality test and a hand-written hash. Thirty lines of careful, dull code. Lean can write all of it for you, from one line. And that's not the only thing it writes. It fills in methods you leave out, and quietly converts one type into another when the types don't match.
- *On screen:* `BinTree` with `eqBinTree`, `hashBinTree` and their two instances; then the one line `deriving instance BEq, Hashable for BinTree` (*for example*).

*Animation, slide S0-1*
- The hand-written code scrolls up the card at reading pace, long enough to feel its length; a line counter in the corner runs to 30.
- On "from one line", the thirty lines fold together like a concertina into the single `deriving` line, and the counter drops to 1.
- On "converts one type into another", a small `Pos` card slides into a slot shaped for `Nat` and is accepted, a preview with no explanation yet. End state: one line, the counter, the slot.

**S0.2: Title**
- Title "Written for You"; subtitle "hashing, deriving, functors and coercions".
- *On screen:* the title card.

*Animation, slide S0-2*
- The orienteering map, *illustration*: a whole course, start triangle to finish circles, drawn in magenta as a line through five points. A course-planner's pen hovers and doesn't draw: the course is already there.
- The title sets in the map's margin. End state: the course and the title.

## S1. Hashing (~1.4 min) *[Hashing]*

**S1.1: A number for every value**
- For hash tables, Lean has the class Hashable, whose method turns a value into a U-Int-sixty-four, like hash-code in Java. The rule: if two values are equal by double equals, their hashes must be equal too. Unequal values may share a hash. There are infinitely more Nats than sixty-four-bit numbers, so some must. But hash tables run faster when unequal values usually get unequal hashes.
- *On screen:* the class; the rule: "`x == y` → `hash x == hash y`".
  ```lean
  class Hashable (α : Type) where
    hash : α → UInt64
  ```

*Animation, slide S1-1*
- A row of value cards, `3`, `3`, `4`, `12` (*for example*), each above a colour swatch. On "their hashes must be equal too", `hue` (its only use) rotates each swatch by an angle computed from its card's hash: the two `3` cards get exactly the same colour, the others their own.
- On "Unequal values may share a hash", a stream of cards, far more of them, pours towards a fixed strip of swatches, and two different cards land on the same colour; the pair is ringed and allowed.
- On "run faster", a small grid of buckets (*sketch*) fills evenly from the good spread, then lopsided when many share one colour. End state: the row of swatches, the class, the rule.

**S1.2: Mixing hashes**
- The library has mix-hash, which combines two hashes into one. To hash a type with several constructors, give each constructor a number, and mix it with the hashes of its fields. For Pos, one hashes to zero, and a successor mixes one with the hash of what's inside. A non-empty list can be hashed only if its entries can, so its instance asks for Hashable alpha. A binary tree does the same, with recursion: a leaf is zero, and a branch mixes one with the hashes of its three parts.
- *On screen:* `mixHash : UInt64 → UInt64 → UInt64`; the code; `hash (1 : Pos)` is `0`, `hash (2 : Pos)` is `7999773623304365860`.
  ```lean
  def hashPos : Pos → UInt64
    | Pos.one => 0
    | Pos.succ n => mixHash 1 (hashPos n)

  instance : Hashable Pos where
    hash := hashPos

  instance [Hashable α] : Hashable (NonEmptyList α) where
    hash xs := mixHash (hash xs.head) (hash xs.tail)
  ```

*Animation, slide S1-2*
- On "give each constructor a number", the two constructors of Pos take small gold tags, `0` and `1`. On "mixes one with the hash of what's inside", `(2 : Pos)` is drawn as one ring round `Pos.one`; the inner value's hash, `0`, and the ring's tag, `1`, are fed into a `mixHash` funnel, and the long number comes out.
- On "asks for Hashable alpha", a row `Hashable (NonEmptyList α) ← Hashable α` drops into the instance table (recurring), with its dashed link down to the row it needs.
- On "a leaf is zero", a three-node tree (*sketch*) hashes from the leaves up, each branch's tag joined to its three hashes. End state: the code, two hashes, the table.

## S2. Deriving (~1.6 min) *[Deriving Standard Classes; Messages You May Meet]*

**S2.1: Instances by deriving**
- Instances like these are tedious to write, so Lean can derive them for you, in two ways. When you declare a structure or an inductive type, put deriving and the class names at the end, as in deriving Repr. For a type that already exists, write deriving instance, the classes, for, and the type. Two lines give B-Eq and Hashable for Pos and for non-empty lists. Lean can derive at least Inhabited, B-Eq, Repr, Hashable and Ord. A derived order might not be the one you want, and then you write Ord yourself.
- *On screen:* both forms; the two lines; replies `true`, `false` for `(3 : Pos) == 3` and `(3 : Pos) == 4` (*for example*); the five class names.
  ```lean
  structure Spider where
    name : String
    legs : Nat
  deriving BEq, Hashable, Repr, Ord

  deriving instance BEq, Hashable for Pos
  deriving instance BEq, Hashable for NonEmptyList
  ```

*Animation, slide S2-1*
- three.js **lathe from a profile** (*invented*; its only use). The type's declaration is drawn as a flat profile line at the left of a lathe bed, one notch per field or constructor: `name`, `legs`. On "derive them for you", the profile is swept round its axis with `LatheGeometry`, the sweep angle growing from 0 to 2π, and a turned solid stands up, lit and polished: the derived instance, shaped exactly by the profile.
- On "Two lines", two more profiles, `Pos` and `NonEmptyList`, are turned in quick succession, and their solids line up; the two replies print. On "Inhabited, B-Eq, Repr, Hashable and Ord", five labels set on the bed's rail.
- On "you write Ord yourself", one solid is set aside and a hand-carved `Ord` piece, rougher, takes its place. End state: four turned solids, one carved, the labels.

**S2.2: Kept up to date**
- Deriving also keeps code easy to maintain. When a type changes, the derived instances change with it. Reviewers see the change to the type, not line after line of matching edits to equality tests and hashes. But not every class can be derived. Ask for To-String, and Lean says: no deriving handlers have been implemented for class To-String. Deriving looks in a table of code generators, and there isn't one for To-String.
- *On screen:* a diff (*sketch*) of a type gaining a field, with and without deriving; then the line and the message.
  ```lean
  deriving instance ToString for NonEmptyList
  ```
  ```text
  No deriving handlers have been implemented for class `ToString`
  ```

*Animation, slide S2-2*
- The lathe's `Spider` profile (callback to S2-1) gains a third notch, `venomous`; on "change with it", the turned solid regrows to the new profile in one sweep.
- On "line after line of matching edits", the hand-written version's diff scrolls past, forty lines of green, and `flannel` (its only use) lays its woven check over it: a texture of near-identical lines, all to be read. Beside it, the derived version's diff is one line.
- On "no deriving handlers", the To-String line types in; a marker runs down a short table of generators, `BEq`, `Hashable`, `Repr`, `Ord`, `Inhabited`, and finds no `ToString`. The message sets. End state: the two diffs, the message.

## S3. Appending (~0.8 min) *[Appending]*

**S3.1: Plus plus**
- Plus plus is shorthand for H-Append, mixed like the arithmetic classes. For the same type on both sides, Append is enough. To append two non-empty lists, keep the first head, and make the tail the first tail, then the second head, then the second tail. Idaho spiders appended to itself is ten spiders. And an H-Append instance lets you append an ordinary list to a non-empty list: Idaho spiders plus plus trapdoor spider.
- *On screen:* the two instances; the two outputs, the first *output trimmed* to its first two lines.
  ```lean
  instance : Append (NonEmptyList α) where
    append xs ys :=
      { head := xs.head, tail := xs.tail ++ ys.head :: ys.tail }

  instance : HAppend (NonEmptyList α) (List α) (NonEmptyList α) where
    hAppend xs ys :=
      { head := xs.head, tail := xs.tail ++ ys }
  ```
  ```text
  { head := "Banded Garden Spider",
    tail := ["Long-legged Sac Spider", …
  { head := "Banded Garden Spider",
    tail := ["Long-legged Sac Spider", "Wolf Spider", "Hobo Spider", "Cat-faced Spider", "Trapdoor Spider"] }
  ```

*Animation, slide S3-1*
- Two copies of the spiders, head cells set apart from tails. On "keep the first head", the first head stays; on "then the second head, then the second tail", the second list's head steps down out of its raised place and joins the end of the first tail, and its tail follows: one head, nine tail cells.
- On "an ordinary list", a single plain cell, `"Trapdoor Spider"`, with no head of its own, joins the end of one copy. End state: the instances, the two results.

## S4. Functors (~2.3 min) *[Functors]*

**S4.1: Map**
- A type is a functor if it has map: a way to apply a function to every entry inside it. Mapping over an option leaves none alone, and changes what's inside a some. Add five, mapped over one, two, three, is six, seven, eight. To-String mapped over some of a list with five gives some of a string. Functor dot map has an operator form, angle bracket, dollar, angle bracket, read map. Reverse, mapped over two lists, reverses each one.
- *On screen:* the three lines and their replies, with `Functor.map` first and then the operator.
  ```lean
  #eval (· + 5) <$> [1, 2, 3]
  #eval toString <$> (some (List.cons 5 List.nil))
  #eval List.reverse <$> [[1, 2, 3], [4, 5, 6]]
  ```
  ```text
  [6, 7, 8]
  some "[5]"
  [[3, 2, 1], [6, 5, 4]]
  ```

*Animation, slide S4-1*
- A list of three gold cells. On "apply a function to every entry", a small blue `· + 5` tag visits each cell in turn, and each value is replaced where it stands; the cells don't move. On "leaves none alone", a `none` box is passed over and stays empty; a `some` box is opened, its contents changed, and closed.
- On "an operator form", `Functor.map` in each line shrinks into `<$>`.
- On "reverses each one", two inner lists each flip in place; the outer order stays. End state: three lines, three replies.

**S4.2: One layer down**
- To make non-empty lists a functor, map applies the function to the head, and maps it over the tail with the list's own map. The instance is for non-empty list, not non-empty list of alpha. Map has to work whatever the entries are, so the entry type can't be part of the instance. For a point, map applies the function to both fields. Map only goes one layer down. Take a course, a list of points on a map. Mapping over the list hands each whole point to the function. To scale every coordinate by one and a half, map over each point, inside a map over the list.
- *On screen:* the two instances; the course mapped (*for example*), *output trimmed* to its first two points.
  ```lean
  instance : Functor NonEmptyList where
    map f xs := { head := f xs.head, tail := f <$> xs.tail }

  instance : Functor PPoint where
    map f p := { x := f p.x, y := f p.y }

  def course : List (PPoint Float) :=
    [⟨0, 0⟩, ⟨3, 1⟩, ⟨5, 4⟩, ⟨2, 6⟩, ⟨0, 3⟩]

  #eval (Functor.map (· * 1.5) ·) <$> course
  ```
  ```text
  [{ x := 0.000000, y := 0.000000 },
   { x := 4.500000, y := 1.500000 },
  ```

*Animation, slide S4-2*
- The two instances type in. On "not non-empty list of alpha", the instance's head reads `Functor NonEmptyList` with an empty, dashed space after it where an `α` might have gone, and three different entry types, `Nat`, `String`, `PPoint Nat`, pass through that space in turn.
- D3 **course rescale** (*invented*; used here and in S4-3). The course is drawn with `d3.line` through two linear scales onto a map grid: five control circles joined by magenta legs, the coordinates from `course`. On "hands each whole point to the function", the outer map visits each control and lifts the whole point, circle and label, as one piece.
- On "map over each point, inside a map over the list", the inner map opens each lifted point and multiplies its two coordinates; the x and y scales' domains stay fixed, so the course grows to one and a half times its size, every leg keeping its angle. End state: the larger course over the faint original.

**S4.3: A careless map** *(pause beat)*
- A functor's map should change the entries and nothing else. There are two rules. Mapping the identity function, which returns its argument, gives back what you started with. And mapping one function after another gives the same as mapping the two combined. Now here's a map for points that puts the function of the ex field into both fields. Map the identity over the point three, five. What comes out?
- 4 s.
- Three, three. Not the point you started with, so this map breaks the first rule. Swapping the fields breaks it too: five, three. Map the careless version over the course, and every control slides onto the diagonal. The rules stop a map from moving entries around, or losing them.
- *On screen:* the two rules; the careless map (*for example*); then the replies.
  ```text
  id <$> x  =  x
  map (fun y => f (g y)) x  =  map f (map g x)
  ```
  ```lean
  def bothX (f : α → β) (p : PPoint α) : PPoint β := { x := f p.x, y := f p.x }

  #eval bothX id { x := 3, y := 5 }
  ```
  ```text
  { x := 3, y := 3 }
  ```

*Animation, slide S4-3*
- The two rules set. The careless map types in, its two `p.x` lit. Stillness for the question; only the ring.
- On "Three, three", the reply sets. On "Swapping the fields", `{ x := 5, y := 3 }` sets under it.
- On "slides onto the diagonal", the D3 course (continued from S4-2) is mapped with the careless version: each control slides to where its x equals its y, and the legs fold onto one diagonal line (*check/expected/p4_course.txt*). End state: the collapsed course, the replies.

**S4.4: Default methods**
- Usually a class lists a few operations, and functions with square brackets build on them. Concat joins the entries of any non-empty list whose entries can be appended: wolf, a space, and spider make wolf spider. But some operations can be done faster by an instance that knows the type's insides. For those, a class can give a default method: written in terms of the other methods, with colon-equals in the class. An instance can use it, or replace it with something faster. Functor has one, map-const, which maps a function that ignores its argument. Map-const zero over seven, eight, nine gives zero, zero, zero.
- *On screen:* `concat` and `"Wolf Spider"`; then the class with its default method; `[0, 0, 0]` for `Functor.mapConst 0 [7, 8, 9]` (*for example*).
  ```lean
  def concat [Append α] (xs : NonEmptyList α) : α :=
    let rec catList (start : α) : List α → α
      | [] => start
      | (z :: zs) => catList (start ++ z) zs
    catList xs.head xs.tail

  class Functor (f : Type → Type) where
    map : {α β : Type} → (α → β) → f α → f β

    mapConst {α β : Type} (x : α) (coll : f β) : f α :=
      map (fun _ => x) coll
  ```

*Animation, slide S4-4*
- `concat` types in; three cells, `"Wolf"`, `" "`, `"Spider"`, slide together into one. On "a default method", the `mapConst` lines of the class type in, the `:=` lit, and a pale default body sits under the method name.
- On "replace it with something faster", an instance card (*sketch*) slides its own body over the pale one, which steps aside.
- On "zero, zero, zero", three cells each receive the same gold `0`, without the old value being read. End state: the code, `[0, 0, 0]`.

## S5. Coercions (~3.6 min) *[Coercions: opening; Strings and Paths; Positive Numbers; Chaining Coercions; Non-Empty Lists and Dependent Coercions; Messages You May Meet]*

**S5.1: Changing type, quietly**
- Many languages convert between types automatically: Java turns a byte into an int, and Kotlin accepts a non-null value where a nullable one is expected. Lean has coercions. When an expression has a different type from the one its context expects, Lean tries to coerce it before reporting an error. And you can add coercions, with instances. You've already used one. Read-file takes a file path, but this program passes it a string, the name typed in. Lean coerces the string to a path.
- *On screen:* `IO.FS.readFile : System.FilePath → IO String`; the program; a run with `critters.txt` typed in.
  ```lean
  def fileDumper : IO Unit := do
    let stdin ← IO.getStdin
    let stdout ← IO.getStdout
    stdout.putStr "Which file? "
    stdout.flush
    let f := (← stdin.getLine).trimAscii.copy
    stdout.putStrLn s!"'The file {f}' contains:"
    stdout.putStrLn (← IO.FS.readFile f)
  ```
  ```text
  Which file? 'The file critters.txt' contains:
  hedgehog
  deer
  snail
  ```

*Animation, slide S5-1*
- Grey other-language snippets (*sketch*): a small `byte` box slides into an `int` slot and is widened; a value slides into a `String?` slot.
- On "tries to coerce it before reporting an error", a mismatch is shown as a card that doesn't fit its slot; a small converter, drawn as a lilac adapter, clicks onto the card, and it fits.
- On "Lean coerces the string to a path", the program types in; at the last line `f` lights as a teal `String`, an adapter clicks on, and it enters `readFile`'s `FilePath` slot. The run's output types out. End state: the program and its run.

**S5.2: Pos where a Nat is wanted**
- List dot drop removes the first few entries of a list, and it takes a Nat. Give it two, as a Pos, and Lean says: application type mismatch. Drop isn't a method of a class, so you can't give it a new instance. But the class Coe describes ways to convert one type into another. An instance of Coe Pos Nat, using to-Nat, is enough. Now dropping two, as a Pos, gives three, four. And hash-check shows what Lean did: it put a call to Pos to-Nat in front of the two.
- *On screen:* the line and its message, *output trimmed*; the class and instance; `[3, 4]`; the `#check` reply.
  ```lean
  #eval [1, 2, 3, 4].drop (2 : Pos)

  class Coe (α : Type) (β : Type) where
    coe : α → β

  instance : Coe Pos Nat where
    coe x := x.toNat
  ```
  ```text
  Application type mismatch: The argument
    2
  has type
    Pos
  but is expected to have type
    Nat
  ```
  ```text
  [3, 4]
  List.drop (Pos.toNat 2) [1, 2, 3, 4] : List Nat
  ```

*Animation, slide S5-2*
- The drop line; `(2 : Pos)` tries `drop`'s `Nat` slot and the message sets in rose.
- On "Coe Pos Nat", a row drops into the instance table, `Coe Pos Nat ↦ toNat`. The line runs again; this time an adapter labelled `Pos.toNat` clicks onto the `2` before it reaches the slot, and `[3, 4]` prints.
- On "hash-check shows what Lean did", the `#check` reply sets, its `Pos.toNat` underlined: the adapter, written out. End state: code, `[3, 4]`, the reply.

**S5.3: Chains of coercions**
- Lean can build a coercion out of a chain of smaller ones. With the library's Nat to Int, one, as a Pos, can be an Int: Pos to Nat, then Nat to Int. Circles don't trap it. Here two little types each coerce to the other, and the unit value coerces to the first. Ask for unit as the second type, and Lean finds the path, unit, first, second, and gives that type's one value, without going round for ever.
- *On screen:* `def oneInt : Int := Pos.one`; then the circular code and `B.b`.
  ```lean
  inductive A where
    | a

  inductive B where
    | b

  instance : Coe A B where
    coe _ := B.b

  instance : Coe B A where
    coe _ := A.a

  instance : Coe Unit A where
    coe _ := A.a

  def coercedToB : B := ()
  ```

*Animation, slide S5-3*
- Rapier **coercion rope** of spherical joints (*invented*; its only use). On "a chain of smaller ones", links hang from a hook labelled `Pos`: one link, `Pos → Nat`, joined by a spherical joint to a second, `Nat → Int`, and the bottom of the rope carries a tag, `Int`. The rope swings gently and settles; `oneInt` is accepted.
- On "Circles don't trap it", two hooks, `A` and `B`, hang side by side with a link between them each way, drawn as a loop; a third hook, `Unit`, has a link to `A`. On "finds the path", a rope is hung link by link, `Unit → A`, then `A → B`, and stops at `B`; it doesn't add an `A` link after that, and the loop above is left as it is.
- `B.b` prints. End state: two ropes at rest. The swing is for looks; which links join is the instances'.

**S5.4: Option, without some**
- The library coerces any type alpha to option alpha, by wrapping the value in some. So an option works much like a nullable type in C sharp or Kotlin: you can leave out the some. List dot last-question-mark can return the entry ex itself, and Lean puts the some round it. Coercions chain here too: a string can be the value of an option of an option of an option of a string. Lean adds three somes.
- *On screen:* the code; then `some (some (some "Please don't tell me"))`.
  ```lean
  def List.last? : List α → Option α
    | [] => none
    | [x] => x
    | _ :: x :: xs => last? (x :: xs)

  def perhapsPerhapsPerhaps : Option (Option (Option String)) :=
    "Please don't tell me"
  ```

*Animation, slide S5-4*
- `last?` types in; at `| [x] => x` an adapter labelled `some` clicks onto the `x`.
- On "three somes", the string sits alone in the middle of the frame, and `rings` (its only use) is centred on it: one generated ring appears round it for each `some` Lean adds, three rings in all, each labelled at its edge `Option`.
- The reply sets, its three `some (` lit to match the three rings. End state: the string in three rings, the reply.

**S5.5: Only on a mismatch** *(pause beat)*
- Coercions fire only when an expression's type doesn't match the type expected. Now try the number three hundred ninety-two as an option of an option of an option of a Nat. Will Lean add the three somes?
- 4 s.
- It won't. The error is failed to synthesize, Of-Nat, for the triple option, three hundred ninety-two. Lean tried to read the numeral directly as that type. That's a missing instance, not a type mismatch, so no coercion is tried. Say the number is a Nat, and it works. Or put the up arrow in front, which asks for a coercion and makes your intention clear.
- *On screen:* the definition; then the message, *output trimmed*; then the two fixes, which both give `some (some (some 392))`.
  ```lean
  def perhapsPerhapsPerhapsNat : Option (Option (Option Nat)) :=
    392
  ```
  ```text
  failed to synthesize instance of type class
    OfNat (Option (Option (Option Nat))) 392
  ```
  ```lean
  def perhapsPerhapsPerhapsNat : Option (Option (Option Nat)) :=
    (392 : Nat)

  def perhapsPerhapsPerhapsNat : Option (Option (Option Nat)) :=
    ↑(392 : Nat)
  ```

*Animation, slide S5-5*
- The definition alone. Stillness; the question and the ring.
- On "It won't", the message sets. On "Lean tried to read the numeral directly as that type", the `392` goes looking for an `OfNat` row for the triple option in the instance table and finds none: a missing row, not a misfit, so no adapter appears.
- On "Say the number is a Nat", `(392 : Nat)` types in, becomes a `Nat` card that doesn't fit the slot, and now three `some` adapters click on. On "the up arrow", the `↑` version types in, lit lilac. End state: the message, both fixes, the reply.

**S5.6: Only some lists**
- A coercion makes sense when the target can represent every value of the source: Nat to Int, yes; Int to Nat, no. A non-empty list can always be a list, so that coercion opens up the whole list library. But no Coe instance can turn every list into a non-empty list, because of the empty one. A dependent coercion, Coe-Dep, takes the value being coerced as a parameter, just as Of-Nat takes its number. Its instance is for a list with a head and a tail. So a list of birds becomes a non-empty list. And the empty list doesn't: type mismatch.
- *On screen:* the two instances; then a list of birds (*for example*) accepted, and the message for `noBirds`.
  ```lean
  instance : Coe (NonEmptyList α) (List α) where
    coe
      | { head := x, tail := xs } => x :: xs

  instance : CoeDep (List α) (x :: xs) (NonEmptyList α) where
    coe := { head := x, tail := xs }

  def noBirds : NonEmptyList String := []
  ```
  ```text
  Type mismatch
    []
  has type
    List ?m.1
  but is expected to have type
    NonEmptyList String
  ```

*Animation, slide S5-6*
- Two overlapping regions: `Int` containing `Nat`. On "Nat to Int, yes", an arrow from the inner region to the outer one lights green; on "Int to Nat, no", the arrow back from the negative part of `Int` turns rose.
- On "takes the value being coerced", the pattern `x :: xs` is cut as a shape in the instance, and `bevelAlpha` (its only use) raises it, a bevelled key with a head notch and a tail. A bird list slides in, its shape fits the key, and it is accepted as a `NonEmptyList`.
- On "the empty list doesn't", `[]`, a flat shape with no notch at all, slides up to the key, and doesn't fit. The message sets. End state: the key, the accepted list, the message.

## S6. Coercing to types and to functions (~2.4 min) *[Coercing to Types; Coercing to Functions]*

**S6.1: A monoid as its set**
- In mathematics, a monoid is a set, a neutral element, and an associative operation the neutral element doesn't change. Nats with zero and plus; Nats with one and times; strings with append. A monoid can be a structure: a carrier type, the neutral value, and the operation. Fold-map uses one to turn every entry of a list into the carrier and combine them, in one pass. People say "elements of the monoid", meaning elements of its carrier. Coe-Sort lets Lean do the same. It's like Coe, but its target is a sort: Type or Prop. With that, a monoid can stand where a type is expected.
- *On screen:* the structure and four monoids, condensed; the instance; `foldMap` with `M` used as a type; replies `17`, `160`, `"hds"` for three animal names (*for example*).
  ```lean
  structure Monoid where
    Carrier : Type
    neutral : Carrier
    op : Carrier → Carrier → Carrier

  instance : CoeSort Monoid Type where
    coe m := m.Carrier

  def foldMap (M : Monoid) (f : α → M) (xs : List α) : M :=
    let rec go (soFar : M) : List α → M
      | [] => soFar
      | y :: ys => go (M.op soFar (f y)) ys
    go M.neutral xs
  ```

*Animation, slide S6-1*
- Three monoid cards, each with three slots: carrier, neutral, operation. On "in one pass", fold-map runs over `hedgehog`, `deer`, `snail` with the add monoid, lengths `8`, `4`, `5` combining to `17`; then with times, `160`; then with strings, first letters to `"hds"`.
- On "meaning elements of its carrier", the monoid card `M` stands upright, and `longShadows` (its only use) throws a long shadow behind it, and the shadow is shaped like its carrier type: the name `M` casts `Nat`.
- On "a monoid can stand where a type is expected", in `foldMap`'s signature the three type positions that read `M.Carrier` lose the `.Carrier`, leaving `M`. End state: the code, the card with its shadow, three replies.

**S6.2: Booleans as propositions**
- Coe-Sort also bridges Booleans and propositions. An if expects a decidable proposition, but programs branch on Booleans all the time. Instead of two kinds of if, the library coerces a Boolean to the proposition that it equals true. Hash-check if true then one else two, and Lean shows the condition it really used: true equals true.
- *On screen:* the instance; the `#check` reply.
  ```lean
  instance : CoeSort Bool Prop where
    coe b := b = true
  ```
  ```text
  if true = true then 1 else 2 : Nat
  ```

*Animation, slide S6-2*
- A gold `true` value chip approaches an `if`'s condition slot, which is shaped for a teal proposition card. On "coerces a Boolean", an adapter clicks on, and the chip becomes a teal card reading `true = true`, which fits.
- The `#check` reply sets, with `= true` underlined. End state: the instance, the reply.

**S6.3: A structure you can call**
- An adder can be just the amount it adds: add-five holds five. But it isn't a function, so add-five three gives: function expected. Coe-Fun turns values into functions. Its second parameter is an out-param, and it's a function that computes the function type. Every adder becomes Nat arrow Nat, so here it ignores its argument. Now add-five three is eight.
- *On screen:* the structure, `add5`, the message, *output trimmed*; the class and the instance; `8`.
  ```lean
  structure Adder where
    howMuch : Nat

  def add5 : Adder := ⟨5⟩

  class CoeFun (α : Type) (makeFunctionType : outParam (α → Type)) where
    coe : (x : α) → makeFunctionType x

  instance : CoeFun Adder (fun _ => Nat → Nat) where
    coe a := (· + a.howMuch)

  #eval add5 3
  ```
  ```text
  Function expected at
    add5
  but this term has type
    Adder
  ```

*Animation, slide S6-3*
- `add5` as a small card holding a gold `5`. On "function expected", a `3` is pushed at it and bounces off.
- On "a function that computes the function type", the instance's `(fun _ => Nat → Nat)` lights; an `Adder` value goes in at its left, and `Nat → Nat` comes out, the input ignored.
- On "add-five three is eight", the card grows a blue function frame round it, the `3` enters, and `8` comes out. End state: the code, `8`.

**S6.4: When the type depends on the value**
- Sometimes the value decides the function type. A JSON serializer holds a type, its contents, and a function from that type to JSON. The one for strings wraps a string in JSON dot string. Its Coe-Fun instance computes the function type from the serializer: its contents, arrow JSON. Now build-response can apply the serializer it's given straight to a record of its contents. Passing the string serializer gives a JSON object with a title, a status, and the record.
- *On screen:* the `Serializer` structure, `Str`, the instance, `buildResponse`; then the output.
  ```lean
  structure Serializer where
    Contents : Type
    serialize : Contents → JSON

  def Str : Serializer :=
    { Contents := String,
      serialize := JSON.string
    }

  instance : CoeFun Serializer (fun s => s.Contents → JSON) where
    coe s := s.serialize

  def buildResponse (title : String) (R : Serializer)
      (record : R.Contents) : JSON :=
    JSON.object [
      ("title", JSON.string title),
      ("status", JSON.number 200),
      ("record", R record)
    ]
  ```
  ```text
  JSON.object
    [("title", JSON.string "Functional Programming in Lean"),
     ("status", JSON.number 200.000000),
     ("record", JSON.string "Programming is fun!")]
  ```

*Animation, slide S6-4*
- The `JSON` type's constructors are listed small at the edge (*output trimmed*: the declaration is shown, not read). On "the value decides the function type", two serializer cards, `Str` and a second one for numbers (*sketch*), go into `(fun s => s.Contents → JSON)`; out come two different function types, `String → JSON` and `Float → JSON`.
- On "straight to a record", in `buildResponse` the `R record` call lights, and `R` grows a function frame shaped by its own contents.
- On "a title, a status, and the record", the output types out. End state: the code, the output.

**S6.5: Use with care**
- Coercions can make a program read like its subject, without conversion calls everywhere. But they have limits. There are no out-params in the coercion classes, so they apply only when every type is already known. Last spider works with its return type written. Leave it off, and it's a type mismatch: the coercion is never tried. When a coercion isn't applied, you get the original type error, which makes chains hard to debug. And coercions aren't applied in field notation: Idaho spiders dot length is an invalid field.
- *On screen:* the two definitions; `some "Cat-faced Spider"`; the message for the second, *output trimmed*; the field error's first line.
  ```lean
  def lastSpider : Option String :=
    List.getLast? idahoSpiders

  def lastSpider :=
    List.getLast? idahoSpiders
  ```
  ```text
  Application type mismatch: The argument
    idahoSpiders
  has type
    NonEmptyList String
  but is expected to have type
    List ?m.3
  ```

*Animation, slide S6-5*
- The first definition; an adapter clicks onto `idahoSpiders` and `some "Cat-faced Spider"` prints. On "Leave it off", `: Option String` is erased; the slot reads `List ?m.3`, and the adapter can't find which list type to make, so it never appears. The message sets.
- On "makes chains hard to debug", the coercion rope from S5-3 (callback) hangs small, and `halftoneLinearGradient` (its only use) runs down it: the top link sharp, each lower link broken into larger, sparser dots, the far end hard to read, as an error at the end of a chain is.
- On "dot length", `idahoSpiders.length` types in and turns rose. End state: the two definitions, the message, the faded rope.

## S7. Two conveniences (~1.1 min) *[Additional Conveniences]*

**S7.1: Instances are structures**
- A type class is a structure type, and an instance is a value of it, with a little more stored: which parameters are outputs, and which instances to search. So the three ways to write a structure value all work for instances too. A tree record can be written with angle brackets, with braces and field names, or with where. So can an instance of a Display class. Where is usual for instances. Angle brackets suit a structure that's really a tuple. And colon-equals suits a library function that builds an instance for you.
- *On screen:* `oak`, `birch`, `sloe` as three definitions; the three `Display Tree` instances; `"Quercus robur"`.
  ```lean
  def oak : Tree :=
    ⟨"Quercus robur", ["common oak", "European oak"]⟩

  def birch : Tree :=
    { latinName := "Betula pendula",
      commonNames := ["silver birch", "warty birch"]
    }

  def sloe : Tree where
    latinName := "Prunus spinosa"
    commonNames := ["sloe", "blackthorn"]

  instance : Display Tree :=
    ⟨Tree.latinName⟩

  instance : Display Tree :=
    { displayName := Tree.latinName }

  instance : Display Tree where
    displayName t := t.latinName
  ```

*Animation, slide S7-1*
- On "the three ways", the three tree definitions type in side by side, each in its own column, and the three resulting values are shown to be the same record.
- On "So can an instance", the three instances type in under them, one per column, lining up with the syntax above.
- On "Where is usual for instances", the `where` column takes a gold underline. End state: two rows, three columns.

**S7.2: An example**
- Hash-eval needs a type Lean can work out, and a value it can print, which functions aren't. An example is a definition with no name. It's checked like any definition, and prints nothing. Here's a non-empty list of birds. An example can even take arguments: ex plus why equals why plus ex. That makes a function with no name, which nobody can call, but it shows how a library is used with any values. Add a comment saying what it shows.
- *On screen:* the two examples, which both compile.
  ```lean
  example : NonEmptyList String :=
    { head := "Sparrow",
      tail := ["Duck", "Swan", "Magpie", "Eurasian coot", "Crow"]
    }

  example (n : Nat) (k : Nat) : Bool :=
    n + k == k + n
  ```

*Animation, slide S7-2*
- On "prints nothing", the infoview beside the examples stays empty while the code types in, and each example takes a quiet green tick in the gutter.
- On "a function with no name", the second example's argument list lights, and an empty name tag hangs where the name would be. End state: two examples, two ticks.

## S8. Close (~0.8 min) *[Summary]*

**S8.1: What Lean writes for you**
- So: a hash must agree with equality. Deriving writes instances from the type, and keeps them up to date. A functor maps a function over every entry, and changes nothing else. Default methods fill in what an instance leaves out. And when a type doesn't fit, a coercion is tried first: Coe, Coe-Dep, Coe-Sort and Coe-Fun.
- *On screen:* five lines: "`hash` agrees with `==`"; "`deriving`"; "`map` changes only the entries"; "default methods"; "`Coe`, `CoeDep`, `CoeSort`, `CoeFun`".

*Animation, slide S8-1*
- The five lines set. Beside each, a small picture from earlier in this video returns (callbacks): the matching swatches (S1-1), the turned solid (S2-1), the scaled course (S4-2), the pale default body (S4-4), the string in its rings (S5-4).
- End state: five lines, five pictures.

**S8.2: The course, scaled**
- The course you drew is still a list of points. Map over it, and every control moves together. Lean writes the instances, the conversions and the defaults. You write the course.
- *On screen:* the course, before and after scaling.

*Animation, slide S8-2*
- The course from S0-2 (callback), drawn by the D3 course rescale (S4-2): on "every control moves together", it scales once more about the start triangle, every leg keeping its angle.
- On "You write the course", the planner's pen from S0-2 draws one new leg to a finish circle. End state: the course and its finish.

---

## Appendix A: Corrections and checks (Lean 4.36.0-rc2, compared with 4.33.0)
1. **`def` holding a proof now warns.** `def onePlusOneIsTwo : 1 + 1 = 2 := rfl` compiles, with *warning: Definition `onePlusOneIsTwo` is a proposition; use `theorem` instead of `def`* and a note naming `linter.defProp` (`p1_rfl`). The source shows no warning. 1·S1.5 shows it as support for `theorem`; 1·S1.4 trims it and says so.
2. **`1 + 1 = 15 := rfl` gives two errors,** not one: the printed *Type mismatch … `?m.16 = ?m.16`* (the print has the same metavariable number) and a second, *Not a definitional equality: the left-hand side `1 + 1` is not definitionally equal to the right-hand side `15`* (`p1_rfl`). 1·S1.4 shows both.
3. **`rfl` is not a constructor.** The source calls it "the constructor `rfl`". `#print rfl` shows a definition, `fun {α} {a} => Eq.refl a`; the constructor is `Eq.refl` (`p1_rfl_print`). The narration says "its evidence is R-F-L" and never "constructor" for it.
4. **`5 < 18 := rfl`** (a source question, used as 1·S3.4's pause) is refused with *Not a definitional equality: the conclusion should be an equality, but is `(Nat.succ 5).le 18`*, plus a type mismatch against `?m.9 = ?m.9` (`p1_rfl_lt`). `by decide` proves it.
5. **Command-line error codes.** `lean` on the command line prints `error(lean.synthInstanceFailed):`, `error(lean.invalidField):` and file positions; the editor's infoview doesn't. Cards show the editor's form. Every `failed to synthesize` message also ends with a *Hint: … `set_option trace.Meta.synthInstance true`* line, trimmed on screen (the print has it too).
6. **`@OfNat.ofNat`'s printed type** is `{α : Type u_1} → (x : Nat) → [self : OfNat α x] → α`; the prose gives `{α : Type} → (n : Nat) → [OfNat α n] → α`. Likewise `@Add.add` prints `[self : Add α]` (`p2_one`, `p2_println`). 2·S5.6 shows Lean's form; the narration doesn't read names.
7. **`GetElem` is simplified in the source.** The library class is `GetElem (coll : Type u) (idx : Type v) (elem : outParam (Type w)) (valid : outParam (coll → idx → Prop))` with `getElem (xs : coll) (i : idx) (h : valid xs i) : elem` (`p3_getelem_class`). 3·S4.1 shows the source's simplified form, labelled as simplified; the instances on screen are the source's and compile against the real class.
8. **`x > y` is `GT.gt x y`,** not `LT.lt y x` as the source's table says; `GT.gt` unfolds to `y < x` (`GT.gt = fun x y => y < x`), and the same for `≥` and `GE.ge` (`p3_operators`, `p3_ge`). The class is still `LT`/`LE`. 3·S5.4's table shows both forms; the narration says "flips the arguments".
9. **`fileDumper`'s quote is misplaced.** `s!"'The file {f}' contains:"` prints `'The file critters.txt' contains:` (`p4_coe_path`, run with `critters.txt` on standard input). Kept as the code prints it; 4·S5.1 doesn't comment.
10. **The summary says the check "can be deferred to run time by appending a `?`".** True but incomplete: both `?` and `!` check at run time. `?` returns an `Option` (`none` when out of bounds); `!` panics instead (`p1_third_ok`). 1·S4.4 shows both.
11. **The search traces include library instances the source never mentions:** the `Add` candidates are `Lean.Grind.AddCommMonoid.toAdd`, `Lean.Grind.Semiring.toAdd` and `instAddPPoint`, tried newest first; the failed `Zero Pos` search explores `Zero.ofOfNat0`, the `Pos` instance (`OfNat Pos 0 ≟ OfNat Pos (?m.6 + 1)` fails), `Zero.toOfNat0`, and a chain of `Lean.Grind` classes (Semiring, CommSemiring, CommRing, Field, Ring, AddCommMonoid, NatModule, IntModule, AddCommGroup) before giving up (`p2_search_trace`). 2·S5-4 and S5-5 draw these, with long names shortened.
12. **The instance search order** ("the most recent takes precedence", 2·S3.2) is confirmed by `p2_tostring` and by the trace's candidate order.
13. **Small additions needed to run the source's code:** `Repr` derived for `JSON`, `B` and `PPoint` so `#eval` can show them (the source derives `Repr B` by hand and mentions it; `JSON` and `PPoint` need it too); `open Plus (plus)` placed before its uses; `idahoSpiders` and `woodlandCritters` repeated in each case.
14. **Messages that match the print exactly:** `OfNat Pos 7`, `HAdd Pos Pos ?m.3`, `HMul Pos Pos ?m.3`, `Plus Float`, `OfNat LT4 4`, `OfNat Pos 0`, `Zero Pos`, the stuck `HPlus Pos Nat ?m.6` with its note, `BEq (Nat → Nat)`, the `Decidable` message for function equality, the `inferInstance` mismatch, *No deriving handlers…*, `drop (2 : Pos)`'s mismatch, `OfNat (Option (Option (Option Nat))) 392`, *Function expected* for `add5`, the unannotated `lastSpider`, `[3]`, `third`'s goal (`α : Type ?u.3`), *decide proved … is false*, `Inhabited α`, *simp made no progress*, `Decidable OnePlusOneIsTwo`, *Function expected* for `woodlandCritters [1]`; all program outputs, including the two long `idahoSpiders ++` results and the JSON object.
15. **A stray phrase in the source** ("the other important tactics in this book") is not carried into narration.
16. **Added and run for the videos** (*for example*): `#check Plus`; `get?` at 0, 4, 5; `get 4 (by decide)`; `(0 : Pos)`; the `Zero`/`One` bridges; `p` with `x := 3, y := 5`; `(2 : Pos)` and `(3 : Pos)` as indices; `compare` at 3/5, 7/7, 9/2; `if (5 : Pos) ≤ 3`; the `funext` proof; the bitwise and arithmetic examples; the `Spider` structure; `deriving` for `BinTree`; `bothX`, `swapped` and the course; `mapConst`; `foldMap` over three animal names; `(7 : Pos) + 7` and `(8 : Pos) * 2`; `0 + n = n` by `simp`; `instInhabitedList`.
    - Not compiled, tagged *illustration* or *sketch*: other-language snippets, the checking lanes' timings, the instance table's row labels, the bucket grid, the diff, the lathe, the dials, the hash colours.
17. **`check/check.py`:** 79 cases, each copied to a scratch folder (`$EP_WORK`, default a temporary folder) and run there with `lean main.lean`, or `lean --run run.lean < stdin.txt` where a case has a `run.lean`; output normalised (scratch path removed) and diffed. 79/79 match. `--update` re-records; `--toolchain v4.33.0` compares the older Lean without touching `expected/` (79/79 identical). No `.lake/` or build output is left in the repo.

## Appendix B: Pronunciation (ElevenLabs)
- **Commands and tools:** `#eval` "hash-eval"; `#check` "hash-check"; `IO` "I-O"; `IO.println` "I-O dot print-line"; elan, if ever needed, "Ee-lan"; REPL "repple" (not needed here).
- **Lean names said as words:** `rfl` "R-F-L"; `Prop` "prop"; `Pos` "pos" (**listen**: it may come out as "P-O-S" or "posse"; write "poz" if so); `succ` not spoken (narration says "successor"); `OfNat` "Of-Nat"; `HAdd` "H-Add", `hAdd` "H-add"; `HPlus` "H-Plus"; `HMul` "H-Mul"; `HAppend` "H-Append"; `ToString` "To-String"; `toNat` "to-Nat"; `posToString` "pos-to-string"; `natPlusOne` "nat-plus-one"; `LT4` "L-T-four"; `LT`/`LE` "L-T", "L-E"; `outParam` "out-param"; `default_instance` "default-instance"; `GetElem` "Get-Elem"; `BEq` "B-Eq"; `inferInstance` "infer-instance"; `mixHash` "mix-hash"; `UInt64` "U-Int-sixty-four"; `UInt8` "U-Int-eight"; `AndOp`/`OrOp` "And-Op", "Or-Op"; `Coe` "co-ee" (**listen**: should not be "co" or "coe" rhyming with "toe"; spell "Coe" as "co-ee" in the script if needed), `CoeDep` "Coe-Dep", `CoeSort` "Coe-Sort", `CoeFun` "Coe-Fun"; `mapConst` "map-const"; `foldMap` "fold-map"; `buildResponse` "build-response"; `add5` "add-five"; `last?` "last-question-mark".
- **Running names:** `woodlandCritters` "woodland critters"; `idahoSpiders` "Idaho spiders"; `northernTrees` "northern trees"; `inBounds` "in-bounds"; `addNatPos` "add-Nat-Pos"; `addPosNat` "add-Pos-Nat"; `NonEmptyList` "non-empty list"; `lastSpider` "last spider".
- **Symbols said as words:** `→` "arrow"; `:=` "colon-equals"; `⊢` "the turnstile"; `==` "double equals"; `++` "plus plus"; `<$>` "angle bracket, dollar, angle bracket", then "map"; `↑` "the up arrow"; `!` "bang"; `?` "question mark"; `¬` "not"; `@` "at sign".
- **Single letters:** `x` "ex", `y` "why", `n` "en" (Part 2 S4.4 only), `xs` "exes" (not spoken here). `α` "alpha". `A`, `B` are never spoken alone: Part 1 says "this and that", "the left side"; Part 4 says "two little types". `H` alone is avoided ("the first letter").
- **Listen for:** "Pos" (above); "Coe" (above); "R-F-L" as three letters; "U-Int-sixty-four" not "unit"; "decide" in "by decide" (should be the verb); "tactic decide proved that the proposition" (1·S4.3, a quotation: keep the flat reading); "Octopodes" (stress on "top"); "L-T-four" not "lt4"; "in-L" and "in-R" as "in-ell", "in-ar".
- **Avoided:** the word *parse* (1·S5.3 says "reads the line another way"); answers never open with a bare "No" (they open with "It doesn't", "It won't", "An error"); no sentence opens with a bare keyword.
- Compiler details shown but not read: `?m.16`, `?u.3`, `u_1` (said once, as "the little you underscore one", 2·S5.1), file paths.

## Appendix C: Build plan
- **Projects:** four Remotion projects, `part1/video` to `part4/video`, each copied from the Lean series kit (`products/everything-evaluates/part1/video/`: `kit.tsx`, `lean.tsx` with `LeanCard`, `Info`, `Nope`, `chrome.tsx`, `fx.tsx`, `lib.tsx`, `Main.tsx`, `Root.tsx`, `timeline.mjs`). Drop that video's `motifs.tsx` and `Board.tsx`.
- **New shared components** (build once in Part 1, copy byte for byte):
  - **`InstanceTable`:** rows with class, type cells and an implementation label; `drop` (newest on top), `lookup(marker path, found row | miss)`, `tinted`, dashed `needs` links. Rows taken from a per-scene array; real names only where Lean printed them.
  - **`GoalPanel`** (Part 1): infoview with *facts* band and `⊢` line; lines appear and clear on cues.
  - **`Adapter`** (Part 4): the lilac clip, with a label.
  - **`Course`** (Parts 2–4, from Part 2 S0-3): magenta course on a white map; start triangle; numbered circles; a runner's line drawn with `strokeDashoffset`.
- **JS devices.** Install per `JS_ANIMATION_CAPABILITIES.md` into each part's own `node_modules`: Part 1 `@dimforge/rapier3d-compat`, three, `@remotion/three`, d3, matter-js; Part 2 three, `@remotion/three`, matter-js, d3; Part 3 d3, matter-js, three, `@remotion/three`; Part 4 three, `@remotion/three`, d3, `@dimforge/rapier3d-compat`. Render with `--gl=angle`. Bake every physics run before its cue; nothing simulates during a countdown.
  - **Index carriage (1·S0-1):** a prismatic joint along x, limits `[0, (length − 1) · cell]`, motor velocity on cues; the overdriven move hits the limit and rebounds once.
  - **Checking lanes (1·S1-5):** `d3.scaleBand` over four lanes, `d3.scaleLinear` for time; two schedules computed by a tiny scheduler in the scene from a dependency list (illustration, not measured).
  - **Weld split (1·S3-2):** two bodies joined by a `Constraint` of stiffness 1 and length 0; remove it on the cue; the left body gets a small impulse towards the `Or.inl` cradle.
  - **Morph-target numeral (2·S4-3):** one `BufferGeometry` with four morph attributes made from the same vertex count (sample each digit's outline to N points, extrude); animate `morphTargetInfluences`; the "4" attempt is a 2-frame jitter of `position`, no influence change.
  - **Instance sieve (2·S5-2):** shelves as static bodies with `collisionFilter.category`; each token's `mask` built from the instance table (`Nat` collides with both shelves, `Pos` only with `[Add α]`). Bake 3 s.
  - **Search tree (2·S5-4, S5-5):** parse `check/expected/p2_search_trace.txt` at build time into a hierarchy (goal nodes, `apply` children, ✅/❌), feed `d3.hierarchy` → `d3.tree().nodeSize(…)`; draw links in order of the trace lines; backtracking fades links in reverse order.
  - **Output wheel (3·S2-3):** `d3.cluster()` with `size([2π, r])`, radial links via `d3.linkRadial`; leaves from a small table of instances (the two `HPlus` rows plus three library pairs, faint).
  - **Default springs (3·S3-3):** two `Constraint`s with `stiffness` animated from 0 to 0.08 and `damping` 0.1; the first block static.
  - **Input row into fog (3·S5-2):** `InstancedMesh` of tiles along −z, `scene.fog = new Fog(ground, 6, 40)`; camera dolly on a linear path; ticks are sprites that appear as the camera passes. `waves` is applied to a background layer behind the canvas.
  - **Lathe from a profile (4·S2-1, S2-2):** `LatheGeometry(points, segments)` with `phiLength` animated 0 → 2π; points from the field list (one notch per field); regrow on S2-2 with the extra notch.
  - **Course rescale (4·S4-2, S4-3):** `d3.line` with `scaleLinear` domains fixed to the original extent; point values from `check/expected/p4_course.txt` (both the scaled and the collapsed lists), interpolated per point.
  - **Coercion rope (4·S5-3):** capsule links joined by spherical joints (`JointData.spherical`), top link fixed to a static hook; bake 2 s, damped to rest.
- **Effect notes:**
  - `grayscale` on the right column's layer only, `amount` 0 → 1.
  - `outline` on each side's text layer, `width` 3, colour gold then rose where the silhouettes disagree (draw the difference as a separate mask).
  - `regionBlur` with `topLeft`/`bottomRight` set to the proof box, `blurRadius` about 12, `feather` 8.
  - `halftone` on the envelope layer, `dotSize` 4, `dotSpacing` 7.
  - `pattern` on a single cell rendered alone; `scale` small, no gaps.
  - `magnify` circle over `¬…5`, `magnification` 1.8, `feather` soft; text must stay sharp.
  - `shrinkwrap` per copy box, `amount` ramped, low `wrinkleDensity`.
  - `dropShadow` the same parameters on all three cards.
  - `tint` slate #9aa3b5, `amount` 0.6, on the old row.
  - `linearGradientTint` along each arrow's bounding box, lilac to lilac with a brighter middle.
  - `radialProgressivePixelate` centred on `?m.1`, `startBlockSize` 16 → `endBlockSize` 1; animate to all-1 on "at sign".
  - `emboss` on the field text only, `depth` small; keep 4.5:1 contrast.
  - `scale` with `horizontal` stretch and `vertical` squeeze on the `Nat` card only.
  - `thermalVision` on the problem line's layer; arrange `?m.6` as the darkest text so it reads cold.
  - `colorCorrection` `temperature` ramped per line with a top-down mask.
  - `waves` pale blue stripes, behind the 3D canvas, masked to the horizon band.
  - `vibrance` `amount` 0.5 (the documented ceiling is 0.6); make the function-equality card the least saturated before the effect.
  - `lut` a small 17³ `.cube` that maps the `>`/`≥` row colours onto the `<`/`≤` row colours; check the text contrast after.
  - `hue` per swatch, `degrees` = `hash mod 360` from the values' real hashes (`p4_hash` for `Pos` values; compute others in the scene from `check/expected`).
  - `flannel` over the diff panel only, low `amount`, so text stays legible.
  - `rings` centred on the string, three rings added one at a time (animate `gap`/`thickness` so a new ring appears).
  - `bevelAlpha` on the key shape rendered on a transparent layer.
  - `longShadows` on the card `M` only, `length` long, shadow masked into the text `Nat` (draw `Nat` as the shadow layer, revealed by the effect's direction).
  - `halftoneLinearGradient` along the rope from top (no dots) to bottom (large dots).
- **Values:** all outputs come from `check/expected/*.txt`; nothing on a reply or message card is typed by hand.
- **JS device ledger rows,** ready to paste into `JS_ANIMATION_CAPABILITIES.md` §11:

| Video | Devices | What they stood for |
|---|---|---|
| Evidence, Please (FP in Lean, propositions and indexing: orienteering race), outline 2026-12-19 | Rapier prismatic joint (untried); D3 scaleBand lanes (untried); Matter.js weld split (untried) | index carriage: a list index on a slider whose stop is set by the list's length, `[3]` stopped there; checking lanes: `def`s checked one after another and `theorem` proofs checked side by side in four lanes; weld split: `And` evidence parting, one half dropped into the `Or.inl` cradle, the other left unused |
| Count from One (FP in Lean, type classes 1: orienteering race), outline 2026-12-19 | three.js morph targets (untried); Matter.js collision filters (untried); D3 tidy tree from a trace (untried) | morph-target numeral: one mesh with a target per `OfNat LT4 n` instance, and no target for 4; instance sieve: shelves that catch only types with an instance, `Pos` falling past `[Zero α]`; search tree: Lean's own instance search for `Add (PPoint Nat)` succeeding, and for `Zero Pos` backtracking to failure |
| Found by Search (FP in Lean, type classes 2: orienteering race), outline 2026-12-19 | D3 radial cluster (untried); Matter.js springs with stiffness (untried); three.js fog (untried) | output wheel: input types on the inner rings choosing the output leaf (out-param as a function); default springs: unknown argument types pulled to the known one when `@[default_instance]` raises the springs' stiffness; input row into fog: infinitely many inputs for function equality, against one proof |
| Written for You (FP in Lean, type classes 3: orienteering race), outline 2026-12-19 | three.js LatheGeometry (untried); D3 line through fixed scales (untried as a mapped course); Rapier spherical-joint rope (untried) | lathe: a type's profile turned into its derived instance, regrown when a field is added; course rescale: a list of points mapped one layer and two layers down, and collapsed onto the diagonal by a law-breaking map; coercion rope: one link per coercion in a chain, `Pos → Nat → Int`, and the circle `A ⇄ B` passed through once |

- **Heavy-effect ledger rows,** ready to paste into `REMOTION_GUIDE.md`'s heavy-effect table:

| Video | Effects | What they stood for |
|---|---|---|
| Evidence, Please (FP in Lean, propositions and indexing) | `grayscale`, `outline`, `regionBlur`, `halftone`, `pattern`, `magnify` | non-propositions drained of colour; the two sides of an equation as silhouettes that coincide or don't; a tactic's long proof, real but out of sight; a crash as forged evidence for an empty type; an array as one cell repeated through memory; how far `¬` reaches |
| Count from One (FP in Lean, type classes 1) | `shrinkwrap`, `dropShadow`, `tint`, `linearGradientTint`, `radialProgressivePixelate`, `emboss` | overloaded copies sealed to one type each; a class casting a type's shadow; a superseded instance; the two-way `OfNat 0` ⇄ `Zero` bridge; `?m.1` as unresolved detail; an instance as a structure value with contents |
| Found by Search (FP in Lean, type classes 2) | `scale`, `thermalVision`, `colorCorrection`, `waves`, `vibrance`, `lut` | a `Nat` stretched to a `Pos`-shaped slot; a stuck search, unknown result cold; an unwanted default's colour cast reaching a distant error; inputs that never run out; decidable propositions as vivid as Booleans; `>`/`≥` graded into `<`/`≤` |
| Written for You (FP in Lean, type classes 3) | `hue`, `flannel`, `rings`, `bevelAlpha`, `longShadows`, `halftoneLinearGradient` | equal values, equal hash colours; the woven sameness of a hand-written diff; one ring per `some` a coercion adds; the `x :: xs` key a dependent coercion accepts; a monoid's shadow shaped as its carrier; a coercion chain fading towards its far end |

## Appendix D: Decisions and cuts
1. **Four parts, not five.** The material is about 52 minutes of narration. Five parts would need 30 heavy effects, and the pool has 26, each to be used once; four parts use 24. To fit four videos of 12–14 minutes, arrays and non-empty lists (`get?`, the `inBounds` abbreviation, `get` with evidence) move from the indexing pages into Part 1, where they finish the story of lookups that take evidence; `GetElem` stays with type classes in Part 3, with a two-sentence recap of the non-empty list.
2. **Part 1 joins the propositions pages and the start of the indexing pages;** Part 2 is classes, instances, numerals and polymorphism; Part 3 is controlling the search, indexing, operators, equality and order; Part 4 is hashing, deriving, appending, functors, coercions and the two conveniences. Each part's cold open is answered inside that part.
3. **Pause beats:** one source question became Part 1's first pause (`rfl` and `5 < 18`), with its answer checked. Part 4 has two pauses, not three, to stay under 14 minutes.
4. **The `Zero Pos` failure trace (2·S5-5) is added.** The source says only "failed to synthesize"; the real trace shows what that means (every route tried), and it gives the search tree its backtracking. Long `Lean.Grind` names are shortened on screen and labelled *output trimmed*.
5. **`theorem` and parallel checking (1·S1-5).** The source says only that `theorem` "enables greater parallelism in the Lean compiler"; the lanes are an illustration of that, not a measurement.
6. **Cut, and why:**
   - the opening quotation in the coercion design pages (a famous preface line), as it names people;
   - the JSON-to-string aside (the `dropDecimals`/`asString` helpers): long, and not about coercions;
   - the remark that implication is usually defined as `¬A ∨ B`, and that the two are equivalent: not needed for any later beat;
   - default instance priorities and the pointer to the Lean manual;
   - all end-of-page exercises (another representation of `Pos`, even numbers, HTTP requests, even literals, instance search depth, `HMul (PPoint α) α`, `HAppend (List α) (NonEmptyList α)`, a functor for `BinTree`, `rfl`/`decide` drills, a fifth-entry lookup), except the one question used as a pause;
   - `String.trimAscii` and `String.Slice.copy` in `fileDumper`: shown in code, not explained;
   - the forward mention of the "first section on polymorphism" and of `feline`: replaced by plain recaps.
7. **World.** An orienteering race, used lightly; only `model-checked-rust` part 2 had an orienteering route card, as one device, and no earlier outline uses the race as a world. The word "punch card" is avoided (programming baggage): "control card", "pin punch".
8. **Hello and Monads seeds** (other writers' chapters) are not used: no TubeGeometry, revolute ratchet, forceLink graph, TextGeometry, catapult, hachure progress, ray cast, conveyor, arc/pie, Line2, composite stack or character controller.
9. **Earlier Lean signature devices avoided:** no evaluation ladder, beads, tiles (the array in 1·S6-1 is a strip under `pattern`, not tiles to place), stencils, function machine, or infoview-as-device (the goal panel and instance table are recurring elements, not single-scene devices). From *Pass the Dictionary*: no dictionary card docking into an extra-argument slot (2·S5-3 shows a value card dropping into a bracket, from the table, and is drawn as a lookup, not as a passed argument), no eight-copies grid, no seesaw, and `hue` is not "one type re-tinted per instance".
10. **Cuts if long, in order:**
    - Part 1: S2.2's last two sentences (grind); S5.3 (the space); S6.1's last sentence.
    - Part 2: S0.1's last sentence; S5.6 (to one sentence in S5.5).
    - Part 3: S3.5's bitwise half; S5.6's Java sentence.
    - Part 4: S7.1's last two sentences; S6.4 (to one sentence in S6.3); S2.2's second half.

## Appendix E: Coverage of the source

| Source heading | Topic | Where |
|---|---|---|
| Interlude, opening | lookups need evidence; three ideas | 1·S0.1, 1·S0.2 |
| Propositions and Proofs | propositions, nonsense, mathematical propositions only; proofs; propositions as types; `rfl`; `1 + 1 = 15`; `Prop`; `theorem` | 1·S1.1–S1.5 |
| Tactics | goals, `by`, `decide`, why tactics, `simp`, `grind`, the hidden index tactic | 1·S2.1, 1·S2.2 |
| Connectives | And, Or, implication, `andImpliesOr`, True, False, ¬, the table, `decide` examples | 1·S3.1–S3.3 |
| Evidence as Arguments | `third` fails, the facts, `ok`, `by decide`, `["rabbit"]` | 1·S4.1–S4.3 |
| Indexing Without Evidence | `?` and `!` | 1·S4.4 |
| Messages You May Meet (interlude) | `def` vs `abbrev`; `Inhabited`; the space | 1·S5.1–S5.3 |
| Exercises (interlude) | `rfl` on `5 < 18` used; rest cut | 1·S3.4; Appendix D |
| Overloading and Type Classes, opening | built-ins special; overloading and its limit; type classes; not OO classes; interfaces; Rust traits | 2·S0.1, 2·S0.2 |
| Positive Numbers | why; `Pos`; literals, `+`, `*` refused; *failed to synthesize* | 2·S1.1, 2·S1.2 |
| Classes and Instances | anatomy; methods; `Type → Type`; instance; namespace, `open`; `Pos.plus`; `Plus Float` | 2·S2.1–S2.3 |
| Overloaded Addition | `HAdd`, `Add` | 2·S2.4 |
| Conversion to Strings | `ToString`, `posToString`, `toNat`, most recent wins, `#eval seven` | 2·S3.1, 2·S3.2 |
| Overloaded Multiplication | `HMul`, `Mul`, `[7, 49, 14]` | 2·S3.3 |
| Literal Numbers | why not a function; `Zero`, `One`, `OfNat`; non-type parameters; bridges; `LT4`; `OfNat Pos (n + 1)` | 2·S4.1–S4.4 |
| Type Classes and Polymorphism; Checking Polymorphic Functions' Types | `IO.println`'s type; metavariables; `@`; `u_1` | 2·S5.1 |
| Defining Polymorphic Functions with Instance Implicits | `sumOfContents`, `Zero Pos`, `List.sum`; instance implicits; structures; unification vs table; `PPoint` instance; recursive search; building blocks | 2·S5.2–S5.5 |
| Methods and Implicit Arguments | three things a class makes; accessors; `Add.add`; explicit `n` in `OfNat.ofNat` | 2·S5.6 |
| Controlling Instance Search, opening | `addNatPos`, `addPosNat`; `Add` can't use them | 3·S0.1, 3·S1.1 |
| Heterogeneous Overloadings | `HAdd` instances; `HPlus` stuck; why; annotation | 3·S1.2, 3·S2.1, 3·S2.2 |
| Output Parameters | inputs and outputs; `outParam`; as a function | 3·S2.3 |
| Default Instances | idea; risk; `HPlus α α α`; `@[default_instance]`; operators; `5 : Nat`; priorities (cut) | 3·S3.1–S3.4 |
| Arrays | `#[…]`, size, `[2]`, `[8]` refused, in-place update | 1·S6.1 |
| Non-Empty Lists | structure; `idahoSpiders`; `get?` two ways; `inBounds` as `abbrev`; theorems; `¬` precedence; `get` | 1·S6.2, 1·S6.3 |
| Overloading Indexing | `GetElem`; `NonEmptyList` instance; `[9]`; `Pos` index; `Bool` index | 3·S4.1–S4.4 |
| Standard Classes, opening; Arithmetic | operators as named functions; arithmetic table; `Neg` | 3·S3.5 |
| Bitwise Operators | bitwise table; fixed-width types; `AndOp`, `OrOp` | 3·S3.5 |
| Equality and Ordering | `==` vs `=`; `BEq`; functions; propositional equality of functions; decidable; `if`; `Decidable`; `LT`/`LE` table; `Pos` instances; `inferInstance`; mismatch; `Ordering`, `Ord` | 3·S5.1–S5.6 |
| Hashing | `Hashable`; the rule; `mixHash`; `Pos`, `NonEmptyList`, `BinTree` | 4·S0.1, 4·S1.1, 4·S1.2 |
| Deriving Standard Classes | two forms; derivable classes; hand-written `Ord`; maintenance | 4·S2.1, 4·S2.2 |
| Appending | `HAppend`, `Append`, two instances, outputs | 4·S3.1 |
| Functors | map, `<$>`, examples; instances; why `NonEmptyList` not `NonEmptyList α`; one layer; default methods, `concat`, `mapConst`; the two rules | 4·S4.1–S4.4 |
| Messages You May Meet (classes) | deriving `ToString` | 4·S2.2 |
| Exercises (classes, all) | cut | Appendix D |
| Coercions, opening | mathematics; Java, Kotlin; coercions; extensible | 4·S5.1 |
| Strings and Paths | `fileDumper`, `String` → `FilePath` | 4·S5.1 |
| Positive Numbers (coercions) | `drop` refused; `Coe`; `Coe Pos Nat`; `#check` | 4·S5.2 |
| Chaining Coercions | `oneInt`; circular `A`/`B`; `Option`; `last?`; nested; only on mismatch; `392`; `↑` | 4·S5.3–S5.5 |
| Non-Empty Lists and Dependent Coercions | `Coe` when target represents all; `NonEmptyList` → `List`; `CoeDep` | 4·S5.6 |
| Coercing to Types | monoids; `foldMap`; `CoeSort`; sorts; `Bool` → `Prop` | 4·S6.1, 4·S6.2 |
| Coercing to Functions | `CoeFun`; `Adder`; `JSON`, `Serializer`, `buildResponse` | 4·S6.3, 4·S6.4 |
| Aside: JSON as a String | cut | Appendix D |
| Messages You May Meet (coercions) | `392` | 4·S5.5 |
| Design Considerations | readability; no out-params; `lastSpider`; original error; field notation | 4·S6.5 |
| Constructor Syntax for Instances | three syntaxes; `Tree`; `Display`; when to use which | 4·S7.1 |
| Examples | why; `example`; with arguments; comments | 4·S7.2 |
| Summary (all five headings) | type classes and overloading; common syntax; functors; deriving; coercions | 2·S6.1, 3·S6.1, 4·S8.1 |

**Left out:** the quoted preface line; the JSON-as-string helpers; default-instance priorities; the exercises (but one); the source's mention of earlier example programs by name.

## Appendix F: Device ledger

**Grepped before writing** (`products/*/OUTLINE.md`, `products/*/part*/OUTLINE.md`, `JS_ANIMATION_CAPABILITIES.md` §11, `REMOTION_GUIDE.md` §11): orienteering (one route card in `model-checked-rust`); control card, pin punch (none); "instance table" (none as a recurring element); morph targets (T05 PointMorph moves points, a different technique); lathe (none); prismatic (none); spherical-joint rope (*Yours to Build* has a Rapier lane rope as a lido prop, and a Matter.js chain of rings; this rope is vertical, one link per coercion, and carries type labels); radial cluster (D01 shows one tree as radial tree, circles and treemap: a different meaning); fog (none); collision filters (none); `scaleBand` lanes (none). The earlier type-class video *Pass the Dictionary*'s devices are avoided (Appendix D, 9). None of the devices below matches an earlier signature device.

**Part 1:**
- S0-1: **Rapier index carriage**, the stop set by the list's length.
- S0-2: the control flag turning on its cord; the pin punch.
- S1-1: **`grayscale`** on the nonsense column; world sentences dimmed.
- S1-2: a fan of skipped steps ticking; the control card punched, and no box for control 7.
- S1-3: a value and a statement each joined to their type; an empty slot under the false one.
- S1-4: **`outline`** silhouettes of the two sides.
- S1-5: **D3 checking lanes**; the warning.
- S2-1: the goal panel (recurring, introduced); goals splitting to zero.
- S2-2: **`regionBlur`** over a tactic's proof box.
- S3-1: evidence chips joined into a pair.
- S3-2: **Matter.js weld split** into the `Or.inl` cradle.
- S3-3: the table's evidence cells; the dashed `False` cell; an arrow that has nothing to carry.
- S3-4: `=` signs green, `<` rose (pause).
- S4-1: a ghost list changing length under the marker.
- S4-2: the goal lifted out of the body into the parameter list, arriving at the call site.
- S4-3: a balance settling on *false* (pause).
- S4-4: `some`/`none` branches; a clock on `!`.
- S5-1: the folded name card that unfolds on `abbrev` (pause).
- S5-2: **`halftone`** on a crash envelope; the instance table (recurring, introduced).
- S5-3: `[1]` re-coloured from punctuation to a list value.
- S6-1: **`pattern`**: a chain of cells against one even band.
- S6-2: head cell set apart; the three `get?` arms as pictures.
- S6-3: green valid positions; **`magnify`** on `¬`.
- S7-1, S7-2: callbacks; the card handed in and ticked.

**Part 2:**
- S0-1: **`shrinkwrap`** on per-type copies; a rose grid of `==` pairs.
- S0-2: a class with an empty slot filled by an instance; the interface/trait strip.
- S0-3: the course with no control zero.
- S1-1: `assert` tags swept out; nested lilac rings.
- S1-2: class names lifting out of messages.
- S2-1: **`dropShadow`** on class and type cards.
- S2-2, S2-3: rows dropping into the instance table; the empty `Plus Float` row (pause).
- S2-4: `+` opening like a lid onto `HAdd.hAdd`.
- S3-1: the output running off the frame.
- S3-2: **`tint`** on the superseded row.
- S3-3: results under expressions (pause).
- S4-1: `0 ↦ 1` and `Option` struck through.
- S4-2: a gold number dropped into a parameter; **`linearGradientTint`** along two-way arrows.
- S4-3: **three.js morph-target numeral**.
- S4-4: the `n + 1` pattern laid along a number line.
- S5-1: **`radialProgressivePixelate`** on `?m.1`.
- S5-2: **Matter.js instance sieve** (pause before the drop).
- S5-3: a class card turned over to a structure; **`emboss`** on an instance's field; a thread for unification.
- S5-4, S5-5: **D3 search tree** (success, then failure with backtracking).
- S5-6: a class split into structure, namespace folder and tags; threads that find or don't find an argument.
- S6-1, S6-2: callbacks; the course run.

**Part 3:**
- S0-1: operands swapping in an arc.
- S0-2: control 3 plus five legs to control 8.
- S1-1: **`scale`** on a misfit `Nat` card.
- S1-2: `HAdd` with three slots; rows picked by two columns.
- S2-1: **`thermalVision`** on the stuck problem.
- S2-2: two arrows chasing round a circle, cut by an annotation.
- S2-3: **D3 output wheel**.
- S3-1: a default type filling a slot; **`colorCorrection`** cast spreading to an error.
- S3-2: three `α` cells, two left empty.
- S3-3: **Matter.js default springs**.
- S3-4: springs called back (pause).
- S3-5: the `H` lifting off class names; `And`/`Or` bumped by `∧`/`∨`; bit rows.
- S4-1: four labelled parameters, outputs warm.
- S4-2: brackets closing round cells, reaching past the end.
- S4-3: a Pos marker held off cell 0 (pause).
- S4-4: grid-reference tags along a map square's edges; a fixed `True` chip.
- S5-1: `==` and `=` columns: value chips against a type card.
- S5-2: **three.js input row into fog**, with **`waves`** behind it.
- S5-3: **`vibrance`** on decidable cards.
- S5-4: **`lut`** on the `>`/`≥` rows; a closed lid the search won't open (pause).
- S5-5: the lid lifted by an annotation.
- S5-6: two trips against one; a dial replaced by three labels; ring stacks peeled together.
- S6-1, S6-2: callbacks.

**Part 4:**
- S0-1: thirty lines folding like a concertina into one.
- S0-2: a course with a pen that needn't draw.
- S1-1: **`hue`** on hash swatches; a pour of cards into fewer colours.
- S1-2: constructor tags fed into a `mixHash` funnel.
- S2-1: **three.js lathe from a profile**.
- S2-2: the solid regrowing; **`flannel`** over a long diff; a generator table with no `ToString`.
- S3-1: a second head stepping down into the first tail.
- S4-1: a tag visiting cells that stay put; `none` passed over.
- S4-2, S4-3: **D3 course rescale**, scaled, then collapsed (pause).
- S4-4: a pale default body stepped aside by an instance's own.
- S5-1: the adapter (recurring, introduced).
- S5-2: an adapter labelled `Pos.toNat`.
- S5-3: **Rapier coercion rope**.
- S5-4: **`rings`**, one per `some`.
- S5-5: no adapter for a missing row; three adapters after the fix (pause).
- S5-6: nested `Nat`/`Int` regions; **`bevelAlpha`** key.
- S6-1: fold-map runs; **`longShadows`** casting the carrier.
- S6-2: a gold chip becoming a teal `= true` card.
- S6-3: a card that grows a function frame.
- S6-4: two serializers yielding two function types.
- S6-5: an adapter that can't appear; **`halftoneLinearGradient`** down the rope.
- S7-1: three syntaxes in three columns, two rows.
- S7-2: a silent infoview, ticks in the gutter, an empty name tag.
- S8-1, S8-2: callbacks; the course scaled once more.
