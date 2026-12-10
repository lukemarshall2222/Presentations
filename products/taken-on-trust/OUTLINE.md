# Taken on Trust
### Trusted code in Creusot: what `#[trusted]` does, how a false contract spreads, the narrower forms of trust, and keeping the trusted part small
*An explainer for the "Trusted" page of the Creusot user guide (`material/Creusot-guide.pdf`, p. 39: one sentence, the `the_answer` example and "TODO: trusted traits"), filled in from the Creusot source at commit 4e12205: the `trusted` macro, `is_trusted_item` and `should_translate`, the trait validation, the `trusted_code` lint, `creusot-std` and the test suite (`tests/should_succeed/specification/trusted.rs` and its `.coma`, `bug/2080.rs`, `should_fail/lints/trusted_code.rs` and its `.stderr`). Everything was read; nothing was installed, built, run or proved.*

A rendered video (Remotion, 1920×1080) of 16 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 16 files `F01.mp3` … `F16.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. It assumes a viewer who has seen a first Creusot proof (`requires`, `ensures`, goals, provers) and says nothing more about where that came from. The screen never says "the guide", "the documentation", "the tutorial", "this section", a section name, a page number or another video, and carries no series line ("Part 2 of three" and the like are gone). Page tags like *[p. 39]* are production notes only. The recorded voice says nothing that points outside the video (Appendix D).
- **No people beyond what the recorded voice already names,** and it names none. Its one "someone" (F14, "a choice someone made on purpose") is generic. The border and the notary's office of the metaphor are drawn as barriers, booths, papers, seals and stamps, never as officers or travellers.
- **Forward references are dropped** on screen. The recorded voice makes none; the screen promises nothing either (`trusted(ghost)` is named in one line, as the voice names it, and not explained).
- **Code and messages are real,** exactly as in the old outline's Check notes and the source files they cite (reviewed, never run): the page's `the_answer` example; `lie`, `victim_of_lie`, `mod foo`, `innocent_victim`, `Rose` and `rose` from `trusted.rs`; `S` and `mod m` from `bug/2080.rs`; the lint test and its committed `.stderr`; `View for Duration`, `assume` and `thread::spawn` from `creusot-std` and the tests; the error texts from `validate/traits.rs` and `lints.rs`. Code is trimmed only where marked "…". Anything drawn that is not real code or committed output is labelled on screen: *for example* (the `answer`/`oracle` call, the unit test), *sketch* (terminal layouts around real message text, the failing test's panic), *illustration* (every metaphor object). Appendix A.13 lists them.
- **The voiceover is fixed.** Same 16 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (12.72 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "axiom:" (34.20 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Two pause beats** (S3.2, F09 and S4.3, F13), found by the `<gap 4>` in their recorded voiceover. Each shows the 4-second countdown ring in the top-right corner; nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-2 · …*). The rules:
  - Each animation shows the idea the narration is on at that moment: what Creusot cannot see, what a trusted body skips and what its contract still does, what the provers are handed, how far trust is inherited, what an axiom is, how a false promise reaches a proof, what a narrow form switches off, where the trusted parts of a crate are. None is decoration.
  - No device is used twice. The exceptions are the four recurring elements in §0 and the callbacks named as callbacks (S5-2 reopens S1-1's diplomatic pouch; S6-1 reopens S0-2's passport and S0-1's border).
  - The metaphor world of this video is **a border crossing and a notary's office**: barriers and lanes, an inspection booth, a diplomatic pouch, an embassy compound, visas, circulars to border posts, a convex checkpoint mirror, sworn statements, wax and embossed seals, certified copies, stamps on a passport. Plain diagram motion (code highlighting, goal slips, value rulers, code paths) needs no world. Nothing is borrowed from the other Creusot videos' worlds (lab bench, railway, library, hotel, museum) or the taken worlds of earlier series (control tower, search parties, workshop, studio, theatre, weather, sport, optics, post office, bank, garden, harbour).
  - Nothing repeats earlier signature devices (`REMOTION_GUIDE.md` §11; Verified Rust 8–9 and Model-Checked Rust Appendices F): no conveyor, staircase, lidded boxes, claim tickets, dealt cards, *VERIFIED* stamp, waiver slip, peeling orange label, fence posts with tint flowing to children, harbour vessel under a courtesy flag, or sealed *final* envelopes. A ✓ or ✗ coming back from the booth is how a result arrives; "every goal passes" is the main idea of one slide only (S3-2).
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The five heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `lens-blur` (`lensBlur`, S0-1): the inside of a crate compiled without Creusot, out of focus from the checked side: Creusot cannot see what `oracle` does;
    - `bevel-alpha` (`bevelAlpha`, S2-2): a trusted logic function's `ensures` raised as an embossed notarial plate: an axiom, a fact set in place that no one proved;
    - `roughen-edges` (`roughenEdges`, S3-1): `lie`'s sworn statement fraying at the edges as the voice says the assumption was false: a forged statement under a correct proof;
    - `tv-signal-off` (`tvSignalOff`, S4-2): the bank of checkpoint monitors collapsing to a line and going dark on "Plain trusted switches off everything";
    - `fisheye` (`fisheye`, S5-1): the convex checkpoint mirror that shows the whole crate at once, every `#[trusted]` in it lit, when the lint is denied.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins and pull-backs). Effect parameters are unchecked (Appendix C).
  - Mono rules: ⇒ never ⟹; 1/2 never ½.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 7:26.4 of recorded speech (446.4 s over 16 frames), about **7:37** with ~0.65 s per scene for tails and gaps. 7 sections, 16 slides. |
| **Assumed audience** | A Rust programmer who has run a first Creusot proof: knows `requires`, `ensures`, `result`, `@`, `cargo creusot`, and that each function becomes goals for the provers. |
| **Thesis** | `#[trusted]` tells Creusot to generate no proof obligations for an item and to take its contract as given wherever it is used. That is how verified code reaches what can't be proved (crates without contracts, things Creusot can't model, proofs too hard for now), but every trusted contract is an assumption: if it is false, proofs that rely on it prove false things, and on a logic function the false fact is an axiom that reaches every proof that mentions it. So trust as narrowly as possible (`trusted(terminates)`, `trusted(ghost)`), find every use with the `trusted_code` lint, keep trusted pieces thin, and test them. |
| **One-line answer** | `#[trusted]` = "don't check this, believe its contract": callers still prove its `requires`, and get its `ensures` for free. |

**Terminology and notation on screen** (each said or shown once when it first appears; all are in the recorded voiceover or the real code):
- **`#[trusted]`**, said "hash trusted" once (F03) and "trusted" after. A **trusted item**: a function, method, module, closure, impl, trait or logic function marked `#[trusted]`, or inside one.
- **Contract:** `#[requires(…)]`, `#[ensures(…)]`; **`result`** in an `ensures` is the return value. **`@`** is the view of a value in logic (`result@ == 0`, `u64::MAX@`); it appears in code only and is never read aloud.
- **Goal:** one thing the provers must show. **Provers:** the solvers Creusot hands goals to (via **Why3**, named only in Appendix A). **Coma:** the intermediate language Creusot generates, shown once (S1.2), slate, labelled *trimmed from the generated Coma*; a **module** in it holds one checked function's goals.
- **Logic function** (`#[logic]`, here `#[logic(opaque)]`): exists only in specifications. **Axiom:** a fact the provers may use without proof. **`dead`:** a logic body that is only a placeholder.
- **`proof_assert!`:** an assertion in the proof, a goal and then a fact.
- **`trusted(terminates)`**, **`check(terminates)`**, **`trusted(ghost)`**, **`trusted(positive(T))`**: the narrow forms; **variant:** what normally proves that recursion ends.
- **Lint `creusot::trusted_code`:** said "trusted code"; `#![deny(…)]` at the crate root, `#[allow(…)]` on one item.
- **Creusot is said "Creu-zoh"** (recorded); on screen always *Creusot*.

### Visual language
- **Ground and type:** dark background `#16181d`, text `#ebe7e0`, dim `#8b919c`, rules `#2c313b`, as in the old deck. Figtree for words; JetBrains Mono (ligatures off) for code, so `==`, `>=`, `#[…]` and `@` look as typed. Code panels are rounded cards with a thin role bar in each line's gutter.
- **Roles have colours, fixed for the whole video:**
  - **Rust code** (ordinary, compiled and run): blue `#6aa9ff`;
  - **specification and contracts** (`requires`, `ensures`, `proof_assert!`, logic functions, sworn statements): lilac `#b39dff`;
  - **ghost and proof machinery** (`Tokens`, ghost code, Coma's `any`): teal `#5ec4b6`;
  - **the provers** (the inspection booth, goal slips, Coma panels): slate `#9aa3b5`;
  - **proved:** green `#5fd99a` with ✓; **unproved, error, false:** red `#ff6b6b` with ✗;
  - **trusted** (`#[trusted]` and its narrow forms, the seal, the trusted side of the border, the pouch): orange `#e08a5b`;
  - **highlights and the border itself:** gold `#ffbf5e`.
- **The old deck coloured trusted code blue;** here it is orange everywhere, so trusted and ordinary Rust never share a colour (Appendix D).
- **The ground stays calm.** The camera moves only where a slide's animation says so.

### Recurring elements
1. **The border.** A vertical gold dashed line with barrier arms across it: checked ground on the left, what is taken on trust on the right. A barrier with an orange arm is a trusted way through. First drawn in S0-1; appears in S0-2 and, as a callback, S6-1.
2. **The inspection booth.** A slate booth with an in-tray of goal slips (the provers): a slip goes in, and comes back with a green ✓ or a red ✗. A row of booths is a set of Coma modules, one per checked function (S1-2). It never shows more of its insides. Appears in S0-1, S1-1, S1-2, S2-2, S2-3, S3-1, S3-2, S3-3 (as small border posts), S4-1 and S4-3.
3. **The sworn statement.** A contract drawn as a lilac card: `requires` above, `ensures` below. When its item is trusted, an orange wax seal is pressed on it: believed without being checked. First sealed in S1-1; appears in S3-1, S3-2, S4-1 (on impl forms) and S4-3 (unsealed).
4. **The countdown ring.** A ring in the top-right corner that empties over 4 s, on the two pause beats only.

### Running examples (all real, from the page, `creusot-std` or the test suite)
- **`the_answer`** (the page's example): `#[trusted] #[ensures(result == 42u32)]`, calling `trusted_super_oracle` (S1.1).
- **`lie` and `victim_of_lie`** (`trusted.rs`): the trusted function that promises 10 and returns 5, and the ordinary function that proves it returns 10 (S1.2, S3.1, S5.2).
- **`mod foo` and `innocent_victim`** (`trusted.rs`): a trusted module of `#[ensures(false)]` functions, and the caller that proves 10 while returning 5 (S2.1, S3.2).
- **`View for Duration`** (`creusot-std`): the trusted logic function whose `ensures` becomes an axiom (S2.2).
- **`Rose` and `rose`** (`trusted.rs`): `trusted(terminates)` on recursion with no variant (S4.2, S4.3).
- **`S` and `mod m`** (`bug/2080.rs`): `unsafe impl Send` accepted inside a trusted module (S4.1).
- **The lint test** (`trusted_code.rs` and `.stderr`) and **`thread::spawn`** (`creusot-std`) (S5).

### Pause beats (4 s countdown ring each)
1. **S3.2, what follows from false?** `#[trusted] mod foo { #[ensures(false)] pub fn my_unverified_code() -> u32 { 0 } … }`. *A trusted function promises `ensures(false)`. After calling it, what can the caller prove?* *(Anything at all. After the call, the provers may assume false, and from false, every goal follows. In the same test file, `innocent_victim` calls two of these, then proves that it returns 10, while actually returning 5.)*
2. **S4.3, still checked?** `#[trusted(terminates)] #[ensures(result@ == 0)] pub fn rose<T>(r: Rose<T>) -> usize { … }`. *Rose is marked trusted terminates, and promises to return zero. Is that promise still checked?* *(Yes. Trusted terminates takes only termination on trust. `rose` isn't a trusted item, so it gets its own module and its own goals, and the `ensures` is one of them.)*

---

## S0. Cold open (~0.8 min) *[context; filled in from the source: `specification.rs`, `lints.rs`]*

**S0.1: Something you can't prove**
- A function calls into another crate that was never compiled with Creusot and has no contract (*for example*):
  ```rust
  pub fn answer() -> u32 {
      other_crate::oracle()
  }
  ```
- Creusot can't see what `oracle` does, so it gives it the one contract that is always safe: `requires(false)`. It warns (real message, from the `contractless_external_function` lint; terminal layout a *sketch*):
  ```
  warning: calling external function `oracle` with no contract will yield an impossible precondition
  ```
  and the call becomes a goal no prover can meet.
- Every verified program reaches code like this: a library with no contracts; something Creusot can't model, like starting a thread; a proof too hard, for now. There is one way through.

*Voiceover (recorded, F01, 35.6 s; cues s1 14.64 · s2 19.60):*
> Here's a function that calls into another crate, one that was never compiled with Creu-zoh, and has no contract. Creu-zoh can't see what oracle does, so it gives it the one contract that's always safe: a precondition of false. {s1} It warns you, and the call becomes a goal that no prover can ever meet. {s2} Sooner or later, every verified program reaches code like this. A library with no contracts. Something Creu-zoh can't model, like starting a thread. Or a proof that's simply too hard, for now. For all of these, there's one way through.

*Animation, slide S0-1 · Something you can't prove*
- The border (recurring element 1) stands down the middle of the screen, one barrier arm closed across it. On "Here's" (0.00 s) `answer()` sets in on the checked side, blue gutter, tagged *for example*. On "calls" (1.04 s) a small blue call token leaves `other_crate::oracle()` and stops at the barrier. On "another" (1.80 s) a dashed slate box `other_crate` sets in beyond the border; its tags appear on "never" (3.36 s), *built without Creusot*, and on "contract." (5.60 s), *no contract*.
- **`lens-blur`, the video's only one.** On "see" (7.44 s) the inside of `other_crate` (grey placeholder bars, *illustration*) slides out of focus, as through a lens focused on the near side of the border, while the barrier and the token stay sharp; by "safe:" (11.44 s) it rests blurred and the effect stops.
- On "precondition" (12.52 s) a lilac entry form drops onto the barrier, `requires(false)`; on "false." (13.60 s) its `false` turns red.
- s1 (14.64 s): the warning prints in a terminal strip under the code, *sketch*. On "goal" (16.64 s) a slip `oracle requires false` slides into the inspection booth's tray (recurring element 2); on "ever" (18.16 s) it comes back with a red ✗.
- s2 (19.60 s): the camera trucks down the border to three more closed barriers, a tag set on each as it is named: on "library" (23.92 s) *no contracts*, on "thread." (28.72 s) *can't model: a thread*, on "hard," (31.12 s) *too hard, for now*. On "one" (34.48 s) a fourth barrier at the end of the line has its arm outlined orange, still shut.

**S0.2: Title: Taken on Trust**
- The way through is an attribute called `#[trusted]`.
- Title: **Taken on Trust**, subtitle *Trusted code in Creusot*. What the video covers: what it does · how a false trusted contract spreads · narrower trust · keeping it small. No series line.

*Voiceover (recorded, F02, 14.32 s; cues s1 3.20):*
> That way is an attribute called trusted. {s1} We'll see what it does, how a false trusted contract spreads into proofs that look perfectly fine, the narrower kinds of trust, and how to keep the trusted part of a program small.

*Animation, slide S0-2 · Title: Taken on Trust*
- **The device: a pass card into the orange barrier, then a passport turned page by page.** On "attribute" (0.96 s) the token `#[trusted]` slides into a slot on S0-1's orange barrier like a pass card; on "trusted." (2.08 s) the arm lifts on a spring and the title **Taken on Trust** sets above it, *Trusted code in Creusot* under it.
- s1 (3.20 s): the title rises to the top third; a passport opens below it (CSS 3D, *illustration*), its first visa page headed *what it does* on "does," (4.04 s). One page turns per stop: on "spreads" (6.40 s) *how a false contract spreads*; on "narrower" (9.52 s) *narrower trust*; on "small." (13.60 s) *keeping it small*. The turned pages stay as four visible tabs.

---

## S1. What it does (~1.0 min) *[p. 39]*

**S1.1: One attribute**
- The page's example:
  ```rust
  #[trusted]
  #[ensures(result == 42u32)]
  fn the_answer() -> u32 {
      trusted_super_oracle("the answer to life, …")
  }
  ```
- `#[trusted]`: Creusot stops checking the function. No goals are made for its body, so it may call something with no contract.
- The contract stays: wherever the function is called, its `ensures` is taken as given (the result is 42, no proof needed). Callers still meet its `requires`, if it has any, and get its `ensures` for free.
- In short: *don't check this function, but believe its contract.*

*Voiceover (recorded, F03, 33.44 s; cues s1 4.40 · s2 12.96 · s3 22.88):*
> Put hash trusted on a function, and Creu-zoh stops checking it. {s1} No goals are made for its body at all. Here it calls some oracle with no contract, and that's fine, because nobody looks inside. {s2} But the contract stays. Wherever the function is called, Creu-zoh takes its ensures as given: the result is forty-two, no proof needed. {s3} Callers still have to meet its requires, if it has any, and in return they get its ensures for free. In short: don't check this function, but believe its contract.

*Animation, slide S1-1 · One attribute*
- **The device: a diplomatic pouch, which crosses the border unopened while the statement tied to it is believed.** `the_answer` stands on the left. On "hash" (0.40 s) `#[trusted]` lights orange, its gutter bar with it. On "stops" (2.88 s) the body lines lift out of the card into an orange canvas pouch (*illustration*), whose drawstring pulls shut on "checking" (3.28 s); tag *not opened*.
- s1 (4.40 s): the inspection booth beside it shows its tray empty, `0 goals`, on "goals" (4.64 s). On "oracle" (8.16 s) the outline of the `trusted_super_oracle(…)` call shows faintly through the canvas, tagged *no contract*; on "inside." (11.84 s) the booth's lamp passes over the pouch and moves on without stopping.
- s2 (12.96 s): on "contract" (13.28 s) the sworn statement (recurring element 3) unclips from the pouch's tie, `ensures(result == 42u32)` in lilac. On "given:" (18.56 s) the orange wax seal is pressed onto it, the first seal of the video. On "forty-two," (20.24 s) a caller card `the_answer()` (*illustration*) on the far side receives a lilac chip `result == 42`.
- s3 (22.88 s): the exchange at the counter. On "requires," (24.24 s) a dashed gold slip *requires: (none here)* passes from the caller into the booth; on "free." (28.40 s) the `ensures` chip passes back out to the caller. The caption builds in two halves: on "check" (30.56 s) *don't check this function*, on "believe" (32.00 s) *· believe its contract*.

**S1.2: What the provers see**
- The Coma Creusot generates for a trusted function `lie`, inside the module of a function that calls it (*trimmed from the generated Coma*, `trusted.coma`):
  ```
  module M_victim_of_lie
    let lie (return (x: UInt32.t)) = any
      [ return (result: UInt32.t) ->
        {[@expl:lie ensures] result = (10: UInt32.t)}
        (! return {result}) ]
    let victim_of_lie (return (x: UInt32.t)) = …
  end
  ```
- The body is gone. In its place is `any`: the function may return anything, as long as the result meets the `ensures` (here, equals 10).
- `lie` gets no module of its own. Every checked function gets one, full of goals; a trusted function has none.

*Voiceover (recorded, F04, 26.72 s; cues s1 8.32 · s2 14.24 · s3 18.80):*
> Here's what that looks like in the Coma Creu-zoh generates, for a trusted function called lie, inside the module of a function that calls it. {s1} The body is gone. In its place is any: the function may return anything at all, {s2} as long as the result meets the ensures: here, that it equals ten. {s3} And lie gets no module of its own. Every checked function gets one, full of goals. A trusted function has none.

*Animation, slide S1-2 · What the provers see*
- The slate Coma panel builds line by line from "Coma" (1.56 s), tagged *trimmed from the generated Coma*. On "lie," (4.72 s) the `let lie` line lights; on "calls" (7.20 s) the frame `module M_victim_of_lie … end` lights around it.
- **The device: a body-shaped hole, and a value ruler that drains to one tick.** s1 (8.32 s): `lie`'s Rust body (`5 // I'm evil`) hangs ghosted above its Coma line; on "gone." (9.28 s) it evaporates, leaving a hole of its shape; on "any:" (11.20 s) a teal `any` drops into the hole. On "anything" (13.12 s) a ruler under the panel, `0 … 4,294,967,295` (every `u32`), fills along its whole length.
- s2 (14.24 s): on "meets" (15.20 s) the line `{[@expl:lie ensures] result = (10: UInt32.t)}` lights green, and the ruler's fill drains inward from both ends; on "ten." (17.92 s) only one tick remains lit, labelled `10`.
- s3 (18.80 s): below, a row of inspection booths, one per module. On "module" (20.00 s) the plot for `M_lie` is drawn as a dashed outline on empty ground. On "checked" (21.76 s) `M_victim_of_lie`'s booth sets in, its tray filling with goal slips by "goals." (23.68 s). On "none." (26.08 s) the empty plot gets its tag: *M_lie · never generated*.

---

## S2. Where it can go (~1.5 min) *[filled in from the source: `is_trusted_item`, `spec_axioms`, `proof_assert!`]*

**S2.1: Functions, and whole modules**
- `#[trusted]` goes on any function or method.
- On a whole module, everything inside is trusted, nested modules included (*trimmed from the test suite*, `trusted.rs`):
  ```rust
  #[trusted]
  mod foo {
      pub fn my_unverified_code() -> u32 { 0 }
      pub mod another_module {
          pub fn im_out_of_control() -> u32 { 5 }
      }
  }
  ```
  The same goes for closures inside a trusted function.
- Convenient, and easy to overlook: one line at the top of a module can switch off checking for a whole file.

*Voiceover (recorded, F05, 20.0 s; cues s1 2.88 · s2 12.72):*
> Trusted can go on any function or method. {s1} It can also go on a whole module, and then everything inside it is trusted, nested modules included. The same goes for closures inside a trusted function. {s2} That's convenient, and also easy to overlook: one line at the top of a module can switch off checking for a whole file.

*Animation, slide S2-1 · Functions, and whole modules*
- **The device: an embassy compound, extraterritorial ground where the host's checks don't apply.** On "function" (1.44 s) a lone `fn` card (*for example*) gets a small orange pennant; on "method." (2.00 s) a method inside an `impl` card gets one too.
- s1 (2.88 s): the pennants clear and `mod foo` sets in. On "module," (4.24 s) a compound wall draws itself around the whole block, and an orange flag runs up a pole at its gate, on the `#[trusted]` line. On "everything" (5.44 s) the ground inside the wall tints orange. On "nested" (7.44 s) `pub mod another_module` lights as an inner building, inside the same wall. On "closures" (10.28 s) an inset (*illustration*): a trusted function's closure `|x| …` drawn as a room inside a building, tinted too.
- s2 (12.72 s): on "overlook:" (14.88 s) the camera pulls back: the compound is one plot on a whole file (*illustration*). On "line" (16.20 s) the flag's line at the top, `#[trusted]`, flashes gold; on "whole" (19.12 s) the wall slides out to the file's edges and the whole file's ground is tinted.

**S2.2: Logic functions: an axiom**
- Logic functions, which exist only in specifications, can be trusted too. From Creusot's own library (`creusot-std`):
  ```rust
  impl View for Duration {
      type ViewTy = Int;

      #[trusted]
      #[logic(opaque)]
      #[ensures(result >= 0 && result <= secs_to_nanos(u64::MAX@) + 999_999_999)]
      fn view(self) -> Self::ViewTy {
          dead
      }
  }
  ```
- The view of a `Duration` is its length in nanoseconds, as a mathematical integer. The body is `dead`, a placeholder: there is nothing to compute it from.
- Normally a logic function's `ensures` is proved once, in its own module, then handed to every proof that uses the function as a fact. Trusted skips the proof but keeps the fact: the `ensures` becomes an axiom (a duration is never negative, and never longer than the longest one Rust can hold).

*Voiceover (recorded, F06, 40.88 s; cues s1 20.64 · s2 29.44):*
> Logic functions, the ones that exist only in specifications, can be trusted too. This one comes from Creu-zoh's own library. It gives the view of a Duration: its length in nanoseconds, as a mathematical integer. The body is dead, a placeholder: there's nothing to compute it from. {s1} Normally, a logic function's ensures is proved once, in its own module, and then handed to every proof that uses the function, as a fact. {s2} Trusted skips the proof, but keeps the fact. The ensures becomes an axiom: here, that a duration is never negative, and never longer than the longest one Rust can hold.

*Animation, slide S2-2 · Logic functions: an axiom*
- The code sets in on "Logic" (0.00 s), its `ensures` and `#[logic(opaque)]` lines lilac. On "library." (7.84 s) a tag *creusot-std*. On "view" (9.52 s) `fn view` lights; on "nanoseconds," (12.00 s) a gloss *a duration, in nanoseconds*; on "integer." (13.92 s) `Int` lights. On "dead," (16.24 s) `dead` is boxed with a dotted outline, *a placeholder*.
- **The device: a notarised original and its certified copies, then the original embossed with no one checking it.** s1 (20.64 s): on "proved" (23.20 s) a copy of the `ensures` goes into the inspection booth as a slip; on "module," (24.56 s) it comes back ✓. On "handed" (25.68 s) the proved original is copied: three certified copies (*illustration*), each with a small ribbon, slide to three proof cards on "every" (26.24 s); on "fact." (28.40 s) each card shows the copy pinned to it.
- s2 (29.44 s): the same flow, replayed without the booth. On "skips" (30.00 s) the path to the booth turns dashed and the booth greys out; on "keeps" (31.28 s) the copies still reach the three proof cards.
- **`bevel-alpha`, the video's only one.** On "axiom:" (34.20 s) the `ensures` line lifts out of the code panel and is raised in relief as an embossed plate, as a notary's embosser presses a seal into paper, for about 2.5 s; its label sets under it: *axiom: a fact no one proved*. The effect is off by "negative," (37.04 s), when `result >= 0` lights; on "longest" (38.96 s) `secs_to_nanos(u64::MAX@) + 999_999_999` lights.

**S2.3: One assertion**
- The smallest thing you can trust is a single assertion. An ordinary `proof_assert!` is a goal: the provers must show it holds, and after that it is a fact. Marked `#[trusted]`, it is only a fact; nobody checks it.
- From Creusot's own tests:
  ```rust
  #[ensures(b)]
  pub fn assume(b: bool) {
      #[trusted]
      proof_assert! { b };
  }
  ```
- Whatever boolean is passed in, it promises it's true: a caller can assume anything at all. That belongs in a test, not in real code.

*Voiceover (recorded, F07, 30.48 s; cues s1 10.8 · s2 15.04):*
> The smallest thing you can trust is a single assertion. An ordinary proof assert is a goal: the provers have to show it holds, and after that, it's a fact. {s1} Marked trusted, it's only a fact. Nobody checks it. {s2} This little function, from Creu-zoh's own tests, puts that to work. Whatever boolean you pass in, it promises it's true. A caller can assume anything at all, which is exactly why something like this belongs in a test, and not in real code.

*Animation, slide S2-3 · One assertion*
- **The device: a checkpoint on a road, replaced by a sworn declaration at a lectern.** A function's path is drawn as a road across the screen (*illustration*). On "assertion." (2.56 s) a small checkpoint with the inspection booth sits across it, `proof_assert!` on its sign. On "goal:" (5.60 s) the road stops at the booth's arm; on "holds," (7.76 s) the booth returns ✓ and the arm lifts; on "after" (8.64 s) a lilac marker is planted on the road past the checkpoint, *a fact*, on "fact." (9.84 s).
- s1 (10.80 s): on "trusted," (11.28 s) the checkpoint is swapped for a lectern holding a sworn declaration with an orange seal, and the road runs on unbroken; on "fact." (12.80 s) the lilac marker is still planted past it. On "Nobody" (13.52 s) the empty spot where the booth stood is outlined dashed.
- s2 (15.04 s): the road slides up and `assume` sets in under it; on "tests," (17.20 s) a tag *Creusot's test suite*. On "Whatever" (19.36 s) the declaration shows a blank where `b` is written; three argument chips (*for example*) roll into the blank one after another, `x > 0`, `v@.len() == 3`, `false`; on "promises" (21.48 s) each comes out the far side as a lilac fact on a caller's road. On "anything" (24.36 s) the caller's road is lined with them.
- On "test," (28.24 s) the `assume` card is set into a drawer labelled `tests`; on "real" (29.52 s) a second drawer, *real code*, gets a no-entry sign.

---

## S3. How a lie spreads (~1.4 min) *[filled in from the test suite: `trusted.rs`]*

**S3.1: A lie**
- From Creusot's test suite:
  ```rust
  #[trusted]
  #[ensures(result == 10u32)]
  pub fn lie() -> u32 {
      5 // I'm evil
  }

  #[ensures(result == 10u32)]
  pub fn victim_of_lie() -> u32 {
      lie()
  }
  ```
- `lie` promises 10 and returns 5; Creusot doesn't look, so it doesn't notice. `victim_of_lie`, not trusted, promises 10 and calls `lie`: its proof goes through, because it believed the promise.
- Run it, and it returns 5. The proof was right, given its assumption; the assumption was false. The pair is among the tests expected to succeed (`tests/should_succeed/specification/trusted.rs`).

*Voiceover (recorded, F08, 32.72 s; cues s1 6.96 · s2 10.08 · s3 19.84):*
> Now, the danger. This trusted function promises to return ten, and returns five. {s1} Creu-zoh doesn't look, so it doesn't notice. {s2} Below it is an ordinary function, not trusted, that promises ten and just calls lie. Its proof goes through, because it believed the promise. {s3} Run it, and it returns five. The proof was right, given its assumption. The assumption was false. This exact pair is in Creu-zoh's own test suite, among the tests that are expected to succeed.

*Animation, slide S3-1 · A lie*
- `lie` sets in, orange gutter. On "trusted" (2.24 s) its sworn statement, sealed, sets beside it reading `result == 10u32`; on "returns" (5.52 s) the body's `5` is boxed red, and on "five." (5.84 s) a tag *returns 5*.
- s1 (6.96 s): a booth above `lie` has its shutter down; on "look," (7.84 s) the shutter stays down as a lamp passes; on "notice." (9.20 s) a small tag *not checked*.
- **The device: the sealed statement carried as evidence, a real run, and the statement exposed as forged.** s2 (10.08 s): `victim_of_lie` lights below, blue gutter; on "not" (12.32 s) a tag *not trusted*. On "calls" (15.04 s) a copy of `lie`'s sealed statement slides along the call into `victim_of_lie`'s booth tray; on "through," (17.44 s) its goal `result == 10u32` comes back ✓.
- s3 (19.84 s): on "Run" (19.84 s) a white value chip `5` leaves `lie`'s body, travels through `lie()` in the caller and out of its return, landing beside the ✓ on "five." (21.28 s): both stay on screen. On "assumption." (23.84 s) a gold thread runs from the ✓ back to `lie`'s sealed statement.
- **`roughen-edges`, the video's only one.** On "false." (25.84 s) `lie`'s statement card frays at its edges and its seal cracks, for about 2.5 s, then holds as a rough-edged card: a forged statement under a correct proof. On "suite," (29.44 s) a tag under the code, `tests/should_succeed/specification/trusted.rs`; on "succeed." (31.96 s) `should_succeed` lights.

**S3.2: Pause: what follows from false?**
- *Pause beat 1.* From the same file, a trusted module whose functions promise `ensures(false)` (*trimmed*):
  ```rust
  #[trusted]
  mod foo {
      #[ensures(false)]
      pub fn my_unverified_code() -> u32 { 0 }
      …
  }
  ```
- *A trusted function promises `ensures(false)`. After calling it, what can the caller prove?*
- Answer: anything. After the call the provers may assume false, and from false every goal follows. `innocent_victim` calls two of these, then proves it returns 10 while returning 5:
  ```rust
  #[ensures(result == 10u32)]
  pub fn innocent_victim() -> u32 {
      foo::my_unverified_code();
      foo::another_module::im_out_of_control()
  }
  ```

*Voiceover (recorded, F09, 29.87 s; gap 8.59–12.59 s; cues s1 12.59):*
> So here's a question. A trusted function promises ensures false. After calling it, what can the caller prove? `<gap 4>` {s1} Anything at all. After the call, the provers may assume false, and from false, every goal follows. In the same test file, a function called innocent victim calls two of these, then proves that it returns ten, while actually returning five.

*Animation, slide S3-2 · Pause: what follows from false?*
- The trimmed `mod foo` sets in, centre left, its gate flag from S2-1 small and orange. On "promises" (3.12 s) its sworn statement sets beside it, sealed, reading `ensures(false)`, the `false` red. On "prove?" (7.92 s) the question sets under it: *After calling it, what can the caller prove?*
- Gap (8.59–12.59 s): the countdown ring (recurring element 4) empties in the top-right corner; nothing else moves.
- **The device: a blanket pass at the booth.** s1 (12.59 s): on "Anything" (12.59 s) the answer *Anything.* sets in green. On "assume" (15.95 s) a lilac slip `false` drops into the inspection booth's tray as the assumption; on "every" (18.43 s) a queue of goal slips (*for example*: `result == 10u32`, `1 == 2`, `false`) passes through the booth one after another without stopping, each coming out ✓, the last by "follows." (19.07 s).
- On "innocent" (22.75 s) `innocent_victim` sets in under the answer; on "two" (24.35 s) its two calls light. On "ten," (26.91 s) its `ensures(result == 10u32)` gets ✓; on "five." (28.99 s) a white value chip `5` sets beside it.

**S3.3: Lies in logic reach further**
- A false promise on a trusted *program* function poisons the code after each call to it.
- A false `ensures` on a trusted *logic* function is an axiom: any proof that mentions the function gets it, wherever it is, even a proof about something else entirely.
- So trusted logic functions deserve the closest reading of all.

*Voiceover (recorded, F10, 22.64 s; cues s1 7.68 · s2 18.88):*
> There's a difference in reach. A false promise on a trusted program function poisons the code after each call to it. {s1} A false ensures on a trusted logic function is an axiom. Any proof that mentions that function gets it, wherever it is, even when the proof is about something else entirely. {s2} So trusted logic functions deserve the closest reading of all.

*Animation, slide S3-3 · Lies in logic reach further*
- **The device: a stain that runs downstream from one call, against a circular sent to every border post.** On "difference" (0.40 s) the screen splits in two, *trusted program function* left, *trusted logic function* right. Left: one function's code path as a road with a `lie()` call point on it (*illustration*). On "poisons" (4.88 s) a red stain starts at the call point and runs forward along the road; on "after" (6.00 s) the stretch before the call is lit clean; on "call" (6.56 s) a caption *only the code after each call*.
- s1 (7.68 s): right: a map of small border posts, each a proof (*illustration*). On "logic" (9.52 s) a logic function card with a false `ensures` sets at the top; on "axiom." (10.88 s) its `ensures` is printed as a circular. On "mentions" (12.72 s) copies fly out to every post whose proof mentions the function and are pinned to their noticeboards; on "wherever" (14.72 s) posts at the map's far edge get theirs. On "else" (17.44 s) one more post, labelled *a proof about something else*, gets a copy too.
- s2 (18.88 s): on "closest" (21.04 s) the circular comes to the front and a gold reading line runs under its `ensures`, end to end, by "all." (22.16 s).

---

## S4. Narrower trust (~1.4 min) *[p. 39's "TODO: trusted traits", filled in from `validate/traits.rs` and the test suite]*

**S4.1: Trusted traits**
- Saying a type is safe to send to another thread is a claim Creusot can't check, so an impl of `Send` is rejected unless it is marked trusted:
  ```rust
  pub struct S;

  unsafe impl Send for S {}
  ```
  ```
  error: Expected implementation of trait `Send` for `S` to be marked as `#[trusted]`
  ```
  (message text from the source; terminal layout a *sketch*.)
- Accepted, from the test suite (`bug/2080.rs`):
  ```rust
  pub struct S;

  #[trusted]
  mod m {
      unsafe impl Send for super::S {}
  }
  ```
- The same for `Sync`, and for any trait marked `#[trusted]`: every impl of it must be trusted. The other way round is an error too, a trusted impl of an ordinary trait: `Cannot have trusted implementation of untrusted trait` … (*sketch*).

*Voiceover (recorded, F11, 28.16 s; cues s1 12.40 · s2 16.56):*
> Traits can be trusted too. Saying that a type is safe to send to another thread is a claim Creu-zoh can't check. So an impl of Send is rejected, unless it's marked trusted. {s1} Here the impl sits in a trusted module, and that's accepted. {s2} The same goes for Sync, and for any trait you mark trusted yourself: every impl of it must be trusted. The other way round is an error too: a trusted impl of an ordinary trait.

*Animation, slide S4-1 · Trusted traits*
- **The device: an exit visa to another thread.** On "Traits" (0.00 s) `pub struct S;` sets in. On "send" (3.88 s) two territories open on the right, *thread 1* and *thread 2*, with a small `S` token on thread 1's side; on "claim" (5.44 s) `unsafe impl Send for S {}` sets in as an application form (*illustration*) beside the token; on "check." (6.56 s) the inspection booth at the line between the threads shows `?` in its window.
- On "rejected," (8.88 s) the error prints under the form, red, and the token stays where it is. On "marked" (10.72 s) a dashed orange circle marks where the seal is missing on the form.
- s1 (12.40 s): the `bug/2080.rs` version replaces the code. On "trusted" (13.96 s) the orange seal is pressed into the dashed circle; on "accepted." (15.64 s) the token crosses to thread 2.
- s2 (16.56 s): a rules board builds on the right. On "Sync," (17.44 s) a second form type joins the first, *`Send` · `Sync`*. On "yourself:" (19.88 s) a header card `#[trusted] trait …` (*for example*); on "every" (20.88 s) three impl forms fan out under it, and each gets a seal by "trusted." (22.40 s). On "other" (23.68 s) the picture mirrors: an ordinary trait header with one sealed impl form under it; on "error" (24.68 s) that form is refused, red, `Cannot have trusted implementation of untrusted trait`; on "ordinary" (27.04 s) the plain trait header lights.

**S4.2: Trusting one thing**
- Plain `#[trusted]` switches off everything. Narrower forms trust one property.
- `#[trusted(terminates)]`: believe that this function terminates. Creusot skips its termination check, and lets `#[check(terminates)]` functions call it. From the test suite:
  ```rust
  #[trusted(terminates)]
  #[ensures(result@ == 0)]
  pub fn rose<T>(r: Rose<T>) -> usize {
      for r in r.1 {
          rose(r);
      }
      0
  }
  ```
  `rose` walks a tree recursively with no variant, so its termination can't be checked. Its caller in the same file is `#[check(terminates)] pub fn carnation(c: Carnation) -> usize`.
- A matching form for ghost code (`trusted(ghost)`), and one about the type parameters of recursive types (`trusted(positive(T))`, as on `#[trusted(terminates, positive(T))] pub struct Rose<T>(T, Vec<Rose<T>>);`). None is allowed on logic functions.

*Voiceover (recorded, F12, 33.44 s; cues s1 6.24 · s2 25.52):*
> Plain trusted switches off everything. There are narrower forms that trust just one property. {s1} Trusted terminates says: believe that this function terminates. Creu-zoh skips its termination check, and lets functions that must terminate, the ones marked check terminates, call it anyway. Rose, here, walks a tree recursively with no variant, so its termination can't be checked. {s2} There's a matching form for ghost code, and one about the type parameters of recursive types. None of them is allowed on logic functions.

*Animation, slide S4-2 · Trusting one thing*
- **The device: a bank of checkpoint monitors, all switched off at once, then one at a time.** From the start, three monitors stand in a row (*illustration*), one for each check on a function: *its ensures*, *its termination*, *its ghost code*.
- **`tv-signal-off`, the video's only one.** On "switches" (0.88 s) the whole bank collapses to a bright horizontal line and goes dark, about 1.5 s, done soon after "everything." (1.68 s).
- On "narrower" (3.08 s) the monitors flicker back on (plain fade, not the effect); on "one" (4.88 s) a selector dial under them points at the middle monitor.
- s1 (6.24 s): `#[trusted(terminates)]` sets on the dial. On "terminates." (9.68 s) only the *termination* monitor dims (a plain fade) and gets an orange tag *taken on trust*; the other two stay lit. On "check" (16.40 s) a caller card `#[check(terminates)] pub fn carnation(…)` sets at the left, and on "call" (17.68 s) its arrow into `rose` draws, allowed. On "Rose," (19.12 s) `rose` sets in; on "recursively" (20.96 s) a loop arrow runs from `rose(r);` back to the function's head; on "variant," (22.16 s) an empty slot beside the head, *variant: none*.
- s2 (25.52 s): on "ghost" (26.72 s) the *ghost code* monitor gets a tag `trusted(ghost)`. On "type" (28.56 s) the real `pub struct Rose<T>` line sets under the code, and `positive(T)` lights in its attribute on "recursive" (29.52 s). On "None" (31.04 s) a `#[logic]` card sets at the right, and on "logic" (32.24 s) a no-entry sign falls across it.

**S4.3: Pause: still checked?**
- *Pause beat 2.*
  ```rust
  #[trusted(terminates)]
  #[ensures(result@ == 0)]
  pub fn rose<T>(r: Rose<T>) -> usize { … }
  ```
- *Rose is marked trusted terminates, and promises to return zero. Is that promise still checked?*
- Answer: yes. `trusted(terminates)` takes only termination on trust. `rose` isn't a trusted item, so it gets its own module and its own goals, and the `ensures` is one of them.

*Voiceover (recorded, F13, 23.46 s; gap 7.71–11.70 s; cues s1 11.70):*
> A question. Rose is marked trusted terminates, and promises to return zero. Is that promise still checked? `<gap 4>` {s1} Yes. Trusted terminates takes only termination on trust. Rose isn't a trusted item, so it gets its own module and its own goals, and the ensures is one of them.

*Animation, slide S4-3 · Pause: still checked?*
- On "Rose" (1.36 s) the card sets in, centre left; on "terminates," (2.80 s) `#[trusted(terminates)]` lights orange; on "zero." (5.04 s) `result@ == 0` lights lilac. On "checked?" (7.20 s) the question sets under it: *Is that promise still checked?*
- Gap (7.71–11.70 s): the countdown ring empties in the top-right corner; nothing else moves.
- **The device: a traveller's papers split at the border, one sheet waved through and one inspected.** s1 (11.70 s): on "Yes." (11.70 s) *Yes.* sets in green. `rose`'s papers fan out into two sheets: on "termination" (14.42 s) a termination sheet with an orange ribbon, *taken on trust*, slides across the border unstopped; its sworn statement, `ensures(result@ == 0)`, unsealed, stays on the checked side. On "item," (17.78 s) a tag *not a trusted item*. On "module" (19.62 s) `rose`'s own booth, `M_rose`, sets in; on "goals," (20.58 s) its tray fills with slips; on "ensures" (21.78 s) the slip `rose ensures` is outlined gold among them.

---

## S5. Keeping it small (~1.0 min) *[filled in from the lint and `creusot-std`]*

**S5.1: Find every one**
- First, know where trust is. The lint `creusot::trusted_code` is off by default. Deny it at the crate root and every `#[trusted]` becomes an error with its location; allow it on one item where it is meant (the test suite's lint test, *trimmed*: the `extern crate` and `use` lines dropped):
  ```rust
  #![deny(creusot::trusted_code)]

  #[trusted]
  #[ensures(result == 1i32)]
  fn foo() -> i32 {
      1i32
  }

  #[trusted]
  #[logic]
  #[ensures(result == (x == 2i32))]
  pub fn is_two(x: i32) -> bool {
      x == 2i32
  }

  #[allow(creusot::trusted_code)]
  #[trusted] // Should not get flagged
  #[ensures(is_two(result))]
  pub fn bar() -> i32 {
      foo() + 1
  }
  ```
- The committed output (`trusted_code.stderr`, cut to its first lines per error):
  ```
  error: used the `#[trusted]` attribute
   --> trusted_code.rs:6:1
  …
  error: used the `#[trusted]` attribute
    --> trusted_code.rs:12:1
  ```
- Every trusted thing in the crate is then listed, and each one is a choice made on purpose.

*Voiceover (recorded, F14, 26.32 s; cues s1 12.64 · s2 16.72):*
> So how do you keep trust under control? First, know where it is. Creu-zoh has a lint for exactly this, called trusted code. It's off by default. Deny it at the top of your crate, {s1} and every trusted attribute becomes an error, with its location. {s2} Where you really mean it, allow the lint on that one item. Now every trusted thing in the crate is listed, and each one is a choice someone made on purpose.

*Animation, slide S5-1 · Find every one*
- The lint test's code sets in on the left without its first line. On "lint" (6.08 s) a tag `creusot::trusted_code`; on "default." (10.20 s) a dim tag *allowed by default*. On "Deny" (10.96 s) `#![deny(creusot::trusted_code)]` types itself into the top line.
- **`fisheye`, the video's only one.** s1 (12.64 s): **the device: a convex checkpoint mirror.** On "every" (12.88 s) a round convex mirror swings out from the right edge (*illustration*), and the whole file is seen in it at once, bulged, every `#[trusted]` lit red in the reflection, for about 3 s. On "error," (14.72 s) the committed `.stderr` lines print in a terminal under the mirror, both errors; on "location." (15.80 s) `trusted_code.rs:6:1` and `trusted_code.rs:12:1` light gold, and red boxes land on lines 6 and 12 of the code. The mirror's bulge has relaxed by then.
- s2 (16.72 s): on "allow" (18.24 s) `#[allow(creusot::trusted_code)]` lights green above `bar`; on "item." (19.68 s) `bar`'s `#[trusted] // Should not get flagged` lights with it, no red box.
- On "listed," (22.48 s) a manifest builds beside the code, one row per trusted item: `foo` *error*, `is_two` *error*, `bar` *allowed*. On "purpose." (25.52 s) a ruled signature line draws under the `bar` row, *allowed on purpose*.

**S5.2: Thin, and tested**
- Second, keep each trusted piece thin. Creusot's own library does: its `thread::spawn` is trusted, but the body is one line around the standard one, and the contract does the real work (`creusot-std`, contract cut to "…"):
  ```rust
  #[requires(…)]
  #[ensures(…)]
  #[trusted]
  pub fn spawn<F, T>(f: F) -> JoinHandle<T>
  where
      F: FnOnce(Ghost<Tokens>) -> T + Send + 'static,
      T: Send + 'static,
  {
      ::std::thread::spawn(|| f(Tokens::new()))
  }
  ```
- Third, test it. A trusted function is still ordinary Rust, so a unit test can check its promise (*for example*, not in the test suite; not run):
  ```rust
  #[test]
  fn lie_keeps_its_promise() {
      assert_eq!(lie(), 10);
  }
  ```
  It fails at once: `left: 5`, `right: 10` (*sketch*).
- Your proofs also rest on the library's trusted parts, as well as your own.

*Voiceover (recorded, F15, 31.12 s; cues s1 16.72 · s2 26.32):*
> Second, keep each trusted piece thin. Creu-zoh's own library does this. Its version of thread spawn is trusted, but the body is a single line around the standard one, and the contract does the real work. There's little to read, and little to get wrong. {s1} Third, test it. A trusted function is still ordinary Rust, so a unit test can check its promise. This one catches lie straight away. {s2} And remember that your proofs rest on the library's trusted parts, as well as your own.

*Animation, slide S5-2 · Thin, and tested*
- **The device: the no-man's-land between two fences, kept narrow.** On "thin." (2.56 s) two fences draw across the left half (*illustration*): a lilac one above, *the contract*, and a slate one below, *std*; the strip of ground between them is orange, *trusted*. On "library" (4.48 s) a tag *creusot-std*. On "spawn" (6.80 s) the code sets in across the strip, contract above, body below. On "single" (9.20 s) the fences close in until the strip is one line high, around `::std::thread::spawn(|| f(Tokens::new()))`. On "contract" (11.60 s) the `#[requires(…)]` and `#[ensures(…)]` lines light lilac. On "read," (14.32 s) a ruler beside the strip reads *1 line*.
- s1 (16.72 s): **callback, S1-1's diplomatic pouch**, now holding `lie`'s body, sets in on the right with its sealed statement `result == 10u32`. On "test" (17.60 s) the test card sets beside it, *for example*. On "ordinary" (20.08 s) the pouch's tag changes from *not opened* to *still ordinary Rust*. On "check" (22.56 s) the test pulls the drawstring: a spot check. On "catches" (24.40 s) a white chip `5` comes out of the pouch and the panic lines print red, `left: 5` / `right: 10`, *sketch*.
- s2 (26.32 s): on "rest" (27.92 s) the camera tilts down: your checked code is a slab resting on a foundation course of bricks labelled *creusot-std*. On "trusted" (28.96 s) a few bricks glow orange, `spawn` among them; on "own." (30.56 s) your own pouch on the slab glows orange too.

---

## S6. Outro (~0.3 min)

**S6.1: What a tick means**
- A green tick always comes with a condition: *if everything trusted is right, then the rest is right.*
- Keep the trusted part small · list it with the lint · test it · read it twice.
- **Taken on Trust**: but only where you chose.

*Voiceover (recorded, F16, 17.2 s; cues s1 8.16 · s2 13.92):*
> So a green tick always comes with a condition. It says: if everything trusted is right, then the rest is right. {s1} Keep the trusted part small, list it with the lint, test it, and read it twice. {s2} Taken on trust, but only where you chose.

*Animation, slide S6-1 · What a tick means*
- **The device: a tick with conditions of entry, endorsed in the passport.** On "tick" (0.80 s) a large green ✓ draws itself; on "condition." (2.60 s) a small asterisk attaches to it. On "if" (4.32 s) **callback, S0-2's passport** opens under it to an endorsements page; on "everything" (4.56 s) the condition is written in orange, *valid if everything trusted is right*, and on "rest" (6.72 s) the second line in green, *then the rest is right*.
- s1 (8.16 s): four entry stamps land on the page, one per habit, as each is said: on "small," (9.36 s) *keep it small*, on "lint," (10.88 s) *list it: the lint*, on "test" (11.68 s) *test it*, on "twice." (12.88 s) *read it twice*.
- s2 (13.92 s): on "Taken" (13.92 s) the passport closes and **Taken on Trust** sets on its cover. On "chose." (16.40 s) behind it, **callback, S0-1's border**: one barrier in the long line has an orange arm, raised; every other arm stays down.

---

## Appendix A: Facts and corrections

From the old outline's Check notes and the source files they cite (Creusot commit 4e12205; a later read-only checkout was also read and agrees on every line shown). Nothing was built or run. The points that bear on screen:
1. **What trusted means (the page's wording made precise).** The page says trusted "lets Creusot trust the implementation and specs". Precisely: `should_translate` returns false for a trusted item, so it gets no module and no goals; its contract is assumed by everything that uses it; callers still prove its `requires` (S1.1, S1.2). The macro adds `#[creusot::decl::trusted]` (and `#[allow(creusot::experimental)]`).
2. **Contractless external functions.** A function from a crate not compiled by Creusot, with no contract, gets `requires(false)` (`ContractSource::ExternNoSpec` in `specification.rs`), and the `contractless_external_function` lint says "calling external function `{name}` with no contract will yield an impossible precondition" (`lints.rs`). S0.1's `answer`/`other_crate::oracle` is an illustration (*for example*); the message is real with `oracle` filled in; the terminal around it is a sketch.
3. **The Coma excerpt (S1.2)** is the committed `trusted.coma`'s `module M_victim_of_lie`, trimmed: `use` lines, `meta` lines and attribute labels other than `[@expl:lie ensures]` are dropped (a later checkout's file also carries `[@stop_split]` on the `ensures` line), and `victim_of_lie`'s body is cut to "…". Labelled *trimmed from the generated Coma*.
4. **Trust is inherited** from a trusted parent module, function or closure (`is_trusted_item`; changelog: "placing it on a module marks all contained functions as trusted"). S2.1's `mod foo` is from `trusted.rs`, trimmed: its `use creusot_std::prelude::*;` lines and the two `#[ensures(false)]` attributes are dropped there and shown in S3.2.
5. **A trusted logic function's `ensures` is an unproved axiom.** It becomes the axiom `<name>_spec` (`spec_axioms` in `backend/logic.rs`), normally proved in the function's own module; trusted, that module is never made. `View for Duration` in `creusot-std` (`std/time.rs`), shown whole.
6. **`#[trusted] proof_assert!` is an assumption** (`check: !assertion.is_trusted, assume: true`). `assume` is from the test suite (`syntax/05_annotations.rs`).
7. **The lie pair** (`lie`, `victim_of_lie`) and `innocent_victim` with `mod foo` are in `tests/should_succeed/specification/trusted.rs`. In the file, `my_unverified_code` is trusted because `mod foo` is; S3.2 shows it inside its module rather than with `#[trusted]` on the function as the old deck drew it.
8. **Trusted traits** (the page's TODO). A `#[trusted]` trait (in `creusot-std`, `Objective`) requires every impl to be `#[trusted]`; `Send` and `Sync` are treated the same. Messages from `validate/traits.rs`: "Expected implementation of trait `{}` for `{}` to be marked as `#[trusted]`" and "Cannot have trusted implementation of untrusted trait `{}`" (filled in for `Send`/`S`; the second shown cut before its trait name). `bug/2080.rs` shown whole. `Objective` is not named on screen; the voice says "any trait you mark trusted yourself".
9. **Narrow forms.** `#[trusted(terminates)]` disables termination checking but allows calls from `#[check(terminates)]` functions; the item is *not* a trusted item, so its contract is still proved (pause 2). `#[trusted(ghost)]` is the same for ghost code. Neither is allowed on logic functions. `#[trusted(positive(T))]` is for types; the real `Rose` declaration combines it: `#[trusted(terminates, positive(T))] pub struct Rose<T>(T, Vec<Rose<T>>);`. `rose` and its caller `carnation` are from `trusted.rs`.
10. **The `trusted_code` lint** is allowed by default; `#![deny(creusot::trusted_code)]` makes each use an error, `#[allow(creusot::trusted_code)]` on an item accepts it. The code is `should_fail/lints/trusted_code.rs` without its `extern crate`/`use` lines; the output is its committed `.stderr`, cut to each error's first two lines (the old deck drew it as a sketch; the committed file makes it real, Appendix D). Line numbers 6 and 12 refer to the full file.
11. **`thread::spawn`** in `creusot-std` (`std/thread.rs`): `#[trusted]`, with a one-line body `::std::thread::spawn(|| f(Tokens::new()))`; its long `requires`/`ensures` are cut to `…` on screen.
12. **The unit test** (S5.2) is not in the source; it is the old deck's example, labelled *for example*, never run. The panic lines are drawn as Rust prints an `assert_eq!` failure (`left: 5`, `right: 10`), labelled *sketch*.
13. **Illustrations, labelled on screen where they could be mistaken for data:** the border, barriers, lanes and call token, the blurred crate interior (S0-1); the pass card and the passport (S0-2, S6-1); the pouch, the booth's lamp and the caller card (S1-1, S5-2); the value ruler and the row of booths (S1-2); the pennants, the embassy compound, the closure room and the file plot (S2-1); the certified copies and the embossed plate (S2-2); the road, checkpoint, lectern, argument chips and drawers (S2-3); the shutter, the value chip, the thread and the frayed card (S3-1); the goal-slip queue `1 == 2`, `false` (S3-2); the road and stain, the border posts and circulars (S3-3); the threads as territories, the visa forms and the rules board (S4-1); the monitor bank, its three labels and the dial (S4-2); the split papers (S4-3); the convex mirror and the manifest (S5-1); the fences, the strip, the ruler and the foundation bricks (S5-2).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used (`tools/gen-narr.mjs`, `SPOKEN`, and `narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| Creusot | "Creu-zoh" | F01, F03, F04, F06, F07, F08, F11, F12, F14, F15 |
| `#[trusted]` | "hash trusted" once, then "trusted" | F03; throughout |
| `proof_assert!` | "proof assert" | F07 |
| `#[trusted(terminates)]`, `#[check(terminates)]` | "trusted terminates", "check terminates" | F12, F13 |
| `creusot::trusted_code` | "trusted code" | F14 |
| `thread::spawn` | "thread spawn" | F15 |
| `innocent_victim` | "innocent victim" | F09 |
| `the_answer`'s 42; 10; 5 | "forty-two", "ten", "five" | F03; F04, F08, F09 |
| `Send`, `Sync`, `impl` | "Send", "Sync", "impl" | F11 |
| Coma, `any` | "Coma", "any" | F04 |

The `SPOKEN` table also maps `i64` to "i-sixty-four"; no frame of this video uses it. Seq, snoc and other Creusot spoken forms do not occur here.

## Appendix C: Build plan

A Remotion project in `products/taken-on-trust/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from `products/verified-rust/kit/remotion`: `package.json`, the Remotion config, `src/kit.tsx` (palette, `CodeCard` with gutter bars, `Term`, `Mark`), `src/lib.tsx`, `src/chrome.tsx` (title, captions, countdown ring), `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx`/`Root.tsx`/`index.ts` as the frame, and `tools/` (timing, stills, frame, sheet, meta). Do not copy its scenes or `verus.tsx`. **Recolour to the Creusot palette** (Visual language): `#16181d` ground, `#ebe7e0` text, `#8b919c` dim, blue `#6aa9ff` Rust, lilac `#b39dff` contracts, teal `#5ec4b6` ghost/`any`, slate `#9aa3b5` provers, green `#5fd99a`, red `#ff6b6b`, orange `#e08a5b` trusted, gold `#ffbf5e` highlights and the border. Write a `motifs.tsx` for the recurring elements: the border (dashed line, barrier arms, orange arm), the inspection booth (tray, slips, ✓/✗ return, lamp, shutter), the sworn statement card with its wax seal, and the countdown ring if the kit's does not fit.
2. **Audio.** Copy `deck/audio/F01.mp3 … F16.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 16 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F16`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between one voice's end and the next one's start (no end holds). The `secF` time keys address each step by a cue name (`'s2'`) or a recorded time key (`'34.2s'`, the word's start as written in this outline); a helper `at('axiom', 34.20)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
4. **Pauses.** F09 has one gap at 8.594 s (3.997 s) and F13 one at 7.706 s (3.997 s). The countdown ring runs exactly over each gap; everything else in those scenes is frozen for its duration, and nothing else is drawn in the top-right corner while the ring is up.
5. **Heavy effects** (`@remotion/effects/<name>`, applied to DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`, each gated to its window): `lens-blur` (S0-1, 7.44–11.44 s, on the `other_crate` interior only), `bevel-alpha` (S2-2, 34.20 s to about 36.7 s, on the lifted `ensures` plate only), `roughen-edges` (S3-1, 25.84 s to about 28.3 s, on `lie`'s statement card only; the frayed edge is then held as a static drawing), `tv-signal-off` (S4-2, 0.88 s to about 2.4 s, on the monitor bank), `fisheye` (S5-1, 12.88 s to about 15.8 s, inside the mirror's circle only). **Their parameters are unchecked;** read each `.d.ts` before building and test each on a full-size still before building the scene round it. `bevel-alpha` works from the alpha channel: render the plate's text on a transparent layer. `tv-signal-off` is a progress-driven transition: drive its progress from the frame, and restore the bank with a plain fade, not by running it backwards.
6. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line, no stamp as more than one slide's idea, every *illustration*/*sketch*/*for example* label present); then render to `out/taken-on-trust.mp4` (1920×1080), with chapters and captions from `tools/meta`. Expected length about 7:37.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
8. **Build deviations (Remotion storyboard, 2026-12-10).** Scenes are in `video/src/scenes/s0–s6.tsx`, this video's motifs in `video/src/motifs.tsx`; the shared kit is unchanged.
   - `tv-signal-off` (S4-2) is not a collapse transition: its one parameter, `amount`, blends the picture with SMPTE colour bars. It runs on each monitor screen from "switches" (0.88 s) for 1.5 s as the signal-lost test card; the squeeze to a bright line and the go-dark are plain CSS (`scaleY`, brightness, fade) inside the same window. The restore on "narrower" is a plain fade, as planned.
   - `lens-blur` (S0-1), `bevel-alpha` (S2-2) and `roughen-edges` (S3-1) hold their end state with plain CSS after their windows: a CSS blur on the crate interior, an inset-shadow relief on the plate, and a jagged `clip-path` on `lie`'s card with the seal drawn cracked. `bevel-alpha` runs on two layers (the plate and, separately, its lettering) so both the plate's edge and the text are raised. `fisheye` runs as planned, inside the round mirror, its field of view rising and relaxing over about 3 s.
   - S1-1: the `result == 42` chip reaches the caller on "forty-two,"; on "free." it is marked *for free* rather than passing a second time.
   - S2-3: the three argument chips queue under the declaration; the first rolls into the blank on "Whatever", and from "promises" each in turn leaves for the caller's road while the next rolls in.
   - S4-2: `carnation` and `rose` set in together on "check" (16.40 s), so the call arrow on "call" has a target; on "Rose," `rose`'s header line lights.
   - S3-2's headline reads *What follows from false?* (no "Pause:"). The barriers are swing barriers seen from above (the arm swings up along the border to open).

## Appendix D: Decisions

- **Title.** *Taken on Trust*, kept: the recorded voice closes on it (F16, "Taken on trust, but only where you chose"). The old outline's alternatives (*Believe This Contract*, *The Trusted Few*) are dropped; "(working title)" is gone.
- **Recorded lines that break a rule:** none. The voice never names the guide, a section or another video. F02's "We'll see what it does…" refers only to this video. F14's "a choice someone made on purpose" names no one. "Creu-zoh's own library" and "Creu-zoh's own tests" (F06, F07, F08, F15) point at real code shown on screen, not at documentation.
- **On screen versus the old reveal.js deck:**
  - Trusted code was blue in the old deck, the same colour as ordinary Rust; here it is orange throughout (gutter bars, seals, the pouch, the orange barrier), so the two never share a colour.
  - The old deck's road-map title card (four numbered stops joined by arrows) becomes a passport turned page by page (S0-2), with no series line.
  - The old goal "tickets" become goal slips in the inspection booth's tray (recurring element 2); the old "module M_lie · never generated" card becomes an empty plot in a row of booths (S1-2).
  - S3.2's card showed `#[trusted] #[ensures(false)] pub fn my_unverified_code()`; in the file the function is trusted through `mod foo`, so the slide shows it inside its module (Appendix A.7).
  - S5.1's lint output was a sketch in the old deck; the test suite's committed `.stderr` holds the exact lines, so they are shown as real output (both errors, 6:1 and 12:1), and the code panel shows `is_two` as well, so the second error has its line.
  - S4.2 shows `carnation`, `rose`'s real `#[check(terminates)]` caller, and the real `Rose` declaration for `positive(T)`; the old deck had only labels.
  - S2.1 shows `mod foo` trimmed as the old deck did (no `use` lines, no `#[ensures(false)]`), so the `false` promises first appear in S3.2, where the question needs them.
- **The old outline's open decisions:**
  - *Title:* settled above.
  - *Whether to show the Coma black box at all:* shown (S1.2), trimmed and labelled, because the recorded voice reads it ("In its place is any").
  - *Whether `trusted(ghost)` deserves more than a mention:* no. The voice gives it one clause (F12, "a matching form for ghost code"), and the screen gives it one tag on the ghost monitor; ghost code itself is not explained.
- **Heavy effects.** The five allotted effects are used once each. `lens-blur` and `fisheye` have each been used in a few earlier videos, but here each carries a meaning of its own: what Creusot can't see across the border, and the checkpoint mirror that shows every trusted item. `tv-signal-off` is the single "switch off" beat; restoring the monitors and dimming one monitor are plain fades.
- **Stamps.** The passport's entry stamps (S6-1) mark habits, not verdicts. A ✓ from the booth is how results arrive; "every goal passes" is the main idea of S3-2 only.

## Appendix E: Coverage

| Frame | Slide | Old outline beat | Source |
|---|---|---|---|
| F01 | S0.1 | 1 Cold open | context; `specification.rs`, `lints.rs` |
| F02 | S0.2 | 1 Cold open | — |
| F03 | S1.1 | 2 What `#[trusted]` does | p. 39 (the example); the macro, `should_translate` |
| F04 | S1.2 | 2 What `#[trusted]` does | `trusted.coma` |
| F05 | S2.1 | 3 Where it can go | `is_trusted_item`, `trusted.rs` |
| F06 | S2.2 | 3 Where it can go | `spec_axioms`, `creusot-std` `std/time.rs` |
| F07 | S2.3 | 3 Where it can go | `proof_assert!` handling, `syntax/05_annotations.rs` |
| F08 | S3.1 | 4 How a lie spreads | `trusted.rs` |
| F09 | S3.2 | 4 How a lie spreads (pause beat 1) | `trusted.rs` |
| F10 | S3.3 | 4 How a lie spreads | `spec_axioms` |
| F11 | S4.1 | 5 Narrower trust | p. 39 ("TODO: trusted traits"); `validate/traits.rs`, `bug/2080.rs` |
| F12 | S4.2 | 5 Narrower trust | `trusted.rs` (`Rose`, `rose`, `carnation`) |
| F13 | S4.3 | 5 Narrower trust (pause beat 2) | `trusted.rs` |
| F14 | S5.1 | 6 Keeping it small | `should_fail/lints/trusted_code.rs`, `.stderr` |
| F15 | S5.2 | 6 Keeping it small | `creusot-std` `std/thread.rs` |
| F16 | S6.1 | 6 Keeping it small, and outro | — |

The guide's own material is one page (p. 39); everything else comes from the source, as the old outline set out. Not used, as in the old outline: the `creusot-std` doc comment ("this is too hard to prove :(", "trusted computing base"), which the voice paraphrases but the screen doesn't quote; `call_external` and `xray` in `trusted.rs`.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the border, the inspection booth, the sworn statement and its seal, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a call token held at a barrier; a foreign crate out of focus; a line of shut barriers, one with an orange arm | `lensBlur` |
| S0-2 | a pass card that lifts the orange arm; a passport turned page by page for four stops | — |
| S1-1 | a diplomatic pouch crossing unopened, its sworn statement sealed and believed | — |
| S1-2 | a body-shaped hole filled by `any`; a value ruler draining to one tick; an empty plot in a row of booths | — |
| S2-1 | an embassy compound: the flag at the gate, the wall moved out to the file's edge | — |
| S2-2 | certified copies of a notarised original; the `ensures` embossed as a plate | `bevelAlpha` |
| S2-3 | a road checkpoint swapped for a sworn declaration at a lectern; argument chips through its blank | — |
| S3-1 | a sealed statement carried as evidence; a real run's `5`; the statement fraying as a forgery | `roughenEdges` |
| S3-2 | a blanket pass: the goal queue waved through the booth after `false` (pause ring) | — |
| S3-3 | a stain running downstream from one call; a circular pinned at every border post | — |
| S4-1 | an exit visa to another thread: refused unsealed, granted sealed; a rules board | — |
| S4-2 | a bank of checkpoint monitors switched off at once, then one dimmed by a dial | `tvSignalOff` |
| S4-3 | a traveller's papers split: the termination sheet waved through, the statement inspected (pause ring) | — |
| S5-1 | a convex checkpoint mirror showing the whole crate; a manifest with a signature line | `fisheye` |
| S5-2 | the no-man's-land between two fences narrowed to one line; the pouch opened by a test (callback S1-1); foundation bricks | — |
| S6-1 | a tick with conditions of entry on a passport's endorsements page, four habit stamps (callbacks S0-2, S0-1) | — |
