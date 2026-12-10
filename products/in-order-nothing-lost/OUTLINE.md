# In Order, Nothing Lost
### Proving a sort with Creusot: a two-part contract, a loop invariant with a snapshot, and sorting any ordered type
*An explainer for the gnome-sort walkthrough of the Creusot user guide (`material/Creusot-guide.pdf`, PDF pp. 22–24, dev version printed 2026-12-05; the Markdown is `guide/src/tutorial/gnome_sort.md`), checked against the Creusot source at commit 4e12205 (`examples/gnome_sort.rs`, `tests/should_succeed/logic_alias/gnome_sort.rs`, and creusot-std's `slice::swap`, `Seq::exchange`, `permutation_of`, `DeepModel`, `OrdLogic`, `Snapshot` and the `PartialOrd::le` spec). Read, never run: nothing was installed, built or proved.*

A rendered video (Remotion, 1920×1080) of 24 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 24 files `F01.mp3` … `F24.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line, no "second of three", no "as we saw". The screen never says "the guide", "the documentation", "the tutorial", "the solution", "this section", "Step 1/2/3" or any section name, and never gives a page number; page tags like *[p. 23]* are production notes only (PDF page numbers). Everything it needs (`requires`, `ensures`, `@`, a loop invariant) is introduced in a sentence each (S2.1, S3.1). The recorded voice says nothing that points outside the video; its one outward-looking line (F22, "it's where termination proofs get interesting") stays as said, with nothing named or promised on screen (Appendix D).
- **No people.** The recorded voice names none ("someone wrote", F19, is nobody in particular). Anything drawn is an object, a token or a diagram, never a figure: the "gnome" of the voice is a small pointed hat that marks the index `n`, nothing more.
- **Forward references are dropped** on screen. The source's pointer to a termination page and its bonus challenge are not shown; S5 shows only what the voice says (`#[check(terminates)]`, a variant), and the variant is left open.
- **Code is real; output is not.** Every line of Rust and Pearlite on screen is the source's, the tested example's or creusot-std's, exactly as in the Check notes (Appendix A), reviewed and never run. Nothing was run, so no terminal output is real: every terminal line and every goal list is labelled on screen (*sketch*, *illustration*), as the old deck already did. Anything else drawn that is not in the source (the volumes, the catalogue cards, the photograph, the returns trolley, example values like `v@[1]`) is labelled where it could be mistaken for data (*illustration*, *for example*; Appendix A.9).
- **The voiceover is fixed.** Same 24 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (21.04 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "permutation" (3.60 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after each clip, no end holds).
- **Three pause beats** (S2.4, S3.6 and S5.2), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner, running exactly over the gap; nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-3 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: what the two promises rule out, what `@` and `^` point at, what an invariant has to survive, what a snapshot freezes, why a swap loses nothing, why the bounds hold, what the logical `<=` is tied to, what "if it returns" leaves out. None is decoration.
  - No device is used twice. The exceptions are the four recurring elements below and the callbacks named as callbacks (S1-2's trail of `n` in S5-2; S0-2's drawer in S6-1; S2-2's returns trolley in S5-1; S2-5's catalogue cards in S3-4; S3-3's photograph, as a plain print, in S3-4 and S6-1; S3-5's fan of arcs in S4-2; S4-2's bridge in S6-1).
  - The metaphor world of this video is **a library**: a slice is a shelf of numbered volumes, a mutable borrow is a loan that comes back on the returns trolley, "the same elements" is a catalogue that counts copies, a snapshot is a photograph of the shelf, the deep model is each volume's catalogue card. Plain diagram motion (code highlighting, a formula read left to right, the loop ring, the trail of `n`) needs no metaphor. Nothing is borrowed from the other Creusot videos' worlds (lab bench, railway, hotel, museum, border post) or from earlier series' worlds (control tower, search parties, workshop, studio, theatre, weather, sport, optics, post office, bank, garden, harbour). The voice's own "garden gnome" and "flower pots" (F03) are drawn once, briefly, and turn into the shelf (Appendix D).
  - Nothing repeats earlier signature devices (`REMOTION_GUIDE.md` §11 and the Kani and Verified Rust ledgers): no conveyor, staircase, lidded boxes, claim tickets, plate dispenser, *VERIFIED* stamp, rows of status chips, bars sorting themselves, calipers or waterline; none of the library devices already used elsewhere (a title in gilt on a spine, a directory board with aisle signs, spines pulled to thumbnails, outputs wheeled to a returns trolley). "Proved" is the main idea of one slide only (S3-7), and there it is a list of goals, not a stamp.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **Mono rules:** ⇒ in captions, never ⟹; write 1/2, never ½. In code, Pearlite's implication is `==>`, exactly as written.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `radial-progressive-pixelate` (`radialProgressivePixelate`, S2-1): the view `@` turning a machine value into a mathematical one, the pixels of the fixed-width words clearing from the centre outward ("no machine limits");
    - `skew` (S2-6): what the provers know about the slice after an unannotated loop, the shelf sheared out of shape ("a loop could do anything");
    - `mirror` (S3-2): the two promises reflected down into the two invariant clauses ("each mirrors one of the promises");
    - `halftone` (S3-3): the snapshot as a photograph of the shelf, printed in teal halftone dots;
    - `flannel` (S4-3): a volume of your own type in a cloth binding, shelved in order once its deep model is derived;
    - `tile` (S6-2): one shelf tiling into a wall of shelves, "every slice you could ever pass in".
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`/`interpolatePath`, `interpolateColors`, CSS 3D, camera push-ins). Effect parameters are not yet checked (Appendix C).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 12:17.6 of recorded speech (737.6 s over 24 frames), about **12:33** with ~0.65 s per scene for tails and gaps. 7 sections, 24 slides. |
| **Assumed audience** | A Rust programmer who has seen one Creusot contract (`requires`, `ensures`, `@`) or is willing to take them in a sentence each. No logic background: every formula is read aloud as a sentence. |
| **Thesis** | A sort makes two promises: the output is in order, and nothing was lost or made up. Creusot can check both. The loop needs an invariant that mirrors them, and a snapshot to remember the input. Making it generic takes one idea: a logical model for `<=`, tied to the comparison the code runs. What is proved is partial correctness: *if* it returns. |
| **One-line answer** | `ensures` sorted and `permutation_of`, an `invariant` on the prefix plus a `snapshot!`, and `DeepModel` + `OrdLogic` for any ordered type. |

**Terminology (say each once, when it first appears; all are already in the recorded voiceover):**
- **Contract:** attributes above the function. **`requires`** (precondition: what every caller must promise; gnome sort needs none). **`ensures`** (postcondition: what the function promises back).
- **The view `@`:** a Rust value as a mathematical one; `v@` is the sequence of the slice's elements, with no machine limits; `v@[i]` is element `i`. Spoken "v at".
- **`^v`:** the final value of a mutable borrow, the slice as the caller gets it back when the borrow ends. Spoken "hat v". Creusot models every mutable borrow as a current value plus a final one.
- **`forall<i, j>`** ("for all"), **`==>`** ("implies", the double arrow).
- **`permutation_of`:** same length, and every value appears the same number of times.
- **`--only=coma`:** compiles and checks the contract without trying to prove it. **`cargo creusot`:** the full run. **Provers**, **goals**.
- **Loop invariant** (`#[invariant(…)]`): true every time the loop is about to test its condition; checked on entry and kept by each pass; after the loop you may assume it plus "the condition is false".
- **Snapshot** (`snapshot! { v }`, type `Snapshot<&mut [usize]>`): purely logical; readable in contracts and invariants, not by the program; at run time nothing at all. `(**old_v)@`, and the shorter `old_v@`.
- **`exchange`** (what `slice::swap` promises), **transitivity**, **short-circuit** `||`.
- **`Ord`** (what the program runs), **`DeepModel`** (a logical model of each value), **`OrdLogic`** (what `<=` means inside a contract).
- **Partial correctness; `#[check(terminates)]`; variant** (a quantity that strictly decreases on every pass and can't decrease forever).

### Notation on screen
- **Code is real, in JetBrains Mono with ligatures off,** so `==>`, `<=` and `#[…]` look as typed. Pearlite is shown as written (`forall<i, j>`, `v@`, `(^v)@[i]`, `(**old_v)@`). At most about eleven lines in a panel, except the full annotated function (S3-5, 18 lines, small).
- **Creusot is said "Creu-zoh";** on screen it is always written Creusot. `usize` is said "u-size", `OrdLogic` "Ord Logic".
- **Terminal lines are sketches.** Nothing was run, so `cargo creusot` and its results are drawn as a terminal labelled *sketch*, with no real message text.
- **Mono rules:** fractions as 1/2, never ½; ⇒ in captions, never ⟹; Pearlite's `==>` only inside code.
- **Never more than ~4 lines of prose** beside a code panel. Lists build one item at a time.

### Visual language
- **Ground and type,** as in the old deck: near-black ground #16181d, text #ebe7e0, Figtree for words, JetBrains Mono (no ligatures) for code.
- **Roles have colours, everywhere,** with a thin bar in each code line's gutter:
  - **Rust code** (what runs: `gnome_sort`, `while`, `v.swap`, `a <= b` in code, `Ord`): blue #6aa9ff;
  - **specification** (`requires`, `ensures`, `invariant`, `forall`, `==>`, `@`, `^`, `permutation_of`, `DeepModel`, `OrdLogic`, `deep_model()`, `#[check(terminates)]`, `#[variant]`): lilac #b39dff; invariant lines carry a small loop glyph in their gutter;
  - **ghost and proof-only** (`snapshot!`, `old_v`, `Snapshot`, the photograph): teal #5ec4b6;
  - **the provers:** slate #9aa3b5;
  - **proved:** green #5fd99a; **not proved / wrong:** red #ff6b6b;
  - **trusted:** orange #e08a5b (fixed for the series; nothing in this video is trusted, so it does not appear);
  - **highlights** (the index `n`, the hat, the reading strip, pause cards): gold #ffbf5e.
- **The volumes** are warm paper-grey spines (#c9c2b4 at 30 % on the ground) with the value in mono on the spine; spine height grows with the value, so "in order" reads as rising tops. Volumes of value 0 are short stubs.
- **The ground stays calm.** Panels are rounded cards on the dark ground; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The shelf.** The slice drawn as numbered volumes standing on a shelf, height by value, with a gold pointed hat (the voice's gnome) over the volume at `n`. From S3-2 on, a **bookend** stands at `n`: everything before it is the sorted prefix. A dashed empty slot past the last volume marks `n == v.len()`. First drawn in S1-1; appears in most slides.
2. **The contract card.** A catalogue card pinned above the function's signature, with one ruled rail per attribute. Its two lilac `ensures` rails are opened empty in S2-1 and filled in S2-3 and S2-5; its two lilac `invariant` rails are added in S3-2 and filled in S3-2 and S3-4. It is where contracts live; it is never a slide's main idea.
3. **The prover box and its call slips.** A slate box labelled *provers*; goals go in as small call slips (one per thing to prove) and come back with a green or red corner. Appears in S2-6, S3-5 and S3-7 only.
4. **The countdown ring.** A ring in the top-right corner that empties over 4 s, on the three pause beats only.

### Running examples (all from the source or the tested example)
- **`gnome_sort` on `&mut [usize]`**, eleven lines (S1, S2, S3), and its annotated form with two `ensures`, a `snapshot!` and two `invariant`s (S3-5, S6-2).
- **The run on `[3, 1, 2]`** (S1-2), and the "cheating sort" that returns `[0, 0, 0]` (S0-1, S2-4, S2-5).
- **`[1, 4, 6, 5, 2]` with `n = 3`** for the step-back pause (S3-6, *for example*).
- **`slice::swap`'s contract** from creusot-std (S3-4) and **`PartialOrd::le`'s** (S4-2).
- **The generic signature** `gnome_sort<T>` with `T: Ord + DeepModel, T::DeepModelTy: OrdLogic` (S4).

### Pause beats (4 s countdown ring each)
1. **S2.4, is in order enough?** *Is that promise enough on its own? Can you think of a wrong function that keeps it?* *(Easily. A function that writes zero into every position leaves the slice in order. So does one that copies the first element everywhere. Neither one sorts anything. The first promise says nothing about which elements are there.)*
2. **S3.6, why does a step back keep the prefix sorted?** *After a swap, n goes down by one. Why are the first n elements still in order?* *(Because the swap didn't touch them. It only exchanged the elements at n minus one and n. After the step back, the prefix stops just before those two, so it's exactly the part that was already sorted, unchanged.)*
3. **S5.2, why not n?** *Why can't n be the variant? Or the length minus n?* *(Because neither one moves in one direction. n goes up when the gnome steps forward and down when it swaps, and the length minus n does the opposite. A variant has to shrink on every single pass. Finding one that does is left as a challenge.)*

---

## S0. Cold open (~0.9 min) *(no source pages)*

**S0.1: Two ways to sort**
- A sort takes `[3, 1, 2]` and returns `[1, 2, 3]`: clearly right.
- Another returns `[0, 0, 0]`. It is in order (every element is at most the next one), but it threw the input away.
- A correct sort makes two promises: **in order**, and **nothing lost** (or made up). Both have to be written down before they can be proved.

*Voiceover (recorded, F01, 32.8 s; cues s1 7.20 · s2 21.04):*
> Here's a sort. Three, one, two goes in, and one, two, three comes out. Clearly right. {s1} Here's another. Three, one, two goes in, and zero, zero, zero comes out. That's in order too. Every element is at most the next one. But it's obviously wrong: it threw the input away. {s2} So a correct sort makes two promises, not one. The output is in order, and nothing was lost or made up along the way. To prove a sort correct, you have to write down both.

*Animation, slide S0-1 · Two ways to sort*
- **The device: two brass label holders on the shelf edge, one per promise.** On "Three," (0.96 s) three volumes, 3, 1, 2, stand on a short shelf at the left; on "goes" (2.48 s) they slide into a plain slate box labelled `sort`, and on "one," (4.00 s) three volumes come out on a shelf at the right, 1, 2, 3, tops rising. On "Clearly" (6.00 s) a small green ✓.
- s1 (7.20 s): a second row underneath, the same three volumes on the left. On "in," (9.68 s) they slide into a second box; on "zero," (10.64 s), "zero," (11.16 s) and "zero" (11.52 s) three short stubs marked 0 drop onto the right-hand shelf one by one. On "Every" (14.56 s) a gold `≤` hops 0 → 0 → 0 along the tops.
- On "threw" (19.28 s) the original 3, 1 and 2 fall out of the bottom of the second box into a bin and fade: *thrown away*.
- s2 (21.04 s): under each output shelf, two empty brass holders slide onto the shelf edge. On "order," (25.44 s) the first label slips in, *in order*, green on both rows; on "nothing" (26.72 s) the second, *nothing lost*, green on the top row and red ✗ on the bottom. On "both." (32.24 s) the top row's two labels brighten together.

**S0.2: Title: In Order, Nothing Lost**
- Title **In Order, Nothing Lost**, subtitle *Proving a sort with Creusot, a verifier for Rust*. No series line.
- Four stops: the algorithm, a tiny one · the promise, written as a contract · the loop, which needs help before the proof goes through · any ordered type, not just numbers.

*Voiceover (recorded, F02, 20.0 s; cues s1 6.32):*
> In this video we'll prove a sorting function correct, with Creu-zoh, a verifier for Rust. {s1} First the algorithm, a tiny one. Then the promise, written as a contract. Then the loop, which needs some help before the proof goes through. And last, how to make it sort any ordered type, not just numbers.

*Animation, slide S0-2 · Title: In Order, Nothing Lost*
- **The device: a card-catalogue drawer whose tab dividers are the road map.** On "prove" (1.32 s) the title sets in, two lines; on "Creu-zoh," (3.52 s) the subtitle *Proving a sort with Creusot* under it, and on "verifier" (4.48 s) a small caption *a verifier for Rust*.
- s1 (6.32 s): a long wooden catalogue drawer slides out under the title, empty. On "algorithm," (6.96 s) the first tab divider rises: *the algorithm*. On "promise," (9.60 s) the second: *the promise*. On "loop," (12.40 s) the third: *the loop*. On "any" (17.52 s) the fourth: *any ordered type*. Each tab is coloured by its role (blue, lilac, lilac with the loop glyph, lilac); nothing moves after the fourth.

---

## S1. Gnome sort (~1.1 min) *[p. 22]*

**S1.1: Gnome sort**
- The algorithm is gnome sort: one `while` loop over a mutable slice of `usize`, with an index `n` for where the gnome stands.
  ```rust
  pub fn gnome_sort(v: &mut [usize]) {
      let mut n = 0;
      while n < v.len() {
          if n == 0 || v[n - 1] <= v[n] {
              n += 1;
          } else {
              v.swap(n - 1, n);
              n -= 1;
          }
      }
  }
  ```
- At the start, or when the element behind is no bigger than the one in front, everything so far is in order: step forward.
- Otherwise the two are out of order: swap them and step back, to check the swapped element against the one before it.

*Voiceover (recorded, F03, 29.0 s; cues s1 13.52 · s2 21.84):*
> The algorithm is gnome sort. Picture a garden gnome walking along a row of flower pots, with an index, n, for where it stands. It's one while loop over a mutable slice of u-sizes. {s1} If the gnome is at the start, or the pot behind it is no bigger than the one in front, everything so far is in order, and it steps forward. {s2} Otherwise the two are out of order. It swaps them, and steps back, to check the swapped pot against the one before it.

*Animation, slide S1-1 · Gnome sort*
- **The device: the voice's flower pots turning into volumes on a shelf.** On "garden" (3.12 s) the gold pointed hat appears over the first of five plain pot outlines in a row (the voice's picture, drawn as outlines only); on "index," (6.32 s) a small tag `n` hangs from the hat.
- On "while" (9.92 s) the code panel sets in on the left, blue gutter. On "slice" (11.44 s) the pots morph (`interpolatePath`) into five numbered volumes on a shelf (recurring element 1), and `&mut [usize]` in the signature lights.
- s1 (13.52 s): the line `if n == 0 || v[n - 1] <= v[n] {` lights blue. On "start," (14.48 s) the hat sits over position 0 and `n == 0` glows; on "behind" (15.68 s) the hat moves to position 2 and the volume behind it and the one under it light, the one behind no taller; on "forward." (20.72 s) the hat hops one volume right and `n += 1;` lights.
- s2 (21.84 s): the `else` branch lights gold. On "swaps" (24.40 s) the volume behind the hat and the one under it (now a taller one behind a shorter one) trade places in an arc over the top, and `v.swap(n - 1, n);` lights; on "back," (25.68 s) the hat hops one volume left and `n -= 1;` lights; on "check" (26.40 s) a thin gold bracket joins the swapped volume and the one before it.

**S1.2: A run on 3, 1, 2**
- The run on `[3, 1, 2]`: `n = 0`, step forward; 3 and 1 out of order, swap to `[1, 3, 2]`, back to 0; step forward; 1 and 3 in order, move on; 3 and 2 out of order, swap to `[1, 2, 3]`, step back; 1 and 2 fine, forward; 2 and 3 fine, forward.
- `n` equals the length: the loop condition fails, the loop ends, and the slice is sorted.
- `n` over the run: 0, 1, 0, 1, 2, 1, 2, 3.

*Voiceover (recorded, F04, 35.4 s; cues s1 7.52 · s2 19.92 · s3 29.12):*
> Let's run it on three, one, two. At the start, n is zero, so it steps forward. {s1} Now it compares three with one. They're out of order, so it swaps them and steps back to zero. From there it steps forward again, and this time one and three are in order, so it moves on. {s2} Three and two are out of order: swap, step back. One and two are fine, step forward. Two and three are fine, step forward. {s3} Now n equals the length. The loop condition fails, the loop ends, and the slice is sorted.

*Animation, slide S1-2 · A run on 3, 1, 2*
- **The device: the trail of `n` plotted under the shelf as the hat walks, one point per pass.** On "three," (0.88 s) the shelf holds 3, 1, 2 with the hat over position 0; under it a small plot sets in, passes along the bottom, `n` up the side (0 to 3), with its first point at 0. On "forward." (6.40 s) the hat hops to 1 and the trail draws its next point, 1.
- s1 (7.52 s): on "compares" (7.84 s) 3 and 1 light; on "swaps" (11.28 s) they trade places in an arc; on "back" (12.56 s) the hat returns to 0 and the trail dips to 0. On "forward" (14.96 s) the hat goes to 1, trail 1; on "moves" (18.72 s) it goes to 2, trail 2.
- s2 (19.92 s): 3 and 2 light; on "swap," (22.00 s) they trade; on "back." (23.12 s) hat to 1, trail 1. On "forward." (25.52 s) hat to 2, trail 2; on "forward." (28.16 s) hat to 3, trail 3, the hat now over the dashed empty slot past the last volume.
- s3 (29.12 s): on "length." (30.48 s) the label `n == v.len()` appears by the empty slot; on "fails," (32.16 s) `while n < v.len()` in a small code chip dims; on "sorted." (34.84 s) the three tops rise left to right and the trail, 0 1 0 1 2 1 2 3, stays drawn (S5-2 calls it back).

---

## S2. The promise (~3.1 min) *[pp. 22–23]*

**S2.1: Contracts in one breath**
- In Creusot a contract is a set of attributes above the function. **`requires`** is a precondition: what every caller must promise. Gnome sort needs none: any slice will do.
- **`ensures`** is a postcondition: what the function promises back. Both promises go there.
- **`@`** is the view: it turns a Rust value into a mathematical one. For a slice, `v@` is the sequence of its elements, with no machine limits; `v@[i]` is element `i`.

*Voiceover (recorded, F05, 37.6 s; cues s1 16.80 · s2 23.52):*
> First, the language of contracts, in one breath each. In Creu-zoh, a contract is a set of attributes above the function. Requires is a precondition: what every caller must promise. Gnome sort doesn't need one: any slice will do. {s1} Ensures is a postcondition: what the function promises back. That's where both of our promises go. {s2} And the at sign is the view. It turns a Rust value into a mathematical one. For a slice, v at is the sequence of its elements, with no machine limits, and v at, index i, is element i.

*Animation, slide S2-1 · Contracts in one breath*
- **The device: attribute rails above the signature, and the view clearing a machine value into a sequence.** On "contract" (5.68 s) the signature `pub fn gnome_sort(v: &mut [usize])` sets in; on "attributes" (6.56 s) the contract card (recurring element 2) is pinned above it, with empty `#[…]` rails.
- On "Requires" (8.96 s) the top rail fills, lilac: `#[requires(…)]`, *what every caller must promise*. On "Gnome" (13.44 s) its parentheses stay empty and the rail fades out: *none needed: any slice will do*.
- s1 (16.80 s): `#[ensures(…)]` fills a rail, lilac, *what the function promises back*. On "both" (21.68 s) it splits into two empty `ensures` rails, numbered 1 and 2 (filled in S2-3 and S2-5).
- **`radial-progressive-pixelate`, the video's only one.** s2 (23.52 s): on "view." (25.04 s) the shelf 3, 1, 2 beside the card is drawn as three machine words, each a strip of 64 coarse pixels. On "mathematical" (27.56 s) the pixelation clears from the centre outward over about two seconds until the strips are gone and the shelf reads as the sequence `v@ = [3, 1, 2]` in lilac. On "limits," (33.52 s) the caption *no machine limits*. On "index" (35.40 s) a pointer drops under the second element: `v@[1]` is `1` (*for example*).

**S2.2: Going in, coming out**
- Gnome sort returns nothing; it changes the slice it borrows. So the promise is about two versions of that slice.
- **`v@`**: the slice as it is when the function is called, here `[3, 1, 2]`.
- **`^v`** (a caret): its final value, the slice as the caller gets it back when the borrow ends. Creusot models every mutable borrow as a current value plus a final one. Both promises are about `^v`.

*Voiceover (recorded, F06, 32.3 s; cues s1 8.40 · s2 15.84):*
> Gnome sort doesn't return anything. It changes the slice it borrows. So the promise is about two versions of that slice. {s1} In a contract, v at means the slice as it is when the function is called. Here, three, one, two. {s2} And hat v, written with a caret, means its final value: the slice as the caller gets it back, when the borrow ends. Creu-zoh models every mutable borrow this way, as a current value plus a final one. Both of our promises are about hat v.

*Animation, slide S2-2 · Going in, coming out*
- **The device: the borrow as a library loan, and the final value arriving on the returns trolley.** On "borrows." (4.00 s) a loan slip clips onto the shelf, reading `v: &mut [usize]` and *on loan to gnome_sort*. On "two" (6.24 s) two empty frames open, left and right.
- s1 (8.40 s): the left frame is headed `v@`. On "called." (12.64 s) the shelf as lent, 3, 1, 2, slides into it: *going in*.
- s2 (15.84 s): on "caret," (17.44 s) the right frame is headed `^v`, with the caret drawn large for a moment. On "back," (21.60 s) a returns trolley rolls in from the right carrying 1, 2, 3 (*for example*) and parks in the right frame: *coming out*. On "ends." (22.88 s) the loan slip tears off along its perforation.
- On "current" (27.20 s) a thin line from the left frame reads *current value*; on "final" (28.56 s) one from the trolley reads *final value*. On "hat" (31.44 s) the right frame's border brightens: both promises will be about this one.

**S2.3: In order**
- The first promise:
  ```rust
  #[ensures(forall<i, j> 0 <= i && i < j && j < v@.len()
            ==> (^v)@[i] <= (^v)@[j])]
  ```
- Read left to right: for all `i` and `j`, where `i` is at least zero, `i` comes before `j`, and `j` is inside the slice; the double arrow means implies; then the element of the final slice at `i` is at most the element at `j`.
- Any two positions you pick, the earlier element is no bigger: exactly what *in order* means.

*Voiceover (recorded, F07, 27.7 s; cues s1 1.76 · s2 14.56):*
> Here's the first promise. {s1} Read it left to right. For all i and j, where i is at least zero, i comes before j, and j is inside the slice. The double arrow means implies. {s2} Then the element of the final slice at position i is at most the element at position j. Any two positions you pick, the earlier element is no bigger. That's exactly what in order means.

*Animation, slide S2-3 · In order*
- **The device: a gold reading strip sliding along the formula as it is read, and two pegs dropped on the shelf.** On "first" (0.60 s) `ensures` rail 1 of the contract card fills with the two lines, lilac.
- s1 (1.76 s): a translucent gold reading strip settles on line 1 and moves right with the voice: on "all" (3.76 s) over `forall<i, j>`, on "least" (6.24 s) over `0 <= i`, on "before" (8.36 s) over `i < j`, on "inside" (10.40 s) over `j < v@.len()`. On "implies." (13.12 s) it sits on `==>`, and a small caption *implies* hangs under it.
- s2 (14.56 s): the strip drops to line 2. On "element" (15.04 s) it covers `(^v)@[i]`, on "most" (18.16 s) `<=`, on "j." (19.76 s) `(^v)@[j]`. Under the code, the final shelf 1, 2, 3 from S2-2.
- On "Any" (20.80 s) two pegs, `i` and `j`, drop onto positions 0 and 2, with a lilac `≤` arc between the tops; on "pick," (21.92 s) they jump to 0 and 1, then 1 and 2, an arc each time. On "exactly" (25.32 s) all three arcs show together and rail 1 gets its tab: *1 · in order*.

**S2.4: Pause: is in order enough?**
- Question: *Is that promise enough on its own? Can you think of a wrong function that keeps it?*
- Answer: easily. A function that writes zero into every position leaves the slice in order; so does one that copies the first element everywhere (`[3, 1, 2]` becomes `[3, 3, 3]`). Neither sorts anything. The first promise says nothing about which elements are there.

*Voiceover (recorded, F08, 24.8 s; cues s1 10.53; pause 4.0 s at 6.53):*
> A quick question. Is that promise enough on its own? Can you think of a wrong function that keeps it? <gap 4> {s1} Easily. A function that writes zero into every position leaves the slice in order. So does one that copies the first element everywhere. Neither one sorts anything. The first promise says nothing about which elements are there.

*Animation, slide S2-4 · Pause: is in order enough?*
- On "question." (0.64 s) a gold question card sets in on the left, *Is that promise enough on its own? What wrong function keeps it?*, with `ensures` rail 1 small beneath it. On "keeps" (5.80 s) the word *keeps* underlines. The top-right corner is empty.
- `<gap 4>` (6.53 s to 10.53 s): the countdown ring (recurring element 4) empties in the top-right corner. Nothing else moves.
- **The device: a straightedge laid along the tops of the volumes.** s1 (10.53 s): on "zero" (12.61 s) a shelf of three 0 stubs; on "leaves" (14.37 s) a straightedge is laid across their tops: it is flat, it never goes down, and *in order ✓* lights by it. On "copies" (16.93 s) a second shelf, 3, 3, 3, *copy the first element everywhere*, and the straightedge lies flat on it too.
- On "Neither" (19.25 s) both shelves get a red tag, *sorts nothing*. On "which" (23.29 s) dashed outlines of the missing 1 and 2 appear beside the 3, 3, 3 shelf.

**S2.5: Nothing lost**
- The second promise: the final slice is a permutation of the original one.
  ```rust
  #[ensures((^v)@.permutation_of(v@))]
  ```
- `permutation_of`: same length, and every value appears the same number of times in both. `[3, 1, 2]` and `[1, 2, 3]`: one of each.
- The cheating sort fails it: zero appears three times in its output and not at all in the input. With both promises written, the contract is complete.

*Voiceover (recorded, F09, 32.0 s; cues s1 6.08 · s2 21.76):*
> So here's the second promise: the final slice is a permutation of the original one. {s1} Permutation of has a precise meaning. Two sequences are permutations of each other when they have the same length and every value appears the same number of times in both. Three, one, two and one, two, three: one of each. {s2} The cheating sort fails it. Zero appears three times in its output, and not at all in the input. With both promises written, the contract is complete.

*Animation, slide S2-5 · Nothing lost*
- On "second" (0.88 s) `ensures` rail 2 fills with `#[ensures((^v)@.permutation_of(v@))]`; on "permutation" (3.60 s) `permutation_of` lights.
- **The device: a catalogue drawer of cards, one per value, each counting copies on both shelves.** s1 (6.08 s): the shelf going in (3, 1, 2) and the one coming out (1, 2, 3) stand side by side. On "length" (13.12 s) a tag under each, *3 volumes*. On "every" (13.92 s) a catalogue card is drawn for each value, 1, 2 and 3, each with two columns, *in* and *out*; on "both." (16.68 s) one tally stroke drops into each column as the matching volume lights. On "each." (21.04 s) every card reads 1 | 1.
- s2 (21.76 s): on "cheating" (21.92 s) the output shelf is replaced by 0, 0, 0. On "Zero" (23.84 s) a new card, 0, takes three strokes in *out*; on "not" (26.56 s) it shows none in *in*, and its edge turns red; cards 1, 2 and 3 now read 1 | 0.
- On "complete." (31.76 s) the contract card shows both rails filled, tabs *1 · in order* and *2 · nothing lost*.

**S2.6: Compiles, but no proof yet**
- With the contract written, the project compiles: `cargo creusot --only=coma` checks the contract without trying to prove it.
- A full `cargo creusot` run fails: the postconditions aren't proved. *(Terminal drawn as a sketch: not run.)*
- The reason is the loop: the provers don't simulate a loop pass by pass. To them a loop could do anything to the slice it changes, unless you say what stays true. That is the job of a loop invariant.

*Voiceover (recorded, F10, 29.0 s; cues s1 8.96 · s2 14.40):*
> With the contract written, the project compiles: dash dash only equals coma checks the contract without trying to prove it. {s1} But a full cargo creu-zoh run fails. The postconditions aren't proved. {s2} The reason is the loop. The provers don't simulate a loop pass by pass. As far as they're concerned, a loop could do anything to the slice it changes, unless you tell them what stays true. That's the job of a loop invariant.

*Animation, slide S2-6 · Compiles, but no proof yet*
- On "compiles:" (2.08 s) a small terminal labelled *sketch* types `$ cargo creusot --only=coma`; on "checks" (6.08 s) a green line under it, *contract checked, no proof attempted*.
- s1 (8.96 s): on "full" (9.32 s) the next prompt, `$ cargo creusot`. The prover box (recurring element 3) appears beside it and two call slips, *1 · in order* and *2 · nothing lost*, slide in; on "fails." (10.96 s) both come back with a red corner, and on "proved." (13.52 s) the terminal line *postconditions not proved* prints in red.
- **`skew`, the video's only one.** s2 (14.40 s): on "loop." (15.52 s) the loop is drawn as a closed slate box between the shelf going in (3, 1, 2) and an empty shelf coming out. On "simulate" (17.36 s) the prover box's view of the inside stays blank. On "anything" (22.20 s) the shelf coming out fills with volumes and shears left and right, sloping through angles, its numbers unreadable, for about two seconds; on "true." (25.68 s) it stops, still slanted: *after the loop: anything, as far as the provers know*.
- On "invariant." (28.00 s) an empty rail with the loop glyph appears on the loop box: *invariant?*

---

## S3. The loop invariant (~3.8 min) *[p. 23]*

**S3.1: What an invariant is**
- An invariant is a statement about the loop's variables that's true every time the loop is about to test its condition. Creusot checks two things:
  1. it holds when the loop is entered;
  2. one pass of the body, from any state where the invariant holds and the condition is true, ends in a state where it holds again.
- In return, after the loop you may assume the invariant plus "the condition is now false". That is all the provers know about the loop, so the invariant has to say enough.

*Voiceover (recorded, F11, 33.3 s; cues s1 9.28 · s2 12.48 · s3 21.76):*
> An invariant is a statement about the loop's variables that's true every time the loop is about to test its condition. Creu-zoh checks two things. {s1} First, that it holds when the loop is entered. {s2} Second, that one pass of the body, starting from any state where the invariant holds and the condition is true, ends in a state where it holds again. {s3} In return, after the loop, you get to assume the invariant, plus the fact that the condition is now false. That's all the provers know about the loop, so the invariant has to say enough.

*Animation, slide S3-1 · What an invariant is*
- **The device: a ribbon bookmark carried round the loop and checked every time it passes the test.** On "statement" (1.28 s) a lilac ribbon bookmark appears, labelled *invariant*. On "test" (5.64 s) the loop is drawn as a ring with one marked point, *test the condition*, and the bookmark clips to that point.
- s1 (9.28 s): on "holds" (10.40 s) an arrow comes in from a box *before the loop* to the test point; on "entered." (11.52 s) a small ✓ on the arrow and the caption *1 · holds on entry*.
- s2 (12.48 s): on "pass" (13.84 s) a dot carrying the bookmark leaves the test point and starts round the ring (*one pass of the body*). On "any" (15.72 s) faint copies of the dot appear at the start, several states, each with its bookmark, under *condition true*. On "again." (20.64 s) every copy arrives back at the test point with its bookmark still on: *2 · each pass keeps it*.
- s3 (21.76 s): on "after" (22.88 s) an exit arrow runs from the test point to a box *after the loop*; on "assume" (24.56 s) the bookmark slides along it into the box, and on "false." (27.60 s) a second line joins it, *+ the condition is false*. On "enough." (32.56 s) the box's border brightens; nothing else enters it.

**S3.2: In order, so far**
- The invariant has two clauses, each mirroring one of the promises. The first is *in order, so far*:
  ```rust
  #[invariant(forall<i, j> 0 <= i && i < j && j < n@
              ==> v@[i] <= v@[j])]
  ```
- The same formula as the first promise, about the current slice `v@`, with one change: `j` stops at `n`, not at the end. So the first `n` elements are in order.
- That is exactly what the gnome keeps true: everything behind it is sorted; everything from `n` on hasn't been sorted yet.

*Voiceover (recorded, F12, 28.1 s; cues s1 8.16 · s2 20.48):*
> The invariant has two clauses, and each mirrors one of the promises. The first is in order, but only so far. {s1} It's the same formula as before, about the current slice, v at, with one change: j stops at n, not at the end. So it says the first n elements are in order. {s2} That's exactly what the gnome keeps true. Everything behind it is sorted, and everything from n onwards hasn't been sorted yet.

*Animation, slide S3-2 · In order, so far*
- **`mirror`, the video's only one.** On "mirrors" (2.72 s) the contract card's two `ensures` rails reflect downward across a faint horizontal line for about two seconds, and the reflection settles as two empty `invariant` rails with the loop glyph, under the `while`. On "first" (4.88 s) the first invariant rail fills with its two lines; on "far." (7.28 s) the second rail dims, waiting.
- s1 (8.16 s): `ensures` 1 and `invariant` 1 sit one above the other. On "current" (10.72 s) `(^v)@` above and `v@` below light together; on "stops" (14.84 s) `v@.len()` above and `n@` below light, `n@` gold.
- **The device: a bookend at `n`.** s2 (20.48 s): the shelf 1, 3, 2 with the hat at `n = 2`. On "keeps" (21.88 s) a bookend (recurring element 1, from here on) slides in just before the hat. On "behind" (23.52 s) the volumes before it brighten, *sorted so far*; on "onwards" (26.00 s) the volumes from `n` on dim, *not yet*.

**S3.3: A snapshot of the input**
- The second clause says nothing was lost so far. But compared to what? Inside the loop, `v` has already changed. It needs a name for the slice as it was before the loop: take a snapshot.
  ```rust
  let old_v = snapshot! { v };
  ```
- A snapshot is purely logical: it can be read in contracts and invariants, not by the program. At run time it is nothing at all: no space, no work.
- `old_v` is a snapshot of a mutable borrow (`Snapshot<&mut [usize]>`). In `(**old_v)@`, the first `*` opens the snapshot, the second follows the borrow, and `@` gives the sequence. The shorter `old_v@` is accepted too.

*Voiceover (recorded, F13, 40.4 s; cues s1 15.52 · s2 26.88):*
> The second clause says nothing was lost so far. But lost compared to what? Inside the loop, v has already changed. We need a name for the slice as it was before the loop. So before the loop, take a snapshot. {s1} A snapshot is purely logical. It can be read in contracts and invariants, but not by the program. At run time it's nothing at all: it takes no space and does no work. {s2} Here old v is a snapshot of a mutable borrow. Star old v opens the snapshot, a second star follows the borrow, and the at sign gives the sequence. The shorter old v at is accepted too.

*Animation, slide S3-3 · A snapshot of the input*
- On "lost" (2.08 s) the second invariant rail shows `v@.permutation_of( ? )`, the `?` gold. On "changed." (8.16 s) the shelf below has already moved to 1, 3, 2 (hat at 1), and on "before" (11.12 s) a dashed outline of 3, 1, 2 hovers over it, the slice as it was.
- **`halftone`, the video's only one.** On "snapshot." (14.40 s) the line `let old_v = snapshot! { v };` sets in teal above the `while`, and the dashed 3, 1, 2 develops into a photograph of the shelf: a teal print whose image forms in halftone dots over about two and a half seconds, then flattens to a plain teal print (the effect stops; the print stays).
- s1 (15.52 s): on "contracts" (18.84 s) the print slides up beside the invariant rail; on "program." (21.04 s) a blue arrow from the code reaches for it and passes through, reading nothing. On "nothing" (23.20 s) a thin bar *program memory* under the code shows the snapshot's share: zero width: *no space, no work*.
- s2 (26.88 s): `(**old_v)@` sets in under the print, each part to be lit in turn. On "Star" (30.56 s) the first `*` lights and the print's sleeve opens (*the snapshot*); on "second" (33.28 s) the second `*` lights and a thread runs from the print to the loan slip of S2-2 (*the borrow*); on "sequence." (36.48 s) `@` lights and `[3, 1, 2]` appears. On "shorter" (37.72 s) `old_v@` sets in beside it, *accepted too*.

**S3.4: Nothing lost, so far**
- The second clause: the current slice is a permutation of the old one.
  ```rust
  #[invariant(v@.permutation_of((**old_v)@))]
  ```
- Why it stays true: the only line that changes the slice is `v.swap(n - 1, n)`, and creusot-std gives `swap` a contract: both indices in bounds, and the final slice is the old one with those two elements exchanged.
  ```rust
  #[requires(i@ < self@.len())]
  #[requires(j@ < self@.len())]
  #[ensures((^self)@.exchange(self@, i@, j@))]
  fn swap(&mut self, i: usize, j: usize);
  ```
- creusot-std also proves that any exchange is a permutation, and permutations chain: after any number of swaps, the slice is still a permutation of the input.

*Voiceover (recorded, F14, 31.5 s; cues s1 5.92 · s2 20.56):*
> Now the second clause reads naturally: the current slice is a permutation of the old one. {s1} Why does it stay true? The only line that changes the slice is the swap, and Creu-zoh's standard library gives swap a contract: both indices must be in bounds, and the final slice is the old one with those two elements exchanged. {s2} Creu-zoh's library also proves that any exchange is a permutation, and permutations chain. So after any number of swaps, the slice is still a permutation of the input.

*Animation, slide S3-4 · Nothing lost, so far*
- On "naturally:" (1.60 s) the second invariant rail fills: `#[invariant(v@.permutation_of((**old_v)@))]`; on "old" (4.80 s) the teal print from S3-3 (callback, a plain print) slides beside `(**old_v)@`.
- s1 (5.92 s): on "swap," (9.92 s) a small code chip `v.swap(n - 1, n);` lights blue, the only line that changes the slice. On "contract:" (13.04 s) `swap`'s contract card (creusot-std) unfolds from it; on "bounds," (15.60 s) its two `requires` lines light; on "exchanged." (19.40 s) the `ensures` line lights and two volumes on a short shelf trade places.
- **The device: shelf states joined by exchange links, the catalogue cards never changing.** s2 (20.56 s): on "permutation," (23.76 s) the catalogue cards of S2-5 (callback) sit under the swapped shelf, every tally unchanged: *an exchange is a permutation*. On "chain." (26.00 s) three shelves, 3, 1, 2 → 1, 3, 2 → 1, 2, 3, link up left to right, each link labelled *permutation*, and one long arc draws from the first to the last. On "input." (31.04 s) the arc's label reads *a permutation of the input*.

**S3.5: The annotated loop**
- Everything together: two promises above the function, a snapshot, and the two invariant clauses just above the `while`.
  ```rust
  #[ensures(forall<i, j> 0 <= i && i < j && j < v@.len()
            ==> (^v)@[i] <= (^v)@[j])]
  #[ensures((^v)@.permutation_of(v@))]
  pub fn gnome_sort(v: &mut [usize]) {
      let old_v = snapshot! { v };
      let mut n = 0;
      #[invariant(forall<i, j> 0 <= i && i < j && j < n@
                  ==> v@[i] <= v@[j])]
      #[invariant(v@.permutation_of((**old_v)@))]
      while n < v.len() {
          if n == 0 || v[n - 1] <= v[n] {
              n += 1;
          } else {
              v.swap(n - 1, n);
              n -= 1;
          }
      }
  }
  ```
- Stepping forward, the prefix grows by one: it was in order, and the new element is at least the one before it, so the longer prefix is in order too, by transitivity, which the provers know for numbers.
- The bounds: every index in range, `n` never below zero. `n == 0` is tested first; when it is true the right side of `||` isn't evaluated, so `n - 1` is only computed when `n` is positive.

*Voiceover (recorded, F15, 42.5 s; cues s1 8.88 · s2 24.88):*
> Here's everything together: two promises above the function, a snapshot, and the two invariant clauses written just above the while. {s1} When the gnome steps forward, the prefix grows by one. The prefix was in order, and the new pot is at least the one before it, so the longer prefix is in order too. That last step uses transitivity, which the provers know about numbers. {s2} The proof also covers the bounds. Every index must be in range and n must never go below zero. That works because n equals zero is tested first: when it's true, the right side isn't evaluated, so n minus one is only computed when n is positive.

*Animation, slide S3-5 · The annotated loop*
- On "together:" (0.88 s) the full function builds in a panel on the left at small size, part by part: on "promises" (2.16 s) the two `ensures`, on "snapshot," (4.00 s) the `snapshot!` line, on "invariant" (5.52 s) the two `invariant`s, on "while." (7.84 s) the `while` and its body.
- **The device: a fan of `≤` arcs closing by transitivity.** s1 (8.88 s): `n += 1;` lights blue, and beside the panel a shelf 1, 2, 4 | 5 with the bookend after 4. On "grows" (11.28 s) the bookend moves one place right, taking in 5. On "least" (15.60 s) one lilac `≤` arc joins 4 and 5. On "transitivity," (21.36 s) arcs fan out from every earlier volume to 5, each one closing as a chain `1 ≤ 2 ≤ 4 ≤ 5` is followed: *transitivity*.
- s2 (24.88 s): on "bounds." (26.24 s) three call slips leave the panel for the prover box (recurring element 3): `v[n - 1]`, `v[n]`, `n -= 1`. On "first:" (34.64 s) `n == 0 ||` lights gold. On "isn't" (37.36 s) with a chip `n = 0`, the right side `v[n - 1] <= v[n]` goes dark: *not evaluated*; on "positive." (41.68 s) the chip turns to `n = 1` and the right side lights again; the `v[n - 1]` slip comes back with a green corner.

**S3.6: Pause: why does a step back keep the prefix sorted?**
- Question: *After a swap, n goes down by one. Why are the first n elements still in order?* Example (*for example*): `[1, 4, 6, 5, 2]` with `n = 3`; 6 and 5 are swapped, giving `[1, 4, 5, 6, 2]`, and `n` becomes 2.
- Answer: the swap didn't touch them. It only exchanged the elements at `n - 1` and `n`. After the step back, the prefix stops just before those two, so it is exactly the part that was already sorted, unchanged.

*Voiceover (recorded, F16, 25.9 s; cues s1 11.31; pause 4.0 s at 7.31):*
> Your turn. After a swap, n goes down by one. Why are the first n elements still in order? <gap 4> {s1} Because the swap didn't touch them. It only exchanged the elements at n minus one and n. After the step back, the prefix stops just before those two, so it's exactly the part that was already sorted, unchanged.

*Animation, slide S3-6 · Pause: why does a step back keep the prefix sorted?*
- On "turn." (0.32 s) the gold question card sets in on the left. On "swap," (1.88 s) the shelf 1, 4, 6, 5, 2, bookend after 6, hat at `n = 3`: 6 and 5 trade places. On "down" (3.04 s) the hat and the bookend step back one, to `n = 2`. On "order?" (6.88 s) the two volumes before the bookend outline in gold. The top-right corner is empty.
- `<gap 4>` (7.31 s to 11.31 s): the countdown ring empties in the top-right corner. Nothing else moves.
- **The device: the swap's reach drawn as a bracket, and the prefix as a tracing laid over its old self.** s1 (11.31 s): on "touch" (12.59 s) a gold bracket stands over positions 2 and 3 only, the swap's reach. On "exchanged" (14.03 s) its feet are labelled `n - 1` and `n` (as they were before the step back).
- On "back," (18.43 s) the bookend sits just left of the bracket's foot. On "unchanged." (24.75 s) a faint tracing of the prefix from before the swap, 1, 4, drops over the prefix and matches it exactly.

**S3.7: After the loop**
- After the loop the provers know the invariant and that the condition is false, so `n` is at least the length.
- Sorted up to `n`, with `n` at least the length, means the whole slice is sorted. A permutation of the input is the second promise word for word. Those are the two postconditions.
- Run `cargo creusot` again and every goal is proved: the two promises, the invariant on entry and on each pass, every index, every subtraction. *(Terminal and goal list drawn as a sketch.)*

*Voiceover (recorded, F17, 29.0 s; cues s1 7.36 · s2 19.04):*
> After the loop, the provers know the invariant, and that the condition is false, so n is at least the length. {s1} Sorted up to n, with n at least the length, means the whole slice is sorted. And a permutation of the input is the second promise word for word. Those are the two postconditions. {s2} Run cargo creu-zoh again, and every goal is proved: the two promises, the invariant on entry and on each pass, every index, and every subtraction.

*Animation, slide S3-7 · After the loop*
- On "invariant," (2.08 s) the two invariant lines; on "false," (4.00 s) a third line `n >= v.len()`; on "length." (6.32 s) on the shelf 1, 2, 3 the hat stands over the empty slot past the end.
- s1 (7.36 s): on "Sorted" (7.36 s) the bookend is at the end of the shelf; on "whole" (10.92 s) the *sorted so far* glow covers every volume, and in the first invariant line `n@` turns into `v@.len()`, the line now reading like `ensures` 1. On "permutation" (12.88 s) the second line lines up under `ensures` 2; on "postconditions." (17.52 s) both `ensures` rails on the contract card light.
- **The device: the prover's goal list, worked through slip by slip** (labelled *sketch*). s2 (19.04 s): on "cargo" (19.28 s) the terminal prompt `$ cargo creusot`; the prover box (recurring element 3) holds an empty list. Slips arrive and turn green one group at a time: on "promises," (23.12 s) the two promises; on "entry" (24.80 s) *invariant on entry*; on "pass," (25.76 s) *invariant kept by each pass*; on "index," (26.88 s) the index slips; on "subtraction." (28.20 s) `n -= 1`. No stamp.

---

## S4. Any ordered type (~1.6 min) *[pp. 23–24]*

**S4.1: Any ordered type**
- So far it only sorts `usize`. To sort any type that can be compared:
  ```rust
  pub fn gnome_sort<T>(v: &mut [T])
  where
      T: Ord + DeepModel,
      T::DeepModelTy: OrdLogic,
  {
      /* ... */
  }
  ```
- In Rust, totally ordered types implement `Ord`: that is what makes the comparison in the code work.
- Creusot asks for two more things: the type must have a deep model, and that model's type must implement `OrdLogic`. `Ord` is about what the program runs; `OrdLogic` is about what `<=` means inside a contract.

*Voiceover (recorded, F18, 27.6 s; cues s1 6.32 · s2 12.96):*
> So far it only sorts u-sizes. Let's make it sort any type that can be compared. {s1} In Rust, totally ordered types implement Ord. That's what makes the comparison in the code work. {s2} Creu-zoh asks for two more things. The type must have a deep model, and that model's type must implement Ord Logic. Ord is about what the program runs. Ord Logic is about what less-or-equal means inside a contract.

*Animation, slide S4-1 · Any ordered type*
- **The device: each volume dropping its catalogue card, and the cards filing themselves in order.** On "u-sizes." (1.76 s) a shelf label `[usize]` on the shelf's edge; on "any" (4.16 s) it peels off and `[T]` replaces it, and the volumes' numbers fade to plain spines of mixed widths, *any type*. The generic signature sets in above, blue, its `where` lines still blank.
- s1 (6.32 s): on "Ord." (9.12 s) `T: Ord` fills and `Ord` lights blue; on "comparison" (10.80 s) two volumes tilt toward each other with a blue `<=` between them: *what the code runs*.
- s2 (12.96 s): on "deep" (16.48 s) `+ DeepModel` fills, lilac, and each volume drops a catalogue card (its deep model) into a drawer below the shelf; on "Logic." (20.16 s) `T::DeepModelTy: OrdLogic` fills and the cards slide into catalogue order.
- On "runs." (22.56 s) the blue `<=` between the volumes is labelled *program*; on "contract." (26.80 s) a lilac `<=` between two cards is labelled *contract*.

**S4.2: Two kinds of less-or-equal**
- There are really two less-or-equals. In the code, `a <= b` calls the type's `Ord` implementation: ordinary code someone wrote. In a contract, `<=` has to be a genuine mathematical order, with laws the provers can use, like transitivity (which the forward step needed). That is `OrdLogic`.
- The deep model connects the two. It maps each value to a logical model, and creusot-std specifies the comparison in code: its answer is the comparison of the two deep models.
  ```rust
  #[ensures(result == (self.deep_model() <= other.deep_model()))]
  fn le(&self, other: &Rhs) -> bool;
  ```
- For integers, the deep model is just the number, which is why the `usize` version never mentioned it.

*Voiceover (recorded, F19, 40.7 s; cues s1 22.48 · s2 35.20):*
> Why two? Because there are really two less-or-equals. In the code, a less-or-equal b calls the type's Ord implementation, which is ordinary code someone wrote. In a contract, less-or-equal has to be a genuine mathematical order, with laws the provers can use, like transitivity, which the forward step needed. That's Ord Logic. {s1} The deep model connects the two. It maps each value to a logical model, and Creu-zoh's standard library specifies the comparison in code: its answer is the comparison of the two deep models. {s2} For integers, the deep model is just the number, which is why the u-size version never mentioned it.

*Animation, slide S4-2 · Two kinds of less-or-equal*
- On "two" (2.24 s) two `≤` signs, left and right. On "code," (4.40 s) the left one becomes `a <= b`, blue, on a closed box *calls `Ord`*; on "implementation," (7.60 s) the box's lid lifts on a few greyed lines of code (*illustration: any code someone wrote*).
- On "contract," (11.20 s) the right one becomes a lilac `≤`; on "laws" (15.68 s) three small law cards hang under it, *total*, *transitive*, *…*; on "transitivity," (17.68 s) *transitive* lights, and on "forward" (19.20 s) a thumbnail of S3-5's fan of arcs (callback) flashes under it.
- **The device: a bridge between the two `≤`s, carrying `le`'s contract.** s1 (22.48 s): on "connects" (23.28 s) a bridge spans the gap. On "maps" (24.88 s) the volumes `a` and `b` on the left each drop a catalogue card that slides across the bridge to the right. On "specifies" (28.96 s) `le`'s contract settles on the bridge's deck, lilac. On "answer" (31.92 s) a lamp on each side lights, the same colour: `result` on the left, `a.deep_model() <= b.deep_model()` on the right.
- s2 (35.20 s): on "integers," (35.36 s) a volume `7usize` drops a card reading `7` (*for example*); on "never" (39.76 s) the bridge thins to a plain line: for integers the deep model is the number itself.

**S4.3: The contract, generalized**
- In the contract and the invariant, the comparisons change to match: instead of comparing two elements, compare their deep models (`v@[i].deep_model() <= v@[j].deep_model()`). Nothing else changes, and the proof goes through as before.
  ```rust
  #[ensures(forall<i, j> 0 <= i && i < j && j < v@.len()
            ==> (^v)@[i].deep_model() <= (^v)@[j].deep_model())]
  ```
- Or take the deep model of the whole slice (the sequence of its elements' models) and state sortedness about that in one go, as the tested example does: `#[ensures(sorted((^v).deep_model()))]`, with a small `sorted` logic function (named only).
- For your own structs, Creusot can derive a deep model, and derive `OrdLogic` for it: `#[derive(DeepModel)]` with `#[DeepModelTy(derive(OrdLogic, PartialOrdLogic))]`.

*Voiceover (recorded, F20, 28.5 s; cues s1 12.32 · s2 20.56):*
> In the contract and the invariant, the comparisons change to match. Instead of comparing two elements, compare their deep models. Nothing else changes, and the proof goes through as before. {s1} You can also take the deep model of the whole slice, which is the sequence of its elements' models, and state sortedness about that in one go. {s2} And for your own structs, Creu-zoh can derive a deep model, and derive Ord Logic for it, so your types can be sorted and proved too.

*Animation, slide S4-3 · The contract, generalized*
- On "comparisons" (2.24 s) the `<=` in `ensures` 1 and in `invariant` 1 light on the contract card. On "deep" (7.36 s) each side of each comparison grows `.deep_model()`, the text widening in place. On "Nothing" (8.72 s) the rest of the card brightens once, unchanged.
- s1 (12.32 s): on "whole" (14.16 s) the catalogue cards of the whole shelf (S4-1's drawer) gather into one row, `(^v).deep_model()`; on "one" (19.44 s) the alternative line `#[ensures(sorted((^v).deep_model()))]` sets in beside the long one, with a dim note *`sorted`: a small logic function*.
- **`flannel`, the video's only one.** s2 (20.56 s): on "structs," (21.20 s) a new volume stands at the end of the shelf, its spine labelled `struct` (*your own type*). On "derive" (22.64 s) `#[derive(DeepModel)]` sets in above it and the volume takes a cloth binding, a flannel weave spreading over the spine for about two and a half seconds; on "Ord" (24.64 s) `#[DeepModelTy(derive(OrdLogic, PartialOrdLogic))]` sets in and the volume drops its own catalogue card. On "sorted" (26.96 s) it is shelved in its place among the others.

---

## S5. What the tick means (~1.1 min) *[p. 24]*

**S5.1: If it returns**
- What the tick proved: *if* gnome sort returns, the slice is in order and nothing was lost.
- By default Creusot proves this conditional promise, called **partial correctness**. It doesn't promise that the function returns at all: a loop that ran forever would satisfy the contract.
- You can ask for more: add `#[check(terminates)]` to the function, and Creusot also has to prove termination. For a loop that means a variant, `#[variant(…)]`: a quantity that strictly decreases on every pass and can't decrease forever.

*Voiceover (recorded, F21, 36.4 s; cues s1 7.92 · s2 22.16):*
> So what exactly did the tick prove? That if gnome sort returns, the slice is in order and nothing was lost. {s1} Notice the if. By default, Creu-zoh proves this kind of conditional promise, called partial correctness. It doesn't promise that the function returns at all. A loop that ran forever would satisfy the contract. {s2} You can ask for more. Add check terminates to the function, and Creu-zoh also has to prove termination. For a loop, that means a variant: a quantity that strictly decreases on every pass, and can't decrease forever.

*Animation, slide S5-1 · If it returns*
- On "tick" (1.60 s) a small green tick (the end of S3-7) sits at the top. On "returns," (4.24 s) a sentence card builds under it: *If gnome_sort returns, the slice is in order and nothing was lost.*
- **The device: the returns trolley that never arrives** (callback S2-2). s1 (7.92 s): on "if." (8.80 s) the word *If* lifts out of the card in gold and grows. On "partial" (14.00 s) the label *partial correctness*. On "forever" (19.28 s) the returns trolley sets off toward the empty `^v` frame, but its path bends into a closed loop and it circles; on "satisfy" (20.04 s) the frame stays empty and the contract card stays unbroken, *nothing comes back, so no promise is broken*. The trolley keeps circling only until s2.
- s2 (22.16 s): on "check" (24.16 s) `#[check(terminates)]` sets in above the signature, lilac. On "variant:" (30.56 s) `#[variant(…)]` sets in above the `while`. On "strictly" (32.32 s) a single bar beside it shortens by one notch per pass of the loop ring; on "forever." (35.68 s) a floor line at zero appears under it: *can't decrease forever*.

**S5.2: Pause: why not n?**
- Question: *Why can't `n` be the variant? Or the length minus `n`?*
- Answer: neither moves in one direction. `n` goes up when the gnome steps forward and down when it swaps; the length minus `n` does the opposite. A variant has to shrink on every single pass. Finding one that does is a challenge, left open.

*Voiceover (recorded, F22, 27.9 s; cues s1 9.40; pause 4.0 s at 5.41):*
> One last question. Why can't n be the variant? Or the length minus n? <gap 4> {s1} Because neither one moves in one direction. N goes up when the gnome steps forward and down when it swaps, and the length minus n does the opposite. A variant has to shrink on every single pass. Finding one that does is a nice challenge, and it's where termination proofs get interesting.

*Animation, slide S5-2 · Pause: why not n?*
- On "question." (0.56 s) the gold question card sets in on the left. On "variant?" (2.88 s) the trail of `n` from S1-2 (callback), 0 1 0 1 2 1 2 3, draws back under it; on "minus" (4.56 s) a dashed second trail, `len - n`: 3 2 3 2 1 2 1 0. The top-right corner is empty.
- `<gap 4>` (5.41 s to 9.40 s): the countdown ring empties in the top-right corner. Nothing else moves.
- **The device: each step of the two trails coloured by direction.** s1 (9.40 s): on "direction." (11.24 s) both trails split into segments. On "up" (13.00 s) the rising segments of `n` turn green with small up-ticks; on "down" (15.32 s) its falling segments turn red. On "opposite." (18.36 s) the dashed `len - n` trail colours the other way round.
- On "shrink" (20.44 s) a thin lilac guide line falls from left to right across the plot, *a variant: down on every pass*, touching neither trail. On "challenge," (24.80 s) `#[variant(?)]` with a gold `?` sets in under the plot, and stays open.

---

## S6. Outro (~0.8 min) *(no source pages)*

**S6.1: Three ingredients**
- To prove a sort, three ingredients:
  1. a two-part contract about the final value: in order, and a permutation of the input;
  2. a loop invariant that mirrors it, so far: a sorted prefix, and a permutation of a snapshot taken before the loop;
  3. to sort any type, a logical order: a deep model whose type implements `OrdLogic`, linked to the comparison the code actually runs.

*Voiceover (recorded, F23, 27.5 s; cues s1 4.40 · s2 10.72 · s3 18.48):*
> Let's recap. To prove a sort, you need three ingredients. {s1} A two-part contract about the final value: in order, and a permutation of the input. {s2} A loop invariant that mirrors it, so far: a sorted prefix, and a permutation of a snapshot taken before the loop. {s3} And to sort any type, a logical order: a deep model whose type implements Ord Logic, linked to the comparison your code actually runs.

*Animation, slide S6-1 · Three ingredients*
- **The device: three cards filed behind the drawer's tabs** (callback S0-2). On "three" (2.96 s) the catalogue drawer of S0-2 slides back out, its four tabs standing.
- s1 (4.40 s): a lilac card files in behind *the promise*: *a two-part contract*, `(^v)` in order; on "permutation" (8.80 s) its second line, `permutation_of(v@)`.
- s2 (10.72 s): a lilac card with the loop glyph files in behind *the loop*: *an invariant that mirrors it*, sorted prefix; on "snapshot" (16.16 s) its second line, a permutation of the teal print (callback S3-3, a plain print).
- s3 (18.48 s): a lilac card files in behind *any ordered type*: *a logical order*, `DeepModel` + `OrdLogic`; on "linked" (24.64 s) a small copy of S4-2's bridge (callback) joins the card to a blue `<=`.

**S6.2: In order, nothing lost**
- Eleven lines of Rust, a handful of lines of specification, and a proof that holds for every slice you could ever pass in, not just the ones you'd think to test.
- If it returns, the slice is sorted, and every element that went in came back out.
- **In Order, Nothing Lost.**

*Voiceover (recorded, F24, 17.9 s; cues s1 10.32 · s2 15.76):*
> Eleven lines of Rust, a handful of lines of specification, and a proof that holds for every slice you could ever pass in, not just the ones you'd think to test. {s1} If it returns, the slice is sorted, and every element that went in came back out. {s2} In order, and nothing lost.

*Animation, slide S6-2 · In order, nothing lost*
- On "Eleven" (0.00 s) the eleven lines of `gnome_sort` set in, blue, on the left; on "handful" (1.84 s) the five lines of specification slot in between them (two `ensures`, the `snapshot!`, two `invariant`s).
- **`tile`, the video's only one.** On "every" (5.36 s) the shelf 3, 1, 2 beside the code tiles outward into a wall of shelves, each holding a different slice (*illustration*), for about three seconds. On "test." (9.20 s) the tiling stops; a handful of shelves near the middle are outlined in gold, *the ones you'd test*, a tiny part of the wall.
- s1 (10.32 s): on "sorted," (12.32 s) every shelf in the wall settles, tops rising left to right; on "came" (14.56 s) each shelf's catalogue card count lights once, the same as before.
- s2 (15.76 s): the wall dims to a band. On "order," (16.00 s) *In Order,* sets in over it; on "nothing" (17.04 s) *Nothing Lost*. No series line.

---

## Appendix A: Facts and corrections

Nothing was run. Every check below was made by reading the source and the Creusot repository at commit 4e12205, as recorded in the old outline's Check notes. The details bear on what is shown.
1. **The code.** `gnome_sort` on `&mut [usize]` (S1-1) is the source's. The tested example, `examples/gnome_sort.rs`, uses `i` and `Vec<T>` and is generic. The `n == 0 ||` short-circuit is what makes `v[n - 1]` and `n -= 1` safe; the bounds goals depend on it (S3-5).
2. **The contract.** `v@` in a contract is the slice's contents when the function is called; `^v` is the final value, handed back when the borrow ends: Creusot models a `&mut` as a current value plus a final ("prophecy") value. Sortedness: `forall<i, j> 0 <= i && i < j && j < v@.len() ==> (^v)@[i] <= (^v)@[j]`; `forall` and `==>` are Pearlite's "for all" and "implies". `permutation_of` (creusot-std `logic/seq/permutations.rs`) is defined as the same length and the same count of every element (S2-5's catalogue cards).
3. **`--only=coma`** compiles and checks the contract without attempting a proof; the source says the full `cargo creusot` fails until there is an invariant. Neither was run: both terminals are sketches (S2-6, S3-7).
4. **Snapshots.** `Snapshot<T>` is a zero-sized struct, and dereferencing it in program code is ruled out (`#[requires(false)]`): hence "takes no space and does no work" (S3-3). `old_v: Snapshot<&mut [usize]>`, so the old contents are `(**old_v)@`; the tested example writes `old_v@`, because `@` looks through the references (*addition*: both forms work).
5. **Why clause 2 survives a swap** (*addition*). `slice::swap` promises `(^self)@.exchange(self@, i@, j@)` (with `i@ < self@.len()` and `j@ < self@.len()` as preconditions), and `permutation_of` comes with the lemma that any exchange is a permutation; permutations chain (S3-4).
6. **Why clause 1 survives.** Forward: `v[n-1] <= v[n]` joins the sorted prefix, by transitivity (one of `OrdLogic`'s laws; for `usize` the provers know it about integers). Backward: the swap touches only `n-1` and `n`, and the new prefix stops before `n-1` (pause 2). On exit `n >= len`, so clause 1 covers the whole slice (S3-7).
7. **The generic version** (*addition*). creusot-std's spec for `PartialOrd::le` is `result == (self.deep_model() <= other.deep_model())`: the bridge between the `<=` the code runs and the `<=` the contract means (S4-2). For machine integers the deep model is the integer value (`DeepModelTy = Int`). `OrdLogic` carries laws (totality, transitivity and others) that the provers use. A slice also has a deep model, the sequence of its elements' deep models; `examples/gnome_sort.rs` writes `sorted((^v).deep_model())` with a small `sorted` helper (S4-3). For your own types, `#[derive(DeepModel)]` with `#[DeepModelTy(derive(OrdLogic, PartialOrdLogic))]`, as the old outline's check records; the read-only checkout available now is at a later commit and was not used to change it.
8. **Partial correctness** (*correction*). The source's "you have formally verified the functional correctness" is partial correctness: by default Creusot proves that **if** the function returns, the contract holds. `#[check(terminates)]` asks for termination, which for a loop needs a `#[variant]`: a quantity that strictly decreases. The source leaves termination as a bonus; the video says what the voice says and leaves the variant open (S5-1, S5-2).
9. **Illustrations in the animations, not from the source,** each labelled on screen where it could be mistaken for data: the volumes and their heights (throughout); the `sort` boxes and the bin (S0-1); the pots (S1-1); the machine-word pixels and `v@[1]` (S2-1); the loan slip and the returns trolley with 1, 2, 3 (S2-2, S5-1); the catalogue cards and tallies (S2-5, S3-4, S4-1); the terminals and goal slips (S2-6, S3-5, S3-7); the bookmark ring (S3-1); the photograph and the memory bar (S3-3); `[1, 2, 4, 5]` (S3-5); `[1, 4, 6, 5, 2]` (S3-6); the greyed `Ord` code and `7usize` (S4-2); the `struct` volume (S4-3); the variant bar (S5-1); the wall of shelves (S6-2).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used, from `tools/gen-narr.mjs` (`SPOKEN`) and `narration/main/F*.txt`. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| Creusot, `cargo creusot` | "Creu-zoh", "cargo creu-zoh" | F02, F05, F06, F10, F11, F14, F17–F21 |
| `usize`, `usize`s | "u-size", "u-sizes" | F03, F18, F19 |
| `OrdLogic` | "Ord Logic" | F18, F19, F20, F23 |
| `DeepModel` | "deep model" | F18–F20, F23 |
| `gnome_sort` | "gnome sort" | F03, F05, F06, F21 |
| `v@`, `v@[i]` | "v at", "v at, index i" | F05, F06, F12 |
| `^v` | "hat v" | F06 |
| `==>` | "the double arrow" | F07 |
| `--only=coma` | "dash dash only equals coma" | F10 |
| `**old_v`, `old_v@` | "star old v", "a second star", "old v at" | F13 |
| `#[check(terminates)]` | "check terminates" | F21 |
| `n - 1` | "n minus one" | F15, F16 |
| `<=` | "less-or-equal", "at most", "no bigger" | F07, F18, F19 |

## Appendix C: Build plan

A Remotion project in `products/in-order-nothing-lost/video/`, built on the Remotion kit at `products/verified-rust/kit/remotion`, with the recorded audio instead of new TTS:
1. **Copy the kit.** `kit.tsx` (palette, `CodeCard` with gutter bars, `Term`, `Mark`), `fx.tsx` (`Fx`, `Illus` for the *illustration* labels), the `secF` time keys, the frame (`Main.tsx`/`Root.tsx`/`index.ts`) and `tools/` (timing, stills, frame, sheet, meta). Recolour to the Creusot palette above: Rust blue, specification lilac (with the loop glyph for invariants), ghost teal, provers slate, proved green, not proved red, trusted orange (unused here), gold highlights; ground #16181d, text #ebe7e0. Write a `motifs.tsx` for the four recurring elements: the shelf (volumes by height, hat, bookend, empty slot), the contract card (rails that open, fill and light), the prover box with call slips, and the countdown ring if the kit's frame lacks one.
2. **Audio.** Copy `deck/audio/F01.mp3 … F24.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 24 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene its `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F24`; scene length is the audio duration plus a 0.3 s tail, and scenes follow each other with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or a recorded time key (`'27.56s'`, the word's start as written in this outline); a helper `at('mathematical', 27.56)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
4. **Pauses.** F08, F16 and F22 each have one 4.0 s gap (at 6.53, 7.31 and 5.41 s). The countdown ring runs exactly over the gap; every other element in those scenes is frozen for its duration, and nothing else is drawn in the top-right corner while the ring is up.
5. **Heavy effects** (`@remotion/effects/<name>`, applied to DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`): `radial-progressive-pixelate` (S2-1), `skew` (S2-6), `mirror` (S3-2), `halftone` (S3-3), `flannel` (S4-3), `tile` (S6-2). **Their parameters are unchecked;** read each `.d.ts` before building. Expected handling: `radial-progressive-pixelate`, `skew`, `mirror`, `halftone` and `tile` transform their input, so wrap only the element they act on (the shelf's machine words; the outgoing shelf; the two `ensures` rails; the dashed shelf turning into the print; the one shelf). `flannel` is likely a generated texture: render it on its own layer and mask it to the volume's spine. Animate the strength from zero and back so each effect starts and ends cleanly inside its window; test each on a full-size still before building the scene round it.
6. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line, terminals labelled *sketch*); then render to `out/in-order-nothing-lost.mp4` (1920×1080), with chapters and captions from the timing data. Expected length about 12:33.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**Build notes (Remotion storyboard, 2026-12-10).** All 24 scenes built in `video/src/scenes/s0–s6.tsx`, with this video's elements in `video/src/motifs.tsx`. Deviations from the slides above:
- **Effect parameters, as checked:** `radialProgressivePixelate({start: q, startBlockSize: 1, endBlockSize: 1 + 30·bell(q)})` over 66 frames from "mathematical" (the sequence is revealed inside a growing circle under it); `skew({x, y, origin: [0.5, 1]})` oscillating from "anything", settling at x 22°, y 6° on "true." and held (still slanted) to the scene's end, about 6.7 s; `mirror({direction: 'vertical', position: 0.5, invert: true})` for 60 frames from "mirrors" (without `invert` it copies the empty lower half upward); `halftone({dotSize: 9, dotSpacing: 9, colorMode: 'solid', invert: true})` for 75 frames from "snapshot.", crossfading to the plain print; `flannel({amount ≤ 0.85, size: 34})` from "derive" to the scene's end (about 6.5 s), spreading up the spine through a clip, so the volume is still cloth-bound when it is shelved on "sorted".
- **`tile` (S6-2):** `tile` repeats alternate copies mirrored, so vertical tiling stood half the shelves on their heads. It runs as five horizontal-only rows (one `tile` per row, each a different slice at its centre), revealed outward by a widening circle from "every"; the spine numbers are hidden while it runs (mirrored digits). On "test." it crossfades to a plain DOM wall on the same grid, each shelf a different slice, which then sorts on "sorted,".
- **S2-5:** the tally strokes drop on the spoken "Three, one, two … one, two, three" (17.52–19.84 s), one per volume, rather than all on "both." (16.68 s).
- **S3-6:** the hat fades on "touch" so the bracket's label stays clear; the bookend stays.
- **Kit pieces replaced locally (motifs.tsx):** a `ProverBox` (the kit's prover box sets "provers" too wide for its box) and a `paint` wrapper for code lines that keeps the `#[` of an attribute split over two lines (the kit's highlighter drops the `#`). In code panels, split spec lines are set whole in lilac.

## Appendix D: Decisions

- **Title.** *In Order, Nothing Lost*, the old deck's title, kept (the old outline's open decision: alternatives *Sorted, Provably* and *Two Promises of a Sort* dropped). The recorded voice closes on "In order, and nothing lost." "(working title)" is gone.
- **Recorded lines that break a rule,** left as recorded (the voiceover is fixed):
  - F03: "Picture a garden gnome walking along a row of flower pots." The garden is another series' metaphor world. On screen the pots are plain outlines for about eight seconds and turn into the shelf on "slice"; after that the gnome is only the gold hat over `n`, and "the pot behind it" (F03), "the new pot" (F15) are drawn as volumes.
  - F22: "Finding one that does is a nice challenge, and it's where termination proofs get interesting." A mild outward-looking line; it names no video or source. On screen only `#[variant(?)]`, left open.
  - F02 "In this video we'll prove a sorting function correct" refers only to this video; fine as it is.
- **On screen versus the old reveal.js deck:**
  - No series line or series wording anywhere; the old outline's "second of three tutorial videos" framing is gone.
  - The old deck's road map of four numbered stops (F02) becomes a catalogue drawer's tab dividers; the old tag pairs *in order ✓ · nothing lost ✗* (F01) become brass label holders on the shelf edge.
  - The old count tables (F09) become catalogue cards with tallies; the old camera bracket for the snapshot (F13) becomes a halftone photograph; the old loop diagram (F11) becomes a ring with a ribbon bookmark; the old green band under the prefix becomes a bookend.
  - The old eight-row trace of the run (F04) becomes one shelf with the trail of `n` plotted under it; the old line chart of `n` (F22) is that trail, called back.
  - The old terminal "✓ all goals proved" (F17) becomes the prover box's goal list worked through slip by slip, labelled *sketch*.
- **Old outline's open decisions, settled:**
  - *Show the `sorted` helper or keep the inline `forall`?* Inline `forall` throughout; the `sorted((^v).deep_model())` form is shown once as the alternative the voice describes (S4-3), with `sorted` named but its body not shown.
  - *Should the termination pause hint at a variant?* No hint. The voice leaves it as a challenge; the screen shows `#[variant(?)]` and the falling guide line only as what a variant must do.
- **Pause 3's answer** in the production frame ends "left open", matching the voice ("a nice challenge"), not the old outline's table.
- **S3-6's example** `[1, 4, 6, 5, 2]` with `n = 3` is the old storyboard's; it is labelled *for example*.
- **Heavy effects.** `radial-progressive-pixelate`, `skew`, `mirror`, `halftone`, `flannel` and `tile` were allotted to this video. Each is used once, for one meaning, for a few seconds, and stops with its element left in a plain state (the halftone print becomes a flat teal print before it is called back in S3-4 and S6-1).

## Appendix E: Coverage

| Frame | Slide | Old outline beat (old `OUTLINE.md`) | Source pages |
|---|---|---|---|
| F01 | S0.1 | §1 Cold open | — |
| F02 | S0.2 | §1 Cold open (title, road map) | — |
| F03 | S1.1 | §2 Gnome sort | p. 22 |
| F04 | S1.2 | §2 Gnome sort (the run) | p. 22 |
| F05 | S2.1 | §3 The promise (recap strip) | p. 22 |
| F06 | S2.2 | §3 The promise (before and after) | pp. 22–23 |
| F07 | S2.3 | §3 The promise (sortedness) | pp. 22–23 |
| F08 | S2.4 | §3 The promise (pause beat 1) | pp. 22–23 |
| F09 | S2.5 | §3 The promise (nothing lost) | p. 23 |
| F10 | S2.6 | §3 The promise (proof fails) | p. 23 |
| F11 | S3.1 | §4 The loop invariant (what an invariant is) | p. 23 |
| F12 | S3.2 | §4 The loop invariant (clause 1) | p. 23 |
| F13 | S3.3 | §4 The loop invariant (the snapshot) | p. 23 |
| F14 | S3.4 | §4 The loop invariant (clause 2) | p. 23 |
| F15 | S3.5 | §4 The loop invariant (the annotated loop) | p. 23 |
| F16 | S3.6 | §4 The loop invariant (pause beat 2) | p. 23 |
| F17 | S3.7 | §4 The loop invariant (exit) | p. 23 |
| F18 | S4.1 | §5 Any ordered type | pp. 23–24 |
| F19 | S4.2 | §5 Any ordered type (two `<=`s) | pp. 23–24 |
| F20 | S4.3 | §5 Any ordered type (the spec rewritten) | p. 24 |
| F21 | S5.1 | §6 What the tick means | p. 24 |
| F22 | S5.2 | §6 What the tick means (pause beat 3) | p. 24 |
| F23 | S6.1 | §7 Outro (recap) | — |
| F24 | S6.2 | §7 Outro (last line) | — |

Page numbers within the range pp. 22–24 are approximate (the old outline tags sections, not frames). Not used, as in the old outline: the pointer to the starting-code repository, the termination page and the "Bonus challenge" wording.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the shelf with its hat and bookend, the contract card, the prover box and call slips, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | two sort boxes; brass label holders on the shelf edge, one per promise | — |
| S0-2 | a catalogue drawer whose tab dividers are the road map | — |
| S1-1 | the voice's flower pots morphing into volumes; the hat hopping and the swap arc | — |
| S1-2 | the trail of `n` plotted under the shelf, one point per pass | — |
| S2-1 | attribute rails above the signature; machine words clearing into a sequence | `radial-progressive-pixelate` |
| S2-2 | the borrow as a loan slip; the final value on the returns trolley | — |
| S2-3 | a gold reading strip along the formula; `i` and `j` pegs with `≤` arcs | — |
| S2-4 | a straightedge laid along the tops of two impostor shelves (pause ring) | — |
| S2-5 | catalogue cards counting copies in and out | — |
| S2-6 | the shelf after an unannotated loop sheared out of shape | `skew` |
| S3-1 | a ribbon bookmark carried round the loop ring past the test point | — |
| S3-2 | the two promises reflected into two invariant rails; the bookend at `n` | `mirror` |
| S3-3 | the snapshot as a photograph developing; its sleeve, thread and sequence unwrapped | `halftone` |
| S3-4 | shelf states joined by exchange links, catalogue cards unchanged (callbacks S2-5, S3-3) | — |
| S3-5 | a fan of `≤` arcs closing by transitivity; the right side of `||` going dark | — |
| S3-6 | the swap's reach as a bracket; a tracing of the prefix laid over itself (pause ring) | — |
| S3-7 | the bookend at the shelf's end; the goal list worked through slip by slip | — |
| S4-1 | volumes dropping catalogue cards that file themselves in order | — |
| S4-2 | a bridge between the two `≤`s carrying `le`'s contract; matching lamps (callback S3-5) | — |
| S4-3 | comparisons growing `.deep_model()`; a cloth-bound volume of your own type | `flannel` |
| S5-1 | the returns trolley circling and never arriving (callback S2-2); a shrinking bar | — |
| S5-2 | the trails of `n` and `len - n` coloured by direction (callback S1-2; pause ring) | — |
| S6-1 | three cards filed behind the drawer's tabs (callbacks S0-2, S3-3, S4-2) | — |
| S6-2 | one shelf tiling into a wall of every slice; the title | `tile` |
