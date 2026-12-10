# Pointers With Permits
### Verifying a raw-pointer linked list with Creusot: a ghost permission for every pointer, an invariant that ties them to the pointers, a view of plain values, and contracts for `new`, `push_back`, `pop_front` and `push_front`
*An explainer for the "Linked list" page of the Creusot user guide (`material/Creusot-guide.pdf`, PDF pp. 25–29; source `guide/src/tutorial/linked_list.md`), with the code it leaves to the reader filled in from the code Creusot actually checks: `examples/linked_list.rs` in the Creusot repository at commit 4e12205, and `src/solutions/ex2_linked_list.rs` in the starter repository creusot-rs/tutorial (commit 92351b1). Where the page and that code disagree, the video follows the code. Everything was read; nothing was installed, built, run or proved.*

A rendered video (Remotion, 1920×1080) of 28 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 28 files `F01.mp3` … `F28.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line, no "part 3", no "as we saw". The screen never says "the guide", "the documentation", "the tutorial", "the exercise", "the solution", "this section" or any section name, and never gives a page number; page tags like *[p. 26]* are production notes only. The recorded voice says one thing that leans on the source's setting, "In the starting code" (F06), left as recorded and listed in Appendix D.
- **No people.** The recorded voice names none, and nothing on screen does. Anything drawn is an object: doors, signs, key cards, a key rack, a letter board. The hotel has no guests and no staff in it.
- **Forward references are dropped** on screen. The voice is fixed; its only look-ahead ("Every contract from here on", F13) points inside this video.
- **Code is real,** copied from `examples/linked_list.rs` at 4e12205 (the code the deck showed, with its variable names `link_ptr`, `link_own`, `own`), without the `#[check(ghost)]` / `#[check(terminates)]` lines, which the starter's solution doesn't have (Appendix D). The first-written versions of `push_back` and `pop_front` (S2.3) are the starter's. Reviewed, never run. Nothing drawn claims to be prover output: there is no Why3 view and no terminal. The `bump` function in S1.1 is not from the list code and is labelled *for example*; the room numbers that stand for addresses are labelled *illustration*. Where the source is out of date or slips, the screen follows the code (Appendix A).
- **The voiceover is fixed.** Same 28 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (25.20 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "permission," (32.48 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (a 0.3 s tail after each clip, no end holds).
- **Three pause beats** (S6.5, S7.3 and S8.2), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-1 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: what a permission holds, what showing it lets a pointer do, what the invariant chains together, what the view keeps and what it hides, what each method hands back or uses up. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below (the corridor, the key rack, the view strip, the prover, the countdown ring) and the callbacks named as callbacks (S5-1 and S6-3 reopen S3-1's card window; S6-5 recalls S4-1's audit and S6-4's "?"; S7-3 recalls S4-2's empty case; S9-1 recalls S7-3's vacant lot; S9-2 reopens S0-2's letter board).
  - The metaphor world of this video is **a hotel**: a link is a room off a corridor, an address is a room number, a permission is the room's key card, the ghost sequence is the key rack behind the front desk, the invariant is the house rules. Plain diagram motion (code highlighting, strips of values, clause-by-clause lighting) needs no metaphor. Nothing is borrowed from the other worlds of this series (lab bench, railway, library, museum, border crossing) or of earlier series (control tower, search parties, workshop, studio, theatre, weather, sport, optics, post office, bank, garden, harbour).
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets or *VERIFIED* stamp; none of the ownership video's devices (no card issued from a slot, no refused swipe, no padlock, vault door or strongbox, no photocopy, no key ring at the end). A ✓ settles a proof on two slides at most (S5-2, S6-5) and is the main idea of only one (S5-2).
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `noise` (S0-1): what lies behind a broken promise, the room behind the door turned to static: undefined behaviour;
    - `uvTranslate` (`translate`, S1-1): one borrowed value seen at two moments, the folio strip sliding by half its width from arrival (`*v`) to departure (`^v`);
    - `xyTranslate` (`translate`, S4-3): "i plus one" made literal, a copy of the row of permissions shifted by exactly one slot so each `next` lands on the following `ward`;
    - `linearProgressivePixelate` (S5-1): what the view hides, the corridor and the key rack breaking into blocks while the row of values stays sharp;
    - `shatter` (S7-2): a permission consumed, the key card breaking as `Perm::to_box` takes it, so nothing can open that room again;
    - `levels` (S9-1): compilation erasing the proof, the black point raised until every dim ghost line sinks into the background and only the run-time code is left.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera moves). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹ in captions (the code's own `==>` stays as typed); 1/2, never ½.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 14:10.9 of recorded speech (850.9 s over 28 frames), about **14:29** with ~0.65 s per scene for tails and gaps. 10 sections, 28 slides. |
| **Assumed audience** | A Rust programmer who knows `unsafe`, raw pointers and `Box`, and has seen a contract (`requires`/`ensures`) once. No separation logic or other logic is assumed; S1.1 restates the contract notation the video needs. |
| **Thesis** | Creusot can check `unsafe` pointer code. Give each raw pointer a *permission*, a ghost value that can't be copied, keep the permissions in the list next to the pointers, and tie the two together with a type invariant. Every dereference and every box conversion then has to show the matching permission, so its safety condition is proved. A view (the sequence of values) turns the list's contracts into a plain queue spec, and all of the proof machinery is erased when the code is compiled. |
| **One-line answer** | Give every raw pointer a ghost `Perm`, keep the `Perm`s in a ghost `Seq`, state the invariant that chains them, and swap `Box::into_raw`, `&mut *p` and `Box::from_raw` for `Perm::from_box`, `Perm::as_mut` and `Perm::to_box`. |

**Terminology (say each once, when it first appears; all are already in the recorded voiceover):**
- **Contract:** `#[requires(…)]` (what every caller promises), `#[ensures(…)]` (what the function promises back); `result` (the value returned).
- **View, `@`:** the logical model of a value: a machine integer's mathematical value; for the list, the sequence of its elements. **`*v` / `^v`:** a mutable borrow's value when the call starts / when the borrow ends.
- **Raw pointer** `*const Link<T>`, which may be null; **`unsafe`**; **`#[trusted]`**: take this function on faith, don't verify it.
- **Permission,** `Perm<*const Link<T>>`: a ghost token for one pointer. **`ward()`:** the pointer it protects (a reference to it, hence `*perm.ward()`). **`val()`:** the value behind the pointer. Can't be copied. Plays the role of a **points-to assertion** of separation logic (one aside, F08).
- **Ghost:** exists only for the proof, erased when compiled: `Ghost<…>`, `ghost! { … }`, `into_inner`.
- **`Seq`** ("Seek"), the logical sequence type; **logic functions** `snoc` ("snock", add at the back), `cons` (add at the front), `tail` (drop the head); **ghost methods** `len`, `get_mut`, `push_back`, `pop_front`, `push_front`. **`1int`:** a mathematical integer.
- **Type invariant:** `impl Invariant for List<T>`; assumed on entry, proved on exit; for `&mut`, assumed of `*self`, proved of `^self`. **`is_null_logic()`:** `is_null` for specifications.
- **`Perm::from_box`, `Perm::as_mut`, `Perm::to_box`, `Perm::new`.**

### Notation on screen
- **Code is real and short,** JetBrains Mono, ligatures off, so `==>`, `->` and `&&` look as typed. At most about twelve lines in a panel at reading size; the invariant (17 lines) and the whole `push_back` (22 lines) are shown small, with one clause or one line lit at a time.
- **Creusot is said "Creu-zoh"** (Appendix B); on screen it is always written Creusot.
- **Addresses are room numbers.** Where a pointer's value has to be drawn, it is a room-number plate (`#212`, `#305`, `#118`, and `#407` for a new link), labelled *illustration* the first time. Real pointers have no such numbers on screen in code.
- **Mono rules:** write 1/2, never ½; use ⇒ (never ⟹) in captions; `==>` stays inside code as typed.
- **Never more than ~4 lines of prose** beside a code panel. Lists build one item at a time.

### Visual language
- **Ground and type:** near-black ground #16181d, warm paper-white text #ebe7e0, Figtree for words, JetBrains Mono for code, as in the old deck.
- **Roles have colours, everywhere,** with a thin bar in each code line's gutter:
  - **Rust code** (what runs): blue #6aa9ff. Pointers, room-number plates, direction signs and lobby signposts are blue.
  - **Specification** (`requires`, `ensures`, the invariant, the view, `@`, `Seq` logic functions): lilac #b39dff.
  - **Ghost** (`Perm`, `Ghost<…>`, `ghost! { … }`, the key cards, the key rack): teal #5ec4b6, always drawn **dashed** or translucent, because it is erased when compiled.
  - **The prover:** slate #9aa3b5.
  - **Proved:** green #5fd99a with ✓. **Unsafe, unproved, error:** red #ff6b6b with ✗; `unsafe` itself is red.
  - **Trusted** (`#[trusted]`): orange #e08a5b.
  - **Highlights** (the line being read, the operation being replaced): gold #ffbf5e.
- **Values** (3, 1, 4, `value`, `x`) are paper-white on placards in rooms, and lilac once they are in the view strip.
- **Calm ground.** Panels are rounded cards; the camera moves only where an animation says so.

### Recurring elements
1. **The corridor.** The list in memory, drawn as a hotel corridor in elevation: each link a door with a blue room-number plate (its address), a placard with its value, and a blue direction sign `next → #305`; the last sign points at the corridor's end wall, marked `null`. Two blue lobby signposts, `first` and `last`, point at the two end doors. A null sign retracts its arrow into its post and shows a short grey dash. Signs are re-pointed in place when the code assigns them. First drawn in S2-1; appears in most slides from S2 to S8.
2. **The key rack and the house rules.** `seq`: a teal, dashed pigeonhole rack behind the front desk, one key card per slot, in corridor order, slots labelled `seq[0]`, `seq[1]`, …; a teal tether runs from each slot's card to its door. Each key card shows its `ward` (a room number) on its face and has a small window through which its `val` (the room's link) can be seen. The single card is first drawn in S3-1, the rack in S3-3. From S4-1 the invariant hangs on the desk front beside the rack as a lilac *house rules* card, whose clauses light where a slide uses them (S4-1, S6-5, S6-7, S7-2, S8-2).
3. **The view strip.** A row of lilac cells, `[3, 1, 4]`, labelled `self@` or `(*self)@` / `(^self)@`: what contracts talk about. First glimpsed in S1-1, formed in S5-1.
4. **The prover.** A slate box with an intake on its left; goals go in, and it says nothing more of its insides. It is the main idea of one slide only (S5-2).
5. **The countdown ring.** A ring in the top-right corner that empties over 4 s, on the three pause beats only.

### Running examples (all from the code)
- **The list** `3 → 1 → 4` in rooms `#212`, `#305`, `#118` (*illustration*: addresses as room numbers), with `first` and `last`; its view `[3, 1, 4]` (the voice's own example, F13).
- **The first-written methods** (the starter's `push_back` with `Box::into_raw` and `&mut *(self.last as *mut Link<T>)`, and `pop_front` with `Box::from_raw`), each marked `#[trusted]` (S2.3).
- **The verified list:** `Link`, `List` with its ghost `seq`, the invariant, the view, `new`, `push_back`, `pop_front` and `push_front`, as in `examples/linked_list.rs` (S3–S9).
- **`bump`** (S1.1 only, *for example*): a `&mut u32` incremented, to show `requires`, `ensures`, `@`, `*v` and `^v`.

### Pause beats (4 s countdown ring each)
1. **S6.5, which permission?** `Perm::as_mut` needs the permission whose ward is `self.last`; the code passes the one at index `len - 1`. *How does the prover know that's the right one?* *(From the invariant. `push_back` takes the list by mutable borrow, so the invariant is assumed at the start, and in the non-empty case it says `self.last == *self.seq[self.seq.len() - 1].ward()`: exactly `as_mut`'s precondition.)*
2. **S7.3, why reset `last`?** At the end of `pop_front`: `if self.first.is_null() { self.last = std::ptr::null_mut(); }`. *Why does the proof need that line?* *(Because the list just became empty. The invariant's empty case needs both pointers to be null. Without the line, `last` would still point at the link just freed, and the invariant would fail at the end of the method.)*
3. **S8.2, no permit needed?** `push_front` reads `self.first` and stores it in the new link, but never asks `seq` for a permission. *Why is that allowed?* *(It never goes through that pointer. Copying a raw pointer is always safe; only reading or writing the memory behind it needs a permission. And the invariant still holds: the new link's `next` is the old first, which is the ward of the old first permission, now at index one.)*

---

## S0. Cold open (~1.0 min) *[p. 25, the page's opening]*

**S0.1: Who checks the unsafe block?**
- One line of the list's code, as first written: a raw pointer cast and dereferenced inside `unsafe`:
  ```rust
  let link_last = unsafe { &mut *(self.last as *mut Link<T>) };
  ```
- Inside `unsafe` the compiler stops checking. The programmer promises, by hand, that the pointer isn't null, that it points at a link that is still alive, and that nothing else is using that link right now. Any of that wrong: undefined behaviour.
- Who checks the promise? With Creusot, each raw pointer comes with a permission, a value only the proof can see, and every dereference has to show the right one.

*Voiceover (recorded, F01, 38.7 s; cues s1 8.56 · s2 25.20):*
> Here's a line of Rust from a linked list. It takes a raw pointer, casts it, and dereferences it, inside an unsafe block. {s1} Inside that block, the compiler stops checking. You are promising, by hand, that the pointer isn't null, that it points at a link that is still alive, and that nothing else is using that link right now. Get any of that wrong, and the program has undefined behaviour. {s2} So who checks the promise? In this video, a verifier does. With Creu-zoh, each raw pointer comes with a permission, a value that only the proof can see, and every dereference has to show the right one.

*Animation, slide S0-1 · Who checks the unsafe block?*
- The line sets in large, blue gutter. On "raw" (3.12 s) `self.last` is underlined blue; on "casts" (4.32 s) `as *mut Link<T>` lights gold; on "dereferences" (5.12 s) `&mut *` lights gold; on "unsafe" (7.12 s) the word `unsafe` turns red and a dashed red border draws round the braces.
- s1 (8.56 s): under the line, the door that `self.last` leads to: one hotel door with the plate `#212` (*illustration: an address drawn as a room number*). On "stops" (10.40 s) a small slate *compiler* badge at the red border's edge greys out. **The device: three indicator lamps over the door, drawn hollow, because they are only promised.** One lamp per promise, each with its words: on "null," (14.80 s) *not null*; on "alive," (17.32 s) *still alive*; on "now." (20.08 s) *nothing else using it*.
- **`noise`, the video's only one.** On "undefined" (23.28 s) the door swings open and the room behind it fills with static (the noise amount rising from 0 to about 0.9 over half a second): what is behind a broken promise could be anything. Caption on "behaviour." (23.92 s): *undefined behaviour*. The static holds until s2.
- s2 (25.20 s): the static clears and the door closes. On "verifier" (28.40 s) the prover (recurring element 4) sets in beside the line. On "permission," (32.48 s) a teal, dashed key card slides along the code and clips to `self.last`; on "proof" (34.64 s) a faint label under it: *seen only by the proof*. On "dereference" (36.40 s) the three hollow lamps fill one by one, each with a thin teal thread back to the card, the last on "right" (37.84 s): checked now, not promised.

**S0.2: Title: Pointers With Permits**
- Title: **Pointers With Permits**, subtitle *Verifying unsafe code with Creusot*. No series line.
- Four moves: give every pointer a permission; tie the permissions to the pointers with an invariant; describe the list as a plain sequence of values; verify its three methods.

*Voiceover (recorded, F02, 19.3 s; cues s1 2.08):*
> Pointers with permits. {s1} We'll take a linked list built on raw pointers and prove it correct in four moves. Give every pointer a permission. Tie the permissions to the pointers with an invariant. Describe the list as a plain sequence of values. And then verify its three methods.

*Animation, slide S0-2 · Title: Pointers With Permits*
- **The device: a lobby letter board.** A black felt board with grooved rows, lit from above. From "Pointers" (0.00 s) to "permits." (0.80 s) white push-in letters press into the top row one after another: **Pointers With Permits**; the subtitle *Verifying unsafe code with Creusot* sets under the board in plain type.
- s1 (2.08 s): the board's lower rows become a directory, header *Directory*. On "four" (6.16 s) four floor numbers, 1 to 4, press into the left column, their rows still empty.
- The rows fill one at a time, letters pressing in quickly left to right: on "Give" (7.52 s) row 1, *permissions*; on "Tie" (9.84 s) row 2, *an invariant*; on "Describe" (13.12 s) row 3, *a view*; on "verify" (17.28 s) row 4, *three methods*.
- On "methods." (18.48 s) the board's light settles; nothing else moves.

---

## S1. Contracts, briefly (~0.7 min) *(a refresher; no source pages)*

**S1.1: Contracts, in thirty seconds**
- A contract sits on a function as attributes: `requires` is what every caller must promise; `ensures` is what the function promises back; inside it, `result` names the value returned.
- `@` is the view, the logical model of a value: for a machine integer its mathematical value; for this list, the sequence of its elements.
- A mutable borrow has two moments: `*v` is the value when the call starts, `^v` its value when the borrow ends. *For example* (not from the list's code; not run):
  ```rust
  #[requires((*v)@ < u32::MAX@)]
  #[ensures((^v)@ == (*v)@ + 1)]
  pub fn bump(v: &mut u32) {
      *v += 1;
  }
  ```

*Voiceover (recorded, F03, 42.0 s; cues s1 16.16 · s2 26.64):*
> First, a quick refresher on contracts. A contract sits on a function as attributes. Requires is what every caller must promise. Ensures is what the function promises back, and inside it, result names the value returned. {s1} The at sign is the view: the logical model of a value. For a machine integer, that's its mathematical value. For our list, it'll be the sequence of its elements. {s2} And a mutable borrow has two moments worth talking about. Star v is the value when the call starts. Hat v is the value when the borrow ends, after the function is done with it. So a contract can say exactly how a method changes its argument.

*Animation, slide S1-1 · Contracts, in thirty seconds*
- `bump` types in on the left, labelled *for example*, its two attribute lines with lilac gutter bars. On "attributes." (5.12 s) the two `#[…]` lines lift a few pixels off the function, as tags pinned to it. On "Requires" (6.32 s) the `requires` line lights, caption *every caller promises*; on "Ensures" (9.52 s) the `ensures` line, *the function promises back*; on "result" (13.72 s) a lilac chip `result` sets beside them: *the value returned*.
- s1 (16.16 s): on "at" (16.40 s) every `@` in the code is ringed lilac. On "integer," (20.96 s) a chip `5_u32` appears and, on "mathematical" (22.08 s), its `@` turns it into a plain `5` with a small ℤ badge: *a value as mathematics*. On "list," (23.84 s) the view strip (recurring element 3) is glimpsed small, `[3, 1, 4]`, labelled *the list's view* on "sequence" (24.88 s).
- **`uvTranslate`, the video's only one.** s2 (26.64 s): a folio card opens under the code, with a window one value wide over a strip two values wide: the left half *arrival* `(*v)@ = 5`, the right half *departure* `(^v)@ = 6` (*for example*). On "two" (28.24 s) two ticks mark the folio's two moments. On "Star" (30.32 s) the window shows the arrival half and `*v` lights in the code. On "Hat" (33.36 s) the strip slides left by half its width (`u` from 0 to −0.5 over about 0.8 s), so the departure half sits in the window, and `^v` lights.
- On "changes" (40.64 s) the `ensures` line brightens and the window's caption reads `6 == 5 + 1`.

---

## S2. The list (~1.7 min) *[p. 25: `Link`, `List` and the three methods]*

**S2.1: A queue with two ends**
- A linked list is a chain of links. Each link holds a value and a raw pointer to the next link; the last one's pointer is null. The list keeps two pointers: `first`, to the front link, and `last`, to the back one.
- With both ends in hand, `push_back` and `pop_front` each take constant time, so it makes a good queue, and `push_front` is constant time too.
- But the last link is reachable two ways, through `last` and through the link before it, and one of those paths has to change it. Safe Rust rules that sharing out; so the list uses raw pointers and `unsafe`.

*Voiceover (recorded, F04, 41.0 s; cues s1 10.72 · s2 16.64):*
> Here's the data structure. A linked list is a chain of links. Each link holds a value, and a raw pointer to the next link. The last one's pointer is null. {s1} The list itself keeps two pointers: first, to the front link, and last, to the back one. {s2} With both ends in hand, push back and pop front each take constant time, so it makes a good queue, and push front is constant time too. But the last link is now reachable two ways, through last and through the link before it, and one of those paths has to change it. That kind of sharing is just what safe Rust rules out. So this list is written with raw pointers, and unsafe.

*Animation, slide S2-1 · A queue with two ends*
- The corridor (recurring element 1) is built: on "chain" (3.04 s) three doors draw in along it with their plates `#212`, `#305`, `#118` (*illustration*); on "value," (5.52 s) placards 3, 1, 4 hang on the doors; on "pointer" (6.64 s) each door gets its blue direction sign, `next → #305`, `next → #118`; on "null." (9.84 s) the last sign points at the corridor's end wall, which is marked `null`.
- s1 (10.72 s): on "first," (13.12 s) a lobby signpost `first` swings to point at `#212`; on "last," (14.88 s) a second, `last`, at `#118`.
- s2 (16.64 s): on "push" (18.28 s) a dashed door outline flickers in past the last door, and on "pop" (19.04 s) the first door lifts slightly: each end reached in one step. On "constant" (20.40 s) a caption: *constant time at both ends*.
- **The device: a floor plan with two routes to one door.** On "reachable" (26.80 s) the corridor tips back (CSS 3D) into a floor plan seen from above. On "through" (28.48 s) route one draws in blue, from the `last` signpost straight to `#118`; on "before" (30.24 s) route two, along the corridor through `#305`'s sign. Both end at one door, which pulses on "change" (32.88 s). On "safe" (35.60 s) a small red ✗ sits where the routes meet, caption *two ways in, one of them writing: safe Rust says no*. On "unsafe." (40.00 s) both routes take a thin red edge.

**S2.2: Two structs**
- In code, two structs:
  ```rust
  struct Link<T> {
      value: T,
      next: *const Link<T>,
  }

  pub struct List<T> {
      first: *const Link<T>,
      last: *const Link<T>,
  }
  ```
- Any of the pointers can be null: a null `next` ends the chain, and an empty list has both `first` and `last` null. That is all the data there is at run time.

*Voiceover (recorded, F05, 22.6 s; cues s1 12.56):*
> In code, that's two structs. A link has a value of type T, and next, a const raw pointer to another link. The list has first and last, two more raw pointers. {s1} Any of these can be null. A null next marks the end of the chain, and an empty list has both first and last null. That's all the data there is at run time.

*Animation, slide S2-2 · Two structs*
- The two structs on the left, blue; the corridor's first door, large, on the right. **The device: a door's hardware labelled from the struct.** On "value" (3.44 s) a leader line runs from `value: T` to the door's placard; on "next," (5.20 s) from `next: *const Link<T>` to its direction sign; on "first" (9.28 s) and "last," (10.00 s) from the two `List` fields to the two lobby signposts.
- s1 (12.56 s): on "null." (13.60 s) every sign in turn retracts its arrow into its post, leaving a short grey dash, and pushes it out again: each of them can be null.
- On "end" (15.84 s) the last door's sign retracts for good: the end of the chain. On "empty" (17.20 s) the doors fade out of the corridor, and on "both" (18.12 s) both lobby signposts retract to their grey dash.
- On "run" (21.76 s) a caption under the structs: *all the data there is at run time*; nothing else moves.

**S2.3: Three risky operations**
- Each method, as first written, has a pointer operation the compiler can't check, of three kinds. `push_back` allocates a link in a box and turns it into a raw pointer with `Box::into_raw`, then dereferences `last` to update that link's `next`. `pop_front` goes the other way: `Box::from_raw` turns `first` back into a box, so the link can be taken out and the memory freed.
  ```rust
  let link_ptr = Box::into_raw(link);
  let link_last = unsafe { &mut *(self.last as *mut Link<T>) };
  let link = *unsafe { Box::from_raw(self.first as *mut Link<T>) };
  ```
- As first written, every method is marked `#[trusted]`: take it on faith, check nothing. To verify a method, delete the marker; then the proof has to go through.

*Voiceover (recorded, F06, 38.2 s; cues s1 6.24 · s2 17.04 · s3 26.16):*
> Each method has a pointer operation that the compiler can't check, and they come in three kinds. {s1} Push back allocates a link in a box, and turns it into a raw pointer with box into raw. Then it dereferences last, to update that link's next field. {s2} Pop front goes the other way. Box from raw turns the first pointer back into a box, so the link can be taken out, and the memory freed. {s3} In the starting code, each method is marked trusted, which tells Creu-zoh to take it on faith, without checking anything. To verify a method, you delete that marker, and then the proof has to go through.

*Animation, slide S2-3 · Three risky operations*
- The first-written `push_back` and `pop_front` stacked on the left, blue, labelled *as first written*. On "three" (4.80 s) three red marks appear in the gutter, one at each operation.
- s1 (6.24 s): **the device: a box stripped down to a bare room number.** On "box," (8.16 s) a new link appears beside the code inside a padded box outline (the `Box` that owns it); on "raw." (11.68 s) the padding falls away and only a blue plate is left, `#407`: an address, with nothing to say who owns the room. On "dereferences" (13.20 s) the `&mut *` line lights red and a dashed red arrow runs from `self.last` to the old last door; on "next" (15.80 s) that door's sign re-points to `#407`.
- s2 (17.04 s): the reverse. On "Box" (19.12 s) the padding wraps back round the first door's plate `#212`; on "box," (22.08 s) the link slides out of it; on "freed." (24.88 s) the room's outline greys and fades.
- s3 (26.16 s): the prover (recurring element 4) sits at the right. On "trusted," (29.12 s) an orange `#[trusted]` line appears above each method; on "faith," (31.44 s) each method's arrow towards the prover bends round it in orange, never entering. On "delete" (35.36 s) the `#[trusted]` lines are struck through and lift away; on "through." (38.00 s) the arrows straighten into the prover's intake.

---

## S3. Ghost permissions (~1.6 min) *[p. 26, Step 1]*

**S3.1: A permission per pointer**
- To check those operations, Creusot uses ghost permissions. A permission is a token that goes with one pointer; for the links, its type is `Perm<*const Link<T>>`.
- It holds two things: the **ward**, the pointer it protects, and the **val**, the value that pointer points to (here a whole `Link`, with its `value` and its `next`).
- Holding the permission is what lets you use the memory: to dereference a pointer you must show a permission whose ward is that very pointer.

*Voiceover (recorded, F07, 32.5 s; cues s1 12.00 · s2 23.12):*
> To check those operations, Creu-zoh uses ghost permissions. A permission is a token that goes with one pointer. For our links, its type is Perm of const Link of T. {s1} It holds two things. The ward is the pointer it protects. The val is the value that pointer points to: here, a whole link, with its value and its next pointer. {s2} And holding the permission is what lets you use the memory. To dereference a pointer, you have to show a permission, and its ward has to be that very pointer.

*Animation, slide S3-1 · A permission per pointer*
- On "token" (5.40 s) a teal, dashed key card drops in at the centre; on "pointer." (6.56 s) a teal tether runs from it to the door `#212`. On "Perm" (9.28 s) its type prints along the card's edge: `Perm<*const Link<T>>`.
- s1 (12.00 s): on "ward" (13.84 s) the card's face prints `ward → #212` in blue, the tether brightening. **The device: a window in the card.** On "val" (16.40 s) a small round window opens in the card (a plain circular clip, growing), and through it the inside of room `#212` is seen; on "link," (20.24 s) the view resolves to `Link { value: 3, next: #305 }`, and `next` lights on "next" (22.00 s).
- s2 (23.12 s): on "memory." (25.60 s) the camera moves to the door. On "dereference" (26.80 s) a blue arrow reaches for the door and stops at its plate; on "show" (28.56 s) the card is raised beside the plate.
- On "ward" (30.00 s) the card's number and the plate's are compared digit by digit, `#` `2` `1` `2`; on "very" (31.44 s) they match, and the door opens a crack with a green edge.

**S3.2: Two rules**
- First, a permission can't be copied (`Perm` implements neither `Clone` nor `Copy`). There is exactly one for each pointer, so Rust's ordinary ownership rules do the alias tracking: whoever holds the permission is the only one who can use the pointer. In separation logic terms it is the points-to assertion, made into a Rust value.
- Second, permissions are ghost: they exist only for the proof and are erased when the code is compiled, so they cost nothing at run time.

*Voiceover (recorded, F08, 32.0 s; cues s1 2.56 · s2 22.24):*
> Two rules make permissions work. {s1} First, a permission can't be copied. There is exactly one for each pointer, so Rust's ordinary ownership rules now do the alias tracking: whoever holds the permission is the only one who can use the pointer. If you know separation logic, it's the points-to assertion, made into a Rust value. {s2} Second, permissions are ghost. They exist only for the proof. When the code is compiled normally, they're erased, so they cost nothing at run time.

*Animation, slide S3-2 · Two rules*
- Two empty rule cards, I and II, outline in on "Two" (0.00 s).
- s1 (2.56 s), card I fills. **The device: a duplicate that won't come away.** On "copied." (4.48 s) a second card is pulled off the key card, stretches like a band, and springs back into the one card; on "exactly" (5.76 s) the caption *one per pointer*. On "ownership" (9.44 s) the card moves from a desk tray into a holder labelled `push_back`, and the tray is left empty; on "whoever" (12.40 s) the holder and the card's tether to the door light; on "only" (14.08 s) a second holder, `pop_front`, sits empty and grey.
- On "separation" (16.88 s) a dim aside sets in under card I, *separation logic*; on "points-to" (18.56 s) it adds `p ↦ v`, *a points-to assertion, as a Rust value*.
- s2 (22.24 s), card II. On "ghost." (24.00 s) the key card's fill drains to a dashed outline. On "proof." (26.32 s) the card is shown drawn on a sheet of tracing paper laid over a code card. On "compiled" (27.84 s) the tracing sheet lifts off the code and slides away; on "nothing" (30.72 s) a chip under the code: *0 bytes at run time*.

**S3.3: Keep the permits in the list**
- The list keeps a sequence of permissions, one per link, in the same order, in a new field:
  ```rust
  pub struct List<T> {
      first: *const Link<T>,
      last: *const Link<T>,
      seq: Ghost<Seq<Perm<*const Link<T>>>>,
  }
  ```
- Read from the inside out: permissions for link pointers, in a `Seq` (the logical sequence type), all wrapped in `Ghost`, so the whole field is erased when compiled.
- `new` fills it in with `seq: Seq::new()`, which conjures an empty ghost sequence (`*result == Seq::empty()`); it never exists at run time.

*Voiceover (recorded, F09, 32.2 s; cues s1 10.16 · s2 24.08):*
> So the list needs somewhere to keep its permissions. A list is a sequence of links, so we keep a sequence of permissions, one for each link, in the same order. {s1} That's a new field, seek. Its type reads from the inside out: permissions for link pointers, in a Seek, the logical sequence type, all wrapped in Ghost, so the whole field is erased when the code is compiled. {s2} New has to fill it in. Seek new conjures an empty ghost sequence. It costs nothing, because it never exists at run time.

*Animation, slide S3-3 · Keep the permits in the list*
- The corridor at the top. On "sequence" (6.24 s) the key rack (recurring element 2) draws in below it, teal and dashed. On "one" (7.60 s) a key card drops into each slot in turn, `seq[0]`, `seq[1]`, `seq[2]`; on "order." (9.36 s) a tether runs from each card up to its door, three parallel lines, none crossing.
- s1 (10.16 s): `List<T>` on the left; on "field," (10.88 s) the line `seq: Ghost<Seq<Perm<*const Link<T>>>>,` types in. **The device: the type read from the inside out, as nested outlines.** On "inside" (13.84 s) `*const Link<T>` is boxed blue; on "permissions" (15.32 s) a teal outline closes round it, labelled `Perm`; on "Seek," (17.12 s) a lilac outline round that, `Seq`; on "Ghost," (20.16 s) the outermost, dashed teal, `Ghost`.
- On "erased" (21.76 s) the whole field line turns dashed, like the rack.
- s2 (24.08 s): `new` sets in under the struct, `seq: Seq::new()` lit teal. On "conjures" (26.72 s) a second, empty rack draws itself in outline beside it, with no slots; on "empty" (27.44 s) it is labelled `Seq::empty()`.

---

## S4. The type invariant (~1.6 min) *[pp. 26–27, Step 2]*

**S4.1: A type invariant**
- The permissions and the pointers have to agree, and nothing in the types says so (for example, that the first permission's ward is the first pointer). A type invariant says it.
- Implement the `Invariant` trait: one logic function, `invariant`, that says what every well-formed list looks like.
- Creusot uses it automatically: a function that takes a list may assume it on entry; one that returns a list must prove it on exit; for a mutable borrow it is assumed of the value at the start and proved again of the value at the end. In between, inside the method, it may be broken for a while.

*Voiceover (recorded, F10, 38.2 s; cues s1 10.64 · s2 18.40):*
> Now the permissions and the pointers have to agree. Nothing in the types says that the first permission's ward is the first pointer, for example. We say it with a type invariant. {s1} You implement the Invariant trait: one logic function, invariant, that says what every well-formed list looks like. {s2} Creu-zoh then uses it automatically. A function that takes a list may assume the invariant on entry. A function that returns one must prove it on exit. And for a mutable borrow, it's assumed for the value at the start, and proved again for the value at the end. In between, inside the method, it's allowed to be broken for a while.

*Animation, slide S4-1 · A type invariant*
- The corridor and the key rack, as in S3-3. On "Nothing" (3.20 s) the cards in slots 0 and 2 swap places, and nothing objects; on "first" (4.80 s) slot 0's card now reads `#118` while the `first` signpost still points at `#212`; on "pointer," (6.56 s) a red "?" sits between them. On "invariant." (9.36 s) the cards swap back.
- s1 (10.64 s): a lilac card, `impl<T> Invariant for List<T> { fn invariant(self) -> bool { … } }`. On "well-formed" (16.32 s) it hangs on the front of the desk as *house rules: what every well-formed list looks like*.
- s2 (18.40 s): **the device: a stay with an audit at each end.** A timeline runs under the scene through a method body. On "assume" (22.64 s) at its left end the house-rules card is held up to the corridor and rack and lights gold: *assumed on entry*; on "prove" (26.68 s) at its right end it lights green: *proved on exit*.
- On "mutable" (28.48 s) the two ends are labelled `*self` and `^self`. On "between," (34.48 s) along the middle of the timeline one tether goes slack and crosses another, and on "broken" (37.16 s) that stretch is marked *may be broken here*; the tether is back in line before the exit mark.

**S4.2: The empty case**
- The invariant has two cases, joined by `||`:
  ```rust
  impl<T> Invariant for List<T> {
    #[logic(inline)]
    fn invariant(self) -> bool {
      pearlite! {
        (*self.seq == Seq::empty() &&
         self.first.is_null_logic() &&
         self.last.is_null_logic())
        ||
        (self.seq.len() > 0 &&
         self.first == *self.seq[0].ward() &&
         self.last  == *self.seq[self.seq.len() - 1].ward() &&
         (forall<i> 0 <= i && i < self.seq.len() - 1 ==>
             self.seq[i].val().next == *self.seq[i+1].ward()) &&
         self.seq[self.seq.len() - 1].val().next.is_null_logic())
      }
    }
  }
  ```
- The first is the empty list: the sequence of permissions is empty, and `first` and `last` are both null. `is_null_logic` is the version of `is_null` usable in a specification. The second covers every other list, and describes the chain.

*Voiceover (recorded, F11, 22.1 s; cues s1 4.80 · s2 17.12):*
> Here's the invariant. It has two cases, joined by or. {s1} The first is the empty list. The sequence of permissions is empty, and first and last are both null. Is null logic is the version of is null you can use in a specification. {s2} The second case covers every other list, and that's where the chain of links is described.

*Animation, slide S4-2 · The empty case*
- The invariant whole, small, on the left. On "cases," (2.24 s) a thin rule divides it; on "or." (3.84 s) the `||` line lights and the two halves part slightly.
- s1 (4.80 s): **the device: the corridor with its lights out.** On "empty" (5.84 s) the corridor's lights go out door by door; on "sequence" (7.24 s) `*self.seq == Seq::empty()` lights and the rack's cards fade from their slots. On "first" (9.44 s) and "last" (10.12 s) the two signposts retract to their grey dash as their clauses light.
- On "Is" (11.92 s) two chips: `is_null()`, blue, *run time*; on "logic" (12.48 s) `is_null_logic()`, lilac; on "specification." (15.56 s) the lilac chip slides up beside the spec and the blue one stays behind.
- s2 (17.12 s): on "second" (17.36 s) the second half is bracketed; on "chain" (20.40 s) the corridor's lights come back on, door by door.

**S4.3: The non-empty case**
- When the list isn't empty, four things hold: `first` is the ward of the first permission (the `*` because `ward()` returns a reference to the pointer); `last` is the ward of the permission at index `len - 1`; for every `i`, link `i`'s `next`, read through its permission's `val`, is the ward of permission `i + 1`; and the last link's `next` is null.
- Together: a precise picture of memory: these pointers, these links, in this order.

*Voiceover (recorded, F12, 36.8 s; cues s1 3.44 · s2 12.08 · s3 16.88 · s4 25.92):*
> When the list isn't empty, four things hold. {s1} First is the ward of the first permission. The star is there because ward returns a reference to the pointer, and we want the pointer itself. {s2} Last is the ward of the final permission, at index length minus one. {s3} The links are chained. For every i, the next field of link i, read through its permission's val, is the ward of permission i plus one. {s4} And the last link's next is null, so the chain ends where last says it does. Together, that's a precise picture of memory: these pointers, these links, in this order.

*Animation, slide S4-3 · The non-empty case*
- The invariant on the left with its second half lit; the corridor and the key rack on the right.
- s1 (3.44 s): clause 1 lights; on "permission." (5.40 s) a blue thread runs from the `first` signpost to the face of the card in `seq[0]`. On "star" (6.40 s) the `*` in `*self.seq[0].ward()` is ringed; on "reference" (8.48 s) the card's ward is shown as a tag on a string; on "itself." (10.88 s) the `*` pulls the number `#212` off the tag.
- s2 (12.08 s): on "final" (13.44 s) a thread from the `last` signpost to the card in the last slot. On "length" (15.28 s) a count under the rack, `len = 3`; on "minus" (15.52 s) it becomes `len - 1 = 2` and drops onto slot 2.
- **`xyTranslate`, the video's only one.** s3 (16.88 s): on "every" (18.72 s) a translucent copy of the rack's row of cards lifts above it, each card's window showing its `val().next`; on "next" (19.76 s) those `next` fields light. On "plus" (24.80 s) the copy shifts right by exactly one slot width (`x` from 0 to one slot, about 0.6 s), so on "one." (25.12 s) each `next` sits over the following card's `ward`, and the pairs tick green left to right; the last copy's `next` overhangs the end of the rack with nothing under it.
- s4 (25.92 s): on "null," (27.52 s) that overhanging `next` lines up with the corridor's `null` wall, and clause 4 lights. On "Together," (30.88 s) the copy settles back and all four clauses are lit; then on "pointers," (34.08 s) the signs, on "links," (35.24 s) the doors and on "order." (36.16 s) the rack's slot labels pulse once each.

---

## S5. The view (~0.8 min) *[p. 27, Steps 3–4]*

**S5.1: The view: just the values**
- With the invariant in place, the list's meaning can be described without any pointers: its view.
  ```rust
  impl<T> View for List<T> {
      type ViewTy = Seq<T>;

      #[logic]
      fn view(self) -> Self::ViewTy {
          pearlite! {
              (*self.seq).map(|ptr_perm: Perm<*const Link<T>>| ptr_perm.val().value)
          }
      }
  }
  ```
- The type is `Seq<T>`, a sequence of values; the function maps each permission to the value inside its link. A list whose links hold 3, 1 and 4 has the view `[3, 1, 4]`. Every contract from here on talks about that sequence, never about memory.

*Voiceover (recorded, F13, 31.2 s; cues s1 7.44 · s2 20.08):*
> With the invariant in place, we can describe what a list means, without any pointers at all. That's the view. {s1} The View trait asks for a type and a function. The type is Seek of T, a sequence of values. The function takes the sequence of permissions, and maps each one to the value inside its link. {s2} So a list whose links hold three, one and four has the view three, one, four. Every contract from here on talks about that sequence, and never about memory.

*Animation, slide S5-1 · The view: just the values*
- The corridor and the key rack fill the lower half. s1 (7.44 s): the `View` impl sets in above them, lilac. On "Seek" (11.60 s) `type ViewTy = Seq<T>;` lights; on "function" (14.80 s) the `map` line lights.
- On "maps" (17.20 s) each card's window (callback to S3-1) opens, and the value inside its link lifts out through it; on "link." (19.28 s) the three values hang above the rack.
- s2 (20.08 s): the values settle into the view strip (recurring element 3), one on each word: "three," (21.60 s), "one" (22.36 s), "four" (22.96 s). On "view" (23.76 s) the strip is labelled `self@`.
- **`linearProgressivePixelate`, the video's only one.** On "contract" (26.56 s) the layer under the strip, the corridor and the rack, starts to break into blocks from left to right (the end block size rising from 1 to about 60 px over three seconds, the start block size from 1 to about 24); by "never" (29.76 s) doors, plates, signs and cards are unreadable blocks, and on "memory." (30.48 s) the strip above them is the only sharp thing on screen.

**S5.2: The first method: new**
- `new`'s contract: the view of the result is the empty sequence.
  ```rust
  #[ensures(result@ == Seq::empty())]
  pub fn new() -> List<T> {
      List { first: std::ptr::null(), last: std::ptr::null(), seq: Seq::new() }
  }
  ```
- The proof is short: `seq` starts empty and both pointers are null, so the invariant's first case holds, and mapping over an empty sequence gives an empty sequence. The first verified method.

*Voiceover (recorded, F14, 19.3 s; cues s1 6.24):*
> The simplest method is new. Its contract says the view of the result is the empty sequence. {s1} The proof is short. Seek starts empty, and both pointers are null, so the invariant's first case holds, and mapping over an empty sequence gives an empty sequence. That's our first verified method.

*Animation, slide S5-2 · The first method: new*
- `new` with its contract, centre left. On "result" (4.08 s) `result@` lights lilac; on "empty" (4.80 s) `Seq::empty()`.
- s1 (6.24 s): **the device: the prover's goal slip, checked line by line** (recurring element 4, its one slide as the main idea). On "proof" (6.40 s) a slip with three lines feeds into the prover's intake and stays visible in its window: *`seq` is empty* · *`first` and `last` are null* · *the map over `[ ]` is `[ ]`*.
- On "Seek" (8.00 s) line 1 ticks green; on "null," (10.48 s) line 2. On "holds," (12.64 s) a chip slides out of the prover: *invariant, case 1*.
- On "mapping" (13.68 s) line 3 ticks. On "verified" (18.08 s) a single green ✓ sets in `new`'s gutter.

---

## S6. push_back (~3.6 min) *[pp. 27–28, Step 5]*

**S6.1: push_back: the contract**
- `push_back`'s contract compares the view before and after the call: the view at the end equals the view at the start with `value` added at the back.
  ```rust
  #[ensures((^self)@ == (*self)@.snoc(value))]
  ```
- Adding at the back is `snoc`: `cons` spelled backwards, and `cons` adds at the front.

*Voiceover (recorded, F15, 21.2 s; cues s1 5.92 · s2 14.56):*
> Now push back. Its contract compares the list's view before and after the call. {s1} The view at the end, hat self, at, equals the view at the start, star self, at, with value added at the back. {s2} Adding at the back is called snock. It's cons spelled backwards, and cons adds at the front.

*Animation, slide S6-1 · push_back: the contract*
- The contract line, large. On "before" (3.76 s) a view strip `[3, 1, 4]` sets under it, labelled `(*self)@`; on "after" (4.56 s) an empty strip below that, labelled `(^self)@`.
- s1 (5.92 s): on "hat" (7.36 s) `(^self)@` lights in the code; on "star" (10.88 s) `(*self)@`. On "value" (12.64 s) a lilac cell `value` drops onto the end of a copy of the first strip, which settles into the lower one on "back." (13.60 s): `[3, 1, 4, value]`.
- s2 (14.56 s): **the device: a word spelled backwards.** On "snock." (16.16 s) `snoc` lifts out of the contract, large. On "backwards," (18.32 s) its four letters hop over each other in arcs and land as `cons`; on "front." (20.56 s) a cell drops onto the front of a small strip beside it.

**S6.2: Logic, or ghost?**
- `Seq` has two kinds of operations, not interchangeable. **Logic functions** (`snoc`, `cons`, `tail`) describe sequences: each returns a new one, and they are what contracts and invariants use. **Ghost methods** (`push_back`, `pop_front`, `get_mut`) change a ghost sequence in place, inside ghost code.
- `(*self)@.push_back(value)` in a contract won't work: `Seq::push_back` is a ghost method that takes the sequence by mutable reference. The contract needs `snoc`. The ghost methods have plain names, `len`, `get_mut`, `push_back`, with no suffix.

*Voiceover (recorded, F16, 39.3 s; cues s1 6.32 · s2 16.72):*
> One thing to watch for. Seek has two kinds of operations, and they aren't interchangeable. {s1} Logic functions, like snock, cons and tail, describe sequences. Each returns a new sequence, and they're what you write in contracts and invariants. {s2} Ghost functions, like push back, pop front and get mute, change a ghost sequence in place, inside ghost code. Writing push back in a contract won't work: it's a ghost method that takes the sequence by mutable reference. The contract needs snock. And the ghost methods are called by their plain names, len, get mute, push back, with no suffix.

*Animation, slide S6-2 · Logic, or ghost?*
- Two columns, empty. s1 (6.32 s): the left one, lilac, *logic*; chips on "snock," (7.84 s) `snoc`, "cons" (8.60 s) `cons` and "tail," (9.04 s) `tail`. **The device: a new strip beside the old, against the same strip changed.** On "new" (12.48 s) `snoc` is applied to a small strip `[3, 1]` and a second strip, `[3, 1, 4]`, prints beside it; the first is untouched. On "contracts" (14.64 s) the three chips drop into an `#[ensures(…)]` frame under the column.
- s2 (16.72 s): the right column, teal, *ghost*; chips on "push" (18.16 s) `push_back`, "pop" (19.00 s) `pop_front` and "get" (19.76 s) `get_mut`. On "place," (22.16 s) a dashed teal strip `[3, 1]` grows a cell where it stands: no second strip.
- On "Writing" (24.56 s) `(*self)@.push_back(value)` is dropped into the `ensures` frame; on "work:" (26.64 s) it bounces back out with a red ✗. On "mutable" (29.52 s) its signature shows beside it with `&mut self` lit. On "snock." (32.08 s) `(*self)@.snoc(value)` drops in and stays.
- On "plain" (34.80 s) the ghost column's chips straighten into a row, `len()`, then `get_mut()` on "get" (36.48 s) and `push_back()` on "push" (37.32 s); on "suffix." (38.56 s) a caption under them: *plain names, no suffix*.

**S6.3: push_back, change 1: allocate with a permit**
- To prove the body, three things change, one per pointer operation. The first is the allocation: `Box::into_raw` turns the box into a pointer and keeps nothing else.
  ```rust
  let (link_ptr, link_own) = Perm::from_box(link);
  ```
- `Perm::from_box` does the same at run time, and also hands back the new link's permission as a ghost value. Its contract: the permission's ward is the new pointer, and its val is the link just built.

*Voiceover (recorded, F17, 25.0 s; cues s1 12.16):*
> To prove the body, three things change, one for each pointer operation. The first is the allocation. Box into raw turns the box into a pointer, and keeps nothing else. {s1} Perm from box does the same at run time, but it also hands back the new link's permission, as a ghost value. Its contract says the permission's ward is the new pointer, and its val is the link we just built.

*Animation, slide S6-3 · push_back, change 1: allocate with a permit*
- A tracker of three numbered dots at the top left; on "three" (1.40 s) the three dots set in, and on "allocation." (6.24 s) the first lights gold.
- On "Box" (7.52 s) the first-written line, `let link_ptr = Box::into_raw(link);`. **The device: a welcome envelope, and what is in it.** A front-desk envelope opens beside the line; on "nothing" (10.96 s) it holds only a blue room plate, `#407`, and its key pocket is empty, labelled *no key*.
- s1 (12.16 s): the line strikes through and `let (link_ptr, link_own) = Perm::from_box(link);` writes in under it. On "same" (13.64 s) a second envelope opens beside the first; on "hands" (15.60 s) it holds the same plate, and on "permission," (16.88 s) a teal key card slides into its key pocket; on "ghost" (17.76 s) the pocket's outline turns dashed.
- On "ward" (20.80 s) the card's face reads `ward → #407`, matched to the plate by a thin line; on "val" (22.96 s) its window (callback to S3-1) shows `Link { value, next: null }`. On "built." (24.40 s) the door `#407` stands at the end of the corridor.

**S6.4: push_back, change 2: borrow through the permit**
- The second change is the dereference. When the list isn't empty, `push_back` reaches through `last` to set that link's `next`. `Perm::as_mut` does it, with two arguments: the pointer, and a mutable borrow of its permission, which comes from a ghost block:
  ```rust
  let link_last = unsafe {
      Perm::as_mut(
          self.last as *mut Link<T>,
          ghost! {
              let off = self.seq.len() - 1int;
              self.seq.get_mut(off).unwrap()
          },
      )
  };
  ```
- The suffix in `1int` makes the 1 a mathematical integer, which is what `seq` is indexed by. `as_mut` has a precondition: the pointer must be the permission's ward (`ptr == *own.ward()`). If the proof can't show that, the call doesn't verify.

*Voiceover (recorded, F18, 38.7 s; cues s1 8.64 · s2 30.64):*
> The second change is the dereference. When the list isn't empty, push back reaches through last, to set that link's next field. {s1} Perm as mute does that, and it takes two arguments: the pointer, and a mutable borrow of its permission. The permission comes from a ghost block. Inside, we take the length of seek, subtract one, and get a mutable borrow of that entry. The suffix in one int makes the one a mathematical integer, which is what seek is indexed by. {s2} As mute has a precondition: the pointer must be the permission's ward. If the proof can't show that, the call doesn't verify.

*Animation, slide S6-4 · push_back, change 2: borrow through the permit*
- The tracker's second dot lights gold. The first-written `unsafe { &mut *(self.last as *mut Link<T>) }` sits dim and struck at the top. On "last," (5.76 s) the corridor's last door lights; on "next" (7.36 s) its sign.
- s1 (8.64 s): the `Perm::as_mut` call types in. On "pointer," (12.16 s) its first argument lights blue; on "borrow" (13.68 s) its second, teal; on "ghost" (16.80 s) the `ghost! { … }` block takes a dashed teal border.
- **The device: a card slid half out of its slot.** On "length" (19.32 s) the key rack shows a count `len = 3`; on "subtract" (20.32 s) a marker steps back to slot 2; on "borrow" (22.32 s) slot 2's card slides half out, still joined to its slot by a taut teal line: lent, not taken. On "suffix" (24.08 s) `1int` is ringed; on "mathematical" (26.72 s) the 1 takes a small ℤ badge, and on "indexed" (29.44 s) the rack's slot numbers take the same badge.
- s2 (30.64 s): on "precondition:" (31.44 s) a lilac card sets in at the right, *as_mut requires* `ptr == *own.ward()`. On "pointer" (32.80 s) the last door's plate is lifted to the left of `==`; on "ward." (34.48 s) the half-out card's face to its right. On "can't" (36.00 s) the `==` becomes a gold "?", and it stays a question to the end of the slide.

**S6.5: Pause: which permission?**
- *Question:* `as_mut` needs the permission whose ward is `self.last`. The code passed the permission at index `len - 1`. How does the prover know that's the right one?
- *Answer:* from the invariant. `push_back` takes the list by mutable borrow, so the invariant is assumed at the start, and in the non-empty case it says `self.last == *self.seq[self.seq.len() - 1].ward()`. That is exactly the precondition of `as_mut`.

*Voiceover (recorded, F19, 32.4 s; cues s1 15.88; pause 11.89–15.88):*
> Here's a question. As mute needs the permission whose ward is self dot last. We passed the permission at index length minus one. How does the prover know that's the right one? <gap 4> {s1} From the invariant. Push back takes the list by mutable borrow, so the invariant is assumed at the start, and in the non-empty case it says that last is the ward of the permission at index length minus one. That's exactly the precondition of as mute.

*Animation, slide S6-5 · Pause: which permission?*
- A gold question card at the top left (the top-right corner is kept clear). On "self" (4.24 s) the last door's plate appears on the left; on "index" (7.52 s) the card from slot `len - 1` on the right; on "know" (10.56 s) a gold "?" between them (callback to S6-4).
- From 11.89 s to 15.88 s the countdown ring (recurring element 5) empties in the top-right corner; nothing else moves.
- s1 (15.88 s): on "invariant." (16.28 s) the house-rules card returns (callback to S4-1); on "assumed" (21.48 s) its *assumed on entry* mark lights gold, as in S4-1's audit.
- On "last" (25.24 s) the clause `self.last  == *self.seq[self.seq.len() - 1].ward()` lights. **The device: one line laid under another, part for part.** On "exactly" (29.80 s) the clause lifts out of the card and settles under *as_mut requires* `ptr == *own.ward()`; thin lines join `self.last` to `ptr` and `*self.seq[self.seq.len() - 1].ward()` to `*own.ward()`. On "mute." (31.64 s) the "?" becomes `==`, green.

**S6.6: push_back, change 3: file the permit**
- The third change files the new permission away: a ghost block pushes it onto the back of `seq`. `into_inner` takes it out of its `Ghost` wrapper, which is allowed inside ghost code.
  ```rust
  ghost! { self.seq.push_back(link_own.into_inner()) };
  ```
- The whole method, verified. At run time nothing has changed except the two `Perm` calls, and they compile back to the same raw pointer operations as before; everything in the ghost blocks disappears.
  ```rust
  #[ensures((^self)@ == (*self)@.snoc(value))]
  pub fn push_back(&mut self, value: T) {
      let link = Box::new(Link { value, next: std::ptr::null() });
      let (link_ptr, link_own) = Perm::from_box(link);
      if self.last.is_null() {
          self.first = link_ptr;
          self.last = link_ptr;
      } else {
          let link_last = unsafe {
              Perm::as_mut(
                  self.last as *mut Link<T>,
                  ghost! {
                      let off = self.seq.len() - 1int;
                      self.seq.get_mut(off).unwrap()
                  },
              )
          };
          link_last.next = link_ptr;
          self.last = link_ptr;
      }
      ghost! { self.seq.push_back(link_own.into_inner()) };
  }
  ```

*Voiceover (recorded, F20, 23.2 s; cues s1 11.44):*
> The third change files the new permission away. A ghost block pushes it onto the back of seek. Into inner takes it out of its Ghost wrapper, which is allowed inside ghost code. {s1} Here's the whole method. At run time, nothing has changed except the two Perm calls, and they compile back to the same raw pointer operations as before. Everything in the ghost blocks disappears.

*Animation, slide S6-6 · push_back, change 3: file the permit*
- The tracker's third dot lights gold; the `ghost! { self.seq.push_back(…) }` line at the top, in a dashed teal zone. On "pushes" (4.16 s) the key rack grows one empty slot at its back, and the new card, `#407`, moves towards it, stopping at the edge of the dashed zone.
- **The device: a sleeve that comes off only inside the dashed zone.** The card is in a translucent outer sleeve labelled `Ghost`. On "Into" (6.32 s) `into_inner()` lights; on "wrapper," (8.44 s) the card crosses into the dashed zone and the sleeve slides off it; on "inside" (9.84 s) the zone's border flashes once. On "code." (10.48 s) the bare card files into the new slot at the back of the rack.
- s1 (11.44 s): the whole method replaces the line, small. On "two" (15.44 s) `Perm::from_box` and `Perm::as_mut` light gold; on "compile" (17.24 s) a chip appears beside each, `Box::into_raw` and `&mut *`, with a short arrow.
- On "disappears." (22.24 s) the method's ghost lines fold up like an accordion, each `ghost! { … }` collapsing to nothing and the remaining lines closing up.

**S6.7: Why push_back proves**
- Walk the two cases. If the list was empty, `first` and `last` both become the new pointer, `seq` has one permission whose ward is that pointer, and its link's `next` is null: the non-empty case, with one link.
- Otherwise, the old last link's `next` now points at the new link, which is the ward of the new permission at the end of `seq`, and the new link's `next` is null: the chain is one link longer and still well-formed.
- The view, mapping each permission to its value, gains `value` at the end: `snoc`.

*Voiceover (recorded, F21, 37.0 s; cues s1 4.32 · s2 17.60 · s3 31.28):*
> Why does it all hold at the end? Walk the two cases. {s1} If the list was empty, first and last both become the new pointer. Seek has one permission, whose ward is that pointer, and its link's next is null. That's the non-empty case, with one link. {s2} Otherwise, the old last link's next now points at the new link, which is exactly the ward of the new permission at the end of seek, and the new link's next is null. The chain is one link longer, and still well-formed. {s3} And the view, mapping each permission to its value, gains value at the end. That's snock.

*Animation, slide S6-7 · Why push_back proves*
- **The device: a split screen whose divider slides from one case to the other.** On "cases." (3.28 s) the screen splits down the middle: left, *the list was empty*; right, *it wasn't*.
- s1 (4.32 s): the divider slides right and the left pane widens. On "empty," (5.04 s) a bare corridor; on "first" (5.84 s) and "last" (6.32 s) both signposts point at one new door, `#407`. On "Seek" (8.96 s) the rack holds one card; on "null." (13.92 s) the door's sign points at the end wall. On "non-empty" (15.28 s) the house rules' second case lights.
- s2 (17.60 s): the divider slides left and the right pane widens: the corridor `#212`, `#305`, `#118`. On "old" (18.64 s) `#118`'s sign re-points from the end wall to a new door `#407`; on "ward" (22.80 s) the new card at the rack's end shows `#407`; on "null." (26.88 s) the new door's sign points at the end wall. On "well-formed." (30.08 s) the pane's four tethers run parallel and its edge turns green.
- s3 (31.28 s): the divider slides away and the view strip spans the bottom, `[3, 1, 4]`. On "gains" (34.20 s) a cell `value` joins its end; on "snock." (36.32 s) `= (*self)@.snoc(value)` sets beside it.

---

## S7. pop_front (~1.3 min) *[p. 28, Step 6]*

**S7.1: pop_front: the contract**
- `pop_front` returns an `Option<T>`, because the list might be empty. Its contract matches on the result:
  ```rust
  #[ensures(match result {
      None => (*self)@ == Seq::empty() && (^self)@ == Seq::empty(),
      Some(x) => (*self)@.len() > 0 && x == (*self)@[0] && (^self)@ == (*self)@.tail()
  })]
  ```
- `None`: the list was empty at the start and is still empty at the end. `Some(x)`: it wasn't, `x` was its first element, and what's left is the tail. `tail` is the logic function here, not the ghost `pop_front`, for the same reason as `snoc`.

*Voiceover (recorded, F22, 24.7 s; cues s1 6.56 · s2 11.20):*
> Pop front returns an option, because the list might be empty. Its contract matches on the result. {s1} None means the list was empty at the start, and it's still empty at the end. {s2} Some x means the list wasn't empty, x was its first element, and what's left is the tail: the old sequence without its head. Tail is the logic function here, not the ghost pop front, for the same reason as snock.

*Animation, slide S7-1 · pop_front: the contract*
- The contract on the left. **The device: a door hanger with two faces.** On "matches" (4.56 s) a hanger labelled `result` drops onto a hook beside the contract.
- s1 (6.56 s): the hanger's face reads `None`, and the `None` arm lights. On "start," (8.56 s) an empty strip `[ ]` labelled `(*self)@` sets beside it; on "end." (10.16 s) a second, `(^self)@`, also `[ ]`.
- s2 (11.20 s): the hanger turns over (CSS 3D) to `Some(x)`, and the `Some` arm lights. On "first" (14.56 s) the head cell lifts out of `[3, 1, 4]` and is labelled `x`; on "tail:" (16.64 s) `[1, 4]` remains, labelled `(*self)@.tail()`.
- On "Tail" (19.68 s) a lilac chip, *logic:* `tail`; on "ghost" (22.00 s) a teal chip, `pop_front`, lies beside it struck through: *not in a contract*.

**S7.2: pop_front: the body**
- The body changes in two places. First, a ghost block pops the first permission off `seq`; there is one, because `first` isn't null, so by the invariant the list isn't empty.
- Second, `Box::from_raw` becomes `Perm::to_box`. It takes the pointer and the permission, requires that the pointer is the permission's ward, and consumes the permission. The link comes out of the box and the memory is freed; with the permission gone, nothing can use that pointer again.
  ```rust
  pub fn pop_front(&mut self) -> Option<T> {
      if self.first.is_null() {
          return None;
      }
      let own = ghost! { self.seq.pop_front().unwrap() };
      let link = unsafe { *Perm::to_box(self.first as *mut Link<T>, own) };
      self.first = link.next;
      if self.first.is_null() {
          self.last = std::ptr::null_mut();
      }
      Some(link.value)
  }
  ```

*Voiceover (recorded, F23, 30.4 s; cues s1 2.56 · s2 12.64):*
> The body changes in two places. {s1} First, a ghost block pops the first permission off seek. We know there is one: first isn't null, so by the invariant, the list isn't empty. {s2} Second, box from raw becomes Perm to box. It takes the pointer and the permission, requires that the pointer is the permission's ward, and consumes the permission. The link comes out of the box, and the memory is freed. And since the permission is gone, nothing can use that pointer again.

*Animation, slide S7-2 · pop_front: the body*
- The body on the left; the corridor and the rack on the right. s1 (2.56 s): on "pops" (4.24 s) the `ghost!` line lights teal and the card in `seq[0]` slides out of the front of the rack; the others move up a slot. On "first" (8.12 s) the `first` signpost lights, pointing at `#212`; on "invariant," (10.00 s) the house rules' empty case dims: not this one; on "empty." (11.64 s) `unwrap()` ticks green.
- s2 (12.64 s): on "box" (13.36 s) a struck `Box::from_raw` ghost-image sits over the line; on "Perm" (14.96 s) `Perm::to_box` lights gold. On "pointer" (17.16 s) the plate `#212` and on "permission," (17.68 s) the card slide into the call's two arguments; on "ward," (20.80 s) the card's number and the plate's are joined by a line.
- **`shatter`, the video's only one.** On "consumes" (21.52 s) the key card shatters into shards that fall away, for about a second and a half; it is gone by 23.2 s.
- On "link" (23.36 s) the door `#212` opens and the placard `3` is carried out to `Some(link.value)`. On "freed." (25.76 s) the room greys and fades from the corridor. On "again." (29.76 s) the plate `#212` is left on its own, grey, with no card anywhere in the rack that names it.

**S7.3: Pause: why reset last?**
- *Question:* at the end of the body, if `first` is now null, `last` is set to null as well. Why does the proof need that line?
  ```rust
  if self.first.is_null() {
      self.last = std::ptr::null_mut();
  }
  ```
- *Answer:* the list just became empty, and the invariant's empty case needs both pointers null. Without the line, `last` would still point at the link just freed, and the invariant would fail at the end of the method.

*Voiceover (recorded, F24, 25.6 s; cues s1 12.20; pause 8.20–12.20):*
> Look at the end of the body. If first is now null, last is set to null as well. Why does the proof need that line? <gap 4> {s1} Because the list just became empty. The invariant's empty case needs both pointers to be null. Without that line, last would still point at the link we just freed, and the invariant would fail at the end of the method.

*Animation, slide S7-3 · Pause: why reset last?*
- A one-room corridor, `#212`, and the code's last lines, lit gold. On "first" (2.36 s) the `first` signpost retracts to its dash; on "null" (4.88 s) the `last` signpost does too. On "line?" (7.60 s) a gold "?" beside the `if` block.
- From 8.20 s to 12.20 s the countdown ring empties in the top-right corner; nothing else moves.
- s1 (12.20 s): on "empty." (13.80 s) the rack shows no cards; on "both" (16.88 s) the invariant's empty case (callback to S4-2) lights, its two `is_null_logic()` clauses gold.
- **The device: a sign pointing at a vacant lot.** On "Without" (18.97 s) the `if` block fades to a ghost and the `last` signpost springs back out, pointing down the corridor; on "point" (21.12 s) it points at where `#212` stood, now a dashed outline on bare ground; on "freed," (22.20 s) the outline is labelled *freed*. On "fail" (23.96 s) the clause `self.last.is_null_logic()` turns red.

---

## S8. push_front (~0.9 min) *[p. 29, Step 7]*

**S8.1: push_front: same recipe**
- `push_front` follows the same recipe. The contract: the view gains `value` at the front, `cons`.
- The body allocates a link whose `next` is the current `first`, with `Perm::new` (which is `from_box` applied to a new box), points `first` at it (and `last` too if the list was empty), and a ghost block pushes the new permission onto the front of `seq`.
  ```rust
  #[ensures((^self)@ == (*self)@.cons(value))]
  pub fn push_front(&mut self, value: T) {
      let (link_ptr, link_own) = Perm::new(Link { value, next: self.first });
      self.first = link_ptr;
      if self.last.is_null() {
          self.last = link_ptr;
      }
      ghost! { self.seq.push_front(link_own.into_inner()) };
  }
  ```

*Voiceover (recorded, F25, 23.2 s; cues s1 2.64 · s2 7.20):*
> Push front follows the same recipe. {s1} The contract says the view gains value at the front. That's cons. {s2} The body allocates a link whose next is the current first, with Perm new, which is just from box applied to a new box. It points first at the new link, and last too if the list was empty. And a ghost block pushes the new permission onto the front of seek.

*Animation, slide S8-1 · push_front: same recipe*
- The method on the left. s1 (2.64 s): the `ensures` line lights; on "gains" (4.08 s) the view strip `[3, 1, 4]` appears under it, and on "front." (5.04 s) a cell `value` drops onto its front; on "cons." (6.16 s) `.cons(value)` lights.
- s2 (7.20 s): **the device: a new room built at the head of the corridor.** On "allocates" (7.80 s) the whole corridor slides one door's width away from the lobby, and a new door frames itself in at the head; on "current" (9.76 s) its sign is lettered `next → #212`, copied from the `first` signpost.
- On "Perm" (11.12 s) `Perm::new` lights gold, and on "box" (13.04 s) a chip under it reads `= Perm::from_box(Box::new(…))`. On "points" (15.52 s) the `first` signpost re-points to the new door; on "last" (17.44 s) a dashed ghost of the `last` signpost shows the other case, *if the list was empty*.
- On "pushes" (20.48 s) the new card moves to the key rack, and on "front" (22.16 s) it files into a new slot at the rack's front.

**S8.2: Pause: no permit needed?**
- *Question:* `push_front` reads `self.first` and stores it in the new link, but never asks `seq` for a permission. Why is that allowed?
- *Answer:* it never goes through that pointer. Copying a raw pointer is always safe; only reading or writing the memory behind it needs a permission. And the invariant still holds: the new link's `next` is the old first, which is the ward of the old first permission, now at index one.

*Voiceover (recorded, F26, 32.3 s; cues s1 12.90; pause 8.91–12.90):*
> Push front reads self dot first, and stores it in the new link. But it never asks seek for a permission. Why is that allowed? <gap 4> {s1} Because it never goes through that pointer. Copying a raw pointer is always safe. Only reading or writing the memory behind it needs a permission. And the invariant still holds: the new link's next is the old first, which is the ward of the old first permission, now at index one.

*Animation, slide S8-2 · Pause: no permit needed?*
- A gold question card at the top left; under it the line `Perm::new(Link { value, next: self.first })`. On "self" (1.28 s) `self.first` lights blue; on "stores" (2.96 s) its number `#212` is lettered onto the new door's sign. On "never" (5.20 s) the key rack lights and no card leaves it; on "allowed?" (8.48 s) a gold "?" by the rack.
- From 8.91 s to 12.90 s the countdown ring empties in the top-right corner; nothing else moves.
- s1 (12.90 s): **the device: a room number on a message slip.** On "through" (14.14 s) the door `#212` sets in, closed. On "Copying" (15.89 s) the number `#212` is written onto a front-desk message slip, then onto two more, and on "safe." (17.78 s) the slips stack up with no key anywhere near them.
- On "reading" (19.06 s) and "writing" (19.82 s) a blue arrow reaches for the door itself and stops at its plate; on "permission." (21.62 s) only now does the card in the rack light, the one that would open it.
- On "holds:" (24.10 s) the invariant's chain clause lights. On "next" (25.86 s) the new door's sign, on "old" (26.74 s) the plate `#212`, on "ward" (28.50 s) the face of its card; on "index" (31.26 s) that card's slot label rolls, like a counter, from `seq[0]` to `seq[1]`.

---

## S9. Outro (~0.9 min) *[p. 29, the page's conclusion]*

**S9.1: What was proved**
- Every unsafe operation in the list (the dereference and both box conversions) now goes through a permission, and Creusot has proved each one's precondition: no null pointers, no use after free, no unchecked aliasing.
- On top of that, the contracts are a full functional spec: the list behaves as a queue of values.
- None of the proof machinery survives compilation: the ghost field and the ghost blocks are erased, so the verified list runs exactly like the unverified one.

*Voiceover (recorded, F27, 32.2 s; cues s1 1.76 · s2 16.40 · s3 22.76):*
> So what did we get? {s1} Every unsafe operation in the list, the dereference and both box conversions, now goes through a permission, and Creu-zoh has proved each one's precondition. No null pointers, no use after free, no unchecked aliasing. {s2} On top of that, the contracts are a full functional spec: the list behaves as a queue of values. {s3} And none of the proof machinery survives compilation. The ghost field and the ghost blocks are erased, so the verified list runs exactly like the unverified one.

*Animation, slide S9-1 · What was proved*
- s1 (1.76 s): three rows build on the left: on "dereference" (4.24 s) `Perm::as_mut`; on "box" (5.60 s) `Perm::from_box` and `Perm::to_box`. On "permission," (7.68 s) a small teal card clips to each row; on "proved" (9.60 s) each row's gutter ticks green.
- **The device: three bad doors bricked up.** On the right, three doors: on "null" (12.00 s) a door that opens on nothing; on "use" (13.28 s) a door onto the vacant lot (callback to S7-3); on "unchecked" (14.80 s) a door with two key cards hanging on it. On "aliasing." (15.36 s) all three are bricked over, course by course, in under a second.
- s2 (16.40 s): on "functional" (18.64 s) a four-row table replaces the doors: `new` → `[ ]`, `push_back` → `snoc`, `pop_front` → `tail`, `push_front` → `cons`. On "queue" (21.32 s) the view strip runs once as a queue: a value enters at the back and `3` leaves at the front.
- **`levels`, the video's only one.** s3 (22.76 s): the screen becomes the verified code (the `List` struct with its `seq` field, and `push_back`), its ghost parts drawn in dim, dashed teal and its run-time code bright. On "survives" (24.20 s) the black point rises (from 0 to about 0.45 over 1.2 s, the white point held at 1), and the dim ghost lines sink into the ground; on "erased," (27.68 s) only the run-time code is left, its gaps closing up. On "exactly" (30.00 s) levels returns to neutral and the code's outline is laid over a plain list's run-time code: the same shape. Caption on "unverified" (31.04 s): *runs exactly like the unverified list*.

**S9.2: The recipe**
- The recipe, for any pointer structure: give each pointer a permission; keep the permissions next to the pointers, and tie the two together with an invariant; describe the structure with a view; swap each raw pointer operation for the version that takes a permission.
- Title: **Pointers With Permits**.

*Voiceover (recorded, F28, 19.8 s; cues s1 17.76):*
> Here's the recipe, for any pointer structure. Give each pointer a permission. Keep the permissions next to the pointers, and tie the two together with an invariant. Describe the structure with a view. Then swap each raw pointer operation for the version that takes a permission. {s1} Pointers, with permits.

*Animation, slide S9-2 · The recipe* (callback: S0-2's letter board)
- On "recipe," (0.40 s) the lobby letter board of S0-2 returns, its four directory rows as they were.
- Each row is re-lettered in turn, its old letters dropping out and new ones pressing in: on "Give" (3.20 s) row 1, *a permission per pointer*; on "Keep" (5.36 s) row 2, *permissions beside the pointers*, and on "tie" (8.04 s) it adds *tied by an invariant*.
- On "Describe" (10.76 s) row 3, *a view*; on "swap" (13.36 s) row 4, *each raw operation → its `Perm` version*.
- s1 (17.76 s): the top row re-letters **Pointers With Permits**; on "permits." (18.88 s) the board's light settles. No series line.

---

## Appendix A: Facts and corrections

From the old outline's *Check* notes, all read against `examples/linked_list.rs` and `creusot-std` at 4e12205 and the starter's solution at 92351b1; nothing was run. The points that bear on the screen:
1. **Contracts use logic functions:** `snoc` (append), `tail` (drop the head), `cons` (prepend). The page's tips say "use `Seq::push_back`" and "use `Seq::pop_front`", but at 4e12205 those are ghost program functions (`#[check(ghost)]`, taking `&mut self`) and can't appear in a contract. The screen shows `(^self)@ == (*self)@.snoc(value)`, `… == (*self)@.tail()` and `… == (*self)@.cons(value)` (S6.1, S6.2, S7.1, S8.1).
2. **No `_ghost` suffix.** The page names `Seq::len_ghost`, `get_mut_ghost`, `push_back_ghost` and `pop_front_ghost`; none exists at 4e12205. The ghost methods are plain `len()`, `get_mut()`, `push_back()`, `pop_front()`, `push_front()`; the real code writes `self.seq.len() - 1int`, `self.seq.get_mut(off).unwrap()`, `self.seq.push_back(link_own.into_inner())`. The screen never shows a suffixed name (S6.2).
3. **`pop_front` returns `Option<T>`,** with `None` for an empty list, not `T` as in the page's list of methods (S7.1).
4. **The first-written dereference is `&mut *(self.last as *mut Link<T>)`;** the page drops the `&mut` (S0.1, S2.3).
5. **`#[trusted]`.** The starter marks every method `#[trusted]` (with comments such as "TODO: Remove this"); verifying a method starts by deleting it. The page doesn't say so (S2.3).
6. **`push_front`** is left to the reader on the page; the screen fills it in from the code: `Perm::new`, `cons`, and the ghost `push_front` (S8.1). `Perm::new(v)` is `from_box(Box::new(v))` in creusot-std.
7. **`ward()` returns a reference** (`&'a C`), which is why contracts write `*perm.ward()`; the page calls it "the pointer" (S4.3). `val()` returns the value pointed to.
8. **`Perm` implements neither `Clone` nor `Copy`** (`creusot-std/src/ghost/perm.rs`) (S3.2). `Perm<*const T>`'s own invariant says its ward is not null.
9. **`Seq::new()`** returns `Ghost<Seq<T>>`, conjured, with `*result == Seq::empty()` (S3.3).
10. **The specs of the `Perm` calls** (`creusot-std/src/std/ptr.rs`): `Perm::from_box` returns `(*mut T, Ghost<Perm<*const T>>)`, ensures the ward is the pointer and the val is the box's contents, and erases to `Box::into_raw` (S6.3). `as_mut` requires `ptr == *own.ward()`; through the permission, the final value behind the pointer becomes the value written (S6.4). `to_box` requires `ptr == *own.ward()` and consumes the permission (S7.2). The screen paraphrases each precondition as `ptr == *own.ward()`, labelled *as_mut requires* / named in the narration; it does not quote the library's attribute text.
11. **The invariant and the view** are copied verbatim from `examples/linked_list.rs` (`#[logic(inline)]`, `pearlite!`, `is_null_logic()`, `forall<i>`). The view's closure carries its type annotation, `|ptr_perm: Perm<*const Link<T>>|`, as in both pieces of real code; the old deck dropped it (Appendix D).
12. **Illustrations in the animations, not from the source,** each labelled on screen where it could be mistaken for data: the room numbers `#212`, `#305`, `#118`, `#407` standing for addresses (every slide that shows the corridor); the three promise lamps and the static (S0-1); the letter board (S0-2, S9-2); `bump`, `5_u32` and the folio values 5 and 6 (S1-1); the floor plan (S2-1); the box padding (S2-3); the card window and the digit comparison (S3-1); the holders `push_back` and `pop_front`, the tracing sheet and *0 bytes at run time* (S3-2); the swapped cards (S4-1); the welcome envelopes (S6-3); the sleeve (S6-6); the split screen (S6-7); the door hanger (S7-1); the vacant lot (S7-3, S9-1); the message slips (S8-2); the bricked doors and the queue run (S9-1).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used, from `tools/gen-narr.mjs` (`SPOKEN`) and `narration/main/F*.txt`. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| Creusot | "Creu-zoh" | F01, F06, F07, F10, F27 |
| `Seq` / `seq` | "Seek" / "seek" | F09, F13, F14, F16, F18, F20, F21, F23, F25, F26 |
| `snoc` | "snock" | F15, F16, F21, F22 |
| `as_mut`, `get_mut` | "as mute", "get mute" | F16, F18, F19 |
| `Perm<*const Link<T>>` | "Perm of const Link of T" | F07 |
| `*v`, `^v` | "star v", "hat v" | F03 |
| `^self@`, `*self@` | "hat self, at", "star self, at" | F15 |
| `@` | "the at sign" | F03 |
| `1int` | "one int" | F18 |
| `self.last`, `self.first` | "self dot last", "self dot first" | F19, F26 |
| `is_null_logic` | "is null logic" | F11 |
| `Box::into_raw`, `Box::from_raw`, `Perm::to_box`, `Perm::from_box`, `Perm::new` | "box into raw", "box from raw", "Perm to box", "Perm from box", "Perm new" | F06, F17, F23, F25 |
| `into_inner` | "into inner" | F20 |
| `push_back`, `pop_front`, `push_front` | "push back", "pop front", "push front" | throughout |

## Appendix C: Build plan

A Remotion project in `products/pointers-with-permits/video/`, from the Remotion kit at `products/verified-rust/kit/remotion`, with the recorded audio instead of new TTS:
1. **Copy the kit.** `package.json`, the Remotion config, `src/kit.tsx` (palette, `CodeCard` with gutter bars, `Term`, `Mark`), `src/fx.tsx` (`Fx`, `Illus`), `src/lib.tsx`, `src/chrome.tsx`, `src/Main.tsx`/`Root.tsx`/`index.ts`, and `tools/` (timing and stills). Do not copy its scenes or its Verus-specific `verus.tsx`. **Recolour** `kit.tsx` to the palette above (Rust blue #6aa9ff, specification lilac #b39dff, ghost teal #5ec4b6 dashed, prover slate #9aa3b5, proved green #5fd99a, error red #ff6b6b, trusted orange #e08a5b, highlight gold #ffbf5e, ground #16181d, text #ebe7e0). Write a `motifs.tsx` for the recurring elements: the corridor (doors, plates, placards, direction signs that retract to null and re-point, lobby signposts, the `null` end wall), the key rack (slots, cards with a face and a window, tethers), the view strip, the prover, and the countdown ring if `chrome.tsx` has none.
2. **Audio.** Copy `deck/audio/F01.mp3 … F28.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 28 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene its `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F28`; scene length is the audio duration plus a 0.3 s tail, and scenes follow each other with about 0.6 s from the end of one voice to the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or a recorded time key (`'25.20s'`, the word's start as written in this outline) through the kit's `secF` keys; a helper `at('consumes', 21.52)` that finds the nearest matching word in the scene's `words` checks the outline's time.
4. **Pauses.** F19, F24 and F26 each have one 4.0 s gap (at 11.89, 8.20 and 8.91 s). The countdown ring runs exactly over the gap; every other element in those scenes is frozen for its duration, and nothing else is drawn in the top-right corner while the ring is up.
5. **Heavy effects** (`@remotion/effects/<name>`, applied to DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`): `noise` (S0-1), `uvTranslate` and `xyTranslate` (both from `@remotion/effects/translate`; S1-1, S4-3), `linearProgressivePixelate` (S5-1), `shatter` (S7-2), `levels` (S9-1). **Their parameters are unchecked;** read each `.d.ts` before building. Expected handling: `noise` on the room interior only, masked to the doorway; `uvTranslate` and `xyTranslate` don't wrap, so the folio strip (S1-1) and the copied card row (S4-3) are drawn wider than their windows and clipped; `linearProgressivePixelate` on the corridor-and-rack layer only, with the view strip drawn above it as plain DOM; `shatter` on the key card's own small canvas, its `time` driven from the frame (pattern, repetitions and gravity to be tried on stills); `levels` on the whole S9-1 code layer, with the ghost lines drawn at a luminance well under the chosen black point and the run-time code well above it. Test each on a full-size still before building the scene round it.
6. **Stills, review, render.** Stills at every cue and quoted time, checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line, no stamp as a slide's idea); then render to `out/pointers-with-permits.mp4` (1920×1080). Expected length about 14:29.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
8. **Build notes (Remotion storyboard, 2026-12-10).** The six heavy effects were checked at the first, middle and last frame of each window and work as planned: `noise` on the doorway only (amount 0 → 0.9, seed stepped every 2 frames); `uvTranslate` on a two-value strip clipped by a one-value window (u 0 → −0.5 over 24 frames, then held by a plain CSS shift); `xyTranslate` on the copied card row (x 0 → one slot over 18 frames, then held by CSS); `linearProgressivePixelate` on the corridor-and-rack layer only (start block 1 → 24, end block 1 → 60 over 3 s, both clamped ≥ 1); `shatter` on the key card's own 500×340 canvas (`glass`, 9 repetitions, gravity 4, time 0 → 1.6 s); `levels` on the S9-1 code cards, each its own panel (per-channel, black point 0 → 0.45, output black = the card colour #111318, so the ground never changes and the ghost lines, drawn #2b5a55, sink into it). Departures from the slide notes, all small:
   - The local `motifs.tsx` draws the corridor with doors 300 units apart and two-row direction signs (`next` over `→ #305`) so the signs fit between doors; the prover is a plain slate box labelled *prover* (no Why3 name), intake on its left.
   - S2-2: the two structs sit side by side above the corridor (`List` left, `Link` right) so the leader lines don't cross.
   - S2-3: only the three first-written lines this outline gives are shown, in cards titled `push_back` and `pop_front`; the right-hand devices clear at s3 for the prover.
   - S3-3: the type is read inside out on an enlarged copy beside the struct, with the outline labels in a row beneath; `new` replaces the struct at s2.
   - S4-1 onward: the house-rules card paraphrases the invariant's clauses in words (one row each), not code; S6-5 lifts the real clause text out of it.
   - S4-2 / S4-3: the invariant is shown at 22 px in two cards (empty case with `||`, then the non-empty case); "the halves part" is the gap between the cards opening. In S4-3 the rack is drawn lower to make room for the copied row; the reference is a small `&#212` tag.
   - S6-2: `&mut self` is shown as a caption (*a ghost method: takes `&mut self`*), not as an invented signature.
   - S6-4: the borrowed card slides half out of its slot sideways, so its slot label stays readable.
   - S6-7: at s3 the two panes dim behind the view strip rather than the divider sliding fully off.
   - S7-3: a gold question card at the top left, as on the other two pause beats.
   - S8-1 / S8-2: the new room's plate is `#407`; the rack's slot labels renumber when the new card files in at the front.
   - S9-1: the `levels` window runs from 24.20 s to about 30.5 s (rise, hold, back to neutral at 30.00 s), longer than the other effects.
   - S9-2: the recipe rows are spaced for row 2's second line; the board's header is re-lettered *Recipe*.

## Appendix D: Decisions

- **Title.** *Pointers With Permits*, kept: the recorded voice says it twice (F02, F28). The old outline's alternatives (*Unsafe, Verified*; *A List of Permits*) are dropped.
- **Recorded lines that break a rule,** left as recorded (the voiceover is fixed):
  - F06 (S2.3, s3): "In the starting code, each method is marked trusted". "The starting code" leans on the source's setting (an exercise with a starter repository). On screen the first-written methods are labelled *as first written*, and no repository, exercise or solution is named.
  - F16 (S6.2): "And the ghost methods are called by their plain names, len, get mute, push back, with no suffix." The "no suffix" answers the source's wrong `_ghost` names without naming the source. On screen only the plain names appear, captioned *plain names, no suffix*; no suffixed name is shown.
  - F01 "In this video, a verifier does" and F13 "Every contract from here on" point only inside this video; fine as they are.
- **On screen versus the old reveal.js deck:**
  - No series line or "part 3" anywhere. The old title card's four numbered circles become the lobby letter board (S0-2), which returns re-lettered as the recipe (S9-2) instead of the old recipe card.
  - The old dashed "permission tickets" become key cards in a key rack; the old photocopier cross (planned in the old outline) becomes a duplicate that springs back (S3-2), so as not to echo the ownership video's hollow photocopy.
  - The old "freed" stamp in `pop_front` becomes the key card shattering as `to_box` consumes it (S7-2).
  - The old "why it proves" frame (F21) becomes a split screen with a sliding divider.
  - The view's closure keeps its type annotation, `|ptr_perm: Perm<*const Link<T>>|`, as in the real code; the old deck dropped it for width.
  - The `bump` example in S1.1 (from the old deck) is kept and labelled *for example*; its folio values are illustrations.
- **The old outline's open decisions, settled:**
  - *Whether to show `#[check(terminates)]` / `#[check(ghost)]`:* no. They are in `examples/linked_list.rs` but not in the starter's solution, and the voice never mentions them.
  - *Whether to say "separation logic":* the recorded voice says it once (F08); the screen gives it one dim aside, `p ↦ v`, and nothing more.
  - *Title:* above.
- **Preconditions on screen.** The voice states `as_mut`'s and `to_box`'s preconditions in words; the screen writes them as `ptr == *own.ward()` (the Check notes' form), labelled as what the call *requires*, not as the library's attribute text.
- **Heavy effects.** The six allotted, each once. `noise` is the single "fault" beat the guide allows (S0-1, under two seconds). `xyTranslate` and `uvTranslate` are both shifts, so they are given different jobs: a value's two moments (a strip advanced by half its width) and an index's `+ 1` (a row moved by one slot); no other slide shifts a row as its idea.

## Appendix E: Coverage

| Frame | Slide | Old outline beat | Source pages (approximate) |
|---|---|---|---|
| F01 | S0.1 | 1 Cold open | p. 25 (intro) |
| F02 | S0.2 | 1 Cold open | p. 25 |
| F03 | S1.1 | 2 Contracts, in thirty seconds | (refresher) |
| F04 | S2.1 | 3 The list | p. 25 |
| F05 | S2.2 | 3 The list | p. 25 |
| F06 | S2.3 | 3 The list | pp. 25–26 |
| F07 | S3.1 | 4 Ghost permissions | p. 26 (Step 1) |
| F08 | S3.2 | 4 Ghost permissions | p. 26 |
| F09 | S3.3 | 4 Ghost permissions | p. 26 |
| F10 | S4.1 | 5 The type invariant | pp. 26–27 (Step 2) |
| F11 | S4.2 | 5 The type invariant | p. 27 |
| F12 | S4.3 | 5 The type invariant | p. 27 |
| F13 | S5.1 | 6 The view | p. 27 (Steps 3–4) |
| F14 | S5.2 | 6 The view | p. 27 |
| F15 | S6.1 | 7 `push_back` | pp. 27–28 (Step 5) |
| F16 | S6.2 | 7 `push_back` | p. 28 |
| F17 | S6.3 | 7 `push_back` | p. 28 |
| F18 | S6.4 | 7 `push_back` | p. 28 |
| F19 | S6.5 | 7 `push_back` (pause beat 1) | p. 28 |
| F20 | S6.6 | 7 `push_back` | p. 28 |
| F21 | S6.7 | 7 `push_back` | p. 28 |
| F22 | S7.1 | 8 `pop_front` | p. 28 (Step 6) |
| F23 | S7.2 | 8 `pop_front` | pp. 28–29 |
| F24 | S7.3 | 8 `pop_front` (pause beat 2) | p. 29 |
| F25 | S8.1 | 9 `push_front` | p. 29 (Step 7) |
| F26 | S8.2 | 9 `push_front` (pause beat 3) | p. 29 |
| F27 | S9.1 | 10 What was proved | p. 29 (Conclusion) |
| F28 | S9.2 | 10 What was proved | p. 29 |

Page numbers are approximate: the old outline tags each beat with the page's step, and the page runs from PDF p. 25 to p. 29. The page prints only the tasks; the code on screen comes from the checked example and the starter's solution.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (corridor, key rack, view strip, prover, countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | three hollow promise lamps over a door; the room behind it turned to static | `noise` |
| S0-2 | a lobby letter board pressed letter by letter | — |
| S1-1 | a folio strip sliding from arrival (`*v`) to departure (`^v`) | `uvTranslate` |
| S2-1 | a floor plan with two routes converging on one door | — |
| S2-2 | a door's hardware labelled from the struct fields; arrows retracting to null | — |
| S2-3 | a box stripped to a bare room number and wrapped again; arrows bending round the prover for `#[trusted]` | — |
| S3-1 | a key card with a window onto its room; digits compared with the door plate | — |
| S3-2 | a duplicate that springs back; a holder that takes the card; a tracing sheet lifted off | — |
| S3-3 | the key rack filled slot by slot; the field's type as nested outlines | — |
| S4-1 | swapped cards nobody notices; a stay with an audit at entry and exit | — |
| S4-2 | the corridor's lights going out and coming back | — |
| S4-3 | a copy of the card row shifted by one slot, `next` onto `ward` | `xyTranslate` |
| S5-1 | values lifted out through the card windows into a strip (callback S3-1); memory breaking into blocks | `linearProgressivePixelate` |
| S5-2 | the prover's goal slip ticked line by line | — |
| S6-1 | `snoc`'s letters hopping into `cons` | — |
| S6-2 | a new strip beside the old versus the same strip grown; a frame that rejects `push_back` | — |
| S6-3 | two welcome envelopes: a plate alone, a plate and a key | — |
| S6-4 | a card slid half out of its slot on a taut line; ℤ badges; a "?" at `==` | — |
| S6-5 | the invariant's clause laid under the precondition, part for part (pause ring; callbacks S4-1, S6-4) | — |
| S6-6 | a `Ghost` sleeve that comes off only inside the dashed zone; ghost lines folding like an accordion | — |
| S6-7 | a split screen whose divider slides from case to case | — |
| S7-1 | a door hanger turned from `None` to `Some(x)` | — |
| S7-2 | the rack closing up from the front; the key card shattering as it is consumed | `shatter` |
| S7-3 | a signpost pointing at a vacant lot (pause ring; callback S4-2) | — |
| S8-1 | a new room built at the head of the corridor | — |
| S8-2 | a room number copied onto message slips, against going through the door (pause ring) | — |
| S9-1 | three bad doors bricked up; a queue run; the ghost layer crushed to black (callback S7-3) | `levels` |
| S9-2 | the letter board re-lettered as the recipe (callback S0-2) | — |
