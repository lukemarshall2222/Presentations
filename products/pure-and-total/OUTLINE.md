# Pure and Total *(working title)*
### Logic functions in Creusot: what `#[logic]` means, recursion and termination, visibility (`open`, `opaque`), prophetic functions, lemmas and proofs by induction, and laws

*An outline for a presentation of the "Logic functions" section of the Creusot User Guide and its three sub-pages, "Visibility", "Prophetic functions" and "Lemmas and laws" (`guide/src/logic_functions*.md`, 1,217 words). The text and all code were read from the Creusot repository at commit 4e12205 (2026-12-04), a read-only clone. Nothing was installed, built or proved. Beyond the pages, it draws on:*
- *the `logic` macro and its documentation, `creusot-std-proc/src/creusot/logic.rs` and `creusot-std/src/macros.rs`;*
- *opacity, `mk_opacity` and `is_transparent_from` in `creusot/src/ctx.rs`, and `backend/logic.rs`;*
- *termination, `creusot/src/validate/terminates.rs` (`is_structurally_recursive`);*
- *purity, `creusot/src/validate/purity.rs`;*
- *the tests `tests/should_succeed/termination/recursion_logic.rs`, `filter_positive.rs` and `traits/18_trait_laws.rs`, and `tests/should_fail/bug/1966.rs`, `ghost_mapping.rs`, `bad_law.rs` and `bug/400.rs`, with their recorded `.stderr`.*

The format is the newer one: a Remotion video with an ElevenLabs voiceover (Clyde, eleven_v4 for the final), built from this outline, then a storyboard, then the video. Each slide's animation is under its beat (see **Animation** below).
- **Standalone.** The video never says "the guide", "the documentation", "this section" or "the next page", and it doesn't show the page's footnote to another tool's tutorial. It assumes a viewer who has written a first Creusot contract (`requires`, `ensures`, `@`, `cargo creusot`) and recaps Pearlite in one line.
- **Reviewed, not run.** Code on screen is real: from the pages, `creusot-std`'s documentation, or the test suite. Compiler errors are the suite's recorded `.stderr`. Examples invented for the video are labelled *for example*.
- **Voicing:** Creusot "Creu-zoh"; Pearlite "purl-ite"; `Seq` "seek"; `#[logic]` "logic attribute"; `^x` "the final value of x"; `x@` "the view of x"; `==>` "implies".
- **Mono rules carry over:** ⇒ never ⟹ in prose; in code, implication is `==>`, exactly as written. 1/2 never ½.


**Animation (added 2026-12-10).** Each section is one to three slides, 20 in all. Each slide's animation sits directly under its beat as *Animation, slide x-y · …*.
- **One animation per slide,** each showing what the narration is on. No device is used twice in this video. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it's being talked about, and nothing moves during a countdown.
- **Devices already used elsewhere were checked and avoided:**
  - dominoes, zippers, staircases and ladders, for induction and recursion;
  - stepping stones, keystones and islands;
  - nesting dolls;
  - sealed envelopes, for final values;
  - redaction bars;
  - tally marks;
  - plus everything in *The Last Value Written* and *Written, Never Run*: the face-down card, fingerprints, the stand-in ledger, the pearl strand, the token slot, jars, the running track.
- **Recurring elements** (deliberate):
  - **the lilac card.** Every logic function on screen sits on a card with a lilac gradient wash (`linearGradientTint`, introduced in 2-1). Program code stays on the plain code panel. The wash is how the eye tells proof-only code from code that runs.
  - **the modifier tags.** `open`, `opaque`, `prophetic` and `law` appear as small tags clipped to a card's corner when each is introduced, and the outro collects them.
  - the countdown ring for the three pause beats, and the series' role colours: Rust in syntax colours, logic in lilac, wrong in rose, proved in green.
- **Heavy effects,** each used once and for one meaning, chosen from the least-used end of the ledger (five uses each), avoiding the five the guide marks as overused. None is shared with *Seen From Outside*.
  - `shrinkwrap` (1-1): three repeated formulas sealed into one named function;
  - `linearGradientTint` (2-1): proof-only code;
  - `zoomBlur` (4-1): a definition that never ends;
  - `radialProgressiveBlur` (5-1): a body that blurs with distance from its module;
  - `brightness` (6-1): a body hidden from everyone but its own proof;
  - `turbulentDisplace` (7-1): a snapshot that can't hold the future;
  - `zigzag` (9-1): the induction climbing step by step;
  - `longShadows` (11-2): a law that follows its trait everywhere.
- Code invented for the video carries *for example*; test-suite code and errors carry their file name in small type.

**Storyboard (2026-12-10).** Built as a Remotion project in `pure-and-total/video`, set up from *Written, Never Run* with that video's own pieces removed. The `.env` and `node_modules` links point where its did.
- **Narration:** `src/script.mjs`, one scene per slide: 20 scenes, S0001–S0701, in eight chapters (Cold open, What logic means, Recursion, Who sees the body, Prophetic, Lemmas, Laws, Close).
  - The voice's forms are in `src/spoken.mjs`: Creusot as "Creu-zoh", Pearlite as "Purl-ite", `Seq` as "seek", and the function names hyphenated (`all_ones` as "all-ones", `num_of_pos` as "num-of-pos").
  - `tools/meta.mjs` maps them back for captions.
  - No answer starts with a bare "No.", and the narration says "a borrow you can write through", not "a mutable borrow".
- **This video's pieces:** `src/pat.tsx` holds the code panel (with a lilac-wash option), highlighting, captions, and the modifier `Tag`.
- **Storyboard:** `storyboard/index.html`, 87 stills, 9:04 estimated from the script with no audio yet. That's shorter than the ≈ 13 min above, because the narration came out tighter.

Where the storyboard differs from the animation text:
- **The lilac wash:** `linearGradientTint` is used once, for the sweep in 2-1 (a tinted copy revealed left to right by a mask). Everywhere else the wash is a CSS gradient in the same colours.
- **1-1:**
  - the three contracts are invented (`count.rs`, `ones.rs`, `fill.rs`, *for example*);
  - the formula copies slide together into the packet, which is then `shrinkwrap`ped;
  - small copies of `all_ones(…)` fly back into each line.
- **1-2:** the four stops are blank tags with their labels beneath.
- **2-1:** the thread runs from `add_one`'s `ensures` line (highlighted) to the edge of the `logic_add` card, not into its text.
- **2-2:** the fork is struck twice with `(2, 3)` (note `5`), then once with `(-7, 40)` (note `33`).
- **3-1:**
  - the stakes are `all_ones`, `main`, `x` and `y`, where `x` and `y` are the functions in `impure_functions.rs`;
  - both errors appear in one terminal pane, the second on its own cue.
- **4-1:** the error card's text wraps over three lines, and the tunnel freezes during the countdown.
- **4-2:** four `Cons` flags, with a running sum ending `1 + 1 + 1 + 1 + 0 = 4`.
- **4-3:** the bellows reopen partway when relabelled `j - i`, and `num_of_pos` is shown in full at small size.
- **5-1:**
  - `radialProgressiveBlur` covers the frame, sharp over the module and fully blurred from about 700 px out;
  - the outside copy of `adds_one_closed` sits in the blurred layer, with its `ensures` pinned crisp above it;
  - `adds_one_open`'s outside copy is outside the blur, with an `open` tag;
  - the `open(super)` and `open(crate)` rings are labelled at different angles.
- **5-2:** on the answer, `adds_one_bare` blurs (a CSS blur) and dims.
- **6-1:** the opaque lemma with a body is `lemma_num_of_pos_increasing`, the same function as 9-1, because the strictly-increasing lemma has an empty body. `brightness` darkens its body from `pearlite!` down, and the lamp is a glowing dot that lights it for the `ensures` tick.
- **7-1:**
  - `uses_prophecies` is `creusot-std`'s own example;
  - the viewfinder's corner brackets turn rose as `turbulentDisplace` warps the `^x` inside it.
- **7-2:** the code is `ghost_mapping.rs`'s `g`, the real test behind the error. The `prophetic` tag turns its attribute into `f`'s.
- **8-2:** the loop is `filter_positive.rs`'s second loop in full, its comment included. A small "lemma" chip sits beside the `snapshot!` call.
- **9-1:** `zigzag` is a pattern generator, so it fills the stalk with climbing zigzag stripes (`maskToSourceAlpha`) rather than bending the stalk. Three steps, `j+1` to `j+3`, with a `k - j` counter.
- **10-1:**
  - the centre label changes from `op(a, b)` to `op(b, a)` halfway through the turn;
  - the impls are `impl Commutative for A` and `… for B`, *for example*.
- **11-2:**
  - `longShadows` is cast by `op` chips laid exactly over three uses of `op`, at 0.32 opacity so the code stays readable;
  - the statement `op(a, b) == op(b, a)` is a caption under `foo`, not text inside the shadow;
  - the rules show the `bad_law.stderr` and `400.stderr` messages and the `18_trait_laws.rs` impl line.
- **12-1:** *(none)* is a blank tag, and the title card's subtitle is the `all_ones` signature.

**Video (2026-12-10).** `out/pure-and-total.mp4`, 8:32, 1920×1080, eight chapters. It was voiced by Clyde on eleven_v4: about 6,700 characters, plus about 1,300 to redo S0301, S0501 and S0701.
- **What the redo fixed:**
  - `add_gt_zero` had been read with the word "dash" spoken aloud; it is now voiced "add G T zero";
  - "a prover" was heard as "approver", so it now says "the prover";
  - "the caret" and "a law" were misheard, so they now say "final values" and "law marks".
- **Speech-to-text check:** otherwise only spelling differences (Creusot heard as "Crusoe").
- **Full-size frame check:** every cue and scene end at the voiced timing. One fix: the law's long shadows in S0602 were shortened so they no longer run into the next line of code. The blur in S0301 looks garbled only in thumbnail sheets; at full size the module's code is sharp.
- **Player and viewer:** it plays from `deck/` and is in the viewer's Creusot category as *Logic Functions*.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 13 min, 20 slides, in 12 sections. |
| **Assumed audience** | A Rust programmer who has proved a first function with Creusot and seen Pearlite. |
| **Thesis** | A logic function is a name for an idea that only proofs use. It is never compiled into the program, so it can work with `Int` and sequences, but in exchange it must be pure and total: every call must give an answer, so recursion must be shown to end. Modifiers decide who can see its body (`open`, `opaque`) and whether it may look into the future (`prophetic`). A logic function whose value doesn't matter, only its contract, is a lemma. A recursive lemma is a proof by induction, and a law is a lemma that loads itself. |
| **One-line answer** | `#[logic]` = a function for proofs only: pure, total, visible only as far as you open it. |

**Pause beats (3):**
- §4: a recursive logic function, `#[ensures(false)] fn falso() { falso() }`. Does Creusot accept it?
- §5: outside the module, which of three `adds_one` functions lets a proof show `f(2) == 3`?
- §11: without a law, does `proof_assert!(z == y.op(x))` prove for a commutative `op`?

---

## Where the pages and the code differ

1. **Structural recursion is checked by Creusot, not only by Why3.**
   - The page says that with a structural variant "the recursion is accepted by Why3 automatically".
   - `terminates.rs` first checks itself that each recursive call gets a strict part of the *same* argument (`is_structurally_recursive`). If not, and there is no `#[variant]`, it reports "Recursive logic function without a `#[variant]` clause or a structurally decreasing argument" (`should_fail/bug/1966.stderr`).
2. **An opaque function can have a contract.**
   - The page says that with `opaque`, "you cannot attach a specification".
   - In the code, an opaque body is hidden from everything except the proof of its own contract (`mk_opacity`: `Opacity::Opaque`; `is_transparent_from` is true only inside the item). A module is generated whenever there is a contract (`backend/logic.rs`).
   - The test suite writes its lemmas that way: `#[logic(opaque)] #[requires(j <= k)] #[ensures(…)] #[variant(k-j)] fn lemma_num_of_pos_increasing…` (`filter_positive.rs`).
   - Only without a contract does an opaque function say nothing beyond "some value".
3. **`law` on an implementation.**
   - The page says "the `law` attribute may not be specified when implementing a trait". It means *need not*.
   - `traits/18_trait_laws.rs` marks the impl `#[logic(open, law)]`, and it passes.
   - What is an error is marking an impl item as a law when the trait didn't (`bug/400.stderr`: "Method `lo` should not be a `#[logic(law)]`, as specified by the trait declaration").
4. **Where logic functions can be used.** The page lists `requires`/`ensures`, `invariant` and `snapshot!`. They are also usable in `variant`, in `proof_assert!`, and in other logic functions.
5. **The page's two empty examples** ("Recursion: TODO", "Prophetic: TODO") are filled from the tests and from `creusot-std`'s documentation.

**Additions from the code** (not on the pages):
- `creusot-std` calls a logic definition "pure and total".
- A body can only be opened where everything it uses is visible.
- `open` and `opaque` together are rejected: "`open` and `opaque` cannot be specified at the same time".
- Lemmas are used from program code with `snapshot! { lemma(…) }` (`filter_positive.rs`).
- A recursive lemma with a variant is a proof by induction.
- Laws cannot have their own generic parameters: "Laws cannot have additional generic parameters or trait constraints" (`bad_law.stderr`).
- Three more modifiers exist, `sealed`, `inline` and `indirect`; they are named only.

---

## 1. Cold open: say it once *[context; example for the video]*

**From the source:** the page's `all_ones` and `make_ones`.

**What the video says:**
- Three contracts, labelled *for example*, each repeating `forall<i: Int> 0 <= i && i < s.len() ==> s[i]@ == 1`.
- "Specs repeat themselves. In code, you'd write a function. In specs, you write a *logic* function."
- The three repeats collapse into `all_ones(s)`, and `#[logic] fn all_ones(s: Seq<i32>) -> bool` appears beside them.
- Title: *Pure and Total*, subtitle *Logic functions in Creusot*. Four stops: what they are · when recursion ends · who sees the body · lemmas and laws.

*Animation, slide 1-1 · sealed into a name.*
- Three contracts stack down the left, each with the same long `forall` line highlighted in the same amber.
- On "you write a logic function", the three amber lines slide together, overlap, and are vacuum-sealed into one tight packet (`shrinkwrap`). The packet is labelled `all_ones(s)`.
- The packet flies to each contract in turn and replaces the long line with the short call.
- The `#[logic] fn all_ones` card appears on the right, with its lilac wash.

*Animation, slide 1-2 · title.*
- The contracts dim.
- The title sets; four small modifier-shaped tags (still blank) hang beneath it as the four stops.

**Terms introduced:** logic function.

---

## 2. What `#[logic]` means *[Logic functions, opening and examples]*

**From the source:**
- Functions marked `#[logic]` "can be used in specifications … and in `snapshot!`, but cannot be called from normal Rust code".
- They typically work with logical types like `Int` and `Seq<Int>`.
- They use normal Rust syntax, but the operators are the logical ones: `==` is logical equality, not `PartialEq::eq`. The full Pearlite syntax is available inside `pearlite! { … }`.
- Examples: `logic_add` used by `add_one`'s `ensures`, and `all_ones` (a `pearlite!` block with `forall`) used by `make_ones`.

**From the code:**
- `creusot-std`'s documentation: "This declaration must be pure and total. It cannot be called from Rust programs".
- Usable from any logic context: contracts, `invariant`, `variant`, `proof_assert!`, `snapshot!` and other logic functions.

**What the video says:**
- A logic function exists only for proofs: it is never compiled into the program, which is why it can take and return `Int` and `Seq`.
- **The page's first example:** `#[logic] fn logic_add(x: Int, y: Int) -> Int { x + y }`, then `#[ensures(result@ == logic_add(x@, 1))] pub fn add_one(x: i32) -> i32`.
- **The page's second example:** `all_ones` with its `pearlite!` block, then `make_ones` returning `vec![1; n]`.
- "Pure" means no effects. "Total" means every call has an answer, which matters in §4.

*Animation, slide 2-1 · two kinds of code.*
- Left: `logic_add` on a card. On "exists only for proofs", a lilac wash sweeps across it from the left (`linearGradientTint`).
- Right: `add_one`, plain program code, stays unwashed.
- A thin lilac thread runs from `logic_add(x@, 1)` in `add_one`'s `ensures` to the card.
- The second pair, `all_ones` (washed) and `make_ones` (plain), slides in under the first.

*Animation, slide 2-2 · same note, every time.*
- A tuning fork beside `logic_add`.
- On "pure", it is struck twice with the same input `(2, 3)` and both times rings the same note, a `5` that appears above it.
- On "total", the input changes to `(-7, 40)` and it still rings, now `33`. No input leaves it silent.
- Captions: *pure: no effects, same answer* and *total: always an answer*.

**Terms introduced:** pure, total.

---

## 3. Logic calls logic *[Logic functions: "can only call other logical functions"]*

**From the source:** "Logical functions can only call other logical functions, not program functions (and vice-versa)."

**From the code:** `purity.rs`, with the two errors recorded in `should_fail/impure_functions.stderr`.

**What the video says:**
- Two worlds, with calls allowed only inside each one.
- A logic function can't call program code, which could loop, panic or write. Program code can't call a logic function, which has no compiled form.
- One line of each real error, without the full listing.

*Animation, slide 3-1 · kites that can't cross.*
- Two meadows side by side, with a gap between them: *logic*, washed lilac, and *program*, plain.
- Calls fly as kites tethered within their own meadow: `all_ones → logic_add` in the logic meadow, `main → push` in the program meadow.
- Then a kite from `v.len()` tries to reach the logic meadow. Its string pulls taut and snaps, and the first error line appears.
- A kite from `x(…)` tries the other way and snaps too, with the second error line.

**Terms introduced:** none.

---

## 4. When recursion ends *[Logic functions: "Recursion"]*

**From the source:**
- "When you write *recursive* logical functions, you have to show that the function terminates."
- **Structural variant:** `match` on a value and recurse only on its parts. The example is `length` over `enum List { Nil, Cons(Box<Self>) }`. "Accepted by Why3 automatically."
- **Otherwise:** `#[variant(EXPR)]`. `EXPR` must strictly decrease at each recursive call, in a well-founded order, and its type implements `WellFounded`.
- The page's recursion example is "TODO".

**From the code:**
- `terminates.rs`: Creusot checks the structural case itself, and the recursive argument must stay the same one.
- `should_fail/bug/1966.rs`: `#[logic] #[ensures(false)] pub fn falso() { falso() }` fails with "Recursive logic function without a `#[variant]` clause or a structurally decreasing argument".
- `termination/recursion_logic.rs`: `#[logic] #[variant(x)] #[requires(x >= 0)] #[ensures(result == x)] pub fn variant_int(x: Int) -> Int { if x == 0 { 0 } else { 1 + variant_int(x - 1) } }`.
- `filter_positive.rs`: `num_of_pos(i, j, t)` with `#[variant(j-i)]`, which counts the positive elements of `t` between `i` and `j`.

**What the video says:**
- **Why:** a logic function is a definition, and a definition that never finishes could define anything. `falso` would "prove" `false`.
- **Two ways to show it ends:**
  - *structurally*, as in `length`, where Creusot checks that each call gets a strict part of the same argument;
  - *with a variant*, as in `variant_int`, where `x` decreases and stays at least 0.
- **Pause beat 1:** "`#[logic] #[ensures(false)] fn falso() { falso() }`. Does Creusot accept it?"
  - *Answer:* no. It is rejected with the error above, before any prover sees it. Accepting it would make `false` provable.
- `num_of_pos` as the realistic case, with `j - i` shrinking toward 0.

*Animation, slide 4-1 · a definition that never ends, then pause.*
- `#[logic] #[ensures(false)] fn falso() { falso() }` on a lilac card.
- On "a definition that never finishes", the view rushes into the card's `falso()` call: each call opens onto another, streaking outward (`zoomBlur`), and `false` glows rose at the vanishing point.
- The rush stops. The countdown ring runs, and nothing moves.
- On the answer, the error card drops over the tunnel: *Recursive logic function without a `#[variant]` clause or a structurally decreasing argument*. *(should_fail/bug/1966.rs)*

*Animation, slide 4-2 · bunting.*
- `length` beside a string of triangular flags, one flag per `Cons`, ending at a bare knot, `Nil`.
- Each recursive call unclips the first flag and passes the rest of the string on. A counter beside it reads `1 +` per flag.
- At the knot, the counter reads `0`, and the sum resolves.
- Caption: *a strict part of the same argument, every time*.

*Animation, slide 4-3 · bellows.*
- `variant_int` with `#[variant(x)]`, and a set of bellows with `x` written on its side.
- Each call presses the bellows one fold shorter, `x = 3 → 2 → 1 → 0`. At `0`, it is shut and can't be pressed further.
- Caption: *a variant can't decrease forever*.
- Then `num_of_pos` with `#[variant(j-i)]` slides in below in small type, with the bellows relabelled `j - i`.

**Terms introduced:** variant, structural recursion, well-founded (in words: "can't decrease forever").

---

## 5. Who sees the body *[Visibility]*

**From the source:**
- By default, logic functions are opaque outside their module: elsewhere, "only its pre- and postconditions are visible".
- `open` makes the body visible, with an optional argument like `pub`: `open(super)`, `open(crate)`.
- The example `mod inner { … adds_one_closed … adds_one_open … }`.

**From the code:**
- `mk_opacity`: by default the body is visible to the parent module.
- `creusot-std`: "A body can only be visible in contexts where all the symbols used in the body are also visible."

**What the video says:**
- Inside its module, a prover can unfold the body. Outside, it sees only the contract, unless the function is `open`.
- `adds_one_closed` has `#[ensures(result == x + 1)]`, so outsiders can still use it. `adds_one_open` has no contract, and outsiders see the body itself.
- `open(crate)` and `open(super)` set how far the body is shared, like `pub(crate)`.
- **Pause beat 2:** "Outside `inner`, which of these lets a proof show `f(2) == 3`: `adds_one_closed`, `adds_one_open`, or `adds_one_bare`, with no contract and no `open`?" (`adds_one_bare` is *for example*.)
  - *Answer:* the first two. `adds_one_bare` is a name with nothing known about it outside its module.

*Animation, slide 5-1 · sharp inside, blurred outside.*
- A module drawn as a soft-edged circle labelled `mod inner`. The two `adds_one` cards sit at its centre.
- On "outside, it sees only the contract", the frame blurs more the further it is from the module's centre (`radialProgressiveBlur`).
  - Out at the edge, `adds_one_closed`'s body is unreadable, but its `ensures` stays crisp on a tag pinned outside the circle.
  - `adds_one_open` gets an `open` tag, and its body stays sharp even at the edge.
- `open(crate)` and `open(super)` appear as two wider rings around the circle.

*Animation, slide 5-2 · pause.*
- Three cards at the edge of the blur: `adds_one_closed`, `adds_one_open`, and `adds_one_bare` (*for example*), with the question `f(2) == 3?` above them. The countdown ring runs, and nothing moves.
- On the answer, the first two get green ticks (one via its `ensures` tag, one via its sharp body). `adds_one_bare` stays blurred with a rose *nothing known*.

**Terms introduced:** open, body visibility.

---

## 6. Fully opaque *[Visibility: `opaque`, `dead`]*

**From the source:**
- `opaque` makes a function "fully opaque, even to other functions in the module".
- "You cannot attach a specification: you only know that it returns *some* value", which is sound "as all types are inhabited in the logic".
- `dead` marks a function with no implementation: `#[logic(opaque)] fn generate_int() -> Int { dead }`.

**From the code:**
- An opaque body is visible only inside the item itself, so only to the proof of its own contract.
- With a contract, the contract is proved from the body. Without one, nothing is known except "some value".
- `open` together with `opaque` is an error.

**What the video says:**
- `opaque` hides the body from everyone, and that is useful in two ways:
  - **no body at all:** `generate_int`, with `dead` standing in for the body, gives "some integer, nothing more";
  - **a body only for its own proof:** the body proves the function's contract, and callers see only that contract. This is how lemmas are usually written (§9).
- Correction, said once: an opaque function *can* have a contract.

*Animation, slide 6-1 · a lamp inside.*
- `generate_int` with `dead` as its body: the card's body area is blank, with an `opaque` tag. Caption: *some integer, nothing more*.
- A second card, an opaque lemma with a `requires`/`ensures` pair. On "hidden from everyone", its body darkens to black (`brightness`).
- A small lamp inside the card lights the body again for a moment, only while its own `ensures` gets a green tick, then goes out.
- Rose caption struck through: *opaque means no contract*; green beneath: *opaque can have a contract, proved by its hidden body*.

**Terms introduced:** opaque, `dead`.

---

## 7. Prophetic functions *[Prophetic functions]*

**From the source:**
- A mutable borrow holds a prophetic value, its final value, which depends on future execution.
- Ordinary `#[logic]` functions may not observe it with `^`. To do so, mark the function `#[logic(prophetic)]`.
- In exchange, it can't be called from `snapshot!`, and an ordinary `#[logic]` function can't call it.
- The page's prophetic example is "TODO".

**From the code:**
- `creusot-std`'s example: `#[logic(prophetic)] fn uses_prophecies(x: &mut Int) -> Int { pearlite! { if ^x == 0 { 0 } else { 1 } } }`.
- `should_fail/ghost_mapping.rs`: without `prophetic`, the same use of `^x` gives "called prophetic logic function `<&mut T as creusot_std::logic::ops::Fin>::fin` in logic context".
- `purity.rs`: contract clauses are prophetic contexts, and a snapshot is not.

**What the video says:**
- One-line recap: a mutable borrow carries a final value, the last value it will hold, and `^x` reads it.
- Reading the future is safe in a contract, which talks about the whole call. It isn't safe in a snapshot, which captures a value *now*.
- So a logic function that uses `^` must say so: `#[logic(prophetic)]`. Then:
  - contracts can call it;
  - snapshots and ordinary logic functions can't.
- The real error for forgetting the modifier.

*Animation, slide 7-1 · the future won't hold still.*
- Two frames side by side:
  - a contract, `#[ensures(uses_prophecies(x) == …)]`;
  - a camera's viewfinder, labelled `snapshot!`.
- A sextant on the contract side sights along a timeline to the *end of the borrow* tick and reads `^x` cleanly.
- The viewfinder tries to frame `^x`: the image inside it warps and won't settle (`turbulentDisplace`), and the viewfinder's border turns rose.
- Caption: *a snapshot is now; `^` is later*.

*Animation, slide 7-2 · say so.*
- `uses_prophecies` without the modifier: the real error card, *called prophetic logic function `<&mut T as creusot_std::logic::ops::Fin>::fin` in logic context*. *(should_fail/ghost_mapping.rs)*
- On "must say so", a `prophetic` tag clips onto the card's corner and the error fades.
- Three small arrows show who may call it: a contract ✓, a prophetic function ✓, a snapshot ✗, a plain logic function ✗.

**Terms introduced:** prophetic (recap of "final value").

---

## 8. Lemmas *[Lemmas and laws: "Lemmas"]*

**From the source:**
- A lemma is "a logical function that is useful because of its pre and postconditions, rather than the value it returns".
- `add_gt_zero(x: Int, y: Int)`: `#[requires(x + y > 0)] #[ensures(x > 0 || y > 0)]` with an empty body, "easily proved by SMT solvers".
- A body can guide the proof: `if x > 0 {} else { proof_assert!(y >= x + y); }`.

**From the code:**
- Program code invokes a lemma inside a snapshot: `snapshot! { lemma_num_of_pos_strictly_increasing(i@, t@) };`, then `proof_assert!` the consequence (`filter_positive.rs`).

**What the video says:**
- A lemma returns nothing. What it gives you is its contract: wherever you call it with arguments that meet its `requires`, its `ensures` becomes known for those arguments.
- `add_gt_zero`, with an empty body, is proved as it stands. With a hint body, it splits the cases for the prover.
- In program code you call a lemma inside `snapshot!`, where it costs nothing at run time; the next `proof_assert!` can then use it.

*Animation, slide 8-1 · the dovetail.*
- Two wooden boards, side by side with a gap between them: the left labelled `x + y > 0` (*requires*), the right labelled `x > 0 || y > 0` (*ensures*).
- `add_gt_zero`'s card slides down between them as a dovetail joint, its tails locking into both boards, and the two become one piece.
- With the hint body, a small `proof_assert!(y >= x + y)` pencil mark appears on the joint.

*Animation, slide 8-2 · calling it from code.*
- `filter_positive.rs`'s loop on a plain code panel.
- On "inside `snapshot!`", the line `snapshot! { lemma_num_of_pos_strictly_increasing(i@,t@) };` highlights, and a small copy of the dovetail appears beside it.
- The next `proof_assert!` turns green.
- Caption: *costs nothing at run time*.

**Terms introduced:** lemma.

---

## 9. Proof by induction *[filled in from the tests]*

**From the source:** none (not on the pages).

**From the code:** `filter_positive.rs`:
```rust
#[logic(opaque)]
#[requires(j <= k)]
#[ensures(num_of_pos(i,j,t) <= num_of_pos(i,k,t))]
#[variant(k-j)]
fn lemma_num_of_pos_increasing(i: Int, j: Int, k: Int, t: Seq<i32>) {
    pearlite! {
        if j < k {
            lemma_num_of_pos_increasing(i,j+1,k,t)
        }
    }
}
```

**What the video says:**
- Some facts need induction, which provers don't do on their own. A recursive lemma is an induction proof written as a function:
  - **the base case** is `j == k`, where there's nothing to do;
  - **the step** calls the lemma for `j + 1`, which gives the fact one step closer;
  - **the variant** `k - j` is what makes it a proof, not a loop (§4).
- It is `opaque`: the body exists only to prove the contract, and callers see just the `ensures`.

*Animation, slide 9-1 · the beanstalk.*
- `lemma_num_of_pos_increasing` on an opaque card.
- A beanstalk grows from a seed labelled `j` toward a cloud labelled `k`. Each recursive call adds one segment, and the stalk climbs in a zigzag (`zigzag`), one leaf per step, labelled `j+1`, `j+2`, ….
- When the stalk touches the cloud, the base case `j == k` lights. The facts pass back down the stalk leaf by leaf, and the `ensures` gets its green tick.
- Beside it, `k - j` shrinks with each segment, a callback to the bellows: *the variant is what makes it a proof*.

**Terms introduced:** induction (in words).

---

## 10. Lemmas as trait properties *[Lemmas and laws: "Lemmas as trait properties"]*

**From the source:** a `Commutative` trait with `#[logic] fn op(self, other: Self) -> Self;` and a lemma `commutative` with `#[ensures(self.op(other) == other.op(self))]`. "Implementors … must then prove that commutativity holds."

**What the video says:**
- Traits often promise more than their types say. A lemma in the trait writes the promise down, and every implementation must prove it.
- `Commutative` on screen: `op` and its lemma.

*Animation, slide 10-1 · the kaleidoscope.*
- The `Commutative` trait card: `op` and the lemma `commutative`.
- A kaleidoscope turns. Its pattern `a ∘ b` rotates half a turn and lands exactly on `b ∘ a`. The two are identical, which is the property.
- Two impl cards dock under the trait. Each gets a small *proof owed* ribbon that turns green as the impl proves `commutative`.

**Terms introduced:** none.

---

## 11. Laws *[Lemmas and laws: "Laws"]*

**From the source:**
- Without help, using `op` doesn't bring commutativity along. `foo` must call `x.commutative(y)` first, or `proof_assert!(z == y.op(x))` fails.
- `#[logic(law)]` makes it "imported into the context whenever a function in the same trait is used". Then `foo` works without the call.
- On implementations: if an impl doesn't mark it, autoloading stops once Creusot resolves the call to that impl. This helps when the law is trivial there and would clutter the context.

**From the code:**
- `bad_law.stderr`: "Laws cannot have additional generic parameters or trait constraints".
- `bug/400.stderr`: an impl may not mark as a law what the trait didn't.
- `traits/18_trait_laws.rs` repeats `law` on the impl.

**What the video says:**
- **Pause beat 3:** "`let z = x.op(y); proof_assert!(z == y.op(x));`, with `commutative` an ordinary lemma. Does it prove?"
  - *Answer:* no, not until the lemma is called. Make it a law, and it's loaded whenever `op` is used.
- **Three rules:**
  - a law takes no generic parameters of its own;
  - an impl may repeat `law` or leave it off, and leaving it off stops the autoloading for that impl;
  - an impl can't invent a law.

*Animation, slide 11-1 · pause.*
- `foo` with `let z = x.op(y); proof_assert!(z == y.op(x));`, and `commutative` an ordinary lemma. The countdown ring runs, and nothing moves.
- On the answer, the `proof_assert!` turns rose. Uncommenting `x.commutative(y)` turns it green.

*Animation, slide 11-2 · a law follows.*
- `commutative` gets a `law` tag.
- Now wherever `op` appears on screen (in `foo`, in a contract, in another logic function), a long shadow stretches from it carrying the commutativity statement (`longShadows`). The `proof_assert!` turns green with no call.
- The three rules appear as short lines:
  - *no generics of its own* (with `bad_law.stderr`'s message in small type);
  - *an impl may repeat it or leave it off*;
  - *an impl can't add one* (`bug/400.stderr`).

**Terms introduced:** law.

---

## 12. Outro *[recap]*

**What the video says:**
- A card of modifiers:

  | modifier | meaning |
  |---|---|
  | *(none)* | body visible in its module |
  | `open` | body visible further |
  | `opaque` | body visible to no one, except to prove its own contract |
  | `prophetic` | may read `^`; not from snapshots |
  | `law` | a trait lemma that loads itself |

- Three more exist, `sealed`, `inline` and `indirect`, for special cases.
- "A logic function is a definition: pure, total, and only as visible as you make it. Give it a contract and no interesting value, and it's a lemma."
- Title card.

*Animation, slide 12-1 · the tags.*
- The four modifier tags from the video fly in from where they were used and clip into a table beside their meanings: `open`, `opaque`, `prophetic`, `law`. A blank tag represents *(none)*.
- `sealed`, `inline` and `indirect` appear as three greyed tags beneath, unexplained.
- The lilac card from 1-1 returns with `all_ones` on it, and the title card fades in over it.

---

## Corrections and additions

1. Structural recursion is checked by Creusot (the same argument must shrink strictly), with a real error otherwise. The page says Why3 accepts it automatically.
2. An opaque logic function can have a contract. Its body proves only that contract.
3. On an impl, `law` is optional, but an impl can't add a law the trait lacks.
4. Logic functions are also usable in `variant`, `proof_assert!` and other logic functions.
5. The two TODO examples are filled: recursion from the tests, and `uses_prophecies` from `creusot-std`.
6. *(Additions.)*
   - Logic functions are "pure and total".
   - A body can be opened only where everything it uses is visible.
   - `open` and `opaque` together are an error.
   - Lemmas are invoked from code with `snapshot!`.
   - A recursive lemma is an induction proof.
   - Laws have no extra generic parameters.
   - `sealed`, `inline` and `indirect` exist.

## Open decisions

- **The title.** Alternatives: *Only for Proofs*; *Say It Once*.
- **§3.** Whether to merge it into §2, since the purity rule also appears in the Pearlite video. As a standalone video it needs at least one line.
- **The induction lemma (§9).** The plan is the full test function; it could be trimmed to its contract plus the recursive call.
- **`sealed`, `inline` and `indirect`.** Whether to name them at all.
