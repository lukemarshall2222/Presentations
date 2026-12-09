# Switch It Off
### Proof coverage for Verus: which parts of a verified crate its proofs actually use
*An explainer for `verus-cov`, the proof-coverage tool in `../Kiro-experimentation/proof-coverage`.*

**Material read (2026-12-09), at commit 58ced670, the last proof-coverage commit:**
- the user documentation and tutorial;
- the two architecture documents (static structure, and run-time behaviour);
- the seven measurement spikes and the dated decision log;
- the Kiro spec (28 requirements, the design, the tasks);
- the READMEs of the editor extension, the overhead benchmark, the fork-per-check solver helper, and the Verus patch and its porting notes;
- the tutorial crate.

The tutorial crate was run again on a scratch copy with the release build. The run reproduced the documented output exactly. Its numbers below come from that run.

A rendered video (Remotion) with ElevenLabs voiceover: Clyde, eleven_multilingual_v2 for experiments, eleven_v4 for the final.
- **It is standalone.** It assumes no earlier video, including the earlier deck on this tool. Verus, SMT and unsat cores are introduced in a line or two where they are needed.
- **It never points at its source.** The screen and the voiceover never say "the README", "the docs", "the spec", "Requirement 27", "the decision log" or "spike 3". Tags like *[README: Tutorial]* are production notes only. The tool's own names (`verus-cov`, `cargo verus-cov`, the status names, the option names) are used, because they are what a viewer would type and read.
- **Real crates stay anonymous.** The material names its large test crates only by role and size: "a 20,000-line kernel crate", "a 10,000-line crate of its logic", "a timing analyzer". The video does the same.
- **Every number has a source.** Tutorial numbers are from the run. Everything else is quoted from the material, with its date where the material gives one (Appendix A).
- **Short gaps between scenes:** about 0.6 s, with no end holds. There are **three pause-and-try beats** (S4.2, S7.3 and S9.3), each with the 4-second countdown ring.
- **One animation per slide, written under its beat, and no device twice.** The rules:
  - Each animation shows the idea the narration is on: which switch is off, which check backs a status, which goal relies on what. None is decoration.
  - Every value on screen comes from the tutorial run's report or is quoted from the material. Values made up for a demonstration (the A–E switches, the A/B pair, the 32-switch group row, the `clamp` probe inputs, a failing CI run) are labelled *illustration* or *for example* on screen (Appendix A.14).
  - Restraint: at most one moving idea per slide, moving only while the narration is on it. No motion runs during a countdown, and no answer shows before the ring ends.
  - The exceptions to "no device twice" are the four recurring elements below and one callback: S15-1 returns to the gutter switches of S5-1.
  - **Not repeated from earlier videos either.** Eight heavier effects, once each, each tied to a meaning. None of them has been used in any earlier Remotion video in this folder (checked against every earlier outline on 2026-12-09):
    - `radialProgressiveBlur`: the result in focus, what it stood on blurred (S0-1);
    - `invert`: a goal flipped to its negation (S1-2);
    - `bevelAlpha`: the switches raised out of the gutter (S5-1);
    - `colorKey`: every switched hypothesis keyed out, the background left standing (S5-2);
    - `grayscale`: a body Verus never looks at (S9-4);
    - `fractalNoise`: counts that jitter while checks share a session, on its own background layer, because it generates a pattern rather than filtering one (S13-3);
    - `noiseDisplacement`: highlights drifting off text saved mid-run, the one fault beat (S14-1);
    - `linearProgressivePixelate`: goals that leave the tool's view (S14-2).
  - Devices from the earlier deck on this tool (a *VERIFIED* stamp, rows of status chips, a "the question" SMT panel) are not reused, and neither are signature devices of earlier videos (staircases, shelves, conveyors, glowing outliers, the line-to-curve morph).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `@remotion/paths`).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~23 min (16 sections, 47 beats). The cuts in Appendix D bring it to about 20. |
| **Assumed audience** | A Rust programmer who has seen a verifier, or is willing to meet one for a minute: knows what a precondition and a postcondition are, has used test coverage. No SMT background, and no Verus beyond what S1 shows. |
| **Thesis** | A crate that verifies tells you every proof went through. It does not tell you what the proofs leaned on. `verus-cov` finds out by turning each statement's and clause's assumptions into an on/off **switch** inside the SMT queries Verus sends to Z3. For each goal it asks Z3 which switches the proof used, confirms that answer, and then switches the used ones off one at a time. What a proof never needed is **unused** or **redundant**, backed by a recorded Z3 run that proved the goal without it. What it needed is **necessary**, or **assumed necessary** when Z3 can't say. Spec goals and safety goals are kept apart. On top of that, the tool flags proofs that hold vacuously, lists the trusted base, and separates what a proof uses from what it truly cannot do without. Statuses also work across a whole Cargo workspace, and the runs are reproducible enough for CI. |
| **One-line answer** | Switch each piece of a proof off and ask Z3 again: whatever the goal still proves without was never pulling its weight. |

**Terminology (say each once, when it first appears):**
- **Verus:** a verifier for Rust. Specifications (`requires`, `ensures`), loop `invariant`s, `decreases` clauses, asserts and lemmas are written beside the code and checked, then erased.
- **Z3 / SMT solver:** the program Verus asks to prove each goal.
- **Goal (proof obligation):** one thing Z3 must prove: a postcondition, an assert, a loop invariant, a called function's `requires`, or a safety check (overflow, division by zero, index bounds, termination).
- **Query:** what Verus sends Z3 for a goal: background facts, hypotheses, and the negated goal. **Unsat** means the negation is impossible, so the goal is proved.
- **Element:** one statement, or one `requires`, `ensures`, `invariant` or `decreases` clause.
- **Label (switch):** a fresh Boolean that guards an element's hypotheses in a query. On, they hold; off, they say nothing.
- **Unsat core:** the labels Z3 reports it used to get unsat.
- **Spec / safety goals:** goals from your specifications / overflow, division, bounds and termination goals.
- **Statuses:** `necessary`, `redundant`, `unused`, `assumed_necessary`, `trusted`, `not_verified`.
- **Trusted base:** what Verus takes on faith: `assume`, `admit`, and the specs of `external_body` functions.
- **Vacuous proof:** a proof that holds for a reason that has nothing to do with the code, such as contradictory preconditions.
- **Resource limit (rlimit):** Z3's own deterministic count of work, used instead of a timeout.

### Notation on screen
- **Rust and Verus code** is shown in mono exactly as in the tutorial crate, with its line numbers. The line numbers matter, because the findings name them.
- **SMT** is shown only in small fragments, such as `(=> L h)`, `check-sat-assuming`, and labels like `cov%…`. It is never shown as whole queries.
- **Terminal output** is shown as the tool prints it, trimmed to the lines the beat is about.
- **Status names** are in mono and keep one colour each wherever they appear (colours are set in the animation pass).
- **Never more than ~4 lines of text** on screen besides a code panel, a terminal or a table. Lists build one item at a time.

### Visual language
- **Canvas:** a dark background and rounded cards. Figtree for prose; JetBrains Mono, with ligatures off, for code, SMT and terminal text.
- **Colours carry meaning.** Every element keeps its colour wherever it appears:
  - switches (labels): gold when on, dark when off;
  - the statuses:
    - `necessary` green;
    - `redundant` rose;
    - `unused` slate;
    - `assumed_necessary` amber;
    - `trusted` orange, with a padlock;
    - `not_verified` red hatching;
  - categories: spec teal, safety violet;
  - Z3: a blue box; Verus: off-white.
- **The editor slide (S12-4)** shows the extension's own colours (red, orange, grey). It is captioned, because they differ from the statuses' colours above.

### Recurring elements
1. **The gutter switches.** A small toggle beside each element's line in the code card, on in gold or off in dark. Built in S5-1, used for every check in S6, and returned to in S15-1.
2. **The twin pips.** Two small circles at the end of an element's row, spec (teal) on the left and safety (violet) on the right, each filled with the element's status colour for that category. Introduced in S2-2; used in S4-2, S7-1 and S9-3.
3. **The tutorial code card.** One card, one position (the left half), with real line numbers. Every finding in S4 and S9 is shown on it.
4. **The Z3 box.** One blue box on the right that every check enters and every answer (`unsat`, `sat`, `incomplete`, `unknown`) comes out of.

### Running examples
- **The tutorial crate** (97 lines, 9 functions, 32 elements). Each function shows one kind of finding:
  - `square`: an `assert` nothing needs, and a lemma call that is needed;
  - `clamp`: a `requires` the body does not need;
  - `count_up`: one invariant needed, one adding nothing, and a `decreases` needed only for safety;
  - `next`: an `ensures` that follows from the `requires` alone;
  - `impossible`: contradictory `requires`;
  - `increment_unchecked`: an `assume`;
  - `read_sensor`: an `external_body`;
  - `log_value`: exec code with no `ensures`.
- **The tutorial run:**
  - 18 goals: 7 postconditions, 4 loop invariants, 1 assert, 1 callee precondition, 4 overflow checks, 1 termination check;
  - 70 Z3 checks: 18 initial, 18 confirmation, 29 shrink, 5 precondition;
  - spec coverage 58.62% (necessary 17, unused 12, trusted 2, not verified 1);
  - safety coverage 20.69% (necessary 6, unused 23);
  - 4 vacuity warnings;
  - about 1.2 s.
- **`square`'s postcondition, one goal start to finish:**
  - 7 switches in its query;
  - the initial check is unsat, using 24,385 resource units, with a core of 3 switches: the lemma's `ensures` (line 13), the lemma call (line 24) and `v * v` (line 27);
  - the confirmation check with only those 3 on is unsat (24,376 units, under a limit of 73,155 = 3 × the baseline);
  - each of the three shrink checks comes back `incomplete`, so all three are `necessary`;
  - the other four (the `requires` on line 19, the `assert` on line 26, `square`'s own `ensures` on line 21, and `read_sensor`'s `ensures` on line 88) are `unused`, backed by the confirmation check.
- **The kernel crate:** about 20,000 lines; 3,436 goals; Verus about 3 min; `verus-cov` about 20 min. It is the material's main large-crate measurement.

### Pause beats (4 s countdown ring each)
1. **S4.2, `count_up`.** The loop has `invariant i <= n, i >= 0` and `decreases n - i`. Which of the three does the postcondition `r == n` need, and which does the safety side need? *(`i <= n` is needed for the spec. `i >= 0` is needed by neither: a `u32` is never negative. `decreases` is unused for spec but necessary for safety: it proves the loop ends.)*
2. **S7.3, the ratio.** Spec counts are: necessary 17, redundant 0, assumed necessary 0, unused 12, trusted 2, not verified 1. What is spec coverage? *(17 / 29 = 58.62%. Trusted and not-verified elements are left out.)*
3. **S9.3, `next`.** It has `requires x < 5`, `ensures x < 10`, and body `x + 1`. What does the tool say about this `ensures`? *(It is body-independent, with detail `requires_only`: it follows from the `requires` alone. The body `x + 1` is unused for spec, and no specification describes what `next` returns.)*

---

## S0. Cold open (~1.0 min) *[README: opening]*

**S0.1: All green**
- A Verus crate verifies: every goal proved, nothing failed.
- That says the proofs went through. It does not say which parts of the code and the proof text they actually stood on.

*Animation, slide S0-1 · All green*
- A terminal prints the real verdict for the tutorial crate: `verification results:: 9 verified, 0 errors`. The green line holds sharp focus.
- Behind it, the code card is out of focus, and the blur grows toward the edges (`radialProgressiveBlur`, its only use): the result is clear, what it stood on is not.
- On "which parts", the sharp circle widens slowly over the code, without reaching the edges.

**S0.2: Two kinds of coverage**
- Test coverage asks: which code did the tests run? Proof coverage asks: which code did the proofs use?
- A part no proof uses is one of three things:
  - dead proof text you can delete;
  - code your specifications do not describe;
  - a sign that a specification is weaker than you meant.

*Animation, slide S0-2 · Two kinds of coverage*
- Two copies of one small function, side by side.
- Left, *tests*: a highlighter runs down the lines a test executed.
- Right, *proofs*: from the `ensures` line, thin threads reach back to the lines the proof used, and the lines they touch light.
- Then the right side's untouched lines lift out, one by one, and drop into three labelled trays: *delete it*, *no spec describes it*, *spec weaker than meant*. The lines are drawn generically and labelled as an illustration.

## S1. Verus in one minute (~1.3 min) *[README: opening; requirements glossary]*

**S1.1: Code with its proof beside it**
- Verus checks Rust code against its specifications.
- `square` from the tutorial shows each piece once:
  - `requires v < 10` and `ensures r < 100`;
  - a `proof { lemma_square_bound(v); }` block;
  - an `assert(v < 20)`;
  - the body `v * v`.
- Loops add `invariant` and `decreases` clauses.

*Animation, slide S1-1 · Code with its proof beside it*
- The `square` card builds on two planes, with a slight CSS 3D tilt.
- First the plain Rust: the signature and `v * v`.
- Then a second plane slides in from behind, tinted lilac, carrying the ghost code: `requires`, `ensures`, the `proof` block and the `assert`. Each is named as it lands.
- At "checked, then erased", a tick runs down the ghost plane and the plane slides back and vanishes, leaving plain Rust.

**S1.2: Goals and queries**
- Verus turns each function into **goals**: the postcondition, each assert, each invariant, the `requires` of each call, and the safety checks (overflow, division by zero, index bounds, termination).
- Each goal goes to the SMT solver **Z3** as a query: background facts, the hypotheses from the code, and the goal negated. If Z3 says **unsat**, the negation is impossible and the goal is proved.

*Animation, slide S1-2 · Goals and queries*
- Small flags pop up on `square`'s four goal lines: the postcondition (21), the lemma call's `requires` (24), the assert (26) and the overflow check of `v * v` (27). The flag colour is the category's (teal spec, violet safety).
- The postcondition's flag flies into a query card with three compartments: background, hypotheses, goal.
- The goal card flips to its negation, `not (r < 100)`, with one `invert` flash (its only use).
- A Z3 box answers `unsat`, and the flag on line 21 turns to *proved*.

**S1.3: What a query is made of**
- The hypotheses come from your source: a `requires`, an earlier statement's effect, a lemma's `ensures`, an invariant.
- The background facts come from Verus itself: types, the standard library's definitions.
- Proof coverage is about the first kind. Which of *your* elements did each "unsat" depend on?

*Animation, slide S1-3 · What a query is made of*
- The query card's hypotheses compartment fans out into cards: `v < 10`, the lemma's `v * v < 100`, `r == v * v`. Each card draws a leader line back to its source line in the code card.
- The background compartment fans out too (types, library definitions), with no leader lines: they come from nowhere in the file.
- A dashed outline closes around the cards with leader lines: *what we measure*.

## S2. Elements, goals and two categories (~1.4 min) *[README: opening, "What it finds"; requirements: Source_Element]*

**S2.1: Six kinds of element**
- An element is one statement or one clause:
  - an exec statement;
  - a proof statement (an assert, a lemma call);
  - a `requires`, `ensures`, `invariant` or `decreases` clause.
- Each clause of a comma-separated list is its own element.
- The tutorial crate has 32.

*Animation, slide S2-1 · Six kinds of element*
- The whole tutorial card, at reading size.
- A bracket sweep runs down the margin: each element gets a bracket and a small kind glyph, one shape per kind, with a legend of six building on the right.
- On `invariant i <= n, i >= 0,` one bracket splits into two at the comma.
- A counter in the corner ticks with the sweep and stops at **32**.

**S2.2: Spec and safety**
- Goals fall into two categories:
  - **spec** goals come from your specifications: postconditions, asserts, loop invariants, callees' `requires`;
  - **safety** goals are overflow, division by zero, bounds and termination.
- Every element gets a result in each category separately. A statement needed only to rule out an overflow does not count as support for your specification.

*Animation, slide S2-2 · Spec and safety*
- Introduces **the twin pips** (recurring element 2): every element row grows two small empty circles, spec (teal) on the left and safety (violet) on the right.
- Goal names fall into two piles by colour: postcondition, assert, invariant, callee `requires` on the teal side; overflow, division, bounds, termination on the violet side.
- On "needed only to rule out an overflow", one row's safety pip fills while its spec pip stays empty.

**S2.3: What it finds**
- Proof text no proof needs. Code no specification constrains, and exec functions with no `ensures` at all.
- Vacuous proofs: contradictory `requires`, and `ensures` proved without looking at the body.
- The trusted base, with the proofs that rely on each trusted piece.
- Uses across crates, what a proof could not do without, and totals for CI.

*Animation, slide S2-3 · What it finds*
- A contents strip of six face-down cards, each turned face up as it is named. Each has a small pictogram:
  - a struck-through assert;
  - an exec line with no thread to any spec;
  - a bridge standing on nothing (a vacuous proof);
  - a padlock (the trusted base);
  - two crates joined by a line;
  - a dial for the totals.
- The six cards together are the map of the rest of the video. They do not return.

## S3. A first run (~1.5 min) *[README: Tutorial §1–2]*

**S3.1: In place of verus**
- `verus-cov src/lib.rs --crate-type=lib`: the same arguments you would give `verus`.
- Verus runs first, normally. If the crate does not verify, the tool stops there and lists the failed goals, with exit code 1. Coverage of an unproved crate would mean nothing.
- If it verifies, every goal is re-checked with Z3 to work out what its proof used.

*Animation, slide S3-1 · In place of verus*
- The command `verus src/lib.rs --crate-type=lib` sits on one line. The word `verus` slides down and out, `verus-cov` slides into its place, and the arguments do not move.
- The line becomes a track that forks:
  - the lower branch, *does not verify*, ends at `exit 1` and a list of failed goals, and dims;
  - the upper branch, *verifies*, lights and leads to *re-check every goal*.

**S3.2: The summary**
- The terminal summary: spec coverage 58.62%, safety coverage 20.69%, the trusted-base functions, 4 vacuity warnings, no diagnostics, time budget not exhausted, and the report path.
- Behind it: 18 goals and 70 Z3 checks, in about a second.
- Everything is in a JSON report. One `jq` query lists the 12 elements no spec goal needed, by file and line.

*Animation, slide S3-2 · The summary*
- The real summary prints line by line in a terminal panel.
- The spec counts lift out of the text into a stacked strip: 17 green, 12 slate, with trusted 2 and not-verified 1 hung off the end in outline.
- A caption strip counts up: *18 goals · 70 checks · about a second*.
- Then the `jq` command runs, and the 12 listing rows fall out of the closing brace in file-and-line order, taken from the run's report.

## S4. Reading the findings (~2.4 min) *[README: Tutorial §3]*

**S4.1: An assert and a requires nobody needs**
- `square`: the `assert(v < 20)` on line 26 is **unused**. Every goal in `square` was proved without it, so it can go. The lemma call on line 24 is **necessary**: without it, neither the overflow check of `v * v` nor the postcondition is provable.
- `clamp`: `requires hi > 0` is unused, because the body is right for `hi == 0` too. You can drop it, so callers have one thing less to prove, or keep it as a deliberate restriction.

*Animation, slide S4-1 · An assert and a requires nobody needs*
- The code card scrolls to `square`. Line 26 takes a slate underline and the tag *unused: every goal proved without it*.
- Line 24 takes a green underline and draws two lines to the goals it serves: the overflow check (27) and the postcondition (21).
- Then `clamp`, with a probe panel. The body is run on two inputs with `hi = 0` (*for example*): `clamp(0, 0) = 0` and `clamp(5, 0) = 0`. Each gets a check against `r <= hi`.
- `hi > 0` greys out: *the body is right without it*.

**S4.2: One loop, two answers** *(pause beat 1)*
- `count_up` has `invariant i <= n, i >= 0` and `decreases n - i`.
- Pause: which does the spec need, and which does safety need?
- Answer:
  - `i <= n` is necessary for the postcondition;
  - `i >= 0` is unused in both categories, because a `u32` is never negative and Z3 knows it;
  - the `decreases` is unused for spec but **necessary for safety**, because it proves the loop ends.
- That is why the two categories are kept apart.

*Animation, slide S4-2 · One loop, two answers*
- *(Pause beat 1.)*
- `count_up`'s loop is drawn as a small circuit: a counter `i` goes round from 0 toward `n`. The three clauses are posted beside the circuit as signs, each with its twin pips empty.
- The countdown ring runs. Nothing fills during it.
- Answer:
  - `i <= n`: the spec pip fills green;
  - `i >= 0`: both pips go slate, and a `u32` dial beside it shows a scale that starts at 0, with no negative side;
  - `decreases n - i`: the spec pip goes slate, the safety pip green, and a finish flag drops at the end of the circuit.

**S4.3: Unused exec code is a spec question**
- `next`'s body `x + 1` is unused for spec: no `ensures` says what `next` returns. `log_value`'s statement appears in no query at all (`no_hypothesis_occurrence`), and the function has no `ensures` (`missing_ensures`).
- An unused *proof* element can usually be deleted. An unused *exec* statement should not be deleted because no proof used it. It means the code is unchecked by your specification. The fix is usually a stronger `ensures`.

*Animation, slide S4-3 · Unused exec code is a spec question*
- `next`'s body `x + 1` emits an output wire. It runs up to the `ensures`, finds an empty socket marked *what does `next` return?*, and stops.
- `log_value`'s statement sits with no wire at all, faint, tagged `no_hypothesis_occurrence`. The function's header gets a `missing_ensures` flag.
- Two signposts:
  - *proof element*: a deletion mark;
  - *exec element*: an empty, dashed `ensures` slot appears under the signature, labelled *a stronger spec goes here* (illustration; no clause is invented).

**S4.4: Why every ensures looks unused**
- The `ensures` clauses on lines 21, 34, 45, 63, 73 and 79 are all unused.
- An `ensures` is its own function's *goal*. It counts as used only when another proof relies on it, which normally means a caller, and nothing in this crate calls these functions.
- `lemma_square_bound`'s `ensures` is necessary, because `square` calls it. A library's public `ensures` clauses are often unused for this reason. It is not a defect, so 100% is not the target.

*Animation, slide S4-4 · Why every ensures looks unused*
- The nine functions rearrange into a call graph, each node with its `ensures` drawn as a socket on top.
- One arrow is drawn: `square` calls `lemma_square_bound`, and the lemma's socket lights green.
- Six sockets stay slate, with their line numbers (21, 34, 45, 63, 73, 79) beside them. `read_sensor`'s socket is orange (trusted), and `log_value` has none.
- A soft bracket labelled *public API* closes around them. A small "100%" target fades rather than fills.

## S5. Putting switches into the query (~2.0 min) *[README: How it works 1–2; static architecture §5; dynamic behaviour §9; patch README]*

**S5.1: One switch per element**
- Every element gets a Boolean label of its own. Every assumption it contributes to a query becomes guarded: `(=> L h)`, "if L is on, h holds".
- An assumption that comes from several elements is guarded by all their labels together, and switching off any one of them frees it.
- With every switch on, the query says what Verus's query said.

*Animation, slide S5-1 · One switch per element*
- Introduces **the gutter switches** (recurring element 1): beside each element's line in `square`, a small toggle rises out of the gutter as a raised, physical switch (`bevelAlpha`, its only use). All are on, in gold.
- Beside the card, one hypothesis `h` slides right, and a gold `L =>` slides in front of it: `(=> L h)`.
- A second hypothesis is wired to two switches in series. Flipping either one opens the circuit.
- All switches back on, and a quiet `≡ Verus's query` settles under the card.

**S5.2: What has no switch**
- Verus's own background facts and library definitions have no switch. They always stay on.
- A user's `assume(false)` becomes `(not L)`, so it can be switched off too.
- Anything the tool cannot trace back to source is an **unattributed hypothesis**. It blocks every "not needed" claim for its goal (S7).

*Animation, slide S5-2 · What has no switch*
- The query's assertions are stacked as strips: the switched ones gold, the background facts white.
- Every switch flips off, and the gold strips are keyed out of the picture (`colorKey`, its only use): only the white background remains, still holding.
- A strip `assume(false)` turns into `(not L)` and goes gold: it has a switch now.
- Last, one grey strip with no wire and a small `?`: an unattributed hypothesis. A lock closes over the words *not needed* for its goal.

**S5.3: A patched Verus**
- Verus does not record where each assumption came from, so the tool runs a slightly patched Verus. The patch is about 2,500 lines, in three of Verus's layers:
  - where statements are lowered, each one is wrapped with its owners' labels;
  - where assumptions become SMT, the guard is added and every assertion is classified;
  - where the verifier runs, the recording is written out.
- It writes side files: the elements, and each query as it stood at its first check, with its goals and resource limit.
- With the recording off, the patched Verus sends Z3 byte-for-byte the same SMT as the release.

*Animation, slide S5-3 · A patched Verus*
- Three stations along a line, for Verus's three layers: *lower statements*, *make SMT*, *run the verifier*.
- One statement token travels through them:
  - at the first it picks up its owners' label badges;
  - at the second the guard closes around it, and it is sorted into a bin (background, control flow, hypothesis, uncertain);
  - at the third it is written into two side files, `elements.json` and `queries-….json`.
- Then a *recording off* toggle. Two long strips of SMT text, patched and release, slide together and overlap exactly, under a counter reading *0 bytes differ*.

**S5.4: Switched off is not deleted**
- Turning a label off frees the element's assumption, but its expressions stay in the query. Z3 can still use them as trigger terms for a `forall`.
- So an `assert(f(x))` whose only job is to mention `f(x)` can come out `unused` and still break the proof when deleted.
- In a deletion experiment on a 15,000-line crate, 143 of 144 one-at-a-time deletions of `unused` or `redundant` elements still verified. The one that did not was an assert of this kind. Rerun Verus after deleting.

*Animation, slide S5-4 · Switched off is not deleted*
- A split screen.
- Left, *switched off*: `assert(f(x))` dims, but the term `f(x)` stays bright inside the query. A `forall` card's trigger hook swings past and catches on it, and the goal is proved.
- Right, *deleted*: the text is gone, the hook swings through empty space, and the goal turns red.
- Then a fast ledger of 144 deletion rows scrolls by and stops on the one red row, *an assert supplying a trigger term*. The caption reads *a 15,000-line crate: 143 of 144 still verified*.

## S6. Three checks per goal (~2.4 min) *[README: How it works 3–4; dynamic behaviour §4–5.1]*

**S6.1: The initial check**
- Every switch on, and Z3 is asked for an **unsat core**: the switches it used.
- Its resource limit has headroom over what Verus's own run allowed.
- Its cost, Z3's resource count, becomes the goal's **baseline**.

*Animation, slide S6-1 · The initial check*
- The gutter switches of `square`'s postcondition query, all 7 on, sit beside a Z3 box. The code card shows lines 13, 19, 21, 24, 26, 27 and 88, with 88 pinned in from `read_sensor`.
- The query slides into Z3, and `unsat` comes back with a core: rings close around three switches, on lines 13, 24 and 27.
- A cost meter fills and locks at **24,385**, labelled *baseline*.

**S6.2: The confirmation check**
- Only the core's switches on. If Z3 still says unsat, every switch outside the core is **unused** for this goal, and this check is the evidence.
- From here on, every check runs under a limit of 3 × the baseline (the **cost multiplier**), and at least 10,000 units.

*Animation, slide S6-2 · The confirmation check*
- The four switches outside the core flip off together. Z3 runs again and says `unsat`.
- Lines 19, 21, 26 and 88 take the slate *unused* mark, each with a tiny citation tag, *check: confirmation*.
- A ruler lays the baseline length down three times end to end, to **73,155**: the limit for every later check. A floor mark at 10,000 shows the minimum.

**S6.3: The shrinking pass**
- Each switch in the core is tried once, off, in source order.
  - **Unsat:** the goal is still proved, so the element is **redundant** and stays off for the rest of the pass.
  - **Sat or incomplete:** Z3 cannot prove it, so the element is **necessary** and goes back on.
  - **Unknown, resource limit, solver error:** **assumed necessary**, with that reason.
- The removal is cumulative, so all of a goal's redundant elements were off together in its last unsat check.
- It is one bounded pass, not a search for the smallest set.

*Animation, slide S6-3 · The shrinking pass*
- An illustration row of five lettered switches (A–E), labelled as such.
- A cursor visits each one once, left to right, and flips it off:
  - B: Z3 says `unsat`, so B stays off and turns rose (*redundant*);
  - D: `sat`, so it snaps back on and turns green;
  - E: `unknown`, so it goes back on in amber.
- The switches already off stay off as the cursor moves on. Its footprints under the row show one visit each, and no second pass.

**S6.4: `square`'s postcondition**
- 7 switches. Initial check: unsat, 24,385 units, core = line 13, line 24, line 27.
- Confirmation: unsat with those 3, so lines 19, 21, 26 and 88 are unused.
- Shrink: each of the three, off alone, gives `incomplete`. All three are necessary.
- Each goal costs two checks plus one per element in its core. That is where the 70 checks of the tutorial come from: 18 + 18 + 29, plus 5 precondition checks (S9).

*Animation, slide S6-4 · square's postcondition*
- A check ledger grows a row at a time, and the gutter switches mirror each row:
  - initial: 7 on, `unsat`, 24,385;
  - confirmation: 3 on, `unsat`, 24,376 of 73,155;
  - then three shrink rows, each with one switch off and the result `incomplete`.
- The three core switches turn green.
- Then the run's totals assemble from four tiles, 18 + 18 + 29 + 5, into **70**.

## S7. From checks to statuses (~2.0 min) *[README: What the statuses mean; dynamic behaviour §6–7, §8.3]*

**S7.1: Six statuses**
- `necessary`: some goal failed without it.
- `redundant`: in Z3's first proof, but not needed.
- `unused`: outside every core.
- `assumed_necessary`: undecided, so the tool errs toward "needed", with a reason (budget exhausted, unknown, resource limit, core not confirmed, instrumentation divergence, unattributed hypothesis, …).
- `trusted`: an `assume`, `admit`, or an `external_body`'s spec.
- `not_verified`: code Verus never checks.
- Each element gets one status per goal, then one per category: necessary if any goal of that category needed it.

*Animation, slide S7-1 · Six statuses*
- Six swatches in a 3 × 2 grid, each lit as named, with its one-line meaning: green necessary, rose redundant, slate unused, amber assumed necessary, orange trusted with a padlock, red-hatched not verified.
- Then aggregation. One element's three per-goal results (slate, green, slate) slide together into its spec pip, and the pip comes out green: *any goal that needed it*.

**S7.2: How far to trust each answer**
- `redundant` and `unused` are always backed by a recorded Z3 run that returned unsat with the element off. Every check is in the report, and each status points at its check.
- A "not needed" claim needs an unsat initial check, an unsat confirmation and no unattributed hypothesis. Otherwise the answer is `assumed_necessary`.
- `necessary` over-approximates: another element might have done the same job (S10). The summary repeats this note.

*Animation, slide S7-2 · How far to trust each answer*
- An *unused* tag hangs on a string. Pulling the string slides out its check record: labels on, result `unsat`, limit, cost.
- Then three gates in a row on a path: *initial unsat*, *confirmation unsat*, *no unattributed hypothesis*.
- A *not needed* claim walks through all three and keeps its colour.
- A second claim hits a closed gate and is turned onto an amber side path, *assumed_necessary*.

**S7.3: Coverage as a number** *(pause beat 2)*
- Coverage = (necessary + assumed) ÷ (necessary + assumed + redundant + unused), per category and per function, module or crate. Trusted and not-verified elements are left out.
- Pause: spec counts 17, 0, 0, 12, 2, 1. What is spec coverage? *(17 / 29 = 58.62%.)*
- Safety coverage is usually low, and that is expected. An overflow goal needs a few facts, and 29% to 51% of the elements of seven real crates appear in no safety query at all.

*Animation, slide S7-3 · Coverage as a number*
- *(Pause beat 2.)*
- A fraction bar built from bricks: the numerator slot is empty. The denominator holds 17 green and 12 slate bricks. Two orange bricks and one red-hatched brick are set on a side shelf, outside the bar.
- The countdown ring runs. No number is shown during it.
- Answer: the 17 green bricks rise into the numerator, and **58.62%** counts up.
- Then a band labelled *29–51% of elements appear in no safety query* lies across a thin bar for seven crates.

## S8. When Z3 won't play along (~1.7 min) *[README: How it works 1, 3; Limitations; dynamic behaviour §5.1]*

**S8.1: The labels change the query**
- On a large crate the labels can change Verus's answer on a goal. If any goal fails with labels, Verus runs again without them, and that run decides whether the crate verifies.
- Goals that failed only with labels are analyzed like the others, and most come out `assumed_necessary` (`instrumentation_divergence`). On the kernel crate: 3 of 3,436 goals.

*Animation, slide S8-1 · The labels change the query*
- Two lanes of goals.
- In the *with labels* lane, two goals are red.
- In the lane below, *without labels*, the same two goals come out green, and a referee's flag goes up on that lane: *this run decides*.
- Then a field of 3,436 small dots, laid out by script. Three of them turn amber.

**S8.2: When the core won't confirm**
- Sometimes Z3 gives up when asked for a core. The goal is checked again without that question, and if that works, every switch counts as the core.
- Sometimes the core can't be confirmed. Then the pass starts from every switch, after all other goals. The switches outside Z3's core go first, in groups that double after an unsat check and halve after any other answer.
- On the kernel crate one such goal went from 146 checks and 1,290 s to 74 checks and 652 s, and the whole run from 31 to about 20 minutes.

*Animation, slide S8-2 · When the core won't confirm*
- An illustration row of 32 switches, labelled as such. Groups are taken off as blocks: 1, then 2, then 4, doubling after each `unsat`, and halving when a block fails. A check counter ticks beside the row.
- Then the real numbers, as two time strips drawn to scale: one goal's 1,290 s strip contracts to 652 s, and its check count goes 146 → 74.
- A caption reads *whole run: 31 min → about 19*.

## S9. Vacuous proofs and the trusted base (~2.2 min) *[README: Warnings and flags, Tutorial §3–4; static architecture §4.5]*

**S9.1: Preconditions that can't hold**
- Every function with `requires` clauses gets one extra check: can they all hold at once? If not, every goal of that function is proved vacuously.
- `impossible` has `requires x > 5, x < 3` and `ensures false`, and it "verifies". The report warns `unsatisfiable_preconditions`, naming both clauses.
- An `unknown` answer here is common and normal. Only `unsatisfiable` warns.

*Animation, slide S9-1 · Preconditions that can't hold*
- Two shaded rulers for `x`: `x > 5` shades right of 5, `x < 3` shades left of 3.
- They slide together, one above the other, and the overlap is empty.
- `ensures false` appears above them on a bridge with no ground underneath, and a banner unfolds: `unsatisfiable_preconditions`, naming both clauses.

**S9.2: Postconditions that ignore the body**
- If a postcondition's final core holds only its own function's `requires`, the `ensures` was proved without the body. The detail is `requires_only`, or `prelude_only` when not even a `requires` was needed.
- Expected for many lemmas (`lemma_square_bound` gets one), suspicious for exec functions. Functions checked `by (bit_vector)` are exempt.

*Animation, slide S9-2 · Postconditions that ignore the body*
- A function card with three tiers: `requires`, the body, `ensures`.
- Wires are drawn from the `ensures` to everything in its final core. Every wire passes the body and lands on the `requires` tier, and the body dims, outlined *not touched*: `requires_only`.
- A second card's wires land only on the background stack: `prelude_only`.
- A lemma card gets a calm *expected* tick, and an exec card an amber *look here*. A `by (bit_vector)` card gets an *exempt* tag.

**S9.3: `next`** *(pause beat 3)*
- `requires x < 5`, `ensures x < 10`, body `x + 1`. Pause: what does the tool say? *(Body-independent, `requires_only`. The body is unused for spec. The `requires` is still necessary for safety: it rules out overflow in `x + 1`.)*

*Animation, slide S9-3 · next*
- *(Pause beat 3.)*
- `next`'s code card sits alone.
- The countdown ring runs, and nothing moves.
- Answer: the body `x + 1` is lifted right out of the function and held to one side, and the `ensures x < 10` still shows *proved*.
- The `body_independent_postcondition` tag appears with `requires_only`.
- The body is set back with both pips slate (the run's report has `x + 1` unused for spec and for safety). The `requires` line's safety pip turns green: it is what rules out the overflow.

**S9.4: What is taken on faith**
- Each function is classed from its syntax alone: `verified`, `external_body`, `external`, or `contains_assume`. An attribute the tool doesn't know puts the function in the trusted base.
- `increment_unchecked`'s `assume(x < 100)` is **trusted**, and the report lists the goal that relies on it: the overflow check of `x + 1`.
- `read_sensor` is `external_body`: its `ensures` is trusted and its body `not_verified`.

*Animation, slide S9-4 · What is taken on faith*
- Four class labels drop onto functions in the tutorial card, read from syntax alone: `verified`, `external_body`, `external`, `contains_assume`.
- `read_sensor`'s body desaturates to grey (`grayscale`, its only use): Verus never looks at it. Its `ensures` takes an orange padlock.
- `increment_unchecked`'s `assume(x < 100)` takes a padlock too, and a dotted line runs from it to the overflow goal of `x + 1`: *1 goal relies on it*.

## S10. Needed, or merely used (~1.3 min) *[README: "Necessary, and needed whatever else there is"; dynamic behaviour §5.4]*

**S10.1: Necessary is relative**
- The pass removes elements from a shrinking set, so `necessary` means: the proof the tool ended with needs it. An element removed earlier might have done the same job.

*Animation, slide S10-1 · Necessary is relative*
- An illustration (labelled): two switches, A and B, both wired to one goal, either enough on its own.
- In the first replay, the pass turns A off first: `unsat`, so A is rose. Then B: `sat`, so B is green.
- In the second replay, with the order swapped, the colours swap.
- The two replays sit side by side: *necessary depends on what was already gone*.

**S10.2: The replaceable pass**
- `--verus-cov-replaceable=enabled` goes back over each necessary element, puts every other switch back on, and tests the goal without that one:
  - `needed`: Z3 cannot prove it even with everything else;
  - `replaceable`: other elements can take its place;
  - `undecided`: no clear answer in time.
- The report itself does not change. The answers go to a file beside it.
- On the kernel crate: of the spec-necessary elements, 84% needed (2,715), 10% replaceable (334), 6% undecided (189). The pass added 7% to the run. `needed` is still "Z3 found no proof without it", not a proof that none exists.

*Animation, slide S10-2 · The replaceable pass*
- The same A/B illustration. B is tested again with A switched back on: `unsat`, and B gets a *replaceable* tag over its green.
- Then the real figures for the kernel crate, as one stacked bar of spec-necessary elements: 2,715 needed (84%), 334 replaceable (10%), 189 undecided (6%).
- A run-time bar grows by a sliver: *+7%*.

## S11. Beyond one crate (~1.8 min) *[README: Crates with dependencies, A whole workspace]*

**S11.1: `cargo verus-cov`**
- Real crates have dependencies. `cargo verus-cov -p <package>` builds the command line:
  - it reads the workspace;
  - resolves features as Cargo does;
  - picks the patched Verus whose standard library has the same features;
  - builds the ordinary dependencies;
  - exports the verified ones;
  - runs the tool in the package's directory.
- Build scripts run, so generated code is analyzed. `Cargo.lock` is not changed.

*Animation, slide S11-1 · cargo verus-cov*
- A route map with six stations: *read the workspace*, *resolve features*, *pick the matching patched Verus*, *build dependencies*, *export verified ones*, *run*. A marker travels the route, and each station lights as it passes.
- A `Cargo.lock` icon by the route keeps an *unchanged* seal throughout.

**S11.2: Uses in other crates**
- A report covers one crate, so an `ensures` used only by callers in another crate shows `unused` in its own.
- `--workspace` runs every Verus package. While checking each one, it also asks which `ensures` clauses, spec function bodies and broadcast lemmas of the *other* crates its proofs need.
- A summary lists every element whose status changes once those uses count. On a workspace of nine Verus packages it took 36 minutes and changed 466 statuses of the crate the others build on.

*Animation, slide S11-2 · Uses in other crates*
- Two crates as islands.
- On the left island, an `ensures` is slate in its own report.
- A bridge is drawn from a proof on the right island to it, and it turns green.
- Then nine islands at small scale: a counter reads *466 statuses changed* for the crate the others build on, beside a run clock of 36 minutes.

**S11.3: What can't be joined**
- A spec function body and a broadcast lemma count as a whole, not part by part.
- The value of a `const` and a function a macro or `#[derive]` writes have no elements of their own. They are listed apart and change no status.

*Animation, slide S11-3 · What can't be joined*
- Four parcels arrive at the declaring crate:
  - a spec function's body lights its whole function at once;
  - a broadcast lemma lights all its clauses at once;
  - a `const` value finds no slot and is set in a side tray labelled `const_values`;
  - a macro-written function finds no slot either and goes into a tray labelled `unmatched`.

## S12. Running it for real (~2.0 min) *[README: Options, Using it in CI, Limitations (cost); fork-helper README]*

**S12.1: What it costs**
- Each goal costs two checks plus one per element of its core, and each check sends the whole query to Z3 again.
- On a 14-core laptop, eight real crates took 4 to 25 times as long as Verus alone.
- An optional helper parses each query once and forks a Z3 per check: 3 to 11 times as long, with the same statuses on three crates (0 differing verdicts in 10,908, 30,873 and 23,868 checks). It helps where reading dominates and does not help where solving does: the kernel crate stays at about 20 minutes, 6 to 8 times Verus.

*Animation, slide S12-1 · What it costs*
- A per-goal cost formula: *2 + one per core element*.
- Then a chart: eight crates, each with one bar, the helper's time as a multiple of Verus alone (the fork-helper table's own column: 4.7, 2.8, 9.4, 5.9, 8.5, 10.7, 8.1, 8.4). Behind the bars a band marks *with plain z3: 4× to 25× (eight real crates)*. That range comes from the earlier measurements, made on older code, so it is drawn as a band, not as per-crate pairs.
- The helper is shown as one parsed query that splits into short-lived child processes, one per check.
- The kernel crate's pair is the same length on both sides, labelled *solving dominates*.

**S12.2: Parallel, and bounded**
- Goals are checked in parallel, one Z3 process per worker (`--verus-cov-jobs`, one per CPU by default). The report does not depend on the number of jobs.
- A **time budget** bounds the shrinking work: by default 10 × Verus's time, at most 30 minutes. When it runs out, the check in flight is interrupted, and whatever wasn't tried becomes `assumed_necessary` (`budget_exhausted`).

*Animation, slide S12-2 · Parallel, and bounded*
- Fourteen worker lanes pull goal tiles from one queue, finish out of order, and then slot back into identifier order in the report.
- A *busy-time* meter fills only while at least one shrink check is running, and pauses in the gaps.
- When it fills, the check in flight is cut short (*stopped*), and the untried switches turn amber, `budget_exhausted`.

**S12.3: The same answer twice**
- Every check runs in a fresh Z3 context, with a fixed seed and a limit counted in Z3's own deterministic resource units, not in seconds. Its answer doesn't depend on the checks before it.
- Same sources, arguments, options, tool versions and machine give the same report, apart from timing fields, unless the budget ran out. The report records the versions, Z3's SHA-256, the arguments, the seed and the settings.
- In CI: an explicit time budget, then one `jq -e` line that fails the job if spec coverage drops below a threshold.

*Animation, slide S12-3 · The same answer twice*
- Two reports from two runs side by side, scrolling together. Every line matches, except the timing fields, which tint and differ.
- A small units ruler reads *resource units, not seconds*, with *seed 0* beside it.
- Then a CI step: `jq -e '… >= 0.55'` passes with a tick. A second run with a lower ratio (illustration) fails with a cross.

**S12.4: In the editor**
- A VS Code extension (also in Kiro) reads the report and colours the code:
  - red: exec code no `ensures` depends on, and code Verus never checks;
  - orange: trusted elements;
  - grey: proof text no proof needed.
- Hovers explain each highlight, a status bar switches between spec and safety, and a file newer than its report has its highlights dimmed.

*Animation, slide S12-4 · In the editor*
- An editor window with the tutorial file. Highlights appear in the editor's own colours (red, orange, grey), with a caption, *the editor's colours*, because they differ from the video's status colours.
- A hover card opens over `log_value`.
- The status bar flips from *spec* to *safety*, and the highlights change.
- A keystroke in the file dims every highlight: *out of date*.

## S13. Inside the tool (~2.0 min) *[static architecture §1–4, §6; requirements introduction; spikes; DECISIONS.md]*

**S13.1: One binary, two child processes**
- `verus-cov` links no Verus code. It runs the patched Verus once as a child process, reads the side files and the source, then starts its own Z3 processes, one per worker.
- It parses the crate's source itself, for the trust classes, element identifiers and spans. It writes the report atomically, through a temporary file and a rename.

*Animation, slide S13-1 · One binary, two child processes*
- A system drawing builds in order:
  - the `verus-cov` box;
  - one patched Verus spawned below it, which writes the side files and exits;
  - two separate arrows reading the same source files, one into Verus and one into the tool's own parser;
  - Z3 worker processes spawned to the right.
- Last, the report is written as a temporary file that is renamed into place in one step.

**S13.2: Eight crates around one pure core**
- The command line; the Verus driver; the analysis core; the Z3 session; trust classes; the report writer, parser and schemas; shared types; and test helpers.
- The core knows Verus, Z3 and the clock only through traits. So the whole analysis runs against a scripted mock solver and a simulated clock, and 51 property-test files check its invariants: every `unused` backed by an unsat check, status precedence, determinism across seeds and jobs.

*Animation, slide S13-2 · Eight crates around one pure core*
- Concentric rings. The analysis core sits in the centre, with three ports on its rim: *Verus driver*, *solver*, *clock*.
- The real parts plug in: the patched Verus, Z3, the system clock.
- Then they unplug, and a scripted solver and a simulated clock plug into the same ports. The core does not change.
- The eight crate names settle around the outer ring, and a count of property-test files reads **51**.

**S13.3: Measured before it was built**
- Seven small experiments came before the code. Each one settled a design question with a measurement:
  - **Where the labels come from.** Not one of 21 comments in Verus's SMT log carried a source location, so reading the log would leave every hypothesis unattributed. The tool patches Verus instead. With labeling off, the patched SMT was byte-identical to the release. About 5% of assumptions turned out to have several owners, hence the guard on several labels together.
  - **How much effort to allow.** Over 776 goals, no unsat check used more than 2.9 × its baseline, so the multiplier is 3. An initial limit of max(2L, L + 100,000) gave 0 of 776 goals a different answer.
  - **How to get the same answer twice.** Z3's resource count reproduced exactly, 45 of 45 reads. But a check's count depended on what the same session had done before. In one test, a check stopped at its limit later came back unsat in 6 to 9 rounds of 10. Only `(reset)` matched a fresh process. Threads and wall-clock timeouts broke the count. So: a fresh context per check, at about 15–25 ms extra each, and no Z3 timeouts or threads.
  - **The rest:** what a goal is (one per location label in a query), where Verus's background ends and your hypotheses begin (a rule that left 0 unattributed hypotheses on its test crate), and how to read the source.

*Animation, slide S13-3 · Measured before it was built*
- Three experiment cards, dealt one at a time.
- Card 1: 21 SMT log comments flip over, and none carries a source location. An arrow points to *patch Verus*.
- Card 2: a histogram of unsat-check cost ÷ baseline over 776 goals. Its right edge stops at 2.892, and a line drops at **3**.
- Card 3: resource counts shown over a moving `fractalNoise` texture, on its own background layer (its only use). While checks share a session, the counts jitter: the experiment's own values for one query, 127,917, 70,865, 104,939 and 822. On *(reset) each check*, the texture settles, three rows read *same count ✓* (no number is shown, because the experiment gives none for that query), and the caption reads 45 of 45.

**S13.4: What real crates taught**
- **The first real runs found no necessary element at all.** Every shrink check came back unknown with "incomplete quantifiers": Z3 gave up rather than finding a counterexample. Verus treats that as a failed goal. So `incomplete` now counts as necessary, and the result on one fixture went from 0 necessary / 26 assumed to 26 necessary.
- **Every assert was necessary for its own goal.** The definitions of Verus's temporaries were guarded too, so switching off an assert also removed part of its own goal. They are left unguarded now.
- **The labels changed the verdict:** on the kernel crate, 2 goals the release proves failed with labels. Hence the second, unlabeled Verus run that decides (S8.1).
- **Specified first.** 28 numbered requirements, a design and a task list came before the code, and grew as features were added: the editor, Cargo workspaces, parallel jobs, the fork helper, other crates' uses, and replaceability. A dated log records each decision and the measurement behind it.

*Animation, slide S13-4 · What real crates taught*
- Three field notes, pinned one by one.
- Note 1: *necessary: 0 → 26*, as one counter rolling.
- Note 2: an assert's switch turns off, and a corner of its own goal card tears away with it. Then the temporaries' strip is unpinned from the switch, and the goal stays whole.
- Note 3: *229 vs 227*.
- Then a spine of requirement tabs grows to 28, the last six labelled with the features that were added.

## S14. Where it stops (~1.4 min) *[README: Limitations]*

**S14.1: Versions and edits**
- Two Verus versions, each with Z3 4.16.0, each needing its own patch. A port across two months of upstream changes left 16 hunks to merge by hand, plus four further fixes. The newer port has not yet been run on a large crate.
- Don't run it on a tree someone is editing: a file saved between Verus's read and the tool's leaves spans that don't fit, and the whole report is wrong.

*Animation, slide S14-1 · Versions and edits*
- Two version tags. Six file tiles carry red conflict ticks that add up to 16 hunks, then four more fix marks.
- Then the editing hazard: a file is saved mid-run, and the report's highlights drift off their text and wobble out of place (`noiseDisplacement`, its only use, a fault beat).

**S14.2: What it can't see**
- Goals Verus proves without Z3 (`by (compute)`, `integer_ring`) and the goals of a standard-library `#[derive]` are not analyzed.
- `necessary` over-approximates, and "switched off" is not "deleted".
- Safety deletions agree with it: deleting 133 elements reported safety-`unused` or `redundant`, one at a time, caused no safety error. Deleting 41 safety-`necessary` ones caused 22.

*Animation, slide S14-2 · What it can't see*
- Goal lanes run into the tool's view. The `by (compute)` and `integer_ring` lanes route around Z3 and pixelate out of view from one edge (`linearProgressivePixelate`, its only use).
- Then two jars:
  - 133 safety-unused deletions pour into *no safety error*;
  - 41 safety-necessary deletions split, 22 into *safety error*.

## S15. Close (~0.7 min)

**S15.1: What the proof leaned on**
- Verifying tells you the proofs went through. Switching each piece off and asking again tells you what they went through *on*: the asserts you can drop, the code no spec describes, the proofs that hold for no good reason, and the assumptions everything else rests on.
- Switch it off, ask Z3 again, and keep what it can't do without.

*Animation, slide S15-1 · What the proof leaned on*
- The tutorial card returns with its gutter switches, all on.
- They flip off one at a time down the file. The ones the proofs needed flip back on in green, and the rest stay dark.
- The title *Switch It Off* settles under the card.

---

## Storyboard notes (2026-12-09)

- **Built** in `video/` (Remotion), from this outline, with the kit of *A Frame for Every Call*. 47 scenes in 16 chapters. Stills and narration are in `storyboard/index.html`.
- **Estimated length:** 23:56 of narration at 14.3 characters a second, about 25 minutes with chapter cards and gaps. That is two minutes over the target; Appendix D's cuts bring it to about 22.
- **Real data:** `video/data/tutorial-report.json` is the scratch run's report, and `src/data.ts` is generated from it. The code lines, statuses, goals and cores on screen come from there.
- **Changes from the outline:**
  - S0-2's untouched lines are three generic bars. They fly into the three trays as each tray is named.
  - S2-2's row that is needed only for safety is an illustration row (`let y = x + 1;`), because no tutorial element is safety-only through an overflow goal. The only safety-only element is `count_up`'s `decreases`, and it is the answer to pause beat 1.
  - S5-4's ledger stops on row 118. The position of the failing deletion is not in the material, so the ledger is labelled *order: illustration*.
  - S6-1 to S6-4 draw the query's seven switches as one card of the seven source lines (13, 19, 21, 24, 26, 27, 88), not as the whole file.
  - S9-3: the report has `x + 1` unused for safety too. The `requires` is what is necessary for safety (and for the spec).
  - S12-1: see its animation note (one bar per crate, plus a band).
  - S13-3: the histogram's bar shape is labelled as an illustration. Only its right edge (2.892) and the line at 3 are data.

## Video built (2026-12-09)

- `out/switch-it-off.mp4`: 22:59, 1920×1080, about 254 MB, 16 chapters. The sidecars are `out/chapters.txt`, `out/switch-it-off.srt` (424 cues) and `out/thumbnail.png`. The deck page `deck/` is hard-linked to the MP4.
- Narration: Clyde on eleven_v4, about 18,800 characters, 22:06 of speech.
- The speech-to-text check covered all 47 scenes. Three were flagged, and only because the transcript writes numbers as digits. "Verus", "Kiro", "jq", "Z3" and "unsat" transcribe correctly.
- Frames from the MP4 confirm all eight effects. The pause rings count down with no answer on screen.
- The storyboard stills still show the estimated timing, from before the narration.

## Appendix A: Facts to confirm or decide before building

1. **Tutorial numbers** are from the 2026-12-09 run on a scratch copy (release build, Verus 0.2026.10.04.426d8b0.dirty, Z3 4.16.0). They match the documented output line for line. The per-goal details for `square` (7 switches, 24,385 / 24,376 units, limit 73,155, shrinks `incomplete`) are from the same report.
2. **Replaceable counts in the tutorial.** The run with `--verus-cov-replaceable=enabled` printed spec 17 / 0 / 0 and **safety 7 / 0 / 0**, while the safety summary line says necessary 6. The seventh is most likely the `assume` on line 81: it is necessary for the overflow goal, but its element status is `trusted`. The video does not show the tutorial's replaceable line, so nothing depends on this. Ask before using it.
3. **Kernel crate figures** (3,436 goals, 3 divergences, about 3 min vs about 20 min, the 146 → 74 checks example, the 2,715 / 334 / 189 split, 7% added) are quoted as the material states them. The material gives "about 20 minutes" and "6 to 8 times"; the fork-helper table gives 1,126 s with `z3` and 1,152 s with the helper for 137 s of Verus (8.2× and 8.4×). Use "about 20 minutes".
4. **Deletion experiments.** "143 of 144" is on a 15,000-line crate. The safety deletions (133, no error; 41 necessary, 22 errors) are on two crates: the 20,000-line kernel crate and a 10,000-line crate of its logic.
5. **"Seven real crates"** for the 29%–51% figure, and **"eight real crates"** for the 4–25× slowdown, are the material's own counts and are not the same set. Keep the two numbers apart.
6. **The patch size.** `verus.patch` is 2,529 lines of diff (the newer port 2,562). "About 2,500 lines" refers to the diff, not to added lines.
7. **The workspace run** (nine packages, 36 minutes, 466 statuses) is quoted from the material. No date is given.
8. **Line count of the project.** About 85,000 lines of Rust and TypeScript under `crates/` and the editor sources (counted 2026-12-09, tests included). Say "about 85,000 lines" only if S13 needs it.
9. **The pronunciation of Verus**: see Appendix B.
10. **Spike and decision-log figures (S13.3–S13.4)** are quoted from the spikes and the dated log. All were measured on Verus 426d8b0 and Z3 4.16.0 on one macOS arm64 machine, 2026-12-03 to 12-06.
    - "0 of 21 comments": Spike 1.
    - "about 5%" of assumptions with several owners: the log's rounding of Spike 1's 4.5% (assumptions) and 5.5% (statements).
    - 2.892 × baseline and 0 of 776 divergences: Spike 2.
    - 45 of 45 reads, 6/10–9/10 and 15–25 ms: Spike 3.
    - 0 → 26 necessary on `verified_basic`: 2026-12-04.
    - 229 vs 227 queries: 2026-12-04.
11. **Snapshots that differ in the material.** These are separate runs, not conflicts, so quote each with its own context:
    - The kernel crate has 3,396 goals in one entry and 3,436 in another; the crate changed in between. Use 3,436, the later one.
    - Its status totals are 15,456 and 15,498.
    - The workspace run took 41 min on 12-05 and 36 min on 12-06 (466 statuses). Use the later one.
    - The kernel's slowdown is 3.7× before the fallback pass and 7.5–8.4× after it. S12.1 uses the README's "about 20 minutes, 6 to 8 times".
12. **The fallback-pass gain.** Whole kernel run 1,852 s → 1,155 s (31 → about 19 min); worst goal 146 checks / 1,290 s → 74 checks / 652 s. The fallback pass takes 70–78% fewer checks with groups. The regular pass stays ungrouped, because groups would cost it 5–12% more checks.
13. **The replaceable pass on the kernel crate:** 11,621 checks, 1,282 s against 1,198 s. The estimate beforehand was a doubling; the pass added 7%.
14. **Illustrations in the animations** (labelled on screen): the A–E shrink row (S6-3), the A/B pair (S10-1, S10-2), the 32-switch group row (S8-2), the `clamp` probe inputs `hi = 0` (S4-1), a failing CI run (S12-3), the generic lines of S0-2, the empty `ensures` slot (S4-3), and metaphors: circuits, signs, trays, islands and bridges, the route map, the jars, field notes, the referee's flag. Each is a picture of a stated rule, not data. **Real and exact:** the verdict line `9 verified, 0 errors` (plain Verus on the tutorial, 2026-12-09), the summary, the `jq` listing, every count and check row of `square`, the 3,436-dot field, the chart of S12-1 (the fork-helper table), and every kernel, workspace and deletion figure.

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| Verus | VEER-us | "Veerus" (confirm; the alternative is "VAIR-us") |
| `verus-cov` | Verus cov | "Veerus cov" |
| Z3 | zee three | "Z three" |
| SMT | S M T | "S-M-T" |
| unsat | un-sat | "unsat" |
| rlimit | R limit | "R-limit" |
| `jq` | J Q | "J-Q" |
| vstd | V S T D | "V-S-T-D" |
| `requires`, `ensures` | as written | "requires", "ensures" |
| `external_body` | external body | "external body" |
| `assumed_necessary` | assumed necessary | "assumed necessary" |
| `no_hypothesis_occurrence` | no hypothesis occurrence | "no hypothesis occurrence" |
| Kiro | KEER-oh | "Keero" |
| 58.62% | fifty-eight point six two percent | spelled out in the narration |

## Appendix C: Build plan

The same Remotion pipeline as *A Frame for Every Call*:
- the project in `products/switch-it-off/video/`, copied from `products/a-frame-for-every-call/video/`, with its kit fixes;
- the script as data, with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, then storyboard stills, then narration (v2 for experiments, v4 for the final), an STT check, the render, meta files and a thumbnail;
- a deck page, a viewer entry next to *What the Proof Used* in the viewer's verus-cov category, and a `VIDEO_INDEX.md` row.

Real data comes from the tutorial report in the scratch run, copied into the project as a fixture. The terminal output, the `jq` listing and `square`'s checks are then drawn from it, not typed.

## Appendix D: Decisions

- **Title.** *Switch It Off* is a working title. Alternatives: *Proved Without It*, *What the Proof Leaned On*, *Every Clause on Trial*.
- **Overlap with *What the Proof Used*.** That deck (2026-12-05) covers the same tool as it stood three days of commits earlier. This outline is standalone and adds:
  - the replaceable pass (S10);
  - the uses across crates and the workspace run (S11);
  - the grouped fallback pass and label-only failures (S8);
  - the fork helper and parallel jobs (S12);
  - the second Verus version (S14);
  - the deletion experiments (S5.4, S14.2);
  - the editor extension (S12.4).
  Decide whether this is a replacement or a second, deeper video.
- **Length.** If time is short, cut in this order:
  1. the last bullet of S13.4 (specified first) and the "rest" line of S13.3;
  2. S11.3, what can't be joined;
  3. S8.2's grouping detail, keeping only "it starts from every switch";
  4. S12.4, the editor.
- **Depth of S5.3 (the patch).** Name the three Verus layers, or just say "a patched Verus" and keep the byte-identical point.

## Appendix E: Coverage of the material

| Material | Outline beats |
|---|---|
| README: opening, "What it finds" | S0.1–S0.2, S2.3 |
| README: Setup (patched Verus, Z3, fork helper) | S5.3, S12.1, S14.1 |
| README: Tutorial §1–2 (run, `jq`) | S3.1–S3.2 |
| README: Tutorial §3 (findings) | S4.1–S4.4, S9.1–S9.4 |
| README: Tutorial §4 (warnings, flags, trusted base) | S9.1–S9.4 |
| README: Tutorial §5 (failing crate) | S3.1 |
| README: What the statuses mean, How far to trust, reasons, ratio | S7.1–S7.3, S5.4 |
| README: Necessary and needed whatever else | S10.1–S10.2 |
| README: Warnings and flags | S9.1–S9.2, S4.3 |
| README: Options, refused Verus arguments, exit codes | S12.2 (options only; the refused arguments and exit codes are left out) |
| README: Crates with dependencies, by hand, workspace | S11.1–S11.3 (the by-hand recipe is left out) |
| README: Using it in CI | S12.3 |
| README: In your editor; editor README | S12.4 |
| README: The report, extra files | S3.2, S10.2, S11.2 |
| README: How it works 1–7 | S5, S6, S8, S10, S11 |
| README: Limitations | S5.4, S8, S12.1, S14 |
| README: Repository layout; static architecture §1–4 | S13.1–S13.2 |
| Static architecture §5 (patch, sidecar) | S5.3 |
| Static architecture §6 (data model) | S7 (statuses and checks); the type diagrams are left out |
| Dynamic behaviour §1–2 (pipeline, exit statuses) | S3.1, S13.1 |
| Dynamic behaviour §3–7 (analyzer, checks, shrink, budget, statuses) | S6, S7, S8, S12.2 |
| Dynamic behaviour §8 (vacuity, rollups) | S9.1–S9.2, S7.3 |
| Dynamic behaviour §9 (labels inside Verus) | S5.1–S5.3 |
| Spikes 01–03 (labeling, rlimit, determinism) | S13.3, S5.3, S6.2, S12.3 |
| Spikes 04–07 (goal kinds, query management, Prelude, source model) | S13.3 (one line), S1.2, S5.2 |
| DECISIONS.md (dated log) | S13.4, S8, S10.2, S11.2, S12.1 |
| Kiro spec (requirements, design, tasks) | S13.4 |
| Bench README (overhead harness) | left out (two small fixtures, ratios 3.6–4.5) |
| Fork-helper README | S12.1 |
| Patch README, PORTING.md | S5.3, S14.1 |
