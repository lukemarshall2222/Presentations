# Every Call Comes Back *(working title)*
### Termination in Creusot: why it matters, partial versus total correctness, `#[check(terminates)]`, variants and their well-founded types, the recursion graph, recursive types and strict positivity, recursive traits, and recursion through traits

*An outline for a presentation of the "Termination" section of the Creusot User Guide (`guide/src/termination.md`, 1,450 words, one page). The text and all code were read from the Creusot repository at commit 4e12205 (2026-12-04), a read-only clone. Nothing was installed, built or proved. Beyond the page, it draws on:*
- *the checks themselves: `creusot/src/validate/terminates.rs`, `creusot/src/validate/recursive_types.rs` and `creusot/src/validate/purity.rs`;*
- *the attributes: `creusot-std-proc/src/creusot.rs` (`#[trusted(…)]`);*
- *well-founded types: `creusot-std/src/logic/well_founded.rs`, and the `#[trusted(positive(B))]` on `Mapping` in `creusot-std/src/logic/mapping.rs`;*
- *the tests `tests/should_fail/terminates/loops_in_terminates.rs`, `simple_recursion.rs`, `mutual_recursion.rs`, `mutual_recursion_trait.rs` and `trait_where.rs`, and `tests/should_fail/recursive_types/omega.rs` and `nonpositive.rs`, with their recorded `.stderr`.*

The format is the newer one: a Remotion video with an ElevenLabs voiceover (Clyde, eleven_v4 for the final), built from this outline, then a storyboard, then the video. Each slide's animation is under its beat (see **Animation** below).
- **Standalone.** The video never says "the guide", "the documentation", "this section" or "this page". It assumes a viewer who has proved a first function with Creusot, recaps logic functions and ghost code in one line each, and doesn't follow the page's link to the library docs.
- **Reviewed, not run.** Code on screen is real: from the page (corrected where needed), the test suite, or `creusot-std`. Compiler errors are the recorded `.stderr`. Examples invented for the video are labelled *for example*.
- **Voicing:** Creusot "Creu-zoh"; `#[check(terminates)]` "check terminates"; `#[variant(x)]` "variant x"; `falso` "fal-so"; `WellFounded` "well-founded"; `Mapping` "mapping"; `Peano` "pee-AH-no".
- **Mono rules carry over:** ⇒ never ⟹ in prose; in code, implication is `==>`, exactly as written. 1/2 never ½.


**Animation (added 2026-12-10).** Each section is one or two slides, 15 in all. Each slide's animation sits directly under its beat as *Animation, slide x-y · …*.
- **One animation per slide,** each showing what the narration is on. No device is used twice in this video. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it's being talked about, and nothing moves during a countdown.
- **Devices already used elsewhere were checked and avoided:**
  - staircases, ladders, dominoes and odometers, for things that go down or loop;
  - bellows and the beanstalk (*Pure and Total*), the earlier variant and induction devices;
  - hall-of-mirrors tunnels;
  - topographic maps and rock strata;
  - customs and turnstiles.
- **Recurring element** (deliberate): **the boomerang.**
  - Every call is drawn as a small boomerang thrown from the caller. A call that terminates comes back to the hand that threw it.
  - `falso`'s boomerang never returns.
  - Checked functions get a green return arc, and rejected ones a rose arc that breaks off.
  - It appears in 1-1, and the outro returns to it.
- The countdown ring is used for the three pause beats, with the series' role colours: Rust in syntax colours, logic in lilac, wrong in rose, proved in green.
- **Heavy effects,** each used once and for one meaning. Usage has evened out across the ledger, so they come from the six-use group, avoiding the five the guide marks as overused and every effect of the four previous Creusot videos. None is shared with *Frozen for the Proof*.
  - `tile` (1-1): `falso` repeating forever;
  - `cylinder` (3-1): a loop that rolls round and never comes out;
  - `shatter` (4-2): a mutual recursion rejected;
  - `contourLines` (5-1): a variant descending through water bands to a floor;
  - `emboss` (6-1): recursive groups standing out of the graph;
  - `mirror` (7-1): a type that contains a function of itself;
  - `pixelate` (9-1): a generic call whose target isn't known yet;
  - `burlap` (10-1): a dependency's bodies, wrapped out of sight.
- Code invented for the video carries *for example*; test-suite code and errors carry their file name in small type.

**Storyboard (2026-12-10).** Built as a Remotion project in `every-call-comes-back/video`, set up from *Pure and Total*.
- **Project:**
  - the narration is in `src/script.mjs`, one scene per slide: 15 scenes, S0001–S0701;
  - the voice's spellings are in `src/spoken.mjs` (u32, i32, f1–f3, Creusot), mapped back for captions in `tools/meta.mjs`, with no hyphenated or underscored identifiers spoken;
  - this video's own pieces (the boomerang and its throws, throwers, error cards, the real listings) are in `src/ecc.tsx`.
- **Storyboard:** the stills and narration are in `storyboard/index.html`: 70 stills, 7:05 estimated from the script with no audio yet. That is shorter than the outline's ≈ 12 min, but every beat is covered.
- **Chapters:** Cold open, Why, Checked code, Variants, The graph, Types and traits, Traits, Close.

Where the storyboard differs from the animation text below:
- **1-1:** `tile` follows a `scale` step that shrinks the falso unit (the card, the hand and its lost boomerang) as the frame fills with copies; the copies keep throwing on a loop. The rose `#[ensures(false)]` and a caption sit over the tiling.
- **1-2:** the four stops are small boomerangs with labels; one large boomerang loops out and back above the title.
- **2-1:** *ordinary* is two separate throwers: a dotted *if it returns* arc, then a solid *it returns, and…* arc with the `#[check(terminates)]` tag beside it.
- **3-1:**
  - `cylinder` rolls a band reading `while true {}` around a vertical axis (radius 200), and it stops turning at the question;
  - the error card is the test suite's `loops_in_terminates.rs` error, the same message for `nonsense`, with its help and note lines;
  - after the tag, the question and the tick are removed.
- **4-1:** each rule has a short throw that breaks off in rose, the rule in words, its real error line and its test file. The variant throws come back with `x = 3, 2, 1, 0` written beside them.
- **4-2:** the boomerang circles three throwers until `shatter` (glass pattern) breaks the ring. The four real lines of `mutual_recursion.stderr` sit on the right.
- **5-1:**
  - three columns: `x: u32`, `n: Int` and `(a, b)`;
  - the water is drawn with `contourLines` over a blue gradient, with a sandy floor at 0;
  - the `Int` column has three greyed bands below the floor;
  - the pair column is a list of states, `(2, 1)` to `(0, 3)`, with *b drops* and *a drops, b refills* notes instead of a diver.
- **5-2:** the trusted function and its caller are invented (`wait_for_ack`, `handshake`) and labelled *for example*.
- **6-1:** `emboss` raises two cycle groups (three functions, two types) on gold panels; three non-recursive dots stay flat.
- **7-1:**
  - `Peano` is a chain of three boxes;
  - `L` is a box holding a `Mapping<L, bool>` with an `L` input slot;
  - `mirror` slides in from the right edge to the middle, reflecting the box;
  - the error card is `omega.rs` (the same type, named `Bad`).
- **7-2:** the `enum` line is struck through in red, with the caption *an enum can't use tuple syntax*, above the corrected `struct`.
- **8-1:** the associated-type card is the real `via_impls.rs` test, which gives *Illegal recursive associated type*. It replaces the page's `Dummy` example, and the callback to the `L` box was dropped.
  - The note under *Where the page and the code differ* cites `assoc_type_bounds.rs` for this case. That test is a recursive *trait* through an associated type's bound.
- **9-1:**
  - the question uses the page's `g::<T>` example;
  - `pixelate` (block 26, which leaves only a grey block) clears to `<i32 as Tr>::f`;
  - the answer shows the error from the test suite's `complicated_traits_recursion.rs`, *the same shape* through an iterator bound, since no test uses the page's exact code.
- **10-1:**
  - the dependency's body area is wrapped with `burlap` over a brown fill;
  - three arrows from below the card point to `Tr::a`, `Tr::b`, `Tr::c`;
  - the impl-bounds example is a short listing with the extra `where` greyed.
- **11-1:** the closing rows dim to a quarter as the title card comes up; *falso*'s boomerang is a faint glyph in the corner.

**Video (2026-12-10).** `out/every-call-comes-back.mp4`, 6:34, 1920×1080, eight chapters. It was voiced by Clyde on eleven_v4, about 5,200 characters, with no redos.
- **Speech-to-text check:** only spelling differences. Creusot is heard as "Crusoe", and Peano, voiced "pee-AH-no", as "piano".
- **Full-size frame check:** every cue and scene end at the voiced timing; nothing needed changing.
- **A fix before the final render:** six code-panel titles read "the page's example", which breaks the standalone rule. They were renamed to the function or type name.
- **Player and viewer:** it plays from `deck/` and is in the viewer's Creusot category as *Termination*.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 12 min, 15 slides, in 11 sections. |
| **Assumed audience** | A Rust programmer who has proved a first function with Creusot. |
| **Thesis** | A proof about a function says nothing if the function never returns, and a definition that never ends can "prove" anything. So Creusot insists that logic functions and ghost code terminate, and lets ordinary code opt in with `#[check(terminates)]`. Termination is shown with variants, values that shrink in an order with no infinite descent, and by forbidding the recursion it can't measure: mutual recursion, and types and traits that refer to themselves in the wrong way. |
| **One-line answer** | Partial correctness: *if* it returns, it's right. Total correctness, by `#[check(terminates)]`: it returns, *and* it's right. |

**Pause beats (3):**
- §3: `#[ensures(result@ == 42)] fn nonsense() -> u64 { while true {} 1 }`. Does it verify by default?
- §7: `pub struct L(Mapping<L, bool>);`. Does Creusot accept the type?
- §9: a generic `g::<T>` calls `T::f`, and `i32`'s `f` calls `g::<i32>`. Accepted?

---

## Where the page and the code differ

1. **An invalid type declaration.** The page's example of recursion through `Option` reads `pub enum List<T>(T, Option<Box<List<T>>>);`. An enum can't be declared with tuple syntax; the type is a struct, `pub struct List<T>(T, Option<Box<List<T>>>);`.
2. **"Fails to compile now!"** The page says this of `nonsense` under `#[check(terminates)]`. The error comes from Creusot's check, not from rustc: "`#[check(terminates)]` function must not contain loops without variants.", with the help "Add a variant here: `#[variant(...)]`" (`loops_in_terminates.stderr`).
3. **What a variant must be.** The page says a variant's type implements `WellFounded`. In `creusot-std`:
   - every machine integer is well-founded (it can't go below its minimum);
   - `Int` is well-founded only while it stays at or above 0 (the relation is `self >= 0 && self > other`);
   - tuples of well-founded types are well-founded, ordered lexicographically;
   - so are `&T`, `Box<T>` and `()`.
4. **Where `Option` gets its positivity.** `Option` is accepted because it is translated as an ordinary enum whose field is the parameter.
   - `Mapping<A, B>` is marked `#[trusted(positive(B))]` in `creusot-std`: positive in its result, not its argument. That is why `Mapping<L, bool>` is rejected, as the page's commented-out FIXME suggests.
   - `Rc<T>` and `PCell<T>` carry the same trusted marking for `T`.

**Additions from the code** (not on the page):
- The real error texts:
  - "Recursive program function without a `#[variant]` clause";
  - "Mutually recursive functions: when calling `f3`…", followed by each step of the cycle;
  - "called program function `i_dont` in program (terminates) context";
  - "Illegal recursive type … Recursive occurrence of Bad under opaque type `creusot_std::logic::Mapping`";
  - "Illegal recursive trait".
- A `#[variant]` on a function that isn't checked for termination produces the warning "variant will be ignored".
- `#[trusted(terminates)]` takes a function out of the check while still letting terminating code call it.

---

## 1. Cold open: a proof of false *[Motivations, first bullet]*

**From the source:** `#[logic] #[ensures(false)] fn falso() { falso() }`. Without termination, "you could prove `false`".

**What the video says:**
- `falso` on screen. "This logic function promises `false`. Its proof is easy: `falso` returns whatever `falso` returns. If that counted, every proof would be worthless."
- "So Creusot asks one question of every definition before it proves anything about it: does every call come back?"
- Title: *Every Call Comes Back*, subtitle *Termination in Creusot*. Four stops: why · how to show it · what's forbidden · traits.

*Animation, slide 1-1 · the boomerang that doesn't come back.*
- `falso` on a lilac card. A hand throws a small boomerang labelled `falso()`.
- Instead of curving back, it lands on another `falso()` card, which throws again. The cards repeat across the whole frame, edge to edge (`tile`), each throwing the next, with no hand at the end to catch anything.
- `#[ensures(false)]` glows rose on every copy at once.

*Animation, slide 1-2 · title.*
- The tiling fades. One boomerang flies out from the title area and comes back to the hand.
- The title sets. The four stops appear as four small boomerangs, each with a label.

**Terms introduced:** termination.

---

## 2. Three kinds of code, three rules *[Motivations]*

**From the source:**
- **Logic functions** must terminate, "crucial for soundness".
- **Ghost program functions** must terminate: erasing ghost code "must not change the observable behavior of the program".
- **Ordinary functions:** termination is optional. "By default, we prove partial correctness … **if** the function terminates, **then** its postcondition holds." `#[check(terminates)]` gives "total correctness".
- Opt-in, because total correctness is "often cumbersome": `#[variant]` annotations, no mutual recursion "(yet)", and sometimes much harder proofs.

**What the video says:**
- **Logic:** a definition that never ends defines anything, which is `falso` again.
- **Ghost:** code that vanishes from the build must not be the reason the program behaves differently, and a ghost loop that never ended would be exactly that.
- **Ordinary code:** your choice. By default a proof says *if* it returns, it's right. Add `#[check(terminates)]` and it says it returns *and* it's right.

*Animation, slide 2-1 · three throwers.*
- Three hands in a row, labelled *logic*, *ghost* and *ordinary code*.
- *Logic* and *ghost* each throw, and their boomerangs must return: each gets a green arc and a small *must* tag.
- *Ordinary code* throws twice:
  - first with a dotted return arc labelled *if it returns* (partial correctness);
  - then, with a `#[check(terminates)]` tag clipped on, with a solid green arc labelled *it returns, and…* (total correctness).

**Terms introduced:** ghost code (one line), partial correctness, total correctness.

---

## 3. The price of "if" *[Terminating program functions]*

**From the source:** `#[ensures(result@ == 42)] fn nonsense() -> u64 { while true {} 1 }`, and the same with `#[check(terminates)]`.

**From the code:** `loops_in_terminates.stderr`: "`#[check(terminates)]` function must not contain loops without variants.", with "help: Add a variant here: `#[variant(...)]`" and "note: looping occurs here".

**What the video says:**
- **Pause beat 1:** "Does `nonsense`, which loops forever and would return 1, verify `result == 42` by default?"
  - *Answer:* yes. It never returns, so *if it returns, the result is 42* is true. Partial correctness can't tell this function from a correct one.
- With `#[check(terminates)]`, it's rejected before any proof, with the real error.

*Animation, slide 3-1 · the loop that rolls forever.*
- `nonsense` on a code panel. Its `while true {}` line wraps onto a turning drum (`cylinder`) that rolls round and round. The `1` after it never reaches the front.
- **Pause beat 1:** the question appears. The drum freezes, the countdown ring runs, and nothing moves.
- On the answer, a green tick appears beside `#[ensures(result@ == 42)]` with the caption *vacuously: it never returns*.
- Then `#[check(terminates)]` is added. The drum stops, and the real error card drops in with its help line *Add a variant here*. *(loops_in_terminates.rs)*

**Terms introduced:** none new.

---

## 4. What a terminating function may not do *[`#[check(terminates)]` rules]*

**From the source:** a `#[check(terminates)]` function cannot:
- call a non-`terminates` function;
- use recursion or loops without `#[variant]`;
- use mutual recursion.

The examples: `f(x: u32)` without and with `#[variant(x)]`, and `f`/`g` calling each other.

**From the code:**
- "called program function `i_dont` in program (terminates) context";
- "Recursive program function without a `#[variant]` clause", with "note: Recursive call happens here";
- "Mutually recursive functions: when calling `f3`…", with notes "`f3` calls `m::f1`…", "then `m::f1` calls `f2`…" (`mutual_recursion.stderr`).
- The variant itself is a proof goal: it must decrease at every recursive call.

**What the video says:**
- Three rules, each with its real error.
- `f` with `#[variant(x)]` is accepted. "`x` gets smaller each call, and the provers check that it does."
- Mutual recursion is rejected outright, even when it would end: "Creusot doesn't support it yet."

*Animation, slide 4-1 · three rules.*
- Three rows, each with a short boomerang throw that fails and its real error beside it:
  - a call to a non-terminating function: the boomerang is caught by a hand with no `terminates` tag, and it falls;
  - recursion without a variant;
  - a loop without a variant.
- Then `f(x: u32)` gets `#[variant(x)]`: its boomerangs come back with `x` written smaller each time, `3, 2, 1, 0`.

*Animation, slide 4-2 · a ring of calls.*
- `f1 → f2 → f3 → f1` drawn as three hands passing one boomerang around a circle.
- On "rejected outright", the circle cracks and breaks apart (`shatter`), and the real error's three notes appear in order: *when calling `f3`…*, *`f3` calls `m::f1`…*, *then `m::f1` calls `f2`…*. *(mutual_recursion.rs)*

**Terms introduced:** variant (recap).

---

## 5. What can shrink *[Recursive functions; filled in from `well_founded.rs`]*

**From the source:** a variant is "a quantity that decreases at every recursive call" and implements `WellFounded`. Loops in terminating functions need `#[variant]` too. `#[trusted(terminates)]` "can be used to disable termination checking for a function, while allowing calling it in other `#[check(terminates)]` function".

**From the code:**
- `WellFounded` docs: "Being well-founded means that there is no infinitely decreasing sequence."
- Implemented for:
  - machine integers, ordered by `>` and bounded below by their minimum;
  - `Int`, ordered by `self >= 0 && self > other`;
  - tuples, lexicographically;
  - `&T`, `Box<T>` and `()`.

**What the video says:**
- A variant is anything that can't go down forever.
  - A `u32` can't: it stops at 0.
  - An `Int` could go down forever, so it only counts while it's 0 or more.
  - A pair `(a, b)` counts as smaller if `a` drops, or if `a` stays and `b` drops: the shape of most nested loops.
- `#[trusted(terminates)]`: "trust me, this one ends". It isn't checked, so it's your responsibility, and callers that must terminate may still call it.

*Animation, slide 5-1 · the diver.*
- A water column in depth bands, drawn as wavering contour layers (`contourLines`), with a sandy bottom marked `0`.
- A diver labelled `x: u32` goes down one band per call and stops on the sand: there is no lower band.
- A second diver, `Int`, goes down too. Below the sand the bands carry on, but they're greyed out, with the caption *only counts while ≥ 0*.
- A pair `(a, b)`: the diver drops one band on `b` until `b` runs out, then one band on `a`, which refills `b`. Caption: *one drops, or the first stays and the second drops*.

*Animation, slide 5-2 · trusted to end.*
- `#[trusted(terminates)]` clips onto a function card. Its boomerang is drawn with no arc at all, just a note: *assumed to return, not checked*.
- A `#[check(terminates)]` caller calls it anyway, and no error appears.

**Terms introduced:** well-founded, lexicographic (in words).

---

## 6. The recursion graph *[Termination check in detail]*

**From the source:**
- Three steps: check recursion between types; check recursion between terminating functions (logic, `#[check(ghost)]`, `#[check(terminates)]`); check that loops in terminating functions have variants.
- Two dependency graphs (types, traits and impls; functions and impls), with an edge where one item mentions another.
- Each strongly connected component is either a lone non-recursive item, or a *recursive group* that needs checking.

**What the video says:**
- Creusot draws every definition as a dot and every mention as an arrow.
- Dots with no loop through them are fine if what they point to is fine.
- A loop of arrows is a *recursive group*, and what happens next depends on what's in it: functions need variants, and types need to pass the next test.

*Animation, slide 6-1 · the graph.*
- Definitions appear as dots, and mentions as arrows between them.
- On "a loop of arrows", the cycles rise out of the page as raised groups (`emboss`), while single dots with no cycle stay flat.
- Each raised group gets a label: *functions → variants needed*, *types → positivity check*.

**Terms introduced:** recursive group (strongly connected component, said once).

---

## 7. Types that refer to themselves *[Recursive types and strict positivity]*

**From the source:**
- Inside a recursive group, a type may appear only in *strictly positive* positions: directly in a field, or under `Box`, `&` or `&mut`. Example: `pub enum Peano { Zero, Suc(Box<Peano>) }`.
- Experimental support through `Option` (the page's `List<T>` example, declared as an enum by mistake).
- `#[trusted(positive(T))]` postulates positivity, unchecked.
- The counterexample: `pub struct L(Mapping<L, bool>);` would let a logic function prove `result == !result`.

**From the code:**
- `omega.rs` (`pub struct Bad(Mapping<Bad, bool>);`) gives "Illegal recursive type", with "Recursive occurrence of Bad under opaque type `creusot_std::logic::Mapping`".
- `nonpositive.rs`: recursion under a type whose parameter sits inside an opaque box gives "Recursive occurrence of Bad under parameter 0 of type `SemiopaqueOption`".
- `Mapping` is `#[trusted(positive(B))]`: positive in its result only.

**What the video says:**
- `Peano` is fine: each `Suc` holds a smaller `Peano`, like a list.
- `L` is not. An `L` contains a function *from* `L`, which lets you feed a value to itself and build a contradiction without writing any recursion. That's the classic paradox, and the real error.
- **Pause beat 2:** "`pub struct L(Mapping<L, bool>);`. Does Creusot accept it?"
  - *Answer:* no, it's rejected as an illegal recursive type. `Mapping` is positive in its result but not its argument, and here `L` is the argument.
- `List<T>(T, Option<Box<List<T>>>)`, corrected to a `struct`, is accepted: `Option` holds its contents directly.
- `#[trusted(positive(T))]` exists for types Creusot can't see into. Like every trusted annotation, it's a promise.

*Animation, slide 7-1 · a type that looks into itself.*
- `Peano`: a chain of `Suc` boxes, each holding a smaller one, ending in `Zero`. Green.
- `L(Mapping<L, bool>)`: a box holding a function whose input is another `L`. On "feed a value to itself", the box shows itself inside itself, reflected back and forth (`mirror`). The reflections turn rose.
- **Pause beat 2:** the question appears. The reflection freezes, the countdown ring runs, and nothing moves.
- On the answer, the real error card: *Illegal recursive type*, *Recursive occurrence of Bad under opaque type `creusot_std::logic::Mapping`*. *(omega.rs)*

*Animation, slide 7-2 · positive positions.*
- `Mapping<A, B>` drawn as an arrow from `A` to `B`. A green *positive* tag sits on `B`; `A` has none.
- `List<T>(T, Option<Box<List<T>>>)`, with `enum` struck through and `struct` written in, is accepted with a green tick.
- `#[trusted(positive(T))]` appears as a small tag with the caption *a promise, not a check*.

**Terms introduced:** strictly positive (in words: "only as contents, never as the input of a function").

---

## 8. Traits that refer to themselves *[Recursive traits; recursive associated types]*

**From the source:**
- A trait can't belong to a recursive group: it must not mention itself in its supertraits or method bounds. The counterexample `Tr<T>` uses `where Self: Tr<Self>` to prove `false`.
- Recursive associated types are not allowed either. `P::A = Mapping<B<Dummy>, bool>` would make `Dummy::A` equivalent to `Mapping<Dummy::A, bool>`.

**From the code:** `terminates/trait_where.stderr` and `recursive_types/assoc_type_bounds.stderr`: "Illegal recursive trait".

**What the video says:**
- The same danger in two more disguises: a trait whose bound loops back to itself, and an associated type that quietly becomes `L` from §7.
- Both are rejected, and the real error is on screen.

*Animation, slide 8-1 · disguises.*
- Two cards slide in:
  - a trait whose `where Self: Tr<Self>` bound draws an arrow back to the trait itself;
  - an associated type whose definition, unfolded one step, becomes the `L` box from 7-1 (a small callback).
- Both get the same rose label: *Illegal recursive trait*. *(trait_where.rs, assoc_type_bounds.rs)*

**Terms introduced:** none.

---

## 9. Recursion through traits *[Mutual recursion through traits]*

**From the source:**
- `fn g<T: Tr>() { <T as Tr>::f(); }` compiles: it can't be known which `f` is called.
- Creusot checks "at *instantiation time*". With `impl Tr for i32 { fn f() { g::<i32>(); } }`, `g::<i32>` calls `<i32 as Tr>::f`, which is a cycle.

**From the code:** `mutual_recursion_trait.stderr`: "Mutually recursive functions: when calling `bar`…".

**What the video says:**
- A generic function calling a trait method is fine on its own.
- **Pause beat 3:** "`i32`'s `f` calls `g::<i32>`, which calls `T::f` with `T = i32`. Accepted?"
  - *Answer:* no. Once `T` is known to be `i32`, the call loops back, and it's a mutual recursion error.

*Animation, slide 9-1 · filling in the type.*
- `fn g<T: Tr>() { <T as Tr>::f(); }`. The arrow out of `g` points to a blocky, unreadable `T::f` (`pixelate`), because which `f` isn't known yet.
- `impl Tr for i32 { fn f() { g::<i32>(); } }` slides in.
- **Pause beat 3:** the question appears. Nothing moves during the countdown.
- On the answer, `T` becomes `i32`. The pixelation clears to read `<i32 as Tr>::f`, the arrows close into a loop back to `g::<i32>`, and the real error appears: *Mutually recursive functions: when calling `bar`…*. *(mutual_recursion_trait.rs)*

**Terms introduced:** instantiation (in words: "once the type is filled in").

---

## 10. What Creusot can't see *[Dependencies; trait impl methods with bounds]*

**From the source:**
- **Dependencies:** function bodies in other crates aren't visible. The check assumes it passed there, and that a dependency's generic function with a trait bound might call *every* function of that trait. The `dependency/src/lib.rs` example: an impl in your crate whose method calls the dependency's `g::<i32>` is an error.
- **Trait impl methods** are checked with the bounds of the trait's declaration, not extra `where` clauses on the impl. The counterexample `contra` would otherwise prove `false`.

**What the video says:**
- Across crates Creusot assumes the worst: a generic function you can't read might call anything its bound allows.
- An impl can't smuggle in its own `where i32: Tr` to make a self-call look safe. It is checked under the trait's bounds.

*Animation, slide 10-1 · wrapped dependencies.*
- Your crate on the left, open. A dependency crate on the right, whose function bodies are wrapped in burlap (`burlap`). Only the signatures are written on the outside.
- Its generic `g<T: Tr>` gets a bundle of arrows to *every* method of `Tr`: *assume the worst*.
- Below, an impl's extra `where i32: Tr` clause is greyed out, with the caption *checked with the trait's own bounds*.

**Terms introduced:** none.

---

## 11. Outro *[recap]*

**What the video says:**
- Recap card:
  - **logic and ghost code:** must terminate;
  - **ordinary code:** *if* it returns by default, *and* it returns with `#[check(terminates)]`;
  - **variants:** a value that can't shrink forever;
  - **forbidden:** mutual recursion, and types and traits that refer to themselves in the wrong way.
- "A proof about a function is only as good as the promise that the function comes back."
- Title card.

*Animation, slide 11-1 · back to the hand.*
- The recap card fills in, four rows.
- Four boomerangs are thrown in turn: logic, ghost, ordinary with `#[check(terminates)]`, and a variant-carrying recursion. All four come back.
- `falso`'s boomerang from 1-1 appears one last time, still out, greyed: *rejected*.
- The title card fades in.

---

## Corrections and additions

1. `pub enum List<T>(T, Option<Box<List<T>>>);` is not valid Rust; the example is a `struct`.
2. The error for `nonsense` under `#[check(terminates)]` is Creusot's: "`#[check(terminates)]` function must not contain loops without variants."
3. `WellFounded` covers:
   - machine integers;
   - `Int` only at or above 0;
   - tuples, lexicographically;
   - `&T`, `Box<T>` and `()`.
4. `Mapping` is trusted-positive in its result only, which explains why `Mapping<L, bool>` is rejected.
5. *(Additions.)*
   - The real error texts for each rule.
   - The "variant will be ignored" warning.
   - `#[trusted(terminates)]` as an unchecked promise.

## Open decisions

- **The title.** Alternatives: *Does It Come Back?*; *If It Returns*.
- **The `L` paradox (§7).** Whether to show `infinity()`'s body, or only describe "a value fed to itself".
- **§10.** Whether to keep it; it's the most technical and could be cut to two lines.
- **Overlap with *Before, After, Throughout*.** That video already shows a `nonsense`-style example and `variant_int`. This video stands alone, so the overlap stays, but the visuals must differ.
