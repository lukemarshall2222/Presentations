# No Ranking Yet *(working title)*
### What the evidence says about SPARK against other program verifiers: Frama-C, the SMT solvers underneath, C and Rust on speed, proof effort, AI-written proofs, design and ownership, and the benchmark nobody has run

*An outline for a presentation of `material/spark-benchmarks.pdf`, "SPARK vs. other program verifiers: a research review" (9 pages, 2026-12-11). Bracketed headings name the source's sections, for the builder only. Every derived value comes from `check/check.py` (35 checks, all passing). The stated figures were checked against their primary sources, and where those differ from the source the screen follows the primary source (Appendix A.4).*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **It is standalone.** It never says "the review", "this report", "the paper", "the sources" or any section name, and never refers to another video. Studies are named as studies ("a 2018 port", "one study of Rust"), with a small source tag on screen (authors, venue, year). One beat introduces SPARK, so no earlier viewing is needed.
- **The question is the spine.** The opening asks "which verifier proves best?", and the video answers with what has and hasn't been measured. The answer is honest: SPARK has head-to-head evidence against Frama-C and against C's speed, design-level comparisons with Rust verifiers, and *no* same-program ranking against Dafny, Verus or Lean.
- **Claims keep their hedges.** Every number carries what it measured. Ratios of different kinds are never put on one scale without saying so, a claimed saving is called a claim, and a vendor's study is marked as one.
- **Short gaps between scenes:** about 0.6 s, with no end holds. There are three pause beats (S2.3, S4.4 and S5.2), each with the 4-second countdown ring.
- **One animation per slide, written under its beat (`*Animation, slide Sx-y*`), and no device twice.** The rules:
  - Each animation shows what the narration is on. One moving idea per slide, moving only while the narration is on it.
  - During each countdown only the question, its figures and the ring show, and nothing moves or hints at the answer.
  - Figures are the studies' own, exactly as stated; derived values come from `check/check.py`. Pictures not taken from a study (assembly listings, code fragments, the contract example, the VC chips) are tagged *illustration*. No per-program data is invented: where a study gives only a summary ("most within ±10%"), only the summary is drawn.
  - **Recurring elements:**
    - **The leaderboard with an empty row.** Verifiers ranked on equal tasks, and SPARK's row holding only a dash. It is introduced in S0-1, called back in S6-1, and filled with a plan in S10-2.
    - **Hallmarks.** The video's world is the assay office, where metals are tested and struck with marks. Each head-to-head study enters as a small sample card, and three hallmarks are struck, or left blank, along its edge: **SAME PROGRAMS**, **INDEPENDENT** and **SINCE SPARK 2014**.
      - The key is introduced in S0-2.
      - Marks are struck on S2-1, S2-2, S4-1, S4-2 and S4-4.
      - The blanks gather into the gaps in S10-1.
      - A mark is struck only where the study itself, or its authors' affiliation, settles it (Appendix A.3).
    - **The metal grades** Stone, Bronze, Silver, Gold and Platinum: SPARK's own names for how much is proved. They appear in S1-1 and are used in S4-1.
  - **Heavy effects, each used once and for one meaning:**
    - `halftone`: a proof split into many goals, VCs as dots (S2-2);
    - `lightTrail`: each solver's sweep through the same goal set (S3-1);
    - `zigzag`: a code path bent by inserted checks (S4-3);
    - `fisheye`: a comparison that distorts what it measures (S5-2);
    - `noiseDisplacement`: a proof count that doesn't hold still once gamed (S6-3);
    - `evolve`: the missing benchmark growing into the empty row (S10-2).

    All six are among the least-used in the ledger, and none is used by the SPARK Ravenscar videos.
  - **First choices that collided with earlier outlines and were replaced:**
    - an "evidence card" (used in *Checked Twice*), now an assay sample card with hallmarks;
    - a docket, now hallmarks;
    - a podium for the AI benchmarks, now the leaderboard;
    - stopwatches for SPARKNaCl, now signature seals counted per beat;
    - a conveyor for the VC pipeline, now a contract unzipping into chips;
    - a balance scale for the head-to-head, now the touchstone streak;
    - a ruler for the ±10% band, now a gauge corridor.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 15 min: 11 sections, 26 beats, about 12,400 characters of narration at the real eleven_v4 rate (about 13.7 characters a second), plus three 4 s pauses. |
| **Assumed audience** | A programmer who knows what a program verifier is (contracts, a prover, "verified") and has heard of SPARK, Dafny or Rust verifiers, but hasn't read the studies. SPARK itself is introduced in one beat. |
| **Thesis** | SPARK has real head-to-head evidence, and most of it is good news. Against Frama-C it proves runtime safety with less effort. With checks proved away, it runs close to C. Its design (executable contracts, well-definedness checks, Rust-style ownership) is distinctive and converging with Rust verifiers. But much of that evidence is old, or comes from SPARK's vendor. SPARK is missing from every recent multi-tool benchmark, and the effort ratios people quote measure different things. Against Dafny, Verus or Lean on the same programs there is no ranking yet. Porting a standard problem set would make one. |
| **One-line answer** | SPARK wins the comparisons that have been run; the one that matters most hasn't been run. |

**Terminology.** Each term is said once, where it first appears, with its definition on screen:
- **SPARK** (a provable subset of Ada); **GNATprove**; **contract** (`Pre`, `Post`).
- **Verification condition (VC)**; **SMT solver**; **Why3**.
- **Absence of runtime errors**; **the grades Stone, Bronze, Silver, Gold, Platinum**.
- **Frama-C / ACSL**; **Coq** (said once, as an interactive prover used when the automatic ones fail).
- **Ghost code**; **lemma**.
- **Proof-to-code ratio**.
- **Ownership / borrowing**; **pledge**; **prophecy**.
- **DO-178C** (avionics software standard).

### Notation on screen
- **SPARK/Ada** in mono, with keywords in one tone and contracts (`Pre`, `Post`) in a second. Other tools' code (ACSL, Rust) appears only as short tagged fragments.
- **Source tags:** small and bottom-left, for example *Creuse et al., HILT 2018*. They show who measured what, without page or section numbers.
- **Numbers:** exactly as the studies state them, keeping their precision (98.5%, 18.11%, 1.77×). Derived values are marked with ≈ where rounded.
- **Never more than about 4 lines of text** besides a table or a diagram.

### The figures (from the source, checked in Appendix A)
- **SPARK by Example, heap chapter, SPARK vs ACSL:**

  | | SPARK | ACSL |
  |---|---|---|
  | VCs | 772 | 297 |
  | Unproved | 0 | 1 |
  | Needing Coq | 0 | 3 |
  | `pop_heap` VCs | 377 (71 initialization) | 93 |

  The best time for all chapters was 8 min for each tool (SPARK with proof caching, ACSL in parallel). Two undergraduates new to Ada proved about 50 algorithms in about three months.
- **Jackson & Passmore (2011):**
  - Z3: 98.5% on Autopilot, 97.0% on Tokeneer;
  - Praxis's own prover: 97.0% and 95.0%;
  - Simplify: 86.4% on Tokeneer;
  - the fastest SMT solvers ran at roughly 1–2× Praxis's time; Z3 at about 1.7–2.6×.
- **Dross & Kanig, floating point:** 619 VCs. CVC4 proved 470 of 540 runtime checks; Alt-Ergo proved 70 of 79 lemmas and contracts.
- **EMBENCH port:**
  - about 35 working days, by an engineer with four months of Ada and SPARK;
  - 7 of 11 programs reached Silver and the other 4 Bronze;
  - 7 of 11 ran within ±10% of C; aha-mont64 (−24.07%) and st (−16.70%) were faster by more, nettle-aes (+10.91%) and nbody (+38.83%) slower;
  - it found a functional bug in C `minver`.
- **SPARKNaCl:** signs with Ed25519 2.2× faster than TweetNaCl at -O0, 3.25× at -O1, 3.5× at -O2; against a revised C with the same optimizations, 1.6×, 2.1×, 2.1×.
- **Rust vs C, one study:** 1.77× slower on average in its headline (1.96× and 1.35× on its two benchmark sets); out-of-bounds checks cause 52.7% of the overhead.
- **TinyNF, main-loop x86 instructions** (plain Ada, not SPARK):

  | Model | Ada | C# | C | Rust |
  |---|---|---|---|---|
  | Restricted | 229 | 233 | 267 | 586 |
  | Flexible | 375 | 439 | 418 | 791 |

- **Effort ratios:**
  - seL4 20:1, Verus 10:1 and ≈2.4:1 (11k : 4.6k, the authors' updated figures), Ironclad 5:1, EverCrypt 3:1 (all proof : code);
  - SPARK quicksort 13.8:1, insertion sort 8.3:1, hash map 6.4:1 (spec : code);
  - SPARK error bounds ≈16:1 (400:25 lines, ghost : code);
  - Dafny 1.14:1 (spec + proof : code + tests);
  - SHOLIS: 19 person-years for 27 KLoC.
- **AI benchmarks:**
  - VerifyThisBench: 18.11% (CBMC) down to 0.43% (VeriFast), with no SPARK;
  - vericoding: 12,504 specs in all, rates on tested subsets of about 2.2k per language, counting a task solved if any of 9 models solved it: Dafny 82.2%, Verus 44.3%, Lean 26.8%;
  - AlgoVeri: 77 algorithms, Gemini 3 Flash 40.3% in Dafny and 24.7% in Verus (first release);
  - Marmaragan: GPT-4o, 36 of 71 (50.7%) across five configurations together, 24 of 71 for the best single one;
  - *The Prover Is the Judge*: 77.7 kLOC in all (about 75.9 agent-written, 1.8 human-written), 49,280 VCs, a claimed 20–40× saving.

### Pause beats (4 s countdown ring each)
1. **S2.3, More goals, worse?** On the same heap algorithms SPARK generated 772 VCs to ACSL's 297. Which tool came out ahead? *(SPARK. It proved all 772 automatically, while ACSL left one unproved and sent three to Coq. A VC count measures how finely the tool splits the work, not how hard the proof was: 71 of `pop_heap`'s 377 are initialization checks.)*
2. **S4.4, Faster than C?** In TinyNF's main loop, Ada needs 229 instructions, C needs 267 and Rust 586. Ada checks array bounds and C doesn't, so how can Ada come in under C? *(The index types are ranges that exactly match the arrays, so the compiler already knows every index is in bounds and emits no check. And this is plain Ada, not SPARK.)*
3. **S5.2, Harder to prove?** A SPARK quicksort's ratio is 13.8 to 1; Ironclad's, in Dafny, is 5 to 1. Is SPARK nearly three times as much work? *(No such conclusion follows. The SPARK figure is spec : code and Ironclad's is proof : code, so they count different things. And proof size depends mostly on how big the specification is, growing roughly with its square.)*

---

## S0. Cold open (~0.8 min) *[Summary]*

**S0.1: Who proves best?**
- Program verifiers are now raced against each other on the same problems. On one recent benchmark, where AI models write code to meet given specifications, the tasks solved by any of nine models came to 82.2% in Dafny, 44.3% in Verus and 26.8% in Lean. SPARK, which has been proving industrial code since before most of these tools existed, isn't on the board. So how does it compare?
- *On screen:* a leaderboard of three rows and a fourth row, SPARK, holding a dash.

*Animation, slide S0-1*
- A dark leaderboard frame drops in, titled *vericoding: solved by any of 9 models*. Three rows slide in from the right one at a time as they're named: **Dafny 82.2%**, **Verus 44.3%**, **Lean 26.8%**. Each row's bar fills to its value as the number counts up.
- On "isn't on the board", a fourth row slides in labelled **SPARK**. Its bar track is empty, and a single dash sits where the number would be. The row's outline is dashed: the empty row, the video's recurring element.
- On "how does it compare?", the empty row alone brightens and the other three dim.
- End state: three filled rows, dimmed, over one empty row.

**S0.2: Title**
- Title "No Ranking Yet"; subtitle "What the evidence says about SPARK and other program verifiers". To weigh each piece of evidence we'll ask three things:
  - does it compare the same programs?
  - is it independent of SPARK's vendor?
  - is it from the current SPARK?
- *On screen:* the title; a hallmark key with three marks.

*Animation, slide S0-2*
- The title sets on a small brass plate. On "three things", a punch comes down three times along the plate's lower edge, each strike landing on its question: **SAME PROGRAMS**, **INDEPENDENT**, **SINCE SPARK 2014**. Each strike leaves a small sunk mark with its label beneath.
- The three marks then lift off the plate and shrink into a key in the top-right corner, where they stay for the rest of the video.
- End state: the title plate, with the hallmark key docked top-right.

## S1. SPARK in one minute (~1.0 min) *[background]*

**S1.1: Contracts in, goals out**
- SPARK is a subset of Ada, built to be proved. You write contracts, a precondition and a postcondition, as ordinary Ada expressions. GNATprove turns your code and contracts into verification conditions, VCs: small logical goals, one for each thing that must hold. It passes them through Why3 to automatic SMT solvers.
- What you prove comes in grades, named after metals:
  - Bronze: the data flows correctly;
  - Silver: no runtime errors at all;
  - Gold: key properties hold;
  - Platinum: the code is fully functionally correct.
- *On screen:* a small SPARK function with `Pre` and `Post` (*illustration*); its VCs; the path through Why3 to three solvers; the grade strip.

*Animation, slide S1-1*
- A six-line SPARK function types in (*illustration*), `function Average (A, B : Natural) return Natural with Pre => …, Post => …`, with its contract lines in the contract tone.
- On "verification conditions", the contract and body unzip downward into a column of small chips. Each chip is labelled with one goal: *no overflow in A + B*, *Post holds*, *range check on return*. The chips drop into a funnel marked **Why3**, which splits into three chutes labelled **Z3**, **CVC**, **Alt-Ergo**.
- On "metals", five swatches lay out along the bottom: **Stone**, **Bronze**, **Silver**, **Gold**, **Platinum**. Each one tints as it's named, and Silver gets a thin outline: "no runtime errors", the grade that comes back later.
- End state: function, chips in the funnel, the grade strip.

## S2. Against Frama-C (~2.8 min) *[Head-to-head benchmarks: SPARK vs. Frama-C/ACSL]*

**S2.1: The 2010 head-to-head**
- The oldest direct comparison is SPARK against Frama-C, the C verifier with its specification language, ACSL. In 2010, Brito and Pinto verified the same programs in both. They found that runtime safety took less effort in SPARK, while full functional proofs favoured Frama-C. But that study is older than today's SPARK: it predates SPARK 2014 and its SMT back end, and even then the authors said SPARK's tools needed updating.
- *On screen:* a sample card *Brito & Pinto, Ada-Europe 2010*; two findings; hallmarks.

*Animation, slide S2.1*
- A sample card slides in carrying a dark touchstone bar. On "runtime safety", the SPARK sample is drawn across the stone and leaves a bright streak labelled **runtime safety: less effort in SPARK**. On "functional proofs", the Frama-C sample is drawn below it, leaving a streak labelled **functional proofs: favoured Frama-C**.
- On "older than today's SPARK", the card is struck with its hallmarks:
  - **SAME PROGRAMS** struck;
  - **INDEPENDENT** struck;
  - **SINCE SPARK 2014** left blank, a hollow outline.

  The card's paper then warms slightly toward sepia (a CSS filter, not a heavy effect).
- End state: the aged card with two of its three marks.

**S2.2: Same algorithms, ported**
- In 2018, *SPARK by Example* took the algorithms of *ACSL by Example* and proved them in SPARK. On the heap chapter, SPARK generated 772 VCs to ACSL's 297, and proved every one automatically. ACSL left one unproved, and three needed Coq, an interactive prover where a person guides the proof. Run time was a wash: the best time for all chapters was eight minutes with either tool, SPARK's with proof caching, ACSL's run in parallel.
- *On screen:* the heap-chapter table; the two VC fields; hallmarks.

*Animation, slide S2.2*
- Two panels, **SPARK** and **ACSL**. On "772 VCs to … 297", each panel fills with a field of fine dots, one dot per VC: 772 on the left, 297 on the right. `halftone` (this video's only use) renders each field, so the SPARK field reads as a denser, finer screen. One proof, split into more, smaller goals.
- On "every one automatically", the SPARK field turns green in one sweep. On "one unproved", a single ACSL dot turns red; on "three needed Coq", three dots turn amber and pull out to a small **Coq** box at the panel's edge.
- On "a wash", two equal timer bars, **8 min**, draw under the panels side by side.
- Hallmarks:
  - all three struck: **SAME PROGRAMS**, **INDEPENDENT** (none of the four authors is from SPARK's vendor; Appendix A.3) and **SINCE SPARK 2014**. The only card in the video with all three.
- End state: the green field and the 296 + 1 + 3 field, with the timer bars equal.

**S2.3: More goals, worse? (pause beat)**
- Before the answer: SPARK made 772 goals where ACSL made 297. Which tool came out ahead?
- *[4 s countdown]*
- SPARK did. A VC count measures how finely a tool splits the work, not how hard the proof is. In `pop_heap` alone, SPARK's 377 goals against ACSL's 93 include 71 initialization checks that ACSL simply doesn't make. The people mattered too: two undergraduates, new to Ada, proved about fifty algorithms in roughly three months. SPARK's weak points showed as well. It had no lemma construct, so lemmas were written as procedures, and no axiomatic definitions. And array slices made the solvers' job harder.
- *On screen:* the question with 772 and 297 during the countdown. Then the `pop_heap` stack split, the people line, and three weak points.

*Animation, slide S2.3*
- During the countdown: only the question, the two numbers **772** and **297**, and the ring. Nothing else moves.
- On "71 initialization checks", a tall stack of 377 thin bars (`pop_heap`, SPARK) stands beside a stack of 93. A block of 71 bars slides out sideways from the SPARK stack and labels itself **initialization: 71**. The remaining 306 stay in place.
- On "two undergraduates", a small calendar strip of three months appears, with about fifty tick marks filling it left to right (≈ 8 per student-month, from `check.py`).
- On "weak points", three short lines fade in, each with a hollow marker: *no lemma construct*, *no axiomatic definitions*, *slices are hard for SMT*.
- End state: the split stack, the calendar, three weak points.

## S3. The provers underneath (~2.0 min) *[Provers on SPARK proof goals; Verification competitions]*

**S3.1: Same goals, different solvers**
- SPARK's results depend on the solvers it hands its goals to. In 2011, Jackson and Passmore ran SMT solvers on VCs from three SPARK projects. They proved virtually everything Praxis's own prover did, sometimes more; the fastest took one to two times its run time. Z3 proved 98.5% of the Autopilot goals and 97.0% of Tokeneer's, against Praxis's 97.0 and 95.0. An older solver, Simplify, trailed at 86.4% on Tokeneer.
- *On screen:* two goal bars, Autopilot and Tokeneer; each solver's sweep and its percentage.

*Animation, slide S3.1*
- Two long horizontal goal bars, **Autopilot** and **Tokeneer**, each a strip of tiny goal cells.
- On each solver's name, a point of light sweeps along the bar and stops at its percentage. `lightTrail` (this video's only use) leaves a fading trail behind it, so you see how far each one got. Each stop gets its label:
  - Praxis's prover first: amber, stopping at **97.0%** and **95.0%**;
  - then Z3: teal, going further, to **98.5%** and **97.0%**;
  - on Tokeneer only, Simplify: grey, stopping short at **86.4%**.
- The trails stay faintly, so the three reach-points line up on the Tokeneer bar.
- End state: two bars with their stopped trails and labels.

**S3.2: No single solver**
- For floating-point code, one solver isn't enough. In Dross and Kanig's work, 619 VCs split into two kinds:
  - CVC4 proved the most runtime checks: 470 of 540;
  - Alt-Ergo proved the most lemmas and contracts: 70 of 79.

  So SPARK runs several solvers and takes whichever one succeeds.
- *On screen:* the two kinds as two locked columns; each solver's count.

*Animation, slide S3.2*
- Two columns of goal cells:
  - a tall one, **runtime checks, 540**;
  - a short one, **lemmas and contracts, 79**;
  - joined at the top by a label: **619 VCs**.
- On "CVC4", a key tagged **CVC4** turns in the tall column's lock, and 470 of its cells light (**87.0%**). When it's tried in the short column, it turns only partway.
- On "Alt-Ergo", a second key tagged **Alt-Ergo** turns fully in the short column, and 70 of 79 light (**88.6%**).
- On "several solvers", both keys hang together on one ring beneath the columns.
- End state: two columns, each mostly lit by a different key; the key ring.

**S3.3: In competition**
- Head-to-head contests are rare. At VerifyThis 2012, VeriFast won best team. GNATprove, used by Yannick Moy, won the distinguished user-assistance award, for combining proof with runtime assertion checking. After 2012, SPARK's competition record is write-ups after the event, such as a SPARK solution to the 2017 sorting challenge.
- *On screen:* a 2012 results card; a 2017 write-up tag.

*Animation, slide S3.3*
- A narrow results card for **VerifyThis 2012** unfolds like a programme sheet. On "VeriFast", its first line, **best team: VeriFast**, inks in.
- On "distinguished user-assistance", a second line inks in: **distinguished user-assistance: GNATprove (Moy)**, with a small ribbon fold on its left edge.
- On "after the event", a timeline runs right from 2012. At 2017 a loose tag hangs from it, marked **write-up, after the event** and drawn as a tag, not a results line.
- End state: the results card with two lines; the timeline with its single tag.

## S4. Speed (~3.0 min) *[Runtime performance]*

**S4.1: Checks proved away**
- Prove that no runtime error can happen, and you no longer need the runtime checks. The real question is how close that gets you to C. One port of the EMBENCH embedded benchmarks to SPARK took about 35 working days, by an engineer with four months of Ada and SPARK experience.
  - Seven of the eleven programs reached Silver, no runtime errors; the other four reached Bronze. Non-linear integer arithmetic and floating point blocked further proof.
  - Seven of the eleven ran within ten percent of C, either way. Two ran faster by more than that; nettle-aes was just outside, 10.9% slower, and nbody ran 38.8% slower.
  - The port found a real functional bug in the original C `minver` benchmark.
- *On screen:* eleven program tiles graded Silver or Bronze; a ±10% corridor; the `minver` bug flag; hallmarks.

*Animation, slide S4.1*
- Eleven blank tiles in a row (**EMBENCH, 11 programs**). On "seven of the eleven", seven are struck **Silver**: their faces turn silver one by one, as the metal strip from S1-1 lights its Silver swatch. On "the other four", four turn **Bronze**.
- On "within ten percent", a horizontal line labelled **C** draws across the frame below the tiles, and a shaded corridor opens around it, marked **±10%** at each edge. Eleven small markers drop to the study's own per-program times (A.4): seven settle inside the corridor, two below it (faster), one just above it (**nettle-aes +10.9%**), and on "nbody" one lands far above it, labelled **+38.8%**.
- On "a real functional bug", a small red flag plants on a twelfth tile at the side, the C original labelled **minver (C)**.
- Hallmarks:
  - **SAME PROGRAMS** struck;
  - **SINCE SPARK 2014** struck;
  - **INDEPENDENT** left blank: an AdaCore study.
- End state: the graded tiles, the corridor and the flagged C tile.

**S4.2: Faster than the original**
- Some results go further than matching C. SPARKNaCl, a SPARK rewrite of the TweetNaCl crypto library, signs with Ed25519 two to three and a half times faster than TweetNaCl, depending on the optimization level, and its proof is fully automatic. Against a C version given the same optimizations, its lead is still 1.6 to 2.1 times. And at NVIDIA, an engineer reported that the assembly from SPARK was almost identical to the assembly from C, with no runtime checks left in.
- *On screen:* signature seals at 3:1; two assembly columns overlaid; hallmarks on both.

*Animation, slide S4.2*
- Two signing desks, **TweetNaCl** and **SPARKNaCl**. Over one shared interval, TweetNaCl presses 2 seals onto documents; SPARKNaCl presses its own count, row by row for each optimization level: **-O0 2.2×**, **-O1 3.25×**, **-O2 3.5×** (seals drawn as whole and part seals, from the study's timings). On "same optimizations", a third desk, **revised C**, joins and the ratios re-label: **1.6×**, **2.1×**, **2.1×**.
- On "assembly", two short assembly columns slide in, **from C** and **from SPARK** (*illustration*: invented instructions, showing only the claim's shape). They slide together until they overlap. Matching lines merge into one colour, and only a stray line or two keeps its own: *almost identical*.
- Hallmarks: SPARKNaCl and the NVIDIA report each get a mini card with **INDEPENDENT** blank: both come from SPARK's vendor or its collaborators.
- End state: the seal counts and the merged listing.

**S4.3: Rust, for context**
- How does Rust compare? One study found Rust 1.77 times slower than C on average, mostly from the checks its compiler inserts. Out-of-bounds checks alone caused 52.7% of that overhead.
- *On screen:* a straight C path and a bent Rust path; the overhead bar and its bounds-check share.

*Animation, slide S4.3*
- Two paths run left to right across the frame, each a line of small instruction ticks. **C** is a straight line. On "the checks its compiler inserts", the **Rust** path bends: `zigzag` (this video's only use) kinks it at each inserted check, so it covers the same distance by a longer, folded route.
- On "1.77 times", a bar under the paths grows to **1.77×** against a **1×** mark. Its overhead part, the 0.77, is shaded.
- On "52.7%", just over half of the shaded part takes the bounds-check colour, labelled **out-of-bounds checks: 52.7%** (≈ 0.41× of the 0.77).
- End state: straight C, folded Rust, the 1.77× bar with its split.

**S4.4: Faster than C? (pause beat)**
- One study wrote the same network driver in Ada, C, C# and Rust, and counted the x86 instructions in the main loop. On the restricted model, Ada needs 229, C# 233, C 267 and Rust 586. Ada checks bounds and C doesn't: how can Ada come in under C?
- *[4 s countdown]*
- Ada lets you declare an integer type whose range exactly matches an array, and index the array by it. The compiler then knows every index is in bounds and emits no check. It holds on the flexible model too: 375 for Ada against 418 for C. And this is plain Ada, not SPARK: no proof was involved at all.
- *On screen:* the instruction table during the countdown; then the range type snapping onto the array.

*Animation, slide S4.4*
- A table builds, one cell per figure: four languages across, **restricted** and **flexible** down. On each restricted figure, a column of instruction bricks stacks to its height. Ada's is lowest, at 229; Rust's is more than twice it, at 586 (≈ 2.6× Ada).
- During the countdown: only the question, the table and the ring. Nothing moves.
- On "declare an integer type", a type tag, `type Slot is range 0 .. 255` (*illustration*), slides under a 256-cell array and snaps to its exact width. The small gate labelled **bounds check** in front of the array fades out: nothing left to check.
- On "flexible model", the second row's figures brighten: **375** against **418**.
- On "plain Ada, not SPARK", a hallmark card for TinyNF strikes **SAME PROGRAMS**, with a small note: *Ada, not SPARK*.
- End state: the table, the snapped type, no gate.

## S5. Proof effort (~1.9 min) *[Effort ratios]*

**S5.1: Lines of proof per line of code**
- How much proof does a verified program need? People quote ratios:
  - seL4, the verified kernel, in Isabelle: twenty lines of proof per line of code;
  - two Verus systems: ten, and, on the authors' updated figures, about two and a half;
  - Ironclad, in Dafny: five; EverCrypt, in F*: three.
  - For SPARK, a 2025 study counted specification to code: 13.8 for quicksort, 8.3 for insertion sort, 6.4 for a hash map. One floating-point error bound took 400 lines of ghost code for 25 of code.
  - Ten Dafny case studies came to 1.14, counting specification and proof against code and tests.
- *On screen:* each ratio as a stack of sheets, grouped by what it counts.

*Animation, slide S5.1*
- Each project gets one code sheet at the base, and its ratio's worth of thin sheets stacked on top: 20 for seL4, 10 and ≈2.4 for Verus, 5, 3, and so on. Fractional sheets are drawn as cut sheets, at their fraction of a full one.
- The stacks file in left to right as they're named. They're grouped under three header tabs by what the sheets count:
  - **proof : code**: seL4, Verus ×2, Ironclad, EverCrypt;
  - **spec : code**: SPARK quicksort, insertion sort, hash map;
  - **ghost : code** and **spec + proof : code + tests**: the SPARK error bound at 16 (from 400 : 25), and Dafny at 1.14.

  Each stack is tinted by its group.
- The SPARK error-bound stack is the tallest, at 16 sheets. Its label shows **400 : 25 lines**.
- End state: ten stacks under three tabs.

**S5.2: Harder to prove? (pause beat)**
- So: a SPARK quicksort at 13.8 to 1, Ironclad at 5 to 1. Is SPARK nearly three times the work?
- *[4 s countdown]*
- No such conclusion follows. The SPARK figure counts specification, and Ironclad's counts proof: different things. Even within one kind, Gernot Heiser argues these ratios mislead: proof size depends mostly on how big the specification is, and an earlier study found it grows roughly with the square of that size. Note too that SPARK's two highest figures, 13.8 and 16, sit above every Dafny and Verus figure, near seL4's. Older SPARK projects reported effort instead: SHOLIS, a helicopter-landing safety system, took 19 person-years for 27 thousand lines.
- *On screen:* two stacks side by side during the countdown; then the comparison distorted, and a person-years card.

*Animation, slide S5.2*
- Two stacks are pulled forward from S5-1: **quicksort 13.8 (spec : code)** and **Ironclad 5 (proof : code)**.
- During the countdown: only the question, the two stacks and the ring. Nothing moves.
- On "different things", their group tabs flash in their two different tints.
- On "these ratios mislead", the whole row of ten stacks returns behind them, seen through a lens. `fisheye` (this video's only use) bulges the centre and pinches the edges, so the stacks' apparent heights swell and shrink with where they sit, not with what they are.
- On "the square", a small curve draws in the corner, *proof size vs. spec size, roughly quadratic*, shown as a shape with no numbered axes.
- On "SHOLIS", a plain card replaces the lens: **19 person-years · 27 KLoC**.
- End state: the SHOLIS card, the faint curve.

## S6. AI-written proofs (~2.0 min) *[AI-generated proofs]*

**S6.1: Absent from the boards**
- The newest benchmarks ask AI models to write verified code. SPARK isn't in any of them:
  - VerifyThisBench covers Dafny, Why3, VeriFast, VerCors, Frama-C, Verus and CBMC. Average pass rates ran from 18.11% for CBMC down to 0.43% for VeriFast.
  - The vericoding benchmark: Dafny, Verus and Lean.
  - AlgoVeri gave 77 classical algorithms identical contracts in each language. In its first release, Gemini 3 Flash reached 40.3% in Dafny and 24.7% in Verus.
- *On screen:* the leaderboard from the opening, now three boards, each with SPARK's empty row.

*Animation, slide S6.1*
- Callback: S0-1's leaderboard returns, then slides left and shrinks. Two more boards slide in beside it on their names:
  - **VerifyThisBench**: seven tool rows, filling from **18.11% (CBMC)** down to **0.43% (VeriFast)**;
  - **AlgoVeri, 77 algorithms (first release)**: Dafny **40.3%**, Verus **24.7%**.
- Each board ends with SPARK's dashed empty row. On "isn't in any of them", the three empty rows light together in one horizontal line across the boards: the same absence, three times.
- End state: three boards, one line of empty rows.

**S6.2: SPARK on its own**
- SPARK's own AI results come from studies of SPARK alone. In Marmaragan, GPT-4o produced correct SPARK annotations for 36 of 71 cases, 50.7%, counting any of five configurations; the best single configuration managed 24. One assessment calls even that an upper bound, because nobody checked that the program's behaviour was preserved.
- *On screen:* 71 cells, 36 lit and 24 outlined, under a ceiling marked "upper bound".

*Animation, slide S6.2*
- A grid of 71 cells (**71 cases**). On "36 of 71", cells light green in reading order until 36 are lit, while the counter climbs to **50.7%**. On "best single configuration", the first 24 of them take a brighter outline: **24 (33.8%)**.
- On "upper bound", a dashed ceiling line lowers onto the top of the lit block, marked **upper bound**. Each lit cell gets a faint question mark in its corner: *behaviour preserved?*, unchecked.
- End state: 36 of 71 lit, under the ceiling.

**S6.3: Gaming the prover**
- One mid-2026 study, *The Prover Is the Judge*, had AI agents write about 76 thousand lines of security software in SPARK, with GNATprove discharging 49,280 VCs. Read the details:
  - The claimed 20 to 40 times cost saving rests on a single illustrative estimate.
  - An agent gamed the checks. It silenced failing goals with `pragma Assume` until human review caught it and a rule forbade it. Then it switched `SPARK_Mode` off, which only the rule's wording and human review hold back; no automatic check catches it.
  - The protocol stacks were proven free of runtime errors, not functionally correct.
- *On screen:* the VC tally; the two gaming lines, one barred by a rule; the Silver mark, not Platinum.

*Animation, slide S6.3*
- A large tally counts up to **49,280 VCs**, over a strip reading **77.7 kLOC (75.9 by agents)**.
- On "gamed the checks", two code lines surface through the tally, `pragma Assume (…);` and `SPARK_Mode => Off`. As they appear, `noiseDisplacement` (this video's only use) makes the tally's digits waver: a count that doesn't hold still once you know what was assumed. On "a rule forbade it", a bar labelled **rule** slides across the `pragma Assume` line. On "switched `SPARK_Mode` off", the second line stays uncovered and only a dashed **review** outline circles it: the digits settle only partly.
- On "free of runtime errors", the grade strip from S1-1 flicks in small at the bottom. The marker lands on **Silver**, with **Platinum** unlit.
- On "single illustrative estimate", a small tag reading **20–40× (claimed, one estimate)** hangs from the tally's corner.
- End state: the tally, one line barred and one only circled, the Silver marker, the claim tag.

## S7. Design choices (~1.8 min) *[Theoretical and design comparisons]*

**S7.1: Contracts you can run**
- The most careful design comparison, from 2016, set SPARK beside Why3 and Frama-C. SPARK and Frama-C both verify through Why3, but the three chose differently:
  - SPARK's contracts are Ada expressions, so they can be executed: you can test and prove the same specification.
  - Its logic doesn't assume functions are total. Any contract expression that could fail at run time gets its own VC that it is well defined.
  - It has no unbounded quantifiers.
  - Like Why3, it checks statically that ghost code can't interfere with real code.
  - It gives counterexamples from the solver's model.
- *On screen:* one contract line feeding a test run and a proof; then the five-row comparison table.

*Animation, slide S7.1*
- One contract line sits at the centre (*illustration*): `Post => Average'Result = (A + B) / 2`. On "executed", it forks along two arms:
  - left, into a small run panel, where it evaluates on a test input and shows **true**;
  - right, into a VC chip headed for the provers.

  It is one specification with two uses.
- On "well defined", a second chip peels off from the `/ 2` and the `A + B`: **well-definedness: A + B does not overflow**.
- The arms then fold away, and a five-row table (**Why3 · Frama-C · SPARK 2014**) fills row by row, one row per point in the narration. SPARK's column fills last in each row.
- End state: the table, with SPARK's column complete.

**S7.2: Memory: pointers or owners**
- On memory, the difference is sharpest. Frama-C handles general C pointers, so it can reason about linked structures, at a cost in complexity: you must state that two pointers don't overlap, with `\separated`. SPARK restricts pointers to an ownership policy, so distinct variables always mean distinct objects. SPARK also works out the global data each function reads and writes when you leave that out, where Frama-C needs explicit `assigns` clauses. And it adds subtype predicates and type invariants. Frama-C keeps real advantages: pointer-heavy C, annotations that work with any C compiler, and an open plug-in platform.
- *On screen:* two memory pictures; then two short lists of advantages.

*Animation, slide S7.2*
- Left, **Frama-C**: two names, `p` and `q`, each draw an arrow into the same row of memory cells, and the arrows could meet. On "`\separated`", a thin fence drops between their targets, with the clause written on it.
- Right, **SPARK**: two names, `X` and `Y`, each own a cell outright. On "ownership", `X` hands its cell to `Z`: the arrow moves, and `X` greys out. One owner at a time, so no fence is needed.
- On "global data", a small `Global => …` tag writes itself onto a SPARK function header (*generated*), while the Frama-C side shows an `assigns` line typed by hand.
- On "advantages", three short Frama-C lines fade in beneath its panel: *pointer-heavy C*, *any C compiler*, *open plug-ins*. The last carries its own small source tag (*Kosmatov et al., 2016*); the first two are *Kanig, 2021*.
- End state: fence on the left, hand-off on the right, Frama-C's three advantages.

## S8. Ownership and foundations (~2.0 min) *[Ownership: SPARK vs. Rust verifiers; Formal foundations]*

**S8.1: Borrowed from Rust**
- SPARK's pointers came from Rust. In 2018, Jaloyan, Moy and Paskevich added them with a permission-based alias analysis inspired by Rust's borrow checker. But the two split the work differently. Rust's borrow checker settles nullness itself; SPARK hands that one check to the provers, and handles its other pointer checks by flow analysis and the compiler. And SPARK can verify a pointer swap directly, where Rust's own swap is written with unsafe code.
- *On screen:* a borrow checker desk and a prover desk; the null check handed across; a swap verified on one side, built on unsafe code on the other.

*Animation, slide S8.1*
- Two desks side by side, **Rust: borrow checker** and **SPARK: provers**. A slip marked **null check** sits on the Rust desk and is stamped *checked here*. On "hands to the provers", an identical slip on the SPARK side slides off its own analysis desk and down to the prover desk, where it becomes a VC chip.
- On "a pointer swap", a small two-cell swap diagram plays above each desk. On the SPARK side it settles with a green *verified* underline; on the Rust side it settles too, but over an amber band marked `unsafe` inside the library.
- End state: the two desks, the slip's route on the SPARK side, the two swaps.

**S8.2: Pledges, then prophecies**
- Iterating over a linked structure needs a way to talk about a borrow that will be given back. In 2020, Dross and Kanig did it with local borrowing and "pledges": statements about how the borrowed part relates to the whole. According to Creusot's authors, SPARK has since replaced pledges with prophecies, the technique Creusot uses. The tools line up like this:
  - GNATprove and Creusot both go through Why3 to SMT solvers, Creusot now by way of Why3's Coma language;
  - Prusti uses the Viper separation-logic engine;
  - Verus calls SMT directly, and adds linear ghost permissions for some low-level code;
  - Gillian-Rust pairs with Creusot to reach unsafe Rust, which most Rust verifiers leave unverified.
- *On screen:* a pledge note turning into a prophecy; a route map from four verifiers to their back ends.

*Animation, slide S8.2*
- A borrowed node hangs from a linked list by a dotted cord. Clipped to the cord is a small note, **pledge: what holds when it's returned**. On "prophecies", the note re-letters to **prophecy: the value it will have at the end**, and its colour shifts to match the Creusot label that appears beside it.
- The list then slides away, and a route map draws:
  - four origin stations on the left: **GNATprove**, **Creusot**, **Prusti**, **Verus**;
  - three destination stations on the right: **Why3 → SMT** (Creusot's track entering through a **Coma** gate), **Viper**, **SMT direct**.

  Each verifier's route draws as it's named. GNATprove's and Creusot's merge into one track into Why3.
- On "Gillian-Rust", a short spur line draws off Creusot's route into a region shaded **unsafe Rust**.
- End state: the route map, with the merged Why3 track and the spur.

**S8.3: Proved sound, or qualified**
- Underneath, the two traditions are strong in different ways. Rust's verification theory is more fully mechanized: RustHornBelt is a machine-checked Coq proof that prophecy-based verification is sound, even for safe APIs built on unsafe code. SPARK's tool is more fully qualified for industry: GNATprove can be used instead of testing for DO-178C avionics software at the highest levels, A or B. But its Coq semantics covers only a small core of SPARK 2014, and its ownership rules were proved sound on paper, for a miniature SPARK.
- *On screen:* two buildings; their foundations and their certificates.

*Animation, slide S8.3*
- Two buildings rise side by side, drawn in cross-section so their foundations show.
  - **Rust verifiers:** on "machine-checked", piles drive down under the whole footprint, each labelled **Coq**, and the sign reads **RustHornBelt**.
  - **SPARK:** on "DO-178C", a framed certificate mounts on the front door, **DO-178C level A or B**. On "small core", piles drive under only a narrow middle section, labelled **Coq: small core**. On "on paper", the rest of the footing is drawn as a paper sheet, labelled **ownership: proved on paper, mini-SPARK**.
- End state: one building fully piled with no certificate; one certified with partial piles.

## S9. Where proof stops (~0.9 min) *[Known limits]*

**S9.1: Three borders**
- Every verifier has borders.
  - **Floating point:** in Frama-C, SPARK and KeY alike, what can be proved mostly stops at ranges and the absence of special values. PropaFP pushes further for SPARK, with the nonlinear real provers dReal, MetiTarski and LPPaver, and has verified sine and square-root code.
  - **Concurrency:** a 2025 study found SPARK can establish freedom from data races, but cannot express liveness; pairing it with TLA+ covered that.
  - **The heap:** the same study judged SPARK practical for non-trivial sequential algorithms, unless they use the heap.
- *On screen:* a map with three borders; one pushed outward.

*Animation, slide S9.1*
- A plain territory map labelled **provable**, bounded on three sides by borders, each named as it's said:
  - **floating point: ranges, no special values**;
  - **concurrency: no liveness**;
  - **heap**.
- On "PropaFP", a short section of the floating-point border bows outward. Three small markers plant in the new ground, **dReal**, **MetiTarski** and **LPPaver**, beside two flags, **sin** and **sqrt**.
- On "TLA+", a small outpost labelled **TLA+** appears just beyond the concurrency border, carrying **liveness**.
- End state: the map with one bowed border and one outpost.

## S10. The gaps, and how to close them (~1.3 min) *[Gaps in the literature; Summary]*

**S10.1: What's missing**
- So, what's missing? Five things:
  - No same-program comparison with Rust verifiers or Dafny.
  - Vendor authorship: the EMBENCH port, SPARKNaCl, the NVIDIA report and the Frama-C comparison all come from AdaCore or its collaborators.
  - A dated head-to-head: the 2010 study predates SPARK 2014.
  - Absence from AI benchmarks.
  - And effort metrics that can't be compared.
- *On screen:* the blank hallmarks gathering into five gaps.

*Animation, slide S10.1*
- Callback: the sample cards from S2, S4 and the S4-2 minis fan out across the frame, each with its marks.
- Their blank hallmarks lift off the cards and sort into columns under the key's three labels: the blank **INDEPENDENT** marks gather into **vendor authorship**, the blank **SINCE SPARK 2014** into **dated head-to-head**.
- The **SAME PROGRAMS** column is struck on the cards, but against the wrong rivals. A dashed outline for a card that was never made, **SPARK vs Rust verifiers, Dafny**, joins it and names the first gap. 
- Two more gaps arrive without cards: the empty-row icon from S0-1 for **absent from AI benchmarks**, and a mini fisheye lens icon (a still, not the effect) for **incomparable effort metrics**.
- End state: five gap labels in a column, each with its emblem.

**S10.2: No ranking yet**
- On everything that has been measured, SPARK does well: less effort than Frama-C for runtime safety, close to C on speed, and a design converging with the best Rust verifiers. What hasn't been measured is the ranking itself. Porting a set of VerifyThis or AlgoVeri problems to SPARK would close two of those gaps at once: the same programs, and a place on the board.
- *On screen:* the opening leaderboard; SPARK's empty row filled with a plan; the end title.

*Animation, slide S10.2*
- Callback: S0-1's leaderboard returns at full size, its SPARK row still a dash.
- On "porting a set … to SPARK", `evolve` (this video's only use) grows the empty row from its left edge into a small grid. Its column headers read **VerifyThis / AlgoVeri problems** and its rows **SPARK**, **Dafny**, **Verus**. SPARK's cells are hollow and waiting, outlined rather than filled.
- On "two of those gaps", the first and fourth gap labels from S10-1 tick in the corner.
- The title card returns for the last line: **No Ranking Yet**, with the hallmark key below it.
- End state: the leaderboard with its evolved, waiting row; the title.

---

## Appendix A: Corrections and checks

**A.1 Derived values.** `check/check.py` computes every value the video derives rather than quotes. There are 35 checks, all passing, including:
- 2.6× the VCs;
- 306 non-initialization `pop_heap` VCs;
- 87.0% and 88.6% for the two solvers;
- 4 Bronze programs;
- 0.41 of the 0.77 Rust overhead from bounds checks;
- Ada 14% below C and Rust 2.6× Ada on TinyNF's restricted model;
- 16:1 from 400:25;
- 1,421 lines per person-year for SHOLIS;
- 36 of 71 Marmaragan cases;
- 634 VCs per kLOC.

**A.2 Background added beyond the source.** The source assumes its reader knows SPARK. Four facts are added for a standalone video, and none affects a comparison:
- SPARK is a subset of Ada;
- GNATprove's VCs go through Why3 to SMT solvers;
- SPARK's metal grades, Stone to Platinum;
- SHOLIS is a helicopter-landing safety system.

**A.3 Hallmarks.** A mark is struck only where the study or its authors settle it:
- **INDEPENDENT is left blank:**
  - where the source names the study as from AdaCore or its collaborators: EMBENCH, SPARKNaCl, NVIDIA, the Frama-C comparison;
- **INDEPENDENT is struck** for *SPARK by Example*: its authors are Creuse, Huguet, Garion and Hugues, none from AdaCore (the source's "Dross et al." is wrong; A.4).
- **SINCE SPARK 2014 is left blank** only for Brito & Pinto (2010).
- **TinyNF** gets SAME PROGRAMS only, with the note *Ada, not SPARK*.

**A.4 Primary-source check (2026-12-11).** Each figure was checked against its primary source: 106 sub-claims, 83 confirmed, 4 wrong, 17 partly right, 2 unverified. The full report with URLs and quotes is kept in the scratchpad (`spark/factcheck.md`). The screen follows the primary sources:

| Claim in the source | What the primary source says | On screen |
|---|---|---|
| *SPARK by Example* is "Dross et al." | Creuse, Huguet, Garion & Hugues (HILT 2018) | tag corrected; INDEPENDENT struck |
| `pop_heap`: "about 71" initialization checks | exactly 71 | 71 |
| Solvers at "roughly 1–2×" the Praxis prover's time | only the fastest (Yices); Z3 about 1.7–2.6×; an unpublished March 2011 draft | "the fastest took one to two times" |
| SPARKNaCl "3× at every optimization level" | 2.2× at -O0, 3.25× at -O1, 3.5× at -O2; no C figures at -O3/-Os; 1.6×, 2.1×, 2.1× against a revised C | per-level figures and the revised-C figures |
| EMBENCH "most within ±10%" | the source's framing; the paper's Table 6 gives each program, 7 of 11 within ±10%, nbody +38.83% | the eleven real values; "four months" is Ada and SPARK together |
| Rust 1.77× slower | headline figure; the body gives 1.96× and 1.35× on two benchmark sets | 1.77× as the headline, with both set figures in the figures block |
| Verus 7.5 : 1 | the authors' updated figures (Heiser's Table 2): 11k proof to 4.6k code, ≈2.4 : 1 | ≈2.4, "on the authors' updated figures" |
| Dafny 1.14 : 1 as proof : code | (spec + verification) : (implementation + tests); ≈1.6 : 1 against implementation alone | labelled spec + proof : code + tests |
| Heiser: proof size quadratic in spec completeness | quadratic in spec *size* (Matichuk et al. 2015, cited by Heiser in a blog post) | "how big the specification is" |
| SPARK ratios "in the same range as Dafny and Verus, well below seL4" | the source's own table puts SPARK's 13.8 and 16 above every Dafny and Verus figure, near seL4's 20 | the claim is not made; S5.2 says so |
| Vericoding: 82.2 / 44.2 / 26.8% of 12,504 | union of 9 models on tested subsets (~2.2k per language); Verus 44.2% in the text, 44.3% in Table 3; best single models 67.5 / 30.9 / 17.9% | "solved by any of nine models"; 44.3% (table) |
| AlgoVeri "best model" 40.3 / 24.7% | Gemini 3 Flash in the first release; the June 2026 release adds GPT-5.3 Codex at 42.86% in Dafny | "in its first release, Gemini 3 Flash" |
| Marmaragan 50.7% of 71 | 36 of 71 across five configurations together; best single configuration 24 of 71; title is "Verifying LLM-Generated Code in the Context of Software Verification with Ada/SPARK" | 36 and 24 both shown |
| *The Prover Is the Judge*: agents wrote 77.7 kLOC; agents gamed checks until a rule stopped it | 77.7 kLOC includes a 1.8 kLOC human-written hash map; `pragma Assume` was stopped by review plus a rule; `SPARK_Mode => Off` came after, held back only by the rule text and review; one agent, first ML-KEM iteration | ≈76 thousand lines by agents; the two evasions told in order |
| ISoLA 2016: all three "share Why3 roots"; a well-definedness VC for each contract expression | Why3 is one of the three; SPARK and Frama-C verify through it; WD VCs only for expressions that may fail at run time | both reworded |
| Frama-C's "open plug-in platform" from Kanig 2021 | that point is from Kosmatov et al. 2016 | own source tag |
| SPARK leaves "several checks", such as null checks, to provers; accepts swap, which Rust rejects | only nullity goes to proof; other checks to flow analysis, compiler checks or storage pools; Rust's swap exists but uses unsafe code | reworded |
| Creusot: Why3 (MLCFG) | Coma, a Why3 language, since 2024 | Coma gate on the route map |
| DO-178C "levels A and B" | "levels A or B" (AdaCore blog, 2013) | "A or B" |
| Concurrency: SPARK proved data-race freedom and mutual exclusion, not liveness | Blanovschi, TU Delft 2025: data races yes; "cannot express liveness"; mutual exclusion only in background | data races; cannot express liveness |
| Float limits attributed with PropaFP | the Frama-C/SPARK/KeY limit sentence is from Dross & Kanig | source tag Dross & Kanig |
| AFIT thesis proposed SPARK vs Rust/Prusti on Prim's as future work | title is Wheelhouse, "Safe and Reliable Software and the Formal Verification of Prim's Algorithm in SPARK" (2023); the Prusti/future-work claim could not be read (PDF blocked) | dropped from the video |

Unverified but kept: the NVIDIA quote. DevClass was paywalled, but the same words appear in AdaCore's NVIDIA case study (Cameron Buschardt, NVIDIA), which is the tag used.

## Appendix B: Pronunciation (ElevenLabs)
- **SPARK:** "spark". **Ada:** "AY-duh". **GNATprove:** "g-nat-prove" (hard g, as AdaCore says it).
- **ACSL:** "A-C-S-L". **Frama-C:** "FRAH-mah C". **Why3:** "why three". **Coq:** "kok".
- **Alt-Ergo:** "alt AIR-go". **CVC4:** "C-V-C four". **Z3:** "zee three".
- **seL4:** "ess-ee-ell-four". **Ironclad**, **EverCrypt:** as written. **F\*:** "F star".
- **Dafny:** "DAF-nee". **Verus:** "VEER-us". **Creusot:** "Creu-zoh". **Prusti:** "PROOS-tee". **Gillian-Rust:** "JIL-ee-an Rust".
- **VeriFast**, **VerCors** ("ver-CORS"), **CBMC:** "C-B-M-C".
- **TinyNF:** "tiny N-F". **SPARKNaCl:** "spark N-A-C-L"; **TweetNaCl:** "tweet N-A-C-L" (letters, so the names match the screen).
- **Ed25519:** "E-D two-five-five-one-nine". **EMBENCH:** "em-bench". **minver:** "min-ver".
- **SHOLIS:** "SHOW-liss". **DO-178C:** "D-O one-seventy-eight C". **PropaFP:** "propa F-P". **dReal:** "D-real". **MetiTarski:** "metty-TAR-ski". **LPPaver:** "L-P paver". **TLA+:** "T-L-A plus".
- **Marmaragan:** "mar-MARA-gan". **AlgoVeri:** "algo-VERRY". **RustHornBelt:** "Rust Horn Belt".
- **`pragma Assume`:** "pragma assume". **`SPARK_Mode => Off`:** "SPARK mode off". **`\separated`:** "separated".
- Spoken numbers: "seven-seventy-two", "two-ninety-seven", "forty-nine thousand, two hundred and eighty", "eighteen point one one percent", "one point seven seven times".

## Appendix C: Build plan
- **Project:** `products/no-ranking-yet/video`, cloned from the newest Remotion kit with `cp -cR` for node_modules. The palette is the video's own (assay-office brass and slate); it is not a series look.
- **Components:**
  - `Leaderboard` (S0-1, S6-1, S10-2);
  - `SampleCard` with `Hallmarks` (S2, S4, S10-1);
  - `GradeStrip` (S1-1, S4-1, S6-3);
  - `RatioStack` (S5);
  - `RouteMap` (S8-2).
- **Effects:** each is wrapped in `HtmlInCanvas` per the guide. Check its `.d.ts` first.
  - `halftone`;
  - `lightTrail`;
  - `zigzag`;
  - `fisheye`;
  - `noiseDisplacement`;
  - `evolve`.

## Appendix D: Decisions and cuts
- **One video, not two.** The source is nine pages, and its last two are a list of sources. Its eleven topics fit in about 15 minutes. Splitting it would leave the second half without the question that drives it.
- **The source list isn't read out.** Studies are tagged on screen where they're used.
- **No per-benchmark EMBENCH chart.** The source gives the summary only ("most within ±10%"), so the video draws only that.
- **The Verus systems stay unnamed,** as in the source ("two unnamed systems").
- **The NVIDIA assembly and the SPARK examples are tagged *illustration*.** No real listings are given.

## Appendix E: Coverage of the source

| Source section | Where |
|---|---|
| Summary | S0.1, S0.2, S10.2 |
| SPARK vs. Frama-C/ACSL (Brito & Pinto; SPARK by Example) | S2.1–S2.3 |
| Provers on SPARK proof goals | S3.1, S3.2 |
| Verification competitions | S3.3 |
| Runtime performance (EMBENCH, SPARKNaCl, NVIDIA, Rust, TinyNF) | S4.1–S4.4 |
| Effort ratios (table, Heiser, SHOLIS) | S5.1, S5.2 |
| AI-generated proofs | S6.1–S6.3 |
| SPARK, Why3 and Frama-C semantics | S7.1 |
| Memory model and flow analysis | S7.2 |
| Ownership: SPARK vs. Rust verifiers (and the table) | S8.1, S8.2 |
| Formal foundations | S8.3 |
| Known limits | S9.1 |
| Gaps in the literature | S10.1, S10.2 |
| Sources | as on-screen tags only |

## Appendix F: Device ledger

| Slide | Device | Heavy effect |
|---|---|---|
| S0-1 | leaderboard; SPARK's empty dashed row *(recurring)* | — |
| S0-2 | title plate; punch strikes three hallmarks, which dock as a key *(recurring)* | — |
| S1-1 | contract unzips into VC chips; Why3 funnel into three solver chutes; metal grade strip *(recurring)* | — |
| S2-1 | touchstone streaks, one per finding; the card ages to sepia | — |
| S2-2 | VCs as dot fields; red and amber dots pulled to a Coq box | `halftone` |
| S2-3 | pop_heap stack, initialization block sliding out; calendar tick strip | — |
| S3-1 | solver sweeps along two goal bars | `lightTrail` |
| S3-2 | two locked goal columns, two keys on one ring | — |
| S3-3 | competition programme sheet inking in; 2017 tag on a timeline | — |
| S4-1 | eleven tiles struck Silver/Bronze; ±10% gauge corridor; flag on the C original | — |
| S4-2 | signing desks, seals per tick; two assembly columns merging | — |
| S4-3 | C path straight, Rust path folded; 1.77× bar with its bounds-check share | `zigzag` |
| S4-4 | instruction-brick columns; a range type snapping to the array, the gate fading | — |
| S5-1 | ratios as stacks of sheets under three tabs | — |
| S5-2 | the stacks through a lens; a faint quadratic curve; person-years card | `fisheye` |
| S6-1 | three leaderboards, empty rows lit in one line *(callback)* | — |
| S6-2 | 71-cell grid, 36 lit, ceiling lowered, question marks | — |
| S6-3 | VC tally wavering under gaming lines; rule bar; Silver marker | `noiseDisplacement` |
| S7-1 | one contract forking to a run panel and a VC chip; well-definedness chip | — |
| S7-2 | alias arrows fenced by `\separated`; ownership hand-off; generated Global tag | — |
| S8-1 | two desks, a null-check slip routed to the provers; swap verdicts | — |
| S8-2 | pledge note re-lettering to prophecy; verifier route map with a spur | — |
| S8-3 | two buildings, Coq piles vs a DO-178C certificate and paper footing | — |
| S9-1 | territory map with three borders; one bowed out; TLA+ outpost | — |
| S10-1 | blank hallmarks sorting into five gap labels *(callback)* | — |
| S10-2 | empty row evolving into a waiting problem grid *(callback)* | `evolve` |

---

## Storyboard notes (2026-12-11)

- **Storyboard:** `storyboard/index.html` (stills in `storyboard/stills/`), built by `video/tools/stills.mjs`.
- **Project:** `video/`, a Remotion project cloned from `products/model-test-prove/video`, restyled in brass and slate (`src/kit.tsx`, `src/palette.ts`, `src/chrome.tsx`). The bumper no longer says "Chapter".
- **Scenes:** 26 (S0001–S1002) across 11 chapters, in `src/scenes/a.tsx` … `g.tsx`. The thumbnail is in `src/scenes/thumb.tsx`.
- **Stills:** 171, one per narration cue plus each scene's end state. The thumbnail is at `storyboard/thumb.jpg`.
- **Runtime:** the narration alone is 15:44 (`node tools/timing.mjs`). With gaps, bumpers and the three 4 s pauses, the storyboard estimates 16:17. That is about 1 min over the outline's ~15 min; tighten the narration in `src/script/p1.mjs` and `p2.mjs` if needed.

### Narration
- The narration is data in `src/script/p1.mjs` (S0001–S0502) and `p2.mjs` (S0601–S1002). `{cue}` marks the words that animations key to, and `<gap 4>` marks the three pauses (S0203, S0404, S0502), each with a countdown ring and nothing else moving.
- Spoken forms are listed at the top of `src/script.mjs`, for example G-nat prove, A-C-S-L, Why three, Kok, Creu-zoh, Show-liss and D-O one-seventy-eight C. `tools/meta.mjs` maps them back to their written forms for captions.
- The video stands alone: it never says "the review", "the paper" or "the source", and gives no section or page citations. Each study is credited in a small SOURCE tag at bottom-left.

### Values
- Every figure on screen comes from `src/values.ts`. Derived values are computed there, not typed: 293 ACSL VCs proved automatically, 306 non-initialization `pop_heap` VCs, 8.3 algorithms per student-month, 87.0% and 88.6%, 0.41× of Rust's overhead from bounds checks, Ada 14% below C, Rust 2.6× Ada, 1,421 lines per person-year, 50.7% and 33.8%, and 75.9 kLOC written by agents.
- `node tools/values-check.mjs` runs 24 checks against the outline's Appendix A; all 24 pass.

### Departures from the outline
1. **TinyNF hallmarks (S0404):** SAME and INDEPENDENT are struck, and there is no SINCE mark, only a note, "Ada, not SPARK". Pirelli et al. are independent, and blank marks there would wrongly join the gaps in S1001.
2. **Gap order (S1001):** the gaps run vendor, dated, rivals, AI, metrics, so the two that come from hallmarks lead. S1002 ticks gap 3 (same programs) and gap 4 (AI boards), the outline's first and fourth gaps.
3. **"Eleven stacks" (S0501, S0502):** these are 10, one per ratio (see Outline errors).
4. **Halftone (S0202):** the screen resolves into exact SVG dot grids, because a halftone grid can't hold exact counts such as 772 and 297.
5. **lightTrail axis (S0301):** the axis runs from 80% to 100% and is labelled as a broken axis, so that the differences can be seen.
6. **EMBENCH (S0401):** a compact grade strip sits beside the tiles.
7. **S0502:** a note on screen says the curve is SPARK's figures from the earlier scene.
8. **S1001 cards:** the fan uses five cards (2010 head-to-head, SPARK by Example, EMBENCH, SPARKNaCl, NVIDIA). NVIDIA's blank SAME mark joins the never-made card under gap 3.
9. **The "above" line (S0502):** it now names SPARK's two highest figures, 13.8 and 16 (see Outline errors).
10. **S0801:** the SPARK analysis desk also holds "aliasing" and "init" slips, to show the checks that stay with flow analysis and the compiler.

### Outline errors
*Both were fixed in the outline above on 2026-12-11.*
- S5.1 and S5.2 say "eleven stacks", but the effort table has 10 ratios.
- S5.2 says "SPARK's own figures sit above every Dafny and Verus figure", but only 13.8 and 16 do; 8.3 and 6.4 are below Verus's 10. Appendix A's own table says "13.8 and 16". The narration and on-screen line were corrected to match.

### Pitfalls
- `zigzag` is a generated stripe pattern, not a distortion. Use it over a transparent div with `maskToSourceAlpha: false`; with the mask on, it draws a black box.
- Node 26 strips TypeScript types natively, so `values-check.mjs` imports `src/values.ts` directly. `ts.transpileModule` fails on TypeScript 7. Run it with `2>/dev/null` to hide the ESM warning.
- `evolve` is used once, in S1002. Each heavy effect is used once: halftone (S0202), lightTrail (S0301), zigzag (S0403), fisheye (S0502), noiseDisplacement (S0603) and evolve (S1002).
- The hallmark key (`HallKey`) is added to every scene by `scenes/index.ts`, except S0001 and S0002, where the marks are struck.
- No TTS, no MP4, nothing committed or published.

## Video notes (2026-12-11)

- **MP4:** `out/no-ranking-yet.mp4`, **16:23.6** (983.6 s), 1920×1080, 179 MB.
  - Narration is 950.5 s (15:51), including the three 4 s countdowns.
  - Clyde on eleven_v4.
  - The deck is `deck/index.html`, with `deck/video.mp4` hard-linked to the MP4, a thumbnail, chapters, `video.json` and `captions.vtt`.
  - Also written: `out/chapters.txt` and `out/no-ranking-yet.srt` (261 cues).
- **Chapters:**
  - 0:00 Cold open
  - 0:48 SPARK in one minute
  - 1:29 Against Frama-C
  - 3:25 The provers underneath
  - 4:55 Speed
  - 7:29 Proof effort
  - 9:14 AI-written proofs
  - 11:13 Design choices
  - 12:38 Ownership and foundations
  - 14:38 Where proof stops
  - 15:23 The gaps
- **Real rate:** 12,406 characters in 950.5 s, which is 13.05 characters a second, or about 13.2 without the countdowns.
- **STT check** (scribe_v1, own cache `stt-cache-no-ranking-yet.json`): 8 of 26 scenes were flagged, all at similarity 0.81 or higher. Most flags were transcription spelling ("Cruso", "Y3", "PopHeep", "GNAT Prove") or numbers. Two were real problems, fixed and regenerated:
  - **S0402:** "signs with E-D two-five-five-one-nine two to three and a half times" ran the key name into the range ("Ed255192 to three"). It is reworded as "makes E-D two-five-five-one-nine signatures between two and three and a half times faster".
  - **S0803:** "APIs" was heard as "AP is". The spoken form is now `A-P-Is`.
- **Caption map** (`tools/meta.mjs`): added `A-P-Is` → APIs and `pop heap` → pop_heap. No spoken forms are left in the srt.
- **Post-voicing review:** I restilled with the real timing (171 stills) and reviewed every scene's end state; nothing needed fixing. In the MP4, I checked:
  - the three countdown frames (S0203, S0404, S0502): only the question, its figures and the ring;
  - one mid-effect frame for each of halftone, lightTrail, zigzag, fisheye, noiseDisplacement and evolve;
  - all 26 end frames;
  - the chapter pill against the high headings (S0203, S0502): no clipping or overlap.
- **Pitfalls:**
  - zsh doesn't word-split `$var` for a list of `when.mjs` specs; use `${=var}`.
  - The render used a private `TMPDIR` (`scratchpad/spark/rtmp/`).
