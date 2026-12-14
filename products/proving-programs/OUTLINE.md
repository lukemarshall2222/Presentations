# Three Ways to Trust Code
### Model checkers (CBMC, Kani), deductive verifiers (Verus, Creusot) and a proof assistant (Lean), compared on one small function and the overflow hiding in it
*An original explainer, with no external source document. Facts, code and numbers are the old outline's (this file before 2026-12-13, the plan of the reveal.js deck) and its storyboard's (`storyboard/frames.js`), with the corrections in Appendix A. The voiceover was recorded from `narration/main/F01.txt … F43.txt`.*

A rendered video (Remotion, 1920×1080) of 43 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 43 files `F01.mp3` … `F43.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line, and nothing says "part", "last time" or "as we saw". The recorded voice refers only to "this whole video" (F03) and to what was "just watched" inside it (F17); it points outside the video nowhere (Appendix D).
- **The project's own rules:**
  - **Code and tool output are illustrative.** The Lean, Verus and Kani code on screen, and every tool output (Kani's counterexample and generated test, Verus's error, Lean's goal states, the GOTO, SSA, AIR and SMT-LIB listings), was never checked against the real tools. Every such card carries a small *illustrative* tag in its corner. The C harness and the Creusot code are sketches too (the old outline's Appendix A), so they carry the same tag. Nothing is compiled or run.
  - **Sound effects.** The old deck played sixteen effects from `narration/sfx.json`. The remake keeps five, quietly, each on one beat (Appendix C).
- **No people beyond flat icons.** "You", whenever a human has to act, is a flat cursor-hand icon in ink, never a figure. The old deck's strict little kernel character with a magnifying glass becomes a tool: a locksmith's key gauge labelled *kernel*. The one person the voice names, Leonardo de Moura (F32), appears as a caption only. Companies and institutions the voice names (Amazon Web Services, AWS, CMU, Microsoft Research, Inria, the Lean FRO, Amazon's Cedar) appear as plain text, never as logos.
- **Labels.** Anything drawn that is not a fact of the subject is labelled: every locksmith's-shop drawing (*illustration*); invented values such as the prophecy's `10` and `3`, the clause count, the example trace and the caller (*for example*); every code card and tool output (*illustrative*, as above).
- **The voiceover is fixed.** Same 43 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*pull (9.74 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "nobody" (18.2 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **No pause beats.** The recording has no `<gap 4>` and no `gaps` key, so there is no countdown ring.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-4 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment, as its mechanism made visible: a dial that points at every number at once, a loop body fed through a key duplicator a hundred times, a claim whose padlock springs open into its negation, a loop ring cut open into three obligations, a state drawn blind from a sack, a value that fits its type like a key fits a keyway, a proof term drawn through a gauge. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S3-5, S3-8 and S5-4 recall S3-4's duplicator; S3-8, S5-1 and S9-1 recall S0-1's number line; S4-2 replays S3-4 to S3-7 in a corner window; S4-4 recalls S3-2's dial and plate #1; S5-5 recalls S3-6's padlock and S3-7's pins; S7-5 recalls S7-1's blank; S7-6 recalls S3-7's pins and S7-1's gauge; S8-3 recalls S3-8, S4-3, S5-6 and S7-3).
  - **The metaphor world of this video is a locksmith's and safe-maker's shop.** The voice's "three doors" are three safe doors in the shop's showroom, each with its own lock: a combination dial (search every case), a lock with its maker's drawing pinned beside it (turn it into math), and a plain keyhole with a key blank and a hand file (write the proof yourself). The voice's "gears" are what sits behind each door: the dial's wheel pack, the lock's lever train, the filing jig. Trying every combination is model checking: the dial whose pointer covers every number, the stop pin that limits it, the duplicator that copies the loop body, the padlock that the solver tries to spring. Reading the lock's mechanism and calculating the code is deductive verification: the maker's drawing whose pencil notes are never cut into steel, the face plate that is all a caller sees, the sack of key blanks a state is drawn from, the violet key passed from hand to hand, the sealed envelope with the combination inside. Cutting the key by hand, step by step, is the proof assistant: the blank in the vice, one file stroke per tactic, the keyway a value must fit, the gauge that checks every cut. Plain diagram motion (proof trees, solver goals, code highlighting, the SSA timeline, the tables) needs no metaphor.
  - Nothing is borrowed from the other worlds of these four videos (a space station, a parachute-packing loft, a crossword setter's desk) or from earlier videos' worlds (in particular no workshop bench scenes beyond the locksmith's, no watchmaker's cutaway, no map room: the roads of S6-2 are the voice's own image, drawn as plain lines). Nothing repeats the signature devices of earlier videos: no conveyor (the Pipeline Rail only lights its stages; nothing rides along it), staircase, lidded boxes, claim tickets, *VERIFIED* stamp or any stamp, x-ray pass, exploded 3D view, split screen, card flip, onion skin, crumpling, label maker, torn-off calendar or sorting bins. Nor the devices of the related videos: no radar sweep, flight strips or split-flap board (Kani), no gutter switches, twin pips or invert-to-negation (Verus proof coverage), no *WANTED* poster, mode-bar mosaic, compiler intake that vaporises ghost lines, vessel that spills, wrapping number line or dot-field triangle numbers (Verus guide). Pass and fail marks are the main idea of no slide.
  - Restraint, after `REMOTION_GUIDE.md` §11 and the old outline's motion rules: one new idea per beat, at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene. Layout: the whole frame is used, lower half included; annotations sit outside cards; moving things never cross text; no text smaller than 24 px.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `zigzag` (S3-8): the duplicator shimmering with heat as its counter runs toward four billion copies: the machine simply can't keep up;
    - `curves` (S5-1): a tone curve lifting every point of the dark number line into light at once: one symbol stands for every input;
    - `burlap` (S5-4): the woven sack that an arbitrary state is drawn from, unseen: take ANY state at all;
    - `duotone` (S7-4): program, statement and proof trees pressed into the same two tones: all the same kind of object;
    - `shine` (S7-5): one glint down the hand-cut key as the last goal closes: no goals;
    - `linearGradient` (S8-1): one band of colour laid under the four Meeting Point plates: the four pictures form one spectrum.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D for the doors' swing, camera push-ins and one long pan in S8-1). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 21:17.3 of recorded speech (1,277.28 s over 43 frames, no pauses), about **21:45** with ~0.65 s per scene for tails and gaps. 10 sections, 43 slides. |
| **Assumed audience** | Programmers who know some Rust and C and have heard of SMT solvers, but have never used a verifier. |
| **Thesis** | Each tool family has a different answer to one question: *where do the program and its properties meet, and what kind of object do they become?* |
| **One-line answer** | Model checkers: **code turns into constraints**, and the solver hunts for a bug. Deductive verifiers: **code turns into obligations**, and the solver discharges them. Proof assistants: **code is already math**, and the proof is a term that gets type-checked. |

### Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears)
- **Hoare triple** `{P} C {Q}`; **precondition, postcondition, assertion, loop invariant**; **property**, **spec**, **claim**.
- **SAT solver** (true-or-false puzzles) and **SMT solver** (SAT plus integers, arrays and functions). **Deductive verifiers** (Verus, Creusot), named once (F04) as built *on* automated theorem provers, so expert viewers don't wince.
- **Model checker; bound; harness; nondet; assume; GOTO program; guarded jump; unwinding; unwinding assertion; symbolic execution; SSA** (fresh names, guards, merges); **bit-blasting; clause; counterexample; trace.**
- **MIR; concrete playback; function contracts; loop contracts** (both experimental in Kani).
- **Modes** `exec`, `spec`, `proof`; **ghost code; erasure; VIR; AIR** (havoc, assume, assert); **SMT-LIB; Z3; obligation; havoc; termination** (`decreases`); **contract; modular; `unsat`; lemma; tracked ghost permission.**
- **Pearlite; the view operator** `@`; **Coma; Why3; prophecy** (`*s` now, `^s` final); **verification condition; goal; Alt-Ergo, Z3, CVC5; Rocq.**
- **Curry–Howard correspondence; Prop; Nat; elaborator; expression (Expr); recursor** (`Nat.rec`); **tactic; goal; induction; `rfl`; `simp`; `ring`; `omega`; `grind`; `bv_decide`; certificate; kernel; proof term; Aeneas; Charon.**

### Notation on screen
- **Words in Figtree; code, formulas and numbers in JetBrains Mono** (ligatures off). Never more than ~8 lines of code in focus at once: the longer listings (S5-2's 18 lines of Verus, S6-1's 9 of Creusot) are shown whole, with everything outside the lines being spoken about dimmed to 30 %.
- **The property** `2·s = n·(n+1)` (Gauss's formula, written without division), in code `2*s == n*(n+1)`. **Gauss** as `n(n+1)/2`.
- **Numbers** with thousands commas on screen (`92,682`, `4,294,967,295`) except inside code. `2³²` with a superscript in prose captions only.
- **Subscripts** for SSA names (`s₀`, `s₁`, `i₂`, `g₁`); logic as `∧`, `¬`, `∀`, `⊢`; implication `⇒` (never ⟹); a function type `→`.
- **Tool names** in plain type, no logos: CBMC, Kani, Verus, Creusot, Lean, Z3, Why3, Alt-Ergo, CVC5, Rocq, Aeneas, Charon.

### Spoken forms (as recorded)
- Acronyms spelled out where the script hyphenated them: "C-B-M-C", "A-W-S", "C-M-U", "M-I-R", "H-I-R", "V-I-R", "A-I-R" (F22; "AIR" as a word in F28), "S-S-A", "S-M-T", "I-R", "I-D-E", "F-R-O", "I-H", "R-F-L", "C-V-C-five". Z3 is "Z-three", Why3 "Why-three", `bv_decide` "B-V-decide".
- Code read as words: `nondet` "non-det" (F09) and "nondet" (F16); `kani::any()` "kani any"; `sum_to` "sum-to"; `*s += i` "Star-s plus-equals i"; `u32` "u-thirty-two" (F27), "U-thirty-two" (F34), "u32" (F22); SMT-LIB "S-M-T lib"; GOTO "go-to" (F17).
- Numbers in words: "ninety-two thousand, six hundred and eighty-two", "twenty-three", "two hundred and fifty-three", "two hundred and seventy-six", "thirty-two bit", "FOUR billion"; the year as digits, "2013". Full table in Appendix B.

### Visual language ("Polylog-lite", the old outline's, kept)
- **Canvas:** near-black ground #16181d, flat pastel shapes, no gradients (the one `linearGradient` band of S8-1 is the single exception, and it is the effect's meaning), rounded cards, monospace code.
- **Colour code, fixed for the whole video (the old outline's roles, with the old deck's values):**
  - **blue** #6aa9ff: the program and executable code;
  - **amber** #ffbf5e: properties: assertions, specs, contracts, invariants, theorem statements;
  - **violet** #b39dff, translucent: ghost and proof code (Verus proof blocks and lemmas, Lean tactics, proof terms, tracked permissions);
  - **green** #5fd99a: an automated engine (SAT or SMT solver), drawn as a small box with a blinking eye; also a goal that is proven;
  - **red** #ff6b6b: a counterexample or a failed goal, always with a word, never colour alone;
  - **"You"**: the flat cursor-hand icon in ink #ebe7e0, whenever a human has to act;
  - ink #ebe7e0, dim text #8b919c, hairlines #343a46.
- **The family colours of the old deck**, used only for family badges, door tags and the S8 columns: **model checkers** #ff9f6b, **deductive verifiers** #5fd3e0, **proof assistants** #ee8fd8.
- **The shop world adds two colours, for metaphor only:** **steel** #b8c0cc (safe doors, lock faces, keys and blanks, plates, the gauge, the duplicator) and **walnut** #7d5c46 (door frames, the bench, the vice). What a picture stands for keeps its role colour: a key that is a proof is violet, a keyway that is a claim is amber.
- **Motion rules (the old outline's):** one new idea per beat; prefer morphing to cutting (the same element changes form); moves of 400–700 ms, ease-in-out; highlight, then dim (the old focus fades to 30 %).
- **Drawing:** clean vector, flat, thin-outlined; no textures except the one `burlap` sack; no logos; no faces. Shop drawings are simple line drawings, tagged *illustration*.

### Recurring elements
1. **The three safe doors.** Three tall steel doors in walnut frames, side by side, each with its own lock face and a family tag: door 1 a combination dial (*search every case*, orange), door 2 a lever lock with its maker's drawing pinned beside it (*turn it into math*, cyan), door 3 a plain keyhole with a key blank and a hand file hung beside it (*write the proof yourself*, pink). Born in S0-2; opened in S3-1 (door 1, again in S4-1), S5-1 (door 2, again in S6-1) and S7-1 (door 3); small in S4-4; open on their Meeting Points in S9-1.
2. **The Pipeline Rail.** A thin horizontal track across the top with one stage label per step, grey until the program reaches it, then lit in the family colour. Built empty in S1-1; filled per tool at the top of S3 (CBMC), S4 (Kani), S5 (Verus), S6 (Creusot) and S7 (Lean), each with the old outline's stages:
   - CBMC: `C source → goto-cc → GOTO program → unwind → symbolic execution (SSA) → bit-blast → SAT → trace`;
   - Kani: `Rust → rustc → MIR → kani-compiler → GOTO → CBMC → trace / playback test`;
   - Verus: `Rust + verus!{} → rustc (HIR, type and borrow check) → VIR → mode check / erasure → AIR → SMT-LIB → Z3`;
   - Creusot: `Rust + attributes → rustc → MIR (after borrowck) → Creusot → Coma (Why3) → VC generation → goal splitting → Alt-Ergo / Z3 / CVC5 → proof session`;
   - Lean: `Lean source → elaborator → Expr (core type theory) → tactics build the proof term → kernel type-check`.
   Nothing travels along it; stages only light.
3. **The maker's plate.** Each tool is introduced by a small steel plate screwed to its door, engraved one line at a time as the voice says it: name, family badge, what it checks, where it came from, what it is known for (only what the voice says). It replaces the old deck's trading-card ID card, which flipped in. In S3-1 (CBMC), S4-1 (Kani), S5-1 (Verus), S6-1 (Creusot), S7-1 (Lean).
4. **The trap.** A small red spring catch, the size of a code glyph, set beside `s += i`: the `u32` overflow once `n ≥ 92,682`. Set open and unexplained in S2-2; sits far out in the dark in S3-8; snaps shut in S4-3; stays open while a bolt is thrown in S5-6; finds no edge and fades in S7-3; shown in all four states in S8-3.
5. **The Meeting Point plates.** Each tool section ends on a framed plate that freezes where blue and amber fuse: #1 (CBMC) one grey formula with a red ¬ on the claim; #1 + Rust (Kani) the same with a small Rust badge; #2 (Verus) code dissolving into obligation cards with the specs at the edges; #2b (Creusot) the same, fanned out to several machines; #3 (Lean) program inside theorem inside proof term. Three empty frames, one per family, are set in S1-3; the plates are filled in S3-8, S4-4, S5-7, S6-5 and S7-7; hung in a row in S8-1; behind the open doors in S9-1.

### Running example (used by every tool)
```rust
fn sum_to(n: u32) -> u32 {
    let mut s = 0;
    let mut i = 0;
    while i < n { i += 1; s += i; }
    s
}
```
- **Property:** `2·s = n·(n+1)` (Gauss's formula, written without division).
- **The trap:** `s` overflows `u32` once `n ≥ 92,682`. The largest safe `n` is 92,681.
  - 92,681 · 92,682 / 2 = 4,294,930,221 ≤ 2³² − 1 = 4,294,967,295
  - 92,682 · 92,683 / 2 = 4,295,022,903 > 2³² − 1
- **The smaller world (Kani, S4-3):** in `u8`, 22 · 23 / 2 = 253 fits, 23 · 24 / 2 = 276 does not (255 is the most a `u8` holds).
- **Why this example works:** it has a loop, which forces the key difference (unrolling vs. invariants vs. induction). It has arithmetic, which shows bits vs. integers vs. `Nat`. Its hidden bug is easy to state, so the bounded vs. unbounded contrast is easy to see.
- **The per-tool versions** (C harness, Kani harness, Verus, Creusot, Lean) are given on their slides, exactly as the old outline and its storyboard have them, and all are *illustrative* (Appendix A).

### Pause beats
None. The recorded voiceover has no `<gap 4>`.

---

## S0. Cold open (~0.6 min) *[old S0.1]*

**S0.1: Is this correct?**
- A tiny function, `sum_to`, adds up the numbers from one to n. Is it correct?
- Six tests, six passes.
- But a 32-bit input has about four billion possible values, and six were checked. Every other point on the line is an input nobody tried.

*Voiceover (recorded, F01, 19.36 s; cues type 2.00 · ask 4.77 · tests 5.92 · pull 9.74 · six 14.24 · rest 16.00):*
> [warmly] Here's a tiny function. {type} It adds up the numbers from one to n.
> {ask} [curious] Is it correct?
> {tests} [clear, steady voice] We could test it. Six tests... six passes.
> {pull} [thoughtful] But a thirty-two bit input has about FOUR billion possible values...
> {six} and we checked six. {rest} Every other point on this line is an input nobody tried.

*Animation, slide S0-1 · Is this correct?*
- On "Here's" (0.1 s) the `sum_to` card (blue) types itself in, centre-left, finishing by type (2.00 s). On "adds" (2.2 s) the `s += i` line lights; on "n." (3.9 s) the `while i < n` line.
- ask (4.77 s): on "correct?" (5.2 s) a large amber `?` sets beside the card.
- tests (5.92 s): on "Six" (7.2 s) six test rows drop in to the right, `sum_to(0) = 0`, `sum_to(1) = 1`, `sum_to(2) = 3`, `sum_to(3) = 6`, `sum_to(4) = 10`, `sum_to(5) = 15`, each ticking green in turn, the last on "passes." (8.6 s).
- **The device: the pull-back that turns six tests into six specks.** pull (9.74 s): on "thirty-two" (10.0 s) the camera pulls back and keeps pulling; the card and tests shrink to six green specks at the far left end of a number line across the lower half, `0` at its left, `4,294,967,295` at its right. On "FOUR" (11.8 s) a counter under the line runs up and stops at `2³² = 4,294,967,296 inputs`.
- six (14.24 s): on "six." (15.0 s) a small bracket labels the specks *6 tested*. rest (16.00 s): on "Every" (16.0 s) the rest of the line settles into a faint grey band; on "nobody" (18.2 s) a dashed caption spans it, *untested*. Nothing moves after.

**S0.2: Three doors**
- Computer scientists have built three very different machines for closing that gap.
- One searches every case. One turns the program into math. One asks you to write the proof yourself.
- Open each door, and look at the gears.

*Voiceover (recorded, F02, 17.04 s; cues d1 5.44 · d2 7.68 · d3 10.16 · open 13.60):*
> Computer scientists have built three very different machines for closing that gap.
> {d1} One searches every case.
> {d2} One turns the program into math.
> {d3} And one asks you to write the proof yourself.
> {open} [intrigued] Let's open each door... and look at the gears.

*Animation, slide S0-2 · Three doors*
- On "three" (1.7 s) the three safe doors (recurring 1, *illustration*) set across the frame, shut, steel faces in walnut frames, their lock faces still blank. On "gap." (4.4 s) the number line from S0-1 settles small along the bottom edge.
- **The device: three safe doors, each fitted with its own lock.** d1 (5.44 s): on "searches" (5.8 s) door 1 takes a combination dial, which spins once round its numbers; tag *search every case* (orange). d2 (7.68 s): on "math." (9.3 s) door 2 takes a lever lock, and a maker's drawing of its levers, with numbers along them, pins beside it; tag *turn it into math* (cyan). d3 (10.16 s): on "yourself." (12.3 s) door 3 takes a plain keyhole, with a key blank and a hand file hung on a hook beside it; tag *write the proof yourself* (pink).
- open (13.60 s): on "open" (14.0 s) all three doors swing ajar a few degrees in CSS 3D (the `door` sound, soft). On "gears." (16.2 s) in each gap a gear turns by one tooth: the dial's wheel pack behind door 1, a lever train behind door 2, the screw of a filing jig behind door 3. Nothing moves after.

---

## S1. The shared skeleton (~1.4 min) *[old S1.1–S1.3]*

**S1.1: Five stages every tool shares**
- Under the hood, every tool does the same five things: represent the program, represent the property, combine them into a question, hand the question to an engine, report what it says.
- What differs, and what this video is about, is what goes inside each box.

*Voiceover (recorded, F03, 19.12 s; cues prog 4.64 · prop 6.24 · q 7.84 · eng 9.92 · verdict 11.71 · inside 13.72):*
> [clear, steady voice] Under the hood, every one of these tools does the same five things.
> {prog} Represent the program.
> {prop} Represent the property.
> {q} Combine them into a question.
> {eng} Hand the question to an engine.
> {verdict} And report what it says.
> {inside} [thoughtful] What differs, and what this whole video is about... is what goes INSIDE each box.

*Animation, slide S1-1 · Five stages every tool shares*
- On "same" (2.9 s) the Pipeline Rail (recurring 2) draws as a thin track across the upper third; on "five" (3.3 s) five empty frames set on it, joined by short arrows.
- prog (4.64 s): on "program." (5.3 s) frame 1 takes a blue label, *program*. prop (6.24 s): on "property." (7.1 s) frame 2, amber, *property*. q (7.84 s): on "question." (9.4 s) frame 3, *question*, with arrows from frames 1 and 2 meeting at its edge. eng (9.92 s): on "engine." (11.2 s) frame 4, *engine*, with a small grey machine and its eye. verdict (11.71 s): on "report" (12.0 s) frame 5, *verdict*.
- **The device: five frames with nothing inside them.** inside (13.72 s): on "differs," (13.9 s) the five labels rise to the top edges of their frames, leaving each frame's middle hollow. On "INSIDE" (17.5 s) a dashed outline traces the inside of each frame in turn, left to right, and a dim `?` sits in each, the last on "box." (18.6 s).

**S1.2: A tiny vocabulary**
- A Hoare triple, `{P} C {Q}`: if P holds before C runs, then Q holds after.
- Properties come in a few shapes: preconditions (true on entry), loop invariants (true on every pass), assertions (true at one line), postconditions (true on return).
- Two engines keep showing up: SAT solvers, for true-or-false puzzles, and SMT solvers, which add integers, arrays and functions.
- The naming note: Verus and Creusot are usually called deductive verifiers; they're built on automated theorem provers.

*Voiceover (recorded, F04, 45.84 s; cues triple 3.84 · tags 12.96 · pre 15.12 · inv 17.76 · asrt 20.96 · post 23.60 · engines 26.80 · sat 29.20 · smt 32.32 · note 37.04):*
> Before we open any doors, a tiny vocabulary. {triple} P, C, Q.
> [measured] If P holds before C runs, then Q holds after. That's the whole idea.
> {tags} Properties come in a few shapes. {pre} Preconditions, true on entry. {inv} Loop invariants, true on every pass. {asrt} Assertions, true at one line. {post} And postconditions, true on return.
> {engines} [clear, steady voice] Two engines will keep showing up. {sat} SAT solvers, for true-or-false puzzles... {smt} and S-M-T solvers, which add integers, arrays and functions.
> {note} [wry] One naming note: tools like Verus and Creusot are usually called deductive verifiers. [clear, steady voice] They're built ON automated theorem provers.

*Animation, slide S1-2 · A tiny vocabulary*
- On "vocabulary." (2.4 s) a heading, *a tiny vocabulary*, top-left. triple (3.84 s): the triple assembles in a row across the middle, amber `{P}` on "P," (3.8 s), blue `C` on "C," (4.6 s), amber `{Q}` on "Q." (5.3 s).
- **The device: a state that travels through the triple.** On "holds" (6.9 s) a small ink dot appears inside `{P}`, which lights; on "runs," (8.2 s) the dot travels through `C`; on "after." (10.2 s) it arrives in `{Q}`, which lights in turn. On "idea." (11.9 s) the triple shrinks to the top edge.
- tags (12.96 s): on "shapes." (14.2 s) the `sum_to` card sets lower-left. Four amber tags pin to it, each to the place where it holds: pre (15.12 s) *precondition: true on entry* to the signature line; inv (17.76 s) on "Loop" (17.8 s) an amber ring round the `while` line, *loop invariant: true on every pass*; asrt (20.96 s) on "Assertions," (21.0 s) a pin on the `s += i` line, *assertion: true at one line*; post (23.60 s) on "postconditions," (24.0 s) a tag at the closing `s`, *postcondition: true on return*.
- engines (26.80 s): on "engines" (27.0 s) two grey machines set at the right. sat (29.20 s): on "SAT" (29.2 s) the first takes its label *SAT* and a row of `0 1 1 0` bits; on "true-or-false" (30.7 s) *true-or-false puzzles*. smt (32.32 s): on "S-M-T" (32.6 s) the second, *SMT*; chips drop into it as named, `n : Int` on "integers," (34.5 s), `a[i]` on "arrays" (35.4 s), `f(x)` on "functions." (35.9 s).
- note (37.04 s): on "deductive" (41.4 s) a cyan label, *deductive verifiers: Verus, Creusot*, sets above the SMT machine; on "ON" (43.9 s) it settles down on top of the machine, with *built on automated theorem provers* small beneath.

**S1.3: Where does the property live?**
- The question to hold on to: where does the property live?
- For model checkers, inside the code. For deductive verifiers, at the function's edges. For proof assistants, the property is a type.
- Each answer changes everything downstream.

*Voiceover (recorded, F05, 19.36 s; cues ask 2.64 · mc 4.72 · dv 7.60 · pa 11.12 · hold 14.53):*
> [intrigued] Here's the question to hold on to. {ask} Where does the property LIVE?
> {mc} [clear, steady voice] For model checkers... inside the code.
> {dv} For deductive verifiers, at the function's edges.
> {pa} For proof assistants, the property is a type.
> {hold} [thoughtful] Each tool answers it differently, and each answer changes everything downstream.

*Animation, slide S1-3 · Where does the property live?*
- On "question" (0.6 s) three family headers set along the top: *model checkers* (orange), *deductive verifiers* (cyan), *proof assistants* (pink). ask (2.64 s): on "LIVE?" (3.8 s) under each header a frosted pane of the shop's display cabinet (*illustration*) slides in, something blue and amber blurred behind it.
- **The device: three frosted cabinet panes clearing one at a time.** mc (4.72 s): on "inside" (6.1 s) pane 1 clears: a blue code block with one amber line inside it, *inside the code*. dv (7.60 s): on "edges." (10.2 s) pane 2 clears: a blue block with amber brackets at its entry and exit, *at the function's edges*. pa (11.12 s): on "type." (13.6 s) pane 3 clears: an amber outline in the exact shape of the blue block, the block sitting in it, *as a type*.
- hold (14.53 s): on "differently," (15.7 s) a thin line drops from each pane into the lower half; on "downstream." (18.5 s) each line ends at an empty frame, three empty Meeting Point plates (recurring 5) waiting to be filled.

---

## S2. Running example and the trap (~0.6 min) *[old S2.1–S2.3]*

**S2.1: Gauss pairs the numbers**
- A running example and a classic trick: add up one to ten.
- Pair the first number with the last, the second with the second-to-last: every pair adds to eleven, and there are five pairs, fifty-five.
- In general: `n(n+1)/2`.

*Voiceover (recorded, F06, 19.36 s; cues nums 4.24 · pair 6.08 · pair2 8.20 · eleven 10.56 · five 12.36 · formula 15.58):*
> [warmly] First, a running example, and a classic trick. {nums} Add up one to ten.
> {pair} Pair the first number with the last... {pair2} the second with the second-to-last.
> {eleven} Every pair adds to eleven, {five} and there are five pairs: [satisfied] fifty-five.
> {formula} [clear, steady voice] In general: n times n plus one, over two.

*Animation, slide S2-1 · Gauss pairs the numbers*
- On "running" (1.0 s) a small tag top-left, *running example*. nums (4.24 s): on "one" (4.7 s) blue tiles `1` to `10` set in a row across the middle, the last on "ten." (5.4 s).
- **The device: the row folds back on itself.** pair (6.08 s): on "Pair" (6.1 s) the row hinges at its middle and the right half (`6`–`10`) swings down and under the left half, reversed, so `10` lands under `1` on "last..." (7.4 s). pair2 (8.20 s): on "second-to-last." (9.1 s) `9` settles under `2`, and the rest follow, `8` under `3`, `7` under `4`, `6` under `5`.
- eleven (10.56 s): on "eleven," (11.6 s) each of the five columns shows its sum beneath, `11`. five (12.36 s): on "five" (12.8 s) a bracket spans them, `5 × 11`; on "fifty-five." (14.1 s) `= 55`.
- formula (15.58 s): on "general:" (15.8 s) the `10` re-letters as `n`, each `11` as `n + 1`, the `5` as `n/2`; on "two." (19.0 s) they close up into `n(n+1)/2`.

**S2.2: The spec, and a trap**
- Here's the function again, and the claim every tool will try to establish: two times s equals n times n plus one, `2·s == n·(n+1)`.
- And a trap is hiding in this code. It isn't sprung yet: we'll see which tools do.

*Voiceover (recorded, F07, 14.96 s; cues spec 1.76 · flip 5.28 · trap 9.26 · see 11.76):*
> [clear, steady voice] So here's our function again, {spec} and here's the claim every tool will try to establish. {flip} Two times s... equals n times n plus one.
> {trap} [intrigued] And there's a trap hiding in this code.
> {see} [clear, steady voice] We won't spring it yet. Let's see which tools do.

*Animation, slide S2-2 · The spec, and a trap*
- On "function" (0.7 s) the `sum_to` card sets centre-left. spec (1.76 s): on "claim" (2.4 s) an amber rule docks under the card with an empty slot, *the claim*.
- **The device: the claim read into its slot symbol by symbol.** flip (5.28 s): `2·s` on "Two" (5.3 s); `==` on "equals" (6.7 s); `n·` on "n" (7.0 s); `(n+1)` on "plus" (8.0 s); the whole of `2·s == n·(n+1)` lights on "one." (8.4 s).
- trap (9.26 s): on "trap" (10.0 s) the trap (recurring 4) sets open in the margin beside `s += i`, unlabelled.
- see (11.76 s): on "spring" (12.2 s) its spring quivers once and is still; on "tools" (14.2 s) three small family dots (orange, cyan, pink) light under the claim.

---

## S3. CBMC (~3.8 min) *[old S3.0–S3.8]*

**S3.1: Meet CBMC**
- Behind the first door: the model checkers. CBMC, the C Bounded Model Checker, is the veteran of the family.
- It grew out of academic research in the early 2000s.
- You hand it C code and a bound, and it tries every path within that bound.
- Today it checks real industrial C, like the libraries inside Amazon Web Services.

*Voiceover (recorded, F08, 25.12 s; cues card 3.36 · origin 9.92 · does 13.36 · famous 19.92):*
> [warmly] Behind the first door: the model checkers. {card} Meet C-B-M-C, the C Bounded Model Checker... the veteran of the family.
> {origin} It grew out of academic research in the early two-thousands.
> {does} And the deal is simple: you hand it C code and a bound, and it tries EVERY path within that bound.
> {famous} Today it checks real industrial C, like the libraries inside Amazon Web Services.

*Animation, slide S3-1 · Meet CBMC*
- On "first" (0.6 s) the three doors (recurring 1) return; on "door:" (1.0 s) door 1 swings open and the camera pushes through it to the bench behind (the `door` sound). On "checkers." (2.3 s) CBMC's Pipeline Rail (recurring 2) fades in across the top, every stage grey.
- card (3.36 s): the maker's plate (recurring 3) engraves on the open door's face: *CBMC* on "C-B-M-C," (3.8 s), *the C Bounded Model Checker* on "Bounded" (6.4 s), a badge *model checker* (orange) on "veteran" (8.2 s). origin (9.92 s): *academic research* on "academic" (10.6 s), *early 2000s* on "two-thousands." (12.2 s).
- **The device: every path fanned out up to a bound line.** does (13.36 s): on "C" (15.4 s) *checks C* engraves; on "bound," (16.2 s) a dashed vertical line drops at the right of the bench, *bound k*; on "EVERY" (17.8 s) a fan of thin paths branches out from a single entry point at the left and every branch runs to the bound line and stops there, done by "bound." (19.0 s).
- famous (19.92 s): on "industrial" (21.1 s) *known for: industrial C*; on "Amazon" (23.6 s) *Amazon Web Services*, in plain type.

**S3.2: The harness: every input at once**
- To ask CBMC a question, you write a harness. It looks like an ordinary C function.
- `nondet_uint()` isn't one input: it stands for every input, all four billion of them, at once.
- `__CPROVER_assume` prunes that space: here, n is at most a hundred.
- `assert` is the claim, and it's just another statement in the program. The property lives inside the code.

```c
unsigned n = nondet_uint();
__CPROVER_assume(n <= 100);
unsigned s = sum_to(n);
assert(2*s == n*(n+1));
```

*Voiceover (recorded, F09, 27.44 s; cues harness 4.56 · nondet 7.10 · assume 14.80 · assert 19.36 · caption 24.72):*
> To ask C-B-M-C a question, you write a harness. {harness} It looks like an ordinary C function.
> {nondet} [intrigued] But this isn't one input. Non-det stands for EVERY input, all four billion of them, at once.
> {assume} Assumptions prune that space: here, n is at most a hundred.
> {assert} And this is the claim. [thoughtful] Notice... it's just another statement in the program.
> {caption} The property lives INSIDE the code.

*Animation, slide S3-2 · The harness: every input at once*
- The rail lights `C source`. On "harness." (3.5 s) the C harness card (*illustrative*) types in at centre-left, inside `void harness(void) { … }`. harness (4.56 s): on "ordinary" (5.5 s) its frame lights blue, an ordinary function.
- **The device: a combination dial that points at every number at once.** nondet (7.10 s): on "isn't" (7.5 s) `nondet_uint()` lights and a combination dial (*illustration*) sets at the right, its pointer on one number. On "EVERY" (10.7 s) the pointer widens into a fan that covers the whole ring; on "billion" (12.8 s) the ring's ends read `0` and `4,294,967,295`.
- assume (14.80 s): on "prune" (15.5 s) `__CPROVER_assume(n <= 100);` lights amber and a brass stop pin drops into the dial's rim at `100`; on "hundred." (18.5 s) the fan closes down to the arc from `0` to `100` and the rest of the ring dims.
- assert (19.36 s): on "claim." (20.3 s) `assert(2*s == n*(n+1));` lights amber; on "statement" (23.0 s) a thin bracket groups it with the three lines above, *just another statement*. caption (24.72 s): on "INSIDE" (25.8 s) a caption under the card, *the property lives inside the code*.

**S3.3: C becomes a GOTO program**
- CBMC compiles the C into a GOTO program: a flat list of instructions with guarded jumps.
- The loop turns into jumps: if i is not below n, jump past the end; otherwise, jump back to the top.
- The assumption becomes an ASSUME instruction, and the assertion an ASSERT, in the very same list.
- With overflow checking switched on, new assertions appear that nobody wrote: just more instructions. One graph holds the code and its properties.

```
   ASSUME n <= 100
   ASSIGN s := 0;  ASSIGN i := 0
1: IF !(i < n) GOTO 2
   ASSERT !overflow(+, i, 1)
   ASSIGN i := i + 1
   ASSERT !overflow(+, s, i)
   ASSIGN s := s + i
   GOTO 1
2: ASSERT 2*s == n*(n+1)
```

*Voiceover (recorded, F10, 35.60 s; cues morph 6.20 · jumps 9.52 · assume 17.84 · assert 20.88 · overflow 25.12 · caption 32.24):*
> First, C-B-M-C compiles the C into a GOTO program: {morph} a flat list of instructions, with guarded jumps.
> {jumps} The loop turns into jumps: if i is not below n, jump past the end... otherwise, jump back to the top.
> {assume} The assumption becomes an ASSUME instruction. {assert} The assertion becomes an ASSERT... in the very same list.
> {overflow} [intrigued] Now switch on overflow checking, and new assertions appear that we never wrote. [wry] They're just more instructions.
> {caption} [clear, steady voice] One graph holds the code, AND its properties.

*Animation, slide S3-3 · C becomes a GOTO program*
- The rail lights `goto-cc → GOTO program`. On "compiles" (3.2 s) the C loop card sets at the left: `while (i < n) {`, `i = i + 1;`, `s = s + i;`, `}`, `assert(2*s == n*(n+1));`.
- **The device: a flat list with its jumps drawn in the gutter.** morph (6.20 s): on "flat" (6.3 s) the C lines press flat into a numbered instruction list (*illustrative*) at the right, every indent gone; on "guarded" (8.1 s) the `IF` and `GOTO` lines tint.
- jumps (9.52 s): on "if" (11.8 s) `1: IF !(i < n) GOTO 2` lights; on "past" (14.3 s) an arc draws in the left gutter from it down past the last body line to the label `2:`. On "back" (16.6 s) `GOTO 1` lights and a second arc draws upward to `1:`.
- assume (17.84 s): on "ASSUME" (19.4 s) `ASSUME n <= 100` tints amber at the top of the list. assert (20.88 s): on "ASSERT..." (22.5 s) `2: ASSERT 2*s == n*(n+1)` tints amber; on "same" (23.9 s) both amber lines and the blue lines pulse once together: one list.
- overflow (25.12 s): on "overflow" (26.0 s) a flag sets above the list, `--unsigned-overflow-check`; on "appear" (28.6 s) the two `ASSERT !overflow(…)` lines slide in above their additions, pushing the lines below them down; on "instructions." (31.3 s) they settle in the same type as every other line. caption (32.24 s): on "graph" (32.5 s) a caption, *one graph: the code and its properties*.

**S3.4: Unwinding the loop**
- A loop can't live inside a formula, so CBMC gets rid of it: it cuts the back-edge and copies the body k times. With n up to a hundred, a hundred copies will do.
- At the bottom it adds one more check, the unwinding assertion: did we unroll far enough? If not, CBMC tells you.
- No invariant needed: just copying.

*Voiceover (recorded, F11, 26.96 s; cues cut 6.40 · copy 7.76 · unwind 14.93 · caption 21.28):*
> But a loop can't live inside a formula... so C-B-M-C gets rid of it. {cut} It cuts the back-edge,
> {copy} and copies the body, k times, stacked like cards. With n up to a hundred, a hundred copies will do.
> {unwind} [curious] At the bottom, it adds one more check: the unwinding assertion. Did we unroll FAR enough?
> {caption} If not, C-B-M-C tells you. [satisfied] No invariant needed... just copying.

*Animation, slide S3-4 · Unwinding the loop*
- The rail lights `unwind`. On "loop" (0.3 s) the loop as a small control-flow graph at upper left: a test box, a body box, and the back-edge arc from the body up to the test. On "formula..." (1.9 s) a faint frame beside it, *formula*, with straight sides and no room for an arc.
- cut (6.40 s): on "cuts" (6.6 s) the back-edge arc is snipped through (the `snip` sound) and its two ends fall away.
- **The device: a key duplicator copying the loop body.** copy (7.76 s): on "copies" (7.9 s) the body box slides into the clamp of a key duplicator (*illustration*) as its master; on "k" (9.0 s) the cutter traces it and the first copy drops out below, then a second; on "stacked" (9.8 s) the copies stack downward, each a little offset, like cards, and a counter beside the stack reads `k = 1, 2, 3 …`. On "hundred," (12.3 s) the counter runs on and the stack completes at `k = 100` on "do." (14.0 s).
- unwind (14.93 s): on "bottom," (15.3 s) a dashed amber line closes the stack, `assert(!(i < n))`, *unwinding assertion*; on "FAR" (20.2 s) it pulses once.
- caption (21.28 s): on "tells" (23.2 s) a small arrow leaves it, *if not, CBMC tells you*; on "invariant" (24.5 s) the word *invariant* sets beside the stack and is struck through; on "copying." (26.3 s) a caption, *just copying*.

**S3.5: Symbolic execution: time becomes names**
- CBMC runs the unrolled program symbolically. The trouble: `s` means different things at different moments.
- So every assignment gets a fresh name: `s₀`, `s₁`, `s₂`.
- Branches become guards, and where two paths meet, a choice: if g, this value, else that one.
- Time has been turned into names: the program is now a list of equations.

```
n₀ = nondet()
n₀ ≤ 100
s₀ = 0            i₀ = 0
g₁ = (i₀ < n₀)
i₁ = i₀ + 1       s₁ = s₀ + i₁
i₂ = g₁ ? i₁ : i₀
s₂ = g₁ ? s₁ : s₀
…
```

*Voiceover (recorded, F12, 28.80 s; cues same 6.16 · fresh 10.32 · guard 15.76 · merge 17.60 · caption 23.84):*
> Now C-B-M-C runs the unrolled program... symbolically. {same} The trouble is that s means different things at different moments.
> {fresh} So every assignment gets a fresh name: s zero, s one, s two.
> {guard} Branches become guards, {merge} and where two paths meet, a choice: if g, this value... else, that one.
> {caption} [thoughtful] Time has been turned into names. The program is now a list of equations.

*Animation, slide S3-5 · Symbolic execution: time becomes names*
- The rail lights `symbolic execution (SSA)`. On "unrolled" (3.1 s) the hundred-copy stack (callback S3-4) slides to the left edge, small.
- **The device: one name smeared along a time axis, broken into one name per moment.** same (6.16 s): on "trouble" (6.3 s) a horizontal time axis draws across the middle, and a single label `s` stretches along it like a long smear; on "different" (8.0 s) three ticks mark three moments on the axis, `t₀`, `t₁`, `t₂`.
- fresh (10.32 s): on "fresh" (11.9 s) the smear breaks at the ticks; each piece shrinks onto its tick as a name, `s₀` on "zero," (13.2 s), `s₁` on "one," (14.2 s), `s₂` on "two." (15.1 s), and an equation writes under each, `s₀ = 0`, `s₁ = s₀ + i₁`, `s₂ = …`.
- guard (15.76 s): on "guards," (16.8 s) the axis forks after `t₀` into two paths, the upper one labelled `g₁ = (i₀ < n₀)`. merge (17.60 s): on "meet," (18.6 s) the paths rejoin at `t₂`; on "if" (20.2 s) `i₂ = g₁ ? i₁ : i₀` writes at the join, and on "else," (22.3 s) the missing equation completes, `s₂ = g₁ ? s₁ : s₀`.
- caption (23.84 s): on "names." (25.5 s) the axis fades and leaves the names standing; on "equations." (27.8 s) they close up into the SSA column above (*illustrative*).

**S3.6: The question: C ∧ ¬P**
- All the equations gather into one block, C. The assertion, P, sits beside it.
- The key move: CBMC turns the property into its opposite.
- It never asks "is this always true?" It asks the solver: find me a way to make it false. The question is `C ∧ ¬P`.

*Voiceover (recorded, F13, 21.84 s; cues gather 2.96 · P 5.12 · flip 10.96 · formula 15.33 · caption 18.00):*
> All the equations gather into one block. {gather} Call it... C.
> {P} The assertion, P, sits right beside it.
> [leaning in] And then comes the key move. {flip} C-B-M-C flips the property... over.
> {formula} [curious] It never asks, "is this ALWAYS true?"
> {caption} [mischievously] It asks the solver: find me a way to make it FALSE.

*Animation, slide S3-6 · The question: C ∧ ¬P*
- On "gather" (1.0 s) the SSA lines slide together into one blue block; gather (2.96 s): on "C." (4.2 s) the block takes its label **C**.
- P (5.12 s): on "P," (6.2 s) an amber padlock (*illustration*), shut, sets beside the block, labelled **P** with `2*s == n*(n+1)` under it and a small caption, *P holds: the lock stays shut*.
- **The device: the claim as a shut padlock whose shackle springs open into ¬P.** On "key" (9.5 s) the camera eases in on the padlock. flip (10.96 s): on "flips" (12.8 s) its shackle springs open and the padlock turns red, its label re-lettering `¬P`; on "over." (14.4 s) the caption changes to *¬P: the claim fails*.
- formula (15.33 s): on "never" (15.5 s) a grey question sets above, *is P always true?*, and on "ALWAYS" (16.8 s) it is struck through. caption (18.00 s): on "solver:" (18.6 s) the block, a `∧` and the open red padlock close up into `C ∧ ¬P`; on "FALSE." (21.1 s) beneath it, *find me a way to make it false*.

**S3.7: Bit-blasting and the SAT solver**
- A 32-bit number is really 32 wires. Addition becomes a little circuit of gates, and the gates become clauses: tens of thousands of tiny "or" statements.
- A SAT solver eats them all.
- If it finds an assignment that satisfies every clause, the bits snap back into numbers and you get a step-by-step trace, straight to the bug.
- If it can't, you get a proof that no bug exists, within the bound.

*Voiceover (recorded, F14, 30.88 s; cues wires 2.64 · gates 6.84 · rain 9.32 · eat 14.96 · sat 17.28 · unsat 25.84):*
> [intrigued] Zoom in on one variable. {wires} A thirty-two bit number is really just... thirty-two wires.
> {gates} Addition becomes a little circuit of gates,
> {rain} and the gates become clauses: [amazed] TENS of thousands of tiny "or" statements.
> {eat} [amused] A SAT solver eats them all.
> {sat} If it finds an assignment that satisfies every clause, the bits snap back into numbers, and you get a step-by-step trace, [triumphant] straight to the bug.
> {unsat} [satisfied] If it can't, you get a proof that no bug exists... [wry] at least, within the bound.

*Animation, slide S3-7 · Bit-blasting and the SAT solver*
- The rail lights `bit-blast`. On "variable." (1.4 s) `s₁` sits alone at the left, enlarged.
- **The device: a number fanned into 32 pins, then dissolved into clauses.** wires (2.64 s): on "wires." (5.7 s) thirty-two thin wires fan out of `s₁`, each ending in a small lock pin (*illustration*) that stands up for a 1 or sits down for a 0. gates (6.84 s): on "circuit" (8.1 s) the `+` between two pin rows becomes a small ripple-carry adder of gates.
- rain (9.32 s): on "clauses:" (10.5 s) the gates come apart into falling clause lines, `(x₁ ∨ ¬x₂ ∨ x₉)`, `(¬x₃ ∨ x₄)`, …; on "TENS" (11.5 s) a counter climbs, done at `≈ 40,000 clauses` (*for example*) on "statements." (13.9 s).
- eat (14.96 s): on "eats" (16.0 s) the green solver machine at the right opens its hopper and swallows the falling clauses, its eye blinking (the `chomp` sound).
- sat (17.28 s): on "satisfies" (18.6 s) the machine pushes out one row of bits; on "snap" (21.0 s) the bits regroup into numbers; on "trace," (23.7 s) a trace (*for example*) runs down a small GOTO list, value by value, and turns red at the failing `ASSERT` on "bug." (25.2 s). unsat (25.84 s): on "proof" (27.3 s) the other outcome sets beneath it: the padlock (from S3-6) shut and green, *no bug*; on "bound." (30.3 s) a tag, *within n ≤ 100*.

**S3.8: Beyond the horizon · Meeting Point #1**
- Every input up to a hundred was checked: not sampled, exhaustively. But the overflow lives out past the horizon, at 92,682.
- Drop the bound, and the loop needs four billion copies. The machine simply can't keep up.
- A bounded proof is exhaustive within its bound, and the bound is a choice.
- Where CBMC lands: code becomes constraints, and the solver hunts for a bug.

*Voiceover (recorded, F15, 32.32 s; cues lit 2.64 · trap 8.21 · drop 14.12 · hot 17.92 · lesson 20.00 · mp 25.44):*
> So what did we actually prove? {lit} Every input up to a hundred was checked: not sampled... EXHAUSTIVELY.
> {trap} [wry] But the overflow lives out past the horizon, at ninety-two thousand, six hundred and eighty-two.
> {drop} Drop the bound, and the loop needs four BILLION copies. {hot} The machine simply can't keep up.
> {lesson} [clear, steady voice] A bounded proof is exhaustive within its bound... and the bound is a choice.
> {mp} [thoughtful] So here's where C-B-M-C lands. Code becomes constraints, and the solver hunts for a bug.

*Animation, slide S3-8 · Beyond the horizon · Meeting Point #1*
- lit (2.64 s): the number line (callback S0-1) returns across the lower half; on "hundred" (3.9 s) the stretch from `0` to `100` lights green, every point filled; on "EXHAUSTIVELY." (6.7 s) a caption, *every input, not sampled*.
- trap (8.21 s): on "horizon," (9.9 s) the camera slides right along the dark line, the lit stretch shrinking behind; on "ninety-two" (11.0 s) the trap (recurring 4) comes into view, open, in the dark at `92,682`.
- **The device: the duplicator that can't keep up (`zigzag`).** drop (14.12 s): on "Drop" (14.1 s) the stop pin at `100` is pulled out and the duplicator (callback S3-4) restarts at the left; on "BILLION" (16.4 s) its counter spins toward `4,294,967,295`. hot (17.92 s): on "machine" (18.0 s) its outline reddens and the whole machine shimmers with heat (`zigzag`) until "up." (19.2 s), when the shimmer stops and the counter stalls far short, *can't keep up*.
- lesson (20.00 s): on "bounded" (20.1 s) a caption, *a bounded proof is exhaustive within its bound*; on "choice." (24.5 s) a second line, *and the bound is a choice*.
- mp (25.44 s): on "lands." (27.6 s) Meeting Point plate #1 (recurring 5) sets centre; on "constraints," (29.4 s) a blue code block and the amber claim with its red ¬ melt into one grey formula, `C ∧ ¬P`; on "hunts" (31.2 s) its caption, *code turns into constraints; the solver hunts for a bug*.

---

## S4. Kani (~2.0 min) *[old S4.0–S4.6]*

**S4.1: Meet Kani: a familiar harness**
- Kani is CBMC's younger sibling, built for Rust. It started at AWS, it runs on top of CBMC, and it checks real Rust, unsafe code included.
- A Kani harness looks just like a unit test, except that `kani::any()` means any value at all, and `kani::assume` narrows the inputs, here to n up to a hundred.
- It's the same idea as CBMC's nondet and assume, just with a Rust accent.

```rust
#[kani::proof]
#[kani::unwind(101)]
fn check_sum_to() {
    let n: u32 = kani::any();
    kani::assume(n <= 100);
    let s = sum_to(n);
    assert!(2 * s as u64 == n as u64 * (n as u64 + 1));
}
```

*Voiceover (recorded, F16, 33.36 s; cues card 5.12 · harness 13.12 · any 16.24 · assume 20.72 · twins 25.52 · caption 31.84):*
> [warmly] Meet Kani... C-B-M-C's younger sibling, built for Rust. {card} It started at A-W-S, it runs on top of C-B-M-C, and it checks real Rust, unsafe code included.
> {harness} A Kani harness looks just like a unit test. {any} Except for one thing: kani any means ANY value at all.
> {assume} And kani assume narrows the inputs... here, to n up to a hundred.
> {twins} [wry] If this looks familiar, it should. [clear, steady voice] It's the same idea as C-B-M-C's nondet and assume, {caption} just with a Rust accent.

*Animation, slide S4-1 · Meet Kani: a familiar harness*
- On "Kani..." (0.5 s) door 1 (recurring 1) again, open, and a second maker's plate (recurring 3) under CBMC's: *Kani* on "younger" (2.6 s), *for Rust* on "Rust." (4.2 s). card (5.12 s): *started at AWS* on "A-W-S," (6.1 s), *runs on top of CBMC* on "C-B-M-C," (8.4 s), *checks real Rust, unsafe code included* on "unsafe" (11.4 s), with the badge *model checker* (orange).
- harness (13.12 s): on "unit" (15.0 s) the Kani harness card (*illustrative*) types in at the right. any (16.24 s): on "any" (18.2 s) `kani::any()` lights. assume (20.72 s): on "narrows" (21.8 s) `kani::assume(n <= 100);` lights amber; on "hundred." (24.7 s) its `100` pulses.
- **The device: two keys laid blade to blade, the same cuts on a C bow and a Rust bow.** twins (25.52 s): on "familiar," (26.2 s) from behind `kani::any()` a ghost line slides out, `nondet_uint()`, and from behind `kani::assume(…)`, `__CPROVER_assume(…)`. On "same" (28.5 s) each pair becomes two keys (*illustration*) laid blade to blade below the card, and their cuts match notch for notch.
- caption (31.84 s): on "Rust" (32.4 s) the keys' bows letter themselves, one *C*, one *Rust*; on "accent." (32.9 s) a small caption, *same cuts, different bow*.

**S4.2: A new front door, and free properties**
- Rust goes through the normal compiler first, so types and borrows are already checked.
- Kani takes Rust's mid-level IR, MIR, and translates it into a GOTO program. From there it's CBMC all the way down: unwinding, SSA, bits, the SAT solver.
- And Rust brings properties for free: arithmetic overflow, indexing out of bounds, unwrapping a None, undefined behaviour in unsafe code. In Rust, a panic is a property violation.

*Voiceover (recorded, F17, 35.92 s; cues rust 0.00 · rustc 2.96 · mir 5.84 · goto 9.76 · cbmc 12.40 · free 22.96 · p1 25.52 · p2 27.16 · p3 28.60 · p4 30.16 · panic 32.70):*
> {rust} Rust code goes through the normal compiler first, {rustc} so types and borrows are already checked.
> {mir} Kani takes Rust's mid-level I-R, called M-I-R, {goto} and translates it into a go-to program. {cbmc} From there, [wry] it's C-B-M-C all the way down. [clear, steady voice] Unwinding, S-S-A, bits, the SAT solver: everything we just watched.
> {free} [intrigued] And Rust brings properties for free. {p1} Arithmetic overflow. {p2} Indexing out of bounds. {p3} Unwrapping a None. {p4} Undefined behaviour in unsafe code.
> {panic} [clear, steady voice] In Rust, a panic... is a property violation.

*Animation, slide S4-2 · A new front door, and free properties*
- rust (0.00 s): on "Rust" (0.0 s) Kani's Pipeline Rail (recurring 2) fades in, `Rust` lit. rustc (2.96 s): on "types" (3.3 s) `rustc` lights, with *types ✓* and, on "borrows" (3.8 s), *borrows ✓* beneath.
- **The device: a new front half fitted to the same back half.** mir (5.84 s): on "M-I-R," (8.8 s) `MIR` lights and the harness drops into MIR basic blocks, small boxes joined by arrows. goto (9.76 s): on "go-to" (11.0 s) `kani-compiler` lights and the blocks re-letter as a GOTO list. cbmc (12.40 s): on "C-B-M-C" (13.7 s) a bracket closes over the rail's back half, *CBMC: unchanged*, and a small window at the lower right replays S3's steps at four times speed (callbacks S3-4 to S3-7), one per word: the copies on "Unwinding," (16.6 s), the names on "S-S-A," (17.7 s), the pins on "bits," (18.8 s), the machine on "SAT" (19.8 s).
- free (22.96 s): on "free." (24.7 s) a short example card (*for example*) sets lower-left: `s += i;`, `v[k]`, `x.unwrap()`, `unsafe { *p }`. An amber check sprouts on its own beside each as named: p1 (25.52 s) *arithmetic overflow* on "overflow." (26.1 s); p2 (27.16 s) *index out of bounds* on "Indexing" (27.2 s); p3 (28.60 s) *unwrap on None* on "Unwrapping" (28.6 s); p4 (30.16 s) *undefined behaviour* on "Undefined" (30.2 s).
- panic (32.70 s): on "panic..." (33.6 s) each check's edge turns red, *panic!*; on "violation." (35.0 s) a caption, *a panic is a property violation*.

**S4.3: Springing the trap in a smaller world**
- Shrink the world: eight bits instead of thirty-two. The bounds become `n ≤ 255`, unwind 256.
- Kani answers in a blink: counterexample, n equals twenty-three, attempt to add with overflow.
- Twenty-two fits: the sum is 253. Twenty-three doesn't: 276 won't fit in eight bits.
- Model checkers are brilliant at finding bugs in small worlds. With concrete playback, the counterexample becomes a unit test you can run.

*Voiceover (recorded, F18, 29.52 s; cues u8 2.48 · run 5.20 · cex 7.28 · fits 12.40 · over 16.32 · brill 21.12 · test 25.20):*
> [intrigued] Now, shrink the world. {u8} Make it eight bits instead of thirty-two.
> {run} [clear, steady voice] Kani answers in a blink. {cex} Counterexample: n equals twenty-three... attempt to add with overflow.
> {fits} Twenty-two fits: the sum is two hundred and fifty-three. {over} Twenty-three doesn't: two hundred and seventy-six won't fit in eight bits.
> {brill} [satisfied] Model checkers are brilliant at finding bugs in small worlds.
> {test} [clear, steady voice] And with concrete playback, the counterexample becomes a unit test you can run.

*Animation, slide S4-3 · Springing the trap in a smaller world*
- On "shrink" (0.9 s) the Kani harness returns at the upper left. u8 (2.48 s): on "eight" (2.9 s) every `u32` is struck through and becomes `u8`; on "thirty-two." (4.0 s) `n <= 100` becomes `n <= 255` and `unwind(101)` becomes `unwind(256)`.
- run (5.20 s): on "blink." (6.3 s) the solver machine's eye blinks once. cex (7.28 s): on "Counterexample:" (7.3 s) a red readout (*illustrative*) prints under the card, `COUNTEREXAMPLE  n = 23` (the `blip` sound); on "overflow." (11.3 s) `attempt to add with overflow`, and the trap (recurring 4) snaps shut on `s += i`.
- **The device: a pin stack in a chamber 255 tall.** fits (12.40 s): on "Twenty-two" (12.4 s) a tall pin chamber (*illustration*) sets at the right, its top line marked `255`, and pins of heights 1, 2, 3 … 22 stack up in it, reaching `253` just under the top on "fifty-three." (15.2 s). over (16.32 s): on "Twenty-three" (16.3 s) one more pin, `23`, drops in; on "seventy-six" (18.5 s) the stack reaches `276`, jams through the top line and turns red; on "bits." (20.2 s) a tag, *won't fit in 8 bits*.
- brill (21.12 s): on "small" (24.0 s) a caption, *small worlds bring the bug into view*.
- test (25.20 s): on "playback," (26.0 s) the readout folds into a generated test card (*illustrative*): `#[test]`, `fn kani_concrete_playback_check() {`, `let concrete_vals: Vec<Vec<u8>> = vec![vec![23]];`, `kani::concrete_playback_run(concrete_vals, check_sum_to);`, `}`; on "run." (29.2 s) a small green ▶ beside it, *cargo test*.

**S4.4: A bridge · Meeting Point #1 + Rust**
- Kani is starting to borrow an idea from the next family: function contracts and loop contracts, both still experimental.
- The idea is to describe what code does, instead of exploring everything it might do.
- For now, Kani lands where CBMC did: one formula for the solver, with Rust's semantics supplying properties for free.

*Voiceover (recorded, F19, 22.32 s; cues contracts 0.08 · loops 5.28 · describe 8.96 · freeze 14.32 · rust 19.44):*
> {contracts} [thoughtful] Kani is starting to borrow an idea from the next family: function contracts, {loops} and loop contracts... both still experimental.
> {describe} The idea is to DESCRIBE what code does, instead of exploring everything it might do.
> {freeze} [clear, steady voice] For now, Kani lands where C-B-M-C did: one formula for the solver, {rust} with Rust's semantics supplying properties for free.

*Animation, slide S4-4 · A bridge · Meeting Point #1 + Rust*
- **The device: two tools carried across from door 2's bench.** contracts (0.08 s): door 1 at the left and door 2 (recurring 1) small at the right, both open; on "borrow" (1.2 s) an amber badge, `#[kani::requires] · #[kani::ensures]`, lifts off door 2's bench and travels across to Kani's; on "contracts," (4.4 s) it settles. loops (5.28 s): on "loop" (5.6 s) a second badge follows, `#[kani::loop_invariant]`; on "experimental." (7.9 s) each takes a small dashed tag, *experimental*.
- describe (8.96 s): on "DESCRIBE" (9.9 s) a caption, *describe what code does*; on "exploring" (12.1 s) a second line, *instead of exploring everything it might do*, beside a faded small copy of S3-2's dial.
- freeze (14.32 s): on "lands" (15.5 s) Meeting Point plate #1 (recurring 5, callback S3-8) returns at the centre; on "formula" (17.9 s) its one formula lights. rust (19.44 s): on "Rust's" (19.6 s) a small Rust badge clips to the plate's corner; on "free." (21.9 s) a line is added to its caption, *Rust's semantics supply properties for free*.

---

## S5. Verus (~3.7 min) *[old S5.0–S5.10]*

**S5.1: Meet Verus: describe, don't explore**
- Verus is from a different family entirely. It grew out of CMU and Microsoft Research, in the Dafny tradition.
- You state what each function requires and ensures, and Verus proves it: for every input, with no bounds.
- A model checker sweeps a searchlight across the number line, one bounded region at a time. Verus lets one symbol, n, stand for every point at once: instead of exploring executions, we describe them.

*Voiceover (recorded, F20, 32.80 s; cues card 3.60 · contract 8.24 · line 16.72 · search 18.32 · n 23.28 · brace 25.28 · caption 29.20):*
> [warmly] Meet Verus, from a different family entirely. {card} It grew out of C-M-U and Microsoft Research, in the Dafny tradition.
> {contract} You state what each function requires, and what it ensures... and Verus proves it. For every input. With no bounds.
> {line} Remember the number line? {search} A model checker sweeps a searchlight across it, one bounded region at a time.
> {n} [intrigued] Verus does something else. {brace} One symbol, n, stands for every point at once.
> {caption} [clear, steady voice] Instead of exploring executions... we describe them.

*Animation, slide S5-1 · Meet Verus: describe, don't explore*
- On "Verus," (0.4 s) the camera turns to door 2 (recurring 1), which swings open. On "different" (1.7 s) its maker's plate (recurring 3) engraves *Verus* and the badge *deductive verifier* (cyan). card (3.60 s): *CMU · Microsoft Research* on "C-M-U" (4.3 s), *in the Dafny tradition* on "Dafny" (6.8 s).
- contract (8.24 s): a small function outline sets beside the plate; on "requires," (9.7 s) an amber bracket at its entry, `requires`; on "ensures..." (11.0 s) one at its exit, `ensures`; on "every" (14.0 s) *for every input*; on "bounds." (15.6 s) *no bounds*.
- line (16.72 s): on "number" (17.2 s) the number line (callback S0-1) draws across the lower half in very dark grey, its points barely visible. search (18.32 s): on "searchlight" (19.8 s) a searchlight cone from above lights one stretch of it; on "region" (21.7 s) the cone jumps to the next stretch, and once more, each stretch lit only while the cone is on it.
- **The device: one symbol, and the whole line lifted into light at once (`curves`).** n (23.28 s): on "else." (24.4 s) the searchlight goes out. brace (25.28 s): on "symbol," (25.5 s) a single amber `n` sets above the line with a brace spanning all of it, from `0` to `4,294,967,295`; on "every" (27.4 s) a tone curve lifts every point of the line out of the dark together (`curves`), fully lit by "once." (28.3 s).
- caption (29.20 s): on "exploring" (29.7 s) a caption, *instead of exploring executions*; on "describe" (31.8 s) its second line, *we describe them*.

**S5.2: Three modes, and erasure**
- Verus code lives in three worlds: code that runs (blue), math that describes it (amber: spec functions like `tri`, requires, ensures, invariants), and proof that connects the two (violet: the call to a lemma).
- When you compile, the spec and proof code is erased, and plain Rust goes to the normal compiler. When you verify, everything stays and heads for the solver.
- Ghost code costs nothing at runtime.

```rust
verus! {
spec fn tri(n: nat) -> nat decreases n { if n == 0 { 0 } else { n + tri((n - 1) as nat) } }

fn sum_to(n: u32) -> (s: u32)
    requires n <= 92681
    ensures  s == tri(n as nat)
{
    let mut s: u32 = 0; let mut i: u32 = 0;
    while i < n
        invariant i <= n, n <= 92681, s == tri(i as nat)
        decreases n - i
    { i += 1; proof { lemma_tri_le(i as nat); } s += i; }
    s
}
}
```
*(On screen the long lines wrap as in the storyboard: `tri` over two lines and the loop body one statement per line, 18 lines in all.)*

*Voiceover (recorded, F21, 30.48 s; cues code 0.00 · exec 2.72 · spec 5.12 · proof 12.48 · compile 17.33 · plain 20.56 · verify 23.34 · cost 27.84):*
> {code} Verus code lives in three worlds. {exec} Code that runs, in blue. {spec} Math that describes it, in amber: spec functions like tri, requires, ensures, invariants. {proof} And proof that connects the two, like this call to a lemma, in violet.
> {compile} [thoughtful] When you compile, the spec and proof code is erased, {plain} and plain Rust goes to the normal compiler.
> {verify} [clear, steady voice] When you verify, everything stays, and all of it heads for the solver.
> {cost} So ghost code costs NOTHING at runtime.

*Animation, slide S5-2 · Three modes, and erasure*
- code (0.00 s): on "Verus" (0.0 s) the Verus code (*illustrative*) sets at the left, drawn as a lock-maker's drawing on a drafting sheet (*illustration*), every line in pencil grey; on "three" (1.4 s) a key of three swatches under it, *runs*, *describes*, *connects*.
- exec (2.72 s): on "runs," (3.2 s) the exec lines ink blue. spec (5.12 s): on "amber:" (6.7 s) the spec lines begin to ink amber, the `tri` lines on "tri," (9.0 s), `requires` on "requires," (9.6 s), `ensures` on "ensures," (10.4 s), the `invariant` and `decreases` lines on "invariants." (11.3 s). proof (12.48 s): on "lemma," (15.4 s) `proof { lemma_tri_le(i as nat); }` inks violet, finished on "violet." (16.2 s).
- **The device: the cutter traces only the blue lines into steel.** compile (17.33 s): on "compile," (17.5 s) a steel plate slides under the drawing and a stylus traces its blue lines down into the metal; on "erased," (19.8 s) the amber and violet lines stay on the paper as pencil and are not cut. plain (20.56 s): on "plain" (20.7 s) the steel plate slides out on its own, reading four lines of plain Rust; on "compiler." (22.4 s) it settles beside a tag, *rustc*.
- verify (23.34 s): on "verify," (23.6 s) the whole drawing, all three colours, lifts off the sheet; on "solver." (26.9 s) it settles beside the green machine, *Z3*.
- cost (27.84 s): on "NOTHING" (29.2 s) the steel plate turns over to show a blank back, and a caption sets, *ghost code: zero runtime cost*.

**S5.3: Lowering: one logical language**
- After rustc checks types and borrows, Verus lowers the code into its own IR, VIR, a tree; then into AIR, a small language of havoc, assume and assert; and finally into SMT-LIB, the language the solver reads.
- By the end, program and specs are written in one logical language, over mathematical integers, where `u32` arithmetic carries explicit range facts.
- But there's still a loop in the middle of it.

*Voiceover (recorded, F22, 31.20 s; cues rustc 0.00 · vir 2.56 · air 8.40 · smt 13.84 · caption 18.96 · ints 23.12 · loop 29.10):*
> {rustc} After rustc checks types and borrows, {vir} Verus lowers the code into its own I-R, V-I-R... a tree.
> {air} Then into A-I-R: a small language of havoc, assume, and assert.
> {smt} And finally into S-M-T lib, the language the solver reads.
> {caption} [thoughtful] By the end, program and specs are written in ONE logical language, {ints} over mathematical integers, where u32 arithmetic carries explicit range facts.
> {loop} [clear, steady voice] But there's still a loop in the middle of it.

*Animation, slide S5-3 · Lowering: one logical language*
- rustc (0.00 s): Verus's Pipeline Rail (recurring 2) across the top; on "rustc" (0.4 s) `rustc (HIR …)` lights, with *types ✓* and, on "borrows," (1.7 s), *borrows ✓*.
- **The device: a tree pressed flat into a list, then each line wrapped in parentheses.** vir (2.56 s): on "lowers" (3.0 s) a three-line loop card (`while i < n`, `invariant …`, `{ i += 1; s += i; }`) rises into a VIR tree at the left, nodes popping in by depth (`while`, `<`, `+=`, `invariant`); on "tree." (7.4 s) it is complete.
- air (8.40 s): on "A-I-R:" (9.1 s) the tree's nodes press flat into an AIR list (*illustrative*) in the middle: `havoc i, s`, `assume inv(i, s)`, `assume i < n`, `i′ = i + 1`, `s′ = s + i′`, `assert inv(i′, s′)`; `havoc` lights on "havoc," (11.4 s), the `assume` lines on "assume," (12.3 s), `assert` on "assert." (12.9 s).
- smt (13.84 s): on "S-M-T" (15.0 s) each line wraps itself in parentheses, re-lettering into SMT-LIB (*illustrative*) at the right: `(declare-const n Int)`, `(declare-const i Int)`, `(assert (<= 0 n 92681))`, `(assert (not (=> … …)))`, `(check-sat)`; done on "reads." (17.9 s).
- caption (18.96 s): on "ONE" (21.7 s) a caption under the three panels, *one logical language*. ints (23.12 s): on "mathematical" (23.4 s) each variable in the SMT-LIB panel shows its type, `Int`; on "range" (27.8 s) an amber range fact pins to `i` and to `s`, `0 ≤ i ≤ 4,294,967,295`. loop (29.10 s): on "loop" (29.8 s) the `while` node of the VIR tree pulses and stays lit.

**S5.4: Cutting the loop open**
- The loop is never unrolled. Instead, it's cut open into three obligations.
- One: the invariant holds on entry. Two: take any state at all; assume the invariant and the loop condition, run the body once, and check the invariant again. Three: when the loop exits, the invariant hands you the postcondition.
- Add an overflow check and a termination check, and one arbitrary iteration stands in for all of them.

*Voiceover (recorded, F23, 31.36 s; cues ring 1.36 · cut 4.24 · entry 8.40 · pres 11.36 · dice 12.35 · exit 19.80 · small 24.24 · caption 26.94):*
> [conspiratorially] Here's the trick. {ring} The loop is NEVER unrolled.
> {cut} [clear, steady voice] Instead, it's cut open... into three obligations.
> {entry} One: the invariant holds on entry.
> {pres} Two: {dice} [playfully] take ANY state at all. [measured] Assume the invariant and the loop condition, run the body once, and check the invariant again.
> {exit} Three: when the loop exits, the invariant hands you the postcondition.
> {small} Add an overflow check and a termination check,
> {caption} [quietly impressed] and ONE arbitrary iteration stands in for all four billion.

*Animation, slide S5-4 · Cutting the loop open*
- ring (1.36 s): on "loop" (1.6 s) the loop sets at the centre as a ring, the body block riding on a circle, wrapped in an amber invariant band, `i ≤ n ∧ s = tri(i)`; on "NEVER" (2.6 s) a ghost of the duplicator (callback S3-4) appears beside it and is struck through.
- **The device: the loop ring cut open into three obligations, and a state drawn blind from a sack (`burlap`).** cut (4.24 s): on "cut" (5.4 s) the ring parts at three points and its three arcs straighten into three amber cards across the upper half; on "three" (6.6 s) they take their titles, *1 · entry*, *2 · preservation*, *3 · exit*. entry (8.40 s): on "entry." (10.4 s) card 1 fills, `s = 0, i = 0  ⇒  invariant`.
- pres (11.36 s): on "Two:" (11.4 s) card 2 lights. dice (12.35 s): on "ANY" (12.6 s) a woven sack (*illustration*), its weave from `burlap`, sets in the lower half beside card 2, tagged *every state*; on "state" (12.9 s) a key blank tagged `i, s` is drawn out of its mouth without looking, and the sack's texture fades back to flat on "all." (13.4 s). On "Assume" (14.3 s) card 2 writes `assume inv ∧ i < n`; on "once," (17.1 s) `run the body once`; on "again." (18.8 s) `assert inv`.
- exit (19.80 s): on "exits," (21.0 s) card 3 writes `inv ∧ ¬(i < n)  ⇒  postcondition`; on "postcondition." (23.1 s) an arrow from it to `ensures s == tri(n as nat)`. small (24.24 s): two small cards drop beneath, *overflow check: s + i ≤ 4,294,967,295 at s += i* on "overflow" (24.5 s), *termination: n − i decreases each pass* on "termination" (25.8 s).
- caption (26.94 s): on "ONE" (27.1 s) the blank drawn from the sack lights; on "billion." (30.6 s) a caption, *one arbitrary iteration stands in for all*.

**S5.5: Modularity, and Z3**
- Function calls get the same treatment. A caller that uses `sum_to` never looks inside.
- The body shrinks down to its contract: at the call, Verus checks the requires, then assumes the ensures. Each function is checked alone, trusting only its neighbours' promises.
- Every obligation goes to Z3 with the same negation trick as CBMC. If Z3 says `unsat`, there's no counterexample, and the obligation is proven.
- This time it's integers and functions, not bits, so there's no bound.

*Voiceover (recorded, F24, 34.40 s; cues caller 2.72 · collapse 7.12 · call 9.92 · obligation 19.04 · unsat 24.48 · nobound 29.98):*
> [thoughtful] Function calls get the same treatment. {caller} Here's a caller that uses sum-to... and it never looks inside.
> {collapse} The whole body shrinks down to its contract. {call} At the call, Verus CHECKS the requires, then assumes the ensures.
> [clear, steady voice] Each function is checked alone, trusting only its neighbours' promises.
> {obligation} Then every obligation goes to Z-three, with the same negation trick as C-B-M-C.
> {unsat} [satisfied] If Z-three says "unsat", there's no counterexample, and the obligation is proven.
> {nobound} [clear, steady voice] But this time it's integers and functions, not bits... so there's no bound.

*Animation, slide S5-5 · Modularity, and Z3*
- caller (2.72 s): on "caller" (3.3 s) a caller card (*illustrative*, *for example*) sets at the left, `fn caller(k: u32) {`, `// needs k <= 92681`, `let t = sum_to(k);`, `…`, `}`, and the full `sum_to` body at the right; on "inside." (6.2 s) a dashed sight line from the call stops dead at the body's edge.
- **The device: a function body shrinking to its face plate.** collapse (7.12 s): on "shrinks" (7.9 s) the body folds down into a small steel face plate (*illustration*) with two engraved lines, `requires n ≤ 92681` on its entry side and `ensures s = tri(n)` on its exit side; complete on "contract." (9.1 s). call (9.92 s): on "CHECKS" (11.3 s) an arrow runs from the call into `requires`, *check*; on "assumes" (12.8 s) an arrow runs back out of `ensures`, *assume*. On "alone," (15.8 s) a faint call graph behind shows each of its functions as its own small face plate; on "promises." (18.0 s) a caption, *each function checked alone*.
- obligation (19.04 s): on "obligation" (19.7 s) one obligation card, `assumptions ∧ ¬goal`, travels to the green machine, *Z3*; on "negation" (22.2 s) a small padlock on the card springs open (callback S3-6).
- unsat (24.48 s): on "unsat" (25.6 s) the machine answers `unsat`; on "proven." (29.0 s) the padlock closes, green, and the card turns green.
- nobound (29.98 s): on "integers" (30.9 s) the card shows `Int` and `tri(·)`; on "bits..." (32.6 s) a small row of 32 pins (callback S3-7) sets beside it and fades; on "bound." (33.9 s) a tag, *no bound*.

**S5.6: When it fails: you join the loop · the trap**
- Sometimes a card stays red: nonlinear arithmetic, say, or a fact that needs induction. That's when you step in: edit, verify in seconds, read the error, edit again.
- The fix is usually a hint, or a lemma written as a recursive proof function: induction, as ghost code. The solver does the bookkeeping; you supply the insight.
- The trap: delete the precondition, and Verus flags the overflow at `s + i`, for every n, with no bound needed. It doesn't find the bug at 92,682; it refuses to believe the code is safe until you say why.

```rust
proof fn lemma_tri(n: nat)
    ensures 2 * tri(n) == n * (n + 1)
    decreases n
{ if n > 0 { lemma_tri((n - 1) as nat); }
  /* + nonlinear_arith hint */ }
```

*Voiceover (recorded, F25, 40.32 s; cues error 3.52 · loop 7.68 · lemma 13.84 · insight 20.56 · trap 24.30 · every 29.60 · refuse 32.24):*
> [wry] Of course, sometimes a card stays red. {error} Nonlinear arithmetic, say, or a fact that needs induction.
> {loop} [clear, steady voice] That's when YOU step in. Edit, verify in seconds, read the error, and edit again.
> {lemma} The fix is usually a hint, or a lemma written as a recursive proof function: induction, as ghost code.
> {insight} The solver does the bookkeeping... you supply the insight.
> {trap} [intrigued] And the trap? Delete the precondition, and Verus flags the overflow at s plus i... {every} for every n. No bound needed.
> {refuse} [clear, steady voice] It doesn't find the bug at ninety-two thousand, six hundred and eighty-two. It refuses to believe your code is safe... until you say why.

*Animation, slide S5-6 · When it fails: you join the loop · the trap*
- On "card" (1.9 s) one obligation card stays red, `error: invariant not satisfied` (*illustrative*). error (3.52 s): on "Nonlinear" (3.5 s) a tag on it, *nonlinear arithmetic*; on "induction." (6.6 s) a second, *needs induction*.
- loop (7.68 s): on "YOU" (8.3 s) the cursor-hand ("you") sets beside the card. A strip builds along the bottom of the frame as each step is said: *edit* on "Edit," (9.5 s), *verify (seconds)* on "verify" (10.2 s), *error at a line* on "error," (12.0 s), and *edit* again on "again." (13.2 s), where the strip's end hooks back to its start.
- **The device: a lemma slid in like a shim to free a stuck obligation.** lemma (13.84 s): on "hint," (14.9 s) a slim violet line, `assert(…) by (nonlinear_arith)`, sets beside the red card; on "lemma" (15.8 s) the violet lemma card (*illustrative*) sets above it; on "recursive" (16.9 s) its call `lemma_tri((n - 1) as nat)` lights. On "induction," (18.5 s) the lemma card thins into a violet shim (*illustration*) and slides into a slot in the red card's edge; on "ghost" (19.5 s) the card turns green.
- insight (20.56 s): on "bookkeeping..." (21.5 s) a caption, *the solver: the bookkeeping*; on "insight." (23.3 s) its second line, *you: the insight*.
- trap (24.30 s): on "trap?" (24.5 s) the trap (recurring 4) beside `s += i`, still open; on "Delete" (25.3 s) `requires n <= 92681` is struck through; on "flags" (27.4 s) a red card, *possible overflow: s += i*. every (29.60 s): on "every" (29.8 s) *for every n*; on "No" (30.9 s) *no bound needed*.
- refuse (32.24 s): on "doesn't" (32.4 s) a faint marker at `92,682` on a short line fades; on "refuses" (36.4 s) a steel bolt (*illustration*) slides across `sum_to`'s face plate and stays thrown; on "why." (39.7 s) an empty amber slot opens beside the struck line, *until you say why*.

**S5.7: Ownership helps · Meeting Point #2**
- Safe Rust forbids aliased mutation, so Verus doesn't need a model of the heap.
- For low-level code, it uses ghost permissions, passed around like tokens.
- Where Verus lands: code becomes obligations, the specs sit at the edges, and each function is checked on its own.

*Voiceover (recorded, F26, 21.44 s; cues token 1.36 · perms 7.28 · freeze 12.32 · edges 14.88 · alone 18.84):*
> Rust helps here, too. {token} Safe Rust forbids aliased mutation, so Verus doesn't need a model of the heap.
> {perms} For low-level code, it uses ghost permissions, passed around like tokens.
> {freeze} [thoughtful] So here's where Verus lands. {edges} Code becomes obligations, the specs sit at the edges, {alone} and each function is checked... on its own.

*Animation, slide S5-7 · Ownership helps · Meeting Point #2*
- token (1.36 s): on "aliased" (3.2 s) a small box with two arrows into it, one marked `&mut`; on "mutation," (3.7 s) the second arrow is refused and crossed; on "heap." (6.4 s) a faint heap grid behind them fades away, *no heap model needed*.
- **The device: one violet key passed between functions; only its holder can open.** perms (7.28 s): on "ghost" (9.1 s) two function boxes set side by side, each with a small door, the left holding a violet key (*illustration*) tagged `tracked` permission; on "passed" (10.4 s) the key travels from the left box to the right; on "tokens." (11.5 s) the right box's door opens, while the left box's stays shut.
- freeze (12.32 s): on "lands." (13.8 s) Meeting Point plate #2 (recurring 5) sets centre. edges (14.88 s): on "obligations," (15.7 s) a blue code block dissolves into amber obligation cards; on "edges," (18.0 s) its amber specs sit along its top and bottom edges. alone (18.84 s): on "each" (19.0 s) a clear margin opens round the function; on "own." (21.0 s) the plate's caption, *code turns into obligations; each function checked alone*.

---

## S6. Creusot (~2.9 min) *[old S6.0–S6.7]*

**S6.1: Meet Creusot: specs as attributes**
- Creusot is in the same family as Verus. It comes from Inria, in France, and is built on the Why3 platform. Its showcase is a SAT solver written in Rust and verified with Creusot.
- It takes a different road. `sum_to` is plain Rust, and the specs are ordinary Rust attributes (`requires`, `ensures`, `invariant`), written in a logic language called Pearlite.
- The at-sign is the view operator: it lifts a `u32` into an unbounded mathematical integer, so specs can talk about true integers, not machine words.

```rust
#[requires(n@ <= 92681)]
#[ensures(2 * result@ == n@ * (n@ + 1))]
pub fn sum_to(n: u32) -> u32 {
    let mut s = 0u32; let mut i = 0u32;
    #[invariant(i@ <= n@)]
    #[invariant(2 * s@ == i@ * (i@ + 1))]
    while i < n { i += 1; s += i; }
    s
}
```

*Voiceover (recorded, F27, 36.24 s; cues card 1.36 · code 13.28 · attrs 17.88 · view 25.76 · morph 28.44):*
> [warmly] Meet Creusot. {card} It's in the same family as Verus, it comes from Inria, in France, and it's built on the Why-three platform. Its showcase is a SAT solver, written in Rust, and verified with Creusot.
> {code} [clear, steady voice] But it takes a different road. Here's sum-to again, as plain Rust.
> {attrs} The specs are ordinary Rust attributes... requires, ensures, invariant... written in a logic language called Pearlite.
> {view} [intrigued] And this at-sign is the view operator. {morph} It lifts a u-thirty-two into an unbounded, mathematical integer, [clear, steady voice] so specs can talk about real numbers, not machine words.

*Animation, slide S6-1 · Meet Creusot: specs as attributes*
- On "Creusot." (0.4 s) door 2 (recurring 1), open, with a second maker's plate (recurring 3) under Verus's. card (1.36 s): *Creusot* and the badge *deductive verifier* (cyan) on "same" (1.8 s); *Inria, France* on "Inria," (4.1 s); *built on Why3* on "Why-three" (6.4 s); *showcase: a SAT solver in Rust* on "SAT" (9.1 s); *verified with Creusot* on "verified" (11.8 s).
- code (13.28 s): on "road." (14.4 s) the Creusot code card (*illustrative*) sets at the left; on "plain" (16.9 s) its Rust body lines brighten blue.
- attrs (17.88 s): on "attributes..." (19.4 s) the four `#[…]` lines tint amber, one per word: `requires` on "requires," (20.7 s), `ensures` on "ensures," (21.2 s), the two `invariant` lines on "invariant..." (22.0 s); on "Pearlite." (24.8 s) a tag beside them, *Pearlite*.
- **The device: a `u32` box whose ceiling plate unbolts.** view (25.76 s): on "at-sign" (26.2 s) every `@` in the code pulses once. morph (28.44 s): on "lifts" (28.6 s) a steel box labelled `u32` sets at the right, closed by a ceiling plate marked `4,294,967,295`; on "unbounded," (30.4 s) its four corner bolts unscrew, the plate lifts away, and the box's sides run on upward past the top of the frame; on "integer," (32.1 s) its label re-letters `Int`; on "machine" (35.4 s) a small `u32` chip beside it fades, *not machine words*.

**S6.2: A different road to the solver**
- Verus built its own road to the solver: HIR, then VIR, then AIR, then Z3.
- Creusot leaves Rust later, at MIR, after the borrow checker has done its job.
- It translates the program into Coma, a small language from the Why3 platform, and drives onto an existing highway that leads to many solvers.

*Voiceover (recorded, F28, 26.00 s; cues verus 0.00 · creusot 9.28 · mir 11.32 · coma 15.76 · highway 20.88 · fan 23.76):*
> {verus} Verus built its own road to the solver: H-I-R, then V-I-R, then AIR, then Z-three.
> {creusot} Creusot leaves Rust later... {mir} at M-I-R, after the borrow checker has done its job.
> {coma} It translates the program into Coma, a small language from the Why-three platform,
> {highway} [intrigued] and drives onto an existing highway... {fan} one that leads to MANY solvers.

*Animation, slide S6-2 · A different road to the solver*
- **The device: two exits off the compiler's line.** verus (0.00 s): on "Verus" (0.0 s) a horizontal line across the upper half, *rustc*, with two stations on it, `HIR` and later `MIR`; on "road" (1.3 s) a branch leaves the line at `HIR` and runs down-right, and its stations light one per word: `HIR` on "H-I-R," (2.9 s), `VIR` on "V-I-R," (5.2 s), `AIR` on "AIR," (7.0 s), and a green machine `Z3` at its end on "Z-three." (8.0 s).
- creusot (9.28 s): on "later..." (10.4 s) the compiler line glows on past `HIR`. mir (11.32 s): on "M-I-R," (11.6 s) a second branch leaves at `MIR`; on "borrow" (13.6 s) a small *borrow check ✓* sits on the line just before it.
- coma (15.76 s): on "Coma," (17.5 s) the second branch passes a station, `Coma`; on "Why-three" (19.3 s) a tag under it, *Why3 platform*.
- highway (20.88 s): on "highway..." (22.6 s) the branch merges into a wide band, *Why3*. fan (23.76 s): on "MANY" (24.7 s) the band fans out to three green machines, `Alt-Ergo`, `Z3`, `CVC5`.

**S6.3: Prophecies: predicting the future**
- Creusot's signature idea: how do you reason about a mutable borrow in pure logic? Creusot predicts the future.
- A borrow carries two values: what `s` is now (here, 10), and what `s` will be when the borrow is given back, the prophecy, sealed until then.
- The code runs, `*s += i`, and the current value becomes 13. When the borrow ends, the envelope opens and the prophecy is resolved: 13, just as the spec promised.
- That turns mutating Rust code into a pure functional program, with no model of the heap at all.

```rust
#[ensures(^s == *s + i)]
fn add(s: &mut u32, i: u32) { *s += i; }
```

*Voiceover (recorded, F29, 39.44 s; cues question 3.12 · pair 10.32 · now 12.64 · prophecy 15.36 · run 20.72 · ends 26.24 · resolved 28.84 · pure 33.73):*
> [intrigued] Now for Creusot's signature idea. {question} How do you reason about a MUTABLE borrow, in pure logic?
> [conspiratorially] Creusot... predicts the future.
> {pair} [clear, steady voice] A borrow carries two values. {now} What s is now: here, ten.
> {prophecy} And what s WILL be when the borrow is given back: the prophecy, sealed until then.
> {run} The code runs. Star-s plus-equals i, and the current value becomes thirteen.
> {ends} When the borrow ends, the envelope opens... {resolved} and the prophecy is resolved: thirteen. Just as the spec promised.
> {pure} [thoughtful] That turns mutating Rust code into a pure functional program, with no model of the heap at all.

*Animation, slide S6-3 · Prophecies: predicting the future*
- On "signature" (1.6 s) the code card (*illustrative*) sets at the top left. question (3.12 s): on "MUTABLE" (4.4 s) `&mut` lights; on "logic?" (6.2 s) a dim `?` sets over it. On "predicts" (8.5 s) a caption, *predict the future* (with a small tag, *after RustHorn and RustHornBelt*).
- **The device: a borrow as an open tray and a sealed combination envelope.** pair (10.32 s): on "two" (11.4 s) the `&mut` splits into two shapes in the lower half. now (12.64 s): on "now:" (13.2 s) the left is an open tray, `*s`, *now*; on "ten." (14.7 s) it holds `10` (*for example*). prophecy (15.36 s): on "WILL" (15.8 s) the right is a sealed envelope (*illustration*) of the kind a safe's combination is posted in, `^s`, *final*; on "sealed" (19.0 s) a wax seal presses onto its flap.
- run (20.72 s): on "Star-s" (22.2 s) `*s += i` lights, with `i = 3` (*for example*); on "thirteen." (25.2 s) the tray's `10` turns over to `13`.
- ends (26.24 s): on "envelope" (27.6 s) the borrow's bracket closes and the seal breaks. resolved (28.84 s): on "resolved:" (30.0 s) the envelope's card slides out, `13`; on "promised." (32.6 s) the spec line lights green, `13 == 10 + 3`.
- pure (33.73 s): on "pure" (35.8 s) the code card re-letters as a pure function, `add(s, i) = s + i`; on "heap" (38.5 s) a faint heap grid behind it fades away. Caption: *mutation becomes a pure functional program*.

**S6.4: A solver portfolio, and the stuck goal**
- Why3 generates the verification conditions, then splits them into many small goals.
- It hands them to several solvers at once: Alt-Ergo, Z3 and CVC5. Any one of them succeeding is enough, and the results are saved so the proof can be replayed later. Sometimes a second opinion is all you need.
- When every solver says "unknown", you step in: add a lemma, open the goal in Why3's IDE, or fall back to an interactive prover, like Rocq.

*Voiceover (recorded, F30, 32.80 s; cues split 0.00 · solvers 6.00 · green 12.48 · saved 15.04 · stuck 22.08 · you 24.88):*
> {split} Why-three generates the verification conditions, then splits them into many small goals.
> {solvers} It hands them to several solvers at once: Alt-Ergo, Z-three, and C-V-C-five.
> {green} Any ONE of them succeeding is enough. {saved} And the results are saved, so the proof can be replayed later.
> [wry] Sometimes, a second opinion is all you need.
> {stuck} [clear, steady voice] But when every solver says "unknown"... {you} you step in. Add a lemma, open the goal in Why-three's I-D-E, or fall back to an interactive prover, like Rocq.

*Animation, slide S6-4 · A solver portfolio, and the stuck goal*
- split (0.00 s): on "generates" (0.8 s) one amber card, *verification conditions*, sets at the upper left; on "splits" (3.3 s) it splits into eight small goal cards; on "goals." (5.0 s) they set in a row across the upper half.
- **The device: eight goals wired to three machines; any one machine's answer turns a goal green.** solvers (6.00 s): three green machines set along the bottom, `Alt-Ergo` on "Alt-Ergo," (8.7 s), `Z3` on "Z-three," (9.6 s), `CVC5` on "C-V-C-five." (10.8 s), and dashed lines join every goal to every machine.
- green (12.48 s): on "ONE" (12.8 s) goals turn green one by one, each along the one line of whichever machine answered it, seven green by "enough." (14.2 s); the eighth stays amber.
- saved (15.04 s): on "saved," (16.1 s) a small file icon, *proof session (saved)*, takes in the seven green lines; on "replayed" (17.4 s) the seven greens go out and come back together, *replayed*. On "second" (20.0 s) one goal shows a red line from one machine and a green line from another, *a second opinion*.
- stuck (22.08 s): on "unknown" (23.7 s) the eighth goal's three lines turn red, *unknown*. you (24.88 s): on "step" (25.0 s) the cursor-hand sets beside it, and three option cards set as named: *a `#[logic]` lemma (ensures + variant)* on "lemma," (26.5 s), *open the goal in the Why3 IDE* on "I-D-E," (28.6 s), *an interactive prover: Rocq* on "Rocq." (32.2 s).

**S6.5: Verus vs. Creusot · Meeting Point #2b**
- Side by side: Verus leaves Rust at HIR, Creusot at MIR. Verus has its own intermediate languages; Creusot goes through Coma and Why3. Verus talks to Z3; Creusot to a portfolio of solvers. For mutation, Verus leans on ownership and ghost permissions, Creusot on prophecies.
- Underneath they share everything that matters: modular, unbounded, contracts and invariants, and a human supplying the insight.
- Where Creusot lands: code becomes a functional program, and the program becomes obligations.

| | Verus | Creusot |
|---|---|---|
| Leaves Rust at | HIR | MIR |
| Intermediate representation | VIR → AIR | Coma (Why3) |
| Solvers | Z3 | Why3 portfolio (Alt-Ergo, Z3, CVC5, …) |
| Handling `&mut` | ownership plus `tracked` ghost permissions | prophecies (`^x`) |
| What they share | modular, unbounded, contracts plus invariants, a human supplies the insight | ← same |

*Voiceover (recorded, F31, 39.84 s; cues r1 1.84 · r2 7.84 · r3 13.52 · r4 18.80 · shared 25.17 · freeze 34.72):*
> Side by side, then. {r1} Verus leaves Rust at H-I-R... Creusot, at M-I-R.
> {r2} Verus has its own intermediate languages; Creusot goes through Coma and Why-three.
> {r3} Verus talks to Z-three; Creusot, to a whole portfolio of solvers.
> {r4} For mutation, Verus leans on ownership and ghost permissions... Creusot, on prophecies.
> {shared} [warmly] But underneath, they share everything that matters: modular, unbounded, contracts and invariants, and a human supplying the insight.
> {freeze} [thoughtful] Code becomes a functional program... and the program becomes obligations.

*Animation, slide S6-5 · Verus vs. Creusot · Meeting Point #2b*
- On "Side" (0.0 s) a two-column table frame sets, *Verus* | *Creusot*. r1 (1.84 s): *leaves Rust at*: `HIR` on "H-I-R..." (3.4 s), `MIR` on "M-I-R." (6.3 s). r2 (7.84 s): *intermediate representation*: `VIR → AIR` on "intermediate" (8.9 s), `Coma (Why3)` on "Coma" (11.6 s). r3 (13.52 s): *solvers*: `Z3` on "Z-three;" (14.6 s), `Alt-Ergo, Z3, CVC5, …` on "portfolio" (16.8 s). r4 (18.80 s): *handling &mut*: *ownership + tracked permissions* on "ownership" (20.8 s), *prophecies (^x)* on "prophecies." (23.9 s). Each finished row dims to 60 % as the next fills.
- **The device: the shared row welding across both columns.** shared (25.17 s): on "share" (26.5 s) a bottom row opens and the divider between the two columns melts away within it, leaving one wide cell; its words set as said, *modular* on "modular," (28.5 s), *unbounded* on "unbounded," (29.4 s), *contracts + invariants* on "contracts" (30.4 s), *a human supplies the insight* on "human" (32.6 s).
- freeze (34.72 s): on "Code" (34.7 s) Meeting Point plate #2b (recurring 5) sets beside the table: a blue code block becomes a small functional program on "functional" (35.6 s), and on "obligations." (38.7 s) the program becomes obligation cards fanned out to three small machines.

---

## S7. Lean (~3.4 min) *[old S7.0–S7.9]*

**S7.1: Meet Lean: the roles flip**
- Lean is a programming language and a theorem prover in one. Leonardo de Moura started it at Microsoft Research in 2013; today the Lean FRO develops it.
- It's home to Mathlib, a vast library of formalised mathematics, and more and more to software, like Amazon's Cedar.
- Here the roles flip: there's no solver searching on your behalf. You write the proof, and Lean only checks it, but it checks every single step.

*Voiceover (recorded, F32, 30.48 s; cues card 0.16 · origin 5.20 · famous 12.48 · flip 20.29 · off 22.36 · you 25.04 · kernel 26.32 · every 28.20):*
> {card} [warmly] Meet Lean. It's a programming language and a theorem prover... in one.
> {origin} Leonardo de Moura started it at Microsoft Research in 2013, and today the Lean F-R-O develops it.
> {famous} It's home to Mathlib, a vast library of formalised mathematics, and more and more to software, like Amazon's Cedar.
> {flip} [intrigued] And here, the roles flip. {off} There's no solver searching on your behalf.
> {you} [clear, steady voice] You write the proof... {kernel} and Lean only checks it.
> {every} But it checks EVERY single step.

*Animation, slide S7-1 · Meet Lean: the roles flip*
- card (0.16 s): on "Lean." (0.5 s) the camera turns to door 3 (recurring 1), which swings open on a walnut bench with a vice, a key blank and a hand file (*illustration*); its maker's plate (recurring 3) engraves *Lean* and the badge *proof assistant* (pink); *a programming language* on "programming" (1.5 s), *and a theorem prover* on "prover..." (3.4 s).
- origin (5.20 s): *Leonardo de Moura* on "Leonardo" (5.2 s), as text; *Microsoft Research, 2013* on "2013," (8.2 s); *developed by the Lean FRO* on "F-R-O" (10.7 s). famous (12.48 s): *Mathlib* on "Mathlib," (13.3 s); *software: Amazon's Cedar* on "Cedar." (19.3 s).
- **The device: the solver switched off and slid aside; the hand takes up the file.** flip (20.29 s): on "flip." (21.6 s) the green solver machine sits at the bench's edge, eye open. off (22.36 s): on "solver" (22.9 s) its eye closes and it slides off the bench and out of frame.
- you (25.04 s): on "write" (25.2 s) the cursor-hand ("you") takes up the file at the blank in the vice. kernel (26.32 s): on "checks" (27.3 s) a key gauge (*illustration*), a steel plate with a row of graded notches, sets beside the vice, labelled *kernel*. every (28.20 s): on "EVERY" (29.0 s) each notch of the gauge lights once in turn, the last on "step." (29.9 s).

**S7.2: Curry–Howard in forty seconds**
- In Lean, a function from A to B and a proof that A implies B are the same kind of thing.
- `sumTo` is a program, and its type is `Nat → Nat`. The claim is a statement, and a statement is also a type. A proof of the claim is a value of that type.
- There's no wall between code and claims: the Curry–Howard correspondence.

*Voiceover (recorded, F33, 27.04 s; cues arrow 0.08 · morph 5.48 · prog 9.68 · stmt 14.04 · proof 18.22 · wall 21.92 · name 24.80):*
> {arrow} [curious] Here's the idea that makes this work. In Lean, a function from A to B... {morph} and a proof that A implies B, are the same kind of thing.
> {prog} Sum-to is a program, and its type is "Nat to Nat".
> {stmt} Our claim is a statement, and a statement is ALSO a type.
> {proof} [intrigued] And a proof of the claim... is a value of that type.
> {wall} [satisfied] There's no wall between code and claims. {name} That's the Curry–Howard correspondence.

*Animation, slide S7-2 · Curry–Howard in forty seconds*
- arrow (0.08 s): on "function" (3.8 s) a blue `A → B` sets upper-left. morph (5.48 s): on "proof" (5.8 s) an amber `A ⇒ B` sets beside it; on "same" (8.1 s) the two arrows slide together and become one shape, a single keyway outline with `A` and `B` at its ends.
- **The device: types as keyways, values as keys that fit them.** prog (9.68 s): on "program," (10.6 s) a steel keyway plate (*illustration*) labelled `Nat → Nat` sets at the left, and a blue key labelled `sumTo` slides into it and fits, on "Nat" (13.0 s). stmt (14.04 s): on "statement," (14.9 s) a second keyway plate, amber, sets at the right, labelled `∀ n, 2 * sumTo n = n * (n + 1)`; on "type." (17.4 s) a tag on it, `: Prop`.
- proof (18.22 s): on "proof" (18.5 s) a violet key labelled `sumTo_eq` sets beside the amber keyway; on "value" (20.2 s) it slides in and fits.
- wall (21.92 s): on "wall" (22.6 s) a faint wall rises between the two plates and sinks away; on "claims." (23.8 s) both plates hang on one board. name (24.80 s): on "Curry–Howard" (25.4 s) a caption under them, *the Curry–Howard correspondence*.

**S7.3: The code, and the trap goes quiet**
- Here's the function in Lean, defined case by case, and the theorem about it.
- The trap is gone: Lean's natural numbers have no ceiling, so overflow doesn't exist in this model. In Lean, you prove things about the model you wrote.
- To verify real Rust, tools like Aeneas translate it into Lean functions, where `u32` addition can fail, and overflow comes back as something to prove.

```lean
def sumTo : Nat → Nat
  | 0     => 0
  | n + 1 => sumTo n + (n + 1)

theorem sumTo_eq (n : Nat) : 2 * sumTo n = n * (n + 1) := by
  induction n with
  | zero => rfl
  | succ k ih => simp only [sumTo, Nat.mul_add, ih]; ring
```

*Voiceover (recorded, F34, 27.12 s; cues code 0.00 · trap 5.25 · vanish 8.00 · model 13.60 · bridge 17.12 · result 22.12 · back 24.40):*
> {code} Here's our function in Lean, defined case by case, and the theorem about it.
> {trap} [curious] But notice... the trap is gone. {vanish} Lean's natural numbers have no ceiling, so overflow simply doesn't exist in this model.
> {model} [thoughtful] In Lean, you prove things about the model you wrote.
> {bridge} [clear, steady voice] To verify real Rust, tools like Aeneas translate it into Lean functions, {result} where U-thirty-two addition can fail... {back} and overflow comes back as something to prove.

*Animation, slide S7-3 · The code, and the trap goes quiet*
- code (0.00 s): on "Lean," (1.1 s) the Lean code card (*illustrative*) sets at the left: the three `def sumTo` lines on "case" (2.3 s), the theorem lines on "theorem" (3.8 s). The trap (recurring 4) sits beside the `n + 1 =>` line, open.
- **The device: a trap with no edge to catch.** trap (5.25 s): on "notice..." (5.4 s) a column labelled `Nat` rises at the right beside the trap, its top running out of the frame; on "gone." (7.2 s) the trap's catch reaches up for a ceiling line and finds none. vanish (8.00 s): on "ceiling," (9.7 s) the column keeps rising with no top; on "exist" (12.0 s) the trap fades out.
- model (13.60 s): on "model" (15.8 s) a caption under the card, *you prove things about the model you wrote*.
- bridge (17.12 s): on "Rust," (18.2 s) a strip sets in the lower half, `Rust → Charon → Aeneas → Lean`; on "Aeneas" (19.4 s) `Aeneas` lights. result (22.12 s): on "addition" (23.0 s) a Lean line (*illustrative*) sets under the strip, `x + y : Result U32`; on "fail..." (23.7 s) a red branch leaves it, `fail`.
- back (24.40 s): on "overflow" (24.6 s) a small trap outline, amber, fades back in at the branch; on "prove." (26.6 s) an amber card, *prove: no overflow*.

**S7.4: Elaboration: everything is an Expr**
- Lean's elaborator turns the surface syntax into core terms, called expressions: lambdas, applications, constants, and for the recursion, the recursor for natural numbers.
- The theorem statement is an expression too, and its type is `Prop`.
- Program, property and proof: all the same kind of object.

*Voiceover (recorded, F35, 22.88 s; cues elab 0.00 · tree 6.80 · rec 9.92 · stmt 13.83 · prop 16.76 · same 19.17):*
> {elab} Under the hood, Lean's elaborator turns that surface syntax into core terms, called expressions.
> {tree} Lambdas, applications, constants... {rec} and, for our recursion, the recursor for natural numbers.
> {stmt} [intrigued] The theorem statement is an expression too... {prop} and its type is Prop.
> {same} [satisfied] Program, property and proof: all the same kind of object.

*Animation, slide S7-4 · Elaboration: everything is an Expr*
- elab (0.00 s): on "elaborator" (1.5 s) the three `def sumTo` lines (*surface syntax*) set at the upper left; on "expressions." (5.4 s) a blue Expr tree begins to grow down from them.
- tree (6.80 s): `λ` nodes on "Lambdas," (6.8 s), application nodes on "applications," (7.6 s), constants (`HAdd.hAdd`, `Nat`) on "constants..." (9.0 s). rec (9.92 s): on "recursor" (11.6 s) the pattern match rewires into one `Nat.rec` node with the two cases as its arms, finished on "numbers." (12.9 s).
- stmt (13.83 s): on "theorem" (14.1 s) an amber tree grows beside it for the statement, `∀ n, Eq (2 * sumTo n) (n * (n + 1))`. prop (16.76 s): on "Prop." (17.8 s) a tag under its root, *type: Prop*; a small violet tree sets beside the two, `sumTo_eq`, the proof term still to be built.
- **The device: three trees in three colours pressed into one two-tone (`duotone`).** same (19.17 s): the blue tree pulses on "Program," (19.2 s), the amber on "property" (19.5 s), the violet on "proof:" (20.3 s). On "same" (21.5 s) `duotone` maps all three into the same two tones, ground and ink, so that nothing tells them apart; on "object." (22.2 s) a caption sets, *all the same kind of object*, and the colours ease back.

**S7.5: Proving interactively: the goal panel**
- Lean shows the goal: whatever is left to prove.
- "Induction on n" splits it in two: the zero case, and the successor case, which comes with a hypothesis, ih. The zero case is true by computation: `rfl` closes it.
- For the other, unfold `sumTo` and rewrite with ih; what's left is pure algebra, and `ring` finishes it. No goals.
- Each tactic is a move: Lean shows the board, and you choose the move.

Goal states (*illustrative*, as the storyboard has them):
- start: `⊢ 2 * sumTo n = n * (n + 1)`
- case zero: `⊢ 2 * sumTo 0 = 0 * (0 + 1)`
- case succ: `ih : 2 * sumTo k = k * (k + 1)` ⊢ `2 * sumTo (k + 1) = (k + 1) * (k + 1 + 1)`
- after `simp only [sumTo, Nat.mul_add, ih]`: `⊢ k * (k + 1) + 2 * (k + 1) = (k + 1) * (k + 1 + 1)`

*Voiceover (recorded, F36, 33.44 s; cues goal 1.84 · induction 5.52 · split 7.48 · rfl 14.88 · simp 19.28 · ring 23.60 · done 27.28 · caption 28.48):*
> [warmly] Now we prove it. {goal} Lean shows us the goal: whatever is left to prove.
> {induction} Say "induction on n",
> {split} and the goal splits in two: the zero case, and the successor case... which comes with a hypothesis, I-H.
> {rfl} The zero case is true by computation. [crisply] R-F-L closes it.
> {simp} For the other, unfold sum-to, and rewrite with I-H.
> {ring} What's left is pure algebra, and "ring" finishes it.
> {done} [satisfied] No goals.
> {caption} [thoughtful] Each tactic is a move. Lean shows you the board... and you choose the move.

*Animation, slide S7-5 · Proving interactively: the goal panel*
- On "prove" (0.8 s) the theorem card (*illustrative*, tactic lines dim) sets at the upper left, and the blank from S7-1 sits in the vice across the lower half (callback S7-1). goal (1.84 s): on "goal:" (2.7 s) a goal panel sets at the upper right, `⊢ 2 * sumTo n = n * (n + 1)`; on "left" (4.2 s) the blank's uncut edge takes a tag, *what's left to prove*.
- **The device: each tactic a file stroke on the blank in the vice.** induction (5.52 s): on "induction" (5.9 s) `induction n with` lights. split (7.48 s): on "splits" (8.0 s) the goal card splits in two and the blank in the vice parts into two shorter blanks; *case zero* fills on "zero" (9.4 s), *case succ* on "successor" (10.6 s), and on "I-H." (13.7 s) `ih : 2 * sumTo k = k * (k + 1)` sets above its line.
- rfl (14.88 s): on "computation." (16.4 s) `| zero => rfl` lights; on "R-F-L" (17.6 s) the file makes one stroke and the zero blank is finished, its goal card closing with a ✓.
- simp (19.28 s): on "unfold" (20.2 s) `simp only [sumTo, Nat.mul_add, ih]` lights and the file strokes the succ blank; the goal rewrites term by term, and on "I-H." (22.5 s) `ih` slides into place, giving the after-`simp` goal above. ring (23.60 s): on "algebra," (24.7 s) the remaining step glows; on "ring" (25.7 s) `ring` lights, a last stroke; on "finishes" (26.2 s) the goal card closes.
- done (27.28 s): on "No" (27.3 s) the panel reads *no goals*, and one glint runs down the length of the finished key (`shine`), over about a second. caption (28.48 s): on "move." (29.7 s) a caption, *each tactic is a move*; on "choose" (32.5 s) its second line, *you choose the move*.

**S7.6: Tactics build a term; the kernel checks it**
- Behind the scenes, every tactic was building a proof term.
- Lean has powerful automation too: `simp`, `omega`, `grind`, and `bv_decide`, which bit-blasts to a SAT solver, just like CBMC; but its answer comes with a certificate, and Lean re-checks it.
- Whatever the tools do, the result is a term, and a small kernel checks it, node by node. You don't have to trust the tactics, the automation or the solver: only the kernel, and the model you wrote.

*Voiceover (recorded, F37, 32.64 s; cues term 0.08 · auto 4.48 · simp 7.12 · omega 8.00 · grind 8.72 · bv 9.80 · cert 15.68 · kernel 19.92 · qed 26.08 · tower 30.08):*
> {term} [intrigued] Behind the scenes, every tactic was building a proof term.
> {auto} Lean has powerful automation, too: {simp} simp, {omega} omega, {grind} grind... {bv} and B-V-decide, which bit-blasts to a SAT solver, just like C-B-M-C.
> {cert} [clear, steady voice] But its answer comes with a certificate, and Lean re-checks it.
> {kernel} Whatever the tools do, the result is a term... and a small kernel checks it, node by node.
> {qed} [satisfied] You don't have to trust the tactics, the automation, or the solver. {tower} Only the kernel... and the model you wrote.

*Animation, slide S7-6 · Tactics build a term; the kernel checks it*
- term (0.08 s): on "tactic" (2.0 s) a violet proof-term tree grows behind the goal panel, `Nat.rec (…) (fun k ih => …)`; complete on "term." (3.6 s).
- auto (4.48 s): on "automation," (5.6 s) a tool rack (*illustration*) sets at the right; tools hang on it as named: simp (7.12 s) `simp` *rewriting* on "simp," (7.1 s); omega (8.00 s) `omega` *linear arithmetic* on "omega," (8.0 s); grind (8.72 s) `grind` *congruence + algebra* on "grind..." (8.7 s); and `bv_decide` *SAT + checked certificate* on "B-V-decide," (10.1 s). bv (9.80 s): on "bit-blasts" (11.5 s) a small row of 32 pins (callback S3-7) feeds a green SAT machine under the rack; on "C-B-M-C." (13.9 s) a tag, *as in CBMC*.
- cert (15.68 s): on "certificate," (17.3 s) the machine's `unsat` comes out with a small certificate sheet; on "re-checks" (18.6 s) the sheet passes through the kernel gauge (callback S7-1) and takes a ✓.
- **The device: the proof term drawn through the key gauge, node by node.** kernel (19.92 s): on "term..." (22.2 s) the violet tree straightens into a row of nodes, like the cuts along a key; on "checks" (23.9 s) it slides through the gauge, each node lighting green as it passes, the last on "node." (25.3 s), and *Q.E.D.* sets at the gauge's far side.
- qed (26.08 s): on "trust" (26.8 s) a trust stack sets beside the gauge, five blocks from the top: *tactics*, *automation*, *solver*, *kernel*, *your model*. The top three lift away one per word, on "tactics," (27.1 s), "automation," (27.9 s) and "solver." (29.1 s). tower (30.08 s): on "kernel..." (30.5 s) the two blocks left close up, *kernel* lit; on "model" (31.5 s) *the model you wrote* lights.

**S7.7: The invariant became a lemma · Meeting Point #3**
- Where did the loop invariant go? Write the loop as a tail-recursive function, `go`.
- The invariant becomes a lemma: `go k s` equals `s` plus `sumTo k`. The invariant became a lemma, and the induction became a recursion.
- Where Lean lands: the program sits inside the theorem, and the theorem inside the proof. Code is already math, and proving is type-checking.

```lean
def go : Nat → Nat → Nat
  | 0,     s => s
  | k + 1, s => go k (s + (k + 1))

theorem go_spec (k s : Nat) :
    go k s = s + sumTo k
```

*Voiceover (recorded, F38, 28.88 s; cues verus 0.16 · go 2.80 · lemma 6.72 · eq 13.52 · mp 17.76 · nest 19.92 · caption 24.64):*
> {verus} [curious] So where did the loop invariant go?
> {go} Write the loop as a tail-recursive function, called "go".
> {lemma} Then the invariant becomes a lemma: go of k and s... equals s, plus sum-to of k.
> {eq} [satisfied] The invariant became a lemma, and the induction became a recursion.
> {mp} [thoughtful] And that's where Lean lands. {nest} The program sits inside the theorem... and the theorem, inside the proof.
> {caption} [clear, steady voice] Code is already math. And proving... is type-checking.

*Animation, slide S7-7 · The invariant became a lemma · Meeting Point #3*
- verus (0.16 s): on "loop" (1.0 s) the Verus loop card (*illustrative*) sets at the left, `while i < n`, `invariant s == tri(i)`, `{ i += 1; s += i; }`; on "invariant" (1.4 s) its invariant line lights amber.
- go (2.80 s): on "tail-recursive" (3.9 s) the Lean `go` card (*illustrative*) sets at the right; on "go" (5.8 s) the name `go` lights. lemma (6.72 s): on "lemma:" (8.1 s) `theorem go_spec (k s : Nat) :` sets under it in amber, and `go k s = s + sumTo k` writes as said, `=` on "equals" (10.7 s), complete on "k." (12.6 s).
- **The device: two threads, from the invariant to the lemma and from the loop to the recursion.** eq (13.52 s): on "invariant" (13.7 s) a dashed amber thread draws from `invariant s == tri(i)` across to `go_spec`; on "induction" (15.6 s) a dashed violet thread draws from the `while` to the recursive call `go k (s + (k + 1))`, arriving on "recursion." (16.6 s).
- mp (17.76 s): on "lands." (19.2 s) Meeting Point plate #3 (recurring 5) sets centre. nest (19.92 s): drawn as a lock cylinder (*illustration*): a blue plug on "program" (20.2 s), an amber shell round it on "theorem..." (21.5 s), a violet lock body round both on "proof." (23.7 s). caption (24.64 s): on "math." (25.9 s) its caption, *code is already math*; on "type-checking." (27.9 s) the second line, *proving is type-checking*.

---

## S8. Synthesis (~2.6 min) *[old S8.1–S8.6]*

**S8.1: Four freeze-frames, side by side**
- Where each tool landed: model checkers, code becomes constraints and a solver hunts for a bug; Verus, code becomes obligations, checked one function at a time; Creusot, code becomes a functional program and then obligations; Lean, code is already math, and a proof is a term you can type-check.
- Step back, and the four pictures form one spectrum.

*Voiceover (recorded, F39, 27.28 s; cues mc 2.88 · verus 8.08 · creusot 13.12 · lean 18.40 · all 23.68):*
> [thoughtful] Let's line up where each tool landed. {mc} Model checkers: code becomes constraints, and a solver hunts for a bug.
> {verus} Verus: code becomes obligations, checked one function at a time.
> {creusot} Creusot: code becomes a functional program... and THEN obligations.
> {lean} And Lean: code is already math, and a proof is a term you can type-check.
> {all} [warmly] Step back, and the four pictures form one spectrum.

*Animation, slide S8-1 · Four freeze-frames, side by side*
- On "line" (0.5 s) the four Meeting Point plates (recurring 5) hang in one long row, twice the width of the frame, with the camera close on the first.
- **The device: one camera move along the four plates, then a band of colour laid under them (`linearGradient`).** mc (2.88 s): on "Model" (2.9 s) plate #1 + Rust, *code → constraints*; on "hunts" (6.7 s) the red ¬ on its formula brightens once. verus (8.08 s): on "Verus:" (8.1 s) the camera pans on to plate #2, *code → obligations*; on "function" (11.5 s) a thin outline traces its one function. creusot (13.12 s): on "Creusot:" (13.1 s) plate #2b, *code → functional program → obligations*; on "THEN" (16.6 s) its second arrow lights. lean (18.40 s): on "Lean:" (18.6 s) plate #3, *code is already math*; on "type-check." (22.6 s) its nested cylinder lights from the plug outward.
- all (23.68 s): on "Step" (23.7 s) the camera pulls back until all four plates fit the frame; on "pictures" (25.2 s) a band of `linearGradient`, model-checker orange at the left through deductive cyan to proof-assistant pink at the right, lays itself under the row at low opacity, complete on "spectrum." (26.4 s).

**S8.2: The representation table**
- The whole comparison in one table, row by row (the old outline's, as the voice reads it):

| | CBMC / Kani | Verus / Creusot | Lean |
|---|---|---|---|
| **Program becomes** | GOTO CFG → SSA → bits | VIR/AIR or Coma → logical formulas over integers | Expr (a term in dependent type theory) |
| **Annotations become** | `ASSERT`/`ASSUME` instructions | contracts, invariants and lemmas, turned into VCs | types (Props) |
| **How they meet** | one formula `C ∧ ¬P` | per-function verification conditions | term `:` type |
| **Loops** | unrolled k times | cut open with invariants | recursion plus induction |
| **Engine** | SAT solver | SMT solver(s) | you + tactics; the kernel checks |
| **Human's job** | write the harness, pick bounds | write specs, invariants and hints | write the proof |
| **"Yes" means** | no bug up to the bound | holds for all inputs (if you trust the solver and the encoding) | holds; kernel-checked term |
| **"No" gives you** | a concrete trace | an unproved obligation at a line | an unsolved goal state |

*Voiceover (recorded, F40, 55.12 s; cues prog 3.20 · ann 11.36 · meet 17.20 · loops 24.72 · engine 29.84 · human 36.72 · yes 42.32 · no 50.32):*
> [clear, steady voice] Here's the whole comparison, in one table.
> {prog} What the program becomes: bits for the model checkers, logical formulas for Verus and Creusot, and a term for Lean.
> {ann} What the annotations become: assertions, verification conditions... or types.
> {meet} How the two meet: one big formula, a set of obligations per function, or a term that has to fit its type.
> {loops} Loops get unrolled, cut open with invariants, or replaced by induction.
> {engine} The engine: a SAT solver, S-M-T solvers, or you, with a kernel checking your work.
> {human} Your job: a harness and bounds... specs and invariants... or the whole proof.
> {yes} [thoughtful] And what a yes really means: no bug up to the bound, true for all inputs if you trust the solver, or checked by the kernel.
> {no} [clear, steady voice] While a no hands you a trace, a failed obligation, or an open goal.

*Animation, slide S8-2 · The representation table*
- On "comparison," (0.7 s) the table's frame draws across the whole screen; its column heads set on "table." (2.1 s), *CBMC / Kani* (orange), *Verus / Creusot* (cyan), *Lean* (pink).
- **The device: each cell lands on the word that names it.** Each row's label slides in at its cue, and each finished row dims to 60 % as the next begins. prog (3.20 s): *program becomes*: `… → bits` on "bits" (5.2 s), *logical formulas over integers* on "logical" (6.9 s), *Expr, a term* on "term" (9.8 s). ann (11.36 s): `ASSERT / ASSUME` on "assertions," (13.3 s), *VCs* on "verification" (14.2 s), *types (Props)* on "types." (16.1 s).
- meet (17.20 s): `C ∧ ¬P` on "big" (19.1 s), *per-function VCs* on "obligations" (20.6 s), `term : type` on "fit" (23.5 s). loops (24.72 s): *unrolled k times* on "unrolled," (25.4 s), *cut open with invariants* on "cut" (26.2 s), *recursion + induction* on "induction." (28.7 s).
- engine (29.84 s): *SAT solver* on "SAT" (31.1 s), *SMT solver(s)* on "S-M-T" (32.5 s), *you + tactics; kernel checks* on "you," (34.1 s). human (36.72 s): *harness, bounds* on "harness" (37.9 s), *specs, invariants, hints* on "specs" (39.3 s), *the whole proof* on "whole" (41.0 s).
- yes (42.32 s): *no bug up to the bound* on "bug" (44.7 s), *all inputs, if you trust the solver* on "inputs" (46.7 s), *kernel-checked* on "checked" (49.0 s). no (50.32 s): *a concrete trace* on "trace," (51.9 s), *an unproved obligation* on "failed" (52.6 s), *an open goal* on "open" (54.2 s). Every row returns to full brightness on "goal." (54.6 s).

**S8.3: The trap scoreboard**
- Same bug, four different stories.
- CBMC verified everything up to a hundred, and the trap sat beyond the horizon. Kani, in a smaller world, found it instantly: n = 23. Verus and Creusot refused to verify until the limit was stated. In Lean's model of the natural numbers the trap doesn't exist, unless the real Rust is translated with Aeneas.
- Each story is a fact about what that tool represents.

*Voiceover (recorded, F41, 31.20 s; cues cbmc 3.60 · kani 10.08 · dv 15.60 · lean 20.16 · aeneas 24.44 · caption 27.68):*
> [wry] Same bug... four different stories.
> {cbmc} [clear, steady voice] C-B-M-C verified everything up to a hundred, and the trap sat out beyond the horizon.
> {kani} Kani, in a smaller world, found it instantly: n equals twenty-three.
> {dv} Verus and Creusot refused to verify... until we stated the limit.
> {lean} And in Lean's model of the natural numbers, the trap doesn't exist at all... {aeneas} unless we translate the real Rust, with Aeneas.
> {caption} [thoughtful] Each story is a fact about what that tool represents.

*Animation, slide S8-3 · The trap scoreboard*
- On "bug..." (0.7 s) four empty panels set in a row across the frame, headed *CBMC*, *Kani*, *Verus / Creusot*, *Lean*; on "stories." (2.5 s) the trap (recurring 4) sets small above them.
- **The device: the trap in four states, one per tool (callbacks S3-8, S4-3, S5-6, S7-3).** cbmc (3.60 s): on "hundred," (6.7 s) panel 1 shows a lit stretch `0 … 100` of a dark line; on "horizon." (8.9 s) the trap sits open far out in the dark at `92,682`. kani (10.08 s): on "smaller" (11.0 s) panel 2 shows `u8`; on "twenty-three." (14.3 s) the trap shut, `n = 23`.
- dv (15.60 s): on "refused" (16.9 s) panel 3 shows the steel bolt thrown across a face plate; on "limit." (19.4 s) `requires n ≤ 92,681` writes in amber and the bolt draws back.
- lean (20.16 s): on "natural" (21.4 s) panel 4 shows the `Nat` column with no top and no trap. aeneas (24.44 s): on "Aeneas." (26.6 s) a small amber trap outline returns at its foot, *via Aeneas: an obligation*.
- caption (27.68 s): on "represents." (30.2 s) a caption under the four, *each story is a fact about what the tool represents*.

**S8.4: The dial, the blur, and when to reach for which**
- A dial: automation at one end (push a button, get an answer); at the other, expressiveness and the strength of the guarantee, paid for with your effort.
- The lines are blurring: Kani is gaining contracts; Verus and Creusot lemmas look more and more like Lean proofs; Lean is gaining serious automation; Aeneas carries Rust into Lean.
- When to reach for which: bugs in tricky, bounded code, a model checker; a Rust library correct for all inputs, a deductive verifier; deep mathematical properties, a proof assistant.

*Voiceover (recorded, F42, 39.60 s; cues auto 1.52 · expr 5.84 · blur 12.40 · kani 14.40 · lemmas 16.48 · leanauto 20.48 · aeneas 22.96 · when 25.76 · mc 26.56 · dv 31.44 · pa 36.08):*
> Put them on a dial. {auto} On one end, automation: push a button, get an answer.
> {expr} On the other, expressiveness... and the strength of the guarantee, paid for with your effort.
> {blur} [thoughtful] But the lines are blurring. {kani} Kani is gaining contracts. {lemmas} Verus and Creusot lemmas look more and more like Lean proofs. {leanauto} Lean is gaining serious automation. {aeneas} And Aeneas carries Rust into Lean.
> {when} [clear, steady voice] So. {mc} To find bugs fast in tricky, bounded code, reach for a model checker. {dv} To prove a Rust library correct for all inputs, a deductive verifier. {pa} And for deep mathematical properties... a proof assistant.

*Animation, slide S8-4 · The dial, the blur, and when to reach for which*
- **The device: a safe's dial with automation at one end and the strength of the guarantee at the other.** On "dial." (0.6 s) a large combination dial (*illustration*) sets in the left half, its scale an arc across the top of its face. auto (1.52 s): on "automation:" (2.8 s) the arc's left end lights green, *automation*; on "button," (3.9 s) a small push-button icon beside it.
- expr (5.84 s): on "expressiveness..." (6.8 s) the right end lights, *expressiveness*; on "guarantee," (9.2 s) *and guarantee strength* beneath it, and the tools' marks set along the rim, *CBMC · Kani* near the left, *Verus · Creusot* in the middle, *Lean* near the right; on "effort." (11.4 s) an inner scale draws, *your effort*, rising from left to right.
- blur (12.40 s): on "blurring." (13.3 s) the marks' edges soften. One arrow crosses between marks per claim: kani (14.40 s) from Kani toward the middle on "contracts." (15.3 s); lemmas (16.48 s) from Verus · Creusot toward Lean on "lemmas" (17.5 s); leanauto (20.48 s) from Lean back toward the automation end on "automation." (22.1 s); aeneas (22.96 s) a small *Rust* tag carried from the left all the way into Lean on "Aeneas" (23.1 s).
- when (25.76 s): on "So." (25.8 s) the dial shrinks to the left. Three cards set down the right half: mc (26.56 s) *find bugs fast in tricky, bounded code → model checker*, starting on "bugs" (27.0 s) and complete on "checker." (30.6 s); dv (31.44 s) *prove a Rust library correct for all inputs → deductive verifier* on "library" (32.2 s); pa (36.08 s) *deep mathematical properties → proof assistant* on "mathematical" (36.7 s).

---

## S9. Outro (~0.3 min) *[old S9]*

**S9.1: Three doors, open**
- One tiny function, six passing tests, and four billion inputs nobody had checked.
- Three doors, three answers: search for a counterexample; discharge obligations; construct a proof.
- Three ways to trust code, and now you know what's behind each door.

*Voiceover (recorded, F43, 20.16 s; cues doors 7.84 · d1 10.48 · d2 12.40 · d3 14.08 · line 15.68):*
> [thoughtful] We started with one tiny function, six passing tests... and four billion inputs nobody had checked.
> {doors} Three doors. Three answers.
> {d1} [warmly] Search for a counterexample. {d2} Discharge obligations. {d3} Construct a proof.
> {line} [clear, steady voice] Three ways to trust code... and now you know what's behind each door.

*Animation, slide S9-1 · Three doors, open*
- On "function," (1.8 s) the `sum_to` card returns small at the upper left (callback S0-1); on "tests..." (3.4 s) its six green ticks; on "billion" (5.1 s) the long dim number line beneath; on "checked." (7.0 s) all three fade.
- **The device: the three doors swing open on their Meeting Point plates.** doors (7.84 s): on "doors." (8.1 s) the three doors (recurring 1) set across the frame, shut; on "answers." (9.3 s) their tags light. d1 (10.48 s): on "counterexample." (11.0 s) door 1 swings open on Meeting Point plate #1 (the `door` sound). d2 (12.40 s): on "obligations." (13.0 s) door 2 on plate #2. d3 (14.08 s): on "proof." (14.7 s) door 3 on plate #3.
- line (15.68 s): on "trust" (16.5 s) the title sets above the doors, *Three Ways to Trust Code*; on "door." (19.5 s) a soft `chime`. Nothing moves after.

---

## Appendix A: Facts and corrections

From the old outline's running example, its slides and its Appendix A ("code to validate before building"), and from the storyboard where it went further. Nothing here was run: the old checklist (CBMC GOTO output and trace, Kani's counterexample and playback, Verus syntax and the lemma, Creusot syntax and solver results, Lean's proof and infoview states, the ID-card facts) was never ticked, so every listing and tool output on screen is *illustrative*.
1. **The trap** (checked by arithmetic): 92,681 · 92,682 / 2 = 4,294,930,221 ≤ 4,294,967,295 = 2³² − 1, and 92,682 · 92,683 / 2 = 4,295,022,903 > 2³² − 1. So `s` overflows `u32` once `n ≥ 92,682`; the largest safe `n` is 92,681, the bound in every `requires`.
2. **The smaller world** (checked by arithmetic): 22 · 23 / 2 = 253 ≤ 255; 23 · 24 / 2 = 276 > 255. n = 23 is the *smallest* failing `u8` input; any n from 23 to 255 overflows, and a real Kani run may report a different one. The voice says 23, and the readout shows 23, *illustrative*.
3. **Gauss:** 1 + … + 10 = 55 = 10 · 11 / 2. The test values in S0-1 (`sum_to(0) … sum_to(5)` = 0, 1, 3, 6, 10, 15) follow from it.
4. **"About four billion":** a 32-bit input has 2³² = 4,294,967,296 values, 0 to 4,294,967,295. F23's "ONE arbitrary iteration stands in for all four billion" and F15's "four BILLION copies" are loose: with `n` unbounded the loop could run up to 4,294,967,295 times. The screen says *all*, not a number, in S5-4.
5. **Unwinding:** with `n ≤ 100` the body runs at most 100 times, so 100 copies (S3-4, "a hundred copies will do"), and the unwinding assertion checks the loop condition once more after them; that is why the Kani harness says `#[kani::unwind(101)]` and, for `u8`, `unwind(256)` (the old outline's values).
6. **The GOTO listing (S3-3)** follows the storyboard's (`1: IF !(i < n) GOTO 2 … GOTO 1`, `2: ASSERT …`) with the harness's `ASSUME` and the initial assignments added, because the voice says the assumption becomes an `ASSUME`. The old outline's own sketch jumped to line 7. With `--unsigned-overflow-check` there are checks on every unsigned addition and multiplication; two are shown, *illustrative*.
7. **The SSA column (S3-5)** and the clause examples (S3-7) are the storyboard's; the clause count is *for example*. The counterexample trace in S3-7 is a picture of the SAT outcome in general (the assertion cannot fail for `n ≤ 100`), so it is labelled *for example*.
8. **The Kani harness, the generated test, the u8 readout and the Kani contracts** are as the old outline and storyboard have them. `#[kani::requires]`/`#[kani::ensures]` and `#[kani::loop_invariant]` are experimental, as the voice says.
9. **The Verus code** is the old outline's. It calls `lemma_tri_le(i as nat)`, which the old outline never wrote (its Appendix A asked for it); the screen shows only the call. S5-6's lemma, `lemma_tri` with `ensures 2 * tri(n) == n * (n + 1)` and a `nonlinear_arith` hint, is the storyboard's. Whether `n <= 92681` must be repeated in the invariant (Verus's loop isolation) was the old outline's open question; the code repeats it.
10. **Verus "flags the overflow for every n" (F25)** means the overflow check at `s += i` can no longer be proved for any `n` without the precondition, not that every `n` overflows. The red card reads *possible overflow*, as the old outline's "turns red for every n, with no bound needed" intended.
11. **The Creusot code** is the old outline's: `@` is the view operator, `#[invariant]` on the `while`. The prophecy example, `#[ensures(^s == *s + i)] fn add(s: &mut u32, i: u32) { *s += i; }`, is the storyboard's; its values `10` and `3` are *for example*. The theory credit (RustHorn / RustHornBelt) is the old outline's one-line caption.
12. **Creusot's solvers:** Alt-Ergo, Z3, CVC5 through Why3; proof results are saved and replayed (a Why3 proof session). The interactive fallback is Rocq (formerly Coq); the voice says Rocq, and the screen says *Rocq*.
13. **The Lean code** is the old outline's. `ring` needs Mathlib (`grind` is a core alternative); the goal states are the storyboard's and *illustrative*. The `go` lemma follows the voice and the storyboard, counting down, `go k s = s + sumTo k`; the old outline's counting-up form (`go i s = s + (sum from i+1 to n)`) is not used.
14. **Aeneas:** the storyboard's chain `Rust → Charon → Aeneas → Lean`; in Aeneas's Lean output `u32` addition returns a `Result`, so overflow becomes an obligation. The Lean line `x + y : Result U32` is a sketch.
15. **`bv_decide`** bit-blasts to a SAT solver and checks the solver's certificate in Lean, as the voice says. `simp`, `omega`, `grind` captions are the storyboard's.
16. **The maker's plates** say only what the voice says, from the old outline's ID cards: CBMC from academic research in the early 2000s, used on industrial C at AWS; Kani started at AWS, built on CBMC, checks Rust including `unsafe`; Verus from CMU and Microsoft Research, in the Dafny tradition; Creusot from Inria, built on Why3, showcased by a verified SAT solver; Lean started by Leonardo de Moura at Microsoft Research in 2013, developed by the Lean FRO, home to Mathlib, used for Amazon's Cedar. The old cards' further details (CBMC's authors, Kani's Firecracker and standard-library work, Verus's date, the origin of Creusot's name, marked *confirm*) are not shown.
17. **The representation table (S8-2)** is the old outline's; its cells are shortened on screen to what the voice reads.
18. **The Verus/Creusot table (S6-5)** shows the four rows the voice reads plus the shared row; the old outline's fifth row (ghost code: modes versus Pearlite logic functions) is left out, because the voice doesn't read it.
19. **Illustrations, not facts,** each labelled on screen: the safe doors, gears, maker's plates and bench (throughout); the frosted cabinet panes (S1-3); the dial and stop pin (S3-2); the duplicator (S3-4, S3-8); the padlock (S3-6, S5-5); the pins (S3-7); the keys laid blade to blade (S4-1); the pin chamber (S4-3); the drafting sheet and steel plate (S5-2); the sack (S5-4); the face plate (S5-5); the shim and the bolt (S5-6); the violet key (S5-7); the ceiling plate (S6-1); the envelope (S6-3); the vice, blank, file and gauge (S7-1, S7-5, S7-6); the keyways (S7-2); the tool rack (S7-6); the lock cylinder (S7-7); the dial (S8-4).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records how the script wrote the terms that were spoken. Nothing here is to be re-recorded. The script has no pronunciation dictionary: spoken forms were written straight into `narration/main/` (the old outline's lexicon of respellings, such as "VEER-us" and "kruh-ZOH", was never applied).

| Written on screen | Written in the script (as spoken) | Where |
|---|---|---|
| CBMC | "C-B-M-C" | F08–F15, F16, F17, F19, F24, F37, F41 |
| Kani, `kani::any()`, `kani::assume` | "Kani", "kani any", "kani assume" | F16–F19, F41, F42 |
| AWS / Amazon Web Services | "A-W-S" / "Amazon Web Services" | F16 / F08 |
| `nondet_uint()` | "Non-det" / "nondet" | F09 / F16 |
| GOTO, ASSUME, ASSERT | "GOTO", "ASSUME", "ASSERT"; "go-to program" | F10; F17 |
| IR, MIR, HIR, VIR, AIR | "I-R", "M-I-R", "H-I-R", "V-I-R", "A-I-R" (F22), "AIR" (F28) | F17, F22, F28, F31 |
| SSA, SMT, SMT-LIB | "S-S-A", "S-M-T", "S-M-T lib" | F17, F04, F22, F40 |
| SAT | "SAT" | F04, F14, F17, F27, F37, F40 |
| Z3, Why3, CVC5 | "Z-three", "Why-three", "C-V-C-five" | F24, F27, F28, F30, F31 |
| CMU | "C-M-U" | F20 |
| Verus, Creusot, Dafny, Inria, Pearlite, Coma, Alt-Ergo, Rocq | written as is | F04, F20–F31 |
| IDE, FRO | "I-D-E", "F-R-O" | F30, F32 |
| `u32` | "u32" / "u-thirty-two" / "U-thirty-two" | F22 / F27 / F34 |
| `sum_to`, `sumTo` | "sum-to" | F24, F27, F33, F36, F38 |
| `*s += i` | "Star-s plus-equals i" | F29 |
| `ih`, `rfl`, `bv_decide` | "I-H", "R-F-L", "B-V-decide" | F36, F37 |
| `Nat → Nat` | "Nat to Nat" | F33 |
| 92,682 | "ninety-two thousand, six hundred and eighty-two" | F15, F25 |
| 23, 253, 276 | "twenty-three", "two hundred and fifty-three", "two hundred and seventy-six" | F18, F41 |
| 2³² values | "thirty-two bit", "FOUR billion" | F01, F09, F14, F15 |
| 2013 | "2013" (digits) | F32 |
| Curry–Howard | "Curry–Howard" | F33 |

Audio tags (`[warmly]`, `[curious]`, `[clear, steady voice]`, `[thoughtful]`, `[intrigued]`, `[wry]`, `[satisfied]`, `[measured]`, `[amused]`, `[amazed]`, `[triumphant]`, `[mischievously]`, `[leaning in]`, `[conspiratorially]`, `[playfully]`, `[quietly impressed]`, `[crisply]`) were performed, not spoken, and are kept verbatim in the quotes above.

## Appendix C: Build plan

A Remotion project in `products/proving-programs/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from `products/purpose-built/part1/video/`: `package.json`, the Remotion config, `src/kit.tsx` (`C`, `In`, `Card`, `Chip`, `Arrow`, the countdown `Ring`, unused here), `src/chrome.tsx` (chapter bumpers and the segmented progress bar, one segment per section, 10 here), `src/fx.tsx` (`Fx`, `Illus`), `src/lib.tsx`, `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out that project's `motifs.tsx`, `Board.tsx`, `scenes/`, `script.mjs` and `timing.json`. **Set `C` to this video's palette**: bg #16181d, text #ebe7e0, dim #8b919c, line #343a46, blue #6aa9ff, amber #ffbf5e, violet #b39dff, green #5fd99a, red #ff6b6b, family colours mc #ff9f6b, dv #5fd3e0, pa #ee8fd8, and the shop's `steel` #b8c0cc and `walnut` #7d5c46.
2. **Write `src/motifs.tsx`** for this video: the three safe doors (lock faces dial / lever lock + drawing / keyhole + blank and file; an `open` angle in CSS 3D; a `gear` prop for S0-2), the Pipeline Rail (stage list per tool, `lit` index), the maker's plate (lines engraved one at a time), the trap (`open`, `shut`, `faded`, `outline`), the Meeting Point plates (#1, #1 + Rust, #2, #2b, #3), the number line (with lit stretches, a dark mode for `curves`, a far-out marker), the solver machine (eye open/blinking/closed, hopper), the code card (role tints per line, highlight, dim, strike, an *illustrative* corner tag), the cursor-hand, and the shop pieces: dial with stop pin, duplicator with counter, padlock (shackle open/shut), pin row, pin chamber, key and keyway, face plate with bolt, violet key, ceiling-plate box, envelope with seal, vice, blank, file, gauge, tool rack, lock cylinder.
3. **Audio.** Copy `deck/audio/F01.mp3 … F43.mp3` unchanged into `video/public/audio/`. **Sound effects:** copy five of the old deck's sixteen from `deck/sfx/` into `video/public/sfx/`, and play each at about 0.5 gain under the voice, only on its beat: `door` (S0-2 on "open", S3-1 on "door:", S9-1 on "counterexample."), `snip` (S3-4 on "cuts"), `chomp` (S3-7 on "eats"), `blip` (S4-3 on "Counterexample:") and `chime` (S9-1 on "door."). The other eleven are dropped: `stamp` and `flip` because the video has no stamps or card flips, `dice` because the dice became a sack, and `whoosh`, `pop`, `shimmer`, `zap`, `patter`, `type`, `ding` and `tick` because the old deck played them on nearly every step, which is more sound than the restraint rules allow.
4. **Timing.** Build `video/src/timing.json` from the 43 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues` and `words` (`{w, s}`); there are no `gaps`. **No TTS is run.** Scene ids are `F01 … F43`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds, including F43, whose script comment once asked for ~3 s of silence). Each animation step is keyed by a cue name (`'pull'`) or by a recorded time key (`'18.2s'`, the word's start as written in this outline); a helper `at('nobody', 18.2)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's times.
5. **Pauses.** None.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer, and each layer kept fully inside the viewport (the `HtmlInCanvas` limits in `REMOTION_GUIDE.md` §8; fade with an overlay, never with wrapper opacity):
   - `zigzag` (S3-8, F15): on the duplicator layer only (not the counter's digits, which stay readable on a plain layer above), amplitude 0 → small → 0 with a short wavelength, 17.9–19.3 s; the machine must sit well inside the frame so the displaced edges never leave the viewport;
   - `curves` (S5-1, F20): on the number-line layer only, whose points are drawn very dark (about #262a32) from 17.2 s on; the curve lifts the shadows from flat to steep over 27.4–28.4 s, then the layer is swapped for the same line drawn in its lit colours and the effect is removed (it should not run for the rest of the scene);
   - `burlap` (S5-4, F23): on the sack's silhouette only (masked to its shape), `amount` 0 → full → 0 over 12.4–13.6 s; the key blank drawn out of it is on a plain layer above;
   - `duotone` (S7-4, F35): on the three trees' layer only (not the caption), colours ground #16181d and ink #ebe7e0, mix 0 → 1 over 21.5–21.8 s, held, back to 0 by 22.8 s;
   - `shine` (S7-5, F36): on the finished key's layer only, one sweep along the blade over 27.3–28.5 s, core kept under about 0.5 (it washes to white above ~0.6, `REMOTION_GUIDE.md` §8);
   - `linearGradient` (S8-1, F39): it generates a pattern that replaces its whole rectangle, so render it on its own layer behind the plates, masked to a horizontal band under them, at about 0.3 opacity, from orange #ff9f6b to pink #ee8fd8 (if it takes only two colours, the cyan middle comes from a second, plain-SVG stop laid over it), growing in from the left over 25.2–26.4 s and held to the scene's end.
   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it. Expected handling: `curves` brightens only what is drawn, so the dark points must exist from the start; `linearGradient` needs its own masked layer; `shine` needs a low core; `zigzag` must not push the layer past the viewport.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence, no person drawn beyond the cursor-hand, no logo, every illustration labelled, every code card and tool output tagged *illustrative*, text at least 24 px, no stamp, card flip, split screen or conveyor); then render to `out/proving-programs.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 21:45.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Three Ways to Trust Code*, the old deck's title, kept; the recorded voice closes on it (F43).
- **Project rules applied.**
  - Every code card and tool output carries *illustrative*: the Lean, Verus and Kani code and output as the project requires, and the C, Creusot and IR listings too, because the old outline's Appendix A called every snippet a sketch to be validated and none was.
  - Sound effects: five of sixteen kept (Appendix C.3).
- **Recorded lines that break a rule:** none breaks the standalone rules. F03's "what this whole video is about" and F17's "everything we just watched" refer only to this video. Lines left as recorded that the screen treats with care:
  - F23, "ONE arbitrary iteration stands in for all four billion", and F15, "four BILLION copies", are loose about the count (Appendix A.4); the screen says *all*.
  - F25, "Verus flags the overflow at s plus i... for every n", means the check can't be proved for any n; the screen says *possible overflow* (Appendix A.10).
  - F27, "so specs can talk about real numbers, not machine words", means true (unbounded) integers, not the reals; the screen says `Int`.
  - F32 names a person, Leonardo de Moura, shown as a caption only; F08, F16, F20, F27 and F32 name companies and institutions, shown as plain text.
  - F43's script comment asked the scene to hold ~3 s of silence at the end; the short-gap rule wins, and the video ends 0.3 s after "door.".
- **The old outline's open decisions, settled by the recording:** the runtime is the recorded 21:45 (not ~28 or ~12 min); one running example, no heap example; Aeneas stays (voiced in F34, F41, F42), the `Std.Do`/`mvcgen` aside is dropped (never voiced); one narrator.
- **On screen versus the old reveal.js deck:**
  - **The ID card** that flipped in becomes the engraved maker's plate on each tool's door (card flips are an earlier signature device).
  - **The Verdict Stamp** (`VERIFIED (k ≤ 100)`, `COUNTEREXAMPLE`, `✓ all goals`, `Q.E.D.`) is dropped as a motif: no stamps. The outcomes are a shut padlock (S3-7), a red readout (S4-3), a green card (S5-5) and *Q.E.D.* written at the gauge's far side (S7-6).
  - **The kernel character** with a magnifying glass becomes a key gauge, and **the "You" blob** a flat cursor-hand, so no figure is drawn.
  - **The Trust Tower** is used once, in S7-6, where the voice lists what you don't have to trust; it is not rebuilt per tool.
  - **The three doors** become safe doors with their own locks, and the voice's "gears" are drawn behind them (S0-2).
  - **The bear trap** becomes a small spring catch, the same size and colour, so it can sit beside a line of code.
  - **The number line** keeps its role (S0-1) and returns as named callbacks (S3-8, S5-1, S9-1); its searchlight in S5-1 is a cone that jumps between stretches, not a rotating sweep, to stay clear of the Kani video's radar.
  - S0-2 doors keep their labels; S1-3's blurred grid becomes frosted cabinet panes; S2-1's arcs become the row folding back on itself.
  - S3-2's fan of dots becomes a dial whose pointer covers every number, with a stop pin for the assumption; S3-3's line-by-line auto-animate morph becomes a flat list with jump arcs in the gutter (a code "magic move" is an earlier video's device); S3-4's cards stacking become the duplicator's copies; S3-5's subscripts dropping in become a smear on a time axis breaking into names; S3-6's flip of P to ¬P becomes a padlock whose shackle springs open; S3-7 keeps its wires and clause fall and ends each wire in a pin; S3-8's spinning counter gets the heat shimmer.
  - S4-1's ghost lines sliding out from behind their Kani twins become two keys laid blade to blade; S4-2's 4× corner replay is kept as a callback; S4-3's struck `u32` is kept and the overflow is drawn as a pin stack jamming past 255 (not a vessel spilling, which the Verus guide video uses).
  - S5-2's mode tints are kept, but erasure becomes a cutter that traces only blue lines into steel (not lines vaporising at a compiler's rim, which the Verus guide video uses); S5-4's dice become a sack, because dice belong to a taken world; S5-5's contract badge becomes a face plate; S5-6's orbiting dot round the edit loop becomes a strip that hooks back to its start, and the lemma slides in like a shim; S5-7's token becomes a violet key.
  - S6-1's `u32` box keeps its morph, as a ceiling plate that unbolts; S6-3 keeps the open box and sealed envelope, as a tray and a combination envelope; S6-4's chips that flipped green become goals wired to three machines; S6-5's shared row welds across the columns.
  - S7-2's arrow morph keeps `A → B` and `A ⇒ B` (⇒, not the old ⟹) and adds keys and keyways; S7-5's split screen (tactics left, infoview right) becomes a tactic card and a goal panel above a vice; S7-6's power tools are a tool rack, and the bit-blast callback is the pin row; S7-7's nesting is drawn as a lock cylinder.
  - S8-1's continuous camera move is kept, with the `linearGradient` band; S8-4's dial is drawn as a safe's combination dial; S9-1's open doors show the Meeting Point plates.
- **Heavy effects.** The six allotted, each once, where its meaning is the slide's idea; no swap was needed:
  - `zigzag`: a machine that can't keep up;
  - `curves`: every point lifted into light at once;
  - `burlap`: the sack an arbitrary state is drawn from;
  - `duotone`: three kinds of object shown to be one kind;
  - `shine`: the hand-cut key finished;
  - `linearGradient`: four pictures forming one spectrum.
  The Kani video (Read the Verdict) also uses `shine`, as one glint along a cover line; here it glints along a finished key, a different picture and meaning.
- **Shop world.** Every metaphor is from the locksmith's and safe-maker's shop, and each shop piece appears once (the doors, plates, trap and Meeting Point plates being the recurring elements, and the duplicator, padlock, pins, number line and gauge returning only as named callbacks). The roads of S6-2 and the "board" of S7-5 are the voice's own words, drawn as plain lines and not drawn at all.
- **Build deviations (Remotion storyboard, 2026-12-13).** Where the built scenes differ from the slides above:
  - Timing: each scene is its audio plus 0.65 s (the kit's lead 0.2 s and tail 0.45 s), not plus 0.3 s; the last scene keeps the kit's 2 s end hold, so the `chime` on "door." plays out.
  - S0-1 (F01): the counter reads 2<sup>32</sup> with an HTML superscript, because the mono face draws ³² badly.
  - S3-2 (F09): the stop pin sits at 40° on the dial, captioned *not to scale*.
  - S3-7 (F14): the trace values (n₀ = 3 and the rest) are *for example*; the rail's SAT and trace stages light here.
  - S3-8 (F15): `zigzag` generates a pattern rather than displacing pixels, so it is drawn as heat bands masked to the duplicator's silhouette (amplitude 2 → 16 → 2 px, 17.9–19.3 s), faded by an overlay; the counter stays on a plain layer above.
  - S5-1 (F20): `curves` as planned (linear points, shadows lifted over 27.4–28.4 s), then the plain lit line replaces it.
  - S5-2 (F21): after the cutter traces the blue lines, the steel plate turns over to a blank back and the drawing lifts aside, smaller, so the four plain Rust lines have room; once shrunk, its text becomes bars in the same inks, so no text falls under 24 px.
  - S5-3 (F22): the Verus rail appears only here, not at the top of the section. S6-4 (F30): the Creusot rail appears here, lit stage by stage, not at the top of S6.
  - S5-4 (F23): `burlap` as planned, on the sack only, amount 0 → 1 → 0 over 12.4–13.6 s.
  - S6-3 (F29): the card slides out of the envelope sideways and is drawn above it.
  - S7-4 (F35): `duotone` has no mix parameter. The duotone layer (threshold 0.32, on its own #16181d ground) runs only in 21.5–22.8 s, and the 0 → 1 → 0 mix is a plain copy of the trees laid over it and faded out, then back in, so the canvas never takes wrapper opacity.
  - S7-5 (F36): `shine` at halo 0.45 and core 0.5, one sweep over 27.3–28.5 s; the glint is soft.
  - S7-6 (F37): the trust stack has five blocks (tactics, automation, solver, kernel, your model); the last is relabelled *the model you wrote*.
  - S8-1 (F39): the camera is computed per plate (its position and width), not a CSS scale, so the captions and badges stay at 24 px or more when it pulls back; each plate's caption names its tool over its arrow phrase. `linearGradient` takes two colours, so they are the orange and pink already mixed 30 % into the ground (the canvas cannot take layer opacity), the cyan middle is a plain SVG stop over it, and it grows in from the left by a plain clip. A caption, *one spectrum*, sets on "spectrum.".
  - S8-4 (F42): the dial is a half dial across the frame; on "So." it shrinks into the left half while its labels keep their size, and the push-button and the *your effort* scale fade out.
  - S9-1 (F43): the doors open to 78° so the plates behind them show; their tags are S0-2's family tags.

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | Old outline section |
|---|---|---|---|
| F01 | S0.1 | S0.1a–c | S0.1 "Is this correct?" |
| F02 | S0.2 | S0.1d | S0.1 (three doors) |
| F03 | S1.1 | S1.1 | S1.1 Five stages every tool shares |
| F04 | S1.2 | S1.2 | S1.2 A tiny vocabulary; terminology note |
| F05 | S1.3 | S1.3 | S1.3 The teaser grid |
| F06 | S2.1 | S2.1 | S2.1 Gauss |
| F07 | S2.2 | S2.2–S2.3 | S2.2 The spec; S2.3 The trap |
| F08 | S3.1 | S3.0 | S3.0 Meet CBMC |
| F09 | S3.2 | S3.1 | S3.1 The input |
| F10 | S3.3 | S3.2 | S3.2 C becomes a GOTO program |
| F11 | S3.4 | S3.3 | S3.3 Unwinding |
| F12 | S3.5 | S3.3b | S3.3b Symbolic execution into SSA |
| F13 | S3.6 | S3.4 | S3.4 Posing the question |
| F14 | S3.7 | S3.5–S3.6 | S3.5 Bit-blasting; S3.6 The SAT solver |
| F15 | S3.8 | S3.7–S3.8 | S3.7 The trap, revisited; S3.8 Meeting Point #1 |
| F16 | S4.1 | S4.0–S4.1 | S4.0 Meet Kani; S4.1 The harness |
| F17 | S4.2 | S4.2–S4.3 | S4.2 The new front door; S4.3 Properties for free |
| F18 | S4.3 | S4.4 | S4.4 Springing the trap in a smaller world |
| F19 | S4.4 | S4.5–S4.6 | S4.5 A bridge; S4.6 Meeting Point #1 + Rust |
| F20 | S5.1 | S5.0–S5.1 | S5.0 Meet Verus; S5.1 The pivot |
| F21 | S5.2 | S5.2–S5.3 | S5.2 The code, in three colours; S5.3 Erasure |
| F22 | S5.3 | S5.4 | S5.4 Lowering |
| F23 | S5.4 | S5.5 | S5.5 Cutting the loop open |
| F24 | S5.5 | S5.5b–S5.6 | S5.5b Modularity; S5.6 Z3 |
| F25 | S5.6 | S5.7–S5.8 | S5.7 When it fails; S5.8 The trap |
| F26 | S5.7 | S5.9–S5.10 | S5.9 Ownership; S5.10 Meeting Point #2 |
| F27 | S6.1 | S6.0–S6.1 | S6.0 Meet Creusot; S6.1 The code |
| F28 | S6.2 | S6.2 | S6.2 The route |
| F29 | S6.3 | S6.3 | S6.3 Prophecies |
| F30 | S6.4 | S6.4–S6.5 | S6.4 The solver portfolio; S6.5 When every solver says "unknown" |
| F31 | S6.5 | S6.6–S6.7 | S6.6 Contrast card; S6.7 Meeting Point #2b |
| F32 | S7.1 | S7.0–S7.1 | S7.0 Meet Lean; S7.1 The pivot |
| F33 | S7.2 | S7.2 | S7.2 Curry–Howard |
| F34 | S7.3 | S7.3 | S7.3 The code (and the Aeneas bridge) |
| F35 | S7.4 | S7.4 | S7.4 Elaboration |
| F36 | S7.5 | S7.5 | S7.5 Proving interactively |
| F37 | S7.6 | S7.6–S7.7 | S7.6 What tactics really do; S7.7 The kernel |
| F38 | S7.7 | S7.8–S7.9 | S7.8 Where is the loop invariant?; S7.9 Meeting Point #3 |
| F39 | S8.1 | S8.1 | S8.1 The four freeze-frames |
| F40 | S8.2 | S8.2 | S8.2 The representation table |
| F41 | S8.3 | S8.3 | S8.3 The Trap scoreboard |
| F42 | S8.4 | S8.4–S8.6 | S8.4 The dial; S8.5 The lines are blurring; S8.6 When to reach for which |
| F43 | S9.1 | S9 | S9 Outro |

There is no external source; the old outline is the source of record. Not used from it: the `Std.Do`/`mvcgen` aside (S7.8), the Creusot name origin (S6.0), the Verus/Creusot ghost-code row (S6.6), and the ID cards' unvoiced details (Appendix A.16).

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. The recurring elements (the three safe doors, the Pipeline Rail, the maker's plate, the trap, the Meeting Point plates) are not counted as devices unless a slide is built on them.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | the pull-back that turns six passing tests into six specks on a 2³² line | — |
| S0-2 | three safe doors, each fitted with its own lock; a gear turning behind each | — |
| S1-1 | five frames on the rail with nothing inside them | — |
| S1-2 | a state dot travelling through `{P} C {Q}`; property tags pinned where they hold; two machines | — |
| S1-3 | three frosted cabinet panes clearing: inside, at the edges, as a type | — |
| S2-1 | the row 1–10 folding back on itself into five elevens | — |
| S2-2 | the claim read into its slot symbol by symbol; the trap set, unexplained | — |
| S3-1 | door 1 opening; every path fanned out up to a bound line | — |
| S3-2 | a combination dial pointing at every number at once; a stop pin at 100 | — |
| S3-3 | a flat instruction list with its jumps drawn as arcs in the gutter | — |
| S3-4 | the back-edge snipped; a key duplicator copying the loop body 100 times | — |
| S3-5 | one name smeared along a time axis, broken into one name per moment | — |
| S3-6 | the claim as a shut padlock whose shackle springs open into ¬P | — |
| S3-7 | a number fanned into 32 pins, gates dissolving into clauses fed to the solver | — |
| S3-8 | the lit stretch and the far-off trap; the duplicator overheating (callbacks S0-1, S3-4) | `zigzag` |
| S4-1 | two keys laid blade to blade: the same cuts on a C bow and a Rust bow | — |
| S4-2 | a new front half on the same back half; checks sprouting on their own (callback S3-4–S3-7) | — |
| S4-3 | a pin stack in a chamber 255 tall, jamming at 276; the trap snapping shut | — |
| S4-4 | two contract badges carried across from door 2's bench; plate #1 + Rust | — |
| S5-1 | a searchlight on a dark line, then one symbol lifting every point into light (callback S0-1) | `curves` |
| S5-2 | the code as a maker's drawing: the cutter traces only the blue lines into steel | — |
| S5-3 | a tree pressed flat into AIR, each line then wrapped in parentheses | — |
| S5-4 | the loop ring cut open into three obligations; a state drawn blind from a sack | `burlap` |
| S5-5 | a function body shrinking to its face plate; the padlock's negation (callback S3-6) | — |
| S5-6 | a lemma slid in like a shim to free a stuck card; a bolt thrown until you say why | — |
| S5-7 | one violet key passed between functions; plate #2 | — |
| S6-1 | a `u32` box whose ceiling plate unbolts into `Int` | — |
| S6-2 | two exits off the compiler's line; one merges into a wide band to three machines | — |
| S6-3 | a borrow as an open tray and a sealed combination envelope | — |
| S6-4 | eight goals wired to three machines; a saved session that replays the greens | — |
| S6-5 | the shared row welding across both columns; plate #2b | — |
| S7-1 | the solver switched off and slid aside; the hand takes up the file; the gauge | — |
| S7-2 | types as keyways, values as keys that fit them | — |
| S7-3 | a trap with no ceiling to catch on; the Aeneas strip bringing it back as an obligation | — |
| S7-4 | three trees in three colours pressed into one two-tone | `duotone` |
| S7-5 | each tactic a file stroke on the blank in the vice; the goal panel emptying | `shine` |
| S7-6 | the proof term drawn through the key gauge node by node; the trust stack losing three blocks (callbacks S3-7, S7-1) | — |
| S7-7 | threads from invariant to lemma and loop to recursion; plate #3 as a lock cylinder | — |
| S8-1 | one camera move along the four plates; a band of colour laid under them | `linearGradient` |
| S8-2 | each table cell landing on the word that names it | — |
| S8-3 | the trap in four states, one per tool (callbacks S3-8, S4-3, S5-6, S7-3) | — |
| S8-4 | a safe's dial from automation to guarantee strength; crossing arrows; three cards | — |
| S9-1 | the three doors swinging open on their Meeting Point plates (callback S0-1) | — |
