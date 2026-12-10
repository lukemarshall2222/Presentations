# Ownership You Can't See
### Cells written through a shared reference, pointers that are only addresses, memory shared between threads, and the ghost tokens that make their ownership visible again
*An explainer for "Unsafe code, ownership and concurrency" in the Verus guide ("Verus Tutorial and Reference", `material/Verus-Tutorial.pdf`), PDF pp. 244–266. The text, with every included example file inlined, is in `products/verified-rust/source/sec6.md`. The section's pages on pointers and concurrency are one paragraph each, so the `PCell`, `PPtr`, invariant and VerusSync material was built from `vstd` (`cell/pcell.rs`, `cell/invcell.rs`, `simple_pptr.rs`, `invariant.rs`, `atomic.rs`) and from the Verus repository's `examples/` (`even_cell.rs`, `guide/logatom.rs`, `helping.rs`, `state_machines/tutorial/counting_to_2.rs`). All code was checked with Verus 0.2026.12.05.6b7d896 (60 small files; three plain-Rust ones with rustc 1.98.1).*

A rendered video (Remotion, 1920×1080), reusing the recorded voiceover in `part6/deck/audio` (Clyde, `eleven_v4`, 32 recordings, final). The old deck's 32 frames become 32 scenes, one slide each, in the same order.
- **It is standalone.** It assumes no other video and no series. On screen, the old deck's "Verified Rust · video 6 of 9" (on the title card and the end card) is dropped, and nothing says "series", "earlier" or "next video". The recorded voiceover was checked for the same thing: it names no other video and no source (Appendix D lists the borderline lines, all kept). It needs ordinary Rust (ownership, borrowing, `unsafe`, `Arc`, threads); what it needs from Verus comes back on one refresher slide (S1.1).
- **It never points at its source.** The screen and the voiceover never say "the guide", "the tutorial", "this chapter" or a page number, and never mention the unwritten "TODO" page the source has for `PCell`. Page tags like *[pp. 246–248]* are production notes only.
- **No people.** No authors, contributors, papers, logics or systems by name; the source's related-work page is not used (Appendix A.17).
- **Forward references are dropped.** The source points to VerusSync's own documentation and to `vstd::raw_ptr` for details; on screen, VerusSync gets two slides of its own and `raw_ptr` one grey caption, and nothing promises more. The closing line about "a whole search tree" is recorded and stays; nothing on screen illustrates it as a sequel (Appendix D).
- **Code is real.** Every snippet on screen comes from a checked file (Appendix A), with its real message text. Messages are trimmed the series' way: the error line, the caret line(s), any `failed …` / `at …` / `help:` label, and the results line; borrow errors have no results line and stop before the solver.
- **The voiceover is fixed.** Same frames, same order, same words, same durations, same cue times as `deck/audio/FNN.js`. Every animation step below is timed by a cue (`{s2}`) or by a word the narrator says, quoted as it appears in the recording's `words` (spoken forms such as "V-S-T-D", "P-Cell", "r-one", "Error", "Okay"), with its time in seconds from the start of the scene. Nothing moves during a `<gap 4>` except the countdown ring. On-screen text and drawings are free to change.
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **three pause-and-try beats** (S3.2, S5.2 and S9.4), each with the 4-second countdown ring.
- **One animation per slide.** Each beat is one slide, and its animation is written directly under it (*Animation, slide S4-2 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on: who holds the key, what a read is allowed to know, what a copy of a pointer copies, when an invariant is open, which step is the linearization point. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below, and callbacks named as callbacks (the padlock of S1-1 in S2-1; the vault door of S3-1 in S3-2, S3-3, S6-1 and S11-1; the long key bar of S8-1 in S10-2; the lap track of S9-3 in S9-4 and S9-5).
  - Nothing repeats the signature devices of earlier videos (the conveyor, the staircase, the shelf of lidded boxes, claim tickets, the plate dispenser, the *VERIFIED* stamp, rows of status chips). Verdicts are small: a check or a cross beside the real message line, never the slide's main motion.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every GPU effect runs for a few seconds, never a whole scene.
  - The seven heavy effects (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `shatter`: the heap cell broken by `free` (S0-1);
    - `emboss`: the rule engraved in the `InvCell`'s door (S3-1);
    - `noise`: the read that knows only the rule, its value grain until the rule narrows it (S3-3);
    - `vibrance`: "with the key, you know exactly what's there" (S4-1);
    - `outline`: the ghost copy of a key, edges and no substance (S4-2);
    - `lut`: compiling as a colour grade that maps ghost colours to the ground, erasing every token (S4-3);
    - `lightning`: another thread striking into the gap between two steps of an open atomic invariant (S6-3).
  - Other heavier tools, once each: the camera tilt down to the trusted footing (S4-3); kinetic re-typing through a divider (S5-3); a CSS 3D card flip (S7-2); the camera pull-out that merges four steps into one (S8-1); a CSS 3D fold of a code block into an envelope (S10-1); a CSS 3D revolving door (S10-2). Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`).
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.18 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 20:44.6 of recorded speech (1,244.6 s over 32 recordings), plus about 0.65 s per scene for the 32 scene tails: **about 21:05**. 12 sections, 32 slides. |
| **Assumed audience** | A Rust programmer who has used `unsafe`, `Cell`, raw pointers or atomics and knows the borrow checker, and who has seen enough Verus to read a `requires`/`ensures` contract (S1.1 restates it). No separation logic, no concurrency theory. |
| **Thesis** | Rust's borrow checker proves memory safety from the types: one owner, many `&` or one `&mut`. Three kinds of code hide ownership from it: a cell written through a shared reference, a raw pointer that is just a `Copy` address, and memory shared between threads. Verus's answer is the same each time: move the ownership into something the checker can see. A cell's value in a proof is only its identity; a rule (`InvCell`) says what it may hold, or a tracked ghost token (`PointsTo`) says exactly what it holds. The data and the right to touch it travel separately, and Rust's own borrow checker polices the token, so use-after-free and double free become `use of moved value`. To share a token, lock it in an invariant, opened for one atomic step; VerusSync splits a whole protocol into tokens. And logical atomicity lets a function of many steps promise one linearization point, through a tracked atomic update that it commits once. |
| **One-line answer** | Where ownership doesn't show in the types, Verus carries it in a ghost token that the borrow checker can see, and erases it before the program runs. |

**Terminology (say each once, when it first appears):**
- **Use-after-free / double free:** reading memory after it has been handed back; handing it back twice.
- **Permission token:** a ghost value that carries the right to touch some memory, and what that memory holds. **`PointsTo`:** the token type for a `PCell` or a `PPtr`.
- **Tracked:** a fourth mode beside spec, proof and exec: ghost, so erased, but owned, so moved and borrowed like a real value and never copied.
- **Interior mutability:** changing a value through a shared reference, inside a cell.
- **Cell identity:** in a proof, a cell's value is only which cell it is, like a pointer's address.
- **Data invariant / predicate:** a rule on what a cell may hold. **`InvCell`:** a cell with such a rule.
- **Memoization:** computing a value once and remembering it.
- **`PCell`:** a permissioned cell, opened only with its token. **`PPtr`:** a permissioned pointer to a heap cell. **`MemContents`:** `Uninit` or `Init(v)`.
- **Invariant (as an object):** a tracked object that owns a value, usually a token, together with a rule. **Local invariant:** one thread only. **Atomic invariant:** shareable between threads, opened only around one atomic step.
- **Atomic step:** one operation no other thread can see half-done; marked `#[verifier::atomic]`. **`PAtomicU64` / `PermissionU64`:** an atomic integer and its token.
- **VerusSync:** a framework for protocols written as **tokenized state machines**: fields, an invariant, transitions, and one token per field.
- **Lock-free / compare-exchange:** an algorithm without locks; the atomic "if it's still `old`, make it `new`" that can fail when another thread got in first.
- **Logical atomicity:** treating a function of several atomic steps as one atomic step. Marked *experimental*.
- **Linearization point:** the one step at which the function's effect happens. **Atomic pre/postcondition:** the state just before / just after it.
- **Atomic update:** a tracked object the caller builds and the function opens; opened and **committed** at the linearization point, or opened and **aborted** (looked, changed nothing, try again). **Helping:** another thread committing your update.
- **Invariant credit (`OpenInvariantCredit`):** what proof code spends each time it opens an invariant.

### Notation on screen
- **Code is read in plain words, never letter by letter.** Identifiers are said in their spoken forms (Appendix B); on screen they stay as written.
- **Code panels mark each line's mode** with a thin bar in the gutter (exec blue, spec lilac, proof teal). Keywords are teal. At most about 12 lines in one panel; longer code is cut with `…` where the deck cut it.
- **Messages are real** and trimmed (Appendix A.3). Spec equality is written `==` in `assert`, as Verus accepts; the source's `===` is not shown.
- **No `unsafe` in any Verus panel.** Only the cold open's plain Rust has an `unsafe` block.
- **Mono rules:** ⇒ (never ⟹), 1/2 (never ½), `wrapping_add(1)` as written.
- **Never more than ~4 lines of prose** on screen besides a picture. Lists build one item at a time.

### Visual language
- **Ground and type:** near-black ground `#16181d`, warm paper-white text, Figtree for words, JetBrains Mono (no ligatures) for code.
- **Mode colours, as everywhere in this style:**
  - **exec** (compiled and run): blue `#6aa9ff`; cells and pointers are blue boxes and arrows;
  - **spec** (statements, never run): lilac `#b39dff`; rules and predicates are lilac;
  - **proof and ghost** (checked, then erased): teal `#5ec4b6`; every token is teal.
- **Gold `#ffbf5e` means atomic** in this video: the atomic invariant's edging, the linearization point, the commit row, invariant credits (coins). Grey means abort.
- **Verdicts:** green `#5fd99a` with a check; red `#ff6b6b` with a cross. Small, beside the message line.
- **Trusted** things (`external_body`) are orange `#e08a5b` with a small padlock.
- **Ghost erasure:** when the video compiles, teal and lilac go and only blue is left (done once, in S4-3, as a colour grade).
- **Contracts** are a card on the function: `requires` above, `ensures` below. A logically atomic function gets a second, gold-edged card under the first (S9-1).
- **The solver machine is not drawn** in this video: its errors come from the borrow checker or from contracts, and the slides show the ownership, not the search.

### Recurring elements
1. **The key card.** A teal-outlined card with a small key glyph, the token's name and a *holds …* line that always shows what the memory holds (`PointsTo<u64>`, `PermissionU64`, the VerusSync tokens). From S0-2 to the end, the viewer can always see who holds the key.
2. **The strongbox.** A small steel strongbox with its rule engraved on a brass nameplate, holding a key card: an invariant. Teal edging for a local invariant, gold edging for an atomic one. It opens by its dial spinning and its door swinging out, and closes by the door shutting and the bolt sliding home. The recorded voiceover calls it a "box" (F16) and a "case" (F18, F30). From S6-1; a coin slot is added in S10-3.
3. **The one-call timeline.** One call of `increment` as a line with ticks: `load`, `cmpxchg ✗`, `cmpxchg ✗`, `cmpxchg ✓`; from S8-2 a vertical gold line marks the linearization point. From S8-1 to S9-5.
4. **The envelope.** A sealed teal envelope labelled *atomic update*, with the key card inside. Opened and resealed on abort, gone on commit. From S8-3 to S11-1.
5. **The countdown ring.** A ring that empties over 4 s, top-right, on the three pause beats only. While it is up, nothing else is in the top-right corner (the amber *experimental feature* tag lives top-left, under the title).

### Running examples
- **The use-after-free** in plain Rust (it compiles, it runs, it prints garbage) and the same program with `PPtr` (a borrow error on a ghost token) (S0).
- **The memo cell:** `expensive_computation` remembered in an `InvCell` that may hold `None` or `Some(the right answer)` (S3).
- **The two-reference program:** write 13 through `r1`, read through `r2`; with a rule it can't know 13 (S3.2), with a key it can (S4.1).
- **One heap cell's life** with `PPtr`: `empty`, `write`, `read`, `take`, `free` (S5).
- **The even cell:** a `PCell<u8>` whose token lives in an invariant with the rule "initialised and even", then an atomic shared by two threads (S6).
- **Counting to 2:** two threads each add one; VerusSync proves the total (S7).
- **`increment` and `reset`** on an atomic counter: a lock-free retry loop and a single store, made logically atomic and called by owning and sharing clients (S8–S10).

### Pause beats (4 s countdown ring each)
1. **S3.2, Read after write.** An `InvCell` whose rule allows 5 or 13 starts at 5. Write 13 through `r1`, then read `y` through `r2`. Does `assert(y == 13)` verify? *(No: `assertion failed`. A read from an `InvCell` gives some value that obeys the rule, nothing more; to the proof, a shared reference can't have changed, so it can't remember the write. `assert(y == 5 || y == 13)` verifies.)*
2. **S5.2, A copy of the pointer.** `p2` is a copy of `p`. Free through `p` with `into_inner`, then read through `p2`. Does Verus accept it? *(No: ``error[E0382]: borrow of moved value: `perm` ``, `value moved here` at `into_inner`, `value borrowed here after move` at `p2.read`. Copying the pointer copies the address, not the token, and there is only one token.)*
3. **S9.4, One try.** An `increment` that does the initial load and aborts, then tries the compare-exchange once and commits whatever happened. Does it verify? *(No, two errors: `cannot show atomic postcondition holds at end of block` over the second open, and `postcondition not satisfied` under `out == perm@.value`; `5 verified, 1 errors`. If the compare-exchange failed, the value didn't go up, but the commit claims it did.)*

---

## S0. Cold open (~1.5 min) *[p. 244, the section's opening; the program built from `vstd::simple_pptr`]*

**S0.1: It compiles. It runs.**
- Plain Rust: put 5 on the heap and keep a raw pointer `p`; inside `unsafe`, write 17 and read it back; free the memory; read through `p` again.
- It compiles with no warning and runs. A release build prints `17 0`, a debug build `17 2`: the last read is of freed memory, and what it returns depends on the build.
```rust
fn main() {
    let p: *mut u64 = Box::into_raw(Box::new(5));
    unsafe {
        *p = 17;
        let x = *p;
        drop(Box::from_raw(p));   // free
        let y = *p;               // read after free
        println!("{} {}", x, y);
    }
}
```

*Voiceover (recorded, F01, 31.9 s; cues s1 7.0 · s2 12.2 · s3 18.6):*
> Here's a few lines of ordinary Rust. It puts five on the heap and keeps a raw pointer to it, p. {s1} Inside an unsafe block, it writes seventeen through p, and reads it back. {s2} Then it frees the memory. But p still holds the old address, and the next line reads through it. {s3} It compiles with no warning, and it runs. A release build prints seventeen, zero. A debug build prints seventeen, two. The last read is of freed memory, and what it returns depends on the build.

*Animation, slide S0-1 · It compiles. It runs.*
- On "heap" (3.8 s) a single memory cell drops onto a strip of heap addresses (*illustration*), holding 5; on "pointer" (5.0 s) the arrow `p` draws from its pill to the cell (`evolvePath`).
- {s1} (7.0 s): the two lines light gold in turn. On "writes" (9.0 s) a 17 slides down the arrow and pushes the 5 out; on "reads" (11.0 s) a copy of 17 lifts off into `x`.
- {s2} (12.2 s): on "frees" (12.8 s) the cell breaks with `shatter`, the video's only one, for about 2 s; the shards fall below the strip and lie there. The address stays printed on the strip, and on "still" (14.8 s) the arrow is still pinned to it. On "reads" (17.5 s) the arrow tugs at the empty address and pulls out a red "?".
- {s3} (18.6 s): two terminals, *release build* and *debug build*. On "release" (21.8 s) the first types `17 0`, and the "?" becomes 0; on "debug" (24.6 s) the second types `17 2`, and the "?" becomes 2. On "depends" (30.6 s) the "?" flips between 0 and 2 twice and stops.

**S0.2: The same bug, caught**
- The same program in Verus, with `vstd`'s `PPtr`. `new` hands back two things: the pointer `p`, and a permission token `perm` that says what the memory holds. Every read and write must show it.
- `into_inner` frees the memory and takes the token for good. The read after it has no token to show, and Rust's own borrow checker rejects it, on a value that doesn't exist at run time. No results line: the question never reaches the solver.
```rust
fn main() {
    let (p, Tracked(mut perm)) = PPtr::<u64>::new(5);
    p.write(Tracked(&mut perm), 17);
    let x = p.read(Tracked(&perm));
    let v = p.into_inner(Tracked(perm)); // free
    let y = p.read(Tracked(&perm));      // read after free
}
```
```
error[E0382]: borrow of moved value: `perm`
  --> 21_pptr_uaf.rs:10:28
   |
 6 |     let (p, Tracked(mut perm)) = PPtr::<u64>::new(5);
   |                     -------- move occurs because `perm` has type `vstd::simple_pptr::PointsTo<u64>`, which does not implement the `Copy` trait
...
 9 |     let v = p.into_inner(Tracked(perm)); // free
   |                                  ---- value moved here
10 |     let y = p.read(Tracked(&perm));      // read after free
   |                            ^^^^^ value borrowed here after move
```
- Delete the last line: `1 verified, 0 errors`; compiled, it prints `17 17`. No run-time checks: the permission was carried separately, and checked.

*Voiceover (recorded, F02, 43.7 s; cues s1 17.9 · s2 22.2 · s3 33.8):*
> Now the same program in Verus, with a pointer type from Verus's library, vstd. Making the pointer hands back two things: the pointer p, and a permission token, perm, which says what the memory holds. Every read and write must show it. {s1} Freeing the memory, with into_inner, takes the token for good. {s2} So the read after the free has no token to show. And it's Rust's own borrow checker that says so: borrow of moved value, perm, on a value that doesn't exist at run time. {s3} Delete that line, and it verifies. Compiled, it prints seventeen, seventeen. No run-time checks: the permission was carried separately, and checked.

*Animation, slide S0-2 · The same bug, caught*
- On "two" (8.5 s) the pattern `(p, Tracked(mut perm))` on line 2 splits at its comma: `p` rises and becomes the arrow into a heap cell; `perm` drops and becomes the key card *perm: PointsTo<u64> · holds 5* (recurring element 1, its first appearance). On "Every" (15.3 s) a small key glyph appears in the gutter of each line that touches the memory; as line 3 lights, the card's *holds* line rolls to 17.
- {s1} (17.9 s): on "into-inner" (19.4 s) the card slides into line 5 and is drawn into the text; behind it stays a thin teal trail from line 2 to line 5, the way the key went. The heap cell greys.
- {s2} (22.2 s): on "show" (24.7 s) line 6's gutter glyph is an empty dashed outline. On "borrow" (28.6 s) the error appears, and its three labels are laid along the trail: *move occurs* at line 2, *value moved here* at line 5, *borrowed here after move* at line 6, where the trail ends short of the line.
- {s3} (33.8 s): on "Delete" (33.8 s) line 6 folds away; on "verifies" (35.2 s) the results line; on "Compiled" (36.4 s) `./main` prints `17 17`. On "separately" (42.2 s) the pointer arrow and the teal trail straighten side by side into two parallel lines, labelled *data* and *permission*.

**S0.3: Title card**
- Rust whose ownership doesn't show in the types: cells you can write through a shared reference, raw pointers, and memory shared between threads.
- Verus makes that ownership visible again. Title: *Ownership You Can't See*. No series line.

*Voiceover (recorded, F03, 13.8 s; cues s1 4.7 · s2 7.4 · s3 8.6 · s4 11.0):*
> This video is about Rust whose ownership doesn't show in the types. {s1} Cells you can write through a shared reference. {s2} Raw pointers. {s3} And memory shared between threads. {s4} Verus makes that ownership visible again.

*Animation, slide S0-3 · Title card*
- Three small sketches appear one per cue, each under its type written large in mono: {s1} (4.7 s) `&Cell<u64>`, a cell with two `&` arrows into it; {s2} (7.4 s) `*mut u64`, a bare arrow into a box; {s3} (8.6 s) two thread lanes reaching into one shared box. The sketches have no owner marks: who owns what is not drawn.
- {s4} (11.0 s): on "visible" (12.6 s) teal ink rises through all three sketches at once, as invisible ink does when warmed: a key card appears beside each, its lines tying it to the memory it opens. The title settles under them.

---

## S1. What to carry in (~0.8 min) *[refresher; no source pages]*

**S1.1: What to carry in**
- A function's contract: `requires` is what callers must promise, `ensures` what the function promises back; callers see the card, never the body. The card shown is `expensive_computation`'s (`ensures res == result_of_computation()`).
- Three modes: spec says what's true, proof says why, exec does the work. Spec and proof are ghost: checked, then erased.
- Rust's ownership rules: one owner; a move hands it on and the old name is dead; at any moment many shared references or one mutable one. Verus keeps every rule.
- To Verus, a shared reference is just the value it points to, and while the borrow lasts, that value can't change. (The next slide breaks this.)

*Voiceover (recorded, F04, 45.4 s; cues s1 2.0 · s2 13.0 · s3 23.8 · s4 37.0):*
> Four things to carry in. {s1} A function's contract. Requires is what callers must promise; ensures is what the function promises back. Callers see the card, never the body. {s2} Three modes. Spec says what's true, proof says why, and exec does the work. Spec and proof are ghost: checked, then erased. {s3} Rust's ownership rules. One owner; a move hands it on, and the old name is dead; and at any moment, many shared references or one mutable one. Verus keeps every rule. {s4} And one more. To Verus, a shared reference is just the value it points to. While the borrow lasts, that value can't change.

*Animation, slide S1-1 · What to carry in*
- Four tiles in a 2×2 grid, each moving only while it is spoken. {s1} (2.0 s): the contract card; on "Requires" (3.9 s) its top half lights, on "ensures" (6.7 s) its bottom half; on "never" (11.5 s) the function body behind the card dims to a silhouette.
- {s2} (13.0 s): three mode chips; on "ghost" (20.9 s) the spec and proof chips take a dashed border, the mark ghost things keep for the rest of the video.
- {s3} (23.8 s): a value chip `v` sits with the name `a`; on "move" (27.2 s) it slides to `b`, and on "dead" (29.5 s) `a` greys and is struck. Then a bank's posted-balance board with one ledger pen chained beside it: on "many" (31.5 s) three `&` readers stand at the board together; on "mutable" (33.5 s) one `&mut` clerk takes the pen, and the readers step back while the board reads *posting…*: many readers or one pen-holder, never both.
- {s4} (37.0 s): a box holding 5 seen through a window marked `&x`; on "can't" (44.4 s) a padlock clicks shut on the window. The padlock is kept for the next slide.

---

## S2. A shared reference that changes (~1.2 min) *[pp. 244–246]*

**S2.1: A shared reference that changes**
- Rust lets you change a value through a shared reference if it's inside a cell: `r1` and `r2` borrow the same `Cell`, and `r1` sets it to 13. That's interior mutability, and it's good Rust.
- But Verus assumes what's behind a shared reference never changes. Both can't be true of the contents.
- So in a proof, the value of a cell is only its identity, like a pointer's address: it says where, not what.
- Grey caption: *Rust's own `Cell` isn't supported inside `verus!`; `vstd` provides cells built for proofs* (Appendix A.4).

*Voiceover (recorded, F05, 39.4 s; cues s1 2.6 · s2 24.2 · s3 32.1):*
> Now the thing that breaks that rule. {s1} Rust lets you change a value through a shared reference, if it's inside a cell. Here r1 and r2 borrow the same cell, and r1 sets it to thirteen. That's called interior mutability, and it's good Rust. But Verus assumes what's behind a shared reference never changes. Both can't be true of the contents. {s2} So in a proof, the value of a cell is only its identity, like a pointer's address. It says where, not what. {s3} Rust's own Cell isn't supported inside Verus code. vstd provides cells built for proofs.

*Animation, slide S2-1 · A shared reference that changes*
- The padlocked window from S1-1 sits bottom-left (callback), captioned *what's behind `&` never changes*.
- {s1} (2.6 s): a cell drawn as a box with a hatch; on "r-one" (8.2 s) and "r-two" (9.0 s) two arrows draw into it; on "sets" (12.0 s) the hatch flips open and 13 replaces 5. On "Both" (21.9 s) a crack runs across the padlock.
- {s2} (24.2 s): on "identity" (27.1 s) the contents slide out sideways into a dashed tray, and a number plate *id: #1* is fixed to the box. On "where" (30.2 s) the plate brightens; on "what" (31.1 s) the tray dims.
- {s3} (32.1 s): the grey caption fades in; no other motion.

**S2.2: Same contents, different cells**
- Two cells, both holding 5: `assert(a == b)` fails. Same contents, different cells.
- Write 13 into the first: `assert(a == a_before)` (a ghost copy taken before the write) verifies. The cell didn't change; only what's inside did.
- Two roads to talk about what's inside: a rule about what the cell may hold, or a key that knows exactly what's inside. The rule comes first.

*Voiceover (recorded, F06, 31.8 s; cues s1 1.7 · s2 11.4 · s3 20.1):*
> Two consequences. {s1} Make two cells, both holding five. In a proof, assert a equals b fails: same contents, different cells. {s2} Now write thirteen into the first one. Is it still the same cell? Yes. The cell didn't change; only what's inside did. {s3} So how do you talk about what's inside? There are two roads. A rule about what the cell may hold. Or a key that knows exactly what's inside. The rule comes first.

*Animation, slide S2-2 · Same contents, different cells*
- {s1} (1.7 s): two cells with plates *#1* and *#2*, trays holding 5. On "equals" (6.6 s) cell `b` glides over cell `a` like a transparency: the trays coincide exactly, the plates do not; on "fails" (7.7 s) the plate edge flashes red, with `assert(a == b)` · *assertion failed*.
- {s2} (11.4 s): `b` slides away. On "thirteen" (11.9 s) 13 goes into #1's tray. On "same" (14.6 s) a dashed copy, `a_before`, slides over `a`: the trays differ, the plates align; on "Yes" (15.8 s) they lock green, `assert(a == a_before)` ✓.
- {s3} (20.1 s): on "two" (23.0 s) a fork in a road draws across the floor (`evolvePath`); a lilac sign *a rule about what it may hold* rises on "rule" (24.3 s), a teal sign *a key that knows exactly what's inside* on "key" (27.4 s). On "first" (31.1 s) the camera turns a little toward the lilac road.

---

## S3. A rule about what's inside: InvCell (~1.8 min) *[pp. 246–248; contracts from `vstd/cell/invcell.rs`]*

**S3.1: Memo with a rule**
- Compute an expensive value once and remember it in a cell that starts as `None`. `vstd`'s `InvCell` takes a rule, a predicate, about what the cell may hold: `None`, or `Some` of the right answer, which is 2.
- The first call finds `None`, computes, and stores `Some(2)`; the rule checks it on the way in. The second call finds `Some(2)` and returns it.
- Verified: the proof never predicts which path a call takes. Either way the answer is right, because of what the cell may hold.
```rust
impl Predicate<Option<u64>> for MemoizedCellInvariant {
    closed spec fn predicate(&self, v: Option<u64>) -> bool {
        match v {
            Option::Some(i) => i == result_of_computation(),
            Option::None => true,
        }
    }
}

fn memoized_computation(cell: &InvCell<Option<u64>, MemoizedCellInvariant>) -> (res: u64)
    ensures res == result_of_computation(),
{
    match cell.get() {
        Option::Some(i) => i,
        Option::None => {
            let i = expensive_computation();
            cell.replace(Option::Some(i));
            i
        },
    }
}
```
`3 verified, 0 errors` (with `result_of_computation()` = 2 and `expensive_computation` returning `1 + 1`).

*Voiceover (recorded, F07, 38.6 s; cues s1 19.5 · s2 26.5 · s3 30.1):*
> First road: a rule. Say you want to compute an expensive value once, and remember it, in a cell that starts as None. vstd's InvCell takes a rule, called a predicate, about what the cell may hold. Here: None, or Some of the right answer, which is two. {s1} The first call finds None. It computes, and stores Some two, and the rule checks it at the door. {s2} The second call finds Some two, and returns it. {s3} Verified. The proof never predicts which path a call takes. Either way the answer is right, because of what the cell may hold.

*Animation, slide S3-1 · Memo with a rule*
- On "Inv-Cell" (9.9 s) the cell is drawn as a small vault whose door has a slot. On "predicate" (11.8 s) the rule is engraved into the door with `emboss`, the video's only one: a raking light crosses the letters for about 2.5 s while *None, or Some(the right answer)* rises in relief; then the light settles and the engraving stays, drawn flat. On "two" (18.6 s) *the right answer* gets a small *= 2* beneath it.
- {s1} (19.5 s): the `None` arm lights blue. On "computes" (21.8 s) a dotted path runs out to `expensive_computation()` ⇒ 2; on "stores" (22.6 s) `Some(2)` travels to the slot; on "door" (25.5 s) the engraved words light one after another as the value passes them, and the slot takes it in.
- {s2} (26.5 s): the `Some` arm lights green; on "returns" (29.0 s) a 2 comes back out of the slot.
- {s3} (30.1 s): on "Verified" (30.1 s) the results line. On "Either" (34.6 s) the two calls' routes, dotted and solid, are drawn together and meet at the same output, 2.

**S3.2: Your turn: read after write** *(pause 1)*
- An `InvCell` whose rule says it may hold 5 or 13; it starts at 5. Two shared references, `r1` and `r2`. Through `r1`, set it to 13; read it back through `r2`.
- *You just wrote 13 through `r1`. Does `assert(y == 13)` verify?* *[countdown ring, 4 s]*
- Reveal: no. `error: assertion failed` under `y == 13`; `0 verified, 1 errors`.
```rust
fn main() {
    let cell = InvCell::<u64, spec_fn(u64) -> bool>::new(5, Ghost(|v: u64| v == 5 || v == 13));
    let r1 = &cell;
    let r2 = &cell;
    r1.set(13);
    let y = r2.get();
    assert(y == 13);
}
```

*Voiceover (recorded, F08, 26.3 s; cues s1 15.2 · s2 23.7; gap 19.7–23.7):*
> Here's an InvCell whose rule says it may hold five or thirteen. It starts at five. Take two shared references, r1 and r2. Through r1, set it to thirteen. Then read it back through r2. {s1} You just wrote thirteen. Does assert y equals thirteen verify? `<gap 4>` {s2} It doesn't. Assertion failed.

*Animation, slide S3-2 · Your turn: read after write*
- The vault from S3-1 (callback), its door now engraved `v == 5 || v == 13`. On "r-one" (8.2 s) and "r-two" (9.0 s) two hands, labelled `r1` and `r2`, rest on the door.
- On "thirteen" (11.8 s) `r1` posts a 13 through the slot. On "read" (13.3 s) `r2`'s hand goes into the slot and stops halfway, closed.
- {s1} (15.2 s): the gold question appears bottom-left; on "verify" (19.0 s) the countdown ring (recurring element 5) appears top-right. During the gap only the ring moves.
- {s2} (23.7 s): on "doesn't" (24.0 s) a red underline draws under `assert(y == 13)`, left to right; on "Assertion" (25.1 s) the terminal types the message. The hand stays closed: what it holds is the next slide.

**S3.3: Some value that obeys the rule**
- A read from an `InvCell` gives some value that obeys the rule, nothing more. To the proof, a shared reference can't have changed, so it can't remember the write. Ask only for what the rule promises, `assert(y == 5 || y == 13)`, and it verifies.
- The other side of the deal: every write must obey the rule. `cell.set(7)`: `precondition not satisfied`.
- And the rule has to say enough. Weaken the memo's rule to `Option::Some(i) => true`, and `memoized_computation` can't promise the right answer: `postcondition not satisfied`, *failed this postcondition* under `res == result_of_computation()`.
- Every write must obey the rule, and in exchange every read does. *The rule is all you know: make it say what you need.*

*Voiceover (recorded, F09, 42.0 s; cues s1 11.6 · s2 17.3 · s3 24.8 · s4 33.6):*
> Here's why. A read from an InvCell gives you some value that obeys the rule. Nothing more. To the proof, a shared reference can't have changed, so it can't remember your write. {s1} Ask only for what the rule promises, five or thirteen, and it verifies. {s2} The other side of the deal: every write must obey the rule. Setting the cell to seven fails set's precondition. {s3} And the rule has to say enough. Weaken the memo's rule to allow any Some, and memoized computation can't promise the right answer. {s4} Every write must obey the rule, and in exchange, every read does. The rule is all you know, so make it say what you need.

*Animation, slide S3-3 · Some value that obeys the rule*
- On "some" (3.2 s) `r2`'s hand opens. It holds a chip filled with `noise`, the video's only one: grain, no digit. On "obeys" (4.1 s) the grain thins and only the two values the rule allows show through, *5* and *13*, flickering between each other; by "Nothing" (5.4 s) the grain is gone and the chip reads *5 or 13*. On "remember" (10.4 s) a faint 13 by `r1`'s hand fades out.
- {s1} (11.6 s): on "five" (14.2 s) `assert(y == 5 || y == 13)` types in; on "verifies" (15.9 s) a check.
- {s2} (17.3 s): on "seven" (22.2 s) a 7 is pushed at the slot and bounces back off the engraving; on "precondition" (23.6 s) the message line.
- {s3} (24.8 s): the memo vault from S3-1 returns small. On "Weaken" (27.2 s) the words *the right answer* are scraped off its engraving, leaving *Some(anything)*; on "promise" (32.0 s) the `ensures` line of `memoized_computation` underlines red, with its message.
- {s4} (33.6 s): on "make" (40.6 s) the full rule is engraved again, plainly this time, and the closing line appears.

---

## S4. The key travels separately: PCell (~2.0 min) *[p. 248 heading, p. 249; content from `vstd/cell/pcell.rs`]*

**S4.1: Two things, not one**
- `vstd`'s `PCell`, a permissioned cell, comes apart into two things: a cell, which is just an address with an id, and a ghost token `perm` of type `PointsTo`, which says which cell it opens and what's inside: 5.
- To write, lend the token mutably (`&mut perm`): you keep it, the write updates it, now it holds 13. To read, show it (`&perm`). And now `assert(y == 13)` verifies, in the same two-reference program as the pause.
- With a rule, a read gave you something allowed. With the key, you know exactly what's there.
```rust
fn main() {
    let (cell, Tracked(mut perm)) = PCell::new(5u64);
    assert(perm.id() == cell.id());
    assert(perm.value() == 5);
    let r1 = &cell;
    let r2 = &cell;
    r1.write(Tracked(&mut perm), 13);
    let y = r2.read(Tracked(&perm));
    assert(y == 13);
    let x = cell.into_inner(Tracked(perm));
    assert(x == 13);
}
```
`1 verified, 0 errors`.

*Voiceover (recorded, F10, 43.4 s; cues s1 20.2 · s2 27.6 · s3 37.5):*
> Second road: a key. vstd's PCell, a permissioned cell, comes apart into two things. A cell, which is just an address, with an id. And a ghost token, perm, of type PointsTo, which says which cell it opens and what's inside: five. {s1} To write, you lend the token mutably. You keep it, but the write updates it. Now it holds thirteen. {s2} To read, you show it, with a shared borrow. And now assert y equals thirteen verifies, in the same two-reference program as the pause. {s3} With a rule, a read gave you something allowed. With the key, you know exactly what's there.

*Animation, slide S4-1 · Two things, not one*
- On "apart" (6.6 s) `PCell::new(5u64)` splits along a seam. On "address" (9.8 s) one half settles as a blue box with plate *#1* and nothing visible inside; on "token" (12.8 s) the other half becomes the key card *perm: PointsTo<u64> · for #1 · holds 5*.
- {s1} (20.2 s): on "lend" (21.1 s) the card stays in `perm`'s hand while a short teal tether runs from it to the `write` line: lent, not handed over. On "thirteen" (26.4 s) the card's *holds* line rolls to 13 and the tether reels back in.
- {s2} (27.6 s): on "show" (28.6 s) the card turns face-out toward the `read` line, held at arm's length, and `y` copies the 13 from its face; on "verifies" (33.5 s) a check beside `assert(y == 13)`.
- {s3} (37.5 s): on "something" (39.3 s) a small inset of the S3-3 chip, *5 or 13*, appears beside the card, muted. On "exactly" (41.8 s) `vibrance`, the video's only one, lifts the key-card side for about 2.5 s: the teal and the 13 go rich while the inset stays dull.

**S4.2: A new mode: tracked**
- The token has a mode of its own: tracked. Ghost, so erased; but owned, like a real value.
- A ghost copy can describe the token (`let ghost g = perm;` then `assert(g.value() == 5)` verifies), but it isn't a permission: `cell.read(Tracked(&g))` is `error: expression has mode spec, expected mode proof`. A photo of a key doesn't open the door.
- A tracked token can be moved, never copied: `let tracked t1 = perm; let tracked t2 = perm;` is ``error[E0382]: use of moved value: `perm` ``.
- A key opens only its own cell: `a.write(Tracked(&mut perm_b), 13)` is `precondition not satisfied`. Tracked ghost state is checked by the borrow checker you already know, then erased.

*Voiceover (recorded, F11, 44.4 s; cues s1 7.8 · s2 23.5 · s3 32.1):*
> The token has a mode of its own: tracked. Ghost, so it's erased, but owned, like a real value. {s1} A ghost copy of the token can describe it: its value is five. But a copy isn't a permission. Pass it to read, and Verus says: expression has mode spec, expected mode proof. A photo of a key doesn't open the door. {s2} A tracked token can be moved, never copied. Move perm into t1, then into t2: use of moved value. {s3} And a key opens only its own cell. Write to a with b's token, and write's precondition fails. Tracked ghost state is checked by the borrow checker you already know, then erased.

*Animation, slide S4-2 · A new mode: tracked*
- On "tracked" (2.2 s) the mode chips from S1-1 gain a fourth: *tracked · ghost, but owned*, teal like proof, with a solid border instead of the dashed ghost border.
- {s1} (7.8 s): on "copy" (8.3 s) a photocopy of the key card slides out of `let ghost g = perm;`, drawn with `outline`, the video's only one: edges only, no fill. On "five" (11.4 s) its outlined *holds 5* is still legible, and the `assert` gets a check. On "Pass" (14.5 s) the hollow card is pushed into `read`'s slot and passes straight through it; on "expression" (16.8 s) the message line. The copy holds its outline about 4 s, then greys.
- {s2} (23.5 s): the card carries one name tag, `perm`. On "t-one" (27.8 s) the tag is rewritten to `t1` and the name `perm` in the code is struck; on "t-two" (29.2 s) the second line's arrow lands on the struck name; on "use" (30.3 s) the message line.
- {s3} (32.1 s): on "b's" (36.1 s) a card reading *for #2* is swiped past cell #1's plate; plate and card disagree and the swipe is refused on "precondition" (37.7 s).

**S4.3: What it costs at run time**
- Nothing. Compile it and every token is erased; what's left is a bare `UnsafeCell`: no checks, no lock, no counter.
- Underneath sits a small trusted core: four primitive functions taken on trust (`external_body`). Read, write and replace are verified on top of them, and `InvCell` is verified on top of `PCell`.
- That's also why a `PCell` can cross threads (it is `Send` and `Sync`): moving the bytes doesn't matter if you can't touch them without the key.

*Voiceover (recorded, F12, 30.6 s; cues s1 2.4 · s2 11.6 · s3 24.1):*
> So what does this cost at run time? {s1} Nothing. Compile it, and every token is erased. What's left is a bare UnsafeCell: no checks, no lock, no counter. {s2} Underneath sits a small trusted core: four primitive functions, taken on trust. Read, write and replace are verified on top of them, and InvCell is verified on top of PCell. {s3} That's also why a PCell can cross threads. Moving the bytes doesn't matter, if you can't touch them without the key.

*Animation, slide S4-3 · What it costs at run time*
- Opening: cell #1 with its key card and a few teal proof lines beside it.
- {s1} (2.4 s): on "Compile" (3.3 s) `lut`, the video's only one, regrades the whole frame over about 2 s into a run-time grade that maps teal and lilac to the ground colour: by "erased" (5.1 s) the key card and the proof lines have sunk into the background, and only blue is left. On "bare" (7.1 s) the cell stands as an open box, `UnsafeCell<u64>`. On "checks" (9.0 s), "lock" (9.8 s) and "counter" (10.6 s) three faint words appear and are struck in turn. The grade lifts back before {s2} (11.6 s).
- {s2} (11.6 s): on "Underneath" (11.6 s) the camera tilts down below the cell to its footing: an orange slab with a padlock on "trusted" (13.1 s), its four primitives named on "four" (14.4 s); a teal layer *write · read · replace* settles on it on "verified" (19.4 s), and a lilac layer *InvCell* on "Inv-Cell" (21.0 s).
- {s3} (24.1 s): the camera comes back up. On "cross" (25.8 s) the bare cell slides from a *thread 1* lane into a *thread 2* lane while the key stays in lane 1; on "touch" (29.3 s) a hand in lane 2 reaches for the bytes and has no key to show.

---

## S5. Pointers: PPtr (~1.9 min) *[p. 249; content from `vstd/simple_pptr.rs`]*

**S5.1: The life of a heap cell**
- `vstd`'s `PPtr`, a permissioned pointer, is just an address, and it's `Copy`. Its `PointsTo` token says which pointer it belongs to and what the memory holds: uninitialised, or a value. Borrow the token to read, borrow it mutably to write, own it to free.
- One heap cell: `empty` (uninit), `write` 17, `read` (still 17), `take` (uninit again), then `free` takes the token.
- Read straight after `empty`: `read`'s precondition fails, the token says uninit. Free while it still holds 17: `free`'s precondition fails; take the value out first, or use `into_inner`.
```rust
fn main() {
    let (p, Tracked(mut perm)) = PPtr::<u64>::empty();
    assert(perm.pptr() == p);
    assert(perm.is_uninit());
    p.write(Tracked(&mut perm), 17);
    assert(perm.value() == 17);
    let x = p.read(Tracked(&perm));
    assert(x == 17);
    let v = p.take(Tracked(&mut perm));
    assert(perm.is_uninit());
    p.free(Tracked(perm));
}
```
`1 verified, 0 errors`. No `unsafe` block is needed (Appendix A.11).

*Voiceover (recorded, F13, 47.1 s; cues s1 21.3 · s2 34.2 · s3 39.8):*
> Pointers work the same way. vstd's PPtr, a permissioned pointer, is just an address, and it's Copy. Its PointsTo token says which pointer it belongs to, and what the memory holds: uninitialised, or a value. Borrow the token to read, borrow it mutably to write, and own it to free. {s1} Follow one heap cell. Empty: uninit. Write seventeen. Read: still seventeen. Take it out: uninit again. Then free takes the token, and it's gone. {s2} Read straight after empty, and read's precondition fails: the token says uninit. {s3} Free while it still holds seventeen, and free's precondition fails: take the value out first, or use into_inner.

*Animation, slide S5-1 · The life of a heap cell*
- On "Copy" (7.4 s) the `PPtr` pill gets a small *Copy* badge. On "Points-To" (8.6 s) the key card appears, *perm: PointsTo<u64> · pptr() == p · Uninit or Init(v)*. Three grips appear by it on their words: a glance on "read" (16.6 s) (`&perm`), a closed hand on "write" (18.6 s) (`&mut perm`), a hand-over on "free" (20.1 s) (`perm`).
- {s1} (21.3 s): on "Follow" (21.3 s) a playhead starts down the code with the card riding beside it, its face changing at each line: *Uninit* on "Empty" (23.1 s), *Init(17)* on "Write" (25.0 s), *Init(17)* on "Read" (26.7 s), *Uninit* on "Take" (29.0 s). On "free" (31.5 s) the card is handed into `free`, and on "gone" (33.3 s) the playhead runs on alone.
- {s2} (34.2 s): on "Read" (34.2 s) the playhead rewinds to just after `empty()`, where a `read` is spliced in; the card's face flashes *Uninit* red on "un-init" (38.7 s), with the message line.
- {s3} (39.8 s): on "Free" (39.8 s) the playhead tries `free` with the card still showing *Init(17)*: the card is too full for the slot, the 17 jutting out, and the message line appears on "precondition" (42.6 s). On "take" (44.2 s) the 17 lifts out and the card slides in; on "into-inner" (46.2 s) a caption: *or `into_inner`: take and free in one*.

**S5.2: Your turn: a copy of the pointer** *(pause 2)*
- A pointer is just an address, and it's `Copy`. Here `p2` is a copy of `p`: two arrows, one cell, one token. The program frees through `p`, then reads through `p2`.
- *`p2` is a copy of `p`. Free through `p`, read through `p2`. Does Verus accept it?* *[countdown ring, 4 s]*
- Reveal: no. ``error[E0382]: borrow of moved value: `perm` ``: the token moved into `into_inner`, and the read through `p2` has no token to show.
```rust
fn main() {
    let (p, Tracked(perm)) = PPtr::<u64>::new(5);
    let p2 = p;                       // the pointer is Copy
    let v = p.into_inner(Tracked(perm));
    let w = p2.read(Tracked(&perm));
}
```
The message: ``error[E0382]: borrow of moved value: `perm` ``, with `value moved here` under `perm` in `into_inner` and `value borrowed here after move` under `&perm` in `p2.read`; no results line.

*Voiceover (recorded, F14, 34.1 s; cues s1 16.2 · s2 24.6; gap 20.6–24.6):*
> Your turn. A pointer is just an address, and it's Copy. So here p2 is a copy of p: two arrows, one cell, one token. The program frees the memory through p, then reads through p2. {s1} p2 is a perfectly good copy of the address. Does Verus accept it? `<gap 4>` {s2} No. Borrow of moved value, perm. The token moved into into_inner, and the read through p2 has no token to show.

*Animation, slide S5-2 · Your turn: a copy of the pointer*
- The pointer is drawn as a cheque made out to an account number, the address. On "copy" (6.6 s) a second cheque is written out to the same account number and becomes `p2`. A count under the picture: on "arrows" (8.3 s) *cheques: 2*; on "token" (10.4 s) *signature cards: 1*, the key card shown as the account's one signature card on file.
- On "frees" (12.1 s) cheque `p` is presented with the `into_inner` line, and the signature card goes with it; on "reads" (14.4 s) cheque `p2` is held up beside the `read` line.
- {s1} (16.2 s): the gold question appears bottom-left; on "it" (20.2 s) the countdown ring appears top-right. During the gap only the ring moves.
- {s2} (24.6 s): on "No" (24.6 s) the terminal types the error. On "moved" (29.2 s) the signature card follows an arc into the `into_inner` line and the count's *signature cards* goes from 1 to 0; on "p-two" (31.8 s) cheque `p2` is pushed back across the counter, unpaid: there is no signature on file to honour it.

**S5.3: Two arrows, one key**
- Copying the pointer copies the address. It doesn't copy the key, and there's only ever one.
- So the classic pointer bugs become errors you already know: use after free is ``error[E0382]: borrow of moved value``; double free is ``error[E0382]: use of moved value`` (the first free took the token); reading one pointer with another's token is `error: precondition not satisfied`.
- Grey caption: *for general `*mut T` and `*const T`, `vstd::raw_ptr` uses the same idea, with more detail about how real pointers work.*

*Voiceover (recorded, F15, 33.0 s; cues s1 6.3 · s2 14.2 · s3 19.0 · s4 24.0):*
> Copying the pointer copies the address. It doesn't copy the key, and there's only ever one. {s1} So the classic pointer bugs become errors you already know. Use after free is a borrow of a moved value. {s2} Double free is a use of a moved value: the first free took the token. {s3} And reading one pointer with another's token fails read's precondition. {s4} For general raw pointers, vstd's raw_ptr module uses the same idea, with more detail about how real pointers work.

*Animation, slide S5-3 · Two arrows, one key*
- Opening: a small corner picture, two arrows and one key card (from S5-2), with *Copying the pointer copies the address, not the key.*
- {s1} (6.3 s): a vertical divider stands mid-screen, labelled *what Verus says*. On "Use" (10.6 s) the words *use after free* slide in from the left; as they cross the divider on "borrow" (12.1 s) they re-type, letter by letter, as ``error[E0382]: borrow of moved value``, with its two-line program under it.
- {s2} (14.2 s): on "Double" (14.2 s) *double free* crosses and re-types as ``error[E0382]: use of moved value``; on "first" (17.2 s) a small note: *the first free took the token*.
- {s3} (19.0 s): on "reading" (19.3 s) *wrong pointer's permission* crosses and re-types as `error: precondition not satisfied`.
- {s4} (24.0 s): on "general" (24.2 s) the grey caption fades in; nothing else moves.

---

## S6. Locking a key in a box: invariants (~2.0 min) *[from `vstd/invariant.rs`, `vstd/atomic.rs` and `examples/even_cell.rs`; the invariant types the source uses on pp. 251, 263–266]*

**S6.1: A key in a box**
- To share a key, lock it in a box. An invariant is a tracked object that owns a value, here a cell's token, together with a rule: the cell holds an even number (initialised and even).
- `add_2` opens it with `open_local_invariant!`; for the length of the block it holds the token. It takes the 4 out and puts 6 back. When the block ends the token goes back, and Verus checks the rule again.
- That's all an `InvCell` is: a `PCell` whose key is locked in an invariant, written and verified in `vstd`.
```rust
fn add_2(cell: &PCell<u8>, Tracked(inv): Tracked<&LocalInvariant<CellId, PointsTo<u8>, EvenCell>>)
    requires inv.constant() == cell.id(),
{
    open_local_invariant!(inv => points_to => {
        let x = cell.take(Tracked(&mut points_to));
        let x_plus_2 = if x == 254 { 0 } else { x + 2 };
        cell.put(Tracked(&mut points_to), x_plus_2);
    });
}
```
`2 verified, 0 errors`.

*Voiceover (recorded, F16, 38.6 s; cues s1 12.2 · s2 18.2 · s3 21.3 · s4 30.8):*
> To share a key, lock it in a box. An invariant is a tracked object that owns a value, here a cell's token, together with a rule: the cell holds an even number. {s1} add_2 opens it with open_local_invariant, and for the length of the block, it holds the token. {s2} It takes the four out, and puts six back. {s3} When the block ends, the token goes back, and Verus checks the rule again. Anyone may borrow the key for a moment, as long as the rule holds when they give it back. {s4} And that's all an InvCell is: a PCell whose key is locked in an invariant, written and verified in vstd.

*Animation, slide S6-1 · A key in a box*
- On "lock" (1.4 s) the key card *points_to · holds 4* goes into a small steel strongbox (recurring element 2, teal edging), the door shuts and the bolt slides home. On "rule" (9.0 s) the rule is engraved on its brass nameplate: *initialised and even*.
- {s1} (12.2 s): on "opens" (12.9 s) the dial spins and the door swings out; on "holds" (16.9 s) the card moves out into `add_2`'s hand.
- {s2} (18.2 s): on "takes" (18.5 s) the 4 lifts out of the card; on "six" (20.0 s) a 6 goes in.
- {s3} (21.3 s): on "back" (23.2 s) the card returns and the door shuts. On "checks" (24.4 s) the rule checks the card: the 6 is laid out as dots in pairs, three pairs and none left over, and *even* lights green.
- {s4} (30.8 s): on "Inv-Cell" (31.8 s) the strongbox and its cell shrink together and slot into the back of the vault door from S3-1 (callback): *an `InvCell` is a `PCell` whose key is locked in an invariant*.

**S6.2: Across threads**
- Two threads. `Shared` holds an atomic integer, a `PAtomicU64`, and an atomic invariant that owns its token, a `PermissionU64`, with the rule: the value is even. Both threads hold an `Arc` to it.
- Each thread opens the invariant around one `fetch_add` of 2 and closes it: `2 verified, 0 errors` (wrap-around is fine: 2^64 is even).
- Make it a local invariant, and Rust itself refuses: `` error[E0277]: `vstd::invariant::LocalInvariant<…>` cannot be shared between threads safely ``, under the closure passed to `spawn`. A local invariant belongs to one thread; an atomic one can be shared, and that costs something.
```rust
struct Shared {
    var: PAtomicU64,
    inv: Tracked<AtomicInvariant<int, PermissionU64, EvenInv>>,
}
fn add_two(s: &Shared)
    requires s.wf(),
{
    open_atomic_invariant!(s.inv.borrow() => perm => {
        s.var.fetch_add_wrapping(Tracked(&mut perm), 2);
    });
}
```

*Voiceover (recorded, F17, 35.5 s; cues s1 16.4 · s2 22.6):*
> Now two threads. Shared holds an atomic integer, a PAtomicU64, and an atomic invariant that owns its token, a PermissionU64, with the rule: the value is even. Both threads hold an Arc to it. {s1} Each thread opens the invariant around one fetch_add of two, and closes it. Verified. {s2} Make it a local invariant, and Rust itself refuses: cannot be shared between threads safely. A local invariant belongs to one thread. An atomic one can be shared, and that costs something.

*Animation, slide S6-2 · Across threads*
- On "atomic" (6.8 s) the strongbox appears with gold edging (atomic), holding the key *perm · even*. On "Arc" (15.3 s) two thread lanes run left and right of it, each with an `Arc` line to the box; a small gate stands on the boundary between the lanes, at the `spawn` line, and it is up.
- {s1} (16.4 s): on "opens" (17.0 s) lane 1 dips into the box for one tick: `fetch_add` 2, the value goes 0 ⇒ 2, its parity dots (from S6-1) one pair; on "two" (19.5 s) lane 2 does the same: 2 ⇒ 4. On "Verified" (21.4 s) a check.
- {s2} (22.6 s): on "local" (23.0 s) the gold edging drains to plain teal. On "refuses" (25.3 s) the gate drops and cuts lane 2's `Arc` line where it crosses; the message line appears with its caret under the `spawn` closure.
- On "shared" (33.5 s) the edging goes gold again and the gate lifts.

**S6.3: The price: one step**
- Two stores inside one atomic invariant block, 2 then 4: both even, but Verus refuses: `open_atomic_invariant cannot contain more than one atomic operation`. Another thread could look between the two steps and find the case open and the key gone. So an atomic invariant may be opened only around a single atomic step.
- And the rule must hold when it closes: store 3, and `cannot show invariant holds at end of block`; `1 verified, 1 errors`.
- One atomic step means a function marked `#[verifier::atomic]`. Every `PAtomicU64` operation is one (`load · store · compare_exchange_weak · fetch_add_wrapping · …`), and each takes the `PermissionU64` token.
```rust
open_atomic_invariant!(inv => perm => {
    var.store(Tracked(&mut perm), 2);
    var.store(Tracked(&mut perm), 4);
});
```

*Voiceover (recorded, F18, 43.2 s; cues s1 2.2 · s2 24.2 · s3 31.8):*
> What does sharing cost? {s1} Put two stores inside one atomic invariant block: two, then four. Both are even, but Verus refuses: no more than one atomic operation. Another thread could look between the two steps, and find the case open and the key gone. So an atomic invariant may be opened only around a single atomic step. {s2} And the rule must hold when it closes. Store three, and Verus cannot show the invariant holds at the end of the block. {s3} One atomic step means a function marked with the verifier atomic attribute. Every PAtomicU64 operation is one, and each takes the PermissionU64 token.

*Animation, slide S6-3 · The price: one step*
- {s1} (2.2 s): beside the code, a vertical timeline for this thread: *open*, *store 2*, a gap, *store 4*, *close*. On "refuses" (9.8 s) a red bracket closes round the block, with the message line.
- On "Another" (13.7 s) a bolt of `lightning`, the video's only one, strikes from another thread's lane into the gap between *store 2* and *store 4*, for about 1.5 s: it lights up the strongbox, door open and empty; on "gone" (18.1 s) the label *another thread looks: box open, key gone*. On "single" (22.5 s) the two store ticks are pushed together into one and the gap closes.
- {s2} (24.2 s): on "three" (27.2 s) the block holds `store 3`; the box's parity dots show one pair and one left over, and the door won't shut: the bolt can't slide home; on "cannot" (28.6 s) the message line.
- {s3} (31.8 s): on "verifier" (34.3 s) a teal chip `#[verifier::atomic]` lands on `store`; on "Every" (36.6 s) the operation names type in under it, each with the same single tick; on "Permission" (41.3 s) a small key appears on every tick.

---

## S7. A protocol made of tokens: VerusSync (~1.4 min) *[p. 250; content from `examples/state_machines/tutorial/counting_to_2.rs`]*

**S7.1: A protocol on paper**
- Plain Rust: two threads each add one to a shared atomic, then `main` asserts it's 2. It runs, and passes. But that's a test, not a proof.
- With VerusSync, write the protocol down as a little state machine. The shared state: a counter and a flag per thread. The rule every step must keep: the counter equals the number of flags that are set. The allowed steps: thread A's step requires its flag unset, adds one, sets the flag. Verus checks every step keeps the rule (`6 verified, 0 errors`).
- Remove the guard, and the invariant fails on the post state: ``error: could not show invariant `main_inv` on the `post` state``, at `#[inductive(tr_inc_a)]`; `5 verified, 1 errors`. Without it, one thread could count twice.
```rust
fields {
    #[sharding(variable)] pub counter: int,
    #[sharding(variable)] pub inc_a: bool,
    #[sharding(variable)] pub inc_b: bool,
}
#[invariant]
pub fn main_inv(&self) -> bool {
    self.counter == (if self.inc_a { 1 as int } else { 0 }) + (if self.inc_b { 1 as int } else { 0 })
}
transition!{
    tr_inc_a() {
        require(!pre.inc_a);
        update counter = pre.counter + 1;
        update inc_a = true;
    }
}
```

*Voiceover (recorded, F19, 41.1 s; cues s1 11.7 · s2 34.7):*
> Here's plain Rust: two threads each add one to a shared atomic, then main asserts it's two. It runs, and passes. But that's a test, not a proof. {s1} With VerusSync, you write the protocol down as a little state machine. The shared state: a counter, and a flag per thread. The rule every step must keep: the counter equals the number of flags that are set. And the allowed steps: thread A's step requires its flag unset, adds one, and sets the flag. Verus checks every step keeps the rule. {s2} Remove the guard, and the invariant fails on the post state. Without it, one thread could count twice.

*Animation, slide S7-1 · A protocol on paper*
- Opening: the two lanes and `assert!(val == 2)`. On "runs" (7.4 s) a faint tree of the possible interleavings of the two threads' steps fans out (*illustration*), and one path through it lights up; on "test" (9.7 s) the rest of the tree stays dim: *one run, not every run*.
- {s1} (11.7 s): on "machine" (15.0 s) a state diagram draws, each state a tuple *(counter, inc_a, inc_b)* (*illustration*, drawn from the invariant and the transitions): (0, F, F) to (1, T, F) and (1, F, T), then to (2, T, T). The `fields` excerpt lights on "counter" (17.4 s) and "flag" (18.2 s). On "rule" (20.0 s) the invariant appears, and each state gets a small check in turn. On "requires" (27.8 s) the edges labelled `tr_inc_a` light with their three lines. On "checks" (32.6 s) every edge flashes once, in order.
- {s2} (34.7 s): on "Remove" (34.7 s) `require(!pre.inc_a)` is struck, and a new edge draws from (1, T, F) through `tr_inc_a` again, to (2, T, F); on "fails" (36.7 s) that state's check turns to a cross, *2 ≠ one flag set*, with the real message below. On "twice" (40.4 s) the new edge pulses twice.

**S7.2: The protocol, handed out as keys**
- The state machine is tokenized: each field becomes a token of its own. `X::Instance::initialize()` hands out three: the `counter` token goes into the atomic's invariant, and each thread gets its own flag.
- In each thread, one `atomic_with_ghost!` step does the real `fetch_add(1)` and, in the same step, the ghost transition: the flag flips to true and the counter goes up by one.
- When the threads are joined they hand their tokens back; `finalize` takes all three and gives the total: `x == 2`. Leave out `finalize`, and `assertion failed` under `x == 2`. The tokens carry the fact.
```rust
atomic_with_ghost!(&globals.atomic => fetch_add(1);
    ghost c => {
        …
        globals.instance.borrow().tr_inc_a(&mut c, &mut token);
    }
);
```

*Voiceover (recorded, F20, 39.9 s; cues s1 12.4 · s2 23.4 · s3 31.3):*
> The state machine is tokenized: each field becomes a token of its own. Initialize hands out three. The counter token goes into the atomic's invariant, and each thread gets its own flag. {s1} In each thread, one atomic_with_ghost step does the real fetch_add and, in the same step, the ghost transition: the flag flips to true, and the counter goes up by one. {s2} When the threads are joined, they hand their tokens back. finalize takes all three, and gives you the total: x is two. {s3} Leave out finalize, and the assert fails. The tokens carry the fact. Each thread holds the key to its own part of the protocol.

*Animation, slide S7-2 · The protocol, handed out as keys*
- On "tokenized" (1.1 s) the tuple (0, F, F) from S7-1 is issued field by field as three key cards, each sliding out of a bank's card slot: *counter*, *inc_a*, *inc_b*. On "three" (6.2 s) they lift off; on "invariant" (9.1 s) *counter* flies into the atomic's gold-edged strongbox; on "flag" (11.4 s) *inc_a* and *inc_b* drop into their thread lanes.
- {s1} (12.4 s): on "same" (17.3 s) a lane's step is drawn as two layers, the real `fetch_add(1)` in blue and the ghost `tr_inc_a` in teal, riveted together so they move as one. On "flips" (20.2 s) *inc_a* turns over (a CSS 3D card flip, the video's only one) from *false* to *true*; on "one" (22.6 s) the *counter* card's face ticks 0 ⇒ 1, then lane 2 does the same, 1 ⇒ 2.
- {s2} (23.4 s): on "joined" (24.1 s) the two lanes zip into one and the cards come back on "back" (25.7 s). On "finalize" (26.6 s) a small vault door with three keyholes appears, and the three cards go in and turn together; the door opens on (2, T, T), and on "two" (30.5 s) `x == 2` ✓.
- {s3} (31.3 s): on "Leave" (31.3 s) the three cards stay in their lanes and the three-keyhole door stays shut; on "fails" (33.3 s) the message line under `x == 2`. On "fact" (35.6 s) the shut door is outlined: the total is behind it.

---

## S8. Logical atomicity (~2.3 min) *[pp. 251–254]*

**S8.1: The gap**
- A classic lock-free `increment` in plain Rust: load the value, then try a compare-exchange from old to old plus one, again and again until it succeeds, and return the old value. And `reset`, which stores 0.
- One call of `increment` is several atomic steps, with other threads acting in between; yet from outside it behaves like one atomic `+1`.
- Verified the ordinary way, holding the counter's token the whole time (`increment_plain` with `Tracked<&mut PermissionU64>`), it's fine. But if that token is shared in an atomic invariant, you can't call it inside the block: `open_atomic_invariant cannot contain non-atomic operations`, `non-atomic here` under the call.
- We need `increment` to promise that only one of its steps matters: logical atomicity. Amber tag: *experimental feature*.
```rust
fn increment(var: &AtomicU64) -> u64 {
    let mut curr = var.load(SeqCst);
    loop {
        match var.compare_exchange_weak(curr, curr + 1, SeqCst, SeqCst) {
            Ok(_) => return curr,
            Err(new) => curr = new,
        }
    }
}
```

*Voiceover (recorded, F21, 46.2 s; cues s1 17.4 · s2 26.3):*
> One gap is left. Here's a classic lock-free increment in plain Rust. Load the value, then try a compare-exchange from old to old plus one, again and again until it succeeds, and return the old value. And reset, which stores zero. {s1} One call of increment is several atomic steps, with other threads acting in between. Yet from outside it behaves like one atomic plus one. {s2} Verified the ordinary way, holding the counter's token the whole time, it's fine. But if that token is shared in an atomic invariant, you can't call it inside the block: non-atomic here. We need increment to promise that only one of its steps matters. That's logical atomicity. It's marked experimental.

*Animation, slide S8-1 · The gap*
- On "again" (10.5 s) a loop arrow curls round the `compare_exchange_weak` line, and on the second "again" (11.1 s) it spins once more.
- {s1} (17.4 s): the one-call timeline draws (recurring element 3, its first appearance): ticks `load`, `cmpxchg ✗`, `cmpxchg ✗`, `cmpxchg ✓` on "several" (18.7 s). On "other" (20.5 s) two thin lanes of other threads appear below and poke the value between the ticks. On "outside" (23.1 s) the camera pulls back until the four ticks merge into a single tick, labelled *+1* on "one" (25.4 s).
- {s2} (26.3 s): the camera comes back in. On "holding" (28.1 s) the key card is drawn as a bar stretched along the whole call, from `load` to `✓`; on "fine" (30.5 s) a check. On "atomic" (33.0 s) the gold-edged strongbox appears, its door opening only one tick wide; on "inside" (35.3 s) the bar is pushed at the opening and jams; on "non-atomic" (36.7 s) the message line.
- On "experimental" (45.1 s) the amber tag *experimental feature* settles top-left under the title, where it stays through S10.

**S8.2: The linearization point**
- Step one of the proof: find the moment the change happens. For `increment`, it's the compare-exchange that succeeds: the linearization point. Every step before it only looked.
- Four moments: the function's precondition at entry; the atomic precondition just before the linearization point; the atomic postcondition just after; the function's postcondition at return. The ordinary contract talks about entry and return; the atomic contract about the instant the change happens.
- `reset` has only one step, so it's atomic for real: mark it `#[verifier::atomic]` (`fn reset_physical(var: &PAtomicU64, Tracked(perm): Tracked<&mut PermissionU64>)`, `3 verified, 0 errors`).

*Voiceover (recorded, F22, 41.0 s; cues s1 4.3 · s2 12.8 · s3 34.6):*
> Step one of the proof: find the moment the change happens. {s1} For increment, it's the compare-exchange that succeeds: the linearization point. Every step before it only looked. {s2} Now there are four moments. The function's precondition, at entry. The atomic precondition, just before the linearization point. The atomic postcondition, just after. And the function's postcondition, at return. The ordinary contract talks about entry and return. The atomic contract talks about the instant the change happens. {s3} reset has only one step, so it's atomic for real. Just mark it with the verifier atomic attribute.

*Animation, slide S8-2 · The linearization point*
- The timeline, larger, with *entry* and *return* ticks added. On "find" (1.8 s) a playhead sweeps along it from *entry*, pausing at each tick.
- {s1} (4.3 s): on "succeeds" (7.0 s) the playhead stops at `cmpxchg ✓` and leaves a vertical gold line; on "linearization" (8.2 s) its label. On "looked" (11.8 s) the earlier ticks each turn into a small open eye.
- {s2} (12.8 s): four flags are planted on their words: lilac *function pre* at entry on "function's" (14.9 s), gold *atomic pre* just before the line on "atomic" (17.5 s), gold *atomic post* just after on "atomic" (21.6 s), lilac *function post* at return on "function's" (24.2 s). On "ordinary" (27.2 s) a wide lilac bracket spans entry to return; on "atomic" (30.7 s) a gold bracket closes like pincers on the two inner flags until they almost touch the gold line.
- {s3} (34.6 s): on "reset" (34.6 s) a second, short timeline below: one tick, `store 0`, where all four flags stand at the same point. On "verifier" (39.2 s) the teal chip `#[verifier::atomic]` lands on `fn reset_physical(…)`.

**S8.3: The atomic update**
- How does a function make that promise? With a tracked ghost object called an atomic update; think of it as a sealed envelope. The caller builds it and passes it in. Inside is the key to the shared state, here the `PermissionU64`. The function may open it only around one atomic step.
- At the first load and at each failed compare-exchange, it opens the envelope, looks at the key, and seals it again unchanged: an abort, and the envelope comes back.
- At the linearization point it uses the key for its one real step and seals the result in: a commit, and the envelope is gone.
- An envelope can even go to another thread through an atomic invariant, to be committed there on your behalf: helping (`examples/helping.rs`, `11 verified`; caption only).

*Voiceover (recorded, F23, 47.8 s; cues s1 8.6 · s2 20.2 · s3 31.4 · s4 40.4):*
> How does a function make that promise? With a tracked ghost object called an atomic update. Think of it as a sealed envelope. {s1} The caller builds it and passes it in. Inside is the key to the shared state, here the PermissionU64. The function may open it only around one atomic step. {s2} At the first load, and at each failed compare-exchange, it opens the envelope, looks at the key, and seals it again, unchanged. That's an abort, and the envelope comes back. {s3} At the linearization point, it uses the key for its one real step, and seals the result in. That's a commit, and the envelope is gone. {s4} An envelope can even go to another thread through an atomic invariant, to be committed there on your behalf. That's called helping.

*Animation, slide S8-3 · The atomic update*
- On "envelope" (7.5 s) a sealed teal envelope (recurring element 4, its first appearance) appears in the caller's hand, labelled *atomic update*.
- {s1} (8.6 s): on "passes" (9.9 s) it slides across into `increment`; on "key" (12.2 s) it turns translucent for a moment and shows the key card *PermissionU64* inside. On "around" (18.1 s) a bracket one tick wide appears over the timeline: where it may be opened.
- {s2} (20.2 s): the envelope rides the playhead along the timeline. At the tick on "load" (20.8 s) and at each tick on "failed" (21.9 s) the flap lifts, the key is glanced at, and the flap reseals on "seals" (26.2 s), the key unchanged; on "abort" (28.8 s) those ticks get a grey ↺, and on "back" (30.6 s) the envelope is back in the function's hand.
- {s3} (31.4 s): on "linearization" (31.7 s), at the ✓ tick, the key comes out and its value turns over; on "seals" (35.8 s) the result goes in; on "commit" (38.0 s) the envelope folds itself flat into the gold line, and on "gone" (39.6 s) it has vanished.
- {s4} (40.4 s): on "another" (41.8 s) a second, small envelope travels a dotted path from this lane through a gold-edged strongbox into another thread's lane; on "helping" (47.0 s) the word *helping* labels the path.

---

## S9. Writing a logically atomic function (~3.3 min) *[pp. 255–262]*

**S9.1: reset, logically atomic**
- Beside `reset`'s signature sits an `atomically` block: a second contract. Its input `perm` and output `commit` are the key going in and coming out; the atomic `ensures` says the key comes out holding 0.
- The body opens the atomic update with `try_open_atomic_update!`: the key comes out, it stores 0, and the key goes back in, wrapped in `Commit`. Verified. The masks, `any` and `none`, are the most general choice.
- Three ways to get it wrong: never open it (`cannot show atomic update resolves at end of function`, `unresolved atomic update`: it must reach its linearization point before it returns); store 1 (`cannot show atomic postcondition holds at end of block`); open it twice (``error[E0382]: use of moved value: `atomic_update` ``: the atomic update is tracked too, and once committed it's gone).
```rust
fn reset(var: &PAtomicU64)
    atomically (atomic_update) {
        (perm: PermissionU64) -> (commit: Commit<PermissionU64>),
        requires
            perm@.patomic == var.id(),
        ensures
            commit@@.patomic == perm@.patomic,
            commit@@.value == 0,
        outer_mask any,
        inner_mask none,
    },
{
    try_open_atomic_update!(atomic_update, mut perm => {
        var.store(Tracked(&mut perm), 0);
        Tracked(Commit(perm))
    });
}
```

*Voiceover (recorded, F24, 56.6 s; cues s1 19.2 · s2 34.6 · s3 44.4 · s4 49.0):*
> Here's reset, written with logical atomicity. Beside its signature sits an atomically block: a second contract. Its input, perm, and output, commit, are the key going in and coming out. The atomic ensures says the key comes out holding zero. {s1} The body opens the atomic update with try_open_atomic_update: the key comes out, it stores zero, and the key goes back in, wrapped in Commit. Verified. The masks, any and none, are the most general choice. {s2} Three ways to get it wrong. Never open it, and the atomic update doesn't resolve: the function must reach its linearization point before it returns. {s3} Store one instead of zero, and the atomic postcondition fails. {s4} Open it twice, and it's use of moved value. The atomic update is tracked too. Once committed, it's gone.

*Animation, slide S9-1 · reset, logically atomic*
- On "atomically" (6.0 s) a gold-edged second card docks under `reset`'s ordinary contract card. On "input" (9.4 s) a port opens on its top edge, labelled `perm: PermissionU64`; on "output" (11.0 s) a port on its bottom edge, `commit: Commit<PermissionU64>`; on "zero" (18.2 s) the line `commit@@.value == 0` lights.
- {s1} (19.2 s): on "opens" (19.7 s) the envelope's tear strip is pulled and the flap opens; on "key" (23.9 s) the key comes out through the top port; on "stores" (25.2 s) its face goes to 0; on "wrapped" (27.8 s) it slides into a sleeve marked `Commit` and out through the bottom port; on "Verified" (29.2 s) a check. On "masks" (30.6 s) two small gates show on the card's rim: the outer one open, *any*; the inner one shut, *none*.
- {s2} (34.6 s): on "Never" (36.7 s) the body empties. The playhead runs from entry to return along a short timeline where no gold line is ever drawn; on "resolve" (39.1 s) the empty place where it should be blinks, with the message line; on "returns" (43.4 s) the playhead arrives at return.
- {s3} (44.4 s): on "one" (44.8 s) the key comes out of the bottom port holding 1, and the card's `value == 0` line refuses it on "fails" (47.9 s), with the message line.
- {s4} (49.0 s): on "twice" (49.5 s) a second `try_open_atomic_update!` reaches for the envelope and finds its tear strip already gone; on "use" (50.5 s) the message line.

**S9.2: increment's promise**
- `increment`'s promise is richer, because it can abort: its output is a `Result`.
- `Err` is an abort: the key comes back exactly as it went in (`p@ == perm@`). Looked, didn't touch. `Ok` is a commit: the key comes back with the value one higher, wrapping at the top (`wrapping_add(1)`).
- The ordinary `ensures` says what it returns: the value the key held at the moment it committed (`out == perm@.value`). `Err` also carries an `OpenInvariantCredit`, handed back to the caller on every abort.
```rust
fn increment(var: &PAtomicU64) -> (out: u64)
    atomically (atomic_update) {
        (perm: PermissionU64)
            -> (res: Result<PermissionU64, (PermissionU64, OpenInvariantCredit)>),
        requires
            perm@.patomic == var.id(),
        ensures match res {
            Err((p, _)) => p@ == perm@,
            Ok(p) => p@.patomic == perm@.patomic
                  && p@.value == perm@.value.wrapping_add(1),
        },
        outer_mask any,
        inner_mask none,
    },
    ensures
        out == perm@.value,
```

*Voiceover (recorded, F25, 30.4 s; cues s1 6.1 · s2 12.6 · s3 18.5 · s4 24.9):*
> increment's promise is richer, because it can abort. Its output is a Result. {s1} Err is an abort: the key comes back exactly as it went in. Looked, didn't touch. {s2} Ok is a commit: the key comes back with the value one higher, wrapping at the top. {s3} And the ordinary ensures says what it returns: the value the key held at the moment it committed. {s4} Err also carries an OpenInvariantCredit, handed back to the caller on every abort.

*Animation, slide S9-2 · increment's promise*
- On "Result" (4.9 s) the key card is drawn as a passbook for the counter, and beside the gold card stands a passbook printer with two outcomes labelled on its slot: grey *Err · abort* and gold *Ok · commit*.
- {s1} (6.1 s): on "abort" (7.0 s) the passbook goes into the printer and comes back out with no new line printed; on "exactly" (8.9 s) its last page before and after are shown side by side, identical; on "Looked" (10.6 s) a small eye.
- {s2} (12.6 s): on "commit" (13.7 s) the passbook goes in again and the printer prints one new line; on "higher" (16.3 s) the line's balance is one higher than the line above; on "wrapping" (17.0 s) a small dial beside it shows the top value rolling over to 0.
- {s3} (18.5 s): on "ordinary" (18.7 s) the blue `ensures out == perm@.value` lights; on "moment" (23.3 s) the balance on the line just above the new one, the value at the moment of the commit, is copied onto the return arrow as `out`.
- {s4} (24.9 s): on "Open" (26.3 s) a gold coin, *OpenInvariantCredit*, comes out of the printer with the unprinted passbook on the abort side, and on "back" (28.4 s) reaches the caller's side.

**S9.3: increment's proof**
- The body first opens the atomic update for the initial load: it reads the value and returns `Err`, an abort, handing back the key and a credit. `tracked_unwrap_err` recovers the envelope.
- Then the loop: each lap opens the update around exactly one compare-exchange. If it succeeded, return `Ok`: commit. If it failed, return `Err`: abort, take the envelope back, and try again with the new value.
- So a call runs abort, abort, perhaps more, and finally one commit. Verified (`6 verified, 0 errors` for the whole example). The loop needs two attributes: `#[verifier::exec_allows_no_decreases_clause]` (it may retry forever) and `#[verifier::loop_isolation(false)]`.
```rust
let wrapped_au = try_open_atomic_update!(au, perm => {
    curr = var.load(Tracked(&perm));
    Tracked(Err((perm, credit)))
});
proof { au = wrapped_au.get().tracked_unwrap_err() };

loop invariant au == atomic_update {
    …
    let maybe_au = try_open_atomic_update!(au, mut perm => {
        res = var.compare_exchange_weak(Tracked(&mut perm), curr, next);
        Tracked(match res { Ok(_) => Ok(perm), Err(_) => Err((perm, credit)) })
    });
    match res {
        Ok(_) => return curr,
        Err(new) => { proof { au = maybe_au.get().tracked_unwrap_err() }; curr = new; },
    }
}
```

*Voiceover (recorded, F26, 45.6 s; cues s1 14.1 · s2 29.4):*
> Here's the proof. The body first opens the atomic update for the initial load. It reads the value, and returns Err: an abort, handing back the key and a credit. tracked_unwrap_err recovers the envelope. {s1} Then the loop. Each lap opens the update around exactly one compare-exchange. If it succeeded, return Ok: commit. If it failed, return Err: abort, take the envelope back, and try again with the new value. {s2} So a call runs abort, abort, perhaps more, and finally one commit. Verified. The loop needs two attributes: one allows it to run without a decreases clause, since it may retry forever, and one turns off loop isolation.

*Animation, slide S9-3 · increment's proof*
- Top panel: on "load" (4.4 s) the envelope opens over the `load` line; on "Error" (7.2 s) it comes back slipped into a sleeve marked `Err`, with the key and a coin; on "tracked" (11.0 s) the sleeve slides off, and on "envelope" (13.0 s) the envelope is in hand again.
- {s1} (14.1 s): on "loop" (14.6 s) the loop body is drawn as a circular track, and a marker carries the envelope round it, passing one gate per lap on "compare-exchange" (18.2 s). On "succeeded" (20.0 s) the gate is gold and the marker leaves the track on "return" (21.0 s). Then the other case: on "failed" (23.4 s) the gate is grey, the envelope comes back, `curr` takes the new value on "new" (28.3 s), and the marker goes round again.
- {s2} (29.4 s): the laps unroll onto the one-call timeline: ↺ on "abort" (30.4 s), ↺ on "abort" (31.4 s), a faint ↺… on "more" (32.4 s), a gold ✓ on "commit" (34.2 s); on "Verified" (35.0 s) a check.
- Two tags hang on the track: on "decreases" (40.1 s) *no decreases clause*, while a lap counter beside it shows ∞ on "forever" (42.3 s); on "isolation" (44.6 s) *loop_isolation(false)*.

**S9.4: Your turn: one try** *(pause 3)*
- An `increment` that skips the loop: the initial load and abort, as before; then one compare-exchange, and a commit whatever happened.
- *This version tries the compare-exchange once and commits. Does it verify?* *[countdown ring, 4 s]*
- Reveal: no, two errors. `cannot show atomic postcondition holds at end of block` over the second open; `postcondition not satisfied` under `out == perm@.value`; `5 verified, 1 errors`.
```rust
{
    …
    let wrapped_au = try_open_atomic_update!(au, perm => {
        curr = var.load(Tracked(&perm));
        Tracked(Err((perm, credit)))
    });
    proof { au = wrapped_au.get().tracked_unwrap_err() };

    // one try, no retry loop
    let next = curr.wrapping_add(1);
    let res;
    try_open_atomic_update!(au, mut perm => {
        res = var.compare_exchange_weak(Tracked(&mut perm), curr, next);
        Tracked(Ok(perm))     // commit, whatever happened
    });
    curr
}
```

*Voiceover (recorded, F27, 27.8 s; cues s1 11.8 · s2 16.8; gap 12.8–16.8):*
> Your turn. Here's an increment that skips the loop. It does the initial load and aborts, as before. Then it tries the compare-exchange once, and commits, whatever happened. {s1} Does it verify? `<gap 4>` {s2} No. Two errors. The atomic postcondition fails at the end of the second block. And the function's own postcondition, out equals the value, fails too.

*Animation, slide S9-4 · Your turn: one try*
- On "skips" (2.2 s) the circular track from S9-3 (callback) snaps at one point and straightens into a single segment.
- On "aborts" (5.0 s) the first open shows its grey ↺ as before. On "once" (9.0 s) a single gate stands on the straight segment; on "commits" (9.7 s) the envelope is sealed gold after it, and on "whatever" (10.6 s) both exits of the gate, ✓ and ✗, are drawn feeding into that same seal.
- {s1} (11.8 s): the gold question appears at the right, clear of the corner; on "verify" (12.1 s) the countdown ring appears top-right (the amber tag stays top-left). During the gap only the ring moves.
- {s2} (16.8 s): on "No" (16.8 s) nothing moves but the terminal; then two red marks land: on "atomic" (19.2 s) over the second open, with its message; on "function's" (23.2 s) under `out == perm@.value`, with its message.

**S9.5: Why one try fails**
- Split the one try in two. If the compare-exchange succeeds, the value goes from 3 to 4, and the commit's promise, one higher, holds.
- If another thread got in first: we loaded 6, the other thread made it 7, our compare-exchange fails, and the value stays 7. Committing claims it's now 8. It isn't. Committing is a claim that this was the step; when it wasn't, abort and try again, and that's the loop.
- Commit on success and abort on failure, but with no loop: the atomic update never resolves (`cannot show atomic update resolves at end of function`, `unresolved atomic update`; `5 verified, 1 errors`). Abort, and you still owe a commit.

*Voiceover (recorded, F28, 39.4 s; cues s1 10.1 · s2 30.7):*
> Split the one try in two. If the compare-exchange succeeds, the value goes from three to four, and the commit's promise, one higher, holds. {s1} But suppose another thread got in first. We loaded six, the other thread made it seven, so our compare-exchange fails, and the value stays seven. Committing claims it's now eight. It isn't. Committing is a claim that this was the step. When it wasn't, you have to abort and try again, and that's the loop. {s2} Commit on success and abort on failure, but with no loop, and the atomic update never resolves. Abort, and you still owe a commit.

*Animation, slide S9-5 · Why one try fails*
- On "Split" (0.0 s) the straight segment from S9-4 divides lengthwise into two lanes by "two" (1.4 s). Top lane: on "succeeds" (3.6 s) `cmpxchg(3, 4) ✓`; on "four" (6.3 s) *value: 4*; on "holds" (8.9 s) the commit's claim tag, *value == 3 + 1*, hangs on the 4 and fits.
- {s1} (10.1 s): bottom lane. On "loaded" (13.0 s) *load: 6*; on "seven" (15.2 s) another thread's arrow cuts in, 6 ⇒ 7; on "fails" (17.4 s) `cmpxchg(6, 7) ✗`, *value: 7*. On "eight" (21.4 s) the claim tag *value == 8* is hung on the 7; on "isn't" (22.3 s) it slips off and falls. On "loop" (29.9 s) the bottom lane bends back on itself into the lap track (callback to S9-3).
- {s2} (30.7 s): on "Commit" (30.7 s) the lap is cut again: commit on ✓, abort on ✗, no way round. After the ↺ the envelope reaches the closing brace still in the function's hand; on "resolves" (36.0 s) the message line; on "owe" (38.4 s) a day-end ledger beside it closes its books with this call's line still marked *commit: pending*, and the totals refuse to balance.

---

## S10. Calling a logically atomic function (~2.0 min) *[pp. 263–266]*

**S10.1: Owning the key outright**
- The caller's side, with a caller that owns the key outright. To call `reset`, write `reset(&var) atomically |update| { … }`. The block builds the atomic update, and `update` stands for the moment the library opens it: the key goes in, and `Commit::get` hands it back, holding 0.
- `increment` can abort, so its call is an `atomically loop`. Each abort hands the key back unchanged, which is what the loop invariant says (`perm.points_to(3)`); the commit hands it back holding 4, and the caller breaks out. `prev == 3`, `perm.points_to(4)`.
- Drop the loop: `error: cannot show atomic update was committed`, with `= help: if the atomic update has an abort case, please use \`atomically loop\` instead` (and `assertion failed` under `prev == 3`).
```rust
let (var, Tracked(mut perm)) = PAtomicU64::new(3);
reset(&var) atomically |update| {
    perm = Commit::get(update(perm));
};
assert(perm.is_for(var));
assert(perm.points_to(0));
```
and
```rust
let (var, Tracked(mut perm)) = PAtomicU64::new(3);
let prev = increment(&var) atomically loop |update|
    invariant
        perm.is_for(var),
        perm.points_to(3),
{
    match update(perm) {
        Err((p, _)) => perm = p,
        Ok(p) => { perm = p; break }
    }
};
assert(prev == 3);
assert(perm.is_for(var));
assert(perm.points_to(4));
```

*Voiceover (recorded, F29, 42.7 s; cues s1 4.4 · s2 20.9 · s3 33.8):*
> Now the caller's side, with a caller that owns the key outright. {s1} To call reset, you write reset of var, atomically, and a block with an update function. The block builds the atomic update, and update stands for the moment the library opens it. The key goes in, and Commit's get hands it back, holding zero. {s2} increment can abort, so its call is an atomically loop. Each abort hands the key back unchanged, which is what the loop invariant says. The commit hands it back holding four, and the caller breaks out. {s3} Drop the loop, and Verus cannot show the atomic update was committed. As its help line says: if the update can abort, use atomically loop.

*Animation, slide S10-1 · Owning the key outright*
- On "outright" (3.4 s) the caller holds the key card *perm · holds 3* in an open hand, no case.
- {s1} (4.4 s): on "block" (8.9 s) the outline of the `atomically |update| { … }` block lifts off the code; on "builds" (11.4 s) it folds along two creases into an envelope (a CSS 3D fold, the video's only one); on "update" (13.3 s) `update(perm)` becomes a slot in its face. On "in" (17.0 s) the key goes into the slot; on "get" (18.2 s) it comes back out through `Commit::get`, holding 0 on "zero" (20.0 s), and `assert(perm.points_to(0))` gets a check.
- {s2} (20.9 s): the `increment` client. On "loop" (24.0 s) a return loop is drawn round the folded envelope. On "abort" (25.1 s) the key goes round it and comes back unchanged, past a checkpoint flag that reads `perm.points_to(3)` on "invariant" (28.3 s); on "four" (31.4 s) it comes out holding 4, and on "breaks" (32.7 s) the loop line snaps open at `break`.
- {s3} (33.8 s): on "Drop" (33.8 s) the loop line is erased; on "committed" (37.0 s) the message line; on "help" (38.3 s) the help line types out in grey.

**S10.2: The key in a shared case**
- Now the key is shared: the counter's token lives in an atomic invariant whose rule only says it's the token for this variable (`UserInv`: `perm.id() == id`).
- Inside the `atomically loop`, the caller opens the invariant around exactly one thing: `update`, the library's step. On an abort it keeps the credit handed back, for the next lap; on a commit there's no spare, and the loop breaks. Verified.
- Before, the case couldn't stay open across four steps. Now it opens for one step at a time, and only the step that commits changes anything.
```rust
let (var, Tracked(perm)) = PAtomicU64::new(6);
let tracked inv = AtomicInvariant::<int, PermissionU64, UserInv>::new(
    perm.id(), perm, 235
);
let tracked mut credit = vstd::invariant::create_open_invariant_credit();
increment(&var) atomically loop |update| {
    let tracked mut spare = None;
    open_atomic_invariant!(credit => &inv => perm => {
        let tracked res = update(perm);
        match res {
            Ok(p) => perm = p,
            Err((p, c)) => { perm = p; spare = Some(c); }
        }
    });
    match spare {
        None => break,
        Some(c) => credit = c,
    }
};
```

*Voiceover (recorded, F30, 35.0 s; cues s1 8.9 · s2 24.8):*
> Now the key is shared. The counter's token lives in an atomic invariant, whose rule only says it's the token for this variable. {s1} Inside the atomically loop, the caller opens the invariant around exactly one thing: update, the library's step. On an abort, it keeps the credit handed back, for the next lap; on a commit, there's no spare, and the loop breaks. {s2} Verified. Before, the case couldn't stay open across four steps. Now it opens for one step at a time, and only the step that commits changes anything.

*Animation, slide S10-2 · The key in a shared case*
- On "atomic" (3.7 s) the gold-edged strongbox holds the counter's key; on "variable" (7.8 s) its rule is engraved on the nameplate: `perm.id() == id`.
- {s1} (8.9 s): on "opens" (11.4 s) the strongbox's door becomes a revolving door with a single compartment (a CSS 3D door, the video's only one); on "thing" (13.8 s) it turns once with only `update(perm)` inside, and the gold line of the linearization point passes through it on "step" (16.2 s). On "abort" (17.4 s) a coin drops back into the caller's pocket, marked `spare`, and on "lap" (20.3 s) is carried to the next turn; on "commit" (21.5 s) the pocket stays empty, and on "breaks" (23.8 s) the loop exits.
- {s2} (24.8 s): on "Verified" (24.8 s) a check. On "Before" (26.1 s) the long key bar from S8-1 reappears beside it, small, jammed at the one-tick opening with its red `non-atomic here` (callback). On "Now" (29.7 s) the bar is cut into its four ticks, and they go through the revolving door one per turn; on "commits" (33.3 s) only the gold one changes the value.

**S10.3: Paying to open**
- The `atomically` block is proof code, and opening an invariant in proof code costs a credit, a coin.
- For `reset`, the caller buys one coin before the call (`let tracked mut credit = vstd::invariant::create_open_invariant_credit();`) and spends it once.
- `increment`'s loop might go round forever, so you can't mint coins inside it: `error: creating an invariant credit in potentially-unbounded ghost code`, with ``in this `atomically` block with a loop`` under `loop`.
- Instead every abort pays a coin back, the second half of `increment`'s `Err` (`Err((p, c)) => { perm = p; spare = Some(c); }` … `Some(c) => credit = c,`), and that coin funds the next lap. Ignore it, and the next lap has nothing to pay with: ``error[E0382]: use of moved value: `credit` ``, `value moved here, in previous iteration of loop`. That's what the credit in `Err` was for: a refund.

*Voiceover (recorded, F31, 40.6 s; cues s1 9.7 · s2 14.7 · s3 23.8 · s4 31.6):*
> One last detail. The atomically block is proof code, and opening an invariant in proof code costs a credit. Think of it as a coin. {s1} For reset, the caller buys one coin before the call, and spends it once. {s2} increment's loop might go round forever, so you can't mint coins inside it: creating an invariant credit in potentially unbounded ghost code. {s3} Instead, every abort pays a coin back, the second half of increment's Err, and that coin funds the next lap. {s4} Ignore it, and the next lap has nothing to pay with: use of moved value, credit. That's what the credit in Err was for: a refund.

*Animation, slide S10-3 · Paying to open*
- On "credit" (6.7 s) the gold-edged strongbox grows a coin slot; on "coin" (8.6 s) a coin appears beside it.
- {s1} (9.7 s): on "buys" (11.0 s) a coin is minted from the `create_open_invariant_credit()` line, before the call; on "spends" (13.2 s) it drops into the slot and the box opens once.
- {s2} (14.7 s): on "mint" (17.6 s) a small coin press appears inside the loop's track; on "creating" (19.4 s) it is struck through in red, with the message line.
- {s3} (23.8 s): on "pays" (25.4 s), at each abort, a coin comes back along the grey `Err` branch (callback to S9-2); on "funds" (29.8 s) it rolls round the loop to the slot of the next lap: one coin, going round.
- {s4} (31.6 s): on "Ignore" (31.6 s) the returning coin rolls off the edge instead; on "nothing" (33.3 s) the next lap reaches the slot with an empty hand; on "use" (34.6 s) the message line. On "refund" (39.8 s) the word *refund* appears on the coin's path.

---

## S11. Outro (~0.8 min) *[no source pages]*

**S11.1: Ownership you can't see**
- A cell is its identity: through a shared reference, its contents may be anything its invariant allows (`InvCell`).
- The data and the right to touch it travel separately: a `PCell` or `PPtr` is an address; a tracked `PointsTo` token holds the permission and the contents.
- Share a key by locking it in an invariant: local for one thread, atomic for many, opened for one atomic step; VerusSync splits a whole protocol into keys. Logical atomicity: many steps promise one linearization point, through an atomic update that commits once.
- Closing line: an invariant on what a data structure may hold is the heart of verifying one, whether it's a cell or a whole search tree. End card: *Ownership You Can't See*. No series line.

*Voiceover (recorded, F32, 47.5 s; cues s1 1.0 · s2 8.1 · s3 19.4 · s4 32.0 · s5 39.9):*
> To sum up. {s1} A cell is its identity. Through a shared reference, its contents may be anything its invariant allows. {s2} The data and the right to touch it travel separately. A PCell or PPtr is an address; a tracked PointsTo token holds the permission and the contents. {s3} Share a key by locking it in an invariant: local for one thread, atomic for many, opened for one atomic step. VerusSync splits a whole protocol into keys. {s4} And with logical atomicity, many steps promise one linearization point, through an atomic update that commits once. {s5} An invariant on what a data structure may hold is the heart of verifying one, whether it's a cell or a whole search tree.

*Animation, slide S11-1 · Ownership you can't see*
- An empty key ring hangs in the centre; each recap line hangs one of the video's objects on it as it is said.
- {s1} (1.0 s): on "identity" (2.2 s) the vault door's plate *#1*, with its engraved rule, hangs on the ring as a tag (callback to S3-1); recap line 1 builds beside it (lilac).
- {s2} (8.1 s): on "separately" (10.9 s) a small token: two arrows and one key card; line 2 (teal). {s3} (19.4 s): on "locking" (20.9 s) a small gold-edged strongbox; line 3; on "keys" (31.0 s) three tiny key cards clip onto it.
- {s4} (32.0 s): on "logical" (32.4 s) a small envelope; on "once" (39.0 s) it folds flat into a short gold line; line 4 (gold).
- {s5} (39.9 s): on "invariant" (40.1 s) the ring turns until the engraved rule faces front; on "hold" (42.2 s) the engraving is lit once along its length. The ring settles and the end card's title fades in under it.

---

## Appendix A: Facts and corrections

1. **The cold open's plain Rust** (`00_plain_uaf.rs`, rustc 1.98.1): compiles with no warning; the release build prints `17 0`, the debug build `17 2`. The garbage differs by build; the video claims nothing beyond these two runs.
2. **Ghost-token misuse is a borrow error.** ``error[E0382]: borrow of moved value: `perm` `` / `use of moved value` on a `PointsTo`, which doesn't exist at run time. Like every borrow error it stops before the solver: no results line; rustc's `For more information …` line is cut. Using the wrong token, or a token in the wrong state, is `precondition not satisfied`, with its `failed precondition` note pointing into `vstd/cell/…` or `vstd/simple_pptr.rs` (shown as one line or not at all).
3. **Message trimming.** On screen: the error line, the caret line(s), any `failed …` / `at …` / `help:` label line, and the results line. No `note: verifying root module`; `error: aborting due to N previous error(s)` cut.
4. **Rust's own `Cell` is not supported in `verus!`** (`15_std_cell.rs`): `` error: `core::cell::Cell` is not supported (note: you may be able to add a Verus specification to this type with the `external_type_specification` attribute) ``, then one each for `new`, `set`, `get`. S2.1 shows `Cell` only in a plain-Rust panel and says so in a grey caption.
5. **Cell identity** (`12_pcell_equality.rs`, with `PCell`): `assert(a == a)` verifies; after a write, `assert(a == a_before)` verifies and `perm_a.value() == 13`; two cells made with `PCell::new(5u64)` give `assertion failed` under `a == b`; `1 verified, 1 errors`. The source writes `===` for spec equality; `==` in `assert` means the same here and is what the screen uses.
6. **Deprecated paths.** The source links `InvCell` and `PCell` at `vstd::cell::…`; in this `vstd` those top-level types are deprecated (`16_old_pcell_deprecated.rs` warns: use `vstd::cell::pcell::PCell` or `vstd::cell::pcell_maybe_uninit::PCell`). Screen code uses `vstd::cell::invcell::InvCell` and `vstd::cell::pcell::PCell`.
7. **`InvCell` and the memo.** `01_invcell_memo.rs` (the source's file): `2 verified`; with a client, `3 verified`, and compiled it prints `2` twice. The screen variant with `match cell.get()` (`sb_memo_compact.rs`): `3 verified, 0 errors`. Pause 1 (`02_invcell_read_after_write.rs`): `assertion failed`, `0 verified, 1 errors`; with `assert(y == 5 || y == 13)`: `1 verified`. `cell.set(7)` and `new(7, …)`: `precondition not satisfied`. The memo's rule weakened to `Some(i) => true` (`04`): `postcondition not satisfied`, `failed this postcondition` under `res == result_of_computation()`, `at the end of the function body`; storing `Some(i + 1)`: `precondition not satisfied` at `cell.replace(…)`.
8. **An `InvCell` stays on one thread** (`05_invcell_threads.rs`): `` error[E0277]: `LocalInvariant<…>` cannot be shared between threads safely ``. Not shown; it supports S6.2's line about local invariants.
9. **`PCell`** (`10_pcell_ok.rs`): `1 verified`. Wrong token (`11`): `precondition not satisfied`. Duplicating (`14`): ``error[E0382]: use of moved value: `perm` `` (`vstd::cell::pcell::PointsTo<u64>` is not `Copy`). Ghost copy (`13`): `assert(g.value() == 5)` verifies, `cell.read(Tracked(&g))` is `error: expression has mode spec, expected mode proof` under `&g`.
10. **`PCell`'s trusted core.** `PCell`'s primitive operations are `external_body`; the deck names four (`new · borrow · borrow_mut · into_inner`) and the recorded voiceover says "four primitive functions". The read/write/replace layer and `InvCell` are verified on top. `PCell` is `Send` and `Sync`; the token's marker traits are what matter. Taken from `vstd/cell/pcell.rs` as read for the deck, not re-counted here.
11. **`PPtr`** (`20_pptr_ok.rs`): `1 verified`. The `vstd` docs wrap their example in `unsafe { … }`; it isn't needed (no check file uses it). `free` with the value still in (`21b`) and `read` straight after `empty()` (`23`): `precondition not satisfied`. Pause 2 (`24_pptr_copy.rs`): E0382 as in S5.2. Double free (`25`): `use of moved value`; mixed tokens (`22`): `precondition not satisfied`. `PPtr` is now implemented and verified on top of `vstd::raw_ptr`; `raw_ptr` is named in one caption only.
12. **Invariants.** `even_cell.rs` (`30`): `2 verified`. Atomic invariant, one `store(…, 4)` (`31`): `3 verified`. `store 3` (`33`): `cannot show invariant holds at end of block`, caret under the whole block; `1 verified, 1 errors`. Two stores (`32b`): `open_atomic_invariant cannot contain more than one atomic operation`, no results line. A load and an exec call (`32`): `open_atomic_invariant cannot contain non-atomic operations`, `non-atomic here`. Two threads (`35`): `2 verified` (2^64 is even, so wrapping is fine). The same with `LocalInvariant` (`35b`): E0277, caret under the closure passed to `spawn`.
13. **VerusSync.** Plain Rust (`37`): runs, the `assert!(val == 2)` passes. The example (`36`): `6 verified`, plus rustc's `module \`X\` should have a snake case name` warning (hidden). Without `require(!pre.inc_a)` (`36b`): ``could not show invariant `main_inv` on the `post` state``, at `#[inductive(tr_inc_a)]`; `5 verified, 1 errors`. Without `finalize` (`36c`): `assertion failed` under `x == 2`. Only the fields, the invariant and one transition go on screen.
14. **Logical atomicity is experimental** in the source; the amber tag says so on every slide of S8–S10. The plain-Rust `increment` (`38`): four threads × 1000 increments from 3 print `4003`, then `reset` gives `0`. On `u64::MAX` the debug build panics at `curr + 1` and the release build wraps; the plain panel keeps `curr + 1` exactly as checked and says nothing about overflow; the verified spec uses `wrapping_add(1)`. `increment_plain` holding the token (`34b`, new): `3 verified`; called inside `open_atomic_invariant!` (`34`): `non-atomic here`. `reset_physical` with `#[verifier::atomic]` (`46`): `3 verified`. Calling the logically atomic `reset(&var)` like a normal function (`47`): `error[E0061]` (the atomic update is a hidden tracked argument): production note only. `helping.rs` (`48`): `11 verified`, caption only.
15. **Writing logically atomic functions.** The source's example (`40_logatom_full.rs`, all four clients): `6 verified, 0 errors`: the feature works on this build as printed. Without `assert(atomic_update.resolves())` (`41b`): still `6 verified` (the check is automatic; the screen leaves the assert out). Never opened (`41`): `cannot show atomic update resolves at end of function`, `unresolved atomic update`, `at the end of the function body`; `5 verified, 1 errors`. `store 1` (`41d`): `cannot show atomic postcondition holds at end of block`. Opened twice (`41c`): ``error[E0382]: use of moved value: `atomic_update` ``. One try, commit (`42c`, new; pause 3): two errors as in S9.4. One try, commit on `Ok` / abort on `Err` (`42d`): `cannot show atomic update resolves at end of function`. Without either loop attribute (`43`, `43b`): errors, so both are needed. `type PredType`, `au.pred().args(…)`, custom `UpdateTry` types, `au.input()`/`au.output()` were not checked and are not on screen.
16. **Calling them.** All four clients verify (in `40`). The asynchronous client's set-up (not on the source's page) is from the example file: `struct UserInv` with `inv(id, perm) = perm.id() == id`, and `AtomicInvariant::<int, PermissionU64, UserInv>::new(perm.id(), perm, 235)` after `PAtomicU64::new(6)`. No `loop`, no `break` (`44c`): `error: cannot show atomic update was committed`, caret over the call, `= help: if the atomic update has an abort case, please use \`atomically loop\` instead`, plus `assertion failed` under `prev == 3`; `5 verified, 1 errors` (keeping the `break` gives rustc's E0267 instead). Minting a credit inside the loop (`45c`): `error: creating an invariant credit in potentially-unbounded ghost code`, ``in this `atomically` block with a loop`` under `loop`. Dropping the returned credit (`45`): ``error[E0382]: use of moved value: `credit` ``, `value moved here, in previous iteration of loop`.
17. **Not shown:** the source's related-work page (names of logics, papers and systems), the `vstd::logatom` callback encoding, VerusSync's own reference, `RefCell`, `pcell_maybe_uninit` beyond the even cell, `raw_ptr` details (provenance, `Dealloc`), `PointsTo::is_disjoint`, `borrow_mut`, masks beyond S9-1's two gates, namespaces.
18. **Illustrations, not from the source** (each labelled on screen *illustration* or *for example*): the heap address strip and its shards (S0-1); the key's trail through the code (S0-2); the invisible-ink sketches (S0-3); the posted-balance board, the chained ledger pen and the padlocked window (S1-1); the hatch, tray and number plate (S2-1); the transparencies and the road fork (S2-2); the vault door and its engraving (S3-1 to S3-3); the hands `r1` and `r2` (S3-2, S3-3); the noise chip (S3-3); the tether (S4-1); the photocopy, the name tag and the card swipe (S4-2); the trusted footing and the thread lanes (S4-3); the playhead and the grips (S5-1); the cheques, the signature card and the count (S5-2); the divider (S5-3); the strongbox and the parity dots (S6-1 on); the gate (S6-2); the lightning and the other thread (S6-3); the interleaving tree and the state diagram (S7-1); the card slot, the rivet and the three-keyhole door (S7-2); the other threads' lanes and the merged tick (S8-1); the eyes, flags and brackets (S8-2); the envelope (S8-3 on); the ports, the tear strip and the mask gates (S9-1); the passbook printer and the dial (S9-2); the lap track and the lap counter (S9-3, S9-4); the two lanes, the claim tag and the day-end ledger (S9-5); the folded envelope and the checkpoint flag (S10-1); the revolving door and the pocket (S10-2); the coins, the slot and the coin press (S9-2, S10-2, S10-3); the key ring (S11-1). The concrete values 3, 4, 6, 7 and 8 in S9-5 are *for example*.

## Appendix B: Pronunciation (as recorded)

The voiceover is recorded and final, so this is a record of what the narrator says, not a list to test. The spoken forms come from `part6/tools/gen-narr.mjs` (`SPOKEN`), applied to the `vo` text to make `part6/narration/main/FNN.txt`; the recordings' `words` arrays carry the same forms.

| Written (on screen) | Said | In the narration text |
|---|---|---|
| `vstd` | V-S-T-D | "V-S-T-D", "V-S-T-D's" |
| `PCell` | P-cell | "P-Cell" |
| `PPtr` | P-pointer | "P-pointer" |
| `InvCell` | inv-cell | "Inv-Cell" |
| `PointsTo` | points-to | "Points-To" |
| `UnsafeCell` | unsafe cell | "Unsafe Cell" |
| `PAtomicU64` | P-atomic U-sixty-four | "P-Atomic U-sixty-four" |
| `PermissionU64` | permission U-sixty-four | "Permission U-sixty-four" |
| `u64` | U-sixty-four | "u-sixty-four" |
| `OpenInvariantCredit` | open invariant credit | "Open Invariant Credit" |
| `VerusSync` | Verus Sync | "Verus Sync" |
| `into_inner` | into-inner | "into-inner" |
| `open_local_invariant!` | open local invariant | "open local invariant" |
| `add_2` | add-two | "add-two" |
| `fetch_add` | fetch-add | "fetch-add" |
| `atomic_with_ghost!` | atomic with ghost | "atomic with ghost" |
| `try_open_atomic_update!` | try open atomic update | "try open atomic update" |
| `tracked_unwrap_err` | tracked unwrap error | "tracked unwrap error" |
| `raw_ptr` | raw pointer | "raw pointer" |
| `Err` / `Ok` | error / okay | "Error", "Okay" |
| uninit | un-init | "un-init" |
| `id` | I-D | "I-D" |
| `r1`, `r2`, `t1`, `t2`, `p2` | r-one, r-two, t-one, t-two, p-two | "r-one" … "p-two" |
| `compare_exchange_weak` | compare-exchange | written that way in the vo |
| `#[verifier::atomic]` | the verifier atomic attribute | written that way in the vo |
| `memoized_computation` | memoized computation | written that way in the vo |
| `assert(a == b)` | assert a equals b | written that way in the vo |

## Appendix C: Build plan (Remotion)

- **Project:** `products/verified-rust/part6/video/`, copied from `products/sketches-are-cheap/video/` (`src/kit.tsx`, `chrome.tsx`, `lib.tsx`, `Board.tsx`, `Main.tsx`, `Root.tsx`, `tools/stills.mjs`, `tools/frame.mjs`, `tools/meta.mjs`). A new `src/motifs.tsx` holds this video's five recurring elements (key card, case, one-call timeline, envelope, countdown ring) and the series' code panel with its mode gutter and the contract card.
- **Audio:** `public/audio/F01.mp3` … `F32.mp3`, copied unchanged from `part6/deck/audio/`.
- **Timing, without TTS:** a small script (in place of `tools/timing.mjs` and `tools/tts.mjs`) reads `deck/audio/FNN.js` (`global.window = {}; require('./FNN.js'); window.NARR.FNN`) and writes `src/timing.json` keyed by scene id `F01` … `F32`: `{ real: true, model: 'eleven_v4', duration, cues, gaps, words }`. Scene ids are the frame ids. If the kit expects a cue at time 0, add `s0: 0`. No narration is generated or re-recorded, and `tools/stt.mjs` is not needed (the recordings were checked when the deck was built).
- **Scene length:** each scene is its recording's `duration` plus the kit's short tail (about 0.65 s in all, from the player tail +0.3 s and the 200 ms advance), no holds: about 21:05 in total.
- **Scenes:** `src/scenes/` one component per slide, grouped by section; every step keyed to `timing.json` cues or to a word's start time from `words`, as written above. Nothing moves during the three `gaps` but the ring.
- **Effects:** `shatter`, `emboss`, `noise`, `vibrance`, `outline`, `lut`, `lightning`, each imported from `@remotion/effects/<name>` and applied through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>` to the part of the slide that carries the meaning, for the few seconds given. **Their parameters are unchecked:** read each `.d.ts` before building. In particular, `lut` must accept a custom table that maps teal `#5ec4b6` and lilac `#b39dff` to the ground `#16181d`; if it only takes preset looks, build the S4-3 grade as an `interpolateColors` fade of the ghost layers and keep `lut` for the whole-frame shift to a cooler run-time grade only. `shatter` must leave the arrow and the address strip outside the canvas it breaks; `noise` must be confined to the chip.
- **Then:** stills (one per cue, plus each scene's end) → review against this outline → render to `out/ownership-you-cant-see.mp4` (1920×1080) → chapters (one per section), srt/vtt from `words`, thumbnail.
- **Build deviations (storyboard pass):** the `outline` effect in S4-2 is applied to the ghost copy's card frame and key glyph only (`outlineOnly`); the card's text is drawn plainly on top, because outlined glyphs were illegible. In S10-2 the strongbox stands open from 5.0 s so the counter's key can be seen inside before the door turns into the revolving door. In S11-1 the ring's turn is shown as its brass highlight rotating and the other objects dimming while plate #1 is lit; the plate stays where it hangs instead of moving to the front, where it would cover the strongbox.

## Appendix D: Decisions

- **Title.** *Ownership You Can't See*, as in the old deck. The recorded voiceover never says the title, so it is free to change on screen.
- **Series wording dropped on screen:** "Verified Rust · video 6 of 9" on the title card (S0.3) and the end card (S11.1).
- **Recorded voiceover lines checked for the standalone rule.** None names another video, the series or the source. Borderline, all kept:
  - F04, "Four things to carry in": introduces a refresher, but names no earlier video; the slide makes the video stand alone.
  - F10, "in the same two-reference program as the pause", and F30, "Before, the case couldn't stay open across four steps": refer back within this video.
  - F11, "the borrow checker you already know", and F15, "errors you already know": refer to Rust knowledge and to this video's own S0-2.
  - F32, "whether it's a cell or a whole search tree": a general claim. It happens to be the subject of another video on the same source, but nothing on screen draws a tree or promises one.
- **The `InvCell` is a vault door with an engraved rule and a slot,** not a lidded box: the recorded line says the rule "checks it at the door" (F07), and a lid would echo an earlier video's shelf of lidded boxes.
- **Recap as a key ring** (S11-1), not four rows of chips as in the old deck (rows of status chips are an earlier video's signature).
- **The pointer table** of the old deck (S5-3) becomes the re-typing divider; the old trusted-core stack (S4-3) becomes the footing reached by a camera tilt; the old deck's red and green stamps become message lines with small checks and crosses.
- **Added illustrations** (labelled): the interleaving tree and the state diagram in S7-1 (the state diagram is drawn from the invariant and the transitions, not from a figure in the source); the concrete values in S9-5 (from the old deck, *for example*).
- **The amber *experimental feature* tag** sits top-left under the title from S8-1 to S10-3, so the top-right corner is clear for the ring in S9.4.
- **The masks caption** that the old outline put on S10.2 is not used: the recorded voiceover there doesn't mention masks. Masks appear once, as S9-1's two gates, while the narrator says "The masks, any and none".
- **The solver machine is not drawn;** every error in this video is a borrow error or a contract check, and the slides show the ownership.
- **Changed for cross-video uniqueness** (the dedupe across the nine Verus outlines): S1-1's balance beam became a posted-balance board with one chained ledger pen; S5-2's carbon-copied arrow became two cheques on one account with one signature card; S6-1's glass case (recurring element 2) became a steel strongbox, which changes its look in S6-2, S6-3, S7-2, S8-1, S8-3, S10-2, S10-3 and S11-1 too; S7-2's jigsaw tokens became three issued key cards and a three-keyhole vault door; S9-2's railway points became a passbook printer; S9-5's IOU became a day-end ledger that won't balance. The lap track of S9-3 and S9-4 is kept, because the recorded voiceover says "Each lap" (F26) and "the next lap" (F30, F31).
- **Heavy effects:** each of the seven allotted is used once, on the slide where its meaning is strongest (header list). `shatter` (S0-1) rather than for double free, because the cold open is where freed memory is the whole point; `lightning` (S6-3) as the video's single "fault" beat.

## Appendix E: Coverage

| Frame | Slide | Old outline | Source pages |
|---|---|---|---|
| F01 | S0.1 It compiles. It runs. | 6.1 Cold open | p. 244 (section opening); program built from `vstd::simple_pptr` |
| F02 | S0.2 The same bug, caught | 6.1 | p. 244; `vstd/simple_pptr.rs` |
| F03 | S0.3 Title card | 6.1 | p. 244 (interior mutability, raw pointers, concurrency) |
| F04 | S1.1 What to carry in | 6.2 What to carry in | none (refresher) |
| F05 | S2.1 A shared reference that changes | 6.3 | pp. 244–246 |
| F06 | S2.2 Same contents, different cells | 6.3 | pp. 245–246 |
| F07 | S3.1 Memo with a rule | 6.4 `InvCell` | pp. 246–248 |
| F08 | S3.2 Your turn: read after write | 6.4 | p. 248; `vstd/cell/invcell.rs` |
| F09 | S3.3 Some value that obeys the rule | 6.4 | pp. 247–248 |
| F10 | S4.1 Two things, not one | 6.5 `PCell` | p. 248 heading, p. 249; `vstd/cell/pcell.rs` |
| F11 | S4.2 A new mode: tracked | 6.5 | p. 246 ("tracked ghost state"); `vstd` |
| F12 | S4.3 What it costs at run time | 6.5 | `vstd/cell/pcell.rs` |
| F13 | S5.1 The life of a heap cell | 6.6 `PPtr` | p. 249; `vstd/simple_pptr.rs` |
| F14 | S5.2 Your turn: a copy of the pointer | 6.6 | `vstd/simple_pptr.rs` docs |
| F15 | S5.3 Two arrows, one key | 6.6 | p. 249 (`raw_ptr` named) |
| F16 | S6.1 A key in a box | 6.7 Invariants | `vstd/invariant.rs`, `examples/even_cell.rs` |
| F17 | S6.2 Across threads | 6.7 | `vstd/invariant.rs`, `vstd/atomic.rs`; invariant types used on pp. 251, 263–266 |
| F18 | S6.3 The price: one step | 6.7 | `vstd/invariant.rs`, `vstd/atomic.rs` |
| F19 | S7.1 A protocol on paper | 6.8 VerusSync | p. 250; `counting_to_2.rs` |
| F20 | S7.2 The protocol, handed out as keys | 6.8 | p. 250; `counting_to_2.rs` |
| F21 | S8.1 The gap | 6.9 Logical atomicity | pp. 251–252 |
| F22 | S8.2 The linearization point | 6.9 | pp. 252–253 |
| F23 | S8.3 The atomic update | 6.9 | pp. 253–254 (helping: p. 254, `helping.rs`) |
| F24 | S9.1 reset, logically atomic | 6.10 Writing | pp. 255–259 |
| F25 | S9.2 increment's promise | 6.10 | pp. 256–258 |
| F26 | S9.3 increment's proof | 6.10 | pp. 260–262 |
| F27 | S9.4 Your turn: one try | 6.10 | pp. 260–262 (variant `42c`) |
| F28 | S9.5 Why one try fails | 6.10 | pp. 257, 260–262 |
| F29 | S10.1 Owning the key outright | 6.11 Calling | pp. 263–264 |
| F30 | S10.2 The key in a shared case | 6.11 | pp. 264–266 |
| F31 | S10.3 Paying to open | 6.11 | pp. 265–266 |
| F32 | S11.1 Ownership you can't see | 6.12 Outro | none |
| — | not used | cut list of the old Part 6 | the "TODO" heading for `PCell`; `RefCell`; `raw_ptr` internals; VerusSync's own reference; `type PredType`, `au.pred().args`, custom `UpdateTry`; the related-work page; `vstd::logatom` |

Page ranges inside 6.9–6.11 follow the source's order within pp. 251–266; the old outline tags only the sub-section ranges.

## Appendix F: Device ledger

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | heap cell on an address strip, broken by `free`; the "?" that changes with the build | `shatter` |
| S0-2 | the key's trail through the code, the error's labels laid along it; data and permission as two parallel lines | — |
| S0-3 | three type names over sketches; invisible ink revealing the keys | — |
| S1-1 | four tiles, each moving only while spoken; posted-balance board and one chained ledger pen (`&` vs `&mut`); padlock on a window | — |
| S2-1 | padlock cracks (callback); contents slide into a tray, a number plate stays | — |
| S2-2 | two cells overlaid as transparencies (plates vs trays); a fork in the road | — |
| S3-1 | vault door with an engraved rule and a checking slot | `emboss` |
| S3-2 | two hands on one cell, the reading hand frozen mid-reach; countdown ring | — |
| S3-3 | the read's value as grain narrowed to the rule's two values; a write bouncing off the engraving | `noise` |
| S4-1 | cell splits into box and key; lending on a tether vs showing at arm's length | `vibrance` |
| S4-2 | the ghost copy as a hollow photocopy; a name tag rewritten on move; a card swipe refused | `outline` |
| S4-3 | compile as a colour grade erasing ghost colours; camera tilt to the trusted footing | `lut` |
| S5-1 | the key card riding a playhead down the code, its face changing; three grips | — |
| S5-2 | two cheques on one account, one signature card; the second cheque returned unpaid; countdown ring | — |
| S5-3 | bug names re-typing into Verus messages as they cross a divider | — |
| S6-1 | key locked in a steel strongbox (dial, door, bolt; rule on a nameplate); parity checked as dots in pairs; the box slots into the vault door | — |
| S6-2 | a gate at the thread boundary that drops for a local invariant | — |
| S6-3 | lightning into the gap between two steps; two ticks pushed into one | `lightning` |
| S7-1 | tree of interleavings with one tested path; the state diagram and a bad edge | — |
| S7-2 | state tuple issued as three key cards from a card slot; real and ghost steps riveted; card flip; a three-keyhole vault door opened by all three | — |
| S8-1 | camera pull-out merging four ticks into one; a long key bar jammed at a one-tick opening | — |
| S8-2 | playhead stopping at the linearization point; eyes; pincer bracket on the inner flags | — |
| S8-3 | envelope opened and resealed at each tick, folding into the gold line at commit | — |
| S9-1 | second contract card with in and out ports; mask gates; missing gold line; torn tear strip | — |
| S9-2 | passbook printer: no line printed on abort, one new line on commit; wrap dial; credit coin returned with the abort | — |
| S9-3 | circular lap track with one gate per lap; laps unrolled onto the timeline; ∞ lap counter | — |
| S9-4 | lap track cut and straightened; both exits feeding one seal; countdown ring | — |
| S9-5 | one try split into two lanes; the claim tag that falls; a day-end ledger that won't balance | — |
| S10-1 | code block folded into an envelope with a slot; return loop snapping open at `break` | — |
| S10-2 | revolving door admitting one item per turn; the long bar cut into ticks (callback) | — |
| S10-3 | coin slot on the strongbox; coin press struck out; one coin circulating; the dropped refund | — |
| S11-1 | key ring collecting the video's objects | — |
